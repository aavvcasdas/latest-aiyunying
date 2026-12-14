import * as THREE from 'three'
import { Stage, touchLight, type Cast } from './stage'
import { cover } from './cover'
import { direct } from './director'

// 5 distinct earlier scenes captured as Polaroid memories: sakura bridge, picnic hill, rainy bus stop, rooftop, festival fireworks.
const stillTimes = [9.25, 15.6, 20.0, 28.65, 34.85]

/** The live player and offline renderer both enter through the same time-based shot list. */
export function projector(canvas: HTMLCanvasElement, light: HTMLCanvasElement, assets: Cast) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' })
  if (!gl) throw new Error('WebGL 2 unavailable')
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const software = !!info && /swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl })
  renderer.outputColorSpace = THREE.SRGBColorSpace
  const stage = new Stage(light, assets)

  // Photographs are previous rendered shots. Seeking straight to the dream
  // takes any missing photos off the same timeline, without advancing audio.
  function expose(index: number) {
    const surface = document.createElement('canvas')
    surface.width = 524
    surface.height = 352
    const ratio = surface.width / surface.height
    const w = Math.min(1, ratio / stage.aspect),
      h = Math.min(1, stage.aspect / ratio)
    const ctx = surface.getContext('2d')!
    for (const source of [canvas, light]) {
      ctx.drawImage(
        source,
        source.width * (1 - w) * 0.5,
        source.height * (1 - h) * 0.51,
        source.width * w,
        source.height * h,
        0,
        0,
        surface.width,
        surface.height
      )
    }
    const map = new THREE.CanvasTexture(surface)
    map.colorSpace = THREE.SRGBColorSpace
    stage.stills[index] = map
  }

  function paint() {
    stage.sky.sharp = !software
    stage.sky.cached(renderer, stage.cam)
    renderer.render(stage.scene, stage.cam)
  }

  function project(time: number, now = time, poster = false, interactive = false) {
    if (stage.poster !== poster || (!poster && Math.abs(stage.t - time) > 1.4)) {
      stage.taps.length = 0
      stage.drag = undefined
    }
    if (
      !poster &&
      ((time >= 52.63 && time < 58.33) || (time >= 125.93 && time < 152.81) || (time >= 159.53 && time < 162.75))
    ) {
      for (let i = 0; i < stillTimes.length; i++) {
        if (stage.stills[i]) continue
        stage.start(stillTimes[i], now, false)
        direct(stage)
        paint()
        expose(i)
      }
    }
    stage.start(time, now, poster)
    if (poster) cover(stage)
    else direct(stage)
    if (interactive) touchLight(stage)
    paint()
    if (!poster && time < 40) {
      const i = stillTimes.findIndex(at => time >= at && time < at + 0.38)
      if (i >= 0 && !stage.stills[i]) expose(i)
    }
  }
  return { project, stage, renderer, software }
}
