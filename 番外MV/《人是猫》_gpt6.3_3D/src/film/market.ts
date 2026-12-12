import {
  BLOCK, circle, confetti, type Ctx, dimensional, dots, emphasis, fill, HAN, heart, INK, line, note,
  PAPER, pawprint, push, rays, rect, sparkle, type, wash, YELLOW,
} from './art'
import { cos, frac, jump, mix, PI, pop, seed, sin, smooth } from './clay'
import { draw, oval } from './face'
import type { Shot } from './shot'

export function cloud(c: Ctx, x: number, y: number, scale: number, color = '#fffaf0') {
  push(c, x, y, 0, scale)
  draw(c, 'M-98 26 C-129 24 -120 -21 -83 -21 Q-72 -54 -36 -42 C-17 -108 64 -77 65 -25 Q95 -37 103 -3 C134 1 124 26 98 26 Z', color)
  c.restore()
}

function shop(c: Ctx, index: number) {
  const i = (index + 20) % 4
  const walls = ['#ffb587', '#ffd9a1', '#f59e8a', '#a6dad5']
  const colors = ['#ed5c50', '#5686d1', '#f28453', '#239fa2']
  const signs = ['饭团', '便利店', '拉面', '奶茶']
  const h = 430 + seed(index) * 154
  rect(c, 0, -h, 446, h, 9, walls[i])
  rect(c, 373, -h, 73, h, 4, '#6946721a')
  rect(c, -4, -h, 454, 16, 5, '#fff0bb')
  for (let k = 0; k < 5; k++) {
    rect(c, 20 + k * 83, -h + 45, 57, 85, 4, '#fff8de')
    rect(c, 26 + k * 83, -h + 52, 45, 72, 2, '#85accb')
    rect(c, 27 + k * 83, -h + 52, 43, 16, 0, '#6991bc')
    rect(c, 15 + k * 83, -h + 131, 65, 9, 1, '#ffedc5')
  }
  rect(c, 24, -238, 398, 230, 3, '#fff9dc')
  rect(c, 34, -228, 244, 189, 3, '#456799')
  for (let j = 0; j < 3; j++) {
    const x = 68 + j * 84
    line(c, x, -211, x, -161, '#192963', 4)
    oval(c, x, -155, 14, 18, '#ffe97f')
    rect(c, x - 20, -90, 43, 53, 10, ['#fea973', '#ff7968', '#f5e188'][j])
  }
  rect(c, 289, -222, 123, 214, 2, '#507595')
  oval(c, 317, -93, 8, 8, YELLOW)
  rect(c, 36, -344, 366, 79, 13, colors[i])
  type(c, signs[i], 209, -309, 51, PAPER)
  pawprint(c, 81, -305, 28, -18, PAPER)
  pawprint(c, 351, -305, 28, 18, PAPER)
  for (let j = 0; j < 11; j++) {
    const x = 12 + j * 38, color = j % 2 ? '#fff3db' : colors[i]
    rect(c, x, -265, 39, 55, 2, color)
    oval(c, x + 19, -212, 19, 17, color)
  }
}

export function street(s: Shot) {
  const { f, b, t, tall, step, sway } = s
  const { c, w, h, l } = f
  const a = b - 127.6
  const end = smooth(a, 28.4, 31.56)
  const race = a < 28.4 ? a : 28.4 + (a - 28.4) * (1 - .5 * (a - 28.4) / 4)
  const second = a >= 16
  const ground = tall ? 927 : 746
  wash(f, '#45c6ee', '#fff9cf')
  for (let i = 0; i < 8; i++) {
    const x = (i * 470 - race * 19 + w * 3) % (w + 530)
    cloud(c, l + x - 210, (tall ? -162 : 154) + sin(i) * 108, 1.2, '#fff7e3d9')
  }
  for (let i = 0; i < 14; ++i) {
    const start = (i * 208 - race * 36 + w * 3) % (w + 390)
    rect(c, start + l - 195, ground - 550 - cos(i * 15) * 126, 185, 780, 11, '#66afc476')
  }
  const d = race * 179
  for (let i = -1; i < w / 444 + 1; i++) {
    push(c, l + i * 446 - d % 446, ground - 90)
    shop(c, i + Math.floor(d / 446))
    c.restore()
  }
  rect(c, l, ground - 92, w, h, 0, '#fcdfab')
  rect(c, l, ground - 31, w, 39, 0, '#ffd086')
  rect(c, l, ground, w, h, 0, '#616790')
  for (let i = 0; i < w / 195 + 1; i++) {
    const x = l + i * 195 - race * 226 % 195
    rect(c, x, ground, 175, 22, 3, '#ffe9b7')
    rect(c, x, ground + 95, 125, 16, 2, '#eee1b8')
  }
  for (let i = 0; i < w / 876 + 1; i++) {
    const x = l + i * 876 - race * 192 % 876
    line(c, x, ground - 81, x, ground - 308, '#994d4c', 26)
    oval(c, x, ground - 358, 94, 109, '#32bd81')
    oval(c, x - 47, ground - 340, 67, 61, '#70d98a')
    oval(c, x + 54, ground - 343, 68, 65, '#6ed06d')
  }
  const local = a % 16
  const letterY = tall ? s.cap + 20 : 128
  if (local < 11.7) {
    const text = second ? '絶対にそう' : '人は猫'
    const z = pop(local * 1.25) * (1 - smooth(local, 8.25, 11.7))
    push(c, tall ? 800 : 988, letterY, -3, Math.max(.001, z))
    dimensional(c, text, 0, 0, tall ? 174 : 130, 890, 0, BLOCK)
    c.restore()
  }
  const key = a % 8
  const leaps = jump(smooth(key, 3.25, 6.35)) * (1 - end)
  const chaseY = ground - 27 - (tall ? 238 : 139) * leaps
  const gX = (tall ? 544 : 427) + (tall ? 46 : 106) * cos(a * .46) + end * 55
  const k = (tall ? .99 : .935) + .055 * sin(a * PI / 8)
  const fy = ground - 311 - 41 * sway - 47 * sin(a * .25)
  const fx = (tall ? 1101 : 1240) + sin(a * PI * .33) * 83 - 190 * end
  for (let j = 0; j < 7; j++) {
    const coin = gX + j * 216 - race * 215 % 216
    if (coin < gX + 90 || coin > w + l + 50) continue
    const cy = ground - 132 - 36 * cos(coin / 239 + b * .63)
    push(c, coin, cy)
    c.scale(.53 + Math.abs(cos(a * 3.14 + j)) * .47, 1)
    oval(c, 0, 2, 37, 37, '#d67d2b')
    oval(c, 0, -1, 34, 34, YELLOW)
    circle(c, 0, -1, 28, '#fff4ae', 5)
    pawprint(c, 0, 0, 20, 9, '#fa972c')
    c.restore()
  }
  const ballX = gX + mix(242 + (tall ? 70 : 149) * (1 + sin(a * 1.4)), 152, end)
  const ballY = ground - 71 - 146 * jump(frac(a * .5)) * (1 - end)
  oval(c, gX, ground - 28, 118 * k, 22 - 10 * leaps, '#5d363d61')
  oval(c, ballX, ground - 24, 55, 9, '#5d363d54')
  s.shadow = .24
  s.whale(gX, chaseY - k * 326 - (1 - end) * Math.abs(sway) * 38, k, {
    pose: end > .4 ? 'hug' : leaps > .3 ? 'taDa' : 'run', turn: 28 - 23 * end, tilt: -9 + step * 4 + end * 9,
    eyes: end > .4 ? 'smile' : leaps > .3 ? 'shine' : 'happy', gaze: 1, lips: local > 8 ? 'cat' : 'sing', jump: leaps,
  })
  s.fish(fx, fy + 98 * end, 1.42, a < 20 ? 'smile' : end > .5 ? 'neutral' : 'shock', 7 * sway, end > .47, true, false, s.vocal)
  s.prop('yarn', ballX, ballY - end * 82, .71, -race * 182)
  if (key > 1.72 && key < 4.61 && a < 28.6) {
    const gifts = ['bowl', 'stick', 'noodles', 'can'] as const
    const collectible = gifts[Math.min(3, Math.floor(a / 8))]
    const u = (key - 1.72) / 2.89
    const x = gX + mix(555, 125, u), y = ground - 396 - 81 * u
    const size = .62 * pop(u * 4) * (1 - smooth(u, .86, 1))
    oval(c, x, y, 115 * size, 115 * size, '#fff6ddcd')
    s.prop(collectible, x, y, size, 11 * sway, 16 * step)
  }
  if (leaps > .63) {
    sparkle(c, gX + 141, chaseY - 307, leaps * 44, 9, YELLOW, INK)
    sparkle(c, gX - 155, chaseY - 216, leaps * 29, 11)
  }
  if (key > 4.6 && key < 6.3 && a < 29.5) {
    const p = (key - 4.6) / 1.7
    type(c, '+1', gX + 174, ground - 420 - 145 * p, 69 * jump(p), YELLOW, BLOCK, 8)
  }
  if (end > .22) {
    confetti(f, t, 52)
    heart(c, gX, ground - 514, 58 * end)
  }
}

function turquoise(s: Shot) {
  const { f, t } = s
  fill(f, '#48cad0')
  const { c, w, h, l } = f
  dots(c, l + 36, f.t + 27, 519, '#ffffd94e')
  dots(c, w + l - 64, f.t + h, 555, '#d9ffff55')
  push(c, 800, 450, sin(t * 4) * .32)
  c.beginPath()
  c.strokeStyle = '#fffcde'
  c.lineWidth = 6
  const x = w * .465, y = h * .447
  c.moveTo(-x, -y)
  c.quadraticCurveTo(41, -y + 23 * s.sway, x, -y)
  c.quadraticCurveTo(x - 15, -41, x, y)
  c.quadraticCurveTo(22, y - 17 * s.sway, -x, y)
  c.quadraticCurveTo(-x + 17, 22, -x, -y)
  c.stroke()
  c.restore()
  s.shadow = .46
}

function samples(s: Shot) {
  const { f, b, t, tall, punch } = s
  const { c } = f
  const k = tall ? .93 : 1.25
  const captions = ['说白了', '泡面', '辣条', '充电线', '它们本质上就是', '罐头', '猫条', '毛线球']
  const hits = [160, 161.4, 163.42, 165, 167, 169.75, 171.2, 172.5]
  let idx = 7
  while (idx > 0 && b < hits[idx]) idx--
  const phrase = captions[idx]
  const a = b - hits[idx]
  const y = tall ? 417 : 484
  const titleY = tall ? s.cap + 38 : 188
  const ribbon = pop(a * 2.5)
  const gap = tall ? 293 : 452
  push(c, 800, titleY, -4, .78 + .22 * ribbon)
  dimensional(c, phrase, 0, 0, idx === 4 ? 116 : 137, tall ? 916 : 1172, 0, HAN, idx === 4 ? YELLOW : PAPER)
  emphasis(c, 147 + phrase.length * 43, -15, .8, -11)
  c.restore()
  const current = (idx >= 5 ? idx - 5 : idx - 1)
  const xs = 800 + (current - 1) * gap
  if (current >= 0 && idx !== 4) {
    const yy = y + (tall && current % 2 ? 110 : 0)
    oval(c, xs, yy + 61, k * 144, k * 144, '#e7fff736')
    sparkle(c, xs + 96 * k, yy - 51, 29, 13, YELLOW)
  }
  for (let i = 0; i < 3; ++i) {
    if (idx < i + 1) continue
    const swap = b >= hits[5 + i]
    const before = (['noodles', 'spicy', 'cable'] as const)[i]
    const after = (['can', 'stick', 'yarn'] as const)[i]
    const elapsed = b - (swap ? hits[5 + i] : hits[i + 1])
    const active = current === i && idx !== 4
    const wink = pop(elapsed / .75)
    const x = 800 + (i - 1) * gap
    const raise = y - 28 * jump(elapsed) + 53 + (tall && i === 1 ? 110 : 0)
    oval(c, x, raise + 125 * k, 113 * k, 13, '#237b9377')
    s.prop(swap ? after : before, x, raise, k * wink * (active ? 1.2 : .96), 9 * sin(i + t * 3) - (i === 1 ? 13 : 0),
      284 * (1 - wink) + 14 * sin(PI * b / 2), active ? 15 : 10, 0)
  }
  const peek = pop((b - 165.28) / 2)
  if (peek > 0) s.fish(tall ? 819 : 1374, (tall ? 901 : 742) + 11 * punch, peek, idx > 4 ? 'smile' : 'neutral', 5 + sin(b) * 13, true, false, false, 0, 497)
  if (idx === 0) {
    s.whale(800, 528 + 27 * punch, 1.39, { pose: 'salute', eyes: 'wink', lips: 'cat', headTilt: -14 })
  }
}

function compare(s: Shot) {
  const { b, t, sway, f, tall, step } = s
  const { c } = f
  const lines = [
    [174, '无论说得多上流'], [176.65, '猫咪就是喜欢'], [179.1, '装模作样'],
    [180.56, '大模大样'], [182, '装得像模像样'], [184.5, '觉得我们多高尚'],
    [186.7, '它们多低档'], [188.6, '到头来还不是'], [190.55, '一模一样'],
  ] as const
  let i = 8
  while (i > 0 && b < lines[i][0]) i--
  const [at, text] = lines[i]
  const punch = jump((b - at) * 1.9)
  const done = i === 8
  const pos = i < 2 ? 0 : i === 2 || i === 5 ? -1 : i === 3 || i === 6 ? 1 : 0
  if (done) rays(f, 800, 490, '#b3fff880', t * 8, 15)
  const headline = done ? YELLOW : PAPER
  const tx = 800 + pos * (tall ? 22 : 52), ty = tall ? s.cap + 66 : 141
  const k = (tall ? 1.28 : 1) * (1 + (done ? .115 : 0))
  push(c, tx, ty, -.8 + 2.75 * pos, 1 + .102 * punch)
  dimensional(c, text, 0, 0, text.length > 4 ? 113 : 152, tall ? 891 : 1142, -2, HAN, headline)
  c.restore()
  const x1 = tall ? 538 : 353, x2 = tall ? 1075 : 1222
  const y = tall ? 565 : 483
  const raise = i === 5 ? -42 : i === 6 ? 66 : 0
  const equal = i > 3
  const offset = equal ? 21 * sway : -22 * sway
  for (const x of [x1, x2]) {
    const high = x === x1 ? Math.min(0, raise) + 56 : Math.max(raise, 0)
    oval(c, x, y + 289, tall ? 213 : 240, 37, '#1da8b3')
    rect(c, x - 200, y + 151 + high, 400, 125 - high, 3, '#ffb76d')
    oval(c, x, y + 273, 200, 31, '#ffb76d')
    oval(c, x, y + 151 + high, 200, 38, '#ffeab6')
    oval(c, x, y + 150 + high, 172, 24, '#cf91516b')
  }
  const girlSize = tall ? 1.14 : .885
  const gy = y + 207 + Math.min(0, raise) - 331 * girlSize - 9 * s.punch
  s.whale(x1, gy, girlSize, {
    eyes: done ? 'shine' : i === 7 ? 'flat' : 'proud', headTilt: 3 + 4 * step, tilt: pos * 3 + sway * 4,
    pose: done ? 'paws' : equal ? 'bowl' : 'salute', hat: !done, shades: i >= 2 && i <= 4, gaze: 1, turn: 7,
  })
  s.fish(x2, y + 9 + offset + Math.max(0, raise), tall ? 1.61 : 1.83, done ? 'smile' : i === 7 ? 'flat' : 'grit',
    sway * 6, true, equal || i < 2, !done, s.vocal)
  if (equal) s.prop('bowl', x1 + 18, gy + 127 * girlSize, .59 * girlSize, 3 * sway, 0, 9, 148)
  if (!tall) {
    if (done) heart(c, 800, y, 89, 4, '#ff5d7a', PAPER)
    else if (equal) {
      push(c, 800, y - 60, 5 * sin(b))
      for (const d of [-1, 1]) {
        rect(c, -82, 31 * d - 22, 158, 50, 7, INK)
        rect(c, -73, 31 * d - 18, 144, 33, 4, YELLOW)
      }
      c.restore()
    } else dimensional(c, '?', 800, y + 28, 188, 176, 5 * sin(b), BLOCK, YELLOW)
  } else note(c, 801, y - 160, 54, 10, INK)
  for (const d of [-1, 1]) sparkle(c, 800 + d * (tall ? 384 : 592), y - 65, 19 * k + punch * 12, 13)
  s.shadow = .29
}

export function rap(s: Shot) {
  turquoise(s)
  if (s.b < 174) samples(s)
  else compare(s)
}