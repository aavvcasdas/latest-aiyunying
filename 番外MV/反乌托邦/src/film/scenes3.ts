import { BEAT, arc, bar, beatPulse, hash, hop, mix, part, sp, squash, win } from './base'
import { mixEnv, type Stage } from './stage'
import { CH, CW, E, HX, K, OCC, W, heroCell, partOcc, shot1a, shot1b, shot1c, shot1d, shot2b, shot2c, shot2d, shot3a, shot3b, shot3c, shot3d, shotOrbit, twin, type TwinO } from './scenes1'
import { shot4a, shot4b, shot4c, shot4d, shot5b, shot5c, shot5d } from './scenes2'
import { balloon, bandaidTex, cardBus, flight, glyph, paperBall, plane, pot, sparkle, umbrella, type V3 } from './props'

const RZ = -0.9
const LX = 5.9 // 这一段灯笼挪到伞边

function wires(s: Stage) {
  for (let i = 0; i < 9; i++) {
    const x = -6 + i * 2.3
    s.rod('#7383bd', x, 5.3, -7.5, x + 0.5, 4.75, 2.6, 0.016, { basic: true })
  }
  for (let j = 0; j < 6; j++) {
    const z = -6.6 + j * 1.75
    s.rod('#7383bd', -8, 5.15 - j * 0.07, z, 14, 5.0 - j * 0.07, z, 0.016, { basic: true })
  }
  for (let i = 0; i < 9; i += 2) for (let j = 0; j < 6; j += 2) s.glow(-6 + i * 2.3 + 0.2, 5.05 - j * 0.07, -6.6 + j * 1.75, 0.35, '#dfe8ff', 0.5)
}
function parkedBus(s: Stage) {
  cardBus(s, 8.6, 0, -2.6, -1, 0.25)
}

/* ---------- 6a 你那渴望自由的心脏 / 困在一张没空隙的网 ---------- */
export function shot6a(s: Stage, t: number) {
  const a = bar(40)
  twin(s, { lantern: 1, lx: LX, beams: 1 })
  heroCell(s, 1, 0, 5)
  wires(s)
  parkedBus(s)
  const u = part(t, a, bar(42))
  s.cam(4.0, mix(2.5, 2.7, u), RZ, mix(9.0, 8.2, u), mix(-0.2, 0.08, u), mix(-0.14, -0.1, u), 42)
  s.fx.flash = (1 - sp(t, a, a + 0.45)) * 0.9
  s.fx.flashC = '#fff3dc'
  // 本鲸把气球的绳子交还到小克手里：心是你的
  const give = sp(t, a + 0.9, a + 1.75)
  const ax = mix(3.56, 4.5, give)
  const rise = sp(t, a + 1.9, a + 3.6)
  const by = 2.45 + rise * 1.65 + Math.sin(t * 2.2) * 0.05 * (1 + rise)
  balloon(s, ax + 0.18 + Math.sin(t * 1.3) * 0.06, by, RZ - 0.05, ax, 0.62, RZ + 0.03, 0.85)
  s.glow(ax + 0.18, by, RZ, 2, '#ff6b6b', 0.25)
  const giving = t > a + 0.6 && t < a + 2.0
  s.actor(W, giving ? 'point' : 'idle', giving ? 3 + (Math.floor(t * 3) % 2) : t * 6, 3.3, 0, RZ)
  s.actor(K, give > 0.9 ? 'nod' : 'tilt', give > 0.9 ? t * 5 : Math.min(3, (t - a) * 2), 4.75, hop(t, a + 1.75, 0.35, 0.14), RZ, { gray: 0.3 })
  sparkle(s, 4.5, 0.65, RZ + 0.1, part(t, a + 1.7, a + 2.3), '#ffd0d0', 6, 0.4)
  // 刚才飞起来的纸飞机还在天上盘旋
  for (let i = 0; i < 4; i++) {
    const ang = t * 0.9 + i * 1.6
    plane(s, 4 + Math.cos(ang) * (3 + i * 0.5), 3.4 + i * 0.35 + Math.sin(t + i) * 0.2, -1.5 + Math.sin(ang) * 2, -Math.sin(ang), 0, Math.cos(ang), 0.3, 0.6)
  }
}

/* ---------- 6b 我们的周围并非没光亮 / 只是太耀眼将我们灼伤 ---------- */
export function shot6b(s: Stage, t: number) {
  const a = bar(42)
  const f = sp(t, a + 0.7, a + 1.6)
  const glare = sp(t, a + 1.15, a + 1.9)
  const open = part(t, a + 2.5, a + 3.0)
  twin(s, { lantern: 1, lx: LX, beams: 1 + f * 0.8, focus: [4.0, 0.4, RZ], f })
  heroCell(s, 1, 0, 5)
  parkedBus(s)
  const u = part(t, a, bar(44))
  s.cam(4.0, 1.25, RZ, mix(7.4, 5.9, u), mix(0.14, 0.0, u), 0.1)
  s.fx.flash = glare * 0.72 * (1 - 0.8 * sp(t, a + 2.5, a + 3.2))
  const burn = glare * (1 - open)
  // 光把颜色漂白：小克又灰了
  const gray = mix(0.3, 0.8, sp(t, a + 1.2, a + 2.3))
  const near = sp(t, a + 2.9, a + 3.6)
  const jx = burn > 0.3 ? Math.sin(t * 43) * 0.015 : 0
  s.actor(K, 'sad', Math.min(5, 1 + (t - a - 1.2) * 3), mix(4.75, 4.45, near) + jx, 0, RZ, { gray, flash: burn * 0.45 })
  const pop = t > a + 2.4
  s.actor(W, pop ? 'hop' : burn > 0.3 ? 'shiver' : 'idle', pop ? Math.min(7, (t - a - 2.4) * 10) : burn > 0.3 ? t * 12 : t * 6, mix(3.3, 3.6, near) - jx, hop(t, a + 2.4, 0.5, 0.35), RZ, { flash: burn * 0.45 })
  // 本鲸“啪”地撑开一把用画稿糊的伞：刺眼的光漏下来，只剩星星点点
  if (pop) {
    umbrella(s, 4.02, 0.5, RZ + 0.2, open, glare)
    sparkle(s, 4.02, 1.8, RZ + 0.2, part(t, a + 2.5, a + 3.1), '#fff0c0', 9, 1.3)
    for (let i = 0; i < 8; i++) s.spot(3.1 + hash(i * 3.1) * 1.9, 0, -1.5 + hash(i * 7.3) * 1.5, 0.45 + hash(i) * 0.3, '#ffd9a0', 0.6 * open)
    s.lamp(4.0, 1.3, -0.1, '#ffc070', 7 * open, 6)
  }
}

/* ---------- 6c 在这个世界难免会迷茫 / 但别再把小刀带在身上 ---------- */
export function shot6c(s: Stage, t: number) {
  const a = bar(44)
  twin(s, { lantern: 1, lx: LX, beams: 1.6, focus: [4.0, 0.4, RZ], f: 1 })
  heroCell(s, 1, 0, 5)
  const u = part(t, a, bar(46))
  s.cam(4.03, 0.82, RZ, mix(4.0, 3.3, u), mix(0.08, 0.02, u), 0.03)
  umbrella(s, 4.02, 0.5, RZ + 0.2, 1, 0.8)
  for (let i = 0; i < 8; i++) s.spot(3.1 + hash(i * 3.1) * 1.9, 0, -1.5 + hash(i * 7.3) * 1.5, 0.45 + hash(i) * 0.3, '#ffd9a0', 0.55 + 0.1 * Math.sin(t * 2 + i))
  s.lamp(4.0, 1.3, -0.1, '#ffc070', 7, 6)
  const wx = 3.6
  const kx = 4.45
  // 她攥在手里、用来否定自己的那团纸，被轻轻拿走
  const take = sp(t, a + 1.0, a + 1.7)
  if (take < 1) paperBall(s, mix(kx - 0.26, wx + 0.2, take), 0.42 + arc(take) * 0.25, RZ + 0.2, 0.15 * (1 - sp(take, 0.75, 1)), t * 2)
  // 换成一张创可贴
  const T1 = a + 2.0
  const T2 = a + 3.0
  const fly = sp(t, T1 + 0.45, T2)
  const tex = bandaidTex(s)
  const cheek: V3 = [kx + 0.11, 0.52, RZ + 0.12]
  if (t > T1) {
    const k = sp(t, T1, T1 + 0.25)
    const bx = mix(wx + 0.22, cheek[0], fly)
    const by = mix(1.14, cheek[1], fly) + arc(fly) * 0.25
    s.pic(tex, bx, by, mix(RZ + 0.3, cheek[2], fly), 0.42 * k * mix(1, 0.62, fly), 0.18 * k * mix(1, 0.62, fly), { bb: true, t: true, rz: mix(0.2, -0.3, fly) })
  }
  sparkle(s, wx + 0.22, 1.14, RZ + 0.3, part(t, T1, T1 + 0.5), '#ffe2c0', 6, 0.4)
  sparkle(s, cheek[0], cheek[1], cheek[2], part(t, T2, T2 + 0.6), '#ffd0c0', 8, 0.6)
  // 颜色从创可贴那一点漫开
  const r = sp(t, T2, T2 + 0.95) * 1.5
  const healed = t > T2 + 0.3
  s.actor(K, healed ? (t > T2 + 0.9 ? 'nod' : 'tilt') : 'sad', healed ? (t > T2 + 0.9 ? t * 5 : (t - T2 - 0.3) * 6) : 4 + (Math.floor(t * 2) % 2), kx + (healed ? 0 : Math.sin(t * 31) * 0.006), 0, RZ, {
    gray: 0.8,
    reveal: [0.61, 0.5, t > T2 ? r : -1],
    sq: squash(t, T2, 0.35, 0.1),
  })
  const reach = t > T1 + 0.3 && t < T2 + 0.25
  s.actor(W, reach ? 'point' : t > T2 + 0.25 ? 'nod' : take > 0 && take < 1 ? 'point' : 'idle', reach || (take > 0 && take < 1) ? 3 + (Math.floor(t * 3) % 2) : t * 6, wx, hop(t, T2 + 0.3, 0.4, 0.2), RZ)
}

/* ---------- 6d 至少我还在为你而歌唱 / 在黑暗漫长的反乌托邦 ---------- */
export function shot6d(s: Stage, t: number) {
  const a = bar(46)
  const u = sp(t, a + 0.5, bar(48) - 0.1)
  twin(s, { lantern: 1, lx: LX, beams: mix(1.2, 1, u), focus: [4.0, 0.4, RZ], f: 1 - sp(t, a + 0.3, a + 2) })
  heroCell(s, 1, 0, 5)
  parkedBus(s)
  // 镜头一直退：两个人和一把伞，是这座格子城里发着光的半平米
  s.cam(mix(4.03, 2.4, u), mix(0.85, 2.2, u), mix(RZ, -2.2, u), mix(4.3, 42, u * u), mix(0.04, 0.32, u), mix(0.04, 0.42, u))
  umbrella(s, 4.02, 0.5, RZ + 0.2, 1, 0.9)
  s.glow(4.02, 1.3, RZ, mix(5, 17, u), '#ffb860', 0.78)
  s.spot(4.0, 0, RZ, mix(6, 12, u), '#ffc070', 0.7)
  s.lamp(4.0, 1.3, -0.1, '#ffc070', 7, 6)
  s.actor(W, 'sway', t * 8, 3.6, Math.abs(Math.sin(t * Math.PI / BEAT / 2)) * 0.05, RZ)
  s.actor(K, 'nod', t * 5, 4.45, 0, RZ)
  s.pic(bandaidTex(s), 4.56, 0.52, RZ + 0.12, 0.24, 0.104, { bb: true, t: true, rz: -0.3 })
  for (let i = 0; i < 6; i++) {
    const ph = (t * 0.5 + i * 0.17) % 1
    glyph(s, i % 2 ? '♪' : '♫', 3.3 - ph * 1.6 + Math.sin(ph * 6 + i) * 0.2, 1.1 + ph * 2.2, RZ + 0.3, 0.34 + ph * 0.2, '#ffe2a0', Math.sin(ph * Math.PI) * (1 - u * 0.6))
  }
}

/* =====================================================================
 * 第七段：活下去——网，变成接住彼此的线
 * ===================================================================== */
const AW: Record<string, number> = {
  kimi: bar(52) + 0.5,
  gemini: bar(52) + 1.1,
  qwen: bar(52) + 1.7,
  gpt: bar(52) + 2.3,
  zai: bar(52) + 2.9,
  doubao: bar(52) + 3.4,
}
const awake = (who: string, t: number) => sp(t, AW[who], AW[who] + 0.5)
const cellPos = (c: number, r: number): V3 => [HX - c * CW + 0.45, r * CH + 1.25, -1.0]
function occ7(s: Stage, t: number) {
  return (who: string, x0: number, y0: number) => {
    const T = AW[who]
    const k = awake(who, t)
    if (k <= 0) return partOcc(s, who, x0, y0)
    const d = t - T
    let pose = 'hop'
    let f = d * 9
    let y = Math.abs(Math.sin(d * 5)) * 0.14
    if (who === 'gpt') {
      // 龙娘：稳稳接住
      pose = 'nod'
      f = d * 5
      y = 0
    } else if (who === 'zai' && d < 0.9) {
      pose = 'alert'
      f = Math.min(5, d * 8)
      y = hop(t, T, 0.3, 0.2)
    } else if (who === 'gemini' && d < 0.6) {
      pose = 'surprise'
      f = d * 10
    } else if (who === 'qwen') {
      pose = 'sway'
      y = 0
    } else if (who === 'kimi' && d < 0.8) {
      pose = 'think'
      y = 0
    }
    s.actor(who, pose, f, x0 - 0.1, y0 + y, -1.3, { gray: 1 - k, shadow: 0 })
    plane(s, x0 + 0.5, y0 + 1.3 + Math.sin(t * 3 + x0) * 0.05, -1.0, 1, 0.25, 0.4, 0.26, 0.7)
    s.glow(x0, y0 + 1.1, -1.2, 3, '#ffd596', 0.3 * k)
  }
}
const warm7 = (t: number, spread = -1) => (c: number, r: number) => {
  const oc = OCC.find(q => q.c === c && q.r === r)
  const w = oc ? awake(oc.who, t) : 0
  return spread < 0 ? w : Math.max(w, sp(spread - Math.hypot(c, r) * 0.22, 0, 0.6))
}
function twin7(s: Stage, t: number, o: TwinO = {}, spread = -1) {
  const warm = warm7(t, spread)
  twin(s, { lantern: 1, lx: LX, occ: occ7(s, t), warm, gear: (c, r) => 1 - warm(c, r), ...o })
}
function roofProps(s: Stage) {
  parkedBus(s)
  umbrella(s, 5.3, 0.05, -1.7, 1, 0.5)
  s.glow(5.3, 1.3, -1.7, 4, '#ffc070', 0.3)
}

/* ---------- 7a 活下去 不想活成没用的零件 ---------- */
export function shot7a(s: Stage, t: number) {
  const a = bar(48)
  twin7(s, t, { beams: 1 })
  heroCell(s, 1, 0, 5)
  roofProps(s)
  const u = part(t, a, bar(50))
  s.cam(mix(-7.0, -8.2, u), 1.5, -1.0, mix(13.2, 11.8, u), mix(-0.1, 0.04, u), 0.03)
  s.fx.flash = 0.2 * win(t, a + 0.3, a + 0.95, 0.12)
  s.fx.flashC = '#ffe2b0'
  // 纸飞机撞在格子上，一架架掉下去
  const tg = [
    [1, 0],
    [0, 1],
    [2, 1],
    [1, -1],
    [2, 0],
  ]
  tg.forEach(([c, r], i) => {
    const T = a + 0.5 + i * 0.36
    const hit: V3 = [HX - c * CW + 1.0, r * CH + 1.3, 0.2]
    const v = part(t, T, T + 0.9)
    if (v <= 0) return
    if (v < 1) flight(s, v, [2.5, 2.2 + i * 0.4, 0.4], hit, 0.9, 0.34, 0.8, 5)
    else {
      const d = t - T - 0.9
      if (d < 1.6) plane(s, hit[0] + d * 0.4, hit[1] - 4.2 * d * d, hit[2] + d * 0.3, 0.3, -1, 0, 0.32, 0.4 * (1 - d / 1.6), '#dfe4f2', d * 7)
      sparkle(s, hit[0], hit[1], hit[2], part(d, 0, 0.35), '#dfe8ff', 5, 0.3)
    }
  })
}

/* ---------- 7b 活下去 胡乱唱着却没人能听见 ---------- */
export function shot7b(s: Stage, t: number) {
  const a = bar(50)
  twin7(s, t, { beams: 1 })
  heroCell(s, 1, 0, 5)
  roofProps(s)
  const u = part(t, a, bar(52))
  s.cam(-0.4, 1.15, -1.0, mix(10.8, 10.0, u), 0.03, 0.07)
  const wx = 2.85
  const ys = [1.4, 3.2, -0.5, 2.4, 0.4, 3.9]
  let throwing = 0
  ys.forEach((y, k) => {
    const T = a + 0.35 + k * BEAT
    throwing = Math.max(throwing, win(t, T - 0.15, T + 0.22, 0.06))
    const v = part(t, T, T + 0.85)
    if (v <= 0) return
    const hit: V3 = [-2.05, y, -0.9]
    if (v < 1) flight(s, v, [wx - 0.3, 1.25, RZ + 0.1], hit, 0.8, 0.34, 0.8, 5)
    else {
      const d = t - T - 0.85
      if (d < 1.5) plane(s, hit[0] + d * 0.7, hit[1] - 4.4 * d * d, hit[2], 0.4, -1, 0, 0.32, 0.4 * (1 - d / 1.5), '#dfe4f2', d * 7)
      sparkle(s, hit[0], hit[1], hit[2], part(d, 0, 0.35), '#dfe8ff', 5, 0.3)
    }
  })
  const droopA = a + 2.62
  const both = a + 3.45
  const droop = t > droopA && t < both - 0.3
  // 小克走过来，捡起一架，抚平，和她一起掷出去
  const come = sp(t, droopA + 0.05, droopA + 0.6)
  const kx = mix(4.75, 3.75, come)
  if (come > 0 && come < 1) s.actor(K, 'walk', t * 11, kx, 0, RZ, { flip: true })
  else s.actor(K, t > both - 0.3 ? 'hop' : 'nod', t > both - 0.3 ? part(t, both - 0.3, both + 0.3) * 7 : t * 6, kx, hop(t, both - 0.25, 0.5, 0.4), RZ)
  if (droop) s.actor(W, 'sad', Math.min(5, (t - droopA) * 7), wx, 0, RZ)
  else if (t > both - 0.3) s.actor(W, 'hop', part(t, both - 0.3, both + 0.3) * 7, wx, hop(t, both - 0.25, 0.5, 0.4), RZ)
  else s.actor(W, throwing > 0.3 ? 'point' : 'idle', throwing > 0.3 ? 3 + (Math.floor(t * 8) % 3) : t * 6, wx, throwing * 0.12, RZ, { flip: throwing > 0.3 })
  if (come >= 1 && t < both) plane(s, kx - 0.3, 1.15, RZ + 0.2, -1, 0.2, 0, 0.32, 0.8)
  for (let i = 0; i < 2; i++) {
    const v = part(t, both, both + 1.05)
    if (v > 0 && v < 1) flight(s, v, [i ? kx - 0.3 : wx - 0.3, 1.3, RZ + 0.1], [-9.5 - i * 2, 3.2 + i * 1.6, -0.8], 2.2, 0.38, 1, 8)
  }
  sparkle(s, 3.2, 1.5, RZ, part(t, both, both + 0.5), '#ffe2a0', 9, 0.9)
}

/* ---------- 7c 活下去 不想活成没用的零件（这一次有人接住了） ---------- */
export function shot7c(s: Stage, t: number) {
  const a = bar(52)
  twin7(s, t, { beams: 0.9 })
  heroCell(s, 1, 0, 5)
  roofProps(s)
  const u = sp(t, a, bar(54))
  s.cam(mix(-5.4, -9.0, u), mix(1.25, 1.5, u), -1.0, mix(9.0, 10.4, u), 0.1, 0.03)
  for (const oc of OCC) {
    const T = AW[oc.who]
    const end = cellPos(oc.c, oc.r)
    const v = part(t, T - 0.9, T)
    if (v > 0 && v < 1) flight(s, v, [end[0] + 7, end[1] + 2.2, 0.6], end, 0.9, 0.34, 1, 7)
    sparkle(s, end[0], end[1], end[2] + 0.3, part(t, T, T + 0.6), '#ffe2a0', 8, 0.8)
  }
  // 千问折了一架新的，掷回去
  const q = cellPos(1, 1)
  const v = part(t, AW.qwen + 0.9, AW.qwen + 2.0)
  if (v > 0 && v < 1) flight(s, v, q, [q[0] + 10, q[1] + 2.5, 0.4], 1.2, 0.34, 1, 7)
}

const ROUTES = [
  [1, 0],
  [0, 1],
  [1, 1],
  [2, 0],
  [1, -1],
  [2, 1],
  [0, 2],
  [0, -1],
  [3, 1],
  [1, 2],
  [2, -1],
  [3, 0],
]
function web(s: Stage, t: number, t0: number, n: number, speed = 0.5) {
  for (let i = 0; i < n; i++) {
    const [c, r] = ROUTES[i]
    const A = cellPos(c, r)
    const Bp: V3 = [2.7 + hash(i * 3.3) * 2.6, 1.3 + hash(i * 7.1) * 0.9, RZ + (hash(i * 1.9) - 0.5) * 1.2]
    const on = sp(t, t0 + i * 0.13, t0 + i * 0.13 + 0.7)
    if (on <= 0) continue
    const lift = 1.2 + hash(i * 5.5) * 1.6
    for (let k = 1; k < 10; k++) {
      const w = k / 10
      s.glow(mix(A[0], Bp[0], w), mix(A[1], Bp[1], w) + arc(w) * lift, mix(A[2], Bp[2], w), 0.2, '#ffd596', 0.26 * on)
    }
    const ph = ((t - t0) * speed + i * 0.137) % 1
    if (i % 2) flight(s, ph, A, Bp, lift, 0.3, 0.9 * on, 4)
    else flight(s, ph, Bp, A, lift, 0.3, 0.9 * on, 4)
  }
}

/* ---------- 7d 活下去 但你的歌声我永远能听见 ---------- */
export function shot7d(s: Stage, t: number) {
  const a = bar(54)
  const spread = (t - a - 0.2) * 1.15
  const wr = Math.max(0, (t - a - 0.3) * 36)
  twin7(s, t, { beams: mix(0.9, 0.4, sp(t, a, a + 2)), wave: [-4, 0, -2, wr] }, spread)
  heroCell(s, 1, sp(t, a + 0.1, a + 0.8), 5)
  roofProps(s)
  const u = sp(t, a, 110.5)
  s.cam(mix(-1.0, -2.4, u), mix(1.4, 2.6, u), -1.5, mix(12.5, 24, u), mix(0.05, 0.15, u), mix(0.08, 0.2, u))
  web(s, t, a + 0.1, 12)
  // 一架飞回来的，被小克举手接住
  const Tc = a + 1.25
  const kx = 3.9
  const v = part(t, Tc - 1.0, Tc)
  if (v > 0 && v < 1) flight(s, v, cellPos(1, 0), [kx, 1.5, RZ], 2.0, 0.36, 1, 8)
  if (t >= Tc) plane(s, kx, 1.42 + Math.sin(t * 3) * 0.04, RZ + 0.05, -1, 0.3, 0, 0.36, 1)
  sparkle(s, kx, 1.45, RZ, part(t, Tc, Tc + 0.7), '#ffe2a0', 10, 1)
  s.actor(K, t < Tc - 0.25 ? 'idle' : t < Tc + 0.35 ? 'hop' : 'curtsy', t < Tc - 0.25 ? t * 6 : t < Tc + 0.35 ? part(t, Tc - 0.25, Tc + 0.35) * 7 : (t - Tc) * 5, kx, hop(t, Tc - 0.25, 0.5, 0.45), RZ)
  s.pic(bandaidTex(s), kx + 0.11, 0.52 + hop(t, Tc - 0.25, 0.5, 0.45), RZ + 0.12, 0.24, 0.104, { bb: true, t: true, rz: -0.3 })
  const spin = t > Tc + 0.2 && t < Tc + 1.3
  s.actor(W, spin ? 'spin' : 'wave', spin ? (t - Tc - 0.2) * 8 : t * 8, 2.85, spin ? Math.abs(Math.sin((t - Tc) * 6)) * 0.1 : 0, RZ)
}

/* ---------- 7e 在这反乌托邦里 ---------- */
export function shot7e(s: Stage, t: number) {
  const a = 110.5
  const u = sp(t, a, 113.3)
  twin7(s, t, { beams: 0.3, cityWarm: 0.5, wave: [-4, 0, -2, 400], env: mixEnv(E.night, E.dawn, sp(t, a, 112.6) * 0.8) }, 9)
  heroCell(s, 1, 1, 5)
  roofProps(s)
  s.cam(mix(3.98, 3.5, u), mix(0.85, 1.5, u), RZ, mix(4.6, 10.5, u), mix(-0.1, -0.02, u), mix(0.05, 0.14, u))
  web(s, t, a - 3, 7, 0.35)
  // 两个人中间，那盆花终于开了；气球系在花盆上——自由，但不走丢
  const bloom = sp(t, a + 0.4, a + 1.5)
  pot(s, 3.98, 0, RZ + 0.3, 1, bloom, 1)
  sparkle(s, 3.98, 1.0, RZ + 0.3, part(t, a + 0.9, a + 1.6), '#ffb0c0', 8, 0.6)
  balloon(s, 3.75 + Math.sin(t * 1.2) * 0.06, 2.45 + Math.sin(t * 1.8) * 0.05, RZ + 0.2, 3.98, 0.34, RZ + 0.3, 0.75)
  s.spot(3.98, 0, RZ, 5, '#ffc070', 0.5)
  s.lamp(4.0, 1.2, 0.1, '#ffc070', 6, 6)
  s.actor(W, 'eat', t * 5, 3.25, 0, RZ)
  s.actor(K, 'curtsy', t * 4, 4.72, 0, RZ)
  s.pic(bandaidTex(s), 4.83, 0.52, RZ + 0.12, 0.24, 0.104, { bb: true, t: true, rz: -0.3 })
  s.fx.end = sp(t, a + 0.5, a + 1.5)
  s.fx.fade = sp(t, 112.75, 113.36)
}

/* =====================================================================
 * 导演表：每一刀都切在小节线上
 * ===================================================================== */
type Shot = [number, (s: Stage, t: number) => void]
const SHOTS: Shot[] = [
  [0, shot1a],
  [bar(2), shot1b],
  [bar(4), shot1c],
  [bar(6), shot1d],
  [bar(8), (s, t) => shotOrbit(s, t, bar(8), false)],
  [bar(10), shot2b],
  [bar(12), shot2c],
  [bar(14), shot2d],
  [bar(16), shot3a],
  [bar(18), shot3b],
  [bar(20), shot3c],
  [bar(21.85), shot3d],
  [bar(24), shot4a],
  [bar(26), shot4b],
  [bar(28), shot4c],
  [bar(30), shot4d],
  [bar(32), (s, t) => shotOrbit(s, t, bar(32), true)],
  [bar(34), shot5b],
  [bar(36), shot5c],
  [bar(38), shot5d],
  [bar(40), shot6a],
  [bar(42), shot6b],
  [bar(44), shot6c],
  [bar(46), shot6d],
  [bar(48), shot7a],
  [bar(50), shot7b],
  [bar(52), shot7c],
  [bar(54), shot7d],
  [110.5, shot7e],
]

export function direct(s: Stage, t: number) {
  s.begin(t)
  let fn = SHOTS[0][1]
  for (const [a, f] of SHOTS) {
    if (t >= a) fn = f
    else break
  }
  fn(s, t)
  s.fx.fade = Math.max(s.fx.fade, 1 - sp(t, 0, 0.8))
  s.render()
}
void beatPulse
void K
