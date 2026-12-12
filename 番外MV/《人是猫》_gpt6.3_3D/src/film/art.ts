import { blend, clamp, cos, PI, rad, rgb, seed, sin, TAU } from './clay'
import { draw, oval } from './face'

export type Ctx = CanvasRenderingContext2D
export const INK = '#172350'
export const PAPER = '#fffdf3'
export const CORAL = '#ff6273'
export const YELLOW = '#ffdf4a'
export const CYAN = '#59cfcf'
export const LATIN = 'Lilita, MV, sans-serif'
export const BLOCK = 'Dela, MV, sans-serif'
export const HAN = 'MV, Dela, sans-serif'

export type Frame = {
  c: Ctx
  w: number
  h: number
  l: number
  t: number
  portrait: boolean
  scale: number
}

// The film is composed in a 1600 by 900 action-safe area. The animated
// environment continues outside it; the title also has a vertical arrangement.
export function fit(c: Ctx, width: number, height: number, cover: boolean): Frame {
  const ratio = width / height
  const portrait = ratio < 1.07
  const w = portrait ? Math.max(cover ? 950 : 1060, 1460 * ratio) : Math.max(1600, 900 * ratio)
  const h = w / ratio
  const l = (1600 - w) / 2, t = (900 - h) / 2
  const scale = width / w
  return { c, w, h, l, t, portrait, scale }
}

export function reset({ c, scale, l, t }: Frame) {
  c.setTransform(scale, 0, 0, scale, -l * scale, -t * scale)
  c.lineCap = c.lineJoin = 'round'
  c.globalAlpha = 1
}
export function push(c: Ctx, x: number, y: number, angle = 0, size = 1) {
  c.save()
  c.translate(x, y)
  c.rotate(rad(angle))
  c.scale(size, size)
}
export function fill(f: Frame, color: string | CanvasGradient) {
  f.c.fillStyle = color
  f.c.fillRect(f.l - 2, f.t - 2, f.w + 4, f.h + 4)
}
export function wash(f: Frame, top: string, bottom: string) {
  const gradient = f.c.createLinearGradient(0, f.t, 0, f.t + f.h)
  gradient.addColorStop(0, top)
  gradient.addColorStop(1, bottom)
  fill(f, gradient)
}
export function tweenColor(a: string, b: string, amount: number) {
  return `rgb(${blend(rgb(a), rgb(b), amount).map(v => Math.round(v * 255)).join(',')})`
}
export function line(c: Ctx, x1: number, y1: number, x2: number, y2: number, stroke: string, thickness: number) {
  c.beginPath()
  c.moveTo(x1, y1)
  c.lineTo(x2, y2)
  c.lineWidth = thickness
  c.strokeStyle = stroke
  c.stroke()
}
export function rect(c: Ctx, x: number, y: number, w: number, h: number, r: number, color: string | CanvasGradient) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fillStyle = color
  c.fill()
}
export function circle(c: Ctx, x: number, y: number, r: number, stroke: string, thickness: number) {
  c.beginPath()
  c.arc(x, y, r, 0, TAU)
  c.strokeStyle = stroke
  c.lineWidth = thickness
  c.stroke()
}
export function type(c: Ctx, text: string, x: number, y: number, height: number, color = PAPER, font = HAN, outline = 0, edge = INK, maxWidth = 2200) {
  c.font = `${height}px ${font}`
  c.textBaseline = 'middle'
  c.textAlign = 'center'
  if (outline > 0) {
    c.lineWidth = outline
    c.strokeStyle = edge
    c.strokeText(text, x, y, maxWidth)
  }
  c.fillStyle = color
  c.fillText(text, x, y, maxWidth)
}
export function dimensional(c: Ctx, text: string, x: number, y: number, h: number, maxW: number, tilt = 0, font = HAN, color = PAPER, edge = INK) {
  push(c, x, y, tilt)
  const cjk = /[^\x00-\x7f]/.test(text)
  if (cjk) font = HAN
  c.letterSpacing = `${h * (cjk ? .04 : .012)}px`
  const width = h * (cjk ? .061 : .043)
  type(c, text, -h * .039, h * .079, h, edge, font, width * 1.37, edge, maxW)
  type(c, text, -h * .014, h * .033, h, '#97abde', font, width, edge, maxW)
  type(c, text, 0, 0, h, color, font, cjk ? width : 0, edge, maxW)
  c.restore()
}
export function sparkle(c: Ctx, x: number, y: number, r: number, angle: number, color = PAPER, edge?: string) {
  push(c, x, y, angle, r / 30)
  draw(c, 'M0 -33 Q4 -5 26 0 Q5 4 0 33 Q-4 5 -26 0 Q-5 -4 0 -33', color, edge, 3.3)
  c.restore()
}
export function pawprint(c: Ctx, x: number, y: number, r: number, angle: number, color: string) {
  push(c, x, y, angle, r / 30)
  for (const d of [-1, 1]) {
    oval(c, d * 23, -6, 6.4, 9.2, color, d * .45)
    oval(c, d * 8, -18, 6.9, 10.4, color, d * .15)
  }
  draw(c, 'M0 -3 C9 -3 15 8 19 14 C24 25 13 30 4 26 Q0 25 -4 26 C-16 30 -23 24 -19 14 Q-10 -3 0 -3', color)
  c.restore()
}
export function heart(c: Ctx, x: number, y: number, r: number, angle = -8, color = CORAL, edge?: string) {
  push(c, x, y, angle, r / 30)
  draw(c, 'M0 -14 C-13 -36 -54 -17 0 26 C54 -17 13 -36 0 -14Z', color, edge, 5)
  oval(c, -11, -12, 4.3, 2.7, '#fff3e9', -.57)
  c.restore()
}
export function note(c: Ctx, x: number, y: number, r: number, angle: number, color: string, pair = true) {
  push(c, x, y, angle, r / 28)
  oval(c, -13, 14, 10.2, 7.4, color, -.43)
  if (pair) {
    draw(c, 'M-9 14 V-15 L21 -25 V7 H15 V-11 L-3 -5 V14Z', color)
    oval(c, 11, 7, 10, 7.4, color, -.48)
  } else {
    draw(c, 'M-9 12 L-9 -22 L-3 -22 Q-1 -16 10 -13 Q17 -10 10 4 Q11 -4 -3 -6 L-3 12Z', color)
  }
  c.restore()
}
export function emphasis(c: Ctx, x: number, y: number, size: number, angle: number, color = PAPER) {
  push(c, x, y, angle, size)
  for (let i = -1; i <= 1; i++) {
    push(c, 0, 0, i * 24)
    draw(c, i === 0 ? 'M26 -1 Q97 -15 91 -3 Q97 8 26 3Z' : 'M32 0 Q70 -12 72 0 Q68 8 32 3Z', color, color, 2)
    c.restore()
  }
  c.restore()
}
export function dots(c: Ctx, x: number, y: number, radius: number, tint: string, grid = 18) {
  c.beginPath()
  const n = Math.ceil(radius / grid)
  for (let i = -n; i <= n; ++i) for (let j = -n; j <= n; ++j) {
    const d = Math.sqrt(i * i + j * j) / n
    if (d >= .98) continue
    const r = grid * .36 * (1 - d)
    const cx = x + (i + (j % 2) / 2) * grid, cy = y + j * grid
    c.moveTo(cx + r, cy)
    c.arc(cx, cy, r, 0, TAU)
  }
  c.fillStyle = tint
  c.fill()
}
export function rays(f: Frame, cx: number, cy: number, tint: string, angle: number, count = 16) {
  const { c, w, h } = f
  const r = Math.max(w, h) * 1.6
  push(c, cx, cy, angle)
  c.beginPath()
  for (let i = 0; i < count; i++) {
    const a = TAU * i / count
    c.moveTo(0, 0)
    c.lineTo(r * cos(a), r * sin(a))
    c.lineTo(r * cos(a + PI / count), r * sin(a + PI / count))
  }
  c.fillStyle = tint
  c.fill()
  c.restore()
}
export function confetti(f: Frame, t: number, n: number) {
  const { c, w, h, l, t: top } = f
  const colors = [PAPER, '#ff6964', '#ffe856', '#529afd', '#ff84a8', '#3bddda']
  for (let i = 0; i < n; ++i) {
    const x = l + seed(i + 4) * w + 30 * cos(i + t * 3)
    const y = top - 80 + (seed(i + 103) * h + t * (154 + 98 * seed(i * 4))) % (h + 160)
    push(c, x, y, t * 125 + i * 34)
    rect(c, -5, -10, 10 * clamp(1.2 * Math.abs(cos(t * 3 + i)), .2), 20, 2, colors[i % colors.length])
    c.restore()
  }
}