import {
  circle, type Ctx, dimensional, dots, emphasis, fill, HAN, LATIN, line, note, PAPER,
  pawprint, push, rays, rect, sparkle, tweenColor, type, wash, YELLOW,
} from './art'
import { clamp, cos, jump, mix, pop, seed, sin, smooth } from './clay'
import { draw, oval, pen } from './face'
import type { Shot } from './shot'

function ringtone(s: Shot) {
  const { f, b, t, sway, step, tall } = s
  const c = f.c
  const a = b - 31.6
  const entering = pop(a / 1.26)
  const end = smooth(b, 47.35, 48.16)
  const dispatch = b >= 41.2
  wash(f, '#573695', '#a95cc7')
  const cx = tall ? 800 : 835
  const cy = (tall ? 454 : 426) + (1 - entering) * f.h - end * 1400
  for (let i = 0; i < 5; i++) {
    const r = (i * 173 + a * 95) % 868
    circle(c, cx, 495, Math.max(2, r), '#f4c5ff38', 11 - i)
  }
  for (let i = 0; i < 22; i++) {
    sparkle(c, f.l + seed(i + 1) * f.w, f.t + seed(i + 183) * f.h, 6 + 14 * seed(i + 82) + 4 * sin(i + t * 2), 0, '#e7d9ff96')
  }
  const rise = pop(b - 32.4)
  const title = b < 37 ? '叮咚' : b < 41.2 ? '收到总部命令' : b < 43.55 ? '前往蓝星' : '调查人类习性'
  const color = b < 37 || b >= 43.55 ? PAPER : '#ffdd50'
  if (tall) {
    dimensional(c, title, 800, s.cap - 8 + (1 - rise) * 90, title.length === 2 ? 243 : 135, 910, -4, HAN, color)
  } else if (b < 37) {
    const popB = pop(b - 33.45)
    dimensional(c, '叮', 376, 261, 300 * Math.max(rise, .001), 341, -12)
    dimensional(c, '咚', 1274, 288, 304 * Math.max(popB, .001), 361, 9)
    for (let i = 0; i < 4; i++) {
      const h = i < 2 ? '叮' : '咚'
      if (b > 34.28 + i * .44) type(c, h, 1121 + 106 * i, 573 + 45 * sin(i * 4 + a), 84, '#4d277e')
    }
  } else {
    const rows = dispatch ? [title.slice(0, 2), title.slice(2)] : ['收到', '总部命令']
    rows.forEach((text, i) => {
      const ease = pop((b - (dispatch ? (b >= 43.55 ? 43.55 : 41.2) : 37) - i * .18) * 2)
      dimensional(c, text, 1256 + (1 - ease) * 715, 326 + i * 160 + 12 * step, i ? 117 : 138, 460, -7, HAN, color)
    })
  }
  if (dispatch) {
    const globeSize = pop((b - 41.18) / 1.05)
    s.prop('globe', tall ? 946 : 305, (tall ? 816 : 336) + 17 * sway, 1.06 * globeSize, 14, -148 + (b - 40) * 15, 3, -260)
  }
  const fishX = tall ? 507 : 344
  const fishY = (tall ? 863 : 637) + 25 * sway
  s.fish(fishX, fishY + 530 * (1 - entering), 1.36, b < 37 ? 'smile' : 'grit', 9 + step * 4, false, false, false, s.vocal)
  note(c, fishX - 140, fishY - 165, 47, -21 + 9 * sway, YELLOW)
  const shaking = b < 37 ? sin(a * 15) * 6.5 : sin(t * 5) * 3
  const scale = tall ? 1.43 : 1.23
  const device = s.prop('phone', cx + 5 * shaking, cy + 10 * step, scale, shaking - 6, -11 + 8 * sway, -6, 42)
  device.userData.notify(b < 33.45 ? 0 : b < 40.76 ? 1 : b < 43.25 ? 2 : 3)
  for (const d of [-1, 1]) {
    push(c, cx + d * 193, cy - 213, 9, d)
    for (let j = 0; j < 3; j++) {
      const w = 26 * j + 8 * step
      pen(c, `M${w} -62 q47 51 15 131`, j === 2 ? '#f0bafe' : PAPER, 11 - 2 * j)
    }
    c.restore()
  }
}

function sleep(s: Shot) {
  const { f, b, t, sway, tall } = s
  const { c } = f
  const a = b - 48.16
  const surprise = smooth(b, 54.73, 55.33)
  const waking = pop(a / 1.15)
  const x = tall ? 800 : 991
  const y = (tall ? 416 : 355) + (1 - waking) * 310 - surprise * 46 + 9 * sin(t * 3.7)
  wash(f, tweenColor('#513488', '#5bcedc', surprise), tweenColor('#ad72c7', '#9de1c3', surprise))
  for (let i = 0; i < 37; i++) {
    sparkle(c, f.l + seed(i + 21) * f.w, f.t + seed(i + 8) * f.h, 12 + sin(t * 4 + i) * 7, 0, '#ffe99fb3')
  }
  const phrase = b < 52.9 ? '惺忪' : surprise > .4 ? '哈～' : '困倦还未清零'
  const tx = tall ? 800 : 312
  const ty = tall ? s.cap : 248
  if (phrase.length > 2 && !tall) {
    dimensional(c, '困倦还未', tx, ty - 100, 106, 471, -7, HAN, '#ffdc7b')
    dimensional(c, '清零', tx, ty + 77, 166, 385, -6)
  } else dimensional(c, phrase, tx, ty + sway * 12, phrase.length > 2 ? 144 : 207, tall ? 896 : 565, -8)
  if (surprise < .1) for (let i = 0; i < 3; i++) {
    const q = (a * .26 + i / 3) % 1
    push(c, x + 197 + 155 * q, y - 101 - 263 * q, 12 * sway - 8)
    c.globalAlpha = jump(q)
    type(c, 'Z', 0, 0, 52 + 70 * q, PAPER, LATIN)
    c.restore()
  }
  const bedY = tall ? 792 : 704
  for (const d of [-1, 1]) {
    push(c, x + d * 222, bedY - 206, d * 8)
    rect(c, -230, -119, 460, 295, 96, '#eeccf4')
    rect(c, -196, -100, 400, 244, 80, '#ffdfec')
    c.restore()
  }
  s.whale(x + 10 * sway, y, tall ? 1.72 : 1.57, {
    pose: 'sleep', cat: 0, eyes: surprise > .3 ? 'gasp' : b < 50.4 ? 'sleep' : 'flat',
    lips: b > 53.98 ? 'oh' : 'cat', pitch: 6, headTilt: -10 + 6 * sin(t * 2.63),
    left: [-39, -104, 171, -35], right: [19, -102, 171, 28],
  })
  s.prop('bed', x - 60, bedY + 6 * cos(t * 3), 1.16, -4, -4, 8, 27)
  const flip = smooth(b, 54.5, 55.5)
  if (flip < 1) s.prop('case', x - 15 + 398 * flip, y + 154 - 222 * jump(flip) + flip * 854, .31, 5 + 440 * flip, 13, 0, 245 + 320 * flip)
  const fx = tall ? x - 294 : 432
  const fy = bedY - 96 - 115 * jump(smooth(b, 54.8, 55.81))
  s.fish(fx, fy, 1.33, surprise > .4 ? 'shock' : 'sleep', -13 + 4 * sway, false, true, false, 0, 648)
}

function disguise(s: Shot) {
  const { f, b, tall, sway, t } = s
  const { c } = f
  const incoming = pop((b - 56.2) / 1.5)
  const peep = pop((b - 59.21) / 1.34)
  wash(f, '#65cfce', '#9ceac9')
  dots(c, f.l, f.t, 465, '#fff4b375')
  for (let i = 0; i < 20; ++i) {
    oval(c, f.l + i * f.w / 19, 798 + cos(i * 3.64) * 47, 178, 112, '#32b387')
    const x = f.l + i * f.w / 19 + 86 * sin(t + i)
    const y = f.t + (t * 147 + i * 333) % f.h
    oval(c, x, y, 22, 7, '#d7ec80', t + i)
  }
  const trunk = tall ? 1031 : 1212
  const txt = b < 59.45 ? '披上伪装' : '秘密潜行'
  const xpos = tall ? 800 : 369
  const ypos = tall ? s.cap : 333
  dimensional(c, txt, xpos, ypos + 8 * sway, tall ? 165 : 126, tall ? 851 : 570, -6)
  if (b > 59.45) s.tape('开始', xpos - 156, ypos - 127, 50, -8)
  for (let j = 0; j < 3; ++j) {
    if (b - 61 > j * .61) pawprint(c, xpos - 126 + j * 128, ypos + 173 - (j % 2) * 53, 42, 33 + 12 * j, '#fff6c2')
  }
  const x = trunk - 235 * incoming - (tall ? 97 : 112) * peep
  const y = (tall ? 648 : 447) + 14 * sway
  s.whale(x, y, 1.44, { cat: pop((b - 57.5) / 1.15), eyes: peep > .23 ? 'proud' : 'squint', lips: 'cat',
    pose: 'wonder', headTilt: 9, tilt: 23 - 8 * sway, yaw: -13, shades: b > 59.65 })
  s.prop('tree', trunk, tall ? 739 : 532, tall ? 1.09 : 1.45, -4, 0, 0, 280)
  s.fish(tall ? 1081 : 1417 - 40 * peep, (tall ? 838 : 664) + 18 * sway, 1.12 * pop((b - 58) * .9), 'flat', -16, true, false, true, 0, 582)
  if (peep > 0) emphasis(c, x - 78, y - 183, peep, -125)
}

// A sliding evidence photo: the paper, string and scenery are vectors. The two
// performers remain full 3D and can step out over the white border.
function photo(c: Ctx, number: number, t: number) {
  rect(c, -492, -322, 984, 683, 3, '#277a716e')
  rect(c, -501, -338, 984, 683, 3, '#fffdf7')
  c.save()
  c.beginPath()
  c.rect(-468, -303, 915, 569)
  c.clip()
  rect(c, -470, -304, 922, 590, 0, ['#abe5ff', '#ffbf4f', '#f8b9b8'][number])
  if (number === 0) {
    oval(c, 259, -153, 72, 72, '#fff8ac')
    for (let i = 0; i < 10; i++) {
      const x = i * 115 - 500 - (t * 39 % 118)
      const y = -156 + 92 * sin(i * 4)
      rect(c, x, y, 115, 350, 7, i % 2 ? '#ffad88' : '#fff0c5')
      for (let j = 0; j < 9; j++) rect(c, x + 15 + (j % 3) * 33, y + 24 + 45 * Math.floor(j / 3), 20, 28, 5, '#76759b')
    }
    rect(c, -472, 100, 948, 212, 0, '#636483')
    rect(c, -472, 81, 948, 33, 0, '#e6c0a0')
    for (let i = -4; i < 5; ++i) {
      const x = i * 132 - 42
      draw(c, `M${x} 137 h70 l39 111 h-92 Z`, '#f6f0df')
    }
    for (const x of [-350, 365]) {
      line(c, x, 93, x, -88, '#744845', 26)
      oval(c, x, -109, 85, 105, '#53bb92')
    }
  } else if (number === 1) {
    for (let j = 0; j < 23; j++) {
      push(c, 0, 0, j * 360 / 23 + t * 8)
      draw(c, 'M0 0 L-48 -620 H48Z', '#ffd76e')
      c.restore()
    }
    sparkle(c, -381, -72, 62, 1)
    sparkle(c, 328, 4, 36, 11)
  } else {
    for (let i = -4; i < 4; ++i) rect(c, 127 * i, -308, 77, 655, 0, '#ffccba')
  }
  c.restore()
  pen(c, 'M-800 -610 Q-200 -55 720 -570', '#e15762', 8)
  rect(c, -31, -372, 54, 107, 7, '#ffc167')
  line(c, -27, -311, 19, -311, '#db7443', 8)
  for (let i = 0; i < 3; ++i) pawprint(c, i * 66 - 68, 303, 15, 17 * (i - 1), i === number ? '#ff696b' : '#e2dce5')
}

function album(s: Shot) {
  const { f, b, t, tall, sway, punch } = s
  const { c } = f
  const index = Math.min(2, Math.floor((b - 64.8) / 8))
  const a = b - 64.8 - index * 8
  const landing = pop(a / .9)
  const tilt = [-4, 5, -3][index] - 22 * (1 - landing)
  const x = (tall ? 800 : 641) + (landing - 1) * f.w
  const y = tall ? 555 : 436
  const phrase = ['这独来独往的身影', '和那目中无人的神情', '这无法无天的行径'][index]
  wash(f, '#56c8b9', '#77d1c3')
  for (let i = 0; i < 2; i++) {
    push(c, x + 19 * i, y, tilt + (i ? 9 : -13))
    rect(c, -490, -316, 982, 653, 3, '#dbffed80')
    rect(c, -451, -285, 901, 557, 3, '#77d7c6')
    c.restore()
  }
  push(c, x, y, tilt)
  photo(c, index, t)
  c.restore()
  if (tall) {
    dimensional(c, phrase, 800, s.cap + 69, 100, 944, -4)
  } else {
    for (let i = 0; i < phrase.length; i++) {
      const k = pop((a - .17 * i) / .68)
      const y = 430 + (i - (phrase.length - 1) * .5) * 80
      if (k > .001) type(c, phrase[i], 1352 + 6 * sin(i + t), y, 66 * k, PAPER, HAN, 6, '#309886')
    }
    pawprint(c, 1509, 118, 53, 32, '#b0f1d889')
    pawprint(c, 1237, 742, 62, -29, '#b0f1d889')
  }
  s.shadow = .36
  if (index === 0) {
    const walk = mix(-267, 247, clamp(a / 8))
    oval(c, x + walk, y + 168, 140, 22, '#3034515e')
    s.whale(x + walk, y - 126 - 18 * punch, .92, { pose: 'walk', turn: 32, gaze: 1,
      eyes: 'proud', headTilt: -9, lips: 'tiny', tilt: 5 * sway, beat: b * 1.43 })
  } else if (index === 1) {
    s.fish(x - 160, y - 26 + sway * 27, 1.93, 'grit', 18, false, false, true)
    s.whale(x + 235, y - 106 + sway * 13, .99, { pose: 'wonder', tilt: -6, gaze: -1, eyes: 'flat', lips: 'pout', headTilt: -11 })
    emphasis(c, x - 316, y - 144, .93, 216)
    type(c, '?', x + 379, y - 203 + sway * 13, 122, PAPER, LATIN, 10)
  } else {
    const tap = smooth(a, 1.8, 3.6), fall = smooth(a, 3.6, 6.45)
    const tx = x + 29 + tap * 103 + fall * 139, ty = y + 7 + 129 * fall - 81 * jump(fall)
    s.whale(x - 156 + 47 * tap, y - 87 + sway * 7, 1.13, { pose: 'reach', turn: 10, gaze: 1,
      eyes: a < 4 ? 'proud' : 'gasp', lips: a < 4 ? 'cat' : 'oh', right: [113 + tap * 35, -88, 65, -66], mitts: true })
    s.prop('counter', x - 126, y + 163, 1, 3, 0, 4, 280)
    s.prop('mug', tx, ty, .94, -12 - 340 * fall, 0, 10)
    s.fish(x + 381 - fall * 53, y + 203 - jump(fall) * 31, 1.02, fall > .6 ? 'sleep' : 'shock', 8 - 19 * fall, true, false)
    if (fall >= .97) emphasis(c, tx - 49, ty - 34, .89, 224, YELLOW)
  }
}

function discovery(s: Shot) {
  const { f, b, tall, t, sway } = s
  const c = f.c
  const thinking = b < 92.3
  const idea = b >= 94.6
  fill(f, idea ? '#ffc135' : thinking ? '#217770' : '#195461')
  if (idea) rays(f, 800, 416, '#fff8715e', t * 5)
  const x = tall ? 800 : 729
  const y = (tall ? 454 : 431) + sway * 18
  const frown = pop((b - 92.3) / .75)
  const hit = pop((b - 94.6) / .67)
  s.whale(x, y + frown * 46 - hit * 86, (tall ? 2.13 : 2.21) + .2 * frown, {
    pose: idea ? 'taDa' : 'wonder', headTilt: 6 - 23 * frown + 22 * hit, eyes: idea ? 'shine' : thinking ? 'gasp' : 'dizzy',
    lips: idea || thinking ? 'oh' : 'pout', tilt: 1.6 * sway,
  })
  if (idea) {
    const bx = tall ? 1100 : 1286, by = tall ? 221 : 295
    s.prop('lightbulb', bx, by, 1.65 * hit, -16)
    emphasis(c, bx + 73, by - 139, hit, -58)
    dimensional(c, '哦!', tall ? 597 : 249, tall ? s.cap : 360, 156 * Math.max(.01, hit), 372, -14)
  } else {
    const text = thinking ? '似曾相识' : '难道说...'
    if (tall) dimensional(c, text, 800, s.cap, 138, 860, -5)
    else {
      dimensional(c, text.slice(0, 2), 236, 338, 135, 346, -8)
      dimensional(c, text.slice(2), 1295, 337, 138, 396, 5)
    }
    for (let i = 0; i < 11; ++i) {
      const x = f.l + f.w * seed(i + 16), y = f.t + f.h * seed(i + 74)
      type(c, '?', x, y + sin(b + i) * 17, 124, '#9affee35', LATIN)
    }
    s.fish(tall ? 560 : 1201, tall ? 853 : 634, 1.1, 'shock', -8, true)
  }
}

export function mission(s: Shot) {
  if (s.b < 48.16) ringtone(s)
  else if (s.b < 56.2) sleep(s)
  else if (s.b < 64.8) disguise(s)
  else if (s.b < 88.8) album(s)
  else discovery(s)
}