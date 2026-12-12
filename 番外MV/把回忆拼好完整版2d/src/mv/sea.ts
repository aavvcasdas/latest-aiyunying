import { birds, heavens, horizon, light, type Light } from './sky'
import { abs, alpha, box, cos, floor, hash, line, max, min, mist, mix, oval, poly, ramp, random, round, sat, sin, sparkle, type Pen } from './paint'
import type { Stage } from './stage'

type Palette = (typeof light)[Light]

function islands(g: Pen, p: Palette) {
  g.translate(224, 0)
  for (let layer = 0; layer < 2; layer++) {
    const r = random(411 + layer * 78)
    for (let x = -224; x <= 864; x++) {
      const k = sat((abs(x - 319) - layer * 62) / 240)
      const jagged = sin(.073 * x + layer * 2.2) + .39 * sin(.14 * x) + .3 * cos(.32 * x)
      const y = 206 - k * (24 - 7 * layer + sin(x * .039 - 6 - layer) * 8 + jagged * 4 + r() * 2)
      const h = max(0, 211 - y)
      box(g, x, y, 1, h, p.coast[layer])
      if (y < 201 && r() < .62) box(g, x, y + r() * 4, 1, 1, '#fdb8976b')
    }
  }
}

function ocean(g: Pen, p: Palette) {
  const r = random(92172)
  g.translate(224, -horizon)
  box(g, -224, 202, 1088, 290, ramp(g, 201, 125, ...p.sea))
  box(g, -224, 202, 1088, 1, p.sun + '66')
  const moon = p.stars > 1
  if (p.radius) {
    mist(g, p.x, 213, 240, p.aura + (moon ? '58' : '96'), 85)
    mist(g, p.x, 203, 73, p.sun + (moon ? '77' : 'ba'), 110)
  }
  for (let i = 0; i < 9500; i++) {
    const x = r() * 1088 - 224, k = r(), y = 202 + 186 * k ** 1.5
    const l = max(1, r() ** 2 * (8 + k * 36))
    const col = i % 3 === 0 ? p.sea[0] + '43' : p.sea[4] + '3b'
    box(g, x, y, l, 1, col)
    if (i % 4 === 0) box(g, x + l / 2, y + 1, l * .7, 1, col)
  }
}

function twinkling(g: Pen, p: Palette, t: number) {
  const night = p.stars > 1
  const flame = p.radius > 0 && p.stars <= 1
  const x0 = p.x
  const r = random(2937)
  const normal = [p.sea[0] + 'aa', p.sea[1] + 'aa', '#ffddbf91', p.sea[2] + 'cc']
  const glare = night ? ['#b0b4ff92','#8797ef99','#cbdfffaa','#e1d5ff91'] : ['#fff6c0','#ffe496','#fffdd7','#ffcb7c']
  for (let i = 0; i < 2360; i++) {
    const k = r() ** 1.45, y = 203 + 125 * k
    const w = sin(t * (1.2 + r() * 2.15) + i * 1.1573)
    const near = i > 1610 && p.radius > 0
    const x = near ? x0 + (r() * 2 - 1) * (32 + 74 * k) + sin(y * 1.7 + t) * 4 : r() * 960 - 160 + w * 4
    const glint = abs(x - x0) < (night ? .6 : 1) * ((23 + k * 58) * r() + 12 * w + 10) && p.radius > 0
    const len = (1.6 + r() * 14) * (.85 + w * .65) * (.56 + 1.5 * k) * (near ? .68 : 1)
    if (len < 1) continue
    const index = floor(r() * 4)
    const color = glint ? glare[index] : normal[index]
    box(g, x - len / 2, y, len, 1, color)
    if (glint && w > .985) sparkle(g, x, y, flame ? 2.35 : 1.4, '#fffde4')
  }
  for (let i = 0; i < 25; i++) {
    const x = 320 + (hash(i + 57) * 2 - 1) * 287, y = 206 + hash(51 + i) * 61
    const size = max(0, sin(t * 2.6 + i * 27) - .62) * 8
    if (size) sparkle(g, x, y, size, '#fffbdb')
  }
}

function town(g: Pen, p: Palette, right: boolean) {
  const rand = random(right ? 311 : 692)
  const ridge = right ? 141 : 201
  const night = p.stars >= 1
  const sea = p.sea, colors = p.coast
  const warm = night ? '#ffd288' : '#fff1b8'
  g.translate(0, -112)
  for (let j = 0; j < 55; j++) {
    const x = 127 + rand() * (ridge + 50), y = 216 + rand() * 14
    box(g, x, y, rand() * 17 + 1, 1, colors[2] + '75')
  }
  // The receding shore is made of three strips, with windows mirrored below it.
  for (let i = 0; i <= 225; i++) {
    const x = 170 + i, k = sat(i / ridge)
    const y = 215 - (1 - k) * (20 + 8 * cos(i / 21) + 8 * rand())
    box(g, x, y, 1, 217 - y, colors[2])
    box(g, x, 217 + rand() * 2, 1, rand() * 2, sea[3])
    if (k < .88 && rand() < .4) box(g, x, 219, 1, rand() * 11, colors[3] + '59')
  }
  for (let i = 0; i < 93; i++) {
    const x = rand() * (ridge + 153) + 42
    const k = sat(x / (ridge + 170))
    const y = 215 - (1 - k) * (19 + 16 * rand())
    const h = 2 + rand() * (4 + 40 * (1 - k)), w = 3 + rand() * 9
    const c = i % 3 ? colors[2] : colors[3]
    box(g, x, y - h, w, h + 1, c)
    box(g, x + w - 1, y - h, 1, h, colors[1])
    if (i % 5) {
      poly(g, [x - 1, y - h, x + w * .48, y - h - w * .38, x + w + 1, y - h + 1], c)
    } else {
      box(g, x - 1, y - h - 1, w + 2, 2, colors[3])
      box(g, x + w * .5, y - h - 5, 1, 5, c)
    }
    for (let v = 2; v <= h; v += 3) {
      for (let u = 1; u < w - 1; u += 3) {
        if (rand() > .6) box(g, x + u, y - v, 1, 1, !night || rand() < .36 ? colors[0] : warm)
      }
    }
  }
  if (right) {
    const x = 238
    const lit = p.stars >= 1 ? '#ffb799' : '#ffefc5'
    const shade = p.stars >= 1 ? '#674679' : '#c09eac'
    const roof = p.stars >= 1 ? '#a64361' : '#d45b55'
    for (let v = 0; v < 37; v++) {
      const w = 3.5 + v * .1, band = v > 21 && v < 28
      box(g, x - w, 163 + v, w * 2, 1, band ? colors[3] : shade)
      box(g, x - w + 1, 163 + v, w * .7, 1, band ? roof : lit)
      box(g, x - w, 163 + v, 1, 1, colors[3])
      box(g, x + w, 163 + v, 1, 1, !band ? colors[0] : lit)
    }
    for (let i = 0; i < 3; i++) box(g, x - 2, 168 + i * 7, 2, 3, colors[3])
    box(g, x - 7, 162, 15, 2, colors[3])
    box(g, x - 5, 154, 11, 8, colors[3])
    box(g, x - 3, 155, 7, 6, warm)
    box(g, x - 2, 156, 5, 4, '#ffffdd')
    box(g, x - 7, 153, 15, 1, colors[3])
    line(g, x, 145, x, 151, colors[3])
    box(g, x, 145, 1, 1, '#ffd998')
    for (let i = 0; i < 5; i++) box(g, x - i - 1, 148 + i, 3 + i * 2, 1, roof)
    for (let i = -7; i <= 7; i += 2) box(g, x + i, 159, 1, 3, colors[3])
    box(g, x - 7, 158, 15, 1, colors[3])
    box(g, x + 1, 158, 5, 1, lit)
    box(g, x - 16, 190, 10, 7, colors[1])
    poly(g, [x - 17, 191, x - 11, 185, x - 4, 191], colors[3])
    mist(g, x, 158, 11, '#ffbb6aae')
  }
  for (let i = 0; i < 2; i++) {
    const xend = (right ? 290 : 333) - i * 26
    for (let x = 0; x < xend; x++) {
      const curve = (1 - x / xend) * (26 - i * 6 + 6 * cos(x / 17)) + (right ? 8 : 2) * sin(x * .047) ** 2
      const y = min(216, 217 - curve * (i ? .65 : 1) - rand() * 3)
      box(g, x, y, 1, 218 - y, colors[3 + i])
      if (rand() < .2) box(g, x, y - 1, 1, 1, night && rand() > .42 ? warm : colors[1])
      if (!i && rand() < .18 && x < 244) oval(g, x, y, rand() * 6, 3 + rand() * 8, colors[3])
      if (rand() < .15 && x < 299) box(g, x, 219 + rand() * 7, 2, 1, rand() < .6 ? p.sea[1] : warm)
    }
  }
}

function boats(g: Pen, x: number, t: number, k: number, p: Palette) {
  const y = 215 + round(1 + sin(t * 2 + x) * .76) * k
  const c = p.coast[2]
  box(g, x - 9 * k, y, 18 * k, 1, c)
  box(g, x - 6 * k, y + 1, 12 * k, 1, c)
  line(g, x, y - 17 * k, x, y, c)
  poly(g, [x + 1, y - 16 * k, x + 7 * k, y - 2, x + 1, y - 2], p.sun)
  poly(g, [x - 1, y - 12 * k, x - 1, y - 2, x - 6 * k, y - 2], p.cloud[6])
  box(g, x - 11, y + 3, 19, 1, c + '9a')
}

export function seaTextures(s: Stage, mood: Light) {
  const p = light[mood]
  return {
    islands: s.asset(`islands-${mood}`, 1088, 216, g => islands(g, p)),
    water: s.asset(`sea-${mood}`, 1088, 286, g => ocean(g, p)),
    quay: s.asset(`quay-${mood}`, 396, 137, g => town(g, p, false)),
    cape: s.asset(`cape-${mood}`, 396, 137, g => town(g, p, true)),
  }
}

export type WaterOptions = { move?: number; ships?: boolean; flock?: boolean; shore?: boolean; alpha?: number; wind?: number }
export function coast(s: Stage, mood: Light, opt: WaterOptions = {}) {
  const { move = 0, ships = true, flock = true, shore = true, alpha: op = 1, wind = 0 } = opt
  if (op < .005) return
  const p = light[mood], t = s.t
  heavens(s, mood, op, wind)
  const art = seaTextures(s, mood)
  s.put(art.islands, -224 + move * .15, 0, -1250, op)
  s.put(art.water, -224, horizon, -830, op)
  s.layer(-825, g => twinkling(g, p, t), op, [-160, 202, 960, 135])
  if (ships || flock) s.layer(-730, g => {
    if (flock && mood !== 'rain' && mood !== 'dark') {
      birds(g, t, 182 + sin(t * .23) * 53 + move, 144 + cos(t * .51) * 9, 5, .94, p.coast[2])
      birds(g, t, 383 + sin(t * .15) * 77 + move, 160 + sin(t * .64) * 15, 3, .56, p.coast[2])
    }
    if (ships) {
      boats(g, 426 + sin(t * .11) * 46 + move, t, .93, p)
      boats(g, 179 + sin(t * .1) * 32 + move, t, .61, p)
    }
  }, op, [-144, 108, 928, 122])
  if (shore) {
    const span = s.poster ? min(285, s.width * .35) : 224
    const x = 320 + span + move
    s.put(art.quay, 320 - span - 213 + move, 112, -530, op)
    s.put(art.cape, x + 238, 112, -510, op, -396)
    const beam = max(0, cos(t * 1.5)) ** 7
    s.layer(-510, g => {
      mist(g, x, 158, 8 + 22 * beam, '#ffc26299')
      alpha(g, .12 * beam, () => poly(g, [x, 158, x - 138, 150, x - 138, 167], '#fff8b5'))
      sparkle(g, x, 158, 1 + beam * 3)
    }, op, [-135, 129, 910, 78])
  }
}

export function shallows(g: Pen, t: number, mood: Light, y0 = 260) {
  const p = light[mood], r = random(7670)
  const foam = p.stars > 1 ? '#c2caf5' : '#fffce6'
  box(g, -144, y0 - 12, 928, 212, ramp(g, y0 - 12, 142, p.sea[2], p.sea[1], p.coast[0], p.sea[4]))
  mist(g, p.x, y0 + 42, 110, p.aura + '77')
  for (let i = 0; i < 3; i++) {
    const u = t * 1.27 + i * 4
    for (let x = -144; x <= 785; x += 2) {
      const a = x * .042 + u * .4
      const y = y0 + 3 + i * 34 + 11 * sin(u) + 3 * sin(a) + 1.3 * cos(2 * a) + 5 * cos(x * .015)
      box(g, x, y - 4, 2, 10, foam + '42')
      box(g, x, y + r() * 2, 2, 2, foam)
      if (r() < .3) box(g, x, y + 3 + r() * 7, r() * 8, 1, foam + 'aa')
    }
  }
  for (let i = 0; i < 180; i++) {
    const x = r() * 800 - 80, y = y0 - 13 + r() * 131
    box(g, x + sin(t + i) * 4, y, mix(1, 16, r()), 1, foam + '8c')
  }
}