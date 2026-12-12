import { BLOCK, confetti, dimensional, emphasis, INK, line, note, PAPER, pawprint, push, rays, sparkle, YELLOW } from './art'
import { cos, frac, jump, PI, pop, sin, smooth, TAU } from './clay'
import { mango } from './title'
import type { Shot } from './shot'

const words = [
  ['DALA', 'DA DA DA'], ['PICO', 'BALA BA BA BA'], ['BIBO', 'BALA BA BA BA'],
  ['NYA!', 'NY NY NYA NYA'], ['DIDO', 'BALA BA BA BA'], ['NINO', 'NA RA NA NA NA'],
]

function refrain(s: Shot, b: number, cycle: number, answer: boolean) {
  const { f, sway, step, t, tall, punch } = s
  const c = f.c
  const y = tall ? s.cap : 311
  const x = tall ? 800 : 556
  rays(f, x, y, '#fffbc322', t * 7, 16)
  const until = answer ? 4 : 2.5
  const input = pop(b * 2.1)
  const out = smooth(b, until - .37, until)
  const k = input * (1 - out * .24)
  const first = answer ? (cycle === 2 ? '本当に' : '絶対に') : '人は'
  const second = answer ? 'そう' : '猫'
  const left = answer ? -203 : -165
  push(c, x, y - out * 60, -5, Math.max(.01, k))
  s.tape(first, left, 0, answer ? 116 : 166, -2)
  const hit = pop((b - (answer ? 1.6 : .65)) * 2.6)
  if (hit > .01) {
    push(c, 218, -20, 8, hit * (1 + .025 * punch))
    dimensional(c, second, 0, 0, answer ? 185 : 295, answer ? 456 : 311, 0, BLOCK)
    emphasis(c, 201, -92, .87, -42)
    c.restore()
  }
  c.restore()
  const girlX = tall ? 903 : 1254
  const gY = tall ? 362 : 323
  const scale = tall ? 1.77 : 1.31
  const hop = jump(frac(b * .5))
  s.whale(girlX + 17 * sway, gY + 108 * (1 - input) + out * 268 - 71 * hop, scale, {
    pose: answer ? 'salute' : 'taDa', cat: 1, jump: hop, tilt: 6 * sway, headTilt: 5 * sin(t * 4.5),
    eyes: b < 1.6 ? 'proud' : answer ? 'wink' : 'shine', yaw: -7, gaze: -1,
  })
  s.fish(tall ? 536 : 529, (tall ? 774 : 667) + step * 18, 1.56 + punch * .09,
    b < 1.3 ? 'flat' : 'smile', -4 + sway * 7, false, answer, false, b < 1.6 ? 0 : s.vocal)
  if (!tall) pawprint(c, 844, 643, 55, 23, '#fff4bd7a')
}

export function chorus(s: Shot, cycle: number) {
  const { f, b, t, tall, punch, sway, step } = s
  const { c } = f
  const local = b - [0, 96, 260][cycle]
  s.shadow = 1.03
  mango(f, t, false)
  if (cycle === 2) confetti(f, t, 51)
  if (local < 2.5) return refrain(s, local, cycle, false)
  if (local >= 14.5 && local < 18.5) return refrain(s, local - 14.5, cycle, true)

  const swap = local > 18
  const part = Math.min(5, Math.floor((local - 2.5) / 4) - (swap ? 1 : 0))
  const sub = local - [2.5, 6.5, 10.5, 18.5, 22.5, 26.5][part]
  const [title, small] = words[part]
  const tag = part === 4 && cycle !== 0 ? 'BA RA BA BA BA' : small
  const k = pop(sub * 2) * (1 - smooth(sub, 3.63, 4) * .4)
  const wordX = tall ? 800 : swap ? 1136 : 456
  const wordY = tall ? s.cap : 302
  const tilt = swap ? 4 : -4
  const ext = (swap ? 1 : -1) * (1 - k) * 161

  push(c, wordX, wordY, tilt)
  c.globalAlpha = .45
  c.font = `357px ${BLOCK}`
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.strokeStyle = '#fff8ce'
  c.lineWidth = 3
  c.strokeText(title, -ext * 2, 14 * sin(t * 4) - 20, 1000)
  c.restore()
  push(c, wordX + ext, wordY, tilt - 1.8 * sway, .56 + k * .44)
  c.scale(1.0 + step * .025, 1 + .042 * punch)
  dimensional(c, title, 0, 0, 248, 773, 0, BLOCK)
  for (const d of [-1, 1]) {
    sparkle(c, d * 347, -163, 31 + sway * 8, 10 * sway, PAPER)
    note(c, d * 235, -176, 32, -9 * d + sway * 12, INK, part % 2 === 1)
  }
  c.restore()
  const width = pop((sub - .28) * 2)
  if (width > 0) {
    const dir = swap ? 1 : -1
    push(c, wordX + dir * 39, wordY + 147, -tilt * .76, width)
    s.tape(tag, 0, 0, 45, 0)
    c.restore()
  }
  const exit = smooth(sub, 3.89, 4.97)
  const gX = tall ? 800 + (swap ? -56 : 63) : swap ? 389 : 1205
  const gY = tall ? 455 : 414
  const kGirl = (tall ? 2.12 : 1.96) + (part === 2 || part === 5 ? .09 : 0)
  const down = part === 5 ? 900 * exit : 0
  const kneel = (part === 1 || part === 4) ? 18 * cos(sub * PI * 2) : 0
  const pointing = !swap && !tall && (cycle === 0 || (cycle === 2 && part === 0))
  const happy = part === 5 && sub > 2.83
  s.whale(gX + 27 * sway, gY - punch * 19 + 35 * (1 - k) + kneel + down, kGirl, {
    cat: 1,
    pose: pointing ? 'point' : part === 2 ? 'taDa' : cycle === 2 && part === 1 ? 'salute' : swap || cycle === 1 ? 'dance' : 'paws',
    turn: swap ? 5 : -4, tilt: 3 * sway + (swap ? 3 : -2), headTilt: 3 * sway + 3 * step,
    eyes: happy ? 'gasp' : swap ? (part === 4 && cycle === 2 ? 'wink' : cycle === 2 ? 'smile' : 'sleep') : (cycle === 1 ? 'wink' : 'shine'),
    lips: happy ? 'oh' : 'sing', gaze: swap ? 1 : -1,
    pitch: 4 * sin(sub * TAU), yaw: sway * 5, mitts: swap ? cycle !== 0 : !pointing,
  })
  const run = smooth(sub, 0, 4)
  const moving = 130 * sin(sub * PI / 2 - .9)
  const fx = tall ? 800 + (swap ? 1 : -1) * 229 : wordX + moving
  const fy = tall ? 843 : 682
  s.fish(fx, fy - 22 * Math.abs(sway) + down * .8, tall ? 1.49 : 1.16 + .18 * run,
    (['smile', 'shock', 'grit', 'sleep', 'smile', 'neutral'] as const)[part],
    sway * 13 + (part === 2 ? 360 * run : 0), swap, part === 1 || part === 5, false, s.vocal)
  if (part === 5 && sub > 4) {
    for (let i = 0; i < 20; i++) line(c, 80 * i, 700, 80 * i + 4, 700 + 100 * exit, YELLOW, 3)
  }
}