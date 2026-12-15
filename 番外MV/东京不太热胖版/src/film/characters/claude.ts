import { Vector3 } from 'three'
import {
  GOLD,
  MILK,
  PI,
  SKIN,
  TAU,
  bake,
  ball,
  bindBetween,
  blend,
  cos,
  fade,
  grid,
  group,
  mesh,
  mix,
  rad,
  ring,
  sin,
  smooth,
  star,
  strand,
  type Knot,
  type P3,
  type Paint,
  type Parent,
} from '../clay'
import { CLAUDE_FACE, makeFace, type Expression, type Mouth } from '../faces'

export type ClaudePose =
  | 'rest'
  | 'flustered'
  | 'delighted'
  | 'touchGlass'
  | 'holdCup'
  | 'wave'
  | 'summerSmile'

export interface ClaudeActing {
  time: number
  beat: number
  pose?: ClaudePose
  eyes?: Expression
  mouth?: Mouth
  voice?: number
  gazeX?: number
  gazeY?: number
  blush?: number
  headTilt?: number
  headYaw?: number
  headPitch?: number
  strawHat?: boolean
}

const CHOCO = '#492b24'
const CHOCO_DARK = '#341e19'
const CREAM = '#fff4e6'

function makeFlowerOrnament(parent: Parent, x: number, y: number, z: number, scale = 1) {
  const g = group(parent, x, y, z)
  g.scale.setScalar(scale)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU
    const petal = group(g, cos(a) * 14, sin(a) * 14, 0)
    petal.rotation.z = a
    ball(petal, fade('#ff9d3b', '#ffda79', -10, 10), 0, 0, 0, 12, 8, 5, 0.35, 12)
  }
  ball(g, '#fff6d1', 0, 0, 5, 8, 8, 5, 0.45, 12)
  // Cream dangling ribbon tails
  strand(g, CREAM, [
    [-4, -10, -2, 5],
    [-12, -32, 2, 6],
    [-18, -54, 4, 3],
    [-20, -64, 5, 0.2],
  ])
  strand(g, '#ffe3a8', [
    [4, -10, -2, 4.5],
    [10, -28, 3, 5],
    [14, -46, 5, 2.5],
    [15, -56, 6, 0.2],
  ])
  bake(g)
  return g
}

function makeStrawHat(head: Parent) {
  const g = group(head, 0, 96, -2)
  g.rotation.z = -0.14
  g.rotation.x = -0.08
  // Wide soft woven brim
  const brim = grid(48, 12, (u, v) => {
    const a = u * TAU
    const r = mix(74, 152, v)
    const wave = sin(a * 4) * 5 * v
    return [sin(a) * r, -12 * v * v + wave, cos(a) * r * 0.92]
  })
  mesh(g, brim, fade('#d7a055', '#f5d28b', -14, 6), 0.16)
  // Crown dome
  ball(g, fade('#d8a156', '#f6d591', 0, 58), 0, 22, 0, 76, 48, 72, 0.18, 24)
  // Terracotta ribbon band
  ring(g, '#d95c26', 0, 6, 0, 76, 8, 0.28, true)
  makeFlowerOrnament(g, 66, 14, 42, 0.85)
  bake(g)
  g.visible = false
  return g
}

function makeClaudeHair(head: Parent) {
  const deep: Paint = fade('#ffae4c', '#c74316', -245, 36)
  const bright: Paint = fade('#ffc970', '#e86420', -220, 10)
  const fringe: Paint = (x, y, _z, _u, v) => {
    const h = y + x * x * 0.0024
    const base = blend('#ec6c24', '#bd3c12', smooth(h, 18, 132))
    const tip = blend(base, '#ffb95e', smooth(v, 0.58, 1))
    const hi = Math.exp(-(((h - 68) / 12) ** 2)) * (0.65 + 0.2 * sin(x * 0.42))
    return blend(tip, '#fff0c4', hi * 0.44)
  }

  function bang(p: Parent, path: Knot[]) {
    const m = strand(p, fringe, path, 0.3, 16, 24)
    const pos = m.geometry.getAttribute('position')
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = 7 + 96 * Math.sqrt(Math.max(0.01, 1 - (x / 116) ** 2 - ((y - 12) / 119) ** 2))
      pos.setZ(i, pos.getZ(i) + z)
    }
    m.geometry.computeVertexNormals()
  }

  const crown = group(head)
  ball(crown, fade('#c64215', '#eb6c25', -70, 118), 0, 24, -24, 114, 102, 92, 0.28, 36)

  for (const s of [-1, 1]) {
    const side = group(crown)
    side.scale.x = s
    bang(side, [
      [32, 102, -8, 10, 7],
      [66, 78, -10, 27, 15],
      [92, 32, -8, 25, 14],
      [98, -22, -6, 16, 11],
      [112, -56, -4, 0, 0],
    ])
    bang(side, [
      [6, 112, -6, 14, 9],
      [44, 88, -2, 27, 13],
      [70, 44, 0, 24, 11],
      [78, -4, 4, 18, 9],
      [66, -34, 8, 8, 5],
      [48, -38, 6, 0, 0],
    ])
  }
  bang(crown, [
    [-6, 114, 0, 13, 8],
    [-16, 86, 4, 21, 11],
    [-19, 50, 6, 18, 9],
    [-25, 16, 8, 10, 6],
    [-38, 2, 7, 0, 0],
  ])
  bang(crown, [
    [2, 114, 2, 13, 8],
    [12, 86, 6, 22, 11],
    [15, 50, 8, 19, 10],
    [18, 16, 10, 11, 7],
    [28, 0, 9, 0, 0],
  ])
  bake(crown)

  // Signature autumn flower hairpin on her left temple
  makeFlowerOrnament(head, 84, 52, 68, 1.08)

  // Lush wavy side curls
  const curls = [-1, 1].map((s) => {
    const g = group(head)
    g.scale.x = s
    strand(g, bright, [
      [92, 14, 10, 15],
      [98, -34, 24, 22],
      [82, -74, 34, 20],
      [98, -112, 40, 17],
      [76, -148, 46, 12],
      [92, -166, 44, 0],
    ])
    bake(g)
    return g
  })

  return { curls, deep, bright }
}

function makeClaudeBackHair(root: Parent, side: number, deep: Paint, bright: Paint) {
  const g = group(root, 0, 0, -44)
  g.scale.x = side
  // Voluminous cascading orange curls matching claude.png!
  strand(g, deep, [
    [46, 54, -14, 46, 22],
    [62, -18, -36, 66, 28],
    [82, -96, -28, 62, 26],
    [118, -162, -14, 50, 22],
    [98, -214, -4, 32, 18],
    [124, -242, 4, 0, 0],
  ])
  strand(g, bright, [
    [76, 44, 4, 24],
    [104, -22, 16, 30],
    [136, -86, 20, 28],
    [116, -144, 28, 22],
    [148, -188, 32, 16],
    [130, -222, 36, 1],
  ])
  strand(g, deep, [
    [98, -36, 24, 10],
    [138, -98, 32, 16],
    [154, -156, 34, 14],
    [132, -206, 38, 10],
    [156, -226, 38, 0.2],
  ])
  bake(g)
  return g
}

function makeClaudeDress(root: Parent) {
  const dress = group(root)
  // Chocolate bodice with cream ruffled collar
  ball(dress, CHOCO, 0, -119, 0, 49, 62, 36)
  ball(dress, CREAM, 0, -102, 8, 41, 34, 34)
  ball(dress, SKIN, 0, -72, 0, 19, 26, 18)
  ring(dress, CREAM, 0, -81, 0, 28, 6.5, 0.22, true)
  // Warm golden-amber chest ribbon
  for (const s of [-1, 1]) {
    const bow = group(dress, s * 14, -92, 44)
    bow.rotation.z = -s * 0.2
    ball(bow, GOLD, 0, 0, 0, 16, 10, 7, 0.42, 14)
  }
  ball(dress, '#e36c2a', 0, -92, 48, 7, 7, 5, 0.52, 14)

  // Tiered brown + ruffled cream petticoat skirt
  const skirtR = (v: number) => 38 + 82 * Math.pow(Math.max(0, v), 0.78)
  const skirtPt = (a: number, v: number, off = 0): P3 => {
    const r = skirtR(v) + off + 3.2 * sin(a * 14) * v
    return [r * sin(a), -146 - 82 * v + v * 6 * (1 - cos(a)), r * cos(a) * 0.72 + 8]
  }
  mesh(
    dress,
    grid(84, 16, (u, v) => skirtPt(TAU * u, v)),
    fade('#5e382e', '#3a221c', -226, -144),
    0.26
  )
  // Cream ruffled inner skirt layers
  const petti = grid(120, 6, (u, v) => {
    const a = u * TAU
    const r = (104 + 22 * v) * (1 + sin(a * 24) * 0.05)
    return [sin(a) * r, -220 - 26 * v, cos(a) * r * 0.76 + 8]
  })
  mesh(dress, petti, fade('#fff6eb', '#ead9c6', -246, -218), 0.16)

  // Cream waist apron sash + gold buttons
  const sash = ring(dress, CREAM, 0, -147, 2, 43, 8, 0.2, true)
  sash.scale.y = 0.85
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.36
    const [x, y, z] = skirtPt(a, 0.86, 2)
    star(dress, '#ffe192', x, y, z, 3.6, 4, 0.35).rotation.y = a
  }
  bake(dress)
  return dress
}

function makeClaudeLeg(parent: Parent, s: number) {
  const leg = group(parent, s * 26, -221, 0)
  ball(leg, fade(SKIN, '#eea68b', -50, 10), 0, -29, 0, 16.5, 38, 16.5)
  ball(leg, CREAM, 0, -72, 0, 16, 30, 16)
  ball(leg, CHOCO_DARK, 0, -92, 6, 20.5, 16.5, 29, 0.45)
  ball(leg, MILK, 0, -81, 10, 14, 9, 13)
  bake(leg)
  return leg
}

function makeClaudeArm(parent: Parent, side: number) {
  const upper = group(parent)
  const lower = group(parent)
  ball(upper, CHOCO, 0, -20, 0, 25, 31, 25)
  ball(lower, CREAM, 0, -24, 0, 18, 33, 18)
  ball(lower, CHOCO, 0, -39, 0, 22, 18, 22)
  ring(lower, GOLD, 0, -40, 0, 22, 1.5, 0.5, true)
  bake(upper)
  bake(lower)

  const hand = group(parent)
  ball(hand, SKIN, 0, 1, 0, 14.5, 16.5, 13.5, 0.08)
  ball(hand, SKIN, -side * 9.5, 6, 7, 6.8, 9, 6.8, 0.08).rotation.z = 0.48 * side
  bake(hand)
  return { upper, lower, hand }
}

function handTarget(pose: ClaudePose, s: number, a: number, b: number): [number, number, number, number] {
  switch (pose) {
    case 'flustered':
      return [s * (96 + a * 18), -74 + (s > 0 ? a : -a) * 18, 86, -s * 36]
    case 'delighted':
      return [s * 26, -118 + a * 6, 98, s * 42]
    case 'touchGlass':
      // Gentle right hand reaching forward to touch the frosted glass pane!
      return s === -1 ? [-48, -96 + a * 4, 136, 12] : [76, -158, 42, -96]
    case 'holdCup':
      return [s * 28, -138 + a * 2, 84, s * 38]
    case 'wave':
      return s === 1 ? [116 + a * 18, -32 + b * 12, 78, -22 + a * 22] : [-78, -162, 36, 96]
    case 'summerSmile':
      return s === 1 ? [86, 22, 66, -18] : [-82, -152 + a * 6, 52, 82]
    default:
      return [s * 76, -158 + a * 3, 44, -s * 96]
  }
}

export function makeClaude(scene: Parent) {
  const root = group(scene)
  const dress = makeClaudeDress(root)
  const head = group(root)
  const setFace = makeFace(head, CLAUDE_FACE)
  const { curls, deep, bright } = makeClaudeHair(head)
  const hat = makeStrawHat(head)

  const sides = [-1, 1].map((s, idx) => ({
    s,
    arm: makeClaudeArm(root, s),
    leg: makeClaudeLeg(root, s),
    backHair: makeClaudeBackHair(root, s, deep, bright),
    curl: curls[idx],
  }))

  function pose(o: ClaudeActing) {
    const {
      time: t,
      beat: b,
      pose: act = 'rest',
      eyes = 'soft',
      mouth = 'smile',
      voice = 0,
      gazeX = 0,
      gazeY = 0,
      blush = 0,
      headTilt = 0,
      headYaw = 0,
      headPitch = 0,
      strawHat = false,
    } = o

    const a = sin(b * PI)
    const c = cos(b * PI)
    hat.visible = strawHat

    const blinking = (t + 1.1) % 4.4 > 4.26
    const canBlink = !['sleep', 'smile', 'gasp'].includes(eyes)
    setFace(blinking && canBlink ? 'sleep' : eyes, mouth, voice, gazeX, gazeY, blush)

    head.rotation.set(rad(headPitch), rad(headYaw), rad(headTilt), 'ZXY')
    head.position.y = -4 + sin(t * 2.3 + 0.8) * 1.4
    dress.rotation.z = rad(1.3 * a)

    for (const { s, arm, leg, backHair, curl } of sides) {
      backHair.rotation.z = (0.032 + 0.014 * s) * sin(2.5 * t + s + 1) + 0.22 * head.rotation.z
      curl.rotation.z = 0.044 * sin(2.9 * t + s) - head.rotation.z * 0.24
      leg.rotation.z = 0.05 * s + 0.03 * a

      const [hx, hy, hz, ang] = handTarget(act, s, a, c)
      const start = new Vector3(s * 46, -96, 5)
      const end = new Vector3(hx, hy, hz)
      const elbow = new Vector3(
        mix(start.x, end.x, 0.48) + s * 18,
        mix(start.y, end.y, 0.45) - 16,
        mix(start.z, end.z, 0.44) + 8
      )
      arm.hand.position.copy(end)
      arm.hand.rotation.set(-0.04, 0.08 * s, rad(ang))
      bindBetween(arm.upper, start, elbow, 47)
      bindBetween(arm.lower, elbow, end, 56)
    }
  }

  return { root, pose }
}

export type ClaudeRig = ReturnType<typeof makeClaude>
