export type Pen = CanvasRenderingContext2D
export type Color = string | CanvasGradient
export const navy = '#172653'
export const white = '#fffdf6'
export const pink = '#ff8798'
export const mango = '#ffb727'
export const coral = '#fb6552'
export const blue = '#367cfa'
export const TAU = Math.PI * 2
export const beat = 60 / 148
export const rad = (angle: number) => angle * Math.PI / 180
export const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n))
export const mix = (a: number, b: number, p: number) => a + (b - a) * p
export const ease = (p: number) => 1 - (1 - clamp(p)) ** 3
export const smooth = (t: number) => clamp(t) ** 2 * (3 - 2 * clamp(t))
export const pop = (p: number) => 1 + 2.6 * (clamp(p) - 1) ** 3 + 1.6 * (clamp(p) - 1) ** 2
export const pulse = (t: number) => (1 - (t - Math.floor(t))) ** 4

export function at(c: Pen, x: number, y: number, angle: number, scale: number, draw: () => void) {
  if (Math.abs(scale) < 0.0001) return
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(scale, scale)
  draw()
  c.restore()
}

export function shape(c: Pen, d: string | Path2D, fill?: Color, stroke?: Color, weight = 2) {
  const path = typeof d === 'string' ? new Path2D(d) : d
  if (fill) { c.fillStyle = fill; c.fill(path, 'evenodd') }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = weight; c.stroke(path) }
}

export function line(c: Pen, d: string, stroke: Color = navy, weight = 4) {
  shape(c, d, undefined, stroke, weight)
}

export function oval(c: Pen, x: number, y: number, rx: number, ry: number, fill: Color,
  angle = 0, stroke?: Color, weight = 2) {
  c.beginPath()
  c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), angle, 0, TAU)
  c.fillStyle = fill
  c.fill()
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = weight; c.stroke() }
}

export function dot(c: Pen, x: number, y: number, r: number, fill: Color) {
  oval(c, x, y, r, r, fill)
}

export function box(c: Pen, x: number, y: number, w: number, h: number, r: number, fill: Color,
  stroke?: Color, weight = 2) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fillStyle = fill
  c.fill()
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = weight; c.stroke() }
}

export function wash(c: Pen, from: string, to: string, top: number, bottom: number) {
  const g = c.createLinearGradient(0, top, 0, bottom)
  g.addColorStop(0, from)
  g.addColorStop(1, to)
  return g
}

interface TypeOptions {
  face?: 'Song' | 'Block' | 'Pop'; color?: Color; stroke?: string; weight?: number
  width?: number; angle?: number; tracking?: number; height?: number; extrude?: string
}

export function lettering(c: Pen, txt: string, x: number, y: number, size: number, o: TypeOptions = {}) {
  c.save()
  c.translate(x, y)
  c.rotate(o.angle || 0)
  c.font = `${size}px ${o.face || 'Song'}, Song, sans-serif`
  if (o.tracking) c.letterSpacing = `${o.tracking}px`
  c.textAlign = 'center'
  c.textBaseline = 'alphabetic'
  const m = c.measureText(txt)
  const baseline = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2
  c.scale(o.width ? Math.min(1, o.width / Math.max(1, m.width)) : 1, o.height ?? 1)
  if (o.extrude) {
    c.fillStyle = o.extrude
    for (let i = 24; i >= 1; i--) c.fillText(txt, -i * 0.875, baseline + i)
  }
  if (o.stroke) {
    c.lineWidth = o.weight ?? size * 0.07
    c.strokeStyle = o.stroke
    c.strokeText(txt, 0, baseline)
  }
  c.fillStyle = o.color || white
  c.fillText(txt, 0, baseline)
  c.restore()
}

const twinkle = 'M0 -1 Q0.12 -0.12 0.85 0 Q0.12 0.12 0 1 Q-0.12 0.12 -0.85 0 Q-0.12 -0.12 0 -1Z'
export function star(c: Pen, x: number, y: number, r: number, fill: Color = white,
  angle = 0, stroke?: string, weight = 3) {
  at(c, x, y, angle, r, () => shape(c, twinkle, fill, stroke, weight / r))
}

export function heart(c: Pen, x: number, y: number, s: number, color: string, a = 0, stroke?: string) {
  at(c, x, y, a, s / 50, () => shape(c,
    'M0 -20 C20 -65 78 -28 40 9 Q25 27 0 45 Q-25 27 -40 9 C-78 -28 -20 -65 0 -20Z', color, stroke, 5))
}

export function paw(c: Pen, x: number, y: number, size: number, color: Color, angle = 0) {
  at(c, x, y, angle, size / 100, () => {
    shape(c, 'M-29 16 C-16 3 -14 -6 0 -6 C14 -6 16 3 29 16 C43 31 33 50 15 45 Q0 39 -15 45 C-33 50 -43 31 -29 16Z', color)
    for (const side of [1, -1]) {
      oval(c, 15 * side, -30, 11.7, 16.8, color, side * 0.18)
      oval(c, 40 * side, -9, 10.5, 15.2, color, side * 0.46)
    }
  })
}

export function marks(c: Pen, x: number, y: number, angle: number, s: number, color: string) {
  at(c, x, y, angle, s, () => {
    shape(c, 'M-4 -10 L-51 -31 Q-60 -1 -57 -1 L-4 -2Z', color)
    shape(c, 'M0 -13 L-21 -55 Q-36 -51 -41 -44 L-7 -12Z', color)
    shape(c, 'M-5 4 L-42 12 L-36 28 L-2 10Z', color)
  })
}

export function halftone(c: Pen, x: number, y: number, r: number, spacing: number, color: string) {
  c.beginPath()
  const n = Math.ceil(r / spacing)
  for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
    const dx = (i + (j % 2) / 2) * spacing, dy = j * spacing * 0.88
    const size = (1 - Math.hypot(dx, dy) / r) * spacing * 0.42
    if (size < 0.65) continue
    c.moveTo(x + dx + size, y + dy)
    c.arc(x + dx, y + dy, size, 0, TAU)
  }
  c.fillStyle = color
  c.fill()
}