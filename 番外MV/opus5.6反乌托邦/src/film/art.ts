import { BLUE, BONE, INK, RED } from './shaders'
import { TAU, clamp, hash, mid, mix, outCubic, smooth } from './time'

type X = CanvasRenderingContext2D
type P = [number, number]

/** 签字笔：带手抖和压感的折线，f 为画到哪 */
function pen(g: X, pts: P[], f: number, w: number, col: string, seed = 1) {
  if (f <= 0) return
  const n = Math.max(2, Math.ceil(pts.length * clamp(f)))
  g.strokeStyle = col
  g.lineCap = 'round'
  g.lineJoin = 'round'
  for (const [dx, lw, a] of [[0, w, 1], [w * 0.35, w * 0.5, 0.5]] as const) {
    g.globalAlpha = a
    g.lineWidth = lw
    g.beginPath()
    for (let i = 0; i < n && i < pts.length; i++) {
      const jx = (hash(i * 1.7 + seed) - 0.5) * w * 0.5 + dx
      const jy = (hash(i * 2.9 + seed) - 0.5) * w * 0.5
      if (i) g.lineTo(pts[i][0] + jx, pts[i][1] + jy)
      else g.moveTo(pts[i][0] + jx, pts[i][1] + jy)
    }
    g.stroke()
  }
  g.globalAlpha = 1
}
/** Catmull-Rom 采样 */
function curve(p: P[], n = 14, closed = false): P[] {
  const o: P[] = []
  const L = p.length
  const at = (i: number) => (closed ? p[((i % L) + L) % L] : p[clamp(i, 0, L - 1)])
  for (let i = 0; i < (closed ? L : L - 1); i++)
    for (let k = 0; k < n; k++) {
      const t = k / n
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
      const q = (j: 0 | 1) =>
        0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)
      o.push([q(0), q(1)])
    }
  o.push(closed ? p[0] : p[L - 1])
  return o
}
const circle = (x: number, y: number, r: number, n = 40): P[] => Array.from({ length: n + 2 }, (_, i) => [x + Math.cos((i / n) * TAU - 1.6) * r, y + Math.sin((i / n) * TAU - 1.6) * r])

const WHALE: P[] = [[-1.0, 0.02], [-0.96, -0.2], [-0.7, -0.36], [-0.3, -0.4], [0.15, -0.3], [0.52, -0.1], [0.78, -0.12], [0.86, -0.36], [1.12, -0.5], [1.02, -0.22], [1.2, 0.02], [0.92, 0.0], [0.72, 0.1], [0.4, 0.22], [0.0, 0.32], [-0.45, 0.34], [-0.85, 0.22]]

function whale(g: X, x: number, y: number, s: number, f: number, w: number, tail = 0) {
  const at = (p: P): P => {
    const k = Math.max(0, p[0] - 0.2)
    return [x + p[0] * s, y + (p[1] + k * k * tail) * s]
  }
  pen(g, curve(WHALE.map(at), 10, true), f * 1.3, w, '#9cc6ff')
  pen(g, curve(([[-0.98, 0.08], [-0.6, 0.12], [-0.2, 0.06], [0.1, 0.12]] as P[]).map(at)), f * 2 - 0.8, w * 0.8, BLUE)
  pen(g, curve(([[-0.3, 0.2], [-0.12, 0.5], [0.08, 0.56], [0.0, 0.26]] as P[]).map(at)), f * 2 - 0.9, w, '#9cc6ff')
  for (let i = 0; i < 4; i++) pen(g, curve(([[-0.9 + i * 0.13, 0.17 + i * 0.015], [-0.62 + i * 0.12, 0.23 + i * 0.012], [-0.4 + i * 0.12, 0.21 + i * 0.01]] as P[]).map(at)), f * 2 - 1, w * 0.5, BLUE)
  if (f > 0.6) {
    const [ex, ey] = at([-0.7, 0.0])
    g.fillStyle = BONE
    g.beginPath()
    g.arc(ex, ey, w * 1.1, 0, TAU)
    g.fill()
  }
}

function flower(g: X, x: number, y: number, r: number, f: number, w: number, col = '#9cc6ff', rot = 0) {
  for (let i = 0; i < 6; i++) {
    const a = rot + (i / 6) * TAU
    const c = Math.cos(a)
    const s = Math.sin(a)
    const q = (u: number, v: number): P => [x + (c * u - s * v) * r, y + (s * u + c * v) * r]
    pen(g, curve([q(0.16, 0), q(0.5, 0.36), q(0.95, 0.24), q(1.02, 0), q(0.95, -0.24), q(0.5, -0.36), q(0.16, 0)], 6), f * 1.8 - i * 0.13, w, col, i)
  }
  pen(g, circle(x, y, r * 0.17, 16), f * 2, w, BONE)
}

/** 签字笔画出的乌托邦：镜头追着笔尖横移，最后拉开 */
export function drawUtopia(g: X, w: number, h: number, f: number, u: number) {
  const U = h / 10
  const L = h * 0.0052
  g.save()
  const z = mix(1.55, 1, outCubic(smooth((u - 0.35) / 0.6)))
  const cx = mix(w * 0.25, w * 0.5, outCubic(u * 1.1))
  g.translate(w / 2, h * 0.55)
  g.scale(z, z)
  g.translate(-cx, -h * 0.55)
  g.shadowColor = BLUE
  g.shadowBlur = h * 0.012
  const d = (a: number, b: number) => clamp((f - a) / (b - a))
  const W = w / U
  const p = (x: number, y: number): P => [x * U, y * U]
  // 海平线与浪
  for (let k = 0; k < 4; k++) {
    const pts: P[] = []
    for (let i = 0; i <= 90; i++) pts.push(p((i / 90) * W, 7.1 + k * 0.52 + Math.sin(i * 0.42 + k * 1.7) * 0.13 * (1 + k * 0.4)))
    pen(g, pts, d(0 + k * 0.05, 0.42 + k * 0.08), L * (0.7 + k * 0.18), k % 2 ? BLUE : '#6ea6ff', k)
  }
  // 山
  pen(g, curve([p(0.2, 7.0), p(1.6, 5.1), p(2.5, 5.7), p(3.6, 4.0), p(5.2, 6.3), p(6.2, 5.7), p(7.6, 7.0)]), d(0.08, 0.36), L, BONE, 3)
  // 小房子，窗户开着
  const hx = 4.6
  pen(g, [p(hx, 7), p(hx, 5.7), p(hx + 0.9, 4.9), p(hx + 1.8, 5.7), p(hx + 1.8, 7)], d(0.26, 0.42), L * 1.1, '#9cc6ff', 4)
  pen(g, [p(hx + 0.6, 6.6), p(hx + 0.6, 5.95), p(hx + 1.2, 5.95), p(hx + 1.2, 6.6), p(hx + 0.6, 6.6)], d(0.38, 0.46), L * 0.9, BONE, 5)
  // 没有眼睛的太阳
  pen(g, circle(W * 0.5, 2.9, 0).map(() => p(W * 0.5, 2.6)), 0, L, BONE)
  pen(g, circle(W * 0.5 * U, 2.9 * U, 0.85 * U), d(0.36, 0.52), L * 1.2, BONE, 6)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU
    pen(g, [p(W * 0.5 + Math.cos(a) * 1.12, 2.9 + Math.sin(a) * 1.12), p(W * 0.5 + Math.cos(a) * 1.5, 2.9 + Math.sin(a) * 1.5)], d(0.46 + i * 0.008, 0.56 + i * 0.008), L, BONE, i)
  }
  // 鲸跃出海面
  whale(g, W * 0.68 * U, mix(6.6, 5.0, outCubic(d(0.45, 0.9))) * U, 1.9 * U, d(0.45, 0.78), L * 1.25, -0.5)
  // 花
  for (let i = 0; i < 7; i++) {
    const x = [1.0, 2.1, 3.2, 8.0, W - 3.4, W - 2.1, W - 0.9][i]
    const y = 8.3 - hash(i) * 1.5
    pen(g, curve([p(x, 9.8), p(x + 0.12, 9.1), p(x, y)]), d(0.5 + i * 0.04, 0.64 + i * 0.04), L, BLUE, i)
    flower(g, x * U, y * U, 0.52 * U, d(0.58 + i * 0.04, 0.8 + i * 0.04), L * 0.9, i % 3 ? '#9cc6ff' : BONE, i)
  }
  g.restore()
}

export function drawWhaleDream(g: X, w: number, h: number, t: number, f: number) {
  g.save()
  g.shadowColor = BLUE
  g.shadowBlur = h * 0.015
  for (let i = 0; i < 46; i++) {
    const x = ((hash(i) * w * 1.1 - t * h * 0.05 * (1 + hash(i + 4) * 2)) % (w * 1.1) + w * 1.1) % (w * 1.1)
    const y = hash(i + 80) * h
    const r = h * 0.002 * (1 + 2 * hash(i + 9))
    g.fillStyle = i % 5 ? 'rgba(156,198,255,.8)' : BONE
    g.fillRect(x, y, r * 2, r * 2)
  }
  whale(g, w * 0.32, h * (0.53 + Math.sin(t * 2) * 0.02), h * 0.27, f, h * 0.006, Math.sin(t * 5) * 0.22)
  g.restore()
}

export function drawFlower(g: X, x: number, y: number, s: number, f: number, t: number) {
  g.save()
  g.shadowColor = BLUE
  g.shadowBlur = s * 0.08
  const sw = Math.sin(t * 2) * 0.05
  const top: P = [x + s * (1.02 + sw), y - s * 0.72]
  pen(g, curve([[x, y], [x + s * 0.3, y - s * 0.16], [x + s * 0.72, y - s * 0.3], top]), f * 2, s * 0.024, '#5e9bff')
  pen(g, curve([[x + s * 0.55, y - s * 0.22], [x + s * 0.72, y - s * 0.12], [x + s * 0.95, y - s * 0.16], [x + s * 0.78, y - s * 0.27], [x + s * 0.55, y - s * 0.22]]), f * 2.2 - 0.8, s * 0.018, '#5e9bff')
  flower(g, top[0], top[1], s * 0.4 * outCubic(f), f * 1.6 - 0.45, s * 0.02, '#b9d8ff', t * 0.15)
  g.restore()
}

/** 被抽走的五线谱 */
export function staves(g: X, w: number, h: number, t: number, f: number) {
  g.save()
  const x0 = w * 0.29
  const tail = smooth((f - 0.62) / 0.38)
  const from = mix(x0, w * 1.05, tail)
  const Y = (x: number, k: number) => {
    const u = (x - x0) / (w - x0)
    return h * (0.47 - u * 0.2) + Math.sin(u * 7 - t * 5) * h * 0.035 * u + (k - 2) * h * mix(0.004, 0.024, smooth(u * 2.4))
  }
  const to = mix(x0, w * 1.05, clamp(f * 3))
  g.strokeStyle = INK
  g.lineWidth = h * 0.0028
  for (let k = 0; k < 5; k++) {
    g.beginPath()
    for (let i = 0; i <= 60; i++) {
      const x = mix(from, to, i / 60)
      if (i) g.lineTo(x, Y(x, k))
      else g.moveTo(x, Y(x, k))
    }
    g.stroke()
  }
  g.fillStyle = BLUE
  g.strokeStyle = BLUE
  for (let i = 0; i < 11; i++) {
    const v = (i / 11 + t * 0.42) % 1
    const x = mix(x0, w * 1.05, v)
    if (x < from || x > to) continue
    const y = Y(x, [1, 3, 2, 0, 4, 2, 1][i % 7])
    const r = h * mix(0.005, 0.016, smooth(v * 2))
    g.save()
    g.translate(x, y)
    g.rotate(-0.35)
    g.beginPath()
    g.ellipse(0, 0, r * 1.25, r * 0.92, 0, 0, TAU)
    g.fill()
    g.restore()
    g.lineWidth = r * 0.3
    g.beginPath()
    g.moveTo(x + r * 1.05, y)
    g.lineTo(x + r * 1.05, y - r * 5)
    if (i % 2) g.quadraticCurveTo(x + r * 2.8, y - r * 4, x + r * 2.6, y - r * 2.4)
    g.stroke()
  }
  g.restore()
}

/** 声波：真实人声能量 */
export function wave(g: X, w: number, h: number, t: number, a: number, blue: number) {
  g.save()
  g.lineWidth = h * 0.006
  g.strokeStyle = blue > 0.4 ? '#8fbcff' : BONE
  g.shadowColor = blue > 0.4 ? BLUE : RED
  g.shadowBlur = h * 0.03
  g.beginPath()
  for (let i = 0; i <= 220; i++) {
    const u = i / 220
    const env = Math.pow(Math.sin(u * Math.PI), 1.6)
    const e = mid(t - Math.abs(u - 0.5) * 0.5)
    const y = h * 0.5 + Math.sin(u * 60 - t * 22) * env * e * h * 0.17 * a * (0.6 + 0.4 * Math.sin(u * 171))
    const x = mix(w * 0.5, w * u, a)
    if (i) g.lineTo(x, y)
    else g.moveTo(x, y)
  }
  g.stroke()
  g.restore()
}

/** 心电平线；beat 为真时在末端跳一下 */
export function ekg(g: X, w: number, h: number, y: number, f: number, beat: boolean, col: string) {
  g.save()
  g.strokeStyle = col
  g.lineWidth = h * 0.0055
  g.beginPath()
  g.moveTo(0, h * y)
  const e = w * clamp(f * 1.1)
  if (beat) {
    const c = w * 0.72
    g.lineTo(c, h * y)
    for (const [dx, dy] of [[0.012, -0.03], [0.022, 0.05], [0.036, -0.2], [0.05, 0.1], [0.062, 0]] as const) g.lineTo(c + dx * w, h * (y + dy))
    g.strokeStyle = '#8fbcff'
    g.shadowColor = BLUE
    g.shadowBlur = h * 0.03
  }
  g.lineTo(Math.max(e, beat ? w : 0), h * y)
  g.stroke()
  g.restore()
}
