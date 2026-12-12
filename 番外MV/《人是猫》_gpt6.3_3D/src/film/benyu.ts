import {
  bake, ball, blend, cos, cylinder, fade, gold, grid, group, mesh, milk, navy, PI, rad, ring, seed, sin,
  smooth, strand, TAU, tube, type P3, type Parent,
} from './clay'
import { makeHat, tailFlukes } from './costume'

export type FishMood = 'neutral' | 'smile' | 'shock' | 'flat' | 'sleep' | 'sad' | 'grit'
const finBlue = '#2c43bf'
const belly = '#ebf2ff'
const dark = '#101a4d'

export function riceBowl(parent: Parent, size = 1) {
  const bowl = group(parent)
  bowl.scale.setScalar(size)
  const dish = grid(48, 22, (u, v) => {
    const h = v * PI * .44 + .18
    return [31 * sin(h) * sin(TAU * u), -30 * cos(h), 31 * sin(h) * cos(TAU * u)]
  })
  mesh(bowl, dish, fade('#182d98', '#5078fe', -31, 1), .51)
  ring(bowl, '#243cc3', 0, 0, 0, 30, 2.3, .48, true)
  cylinder(bowl, '#b8dcff', 0, -29, 0, 13, 15, 5)
  ball(bowl, milk, 0, 0, 0, 28, 17, 27, .11)
  for (let i = 0; i < 65; i++) {
    const v = seed(i), a = seed(i + 516) * TAU
    ball(bowl, i % 3 ? '#fffdee' : '#fff5d8', 25 * cos(v) * sin(a), 16 * sin(v), 25 * cos(v) * cos(a), 4.8, 2.8, 3.3, .1, 10).rotation.z = i * 324
  }
  bake(bowl)
  return bowl
}

// The positive-X view follows the flipped 2D rig in 人物/代码/笨鱼/benyu.ts.
// Each transverse slice narrows towards the tail, preserving her asymmetric profile.
function section(x: number) {
  const s = x / 100
  const r = Math.sqrt(Math.max(0, 1 - s * s)) * (1 + s * .17)
  return { mid: 3 - 8 * s + 3 * s * s, h: r * 61, d: r * 64 }
}
function surface(x: number, y: number) {
  const { mid, h, d } = section(x)
  return d * Math.sqrt(Math.max(.01, 1 - ((y - mid) / h) ** 2))
}

export function makeBenyu(scene: Parent) {
  const root = group(scene), fish = group(root)
  const tail = group(fish, -82, 9, -6)
  const body = group(fish)
  const geometry = grid(64, 56, (u, v) => {
    const x = -99.995 * cos(PI * v)
    const { mid, h, d } = section(x)
    return [x, mid + h * cos(u * TAU), d * sin(u * TAU)]
  })
  mesh(body, geometry, (_x, y) => blend('#263ac4', '#769aff', smooth(y, -50, 64)), .37)
  const underside = grid(32, 42, (u, v) => {
    const x = v * 173 - 79, { mid, h, d } = section(x)
    const low = Math.min(.996, (28 + mid + .0011 * (x - 23) ** 2) / h)
    const angle = PI + Math.acos(low) * (2 * u - 1)
    return [x, mid + (h + .8) * cos(angle), (d + .8) * sin(angle)]
  })
  mesh(body, underside, belly, .14)
  for (let i = 0; i < 3; i++) {
    const ribs: P3[] = []
    for (let j = -3; j < 4; j++) {
      const x = 15 + j * (13 - i * 2.5), y = -36 - i * 5 - 2 * sin((j + 2) * .43)
      ribs.push([x, y, surface(x, y) + 1.2])
    }
    tube(body, '#b0c3f2', ribs, .94, .1, false, 12)
  }
  ball(body, '#ffa7c1', 48, -6, surface(48, -6), 10.2, 5.45, 2, .11).rotation.y = .36
  ball(body, '#ffced5', 44, -4, surface(44, -4) + 2, 2.65, 1.2, .8, .1)
  strand(body, '#a5caff', [[-42, 53, 13, .1], [-25, 59, 16, 2.55], [-9, 61, 19, .1]], .31)
  bake(body)
  strand(tail, finBlue, [[5, 2, 0, 21, 22], [-14, 13, 0, 16, 18], [-28, 35, 0, 11, 12], [-31, 63, 0, 8, 9]])
  const lobes = tailFlukes(tail, finBlue, .76)
  lobes.position.set(-30, 57, 0)
  lobes.rotation.z = .18
  bake(tail)
  const eye = group(fish, 62, 14, surface(62, 14))
  eye.rotation.y = .3
  ball(eye, dark, 0, 0, 0, 8.6, 10.7, 4.4, .1)
  ball(eye, '#ffffff', 2.25, 4, 4, 2.85, 2.89, 1.15, -.1)
  ball(eye, '#cfe7ff', -2.16, -5.1, 4.1, 1.48, 1.45, .74, -.1)
  tube(eye, dark, [[-5, 6, 1], [-9, 9, 0], [-14, 12, -1]], 1.4, .12)
  bake(eye)
  const shut = group(fish, 62, 14, surface(62, 14) + 2)
  shut.rotation.y = .33
  tube(shut, dark, [[-8, -2, 0], [-3, 3, 0], [3, 3, 0], [8, -2, 0]], 2.2, .02)
  tube(shut, dark, [[-6, -1, 0], [-10, -1, 0], [-14, 1, 0]], 1.5, .04)
  bake(shut)
  const eyebrow = group(fish, 64, 29, surface(64, 29) + 2)
  ball(eyebrow, navy, 0, 0, 0, 9, 1.7, 2, .02)
  const grin = group(fish, 82, -9, surface(82, -9) + 2)
  grin.rotation.y = .51
  tube(grin, dark, [[-8, 3, .5], [-4, -2, 0], [2, -3, -.5], [7, 1, -1]], 1.9, .06)
  const mouth = group(fish, 82, -10, surface(82, -10) + 2)
  mouth.rotation.y = .55
  ball(mouth, '#351d54', 0, 0, 0, 7.4, 7.5, 2.5, .02)
  ball(mouth, '#ff8c9b', 0, -3, 2, 5.6, 3.5, 1.6, .05)
  const bowl = riceBowl(fish, .96)
  bowl.position.set(63, -35, 58)
  const flipper = group(fish)
  ball(flipper, fade('#1d31aa', '#405ef8', -11, 11), 8, -3, 0, 29, 11, 8, .19)
  const hat = makeHat(fish, .66)
  hat.position.set(30, 61, 2)
  hat.rotation.z = -.11
  const glasses = group(fish, 61, 14, 54)
  glasses.rotation.y = .46
  ring(glasses, gold, 0, 0, 1, 18, 2.4)
  tube(glasses, gold, [[-13, -14, 0], [-19, -35, -8], [-11, -51, 2]], .93)
  bake(glasses)
  function pose(t: number, mood: FishMood = 'neutral', rice = false, noble = false, open = 0) {
    tail.rotation.z = .08 + .245 * sin(t * 5.4)
    tail.rotation.y = sin(t * 4.2) * .26
    bowl.visible = rice
    bowl.rotation.set(.2, 0, sin(t * 5) * .062)
    flipper.position.set(rice ? 23 : 4, -29, rice ? 75 : 54)
    flipper.rotation.z = rice ? -.28 : .5 + .46 * sin(t * 5.4)
    hat.visible = glasses.visible = noble
    eye.visible = !['smile', 'sleep', 'flat'].includes(mood) && t % 3.28 < 3.14
    eye.scale.setScalar(mood === 'shock' ? 1.28 : 1)
    shut.visible = !eye.visible
    shut.scale.y = mood === 'smile' ? 1 : mood === 'flat' ? .31 : -1
    eyebrow.visible = mood === 'grit' || mood === 'sad' || mood === 'shock'
    eyebrow.rotation.z = rad(mood === 'grit' ? -23 : 23)
    mouth.visible = mood === 'shock' || open > .28
    mouth.scale.y = mood === 'shock' ? 1.2 : .36 + open * .68
    grin.visible = !mouth.visible
    grin.scale.y = mood === 'sad' ? -1 : mood === 'flat' ? .3 : 1
  }
  return { root, pose }
}
export type Benyu = ReturnType<typeof makeBenyu>