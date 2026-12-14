import { actor, portrait } from './cast'
import { frame, key, note } from './models'
import { flash, fly, type XYZ } from './business'
import { balloon, cottage, driftingClouds, filmRibbon, flowerCrown, rainbow } from './sets'
import { word } from './words'
import { arc, clamp, curve, ease, hash, mix, part, pulse, ramp, TAU } from './math'
import { beat } from './score'
import type { Stage } from './stage'

export function photograph(s: Stage, index: number, position: XYZ, scale: number, rx = 0, ry = 0, rz = 0) {
  const id = `print-${index}`
  s.target(id, s.pin(...position), (0.684 * scale) / s.span)
  const pop = pulse(s.age(id), 0.452, 0.452)
  return s.put(
    id,
    () => frame(s.stills[index]),
    ...position,
    scale * (1 + pop * 0.32),
    rx - 0.18 * pop,
    ry + 0.413 * pop,
    rz + 0.153 * pop
  )
}

export function memories(s: Stage) {
  // 「和你在一起画面一帧帧唤醒脑海」 — Moving 3D cinema filmstrip gallery!
  const t = s.t
  const spread = ease(52.63, 54.94, t)
  const focus = curve(t, [54.94, 0, 55.35, 0.96, 55.81, 1, 56.12, 2, 56.5, 2, 56.77, 3, 57.17, 3, 57.54, 4])
  const dive = ease(57.58, 58.33, t)
  s.view(
    0,
    0.85,
    4.9 + spread * 0.25 - 3.6 * dive,
    0.26 - 0.28 * spread + Math.sin(t * 1.4) * 0.08,
    -0.08 + 0.1 * spread,
    0.04 * Math.sin(t * 2.6),
    5.4 - 3.1 * dive
  )
  s.sky.horizon = 0.72
  s.sky.tint.set(1.04, 0.97, 1.05)
  driftingClouds(s, 6, 3.2, -7.5, 1.2, false, 22)
  // Scrolling 3D filmstrip ribbons framing the Polaroid memories
  const scrollX = -focus * 3.2
  filmRibbon(s, scrollX, 1.05, -1.35, 1.35, 0.03)
  filmRibbon(s, -scrollX * 0.5, 3.6, -5.5, 1.0, -0.08)
  // 本鲸 floats & trots in the foreground touching each passing frame!
  const wx = mix(-2.2, 1.8, ease(52.63, 57.5, t))
  const wy = -0.75 + Math.sin(t * 3.2) * 0.14 - dive * 2.5
  actor(s, 'whale', t < 54.8 ? 'hop' : 'walk', wx, wy, 1.15, {
    h: 1.42,
    lean: -0.1,
    shade: false,
    bounce: 1.3,
  })
  // The 5 photographs of earlier distinct scenes glide through focus on the beat
  for (let i = 0; i < 5; i++) {
    const f = i - focus
    const near = 1 - clamp(Math.abs(f))
    const k = ease(52.63 + i * 0.16, 54.4 + i * 0.1, t)
    const x = 3.85 * f - 0.6 * (1 - k)
    const y = 1.05 + (1 - k) * 4.2 + Math.sin(t * 2.4 + i * 2) * 0.12
    const z = -0.5 - Math.abs(f) * 1.45 + dive * 0.7
    const size = 2.15 * (0.76 + 0.28 * near)
    photograph(s, i, [x, y, z], size, 0.08 * Math.sin(t + i), -0.3 * f, (hash(i) - 0.5) * 0.34 + 0.5 * (1 - k))
    if (near > 0.7) s.fx.halo(s.pin(x, y, z), 0.28, '#fff0b8', (near - 0.7) * 0.9)
  }
  s.fx.petals(t, 16, '#ffe0a8', 0.9)
  word(s, '一帧帧', 0.5, 0.16, 0.085, 56.11, 57.5, 'gold')
}

const keyTop = (i: number) => 0.24 * Math.cos(i * 0.68) - 0.14

function keyboard(s: Stage, start: number, beatCount: number, collapse: number) {
  const center = Math.round(start)
  for (let i = center - 13; i <= center + 13; i++) {
    const f = pulse(i, beatCount, 0.44) + pulse(i, beatCount - 2, 0.44)
    const x = i * 1.044
    const id = `key-${i}`
    const age = s.age(id)
    const hit = pulse(age, 0.121, 0.121)
    const y = keyTop(i) - 0.14 * f - 0.18 * hit
    s.target(id, s.pin(x, y, 1.29), 0.64 / s.span)
    if (age < 0.86) music(s, [x, y + age * 3.37, 1.21], age / 0.86, 0.73 * arc(age / 0.86))
    const drop = clamp(collapse * 1.3 - (i - center) * 0.09 - 0.24)
    const k = s.put('piano-key', key, x, y - drop * drop * 6.4, 0.31, 1, 0.03 * f + drop * 0.6, 0, drop * 1.5)
    k.children[2].visible = ![2, 6].includes(((i % 7) + 7) % 7)
    if (f > 0 || hit > 0) {
      const col = ['#ffe8b3', '#ffb8d4', '#a8ecff', '#c9b8ff'][Math.abs(i) % 4]
      s.fx.halo(s.pin(x, y, 0.8), 0.13, col, f * 0.72 + hit * 0.85)
    }
  }
}

function music(s: Stage, p: XYZ, f: number, scale: number) {
  if (scale <= 0.01) return
  s.put('note', note, ...p, scale, 0.14, f * TAU, 0.19 + 0.29 * Math.sin(f * TAU))
  s.fx.halo(s.pin(...p), (scale * 0.96) / s.span, '#ffdd7b', 0.47)
}

export function concerto(s: Stage) {
  const t = s.t
  s.sky.horizon = 0.74
  s.sky.tint.set(1.04, 1.0, 1.05)
  if (t < 61.74) {
    // 「你总说我是小孩对我总是想溺爱」 — Cloud-park piano: 小克 crowns tiny 本鲸 with a flower wreath!
    const f = ease(58.33, 61.74, t)
    const near = ease(58.4, 59.05, t)
    const crownIn = ease(59.05, 59.7, t)
    const give = ease(60.2, 60.95, t)
    const proud = pulse(t, 61.2, 0.45)
    const squish = pulse(t, 59.72, 0.22)
    s.view(0.35 - 0.65 * f, 0.95, 4.6 - 0.7 * f, 0.48 - 0.96 * f, 0.18, 0.04, 4.6)
    driftingClouds(s, 6, 2.8, -6.5, 1.0, false, 20)
    balloon(s, -3.8, 2.1, -6.2, 0.95, 0xff94b4, 0.5)
    balloon(s, 3.9, 2.6, -7.2, 1.1, 0x72d4ff, 2.1)
    rainbow(s, 0.5, -0.4, -7.8, 1.85)
    keyboard(s, 0, 50, 0)
    const h = 1.28 + 0.3 * give + 0.25 * proud
    const wx = -0.95
    const cx = mix(1.45, 0.48, near)
    actor(
      s,
      'whale',
      t < 59.1 ? 'hop' : t < 59.95 ? 'surprise' : t < 60.9 ? 'sway' : 'eat',
      wx,
      keyTop(-1),
      0.69,
      {
        h,
        lean: -0.1 + 0.14 * give - 0.2 * proud,
        stretch: 1 - 0.2 * squish + 0.12 * proud,
        blush: ease(59.5, 60.0, t),
        bounce: 1.4,
      }
    )
    actor(s, 'claude', t < 59.0 ? 'walk' : t < 60.0 ? 'tilt' : t < 60.9 ? 'hop' : 'curtsy', cx, keyTop(1), 0.62, {
      h: 2.12,
      flip: t < 59.0,
      lean: 0.22 * arc(crownIn) + 0.14 * arc(give),
    })
    // Cute pastel flower crown floats from 小克's hands onto 本鲸's head (no awkward floating cylinder!)
    if (crownIn > 0) {
      const cp = fly([cx - 0.35, keyTop(1) + 1.2, 0.78], [wx, keyTop(-1) + h * 0.96, 0.75], crownIn, 0.75)
      flowerCrown(s, cp[0], cp[1] + Math.sin(t * 4) * 0.03 * crownIn, cp[2], 1.15 * ease(0, 0.3, crownIn), -0.12)
    }
    flash(s, 59.72, [wx, keyTop(-1) + h, 0.75], 0.16, '#ffc2dc')
    s.fx.emote(s.pin(wx, keyTop(-1) + h + 0.55, 0.75), 'heart', ease(59.65, 60.0, t), 0.044)
    // Followed by a playful shower of musical notes
    const gift = fly([cx - 0.55, 1.0, 0.96], [wx, 0.65, 0.96], give, 0.85)
    music(s, gift, give, 0.56 * ease(61.1, 60.9, t))
    for (let i = 0; i < 5; i++) {
      const q = ramp(60.95 + i * 0.1, 61.68 + i * 0.08, t)
      music(s, [wx + q * (hash(3 * i) * 3.2 - 1.6), 1.1 + 1.8 * q, 0.36], q, arc(q) * 0.45)
    }
    s.fx.petals(t, 16, '#ffc4db', 0.9)
    word(s, '小孩', 0.32, 0.2, 0.088, 59.19, 60.4, 'pink', -0.06)
    word(s, '溺爱', 0.68, 0.2, 0.088, 60.69, 61.68, 'gold', 0.05)
    return
  }
  // 「我像做了一场梦梦见我们的未来 / 我们俩嬉嬉闹闹直到梦突然醒来」 — Sky-park piano chase!
  const n = (Math.min(t, 67.71) - 61.74) / beat - 1
  const breakUp = ease(67.29, 68.51, t)
  const chase = ease(64.51, 65.64, t)
  const track = n - 1
  const higher = ease(61.74, 64.88, t)
  s.view(
    track * 1.044,
    1.15 - 0.95 * breakUp,
    6.4 - 1.2 * chase - 0.6 * breakUp,
    -0.58 + 1.12 * higher - 0.52 * chase,
    0.12 + 0.32 * higher - 0.36 * chase,
    0.09 - 0.18 * chase + 0.24 * breakUp,
    5.9
  )
  s.sky.scroll = (t - 61.74) * 0.12
  // Moving sky-park scenery sweeping past the piano highway!
  const baseX = track * 1.044
  for (let i = 0; i < 4; i++) {
    const bx = baseX + (i - 1.5) * 5.2 - part(t * 0.18 + i * 0.25) * 4
    balloon(s, bx, 2.2 + (i % 2) * 1.4, -7.5 - (i % 2) * 2, 0.95, [0xff94b4, 0x72d4ff, 0xffd166, 0xb8a4ff][i], i)
  }
  cottage(s, baseX + 5.8 - (t - 61.74) * 0.6, -0.5, -8.5, 1.05, 0xff8fa3, -0.3)
  keyboard(s, track, n, breakUp)
  for (const [i, id] of (['whale', 'claude'] as const).entries()) {
    const step = n - i * 2
    const j = part(step),
      bump = arc(j),
      noteIndex = Math.floor(step)
    const x = step * 1.044
    const y =
      mix(keyTop(noteIndex), keyTop(noteIndex + 1), j) -
      0.12 * (1 - bump) +
      bump * (0.36 + 0.42 * chase) -
      breakUp * breakUp * 3.8
    const pose = breakUp > 0.05 ? (i ? 'sad' : 'surprise') : t < 65.16 ? 'walk' : i ? 'hop' : 'spin'
    actor(s, id, pose, x, y, 0.73, {
      h: 1.78,
      lean: -0.14 + 0.18 * bump + 0.45 * breakUp,
      phase: (i ? 0.92 : 1) * n,
      shade: false,
      bounce: 1.3,
    })
    if (i === 0 && breakUp < 0.2) flowerCrown(s, x, y + 1.72, 0.76, 1.05, -0.08)
    const notePos: XYZ = [noteIndex * 1.043 - 0.44 * j, 1.05 + 2.2 * j, -0.5]
    music(s, notePos, j, 0.62 * arc(j))
  }
  for (let i = 0; i < 10; i++) {
    const f = part(0.32 * t + i / 10)
    const p = s.at(1.14 - f * 1.33, 0.14 + 0.24 * hash(i), -3.2)
    s.gem('star', i % 3 ? 'gold' : 'rose', p.x, p.y, p.z, 0.32 + hash(i) * 0.26, 0.16, 0.7 * Math.sin(t * 3 + i), i + 0.4 * t)
  }
  // Dream bubble holding their grown-up selves looking toward each other
  const c = s.at(0.5, 0.22, -1.5)
  const dream = ease(61.9, 62.5, t) * (1 - ease(67.15, 67.32, t))
  if (dream > 0) {
    portrait(s, 'claude', c.x - 0.46, c.y + 0.48, c.z, 1.56, { opacity: 0.92 * dream, tilt: -0.06, look: [1.5, 0] })
    portrait(s, 'whale', c.x + 0.46, c.y + 0.52, c.z, 1.56, { opacity: 0.92 * dream, tilt: 0.06, lift: 1, look: [-1.5, 0] })
    s.fx.bubble(s.pin(c.x, c.y - 0.28, c.z), 1.24 / s.span, 0.72 * dream)
  }
  s.fx.burst(s.pin(c.x, c.y - 0.28, c.z), (t - 67.15) / 0.7, 0.22, '#e8fbff', 6)
  if (breakUp > 0) {
    s.fx.bubble({ x: 0.5, y: 0.44 }, 0.33 + 0.85 * breakUp, 1 - breakUp)
    s.fx.wash('#fffbeb', breakUp * 0.92)
  }
  word(s, '未来', 0.22, 0.2, 0.09, 63.89, 65.1, 'lilac', -0.05)
  word(s, '嬉嬉闹闹', 0.74, 0.2, 0.082, 65.59, 67.0, 'pink', 0.05)
  word(s, '梦醒来', 0.5, 0.24, 0.095, 67.29, 68.4, 'grey')
}
