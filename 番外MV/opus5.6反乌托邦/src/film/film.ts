import slogan from '../assets/slogan.woff2'
import heavy from '../assets/heavy.woff2'
import hand from '../assets/hand.woff2'
import { ARTICLES, LYRICS, clamp, outExpo, part, smooth } from './time'
import { BLUE, BONE, RED } from './shaders'
import { HEAVY, SLOGAN, Stage } from './stage'
import { Sets } from './sets'
import { direct } from './shots'

let fonts: Promise<unknown> | null = null
const loadFonts = () =>
  (fonts ??= Promise.all(
    ([['MV Slogan', slogan], ['MV Heavy', heavy], ['MV Hand', hand]] as const).map(async ([n, u]) => {
      const f = new FontFace(n, `url(${u})`)
      document.fonts.add(await f.load())
    }),
  ))

function lyric(g: CanvasRenderingContext2D, w: number, h: number, T: number, bar: number, lift: boolean) {
  const L = LYRICS.find(l => T >= l.a && T < l.b)
  if (!L || L.big) return
  const chars = Array.from(L.text)
  const fs = h * 0.047
  const gap = fs * 0.14
  const cw = (c: string) => (c === ' ' ? fs * 0.55 : fs)
  const W = chars.reduce((a, c) => a + cw(c) + gap, -gap)
  const y = h * (lift ? 0.83 : 0.937)
  let x = w / 2 - W / 2
  const p = ((T - L.a) / ((L.b - L.a) * 0.84)) * chars.length
  g.save()
  g.globalAlpha = Math.min(part(T, L.a, L.a + 0.08), 1 - part(T, L.b - 0.07, L.b))
  g.font = `${fs}px ${HEAVY}`
  g.textBaseline = 'middle'
  g.textAlign = 'center'
  if (bar < 0.1 || lift) {
    g.shadowColor = 'rgba(4,4,8,.9)'
    g.shadowBlur = fs * 0.35
  }
  const a0 = g.globalAlpha
  chars.forEach((c, i) => {
    const k = clamp(p - i)
    const m = cw(c)
    if (c !== ' ') {
      if (k < 1) {
        // 还没唱到的字被涂黑；唱到时涂条向右撕开
        const e = smooth(k)
        g.globalAlpha = a0 * 0.26
        g.fillStyle = BONE
        g.fillRect(x + m * e, y - fs * 0.46, m * (1 - e) + gap * 0.4, fs * 0.88)
      }
      if (k > 0) {
        const fresh = clamp(1 - (p - i - 1) / 2.2)
        g.globalAlpha = a0 * smooth(k * 2)
        g.fillStyle = BONE
        g.fillText(c, x + m / 2, y + fs * 0.02)
        if (fresh > 0) {
          g.globalAlpha = a0 * fresh * smooth(k * 2)
          g.fillStyle = '#6aa5ff'
          g.fillText(c, x + m / 2, y + fs * 0.02)
        }
      }
    }
    x += m + gap
  })
  g.restore()
}

function article(g: CanvasRenderingContext2D, w: number, h: number, T: number) {
  let i = ARTICLES.length - 1
  while (i > 0 && ARTICLES[i].t > T) i--
  const A = ARTICLES[i]
  const t = T - A.t - (i === 0 ? 1.13 : 0)
  const last = i === ARTICLES.length - 1
  const D = last ? 1.4 : 3.3
  if (t < 0 || t > D) return
  const e = outExpo(t * 2.6)
  const out = 1 - part(t, D - 0.25, D)
  const fs = h * 0.046
  const x = w * 0.045
  const y = h * 0.165
  g.save()
  g.globalAlpha = out
  g.font = `${fs}px ${SLOGAN}`
  g.textBaseline = 'middle'
  g.textAlign = 'left'
  const a = g.measureText(A.no).width + fs * 0.7
  const b = Math.max(g.measureText(A.law).width, fs * 4) + fs * 0.7
  g.fillStyle = RED
  g.fillRect(x, y, a * e, fs * 1.5)
  const e2 = outExpo((t - 0.12) * 2.6)
  g.fillStyle = BONE
  g.fillRect(x + a, y, b * e2, fs * 1.5)
  g.save()
  g.beginPath()
  g.rect(x, y, a * e, fs * 1.5)
  g.clip()
  g.fillStyle = BONE
  g.fillText(A.no, x + fs * 0.35, y + fs * 0.79)
  g.restore()
  g.beginPath()
  g.rect(x + a, y, b * e2, fs * 1.5)
  g.clip()
  g.fillStyle = '#0b090b'
  if (last) g.fillRect(x + a + fs * 0.35, y + fs * 0.32, fs * 4, fs * 0.86)
  else g.fillText(A.law, x + a + fs * 0.35, y + fs * 0.79)
  g.restore()
}

/** 一支片 = 一个 GL 画布 + 一个 2D 叠加画布；播放器与导出器共用 */
export class Film {
  stage: Stage
  g: CanvasRenderingContext2D
  constructor(public gl: HTMLCanvasElement, public ov: HTMLCanvasElement, preserve = false, samples = 4) {
    this.stage = new Stage(gl, preserve, samples)
    this.g = ov.getContext('2d')!
  }
  async init() {
    await Promise.all([loadFonts(), this.stage.load()])
    this.stage.sets = new Sets(this.stage)
  }
  resize(w: number, h: number) {
    this.stage.resize(w, h)
    if (this.ov.width !== w || this.ov.height !== h) {
      this.ov.width = w
      this.ov.height = h
    }
  }
  draw(T: number, o: { lyrics?: boolean; ui?: boolean; lift?: boolean } = {}) {
    const s = this.stage
    direct(s, T)
    s.render()
    const { g } = this
    const { width: w, height: h } = this.ov
    g.setTransform(1, 0, 0, 1, 0, 0)
    g.clearRect(0, 0, w, h)
    if (s.art) {
      const b = s.post.bar * h
      g.save()
      g.globalAlpha = 1
      g.beginPath()
      g.rect(0, b, w, h - b * 2)
      g.clip()
      s.art(g, w, h)
      g.restore()
      if (s.post.flash > 0.02 || s.post.fade < 0.99) {
        g.save()
        g.globalCompositeOperation = 'source-atop'
        g.globalAlpha = Math.max(clamp(s.post.flash), 1 - s.post.fade)
        g.fillStyle = s.post.fade < 0.99 ? '#000' : s.post.flashC
        g.fillRect(0, 0, w, h)
        g.restore()
      }
    }
    if (o.ui !== false) article(g, w, h, T)
    if (o.lyrics !== false && !s.hideLyric) lyric(g, w, h, T, s.post.bar, !!o.lift)
  }
  dispose() {
    this.stage.dispose()
  }
}
export { BLUE }
