import { at, box, dot, lettering, line, navy, oval, paw, shape, star, wash, white, type Pen } from './ink'
import { rng } from './benyu'

export function rice(c: Pen, x: number, y: number, s: number, a = 0) {
  at(c, x, y, a, s, () => {
    const seed = rng(5)
    box(c, -41, 56, 82, 16, 5, '#253e9a', navy, 5)
    shape(c, 'M-103 -28 Q-97 67 0 67 Q97 67 103 -28Z', wash(c, '#537fff', '#4159c9', -20, 64), navy, 6)
    oval(c, 0, -28, 103, 23, '#2d46ac', 0, navy, 4)
    oval(c, 0, -35, 91, 43, white)
    for (let i = 0; i < 13; i++) dot(c, i * 12.5 - 75, -39 - Math.sin(i * Math.PI / 12) * 34, 12 + seed() * 7, white)
    for (let i = 0; i < 28; i++) oval(c, -65 + seed() * 130, -60 + 41 * seed(), 4, 2, '#e1dfeb', seed() * 3.1)
    line(c, 'M-102 -27 Q-60 14 0 12 Q60 14 102 -27', '#a5cbff', 6)
    line(c, 'M-82 2 Q-74 19 -57 28', '#d1e5ff', 6)
    paw(c, 0, 36, 32, white, 0.12)
  })
}

export function magnifier(c: Pen, x: number, y: number, s: number, turn: number) {
  at(c, x, y, turn, s, () => {
    box(c, -21, 88, 42, 154, 15, '#ef7353', navy, 7)
    box(c, -23, 95, 46, 27, 4, '#fecd67', navy, 5)
    oval(c, 0, 0, 104, 104, '#6ae9f864', 0, navy, 24)
    oval(c, 0, 0, 105, 105, 'transparent', 0, '#91cde0', 8)
    line(c, 'M-69 -27 Q-52 -70 -6 -75 M-73 -5 L-74 5', white, 11)
  })
}

export function shades(c: Pen, x: number, y: number, scale: number, rotation: number) {
  at(c, x, y, rotation - 0.112, scale, () => {
    line(c, 'M-145 -25 Q0 -15 145 -25', '#16152b', 13)
    for (const sign of [-1, 1]) at(c, 68 * sign, 0, 0, 1, () => {
      shape(c, 'M-56 -28 Q-12 -41 56 -28 Q59 54 0 52 Q-56 56 -56 -28Z', '#26253c', '#16152b', 8)
      shape(c, 'M-42 14 L-10 -24 H15 L-26 26 Z M-13 37 L36 -22 H46 L-2 37Z', '#565b7b')
    })
    star(c, 112, -30, 23, '#fff18d')
  })
}

export function yarn(c: Pen, x: number, y: number, s: number, a = 0, thread = false) {
  at(c, x, y, a, s, () => {
    if (thread) line(c, 'M-22 80 C61 158 151 75 184 109', '#e05774', 11)
    oval(c, 0, 0, 105, 105, '#ff7491', 0, '#ae335e', 6)
    c.save()
    c.clip()
    for (let j = -5; j < 7; j++) {
      at(c, j * 17, 0, 0.59, 1, () => line(c, 'M0 -130 Q85 -19 1 108', '#ffadc0', 7))
    }
    shape(c, 'M-138 28 Q-77 -92 125 -94 L139 0 Q-34 19 -59 124 L-150 111Z', '#ff7997')
    for (let j = 0; j < 6; j++) at(c, 6 * j, 16 * j, 0, 1, () => line(c, 'M-145 39 Q-73 -80 125 -88', '#ffbdc5', 8))
    line(c, 'M-83 54 Q-47 -12 123 -30', '#de486b', 4)
    for (let i = 0; i < 5; i++) at(c, 16 * i, 0, 0, 1, () => line(c, 'M-97 -105 Q-33 -106 -21 -72', '#e2506d', 8))
    c.restore()
    line(c, 'M-75 -36 Q-57 -65 -37 -69', '#ffe3ca', 9)
  })
}

function noodles(c: Pen, t: number) {
  const h = 15 * Math.cos(6 * t)
  for (let j = 0; j < 3; j++) at(c, -50 + j * 43, -24 + 9 * Math.sin(4 * t + j), 0, 1, () => {
    line(c, 'M0 -82 Q26 -108 6 -131 Q-6 -148 1 -163', '#fffada89', 9)
  })
  shape(c, 'M-110 -51 L-83 108 Q0 139 83 108 L110 -51Z', '#f35542', '#9a343e', 6)
  shape(c, 'M-104 -24 L-99 3 L99 3 L104 -24Z M-90 83 L-85 100 Q0 128 85 100 L89 83 Q0 112 -90 83Z', '#ffd43d')
  oval(c, 0, -51, 111, 28, '#ffe7ac', 0, '#913441', 5)
  oval(c, 0, -49, 97, 20, '#faad48')
  for (let i = 0; i < 11; i++) oval(c, i * 15 - 74, -55 + Math.sin(i * 1.94) * 10, 8, 6, i % 3 === 0 ? '#4ca652' : '#ffe777')
  oval(c, -53, -49, 27, 15, white, -0.33)
  oval(c, -52, -48, 17, 9, '#fdae30', -0.33)
  for (let i = 0; i < 4; i++) {
    const dx = 6 + i * 10
    line(c, `M${dx} -46 C${dx + 18} -92 ${dx - 20} -93 ${dx + 13} ${-145 + h}`, '#cb6c36', 11)
    line(c, `M${dx} -46 C${dx + 18} -92 ${dx - 20} -93 ${dx + 13} ${-145 + h}`, '#ffdd60', 8)
  }
  at(c, 0, h, 0, 1, () => {
    line(c, 'M-3 -141 L151 -195 M-2 -133 L160 -166', '#974b31', 9)
    line(c, 'M-3 -143 L151 -197 M-2 -135 L160 -168', '#ffc673', 3)
  })
  box(c, -56, -10, 112, 98, 20, '#fff0cc')
  lettering(c, '面', 0, 39, 80, { color: '#ce3536', angle: -0.16 })
}

function sticks(c: Pen, pet: boolean) {
  if (pet) {
    box(c, -45, -137, 90, 274, 5, '#fff6e7', '#b33d5c', 6)
    box(c, -40, -106, 80, 212, 3, '#ff91a6')
    paw(c, 0, -54, 57, white, -0.19)
    paw(c, 0, 39, 57, white, 0.18)
    line(c, 'M-28 -123 H28 M-28 122 H28', '#dc7795', 8)
  } else {
    for (let i = 0; i < 4; i++) at(c, i * 32 - 48, -60, (i - 1.5) * 0.12, 1, () => {
      box(c, -16, -94 - (i % 2) * 29, 32, 146, 5, '#ee772c', '#a33f2b', 4)
      line(c, 'M-6 -87 V-22', '#ffb430', 6)
      for (let j = 0; j < 4; j++) oval(c, 6 - j * 4, -54 - j * 10, 3, 5, '#ffdd98', 0.7)
    })
    shape(c, 'M-87 -60 L-53 -50 L-24 -62 L2 -50 L31 -64 L52 -50 L83 -59 L78 136 H-80Z', '#fff1ce', '#d54931', 6)
    box(c, -73, -34, 148, 141, 3, '#fa6138')
    lettering(c, '辣条', 0, 26, 62, { color: '#fff8ce', angle: -0.09 })
    line(c, 'M-65 82 H62 M-64 120 H64', '#ffbc42', 9)
  }
}

function cable(c: Pen, t: number) {
  for (const w of [19, 12]) {
    const ink = w > 14 ? '#548c9c' : white
    for (let i = 0; i < 3; i++) oval(c, i * 7, i * 6 - 9, 102 - i * 13, 92 - i * 4, 'transparent', i * 0.55 + t, ink, w)
    line(c, 'M-124 -67 Q-164 117 -12 112 Q148 109 128 -74', ink, w)
  }
  for (const i of [-1, 1]) at(c, 126 * i, -99, i * 0.17, i < 0 ? 1 : 0.8, () => {
    box(c, -15, -58, 30, 40, 4, '#cce9ff', '#43758c', 5)
    box(c, -23, -31, 46, 69, 6, white, '#548c9c', 5)
    line(c, 'M-7 -40 V-45 M6 -40 V-45 M-11 24 H10', '#6197a6', 6)
  })
}

function tin(c: Pen) {
  shape(c, 'M-124 -41 H124 V56 Q0 108 -124 56Z', '#ffd479', '#9a5536', 6)
  shape(c, 'M-114 -26 H114 V48 Q0 96 -114 48Z', '#f27446')
  oval(c, 0, -41, 125, 32, '#ffe59b', 0, '#95603a', 6)
  oval(c, 0, -40, 109, 22, '#efb35f', 0, '#ce8842', 4)
  oval(c, -38, -43, 27, 10, 'transparent', 0.04, white, 8)
  paw(c, 1, 29, 63, '#fffce7', -0.18)
  line(c, 'M-98 -7 V38 M-81 3 V44 M83 -7 V38', '#ffb466', 9)
}

export function prop(c: Pen, id: number, t: number, x: number, y: number, s: number, angle = 0) {
  at(c, x, y, angle, s, () => {
    switch (id) {
      case 0: noodles(c, t); break
      case 1: sticks(c, false); break
      case 2: cable(c, t); break
      case 3: tin(c); break
      case 4: sticks(c, true); break
      case 5: yarn(c, 0, 0, 1, 0, true); break
    }
  })
}