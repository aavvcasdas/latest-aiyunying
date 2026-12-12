import {
  bake, ball, blend, cos, cushion, fade, gold, grid, group, mesh, milk, pearl, PI,
  sin, smooth, star, strand, tube, type Knot, type P3, type Paint, type Parent,
} from './clay'
import { ribbon } from './costume'

const deep: Paint = fade('#55c6ed', '#102864', -243, 22)
const blue: Paint = fade('#83dbf7', '#244184', -230, 0)
const fringe: Paint = (x, y, _z, _u, v) => {
  const h = y + x * x * .0027
  const dark = blend('#335dc6', '#152e71', smooth(h, 20, 134))
  const tip = blend(dark, '#6598fb', smooth(v, .63, 1))
  const stripe = Math.exp(-(((h - 69) / 10) ** 2)) * (.63 + .22 * sin(x * .39) + .15 * cos(x * .78))
  return blend(tip, '#afd9ff', stripe * .38)
}

function bang(p: Parent, path: Knot[], color = fringe) {
  const m = strand(p, color, path, .28, 24, 36)
  const pos = m.geometry.getAttribute('position')
  // Conform the fringe to the curvature of the brow and temples.
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i)
    const z = 6 + 96 * Math.sqrt(Math.max(.01, 1 - (x / 116) ** 2 - ((y - 12) / 119) ** 2))
    pos.setZ(i, pos.getZ(i) + z)
  }
  m.geometry.computeVertexNormals()
}

export function makeLocks(p: Parent) {
  const main = group(p)
  ball(main, fade('#132660', '#1e3a83', -70, 116), 0, 23, -27, 112, 100, 90, .28, 48)
  for (const s of [-1, 1]) {
    const side = group(main)
    side.scale.x = s
    bang(side, [[40, 98, -9, 5, 4], [66, 77, -12, 26, 16], [90, 34, -12, 23, 14], [98, -21, -10, 14, 11], [114, -49, -8, 0, 0]])
    bang(side, [[7, 110, -9, 13, 10], [47, 87, -5, 28, 14], [75, 42, -3, 25, 11], [85, -8, 1, 20, 10], [76, -37, 7, 10, 6], [55, -42, 6, 0, 0]])
    bang(side, [[0, 113, -4, 10, 5], [31, 95, 1, 26, 10], [47, 58, 2, 24, 10], [58, 23, 2, 13, 6], [72, 0, 3, 0, 0]])
    bang(side, [[42, 88, 4, 2, 1], [73, 42, 8, 3, 2], [80, -8, 12, 2, 2], [70, -37, 10, 0, 0]])
  }
  bang(main, [[-9, 110, 0, 12, 6], [-19, 85, 2, 21, 11], [-24, 50, 4, 17, 9], [-31, 19, 4, 9, 6], [-48, 4, 5, 0, 0]])
  bang(main, [[-1, 113, -1, 12, 8], [3, 93, 2, 23, 12], [10, 59, 3, 24, 11], [13, 21, 7, 13, 8], [7, 1, 5, 0, 0]])
  bang(main, [[-1, 112, 4, 10, 5], [-7, 88, 9, 20, 10], [-10, 54, 10, 22, 12], [-7, 23, 12, 17, 9], [5, 2, 12, 8, 5], [22, -5, 9, 0, 0]])
  bang(main, [[-15, 74, 19, .3, .2], [-17, 43, 21, 2.2, 2], [-12, 15, 22, 1.8, .8], [-3, 2, 20, 0, 0]])
  bake(main)
  return main
}

export function makeLongHair(p: Parent, side: number) {
  const g = group(p, 0, 0, -46)
  g.scale.x = side
  strand(g, deep, [[46, 51, -15, 43, 21], [53, -12, -42, 62, 27], [62, -87, -39, 61, 27], [83, -159, -26, 53, 24], [104, -209, -12, 34, 21], [87, -247, -3, 0, 0]])
  strand(g, blue, [[63, 56, -4, 20], [88, -26, 0, 28], [111, -84, 9, 27], [144, -130, 19, 21], [144, -169, 25, 17], [124, -198, 32, 10], [134, -219, 40, 1]])
  strand(g, deep, [[76, 40, 2, 21], [88, -3, 26, 21], [89, -62, 22, 22], [109, -108, 25, 23], [125, -161, 32, 17], [114, -202, 34, 12], [128, -234, 38, 7], [149, -228, 37, 0]])
  strand(g, blue, [[107, -54, 23, 3], [121, -86, 24, 9], [159, -119, 4, 7], [167, -151, 19, 6], [158, -168, 28, 0]])
  strand(g, blue, [[132, -125, 24, 2], [145, -171, 34, 9], [133, -201, 33, 8], [146, -215, 37, 5], [157, -198, 38, 0]])
  strand(g, deep, [[102, -8, -8, 4], [120, -56, -16, 7], [143, -83, -9, 5], [144, -106, 7, 0]])
  // A second row of narrow S-curves follows the three-view reference's long, split tips.
  strand(g, blue, [[89, -45, 30, 4], [125, -102, 38, 10], [139, -159, 43, 9], [122, -204, 47, 8], [147, -232, 46, 6], [166, -219, 43, .2]])
  strand(g, fade('#b0f0ff', '#2d5aab', -230, -30), [[84, -91, 47, 1], [113, -149, 52, 3.2], [110, -205, 53, 3], [126, -221, 54, .3]], .38, 9, 25)
  strand(g, blue, [[102, -116, -15, 3], [145, -145, -9, 8], [166, -190, -4, 6], [152, -220, 5, 4], [168, -213, 10, .1]])
  bake(g)
  return g
}

export function makeCurl(p: Parent, side: number) {
  const g = group(p)
  g.scale.x = side
  const ocean = fade('#60d3ff', '#22409b', -134, -32)
  strand(g, ocean, [[89, 12, 8, 13], [91, -35, 23, 19], [76, -68, 33, 18], [61, -88, 45, 13], [56, -110, 51, 10], [65, -125, 56, 6], [84, -124, 53, 0]])
  strand(g, ocean, [[94, -15, 35, 5], [82, -57, 47, 6], [60, -78, 49, 4], [50, -109, 53, 0]])
  bake(g)
  return g
}

export function makeCatEar(p: Parent, side: number) {
  const ear = group(p, side * 65, 79, -23)
  const half = group(ear)
  half.scale.x = side
  cushion(half, fade('#1a285e', '#3554a1', 10, 82), [[-48, 4], [-27, 34], [32, 85], [43, 86], [52, 58], [51, -11], [42, -22]], 18, 0, 0, 0, .31)
  cushion(half, '#141f53', [[-32, 2], [32, 70], [39, 63], [42, 7], [39, -7]], 11, 0, 0, 12, .23)
  cushion(half, fade('#ffbac7', '#f06e91', 10, 68), [[-21, 6], [27, 59], [33, 60], [35, 13], [33, -2]], 6, 0, 0, 20, .19)
  cushion(half, pearl, [[-19, -2], [-2, 15], [6, 13], [23, 29], [21, 10], [30, 14], [29, 0], [17, -13]], 6, 0, 0, 25, .07)
  bake(ear)
  return ear
}

export function makeHeadband(p: Parent) {
  const g = group(p)
  const arch = (t: number, r: number, z: number): P3 => [sin(t) * r, 10 + cos(t) * r, z]
  const path = (radius: number, z: number) => Array.from({ length: 28 }, (_, i) => arch((i / 27 - .5) * 2.72, radius, z))
  tube(g, '#132867', path(101, 74), 7.6, .24, false, 50)
  tube(g, pearl, path(103, 79), 4.5, .32, false, 50)
  tube(g, '#ffcaa7', path(105, 81), 1.2, .14, false, 50)
  const frill = grid(224, 12, (u, v) => {
    const a = (u - .5) * 2.72
    const k = u * PI * 30
    const l = (21.5 + 3 * cos(k)) * (1 - a * a * .115)
    const r = 104 + l * v
    return arch(a, r, 79 - 38 * v + 9 * sin(PI * v) + cos(k) * 5.2 * (.8 + v * .2))
  })
  mesh(g, frill, (_x, _y, _z, u, v) => blend('#c9c3ec', '#fffefe', smooth(v, 0, .42) * .42 + .42 + cos(u * PI * 30) * .17), .15)
  for (let i = -6; i <= 6; ++i) {
    ball(g, milk, ...arch(i * .181, 103, 83), 2.8, 2.8, 2.6, .39, 12)
  }
  for (const s of [-1, 1]) {
    const side = group(g)
    side.scale.x = s
    const fin = group(side, 96, 27, 4)
    cushion(fin, '#fcfaff', [[-5, 5], [15, 8], [37, -7], [73, -23], [82, -35], [68, -47], [59, -43], [49, -51], [39, -46], [28, -55], [13, -46], [-3, -33]], 8)
    cushion(fin, fade('#1c3177', '#324b97', -31, 12), [[-8, -24], [0, 11], [7, 15], [39, -9], [81, -24], [91, -32], [77, -40], [15, -38]], 11, 0, 0, 6, .32)
    strand(fin, '#829fe0', [[15, -20, 14, .1], [37, -30, 14, 1.3], [63, -34, 12, .1]], .2, 8, 15)
    ribbon(side, 105, 32, 85, 1.23, '#229cff').rotation.z = .28
    star(side, gold, 105, 32, 96, 5, 4, .5)
    tube(side, gold, [[108, 31, 84], [117, 13, 64], [121, -4, 54], [122, -21, 53]], 1.25)
    star(side, '#ffce4b', 122, -23, 53, 9).rotation.z = -.14
  }
  bake(g)
  return g
}

export function sprout(p: Parent) {
  const tuft = group(p, 0, 116, -5)
  strand(tuft, fade('#19347a', '#437fef', 0, 45), [[-9, -2, -2, 6], [19, 18, 2, 8], [13, 36, 6, 7], [-10, 40, 9, 6.2], [-26, 30, 9, 4], [-29, 15, 11, .1]])
  return tuft
}