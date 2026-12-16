import { useCallback, useEffect, useRef, useState } from 'react'
import songUrl from './assets/song.mp3'
import { CHAPTERS, DURATION, LYRICS, clamp, win } from './film/base'
import { Stage } from './film/stage'
import { direct } from './film/scenes3'
import ExportModal from './ExportModal'

const POSTER_T = 93.62
const params = new URLSearchParams(typeof location !== 'undefined' ? location.search : '')
const DEBUG_T = params.get('t') !== null ? Number(params.get('t')) : null

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`

function Icon({ d, fill = false }: { d: string; fill?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[1.25em] w-[1.25em]" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={fill ? 0 : 2} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}
const I = {
  play: 'M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z',
  pause: 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z',
  vol: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4zM15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12',
  mute: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4zM16 9.5l5 5M21 9.5l-5 5',
  full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  list: 'M5 7h14M5 12h14M5 17h9',
  cc: 'M4 6h16v12H4zM8 13.5h3M13 13.5h3M8 10.5h8',
  replay: 'M4 12a8 8 0 1 0 2.6-5.9M4 4.5V9h4.5',
  download: 'M12 4v11m0 0l-4-4m4 4l4-4M5 19h14',
}

export default function App() {
  const frameRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const stageRef = useRef<Stage | null>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const fadeRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const chapRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const timeRef = useRef<HTMLSpanElement>(null)
  const clock = useRef({ t: 0, at: 0 })
  const startedRef = useRef(DEBUG_T !== null)
  const hideTimer = useRef(0)

  const [ready, setReady] = useState(false)
  const [src, setSrc] = useState('')
  const [error, setError] = useState('')
  const [started, setStarted] = useState(DEBUG_T !== null)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [muted, setMuted] = useState(false)
  const [lyricsOn, setLyricsOn] = useState(true)
  const [line, setLine] = useState(-1)
  const [chapter, setChapter] = useState(0)
  const [menu, setMenu] = useState(false)
  const [ui, setUi] = useState(true)
  const [exportOpen, setExportOpen] = useState(false)
  const exportBusyRef = useRef(false)
  const lineRef = useRef(-1)
  const chapterRef = useRef(0)

  /* ---------- 音频：内联数据转成 Blob，保证各浏览器都能拖动进度 ---------- */
  useEffect(() => {
    let url = ''
    let dead = false
    fetch(songUrl)
      .then(r => r.blob())
      .then(b => {
        if (dead) return
        url = URL.createObjectURL(b)
        setSrc(url)
      })
      .catch(() => setSrc(songUrl))
    return () => {
      dead = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [])

  /* ---------- 舞台 ---------- */
  useEffect(() => {
    let dead = false
    let raf = 0
    let ro: ResizeObserver | null = null
    const boot = async () => {
      try {
        await Promise.race([document.fonts.load('40px KuaiLe', '反乌托邦下一班'), new Promise(r => setTimeout(r, 2500))])
        const stage = await Stage.create(canvasRef.current!)
        if (dead) return
        stageRef.current = stage
        const fit = () => {
          const el = frameRef.current
          if (!el) return
          const w = el.clientWidth
          const h = el.clientHeight
          if (w < 2 || h < 2) return
          stage.resize(w, h, Math.max(0.5, Math.min(window.devicePixelRatio || 1, 2, 1920 / w)))
        }
        fit()
        ro = new ResizeObserver(fit)
        ro.observe(frameRef.current!)
        const loop = () => {
          raf = requestAnimationFrame(loop)
          if (exportBusyRef.current) return
          const audio = audioRef.current
          let t = POSTER_T
          if (DEBUG_T !== null) t = (window as unknown as { __t?: number }).__t ?? DEBUG_T
          else if (startedRef.current && audio) {
            const now = performance.now() / 1000
            const at = audio.currentTime
            if (audio.paused || audio.seeking) {
              clock.current = { t: at, at: now }
              t = at
            } else {
              const guess = clock.current.t + (now - clock.current.at)
              if (Math.abs(guess - at) > 0.09) clock.current = { t: at, at: now }
              t = clock.current.t + (now - clock.current.at)
            }
          }
          t = clamp(t, 0, DURATION)
          direct(stage, t)
          const fx = stage.fx
          const live = startedRef.current
          if (flashRef.current) {
            flashRef.current.style.opacity = String(live ? fx.flash : 0)
            flashRef.current.style.background = fx.flashC
          }
          if (fadeRef.current) {
            fadeRef.current.style.opacity = String(live ? fx.fade : 0)
            fadeRef.current.style.background = fx.fadeC
          }
          if (titleRef.current) titleRef.current.style.opacity = String(live ? fx.title : 0)
          if (endRef.current) endRef.current.style.opacity = String(live ? fx.end : 0)
          if (!live) return
          // 字幕
          let li = -1
          for (let i = 0; i < LYRICS.length; i++) if (t >= LYRICS[i].a - 0.12 && t < LYRICS[i].b - 0.04) li = i
          if (li !== lineRef.current) {
            lineRef.current = li
            setLine(li)
          }
          if (li >= 0 && fillRef.current) {
            const L = LYRICS[li]
            fillRef.current.style.setProperty('--p', `${clamp((t - L.a) / Math.max(0.4, L.b - L.a - 0.25)) * 106 - 3}%`)
          }
          // 章节
          let ci = 0
          for (let i = 0; i < CHAPTERS.length; i++) if (t >= CHAPTERS[i].t - 0.05) ci = i
          if (ci !== chapterRef.current) {
            chapterRef.current = ci
            setChapter(ci)
          }
          if (chapRef.current) chapRef.current.style.opacity = String(ci === 0 ? 0 : win(t, CHAPTERS[ci].t + 0.15, CHAPTERS[ci].t + 3.4, 0.5))
          if (barRef.current) barRef.current.style.width = `${(t / DURATION) * 100}%`
          if (timeRef.current) timeRef.current.textContent = `${fmt(t)} / ${fmt(DURATION)}`
        }
        loop()
        setReady(true)
        ;(window as unknown as { __ready?: boolean }).__ready = true
      } catch (e) {
        console.error(e)
        setError('这个浏览器无法打开 WebGL 舞台，请换用新版 Chrome / Edge / Safari。')
      }
    }
    boot()
    return () => {
      dead = true
      cancelAnimationFrame(raf)
      ro?.disconnect()
      stageRef.current?.dispose()
      stageRef.current = null
    }
  }, [])

  /* ---------- 播放控制 ---------- */
  const poke = useCallback(() => {
    setUi(true)
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setUi(false), 2600)
  }, [])
  const start = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    startedRef.current = true
    setStarted(true)
    setEnded(false)
    a.currentTime = 0
    void a.play()
    poke()
  }, [poke])
  const toggle = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    if (!startedRef.current) return start()
    if (a.ended) {
      a.currentTime = 0
      setEnded(false)
    }
    if (a.paused) void a.play()
    else a.pause()
    poke()
  }, [start, poke])
  const seek = useCallback(
    (t: number) => {
      const a = audioRef.current
      if (!a || !startedRef.current) return
      a.currentTime = clamp(t, 0, DURATION - 0.05)
      setEnded(false)
      poke()
    },
    [poke]
  )
  const fullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen?.()
  }, [])
  const openExport = useCallback(() => {
    audioRef.current?.pause()
    setMenu(false)
    setExportOpen(true)
    setUi(true)
    window.clearTimeout(hideTimer.current)
  }, [])
  const handleBusyChange = useCallback((busy: boolean) => {
    exportBusyRef.current = busy
  }, [])
  const closeExport = useCallback(() => {
    setExportOpen(false)
    poke()
  }, [poke])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (exportOpen) return
      const a = audioRef.current
      if (!a) return
      if (e.code === 'Space' || e.key === 'k') {
        e.preventDefault()
        toggle()
      } else if (e.key === 'ArrowRight') seek(a.currentTime + 5)
      else if (e.key === 'ArrowLeft') seek(a.currentTime - 5)
      else if (e.key === 'm') setMuted(m => !m)
      else if (e.key === 'f') fullscreen()
      else if (e.key === 'l' || e.key === 'c') setLyricsOn(v => !v)
      else if (e.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [toggle, seek, fullscreen, exportOpen])
  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted
  }, [muted])

  const onSeekBar = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    seek(((e.clientX - r.left) / r.width) * DURATION)
  }
  const showUi = ui || !playing || menu || exportOpen
  const cur = line >= 0 ? LYRICS[line].text : ''
  const debug = DEBUG_T !== null

  return (
    <div className="stage-bg flex h-full w-full items-center justify-center" onPointerMove={poke}>
      <audio ref={audioRef} src={src || undefined} preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setEnded(true)} />
      <div ref={frameRef} className={`frame relative overflow-hidden bg-[#0a0e22] ${showUi || !started ? '' : 'cursor-none'}`} onClick={() => (menu ? setMenu(false) : started && toggle())}>
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        <div className="vignette pointer-events-none absolute inset-0" />
        <div ref={flashRef} className="pointer-events-none absolute inset-0 opacity-0" />

        {/* 片头小标题 */}
        <div ref={titleRef} className="cute pointer-events-none absolute left-[4.2cqw] top-[5cqh] opacity-0">
          <div className="title-chip">
            <span className="text-[3.6cqw] leading-none">反乌托邦</span>
            <span className="mt-[0.8cqw] block text-[1.25cqw] tracking-[0.3em] text-[#ffe2b0]">至少我还在为你而歌唱</span>
          </div>
        </div>
        {/* 章节名 */}
        <div ref={chapRef} className="cute chapter pointer-events-none absolute left-[4.2cqw] top-[5cqh] opacity-0">
          <span className="chapter-no">{String(chapter + 1).padStart(2, '0')}</span>
          {CHAPTERS[chapter].name}
        </div>
        {/* 片尾 */}
        <div ref={endRef} className="cute pointer-events-none absolute inset-x-0 top-[9cqh] text-center opacity-0">
          <div className="end-title">反乌托邦</div>
          <div className="end-sub">活下去 · 你的歌声我永远能听见</div>
        </div>

        {/* 字幕 */}
        {started && lyricsOn && cur && (
          <div key={line} className={`cute lyric pointer-events-none absolute inset-x-0 flex justify-center ${showUi && !debug ? 'bottom-[15cqh]' : 'bottom-[7.2cqh]'}`}>
            <div className="lyric-grid">
              <span className="lyric-stroke">{cur}</span>
              <span ref={fillRef} className="lyric-fill">
                {cur}
              </span>
            </div>
          </div>
        )}
        <div ref={fadeRef} className="pointer-events-none absolute inset-0 opacity-0" />

        {/* 封面 */}
        {!started && (
          <div className="cover absolute inset-0 flex flex-col items-center justify-between pb-[7cqh] pt-[8cqh]" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center">
              <div className="cute cover-kicker">本鲸 × 小克 · 治愈软 3D MV</div>
              <h1 className="cute cover-title">反乌托邦</h1>
              <p className="cute cover-sub">至少我还在为你而歌唱</p>
            </div>
            <div className="flex flex-col items-center">
              <button className="cute play-btn" disabled={!ready || !src} onClick={start}>
                <Icon d={I.play} fill />
                {ready && src ? '播放' : error ? '无法播放' : '正在准备舞台…'}
              </button>
              {error ? <p className="cute mt-[1.5cqw] max-w-[60cqw] text-center text-[1.3cqw] text-rose-200">{error}</p> : <p className="cute cover-hint">空格 播放 / 暂停 · ← → 快退快进 · F 全屏 · L 字幕</p>}
            </div>
          </div>
        )}

        {/* 右上角导出 MP4 按钮 */}
        {!debug && (
          <button
            type="button"
            disabled={!ready || !src}
            aria-label="导出 MP4"
            onClick={e => {
              e.stopPropagation()
              openExport()
            }}
            className={`export-btn absolute right-[2.2cqw] top-[3.2cqh] z-20 transition-opacity duration-300 ${
              !started || showUi ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <Icon d={I.download} />
            导出 MP4
          </button>
        )}

        {/* 片尾重播 */}
        {started && ended && (
          <div className="absolute inset-0 flex items-end justify-center gap-[1.8cqw] pb-[20cqh]" onClick={e => e.stopPropagation()}>
            <button className="cute play-btn" onClick={start}>
              <Icon d={I.replay} />
              再看一遍
            </button>
            <button type="button" className="export-btn-end" onClick={openExport}>
              <Icon d={I.download} />
              导出 MP4
            </button>
          </div>
        )}

        {/* 控制条 */}
        {started && !debug && (
          <div className={`controls absolute inset-x-0 bottom-0 transition-opacity duration-300 ${showUi ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={e => e.stopPropagation()}>
            <div className="seek" onPointerDown={onSeekBar} onPointerMove={e => e.buttons === 1 && onSeekBar(e)}>
              <div className="seek-track">
                <div ref={barRef} className="seek-fill" />
                {CHAPTERS.slice(1).map(c => (
                  <i key={c.t} className="seek-mark" style={{ left: `${(c.t / DURATION) * 100}%` }} />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-[1.1cqw] px-[1.6cqw] pb-[1.1cqw] text-[1.25cqw] text-white">
              <button className="ctl" onClick={toggle} aria-label={playing ? '暂停' : '播放'}>
                <Icon d={playing ? I.pause : I.play} fill />
              </button>
              <span ref={timeRef} className="tabular-nums text-white/85">
                0:00 / {fmt(DURATION)}
              </span>
              <span className="cute ml-[0.6cqw] text-white/70">
                {String(chapter + 1).padStart(2, '0')} · {CHAPTERS[chapter].name}
              </span>
              <span className="flex-1" />
              <div className="relative">
                <button className={`ctl ${menu ? 'ctl-on' : ''}`} onClick={() => setMenu(v => !v)} aria-label="章节">
                  <Icon d={I.list} />
                </button>
                {menu && (
                  <div className="cute menu absolute bottom-[130%] right-0">
                    {CHAPTERS.map((c, i) => (
                      <button
                        key={c.t}
                        className={`menu-item ${i === chapter ? 'menu-on' : ''}`}
                        onClick={() => {
                          seek(c.t + 0.01)
                          setMenu(false)
                          if (audioRef.current?.paused) void audioRef.current.play()
                        }}
                      >
                        <span className="tabular-nums opacity-60">{fmt(c.t)}</span>
                        {c.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className={`ctl ${lyricsOn ? 'ctl-on' : ''}`} onClick={() => setLyricsOn(v => !v)} aria-label="字幕">
                <Icon d={I.cc} />
              </button>
              <button className="ctl" onClick={() => setMuted(m => !m)} aria-label="静音">
                <Icon d={muted ? I.mute : I.vol} />
              </button>
              <button className="ctl" onClick={fullscreen} aria-label="全屏">
                <Icon d={I.full} />
              </button>
            </div>
          </div>
        )}
      </div>
      {exportOpen && (
        <ExportModal
          chapter={started ? chapter : 0}
          defaultSubtitles={lyricsOn}
          onBusyChange={handleBusyChange}
          onClose={closeExport}
        />
      )}
    </div>
  )
}
