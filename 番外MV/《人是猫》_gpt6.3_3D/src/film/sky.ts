import {
  BLOCK, circle, dimensional, emphasis, HAN, heart, INK, line, note, PAPER, pawprint, push,
  rect, sparkle, tweenColor, type, wash, YELLOW,
} from './art'
import { clamp, cos, frac, jump, mix, PI, pop, seed, sin, smooth, TAU } from './clay'
import { draw, oval, pen } from './face'
import { cloud } from './market'
import type { Shot } from './shot'

function cosmos(s: Shot, end = false) {
  const { f, t } = s
  const { c, w, h, l } = f
  wash(f, end ? '#292469' : '#101641', end ? '#7566c3' : '#3a3780')
  for (let i = 0; i < 190; i++) {
    const x = l + (seed(15 * i) * w + t * (5 + 9 * seed(i))) % w
    const y = f.t + seed(i + 101) * h
    const q = 1 + sin(t * 3 + i * .7)
    if (i % 11 === 0) sparkle(c, x, y, 7 + 8 * q, 5, i % 2 ? '#fff5ac' : '#d5eaff')
    else oval(c, x, y, .6 + q, .6 + q, i % 3 ? '#fffde5bd' : '#b5d7ffa8')
  }
  for (let k = 0; k < 3; k++) {
    const travel = frac(t * .19 + k / 3)
    const x = l - 204 + (w + 508) * (1 - travel)
    const y = f.t + h * .34 * travel + h * .27 * k
    const gradient = c.createLinearGradient(x, y, x + 215, y - 63)
    gradient.addColorStop(0, '#fffce1ad')
    gradient.addColorStop(1, '#ffe7ee00')
    oval(c, x, y, 5, 5, '#fff8e5da')
    draw(c, `M${x} ${y - 4} l256 -65 l-256 73Z`, gradient)
  }
}

function report(s: Shot) {
  const { f, tall, t, b, sway, punch } = s
  const { c, w, h, l } = f
  const a = b - 192
  wash(f, '#102557', '#115d87')
  const x = tall ? 800 : 885, y = tall ? 364 : 310
  const gradient = c.createRadialGradient(x, y, 20, x, y, 590)
  gradient.addColorStop(0, '#40e9e5be')
  gradient.addColorStop(1, '#6afadc00')
  oval(c, x, y, 652, 641, gradient)
  c.save()
  for (let i = l; i < l + w; i += 70) line(c, i, f.t, i, h + f.t, '#9fc7ff33', 2)
  for (let j = f.t; j < f.t + h; j += 70) line(c, l, j, l + w, j, '#9fc7ff33', 2)
  for (let i = 0; i < 4; i++) {
    c.setLineDash(i % 2 ? [5, 17] : [111, 6])
    c.lineDashOffset = 120 * t * (i % 2 ? 1 : -1)
    circle(c, x, y + 34, 254 + i * 39, '#96fff6a6', i % 2 ? 7 : 3)
  }
  c.restore()
  const screenX = tall ? 800 : 326, screenY = tall ? s.cap + 5 : 194
  type(c, '这独来独往', screenX, screenY, 79, PAPER, HAN)
  type(c, '的身影', screenX, screenY + 103, 99, '#ffed83', HAN)
  s.whale(x, y + mix(235, 13 * sway, pop(a / 1.6)), 1.45 + a * .012, {
    pose: 'salute', eyes: a < 4.38 ? 'proud' : 'shine', pitch: 4 * sway, tilt: 2 * sway,
  })
  const scan = (b * 104 % 813) - 40
  line(c, l + 43, scan, w + l - 43, scan, '#acffd4c4', 6)
  const board = tall ? 777 : 663
  rect(c, l, board, w, h, 0, '#23345f')
  rect(c, l, board, w, 13, 6, '#9fffff')
  for (let i = 0; i < 36; ++i) {
    const amount = 8 + 58 * (.5 + .5 * sin((t + i) * 9)) * seed(i)
    rect(c, x - 250 + 14 * i, board + 71 - amount, 9, amount, 4, '#88f5e0b9')
  }
  s.fish(tall ? 536 : 345, board - 89 + punch * 25, 1.9, a < 4 ? 'flat' : 'shock', -6 + 6 * sway, false, true, true, .18 + s.vocal * .16, 433)
  s.shadow = .25
}

function flyby(s: Shot) {
  const { f, tall, b, sway, t } = s
  const { c } = f
  const a = b - 200.7, move = smooth(a, 0, 8)
  cosmos(s)
  const px = (tall ? 668 : 438) + move * 86, py = (tall ? 474 : 440) + 46 * sin(t)
  const k = (tall ? 2.27 : 2.07) + .55 * move
  circle(c, px, py, 163 * k, '#68d8ff79', 13)
  circle(c, px, py, 167 * k, '#827cff66', 27)
  s.prop('globe', px, py, k, -19 + move * 8, -123 * move + 20, -8, -395)
  const x = tall ? 800 : 1224, y = tall ? s.cap : 213
  dimensional(c, '和那目中', x, y, 92, 486, -4)
  dimensional(c, '无人的神情', x, y + 117, 87, 548, -4, HAN, YELLOW)
  const u = frac(.03 + a * .112)
  const fx = mix(tall ? 1309 : 1743, tall ? 395 : 119, u)
  const fy = (tall ? 815 : 676) - 156 * sin(u * PI) + 41 * sin(u * TAU)
  for (let i = 0; i < 8; i++) {
    const x = fx + 90 * i
    sparkle(c, x, fy + 17 * sin(a + i * .45), 17 - i, 3 * i, '#fffac3')
  }
  s.prop('ufo', fx, fy, .78 + .38 * jump(u), -10 + sway * 4, t * 75, -9, 310)
  s.fish(fx - 170, fy + 19 * sway, .74, 'neutral', 11, true, true, false, 0, 672)
  s.shadow = .14
}

function meadow(s: Shot, golden: number) {
  const { c, w, h, l, t: top } = s.f
  const t = s.t, land = s.tall ? 713 : 612
  wash(s.f, tweenColor('#59bdfd', '#f99e98', golden), tweenColor('#fffecf', '#ffefb3', golden))
  const sx = s.tall ? 871 : 1174, sy = 95 + golden * 222
  oval(c, sx, sy, 139, 139, '#fff8bc54')
  oval(c, sx, sy, 106, 106, '#fff8bd')
  for (let j = 0; j < 9; ++j) {
    const x = l - 236 + (j * 561 + t * (9 + seed(j) * 15)) % (w + 478)
    const y = top + (land - top) * (.16 + seed(j + 10) * .58)
    cloud(c, x, y, 1.02 + seed(j - 27), j % 3 ? '#ffffeaa6' : '#ffffe7df')
  }
  const green = tweenColor('#54c79f', '#7aba83', golden)
  for (let i = 0; i < 8; i++) {
    const x = l + (i - .5) * w / 6
    const r = 160 + seed(i + 36) * 144
    oval(c, x, land + 24, r * 1.5, r, i % 2 ? '#6ccad6' : '#75d3bb')
  }
  for (let i = 0; i < 47; i++) {
    oval(c, l + i * w / 46, land - 27 + 46 * sin(i / 6), 61, 65 + seed(i) * 49, green)
  }
  rect(c, l, land - 20, w, h, 0, tweenColor('#9ae393', '#cee381', golden))
  oval(c, 873, land + 359, w, 317, tweenColor('#72d697', '#b5dc79', golden))
  for (let i = 0; i < 120; ++i) {
    const x = l + w * seed(i + 56), y = land + 5 + seed(i) * (h + top - land)
    const d = 2 + seed(i + 36) * 5
    const q = sin(i + 2.1 * t)
    if (i % 3) {
      oval(c, x, y, d, d * .6, i % 2 ? '#f6fcad' : '#54bc8a')
    } else {
      for (let j = 0; j < 5; ++j) {
        const a = j * TAU / 5
        oval(c, x + cos(a) * d + 3 * q, y + sin(a) * d, d * .69, d * .69, i % 5 ? PAPER : '#f8a5ac')
      }
      oval(c, x + 3 * q, y, d * .75, d * .75, '#ffb331')
    }
  }
}

function beam(s: Shot) {
  const { f, tall, b, sway } = s
  const { c } = f
  const a = b - 208.7, k = smooth(a, 3.3, 10.4)
  meadow(s, .08)
  const x = tall ? 799 : 862
  const y = (tall ? 281 : 266) + sway * 11
  const ground = tall ? 753 : 661
  const gradient = c.createLinearGradient(x, y, x, ground + 131)
  gradient.addColorStop(0, '#fffbc2')
  gradient.addColorStop(1, '#fff0ac47')
  draw(c, `M${x - 90} ${y} L${x - 244} ${ground + 12} Q${x} ${ground + 119} ${x + 245} ${ground} L${x + 87} ${y}Z`, gradient)
  for (let j = 0; j < 4; j++) {
    const up = frac(j * .25 + a * .14)
    c.beginPath()
    c.ellipse(x, mix(ground, y, up), 225 - up * 138, 18, 0, 0, TAU)
    c.strokeStyle = '#ffffdede'
    c.lineWidth = 5
    c.stroke()
  }
  const u = 1.43 + .05 * sin(a)
  s.prop('ufo', x, y, u, -7 + 4 * sway, -b * 11, -5)
  const gX = tall ? 493 : 326
  const fx = tall ? 1109 : 1375
  const rise = smooth(a, 4.6, 8.55)
  s.whale(gX, ground - 242 + 12 * sway, .78, { pose: 'taDa', eyes: a < 5 ? 'flat' : 'gasp', gaze: 1, yaw: 12, headTilt: -9 })
  s.fish(fx - 87 * k, ground - 56 - 111 * rise - 27 * sin(a * 2), 1.17, rise > .5 ? 'shock' : 'flat', sway * 7, true)
  s.prop('bowl', x, mix(ground - 44, y + 115, k), .87 - k * .28, 33 * sin(a), -44 * a, 8, 138)
  const captionX = tall ? 800 : 291
  if (a < 8.1) {
    dimensional(c, '这无法无天', captionX, tall ? s.cap - 56 : 118, 76, 498, -7)
    dimensional(c, '的行径', captionX, tall ? s.cap + 37 : 209, 81, 361, -7)
  } else {
    dimensional(c, '似曾相识', captionX, tall ? s.cap : 136, 92, 546, -6)
    emphasis(c, fx - 186, ground - 219, .98, -104, YELLOW)
    type(c, '?!', fx + 2, ground - 357, 108, PAPER, BLOCK, 11)
  }
  s.shadow = .22
}

export function expedition(s: Shot) {
  if (s.b < 200.7) report(s)
  else if (s.b < 208.7) flyby(s)
  else beam(s)
}

export function bridge(s: Shot) {
  const { f, b, t, tall, sway } = s
  const { c } = f
  meadow(s, smooth(b, 222, 254))
  const floor = tall ? 831 : 697
  s.shadow = .12
  if (b < 230) {
    // The saucer snatched the lunch, not the investigator.
    const k = smooth(b, 222, 230)
    const u = 815 + 295 * k
    s.prop('ufo', u, 213 - 176 * k, 1.19 - .69 * k, 16, -t * 38, -8)
    s.prop('bowl', u, 334 - 176 * k, .61, 8 * sway, 16, 5, -12)
    const x = 491 - 41 * k
    oval(c, x, floor, 154, 23, '#2676706e')
    s.whale(x, floor - 344, 1.05, { pose: 'wonder', eyes: 'gasp', lips: 'oh', yaw: 17, pitch: -7, headTilt: 17 * k, gaze: 1 })
    s.fish(tall ? 1118 : 1244, floor - 42 - 142 * k - 19 * sin(t * 3), 1.6, 'sad', -27, true)
    heart(c, 801, floor - 346, 35 * k, 15)
  } else if (b < 238) {
    const k = smooth(b, 230, 238)
    const x = tall ? 805 : 922, y = (tall ? 367 : 436) + 17 * sin(t * 2.3)
    s.fish(x + 44 * k, y, 2.96 + k * .47, k < .84 ? 'sad' : 'shock', -13 + 11 * k, true)
    const rx = x - 318, ry = y + 61
    for (let i = 0; i < 3; ++i) {
      const q = frac(t * .79 + i / 3)
      oval(c, rx - q * 129, ry + q * q * 202, 11 * (1 - q), 21 * (1 - q), '#fefadfca', -.48)
    }
    const enter = pop((b - 234.4) / 2)
    s.whale((tall ? 470 : 304) - (1 - enter) * 790, y + (tall ? 325 : 26), 1.5, {
      pose: 'reach', lips: 'tiny', eyes: 'soft', headTilt: -14, gaze: 1, yaw: 12, tilt: -9,
    })
    if (k > .8) sparkle(c, x - 307, ry - 230, (k - .8) * 200, 3, PAPER)
  } else if (b < 249) {
    const k = smooth(b, 238, 242), drop = smooth(b, 243, 247.2)
    const y = (tall ? 410 : 383) - jump(k) * 37
    const wx = (tall ? 568 : 498) + 35 * sin(t * 3.4)
    const hx = wx + 182, hy = y + 123
    const tipX = hx + mix(118, tall ? 271 : 446, k), tipY = hy - 407 - jump(k) * 86
    const hookX = tipX + 50 * cos(t * 5) * (1 - drop), hookY = tipY + 198 + drop * 208
    const linePath = `M${hx} ${hy} Q${hx + 65} ${tipY - 122} ${tipX} ${tipY}`
    pen(c, linePath, INK, 21)
    pen(c, linePath, '#ffc454', 10)
    pen(c, `M${tipX} ${tipY} Q${hookX + 30} ${hookY - 55} ${hookX} ${hookY}`, '#fffaea', 6)
    s.whale(wx, y, 1.24, { pose: 'reach', eyes: k < .9 ? 'squint' : 'shine', lips: 'cat',
      headTilt: -14 * k, yaw: 13, turn: 5, gaze: 1, jump: jump(k) })
    s.prop('ufo', hookX + drop * 841, hookY - 37 - drop * 536, .53, -13 - 48 * drop, 88 * t, -7, -421)
    s.prop('yarn', hookX, hookY - 18, .44, 44 * t)
    s.prop('bowl', hookX + 12, hookY + 46, .76, 23 * sway, 0, 5)
    s.fish(tall ? 1139 : 1351, floor - 199 - 32 * sin(t * 3), 1.25, 'shock', -8, true)
    if (drop > .1) emphasis(c, hookX + 58, hookY - 16, .96, -42, PAPER)
  } else {
    const q = smooth(b, 249, 253.2)
    const x = 617 + 18 * sin(t * 2), y = (tall ? 397 : 357) - 6 * q
    const fx = (tall ? 1052 : 1087) + 150 * (1 - q)
    s.whale(x, y, 1.68 + .08 * q, { pose: 'bowl', gaze: 1, eyes: q < .79 ? 'soft' : 'smile', lips: q < .42 ? 'tiny' : 'grin',
      left: [-36 + 82 * q, -121, 132, -26], right: [42 + 89 * q, -126, 125, 84],
      voice: .59, tilt: -2, headTilt: -7 - 7 * q, turn: 7, yaw: 4 })
    s.fish(fx, y + 81 + 20 * sin(t * 2.3), 1.88, q < .69 ? 'neutral' : 'smile', 7 * sin(t * 4), true, false, false, q * .86)
    const bx = x + 28 + 141 * q
    s.prop('bowl', bx, y + 188 + 12 * q, 1.05, -4, 0, 13, 217)
    if (q > .45) {
      const burst = pop((q - .45) * 2)
      s.prop('gift', 990, y - 178 + 19 * sin(t * 4), .83 * burst, 11 * cos(t * 3), 28 * sin(t * 5))
      for (let i = 0; i < 9; i++) {
        const p = frac(t * .41 + i * .34)
        heart(c, 800 + (i % 2 ? -1 : 1) * (482 + 145 * sin(i + t)), 683 - p * 700, 42 * jump(p) * burst, i * 4 - 15, '#ff8684', PAPER)
      }
    }
  }
  for (let i = 0; i < 21; ++i) {
    const y = f.t + (i * 277 - t * 32 + 13 * f.h) % f.h
    sparkle(c, f.l + seed(i) * f.w + sin(t + i) * 34, y, 5 + 9 * Math.abs(sin(i + t * 2)), 7, '#fffddd99')
  }
}

export function finale(s: Shot) {
  const { f, tall, b, t, sway, punch } = s
  const { c } = f
  const a = b - 291.6, answer = a >= 16
  cosmos(s, true)
  const tt = a % 16
  const k = smooth(tt, 0, 2.7)
  const y = tall ? s.cap + 33 : 139
  const letters = tt < 8 ? answer ? '絶対にそう' : '人は猫' : answer ? '谢谢观看' : '本鲸 × 笨鱼'
  const scale = .92 + .12 * pop((tt % 8) * 1.3)
  push(c, 800, y + 7 * sway, -3, scale)
  dimensional(c, letters, 0, 0, tt < 8 ? 128 : 96, tall ? 920 : 1134, 0, tt < 8 ? BLOCK : HAN, tt >= 8 ? YELLOW : PAPER)
  emphasis(c, 364, 0, .82, -17)
  emphasis(c, -364, 0, .82, 191)
  c.restore()
  const py = (tall ? 1280 : 1231) + 105 * cos(t)
  const px = 887 + 109 * sin(t * .75)
  circle(c, px, py, 670, '#b1e4fe4a', 29)
  s.prop('globe', px, py, 4.16, 11, a * 5, -13, -1111)
  const x = (tall ? 663 : 608) + 45 * sin(t * 2.3)
  const cy = (tall ? 379 : 397) + 21 * cos(t * 2.7) - 12 * punch
  const relaxed = answer && tt > 6
  s.whale(x, cy, 1.06 + .14 * k + (tall ? .23 : 0), {
    pose: relaxed ? 'sleep' : answer ? 'dance' : 'taDa', cat: 1, headTilt: 6 * sway, tilt: 8 * sin(t * 2.4),
    eyes: relaxed ? 'sleep' : tt < 8 ? 'happy' : 'wink', lips: relaxed ? 'tiny' : 'sing', jump: .72,
  })
  const fx = (tall ? 1025 : 1112) + 71 * cos(t * 1.88)
  const fy = cy + 56 + 56 * sin(t * 4.44)
  s.fish(fx, fy, 1.66, relaxed ? 'sleep' : 'smile', -8 + 10 * sin(t * 3), true, true, false, relaxed ? 0 : .61 * s.vocal)
  if (!relaxed) note(c, fx + 98, fy - 187, 47 + 5 * sway, 20, PAPER)
  else heart(c, fx, fy - 181, 49 + 7 * sway, -8, '#ff859d', PAPER)
  const off = clamp(a / 31.8)
  s.prop('ufo', f.l - 320 + off * (f.w + 640), 349 + 173 * cos(.9 * a), .46, sin(t) * 25, t * 50, 4, -552)
  for (let i = 0; i < 3; i++) pawprint(c, 216 + i * 122, 577 - i * 101, 29, 37, '#ffe7f624')
  s.shadow = .44
}