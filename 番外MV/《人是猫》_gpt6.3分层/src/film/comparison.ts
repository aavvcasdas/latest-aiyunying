import { at, beat, box, clamp, ease, halftone, lettering, line, oval, pop, rad, shape, star, type Pen } from './ink'
import { fish } from './fish'
import { girl } from './whale'
import { cloudBurst, fill, glimmer, punch, shadow } from './paper'
import { prop } from './props'
import { voice } from './voice'
import { lyricAt } from './track'
import type { Stage } from './stage'

const teal = '#219aa4'
const dark = '#18778f'

function border(c: Pen, t: number) {
  const a = Math.round(Math.sin(t * 4) * 8)
  line(c, `M56 54 Q624 ${53 + a} 1053 59 T1544 58 Q${1524 + a} 420 1543 839 Q991 ${825 - a} 534 839 T61 844 Q${62 + a} 619 55 425 T56 54Z`, '#ffffece6', 5)
}

function proof(s: Stage, t: number) {
  const [start, words] = lyricAt(t)
  const age = t - start
  const all = words === '它们本质上就是'
  const wait = t < 65.72
  s.page('paper', c => {
    fill(c, '#51ccd2')
    border(c, t)
    if (all) {
      punch(c, '它们', 409, 213, 99, age, { depth: teal, delay: 0.023 })
      punch(c, '本质上', 800, 210, 140, age - 0.06, { depth: '#d04263', ink: '#ff7271', delay: 0.023 })
      punch(c, '就是', 1191, 213, 99, age - 0.17, { depth: teal, delay: 0.023 })
    } else punch(c, words, 800, wait ? 379 : 203, wait ? 236 : 166, age, { depth: teal, delay: 0.027, angle: -0.027 })
    for (let i = 0; i < 3; i++) {
      const x = 350 + i * 450
      const u = t - [65.72, 66.49, 67.18][i]
      const v = t - [69.04, 69.73, 70.35][i]
      if (u <= 0) continue
      const hit = v >= 0 ? v : u
      const size = pop(hit * 4.6)
      const float = Math.sin(t * 5.4 + i)
      const ry = [20, -8, 7, 49, 1, 23][v >= 0 ? i + 3 : i]
      shadow(c, x, 731, 148 * size)
      prop(c, v >= 0 ? i + 3 : i, t, x, 528 + ry + 9 * float, 1.29 * size, rad((i - 1) * -6 + float * 3 - (1 - size) * 30))
      if (v > -0.14 && v <= 0.33) cloudBurst(c, x, 509, v + 0.13, 166)
      if (hit < 0.71) {
        const starSize = 29 * Math.sin(hit * Math.PI / 0.71)
        star(c, x - 187, 431, starSize, '#ffe87c')
        star(c, x + 153, 646, starSize)
      }
    }
  })
  if (wait) {
    fish(s, t, 800 - Math.cos(age * 10) * 225, 692, 1.04, { angle: -0.15, flip: -1, accessory: 'glasses', mouth: voice(t) })
  }
}

function hat(c: Pen, x: number, y: number, a: number, z: number) {
  at(c, x, y, a, z, () => {
    shape(c, 'M-68 0 L-88 -126 Q4 -146 88 -126 L68 0Z', '#19203d', '#141935', 5)
    line(c, 'M-61 -105 L-54 -54', '#343c6a', 15)
    shape(c, 'M-74 -43 Q0 -31 74 -43 L68 -5 H-67Z', '#f45873')
    oval(c, 0, 0, 115, 19, '#19203d')
    star(c, -66, -46, 25, '#ffec80')
  })
}

function highSociety(s: Stage, t: number) {
  const [start, words] = lyricAt(t)
  const age = t - start, p = t / beat
  const a = Math.sin(p * Math.PI)
  const tiltUp = ease((t - 75.25) * 3.4), tiltDown = ease((t - 76.01) * 3.4)
  const equal = ease((t - 76.77) * 3.5)
  const dy = 78 * (tiltUp - 2 * tiltDown + equal)
  const shift = 0.73 * equal
  const gy = 501 + 28 * a - dy + 107 * equal
  const fy = 539 - 42 * a + dy + 98 * equal
  const dress = t < 75.28
  const swap = t >= 73.92 && t < 74.5
  const moves = t > 73.27 && dress
  const gx = 408 - a * 12, fx = 1165 + a * 21
  const ga = -0.045 + a * 0.088, fa = 0.12 - a * 0.126
  const scale = 0.445 + shift * 0.29 + (swap ? -0.036 : 0)
  const z = 1.61 + shift * 0.28 + (swap ? 0.54 : 0)
  s.page('paper', c => {
    fill(c, '#51ccd2')
    halftone(c, 0, 728, 667, 21, '#1889a847')
    glimmer(c, t, 16, '#fdf49a')
    if (t > 75.16) {
      at(c, 800, 752, Math.atan2(2 * dy, 764), 1, () => {
        box(c, -599, -16, 1198, 42, 15, '#ffe3a6', '#328d9f', 5)
        shape(c, 'M0 20 L-103 164 H103Z', dark)
      })
    }
    border(c, t)
    if (t < 75.28) {
      shadow(c, gx, 825, 169)
      shadow(c, fx, 800, 179)
    }
  })
  girl(s, t, gx, gy - 55 * (tiltUp - equal), scale, {
    action: moves || equal > 0.1 ? 'paw' : 'proud', mood: dress ? (moves ? 'sly' : 'bright') : equal > 0.1 ? 'wink' : 'shock',
    angle: ga, cat: true, mouth: voice(t) * 1.3, phase: p, outline: false,
  })
  fish(s, t, fx, fy, z, {
    mood: t < 75.27 ? 'flat' : equal > 0.1 ? 'smile' : 'shock', accessory: dress ? 'hat' : 'cat',
    angle: fa, mouth: t > 73.15 ? voice(t) * 1.53 : 0,
  })
  s.page('ink', c => {
    if (dress) hat(c, gx + 37 + 125 * ga, gy - 136, 0.21 + ga, pop((t - 71.38) * 4.3) * 0.58)
    if (t < 73.27) {
      punch(c, words, 800, 158, 126, age, { depth: teal, delay: 0.02 })
    } else if (t < 75.28) {
      punch(c, words.length > 4 ? '像模像样' : words, 800, 152, 169, age, { depth: dark, delay: 0.023 })
      if (words.length > 4) punch(c, '装得', 277, 154, 90, age, { angle: -0.1, depth: teal })
    } else if (t < 76.78) {
      const label = words.slice(0, -2)
      punch(c, label, 628, 143, 99, age, { depth: dark, delay: 0.01 })
      punch(c, words.slice(-2), 1116, 159, 178, age + 0.01, { ink: '#ffea84', depth: dark, delay: 0.03, angle: -0.06 })
    } else {
      punch(c, words, 800, 152, t < 77.59 ? 135 : 179, age, { depth: dark, delay: 0.026, spaced: 1.14 })
      if (t >= 77.59) {
        at(c, 767, 577, 0, pop((t - 77.59) * 5), () => {
          lettering(c, '=', 0, 0, 176, { face: 'Block', color: '#fff7a0', stroke: dark, weight: 13 })
        })
      }
    }
    const bars = clamp((t - 78.21) * 3.25) * 450
    c.fillStyle = '#122344'
    c.fillRect(0, 0, 1600, bars); c.fillRect(0, 900 - bars, 1600, bars)
  })
}

export function comparison(s: Stage, t: number) {
  if (t < 71.38) proof(s, t)
  else highSociety(s, t)
}