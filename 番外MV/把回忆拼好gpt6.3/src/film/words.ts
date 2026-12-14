import * as THREE from 'three'
import { ease } from './math'
import type { Stage } from './stage'

// Soft-3D marshmallow anime-MV lyric keywords.
// Airy white-to-pastel gradient face, gentle translucent colored rim & soft cushion shadow
// (no harsh dark ink outlines or heavy blocky extrusion).
const tints = {
  blue: { top: '#ffffff', bot: '#d4f1ff', rim: '#3b8be8', glow: 'rgba(59, 139, 232, 0.42)' },
  pink: { top: '#ffffff', bot: '#ffd8e7', rim: '#eb6c9d', glow: 'rgba(235, 108, 157, 0.42)' },
  gold: { top: '#fffef8', bot: '#ffeba3', rim: '#e09a24', glow: 'rgba(224, 154, 36, 0.42)' },
  orange: { top: '#fffbf5', bot: '#ffd4a8', rim: '#e37734', glow: 'rgba(227, 119, 52, 0.42)' },
  navy: { top: '#ffffff', bot: '#dbe3ff', rim: '#586ec9', glow: 'rgba(88, 110, 201, 0.44)' },
  mint: { top: '#ffffff', bot: '#c4faee', rim: '#2cb09a', glow: 'rgba(44, 176, 154, 0.42)' },
  grey: { top: '#ffffff', bot: '#dfe6f5', rim: '#6b7aa6', glow: 'rgba(107, 122, 166, 0.4)' },
  lilac: { top: '#ffffff', bot: '#e5dbff', rim: '#8b70de', glow: 'rgba(139, 112, 222, 0.44)' },
}
export type Tint = keyof typeof tints

type Plate = { face: HTMLCanvasElement; ratio: number }
const plates = new Map<string, Plate>()
const SIZE = 136
const TRACK = 10
const FONT = `700 ${SIZE}px Cute, Song, WhaleUI, "PingFang SC", sans-serif`

function drawSpaced(g: CanvasRenderingContext2D, text: string, cx: number, cy: number, mode: 'fill' | 'stroke') {
  const chars = Array.from(text)
  const widths = chars.map(c => g.measureText(c).width)
  const total = widths.reduce((a, b) => a + b, 0) + TRACK * Math.max(0, chars.length - 1)
  let x = cx - total / 2
  for (let i = 0; i < chars.length; i++) {
    const mid = x + widths[i] / 2
    if (mode === 'stroke') g.strokeText(chars[i], mid, cy)
    else g.fillText(chars[i], mid, cy)
    x += widths[i] + TRACK
  }
}

function makePlate(text: string, tint: Tint): Plate {
  const key = `${text}:${tint}`
  const cached = plates.get(key)
  if (cached) return cached
  const pal = tints[tint]

  const probe = document.createElement('canvas').getContext('2d')!
  probe.font = FONT
  const chars = Array.from(text)
  const rawW = chars.reduce((sum, c) => sum + probe.measureText(c).width, 0) + TRACK * Math.max(0, chars.length - 1)
  const w = Math.ceil(rawW) + 120
  const h = SIZE + 104
  const cx = w / 2,
    cy = h / 2 + 2

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const g = canvas.getContext('2d')!
  g.font = FONT
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.lineJoin = 'round'
  g.lineCap = 'round'

  // 1. Soft dreamy ambient glow / drop shadow
  g.save()
  g.shadowColor = pal.glow
  g.shadowBlur = 24
  g.shadowOffsetY = 8
  g.lineWidth = 18
  g.strokeStyle = pal.rim
  drawSpaced(g, text, cx, cy, 'stroke')
  g.restore()

  // 2. Subtle soft-3D bottom cushion (just 6px offset, refined pastel tint)
  g.lineWidth = 14
  g.strokeStyle = pal.rim
  drawSpaced(g, text, cx, cy + 7, 'stroke')
  g.fillStyle = pal.rim
  drawSpaced(g, text, cx, cy + 7, 'fill')

  // 3. Clean pastel outer rim around the face
  g.lineWidth = 10
  g.strokeStyle = pal.rim
  drawSpaced(g, text, cx, cy, 'stroke')

  // 4. Luminous white-to-pastel gradient face
  const grad = g.createLinearGradient(0, cy - SIZE * 0.44, 0, cy + SIZE * 0.44)
  grad.addColorStop(0, pal.top)
  grad.addColorStop(0.55, '#ffffff')
  grad.addColorStop(1, pal.bot)
  g.fillStyle = grad
  drawSpaced(g, text, cx, cy, 'fill')

  const item = { face: canvas, ratio: w / h }
  plates.set(key, item)
  return item
}

function lettering(text: string, tint: Tint) {
  const src = makePlate(text, tint)
  const map = new THREE.CanvasTexture(src.face)
  map.colorSpace = THREE.SRGBColorSpace
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(src.ratio, 1),
    new THREE.MeshBasicMaterial({
      map,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    })
  )
  mesh.renderOrder = 102
  return mesh
}

/** Show `text` from `t0` to `t1`; `h` is the letter height as a fraction of the frame. */
export function word(
  s: Stage,
  text: string,
  nx: number,
  ny: number,
  h: number,
  t0: number,
  t1: number,
  tint: Tint = 'gold',
  tilt = 0
) {
  if (s.t < t0 || s.t > t1 + 0.28) return
  const rise = ease(t0, t0 + 0.34, s.t)
  const gone = ease(t1, t1 + 0.28, s.t)
  const k = rise - 1
  const pop = (1 + 2.1 * k * k * k + 1.1 * k * k) * (1 - gone * 0.25)
  const alpha = rise * (1 - gone)
  const beatBump = 1 + 0.025 * s.kick * alpha
  const size = h * s.span * Math.min(1, Math.pow(s.aspect, 0.72)) * 1.42 * beatBump
  const at = s.at(nx, ny + Math.sin(s.t * 2.0) * 0.004, 0.6)
  const obj = s.put(
    `word:${text}:${tint}`,
    () => lettering(text, tint),
    at.x,
    at.y - (1 - rise) * size * 0.32 + gone * size * 0.16,
    at.z,
    size * pop
  )
  obj.material.opacity = alpha
  obj.quaternion.copy(s.cam.quaternion)
  obj.rotateZ(tilt + Math.sin(s.t * 1.8) * 0.02)
  if (s.t - t0 < 0.7) s.fx.burst({ x: nx, y: ny }, (s.t - t0) / 0.7, h * 0.7, '#fff6c7', text.length)
}
