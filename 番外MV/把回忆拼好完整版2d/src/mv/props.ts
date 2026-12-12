import { alpha, box, cos, line, max, min, mist, oval, poly, ramp, random, round, sin, sparkle, TAU, turn, type Pen, type Point } from './paint'
import { energy } from './score'

export function heart(g: Pen, x: number, y: number, r: number, color = '#ff7185') {
  if (r < .5) return
  const shape = [3, 4, 5, 5, 4, 3, 2, 1]
  turn(g, x, y, 0, () => {
    shape.forEach((dx, i) => {
      const gap = i ? 0 : 1
      box(g, -dx, -4 + i, dx - gap, 1, color)
      box(g, gap, -4 + i, dx - gap, 1, color)
    })
    box(g, -3, -3, 2, 1, '#ffe7b4')
    box(g, -4, -2, 1, 1, '#ffe7b4')
    box(g, -1, 3, 2, 1, '#e74c76')
  }, r / 5)
}

export function parasol(g: Pen, hand: Point, w: number, open: number, rotate: number, t: number) {
  turn(g, hand[0], hand[1], rotate, () => {
    const r = round(w * (.044 + .455 * open))
    const h = round(w * (.49 - .302 * open))
    const y = -round(w * .55)
    box(g, -1, y - 6, 3, -y + 10, '#453954')
    box(g, 0, y + 1, 1, -y - 1, '#ffdc9c')
    box(g, -1, y - 6, 3, 5, '#b97348')
    box(g, -2, -2, 4, 13, '#87414a')
    box(g, -9, 10, 9, 3, '#88404a')
    box(g, -10, 6, 3, 6, '#87414a')
    const fabric = ['#b63c43', '#e96041', '#ff904d', '#ffb350', '#ffce64', '#ffa147']
    const segments = [-1, -.81, -.45, .04, .55, .88, 1]
    for (let row = 0; row < h - 3; row++) {
      const span = r * Math.sqrt(1 - (row / h - 1) ** 2)
      for (let i = 0; i < 6; i++) {
        const a = round(segments[i] * span), b = round(segments[i + 1] * span)
        box(g, a, y + row, b - a + 1, 1, fabric[i])
        box(g, a, y + row, 1, 1, '#83334f76')
      }
      if (row < .26 * h) box(g, -span, y + row, span * 2, 1, '#ffda745c')
    }
    for (let i = 0; i < 6; i++) {
      const a = round(segments[i] * r), b = round(segments[i + 1] * r)
      for (let x = a; x < b; x++) {
        const low = y + h - round(3 * sin((x - a) / (b - a) * Math.PI))
        const top = y + round(h * (1 - Math.sqrt(max(0, 1 - (x / r) ** 2))))
        if (top < y + h - 2) box(g, x, y + h - 4, 1, low - y - h + 5, fabric[i])
        if (top <= low) box(g, x, top, 1, 2, '#ffde97')
        box(g, x, low, 1, 1, '#803344')
        if (top < low - 4) box(g, x, low - 3, 1, 2, '#ffefbc')
      }
      box(g, a - 1, y + h - 1, 2, 3, '#913e3c')
    }
    for (let j = 0; j < 7; j++) {
      const x = r * sin(j * 13.9) * .8, k = (t * 4.8 + j * .214) % 1
      const top = y + round(h * (1 - Math.sqrt(1 - (x / r) ** 2)))
      box(g, x + k * 4, top - sin(k * Math.PI) * 3, 1, 1, '#fffce6')
    }
    box(g, -3, y - 2, 6, 3, '#c65b3a')
  })
}

export function suitcase(g: Pen, x: number, y: number, blue = false) {
  const edge = '#352037', mid = blue ? '#5678b4' : '#bf6843'
  const gold = '#ffce7a'
  turn(g, x, y, 0, () => {
    oval(g, 0, 1, 21, 3, '#0e113a6b')
    box(g, -6, -28, 12, 9, edge)
    box(g, -4, -26, 8, 4, mid)
    box(g, -18, -22, 36, 21, edge)
    box(g, -17, -23, 34, 22, edge)
    box(g, -16, -21, 32, 19, mid)
    box(g, -16, -20, 32, 1, '#eead72')
    box(g, -16, -16, 32, 1, edge)
    for (const a of [-1, 1]) {
      box(g, a * 10 - 2, -20, 3, 19, '#683542')
      box(g, a * 10 - 2, -16, 3, 3, gold)
      box(g, a * 16 - 2, -5, 4, 4, '#643441')
    }
    box(g, -5, -13, 10, 6, '#ffecc2')
    box(g, -4, -12, 8, 1, '#aa6a6b')
  })
}

export function rice(g: Pen, x: number, y: number, s = 1, fill = 1, t = 0) {
  turn(g, x, y, 0, () => {
    oval(g, 0, -5, 14, 4, '#163660')
    oval(g, 0, -5, 12, 3, '#b0d4ff')
    if (fill > 0) {
      const r = random(333)
      oval(g, 0, -5, 12, 8 * fill, '#fffcf2')
      for (let i = 0; i < 100; i++) {
        const x = 22 * r() - 11, y = r() * fill * (9 - x * x / 17)
        box(g, x, -4 - y, 1, 2, i % 3 === 0 ? '#ede6df' : '#fffffb')
      }
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 11; j++) {
          const k = (j + t * 9) % 11
          alpha(g, (1 - k / 11) * .65, () => box(g, (i - 1) * 5 + sin(k * .4 + i + t), -15 - k, 1, 2, '#fffefa'))
        }
      }
    }
    for (let j = 0; j < 10; j++) {
      const w = 14 - round(.088 * j * j)
      box(g, -w, j - 4, w * 2, 1, j === 1 ? '#cdedff' : '#1d3968')
      if (j > 1) box(g, -w + 1, j - 4, w * 1.34, 1, '#2f5da3')
    }
    box(g, -7, 6, 14, 2, '#11254d')
    box(g, -6, 5, 12, 1, '#bde7ff')
    oval(g, 0, .5, 3.6, 1.6, '#eef7ff')
    box(g, 3, -2, 2, 2, '#eef7ff')
    box(g, -2, 0, 1, 1, '#2c4a91')
  }, s)
}

export function note(g: Pen, x: number, y: number, w: number, angle = 0, seal = true) {
  turn(g, x, y, angle, () => {
    box(g, -23, -13, 46, 29, '#78475c')
    box(g, -23, -14, 46, 28, '#f0b893')
    poly(g, [-23, 14, 0, -1, 23, 14], '#ffdeb0')
    poly(g, [-23, -14, 23, -14, 0, 4], '#fff7dc')
    line(g, -23, -14, 0, 4, '#cb897a')
    line(g, 23, -14, 0, 4, '#cb897a')
    if (seal) heart(g, 0, 2, 5, '#ec5151')
  }, w / 46)
}

export function boat(g: Pen, x: number, y: number, width: number, angle = 0) {
  turn(g, x, y, angle, () => {
    poly(g, [-40, -10, -16, 5, 0, -27, 19, 4, 40, -12, 23, 9, -23, 9], '#f9b88f')
    poly(g, [-22, 5, 0, -27, 0, 4], '#ffecd3')
    poly(g, [0, 4, 0, -27, 20, 6], '#e6ab92')
    poly(g, [-40, -10, -24, 9, 6, 2], '#fffce0')
    poly(g, [-24, 9, 40, -12, 24, 9], '#fff2bd')
    heart(g, 14, 4, 3)
  }, width / 80)
}

export function watch(g: Pen, x: number, y: number, radius: number, hour: number, night = false) {
  const frame = night ? '#b18bc9' : '#332238', tick = night ? '#f7de90' : '#8b4d46'
  turn(g, x, y, 0, () => {
    oval(g, 0, 2, 61, 62, '#100e3690')
    oval(g, 0, 0, 60, 60, frame)
    oval(g, 0, 0, 56, 56, '#ce844b')
    oval(g, 0, 0, 54, 54, '#ffdd8f')
    oval(g, 0, 0, 52, 52, night ? '#272755' : '#ffebc3')
    for (let j = 0; j < 60; j++) {
      const a = j * TAU / 60
      const l = j % 5 ? 46 : 41
      line(g, sin(a) * l, cos(a) * l, sin(a) * 48, cos(a) * 48, tick, j % 5 === 0 ? 2 : 1)
      if (j % 5 === 0) box(g, sin(a) * 37, cos(a) * 37, 1, 1, tick)
    }
    for (const [speed, length] of [[1 / 12, 29], [1, 42]]) {
      const a = hour * TAU * speed - Math.PI / 2
      line(g, -7 * cos(a), -7 * sin(a), length * cos(a), length * sin(a), frame, 3)
    }
    const a = 60 * TAU * hour - Math.PI / 2
    line(g, -7 * cos(a), -7 * sin(a), 45 * cos(a), 45 * sin(a), '#df614c')
    oval(g, 1, 1, 5, 5, frame)
    oval(g, 1, 1, 2, 2, '#ffc651')
    poly(g, [-28, -38, -9, -48, 35, 30, 18, 43], '#ffffff1d')
  }, radius / 60)
}

export function jar(g: Pen, x: number, y: number, fullness: number, t: number, angle = 0) {
  turn(g, x, y, angle, () => {
    box(g, -11, -11, 22, 24, '#e2faff89')
    for (const s of [-1, 1]) {
      box(g, s * 11, -10, 1, 22, '#effcff')
      line(g, s * 11, -11, s * 7, -15, '#e6f2ff')
      box(g, s * 9, -8, 1, 8, '#fff8d4')
    }
    box(g, -8, -16, 17, 2, '#b6f7ff')
    box(g, -10, 12, 21, 2, '#b9e4f7')
    for (let i = 0; i < min(fullness, 16); i++) {
      sparkle(g, sin(i * 44) * 7, 9 - i * 1.2, 2.2 + sin(i + 2 * t), i % 3 ? '#fff188' : '#ffa441')
    }
    mist(g, 0, 6, min(32, fullness * 3.5), '#ffba329e')
  })
}

export function lantern(g: Pen, x: number, y: number, t: number, size = 1) {
  const pulse = energy(t) * .22
  turn(g, x, y, sin(t * 2.5 + x) * .14, () => {
    box(g, -1, -12, 2, 12, '#251338')
    box(g, -5, -3, 10, 28, '#321733')
    box(g, -1, 25, 2, 6, '#e86738')
    oval(g, 0, 11, 10, 12, '#d6382b')
    oval(g, 0, 11, 8, 12, ramp(g, 0, 23, '#dc3e26', '#ffc057', '#ff593c'))
    for (let j = 0; j < 5; j++) box(g, -9, 4 + j * 4, 18, 1, '#a0312873')
    box(g, -5, 1, 10, 1, '#ffdb79')
    box(g, -5, 21, 10, 1, '#ffdb79')
    mist(g, 0, 11, 34 + pulse * 36, '#ff5e285d')
    mist(g, 0, 10, 13, '#ffec7dba')
  }, size)
}

export function garland(g: Pen, t: number, y = 0, scale = 1, speed = 0) {
  let last: Point = [-210, y]
  for (let i = -9; i < 10; i++) {
    const x = 320 + (i + .5) * 65 * scale + speed % (65 * scale)
    const v = y + 18 * cos((x - 320) * .014)
    line(g, ...last, x, v, '#100e28', 2)
    lantern(g, x, v + 6, t, scale)
    last = [x, v]
  }
}