import { at, beat, box, clamp, ease, lettering, marks, navy, oval, paw, pop, shape, smooth, star, type Pen } from './ink'
import { girl } from './whale'
import { fish } from './fish'
import { cardboard, cloudBurst, fill, punch, shadow } from './paper'
import { tag } from './chorus'
import { rice } from './props'
import type { Stage } from './stage'

function blocks(c: Pen, x: number, y: number, scale: number, sprite: string[], colors: string[]) {
  sprite.forEach((row, j) => [...row].forEach((cell, i) => {
    if (cell === ' ') return
    c.fillStyle = colors[+cell]
    c.fillRect(x + i * scale, y + j * scale, scale + 0.6, scale + 0.6)
  }))
}

function street(c: Pen, scroll: number) {
  fill(c, '#94dcee')
  const tile = 16
  for (let i = 0; i < 7; i++) {
    const x = i * 368 - (scroll * 0.1) % 368
    blocks(c, x, 63 + (i % 2) * 102, tile, ['    0000  ', '  0000000 ', ' 000000000', '0000000000', '1111111111'], ['#fffdea', '#dbf6f4'])
  }
  for (let j = 0; j < 11; j++) {
    const x = 182 * j - (scroll * 0.22) % 182
    const y = 299 + (j * 97) % 118
    box(c, x, y, 183, 338, 0, j % 2 ? '#89b9d1' : '#bedbe1')
    for (let i = 0; i < 4; i++) box(c, x + 14 + i * 40, y + 22, 22, 27, 0, '#d3eee9')
  }
  for (let i = -1; i < 4; i++) {
    const x = i * 740 - (scroll * 0.604) % 740
    const color = ['#ffa782', '#ffcd7e', '#f7b49b'][(i + 3) % 3]
    box(c, x, 347, 588, 349, 0, color)
    box(c, x - 8, 344, 604, 18, 0, '#c68371')
    for (let j = 0; j < 4; j++) {
      const dx = x + 32 + j * 138
      box(c, dx, 385, 105, 78, 0, '#fff0d0')
      box(c, dx + 10, 392, 85, 60, 0, '#759cbd')
      box(c, dx + 45, 392, 11, 60, 0, '#fff0d0')
      box(c, dx + 16, 395, 9, 25, 0, '#bde9ee')
    }
    box(c, x + 30, 492, 535, 195, 0, '#4d7397')
    for (let j = 0; j < 12; j++) box(c, x + 8 + j * 48, 488, 49, j % 2 ? 35 : 45, 0, j % 2 ? '#fff0d0' : '#f46b59')
    box(c, x + 374, 530, 18, 159, 0, '#fff0d0')
    box(c, x + 351, 616, 13, 19, 0, '#ffc74f')
    box(c, x + 446, 564, 80, 67, 0, '#ffdb91')
    paw(c, x + 487, 597, 52, '#ee6b56', 0.29)
    box(c, x + 645, 465, 39, 222, 0, '#805549')
    blocks(c, x + 555, 361, 21,
      ['   0000   ', '  000000  ', ' 00000100 ', '0000001100', '0000000001', '1000000011', ' 11101111 ', '  111111  '], ['#60c78c', '#309e7b'])
  }
  box(c, 0, 678, 1600, 222, 0, '#645e82')
  box(c, 0, 677, 1600, 41, 0, '#fff0d0')
  box(c, 0, 713, 1600, 12, 0, '#efae6e')
  for (let i = 0; i < 27; i++) {
    const dx = i * 68 - scroll % 68
    box(c, dx, 678, 4, 40, 0, '#e4b08b')
    if (i % 2 === 0) box(c, dx, 818, 93, 11, 0, '#ffeb96')
  }
}

function coin(c: Pen, x: number, y: number, u: number) {
  at(c, x, y, 0.16, 1, () => {
    c.scale(0.15 + Math.abs(Math.cos(u)) * 0.85, 1)
    oval(c, 0, 0, 38, 38, '#ffb024', 0, '#b85b2f', 7)
    oval(c, 0, 0, 29, 29, '#ffe27c', 0, '#fff9bb', 5)
    paw(c, 0, 0, 41, '#e67917')
  })
}

// A single side-scrolling tracking shot. The jumps, pickups and HUD all derive
// from the same distance, so a seek can never leave already-collected coins.
export function arcade(s: Stage, t: number) {
  const u = t - 52.03
  const cycle = beat * 4
  const phase = (u - 0.36) / cycle
  const stride = Math.sin(t / beat * Math.PI * 2)
  const jump = phase > 0 && phase < 6 ? Math.max(0, Math.sin(phase * Math.PI * 2 - Math.PI / 2)) : 0
  const end = smooth((u - 9.81) / 0.74)
  const dive = clamp((u - 10.42) / 0.92)
  const settle = clamp((u - 11.28) / 0.37)
  const fly = clamp((u - 12.54) / 0.6)
  const scroll = Math.min(u, 10.53) * 501
  const boxX = 926 + Math.max(0, (10.5 - u) * 501)
  const dy = 500 - 196 * jump - 13 * Math.abs(stride) - 266 * Math.sin(dive * Math.PI) + 116 * dive
  const dx = 531 - 385 * (1 - ease(u * 2)) + 394 * smooth(dive)
  s.lookAt(800 + 34 * end, 450 + 64 * end, 1 + 0.21 * end + 0.11 * fly)
  s.page('paper', c => {
    street(c, scroll)
    shadow(c, dx, 692, 113 - jump * 49)
    for (let i = 0; i < 6; i++) {
      const d = i + 0.5 - phase
      const x = 531 + d * 501 * cycle
      if (d > 0.04 && x < 1700) coin(c, x, 288, 5 * u + i)
      if (d < 0.04 && d > -0.25) {
        star(c, 507, 290, (0.25 + d) * 434, '#fff185', 0.07)
        lettering(c, '+1', 509, 132 + d * 160, 78, { face: 'Pop', stroke: navy, weight: 8 })
      }
    }
    if (boxX < 1980) {
      shadow(c, boxX, 688, 205)
      shape(c, `M${boxX - 184} 596 L${boxX - 142} 435 h284 l46 161Z`, '#8a5041')
      if (u < 11.21) rice(c, boxX, 458 + 6 * stride, 0.96)
    }
  })
  const inBox = u > 11.2
  girl(s, t, dx, dy - 205 * settle, inBox ? 0.35 : 0.289, {
    action: inBox ? 'hold' : jump > 0.1 || (dive > 0 && !inBox) ? 'hop' : 'walk',
    flip: -1, angle: inBox ? 0.01 : 0.13 - jump * 0.31 + Math.sin(dive * Math.PI) * 0.48,
    mood: inBox ? 'joy' : end > 0.25 ? 'love' : jump > 0.2 ? 'star' : 'bright',
    mouth: jump * 0.95, phase: t * 2 / beat,
  })
  const chase = 1 - ease((u - 0.18) / 0.51)
  fish(s, t, 175 - chase * 326 + 415 * smooth((u - 10.23) / 1.33), 512 + 49 * Math.sin(t * 6.3) - 81 * end, 1.03, {
    flip: -1, mood: inBox ? 'shock' : 'grit', accessory: inBox ? 'splash' : undefined,
    angle: -0.13 + stride * 0.068,
  })
  s.page('ink', c => {
    if (boxX < 1980) {
      cardboard(c, boxX, 589 + Math.sin(settle * Math.PI) * 25, 0.92, Math.cos(u * 23) * (1 - settle) * 0.017)
      if (inBox) rice(c, boxX, 483 + Math.sin(u * 11) * 5, 0.68 * pop(settle))
      cloudBurst(c, boxX, 465, u - 11.15, 280)
      if (u > 11.45) {
        marks(c, 545, 287, 0.75, 1.4, '#fff277')
        at(c, boxX, 254 - 44 * pop((u - 11.53) * 3), 0, pop((u - 11.53) * 3), () => {
          lettering(c, 'GET!', 0, 0, 98, { face: 'Block', color: '#ffec75', stroke: navy, weight: 11, angle: -0.04 })
        })
      }
    }
    if (u < 10.29) {
      box(c, 49, 48, 221, 77, 7, '#192b4bdd')
      coin(c, 101, 87, 0.2)
      lettering(c, `x 0${clamp(Math.floor(phase + 0.54), 0, 6)}`, 193, 89, 45, { face: 'Block' })
    }
    if (u < 2.38 || (u >= 6.59 && u < 8.99)) {
      const second = u >= 6.59
      const start = second ? 6.59 : 0
      const age = u - start
      at(c, 1054, 137, -0.07, smooth((2.38 - age) * 5), () => {
        punch(c, second ? '絶対にそう' : '人は猫', 0, 0, 127, age, { depth: navy })
        at(c, 0, 118, 0, pop((age - 0.09) * 4), () => {
          tag(c, second ? '肯定是这样   /   ZETTAI NI SO' : '人是猫   /   HITO WA NEKO', 0, 0, 30)
        })
      })
    }
    if (u < 0.34) {
      c.fillStyle = '#f8ac30'
      c.fillRect(0, 0, 1600, 900 * (1 - ease(u * 3)))
    }
    if (fly > 0) {
      c.fillStyle = '#51ccd2'
      c.fillRect(0, -120 + 1020 * (1 - ease(fly)), 1600, 1020)
    }
  })
}