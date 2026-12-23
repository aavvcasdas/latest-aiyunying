import { useCallback, useEffect, useRef, useState } from 'react'
import songUrl from './assets/song.mp3'
import { Film } from './film/film'
import { PRESETS, canExport, exportMp4, type Preset } from './film/exporter'
import { ARTICLES, B, DURATION } from './film/time'
import { cn } from './utils/cn'

const COVER_T = B(7) + 1.36
const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`

type Phase = 'loading' | 'ready' | 'live' | 'error'

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
    <path d={d} />
  </svg>
)
const I = {
  play: 'M6 3.5v17l15-8.5z',
  pause: 'M5 3.5h5v17H5zM14 3.5h5v17h-5z',
  vol: 'M3 9v6h4l6 5V4L7 9zM15.5 8a5.5 5.5 0 0 1 0 8zM15.5 3.6v2.2a7 7 0 0 1 0 12.4v2.2a9 9 0 0 0 0-16.8z',
  mute: 'M3 9v6h4l6 5V4L7 9zM21.5 9.4 20 8l-2.5 2.5L15 8l-1.4 1.4L16.1 12l-2.5 2.5L15 16l2.5-2.5L20 16l1.5-1.5L19 12z',
  full: 'M3 3h7v2.5H5.5V10H3zM14 3h7v7h-2.5V5.5H14zM3 14h2.5v4.5H10V21H3zM18.5 14H21v7h-7v-2.5h4.5z',
  save: 'M10.7 3h2.6v9.2l3.3-3.3 1.8 1.8L12 17.2l-6.4-6.5 1.8-1.8 3.3 3.3zM4 18.5h16V21H4z',
}

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  const gl = useRef<HTMLCanvasElement>(null)
  const ov = useRef<HTMLCanvasElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const film = useRef<Film | null>(null)
  const bar = useRef<HTMLDivElement>(null)
  const clock = useRef<HTMLSpanElement>(null)
  const scale = useRef(1)
  const exporting = useRef(false)
  const [phase, setPhase] = useState<Phase>('loading')
  const [err, setErr] = useState('')
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [lyrics, setLyrics] = useState(true)
  const lyr = useRef(true)
  const shown = useRef(false)
  const [idle, setIdle] = useState(false)
  const [ended, setEnded] = useState(false)
  const [panel, setPanel] = useState(false)
  const [prog, setProg] = useState<number | null>(null)
  const [msg, setMsg] = useState('')
  const abort = useRef<AbortController | null>(null)
  const live = phase === 'live'

  // 初始化
  useEffect(() => {
    let dead = false
    let f: Film | null = null
    ;(async () => {
      try {
        f = new Film(gl.current!, ov.current!)
        await f.init()
        if (dead) return
        film.current = f
        setPhase('ready')
      } catch (e) {
        console.error(e)
        setErr(e instanceof Error ? e.message : String(e))
        setPhase('error')
      }
    })()
    return () => {
      dead = true
      film.current = null
    }
  }, [])

  // 渲染循环：画面只认音频时钟；掉帧时自动降低内部分辨率
  useEffect(() => {
    if (phase !== 'ready' && phase !== 'live') return
    let id = 0
    let last = performance.now()
    let slow = 0
    let base = 0
    let at = 0
    let drawn = ''
    const loop = (now: number) => {
      id = requestAnimationFrame(loop)
      const f = film.current
      const a = audio.current
      const el = root.current
      if (!f || !a || !el || exporting.current) return
      const dt = now - last
      last = now
      // audio.currentTime 更新粒度粗，用高精时钟插值
      const ct = a.currentTime
      if (a.paused || Math.abs(ct - (base + (now - at) / 1000)) > 0.06) {
        base = ct
        at = now
      }
      const T = phase === 'live' ? (a.paused ? ct : base + (now - at) / 1000) : COVER_T
      if (!a.paused && !document.hidden) {
        slow = slow * 0.96 + (dt > 27 ? 1 : 0) * 0.04
        if (slow > 0.7 && scale.current > 0.5) {
          scale.current = Math.max(0.5, scale.current - 0.17)
          slow = 0
        }
      }
      const r = el.getBoundingClientRect()
      const cw = Math.min(r.width, (r.height * 16) / 9)
      const px = Math.min(1920, cw * Math.min(window.devicePixelRatio, 2)) * scale.current
      const w = Math.max(320, Math.round(px / 2) * 2)
      const h = Math.round((w * 9) / 16 / 2) * 2
      // 控制条压到画面时，歌词上移让位
      const lift = shown.current && (r.height - (cw * 9) / 16) / 2 < 90
      const key = `${w}|${T}|${lyr.current}|${phase}|${lift}`
      if (key !== drawn) {
        drawn = key
        f.resize(w, h)
        f.draw(T, phase === 'live' ? { lyrics: lyr.current, lift } : { lyrics: false, ui: false })
      }
      if (bar.current) bar.current.style.transform = `scaleX(${T / DURATION})`
      if (clock.current) clock.current.textContent = `${fmt(T)} / ${fmt(DURATION)}`
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [phase])

  const play = useCallback(async (from?: number) => {
    const a = audio.current!
    if (from !== undefined) a.currentTime = from
    setEnded(false)
    setPhase('live')
    try {
      await a.play()
    } catch (e) {
      console.warn(e)
    }
  }, [])
  const toggle = useCallback(() => {
    const a = audio.current!
    if (a.paused) void play(a.ended ? 0 : undefined)
    else a.pause()
  }, [play])
  const seek = useCallback((t: number) => {
    audio.current!.currentTime = Math.min(DURATION - 0.05, Math.max(0, t))
    setEnded(false)
  }, [])
  const full = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void root.current?.requestFullscreen?.()
  }, [])
  const flipLyrics = useCallback(() => {
    lyr.current = !lyr.current
    setLyrics(lyr.current)
  }, [])

  // 控制条自动隐藏
  useEffect(() => {
    let id = 0
    const wake = () => {
      setIdle(false)
      clearTimeout(id)
      id = window.setTimeout(() => setIdle(true), 2200)
    }
    wake()
    window.addEventListener('pointermove', wake)
    window.addEventListener('pointerdown', wake)
    window.addEventListener('keydown', wake)
    return () => {
      clearTimeout(id)
      window.removeEventListener('pointermove', wake)
      window.removeEventListener('pointerdown', wake)
      window.removeEventListener('keydown', wake)
    }
  }, [])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (phase === 'loading' || phase === 'error' || panel) return
      const a = audio.current!
      if (e.target instanceof HTMLButtonElement && (e.code === 'Space' || e.code === 'Enter')) return
      if (e.code === 'Space' || e.key === 'k') toggle()
      else if (e.key === 'ArrowLeft') seek(a.currentTime - 5)
      else if (e.key === 'ArrowRight') seek(a.currentTime + 5)
      else if (e.key === 'm') setMuted(v => !v)
      else if (e.key === 'f') full()
      else if (e.key === 'l') flipLyrics()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [phase, panel, toggle, seek, full, flipLyrics])

  const runExport = async (p: Preset) => {
    audio.current?.pause()
    exporting.current = true
    setMsg('')
    setProg(0)
    const c = (abort.current = new AbortController())
    try {
      const blob = await exportMp4(p, lyr.current, c.signal, setProg)
      const u = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = u
      a.download = `反乌托邦_本鲸_${p.id}.mp4`
      a.click()
      setTimeout(() => URL.revokeObjectURL(u), 60000)
      setMsg('已导出')
    } catch (e) {
      if (!c.signal.aborted) setMsg(e instanceof Error ? e.message : String(e))
    } finally {
      exporting.current = false
      setProg(null)
    }
  }

  const show = !idle || !playing || panel
  useEffect(() => {
    shown.current = live && show
  }, [live, show])
  const btn = 'grid h-11 w-11 place-items-center text-bone transition-colors hover:text-blue focus-visible:outline-2 focus-visible:outline-blue'

  return (
    <main ref={root} className={cn('relative h-dvh w-full overflow-hidden bg-black text-bone', live && !show && 'cursor-none')}>
      <div className="absolute inset-0 grid place-items-center" onClick={() => live && !panel && toggle()} onDoubleClick={full}>
        <div className="relative aspect-video max-h-full w-full max-w-[177.78dvh]">
          <canvas ref={gl} className={cn('absolute inset-0 h-full w-full transition-opacity duration-700', phase === 'loading' && 'opacity-0')} />
          <canvas ref={ov} className="absolute inset-0 h-full w-full" />
        </div>
      </div>

      <audio ref={audio} src={songUrl} preload="auto" muted={muted} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { setPlaying(false); setEnded(true) }} />

      {phase === 'loading' && <p className="absolute inset-0 grid place-items-center text-lg">载入中</p>}
      {phase === 'error' && (
        <div className="absolute inset-0 grid place-content-center gap-2 p-6 text-center">
          <p className="text-2xl">画面没能启动</p>
          <p className="text-bone/70">这支片需要 WebGL 2。请换用最新版 Chrome、Edge 或 Safari，并开启硬件加速。</p>
          <p className="text-sm text-bone/50">{err}</p>
        </div>
      )}

      {phase === 'ready' && (
        <div className="absolute inset-0 flex items-end justify-center pb-[1.6dvh] portrait:pb-[16dvh]">
          <button onClick={() => void play(0)} className="flex items-center gap-3 bg-red px-9 py-[max(0.6rem,1.6dvh)] font-slogan text-2xl text-bone transition-colors hover:bg-blue focus-visible:outline-4 focus-visible:outline-bone">
            <Icon d={I.play} />
            播放
          </button>
        </div>
      )}

      {live && ended && (
        <div className="absolute inset-0 grid place-items-center bg-black/40">
          <button onClick={() => void play(0)} className="flex items-center gap-3 bg-blue px-9 py-4 font-slogan text-2xl text-bone hover:bg-red focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-bone">
            <Icon d={I.play} />
            再放一遍
          </button>
        </div>
      )}

      {live && (
        <div className={cn('absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent px-4 pt-14 pb-3 transition-opacity duration-300 sm:px-8', show ? 'opacity-100' : 'pointer-events-none opacity-0')}>
          <div
            role="slider"
            tabIndex={0}
            aria-label="播放进度"
            aria-valuemin={0}
            aria-valuemax={Math.round(DURATION)}
            aria-valuenow={Math.round(audio.current?.currentTime ?? 0)}
            className="group relative h-8 cursor-pointer touch-none focus-visible:outline-2 focus-visible:outline-blue"
            onPointerDown={e => {
              const el = e.currentTarget
              el.setPointerCapture(e.pointerId)
              const r = el.getBoundingClientRect()
              seek(((e.clientX - r.left) / r.width) * DURATION)
            }}
            onPointerMove={e => {
              if (!e.buttons) return
              const r = e.currentTarget.getBoundingClientRect()
              seek(((e.clientX - r.left) / r.width) * DURATION)
            }}
          >
            <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-bone/25 group-hover:h-1.5">
              <div ref={bar} className="h-full origin-left bg-blue" />
            </div>
            {ARTICLES.slice(1).map(a => (
              <i key={a.no} className="absolute top-1/2 h-3 w-0.5 -translate-y-1/2 bg-bone" style={{ left: `${(a.t / DURATION) * 100}%` }} />
            ))}
          </div>
          <div className="flex items-center gap-1">
            <button className={btn} onClick={toggle} aria-label={playing ? '暂停' : '播放'}><Icon d={playing ? I.pause : I.play} /></button>
            <button className={btn} onClick={() => setMuted(v => !v)} aria-label={muted ? '取消静音' : '静音'}><Icon d={muted ? I.mute : I.vol} /></button>
            <span ref={clock} className="ml-2 text-sm tabular-nums" />
            <nav className="ml-4 hidden gap-1 lg:flex" aria-label="章节">
              {ARTICLES.map(a => (
                <button key={a.no} onClick={() => { seek(a.t); void play() }} className="px-2 py-2 text-sm text-bone/70 hover:text-bone focus-visible:outline-2 focus-visible:outline-blue">{a.no}</button>
              ))}
            </nav>
            <span className="flex-1" />
            <button className={cn('h-11 px-3 text-sm focus-visible:outline-2 focus-visible:outline-blue', lyrics ? 'text-bone' : 'text-bone/45 line-through')} onClick={flipLyrics} aria-pressed={lyrics}>歌词</button>
            <button className={btn} onClick={() => { audio.current?.pause(); setMsg(''); setPanel(true) }} aria-label="导出 MP4"><Icon d={I.save} /></button>
            <button className={btn} onClick={full} aria-label="全屏"><Icon d={I.full} /></button>
          </div>
        </div>
      )}

      {panel && (
        <div className="absolute inset-0 grid place-items-center bg-black/75 p-5" role="dialog" aria-modal aria-label="导出 MP4">
          <div className="w-full max-w-md bg-bone p-7 text-ink">
            <h2 className="font-slogan text-3xl">导出 MP4</h2>
            {prog === null ? (
              <>
                <p className="mt-2 text-ink/75">在本机逐帧渲染并合成原曲。导出期间请保持此页面在前台。{lyrics ? '画面包含歌词。' : '画面不含歌词。'}</p>
                {canExport() ? (
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {PRESETS.map(p => (
                      <button key={p.id} onClick={() => void runExport(p)} className="bg-ink px-2 py-4 text-lg text-bone hover:bg-blue focus-visible:outline-4 focus-visible:outline-blue">
                        {p.h}p
                        <small className="block text-sm text-bone/70">{p.fps} 帧</small>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-5 text-red">这个浏览器不支持本地编码。请用最新版 Chrome 或 Edge 打开后导出。</p>
                )}
                {msg && <p className="mt-4" role="status">{msg}</p>}
                <button onClick={() => setPanel(false)} className="mt-5 py-2 underline underline-offset-4 hover:text-red focus-visible:outline-2 focus-visible:outline-blue">关闭</button>
              </>
            ) : (
              <>
                <p className="mt-4 text-5xl tabular-nums">{Math.floor(prog * 100)}%</p>
                <div className="mt-4 h-2 bg-ink/15"><div className="h-full bg-blue" style={{ width: `${prog * 100}%` }} /></div>
                <button onClick={() => abort.current?.abort()} className="mt-5 py-2 underline underline-offset-4 hover:text-red">取消导出</button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
