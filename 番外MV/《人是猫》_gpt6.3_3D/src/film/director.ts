import { makeStage, type Stage } from './stage'
import { fit, reset, type Frame } from './art'
import { coverArt } from './title'
import { sin } from './clay'
import { beats } from './score'
import { Shot } from './shot'
import { chorus } from './chorus'
import { mission } from './mission'
import { street, rap } from './market'
import { expedition, bridge, finale } from './sky'

export const faces = ['MV', 'Dela', 'Lilita', 'Nunito']

function cover(s: Shot, t: number, idle: boolean) {
  const pos = coverArt(s.f, t)
  const b = idle ? t * .63 : s.b
  const end = !idle && b >= 322
  const beat = idle ? 0 : s.punch
  s.whale(pos.dx, pos.high + sin(t * 2) * 5 - 9 * beat, pos.size, {
    time: t, beat: b, tilt: -3 + .8 * sin(t * 2.2), turn: -5, pose: 'paws',
    cat: 0, eyes: end ? 'wink' : 'happy', lips: idle || end ? 'grin' : 'sing',
    voice: idle || end ? .86 : s.vocal, headTilt: -5 + sin(t * 2.5) * 1.7,
  })
  s.fish(pos.bx, pos.by + 10 * sin(t * 2.9) - 7 * beat, pos.fishSize, end ? 'smile' : 'neutral', 11 + 3 * sin(t * 2.6), false, true, false, 0, 480)
  if (idle) s.stage.fish.pose(t, 'neutral', true)
  s.shadow = 1
}

export function direct(stage: Stage, f: Frame, time: number, idle = false, elapsed = 0) {
  reset(f)
  const s = new Shot(f, stage, time)
  const { b } = s
  if (b < 2.5 || b >= 322) cover(s, idle ? elapsed : time, idle)
  else if (b < 31.6) chorus(s, 0)
  else if (b < 96) mission(s)
  else if (b < 127.6) chorus(s, 1)
  else if (b < 160) street(s)
  else if (b < 192) rap(s)
  else if (b < 222) expedition(s)
  else if (b < 260) bridge(s)
  else if (b < 291.6) chorus(s, 2)
  else finale(s)
  return s.shadow
}

export function mountFilm(back: HTMLCanvasElement, canvas: HTMLCanvasElement, audio: HTMLAudioElement) {
  const stage = makeStage(canvas)
  const c = back.getContext('2d', { alpha: false, willReadFrequently: true })!
  let lastWidth = 0, lastHeight = 0, lastTime = -1, lastDraw = 0
  let raf = 0, stopped = false, wasPlaying = false
  const start = performance.now()

  function frame(now: number) {
    if (stopped) return
    const elapsed = (now - start) / 1000
    const playing = !audio.paused && !audio.ended
    const time = audio.currentTime
    const idle = time === 0 && !playing
    const w = back.clientWidth, h = back.clientHeight
    const changed = lastWidth !== w || lastHeight !== h || wasPlaying !== playing
    if (playing || (idle && !stage.software)) raf = requestAnimationFrame(frame)
    canvas.classList.toggle('floating', idle && stage.software)
    if (w < 2 || h < 2 || (!changed && (now - lastDraw < 1000 / (playing ? 60 : 25) || (!idle && time === lastTime)))) return
    lastDraw = now
    lastHeight = h
    lastWidth = w
    wasPlaying = playing
    lastTime = time
    const fast = stage.software && playing
    const maxEdge = fast ? 1600 : 2560
    const dpr = Math.min(2, devicePixelRatio, maxEdge / w, maxEdge / h)
    const width = Math.round(w * dpr), height = Math.round(h * dpr)
    if (back.width !== width || back.height !== height) {
      back.width = width
      back.height = height
    }
    const f = fit(c, width, height, beats(time) < 2.5 || beats(time) >= 322)
    const pixelScale = fast ? Math.min(1, 774 / Math.max(width, height)) : 1
    stage.resize(Math.round(width * pixelScale), Math.round(height * pixelScale), f.w, f.h)
    const shadow = direct(stage, f, time, idle, stage.software ? 0 : elapsed)
    stage.render(shadow, fast, c)
  }
  function sync() {
    cancelAnimationFrame(raf)
    lastDraw = -Infinity
    lastTime = -1
    raf = requestAnimationFrame(frame)
  }
  const mediaEvents = ['play', 'playing', 'pause', 'seeked', 'seeking', 'ended', 'loadedmetadata']
  const resize = new ResizeObserver(sync)
  resize.observe(back)
  mediaEvents.forEach(name => audio.addEventListener(name, sync))
  sync()
  return () => {
    stopped = true
    resize.disconnect()
    mediaEvents.forEach(name => audio.removeEventListener(name, sync))
    cancelAnimationFrame(raf)
    stage.dispose()
  }
}