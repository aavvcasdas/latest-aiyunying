import { abs, alpha, box, cos, hash, line, max, min, mist, mod, oval, ramp, random, round, sin, sparkle, type Pen } from './paint'
import { light, type Light } from './sky'
import type { Stage } from './stage'

const ink = '#12152f'
const navy = '#212042'

function walkway(g: Pen, mood: Light) {
  const p = light[mood], r = random(195)
  const day = p.stars < .5 && mood !== 'rain'
  const rim = day ? p.cloud[5] : p.coast[1]
  const mid = day ? p.coast[2] : '#433057'
  const shade = day ? p.coast[3] : '#291f41'
  g.translate(192, -256)
  box(g, -192, 259, 1024, 320, ramp(g, 259, 87, mid, shade, '#141330', '#0b0e29'))
  mist(g, p.x, 255, 312, p.sea[0] + '9d', 90)
  for (let i = 0; i < 10; i++) {
    const y = round(262 + 7 * i + .97 * i * i), h = 7 + 1.95 * i
    box(g, -192, y, 1024, 1, rim + '75')
    box(g, -192, y + h - 1, 1024, 1, ink)
    for (let j = 0; j < 10; j++) {
      const x = -293 + j * 139 + (i % 2) * 45 + r() * 67
      const dx = (x - 320) * .0009 * h
      line(g, x, y, x + dx, y + h, ink)
      line(g, x + 2, y + 1, x + dx + 2, y + h, rim + '8a')
      box(g, x + dx + 5, y + h - 4, 2, 2, ink)
      box(g, x + dx - 6, y + h - 4, 2, 2, ink)
    }
    for (let j = 0; j < 170; j++) {
      const x = r() * 1024 - 192
      box(g, x, y + 1 + r() * (h - 2), r() ** 2 * 42, 1, j % 2 ? ink + '66' : rim + '41')
    }
  }
  box(g, -192, 257, 1024, 1, p.cloud[7])
  box(g, -192, 258, 1024, 2, p.coast[1])
  box(g, -192, 260, 1024, 2, '#151530')
  mist(g, p.x, 260, 145, p.aura + '87', 54)
}

export function fence(g: Pen, mood: Light, offset = 0, y = 260, tall = 41, spacing = 84) {
  const p = light[mood], edge = p.cloud[6], dark = p.stars < .5 ? p.coast[3] : '#1c1b40'
  const top = y - tall
  box(g, -171, top + 1, 980, 4, dark)
  box(g, -171, top, 980, 1, edge)
  box(g, -171, top + 2, 980, 1, p.coast[2])
  for (let i = 1; i < 3; i++) {
    const m = top + i * tall * .34
    box(g, -171, m, 980, 2, dark)
    box(g, -171, m - 1, 980, 1, edge + 'c5')
  }
  for (let i = -7; i <= 6; i++) {
    const x = 320 + (i + .5) * spacing + mod(offset + spacing / 2, spacing) - spacing / 2
    const lit = x < p.x ? x + 2 : x - 2
    box(g, x - 2, top - 1, 5, tall + 2, dark)
    box(g, lit, top + 2, 1, tall - 6, p.coast[1])
    box(g, x - 3, top - 2, 7, 5, dark)
    box(g, x - 2, top - 3, 5, 1, p.cloud[7])
    box(g, x - 3, y - 7, 7, 8, dark)
    box(g, x - 5, y - 2, 11, 5, dark)
    box(g, x - 4, y - 3, 9, 1, p.coast[2])
    line(g, x - 2, y + 2, x - 2 + (x - 320) * .22, y + 14, '#1812376e', 3)
  }
}

export function pier(s: Stage, mood: Light, offset = 0, rail = true) {
  const face = s.asset(`dock-${mood}`, 1024, 320, g => walkway(g, mood))
  s.put(face, -192 + mod(offset + 68, 136) - 68, 256, 0)
  if (rail) s.layer(-48, g => fence(g, mood, offset, 260, 41, s.poster ? 128 : 84), 1, [-152, 207, 944, 76])
}

export function lamp(g: Pen, x: number, y: number, t: number, lit = 1) {
  const glint = '#bd7a78', deep = '#12142c'
  x = round(x)
  g.save()
  g.translate(x, y)
  if (x > 320) g.scale(-1, 1)
  box(g, -3, -116, 7, 106, deep)
  box(g, 2, -114, 2, 102, '#56354b')
  box(g, 3, -114, 1, 107, glint)
  for (const [w, h, y0] of [[6,22,-29],[8,3,-31],[5,9,-39],[8,4,-12],[10,7,-7],[4,12,-126],[6,3,-119],[6,4,-129]] as const) {
    box(g, -w, y0, w * 2 + 1, h, ink)
    box(g, w - 1, y0 + 1, 2, h - 1, '#77465c')
    box(g, 1, y0, w, 1, glint)
    box(g, -w + 1, y0, w, 1, '#33264c')
  }
  oval(g, 0, -130, 9, 4, ink)
  for (let i = 0; i < 27; i++) {
    const w = 8 + round(i * .15)
    box(g, -w, -133 - i, w * 2 + 1, 1, deep)
    if (i < 2 || i > 24) continue
    box(g, -w + 2, -133 - i, w * 2 - 3, 1, lit > .18 ? (i < 6 ? '#ffbe61' : '#ffe58b') : '#bbc8d4')
    box(g, -w + 4, -133 - i, w * 2 - 8, 1, lit > .18 ? '#ffffcf' : '#f4eddc')
    box(g, 1, -133 - i, 1, 1, '#b86939')
    box(g, 4 + i * .08, -133 - i, 1, 1, '#bd6948')
  }
  box(g, -14, -161, 29, 3, ink)
  box(g, -12, -163, 25, 2, navy)
  for (let i = 0; i < 9; i++) {
    const w = round(11 - i * 1.06)
    box(g, -w, -163 - i, w * 2 + 1, 1, ink)
    box(g, w - 2, -163 - i, 3, 1, '#633c5b')
  }
  box(g, -2, -174, 5, 4, ink)
  box(g, 0, -179, 1, 8, ink)
  oval(g, .5, -175, 2, 2, ink)
  line(g, 8, -128, 1, -124, glint)
  alpha(g, lit, () => {
    mist(g, 0, -146, 61 + sin(t * 1.2) * 4, '#ff973141')
    mist(g, 0, -146, 32, '#ff932788')
    mist(g, 1, -146, 13, '#ffffcfc9')
    mist(g, 0, 2, 52, '#ff97456b', 8)
  })
  g.restore()
}

export function cables(g: Pen, x: number, y: number, scale = 1, flip = false) {
  g.save()
  g.translate(round(x), round(y))
  g.scale(flip ? -scale : scale, scale)
  const pole = '#191834', side = '#50314a'
  for (let j = 0; j < 3; j++) {
    const u = [-12, 11, -5][j], v = [-2, -2, 36][j]
    for (let i = -205; i < 740; i++) {
      const b = i < 0 ? 1 : -1
      const yy = v + (i < 0 ? i * .47 : (j === 2 ? -.19 : -.29) * i) + abs(i) * (j * .025 + .11) + b * i * i * .0004
      box(g, u + i, yy, 1, j < 2 ? 1 : 2, pole)
    }
  }
  box(g, -3, -9, 6, 299, pole)
  box(g, 2, -9, 1, 298, side)
  for (const v of [0, 22]) {
    box(g, -16, v, 33, 3, pole)
    for (let u = -12; u <= 14; u += 8) {
      box(g, u, v - 5, 2, 7, pole)
      box(g, u - 1, v - 4, 4, 2, pole)
    }
    line(g, -14, v + 3, 0, v + 16, pole)
    line(g, 14, v + 3, 0, v + 16, pole)
  }
  box(g, -9, 25, 7, 16, pole)
  box(g, -8, 26, 2, 14, side)
  for (let v = 2; v <= 170; v += 17) box(g, -4, v, 8, 2, pole)
  g.restore()
}

export function bench(g: Pen, x: number, ground: number, width = 180, hue = '#703955') {
  const left = x - width / 2
  for (const u of [left + 7, left + width - 11]) {
    box(g, u, ground - 54, 5, 55, '#18132c')
    line(g, u, ground - 15, u - 4, ground - 1, ink, 3)
    line(g, u, ground - 15, u + 4, ground - 1, ink, 3)
    box(g, u - 4, ground, 12, 2, ink)
  }
  for (let j = 0; j < 3; j++) {
    const y = ground - 53 + j * 9
    box(g, left, y, width, 7, hue)
    box(g, left, y, width, 1, '#d57e60')
    box(g, left, y + 6, width, 1, '#281329')
    for (const u of [left + 9, left + width - 9]) box(g, u, y + 3, 2, 2, ink)
  }
  box(g, left - 1, ground - 24, width + 2, 2, '#eb9564')
  box(g, left - 2, ground - 22, width + 4, 7, hue)
  box(g, left - 2, ground - 17, width + 4, 3, ink)
}

function thicket(g: Pen, seed: number, day: boolean) {
  const r = random(seed)
  const greens = day ? ['#12243a','#0c3745','#164e52','#357468','#5d9460'] : ['#0b0c23','#11142e','#1d2046','#27305b','#434373']
  const petals = ['#ffa280', '#f37790', '#e689b4', '#987bd9', '#ffe0c3']
  for (let j = 0; j < 440; j++) {
    const u = r() * 342
    const k = min(1, max(0, (u - 118) / 213))
    const y0 = (80 + k * 42 + (r() - .5) * 28) + 10 * sin(u * .05)
    const v = y0 - (1 - k) * r() * 77
    const a = (r() - .5) * 46
    const ink = greens[round(r() * 2)]
    line(g, u - a, y0 + 4, u, v, ink)
    for (let i = 0; i < 4; i++) {
      const m = r(), x = u - a * m, y = v + m * (y0 - v), w = r() * 5 + 1
      const d = r() > .5 ? -1 : 1
      line(g, x, y, x + w * d, y - w, greens[round(r() * 4)], 2)
      line(g, x, y + 2, x + 2 * w * d, y - w * .5, ink, 2)
    }
    if (r() < .21) {
      const c = petals[round(r() * 4)]
      box(g, u - 2, v, 5, 2, c)
      box(g, u, v - 2, 2, 5, c)
      box(g, u, v, 1, 1, '#ffed8d')
      if (r() < .5) box(g, u - 2, v - 2, 2, 1, '#fff3cd')
    }
    box(g, u, y0, 12, 133, greens[0])
  }
  for (let i = 0; i < 76; i++) {
    const u = r() * 265, v = r() * 35 + 46 + u * .074
    oval(g, u, v, r() * 8, 4 + r() * 6, greens[round(r() * 2)])
    box(g, u, v, 2, 2, greens[4])
  }
}

export function greenery(s: Stage, mood: Light, spread = 0) {
  const x = min(472, s.width / 2) + spread
  const day = !light[mood].stars && mood !== 'rain'
  for (const k of [-1, 1]) {
    const leaves = s.asset(`leaves-${day}-${k}`, 358, 245, g => thicket(g, k > 0 ? 7677 : 5001, day))
    const scale = s.poster && x < 224 ? .704 : 1
    s.put(leaves, 320 + (x + scale * 153) * k, 235 + 11 * k, 114, 1, -k * 358 * scale, 245)
  }
}

export function motes(s: Stage, count = 60, scale = 1, breeze = 1) {
  const t = s.t
  s.layer(148, g => {
    for (let i = 1; i < count + 1; i++) {
      const f = hash(i + 33), speed = hash(i + 565)
      const x = mod(hash(i + 83) * 920 + t * (5 + speed * 14) * breeze, 920) - 140 + sin(t * 1.64 + i) * 5
      const y = 322 - mod(f * 254 + (3 + speed * 13) * t, 254) + cos(i + t) * 7
      const k = sin(t * 1.65 + i * 1593) * .45 + .55
      const size = (.38 + k) * (speed + .78) * scale
      alpha(g, k, () => {
        if (size > 1.25) mist(g, x, y, 5 * size, '#ffb64882')
        if (i % 4) {
          box(g, x, y, size, size, '#fff6a2')
        } else sparkle(g, x, y, size * 1.74)
      })
    }
  }, 1, [-144, 38, 928, 306])
}