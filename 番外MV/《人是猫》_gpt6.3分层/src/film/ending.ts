import { at, beat, dot, ease, halftone, heart, lettering, line, mango, marks, mix, navy, paw, pop, rad, shape, smooth, star, TAU, white, type Pen } from './ink'
import { tag } from './chorus'
import { girl } from './whale'
import { fish } from './fish'
import { cardboard, fill, glimmer, globe, puff, punch, rays } from './paper'
import { rice } from './props'
import { logotype, latin } from './title'
import type { Stage } from './stage'

function sky(c: Pen, t: number) {
  const dusk = c.createLinearGradient(0, 0, 40, 900)
  dusk.addColorStop(0, '#171d50')
  dusk.addColorStop(0.5, '#324492')
  dusk.addColorStop(0.8, '#777dce')
  dusk.addColorStop(1, '#ffb5c9')
  fill(c, dusk)
  glimmer(c, t, 93)
  for (let i = 0; i < 4; i++) {
    const v = (t * 0.21 + i / 4) % 1
    if (v > 0.32) continue
    at(c, 1580 + i * 100 - v * 7830, 114 + i * 71 + 1370 * v, -0.235, 1, () => {
      const fade = c.createLinearGradient(0, 0, 548, 0)
      fade.addColorStop(0, '#ffeb95'); fade.addColorStop(1, '#ffeff400')
      shape(c, 'M0 -9 L540 -4 V5 L0 9Z', fade)
      star(c, 0, 0, 39, '#fff7b4')
    })
  }
  for (let i = 0; i < 10; i++) puff(c, i * 233 - (t * 72 % 233), 779 - 59 * Math.cos(i), 2.2, '#8785cf')
}

function drift(s: Stage, t: number) {
  const u = t - 118.47
  const enter = ease(u * 0.73)
  const second = smooth((t - 123.15) / 2.21)
  const x = mix(1144, 408, second) + Math.sin(t * 1.3) * 42
  const y = 525 + 39 * Math.cos(2.2 * u) + (1 - enter) * 748 + 93 * Math.sin(second * Math.PI)
  const angle = Math.sin(t * 1.86) * 0.073
  const asleep = t > 126.52
  const close = 1.31 + Math.sin(second * Math.PI) * 0.38
  s.page('paper', c => {
    sky(c, u)
    globe(c, 377 - 663 * second, 414 - u * 24, 219 + u * 3, u)
    if (second > 0.01) {
      at(c, 1577 - 258 * second, 177, -0.21, second * 0.79, () => {
        shape(c, 'M20 -136 C-201 -90 -142 152 24 135 Q108 128 139 39 Q-35 91 20 -136Z', '#ffefae')
        star(c, 64, -56, 57, '#ffe672', 0.2)
      })
    }
    at(c, x, y, angle, close, () => {
      line(c, 'M198 24 Q318 12 359 83 T588 72', '#fc91ad', 9)
      line(c, 'M-199 16 Q-275 76 -356 36 T-573 97', '#fc91ad', 9)
      shape(c, 'M-217 43 L-182 -97 H182 L217 43Z', '#8e4f61', '#783f47', 5)
    })
  })
  const lean = Math.sin(t * 2) * 0.031
  girl(s, t, x - 68 * close, y - (asleep ? 129 : 151) * close, 0.402 * close, {
    mood: asleep ? 'sleep' : u < 2.5 ? 'star' : u < 5 ? 'joy' : 'bright',
    flip: -1, action: 'hold', mouth: asleep ? 0 : 0.45 + 0.29 * Math.cos(u * Math.PI / beat),
    angle: asleep ? 0.225 + lean : 0.061 + lean, cat: true,
  })
  fish(s, t, x + close * 99, y - close * (asleep ? 108 : 112 + 13 * Math.sin(t * 3.3)), close * 0.855, {
    mood: asleep ? 'sleep' : u > 2.23 ? 'smile' : 'neutral', accessory: 'cat', angle: asleep ? -0.23 : -0.09 + 0.06 * Math.cos(u * 4),
  })
  s.page('ink', c => {
    at(c, x, y, angle, close, () => {
      if (!asleep) rice(c, -15, -58, 0.6, -0.03)
      cardboard(c, 0, 53, 1)
      paw(c, -115, 77, 67, '#fff6d5', -0.21)
      if (asleep) {
        for (let i = 0; i < 3; i++) {
          const z = (u * 0.4 + i / 3) % 1
          c.globalAlpha = Math.sin(z * Math.PI)
          lettering(c, 'Z', 154 + 67 * z, -195 - 93 * z, 23 + z * 36, { face: 'Pop', angle: 0.18 })
        }
      } else if (u > 2.12) {
        const r = (u - 2.12) / 3.7
        heart(c, 75 + 22 * Math.sin(t * 4), -181 - r * 64, 36 * pop(r * 6), '#ff88a0', 0.14, white)
      }
    })
    for (let i = 0; i < 8; i++) puff(c, 366 * i - 172 - u * 42, 891 - Math.cos(i * 3) * 52, 2.6, '#d2d4ff')
    if (second < 0.6) {
      c.globalAlpha = 1 - smooth(second / 0.27)
      punch(c, '人は猫', 409, 367, 213, u - 0.21, { angle: -0.11, depth: navy, delay: 0.155 })
      at(c, 445, 548, -0.09, pop((u - 0.76) * 2.86), () => tag(c, '人是猫   /   HITO WA NEKO', 0, 0, 36))
    } else {
      punch(c, '絶対にそう', 1170, 402, 136, t - 125.09, { angle: -0.075, depth: navy, delay: 0.117 })
      at(c, 1170, 545, -0.075, pop((t - 125.74) * 3), () => tag(c, '肯定是这样   /   ZETTAI NI SO', 0, 0, 33))
    }
    c.globalAlpha = 1
    const r = 1280 * smooth((t - 129.76) / 0.72)
    if (r > 0) dot(c, 488, 428, r, mango)
  })
}

function finale(s: Stage, t: number) {
  const u = t - 130.48
  const bop = Math.sin(u * TAU)
  s.page('paper', c => {
    fill(c, mango)
    rays(c, 800, 433, t, '#ffe36265')
    halftone(c, 1600, 0, 506, 18, '#f584208a')
    glimmer(c, t, 21, '#fff5c2')
    logotype(c, 800, 387, 1.12, -0.076, [0, 1, 2].map(i => pop((u - i * 0.086) / 0.36)))
    at(c, 800, 173, -0.054, pop(u * 3.7), () => tag(c, '调查结论', 0, 0, 50))
    at(c, 823, 593, -0.07, pop((u - 0.36) * 3), () => latin(c, 0, 0, 1.12, 0))
    if (u > 0.6) marks(c, 1214, 281, rad(143), 1.32, white)
  })
  girl(s, t, 156 + 61 * pop(u * 1.92), 637 + 11 * bop + 753 * (1 - ease(u * 2.23)), 0.688, {
    mood: 'wink', action: 'cover', angle: 0.21, outline: true, shadow: 9, mouth: 0.85,
  })
  fish(s, t, 1351, 673 - 24 * bop + (1 - ease(u * 1.84)) * 548, 1.63, {
    mood: 'smile', accessory: 'cat', angle: -0.21, bowl: true, outline: true, shadow: 5,
  })
}

export function ending(s: Stage, t: number) {
  if (t < 130.48) drift(s, t)
  else finale(s, t)
}