import { BAR, BEAT, TAU, arc, backOut, bar, beatPhase, beatPulse, clamp, easeOut, hash, hop, kick, mix, part, sp, squash, win } from './base'
import { lerpC, mixEnv, type Env, type Stage } from './stage'
import {
  adOffTex,
  balloon,
  cloud,
  flight,
  glyph,
  labelTex,
  lampPost,
  ledTex,
  onigiri,
  paperBall,
  photoTex,
  plane,
  pot,
  shelter,
  sheet,
  signPole,
  sketchTex,
  sparkle,
  stack,
  utopiaTex,
  vending,
  wind,
  book,
  type Panel,
} from './props'

export const W = 'whale'
export const K = 'claude'

/* ---------- 色调 ---------- */
export const E: Record<string, Env> = {
  night: { top: '#0b1030', mid: '#1c2859', bot: '#44588f', fog: '#2c3b6e', fd: 0.019, hs: '#a9bcf2', hg: '#2c3765', hi: 2.5, key: '#c9d7ff', ki: 1.5, stars: 0.55 },
  stop: { top: '#131b45', mid: '#2f407a', bot: '#7688bd', fog: '#566aa2', fd: 0.034, hs: '#b9c9f7', hg: '#3b4877', hi: 2.7, key: '#d8e2ff', ki: 1.3, stars: 0.25 },
  day: { top: '#7f9bd8', mid: '#b3c5e8', bot: '#dde3f0', fog: '#bcc8e2', fd: 0.034, hs: '#f3f6ff', hg: '#8a96bd', hi: 3.2, key: '#ffffff', ki: 1.6, stars: 0 },
  quiet: { top: '#0d1130', mid: '#272b60', bot: '#5d528b', fog: '#39386a', fd: 0.03, hs: '#adaceb', hg: '#2d2b58', hi: 2.3, key: '#cbc5ff', ki: 1.0, stars: 0.75 },
  paper: { top: '#ffe6cf', mid: '#fff2e0', bot: '#fff9ef', fog: '#fff3e3', fd: 0.012, hs: '#ffffff', hg: '#f6dcc8', hi: 3.3, key: '#fff6e8', ki: 1.5, stars: 0 },
  street: { top: '#0a0f2c', mid: '#19234f', bot: '#35477d', fog: '#25315f', fd: 0.03, hs: '#98adea', hg: '#242d57', hi: 2.3, key: '#bccbff', ki: 1.1, stars: 0.4 },
  dawn: { top: '#2a3872', mid: '#9383b3', bot: '#ffc9a3', fog: '#7f7caa', fd: 0.015, hs: '#dcd5ff', hg: '#4c4c7e', hi: 2.8, key: '#ffdcbc', ki: 1.5, stars: 0.2 },
}

/* =====================================================================
 * 布景一：格子楼（没有空隙的网）与对面的天台
 * ===================================================================== */
export const HX = -3.9
export const CW = 3.4
export const CH = 2.5
const GRID_C = 8
const R0 = -4
const R1 = 5
export const OCC = [
  { c: 1, r: 0, who: 'kimi' },
  { c: 2, r: 0, who: 'gpt' },
  { c: 0, r: 1, who: 'gemini' },
  { c: 1, r: 1, who: 'qwen' },
  { c: 2, r: 1, who: 'doubao' },
  { c: 1, r: -1, who: 'zai' },
]
export type FacadeO = {
  warm?: (c: number, r: number) => number
  occ?: (who: string, x0: number, y0: number, c: number, r: number) => void
  gear?: (c: number, r: number) => number
}
/** 默认的邻居：灰色，跟着拍子机械点头，像零件 */
export function partOcc(s: Stage, who: string, x0: number, y0: number) {
  const f = Math.floor(beatPhase(s.t) * 6)
  s.actor(who, who === 'zai' ? 'doze' : 'nod', who === 'zai' ? s.t * 3 : f, x0 - 0.1, y0, -1.3, { gray: 1, shadow: 0 })
}
export function facade(s: Stage, o: FacadeO = {}) {
  const totalW = GRID_C * CW
  const midX = HX + CW / 2 - totalW / 2
  const y0 = R0 * CH
  const y1 = (R1 + 1) * CH
  const midY = (y0 + y1) / 2
  const frame = '#323d6e'
  s.m('box', '#212a54', midX, midY - 20, -2.4, totalW, y1 - y0 + 40, 0.5)
  for (let r = R0; r <= R1 + 1; r++) s.m('box', frame, midX, r * CH - 0.1, -1.05, totalW + 0.2, 0.2, 2.3)
  for (let c = 0; c <= GRID_C; c++) {
    const x = HX + CW / 2 - c * CW
    if (c === 0) {
      s.m('box', frame, x, (y0 + 0.72) / 2, -1.05, 0.2, 0.72 - y0, 2.3)
      s.m('box', frame, x, (1.98 + y1) / 2, -1.05, 0.2, y1 - 1.98, 2.3)
    } else s.m('box', frame, x, midY, -1.05, 0.2, y1 - y0, 2.3)
  }
  for (let c = 0; c < GRID_C; c++)
    for (let r = R0; r <= R1; r++) {
      if (c === 0 && r === 0) continue
      const x0 = HX - c * CW
      const yy = r * CH
      const oc = OCC.find(q => q.c === c && q.r === r)
      const h = hash(c * 7.3 + r * 3.1)
      const lit = oc ? 1 : h < 0.72 ? 0.55 + h * 0.5 : 0.12
      const w = o.warm ? o.warm(c, r) : 0
      const color = lerpC(lerpC('#333e6c', '#a9b9ea', lit), '#ffd596', w * Math.max(lit, 0.75))
      s.m('box', color, x0, yy + 1.15, -2.04, CW - 0.2, CH - 0.2, 0.06, { e: 0.5 * lit + 0.35 * w })
      const g = o.gear ? o.gear(c, r) : 0
      if (g > 0.01 && lit > 0.3) s.m('gear', lerpC('#6d7cb4', '#ffe9c4', w), x0 + 0.85, yy + 1.5, -1.9, 1.35 * g, 1.35 * g, 1, { rz: s.t * 1.3 * ((c + r) % 2 ? 1 : -1) + c, e: 0.25 })
      if (oc || h < 0.5) s.m('rbox', '#4a5685', x0 - 0.1, yy + 0.15, -0.85, 1.5, 0.3, 0.6)
      if (oc) (o.occ ?? ((who, a, b) => partOcc(s, who, a, b)))(oc.who, x0, yy, c, r)
    }
}

/** 小克的格子：桌子、白得刺眼的台灯、揉掉的画稿 */
export function heroCell(s: Stage, lamp = 1, warm = 0, balls = 5) {
  const c = lerpC('#b7c6f2', '#ffd596', warm)
  s.m('box', c, HX, 1.15, -2.04, CW - 0.2, CH - 0.2, 0.06, { e: 0.35 + 0.3 * lamp })
  s.m('rbox', '#55628f', HX - 0.2, 0.17, -0.75, 1.7, 0.34, 0.7)
  s.m('rbox', '#3d4975', HX + 1.72, 0.74, -1.0, 0.5, 0.06, 1.0)
  // 台灯
  const lx = HX + 0.8
  s.m('cyl', '#3a4570', lx, 0.37, -0.8, 0.22, 0.05, 0.22)
  s.rod('#3a4570', lx, 0.37, -0.8, lx + 0.06, 0.94, -0.8, 0.02)
  s.rod('#3a4570', lx + 0.06, 0.94, -0.8, lx - 0.22, 1.1, -0.8, 0.02)
  s.m('cone', '#e9efff', lx - 0.26, 1.04, -0.8, 0.26, 0.2, 0.26, { e: lamp, rz: -0.5 })
  const lc = lerpC('#eef3ff', '#ffd9a0', warm)
  s.glow(lx - 0.3, 0.96, -0.72, 1.0 * lamp, lc, 0.6)
  s.spot(HX - 0.3, 0.34, -0.72, 1.9, lc, 0.5 * lamp)
  s.glow(HX, 2.2, -1.2, 3.2, lc, 0.22 * lamp)
  stack(s, HX - 0.82, 0.36, -0.72, 4)
  for (let i = 0; i < balls; i++) paperBall(s, HX - 1.3 + hash(i * 2.3) * 2.6, 0.09, -0.32 + hash(i * 5.1) * 0.25, 0.15, i)
}

export function lantern(s: Stage, x: number, y: number, z: number, k: number) {
  s.m('rbox', '#ffd9a0', x, y + 0.15, z, 0.2, 0.26, 0.2, { e: 0.25 + 0.9 * k })
  s.m('rbox', '#8a6f5a', x, y + 0.3, z, 0.23, 0.04, 0.23)
  s.m('torus', '#8a6f5a', x, y + 0.37, z, 0.15, 0.15, 0.15)
  if (k <= 0) return
  s.glow(x, y + 0.25, z, 2.8 * k, '#ffb65c', 0.7)
  s.spot(x, y, z, 4.6, '#ffb65c', 0.42 * k)
  s.lamp(x - 0.2, y + 0.8, z + 0.5, '#ffb060', 7 * k, 7)
}

/** 对面的天台 */
export function roofSet(s: Stage, lanternK: number, lx = 4.25) {
  s.m('box', '#29335f', 8.2, -30, -3.2, 12, 60, 9.6)
  s.m('rbox', '#3b4776', 8.2, 0.1, 1.5, 12.1, 0.22, 0.22)
  s.m('rbox', '#3b4776', 2.3, 0.08, -3.2, 0.22, 0.18, 9.6)
  s.m('rbox', '#3b4776', 8.2, 0.3, -7.9, 12.1, 0.6, 0.22)
  // 楼身上零星的冷窗
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if (hash(i * 3.7 + j * 9.1) > 0.35) s.m('box', '#8fa0d6', 3.6 + i * 2.6, -1.3 - j * 2.3, 1.62, 1.1, 0.9, 0.04, { e: 0.3 })
  // 水塔
  s.m('cyl', '#48568a', 7.6, 1.75, -4.4, 2.0, 1.5, 2.0)
  s.m('cone', '#55649a', 7.6, 2.8, -4.4, 2.2, 0.6, 2.2)
  for (const [dx, dz] of [
    [-0.7, -0.7],
    [0.7, -0.7],
    [-0.7, 0.7],
    [0.7, 0.7],
  ])
    s.rod('#3a4570', 7.6 + dx, 0, -4.4 + dz, 7.6 + dx, 1.0, -4.4 + dz, 0.05)
  // 楼梯间
  s.m('rbox', '#36406e', 11.2, 1.05, -4.6, 2.6, 2.1, 2.4)
  s.m('box', '#5a67a0', 10.5, 0.8, -3.38, 0.75, 1.5, 0.05)
  s.m('rbox', '#54618f', 5.2, 0.32, -5.8, 1.1, 0.64, 0.8)
  s.rod('#3a4570', 12.6, 0, -6.6, 12.6, 4.2, -6.6, 0.035)
  s.glow(12.6, 4.25, -6.6, 0.7, '#ff6b6b', 0.5 + 0.5 * Math.sin(s.t * 3))
  lantern(s, lx, 0, -0.45, lanternK)
}

const SRC = [
  [-20, 30, -40],
  [12, 36, -46],
  [32, 28, -34],
]
/** 探照灯：太耀眼的光。focus 给出时向那里聚拢 */
export function beams(s: Stage, k: number, focus?: [number, number, number], f = 0) {
  SRC.forEach((p, i) => {
    const a = s.t * 0.42 + i * 2.1
    let tx = Math.sin(a) * 26 + i * 5 - 5
    let ty = -22
    let tz = -8 + Math.cos(a * 0.8) * 15
    if (focus && f > 0) {
      tx = mix(tx, focus[0], f)
      ty = mix(ty, focus[1], f)
      tz = mix(tz, focus[2], f)
    }
    s.beam(p[0], p[1], p[2], tx, ty, tz, mix(6.5, 3.2, f), '#dfe8ff', 0.1 * k)
    s.glow(p[0], p[1], p[2], 5, '#e8efff', 0.7 * k)
  })
}

export type TwinO = FacadeO & { lx?: number; lantern?: number; beams?: number; cityWarm?: number; wave?: [number, number, number, number]; focus?: [number, number, number]; f?: number; env?: Env }
export function twin(s: Stage, o: TwinO = {}) {
  s.env(o.env ?? E.night)
  s.city({ warm: o.cityWarm ?? 0, lit: 0.55, wave: o.wave })
  facade(s, o)
  roofSet(s, o.lantern ?? 1, o.lx)
  beams(s, o.beams ?? 1, o.focus, o.f)
}

const numbF = (t: number) => 3 + (Math.floor(t * 1.4) % 3)
const WX = 3.3 // 本鲸在天台的位置
const RZ = -0.9

/* ---------- 1a 只因为 你那渴望自由的心脏 / 困在一张没空隙的网 ---------- */
export function shot1a(s: Stage, t: number) {
  twin(s, { lantern: 0, beams: 0.6 })
  heroCell(s, 1, 0, 5)
  const u = sp(t, 0.9, 4.75)
  s.cam(mix(HX - 0.25, -1.3, u), mix(1.02, 1.3, u), -1.0, mix(3.5, 13.2, u), mix(-0.16, 0.05, u), mix(0.03, 0.07, u))
  // 小克：灰色，埋头
  const look = win(t, 0.1, 1.5, 0.3)
  s.actor(K, look > 0.5 ? 'petri' : 'read', look > 0.5 ? 4 : t * 2, HX - 0.5, 0, -1.25, { gray: 1 })
  // 顶着天花板的红气球：那颗想飞的心
  const bob = Math.abs(Math.sin(t * 2.3)) * 0.07
  balloon(s, HX - 1.05 + Math.sin(t * 0.9) * 0.06, 1.96 - bob, -0.9, HX - 1.0, 0.36, -0.72, 0.8)
  s.glow(HX - 1.05, 1.96, -0.8, 1.6, '#ff6b6b', 0.25 + 0.1 * beatPulse(t))
  s.actor(W, 'idle', t * 5, WX, 0, RZ, { tint: '#aab6de' })
}

/* ---------- 1b 我们的周围并非没光亮 / 只是太耀眼将我们灼伤 ---------- */
export function shot1b(s: Stage, t: number) {
  const a = bar(2)
  const glare = win(t, a + 1.75, a + 2.9, 0.4)
  const lit = sp(t, a + 2.95, a + 3.6)
  twin(s, { lantern: lit, beams: 1, focus: [WX, 0.6, RZ], f: glare })
  heroCell(s, 1, 0, 5)
  const u = part(t, a, bar(4))
  s.cam(mix(3.9, 3.6, u), 0.82, RZ, mix(6.4, 5.3, u), mix(0.34, 0.18, u), 0.05)
  s.fx.flash = glare * 0.5
  const shiver = glare > 0.25
  s.actor(W, shiver ? 'shiver' : lit > 0.2 ? 'nod' : 'idle', shiver ? t * 12 : t * 6, WX + (shiver ? Math.sin(t * 40) * 0.015 : 0), 0, RZ, {
    flash: glare * 0.45,
    tint: lerpC('#aab6de', '#ffffff', lit),
    sq: squash(t, a + 2.95, 0.4, 0.12),
  })
  sparkle(s, 4.25, 0.35, -0.45, part(t, a + 2.95, a + 3.6), '#ffd08a', 7, 0.6)
}

/* ---------- 1c 在这个世界难免会迷茫 / 但别再把小刀带在身上 ---------- */
export function shot1c(s: Stage, t: number) {
  const a = bar(4)
  twin(s, { lantern: 1, beams: 0.8 })
  const T = [a + 0.25, a + 1.2, a + 2.2]
  heroCell(s, 1, 0, 5)
  const u = part(t, a, bar(6))
  s.cam(-0.55, 1.05, -1.0, mix(10.8, 9.4, u), 0.04, 0.06)
  // 小克把自己的画一张张揉掉，扔出窗
  let throwing = 0
  T.forEach((t0, i) => {
    throwing = Math.max(throwing, win(t, t0 - 0.3, t0 + 0.25, 0.12))
    const v = (t - t0) / (i === 2 ? 0.95 : 1.25)
    if (v <= 0 || v >= 1) return
    const sx = HX + 0.55
    if (i < 2) paperBall(s, mix(sx, 0.4 + i * 0.5, v), 1.1 + 2.2 * v - 9.5 * v * v, -1.0, 0.16, t * 9)
    else paperBall(s, mix(sx, 2.72, v), mix(1.1, 0.78, v) + arc(v) * 1.5, mix(-1.0, RZ + 0.12, v), 0.16, t * 9)
  })
  s.actor(K, throwing > 0.3 ? 'shake' : 'petri', throwing > 0.3 ? t * 12 : numbF(t), HX - 0.5 + throwing * 0.25, 0, -1.25, { gray: 1 })
  balloon(s, HX - 1.05, 1.93 - Math.abs(Math.sin(t * 2.3)) * 0.06, -0.9, HX - 1.0, 0.36, -0.72, 0.8)
  // 本鲸：吓一跳 → 冲到天台边 → 用饭碗接住
  const notice = a + 1.25
  const run = sp(t, a + 1.75, a + 2.45)
  const wx = mix(WX, 2.72, run)
  const caught = t > T[2] + 0.95
  if (t < notice) s.actor(W, 'idle', t * 6, wx, 0, RZ)
  else if (t < a + 1.75) {
    s.actor(W, 'surprise', (t - notice) * 12, wx, hop(t, notice, 0.3, 0.14), RZ)
    glyph(s, '!', wx + 0.42, 1.25, RZ, 0.42, '#ffe08a', win(t, notice, a + 1.9, 0.1))
  } else if (run < 1) s.actor(W, 'walk', t * 12, wx, 0, RZ, { flip: true })
  else s.actor(W, 'eat', caught ? t * 5 : 0, wx, hop(t, T[2] + 0.72, 0.42, 0.26), RZ, { sq: squash(t, T[2] + 1.14, 0.3, 0.1) })
  sparkle(s, 2.72, 0.8, RZ + 0.15, part(t, T[2] + 0.95, T[2] + 1.5), '#fff0c0', 6, 0.45)
}

/* ---------- 1d 至少我还在为你而歌唱 / 在黑暗漫长的反乌托邦 ---------- */
export function shot1d(s: Stage, t: number) {
  const a = bar(6)
  const b = bar(7)
  twin(s, { lantern: 1, beams: 0.8 })
  heroCell(s, 1, 0, 5)
  const wx = 2.72
  const follow = sp(t, b - 0.1, b + 1.7)
  s.cam(mix(wx + 0.1, -1.2, follow), mix(0.95, 1.5, follow), -1.0, mix(4.3, 12.5, follow), mix(-0.14, 0.05, follow), mix(0.04, 0.13, follow))
  // 摊开：是一朵没画完的花
  const open = sp(t, a + 0.15, a + 0.75)
  const fold = sp(t, a + 1.15, a + 1.75)
  const px = wx + 0.02
  const py = 1.36
  if (fold < 1) sheet(s, sketchTex(s, 0, false), px, py + (1 - open) * -0.5, RZ + 0.3, 0.62 * open * (1 - fold), 0, fold * 3, fold * 1.2)
  if (open < 1) paperBall(s, px, 0.82, RZ + 0.14, 0.16 * (1 - open), t)
  sparkle(s, px, py, RZ + 0.3, part(t, a + 1.45, a + 2.0), '#ffe2a0', 7, 0.5)
  // 折成纸飞机，朝那扇窗掷过去——这就是她的“歌”
  const T0 = b + 0.05
  const fu = part(t, T0, T0 + 1.45)
  if (fold > 0.5 && t < T0) plane(s, px - 0.1, py + Math.sin(t * 4) * 0.03, RZ + 0.3, -1, 0.15, 0, 0.36 * backOut(part(fold, 0.5, 1)), 0.7)
  const land: [number, number, number] = [HX + 1.74, 0.86, -1.0]
  if (fu > 0 && fu < 1) flight(s, fu, [px - 0.2, py, RZ + 0.2], land, 1.3, 0.36, 0.9, 7)
  else if (fu >= 1) {
    // 轻轻碰到窗框，落在窗台上，没被看见
    plane(s, land[0], land[1], land[2], -1, -0.1, 0.3, 0.34, 0.35 + 0.15 * Math.sin(t * 3))
    sparkle(s, land[0], land[1] + 0.1, land[2], part(t, T0 + 1.45, T0 + 1.9), '#ffe2a0', 5, 0.3)
  }
  const wind1 = t > T0 - 0.35 && t < T0 + 0.35
  if (wind1) s.actor(W, 'point', 2 + (t - T0 + 0.35) * 6, wx, hop(t, T0 - 0.1, 0.35, 0.16), RZ, { flip: true })
  else if (t > T0) s.actor(W, 'wave', t * 7, wx, 0, RZ)
  else s.actor(W, 'nod', t * 5, wx, 0, RZ)
  s.actor(K, 'petri', numbF(t), HX - 0.5, 0, -1.25, { gray: 1 })
  balloon(s, HX - 1.05, 1.93 - Math.abs(Math.sin(t * 2.3)) * 0.06, -0.9, HX - 1.0, 0.36, -0.72, 0.8)
  s.fx.title = win(t, b - 0.6, bar(8) - 0.15, 0.5)
}

/* =====================================================================
 * 布景二：终点站
 * ===================================================================== */
const WEEK = ['一', '二', '三', '四', '五', '六', '日']
export function stopSet(s: Stage, panels: Panel[], led: ReturnType<typeof ledTex>, lampWarm = 0, env: Env = E.stop) {
  s.env(env)
  s.city({ lit: 0.4, y: -6 })
  s.m('disc', '#303b69', 0, -0.46, 0, 220, 1, 220)
  s.m('rbox', '#4b5887', 0, -0.2, -0.6, 11.4, 0.4, 5.4)
  s.m('box', '#ffe2a0', 0, 0.004, 1.9, 11, 0.02, 0.12, { e: 0.25 })
  s.m('box', '#252d55', 0, -0.41, 5.6, 160, 0.1, 6.6)
  for (let i = -12; i <= 12; i++) s.m('box', '#aab6de', i * 3.2, -0.355, 5.6, 1.5, 0.02, 0.12, { e: 0.2 })
  shelter(s, -0.4, -1.3, panels, led)
  signPole(s, 3.0, -0.3)
  vending(s, -4.1, -1.5)
  lampPost(s, 4.2, -1.7, lampWarm, 1)
  s.m('cyl', '#55628f', 2.2, 0.36, -1.5, 0.5, 0.72, 0.5)
}
const offPanels = (s: Stage): Panel[] => [0, 1, 2].map(() => ({ front: adOffTex(s), back: adOffTex(s), ry: 0, lit: 0.25 }))
const BENCH_Y = 0.47
const BENCH_Z = -1.25
const KX = -1.35 // 小克在长椅上的位置
/** 小克随身带着的气球 */
function heldBalloon(s: Stage, x: number, y: number, z: number, t: number, size = 0.75) {
  balloon(s, x - 0.5 + Math.sin(t * 1.1) * 0.06, y + 1.85 + Math.sin(t * 1.7) * 0.04, z - 0.05, x - 0.3, y + 0.5, z + 0.02, size)
}

/* ---------- 2a/5a 天空和地球转啊转 / 我站在地上看了又看 ---------- */
export function shotOrbit(s: Stage, t: number, a: number, again: boolean) {
  const u = part(t, a, a + 2 * BAR)
  // 日子像延时摄影一样转过去
  const day = 0.5 - 0.5 * Math.cos(((t - a) / BAR) * TAU)
  const beat = Math.floor((t - a) / BEAT)
  stopSet(s, offPanels(s), ledTex(s, 'w' + (beat % 7), '周' + WEEK[beat % 7], '--:--'), 0, mixEnv(E.stop, E.day, day * 0.85))
  const kx = 1.3
  const kz = 0.7
  s.cam(kx, 1.0, kz, mix(8.2, 7.2, u), mix(-0.95, 0.85, u), 0.13)
  const ang = ((t - a) / BAR) * TAU - 0.6
  const cx = kx
  s.m('sph', '#fff0b8', cx + Math.cos(ang) * 11, 1 + Math.sin(ang) * 9, -9, 1.5, 1.5, 1.5, { basic: true })
  s.glow(cx + Math.cos(ang) * 11, 1 + Math.sin(ang) * 9, -9, 7, '#ffdf9a', 0.6)
  s.m('sph', '#e8eeff', cx - Math.cos(ang) * 11, 1 - Math.sin(ang) * 9, -9, 1.1, 1.1, 1.1, { basic: true })
  s.glow(cx - Math.cos(ang) * 11, 1 - Math.sin(ang) * 9, -9, 4.5, '#cfdcff', 0.5)
  s.actor(K, 'petri', numbF(t), kx, 0, kz, { gray: again ? 0.9 : 1 })
  if (!again) heldBalloon(s, kx, 0, kz, t)
  if (again) {
    // 这一次，雾里有两盏暖灯在靠近
    const k = sp(t, a + 1.9, a + 2 * BAR)
    const bx = mix(34, 13, k)
    for (const dz of [-0.26, 0.26]) s.glow(bx, 0.6, 0.8 + dz, 1.2 + 2.2 * k, '#ffd27a', 0.9 * k)
    s.spot(bx - 2, 0, 0.8, 5, '#ffd27a', 0.3 * k)
  }
}

/* ---------- 2b 终点公交站无人在 / 永远不存在的下一班 ---------- */
export function shot2b(s: Stage, t: number) {
  const a = bar(10)
  const blink = Math.floor(t * 2) % 2 ? '--:--' : '-- --'
  stopSet(s, offPanels(s), ledTex(s, blink, '下一班', blink))
  const u = part(t, a, bar(12))
  s.cam(-0.1, 1.25, -1.0, mix(8.6, 7.6, u), mix(0.05, -0.05, u), 0.07)
  s.actor(K, 'petri', numbF(t), KX, BENCH_Y, BENCH_Z, { gray: 1 })
  heldBalloon(s, KX, BENCH_Y, BENCH_Z, t)
  // 本鲸走进来，在长椅另一头坐下，再一点点挪近
  const walk = part(t, a + 0.1, a + 1.75)
  const up = part(t, a + 1.85, a + 2.3)
  const s1 = sp(t, a + 2.85, a + 3.1)
  const s2 = sp(t, a + 3.4, a + 3.65)
  if (walk < 1) s.actor(W, 'walk', t * 11, mix(5.6, 1.5, walk), 0, 0.3, { flip: true })
  else if (up < 1) s.actor(W, 'hop', up * 7, mix(1.5, 1.1, up), mix(0, BENCH_Y, up) + arc(up) * 0.5, mix(0.3, BENCH_Z, up))
  else {
    const x = 1.1 - s1 * 0.6 - s2 * 0.55
    const y = BENCH_Y + arc(part(t, a + 2.85, a + 3.1)) * 0.1 + arc(part(t, a + 3.4, a + 3.65)) * 0.1
    s.actor(W, 'idle', t * 6, x, y, BENCH_Z, { sq: squash(t, a + 2.3, 0.3, 0.1) })
  }
}

/* ---------- 2c 我站在原地转又转 / 回忆像相册翻了又翻 ---------- */
function flipPanels(t: number, t0: number, gap: number, front: (i: number) => THREE_Tex, back: (i: number) => THREE_Tex, litA: number, litB: number): Panel[] {
  return [0, 1, 2].map(i => {
    const f = sp(t, t0 + i * gap, t0 + i * gap + 0.42)
    return { front: front(i), back: back(i), ry: f * Math.PI, lit: mix(litA, litB, f) }
  })
}
type THREE_Tex = ReturnType<typeof adOffTex>
export function shot2c(s: Stage, t: number) {
  const a = bar(12)
  const panels = flipPanels(
    t,
    bar(13) + 0.02,
    BEAT,
    () => adOffTex(s),
    i => photoTex(s, i),
    0.25,
    1
  )
  stopSet(s, panels, ledTex(s, '--:--', '下一班', '--:--'))
  const u = part(t, a, bar(14))
  s.cam(-0.72, 1.3, -1.2, mix(5.3, 4.7, u), mix(0.12, 0.04, u), 0.05)
  const wx = -0.05
  // 一只饭团，被推过半张长椅
  const push = sp(t, a + 1.0, a + 1.75)
  const give = t > a + 0.85
  s.actor(W, give && push < 1 ? 'point' : push >= 1 && t > bar(13) ? 'surprise' : 'eat', give && push < 1 ? 3 : push >= 1 && t > bar(13) ? Math.min(5, (t - bar(13)) * 8) : t * 5, wx, BENCH_Y, BENCH_Z, {
    flip: give && push < 1,
  })
  if (give) onigiri(s, mix(wx - 0.4, KX + 0.52, push), BENCH_Y - 0.02, BENCH_Z + 0.22, 1)
  const see = t > a + 1.8
  s.actor(K, see ? 'tilt' : 'petri', see ? Math.min(2, (t - a - 1.8) * 5) : numbF(t), KX, BENCH_Y, BENCH_Z, { gray: see ? 0.94 : 1 })
  heldBalloon(s, KX, BENCH_Y, BENCH_Z, t)
}

/* ---------- 2d 人生本该如花绚烂 / 为何我的却如此的平淡 ---------- */
export function shot2d(s: Stage, t: number) {
  const a = bar(14)
  const b = bar(15)
  const panels: Panel[] = [0, 1, 2].map(i => {
    const f = sp(t, a + i * 0.14, a + i * 0.14 + 0.45)
    const off = sp(t, b + 0.2 + i * 0.42, b + 0.32 + i * 0.42)
    return { front: photoTex(s, 3), back: photoTex(s, i), ry: Math.PI + f * Math.PI, lit: (1 - off) * (0.9 + 0.1 * beatPulse(t)) + 0.1 }
  })
  stopSet(s, panels, ledTex(s, '--:--', '下一班', '--:--'))
  const u = part(t, a, bar(16))
  s.cam(-0.7, 1.55, -1.2, mix(6.2, 7.3, u), mix(-0.2, -0.1, u), -0.03)
  const bloom = 1 - sp(t, b + 0.2, b + 1.2)
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.25 + hash(i * 3.1)) % 1
    s.glow(-2.0 + hash(i * 7.7) * 3.4, 1.0 + ph * 2.4, -1.0 + hash(i) * 1.2, 0.16 + 0.1 * hash(i * 5), ['#ffb0c0', '#ffe08a', '#ffffff'][i % 3], Math.sin(ph * Math.PI) * 0.9 * bloom)
  }
  onigiri(s, KX + 0.52, BENCH_Y - 0.02, BENCH_Z + 0.22, 1)
  // 灯牌一块块灭掉，她起身走了
  const leave = part(t, b + 1.0, bar(16))
  if (leave <= 0) s.actor(K, 'petri', numbF(t), KX, BENCH_Y, BENCH_Z, { gray: 1 })
  else {
    const d = part(leave, 0, 0.25)
    s.actor(K, 'walk', t * 9, mix(KX, -4.6, leave), mix(BENCH_Y, 0, d) + arc(d) * 0.2, mix(BENCH_Z, 0.4, d), { gray: 1, flip: true })
  }
  const kx = leave > 0 ? mix(KX, -4.6, leave) : KX
  heldBalloon(s, kx, leave > 0 ? 0 : BENCH_Y, leave > 0 ? 0.4 : BENCH_Z, t)
  s.actor(W, t > b + 0.6 ? 'sad' : 'idle', t > b + 0.6 ? Math.min(3, (t - b - 0.6) * 4) : t * 6, -0.05, BENCH_Y, BENCH_Z)
}

/* =====================================================================
 * 第三段：都带走吧（鼓和贝斯都停了）
 * ===================================================================== */
const PAGE_N = 5
/* ---------- 3a 就把我吉他带走吧 / 就把我的歌也带走吧 ---------- */
export function shot3a(s: Stage, t: number) {
  const a = bar(16)
  stopSet(s, offPanels(s), ledTex(s, '--:--', '下一班', '--:--'), 0, E.quiet)
  const u = part(t, a, bar(18))
  const kx = -3.2
  const kz = 1.2
  s.cam(kx + 0.3, 1.15, kz, mix(5.6, 4.6, u), mix(0.42, 0.3, u), 0.0)
  wind(s, kx, 0.5, kz - 1.6, 7, 7, -1, 0.16)
  s.actor(K, 'sad', Math.min(5, 2 + (t - a) * 0.9), kx, 0, kz, { gray: 1 })
  book(s, kx, 0.5, kz + 0.3, 0.8)
  heldBalloon(s, kx, 0, kz, t)
  // 画稿一页页被风带走：有一页画的是吉他
  for (let i = 0; i < PAGE_N; i++) {
    const t0 = a + 0.25 + i * BEAT * 1.5
    const v = part(t, t0, t0 + 2.2)
    if (v <= 0 || v >= 1) continue
    const e = easeOut(v)
    sheet(s, sketchTex(s, [3, 0, 1, 4, 2][i], false), kx + e * (3.4 + i * 0.5), 0.62 + e * (2.6 + hash(i) * 0.8) + Math.sin(v * 9 + i) * 0.12, kz + 0.3 - e * 1.4, 0.5, v * 5 + i, v * 3, Math.sin(v * 7) * 0.8, '#dfe4f2')
  }
}

/* ---------- 3b 连同我的理想我的人生统统都带走吧 ---------- */
export function shot3b(s: Stage, t: number) {
  const a = bar(18)
  stopSet(s, offPanels(s), ledTex(s, '--:--', '下一班', '--:--'), 0, E.quiet)
  const u = part(t, a, bar(20))
  s.cam(-0.3, 1.75, 0.9, mix(9.8, 9.0, u), 0.02, 0.05)
  wind(s, 0, 0.6, -0.6, 8, 9, -1, 0.16)
  // 小克松开了手，头也不回
  const kx = mix(-3.2, -6.6, u)
  s.actor(K, 'walk', t * 7, kx, 0, 1.2, { gray: 1, flip: true })
  // 本鲸：追着接每一页
  const C = [a + 0.65, a + 1.35, a + 2.05]
  const CXs = [3.4, 2.5, 1.7]
  const grab = a + 3.52 // 起跳去够气球
  let wx = 5.8
  let wy = 0
  let pose = 'walk'
  if (t < C[0]) wx = mix(5.8, CXs[0], part(t, a + 0.05, C[0]))
  else if (t < C[1]) wx = mix(CXs[0], CXs[1], sp(t, C[0] + 0.2, C[1]))
  else if (t < C[2]) wx = mix(CXs[1], CXs[2], sp(t, C[1] + 0.2, C[2]))
  else wx = mix(CXs[2], 0.15, sp(t, C[2] + 0.25, grab))
  for (const c of C) wy = Math.max(wy, hop(t, c - 0.22, 0.44, 0.55))
  const jump = part(t, grab, grab + 0.95)
  if (jump > 0) {
    wy = arc(Math.min(jump, 0.62) / 1.24) * 1.35
    pose = 'hop'
  }
  let n = 0
  for (const c of C) if (t > c) n++
  // 气球：那颗心往上飘走，本鲸在最后一拍够到了绳子
  const rise = sp(t, a + 0.3, grab + 0.45)
  let bx = mix(-3.7, 0.3, rise) + Math.sin(t * 1.3) * 0.1
  let by = mix(1.9, 4.05, rise)
  let ax = bx - 0.05
  let ay = by - 1.55
  if (jump > 0.45) {
    by = Math.min(by, wy + 3.1)
    ax = wx + 0.12
    ay = wy + 0.78
    bx = wx + 0.2 + Math.sin(t * 2) * 0.05
  }
  balloon(s, bx, by, 1.1, ax, ay, 1.1, 0.8)
  sparkle(s, wx + 0.12, wy + 0.9, 1.2, part(t, grab + 0.45, grab + 0.95), '#ffe2a0', 7, 0.5)
  s.actor(W, pose === 'hop' ? 'hop' : wy > 0.05 ? 'hop' : 'walk', pose === 'hop' ? 2 + jump * 2 : wy > 0.05 ? 3 : t * 13, wx, wy, 1.2, { flip: pose === 'walk' && wy <= 0.05 })
  if (n > 0) stack(s, wx, wy + 1.0, 1.2, n * 2, t * 6)
  // 漫天的画稿
  for (let i = 0; i < 7; i++) {
    const ci = i < 3 ? C[i] : 1e9
    if (t > ci) continue
    let x = -2.6 + i * 1.25 + (t - a) * (0.55 + hash(i) * 0.5)
    let y = 2.3 + Math.sin(t * 1.4 + i * 1.7) * 0.45 + (i % 3) * 0.55
    if (i < 3) {
      const k = sp(t, ci - 0.5, ci)
      x = mix(x, CXs[i], k)
      y = mix(y, 1.55, k)
    }
    sheet(s, sketchTex(s, i, false), x, y, 1.0 - (i % 2) * 0.6, 0.48, t * 2.2 + i, t * 1.3 + i * 2, Math.sin(t * 2 + i) * 0.6, '#dfe4f2')
  }
}

/* ---------- 3c 也许某个看不见的地方 / 签字笔画出了乌托邦 ---------- */
export function shot3c(s: Stage, t: number) {
  const a = bar(20)
  s.env({ ...E.quiet, fd: 0.02, hi: 1.7 })
  s.m('disc', '#1b2046', 0, 0, 0, 200, 1, 200)
  const u = sp(t, a + 0.1, bar(21.85))
  s.cam(0, mix(0.6, 0, u), mix(0, -0.4, u), mix(4.6, 14.5, u), mix(0.3, 0, u), mix(0.22, 1.12, u))
  s.spot(0, 0, 0, 4.2, '#ffcf8a', 0.55)
  s.lamp(0.4, 0.9, 0.7, '#ffc070', 8, 8)
  // 一笔一笔，线从她脚下长出去
  const p = part(t, a + 0.35, bar(21.85) - 0.1)
  s.pic(utopiaTex(s, p), 0, 0.04, 0, 11.5, 11.5, { rx: -Math.PI / 2, add: true, o: 0.95 })
  for (let i = 0; i < 5; i++) {
    const an = (i / 5) * TAU + 0.5
    sheet(s, sketchTex(s, i, p > 0.2 + i * 0.14), Math.cos(an) * 0.95, 0.03 + i * 0.002, Math.sin(an) * 0.75 + 0.1, 0.5, -Math.PI / 2, 0, an, '#fff3de')
  }
  const draw = Math.floor(t * 4) % 2
  s.actor(W, draw ? 'point' : 'nod', draw ? 3 + (Math.floor(t * 8) % 3) : t * 6, 0, 0, 0)
  s.rod('#3b3550', 0.36, 0.44, 0.1, 0.5, 0.2, 0.22, 0.018)
  balloon(s, -0.55 + Math.sin(t) * 0.05, 1.75, -0.2, -0.3, 0.35, 0, 0.62)
  stack(s, -0.75, 0.02, 0.55, 6)
}

/* ---------- 3d 我会八小时清醒 八小时做梦 八小时种朵花 ---------- */
export function shot3d(s: Stage, t: number) {
  const a = bar(21.85)
  const tA = a + 1.5
  const tB = a + 2.62
  s.env(E.paper)
  const end = bar(24)
  const u = part(t, a, end)
  s.cam(0, 1.0, 0.5, mix(8.6, 7.6, u), Math.sin(t * 0.5) * 0.04, 0.26)
  s.fx.flash = (1 - sp(t, a, a + 0.5)) * 0.9
  s.fx.flashC = '#fff6e6'
  // 纸上的背景：刚才画的线稿
  s.pic(utopiaTex(s, 1, '#e3b98f'), 0, 4.2, -9, 17, 17, { t: true, o: 0.55 })
  cloud(s, -6, 4.6, -6, 1.2, '#ffffff', 0.7)
  cloud(s, 6.5, 5.2, -7, 1.5, '#ffffff', 0.7)
  // 一天被分成三等份的转盘
  const TH = TAU / 3
  const spin = -TH * (sp(t, tA - 0.2, tA + 0.22) + sp(t, tB - 0.2, tB + 0.22))
  s.m('cyl', '#fffaf2', 0, -0.2, 0, 7.2, 0.3, 7.2)
  s.m('cyl', '#f1d9c3', 0, -0.42, 0, 7.5, 0.2, 7.5)
  const cols = ['#ffe7a6', '#cdcaff', '#c2ecce']
  const names = ['清醒', '做梦', '种花']
  for (let k = 0; k < 3; k++) {
    const A = spin + k * TH
    s.m('sector', cols[k], 0, -0.04, 0, 6.9, 1, 6.9, { ry: A - (150 * Math.PI) / 180 })
    const P = (r: number, da: number): [number, number] => [Math.sin(A + da) * r, Math.cos(A + da) * r]
    const front = Math.cos(A)
    const vis = clamp((front - 0.15) * 2.2)
    if (vis > 0.02) {
      const [lx, lz] = P(2.35, -0.86)
      s.rod('#c9a27a', lx, 0, lz, lx, 1.2, lz, 0.03)
      s.pic(labelTex(s, names[k], ['#d48a2c', '#6d62c9', '#3f9a62'][k]), lx, 1.45, lz, 1.1, 0.55, { ry: A, t: true, o: vis })
    }
    if (k === 0) {
      const [dx, dz] = P(0.8, 0)
      s.m('rbox', '#e9c59c', dx, 0.3, dz, 1.5, 0.6, 0.6, { ry: A })
      const [gx, gz] = P(1.0, 0.95)
      s.m('sph', '#ffd35c', gx, 2.2, gz, 0.7, 0.7, 0.7, { e: 0.8 })
      s.glow(gx, 2.2, gz, 2.6, '#ffe08a', 0.5 * vis)
      if (vis > 0) {
        const [kx, kz] = P(1.95, -0.3)
        s.actor(K, 'read', t * 4, kx, 0, kz, { gray: 0.12, a: vis })
        const [wx, wz] = P(1.95, 0.32)
        s.actor(W, 'eat', t * 6, wx, hop(t, a + 0.7, 0.4, 0.2), wz, { a: vis })
      }
    } else if (k === 1) {
      const [cx, cz] = P(1.5, 0)
      cloud(s, cx, 0.4, cz, 1.0, '#ffffff', 0.75)
      const [mx, mz] = P(1.0, -0.95)
      s.m('sph', '#fff0a8', mx, 2.4, mz, 0.6, 0.6, 0.6, { e: 0.9 })
      s.m('sph', cols[1], mx + 0.2, 2.5, mz + 0.12, 0.52, 0.52, 0.52, { basic: true })
      for (let i = 0; i < 5; i++) {
        const [sx, sz] = P(1.2 + hash(i) * 1.6, -0.7 + hash(i * 3) * 1.4)
        s.glow(sx, 1.6 + hash(i * 7) * 1.4, sz, 0.3, '#fff3b0', (0.5 + 0.5 * Math.sin(t * 3 + i)) * vis)
      }
      if (vis > 0) {
        const [kx, kz] = P(1.85, -0.27)
        const [wx, wz] = P(1.85, 0.27)
        const br = Math.sin(t * 2) * 0.02
        s.actor(K, 'sad', 5, kx, 0.5 + br, kz, { gray: 0.12, a: vis, rot: 0.3, shadow: 0 })
        s.actor(W, 'sad', 5, wx, 0.5 - br, wz, { a: vis, rot: -0.3, shadow: 0 })
        for (let i = 0; i < 3; i++) {
          const ph = (t * 0.6 + i * 0.33) % 1
          glyph(s, 'z', wx + 0.5 + ph * 0.5, 1.7 + ph * 0.9, wz, 0.3 + ph * 0.2, '#8f86e6', Math.sin(ph * Math.PI) * vis)
        }
      }
    } else {
      const [px, pz] = P(1.75, 0)
      const grow = sp(t, tB + 0.1, tB + 1.0)
      pot(s, px, 0, pz, grow, sp(t, tB + 0.95, end - 0.1), 1.6)
      if (vis > 0) {
        const [kx, kz] = P(1.85, -0.56)
        const [wx, wz] = P(1.85, 0.56)
        s.actor(K, 'nod', t * 6, kx, 0, kz, { gray: 0.12, a: vis })
        s.actor(W, 'hop', part(t, tB + 0.9, tB + 1.4) * 7, wx, hop(t, tB + 0.9, 0.5, 0.4), wz, { a: vis })
        balloon(s, px - 0.5, 2.5 + Math.sin(t * 2) * 0.05, pz - 0.2, px - 0.25, 0.5, pz, 0.7)
        sparkle(s, px, 1.5, pz, part(t, tB + 0.95, tB + 1.5), '#ffb0c0', 8, 0.7)
      }
    }
  }
  void kick
  void win
}
