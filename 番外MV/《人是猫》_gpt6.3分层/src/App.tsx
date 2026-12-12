import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  ArrowLeft, Captions, Maximize, Minimize, Pause, Play, Repeat, RotateCcw,
  Volume1, Volume2, VolumeX, X,
} from 'lucide-react'
import { Stage, loadArt } from './film/stage'
import { cover, coverLayout } from './film/cover'
import { movie } from './film/movie'
import { duration, lyricAt } from './film/track'

const clock = (time: number) => `${Math.floor(time / 60).toString().padStart(2, '0')}:${Math.floor(time % 60).toString().padStart(2, '0')}`
const level = (value: number) => ({ '--progress': `${value * 100}%` }) as CSSProperties
type View = 'cover' | 'film' | 'replay'

export default function App() {
  const screen = useRef<HTMLDivElement>(null)
  const display = useRef<HTMLCanvasElement>(null)
  const track = useRef<HTMLAudioElement>(null)
  const mode = useRef<View>('cover')
  const timer = useRef(0)
  const [view, setView] = useState<View>('cover')
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [playing, setPlaying] = useState(false)
  const [quiet, setQuiet] = useState(false)
  const [loop, setLoop] = useState(false)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [full, setFull] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [portrait, setPortrait] = useState(() => matchMedia('(max-aspect-ratio: 1/1)').matches)
  const [captions, setCaptions] = useState<boolean | null>(null)
  const [time, setTime] = useState(0)
  const [length, setLength] = useState(duration)
  const poster = view !== 'film'
  const subtitles = captions ?? (portrait && !full && !expanded)
  const [, words, translation, reading] = lyricAt(time)

  const changeView = useCallback((next: View) => {
    mode.current = next
    setView(next)
  }, [])

  useEffect(() => {
    const canvas = display.current!, audio = track.current!, host = screen.current!
    let stage: Stage | undefined
    let alive = true, handle = 0, lastDraw = -1, lastTime = -1, start = 0, lastView = ''
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const resize = () => {
      lastDraw = lastTime = -1
      setPortrait(host.clientWidth <= host.clientHeight)
      const { bx, by } = coverLayout(host.clientWidth, host.clientHeight)
      host.style.setProperty('--button-x', `${bx}px`)
      host.style.setProperty('--button-y', `${by}px`)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    observer.observe(host)
    window.addEventListener('resize', resize)
    canvas.addEventListener('webglcontextrestored', resize)
    resize()

    // Audio is the only clock during playback, including seek, loop and resume.
    // The silent cover has its own much slower animation cycle.
    function tick(now: number) {
      if (!alive || !stage) return
      if (lastView !== mode.current) {
        start = now
        lastView = mode.current
        lastDraw = lastTime = -1
      }
      if (mode.current === 'film') {
        const t = audio.currentTime
        if (t !== lastTime && (lastDraw < 0 || audio.paused || now - lastDraw >= 31)) {
          movie(stage, t)
          lastTime = t
          lastDraw = now
          setTime(t)
        }
      } else if (lastDraw < 0 || (!reduced.matches && now - lastDraw >= 40)) {
        cover(stage, host.clientWidth, host.clientHeight, (now - start) / 1000)
        lastDraw = now
      }
      handle = requestAnimationFrame(tick)
    }
    loadArt().then(art => {
      if (!alive) return
      stage = new Stage(canvas, art)
      tick(performance.now())
      setReady(true)
    }).catch(() => { if (alive) setError('画面加载失败，点击重试') })
    return () => {
      alive = false
      cancelAnimationFrame(handle)
      clearTimeout(timer.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('webglcontextrestored', resize)
      observer.disconnect()
      stage?.dispose()
    }
  }, [])

  const reveal = useCallback(() => {
    setQuiet(false)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setQuiet(true), 2350)
  }, [])

  const play = useCallback(() => {
    const audio = track.current!
    if (!ready) return
    if (!audio.paused) { audio.pause(); return }
    setError('')
    if (mode.current !== 'film' || audio.ended) audio.currentTime = 0
    audio.play().catch((e: DOMException) => {
      if (e.name !== 'AbortError') setError('音频加载失败，点击重试')
    })
  }, [ready])

  const home = useCallback(() => {
    const audio = track.current!
    audio.pause()
    audio.currentTime = 0
    changeView('cover')
    setTime(0)
  }, [changeView])

  const seek = useCallback((value: number) => {
    const t = Math.min(length, Math.max(0, value))
    track.current!.currentTime = t
    setTime(t)
    reveal()
  }, [length, reveal])

  const mute = useCallback(() => {
    const audio = track.current!
    if (!audio.volume) { audio.volume = 0.75; audio.muted = false }
    else audio.muted = !audio.muted
    reveal()
  }, [reveal])

  const fullscreen = useCallback(async () => {
    const host = screen.current!.parentElement!
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (document.fullscreenEnabled && host.requestFullscreen) await host.requestFullscreen()
      else setExpanded(x => !x)
    } catch { setExpanded(x => !x) }
    reveal()
  }, [reveal])

  useEffect(() => {
    const onFull = () => setFull(!!document.fullscreenElement)
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.target instanceof HTMLInputElement && e.key.startsWith('Arrow')) return
      if (e.target instanceof HTMLButtonElement && [' ', 'Enter'].includes(e.key)) return
      switch (e.key.toLowerCase()) {
        case ' ': case 'k': play(); break
        case 'f': void fullscreen(); break
        case 'm': mute(); break
        case 'escape': if (expanded) setExpanded(false); else if (!document.fullscreenElement) home(); break
        default:
          if (mode.current !== 'film') return
          switch (e.key.toLowerCase()) {
            case 'arrowleft': seek(track.current!.currentTime - 5); break
            case 'arrowright': seek(track.current!.currentTime + 5); break
            case 'c': setCaptions(!subtitles); break
            case 'l': setLoop(v => !v); break
            default: return
          }
      }
      e.preventDefault()
      reveal()
    }
    document.addEventListener('fullscreenchange', onFull)
    window.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('fullscreenchange', onFull)
      window.removeEventListener('keydown', key)
    }
  }, [expanded, fullscreen, home, mute, play, reveal, seek, subtitles])

  const muteText = muted ? '取消静音' : '静音'
  const fullText = full || expanded ? '退出全屏' : '全屏'
  const volumeButton = (
    <button className={poster ? 'round-btn' : 'tool'} onClick={mute} title={muteText} aria-label={muteText}>
      {muted ? <VolumeX /> : volume < 0.45 ? <Volume1 /> : <Volume2 />}
    </button>
  )
  const screenButton = (
    <button className={poster ? 'round-btn' : 'tool'} onClick={fullscreen} title={fullText} aria-label={fullText}>
      {full || expanded ? <Minimize /> : <Maximize />}
    </button>
  )

  return (
    <main ref={screen} className={`theater ${poster ? 'poster' : 'film'} ${expanded || full ? 'expanded' : ''} ${playing && quiet ? 'quiet' : ''}`}
      onPointerMove={poster ? undefined : reveal} onPointerDown={poster ? undefined : reveal}>
      <h1 className="sr-only">人是猫 Hito Wa Neko</h1>
      <audio ref={track} src="/hito-wa-neko.mp3" preload="metadata" loop={loop}
        onLoadedMetadata={e => setLength(e.currentTarget.duration || duration)}
        onPlay={() => { changeView('film'); setPlaying(true); reveal() }}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); changeView('replay') }}
        onError={() => setError('音频加载失败，点击重试')}
        onVolumeChange={({ currentTarget: audio }) => { setMuted(audio.muted || !audio.volume); setVolume(audio.volume) }} />
      <canvas ref={display} onClick={play} aria-label="本鲸和笨鱼的《人是猫》动画" />
      {poster ? <>
        <div className="mast flex items-center justify-between">
          <div className="signature flex items-center">
            <img src="/whale.svg" alt="" draggable={false} />
            本鲸<X className="times" aria-label="和" />笨鱼
          </div>
          <div className="mast-controls flex items-center">{volumeButton}{screenButton}</div>
        </div>
        {ready && !error && <div className="play-anchor" key="cover-actions">
          <button className="launch" onClick={play}>
            {view === 'replay' ? <RotateCcw strokeWidth={3} /> : <Play className="play" />}
            <span>{view === 'replay' ? '重播' : '播放'} <span className="latin">MV</span></span>
          </button>
        </div>}
        {!ready && !error && <div className="absolute inset-0 flex items-center justify-center start-status motion-safe:animate-pulse">HITO WA NEKO</div>}
      </> : <>
        {subtitles && words && <p className="caption"><span>
          {translation ? `${words} · ${translation}` : words}
          {reading && <small>{reading}</small>}
        </span></p>}
        <div className="chrome" key="controls" onFocus={reveal}>
          <button className="home" onClick={home} title="返回封面"><ArrowLeft />返回封面</button>
          <div className="bottom">
            <input type="range" className="w-full" aria-label="播放进度" min={0} max={length} step="0.01" value={time}
              aria-valuetext={clock(time)} style={level(time / length)} onChange={e => seek(+e.target.value)} />
            <div className="control-line flex items-center">
              <button className="tool" onClick={play} aria-label={playing ? '暂停' : '播放'} title={playing ? '暂停' : '播放'}>
                {playing ? <Pause className="solid" /> : <Play className="solid" />}
              </button>
              {volumeButton}
              <input className="loudness" type="range" aria-label="音量" min="0" max="1" step="0.01" value={muted ? 0 : volume}
                style={level(muted ? 0 : volume)} onChange={e => { track.current!.volume = +e.target.value; track.current!.muted = false }} />
              <div className="timecode">{clock(time)}<span>/</span>{clock(length)}</div>
              <div className="flex-1" />
              <button className="tool" onClick={() => setLoop(v => !v)} aria-label="循环播放" aria-pressed={loop} title="循环播放"><Repeat /></button>
              <button className="tool" onClick={() => setCaptions(!subtitles)} aria-label="歌词字幕" aria-pressed={subtitles} title="歌词字幕"><Captions /></button>
              {screenButton}
            </div>
          </div>
        </div>
      </>}
      {error && <button className="error-message absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" onClick={() => location.reload()}>{error}</button>}
    </main>
  )
}