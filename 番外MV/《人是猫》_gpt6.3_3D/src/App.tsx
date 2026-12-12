import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Captions, Check, Download, Maximize, Minimize, Repeat, RotateCcw, Volume1, Volume2, VolumeX, X } from 'lucide-react'
import bundledSong from './assets/ren-shi-mao.mp3?inline'
import { faces, mountFilm } from './film/director'
import { cast } from './film/cast'
import { beats, DURATION, lyricAt } from './film/score'
import { clamp } from './film/clay'

function clock(value: number) {
  return `${Math.floor(value / 60).toString().padStart(2, '0')}:${Math.floor(value % 60).toString().padStart(2, '0')}`
}

function PlayIcon({ paused }: { paused: boolean }) {
  return <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    {paused ? <path d="M6 5.9Q6 1.6 9.6 3.7L27 13.9Q30.6 16 27 18.1L9.6 28.3Q6 30.3 6 26.1Z" /> :
      <><rect x="5" y="4" width="8" height="24" rx="2"/><rect x="19" y="4" width="8" height="24" rx="2"/></>}
  </svg>
}

function Paw() {
  return <svg className="paw" viewBox="0 0 40 36" fill="currentColor" aria-hidden="true">
    <ellipse cx="12.8" cy="7.6" rx="4.3" ry="6" transform="rotate(-12 12.8 7.6)"/>
    <ellipse cx="26.4" cy="7.5" rx="4.3" ry="6" transform="rotate(11 26.4 7.5)"/>
    <ellipse cx="4.8" cy="17.1" rx="3.8" ry="5.1" transform="rotate(-28 4.8 17.1)"/>
    <ellipse cx="34.9" cy="17.1" rx="3.8" ry="5.1" transform="rotate(28 34.9 17.1)"/>
    <path d="M20 15.2C25 15.2 27 20 30.3 24C35 30 31 35 25.1 33.6Q20 32.2 14.9 33.6C8 35.1 5.5 29 9 24C12.5 19.8 14.9 15.2 20 15.2Z"/>
  </svg>
}

const rates = [.5, .75, 1, 1.25, 1.5, 2]
const percent = (amount: number) => ({ '--progress': `${amount * 100}%` }) as CSSProperties

export default function App() {
  const screen = useRef<HTMLElement>(null)
  const track = useRef<HTMLAudioElement>(null)
  const back = useRef<HTMLCanvasElement>(null)
  const actors = useRef<HTMLCanvasElement>(null)
  const [position, setPosition] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [duration, setDuration] = useState(DURATION)
  const [volume, setVolume] = useState(.8)
  const [muted, setMuted] = useState(false)
  const [subtitles, setSubtitles] = useState(true)
  const [loop, setLoop] = useState(false)
  const [full, setFull] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [showRates, setShowRates] = useState(false)
  const [controls, setControls] = useState(true)
  const [hoverAt, setHoverAt] = useState<number | null>(null)
  const [error, setError] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [exportProgress, setExportProgress] = useState(0)
  const [exportMessage, setExportMessage] = useState('')
  const exportAbort = useRef<AbortController | null>(null)
  const triedWav = useRef(false)
  const hideTimeout = useRef(0)
  const tabFocus = useRef(false)
  const isDone = position >= duration - .006 && !playing
  const visible = !playing || controls || showRates
  const cue = lyricAt(beats(position))
  const playLabel = isDone ? '重新播放' : playing ? '暂停' : '播放 MV'

  useEffect(() => {
    const audio = track.current!
    audio.volume = .8
    let cancelled = false
    let cleanup: (() => void) | undefined
    const assets = [...faces.map(f => document.fonts.load(`48px ${f}`)), ...Object.values(cast).map(i => i.decode())]
    Promise.allSettled(assets).then(() => {
      if (!cancelled) cleanup = mountFilm(back.current!, actors.current!, audio)
    })
    const onFull = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFull)
    return () => {
      cancelled = true
      cleanup?.()
      exportAbort.current?.abort()
      document.removeEventListener('fullscreenchange', onFull)
      clearTimeout(hideTimeout.current)
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    let id = 0
    function update() {
      setPosition(track.current!.currentTime)
      id = requestAnimationFrame(update)
    }
    id = requestAnimationFrame(update)
    return () => cancelAnimationFrame(id)
  }, [playing])

  const reveal = useCallback(() => {
    setControls(true)
    clearTimeout(hideTimeout.current)
    hideTimeout.current = window.setTimeout(() => setControls(false), 2350)
  }, [])

  const togglePlay = useCallback(async () => {
    setShowRates(false)
    const audio = track.current!
    if (!audio.paused) {
      audio.pause()
      return
    }
    try {
      if (audio.error) audio.load()
      if (audio.ended || audio.currentTime >= audio.duration - .01) audio.currentTime = 0
      setError(false)
      await audio.play()
      reveal()
    } catch (e) {
      if ((e as Error)?.name !== 'AbortError') setError(true)
    }
  }, [reveal])

  const seek = useCallback((value: number) => {
    const audio = track.current!
    const time = value >= duration - .01 ? duration : clamp(value, 0, duration)
    audio.currentTime = time
    setPosition(time)
    reveal()
  }, [duration, reveal])
  const setLoudness = useCallback((value: number) => {
    const audio = track.current!
    audio.volume = clamp(value)
    audio.muted = audio.volume === 0
    setVolume(audio.volume)
    setMuted(audio.muted)
  }, [])
  const toggleMute = useCallback(() => {
    const audio = track.current!
    if (audio.volume === 0) setLoudness(.8)
    else {
      audio.muted = !audio.muted
      setMuted(audio.muted)
    }
  }, [setLoudness])

  const toggleFull = useCallback(async () => {
    const element = screen.current!
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (document.fullscreenEnabled) await element.requestFullscreen()
      else setFull(f => !f)
    } catch {
      setFull(f => !f)
    }
    reveal()
  }, [reveal])

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const audio = track.current!
      if (e.key.startsWith('Arrow') && e.target instanceof HTMLInputElement && e.target.closest('.volume')) return
      if (e.key === 'Tab') tabFocus.current = true
      if (e.key === ' ' && e.target instanceof HTMLButtonElement && tabFocus.current) return
      if (e.repeat && !e.key.startsWith('Arrow')) return
      switch (e.key.toLowerCase()) {
        case ' ': case 'k': void togglePlay(); break
        case 'm': toggleMute(); break
        case 'c': setSubtitles(s => !s); break
        case 'f': void toggleFull(); break
        case 'arrowright': seek(audio.currentTime + 5); break
        case 'arrowleft': seek(audio.currentTime - 5); break
        case 'arrowup': setLoudness(audio.volume + .1); break
        case 'arrowdown': setLoudness(audio.volume - .1); break
        case 'home': seek(0); break
        case 'end': seek(duration); break
        case 'escape': setShowRates(false); if (!document.fullscreenElement) setFull(false); break
        default: return
      }
      e.preventDefault()
      reveal()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [duration, reveal, seek, setLoudness, toggleFull, toggleMute, togglePlay])

  const exportMp4 = useCallback(async () => {
    if (exporting) return
    track.current?.pause()
    const controller = new AbortController()
    exportAbort.current = controller
    setExporting(true)
    setExportProgress(0)
    setExportMessage('正在准备画面与音轨...')
    try {
      const { exportFilm } = await import('./film/export')
      const blob = await exportFilm({
        audioUrl: bundledSong,
        signal: controller.signal,
        onProgress: (progress, message) => {
          setExportProgress(progress)
          setExportMessage(message)
        },
      })
      if (controller.signal.aborted) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = '人是猫-本鲸与笨鱼.mp4'
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 120000)
      setExportMessage('导出完成，已开始下载')
    } catch (e) {
      if (!controller.signal.aborted) {
        setExportMessage(e instanceof Error ? `导出失败：${e.message}` : '导出失败，请稍后重试')
      }
    } finally {
      exportAbort.current = null
      setExporting(false)
    }
  }, [exporting])

  return (
    <main ref={screen} className={`theater relative isolate h-dvh w-full overflow-hidden select-none ${full ? 'full' : ''} ${visible ? 'show-ui' : ''}`}
      aria-label="人是猫 · 本鲸与笨鱼的音乐动画" onPointerMove={e => { if (e.pointerType === 'mouse') reveal() }}
      onFocus={reveal} onPointerDown={e => {
        tabFocus.current = false
        if (!(e.target as HTMLElement).closest('.rates')) setShowRates(false)
      }}>
      <audio ref={track} src={bundledSong} preload="auto" loop={loop}
        onPlay={() => setPlaying(true)} onPause={e => { setPlaying(false); setPosition(e.currentTarget.currentTime) }}
        onSeeked={e => setPosition(e.currentTarget.currentTime)}
        onLoadedMetadata={e => { if (Number.isFinite(e.currentTarget.duration)) setDuration(e.currentTarget.duration) }}
        onEnded={() => { setPlaying(false); setPosition(duration) }} onError={event => {
          if (!triedWav.current) {
            triedWav.current = true
            event.currentTarget.src = new URL('music/ren-shi-mao.wav', document.baseURI).href
            event.currentTarget.load()
          } else setError(true)
        }} />
      <canvas className="absolute inset-0 size-full" ref={back}/>
      <canvas className="absolute inset-0 size-full" ref={actors}/>
      {subtitles && position > .02 && cue.words && (
        <div className="caption absolute inset-x-0 pointer-events-none text-center" key={cue.at}>
          {cue.kana && <span className="reading block">{cue.kana}</span>}
          {cue.words}{cue.meaning && <span className="meaning">{cue.meaning}</span>}
        </div>
      )}
      <button className="screen-action absolute inset-0 size-full" tabIndex={-1} aria-label={`点击画面${playLabel}`} onClick={e => {
        if (playing && !visible && e.nativeEvent instanceof PointerEvent && e.nativeEvent.pointerType === 'touch') reveal()
        else void togglePlay()
      }} />
      {error && <button className="error" onClick={togglePlay}>音频加载失败，请重试</button>}
      {(exporting || exportMessage) && <div className="export-status" role="status" aria-live="polite">
        <div className="export-copy">
          <strong>{exporting ? '正在制作 MP4' : '导出消息'}</strong>
          <span>{exportMessage}</span>
          {exporting && <div className="export-meter"><div style={{ width: `${exportProgress * 100}%` }} /></div>}
          {exporting && <small>{Math.round(exportProgress * 100)}% · 画面、字幕与音乐一起导出，期间请保持页面打开</small>}
        </div>
        <button aria-label={exporting ? '取消导出' : '关闭提示'} title={exporting ? '取消导出' : '关闭提示'} onClick={() => {
          exportAbort.current?.abort()
          setExporting(false)
          setExportMessage('')
        }}><X size={21} /></button>
      </div>}
      <div className="player absolute inset-x-0 bottom-0 text-white" onPointerDown={reveal}>
        <div className="timeline relative flex items-center" style={percent(clamp(position / duration))}
          onPointerMove={e => {
            const area = e.currentTarget.getBoundingClientRect()
            setHoverAt(clamp((e.clientX - area.left) / area.width))
          }} onPointerLeave={() => setHoverAt(null)} onPointerUp={e => { if (e.pointerType === 'touch') setHoverAt(null) }}>
          <div className="rail w-full"><div className="rail-fill"/></div>
          <Paw/>
          {hoverAt !== null && <span className="time-hint" style={{ left: `${clamp(hoverAt, .035, .965) * 100}%` }}>{clock(hoverAt * duration)}</span>}
          <input className="abs-slider" type="range" min={0} max={duration} step={.01} value={position} aria-label="播放进度" aria-valuetext={clock(position)} onChange={e => seek(Number(e.target.value))}/>
        </div>
        <div className="bar flex items-center">
          <button className="control play" aria-label={playLabel} title={playLabel} onClick={togglePlay}>{isDone ? <RotateCcw/> : <PlayIcon paused={!playing}/>}</button>
          <div className="sound flex items-center" style={percent(muted ? 0 : volume)}>
            <button className="control" aria-label={muted ? '取消静音' : '静音'} title={muted ? '取消静音' : '静音'} onClick={toggleMute}>
              {muted || volume === 0 ? <VolumeX/> : volume > .45 ? <Volume2/> : <Volume1/>}
            </button>
            <div className="volume flex items-center relative">
              <div className="rail w-full"><div className="rail-fill"/></div>
              <input className="abs-slider" type="range" min={0} max={1} step={.01} aria-label="音量" value={muted ? 0 : volume} onChange={e => setLoudness(Number(e.target.value))}/>
            </div>
          </div>
          <span className="timer tabular-nums whitespace-nowrap">{clock(position)}<span> / </span>{clock(duration)}</span>
          <div className="grow"/>
          <button className="control export-control" title="导出带音乐的 MP4" aria-label="导出 MP4" disabled={exporting} onClick={exportMp4}><Download/><span>导出 MP4</span></button>
          <button className="control" title={loop ? '关闭循环' : '单曲循环'} aria-label="单曲循环" aria-pressed={loop} onClick={() => setLoop(s => !s)}><Repeat/></button>
          <button className="control cc" title={subtitles ? '关闭字幕' : '开启字幕'} aria-label="歌词字幕" aria-pressed={subtitles} onClick={() => setSubtitles(s => !s)}><Captions/></button>
          <div className="rates relative">
            <button className="control rate" title="播放速度" aria-label="播放速度" aria-expanded={showRates} onClick={() => setShowRates(s => !s)}>{Number.isInteger(speed) ? speed.toFixed(1) : speed}x</button>
            {showRates && <div className="rate-options absolute bottom-full right-0 flex flex-col">
              <span>播放速度</span>
              {rates.map(value => <button key={value} className="flex items-center gap-2" aria-pressed={value === speed} onClick={() => {
                track.current!.playbackRate = value
                setSpeed(value)
                setShowRates(false)
                reveal()
              }}><Check size={15} className={speed === value ? '' : 'invisible'}/>{value}x</button>)}
            </div>}
          </div>
          <button className="control" title={full ? '退出全屏' : '全屏'} aria-label={full ? '退出全屏' : '全屏'} onClick={toggleFull}>{full ? <Minimize/> : <Maximize/>}</button>
        </div>
      </div>
    </main>
  )
}