import { at, beat, box, clamp, dot, ease, halftone, lettering, line, marks, navy, oval, paw, pop, rad, shape, smooth, star, wash, white, type Pen } from './ink'
import { fish } from './fish'
import { girl } from './whale'
import { prop, rice } from './props'
import { fill, glimmer, punch } from './paper'
import { meadow } from './meadow'
import { voice } from './voice'
import type { Stage } from './stage'

const hull = '#122344'
function bridge(c: Pen, t: number) {
  const emerald = '#73f2df'
  fill(c, hull)
  glimmer(c, t, 59, white)
  shape(c, 'M-50 -10 H1650 V940 H-50Z M75 259 L266 46 H1334 L1525 259 V662 L1366 844 H234 L75 662Z', '#0a142c')
  const bevel = 'M95 266 L276 70 H1324 L1505 266 V662 L1346 830 H254 L95 662Z'
  shape(c, bevel, wash(c, '#1d5168', '#347e8b', 0, 870), '#6cbaca', 7)
  c.save()
  c.clip(new Path2D(bevel))
  for (let i = 0; i < 30; i++) {
    line(c, `M${i * 62} 0 v900 M0 ${i * 62} h1600`, '#a1e6ee21', 2)
  }
  at(c, 817, 456, 0, 1, () => {
    for (let i = 1; i <= 6; i++) oval(c, 0, 0, 82 * i, 82 * i, 'transparent', 0, '#a2fff133', 3)
    c.rotate(t * 2)
    const fan = new Path2D(); fan.moveTo(0, 0); fan.arc(0, 0, 538, 0, 0.64); fan.closePath()
    shape(c, fan, '#70ffeb22')
    line(c, 'M0 0 H538', '#b4ffff8b', 5)
  })
  for (let i = 0; i < 5; i++) box(c, 301 + i * 89, 124, 77, 10, 3, i < 3 ? emerald : '#408b9e')
  for (let j = 0; j < 13; j++) {
    const h = 17 + 85 * Math.sin(t * 6 + j * 3.8) ** 2
    box(c, 1133 + 24 * j, 538 - h, 16, h, 1, '#65dbbf80')
  }
  c.restore()
  shape(c, 'M522 0 H1097 L1376 851 H244Z', wash(c, '#a6ffe128', '#63fff311', 0, 850))
  for (const i of [-1, 1]) at(c, 800, 0, 0, 1, () => {
    c.scale(i, 1)
    for (let j = 0; j < 5; j++) {
      box(c, 730, 284 + 66 * j, 42, 45, 6, '#293859')
      box(c, 741, 295 + 66 * j, 20, 21, 3, (j + Math.floor(t / beat)) % 3 ? '#589eb7' : '#ffc985')
    }
  })
}

function consoleDesk(c: Pen, t: number) {
  shape(c, 'M-45 728 L159 652 H1441 L1645 728 V930 H-45Z', '#2a4871', '#091a33', 8)
  shape(c, 'M-20 744 H440 L558 832 H1042 L1160 744 H1620 V930 H-20Z', '#172441')
  for (const i of [-1, 1]) at(c, 800, 0, 0, 1, () => {
    c.scale(i, 1)
    line(c, 'M246 861 L350 783 H800', '#4ecfc9', 7)
    for (let j = 0; j < 7; j++) {
      box(c, 319 + j * 58, 697, 47, 16, 4, (j - Math.floor(t * 8)) % 4 ? '#5ee1d3' : '#ff9165')
    }
  })
  paw(c, 800, 743, 111, '#93fdf5')
}

function briefing(s: Stage, t: number) {
  const u = t - 78.51, close = t >= 81.57
  const sin = Math.sin(t / beat * Math.PI)
  s.lookAt(800, 450, close ? 1 + 0.019 * (u - 3.04) : 1.22 - 0.22 * ease(u * 0.45))
  s.page('paper', c => {
    bridge(c, t)
    if (close) {
      punch(c, '和那目中', 1145, 267, 122, t - 81.57, { depth: hull })
      punch(c, '无人的神情', 1145, 437, 111, t - 82.78, { depth: hull })
    } else {
      punch(c, '这独来独往', 602, 255, 123, u, { depth: hull, delay: 0.089 })
      punch(c, '的身影', 546, 420, 161, u - 1.12, { depth: hull, ink: '#b0ffdc' })
      for (let i = 0; i < 7; i++) paw(c, 289 + i * 96, 573 + 22 * Math.sin(i * 4), 56 * pop((u - 0.3 - i * 0.31) * 4), '#fff19f', 1.12)
    }
  })
  if (!close) {
    girl(s, t, 1168, 402 + 17 * sin, 0.739, {
      action: u < 1.47 ? 'point' : 'proud', mood: u < 2 ? 'bright' : 'wink', mouth: voice(t), angle: -0.05 * sin,
    })
    s.page('ink', c => consoleDesk(c, t))
    fish(s, t, 351, 718 + 20 * sin, 1.51, { accessory: 'bow', flip: -1, mood: 'neutral', angle: -0.11 })
  } else {
    s.page('ink', c => consoleDesk(c, t))
    girl(s, t, 1058, 725 + 28 * sin, 0.451, { action: 'stretch', mood: 'shock', mouth: voice(t) + 0.24, angle: -0.21 })
    fish(s, t, 351, 575 + 18 * sin, 2.87, { accessory: 'glasses', angle: -0.1, bowl: true, mouth: 0.48 * sin + 0.51 })
    s.page('thoughts', c => {
      const p = t - 81.57
      for (let i = 0; i < 3; i++) dot(c, 213 + 53 * i, 336 - i * 40, pop((p - 0.23 * i) * 3.2) * (11 + 6 * i), white)
      at(c, 490, 216, -0.06, pop((p - 0.63) * 4.8), () => {
        oval(c, 0, 0, 159, 91, white)
        rice(c, 0, 3, 0.866)
      })
      if (p > 1.53) lettering(c, '!!', 1260, 656, 106, { face: 'Block', angle: 0.19, color: '#fff277' })
      const r = 1200 * smooth((p - 3.07) * 3.15)
      if (r > 0) dot(c, 503, 293, r, '#91dbff')
    })
  }
  if (u < 0.42) s.page('wipe', c => {
    c.fillStyle = hull
    const h = 450 * (1 - ease(u / 0.42))
    c.fillRect(0, 0, 1600, h); c.fillRect(0, 900 - h, 1600, h)
  })
}

function saucer(c: Pen, t: number) {
  oval(c, 0, -72, 206, 58, '#dff5ff32')
  line(c, 'M-164 -49 Q-170 -123 -116 -184 M-98 -195 L-71 -210', '#f4faff9e', 11)
  shape(c, 'M-391 3 Q-354 109 0 118 Q354 109 391 3Z', wash(c, '#364c7e', '#1b2650', 24, 102), navy, 6)
  oval(c, 0, 10, 396, 72, '#5168a2', 0, navy, 7)
  shape(c, 'M-398 8 Q-378 -35 -204 -70 Q0 12 204 -70 Q378 -35 398 8 C369 69 -362 69 -398 8Z', wash(c, '#f7fdff', '#9ebaca', -77, 38), '#26365c', 5)
  line(c, 'M-377 20 Q-50 121 372 21', '#80fff2', 9)
  for (let i = -4; i <= 4; i++) {
    const y = 9 - i * i * 0.93
    oval(c, i * 79, y, 18, 12, '#293f71')
    oval(c, i * 79, y + 1, 13, 7, (i + Math.floor(t * 8)) % 3 ? '#9de8e8' : '#ffbd43')
  }
  oval(c, 0, 109, 113, 22, '#92ffeb', 0, '#399dbe', 8)
  oval(c, 0, 104, 89, 12, white)
}

function flight(s: Stage, t: number) {
  const u = t - 85.01, close = ease((t - 87.83) / 0.79)
  const flyAway = smooth((t - 89.55) / 0.71)
  const sx = 808 + 132 * Math.sin(u * 2.53) * (1 - close) - 96 * close + flyAway * 1803
  const sy = 295 + 40 * Math.sin(u * 4.25) + close * 311 - 680 * flyAway
  const scale = 0.84 + close * 1.31
  s.page('paper', c => {
    meadow(c, u, t, false)
    if (u < 0.23) {
      c.globalAlpha = 1 - ease(u * 4.4)
      fill(c, '#91dbff'); c.globalAlpha = 1
    }
    if (t < 88.3) {
      at(c, sx, sy + 54, 0, 1, () => {
        shape(c, 'M-82 0 H82 L293 358 Q0 422 -293 358Z', wash(c, '#ffffd6ea', '#e1ffd533', 0, 384))
        for (let i = 0; i < 5; i++) {
          const k = (i / 5 + t * 0.75) % 1
          oval(c, 0, 375 - k * 349, 282 - k * 215, 35 - k * 23, 'transparent', 0, '#fffed999', 5)
        }
        for (let j = 0; j < 3; j++) {
          const k = clamp((u - 0.5 * j) / 1.83)
          const a = t * 6 - j * 2.2
          const x = Math.sin(a) * 198 * (1 - k)
          const y = 337 - ease(k) * 368
          if (j === 0) rice(c, x, y, 0.86, 0.27 * Math.cos(a))
          else prop(c, j === 2 ? 5 : 0, t, x, y, 0.63, a)
        }
      })
    }
    at(c, sx, sy, 0, scale, () => {
      shape(c, 'M-214 -33 C-215 -305 215 -305 214 -33Z', wash(c, '#82e3f2', '#3878ab', -233, -61), '#253960', 7)
      halftone(c, 0, -96, 146, 9, '#fff7de5e')
    })
  })
  girl(s, t, sx - 51 * scale, sy - 104 * scale, 0.238 * scale, {
    action: 'paw', mood: close > 0.5 ? 'shock' : 'joy', mouth: voice(t), angle: 0.04 * Math.cos(t * 7),
  })
  fish(s, t, sx + 98 * scale, sy - 84 * scale, 0.54 * scale, {
    accessory: 'cat', mood: close > 0.5 ? 'flat' : 'smile', angle: 0.13, flip: -1,
  })
  s.page('ink', c => {
    at(c, sx, sy, 0, scale, () => saucer(c, t))
    if (t < 87.94) {
      punch(c, '这无法无天的行径', 800, 733, 116, u, { depth: navy, delay: 0.088 })
    } else {
      punch(c, '似曾相识', 805, 740, 140, t - 87.92, { depth: navy })
      if (close > 0.62) marks(c, 1180, 196, rad(147), 1.74, '#ffed70')
    }
    if (flyAway > 0.05) star(c, sx - 514, sy + 107, flyAway * 250, white)
  })
}

export function report(s: Stage, t: number) {
  if (t < 85.01) briefing(s, t)
  else flight(s, t)
}