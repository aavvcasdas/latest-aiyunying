export type Point = { x: number; y: number }

export const TAU = Math.PI * 2
export const clamp = (x: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x))
export const mix = (x: number, y: number, f: number) => x + (y - x) * f
export const ramp = (a: number, b: number, x: number) => clamp((x - a) / (b - a))
export function ease(a: number, b: number, x: number) {
  const p = ramp(a, b, x)
  return p * p * (3 - 2 * p)
}
export const arc = (p: number) => 4 * p * (1 - p)
export const pulse = (t: number, center: number, width: number) => ease(width, 0, Math.abs(t - center))
export const part = (v: number) => v - Math.floor(v)
export const hash = (seed: number) => part(Math.sin(seed * 32.7346 + 927.141) * 43758.5453)
export const between = (a: Point, b: Point, p: number, lift = 0): Point => ({
  x: mix(a.x, b.x, p),
  y: mix(a.y, b.y, p) - arc(p) * lift,
})

export function curve(time: number, points: number[]) {
  for (let i = 2; i < points.length; i += 2) {
    if (time <= points[i]) return mix(points[i - 1], points[i + 1], ease(points[i - 2], points[i], time))
  }
  return points[points.length - 1]
}
