import { abs, alpha, arc, box, cos, ease, fade, hash, line, max, min, mist, mix, mod, oval, poly, prog, random, round, sat, sin, sparkle, TAU, type Pen, type Point } from './paint'
import { energy } from './score'
import type { Stage } from './stage'

export function path(a: Point, b: Point, u: number, rise = 0): Point {
  return [mix(a[0], b[0], u), mix(a[1], b[1], u) - rise * arc(u)]
}

export function trail(g: Pen, fn: (q: number) => Point, u: number, len = .24) {
  for (let i = 0; i < 46; i++) {
    const p = u - i * len / 46
    if (p < 0 || p > 1) continue
    const [x, y] = fn(p)
    const k = 1 - i / 46
    alpha(g, k, () => {
      if (i % 8 < 5) box(g, x, y, 2, 1, '#fffad5')
      if (i % 6 === 0) sparkle(g, x, y + 14 * sin(i + u * 6) * (1 - k), k * 2.3, '#ffe597')
    })
  }
}

export function ping(g: Pen, x: number, y: number, t: number, radius = 29, color = '#ffda7b') {
  if (t < 0 || t > .61) return
  const k = t / .61, r = ease(-.55, .8, k) * radius
  alpha(g, 1 - k, () => {
    mist(g, x, y, r * 1.8, color + '89')
    for (let i = 0; i < 10; i++) {
      const a = i * .6283 + .1
      if (i % 2) line(g, x + cos(a) * r, y + sin(a) * r, x + cos(a) * r * .7, y + sin(a) * r * .7, color, 2)
      else sparkle(g, x + cos(a) * r, y + sin(a) * r, (1 - k) * 4, '#fffcc5')
    }
  })
}

export function splash(g: Pen, x: number, y: number, k: number, size = 1) {
  if (k < 0 || k > 1) return
  alpha(g, 1 - k * k, () => {
    const r = (5 + 33 * k) * size
    oval(g, x, y, r, r * .14, '#d2f8ff67')
    for (let i = 1; i <= 24; i++) {
      const x1 = x + (hash(i * 73) - .5) * r * 2.6
      const y1 = y - arc(k) * (hash(i) * 19 + 2) * size
      box(g, x1, y1, 2 * size, (1 + hash(i) * 2) * size, i % 2 ? '#faffdf' : '#aff0ff')
      box(g, x + cos(i * 6.91) * r, y + sin(i * 6.91) * r * .14, 3, 1, '#f4fcff')
    }
  })
}

export function drops(s: Stage, amount: number, under?: Point, radius = 0) {
  if (amount <= 0) return
  const t = s.t
  s.layer(83, g => {
    const r = random(8421)
    for (let i = 0; i < 681; i++) {
      const speed = r(), y = mod((t * (1.47 + speed) + r()) * 461, 461) - 60
      const x = mod(r() * 924 - t * 165, 924) - 142
      const h = 4 + speed * 14
      if (under && y > under[1] - h && abs(x - under[0]) < radius && i % 12) continue
      line(g, x, y, x - h * .23, y + h, i % 5 ? '#bfdeff58' : '#d7f1ff94')
    }
    for (let i = 0; i < 56; i++) {
      const p = mod(t * 2.24 + i * .175, 1)
      const x = hash(120 + i) * 870 - 113, y = 276 + hash(459 + i) * 82
      if (under && abs(x - under[0]) < radius) continue
      alpha(g, 1 - p, () => {
        oval(g, x, y, p * 10, p * 1.5, '#b8d5ff7b')
        box(g, x + p * 5, y - arc(p) * 4, 1, 2, '#edf4ffb0')
        box(g, x - p * 2, y - arc(p) * 3, 1, 1, '#edf4ffb0')
      })
    }
  }, amount, [-144, -55, 928, 488])
}

export function flash(g: Pen, s: Stage, opacity: number, tint = '#fff5da') {
  alpha(g, opacity, () => box(g, 0, 0, s.width, s.height, tint))
}

export function blink(g: Pen, s: Stage, aperture: number) {
  const gap = ease(0, 1, aperture) * 240
  for (const dir of [-1, 1]) {
    g.beginPath()
    g.moveTo(0, 180 + dir * gap * .8)
    g.quadraticCurveTo(s.width / 2, 180 + dir * gap * 1.5, s.width, 180 + dir * gap * .8)
    g.lineTo(s.width, 180 + dir * 200)
    g.lineTo(0, 180 + dir * 200)
    g.fillStyle = '#0a0b22'
    g.fill()
  }
}

export function ember(g: Pen, t: number, x: number, y: number, scale = 1) {
  mist(g, x, y, (27 + energy(t) * 9) * scale, '#ff9433cd')
  for (let i = 0; i < 26; i++) {
    const a = hash(i + 110) * TAU
    const u = mod(t * 4.95 + i * .42, 1), r = u * scale * (11 + hash(i + 66) * 28)
    const v = u * r * .34
    alpha(g, 1 - u * .8, () => line(g, x + cos(a) * r, y + sin(a) * r + v, x + cos(a) * r * .66, y + sin(a) * r * .66 + v, i % 3 ? '#ffdd86' : '#fffceb'))
  }
  sparkle(g, x, y, 4 + sin(t * 11) * 2)
}

export const shells = [
  ['#ffc043', '#fff3a1', '#ff763f'], ['#ff547f', '#ffe8ac', '#f286fa'],
  ['#53edf8', '#ccffff', '#828bff'], ['#c883ff', '#ffd7ef', '#ff6287'],
]

export function firework(g: Pen, x: number, y: number, size: number, elapsed: number, index: number, reflect = true, shape = false) {
  if (elapsed < -.94 || elapsed > 2.73) return
  const pal = shells[index % 4]
  const rand = random(round(279 + x + y))
  if (elapsed < 0) {
    const k = prog(-.94, 0, elapsed)
    for (let j = 0; j < 32; j++) {
      const a = k - j * .007
      if (a <= 0) continue
      const v = y + (205 - y) * (1 - a) ** 1.3, u = x - (1 - a) * 34
      if (j === 0) {
        mist(g, u, v, 11, pal[0] + 'ae')
        sparkle(g, u, v, 2, pal[1])
      } else box(g, u + (rand() - .5) * j / 6, v, 1, 2, pal[j % 2])
    }
    return
  }
  const t = elapsed, opening = 1 - Math.exp(-t * 3.2)
  alpha(g, sat((2.56 - t) * 1.43), () => {
    mist(g, x, y, 1.48 * size, pal[0] + '48')
    mist(g, x, y + t * 4, .8 * size, pal[2] + '51')
  })
  alpha(g, (1 - sat(t / .53)) ** 2, () => {
    mist(g, x, y, size * 1.6, '#fff3cbd9')
    oval(g, x, y, 4 + 18 * t, 4 + 18 * t, '#fffed3')
  })
  for (let i = 0; i < (size > 60 ? 128 : 61); i++) {
    const a = (i + rand() * .35) * 2.399963
    let r = size * (.56 + .43 * rand())
    let dx = cos(a), dy = sin(a)
    if (shape && i < 85) {
      dx = sin(a) ** 3; dy = -(13 * cos(a) - 5 * cos(a * 2) - 2 * cos(a * 3) - cos(a * 4)) / 16
      r = size * (.92 + .06 * rand())
    } else if (i % 4 === 0) r *= .52
    const k = (2.47 - t) * .9 - rand() * .84
    if (k <= 0) continue
    const xx = x + r * dx * opening, yy = y + r * dy * opening + t * t * 14
    const color = pal[i % 4 ? 0 : 2]
    alpha(g, k, () => {
      if (t < 1.47) {
        for (let j = 0; j < 8; j++) {
          const progress = max(0, t - .045 * j), expand = 1 - Math.exp(-progress * 3.2)
          const u = r * dx * expand, v = r * dy * expand + progress ** 2 * 14
          if (j === 4 && t < .95) line(g, x + u, y + v, xx, yy, color + 'b0')
          box(g, x + u, y + v, 1, 1, j > 3 ? color + 'a5' : color)
        }
      }
      if (i % 6 === 0 && t < 1.63) mist(g, xx, yy, size * .138, color + '98')
      if (sin(t * 23 + i * 16) > .41) sparkle(g, xx, yy, size > 70 && i % 7 === 0 ? 3.3 : 1.6, pal[1])
      else box(g, xx, yy, 1, 2, color)
    })
  }
  if (reflect) alpha(g, fade(-.1, 2, t, .44), () => {
    mist(g, x, 214, size * .88, pal[2] + '78', 21)
    for (let j = 0; j < 170; j++) {
      const xx = x + (rand() + rand() - 1) * size, yy = 204 + rand() * 49
      box(g, xx, yy, (2 + 7 * rand()) * (.67 + .4 * sin(t * 12 + j)), 1, pal[j % 3] + 'b0')
    }
  })
}

export function fireworks(s: Stage, start: number, finale = false) {
  const t = s.t - start
  const list = [
    [0, 320, 92, 102, 0], [.84, 167, 103, 76, 2], [1.69, 478, 79, 86, 1],
    [2.56, 266, 106, 55, 3], [3.4, 366, 90, 81, 0], [3.83, 98, 100, 43, 1], [4.25, 548, 122, 58, 2],
    [5.12, 209, 93, 71, 1], [5.97, 412, 95, 89, 0], [6.39, 297, 75, 65, 2], [7.27, 139, 104, 78, 3],
  ]
  if (finale) list.push([.37, 87, 71, 42, 1], [.39, 546, 94, 63, 0], [1.36, 391, 143, 48, 3], [1.98, 180, 60, 59, 1], [3.21, 419, 138, 63, 2])
  s.layer(-400, g => {
    list.forEach(([at,x,y,r,col], i) => firework(g, x, y, r, t - at, col, true, finale && i === 0))
  }, 1, [-106, -50, 852, 331])
}

export function rays(g: Pen, t: number, amount: number) {
  alpha(g, amount, () => {
    for (let i = 0; i < 18; i++) {
      const x = hash(i * 51) * 1100 - 175 + 35 * sin(t * .86 + i * .22)
      poly(g, [x, -120, x + 23, -120, x - 163, 460, x - 218, 460], '#a8faff0d')
    }
  })
}

export function bubbles(s: Stage, count: number, speed = 1) {
  const t = s.t
  s.layer(63, g => {
    for (let i = 0; i < count; i++) {
      const r = .67 + hash(i + 87) ** 4 * 8
      const x = round(hash(i + 122) * 800 + 8 * sin(i * 63 + t * 1.78)) - 80
      const y = round(412 - mod(t * (r + 2) * 8 * speed + hash(i) * 500, 472))
      if (r > 2) {
        oval(g, x, y, r, r, '#aaf1ff43')
        oval(g, x, y, r - 1, r - 1, '#14548883')
        box(g, x - r * .73, y - .38 * r, 1, .75 * r, '#acfcff7c')
      }
      box(g, x - r * .42, y - r * .65, min(3, r), 1, '#fbffffda')
    }
  })
}