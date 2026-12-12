import { at, beat, clamp, dot, ease, halftone, lettering, mango, marks, navy, paw, pop, pulse, rad, star, white, type Pen } from './ink'
import { H, W, type Stage } from './stage'
import { choruses, lines } from './track'
import { girl } from './whale'
import { fish } from './fish'
import { voice } from './voice'

const hooks = ['人は猫', 'DALA', 'PICO', 'BIBO', '絶対にそう', 'NYA', 'DIDO', 'NINO']

function popWords(c: Pen, txt: string, x: number, y: number, u: number, p: number, section: number) {
  const japanese = section === 0 || section === 4
  const zoom = japanese && (section === 0 ? u > 0.75 : u > 0.65)
  const front = zoom ? section === 0 ? '猫' : 'そう' : section === 4 ? txt.slice(0, 3) : txt
  const size = zoom ? (front.length === 1 ? 513 : 383) : japanese ? 255 : 270
  const step = zoom ? 0.03 : japanese ? 0.128 : 0.054
  const age = zoom ? u - (section === 0 ? 0.75 : 0.65) : u
  at(c, x, y, rad(-5 + 2 * Math.sin(p * 1.4)), 1 + 0.05 * pulse(p), () => {
    const factor = japanese ? 1 : 0.82
    const width = Math.min(788, size * front.length * factor)
    const dx = width / front.length
    for (let i = 0; i < front.length; i++) {
      const amount = pop((age - i * step) * 6.9)
      const offset = (i - (front.length - 1) / 2) * dx
      const dy = 14 * Math.sin(i * 1.62 + p * Math.PI) - (1 - amount) * 148
      at(c, offset, dy, 0.06 * Math.cos(p * 2 + i * 2.1), amount, () => {
        lettering(c, front[i], 0, 0, size, { face: 'Block', color: white, width: dx * 1.03, extrude: '#454361' })
      })
    }
  })
}

export function tag(c: Pen, words: string, x: number, y: number, size: number, a = 0, color = navy) {
  at(c, x, y, a, 1, () => {
    c.font = `${size}px Pop, Song`
    const width = c.measureText(words).width + size * 1.35
    c.fillStyle = color
    c.fillRect(-width / 2, -size * 0.88, width, size * 1.76)
    lettering(c, words, 1, 0, size, { face: 'Pop', tracking: 1 })
  })
}

function duet(s: Stage, t: number, j: number, line: string, age: number, p: number, out: number) {
  const a = Math.sin(Math.PI * p), bounce = 43 * Math.abs(a)
  const reverse = j === 5 ? -1 : 1
  const lift = ease(age * 6)
  s.page('letters', c => {
    c.globalAlpha = 1 - out
    lettering(c, hooks[j], 813, 390 + a * 26, 488, { face: 'Block', color: 'transparent', stroke: '#ffffff84', weight: 3 })
    popWords(c, hooks[j], 800, 269, age, p, j)
    at(c, 793, 515, -0.068, pop((age - 0.14) * 5), () => tag(c, line, 0, 0, 38))
    if (j === 7) {
      for (let i = 0; i < 5; i++) {
        paw(c, 580 + 103 * i, 801 - Math.cos(i + p * 2) * 34, 64 * pop((age - i * 0.21) * 5), white, 0.53 * a)
      }
    }
    star(c, 185, 167 + 18 * a, 39, '#fff5aa', 0.12, navy, 4)
    star(c, 1373, 216 - 25 * a, 46)
  })
  const y = 650 - bounce + 246 * (1 - lift) + 721 * out
  girl(s, t, 800 + 550 * reverse, y, 0.847, {
    flip: reverse, mood: j === 1 ? 'joy' : 'wink', action: 'paw', angle: reverse * (-0.16 + a * 0.107),
    mouth: voice(t), phase: p, shadow: 16,
  })
  fish(s, t, 800 - 501 * reverse, y - 24 + 36 * a, 2.04, {
    flip: -reverse, angle: -0.23 * a, mood: j === 5 ? 'grit' : 'smile',
    accessory: 'cat', bowl: j === 7, mouth: voice(t), outline: true, shadow: 6,
  })
}

export function chorus(s: Stage, t: number, n: number) {
  const elapsed = t - choruses[n]
  const j = elapsed >= lines[8] ? 7 : Math.max(0, lines.findIndex(v => v > elapsed) - 1)
  const age = elapsed - lines[j]
  const p = elapsed / beat
  const swing = Math.sin(Math.PI * p)
  const bounce = Math.abs(swing)
  const flip = j >= 4 ? -1 : 1
  const textX = 800 - 339 * flip
  const aside = elapsed >= 5.66 && elapsed < 6.49
  const hooksText = j === 4 && n === 2 ? '本当にそう' : hooks[j]
  const out = ease((elapsed - 12.08) / 0.7)
  const lead = n === 1 && (j === 2 || j === 5 || j === 6)
  const progress = clamp((age + 0.07) * 5)
  const color = n === 0 ? '#f6a726' : n === 1 ? '#ffb42e' : mango
  const beats = ['人是猫   /   HITO WA NEKO', 'DALA-DA-DA-DA', 'BALA-BA-BA-BA', 'BALA-BA-BA-BA',
    n === 2 ? '是真的   /   HONTOU NI SOU' : '肯定是这样   /   ZETTAI NI SO', 'NY-NY-NYA-NYA-NYA', n === 0 ? 'BALA-BA-BA-BA' : 'BA-RA-BA-BA-BA', 'NA-RA-NA-NA-NA']

  s.lookAt(800, 450, 1 + pulse(p) * 0.028)
  s.page('paper', c => {
    c.fillStyle = color
    c.fillRect(0, 0, W, H)
    halftone(c, n === 1 ? 0 : W, H, 650, 18, '#db5e3270')
    if (n === 2) {
      at(c, 800, 450, t * 0.13, 1, () => {
        c.fillStyle = '#ffec713f'
        for (let i = 0; i < 16; i++) {
          c.beginPath(); c.moveTo(0, 0); c.lineTo(1050, -95); c.lineTo(1050, 95); c.fill()
          c.rotate(Math.PI / 8)
        }
      })
    }
  }, n === 2 ? undefined : `mango${n}`)

  if (n === 2 && (j === 1 || j === 5 || j === 7)) {
    duet(s, t, j, beats[j], age, p, out)
    return
  }

  if (aside) {
    const a = (elapsed - 5.66) / 0.83
    s.page('letters', c => {
      at(c, 630, 300, -0.1, pop(a * 3), () => {
        c.fillStyle = white
        c.beginPath(); c.ellipse(0, 0, 314, 169, 0, 0, Math.PI * 2); c.fill()
        c.beginPath(); c.moveTo(-130, 122); c.lineTo(-248, 235); c.lineTo(-35, 131); c.fill()
        paw(c, -128, -7, 160, navy, -0.25)
        lettering(c, '=?', 91, 0, 160, { color: navy, face: 'Pop' })
      })
    })
    girl(s, t, 1150, 360 - 45 * bounce, 0.64, { action: 'proud', mood: 'sly', angle: swing * 0.08 })
    fish(s, t, 438, 645 - 23 * swing, 1.8, { flip: -1, mood: 'shock', angle: -0.15 })
    return
  }

  s.page('letters', c => {
    if (elapsed < 0) {
      paw(c, 470, 410, 371 + 100 * pulse(p), '#fff7d6', -0.26)
      return
    }
    c.globalAlpha = 1 - out
    const outline = { face: 'Block' as const, color: 'transparent', stroke: '#fff4ce97', weight: 2.5 }
    lettering(c, hooksText, textX + 220 * flip - (age * 70), 260, 433, outline)
    if (j !== 0 && j !== 4) lettering(c, hooksText, textX - 320 * flip + age * 70, 686, 396, outline)
    popWords(c, hooksText, textX, 389, age, p, j)
    const tagY = j === 0 ? 703 : j === 4 ? 642 : 604
    at(c, textX, tagY, -0.084, pop((age - 0.09) * 5), () => tag(c, beats[j], 0, 0, j === 4 || j === 0 ? 36 : 43))
    for (let i = 0; i < 7; i++) {
      const x = (i * 419 + 192) % 1576
      const y = 108 + (i % 2 ? 660 : 0) + Math.sin(i + t * 6) * 21
      star(c, x, y, 18 + (i % 3) * 9, i % 2 ? '#ffef81' : white, 0.24, i === 3 ? navy : undefined)
    }
    dot(c, 855, 106, 9, white)
    marks(c, 800 + flip * 138, 153, flip === 1 ? -0.1 : Math.PI * 0.85, 1.1, white)
  })

  const enter = j === 0 || j === 4 ? 1 - ease((elapsed + 0.28) * 3.4) : (1 - progress) * 0.1
  const actorX = 800 + (394 + 485 * enter) * flip + swing * 13
  const actorY = 523 - 19 * bounce + out * 982
  const mouth = voice(t)
  if (lead) {
    girl(s, t, 800 + flip * 86, 796 - 27 * bounce, 0.4, {
      mood: 'joy', action: 'wave', angle: -flip * 0.14, flip,
    })
    fish(s, t, actorX, actorY - 115, 2.85, { mood: 'neutral', mouth, accessory: 'cat', flip,
      angle: 0.13 * swing, outline: true, shadow: 6 })
  } else {
    girl(s, t, actorX, actorY, 1.14 + 0.06 * pulse(p), {
      action: j === 0 || (j === 2 && !n) ? 'point' : flip === 1 ? 'paw' : 'groove',
      mood: out > 0.04 ? 'shock' : j === 0 || j === 3 ? 'star' : j === 4 ? 'sly' : j === 5 ? 'wink' : j === 7 ? 'joy' : 'bright',
      angle: rad(swing * 3.2) + (flip === 1 ? -0.035 : 0.12), phase: p, mouth, flip, shadow: 20,
    })
    fish(s, t, 800 - flip * 17 + swing * 30, 812 - 47 * bounce + out * 330, 0.94, {
      angle: -swing * 0.16, accessory: n === 2 ? 'cat' : 'splash',
      mood: j === 4 ? 'flat' : j % 2 === 0 ? 'smile' : 'neutral', bowl: n === 1,
      mouth: j % 2 ? mouth : 0, outline: true, flip,
    })
  }
}