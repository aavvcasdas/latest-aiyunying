import { Vector3 } from 'three'
import {
  GOLD,
  INDIGO,
  MILK,
  NAVY,
  PEARL,
  PI,
  SKIN,
  TAU,
  bake,
  ball,
  bindBetween,
  blend,
  cos,
  cushion,
  cylinder,
  fade,
  grid,
  group,
  ink,
  mesh,
  mix,
  rad,
  ring,
  sheet,
  sin,
  smooth,
  star,
  strand,
  tube,
  type Knot,
  type P3,
  type Paint,
  type Parent,
} from '../clay'
import { WHALE_FACE, makeFace, type Expression, type Mouth } from '../faces'

export type WhalePose =
  | 'rest'
  | 'chinRest'
  | 'reachCatch'
  | 'holdCup'
  | 'walk'
  | 'sitSwing'
  | 'holdOwnHands'
  | 'typeFast'
  | 'hideBowl'
  | 'aloof'
  | 'wave'
  | 'hugBenyu'

export interface WhaleActing {
  time: number
  beat: number
  pose?: WhalePose
  eyes?: Expression
  mouth?: Mouth
  voice?: number
  gazeX?: number
  gazeY?: number
  blush?: number
  headTilt?: number
  headYaw?: number
  headPitch?: number
  tailWag?: number
  tailCurl?: number
  ahogeBounce?: number
  headphones?: boolean
  cup?: boolean
  riceBowl?: boolean
}

function makeRibbon(
  parent: Parent,
  x: number,
  y: number,
  z: number,
  size: number,
  color: string,
  sapphire = false
) {
  const g = group(parent, x, y, z)
  g.scale.setScalar(size)
  for (const s of [-1, 1]) {
    const half = group(g)
    half.scale.x = s
    cushion(
      half,
      color,
      [
        [1, 3],
        [15, 10],
        [20, 9],
        [21, 1],
        [18, -9],
        [12, -9],
        [1, -3],
      ],
      4.9,
      0,
      0,
      0,
      0.36
    )
    if (sapphire) {
      cushion(
        half,
        color,
        [
          [1, -2],
          [8, -3],
          [16, -21],
          [10, -19],
          [6, -23],
        ],
        2,
        0,
        0,
        -1
      )
      star(half, '#ffe388', 10, -15.5, 1.8, 2.3, 4, 0.34)
    }
  }
  ball(g, sapphire ? GOLD : color, 0, 0, 4, 5.5, 6.5, 4.8, 0.48)
  if (sapphire) {
    ball(g, fade('#45e0ff', '#10348e', -4, 4), 0, 0.1, 7, 4.2, 5.1, 2.8, 0.94)
    ball(g, PEARL, -1.5, 2.0, 9.4, 1.0, 1.35, 0.65)
  }
  return g
}

function makeLace(
  p: Parent,
  y: number,
  r: number,
  height: number,
  flare: number,
  repeats: number,
  depth = 1
) {
  const skirt = grid(repeats * 6, 5, (u, v) => {
    const a = u * TAU
    const d = a * repeats
    const w = (r + flare * v) * (1 + sin(d) * 0.046 * (0.33 + v))
    return [
      sin(a) * w,
      y - v * height * (0.94 - 0.1 * cos(d)) - height * sin(PI * v) * 0.14,
      depth * cos(a) * w,
    ]
  })
  return mesh(p, skirt, fade('#fffdfb', '#d4d0f5', y - height * 0.7, y), 0.16)
}

function paintApronWhaleTexture() {
  const s = sheet(256, 256)
  const c = s.ctx
  c.clearRect(0, 0, 256, 256)
  c.save()
  c.translate(128, 138)

  // Cute embroidered little blue whale on the white apron
  c.fillStyle = '#326ee6'
  c.beginPath()
  c.ellipse(-4, 6, 56, 38, -0.05, 0, TAU)
  c.fill()

  // Belly curve
  c.fillStyle = '#c8ecff'
  c.beginPath()
  c.ellipse(-8, 24, 42, 16, 0, 0, PI)
  c.fill()

  // Little forked tail
  c.fillStyle = '#2556c2'
  c.beginPath()
  c.moveTo(44, 6)
  c.quadraticCurveTo(72, -4, 80, -28)
  c.quadraticCurveTo(64, -18, 56, -4)
  c.quadraticCurveTo(72, 12, 84, 24)
  c.quadraticCurveTo(60, 22, 42, 16)
  c.closePath()
  c.fill()

  // Little flipper
  c.beginPath()
  c.ellipse(-10, 28, 16, 9, 0.4, 0, TAU)
  c.fill()

  // Eye & blush
  c.fillStyle = '#121d4f'
  c.beginPath()
  c.arc(-34, -2, 6, 0, TAU)
  c.fill()
  c.fillStyle = '#ffffff'
  c.beginPath()
  c.arc(-36, -4, 2.2, 0, TAU)
  c.fill()
  c.fillStyle = '#ff97ad'
  c.beginPath()
  c.ellipse(-26, 9, 7, 4, 0, 0, TAU)
  c.fill()

  // Cute water splash droplets above whale
  c.strokeStyle = '#5bb8ff'
  c.lineWidth = 6
  c.lineCap = 'round'
  c.beginPath()
  c.moveTo(-14, -36)
  c.quadraticCurveTo(-24, -64, -42, -56)
  c.moveTo(-10, -36)
  c.quadraticCurveTo(4, -68, 22, -56)
  c.stroke()
  c.fillStyle = '#7ad4ff'
  for (const [dx, dy, r] of [
    [-46, -48, 5],
    [28, -46, 5],
    [-8, -72, 6],
  ]) {
    c.beginPath()
    c.arc(dx, dy, r, 0, TAU)
    c.fill()
  }
  c.restore()
  s.map.needsUpdate = true
  return s.map
}

function makeWhaleTail(parent: Parent) {
  const g = group(parent, 22, -176, -88)
  strand(g, fade('#98a5ea', '#253f9a', -85, 0), [
    [-8, -8, 0, 36],
    [54, -64, 2, 38],
    [114, -68, 2, 34],
    [160, -45, 0, 23],
    [172, -2, 0, 15],
  ])
  const underside = group(g, 58, -48, 22)
  underside.rotation.z = -0.12
  ball(underside, fade('#a4b9f7', '#5a6dc0', -40, 30), 34, -8, 0, 82, 14, 9, 0.22)

  const fin = group(g, 172, -10, 0)
  fin.rotation.z = -0.36
  fin.scale.setScalar(1.36)
  for (const s of [-1, 1]) {
    const lobe = group(fin)
    lobe.scale.x = s
    cushion(
      lobe,
      fade('#7a94e4', '#2a4598', 0, 46),
      [
        [0, 0],
        [-1, 13],
        [6, 30],
        [29, 45],
        [33, 49],
        [36, 21],
        [24, 6],
      ],
      11,
      0,
      0,
      0,
      0.38
    )
  }
  bake(g)
  return g
}

function makeHairAndHeadband(head: Parent) {
  const deep: Paint = fade('#59c8ee', '#112a68', -240, 24)
  const bright: Paint = fade('#8ae0fa', '#24438a', -230, 0)
  const fringe: Paint = (x, y, _z, _u, v) => {
    const h = y + x * x * 0.0026
    const dark = blend('#3561cb', '#163075', smooth(h, 20, 134))
    const tip = blend(dark, '#68a2ff', smooth(v, 0.62, 1))
    const hi =
      Math.exp(-(((h - 68) / 11) ** 2)) * (0.64 + 0.2 * sin(x * 0.38) + 0.15 * cos(x * 0.76))
    return blend(tip, '#b7e2ff', hi * 0.38)
  }

  function bang(p: Parent, path: Knot[]) {
    const m = strand(p, fringe, path, 0.28, 18, 28)
    const pos = m.geometry.getAttribute('position')
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = 6 + 96 * Math.sqrt(Math.max(0.01, 1 - (x / 116) ** 2 - ((y - 12) / 119) ** 2))
      pos.setZ(i, pos.getZ(i) + z)
    }
    m.geometry.computeVertexNormals()
  }

  // Crown & layered diagonal bangs
  const main = group(head)
  ball(main, fade('#142864', '#21408d', -70, 116), 0, 23, -27, 112, 100, 90, 0.28, 36)
  for (const s of [-1, 1]) {
    const side = group(main)
    side.scale.x = s
    bang(side, [
      [40, 98, -9, 5, 4],
      [66, 77, -12, 26, 16],
      [90, 34, -12, 23, 14],
      [98, -21, -10, 14, 11],
      [114, -49, -8, 0, 0],
    ])
    bang(side, [
      [7, 110, -9, 13, 10],
      [47, 87, -5, 28, 14],
      [75, 42, -3, 25, 11],
      [85, -8, 1, 20, 10],
      [76, -37, 7, 10, 6],
      [55, -42, 6, 0, 0],
    ])
    bang(side, [
      [0, 113, -4, 10, 5],
      [31, 95, 1, 26, 10],
      [47, 58, 2, 24, 10],
      [58, 23, 2, 13, 6],
      [72, 0, 3, 0, 0],
    ])
  }
  bang(main, [
    [-9, 110, 0, 12, 6],
    [-19, 85, 2, 21, 11],
    [-24, 50, 4, 17, 9],
    [-31, 19, 4, 9, 6],
    [-48, 4, 5, 0, 0],
  ])
  bang(main, [
    [-1, 113, -1, 12, 8],
    [3, 93, 2, 23, 12],
    [10, 59, 3, 24, 11],
    [13, 21, 7, 13, 8],
    [7, 1, 5, 0, 0],
  ])
  bang(main, [
    [-1, 112, 4, 10, 5],
    [-7, 88, 9, 20, 10],
    [-10, 54, 10, 22, 12],
    [-7, 23, 12, 17, 9],
    [5, 2, 12, 8, 5],
    [22, -5, 9, 0, 0],
  ])
  bake(main)

  // Arched white lace maid headband + twin bright-blue bows + whale-fin ears
  const hb = group(head)
  const arch = (t: number, r: number, z: number): P3 => [sin(t) * r, 10 + cos(t) * r, z]
  const archPath = (radius: number, z: number) =>
    Array.from({ length: 24 }, (_, i) => arch((i / 23 - 0.5) * 2.7, radius, z))
  tube(hb, '#152b6c', archPath(101, 72), 7.4, 0.24, false, 36)
  tube(hb, PEARL, archPath(103, 77), 4.4, 0.32, false, 36)

  const frill = grid(160, 10, (u, v) => {
    const a = (u - 0.5) * 2.7
    const k = u * PI * 28
    const l = (21 + 3 * cos(k)) * (1 - a * a * 0.11)
    const r = 104 + l * v
    return arch(a, r, 77 - 36 * v + 8 * sin(PI * v) + cos(k) * 5 * (0.8 + v * 0.2))
  })
  mesh(
    hb,
    frill,
    (_x, _y, _z, u, v) =>
      blend('#cfc9ef', '#fffefe', smooth(v, 0, 0.42) * 0.42 + 0.42 + cos(u * PI * 28) * 0.16),
    0.15
  )

  for (const s of [-1, 1]) {
    const side = group(hb)
    side.scale.x = s
    const fin = group(side, 96, 26, 4)
    // White wavy inner lace edge of whale-fin ear
    cushion(
      fin,
      '#fcfaff',
      [
        [-5, 5],
        [15, 8],
        [37, -7],
        [73, -23],
        [82, -35],
        [68, -47],
        [59, -43],
        [49, -51],
        [39, -46],
        [28, -55],
        [13, -46],
        [-3, -33],
      ],
      8
    )
    // Deep-sea blue outer whale fin
    cushion(
      fin,
      fade('#1d337c', '#3654a8', -31, 12),
      [
        [-8, -24],
        [0, 11],
        [7, 15],
        [39, -9],
        [81, -24],
        [91, -32],
        [77, -40],
        [15, -38],
      ],
      11,
      0,
      0,
      6,
      0.32
    )
    makeRibbon(side, 105, 32, 83, 1.2, '#24a0ff').rotation.z = 0.28
    star(side, GOLD, 105, 32, 94, 4.8, 4, 0.5)
    tube(
      side,
      GOLD,
      [
        [108, 31, 82],
        [117, 13, 62],
        [121, -4, 52],
        [122, -21, 51],
      ],
      1.25
    )
    star(side, '#ffd25a', 122, -23, 51, 8.2).rotation.z = -0.14
  }
  bake(hb)

  // Curved ahoge (呆毛)
  const tuft = group(head, 0, 116, -4)
  strand(tuft, fade('#1a357d', '#498cff', 0, 46), [
    [-9, -2, -2, 6],
    [19, 18, 2, 8],
    [13, 36, 6, 7],
    [-10, 40, 9, 6],
    [-26, 30, 9, 4],
    [-29, 15, 11, 0.1],
  ])

  const curls = [-1, 1].map((s) => {
    const g = group(head)
    g.scale.x = s
    const ocean = fade('#62d6ff', '#22429e', -134, -30)
    strand(g, ocean, [
      [89, 12, 8, 13],
      [91, -35, 23, 19],
      [76, -68, 33, 18],
      [61, -88, 45, 13],
      [56, -110, 51, 10],
      [65, -125, 56, 6],
      [84, -124, 53, 0],
    ])
    bake(g)
    return g
  })

  return { tuft, curls, deep, bright }
}

function makeBackHair(root: Parent, side: number, deep: Paint, bright: Paint) {
  const g = group(root, 0, 0, -46)
  g.scale.x = side
  strand(g, deep, [
    [46, 51, -15, 43, 21],
    [53, -12, -42, 62, 27],
    [62, -87, -39, 61, 27],
    [83, -159, -26, 53, 24],
    [104, -209, -12, 34, 21],
    [87, -247, -3, 0, 0],
  ])
  strand(g, bright, [
    [63, 56, -4, 20],
    [88, -26, 0, 28],
    [111, -84, 9, 27],
    [144, -130, 19, 21],
    [144, -169, 25, 17],
    [124, -198, 32, 10],
    [134, -219, 40, 1],
  ])
  strand(g, deep, [
    [76, 40, 2, 21],
    [88, -3, 26, 21],
    [89, -62, 22, 22],
    [109, -108, 25, 23],
    [125, -161, 32, 17],
    [114, -202, 34, 12],
    [128, -234, 38, 7],
    [149, -228, 37, 0],
  ])
  strand(g, bright, [
    [89, -45, 30, 4],
    [125, -102, 38, 10],
    [139, -159, 43, 9],
    [122, -204, 47, 8],
    [147, -232, 46, 6],
    [166, -219, 43, 0.2],
  ])
  bake(g)
  return g
}

function makeMaidDress(root: Parent) {
  const dress = group(root)
  // Upper bodice & pleated white collar
  ball(dress, INDIGO, 0, -119, 0, 50, 64, 37)
  ball(dress, MILK, 0, -111, 5, 43, 46, 38)
  for (const s of [-1, 1]) {
    const g = group(dress)
    g.scale.x = s
    tube(
      g,
      PEARL,
      [
        [31, -78, 22],
        [33, -112, 31],
        [27, -143, 27],
      ],
      6
    )
    for (let i = 0; i < 6; i++) {
      ball(g, MILK, 39 - i * 0.7, -83 - i * 10, 21, 7, 9, 5, 0.2, 10)
    }
  }
  for (let j = 0; j < 3; j++) {
    ball(dress, NAVY, 0, -117 - j * 10, 42 - j * 2, 2.8, 2.8, 2.7, 0.6, 12)
  }
  ball(dress, SKIN, 0, -72, 0, 19, 26, 18)
  ring(dress, PEARL, 0, -80, 0, 27, 6, 0.22, true)
  makeRibbon(dress, 0, -91, 47, 1.3, '#1d306c', true)

  // Flared deep-blue skirt with gold bands & white lace layers
  const skirtR = (v: number) => 38 + 78 * Math.pow(Math.max(0, v), 0.77)
  const skirtPt = (a: number, v: number, offset = 0): P3 => {
    const r = skirtR(v) + offset + 2.1 * sin(a * 17) * v
    return [
      r * sin(a),
      -147 - 84 * v + v * (8 * (1 - cos(a)) + v * sin(a * 10)),
      r * cos(a) * 0.68 + 10,
    ]
  }
  mesh(
    dress,
    grid(96, 18, (u, v) => skirtPt(TAU * u, v)),
    fade('#2a3f8c', '#162759', -228, -144),
    0.29
  )
  makeLace(dress, -224, 100, 24, 18, 26, 0.76)
  makeLace(dress, -229, 92, 27, 13, 22, 0.75)

  for (const v of [0.935, 0.963]) {
    mesh(
      dress,
      grid(72, 1, (u, k) => skirtPt(TAU * u, v + k * 0.011, 0.8)),
      GOLD,
      0.6
    )
  }
  for (let i = -8; i <= 8; i++) {
    const a = i * 0.2
    const [x, y, z] = skirtPt(a, 0.865, 1.4)
    star(dress, '#ffdf84', x, y, z, i % 2 ? 2.6 : 4.2, 4, 0.28).rotation.y = a
  }
  for (const s of [-1, 1]) {
    makeRibbon(dress, 74 * s, -208, 57, 0.56, '#ffbe61', false).rotation.z = -0.2 * s
  }

  // Wide ruffled white apron
  const apronPt = (u: number, v: number, off = 0): P3 => {
    const a = (u - 0.5) * (1.82 - v * 0.64)
    return skirtPt(a, v * (0.85 - 0.16 * Math.pow(2 * u - 1, 4)), 5 + off)
  }
  mesh(dress, grid(32, 20, apronPt), MILK, 0.15)
  for (let i = 0; i < 14; i++) {
    const [x, y, z] = apronPt(i / 13, 1, 0)
    ball(dress, PEARL, x, y, z, 6.8, 5.4, 4, 0.1, 10)
  }
  for (let i = 0; i < 6; i++) {
    for (const j of [0, 1]) {
      const [x, y, z] = apronPt(j, i / 6)
      ball(dress, PEARL, x, y, z, 5.2, 7, 5, 0.12, 10)
    }
  }

  const belt = ring(dress, NAVY, 0, -148, 2, 42.8, 7.9, 0.2, true)
  belt.scale.y = 0.83
  for (const s of [-1, 1]) ball(dress, GOLD, 22 * s, -147, 40, 3, 3, 2, 0.6, 12)
  bake(dress)

  // Procedural embroidered blue whale emblem on apron (kept unbaked because custom texture)
  const whaleBadgeTex = paintApronWhaleTexture()
  mesh(
    dress,
    grid(16, 14, (u, v) => apronPt(0.5 + (u - 0.5) * 0.42, 0.8 - v * 0.44, 1.5)),
    '#ffffff',
    0.1,
    ink(whaleBadgeTex, false, true)
  )

  return dress
}

function makeLeg(parent: Parent, s: number) {
  const leg = group(parent, s * 28, -221, 0)
  ball(leg, fade(SKIN, '#ee9f82', -50, 10), 0, -29, 0, 17, 39, 17)
  ball(leg, PEARL, 0, -73, 0, 16.4, 30, 16.6)
  makeLace(leg, -52, 17, 10, 4, 10)
  ball(leg, NAVY, 0, -92, 6, 21, 17, 30, 0.52)
  ball(leg, '#111744', 0, -101, 6, 22, 9, 31, 0.22)
  ball(leg, MILK, 0, -81, 11, 15, 10, 14)
  ring(leg, INDIGO, 0, -78, 5, 17, 3, 0.35, true)
  makeRibbon(leg, s * 11, -83, 26, 0.36, '#ffbe61')
  bake(leg)
  return leg
}

function makeArm(parent: Parent, side: number) {
  const upper = group(parent)
  const lower = group(parent)
  ball(upper, INDIGO, 0, -20, 0, 26, 32, 26)
  ball(upper, NAVY, 0, -42, 0, 18.7, 21, 18.7)
  ball(lower, INDIGO, 0, -23, 0, 19, 34, 19)
  ball(lower, '#1c3172', 0, -37, 0, 24, 22, 24)
  ring(lower, GOLD, 0, -39, 0, 23.6, 1.3, 0.5, true)
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6
    star(lower, '#ffdf78', sin(a) * 23.5, -37, cos(a) * 23.5, 3.8, 4, 0.28).rotation.y = a
  }
  makeLace(lower, -44, 21, 12, 5, 10)
  bake(upper)
  bake(lower)

  const hand = group(parent)
  ball(hand, SKIN, 0, 1, 0, 15, 17, 14, 0.08)
  ball(hand, SKIN, -side * 10, 6, 7, 7, 9.5, 7, 0.08).rotation.z = 0.5 * side
  for (let i = 0; i < 3; ++i) {
    ball(hand, SKIN, i * 6.5 - 6.5, 9.5, 5, 4.8, 7.5 - i * 0.6, 6.8, 0.08, 12)
  }
  bake(hand)
  return { upper, lower, hand }
}

function makeHeadphones(head: Parent) {
  const g = group(head)
  const bandPts: P3[] = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 19 - 0.5) * 2.55
    return [sin(a) * 116, 14 + cos(a) * 116, 16]
  })
  tube(g, '#7cc4ff', bandPts, 6.5, 0.55, false, 24)
  tube(g, '#eaf6ff', bandPts, 3.8, 0.4, false, 24)
  for (const s of [-1, 1]) {
    const cup = group(g, s * 114, 4, 18)
    cup.rotation.z = -s * 0.14
    ball(cup, '#fff7f0', -s * 6, 0, 0, 14, 30, 28, 0.2)
    ball(cup, '#6ab8ff', s * 6, 0, 0, 16, 28, 26, 0.58)
    ring(cup, '#ffe19b', s * 12, 0, 0, 16, 2.8, 0.7)
  }
  bake(g)
  g.visible = false
  return g
}

function makeWarmCup(root: Parent) {
  const g = group(root, 0, -148, 86)
  cylinder(g, '#f6dfc3', 0, 0, 0, 20, 14, 40, 0.22, 24)
  cylinder(g, '#d98a5b', 0, -2, 0, 19.5, 17, 16, 0.18, 24)
  cylinder(g, '#fff9f2', 0, 22, 0, 21.5, 21.5, 6, 0.35, 24)
  ball(g, '#fff9f2', 0, 26, 0, 16, 4, 16, 0.3)
  bake(g)
  g.visible = false
  return g
}

function makeRiceBowlProp(root: Parent) {
  const g = group(root, 0, -82, 118)
  // Blue ceramic bowl + fluffy white rice mound (her iconic "去吃饭了Ayo" shield!)
  const bowlGeo = grid(32, 12, (u, v) => {
    const a = u * TAU
    const r = mix(24, 52, Math.pow(v, 0.65))
    const y = -28 + v * 36
    return [sin(a) * r, y, cos(a) * r]
  })
  mesh(g, bowlGeo, fade('#2a58c8', '#5c9dff', -28, 10), 0.58)
  ring(g, '#eaf6ff', 0, 8, 0, 52, 3.2, 0.65, true)
  cylinder(g, '#284bb0', 0, -31, 0, 24, 22, 7, 0.45, 24)
  // Fluffy rice dome
  ball(g, '#fffdf8', 0, 10, 0, 48, 22, 46, 0.12, 20)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU
    ball(g, '#fffef9', sin(a) * 24, 16, cos(a) * 22, 14, 10, 13, 0.1, 10)
  }
  bake(g)
  g.visible = false
  return g
}

function handTarget(pose: WhalePose, s: number, a: number, b: number): [number, number, number, number] {
  switch (pose) {
    case 'chinRest':
      return s === 1 ? [34, -64 + a * 2, 92, 25] : [-48, -112, 82, -20]
    case 'reachCatch':
      return s === 1 ? [58, -58 + b * 6, 122, 32] : [-58, -62 + a * 6, 122, -32]
    case 'holdCup':
      return [s * 24, -142 + a * 2, 86, s * 42]
    case 'walk':
      return [s * (78 + a * 12), -174 + 6 * b, 24 + s * 52 * a, -s * 125]
    case 'sitSwing':
      return [s * 68, -172, 28, -s * 85]
    case 'holdOwnHands':
      // Left hand gently clasping right hand right over her lap ("是左手牵右手")
      return s === -1 ? [-12, -158 + a * 1.5, 86, 56] : [14, -154 + a * 1.5, 92, -52]
    case 'typeFast':
      return [s * (34 + a * 10), -122 + (s > 0 ? a : -a) * 14, 104, s * 18]
    case 'hideBowl':
      return [s * 48, -88 + a * 3, 118, s * 46]
    case 'aloof':
      // Proud arms folded / tucked across waist while chin is tilted up!
      return s === 1 ? [-18, -138, 72, -82] : [22, -144, 68, 78]
    case 'wave':
      return s === 1 ? [112 + a * 14, -42 + b * 10, 74, -22 + a * 18] : [-80, -165, 36, 98]
    case 'hugBenyu':
      return [s * 40, -124 + a * 3, 102, s * 54]
    default:
      return [s * 86, -162 + a * 4, 42, -s * 106]
  }
}

export function makeWhale(scene: Parent) {
  const root = group(scene)
  const dress = makeMaidDress(root)
  const tail = makeWhaleTail(root)
  const head = group(root)
  const setFace = makeFace(head, WHALE_FACE)
  const { tuft, curls, deep, bright } = makeHairAndHeadband(head)
  const headphones = makeHeadphones(head)
  const cup = makeWarmCup(root)
  const riceBowl = makeRiceBowlProp(root)

  const sides = [-1, 1].map((s, idx) => ({
    s,
    arm: makeArm(root, s),
    leg: makeLeg(root, s),
    backHair: makeBackHair(root, s, deep, bright),
    curl: curls[idx],
  }))

  function pose(o: WhaleActing) {
    const {
      time: t,
      beat: b,
      pose: act = 'rest',
      eyes = 'soft',
      mouth = 'tiny',
      voice = 0,
      gazeX = 0,
      gazeY = 0,
      blush = 0,
      headTilt = 0,
      headYaw = 0,
      headPitch = 0,
      tailWag = 1,
      tailCurl = 0,
      ahogeBounce = 1,
    } = o

    const a = sin(b * PI)
    const c = cos(b * PI)

    headphones.visible = !!o.headphones
    cup.visible = !!o.cup || act === 'holdCup'
    riceBowl.visible = !!o.riceBowl || act === 'hideBowl'

    // Natural gentle anime blinking
    const blinking = (t + 0.3) % 4.1 > 3.96 || (t + 1.7) % 8.3 > 8.18
    const canBlink = !['sleep', 'smile', 'gasp'].includes(eyes)
    setFace(blinking && canBlink ? 'sleep' : eyes, mouth, voice, gazeX, gazeY, blush)

    head.rotation.set(rad(headPitch), rad(headYaw), rad(headTilt), 'ZXY')
    head.position.y = -4 + sin(t * 2.6) * 1.6 + (act === 'walk' ? Math.abs(a) * 3.5 : 0)
    dress.rotation.z = rad(1.6 * a)
    tuft.rotation.z = -0.1 * ahogeBounce * sin(t * 3.8) - head.rotation.z * 0.55

    // Expressive whale tail — wags with mood & curls gently toward someone she likes!
    tail.rotation.z = -0.04 + 0.16 * tailWag * sin(t * 3.4 + b * 0.5)
    tail.rotation.y = tailCurl

    // Subtle rice bowl peek bobbing
    if (riceBowl.visible) {
      riceBowl.position.y = -80 + sin(t * 5.2) * 3
    }

    for (const { s, arm, leg, backHair, curl } of sides) {
      backHair.rotation.z = (0.036 + 0.014 * s) * sin(2.8 * t + s) + 0.24 * head.rotation.z
      curl.rotation.z = 0.048 * sin(3.2 * t + s) - head.rotation.z * 0.26

      if (act === 'sitSwing' || act === 'holdOwnHands' || act === 'chinRest') {
        // Seated dangling cute legs
        leg.rotation.x = -1.18 + sin(t * 2.4 + s * 1.4) * (act === 'sitSwing' ? 0.18 : 0.04)
        leg.rotation.z = 0.06 * s
        leg.position.set(s * 28, -214, 16)
      } else {
        const walking = act === 'walk'
        leg.rotation.x = walking ? -0.32 * s * c : 0.04 * s
        leg.rotation.z = 0.06 * s + (walking ? 0.24 * a * s : 0.05 * a)
        leg.position.set(s * 28, -221 + (walking ? 12 * Math.max(0, s * c) : 0), 0)
      }

      const [hx, hy, hz, ang] = handTarget(act, s, a, c)
      const start = new Vector3(s * 48, -96, 5)
      const end = new Vector3(hx, hy, hz)
      const elbow = new Vector3(
        mix(start.x, end.x, 0.48) + s * (act === 'aloof' || act === 'holdOwnHands' ? 28 : 16),
        mix(start.y, end.y, 0.45) - 18,
        mix(start.z, end.z, 0.42) + 8
      )
      arm.hand.position.copy(end)
      arm.hand.rotation.set(-0.04 + 0.04 * a * s, 0.1 * s, rad(ang))
      bindBetween(arm.upper, start, elbow, 47)
      bindBetween(arm.lower, elbow, end, 56)
    }
  }

  return { root, pose }
}

export type WhaleRig = ReturnType<typeof makeWhale>
