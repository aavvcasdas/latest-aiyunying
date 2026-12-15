import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Download,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Sparkles,
  Subtitles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import bgmDataUri from './assets/tokyo-first-half.mp3?inline'
import { createDirector, type Director, type FrameOverlayState } from './film/director'
import {
  exportFilmToMp4,
  type ExportFps,
  type ExportProgress,
  type ExportResolution,
} from './film/export'
import {
  MV_DURATION,
  SCENES,
  formatTime,
  getActiveLyric,
  getActiveScene,
  getMasterFadeMultiplier,
} from './film/score'

type ExportPhase = 'closed' | 'config' | 'exporting' | 'done' | 'error'

function formatEta(sec: number): string {
  const s = Math.max(1, Math.round(sec))
  if (s < 60) return `约 ${s} 秒`
  const m = Math.floor(s / 60)
  const rem = s % 60
  return rem > 0 ? `约 ${m} 分 ${rem} 秒` : `约 ${m} 分钟`
}

function triggerDownload(url: string, filename: string) {
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.style.display = 'none'
  document.body.appendChild(a)
  a.click()
  window.setTimeout(() => a.remove(), 120)
}

export function App() {
  const stageContainerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const directorRef = useRef<Director | null>(null)

  // Web Audio analyser for real-time vocal lip-sync & bokeh shimmer
  const audioCtxRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const freqBufRef = useRef<Uint8Array<ArrayBuffer> | null>(null)

  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(0.85)
  const [muted, setMuted] = useState(false)
  const [loop, setLoop] = useState(false)
  const [showSubs, setShowSubs] = useState(true)
  const [showStoryboard, setShowStoryboard] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [controlsVisible, setControlsVisible] = useState(true)
  const [hoverScene, setHoverScene] = useState<{ title: string; time: number; pct: number } | null>(
    null
  )
  const [overlay, setOverlay] = useState<FrameOverlayState>({
    curtainAlpha: 0,
    titleOpacity: 0,
    endCardOpacity: 0,
    vignetteWarmth: 0.65,
  })

  // MP4 offline export state
  const [exportPhase, setExportPhase] = useState<ExportPhase>('closed')
  const [exportRes, setExportRes] = useState<ExportResolution>('720p')
  const [exportFps, setExportFps] = useState<ExportFps>(24)
  const [exportSubs, setExportSubs] = useState(true)
  const [exportProgress, setExportProgress] = useState<ExportProgress>({
    progress: 0,
    stage: '准备导出...',
  })
  const [exportError, setExportError] = useState<string | null>(null)
  const [exportResult, setExportResult] = useState<{
    url: string
    filename: string
    sizeBytes: number
  } | null>(null)

  const timeRef = useRef(0)
  const startedRef = useRef(false)
  const playingRef = useRef(false)
  const loopRef = useRef(false)
  const volumeRef = useRef(0.85)
  const mutedRef = useRef(false)
  const exportingRef = useRef(false)
  const exportAbortRef = useRef<AbortController | null>(null)
  const exportUrlRef = useRef<string | null>(null)
  const mountedRef = useRef(true)
  const idleTimerRef = useRef<number | null>(null)
  const energySmoothRef = useRef(0.22)

  useEffect(() => {
    startedRef.current = started
  }, [started])
  useEffect(() => {
    playingRef.current = playing
  }, [playing])
  useEffect(() => {
    loopRef.current = loop
  }, [loop])
  useEffect(() => {
    volumeRef.current = volume
    mutedRef.current = muted
  }, [volume, muted])

  const ensureAudioAnalyser = useCallback(() => {
    const audio = audioRef.current
    if (!audio || audioCtxRef.current) return
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AudioCtx()
      const source = ctx.createMediaElementSource(audio)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      analyser.smoothingTimeConstant = 0.78
      source.connect(analyser)
      analyser.connect(ctx.destination)
      audioCtxRef.current = ctx
      analyserRef.current = analyser
      freqBufRef.current = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount))
    } catch {
      // Fallback gracefully if MediaElementSource cannot attach
    }
  }, [])

  const wakeControls = useCallback(() => {
    setControlsVisible(true)
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current)
    if (playingRef.current) {
      idleTimerRef.current = window.setTimeout(() => {
        setControlsVisible(false)
      }, 3200)
    }
  }, [])

  const seekTo = useCallback((sec: number, autoPlay = false) => {
    if (exportingRef.current) return
    const clamped = Math.max(0, Math.min(MV_DURATION - 0.05, sec))
    timeRef.current = clamped
    setCurrentTime(clamped)
    setEnded(false)
    const audio = audioRef.current
    if (audio) {
      audio.currentTime = clamped
      if (autoPlay) {
        ensureAudioAnalyser()
        if (audioCtxRef.current?.state === 'suspended') {
          audioCtxRef.current.resume().catch(() => {})
        }
        audio
          .play()
          .then(() => {
            setStarted(true)
            setPlaying(true)
          })
          .catch(() => {})
      }
    }
  }, [ensureAudioAnalyser])

  const togglePlay = useCallback(() => {
    if (exportingRef.current) return
    const audio = audioRef.current
    if (!audio) return
    ensureAudioAnalyser()
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {})
    }

    if (playingRef.current) {
      audio.pause()
      setPlaying(false)
      setControlsVisible(true)
    } else {
      if (timeRef.current >= MV_DURATION - 0.15) {
        timeRef.current = 0
        audio.currentTime = 0
        setCurrentTime(0)
        setEnded(false)
      }
      audio
        .play()
        .then(() => {
          setStarted(true)
          setPlaying(true)
          wakeControls()
        })
        .catch(() => {})
    }
  }, [ensureAudioAnalyser, wakeControls])

  const toggleFullscreen = useCallback(() => {
    const el = stageContainerRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }, [])

  const revokeExportUrl = useCallback(() => {
    if (exportUrlRef.current) {
      URL.revokeObjectURL(exportUrlRef.current)
      exportUrlRef.current = null
    }
  }, [])

  const openExportModal = useCallback(() => {
    if (exportingRef.current) return
    const audio = audioRef.current
    if (audio && !audio.paused) {
      audio.pause()
    }
    playingRef.current = false
    setPlaying(false)
    setShowStoryboard(false)
    setControlsVisible(true)
    setExportSubs(showSubs)
    setExportError(null)
    setExportPhase('config')
  }, [showSubs])

  const closeExportModal = useCallback(() => {
    if (exportingRef.current) return
    revokeExportUrl()
    setExportResult(null)
    setExportError(null)
    setExportPhase('closed')
  }, [revokeExportUrl])

  const cancelExport = useCallback(() => {
    exportAbortRef.current?.abort()
  }, [])

  const startExport = useCallback(async () => {
    const director = directorRef.current
    const canvas = canvasRef.current
    if (!director || !canvas || exportingRef.current) return

    const audio = audioRef.current
    if (audio && !audio.paused) audio.pause()
    playingRef.current = false
    setPlaying(false)

    revokeExportUrl()
    setExportResult(null)
    setExportError(null)
    setExportProgress({ progress: 0, stage: '正在准备导出...' })

    const controller = new AbortController()
    exportAbortRef.current = controller
    exportingRef.current = true
    setExportPhase('exporting')

    const filename = `东京不太热_前半首_${exportRes}_${exportFps}fps.mp4`

    try {
      const blob = await exportFilmToMp4({
        director,
        sourceCanvas: canvas,
        audioUrl: bgmDataUri,
        resolution: exportRes,
        fps: exportFps,
        includeSubtitles: exportSubs,
        signal: controller.signal,
        onProgress: (info) => {
          if (mountedRef.current) setExportProgress(info)
        },
      })
      if (!mountedRef.current) return
      const url = URL.createObjectURL(blob)
      exportUrlRef.current = url
      setExportResult({ url, filename, sizeBytes: blob.size })
      setExportPhase('done')
      triggerDownload(url, filename)
    } catch (err) {
      if (!mountedRef.current) return
      if (err instanceof DOMException && err.name === 'AbortError') {
        setExportPhase('config')
        return
      }
      const message =
        err instanceof Error && err.message ? err.message : '导出 MP4 时发生未知错误，请重试。'
      setExportError(message)
      setExportPhase('error')
    } finally {
      exportingRef.current = false
      exportAbortRef.current = null
      const activeCanvas = canvasRef.current
      const activeDirector = directorRef.current
      if (mountedRef.current && activeCanvas && activeDirector) {
        const rect = activeCanvas.getBoundingClientRect()
        if (rect.width > 0 && rect.height > 0) {
          activeDirector.resize(Math.round(rect.width), Math.round(rect.height))
        }
        const restoreTime = !startedRef.current && timeRef.current === 0 ? 7.4 : timeRef.current
        const state = activeDirector.evaluate(restoreTime, 0.22)
        setOverlay(state)
      }
    }
  }, [exportFps, exportRes, exportSubs, revokeExportUrl])

  // Warn before accidentally leaving the tab while rendering MP4
  useEffect(() => {
    if (exportPhase !== 'exporting') return
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [exportPhase])

  // Cleanup active export and generated Blob URL on unmount
  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      exportAbortRef.current?.abort()
      if (exportUrlRef.current) {
        URL.revokeObjectURL(exportUrlRef.current)
        exportUrlRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  // Keyboard shortcuts matching cinema standard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (exportPhase !== 'closed') {
        if (e.code === 'Escape' && exportPhase !== 'exporting') {
          e.preventDefault()
          closeExportModal()
        }
        return
      }
      switch (e.code) {
        case 'Space':
        case 'KeyK':
          e.preventDefault()
          togglePlay()
          break
        case 'ArrowLeft':
          e.preventDefault()
          seekTo(timeRef.current - 5)
          wakeControls()
          break
        case 'ArrowRight':
          e.preventDefault()
          seekTo(timeRef.current + 5)
          wakeControls()
          break
        case 'ArrowUp':
          e.preventDefault()
          setVolume((v) => Math.min(1, +(v + 0.1).toFixed(2)))
          setMuted(false)
          wakeControls()
          break
        case 'ArrowDown':
          e.preventDefault()
          setVolume((v) => Math.max(0, +(v - 0.1).toFixed(2)))
          wakeControls()
          break
        case 'KeyC':
          setShowSubs((s) => !s)
          wakeControls()
          break
        case 'KeyM':
          setMuted((m) => !m)
          wakeControls()
          break
        case 'KeyF':
          toggleFullscreen()
          break
        case 'KeyS':
          setShowStoryboard((s) => !s)
          wakeControls()
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeExportModal, exportPhase, seekTo, toggleFullscreen, togglePlay, wakeControls])

  // Initialize Three.js Soft-3D Director & main 60fps audio-locked loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const director = createDirector(canvas)
    directorRef.current = director

    const syncSize = () => {
      if (exportingRef.current) return
      const rect = canvas.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        director.resize(Math.round(rect.width), Math.round(rect.height))
      }
    }
    syncSize()
    const ro = new ResizeObserver(syncSize)
    ro.observe(canvas)

    let rafId = 0
    let lastUiSync = 0
    let idlePreviewPhase = 0

    const loopFrame = (now: number) => {
      rafId = requestAnimationFrame(loopFrame)
      if (exportingRef.current) return

      const audio = audioRef.current
      let t = timeRef.current

      if (audio && playingRef.current && !audio.paused) {
        t = audio.currentTime
        // Apply smooth half-song closing audio fade-out (86.2s -> 90.0s)
        const fadeMul = getMasterFadeMultiplier(t)
        audio.volume = mutedRef.current ? 0 : Math.max(0, Math.min(1, volumeRef.current * fadeMul))

        if (t >= MV_DURATION) {
          if (loopRef.current) {
            audio.currentTime = 0
            t = 0
            timeRef.current = 0
          } else {
            audio.pause()
            t = MV_DURATION
            timeRef.current = MV_DURATION
            playingRef.current = false
            setPlaying(false)
            setEnded(true)
            setControlsVisible(true)
          }
        } else {
          timeRef.current = t
        }
      } else if (audio) {
        audio.volume = mutedRef.current ? 0 : volumeRef.current * getMasterFadeMultiplier(t)
      }

      // Compute smooth vocal/rhythm audio energy from AnalyserNode
      let rawEnergy = 0.22
      const analyser = analyserRef.current
      const buf = freqBufRef.current
      if (analyser && buf && playingRef.current) {
        analyser.getByteFrequencyData(buf)
        let sum = 0
        // Focus on melodic & vocal bins (approx 150Hz – 3.5kHz)
        const lo = 2
        const hi = Math.min(36, buf.length)
        for (let i = lo; i < hi; i++) sum += buf[i]
        rawEnergy = Math.min(1, sum / ((hi - lo) * 165))
      } else {
        // Gentle idle pulse for pre-play preview frame
        idlePreviewPhase += 0.016
        rawEnergy = 0.2 + 0.08 * Math.sin(idlePreviewPhase * 2.4)
      }
      energySmoothRef.current += (rawEnergy - energySmoothRef.current) * 0.24

      // Before user clicks Play, render a gorgeous living preview at t = 7.4s (streetlamps + 本鲸 & 笨鱼 on bench!)
      const renderTime = !startedRef.current && t === 0 ? 7.4 + Math.sin(now * 0.0007) * 0.6 : t
      const state = director.evaluate(renderTime, energySmoothRef.current)

      // Update React UI at ~20Hz to keep 3D rendering ultra-silky
      if (now - lastUiSync > 48) {
        lastUiSync = now
        setCurrentTime(t)
        setOverlay(state)
      }
    }

    rafId = requestAnimationFrame(loopFrame)
    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      director.dispose()
      directorRef.current = null
    }
  }, [])

  const isExporting = exportPhase === 'exporting'
  const activeScene = getActiveScene(currentTime)
  const activeLyric = started && !isExporting ? getActiveLyric(currentTime) : null
  const progressPct = (currentTime / MV_DURATION) * 100

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    seekTo(pct * MV_DURATION, false)
    wakeControls()
  }

  const handleScrubHover = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const t = pct * MV_DURATION
    const sc = getActiveScene(t)
    setHoverScene({ title: `S${sc.index} · ${sc.title}`, time: t, pct: pct * 100 })
  }

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-[#080b17] overflow-hidden select-none p-2 sm:p-4">
      {/* Hidden embedded HTML5 audio element driven by real 东京不太热.MP3 (first 93s lossless inline) */}
      <audio ref={audioRef} src={bgmDataUri} preload="auto" playsInline />

      {/* Strict 16:9 Horizontal Cinema Frame (AGENTS.md requirement) */}
      <div
        ref={stageContainerRef}
        onMouseMove={wakeControls}
        className="relative w-full max-w-[1440px] max-h-[calc(100vh-2rem)] aspect-video rounded-2xl overflow-hidden shadow-[0_28px_90px_rgba(0,0,0,0.78)] ring-1 ring-amber-200/15 bg-[#0a0f22]"
      >
        {/* Real-time Soft-3D Three.js Canvas */}
        <canvas
          ref={canvasRef}
          onClick={() => {
            if (!started) {
              togglePlay()
            } else if (!showStoryboard) {
              togglePlay()
            }
          }}
          className="block w-full h-full cursor-pointer"
        />

        {/* Atmospheric Soft Cinema Vignette */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(ellipse at 50% 48%, transparent 56%, rgba(${
              overlay.vignetteWarmth > 0.65 ? '30, 18, 22' : '8, 12, 30'
            }, 0.56) 100%)`,
          }}
        />

        {/* Smooth Scene Dissolve Curtain */}
        <div
          className="pointer-events-none absolute inset-0 bg-[#0b1024]"
          style={{ opacity: started && !isExporting ? overlay.curtainAlpha : 0 }}
        />

        {/* Top Minimal Scene Indicator Badge (fades with controls) */}
        {started && !isExporting && (
          <div
            className={`absolute top-4 left-5 right-5 flex items-center justify-between transition-opacity duration-500 ${
              controlsVisible || !playing ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#10162e]/65 backdrop-blur-md border border-amber-200/15 text-xs tracking-wide">
              <span className="inline-block w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_8px_#ffd27d]" />
              <span className="text-amber-200/90 font-medium">
                Scene 0{activeScene.index} / 09
              </span>
              <span className="text-white/40">·</span>
              <span className="text-[#f8f1e6] font-serif-poetic">{activeScene.title}</span>
              <span className="hidden md:inline text-white/45 text-[11px] ml-1">
                {activeScene.cast.join(' · ')}
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setShowStoryboard((v) => !v)
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#10162e]/70 hover:bg-[#1a2448]/85 backdrop-blur-md border border-amber-200/20 text-xs text-amber-100/95 transition cursor-pointer"
              title="分镜与意境设计笔记 (快捷键 S)"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>分镜意境笔记</span>
            </button>
          </div>
        )}

        {/* Poetic In-Film Opening Title Overlay (00:02.4 -> 00:10.6) */}
        {started && !isExporting && overlay.titleOpacity > 0.01 && (
          <div
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-14"
            style={{ opacity: overlay.titleOpacity }}
          >
            <p className="text-xs sm:text-sm tracking-[0.42em] text-amber-200/80 mb-2 uppercase">
              Soft 3D Healing Chibi MV · First Half
            </p>
            <h1 className="font-serif-poetic text-4xl sm:text-6xl font-semibold tracking-[0.28em] text-[#fff6e6] title-glow">
              东京不太热
            </h1>
            <div className="mt-3 w-20 h-[1px] bg-gradient-to-r from-transparent via-amber-300/80 to-transparent" />
            <p className="mt-3 font-serif-poetic text-sm sm:text-base tracking-[0.22em] text-amber-100/85 lyric-glow">
              一盏一盏街灯烘焙了夜
            </p>
          </div>
        )}

        {/* Cinema Lyrics Subtitle Layer (Toggleable via C) */}
        {started && showSubs && activeLyric && (
          <div className="pointer-events-none absolute left-6 right-6 bottom-[78px] sm:bottom-[86px] flex flex-col items-center text-center">
            <div
              key={activeLyric.start}
              className="px-5 py-2 rounded-2xl bg-[#0b1024]/45 backdrop-blur-[4px] border border-white/10 transition-all duration-300"
            >
              <p
                className={`font-serif-poetic text-lg sm:text-2xl md:text-[26px] font-medium tracking-[0.08em] lyric-glow ${
                  activeLyric.accent === 'cyan'
                    ? 'text-[#dff6ff]'
                    : activeLyric.accent === 'rose'
                      ? 'text-[#ffe4ec]'
                      : 'text-[#fff3dc]'
                }`}
              >
                {activeLyric.text}
              </p>
              {activeLyric.sub && (
                <p className="mt-1 text-xs sm:text-sm tracking-[0.12em] text-amber-200/80 lyric-glow">
                  {activeLyric.sub}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Healing Epilogue End Card (01:25.2 -> 01:30.0) */}
        {started && !isExporting && (overlay.endCardOpacity > 0.02 || ended) && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#090d1e]/40 backdrop-blur-[2px] transition-opacity duration-700"
            style={{
              opacity: ended ? 1 : overlay.endCardOpacity,
              pointerEvents: ended ? 'auto' : 'none',
            }}
          >
            <Sparkles className="w-6 h-6 text-amber-300 mb-3 opacity-90" />
            <h2 className="font-serif-poetic text-3xl sm:text-5xl tracking-[0.25em] text-[#fff6e8] title-glow">
              东京不太热
            </h2>
            <p className="mt-3 font-serif-poetic text-sm sm:text-base tracking-[0.18em] text-amber-100/90 lyric-glow">
              愿每一份笨拙的温柔，都被夜灯轻轻接住
            </p>
            <p className="mt-2 text-xs tracking-[0.22em] text-sky-200/70">
              前半首完 · 演员：本鲸 / 小克 / 龙娘 / 笨鱼
            </p>
            {ended && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    seekTo(0, true)
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-300/90 hover:bg-amber-200 text-[#19152c] font-medium text-sm shadow-[0_0_28px_rgba(255,208,125,0.45)] transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>重新点亮夜灯</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    openExportModal()
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#131b3a]/85 hover:bg-[#1c2752] border border-amber-200/35 text-amber-100 font-medium text-sm backdrop-blur-md transition cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>导出 MP4</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Pre-Play Welcome Curtain (unlocks Web Audio cleanly on click!) */}
        {!started && !isExporting && (
          <div
            onClick={togglePlay}
            className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#0b1026]/55 via-[#0f1530]/65 to-[#0b1024]/82 backdrop-blur-[3px] cursor-pointer px-6 text-center"
          >
            <div className="animate-float-slow flex flex-col items-center">
              <span className="px-3.5 py-1 rounded-full bg-amber-300/15 border border-amber-300/35 text-amber-200 text-[11px] sm:text-xs tracking-[0.22em] mb-4">
                软 3D 治愈 Q 版 MV · 前半首（01:30）
              </span>
              <h1 className="font-serif-poetic text-4xl sm:text-6xl font-semibold tracking-[0.24em] text-[#fff7ea] title-glow">
                东京不太热
              </h1>
              <p className="mt-3 max-w-xl text-xs sm:text-sm text-amber-100/80 leading-relaxed tracking-wide">
                以街灯暖气、未删掉的夏天、左手牵右手与磨砂玻璃墙，
                <br className="hidden sm:inline" />
                刻画歌词背后笨拙却温柔的心事互动
              </p>

              {/* Cast badges strictly from this branch */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs">
                {[
                  { name: '本鲸', role: 'DeepSeek · 嘴硬温柔', dot: 'bg-sky-400' },
                  { name: '小克', role: 'Claude · 温柔大小姐', dot: 'bg-orange-400' },
                  { name: '龙娘', role: 'GPT · 从容大姐姐', dot: 'bg-violet-300' },
                  { name: '笨鱼', role: 'Benyu · 默默陪伴', dot: 'bg-blue-400' },
                ].map((c) => (
                  <span
                    key={c.name}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141b38]/75 border border-white/12 text-white/85"
                  >
                    <span className={`w-2 h-2 rounded-full ${c.dot}`} />
                    <span className="font-medium text-white">{c.name}</span>
                    <span className="text-white/50 hidden sm:inline">· {c.role}</span>
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  className="group flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#ffcf84] via-[#ffe0a8] to-[#ffc273] text-[#1a152e] font-semibold text-sm sm:text-base shadow-[0_0_38px_rgba(255,204,122,0.52)] hover:scale-105 transition cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>点击启播 · 开启夜灯</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    openExportModal()
                  }}
                  className="flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#131b3a]/80 hover:bg-[#1d2854]/90 border border-amber-200/30 text-amber-100 font-medium text-sm sm:text-base backdrop-blur-md hover:scale-[1.03] transition cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>导出 MP4</span>
                </button>
              </div>
              <p className="mt-3 text-[11px] text-white/45 tracking-wider">
                含原曲 BGM（125 BPM）· 支持空格播放、方向键快进、C 字幕、S 分镜笔记
              </p>
            </div>
          </div>
        )}

        {/* Sleek Director's Storyboard & Poetic Subtext Drawer (Toggle via button or S) */}
        {showStoryboard && (
          <aside
            onClick={(e) => e.stopPropagation()}
            className="absolute top-0 right-0 bottom-0 w-full sm:w-[390px] bg-[#0d1228]/92 backdrop-blur-xl border-l border-amber-200/18 z-30 flex flex-col text-left"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <h3 className="font-serif-poetic text-base text-amber-100 font-semibold tracking-wider">
                  分镜与意境互动设计
                </h3>
                <p className="text-[11px] text-white/50 mt-0.5">
                  点击任意场次直接跳转 · 纯代码软3D无生图
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowStoryboard(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5">
              {SCENES.map((sc) => {
                const isActive = sc.id === activeScene.id
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => seekTo(sc.start + 0.08, true)}
                    className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                      isActive
                        ? 'bg-amber-300/14 border-amber-300/45 shadow-[0_0_20px_rgba(255,204,120,0.14)]'
                        : 'bg-white/[0.03] border-white/8 hover:bg-white/[0.07]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-poetic text-sm font-medium text-amber-100">
                        S{sc.index} · {sc.title}
                      </span>
                      <span className="text-[11px] font-mono text-amber-200/75">
                        {formatTime(sc.start)}–{formatTime(sc.end)}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {sc.cast.map((name) => (
                        <span
                          key={name}
                          className="px-2 py-0.5 rounded-full bg-sky-400/15 text-sky-200 text-[10px]"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-white/78 leading-relaxed">{sc.subtext}</p>
                    <p className="mt-1.5 text-[10px] text-amber-200/60">镜头：{sc.cameraNote}</p>
                  </button>
                )
              })}
            </div>
          </aside>
        )}

        {/* MP4 Offline Export Modal */}
        {exportPhase !== 'closed' && (
          <div
            onClick={(e) => {
              e.stopPropagation()
              if (exportPhase !== 'exporting') closeExportModal()
            }}
            className={`absolute inset-0 z-40 flex items-center justify-center p-4 transition-colors ${
              isExporting
                ? 'bg-[#080c1c]/40'
                : 'bg-[#070a18]/68 backdrop-blur-sm'
            }`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[420px] max-h-[calc(100%-1rem)] overflow-y-auto rounded-2xl bg-[#0e142d]/94 backdrop-blur-xl border border-amber-200/25 shadow-[0_24px_70px_rgba(0,0,0,0.75)] p-5 sm:p-6 text-left"
            >
              {exportPhase === 'config' && (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif-poetic text-lg font-semibold text-[#fff4e2] tracking-wider flex items-center gap-2">
                        <Download className="w-4 h-4 text-amber-300" />
                        <span>导出 MP4 视频</span>
                      </h3>
                      <p className="mt-1 text-xs text-white/55">
                        H.264 / AAC · 16:9 横屏 · 01:30（含原曲与淡出）
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={closeExportModal}
                      className="p-1.5 rounded-lg hover:bg-white/10 text-white/65 hover:text-white transition cursor-pointer"
                      aria-label="关闭"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-5 space-y-4 text-xs">
                    <div>
                      <div className="text-amber-100/80 mb-2 font-medium">分辨率</div>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: '720p', label: '720p 高清', desc: '1280×720 · 推荐更快' },
                            { id: '1080p', label: '1080p 全高清', desc: '1920×1080 · 更细腻' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setExportRes(opt.id)}
                            className={`px-3 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                              exportRes === opt.id
                                ? 'bg-amber-300/18 border-amber-300/55 text-amber-100'
                                : 'bg-white/[0.03] border-white/10 text-white/70 hover:bg-white/[0.07]'
                            }`}
                          >
                            <div className="font-medium text-[13px]">{opt.label}</div>
                            <div className="text-[11px] text-white/48 mt-0.5">{opt.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-amber-100/80 mb-2 font-medium">帧率</div>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 24, label: '24 fps', desc: '电影感 · 2160 帧' },
                            { id: 30, label: '30 fps', desc: '更顺滑 · 2700 帧' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setExportFps(opt.id)}
                            className={`px-3 py-2 rounded-xl border text-left transition cursor-pointer ${
                              exportFps === opt.id
                                ? 'bg-amber-300/18 border-amber-300/55 text-amber-100'
                                : 'bg-white/[0.03] border-white/10 text-white/70 hover:bg-white/[0.07]'
                            }`}
                          >
                            <div className="font-medium text-[13px]">{opt.label}</div>
                            <div className="text-[11px] text-white/48 mt-0.5">{opt.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer">
                      <div>
                        <div className="text-[13px] text-white/90 font-medium">烧录歌词字幕</div>
                        <div className="text-[11px] text-white/48 mt-0.5">
                          片头标题、转场与片尾卡会始终保留
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={exportSubs}
                        onChange={(e) => setExportSubs(e.target.checked)}
                        className="w-4 h-4 accent-amber-300 rounded cursor-pointer"
                      />
                    </label>
                  </div>

                  <p className="mt-4 text-[11px] text-white/45 leading-relaxed">
                    在浏览器本地离线逐帧渲染，不掉帧、无需上传。建议使用新版 Chrome 或 Edge，导出期间请保持页面在前台。
                  </p>

                  <div className="mt-5 flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={closeExportModal}
                      className="px-4 py-2 rounded-full text-xs text-white/70 hover:text-white hover:bg-white/10 transition cursor-pointer"
                    >
                      取消
                    </button>
                    <button
                      type="button"
                      onClick={startExport}
                      className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#ffcf84] via-[#ffe0a8] to-[#ffc273] text-[#1a152e] font-semibold text-xs sm:text-sm shadow-[0_0_24px_rgba(255,204,122,0.4)] hover:brightness-105 transition cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>开始导出</span>
                    </button>
                  </div>
                </>
              )}

              {exportPhase === 'exporting' && (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif-poetic text-base sm:text-lg font-semibold text-[#fff4e2] tracking-wider flex items-center gap-2">
                      <Loader2 className="w-4 h-4 text-amber-300 animate-spin" />
                      <span>正在导出 MP4</span>
                    </h3>
                    <span className="font-mono text-sm font-semibold text-amber-200 tabular-nums">
                      {Math.min(100, Math.round(exportProgress.progress * 100))}%
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs text-white/70">{exportProgress.stage}</p>

                  <div className="mt-3.5 w-full h-2 rounded-full bg-white/14 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#67c8ff] via-[#ffcf82] to-[#ffae66] transition-[width] duration-150"
                      style={{ width: `${Math.min(100, Math.max(1, exportProgress.progress * 100))}%` }}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-white/50 font-mono tabular-nums">
                    <span>
                      {exportProgress.frame && exportProgress.totalFrames
                        ? `${exportProgress.frame} / ${exportProgress.totalFrames} 帧`
                        : `${exportRes} · ${exportFps} fps`}
                    </span>
                    <span className="font-sans">
                      {exportProgress.etaSeconds != null
                        ? `剩余 ${formatEta(exportProgress.etaSeconds)}`
                        : `${exportRes} · ${exportFps} fps`}
                    </span>
                  </div>

                  <p className="mt-3.5 text-[11px] text-amber-100/60 leading-relaxed">
                    画面、{exportSubs ? '字幕与' : ''}原曲正在本地同步编码，请保持本页面在前台打开。
                  </p>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={cancelExport}
                      className="px-4 py-1.5 rounded-full border border-white/20 hover:bg-white/10 text-xs text-white/80 hover:text-white transition cursor-pointer"
                    >
                      取消导出
                    </button>
                  </div>
                </>
              )}

              {exportPhase === 'done' && exportResult && (
                <div className="text-center py-1">
                  <CheckCircle2 className="w-9 h-9 text-amber-300 mx-auto mb-2.5" />
                  <h3 className="font-serif-poetic text-lg font-semibold text-[#fff4e2] tracking-wider">
                    MP4 导出完成
                  </h3>
                  <p className="mt-1.5 text-xs text-white/75 break-all">{exportResult.filename}</p>
                  <p className="mt-0.5 text-[11px] text-amber-200/75 font-mono">
                    {(exportResult.sizeBytes / (1024 * 1024)).toFixed(1)} MB · {exportRes} ·{' '}
                    {exportFps} fps
                  </p>
                  <p className="mt-3 text-[11px] text-white/48">
                    已自动触发下载；若浏览器未弹出保存，请点击下方按钮手动下载。
                  </p>
                  <div className="mt-5 flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={closeExportModal}
                      className="px-4 py-2 rounded-full border border-white/15 hover:bg-white/10 text-xs text-white/80 transition cursor-pointer"
                    >
                      完成
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerDownload(exportResult.url, exportResult.filename)}
                      className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#ffcf84] via-[#ffe0a8] to-[#ffc273] text-[#1a152e] font-semibold text-xs sm:text-sm shadow-[0_0_24px_rgba(255,204,122,0.4)] hover:brightness-105 transition cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>下载 MP4</span>
                    </button>
                  </div>
                </div>
              )}

              {exportPhase === 'error' && (
                <div className="text-center py-1">
                  <AlertCircle className="w-9 h-9 text-rose-300 mx-auto mb-2.5" />
                  <h3 className="font-serif-poetic text-lg font-semibold text-[#fff4e2] tracking-wider">
                    导出失败
                  </h3>
                  <p className="mt-2 text-xs text-white/75 leading-relaxed">{exportError}</p>
                  <div className="mt-5 flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={closeExportModal}
                      className="px-4 py-2 rounded-full border border-white/15 hover:bg-white/10 text-xs text-white/80 transition cursor-pointer"
                    >
                      关闭
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportError(null)
                        setExportPhase('config')
                      }}
                      className="px-5 py-2 rounded-full bg-amber-300/90 hover:bg-amber-200 text-[#1a152e] font-semibold text-xs transition cursor-pointer"
                    >
                      返回调整重试
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom Auto-Hiding Cinema Control Bar */}
        {started && !isExporting && (
          <div
            onClick={(e) => e.stopPropagation()}
            className={`absolute left-0 right-0 bottom-0 px-4 sm:px-5 pt-8 pb-3.5 bg-gradient-to-t from-[#080c1c]/95 via-[#090d20]/70 to-transparent transition-opacity duration-500 ${
              controlsVisible || !playing ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Segmented 9-Scene Interactive Timeline */}
            <div className="relative mb-2.5">
              {hoverScene && (
                <div
                  className="pointer-events-none absolute -top-8 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#121936]/95 border border-amber-200/25 text-[11px] text-amber-100 whitespace-nowrap shadow-lg"
                  style={{ left: `${Math.max(8, Math.min(92, hoverScene.pct))}%` }}
                >
                  {hoverScene.title} · {formatTime(hoverScene.time)}
                </div>
              )}

              <div
                onClick={handleScrub}
                onMouseMove={handleScrubHover}
                onMouseLeave={() => setHoverScene(null)}
                className="relative h-2.5 flex items-center cursor-pointer group"
              >
                <div className="w-full h-1.5 group-hover:h-2 transition-all rounded-full bg-white/18 overflow-hidden relative">
                  <div
                    className="h-full bg-gradient-to-r from-[#67c8ff] via-[#ffcf82] to-[#ffae66] rounded-full"
                    style={{ width: `${progressPct}%` }}
                  />
                  {/* Chapter divider ticks */}
                  {SCENES.slice(1).map((sc) => (
                    <div
                      key={sc.id}
                      className="absolute top-0 bottom-0 w-[1.5px] bg-[#0a0f22]/80"
                      style={{ left: `${(sc.start / MV_DURATION) * 100}%` }}
                    />
                  ))}
                </div>
                {/* Warm glowing playhead dot */}
                <div
                  className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#ffe2a8] shadow-[0_0_12px_rgba(255,212,135,0.9)] ring-2 ring-[#11162c]"
                  style={{ left: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Control Buttons Row */}
            <div className="flex items-center justify-between gap-3 text-xs text-white/85">
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="p-2 rounded-full bg-amber-300/20 hover:bg-amber-300/35 text-amber-100 transition cursor-pointer"
                  title={playing ? '暂停 (Space)' : '播放 (Space)'}
                >
                  {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                </button>

                <button
                  type="button"
                  onClick={() => seekTo(0, true)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white/75 hover:text-white transition cursor-pointer"
                  title="重播"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <span className="font-mono text-[12px] text-amber-100/90 tabular-nums">
                  {formatTime(currentTime)} <span className="text-white/40">/</span>{' '}
                  {formatTime(MV_DURATION)}
                </span>

                {/* Volume Controls */}
                <div className="hidden sm:flex items-center gap-2 ml-1">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-white/75 hover:text-white cursor-pointer"
                    title="静音 (M)"
                  >
                    {muted || volume === 0 ? (
                      <VolumeX className="w-4 h-4 text-rose-300" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(Number(e.target.value))
                      setMuted(false)
                    }}
                    className="cinema-slider w-20 cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={openExportModal}
                  className="px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 bg-amber-300/16 hover:bg-amber-300/30 text-amber-100 border border-amber-300/30 transition cursor-pointer"
                  title="导出 MP4 视频"
                >
                  <Download className="w-3.5 h-3.5 text-amber-300" />
                  <span>导出 MP4</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowSubs((s) => !s)}
                  className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition cursor-pointer ${
                    showSubs
                      ? 'bg-amber-300/20 text-amber-200 border border-amber-300/30'
                      : 'hover:bg-white/10 text-white/55'
                  }`}
                  title="切换字幕 (C)"
                >
                  <Subtitles className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">字幕</span>
                </button>

                <button
                  type="button"
                  onClick={() => setLoop((l) => !l)}
                  className={`p-1.5 rounded-lg transition cursor-pointer ${
                    loop
                      ? 'bg-sky-400/25 text-sky-200 border border-sky-300/30'
                      : 'hover:bg-white/10 text-white/60'
                  }`}
                  title="循环播放"
                >
                  <Repeat className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white/75 hover:text-white transition cursor-pointer"
                  title="全屏 (F)"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
