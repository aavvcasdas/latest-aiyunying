import { Texture } from 'three'
import { cast } from './cast'
import {
  PI, TAU, bake, ball, blend, cos, cushion, fade, gold, grid, group, indigo, ink,
  mesh, milk, navy, pearl, ring, sin, skin, smooth, star, strand, tube, type Parent, type P3,
} from './clay'

export function ribbon(parent: Parent, x: number, y: number, z: number, size: number, color: string, gem = false) {
  const g = group(parent, x, y, z)
  g.scale.setScalar(size)
  for (const s of [-1, 1]) {
    const half = group(g)
    half.scale.x = s
    cushion(half, color, [[1, 3], [15, 10], [20, 9], [21, 1], [18, -9], [12, -9], [1, -3]], 4.9, 0, 0, 0, .37)
    strand(half, '#151f68', [[3, 1, 3, .1], [9, 1.4, 4.5, 1.2], [13, 2.4, 4.8, .1]], .04, 8, 10)
    if (gem) {
      cushion(half, color, [[1, -2], [8, -3], [16, -21], [10, -19], [6, -23]], 2, 0, 0, -1)
      star(half, '#ffe388', 10, -15.5, 1.6, 2.4, 4, .34)
    }
  }
  ball(g, gem ? gold : color, 0, 0, 4, 5.6, 6.6, 5, .45)
  if (gem) {
    ball(g, fade('#32dbff', '#10348e', -4, 4), 0, .1, 7, 4.2, 5.2, 2.8, .94)
    ball(g, pearl, -1.5, 2.1, 9.45, 1, 1.35, .65)
  }
  return g
}

function lace(p: Parent, y: number, r: number, height: number, flare: number, repeats: number, depth = 1) {
  const skirt = grid(repeats * 8, 6, (u, v) => {
    const a = u * TAU, d = a * repeats
    const w = (r + flare * v) * (1 + sin(d) * .046 * (.33 + v))
    return [sin(a) * w, y - v * height * (.94 - .1 * cos(d)) - height * sin(PI * v) * .14, depth * cos(a) * w]
  })
  return mesh(p, skirt, fade('#fffdfb', '#cbc5f1', y - height * .7, y), .16)
}

export function tailFlukes(p: Parent, color: string, size: number) {
  const fin = group(p)
  fin.scale.setScalar(size)
  for (const s of [-1, 1]) {
    const lobe = group(fin)
    lobe.scale.x = s
    cushion(lobe, color, [[0, 0], [-1, 13], [6, 30], [29, 45], [33, 49], [36, 21], [24, 6]], 11, 0, 0, 0, .38)
    strand(lobe, '#679aff', [[9, 24, 8, .1], [15, 32, 9.6, 1.8], [24, 39, 6, .1]], .5)
  }
  return fin
}

export function whaleTail(parent: Parent) {
  const g = group(parent, 25, -177, -92)
  strand(g, fade('#8c96e0', '#253f9a', -85, 0), [
    [-8, -8, 0, 37], [55, -65, 1, 39], [116, -70, 1, 35], [162, -48, 0, 24], [173, -3, 0, 16],
  ])
  const underside = group(g, 60, -48, 23)
  underside.rotation.z = -.12
  ball(underside, fade('#94aff1', '#5868bc', -40, 30), 35, -8, 0, 86, 15, 9, .22)
  const lobes = tailFlukes(g, '#2c4698', 1.37)
  lobes.position.set(173, -11, 0)
  lobes.rotation.z = -.38
  bake(g)
  return g
}

export function makeFrock(p: Parent) {
  const dress = group(p)
  ball(dress, indigo, 0, -119, 0, 50, 64, 37)
  ball(dress, milk, 0, -111, 5, 43, 46, 38)
  for (const s of [-1, 1]) {
    const g = group(dress)
    g.scale.x = s
    tube(g, pearl, [[31, -78, 22], [33, -112, 31], [27, -143, 27]], 6)
    for (let i = 0; i < 7; i++) ball(g, milk, 39 - i * .7, -82 - i * 9, 21, 7, 9, 5, .2, 12)
    for (const x of [9, 17, 24]) {
      tube(g, '#e3def7', [[x, -105, 44 - x * .33], [x, -123, 43 - x * .36], [x - 2, -147, 34 - x * .33]], 1, .2, false, 8)
    }
  }
  for (let j = 0; j < 3; j++) ball(dress, navy, 0, -117 - j * 10, 42 - j * 2, 2.8, 2.8, 2.7, .6, 14)
  ball(dress, skin, 0, -72, 0, 19, 26, 18)
  ring(dress, pearl, 0, -80, 0, 27, 6, .22, true)
  ribbon(dress, 0, -91, 47, 1.3, '#1d306c', true)

  const skirtR = (v: number) => 38 + 78 * Math.pow(Math.max(0, v), .77)
  const apron = (a: number, v: number, offset = 0): P3 => {
    const r = skirtR(v) + offset + 2.1 * sin(a * 17) * v
    return [r * sin(a), -147 - 84 * v + v * (8 * (1 - cos(a)) + v * sin(a * 10)), r * cos(a) * .68 + 10]
  }
  mesh(dress, grid(128, 24, (u, v) => apron(TAU * u, v)), fade('#26397d', '#152554', -228, -144), .29)
  lace(dress, -224, 100, 24, 18, 30, .76)
  lace(dress, -229, 92, 27, 13, 26, .75)
  for (const v of [.935, .963]) {
    mesh(dress, grid(100, 1, (u, k) => apron(TAU * u, v + k * .011, .78)), gold, .6)
  }
  for (let i = -10; i < 11; i++) {
    const a = i * .17
    const [x, y, z] = apron(a, .865, 1.3)
    star(dress, '#ffdd7e', x, y, z, i % 2 ? 2.4 : 4.3, 4, .25).rotation.y = a
  }
  for (const s of [-1, 1]) {
    ribbon(dress, 74 * s, -208, 57, .58, '#ffbe61', true).rotation.z = -.2 * s
  }

  const apronPoint = (u: number, v: number, off = 0): P3 => {
    const a = (u - .5) * (1.84 - v * .65)
    return apron(a, v * (.85 - .16 * Math.pow(2 * u - 1, 4)), 5 + off)
  }
  mesh(dress, grid(40, 26, apronPoint), milk, .15)
  for (let i = 0; i < 16; i++) {
    const [x, y, z] = apronPoint(i / 15, 1, 0)
    ball(dress, pearl, x, y, z, 6.7, 5.4, 4, .1, 12)
  }
  for (let i = 0; i < 7; i++) for (let j = 0; j <= 1; ++j) {
    const [x, y, z] = apronPoint(j, i / 7)
    ball(dress, pearl, x, y, z, 5.2, 7, 5.1, .12, 12)
  }
  // The printed whale is the embroidery cropped from the branch's actual cutout.
  if (cast.apron.naturalWidth) {
    const badge = new Texture(cast.apron)
    badge.needsUpdate = true
    mesh(dress, grid(20, 16, (u, v) => apronPoint(.5 + (u - .5) * .37, .81 - v * .43, 1)), '#ffffff', .1, ink(badge, false))
  }
  const belt = ring(dress, navy, 0, -148, 2, 42.8, 7.9, .2, true)
  belt.scale.y = .83
  for (const s of [-1, 1]) ball(dress, gold, 22 * s, -147, 40, 3, 3, 2, .6, 14)
  bake(dress)
  return dress
}

export function makeLeg(parent: Parent, s: number) {
  const leg = group(parent, s * 28, -221, 0)
  ball(leg, fade(skin, '#ec997c', -50, 10), 0, -29, 0, 17, 39, 17)
  ball(leg, pearl, 0, -73, 0, 16.4, 30, 16.6)
  lace(leg, -52, 17, 10, 4, 10)
  ring(leg, pearl, 0, -53, 0, 15, 2.6, .1, true)
  ball(leg, navy, 0, -92, 6, 21, 17, 30, .52)
  ball(leg, '#111744', 0, -101, 6, 22, 9, 31, .22)
  ball(leg, milk, 0, -81, 11, 15, 10, 14)
  ring(leg, indigo, 0, -78, 5, 17, 3, .35, true)
  ribbon(leg, s * 11, -83, 26, .36, '#ffbe61')
  bake(leg)
  return leg
}

export function makeArm(parent: Parent, side: number) {
  const upper = group(parent), lower = group(parent)
  ball(upper, indigo, 0, -20, 0, 26, 32, 26)
  ball(upper, navy, 0, -42, 0, 18.7, 21, 18.7)
  ring(upper, '#344d91', 0, -37, 0, 19.5, 3, .28, true)
  ball(lower, indigo, 0, -23, 0, 19, 34, 19)
  ball(lower, '#192c68', 0, -37, 0, 24, 22, 24)
  ring(lower, gold, 0, -39, 0, 23.6, 1.2, .46, true)
  for (let i = 0; i < 9; i++) {
    const a = i * TAU / 9
    star(lower, '#ffdb6d', sin(a) * 23.5, -37, cos(a) * 23.5, 4.1, 4, .26).rotation.y = a
  }
  lace(lower, -44, 21, 12, 5, 12)
  bake(upper)
  bake(lower)
  const hand = group(parent)
  const paw = group(hand)
  const fur = fade('#e5defa', '#fffdfa', -24, -5)
  const pink = fade('#ff7693', '#ffadb6', -7, 4)
  ball(paw, fur, 0, 3, 0, 32, 28, 21, .24)
  for (let i = 0; i < 3; i++) {
    const a = (i - 1) * .8
    const x = sin(a) * 31, y = cos(a) * 26 + 3
    ball(paw, fur, x, y, 1, 13.1, 15.7, 14, .22).rotation.z = -a * .75
    ball(paw, pink, x, y + 3, 14, 6.6, 8, 4, .34).rotation.z = -a * .75
  }
  cushion(paw, pink, [[0, 11], [9, 6], [16, -6], [12, -11], [0, -10], [-12, -11], [-16, -6], [-9, 6]], 5.8, 0, -1, 20, .38)
  const plain = group(hand)
  ball(plain, skin, 0, 1, 0, 15, 17, 14, .08)
  ball(plain, skin, -side * 11, 6, 7, 7, 10, 7, .08).rotation.z = .53 * side
  for (let i = 0; i < 3; ++i) ball(plain, skin, i * 7 - 7, 10, 5, 5, 7.8 - i, 7, .08, 14)
  const pointer = group(hand)
  ball(pointer, skin, 0, 22, 0, 6.1, 20, 6.2, .11)
  bake(plain)
  bake(paw)
  return { upper, lower, hand, paw, plain, pointer }
}

export function makeShades(p: Parent, size = 1) {
  const g = group(p)
  g.scale.setScalar(size)
  for (const s of [-1, 1]) {
    const lens = group(g, 38 * s, 0, 0)
    lens.rotation.y = .28 * s
    ring(lens, '#141630', 0, 0, 0, 27.5, 3, .33)
    ball(lens, fade('#523f79', '#11152c', -29, 14), 0, 0, 0, 27, 27, 6, .32)
    for (let i = 0; i < 2; ++i) {
      ball(lens, '#97cfed', -9 + i * 8, 4, 6, i ? 1.4 : 3.2, 15, 1, .43).rotation.z = -.36
    }
  }
  tube(g, '#151735', [[-13, 0, 5], [0, 4, 9], [13, 0, 5]], 3)
  bake(g)
  return g
}

export function makeHat(p: Parent, size = 1) {
  const hat = group(p)
  hat.scale.setScalar(size)
  ball(hat, '#29204e', 0, 0, 0, 57, 8, 47)
  mesh(hat, grid(48, 12, (u, v) => {
    const r = 37 + 3 * smooth(v)
    return [sin(u * TAU) * r, 60 * v, cos(u * TAU) * r]
  }), (_, y) => y > 20 || y < 6 ? '#27234c' : blend(gold, '#ff5c58', .65))
  ball(hat, '#2f3165', 0, 60, 0, 40, 6, 40)
  star(hat, gold, 15, 14, 35, 12)
  bake(hat)
  return hat
}