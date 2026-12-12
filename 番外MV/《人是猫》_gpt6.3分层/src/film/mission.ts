import {
  at, beat, box, dot, ease, halftone, lettering, line, marks, oval, paw, pop,
  rad, shape, smooth, star, TAU, wash, white, type Pen,
} from './ink'
import { cloudBurst, fill, glimmer, globe, picnicTree, puff, punch, rays, skyline, vertical } from './paper'
import { girl } from './whale'
import { fish } from './fish'
import { voice } from './voice'
import { H, W, type Stage } from './stage'

const purple = '#683696'
const plum = '#371c63'
const mint = '#76d5bf'

function phone(c: Pen, t: number) {
  box(c, -307, 173, 23, 88, 12, '#efdbee')
  box(c, -307, 290, 23, 88, 12, '#efdbee')
  box(c, 284, 214, 23, 132, 12, '#efdbee')
  box(c, -295, 0, 590, 1058, 83, '#fff3d9', plum, 10)
  box(c, -265, 28, 530, 1005, 57, wash(c, '#92dbc9', '#cef2e8', 19, 746), '#545976', 6)
  box(c, -85, 44, 170, 39, 20, '#354562')
  for (let i = 0; i < 4; i++) box(c, 140 + i * 9, 80 - 6 * i, 7, 5 + 6 * i, 3, white)
  box(c, 188, 64, 35, 21, 6, '#b5eede', white, 2.5)
  box(c, 192, 68, 25, 13, 3, white)
  lettering(c, '07:01', 0, 199, 151, { face: 'Pop' })
  const messages = ['收到总部命令', '前往蓝星', '调查人类习性']
  const times = [13.77, 14.56, 15.18]
  for (let i = 0; i < messages.length; i++) {
    const u = t - times[i]
    if (u < 0) continue
    const y = 390 + i * 143
    at(c, 0, y + 36 * (1 - ease(u * 4)), 0, pop(u * 4.2), () => {
      box(c, -235, -62, 470, 125, 30, '#fafff9ed')
      box(c, -212, -37, 76, 76, 18, ['#6f83ff', '#ffae41', '#fc8499'][i])
      paw(c, -174, -1, 53, white, -0.18)
      lettering(c, '总部', -83, -23, 28, { color: '#364762' })
      lettering(c, messages[i], -111 + messages[i].length * 16, 19, 32, { color: '#667795' })
      dot(c, 203, -19, 8, '#ff7284')
    })
  }
}

function ring(s: Stage, t: number) {
  const u = t - 13.02
  const shake = [13.79, 14.03, 14.57, 15.19].reduce((sum, a) => sum + (t >= a ? Math.exp(-8 * (t - a)) : 0), 0)
  const entry = pop(u / 0.62)
  const exit = smooth((t - 16.61) / 0.47)
  s.page('paper', c => {
    fill(c, purple)
    halftone(c, W, H, 806, 18, '#31145280')
    glimmer(c, t, 19, '#ffc9ec80')
    lettering(c, '叮咚', 536, 335, 465, { color: 'transparent', stroke: '#bc87d789', weight: 4, angle: -0.05 })
    punch(c, '叮咚', 492, 238, 426, t - 13.67, { angle: -0.05, depth: plum, delay: 0.196 })
    if (t > 14.37 && t < 15.09) {
      punch(c, '叮叮', 1304, 341, 155, t - 14.37, { angle: -0.1, ink: '#d59dde' })
      punch(c, '咚咚', 1360, 571, 155, t - 14.61, { angle: 0.12, ink: plum })
    }
    if (t > 15.02) {
      vertical(c, '收到总部', 1370, 325, 99, t - 15.02, plum)
      vertical(c, '命令', 1238, 546, 108, t - 15.68, plum)
    }
  })
  s.cel('mobile', 640, 1086, {
    x: 800 + Math.sin(u * 98) * shake * 22, y: 292 + (1 - entry) * 710 + Math.sin(u * 4) * 13 - 176 * smooth((t - 14.8) / 0.72),
    scale: 1 + 0.025 * shake, pivotX: 320, angle: Math.sin(u * 81) * 0.052 * shake, shadow: 12,
  }, c => { c.translate(320, 15); phone(c, t) })
  fish(s, t, 271 + 12 * Math.cos(t * 10), 705 + 368 * (1 - entry) - 70 * shake - 14 * Math.sin(t * 5), 1.44, {
    mood: t < 13.79 ? 'sleep' : t < 15 ? 'shock' : 'grit', flip: -1,
    mouth: voice(t), angle: -0.12 - 0.22 * shake, bowl: true,
  })
  s.page('ink', c => {
    if (shake > 0.04) {
      marks(c, 349, 545 - shake * 66, 1.55, 1.52 * (0.78 + shake), '#ffed76')
      for (const i of [-1, 1]) at(c, 800, 440, 0, 1, () => {
        c.scale(i, 1)
        line(c, 'M328 -91 Q362 -45 348 1 M367 -111 Q414 -43 390 10', '#ffd55e', 14)
      })
    }
    if (exit > 0) dot(c, 800, 635, 1094 * exit, '#262758')
  })
}

function orbit(s: Stage, t: number) {
  const u = t - 16.96, v = (u / 2.94) * 4.7 - 1.8
  const r = pop(u * 2) * 260
  const fishX = 1156 + 305 * Math.cos(v), fishY = 441 + 235 * Math.sin(v)
  s.lookAt(800, 450, 1 + 0.04 * smooth(u / 2.9))
  s.page('paper', c => {
    fill(c, '#262758')
    glimmer(c, t * 0.56, 69, '#f7eda0')
    at(c, 1141, 453, -0.28, 1, () => {
      c.setLineDash([6, 21])
      oval(c, 0, 0, 427, 189, 'transparent', 0, '#90f0ff91', 4)
      c.setLineDash([])
    })
    globe(c, 1141, 443, r, t)
    if (u < 1.32) {
      punch(c, '前往', 380, 250, 137, u, { angle: -0.06, depth: '#110f44' })
      punch(c, '蓝星', 385, 514, 268, u - 0.39, { angle: -0.06, depth: '#111c58', ink: '#8fead8' })
    } else {
      punch(c, '调查人类', 422, 262, 164, u - 1.32, { depth: '#110f44' })
      punch(c, '习性', 422, 532, 264, u - 1.61, { depth: '#110f44', ink: '#ffdc6d' })
    }
    for (let i = 1; i < 9; i++) dot(c, 1156 + 305 * Math.cos(v - i * 0.13), 441 + 235 * Math.sin(v - i * 0.13), 11 - i, white)
  })
  fish(s, t, fishX, fishY, 1.08, { angle: v + Math.PI / 2, mood: 'smile', outline: true, flip: -1 })
  s.page('ink', c => {
    oval(c, fishX, fishY, 161, 161, '#ffffff13', 0, '#b5f3ff', 6)
    line(c, `M${fishX - 119} ${fishY - 69} q16 -37 57 -53`, '#fff9e9', 14)
    if (t > 19.58) dot(c, 1141, 446, smooth((t - 19.58) / 0.31) * 1320, purple)
  })
}

function blanket(c: Pen) {
  shape(c, 'M-40 695 Q351 569 695 641 Q1022 540 1645 649 V965 H-42Z', '#a782cc', '#573c83', 7)
  shape(c, 'M-20 694 Q351 598 542 655 Q703 703 810 657 Q1122 572 1640 673 L1640 736 Q1255 688 898 743 Q745 820 499 739 Q252 680 -20 789Z', '#e9d9ec')
  line(c, 'M-20 767 Q163 679 482 728 Q687 794 867 739 Q1144 663 1645 723', '#ba96d9', 6)
  for (let i = 0; i < 7; i++) {
    const x = i * 277 + 53
    paw(c, x, i % 2 ? 832 : 865, 82, '#d9b9ef', i % 2 ? 0.23 : -0.31)
    star(c, x + 119, 818, 32, '#e8c9f4', 0.12)
  }
}

function sleepy(s: Stage, t: number) {
  const v = t - 19.88, d = v / beat
  const yawn = smooth((t - 22.43) / 0.69)
  const up = ease((t - 21.41) / 0.35)
  s.lookAt(800 + 15 * yawn, 450, 1 + 0.02 * up)
  s.page('paper', c => {
    fill(c, purple)
    box(c, 47, 53, 672, 445, 54, '#3d286e', '#9c6eb2', 13)
    dot(c, 477, 265, 149, '#ffdb85')
    dot(c, 536, 208, 139, '#3d286e')
    for (let i = 0; i < 13; i++) star(c, 93 + i * 48, 93 + i * 137 % 286, 10 + 7 * Math.sin(i + t), '#fff7b2')
    punch(c, '惺忪', 461, 225, 315, t - 20.05, { angle: -0.074, delay: 0.205, depth: plum })
    if (t >= 20.9 && t < 21.64) {
      punch(c, '惺惺', 1249, 246, 129, t - 20.9, { ink: '#ecafdf', angle: -0.15 })
      punch(c, '忪忪', 1340, 390, 124, t - 21.12, { ink: '#ecafdf', angle: 0.17 })
    }
    box(c, -48, 522, 1700, 600, 209, '#8966b3', '#503477', 11)
    for (const x of [394, 1215]) at(c, x, 588, x < 400 ? -0.08 : 0.11, 1, () => {
      box(c, -361, -146, 722, 356, 85, '#d8bfeb', '#77569c', 10)
      line(c, 'M-290 -88 Q-145 -124 -77 -111', '#eee0f6', 15)
    })
  })
  const speaking = voice(t)
  girl(s, t, 863 + 42 * Math.cos(v * 2.7), 518 - 68 * up - 85 * yawn + Math.cos(d * 2) * 7, 0.88, {
    mood: t < 21.48 ? 'sleep' : yawn > 0.34 ? 'sleep' : 'shock', cat: false,
    mouth: Math.max(yawn * 0.92, speaking), action: t < 21.48 ? 'sleep' : yawn > 0.09 ? 'stretch' : 'hold',
    angle: -0.17 * (1 - up) + Math.cos(t * 3.4) * 0.035, phase: yawn * 0.5,
  })
  fish(s, t, 350, 594 - 44 * up - 35 * Math.sin(d * Math.PI) ** 2 * up, 1.32, {
    mood: t < 21.48 ? 'sleep' : 'grit', accessory: t < 21.48 ? undefined : 'splash', flip: -1,
    angle: -0.1 + 0.08 * Math.sin(v * 5), bowl: true,
  })
  s.page('ink', c => {
    blanket(c)
    if (up) {
      vertical(c, '困倦还未', 1421, 293, 90, t - 21.47, plum)
      vertical(c, '清零', 1297, 438, 90, t - 22.09, plum)
      const bx = 283, by = 503 - up * 90
      at(c, bx, by, -0.07, up, () => {
        box(c, -76, -34, 146, 68, 10, plum, white, 6)
        box(c, 75, -14, 10, 28, 4, white)
        box(c, -66, -24, 18, 48, 4, '#ff6e86')
        lettering(c, '1%', 8, 2, 41, { face: 'Pop' })
      })
    }
    if (yawn > 0.51) {
      const z = (yawn - 0.51) / 0.49
      at(c, 778 - 135 * z, 455 - 35 * z, -0.05, z, () => {
        puff(c, 0, 16, 0.82, '#fffceeec')
        lettering(c, '哈～', 2, 0, 54, { color: '#946db8' })
      })
    } else if (t < 21.43) {
      for (let i = 0; i < 3; i++) {
        const u = (t * 0.51 + i / 3) % 1
        lettering(c, 'Z', 1039 + 110 * u, 376 - u * 298, 36 + u * 60, { face: 'Pop', angle: 0.18, color: '#f4dfff' })
      }
    }
  })
}

function disguise(s: Stage, t: number) {
  const u = t - 23.67, dressed = u >= 0.43
  s.page('paper', c => {
    fill(c, mint)
    rays(c, 800, 450, t, '#c7f6c769')
    punch(c, '披上', 330, 306, 205, u, { angle: -0.08, depth: '#338996' })
    punch(c, '伪装', 1243, 437, 200, u - 0.4, { angle: 0.06, depth: '#338996' })
  })
  const spin = smooth((u - 0.14) * 1.82)
  girl(s, t, 797, 405 - 102 * Math.sin(spin * Math.PI), 0.659 + Math.sin(spin * Math.PI) * 0.11, {
    action: dressed ? 'paw' : 'stretch', mood: dressed ? 'wink' : 'joy',
    cat: dressed, ears: pop((u - 0.43) / 0.26), angle: spin * TAU + 0.11, mouth: voice(t),
  })
  fish(s, t, 381, 655 - 30 * Math.sin(t * 11), 1.27, {
    accessory: dressed ? 'glasses' : undefined, flip: -1, angle: -0.12,
  })
  s.page('ink', c => {
    cloudBurst(c, 797, 363, u - 0.38, 434)
    if (dressed) glimmer(c, t, 16, '#ffffac')
  })
}

function sneak(s: Stage, t: number) {
  const u = t - 24.74, a = ease(u * 2.4), b = ease((u - 0.46) * 3)
  s.lookAt(817, 450, 1.015 + u * 0.027)
  s.page('paper', c => {
    fill(c, wash(c, '#5cc5cd', '#afe4d3', 0, 755))
    puff(c, 133 - t * 3, 189, 1.37)
    puff(c, 647 - u * 54, 100, 1.1)
    skyline(c, u, 809, '#7ec6bc')
    punch(c, '开始', 360, 271, 131, u, { angle: -0.08, depth: '#38867e' })
    punch(c, '秘密潜行', 413, 459, 161, u - 0.27, { angle: -0.08, depth: '#38867e' })
    for (let i = 0; i < 4; i++) {
      const q = pop((u - 0.38 - i * 0.22) * 6)
      paw(c, i * 141 + 192, 693 + (i % 2 ? -58 : 15), q * 86, '#48998e', 1.05)
    }
  })
  girl(s, t, 1287 - a * 282, 481 + 31 * Math.cos(t * 4), 0.8, {
    action: 'sneak', mood: 'bright', look: -4, angle: -0.52, mouth: voice(t),
  })
  fish(s, t, 1289 - b * 346, 163 - 12 * Math.cos(t * 5), 1.04, { accessory: 'glasses', mood: 'flat', angle: -0.22 })
  s.page('ink', c => {
    picnicTree(c, 1327, 901, 1.69)
    for (let i = 0; i < 20; i++) dot(c, i * 93, 956 + 32 * Math.cos(i), 129, i % 2 ? '#70aa57' : '#519867')
    if (b > 0.82) marks(c, 778, 215, rad(11), 0.93, '#ffed87')
    c.globalAlpha = smooth((u - 1.59) * 7)
    fill(c, white)
  })
}

export function mission(s: Stage, t: number) {
  if (t < 17.03) ring(s, t)
  else if (t < 19.88) orbit(s, t)
  else if (t < 23.67) sleepy(s, t)
  else if (t < 24.74) disguise(s, t)
  else sneak(s, t)
}