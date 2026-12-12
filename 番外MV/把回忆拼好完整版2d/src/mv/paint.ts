export type Pen = CanvasRenderingContext2D
export type Color = string | CanvasGradient
export type Point = [number, number]
export const TAU = Math.PI * 2
export const { sin, cos, round, floor, max, min, abs, sqrt, pow } = Math

export function sat(n: number) { return min(1, max(0, n)) }
export function mix(x: number, y: number, t: number) { return x + (y - x) * t }
export function prog(a: number, b: number, t: number) { return sat((t - a) / (b - a)) }
export function ease(a: number, b: number, t: number) {
  const p = prog(a, b, t)
  return p * p * (3 - 2 * p)
}
export function fade(a: number, b: number, t: number, len = 0.25) {
  return ease(a, a + len, t) * (1 - ease(b - len, b, t))
}
export function arc(t: number) { return sin(sat(t) * Math.PI) }
export function mod(a: number, b: number) { return a - b * floor(a / b) }
export function hash(n: number) {
  n = Math.imul(n ^ (n >>> 16), 0x7feb352d)
  n = Math.imul(n ^ (n >>> 15), 0x846ca68b)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}
export function random(seed: number) {
  return () => hash(++seed)
}
export function canvas(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = Math.ceil(w)
  c.height = Math.ceil(h)
  return c
}
export function pen(c: HTMLCanvasElement) {
  const g = c.getContext('2d')!
  g.imageSmoothingEnabled = false
  return g
}

export function box(g: Pen, x: number, y: number, w: number, h: number, color: Color) {
  g.fillStyle = color
  g.fillRect(round(x), round(y), round(w), round(h))
}

export function ramp(g: Pen, y: number, h: number, ...colors: string[]) {
  const grad = g.createLinearGradient(0, y, 0, y + h)
  colors.forEach((c, i) => grad.addColorStop(i / (colors.length - 1), c))
  return grad
}

export function mist(g: Pen, x: number, y: number, r: number, color: string, ry = r) {
  if (r < 0.5 || ry < 0.5) return
  g.save()
  g.translate(x, y)
  g.scale(1, ry / r)
  const glow = g.createRadialGradient(0, 0, 0, 0, 0, r)
  glow.addColorStop(0, color)
  glow.addColorStop(1, color.slice(0, 7) + '00')
  g.fillStyle = glow
  g.fillRect(-r, -r, r * 2, r * 2)
  g.restore()
}

export function oval(g: Pen, x: number, y: number, rx: number, ry: number, color: Color) {
  if (rx <= 0 || ry <= 0) return
  g.fillStyle = color
  const height = max(1, round(ry * 2))
  for (let i = 0; i < height; i++) {
    const dx = rx * sqrt(1 - ((2 * i + 1) / height - 1) ** 2)
    g.fillRect(round(x - dx), round(y - ry) + i, max(1, round(2 * dx)), 1)
  }
}

export function line(g: Pen, x: number, y: number, u: number, v: number, c: Color, size = 1) {
  const count = max(1, Math.ceil(abs(x - u)), Math.ceil(abs(y - v)))
  g.fillStyle = c
  for (let i = 0; i <= count; i++) {
    g.fillRect(round(mix(x, u, i / count)), round(mix(y, v, i / count)), size, size)
  }
}

export function poly(g: Pen, pts: number[], c: Color) {
  g.fillStyle = c
  g.beginPath()
  for (let i = 0; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1])
  g.closePath()
  g.fill()
}

export function sparkle(g: Pen, x: number, y: number, r: number, c = '#fff8ca') {
  if (r <= 0) return
  const a = round(r * 0.8)
  const b = round(r)
  x = round(x)
  y = round(y)
  box(g, x, y - b, 1, b * 2 + 1, c)
  box(g, x - a, y, a * 2 + 1, 1, c)
  if (r > 3) box(g, x - 1, y - 1, 3, 3, c)
  if (r > 6) {
    box(g, x - 1, y - 3, 3, 7, c)
    box(g, x - 2, y - 1, 5, 3, c)
  }
}

export function turn(g: Pen, x: number, y: number, angle: number, paint: () => void, sx = 1, sy = sx) {
  g.save()
  g.translate(round(x), round(y))
  if (angle) g.rotate(angle)
  g.scale(sx, sy)
  paint()
  g.restore()
}

export function alpha(g: Pen, opacity: number, paint: () => void) {
  if (opacity <= 0) return
  g.save()
  g.globalAlpha *= sat(opacity)
  paint()
  g.restore()
}