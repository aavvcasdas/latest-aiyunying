import * as T from 'three'
import { HAN, INK, LATIN, PAPER, YELLOW, type Ctx, line, pawprint, rect, type } from './art'
import { riceBowl } from './benyu'
import { cast } from './cast'
import {
  bake, ball, box, cos, cushion, cylinder, fade, gold, grid, group, ink, mesh, navy,
  pearl, PI, rad, ring, seed, sheet, sin, star, strand, TAU, tube, type P2, type P3, type Parent,
} from './clay'
import { oval } from './face'

function label(g: Parent, x: number, y: number, z: number, w: number, h: number, paint: (c: Ctx) => void, curved = 0) {
  const paper = sheet(512, Math.round(512 * h / w))
  paper.ctx.scale(512 / w, 512 / w)
  paper.ctx.translate(w * .5, h * .5)
  const update = () => {
    paper.ctx.clearRect(-w * .5, -h * .5, w, h)
    paint(paper.ctx)
    paper.map.needsUpdate = true
  }
  update()
  const geometry = grid(curved ? 24 : 1, 1, (u, v) => [x + (u - .5) * w, y + (v - .5) * h, z - (u - .5) ** 2 * curved])
  mesh(g, geometry, '#ffffff', 0, ink(paper.map))
  return update
}

function phone(g: Parent, back: boolean) {
  box(g, '#ff878f', 0, 0, 0, 279, 534, 42, 21)
  box(g, '#fff4ef', 0, 0, 9, 274, 532, 48, 24)
  for (const y of [85, 138]) box(g, '#ffb8be', -140, y, 0, 7, 41, 10, 3)
  if (back) {
    box(g, '#ff92a7', 0, 0, 24, 271, 529, 48, 24)
    box(g, '#ffc7c3', -64, 194, 49, 90, 94, 20, 10)
    for (const y of [173, 214]) ball(g, navy, -73, y, 62, 17, 17, 6, .8)
    label(g, 0, 3, 49, 100, 100, c => pawprint(c, 0, 0, 46, 5, PAPER))
  } else {
    box(g, '#353366', 0, 0, 27, 257, 515, 38, 19)
    let received = 0
    const redraw = label(g, 0, 0, 47, 244, 502, c => {
      c.lineCap = 'round'
      const sky = c.createLinearGradient(50, -260, -20, 240)
      sky.addColorStop(0, '#756ce4')
      sky.addColorStop(.6, '#86e2eb')
      sky.addColorStop(1, '#fff4d5')
      rect(c, -122, -251, 244, 502, 20, sky)
      pawprint(c, 84, 174, 43, 21, '#ffffff85')
      pawprint(c, -77, 138, 29, -12, '#ffffff60')
      if (cast.whale.naturalWidth) c.drawImage(cast.whale, -43, 107, 86, 117)
      rect(c, -34, -242, 68, 14, 10, INK)
      for (let i = 0; i < 4; i++) rect(c, -102 + i * 5, -230 - i * 2, 3, i * 2 + 4, 1, PAPER)
      rect(c, 82, -236, 19, 10, 3, PAPER)
      type(c, '07:01', 0, -157, 61, PAPER, LATIN)
      for (let i = 0; i < received; i++) {
        const y = -68 + i * 69
        rect(c, -110, y - 30, 220, 61, 13, '#faf9ff')
        rect(c, -99, y - 18, 36, 36, 9, '#e1ecff')
        if (cast.benyu.naturalWidth) c.drawImage(cast.benyu, -99, y - 18, 36, 36)
        type(c, '总部', -39, y - 11, 10, '#6476af')
        type(c, '07:01', 80, y - 11, 10, '#848aa2', LATIN)
        c.textAlign = 'left'
        c.font = `17px ${HAN}`
        c.fillStyle = INK
        c.fillText(['叮咚！', '前往蓝星', '调查人类习性'][i], -50, y + 9)
      }
      line(c, -32, 240, 32, 240, INK, 4)
    })
    g.userData.notify = (n: number) => {
      if (received === n) return
      received = n
      redraw()
    }
  }
}

function bed(g: Parent) {
  box(g, '#af8ddd', 0, 0, 0, 998, 337, 180, 86)
  box(g, fade('#b48ae0', '#e3c6ff', -125, 162), 0, 16, 42, 978, 346, 228, 111)
  const cover = box(g, '#ffdfde', 0, 106, 59, 973, 160, 205, 70)
  cover.scale.z = 1.05
  box(g, '#f5dcff', 0, 88, 99, 938, 140, 167, 61)
  for (let i = 0; i < 13; i++) {
    const x = (i % 7 - 3) * 128, y = (i > 6 ? -98 : -13)
    star(g, i % 3 ? '#ffef9b' : pearl, x + (i > 6 ? 54 : 0), y, 158, i % 2 ? 22 : 14, i % 2 ? 5 : 4).rotation.z = .78 * i
  }
}

function tree(g: Parent) {
  const bark = '#ad5a47'
  strand(g, bark, [[0, -1267, 0, 134], [0, -444, 0, 106], [9, -254, 0, 89], [-8, 103, 0, 77], [20, 352, 0, 74]])
  for (const s of [-1, 1]) {
    strand(g, bark, [[0, -68, 0, 42], [s * 96, 73, 6, 35], [s * 182, 122, 8, 23], [s * 230, 329, 8, 25]])
    for (let i = 0; i < 3; ++i) {
      const y = i * 152 - 321
      tube(g, '#904734', [[s * 57, y, 69], [s * 52, y + 53, 74], [s * 56, y + 110, 66]], 5)
    }
  }
  ball(g, '#723433', 14, -160, 87, 24, 43, 4)
  ball(g, '#4b2f3b', 14, -163, 89, 17, 32, 3)
  for (let i = 0; i < 16; i++) {
    const x = (seed(i) - .5) * 645, y = 280 + 180 * seed(i + 845)
    ball(g, i % 3 === 0 ? '#6ad586' : '#41be79', x, y, i * 5, 190, 142, 90, .18, 16)
    if (i % 3 === 1) ball(g, '#ff9960', x, y - 86, 173, 28)
  }
}

function noodles(g: Parent) {
  cylinder(g, '#f34b42', 0, -3, 0, 77, 60, 135)
  ring(g, '#fff8ce', 0, 65, 0, 76, 7, .21, true)
  ring(g, '#ffbe65', 0, -66, 0, 60, 4, .24, true)
  cylinder(g, '#dc7735', 0, 61, 0, 73, 73, 2)
  label(g, 0, 0, 77, 109, 72, c => {
    oval(c, 0, 0, 51, 34, '#fff0ad')
    type(c, '面', 0, -2, 51, '#cd342e')
  }, 73)
  for (let i = 0; i < 10; i++) {
    const path: P3[] = []
    for (let j = 0; j <= 12; j++) path.push([sin(j * 2.1 + i) * 7 + i * 7 - 23, 66 + j * 7, (i % 5) * 7])
    tube(g, '#ffca46', path, 3.6, .25, false, 27)
  }
  for (const s of [-1, 1]) {
    tube(g, '#fbe1a8', [[-36, 146, s * 17 + 14], [49, 157, s * 18 + 20], [136, 170, s * 20 + 30]], 5)
  }
}

function snack(g: Parent, cat: boolean) {
  if (cat) {
    box(g, '#ffd4a3', 0, 0, 0, 61, 216, 29, 14)
    box(g, '#ff745d', 0, -61, 0, 61, 85, 31, 11)
    label(g, 0, 28, 16, 48, 112, c => {
      pawprint(c, 0, -35, 19, -10, '#fa675c')
      type(c, '猫', 0, 2, 32, INK)
      type(c, '条', 0, 38, 32, INK)
    })
    for (const d of [-1, 1]) for (let j = 0; j < 9; j++) box(g, '#f27462', j * 7 - 28, 110 * d, 0, 6, 20, 7, 1)
  } else {
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 18, y = 60 + seed(i) * 38
      box(g, i % 2 ? '#f05e2d' : '#f88026', x, y, 0, 17, 98, 18, 6).rotation.z = -x * .005
      for (let j = 0; j < 6; ++j) ball(g, '#ffda62', x + seed(j * i + 1) * 8, y - 21 + 12 * j, 11, 1.9, 3, 1.4)
    }
    box(g, '#fff6cd', 0, -26, 0, 118, 152, 61, 17)
    box(g, '#ff483e', 0, -26, 2, 117, 105, 60, 18)
    label(g, 0, -26, 33, 88, 90, c => type(c, '辣', 0, -2, 71, YELLOW))
    for (let i = 0; i < 14; i++) box(g, '#ff8c26', 8 * i - 52, -102, 3, 8, 11, 18, 1)
  }
}

function cable(g: Parent) {
  for (let i = 0; i < 4; i++) {
    ring(g, '#fff4df', sin(i) * 10, cos(i) * 7, i * 8, 77 - 4 * i, 7.2, .25).rotation.x = i * .13
  }
  tube(g, '#fff4df', [[-70, -32, 0], [-46, -74, -4], [29, -58, 37], [93, -87, 52]], 7)
  tube(g, '#fff4df', [[70, -1, 8], [63, 51, 9], [0, 87, 36], [-39, 116, 30]], 7)
  for (const d of [1, -1]) {
    const plug = group(g, d < 0 ? 99 : -44, d < 0 ? -99 : 119, d < 0 ? 50 : 32)
    plug.rotation.z = d < 0 ? -2.42 : .68
    box(plug, '#eee6ff', 0, 0, 0, 42, 51, 23, 7)
    box(plug, '#9ea3bd', 0, 36, 0, 32, 24, 14, 2)
    for (const i of [-1, 1]) box(plug, navy, 7 * i, 39, 8, 5, 6, 2)
  }
}

function can(g: Parent) {
  cylinder(g, '#ff6958', 0, 0, 0, 92, 92, 89)
  for (const s of [-1, 1]) ring(g, gold, 0, 41 * s, 0, 91, 6, .59, true)
  cylinder(g, '#ffd479', 0, 44, 0, 90, 90, 4)
  ring(g, '#e39831', 0, 47, 0, 73, 2, .68, true)
  ring(g, '#fff5cf', 0, 50, -27, 23, 6, .76, true).scale.x = .6
  label(g, 0, 0, 94, 112, 70, c => {
    oval(c, 0, 0, 53, 31, PAPER)
    pawprint(c, 0, -1, 26, 9, '#fc6359')
  }, 75)
}

function yarn(g: Parent) {
  ball(g, '#e83960', 0, 0, 0, 82, 82, 82, .06, 32)
  for (let side = 0; side < 3; ++side) {
    const bundle = group(g)
    bundle.rotation.set(.25 + side * .65, .74 * side, -.5 + 1.57 * side)
    for (let i = -4; i <= 4; i++) {
      const radius = Math.sqrt((81 + side * 3) ** 2 - (i * 11) ** 2)
      ring(bundle, i % 2 ? '#ff6181' : '#ff728c', 0, 0, 11 * i, radius, 6.25, .09)
    }
  }
  tube(g, '#ff5e79', [[-4, -78, 0], [36, -82, 33], [78, -65, 38], [105, -73, 49], [128, -67, 47]], 5)
}

function globe(g: Parent) {
  const ocean = fade('#285dd5', '#3bd9ff', -160, 151)
  ball(g, ocean, 0, 0, 0, 160, 160, 160, .14, 64)
  const land = (outline: P2[]) => {
    const border = new T.CatmullRomCurve3(outline.map(([x, y]) => new T.Vector3(x, y)), true)
    const center = new T.Vector3()
    for (const pt of border.points) center.add(pt)
    center.divideScalar(border.points.length)
    mesh(g, grid(72, 18, (u, v) => {
      const pt = border.getPoint(u).lerp(center, v)
      const a = rad(pt.x), b = rad(pt.y), r = 162 + sin(v * PI) * 1.6
      return [r * sin(a) * cos(b), r * sin(b), r * cos(a) * cos(b)]
    }), fade('#49ce86', '#cff270', -42, 44), .14)
  }
  land([[-5, 30], [4, 24], [14, 35], [34, 29], [40, 13], [30, 3], [30, -16], [11, -32], [3, -11], [-16, 7]])
  land([[-7, 38], [-9, 54], [15, 58], [20, 70], [61, 67], [88, 78], [125, 66], [152, 60], [138, 44], [103, 35], [91, 10], [73, 23], [65, 6], [44, 27], [35, 32], [24, 34], [10, 44]])
  land([[-165, 65], [-139, 71], [-94, 70], [-77, 58], [-60, 49], [-82, 27], [-82, 9], [-103, 21], [-121, 39], [-131, 50]])
  land([[-79, 10], [-55, 6], [-34, -8], [-52, -36], [-70, -56], [-74, -26], [-82, -9]])
  land([[111, -18], [127, -11], [147, -13], [153, -26], [145, -40], [117, -32]])
  for (let i = 0; i < 11; i++) {
    const cloud = group(g)
    cloud.rotation.set((seed(10 * i) - .5) * 2.1, i * 2.4, .04)
    ball(cloud, pearl, 0, 0, 166, 23, 6, 6)
    ball(cloud, pearl, 4, 4, 167, 10, 8, 6)
  }
}

function ufo(g: Parent) {
  ball(g, fade('#5c4698', '#cccaff', -51, 26), 0, 0, 0, 218, 46, 199, .57, 40)
  ball(g, fade('#2b369b', '#4de9f1', 20, 93), 0, 22, 0, 116, 88, 116, .63, 42)
  ring(g, '#ffb650', 0, 31, 0, 116, 7, .44, true)
  ring(g, '#9cfaff', 0, -4, 0, 211, 7, -.1, true)
  cylinder(g, '#3d3580', 0, -43, 0, 119, 93, 32)
  ball(g, '#bcfff7', 0, -60, 0, 92, 13, 92, -.1)
  for (let i = 0; i < 20; ++i) {
    const a = i / 20 * TAU
    ball(g, i % 2 ? '#ffef8a' : '#ff9eae', 195 * sin(a), 18, 183 * cos(a), 11, 9, 11, .56)
  }
  cylinder(g, gold, 0, 126, 0, 2.5, 2.5, 36)
  star(g, '#ffda51', 0, 149, 0, 23)
}

function lightbulb(g: Parent) {
  ball(g, '#fff569', 0, 11, 0, 66, 71, 66, .74)
  cylinder(g, gold, 0, -49, 0, 38, 29, 45)
  for (let i = 0; i < 3; ++i) ring(g, i % 2 ? '#6f7daa' : '#47518a', 0, -72 - i * 10, 0, 23 - i * 2, 8, .42, true)
  tube(g, '#ffc043', [[-11, -50, 53], [-23, 15, 62], [0, -4, 68], [23, 15, 62], [11, -50, 53]], 4)
  ball(g, pearl, -32, 41, 52, 10, 17, 5, .3).rotation.z = -.53
}

function mug(g: Parent) {
  ring(g, '#ff8a83', 69, 8, 0, 33, 13, .21)
  cylinder(g, '#ff8a83', 0, 0, 0, 71, 66, 134, .3)
  ball(g, '#ff777a', 0, -64, 0, 66, 11, 66, .36)
  cylinder(g, '#824039', 0, 65, 0, 70, 70, 4)
  ring(g, '#ffecc4', 0, 67, 0, 70, 5, .26, true)
  label(g, 0, 0, 73, 67, 68, c => pawprint(c, 0, 0, 32, -15, PAPER), 29)
}

function counter(g: Parent) {
  box(g, '#b76752', 0, -12, 0, 592, 142, 24, 9)
  box(g, '#ffd68b', 0, 65, 0, 616, 36, 55, 16)
  for (const dx of [-254, 254]) ball(g, '#ea8f68', dx, 13, 15, 11, 11, 6)
}

function gift(g: Parent) {
  cushion(g, '#ff7399', [[0, -66], [-53, -17], [-72, 26], [-50, 58], [-18, 55], [0, 39], [18, 55], [50, 58], [72, 26], [53, -17]], 31, 0, 0, 0, .66)
}

const makers = {
  phone: (g: Parent) => phone(g, false), case: (g: Parent) => phone(g, true),
  tree, bed, noodles, cable, can, yarn, globe, ufo, lightbulb, mug, gift, counter,
  spicy: (g: Parent) => snack(g, false), stick: (g: Parent) => snack(g, true),
  bowl: (g: Parent) => riceBowl(g, 2.8),
}
export type Prop = keyof typeof makers

export function propRoom(scene: T.Scene) {
  const pool = new Map<Prop, T.Group>()
  return {
    hideAll() { pool.forEach(g => { g.visible = false }) },
    get(name: Prop) {
      if (!pool.has(name)) {
        const g = group(scene)
        makers[name](g)
        bake(g)
        pool.set(name, g)
      }
      return pool.get(name)!
    },
  }
}