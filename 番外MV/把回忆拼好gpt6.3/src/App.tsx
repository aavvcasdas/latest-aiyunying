import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Captions,
  ChevronLeft,
  Clapperboard,
  Download,
  ListMusic,
  Maximize,
  Minimize,
  MousePointerClick,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { TitleArt, WhaleMark } from './Lettering'
import { Drawer, type Panel } from './Drawer'
import { ExportModal } from './ExportModal'
import { openTheater } from './film/engine'
import { currentLine, duration, lyrics } from './film/score'
import { chapterAt, chapters, timecode } from './film/chapters'
import { clamp } from './film/math'
import songUrl from './media/audio/memories.mp3'

type Screen = 'cover' | 'film' | 'end'

function Subtitles({ seconds, index }: { seconds: number; index: number }) {
  const cue = lyrics[index]
  if (!cue) return null
  return (
    <div className="subtitles" key={cue.start} aria-label={cue.text}>
      {Array.from(cue.text).map((letter, i) => {
        const onset = seconds - cue.times[i]
        return (
          <span
            key={i}
            className={onset >= 0 ? 'sung' : ''}
            style={{
              transform: `translateY(${-Math.sin(Math.PI * clamp(onset / 0.32)) * 0.09}em)`,
            }}
          >
            {letter}
          </span>
        )
      })}
    </div>
  )
}

function SeekBar({ time, seek }: { time: number; seek: (t: number) => void }) {
  const [hover, setHover] = useState<number | null>(null)
  const position = clamp(time / duration) * 100
  return (
    <div
      className="seek relative flex-1"
      onPointerLeave={() => setHover(null)}
      onPointerMove={e => {
        const box = e.currentTarget.getBoundingClientRect()
        setHover(clamp((e.clientX - box.left) / box.width))
      }}
    >
      <div className="seek-track">
        <div className="played" style={{ width: `${position}%` }} />
        {chapters.slice(1).map(c => (
          <i key={c.at} style={{ left: `${(c.at / duration) * 100}%` }} />
        ))}
        <div className="handle" style={{ left: `${position}%` }} />
      </div>
      {hover !== null && (
        <div className="seek-tooltip" style={{ left: `${clamp(hover, 0.12, 0.88) * 100}%` }}>
          {timecode(hover * duration)}
          <span>{chapters[chapterAt(hover * duration)].title}</span>
        </div>
      )}
      <input
        type="range"
        min={0}
        max={duration}
        step={0.01}
        value={time}
        aria-label="播放进度"
        aria-valuetext={timecode(time)}
        onKeyDown={e => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
          e.preventDefault()
          seek(time + (e.key === 'ArrowLeft' ? -5 : 5))
        }}
        onChange={e => seek(e.currentTarget.valueAsNumber)}
      />
    </div>
  )
}

export default function App() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const particles = useRef<HTMLCanvasElement>(null)
  const audio = useRef<HTMLMediaElement>(null)
  const attachMedia = useCallback((node: HTMLMediaElement | null) => {
    audio.current = node
  }, [])
  const state = useRef({
    poster: true,
    interactive: true,
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
    exporting: false,
  })
  const [ready, setReady] = useState(false)
  const [videoOnly, setVideoOnly] = useState(false)
  const [error, setError] = useState('')
  const [screen, setScreen] = useState<Screen>('cover')
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [exportOpen, setExportOpen] = useState(false)
  const [volume, setVolume] = useState(1)
  const lastVolume = useRef(1)
  const [interactive, setInteractive] = useState(true)
  const [captions, setCaptions] = useState(true)
  const [full, setFull] = useState(false)
  const [visible, setVisible] = useState(true)
  const timer = useRef(0)
  const poster = screen !== 'film'
  const index = currentLine(time),
    chapter = chapterAt(time)
  const showControls = visible || !playing || !!panel || exportOpen || poster

  const wake = useCallback(() => {
    setVisible(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setVisible(false), 3200)
  }, [])
  const switchScreen = useCallback(
    (value: Screen) => {
      state.current.poster = value !== 'film'
      setScreen(value)
      wake()
    },
    [wake]
  )

  useEffect(() => {
    const controller = new AbortController()
    openTheater(canvas.current!, particles.current!, audio.current!, state.current, controller.signal, () =>
      setReady(true)
    ).catch(err => {
      if (controller.signal.aborted) return
      console.warn('Using the rendered film instead of WebGL:', err)
      setVideoOnly(true)
    })
    const onFull = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFull)
    return () => {
      controller.abort()
      clearTimeout(timer.current)
      document.removeEventListener('fullscreenchange', onFull)
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    let frame = 0,
      last = 0
    function update(now: number) {
      if (now - last > 27) {
        setTime(audio.current!.currentTime)
        last = now
      }
      frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [playing])

  const play = useCallback(() => {
    const a = audio.current!
    if (a.ended || a.currentTime >= duration - 0.02) {
      a.currentTime = 0
      setTime(0)
    }
    switchScreen('film')
    setError('')
    a.play().catch(e => {
      if (e.name !== 'AbortError') setError('音乐未能播放，请重试')
    })
  }, [switchScreen])
  const toggle = useCallback(() => {
    if (audio.current!.paused) play()
    else {
      audio.current!.pause()
      wake()
    }
  }, [play, wake])
  const seek = useCallback(
    (seconds: number) => {
      const t = clamp(seconds, 0, duration - 0.01)
      audio.current!.currentTime = t
      setTime(t)
      switchScreen('film')
    },
    [switchScreen]
  )
  const home = useCallback(() => {
    audio.current!.pause()
    audio.current!.currentTime = 0
    setTime(0)
    switchScreen('cover')
  }, [switchScreen])
  function jump(t: number) {
    seek(t)
    setPanel(null)
    play()
  }
  const sound = useCallback((value: number) => {
    audio.current!.muted = value === 0
    audio.current!.volume = value
    if (value > 0) lastVolume.current = value
    setVolume(value)
  }, [])
  const fullscreen = useCallback(async () => {
    if (document.fullscreenElement) await document.exitFullscreen()
    else if (document.fullscreenEnabled) {
      try {
        await document.documentElement.requestFullscreen()
      } catch {
        setFull(v => !v)
      }
    } else setFull(v => !v)
    wake()
  }, [wake])
  const handleExportBusy = useCallback((busy: boolean) => {
    state.current.exporting = busy
    if (busy) audio.current?.pause()
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (panel || exportOpen || e.metaKey || e.ctrlKey || e.altKey) return
      const key = e.key.toLowerCase()
      if (e.target instanceof HTMLInputElement && key.startsWith('arrow')) return
      if (key === ' ' && e.target instanceof HTMLButtonElement) return
      if (key === ' ' || key === 'k') toggle()
      else if (key === 'arrowleft' || key === 'arrowright')
        seek(audio.current!.currentTime + (key === 'arrowleft' ? -5 : 5))
      else if (key === 'm') sound(volume ? 0 : lastVolume.current)
      else if (key === 'l') setPanel('lyrics')
      else if (key === 'c' && !videoOnly) setCaptions(v => !v)
      else if (key === 'f') void fullscreen()
      else if (key === 'escape' && full) setFull(false)
      else return
      e.preventDefault()
      wake()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle, seek, fullscreen, full, sound, volume, panel, exportOpen, wake, videoOnly])

  const Speaker = volume > 0.5 ? Volume2 : volume > 0 ? Volume1 : VolumeX
  const FullIcon = full ? Minimize : Maximize
  const mediaProps = {
    ref: attachMedia,
    preload: 'auto',
    onPlay: () => {
      setPlaying(true)
      wake()
    },
    onPause: () => setPlaying(false),
    onEnded: () => {
      setPlaying(false)
      setTime(duration)
      switchScreen('end')
    },
  }

  return (
    <main
      className={`theater relative isolate h-dvh w-full overflow-hidden bg-blue-500 text-white select-none ${poster ? 'poster' : ''} ${showControls ? '' : 'quiet'} ${ready || (videoOnly && !poster) ? 'loaded' : ''} ${full ? 'full' : ''}`}
      onPointerMove={wake}
      onPointerDown={wake}
      onFocus={wake}
    >
      {videoOnly ? (
        <video
          {...mediaProps}
          src="./Memories.mp4"
          playsInline
          className="absolute inset-0 h-full w-full bg-slate-950 object-contain"
          onError={() => setError('当前设备不支持 WebGL 2，请使用最新版 Chrome、Edge 或 Safari 观看')}
        />
      ) : (
        <div className="stage absolute inset-0">
          <audio {...mediaProps} src={songUrl} />
          <canvas
            ref={canvas}
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="本鲸与小克的海上回忆"
          />
          <canvas ref={particles} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
        </div>
      )}
      <div className="loading-paint absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="vignette absolute inset-0 pointer-events-none" />
      <header className="hud topline absolute inset-x-0 top-0 flex items-center justify-between">
        {poster ? (
          <div className="signature inline-flex items-center">
            <WhaleMark />
            本鲸放映室
          </div>
        ) : (
          <button className="back-title inline-flex items-center" onClick={home} title="返回封面">
            <ChevronLeft size={20} />
            <span>把回忆拼好给你</span>
          </button>
        )}
        <nav className="top-buttons flex items-center" aria-label="观看设置">
          {!videoOnly && (
            <>
              <button
                className="export-btn ctrl"
                onClick={() => {
                  audio.current?.pause()
                  setExportOpen(true)
                }}
                title="导出 MP4 视频"
                aria-label="导出 MP4"
              >
                <Download />
                <span>导出 MP4</span>
              </button>
              <i className="bar" />
              <button className="help ctrl" onClick={() => setPanel('interact')} title="互动说明" aria-label="互动说明">
                <MousePointerClick />
                <span>互动说明</span>
              </button>
              <i className="bar" />
            </>
          )}
          <div className="volume relative flex items-center">
            <button
              className="ctrl"
              onClick={() => sound(volume ? 0 : lastVolume.current)}
              aria-label={volume ? '静音' : '取消静音'}
              title={volume ? '静音 (M)' : '取消静音 (M)'}
            >
              <Speaker />
            </button>
            <div className="volume-box absolute">
              <input
                aria-label="音量"
                type="range"
                value={volume}
                min="0"
                max="1"
                step="0.01"
                onChange={e => sound(e.currentTarget.valueAsNumber)}
              />
            </div>
          </div>
          <button className="ctrl" onClick={fullscreen} aria-label={full ? '退出全屏' : '全屏'} title="全屏 (F)">
            <FullIcon />
          </button>
        </nav>
      </header>
      {poster || (!videoOnly && time >= 178.77) ? (
        <div className="front-matter absolute flex flex-col items-center pointer-events-none">
          <TitleArt />
          <div className="credits flex items-center justify-center">
            <i />
            本鲸 <span>&times;</span> 小克
            <i />
          </div>
          <button
            className={`${poster ? 'pointer-events-auto' : 'invisible'} premiere inline-flex items-center justify-center`}
            onClick={play}
          >
            {screen === 'end' ? <RotateCcw size={22} /> : <Play strokeWidth={1.4} fill="currentColor" size={22} />}
            <span>{screen === 'end' ? '再看一次' : '播放 MV'}</span>
          </button>
        </div>
      ) : (
        !videoOnly && captions && <Subtitles seconds={time} index={index} />
      )}
      <footer className="hud transport absolute inset-x-0 bottom-0 flex items-center" aria-label="播放控制">
        {!poster && (
          <div className="playback flex items-center">
            <button
              aria-label="上一章"
              title="上一章"
              onClick={() => seek(chapters[Math.max(0, chapter - 1)].at)}
              className="ctrl step"
            >
              <SkipBack fill="currentColor" />
            </button>
            <button
              aria-label={playing ? '暂停' : '继续播放'}
              title={playing ? '暂停 (空格)' : '继续播放 (空格)'}
              onClick={toggle}
              className="ctrl transport-play"
            >
              {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
            </button>
            <button
              aria-label="下一章"
              title="下一章"
              onClick={() => seek(chapters[(chapter + 1) % chapters.length].at)}
              className="ctrl step"
            >
              <SkipForward fill="currentColor" />
            </button>
          </div>
        )}
        <button className="ctrl chapters" onClick={() => setPanel('chapters')} aria-label="章节">
          <Clapperboard />
          <span>章节</span>
        </button>
        <i className="bar" />
        <time>{timecode(time)}</time>
        <SeekBar time={time} seek={seek} />
        <time>{timecode(duration)}</time>
        <i className="bar" />
        <button className="ctrl lyric-control" onClick={() => setPanel('lyrics')} aria-label="歌词" title="歌词 (L)">
          {poster ? <ListMusic /> : <Captions />}
          <span>歌词</span>
        </button>
      </footer>
      {panel && (
        <Drawer
          panel={panel}
          index={index}
          chapter={chapter}
          close={() => {
            setPanel(null)
            wake()
          }}
          jump={jump}
          captions={captions}
          toggleCaptions={videoOnly ? undefined : () => setCaptions(!captions)}
          interactive={interactive}
          toggleInteraction={() => {
            state.current.interactive = !interactive
            setInteractive(!interactive)
          }}
        />
      )}
      {exportOpen && (
        <ExportModal
          chapter={chapter}
          close={() => {
            setExportOpen(false)
            wake()
          }}
          onBusyChange={handleExportBusy}
        />
      )}
      {error && (
        <div className="error" role="alert">
          {error} <button onClick={() => location.reload()}>刷新</button>
        </div>
      )}
    </main>
  )
}
