import { Stage, gate } from './stage'
import { cover } from './cover'
import { lettering, subtitles } from './lettering'
import { canvas, min, max, pen } from './paint'
import { shoot } from './director'
import { loadActors } from './actors'
import { seaTextures } from './sea'
import { skyTextures } from './sky'

export async function prepare() {
  await Promise.all([
    loadActors(), document.fonts.load('64px Brush'), document.fonts.load('19px Song'),
  ])
}

export class Film {
  private readonly stage: Stage
  private readonly ink: HTMLCanvasElement
  private readonly ambient: HTMLCanvasElement
  private quality = 2
  private slow = 0
  private idle = 0

  constructor(view: HTMLCanvasElement, ink: HTMLCanvasElement, ambient: HTMLCanvasElement) {
    this.stage = new Stage(view)
    this.ink = ink
    this.ambient = ambient
    // Paint the upcoming palettes between frames, not on their first beat.
    const jobs = (['dark', 'dawn', 'noon', 'rain', 'dream'] as const).flatMap(mood => [
      () => skyTextures(this.stage, mood), () => seaTextures(this.stage, mood),
    ])
    const prime = () => {
      jobs.shift()?.()
      if (jobs.length) this.idle = requestIdleCallback(prime)
    }
    if (typeof requestIdleCallback === 'function') this.idle = requestIdleCallback(prime)
  }

  draw(t: number, poster: boolean, cc: boolean, lift: number, still = false, fixedW?: number, fixedH?: number) {
    const s = this.stage
    const view = s.view
    const pw = view.clientWidth || 640, ph = view.clientHeight || 360
    const [w, h] = fixedW && fixedH ? [fixedW, fixedH] : still ? [640, 360] : gate(pw, ph, poster)
    const start = performance.now()
    s.resize(w, h, still ? 3 : this.quality)
    s.begin(t, poster)
    const k = still ? 3 : max(2, min(3, 1.1 * pw * devicePixelRatio / w))
    if (this.ink.width !== Math.round(w * k) || this.ink.height !== Math.round(h * k)) {
      this.ink.width = Math.round(w * k)
      this.ink.height = Math.round(h * k)
    }
    const g = pen(this.ink)
    g.setTransform(this.ink.width / w, 0, 0, this.ink.height / h, 0, 0)
    g.clearRect(0, 0, w, h)
    g.save()
    if (poster) {
      cover(s)
      lettering(g, w, h, t)
    } else {
      shoot(s, g)
      if (cc) subtitles(g, w, h, t, lift)
    }
    g.restore()
    s.end()
    if (!still && (ph < this.ambient.clientHeight - 2 || pw < this.ambient.clientWidth - 2)) {
      pen(this.ambient).drawImage(view, 0, 0, this.ambient.width, this.ambient.height)
    }
    if (!poster && !still) {
      this.slow = max(0, this.slow + (performance.now() - start > 34 ? 1 : -1))
      if (this.slow > 12) this.quality = 1
    }
  }

  still(t: number, cc: boolean) {
    this.draw(t, false, cc, 0, true)
    const img = canvas(1920, 1080), g = pen(img)
    g.drawImage(this.stage.view, 0, 0)
    g.drawImage(this.ink, 0, 0)
    return img.toDataURL('image/png')
  }

  /** 导出用：按给定尺寸实时渲染该时刻，返回 JPEG，避免固定 1920x1080 PNG 的开销。 */
  frame(t: number, cc: boolean, w: number, h: number, quality = .92) {
    this.draw(t, false, cc, 0, false, w, h)
    const img = canvas(w, h), g = pen(img)
    g.drawImage(this.stage.view, 0, 0, w, h)
    g.drawImage(this.ink, 0, 0, w, h)
    return img.toDataURL('image/jpeg', quality)
  }

  dispose() {
    if (this.idle) cancelIdleCallback(this.idle)
    this.stage.dispose()
  }
}