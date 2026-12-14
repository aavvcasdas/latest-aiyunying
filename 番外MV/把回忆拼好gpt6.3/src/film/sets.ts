import * as THREE from 'three'
import { ball, paint, relief, ring, rod, roundBox, solid, starShape, sugar, type Candy } from './forms'
import { arc, clamp, hash, mix, part, TAU } from './math'
import type { Stage } from './stage'

// Soft-3D procedural environments & animated props. Zero external images.
const cream = 0xfff7e6
const wood = 0xd99b66
const darkWood = 0x87584a
const navy = 0x26467d
const coral = 0xf26478
const gold = 0xffca57
const mint = 0x62d4be
const skyBlue = 0x63b8ff

function tube(pts: number[][], r = 0.03, color = cream) {
  const c = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)))
  return solid(new THREE.TubeGeometry(c, 16, r, 6, false), color)
}

function ginghamTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  g.fillStyle = '#fff8ee'
  g.fillRect(0, 0, 128, 128)
  g.fillStyle = '#ff9cb5'
  for (let i = 0; i < 4; i++) {
    g.globalAlpha = 0.55
    g.fillRect(i * 32, 0, 16, 128)
    g.fillRect(0, i * 32, 128, 16)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 2)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function cloudMesh(dark: boolean) {
  const g = new THREE.Group()
  const c1 = dark ? 0x6d7ea3 : 0xffffff
  const c2 = dark ? 0x56668a : 0xeaf4ff
  const mat1 = new THREE.MeshPhongMaterial({ color: c1, shininess: 10, specular: 0x222233 })
  const mat2 = new THREE.MeshPhongMaterial({ color: c2, shininess: 6, specular: 0x222233 })
  const geo = new THREE.SphereGeometry(1, 14, 10)
  for (const [x, y, z, r, m] of [
    [0, 0.18, 0, 0.85, mat1],
    [-0.78, -0.02, 0.08, 0.62, mat1],
    [0.78, 0.02, -0.05, 0.66, mat1],
    [-0.36, -0.18, 0.25, 0.56, mat2],
    [0.38, -0.16, 0.22, 0.54, mat2],
    [1.22, -0.14, 0.04, 0.42, mat2],
    [-1.2, -0.16, -0.04, 0.4, mat2],
  ] as const) {
    const puff = new THREE.Mesh(geo, m)
    puff.position.set(x, y, z)
    puff.scale.set(r * 1.15, r * 0.82, r * 0.88)
    g.add(puff)
  }
  return g
}

export function puffyCloud(s: Stage, x: number, y: number, z: number, scale: number, dark = false) {
  const key = dark ? 'cloud-dark' : 'cloud-light'
  return s.put(key, () => cloudMesh(dark), x, y, z, scale)
}

export function driftingClouds(s: Stage, count = 6, yBase = 3.2, zBase = -6, speed = 0.35, dark = false, span = 18) {
  for (let i = 0; i < count; i++) {
    const u = part(hash(i * 13.7 + 2) + s.t * (0.018 + hash(i + 5) * 0.016) * speed)
    const x = (u - 0.5) * span
    const y = yBase + (hash(i * 5.3) - 0.4) * 2.2 + Math.sin(s.t * 0.7 + i) * 0.14
    const z = zBase - hash(i + 9) * 5
    const sc = 0.75 + hash(i + 17) * 0.85
    puffyCloud(s, x, y, z, sc, dark)
  }
}

function treeMesh(kind: 'sakura' | 'mint' | 'gold') {
  const g = new THREE.Group()
  g.add(rod(0.11, 0.19, 1.35, 0x8b5d4c, 0, 0.65))
  const pal =
    kind === 'sakura'
      ? [0xffb3cc, 0xffd2e2, 0xff94b8]
      : kind === 'gold'
        ? [0xffd166, 0xffe89e, 0xffb347]
        : [0x6fd9a6, 0x9ef0c2, 0x4fbf8e]
  for (const [x, y, z, r, c] of [
    [0, 1.72, 0, 0.76, pal[0]],
    [-0.52, 1.42, 0.18, 0.54, pal[1]],
    [0.52, 1.45, -0.1, 0.56, pal[2]],
    [0.14, 2.08, 0.14, 0.48, pal[1]],
    [-0.22, 1.5, -0.36, 0.46, pal[2]],
  ]) {
    g.add(ball(r, c, x, y, z))
  }
  return g
}

export function tree(s: Stage, kind: 'sakura' | 'mint' | 'gold', x: number, y: number, z: number, scale = 1, seed = 0) {
  const sway = Math.sin(s.t * 1.6 + seed) * 0.045
  return s.put(`tree-${kind}`, () => treeMesh(kind), x, y, z, scale, 0, seed, sway)
}

function flowerMesh(color: number) {
  const g = new THREE.Group()
  g.add(rod(0.025, 0.032, 0.36, 0x52b77d, 0, 0.18))
  g.add(ball(0.09, 0xffe26a, 0, 0.4, 0.03))
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5
    const p = ball(0.095, color, Math.cos(a) * 0.13, 0.4 + Math.sin(a) * 0.13, 0)
    p.scale.z = 0.55
    g.add(p)
  }
  return g
}

export function flower(s: Stage, color: number, x: number, y: number, z: number, scale = 1, seed = 0) {
  const bob = Math.sin(s.t * 2.6 + seed) * 0.12
  return s.put(`flower-${color}`, () => flowerMesh(color), x, y, z, scale, 0.12, seed, bob)
}

function hillMesh(color: number) {
  const geo = new THREE.SphereGeometry(1, 28, 16, 0, TAU, 0, Math.PI * 0.55)
  const m = solid(geo, color)
  return m
}

export function hill(s: Stage, color: number, x: number, y: number, z: number, rx: number, ry: number, rz = rx * 0.65) {
  const m = s.put(`hill-${color}`, () => hillMesh(color), x, y, z, 1)
  m.scale.set(rx, ry, rz)
  return m
}

export function ground(s: Stage, color: number, y = -0.18, w = 40, d = 24, z = -2) {
  const m = s.put(`ground-${color}`, () => roundBox(1, 0.36, 1, 0.08, color), 0, y, z, 1)
  m.scale.set(w, 1, d)
  return m
}

function cottageMesh(roofColor: number) {
  const g = new THREE.Group()
  g.add(roundBox(1.8, 1.35, 1.4, 0.08, cream, 0, 0.67))
  // Pitched roof
  const roof = new THREE.ConeGeometry(1.52, 1.05, 4)
  roof.rotateY(Math.PI / 4)
  g.add(solid(roof, roofColor, 0, 1.82))
  // Chimney
  g.add(roundBox(0.28, 0.6, 0.28, 0.04, 0xb86b5e, 0.52, 2.02, -0.2))
  // Door & glowing windows
  g.add(roundBox(0.42, 0.68, 0.08, 0.05, darkWood, 0, 0.34, 0.7))
  g.add(ball(0.045, gold, 0.13, 0.34, 0.75))
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffe99c })
  for (const wx of [-0.52, 0.52]) {
    g.add(roundBox(0.38, 0.38, 0.08, 0.05, darkWood, wx, 0.84, 0.69))
    g.add(solid(new THREE.PlaneGeometry(0.28, 0.28), winMat, wx, 0.84, 0.74))
  }
  return g
}

export function cottage(s: Stage, x: number, y: number, z: number, scale = 1, roof = coral, yaw = 0) {
  const o = s.put(`cottage-${roof}`, () => cottageMesh(roof), x, y, z, scale, 0, yaw)
  // Soft puffing chimney smoke
  for (let i = 0; i < 2; i++) {
    const f = part(s.t * 0.45 + i * 0.5 + x)
    const p = s.pin(x + 0.52 * scale + f * 0.45 * scale, y + (2.35 + f * 1.1) * scale, z - 0.2 * scale)
    s.fx.halo(p, (0.28 * scale * (0.5 + f)) / s.span, '#fff8ee', arc(f) * 0.48)
  }
  return o
}

function lampMesh() {
  const g = new THREE.Group()
  g.add(rod(0.09, 0.16, 0.24, navy, 0, 0.12))
  g.add(rod(0.045, 0.06, 2.35, navy, 0, 1.3))
  g.add(
    tube(
      [
        [0, 2.42, 0],
        [0.08, 2.68, 0],
        [0.34, 2.74, 0],
        [0.44, 2.55, 0],
      ],
      0.04,
      navy
    )
  )
  const bulb = solid(new THREE.SphereGeometry(0.16, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff0ad }), 0.44, 2.42, 0)
  g.add(bulb, rod(0.2, 0.08, 0.14, navy, 0.44, 2.58))
  return g
}

export function streetLamp(s: Stage, x: number, y: number, z: number, scale = 1, yaw = 0, glow = 0.7) {
  const o = s.put('streetlamp', lampMesh, x, y, z, scale, 0, yaw)
  if (glow > 0.01) {
    const lx = x + Math.cos(yaw) * 0.44 * scale
    const lz = z - Math.sin(yaw) * 0.44 * scale
    const p = s.pin(lx, y + 2.42 * scale, lz)
    s.fx.halo(p, (0.85 * scale) / s.span, '#ffe394', glow * (0.7 + 0.25 * s.kick))
    s.sky.glow(p.x, p.y, 0.3, glow * 0.3, 0xffd98f)
  }
  return o
}

function windmillMesh() {
  const g = new THREE.Group()
  g.add(rod(0.55, 0.85, 2.4, cream, 0, 1.2))
  g.add(rod(0.86, 0.92, 0.22, 0x7aa59d, 0, 0.11))
  g.add(solid(new THREE.ConeGeometry(0.68, 0.78, 18), coral, 0, 2.78))
  g.add(roundBox(0.34, 0.56, 0.1, 0.04, darkWood, 0, 0.34, 0.8))
  const rotor = new THREE.Group()
  rotor.position.set(0, 2.32, 0.62)
  rotor.add(ball(0.16, gold))
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group()
    arm.rotation.z = (i * TAU) / 4
    arm.add(rod(0.035, 0.04, 1.55, darkWood, 0, 0.78))
    arm.add(roundBox(0.34, 1.18, 0.04, 0.02, 0xfffdf6, 0.18, 0.92, 0.02))
    rotor.add(arm)
  }
  g.add(rotor)
  return g
}

export function windmill(s: Stage, x: number, y: number, z: number, scale = 1, speed = 1) {
  const o = s.put('windmill', windmillMesh, x, y, z, scale)
  const tap = s.age('windmill')
  const boost = tap < 2 ? Math.sin((tap / 2) * Math.PI) * 5 : 0
  o.children[o.children.length - 1].rotation.z = -(s.t * 1.15 * speed + boost)
  s.target('windmill', s.pin(x, y + 2.3 * scale, z + 0.6 * scale), (1.3 * scale) / s.span)
  return o
}

function ferrisMesh() {
  const g = new THREE.Group()
  // A-frame support legs
  for (const side of [-1, 1]) {
    const leg = rod(0.08, 0.12, 3.8, 0xdce6ff, side * 0.85, 1.7, -0.35)
    leg.rotation.z = side * 0.25
    g.add(leg)
  }
  const wheel = new THREE.Group()
  wheel.position.set(0, 3.35, 0)
  wheel.add(ring(2.35, 0.09, 0xffe4f0), ring(1.45, 0.05, 0xffd27a), ball(0.28, gold))
  const cabinColors = [0xff8fb1, 0x72d4ff, 0xffd466, 0x9cf0d0, 0xc3a8ff, 0xffa87a, 0xff8fb1, 0x72d4ff]
  const cabins = new THREE.Group()
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8
    const spoke = rod(0.032, 0.032, 2.35, 0xfff3d9, Math.cos(a) * 1.175, Math.sin(a) * 1.175, 0)
    spoke.rotation.z = a - Math.PI / 2
    wheel.add(spoke)
    const pivot = new THREE.Group()
    pivot.position.set(Math.cos(a) * 2.35, Math.sin(a) * 2.35, 0.08)
    pivot.add(roundBox(0.46, 0.42, 0.4, 0.1, cabinColors[i], 0, -0.28))
    pivot.add(
      solid(new THREE.PlaneGeometry(0.26, 0.18), new THREE.MeshBasicMaterial({ color: 0xfff4bd }), 0, -0.24, 0.21)
    )
    cabins.add(pivot)
  }
  wheel.add(cabins)
  g.add(wheel)
  return g
}

export function ferrisWheel(s: Stage, x: number, y: number, z: number, scale = 1, glow = 0.7) {
  const o = s.put('ferris', ferrisMesh, x, y, z, scale)
  const tap = s.age('ferris')
  const boost = tap < 2.2 ? Math.sin((tap / 2.2) * Math.PI) * 2.5 : 0
  const angle = s.t * 0.28 + boost
  const wheel = o.children[o.children.length - 1]
  wheel.rotation.z = angle
  const cabins = wheel.children[wheel.children.length - 1]
  for (const c of cabins.children) c.rotation.z = -angle
  if (glow > 0.01) {
    const p = s.pin(x, y + 3.35 * scale, z)
    s.fx.halo(p, (2.7 * scale) / s.span, '#ffbeea', glow * 0.28)
    s.target('ferris', p, (2.2 * scale) / s.span)
    s.sky.glow(p.x, p.y, 0.42, glow * 0.24, 0xffa8dd)
  }
  return o
}

function bridgeMesh() {
  const g = new THREE.Group()
  const count = 13
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1) - 0.5
    const x = u * 7.2
    const y = Math.cos(u * Math.PI) * 0.85 - 0.18
    const slope = -Math.sin(u * Math.PI) * 0.36
    const plank = roundBox(0.62, 0.18, 2.5, 0.04, i % 2 ? 0xffd7a8 : 0xf4be86, x, y)
    plank.rotation.z = slope
    g.add(plank)
    if (i % 3 === 0) {
      for (const rz of [-1.12, 1.12]) {
        g.add(rod(0.06, 0.07, 0.78, coral, x, y + 0.42, rz), ball(0.09, gold, x, y + 0.84, rz))
      }
    }
  }
  for (const rz of [-1.12, 1.12]) {
    const pts: number[][] = []
    for (let i = 0; i <= 8; i++) {
      const u = i / 8 - 0.5
      pts.push([u * 7.2, Math.cos(u * Math.PI) * 0.85 + 0.56, rz])
    }
    g.add(tube(pts, 0.055, coral))
  }
  return g
}

export function bridge(s: Stage, x = 0, y = 0, z = 0, scale = 1) {
  return s.put('bridge', bridgeMesh, x, y, z, scale)
}

export const bridgeY = (x: number) => Math.cos(clamp(x / 7.2, -0.5, 0.5) * Math.PI) * 0.85 - 0.08

function busStopMesh() {
  const g = new THREE.Group()
  // Wet pavement & curb
  g.add(roundBox(8.6, 0.24, 3.2, 0.06, 0x8b98b8, 0, -0.12))
  g.add(roundBox(8.8, 0.14, 0.32, 0.04, 0xcfd7eb, 0, -0.05, 1.55))
  // Shelter posts & sloped cute roof
  for (const px of [-1.95, 1.95]) {
    g.add(rod(0.08, 0.09, 2.55, darkWood, px, 1.25, -0.75))
  }
  const roof = roundBox(4.75, 0.2, 1.95, 0.08, 0x5d9ce6, 0, 2.56, -0.45)
  roof.rotation.x = 0.12
  g.add(roof)
  g.add(roundBox(4.85, 0.1, 0.14, 0.03, cream, 0, 2.46, 0.5))
  // Wooden back panel (translucent glass feel)
  g.add(roundBox(3.75, 1.25, 0.08, 0.03, 0xb8d4f2, 0, 1.45, -0.82))
  g.add(roundBox(3.85, 0.1, 0.12, 0.03, darkWood, 0, 0.82, -0.8))
  // Wooden bench
  g.add(roundBox(3.1, 0.12, 0.72, 0.04, wood, 0, 0.42, -0.18))
  g.add(roundBox(3.1, 0.42, 0.1, 0.04, wood, 0, 0.72, -0.48))
  for (const lx of [-1.25, 1.25]) g.add(roundBox(0.14, 0.42, 0.52, 0.03, darkWood, lx, 0.2, -0.18))
  // Cute round bus-stop sign
  g.add(rod(0.05, 0.06, 2.35, 0xe8eefc, 3.05, 1.15, 0.2))
  const sign = rod(0.42, 0.42, 0.1, 0x4b93e6, 3.05, 2.35, 0.2)
  sign.rotation.x = Math.PI / 2
  g.add(sign, ring(0.42, 0.045, cream, 3.05, 2.35, 0.24))
  return g
}

export function busStop(s: Stage, x = 0, y = 0, z = 0) {
  const o = s.put('bus-stop', busStopMesh, x, y, z, 1)
  s.fx.halo(s.pin(x + 3.05, y + 2.35, z + 0.3), 0.16, '#bfe6ff', 0.55)
  // Puddle ripples in front of the shelter
  for (let i = 0; i < 3; i++) {
    const f = part(s.t * 0.9 + i * 0.33)
    s.fx.ripple(s.pin(x - 1.8 + i * 1.9, y + 0.02, z + 1.05), 0.11, f, '#d4eeff', 0.22)
  }
  return o
}

function picnicMesh() {
  const g = new THREE.Group()
  const mat = new THREE.MeshPhongMaterial({ map: ginghamTexture(), shininess: 6 })
  g.add(solid(new THREE.BoxGeometry(4.4, 0.06, 2.6), mat, 0, 0.03))
  // Picnic basket
  g.add(roundBox(0.72, 0.44, 0.52, 0.08, 0xd89c5a, 1.55, 0.25, -0.55))
  const handle = ring(0.24, 0.035, 0xb87a3d, 1.55, 0.48, -0.55)
  g.add(handle)
  // Open storybook
  const leftP = roundBox(0.48, 0.06, 0.62, 0.02, cream, 0.85, 0.1, 0.55)
  leftP.rotation.z = 0.16
  const rightP = roundBox(0.48, 0.06, 0.62, 0.02, cream, 1.28, 0.1, 0.55)
  rightP.rotation.z = -0.16
  g.add(leftP, rightP)
  return g
}

export function picnic(s: Stage, x = 0, y = 0, z = 0) {
  return s.put('picnic', picnicMesh, x, y, z, 1)
}

function riceBowlMesh() {
  const g = new THREE.Group()
  // Rounded blue ceramic bowl
  const outer = new THREE.SphereGeometry(0.65, 22, 14, 0, TAU, Math.PI * 0.45, Math.PI * 0.55)
  g.add(solid(outer, 0x2f6fd6, 0, 0.58))
  g.add(ring(0.64, 0.055, gold, 0, 0.58))
  g.children[1].rotation.x = Math.PI / 2
  g.add(rod(0.32, 0.36, 0.1, 0x1e4ea3, 0, 0.05))
  // Fluffy white rice mound
  const rice = ball(0.56, 0xfffef8, 0, 0.62)
  rice.scale.y = 0.52
  g.add(rice)
  // Cute tiny whale stripe on front
  g.add(ball(0.11, 0xfffef8, 0, 0.36, 0.58))
  return g
}

export function riceBowl(s: Stage, x: number, y: number, z: number, scale = 1, tilt = 0) {
  const o = s.put('rice-bowl', riceBowlMesh, x, y, z, scale, 0, 0, tilt)
  s.fx.steam(s.pin(x, y + 0.92 * scale, z), s.t, 0.65)
  return o
}

function teacupMesh(color: number) {
  const g = new THREE.Group()
  g.add(rod(0.18, 0.13, 0.24, color, 0, 0.12))
  g.add(rod(0.15, 0.15, 0.02, 0xd99b52, 0, 0.23))
  g.add(ring(0.08, 0.024, color, 0.19, 0.13))
  g.add(rod(0.24, 0.2, 0.04, cream, 0, 0.02))
  return g
}

export function teacup(s: Stage, x: number, y: number, z: number, color = 0xffb8cc, scale = 1) {
  s.put(`cup-${color}`, () => teacupMesh(color), x, y, z, scale)
  s.fx.steam(s.pin(x, y + 0.28 * scale, z), s.t + x, 0.6)
}

function roomMesh() {
  const g = new THREE.Group()
  // Warm wooden floor & extra-tall/deep pastel walls so portrait phones never see outside the room edges
  g.add(roundBox(26, 0.3, 28, 0.06, 0xe2ae7b, 0, -0.15, 7.5))
  g.add(roundBox(11.0, 15.0, 0.3, 0.05, 0xfae9da, -7.35, 7.2, -2.15))
  g.add(roundBox(11.0, 15.0, 0.3, 0.05, 0xfae9da, 7.35, 7.2, -2.15))
  g.add(roundBox(4.2, 10.6, 0.3, 0.05, 0xfae9da, 0, 9.35, -2.15))
  // Lower wainscoting under window & along walls
  g.add(roundBox(20, 0.92, 0.34, 0.04, 0xeed0b2, 0, 0.46, -2.12))
  g.add(roundBox(20, 0.12, 0.38, 0.03, cream, 0, 0.06, -2.08))
  // Crisp white wooden picture-window frame & sill (open center for unobstructed sky & parallax)
  g.add(roundBox(3.98, 0.16, 0.58, 0.04, cream, 0, 0.94, -1.98))
  g.add(roundBox(3.98, 0.16, 0.38, 0.04, cream, 0, 4.02, -2.08))
  g.add(roundBox(0.16, 3.22, 0.38, 0.04, cream, -1.88, 2.48, -2.08))
  g.add(roundBox(0.16, 3.22, 0.38, 0.04, cream, 1.88, 2.48, -2.08))
  // Curtain rod & soft draped sky-blue curtains with golden tie-backs
  g.add(rod(0.035, 0.035, 4.6, gold, 0, 4.18, -1.78))
  g.children[g.children.length - 1].rotation.z = Math.PI / 2
  for (const side of [-1, 1]) {
    const cur = rod(0.32, 0.52, 3.35, 0x9bc8ff, side * 1.98, 2.52, -1.82)
    cur.scale.z = 0.32
    g.add(cur)
    g.add(roundBox(0.52, 0.1, 0.24, 0.03, 0xffd97d, side * 1.96, 1.88, -1.74))
  }
  // Cute potted succulent on the left windowsill
  g.add(rod(0.16, 0.12, 0.22, 0xe0846c, -1.25, 1.12, -1.92))
  g.add(ball(0.16, 0x6dd6a2, -1.25, 1.32, -1.92), ball(0.07, 0xff9ec2, -1.16, 1.42, -1.84))
  // Cozy wooden desk on left — legs flush on floor (y=0), tabletop surface at y=0.68
  g.add(roundBox(1.36, 0.12, 0.72, 0.04, wood, -2.55, 0.62, -1.35))
  for (const lx of [-3.08, -2.02]) {
    for (const lz of [-1.58, -1.12]) g.add(roundBox(0.09, 0.58, 0.09, 0.02, 0xa9744d, lx, 0.29, lz))
  }
  // Stacked pastel books seated cleanly ON the desk (y=0.68)
  g.add(roundBox(0.52, 0.11, 0.38, 0.03, 0x5c9ce6, -2.82, 0.735, -1.32))
  g.add(roundBox(0.46, 0.1, 0.35, 0.03, 0xff94b4, -2.79, 0.84, -1.3))
  g.add(roundBox(0.42, 0.1, 0.32, 0.03, 0xffd166, -2.77, 0.94, -1.29))
  // Warm desk lamp seated cleanly ON the desk (y=0.68)
  g.add(rod(0.14, 0.17, 0.06, gold, -2.2, 0.71, -1.38))
  g.add(rod(0.04, 0.05, 0.42, gold, -2.2, 0.95, -1.38))
  g.add(rod(0.09, 0.26, 0.26, 0xffe8a3, -2.2, 1.24, -1.38))
  // Double-layered round pastel rug in the center
  g.add(rod(2.05, 2.05, 0.04, 0xfff6ea, -0.1, 0.02, 0.15))
  g.add(rod(1.75, 1.75, 0.05, 0xffdbe8, -0.1, 0.028, 0.15))
  // Cute wooden side-table + framed puzzle board grouped so all layers share the exact same rotation
  const easel = new THREE.Group()
  easel.position.set(2.55, 0, -1.28)
  easel.rotation.y = -0.45
  easel.add(roundBox(0.95, 0.56, 0.48, 0.05, wood, 0, 0.28, 0))
  easel.add(roundBox(1.06, 0.82, 0.06, 0.03, 0xc98c5b, 0, 0.98, -0.05))
  easel.add(roundBox(0.9, 0.66, 0.04, 0.02, 0xfff6e5, 0, 0.98, -0.02))
  // Tiny pastel puzzle-block accents pinned on the board
  easel.add(roundBox(0.22, 0.22, 0.03, 0.02, 0x72c8ff, -0.22, 1.06, 0.01))
  easel.add(roundBox(0.22, 0.22, 0.03, 0.02, 0xff9ec2, 0.06, 1.06, 0.01))
  easel.add(roundBox(0.22, 0.22, 0.03, 0.02, 0x8be6b8, -0.08, 0.84, 0.01))
  g.add(easel)
  return g
}

export function cozyRoom(s: Stage) {
  const o = s.put('cozy-room', roomMesh, 0, 0, 0, 1)
  s.fx.halo(s.pin(-2.2, 1.24, -1.35), 0.24, '#ffe399', 0.68)
  s.fx.sunbeams({ x: 0.5, y: -0.14 }, 0.4, 0.22)
  // Soft warm fairy lights strung across the top of the window
  for (let i = 0; i < 6; i++) {
    const u = (i + 0.5) / 6
    const p = s.pin(mix(-1.7, 1.7, u), 3.75 - arc(u) * 0.28, -1.75)
    const g = 0.55 + 0.35 * Math.sin(s.t * 3.1 + i * 1.1)
    s.fx.halo(p, 0.055, i % 2 ? '#ffe99e' : '#ffc9de', g)
  }
  return o
}

function rooftopMesh() {
  const g = new THREE.Group()
  g.add(roundBox(11, 0.28, 4.4, 0.06, 0x9fa9cf, 0, -0.14))
  g.add(roundBox(11, 0.14, 0.24, 0.04, cream, 0, 0.92, -1.85))
  for (let i = -5; i <= 5; i++) {
    g.add(rod(0.045, 0.045, 0.95, 0x5c6496, i * 0.98, 0.46, -1.85))
  }
  // Two tall corner poles for string lights
  for (const px of [-4.2, 4.2]) {
    g.add(rod(0.06, 0.07, 3.3, darkWood, px, 1.65, -1.75), ball(0.11, gold, px, 3.35, -1.75))
  }
  // Catenary wire
  const pts: number[][] = []
  for (let i = 0; i <= 10; i++) {
    const u = i / 10
    pts.push([mix(-4.2, 4.2, u), 3.15 - arc(u) * 0.85, -1.75])
  }
  g.add(tube(pts, 0.025, 0x3b355c))
  // Potted plants
  for (const px of [-3.1, 3.1]) {
    g.add(rod(0.28, 0.2, 0.38, 0xd97b66, px, 0.19, -1.2))
    g.add(ball(0.32, 0x6fd4a0, px, 0.56, -1.2), ball(0.12, 0xff9ec0, px + 0.15, 0.72, -1.05))
  }
  return g
}

export function rooftop(s: Stage, y = 0, z = 0) {
  s.put('rooftop', rooftopMesh, 0, y, z, 1)
  // Glowing animated string-light bulbs
  const bulbColors = ['#ffe79e', '#ffb3cf', '#a8ecff', '#ffd580']
  for (let i = 1; i <= 9; i++) {
    const u = i / 10
    const sway = Math.sin(s.t * 2.1 + i) * 0.04
    const bx = mix(-4.2, 4.2, u)
    const by = y + 3.05 - arc(u) * 0.85 + sway
    const p = s.pin(bx, by, z - 1.72)
    const pulseGlow = 0.55 + 0.35 * Math.sin(s.t * 3.2 + i * 0.9) + 0.25 * s.kick
    s.fx.halo(p, 0.085, bulbColors[i % 4], pulseGlow)
    s.fx.star(p, 0.018, pulseGlow, 0.2, '#fffef0')
  }
}

function stationMesh() {
  const g = new THREE.Group()
  // Raised coastal platform
  g.add(roundBox(14, 0.45, 3.6, 0.06, 0xe8d9c8, 0, -0.22, 0))
  g.add(roundBox(14, 0.1, 0.25, 0.03, 0xffcf5c, 0, 0.01, -1.62)) // yellow safety stripe
  // Track bed & rails behind platform
  g.add(roundBox(26, 0.2, 2.2, 0.04, 0x6b6f8a, 0, -0.58, -3.1))
  for (const rz of [-2.65, -3.55]) g.add(roundBox(26, 0.08, 0.08, 0.02, 0xcfd6e8, 0, -0.45, rz))
  for (let i = -12; i <= 12; i++) g.add(roundBox(0.24, 0.07, 1.4, 0.02, darkWood, i * 1.0, -0.5, -3.1))
  // Wooden canopy & side pillars placed behind the actors so faces stay unobstructed
  for (const px of [-3.85, 3.85]) g.add(rod(0.09, 0.1, 2.95, darkWood, px, 1.45, -1.25))
  const roof = roundBox(8.8, 0.22, 2.4, 0.08, 0x5c8ec4, 0, 2.95, -0.95)
  roof.rotation.x = 0.08
  g.add(roof)
  // Station sign board hanging from the canopy
  g.add(roundBox(1.8, 0.5, 0.08, 0.04, cream, -2.1, 2.48, -1.15))
  g.add(roundBox(1.55, 0.12, 0.1, 0.02, 0x4b93e6, -2.1, 2.48, -1.12))
  // Cozy bench tucked behind the walkway
  g.add(roundBox(2.1, 0.12, 0.52, 0.04, wood, 2.2, 0.4, -1.15))
  g.add(roundBox(2.1, 0.34, 0.08, 0.03, wood, 2.2, 0.64, -1.36))
  return g
}

export function station(s: Stage) {
  return s.put('station', stationMesh, 0, 0, 0, 1)
}

function trainCarMesh(lead: boolean) {
  const g = new THREE.Group()
  g.add(roundBox(3.8, 1.85, 1.55, 0.18, cream, 0, 0.95))
  g.add(roundBox(3.86, 0.42, 1.6, 0.06, mint, 0, 0.42))
  g.add(roundBox(3.84, 0.22, 1.58, 0.08, 0x5c8ec4, 0, 1.88))
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffeaa3 })
  for (let i = -1; i <= 1; i++) {
    g.add(roundBox(0.84, 0.66, 0.08, 0.06, navy, i * 1.12, 1.18, 0.77))
    g.add(solid(new THREE.PlaneGeometry(0.68, 0.5), winMat, i * 1.12, 1.18, 0.82))
  }
  if (lead) {
    g.add(solid(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff7c2 }), 1.92, 0.62, 0.42))
    g.add(solid(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff7c2 }), 1.92, 0.62, -0.42))
  }
  // Wheels
  for (const wx of [-1.25, 1.25]) {
    const w = rod(0.24, 0.24, 0.16, 0x3b4261, wx, 0.12, 0.76)
    w.rotation.x = Math.PI / 2
    g.add(w)
  }
  return g
}

export function train(s: Stage, x: number, y = -0.35, z = -3.1, scale = 1) {
  const bob = Math.sin(s.t * 14) * 0.025
  s.put('train-lead', () => trainCarMesh(true), x, y + bob, z, scale)
  s.put('train-tail', () => trainCarMesh(false), x - 4.05 * scale, y - bob, z, scale)
  const lamp = s.pin(x + 2.0 * scale, y + 0.65 * scale, z + 0.5)
  s.fx.halo(lamp, 0.22, '#ffefc0', 0.65)
  s.target('train', s.pin(x - 1.5 * scale, y + 1.0 * scale, z), (1.8 * scale) / s.span)
  s.sky.glow(lamp.x, lamp.y, 0.3, 0.26, 0xffe6b0)
}

function gearMesh(color: number) {
  const g = new THREE.Group()
  g.add(ring(0.78, 0.18, color))
  g.add(ring(0.28, 0.09, color))
  for (let i = 0; i < 4; i++) {
    const sp = roundBox(0.14, 1.4, 0.16, 0.03, color)
    sp.rotation.z = (i * Math.PI) / 4
    g.add(sp)
  }
  for (let i = 0; i < 10; i++) {
    const a = (i * TAU) / 10
    const tooth = roundBox(0.24, 0.28, 0.22, 0.04, color, Math.cos(a) * 0.98, Math.sin(a) * 0.98)
    tooth.rotation.z = a - Math.PI / 2
    g.add(tooth)
  }
  return g
}

export function gear(s: Stage, x: number, y: number, z: number, scale: number, speed = 0.6, color = 0xffd07a) {
  return s.put(`gear-${color}`, () => gearMesh(color), x, y, z, scale, 0, 0, s.t * speed)
}

function rainbowMesh() {
  const g = new THREE.Group()
  const bands = [0xff8fa3, 0xffbe76, 0xffe885, 0x8be6b8, 0x7ecbff, 0xb8a4ff]
  bands.forEach((c, i) => {
    const mat = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.82 })
    const arcGeo = new THREE.TorusGeometry(3.2 - i * 0.22, 0.125, 8, 44, Math.PI)
    g.add(new THREE.Mesh(arcGeo, mat))
  })
  return g
}

export function rainbow(s: Stage, x: number, y: number, z: number, scale = 1) {
  return s.put('rainbow', rainbowMesh, x, y, z, scale)
}

function balloonMesh(color: number) {
  const g = new THREE.Group()
  const env = ball(0.75, color, 0, 1.35)
  env.scale.y = 1.18
  g.add(env)
  g.add(ring(0.72, 0.06, cream, 0, 1.35))
  g.children[1].rotation.x = Math.PI / 2
  g.add(roundBox(0.36, 0.28, 0.36, 0.05, wood, 0, 0.14))
  for (const sx of [-0.14, 0.14]) {
    for (const sz of [-0.14, 0.14]) g.add(rod(0.012, 0.012, 0.45, cream, sx, 0.48, sz))
  }
  return g
}

export function balloon(s: Stage, x: number, y: number, z: number, scale = 1, color = 0xff94b4, seed = 0) {
  const bob = Math.sin(s.t * 1.1 + seed) * 0.22
  const sway = Math.sin(s.t * 0.8 + seed) * 0.08
  return s.put(`balloon-${color}`, () => balloonMesh(color), x, y + bob, z, scale, 0, s.t * 0.2 + seed, sway)
}

function lanternMesh() {
  const g = new THREE.Group()
  const body = solid(
    new THREE.CylinderGeometry(0.22, 0.16, 0.44, 10),
    new THREE.MeshBasicMaterial({ color: 0xffd27a })
  )
  g.add(body, rod(0.23, 0.23, 0.05, coral, 0, 0.22), rod(0.17, 0.17, 0.05, coral, 0, -0.22))
  return g
}

export function risingLanterns(s: Stage, count = 10, zBase = -3, span = 12, speed = 0.45) {
  for (let i = 0; i < count; i++) {
    const f = part(hash(i * 4.7 + 3) + s.t * (0.04 + hash(i) * 0.04) * speed)
    const x = (hash(i * 9.3) - 0.5) * span + Math.sin(s.t * 0.9 + i) * 0.35
    const y = -1.2 + f * 7.8
    const z = zBase - hash(i + 15) * 5
    const sc = 0.55 + hash(i + 21) * 0.65
    s.put('lantern', lanternMesh, x, y, z, sc, 0, s.t + i, Math.sin(s.t * 1.5 + i) * 0.12)
    s.fx.halo(s.pin(x, y, z), (0.55 * sc) / s.span, '#ffcf70', arc(f) * 0.55)
  }
}

function jellyMesh(color: number) {
  const g = new THREE.Group()
  const bellMat = new THREE.MeshPhongMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.78,
    shininess: 40,
  })
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 10, 0, TAU, 0, Math.PI * 0.62), bellMat)
  g.add(bell)
  for (let i = 0; i < 4; i++) {
    const a = (i * TAU) / 4
    const tent = tube(
      [
        [Math.cos(a) * 0.18, -0.05, Math.sin(a) * 0.18],
        [Math.cos(a) * 0.28, -0.45, Math.sin(a) * 0.22],
        [Math.cos(a) * 0.14, -0.92, Math.sin(a) * 0.14],
      ],
      0.022,
      color
    )
    g.add(tent)
  }
  return g
}

export function jellyfish(s: Stage, count = 6) {
  const cols = [0xffa6d8, 0x8ef2ff, 0xc9b3ff, 0x9effd6]
  for (let i = 0; i < count; i++) {
    const f = part(hash(i * 6.1) + s.t * (0.03 + hash(i + 2) * 0.025))
    const x = (hash(i * 11.3) - 0.5) * 11 + Math.sin(s.t * 0.8 + i) * 0.5
    const y = -2.2 + f * 7.2
    const z = -2.2 - hash(i + 7) * 4.5
    const pulseBell = 1 + 0.16 * Math.sin(s.t * 3.2 + i * 1.7)
    const sc = 0.65 + hash(i + 19) * 0.6
    const o = s.put(`jelly-${i % 4}`, () => jellyMesh(cols[i % 4]), x, y, z, sc, 0.12, s.t * 0.4 + i, Math.sin(s.t + i) * 0.15)
    o.scale.set(sc * pulseBell, sc / Math.sqrt(pulseBell), sc * pulseBell)
    s.fx.halo(s.pin(x, y, z), (0.65 * sc) / s.span, '#9cf4ff', arc(f) * 0.35)
  }
}

function crownMesh() {
  const g = new THREE.Group()
  g.add(ring(0.32, 0.04, 0x6fd9a0))
  g.children[0].rotation.x = Math.PI / 2
  const cols = [0xff9ec2, 0xffe074, 0xffffff, 0x9be2ff, 0xffb38a, 0xcbb8ff]
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6
    g.add(ball(0.095, cols[i], Math.cos(a) * 0.32, 0.03, Math.sin(a) * 0.32))
  }
  return g
}

export function flowerCrown(s: Stage, x: number, y: number, z: number, scale = 1, tilt = 0) {
  return s.put('flower-crown', crownMesh, x, y, z, scale, 0.25, s.t * 0.8, tilt)
}

function planeMesh() {
  const shape = new THREE.Shape()
  shape.moveTo(0.6, 0)
  shape.lineTo(-0.5, 0.34)
  shape.lineTo(-0.32, 0)
  shape.lineTo(-0.5, -0.34)
  shape.closePath()
  const g = new THREE.Group()
  g.add(solid(relief(shape, 0.02, 0.008), 0xfffef6))
  const fin = new THREE.Shape()
  fin.moveTo(0.55, 0)
  fin.lineTo(-0.34, 0)
  fin.lineTo(-0.42, -0.18)
  fin.closePath()
  const fm = solid(new THREE.ShapeGeometry(fin), 0xdbeeff)
  fm.rotation.x = Math.PI / 2
  g.add(fm)
  return g
}

export function paperPlane(s: Stage, x: number, y: number, z: number, scale = 0.8, yaw = 0, pitch = 0, roll = 0) {
  return s.put('paper-plane', planeMesh, x, y, z, scale, pitch, yaw, roll)
}

function seesawMesh() {
  const g = new THREE.Group()
  const base = new THREE.ConeGeometry(0.55, 0.65, 4)
  base.rotateY(Math.PI / 4)
  g.add(solid(base, coral, 0, 0.3))
  const beam = new THREE.Group()
  beam.position.set(0, 0.62, 0)
  beam.add(roundBox(4.8, 0.16, 0.88, 0.05, 0xffd79e, 0, 0))
  beam.add(roundBox(0.18, 0.34, 0.56, 0.04, skyBlue, -1.5, 0.22))
  beam.add(roundBox(0.18, 0.34, 0.56, 0.04, 0xff94b8, 1.5, 0.22))
  g.add(beam)
  return g
}

export function seesaw(s: Stage, x: number, y: number, z: number, angle: number) {
  const o = s.put('seesaw', seesawMesh, x, y, z, 1)
  o.children[1].rotation.z = angle
  return o
}

function filmRibbonMesh() {
  const g = new THREE.Group()
  const mat = paint(0x2d3561, 30)
  g.add(solid(new THREE.BoxGeometry(28, 0.18, 0.08), mat, 0, 1.25, 0))
  g.add(solid(new THREE.BoxGeometry(28, 0.18, 0.08), mat, 0, -1.25, 0))
  const holeMat = new THREE.MeshBasicMaterial({ color: 0xffe9b0 })
  for (let i = -18; i <= 18; i++) {
    g.add(solid(new THREE.PlaneGeometry(0.24, 0.1), holeMat, i * 0.72, 1.25, 0.05))
    g.add(solid(new THREE.PlaneGeometry(0.24, 0.1), holeMat, i * 0.72, -1.25, 0.05))
  }
  return g
}

export function filmRibbon(s: Stage, x: number, y: number, z: number, scale = 1, rotZ = 0) {
  return s.put('film-ribbon', filmRibbonMesh, x, y, z, scale, 0, 0, rotZ)
}

function courtyardMesh() {
  const g = new THREE.Group()
  // Circular stone terrace with grassy rim
  g.add(rod(4.8, 5.2, 0.42, 0x76b89e, 0, -0.24))
  g.add(rod(3.8, 3.85, 0.12, 0xe6dccd, 0, -0.02))
  // Low curved stone wall posts, kept short so they never read as floating slabs
  for (let i = 0; i < 9; i++) {
    const a = mix(-Math.PI * 0.88, -Math.PI * 0.12, i / 8)
    g.add(roundBox(0.38, 0.30, 0.26, 0.06, cream, Math.cos(a) * 3.9, 0.10, Math.sin(a) * 3.9))
  }
  // Wooden bench
  g.add(roundBox(2.0, 0.12, 0.58, 0.04, wood, -1.2, 0.4, -1.25))
  g.add(roundBox(2.0, 0.34, 0.08, 0.03, wood, -1.2, 0.64, -1.5))
  return g
}

export function courtyard(s: Stage, x = 0, y = 0, z = 0) {
  return s.put('courtyard', courtyardMesh, x, y, z, 1)
}

function starGlobeMesh() {
  const g = new THREE.Group()
  g.add(rod(0.22, 0.28, 0.12, gold, 0, 0.06))
  g.add(ring(0.38, 0.03, gold, 0, 0.52))
  const sphere = ball(0.3, 0x5fb8ff, 0, 0.52)
  g.add(sphere)
  const st = sugar(starShape(5, 0.5), 0xffe074)
  st.scale.setScalar(0.18)
  st.position.set(0, 0.52, 0.31)
  g.add(st)
  return g
}

export function starGlobe(s: Stage, x: number, y: number, z: number, scale = 1) {
  const o = s.put('star-globe', starGlobeMesh, x, y, z, scale)
  o.children[2].rotation.y = s.t * 1.4
  o.children[3].rotation.z = s.t * 1.8
  return o
}

/** Rippling puzzle-tile field whose tiles wake from slate grey to pastel candy colors. */
export function puzzleMeadow(s: Stage, cols: number, rows: number, spacing: number, bloom = 0, originX = 0) {
  const palette: Candy[] = ['blue', 'rose', 'gold', 'mint', 'lilac', 'peach']
  for (let ix = 0; ix < cols; ix++) {
    for (let iz = 0; iz < rows; iz++) {
      const x = (ix - (cols - 1) / 2) * spacing
      const z = (iz - (rows - 1) / 2) * spacing - 1.2
      const dist = Math.hypot(x - originX, z)
      const wave = Math.sin(s.t * 2.1 - dist * 0.55) * 0.12
      const lit = bloom > dist * 0.16
      const color: Candy = lit ? palette[(ix * 3 + iz * 5) % palette.length] : 'slate'
      const lift = lit ? Math.max(0, 0.22 - Math.abs(bloom - dist * 0.16) * 0.9) : 0
      s.gem('puzzle', color, x, -0.22 + wave + lift, z, spacing * 0.96, -Math.PI / 2, 0, ((ix + iz) % 2) * 0.04)
    }
  }
}

/** Cute crescent moon / glowing sun orb for the day-night clocktower. */
export function sunAndMoon(s: Stage, r = 4.3, angle = 0, z = -3.8) {
  const sx = -Math.cos(angle) * r,
    sy = 2.6 + Math.sin(angle) * 0.8
  const mx = Math.cos(angle) * r,
    my = 2.6 - Math.sin(angle) * 0.8
  s.put('orb-sun', () => solid(new THREE.SphereGeometry(0.55, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe47a })), sx, sy, z, 1)
  s.fx.halo(s.pin(sx, sy, z), 0.24, '#ffd966', 0.75)
  s.put('orb-moon', () => solid(new THREE.SphereGeometry(0.46, 16, 12), new THREE.MeshBasicMaterial({ color: 0xdce8ff })), mx, my, z, 1)
  s.fx.halo(s.pin(mx, my, z), 0.18, '#a8c8ff', 0.65)
}

/** Floating glowing 3D book with gently flapping covers. */
function openBookMesh() {
  const g = new THREE.Group()
  const left = new THREE.Group()
  left.add(roundBox(0.7, 0.07, 0.9, 0.02, 0x7a4430, -0.35, 0), roundBox(0.62, 0.06, 0.82, 0.02, cream, -0.34, 0.05))
  const right = new THREE.Group()
  right.add(roundBox(0.7, 0.07, 0.9, 0.02, 0x7a4430, 0.35, 0), roundBox(0.62, 0.06, 0.82, 0.02, cream, 0.34, 0.05))
  g.add(left, right)
  return g
}

export function openBook(s: Stage, x: number, y: number, z: number, scale = 1, flap = 0.28) {
  const o = s.put('open-book', openBookMesh, x, y, z, scale, 0.35, Math.sin(s.t * 0.9) * 0.2, 0)
  o.children[0].rotation.z = flap + Math.sin(s.t * 3.4) * 0.08
  o.children[1].rotation.z = -flap - Math.sin(s.t * 3.4) * 0.08
  return o
}
