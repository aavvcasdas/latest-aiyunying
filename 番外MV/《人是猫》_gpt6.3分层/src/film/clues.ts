import { at, beat, box, clamp, dot, ease, halftone, lettering, line, mango, marks, navy, oval, paw, pop, rad, smooth, star, wash, white, type Pen } from './ink'
import { girl, drawGirl, type Girl } from './whale'
import { drawFish, fish } from './fish'
import { fill, glimmer, puff, punch, rays, shadow, skyline, vertical } from './paper'
import { magnifier, rice, shades } from './props'
import { voice } from './voice'
import { lyricAt } from './track'
import type { Stage } from './stage'

function sidewalk(c: Pen, u: number) {
  c.fillStyle = '#a4e5dd'
  c.fillRect(0, 0, 900, 540)
  puff(c, 203 - u * 25, 68, 0.92)
  puff(c, 775 - u * 21, 112, 1.17)
  skyline(c, u, 395, '#f2c6ae')
  box(c, 0, 373, 900, 180, 0, '#9dd786')
  box(c, 0, 411, 900, 82, 0, '#eee4cb')
  for (let j = 0; j < 6; j++) {
    const x = 188 * j - (u * 202) % 188
    line(c, `M${x} 411 l-28 82`, '#d7cbae', 4)
  }
  for (let j = 0; j < 2; j++) {
    const x = j * 959 - u * 122 + 152
    box(c, x - 19, 187, 38, 227, 16, '#97654e')
    dot(c, x, 172, 123, '#589d74')
    dot(c, x + 25, 155, 102, '#87c26f')
  }
}

function photo(c: Pen, s: Stage, t: number, shot: number, u: number) {
  const p = t / beat
  const hop = Math.abs(Math.sin(p * Math.PI))
  function actor(x: number, y: number, z: number, a: number, o: Girl) {
    at(c, x, y, a, z, () => {
      c.scale(o.flip || 1, 1)
      c.translate(-440, -390)
      drawGirl(c, s.art, t, o)
    })
  }
  if (shot === 0) {
    sidewalk(c, u)
    const x = 174 + 170 * u
    for (let i = 0; i < 8; i++) {
      const g = i * 0.4
      if (u > g) paw(c, 139 + g * 170, 456 + (i % 2) * 15, 43, '#c08964', 1.3)
    }
    shadow(c, x, 457, 132 - hop * 26)
    actor(x, 193 - hop * 19, 0.38, 0.08 + 0.04 * Math.sin(p * Math.PI), { action: 'walk', mood: 'sly', flip: -1 })
    for (let i = 0; i < 7; i++) dot(c, i * 167 - (u * 272) % 167, 614 + 18 * Math.sin(i), 117, '#6aba75')
  } else if (shot === 1) {
    c.fillStyle = '#fdc671'
    c.fillRect(0, 0, 900, 540)
    rays(c, 458, 303, u, '#ffdd7b')
    const angle = -0.06 - 0.18 * ease(u * 0.61)
    const x = 448 + 50 * ease(u * 1.2), y = 262 + 13 * Math.sin(p * 1.84)
    const z = 0.69 + 0.17 * u
    actor(x, y, z, angle, { action: 'proud', mood: u < 0.59 ? 'bright' : 'sly' })
    if (u > 0.32) {
      shades(c, x - 8, y - 20 - (1 - pop((u - 0.32) * 2.23)) * 502, z, angle)
      if (u > 0.85) {
        star(c, x + 127 * z, y - 103 * z, 37 + hop * 15, '#fff9d9')
        star(c, 165, 180, 43, white)
        star(c, 760, 390, 48, white)
      }
    }
  } else {
    c.fillStyle = '#fbb9c1'
    c.fillRect(0, 0, 900, 540)
    for (let i = 0; i < 13; i++) box(c, 80 * i, 0, 28, 540, 0, '#ffd6cd')
    const nudge = pop((u - 0.41) / 0.4)
    const fall = smooth((u - 0.94) / 1.04)
    const caught = clamp((u - 1.96) * 2.1)
    const x = 170 + nudge * 148
    actor(x, 192, 0.58, nudge * 0.17, {
      action: u > 0.44 && u < 1.95 ? 'point' : 'paw', mood: u < 1.71 ? 'sly' : 'shock', flip: -1, cat: true,
    })
    box(c, -54, 350, 616, 254, 22, '#b4775b', '#714252', 6)
    box(c, -38, 327, 621, 54, 15, '#f8c680', '#714252', 6)
    const rescue = ease((u - 1.18) / 0.74)
    const dip = Math.sin(caught * Math.PI) * 27
    at(c, 1056 - 310 * rescue, 451 + dip, -0.18, 1.06, () => drawFish(c, t, { mood: caught ? 'flat' : 'shock' }))
    rice(c, 434 + 99 * nudge + 184 * fall, 276 - 77 * Math.sin(fall * Math.PI) + 89 * fall + dip, 0.74, fall * Math.PI * 2)
    if (u > 1.75) marks(c, 564, 268, -0.15, pop((u - 1.75) * 5), '#fff07f')
  }
}

function proof(s: Stage, t: number) {
  const shot = t < 29.68 ? 0 : t < 33.12 ? 1 : 2
  const start = [26.51, 29.68, 33.12][shot]
  const u = t - start
  const [, text] = lyricAt(t + 0.014)
  const kick = 1 - pop(u * 3.2)
  const theta = [-0.1, 0.078, -0.044][shot] - kick * 0.18 + 0.009 * Math.sin(t * 4)
  const px = 698 + 17 * Math.sin(t * 2) - 601 * kick, py = 450 + kick * 730
  const size = 1.06 + u * 0.022
  const threadX = px + size * (Math.cos(theta) * -364 + Math.sin(theta) * 318)
  const threadY = py + size * (-318 * Math.cos(theta) - 364 * Math.sin(theta))
  s.page('paper', c => {
    fill(c, ['#6ac6b5', '#72cebb', '#5db6aa'][shot])
    halftone(c, 0, 900, 552, 18, '#3e969c77')
    for (let i = 0; i < shot + 1; i++) at(c, 660 + i * 53, 365 + i * 31, (i % 2 ? -0.23 : 0.17), 1.04, () => {
      box(c, -484, -327, 968, 666, 5, '#f7fafa5b')
      box(c, -445, -286, 890, 544, 0, '#3b9a8a63')
    })
    if (t >= 26.62) vertical(c, text, 1436, 450, 62, u, '#338f88')
  })
  s.cel('polaroid', 978, 666, { x: px, y: py, pivotX: 489, pivotY: 333, scale: size,
    angle: theta, density: Math.max(0.9, 1.06 * s.density), shadow: 6 }, c => {
    c.fillStyle = '#fffef9'; c.fillRect(0, 0, 978, 666)
    c.translate(39, 38)
    c.save(); c.beginPath(); c.rect(0, 0, 900, 540); c.clip()
    photo(c, s, t, shot, u)
    c.restore()
    paw(c, 853, 582, 48, '#ebb8ab', 0.23)
  })
  s.page('ink', c => {
    const d = `M-25 435 Q155 324 ${threadX} ${threadY} Q491 22 530 -20`
    line(c, d, '#a0415a', 14); line(c, d, '#ff8590', 9)
    dot(c, threadX + 3, threadY + 6, 21, '#944850')
    dot(c, threadX, threadY, 19, '#ff5965')
    dot(c, threadX - 5, threadY - 6, 6, '#ffc4b0')
    if (shot < 2) {
      at(c, 198, 769 + 17 * Math.cos(t * 6), -0.15, 1.64, () => {
        c.scale(-1, 1)
        drawFish(c, t, { mood: shot === 0 ? 'neutral' : 'shock', outline: true })
        magnifier(c, -72, -13, 0.308, -0.3)
      })
      if (shot === 1 && u > 1.08) lettering(c, '?!', 289, 590, 109, { face: 'Pop', angle: 0.17, color: '#ffdf76', stroke: navy })
    }
    c.globalAlpha = 1 - ease(u / 0.18)
    fill(c, white)
  })
}

function idea(s: Stage, t: number) {
  const u = t - 36.02, think = t - 37.45, aha = t - 38.62
  const light = ease(aha * 8)
  s.lookAt(800, 450, 1 + 0.1 * smooth(u / 2.9))
  s.page('paper', c => {
    fill(c, aha > 0 ? mango : wash(c, '#327e7d', '#214f58', 0, 900))
    if (light > 0) rays(c, 798, 473, aha, '#ffe27168')
    glimmer(c, t, 18, aha > 0 ? white : '#a2e4d548')
    if (aha < 0) {
      vertical(c, '似曾相识', 1307, 408, 106, u, '#13465a')
      punch(c, '难道说', 376, 354, 126, think, { angle: -0.06, depth: '#183554' })
      if (think > 0.33) punch(c, '...', 380, 460, 108, think - 0.33)
    } else punch(c, '哦!', 368, 321, 206, aha, { angle: -0.19, depth: navy })
  })
  girl(s, t, 837, 543 + Math.sin(u * 5) * 11 - 37 * light, 1.02, {
    action: aha >= 0 ? 'hop' : 'hold', mood: aha > 0 ? 'star' : think > 0 ? 'worry' : 'bright',
    mouth: voice(t), angle: -0.08 * Math.cos(u * 3.7),
  })
  fish(s, t, 355, 684 - Math.sin(t * 5) * 23, 1.37, { mood: aha > 0 ? 'shock' : 'flat', flip: -1, angle: -0.22, bowl: true })
  if (aha > 0) s.page('ink', c => {
    at(c, 1296, 283, rad(14), pop(aha * 6), () => {
      for (let i = 0; i < 8; i++) {
        line(c, 'M129 0 H162', white, 15)
        c.rotate(Math.PI / 4)
      }
      box(c, -32, 44, 64, 87, 18, '#8c9fc8', navy, 8)
      oval(c, 0, -8, 87, 88, '#fff37d', 0, navy, 9)
      line(c, 'M-50 -22 Q-47 -47 -21 -57', white, 13)
      line(c, 'M-13 73 L-33 -2 L0 20 L33 -2 L13 73 M-31 100 H31', navy, 7)
    })
  })
}

export function investigation(s: Stage, t: number) {
  if (t < 36.02) proof(s, t)
  else idea(s, t)
}