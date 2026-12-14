import { projector } from './projector'
import { loadCast } from './cast'
import { clamp, type Point } from './math'

export type Playback = {
  poster: boolean
  interactive: boolean
  reduced: boolean
  exporting?: boolean
}

export async function openTheater(
  canvas: HTMLCanvasElement,
  light: HTMLCanvasElement,
  audio: HTMLMediaElement,
  state: Playback,
  signal: AbortSignal,
  ready: () => void
) {
  // Keyword plates are drawn once to canvas, so the lyric font must be in before the first frame.
  const fonts = Promise.all([
    document.fonts.load('600 136px Song'),
    document.fonts.load('800 138px Brush'),
    document.fonts.load('700 136px Cute'),
  ]).catch(() => {})
  const assets = await loadCast()
  await fonts
  if (signal.aborted) {
    Object.values(assets).forEach(t => t.dispose())
    return
  }
  const { project, stage, renderer, software } = projector(canvas, light, assets)
  const pointer = { x: 0, y: 0 }
  let needsFrame = true
  let pixelBudget = 2400000
  function size() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    if (Math.abs(stage.aspect - w / h) > 0.01) stage.sky.clearCache()
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const limit = software ? (state.poster ? 1800000 : 470000) : pixelBudget
    renderer.setPixelRatio(Math.min(software ? dpr : Math.max(dpr, 1.4), Math.sqrt(limit / (w * h))))
    renderer.setSize(w, h, false)
    stage.resize(w, h, dpr)
    needsFrame = true
  }
  const observer = new ResizeObserver(size)
  observer.observe(canvas)
  size()
  const relative = (e: PointerEvent): Point => {
    const r = canvas.getBoundingClientRect()
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
  }
  canvas.addEventListener(
    'pointermove',
    e => {
      const p = relative(e)
      pointer.x = p.x * 2 - 1
      pointer.y = p.y * 2 - 1
      if (stage.drag?.pointerId === e.pointerId) Object.assign(stage.drag, p)
      const hit = state.interactive && stage.hit(p)
      canvas.style.cursor = stage.drag ? 'grabbing' : hit ? (hit.startsWith('piece') ? 'grab' : 'pointer') : ''
      needsFrame = true
    },
    { signal }
  )
  canvas.addEventListener(
    'pointerleave',
    () => {
      pointer.x = pointer.y = 0
      needsFrame = true
    },
    { signal }
  )
  canvas.addEventListener(
    'pointerdown',
    e => {
      if (!state.interactive || e.button !== 0) return
      const p = relative(e),
        id = stage.hit(p)
      if (state.poster && id.startsWith('piece')) {
        canvas.setPointerCapture(e.pointerId)
        stage.drag = { ...p, id, pointerId: e.pointerId }
      } else stage.tap(p, id)
      needsFrame = true
    },
    { signal }
  )
  function drop(e: PointerEvent) {
    if (!stage.drag || stage.drag.pointerId !== e.pointerId) return
    if (e.type === 'pointerup' && state.poster) stage.tap(relative(e), stage.drag.id)
    stage.drag = undefined
    canvas.style.cursor = ''
    needsFrame = true
  }
  canvas.addEventListener('pointerup', drop, { signal })
  canvas.addEventListener('pointercancel', drop, { signal })
  canvas.addEventListener(
    'webglcontextrestored',
    () => {
      stage.sky.clearCache()
      needsFrame = true
    },
    { signal }
  )
  let frame = 0,
    then = 0,
    idle = 0,
    rendered = false,
    lastTime = -1
  let frames = 0,
    frameCost = 0
  function draw(ms: number) {
    if (signal.aborted) return
    frame = requestAnimationFrame(draw)
    if (state.exporting) {
      then = ms
      return
    }
    const dt = clamp((ms - then) * 0.001, 0, 0.5)
    if (dt < 1 / 65 && !needsFrame) return
    then = ms
    const factor = 1 - Math.exp(-dt * 5.7)
    const toX = state.interactive && !state.reduced ? pointer.x : 0
    const toY = state.interactive && !state.reduced ? pointer.y : 0
    stage.pointer.x += (toX - stage.pointer.x) * factor
    stage.pointer.y += (toY - stage.pointer.y) * factor
    if (state.poster && !state.reduced) idle += Math.min(0.06, dt)
    // The MP3 clock, not the render loop, owns every cut and character cue.
    const time = state.poster ? idle : audio.currentTime
    if (
      !needsFrame &&
      time === lastTime &&
      stage.poster === state.poster &&
      !stage.taps.length &&
      Math.abs(stage.pointer.x - toX) + Math.abs(stage.pointer.y - toY) < 0.002
    )
      return
    lastTime = time
    needsFrame = false
    if (software && stage.poster !== state.poster) size()
    project(time, ms * 0.001, state.poster, state.interactive)
    if (!rendered) {
      rendered = true
      ready()
    }
    // Software WebGL and high-DPI phones should not lose the editing rhythm.
    if (!software && dt > 0 && ++frames > 3) {
      frameCost += dt
      if (frames >= 21) {
        if (frameCost > 1.05 && pixelBudget > 580000) {
          pixelBudget = Math.max(560000, Math.min(pixelBudget * 0.58, canvas.width * canvas.height * 0.65))
          size()
        }
        frames = frameCost = 0
      }
    }
  }
  signal.addEventListener(
    'abort',
    () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      stage.dispose()
      renderer.dispose()
    },
    { once: true }
  )
  frame = requestAnimationFrame(draw)
}
