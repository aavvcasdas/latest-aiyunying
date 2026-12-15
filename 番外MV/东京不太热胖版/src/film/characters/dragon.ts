import { Vector3 } from 'three'
import {
  MILK,
  PEARL,
  PI,
  SKIN,
  TAU,
  bake,
  ball,
  bindBetween,
  blend,
  cos,
  cylinder,
  fade,
  grid,
  group,
  mesh,
  mix,
  rad,
  ring,
  sin,
  smooth,
  strand,
  type Knot,
  type P3,
  type Paint,
  type Parent,
} from '../clay'
import { DRAGON_FACE, makeFace, type Expression, type Mouth } from '../faces'

export type DragonPose = 'rest' | 'holdParasol' | 'gentleOffer'

export interface DragonActing {
  time: number
  beat: number
  pose?: DragonPose
  eyes?: Expression
  mouth?: Mouth
  gazeX?: number
  gazeY?: number
  headTilt?: number
  headYaw?: number
  parasol?: boolean
}

function makeDragonTail(parent: Parent) {
  const g = group(parent, 32, -182, -78)
  strand(g, fade('#c7cae8', '#f7f8ff', -80, 10), [
    [-10, -8, 0, 30],
    [48, -56, 4, 28],
    [108, -58, 12, 23],
    [154, -22, 18, 17],
    [168, 22, 16, 10],
    [152, 48, 12, 2],
  ])
  bake(g)
  return g
}

function makeDragonHairAndHorns(head: Parent) {
  const deep: Paint = fade('#d4d7f4', '#f8f9ff', -240, 30)
  const bright: Paint = fade('#e5e7fc', '#ffffff', -220, 10)
  const fringe: Paint = (x, y, _z, _u, v) => {
    const h = y + x * x * 0.0022
    const base = blend('#e6e7f7', '#d1d4ee', smooth(h, 20, 130))
    return blend(base, '#ffffff', smooth(v, 0.55, 1) * 0.7)
  }

  function bang(p: Parent, path: Knot[]) {
    const m = strand(p, fringe, path, 0.34, 16, 22)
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
  ball(crown, fade('#d8daf0', '#fcfdff', -70, 118), 0, 24, -26, 114, 102, 92, 0.32, 34)

  for (const s of [-1, 1]) {
    const side = group(crown)
    side.scale.x = s
    bang(side, [
      [34, 100, -8, 10, 7],
      [68, 76, -10, 26, 15],
      [94, 30, -8, 24, 13],
      [100, -24, -6, 16, 10],
      [114, -56, -4, 0, 0],
    ])
    bang(side, [
      [6, 112, -5, 13, 8],
      [42, 88, -1, 26, 12],
      [68, 42, 1, 22, 10],
      [74, -6, 4, 16, 8],
      [56, -34, 6, 0, 0],
    ])
    // Graceful curved silver-pearl dragon horns (matching gpt.png!)
    strand(side, fade('#c6b8e8', '#ffffff', 65, 152), [
      [54, 86, 16, 12],
      [68, 116, 14, 10],
      [78, 146, 8, 6.5],
      [70, 168, 2, 1.8],
    ])
    // Delicate small pearl fin-ears
    strand(side, fade('#dcd8f6', '#ffffff', -20, 24), [
      [94, 14, -4, 10],
      [118, 6, -8, 12],
      [134, -8, -10, 5],
      [140, -14, -10, 0.4],
    ])
  }
  bang(crown, [
    [-4, 114, 0, 13, 8],
    [-14, 84, 5, 20, 10],
    [-16, 48, 7, 17, 9],
    [-20, 14, 8, 9, 5],
    [-28, 0, 7, 0, 0],
  ])
  bang(crown, [
    [4, 114, 2, 13, 8],
    [16, 84, 6, 20, 10],
    [19, 48, 8, 16, 9],
    [22, 14, 9, 8, 5],
    [32, 0, 8, 0, 0],
  ])
  bake(crown)

  const curls = [-1, 1].map((s) => {
    const g = group(head)
    g.scale.x = s
    strand(g, bright, [
      [92, 12, 10, 14],
      [98, -36, 22, 20],
      [84, -82, 30, 18],
      [100, -124, 34, 15],
      [82, -162, 38, 10],
      [96, -184, 36, 0],
    ])
    bake(g)
    return g
  })

  return { curls, deep, bright }
}

function makeDragonBackHair(root: Parent, side: number, deep: Paint, bright: Paint) {
  const g = group(root, 0, 0, -46)
  g.scale.x = side
  strand(g, deep, [
    [46, 54, -14, 48, 22],
    [60, -20, -38, 66, 28],
    [76, -104, -30, 62, 26],
    [108, -182, -16, 48, 22],
    [94, -242, -6, 26, 16],
    [118, -270, 2, 0, 0],
  ])
  strand(g, bright, [
    [76, 42, 4, 22],
    [104, -28, 14, 28],
    [132, -96, 18, 26],
    [112, -162, 24, 20],
    [136, -216, 28, 14],
    [122, -252, 32, 0.5],
  ])
  bake(g)
  return g
}

function makeDragonDress(root: Parent) {
  const dress = group(root)
  // Draped pearl-white Grecian silk gown matching gpt.png
  ball(dress, PEARL, 0, -118, 0, 48, 62, 36, 0.34)
  ball(dress, SKIN, 0, -72, 0, 19, 26, 18)
  ring(dress, '#e4e0f7', 0, -90, 4, 36, 6, 0.36, true)

  const skirtR = (v: number) => 36 + 86 * Math.pow(Math.max(0, v), 0.8)
  const skirtPt = (a: number, v: number): P3 => {
    const drape = sin(a * 9) * 4 * v
    const r = skirtR(v) + drape
    return [r * sin(a), -144 - 94 * v + v * 7 * (1 - cos(a)), r * cos(a) * 0.72 + 6]
  }
  mesh(
    dress,
    grid(78, 16, (u, v) => skirtPt(TAU * u, v)),
    fade('#d7d7f0', '#ffffff', -238, -142),
    0.34
  )
  const sash = ring(dress, '#e6defb', 0, -146, 2, 42, 7.5, 0.38, true)
  sash.scale.y = 0.85
  bake(dress)
  return dress
}

function makeDragonLeg(parent: Parent, s: number) {
  const leg = group(parent, s * 25, -222, 0)
  ball(leg, fade(SKIN, '#efb098', -50, 10), 0, -29, 0, 16, 38, 16)
  ball(leg, PEARL, 0, -78, 3, 18, 28, 22, 0.42)
  ball(leg, MILK, 0, -94, 8, 19, 14, 27, 0.44)
  bake(leg)
  return leg
}

function makeDragonArm(parent: Parent, side: number) {
  const upper = group(parent)
  const lower = group(parent)
  ball(upper, PEARL, 0, -20, 0, 22, 30, 22, 0.32)
  ball(lower, SKIN, 0, -24, 0, 15, 32, 15, 0.1)
  ring(lower, '#dcd4f5', 0, -34, 0, 17, 3.2, 0.42, true)
  bake(upper)
  bake(lower)

  const hand = group(parent)
  ball(hand, SKIN, 0, 1, 0, 14, 16, 13, 0.08)
  ball(hand, SKIN, -side * 9, 6, 7, 6.5, 8.5, 6.5, 0.08).rotation.z = 0.45 * side
  bake(hand)
  return { upper, lower, hand }
}

function makeParasol(parent: Parent) {
  const g = group(parent, -78, -96, 62)
  g.rotation.z = 0.22
  g.rotation.x = -0.06
  // Wooden pole
  cylinder(g, '#b9895d', 0, 128, 0, 4.5, 4.5, 290, 0.3, 16)
  ball(g, '#ffd485', 0, 278, 0, 9, 12, 9, 0.55, 14)
  // Soft cream & warm honey scalloped umbrella canopy
  const canopy = grid(48, 14, (u, v) => {
    const a = u * TAU
    const r = mix(4, 210, v)
    const scallop = sin(a * 12) * 5 * v * v
    const y = 264 - 72 * Math.pow(v, 1.55) + scallop
    return [sin(a) * r, y, cos(a) * r]
  })
  mesh(g, canopy, fade('#ffe9c2', '#fffbf2', 190, 266), 0.26)
  bake(g)
  g.visible = false
  return g
}

export function makeDragon(scene: Parent) {
  const root = group(scene)
  const dress = makeDragonDress(root)
  const tail = makeDragonTail(root)
  const head = group(root)
  const setFace = makeFace(head, DRAGON_FACE)
  const { curls, deep, bright } = makeDragonHairAndHorns(head)
  const parasol = makeParasol(root)

  const sides = [-1, 1].map((s, idx) => ({
    s,
    arm: makeDragonArm(root, s),
    leg: makeDragonLeg(root, s),
    backHair: makeDragonBackHair(root, s, deep, bright),
    curl: curls[idx],
  }))

  function pose(o: DragonActing) {
    const {
      time: t,
      beat: b,
      pose: act = 'rest',
      eyes = 'soft',
      mouth = 'smile',
      gazeX = 0,
      gazeY = 0,
      headTilt = 0,
      headYaw = 0,
      parasol: showParasol = false,
    } = o

    const a = sin(b * PI)
    parasol.visible = showParasol || act === 'holdParasol'

    const blinking = (t + 2.2) % 4.9 > 4.76
    const canBlink = !['sleep', 'smile', 'gasp'].includes(eyes)
    setFace(blinking && canBlink ? 'sleep' : eyes, mouth, 0, gazeX, gazeY, 0)

    head.rotation.set(0, rad(headYaw), rad(headTilt), 'ZXY')
    head.position.y = -4 + sin(t * 2.1 + 1.5) * 1.3
    dress.rotation.z = rad(1.0 * a)
    tail.rotation.z = 0.04 * sin(t * 2.2)

    for (const { s, arm, leg, backHair, curl } of sides) {
      backHair.rotation.z = (0.028 + 0.012 * s) * sin(2.2 * t + s) + 0.2 * head.rotation.z
      curl.rotation.z = 0.036 * sin(2.5 * t + s) - head.rotation.z * 0.2
      leg.rotation.z = 0.04 * s

      let hx = s * 74
      let hy = -158 + a * 3
      let hz = 42
      let ang = -s * 96

      if (act === 'holdParasol') {
        if (s === -1) {
          hx = -74
          hy = -102 + a * 3
          hz = 64
          ang = 24
        } else {
          // Gentle reassuring hand offering warmth toward 小克
          hx = 84
          hy = -132 + a * 4
          hz = 84
          ang = -44
        }
      } else if (act === 'gentleOffer') {
        hx = s === 1 ? 82 : -72
        hy = s === 1 ? -118 : -154
        hz = s === 1 ? 92 : 44
        ang = s === 1 ? -32 : 90
      }

      const start = new Vector3(s * 44, -96, 5)
      const end = new Vector3(hx, hy, hz)
      const elbow = new Vector3(
        mix(start.x, end.x, 0.48) + s * 16,
        mix(start.y, end.y, 0.45) - 16,
        mix(start.z, end.z, 0.45) + 6
      )
      arm.hand.position.copy(end)
      arm.hand.rotation.set(-0.04, 0.08 * s, rad(ang))
      bindBetween(arm.upper, start, elbow, 45)
      bindBetween(arm.lower, elbow, end, 54)
    }
  }

  return { root, pose }
}

export type DragonRig = ReturnType<typeof makeDragon>
