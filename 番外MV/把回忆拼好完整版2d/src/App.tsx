import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ListMusic, Maximize, Minimize, Pause, Play, Repeat1, RotateCcw, Volume1, Volume2, VolumeX, X } from 'lucide-react'
import { Film, prepare } from './mv/film'
import { chapters, currentLine, duration, lyrics, title } from './mv/score'
import song from './mv/assets/memories.mp3?inline'

declare global {
  interface Window {
    __mv?: {
      seek: (seconds: number) => void
      ready: () => boolean
      render: (seconds: number) => string
      cover: (seconds: number) => string
      frame: (seconds: number, w: number, h: number, q?: number) => string
    }
  }
}

const bound = (seconds: number) => Math.min(duration, Math.max(0, seconds || 0))
const pad = (n: number) => `${Math.floor(n)}`.padStart(2, '0')
const clock = (t: number) => `${pad(t / 60)}:${pad(t % 60)}`

function Songbook({ time, jump, close }: { time: number; jump: (time: number) => void; close: () => void }) {
  const book = useRef<HTMLDivElement>(null)
  const active = currentLine(time)
  const touched = useRef(0)
  useEffect(() => {
    if (performance.now() < touched.current) return
    book.current?.querySelector('[aria-current=true]')?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [active])
  function hold() { touched.current = performance.now() + 5000 }
  return (
    <div className="songbook" role="dialog" aria-modal="true" aria-label="歌词列表" onClick={close}>
      <section className="sheet flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="book-heading flex items-center justify-between">
          <h2>{title}</h2>
          <button className="control" aria-label="关闭歌词列表" onClick={close} autoFocus><X size={22} /></button>
        </div>
        <div ref={book} className="lines" onTouchStart={hold} onWheel={hold}>
          {lyrics.map(({ text, start }, i) => {
            const chapter = chapters.find(([at]) => Math.abs(at - start) < .12)
            return <div key={start}>
              {chapter && <h3>{chapter[1]}</h3>}
              <button className="lyric-link flex w-full items-baseline text-left" aria-current={active === i} onClick={() => jump(start)}>
                <time>{clock(start)}</time><span>{text}</span>
              </button>
            </div>
          })}
        </div>
      </section>
    </div>
  )
}

export default function App() {
  const screen = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLCanvasElement>(null)
  const ink = useRef<HTMLCanvasElement>(null)
  const ambient = useRef<HTMLCanvasElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const dirty = useRef(true)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [time, setTime] = useState(0)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const [cc, setCC] = useState(true)
  const [book, setBook] = useState(false)
  const [full, setFull] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [volume, setVolume] = useState(1)
  const [mute, setMute] = useState(false)
  const [hover, setHover] = useState<number>()
  const [overTools, setOverTools] = useState(false)
  const timer = useRef(0)
  const scrub = useRef(false)
  const visible = !playing || !hidden || book || overTools
  const last = time >= duration - .04
  const hasAudio = !mute && volume > 0
  const prefs = useRef({ started, cc, visible })
  prefs.current = { started, cc, visible }

  const reveal = useCallback(() => {
    setHidden(false)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setHidden(true), 2600)
  }, [])

  const seek = useCallback((value: number) => {
    const a = audio.current
    if (!a) return
    const t = bound(value)
    a.currentTime = t
    prefs.current.started = true
    setStarted(true)
    setTime(t)
    dirty.current = true
  }, [])

  const play = useCallback(() => {
    const a = audio.current!
    if (a.ended || a.currentTime >= duration - .03) seek(0)
    setStarted(true)
    setError('')
    reveal()
    void a.play().catch(err => {
      if (err.name !== 'AbortError') setError('音频播放失败，请重试')
    })
  }, [seek, reveal])

  const toggle = useCallback(() => {
    if (audio.current?.paused) play()
    else audio.current?.pause()
  }, [play])

  const fullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (screen.current?.requestFullscreen && document.fullscreenEnabled) await screen.current.requestFullscreen()
      else setExpanded(v => !v)
    } catch { setExpanded(v => !v) }
  }, [])

  useEffect(() => {
    const a = audio.current!
    let disposed = false, animation = 0
    let film: Film | undefined
    const observer = new ResizeObserver(() => { dirty.current = true })
    observer.observe(image.current!)
    const start = performance.now()
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let previous = -1e6, lastTime = -1, raise = 0
    const tick = (now: number) => {
      animation = requestAnimationFrame(tick)
      if (!film) return
      const { started: inFilm, cc: lyricsOn, visible: show } = prefs.current
      const t = a.ended ? duration : a.currentTime
      if (inFilm && (Math.abs(lastTime - t) > .042 || (t === duration && t !== lastTime))) {
        lastTime = t
        setTime(t)
      }
      const target = inFilm && show && window.innerHeight - image.current!.clientHeight < 140
        ? Math.min(48, Math.max(17, 21000 / Math.max(360, image.current!.clientHeight))) : 0
      const adjust = Math.abs(target - raise) > .18
      const moving = inFilm ? !a.paused : !still
      if (!dirty.current && ((!moving && !adjust) || now - previous < (inFilm ? 30 : 46))) return
      raise = !adjust || a.paused ? target : raise + (target - raise) * .36
      dirty.current = false
      previous = now
      film.draw(inFilm ? t : still ? 0 : (now - start) / 1000, !inFilm, lyricsOn, raise)
    }
    prepare().then(() => {
      if (disposed) return
      film = new Film(image.current!, ink.current!, ambient.current!)
      tick(performance.now())
      setReady(true)
      const stillFrame = (t: number, captions: boolean) => {
        seek(t)
        return film!.still(bound(t), captions)
      }
      window.__mv = {
        ready: () => !!film, seek,
        render: t => stillFrame(t, true), cover: t => stillFrame(t, false),
        frame: (t, w, h, q) => { seek(bound(t)); return film!.frame(bound(t), true, w, h, q) },
      }
    }).catch(e => { console.error(e); setError('画面加载失败，请重试') })
    return () => {
      disposed = true
      cancelAnimationFrame(animation)
      window.clearTimeout(timer.current)
      observer.disconnect()
      a.pause()
      film?.dispose()
      delete window.__mv
    }
  }, [seek])

  useEffect(() => { dirty.current = true }, [cc, started, visible, playing])
  useEffect(() => {
    const a = audio.current!
    a.volume = volume
    a.muted = mute
  }, [volume, mute])

  useEffect(() => {
    const change = () => setFull(!!document.fullscreenElement)
    const press = (e: KeyboardEvent) => {
      if (!ready || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') { setBook(false); setExpanded(false); return }
      if (e.code === 'Space' && e.target instanceof HTMLButtonElement && e.target.matches(':focus-visible')) return
      if (e.target instanceof HTMLInputElement && e.key.startsWith('Arrow')) return
      const a = audio.current!
      switch (e.code) {
        case 'KeyK': case 'Space': toggle(); break
        case 'ArrowLeft': seek(a.currentTime - 5); break
        case 'ArrowRight': seek(a.currentTime + 5); break
        case 'ArrowUp': case 'ArrowDown': setMute(false); setVolume(v => Math.max(0, Math.min(1, v + (e.code === 'ArrowUp' ? .08 : -.08)))); break
        case 'KeyF': void fullscreen(); break
        case 'KeyM': setMute(v => !v); break
        case 'KeyC': setCC(v => !v); break
        case 'KeyL': setBook(v => !v); break
        default: return
      }
      e.preventDefault()
      reveal()
    }
    document.addEventListener('fullscreenchange', change)
    window.addEventListener('keydown', press)
    return () => {
      document.removeEventListener('fullscreenchange', change)
      window.removeEventListener('keydown', press)
    }
  }, [toggle, seek, ready, fullscreen, reveal])

  const track = (e: PointerEvent<HTMLInputElement>) => {
    const b = e.currentTarget.getBoundingClientRect()
    setHover(bound(duration * (e.clientX - b.left) / b.width))
  }
  const hovered = hover === undefined ? undefined : [...chapters].reverse().find(([start]) => hover >= start)
  const hint = playing ? '暂停' : last ? '重播' : '播放'
  const isFull = full || expanded
  return (
    <div ref={screen} className={`theater ${started ? 'in-film' : 'poster'} ${visible ? '' : 'quiet'} ${expanded ? 'expanded' : ''}`} onPointerMove={reveal} onFocus={reveal}>
      <audio ref={audio} src={song} loop={repeat} preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => setError('音频加载失败，请重试')} onSeeked={() => { dirty.current = true }}
        onEnded={() => { setPlaying(false); setTime(duration); setHidden(false) }} />
      <canvas ref={ambient} className="ambient" aria-hidden width={80} height={45} />
      <main className={`screen ${ready ? 'is-ready' : ''}`} onClick={() => { if (ready) toggle() }}>
        <h1 className="sr-only">{title}</h1>
        <canvas ref={image} className="print" aria-label="本鲸与小克的音乐动画" />
        <canvas ref={ink} className="ink" aria-hidden="true" />
        <p className="sr-only">{cc && started ? lyrics[currentLine(time)]?.text : ''}</p>
      </main>
      {!ready && !error && <div className="loading" aria-label="加载中" role="status"><i /><i /><i /></div>}
      {error && <button className="error" onClick={() => window.location.reload()}>{error}</button>}
      <div className="shade" />
      <footer className="controls flex items-center" aria-label="播放控制" inert={book}
        onPointerLeave={() => { setOverTools(false); setHover(undefined) }}>
        <button disabled={!ready} className="control transport shrink-0" aria-label={hint} title={`${hint} (Space)`} onClick={toggle}>
          {playing ? <Pause fill="currentColor" strokeWidth={1} /> : last ? <RotateCcw /> : <Play fill="currentColor" strokeWidth={1} style={{marginLeft: '6%'}} />}
        </button>
        <time className="time tabular-nums" dateTime={`PT${Math.floor(time)}S`}>{clock(time)}</time>
        <div className="timeline relative flex-1" style={{ '--played': `${time / duration * 100}%` } as CSSProperties}>
          <div className="track"><div /></div>
          <input className="scrub" aria-label="播放进度" type="range" min={0} max={duration} step={.01} value={time} disabled={!ready} aria-valuetext={`${clock(time)} / ${clock(duration)}`}
            onChange={e => seek(+e.target.value)} onPointerMove={track} onPointerLeave={() => setHover(undefined)}
            onPointerDown={e => { scrub.current = playing; audio.current?.pause(); track(e) }}
            onLostPointerCapture={() => { if (scrub.current) play(); scrub.current = false; setHover(undefined) }} />
          {hover !== undefined && <div className="preview" style={{left: `clamp(54px, ${hover / duration * 100}%, 100% - 54px)`}}>{hovered?.[1]} <time>{clock(hover)}</time></div>}
        </div>
        <time className="time total tabular-nums">{clock(duration)}</time>
        <div className="tools flex items-center" onPointerEnter={e => setOverTools(e.pointerType === 'mouse')} onPointerLeave={() => setOverTools(false)}>
          <div className="volume relative">
            <button className="control" aria-label={hasAudio ? '静音' : '取消静音'} title="音量 (M)" onClick={() => { if (!volume) setVolume(.7); setMute(hasAudio) }}>
              {hasAudio ? volume > .48 ? <Volume2 /> : <Volume1 /> : <VolumeX />}
            </button>
            <div className="sound"><input aria-label="音量" type="range" min="0" max="1" step="0.01" value={mute ? 0 : volume} onChange={e => { setVolume(+e.target.value); setMute(false) }} /></div>
          </div>
          <button className={`control loop ${repeat ? 'selected' : ''}`} aria-label="单曲循环" title="单曲循环" aria-pressed={repeat} onClick={() => setRepeat(v => !v)}><Repeat1 /></button>
          <button className={`control cc ${cc ? '' : 'off'}`} aria-label="字幕" title={cc ? '关闭字幕 (C)' : '显示字幕 (C)'} aria-pressed={cc} onClick={() => setCC(v => !v)}><span>词</span></button>
          <button className="control" title="歌词列表 (L)" aria-label="歌词列表" aria-expanded={book} onClick={() => setBook(v => !v)}><ListMusic /></button>
          <button className="control" title={isFull ? '退出全屏 (F)' : '全屏 (F)'} aria-label={isFull ? '退出全屏' : '全屏'} onClick={fullscreen}>{isFull ? <Minimize /> : <Maximize />}</button>
        </div>
      </footer>
      {book && <Songbook time={time} close={() => { setBook(false); reveal() }} jump={t => { seek(t); setBook(false); reveal() }} />}
    </div>
  )
}