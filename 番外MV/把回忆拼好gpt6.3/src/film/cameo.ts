import * as THREE from 'three'
import { whale as drawBenyu, type Mood } from './benyu'
import { part, pulse } from './math'
import type { Stage } from './stage'

// 笨鱼 is the branch's code-drawn little whale, not a recolour of 本鲸.
// The original drawing function runs every frame; only the wig gag is new.
type Cameo = {
  mood?: Mood
  flip?: boolean
  wig?: boolean
  bowl?: number
  fill?: number
  glow?: number
  rot?: number
  quiet?: boolean
}

function wig(g: CanvasRenderingContext2D, alpha: number) {
  g.save()
  g.globalAlpha *= alpha
  g.fillStyle = '#ff9a4d'
  g.beginPath()
  g.moveTo(-106, -4)
  g.bezierCurveTo(-110, -58, -72, -88, -30, -80)
  g.bezierCurveTo(0, -76, 18, -58, 20, -32)
  g.bezierCurveTo(6, -44, -8, -44, -20, -34)
  g.bezierCurveTo(-28, -50, -44, -52, -52, -38)
  g.bezierCurveTo(-62, -52, -80, -48, -86, -28)
  g.bezierCurveTo(-94, -36, -102, -26, -106, -4)
  g.fill()
  g.strokeStyle = '#e9762e'
  g.lineWidth = 3
  g.lineCap = 'round'
  for (const [x, y, a] of [
    [-84, -52, -0.5],
    [-62, -66, -0.25],
    [-38, -70, 0.05],
  ]) {
    g.beginPath()
    g.moveTo(x, y)
    g.quadraticCurveTo(x + 9, y + 8, x + 4 + a * 30, y + 20)
    g.stroke()
  }
  g.fillStyle = '#5b3a2e'
  g.beginPath()
  g.ellipse(-26, -74, 13, 8, -0.5, 0, Math.PI * 2)
  g.ellipse(-6, -68, 11, 7, 0.6, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = '#ff7a3d'
  g.beginPath()
  g.arc(-16, -71, 4.5, 0, Math.PI * 2)
  g.fill()
  g.restore()
}

export function benyu(s: Stage, x: number, y: number, z: number, size: number, o: Cameo = {}) {
  const hop = pulse(s.age('benyu'), 0.3, 0.3)
  const obj = s.put(
    'benyu',
    () => {
      const surface = document.createElement('canvas')
      surface.width = surface.height = 320
      const map = new THREE.CanvasTexture(surface)
      map.colorSpace = THREE.SRGBColorSpace
      return new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.03 })
      )
    },
    x,
    y + hop * 0.3,
    z,
    size
  )
  const map = obj.material.map as THREE.CanvasTexture
  const g = (map.image as HTMLCanvasElement).getContext('2d')!
  g.clearRect(0, 0, 320, 320)
  const flip = o.flip ? -1 : 1
  const at = 160 - 24 * flip
  // Same rule as the leads: no blinking in 0–2s and nothing after 2:30.
  const canBlink = s.t >= 2 && s.t < 150
  const blink = canBlink && pulse(part((s.t + 1.3) / 3.7), 0.03, 0.03) > 0.5 ? 1 : 0
  drawBenyu(g, {
    x: at,
    y: 176,
    s: 1,
    flip,
    mood: o.mood ?? 'neutral',
    tail: s.t * 4.6,
    bowl: o.bowl ?? 1,
    bowlFill: o.fill ?? 0.85,
    bowlGlow: o.glow ?? 0,
    blink,
    rot: o.rot ?? 0,
  })
  if (o.wig) {
    g.save()
    g.translate(at, 176)
    g.rotate(o.rot ?? 0)
    g.scale(flip, 1)
    wig(g, 1)
    g.restore()
  }
  map.needsUpdate = true
  obj.quaternion.copy(s.cam.quaternion)
  const dark = 1 - 0.3 * s.sky.darkness
  obj.material.color.setRGB(dark, dark, Math.min(1, dark + 0.1))
  if (!o.quiet) s.target('benyu', s.pin(x, y, z), (0.42 * size) / s.span)
}

// The wig on its own, for the moment it is tossed away.
export function wigSprite(s: Stage, x: number, y: number, z: number, size: number, spin: number) {
  const obj = s.put(
    'wig',
    () => {
      const surface = document.createElement('canvas')
      surface.width = 240
      surface.height = 170
      const g = surface.getContext('2d')!
      g.translate(125, 132)
      wig(g, 1)
      const map = new THREE.CanvasTexture(surface)
      map.colorSpace = THREE.SRGBColorSpace
      return new THREE.Mesh(
        new THREE.PlaneGeometry(240 / 170, 1),
        new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.03 })
      )
    },
    x,
    y,
    z,
    size
  )
  obj.quaternion.copy(s.cam.quaternion)
  obj.rotateZ(spin)
}
