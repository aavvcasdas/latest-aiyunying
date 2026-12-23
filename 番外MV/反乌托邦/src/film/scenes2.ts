import { BEAT, TAU, arc, bar, beatPulse, hash, hop, mix, part, sp, squash, win } from './base'
import { lerpC, mixEnv, type Env, type Stage } from './stage'
import { E, K, W, stopSet } from './scenes1'
import { adOffTex, balloon, book, cardBus, flower, glyph, labelTex, lampPost, ledTex, photoTex, plane, sheet, sketchTex, sparkle, stack, wind, type Panel } from './props'

const numbF = (t: number) => 3 + (Math.floor(t * 1.4) % 3)
const WEEK = ['一', '二', '三', '四', '五', '六', '日']

/* =====================================================================
 * 布景三：空街。路灯头的位置是 i*5+3
 * ===================================================================== */
export function streetSet(s: Stage, cx: number, warmAt: (lampX: number) => number, env: Env = E.street, harsh = -999) {
  s.env(env)
  s.city({ lit: 0.35, y: -4 })
  s.m('box', '#465282', cx, -0.1, -0.4, 90, 0.2, 4.2)
  s.m('box', '#5c699a', cx, -0.05, 1.74, 90, 0.14, 0.14)
  s.m('box', '#242c53', cx, -0.3, 6.6, 90, 0.1, 9.6)
  const i0 = Math.floor((cx - 30) / 5)
  const i1 = Math.ceil((cx + 30) / 5)
  for (let i = i0; i <= i1; i++) {
    const bx = i * 5
    const h = 4.4 + hash(i * 1.7) * 4.6
    s.m('box', lerpC('#2a3460', '#3a467c', hash(i * 3.3)), bx, h / 2, -4.7, 4.8, h, 4.2)
    // 拉下来的卷帘门、灭掉的招牌
    s.m('box', '#56639b', bx, 1.05, -2.58, 3.3, 2.1, 0.06)
    for (let k = 0; k < 4; k++) s.m('box', '#47538b', bx, 0.35 + k * 0.5, -2.54, 3.3, 0.05, 0.03)
    s.m('rbox', lerpC('#3c487c', '#6475b4', hash(i * 5.9)), bx, 2.58, -2.52, 3.3, 0.5, 0.12)
    for (const dx of [-1, 1]) {
      const on = hash(i * 9.3 + dx) > 0.66
      s.m('box', on ? '#8fa0d6' : '#2f3968', bx + dx, 3.8, -2.58, 0.7, 0.6, 0.04, { e: on ? 0.3 : 0 })
    }
    const L = bx + 3
    const hot = Math.abs(L - harsh) < 0.1
    lampPost(s, bx + 2.5, -1.5, warmAt(L), hot ? 1.5 : 1)
    if (hot) s.glow(L, 3.1, -1.5, 5, '#f2f6ff', 0.55)
  }
}

/** 本鲸顶着一摞画稿、牵着气球 */
function carry(s: Stage, x: number, y: number, z: number, t: number, n = 8) {
  stack(s, x, y + 1.0, z, n, t * 5)
  balloon(s, x + 0.55 + Math.sin(t * 1.3) * 0.06, y + 2.75 + Math.sin(t * 1.9) * 0.05, z - 0.05, x + 0.2, y + 1.0 + n * 0.034, z, 0.72)
}

const xk4 = (t: number) => -(t - bar(24)) * 1.15

/* ---------- 4a 夜晚的凉风吹过身边 / 空荡的街上只剩想念 ---------- */
export function shot4a(s: Stage, t: number) {
  const xk = xk4(t)
  const xw = xk + 4.2 + Math.sin(t * 0.8) * 0.15
  streetSet(s, xk, L => sp(L - xw, -0.5, 0.5))
  const u = part(t, bar(24), bar(26))
  s.cam(xk + 2.5, 1.3, 0, mix(9.6, 9.0, u), mix(0.14, 0.06, u), 0.06)
  wind(s, xk + 1, 0.5, 0.6, 14, 9, -1, 0.32)
  s.actor(K, 'walk', t * 9, xk, 0, 0.2, { gray: 0.96, flip: true })
  // 远远跟着的本鲸：踮着脚
  const tip = Math.abs(Math.sin(t * 5.2)) * 0.06
  s.actor(W, 'walk', t * 8, xw, tip, 0.2, { flip: true })
  carry(s, xw, tip, 0.2, t)
}

/* ---------- 4b 想念你天真无邪笑颜 / 回头你却早就已经不见 ---------- */
export function shot4b(s: Stage, t: number) {
  const a = bar(26)
  const b = bar(27)
  const x0 = xk4(a)
  const xk = x0 - 0.9 * sp(t, a, a + 0.9) - 0.6 * sp(t, a + 1.05, a + 1.85)
  const back = win(t, b - 0.02, b + 1.15, 0.08) // 回头
  // 本鲸：她一回头就“嗖”地躲到路灯后面
  const follow = xk + 3.9
  const pole = -2.5
  const hide = sp(t, b - 0.12, b + 0.1) * (1 - sp(t, b + 1.3, b + 1.7))
  const xw = mix(follow, pole, hide)
  const zw = mix(0.2, -1.95, hide)
  streetSet(s, xk, L => sp(L - follow, -0.5, 0.5))
  const u = part(t, a, bar(28))
  s.cam(xk - 0.3, 1.15, 0, mix(9.2, 8.4, u), 0.05, 0.06)
  wind(s, xk, 0.5, 0.6, 10, 9, -1, 0.22)
  // 小时候的自己：有颜色，牵着同一只红气球，跑在前面
  const la = 0.92 * sp(t, a + 0.1, a + 0.45) * (1 - sp(t, b - 0.1, b + 0.75))
  const lx = mix(x0 - 2.1, x0 - 5.0, part(t, a + 0.3, b))
  const ly = Math.abs(Math.sin((t - a) * 7)) * 0.3
  if (la > 0.01) {
    s.glow(lx, 0.5, 0.2, 2.6, '#ffd9a0', 0.4 * la)
    s.actor(K, 'hop', 1 + ((t * 9) % 5), lx, ly, 0.2, { s: 0.6, a: la, tint: '#fff2de', shadow: 0.2 })
    balloon(s, lx - 0.3, ly + 1.45, 0.2, lx - 0.16, ly + 0.36, 0.22, 0.42)
  }
  for (let i = 0; i < 9; i++) {
    const v = part(t, b - 0.1 + i * 0.05, b + 1.2 + i * 0.05)
    if (v > 0 && v < 1) s.glow(lx + (hash(i) - 0.5) * 0.9, 0.3 + v * 1.8 + hash(i * 3) * 0.4, 0.2, 0.2, '#ffe2b0', Math.sin(v * Math.PI))
  }
  // 小克
  if (back > 0.5) s.actor(K, 'lookaround', 1 + (Math.floor(t * 3) % 2), xk, 0, 0.2, { gray: 0.96 })
  else if (t < a + 1.85) s.actor(K, 'walk', t * 10, xk, 0, 0.2, { gray: 0.96, flip: true })
  else s.actor(K, t > b + 1.15 ? 'sad' : 'petri', t > b + 1.15 ? Math.min(5, 2 + (t - b - 1.15) * 3) : 4, xk, 0, 0.2, { gray: 0.98 })
  if (hide > 0.5) {
    s.actor(W, 'shiver', t * 10, xw, 0, zw)
    glyph(s, '…', xw + 0.5, 1.5, zw, 0.4, '#dfe8ff', hide)
  } else s.actor(W, 'walk', t * 8, xw, Math.abs(Math.sin(t * 5.2)) * 0.06, zw, { flip: true })
  carry(s, xw, 0, zw, t)
}

/* ---------- 4c 不堪的生活每天重演 / 这世界早已换了人间 ---------- */
export function shot4c(s: Stage, t: number) {
  const a = bar(28)
  s.env({ ...E.street, fd: 0.016 })
  s.city({ lit: 0.35, y: -8 })
  s.m('disc', '#1d2450', 0, 0, 0, 240, 1, 240)
  const u = part(t, a, bar(30))
  const yaw = -0.25 + u * 0.4
  s.cam(0, 0.4, 0.3, mix(16.5, 15.2, u), yaw, mix(0.98, 0.84, u))
  // 整条环路是一只大齿轮：她们迈着步子，却一直在原地
  s.m('gear', '#3f4c80', 0, 0.06, 0, 12.8, 12.8, 1.6, { rx: -Math.PI / 2, rz: (t - a) * 0.6 })
  s.m('cyl', '#2a335f', 0, 0.16, 0, 4.6, 0.06, 4.6)
  // 中间的楼不停地升起、沉下：换了人间
  for (let i = 0; i < 7; i++) {
    const an = (i / 7) * TAU
    const r = i === 0 ? 0 : 1.35
    const h = 1.7 + 1.35 * Math.sin(t * 1.5 + i * 2.1)
    s.m('rbox', lerpC('#56639b', '#8b9ad0', hash(i * 3.3)), Math.sin(an) * r, h / 2 - 0.3, Math.cos(an) * r, 0.95, h + 0.6, 0.95, { e: 0.12 })
    s.m('box', '#dfe8ff', Math.sin(an) * r, h + 0.01, Math.cos(an) * r, 0.5, 0.02, 0.5, { e: 0.8 })
  }
  for (let i = 0; i < 6; i++) {
    const an = (i / 6) * TAU + 0.5
    lampPost(s, Math.sin(an) * 7.6, Math.cos(an) * 7.6, 0, 0.8, 2.6)
  }
  // 一周七天，七个灰色的自己
  const real = 4
  const stopAt = a + 3.0
  for (let i = 0; i < 7; i++) {
    const an = (i / 7) * TAU + 0.35
    const x = Math.sin(an) * 4.35
    const z = Math.cos(an) * 4.35
    const isReal = i === real && t > stopAt + 0.25
    s.actor(K, isReal ? 'tilt' : 'walk', isReal ? Math.min(2, (t - stopAt - 0.25) * 5) : t * 9 + i * 3, x, 0.16, z, { gray: isReal ? 0.8 : 1, flip: !isReal && Math.cos(an - yaw) > 0, a: i === real ? 1 : 0.82 })
    s.pic(labelTex(s, '周' + WEEK[i], '#b9c7f2'), Math.sin(an) * 5.75, 0.19, Math.cos(an) * 5.75, 1.1, 0.55, { rx: -Math.PI / 2, t: true, o: 0.85 })
  }
  // 本鲸在齿轮外面逆着跑，一个一个地找
  const ra = (real / 7) * TAU + 0.35
  const aw = mix(ra + 4.4, ra, sp(t, a + 0.1, stopAt))
  const wx = Math.sin(aw) * 7.0
  const wz = Math.cos(aw) * 7.0
  const moving = t < stopAt
  s.actor(W, moving ? 'walk' : 'wave', moving ? t * 13 : t * 8, wx, moving ? 0 : hop(t, stopAt + 0.1, 0.4, 0.3), wz, { flip: moving && Math.cos(aw - yaw) < 0 })
  balloon(s, wx + 0.5, 2.3, wz, wx + 0.2, 0.7, wz, 0.7)
  glyph(s, '!', wx + 0.45, 1.3, wz - 0.3, 0.5, '#ffe08a', win(t, stopAt, stopAt + 0.8, 0.1))
  s.spot(wx, 0, wz, 3, '#ffcf8a', 0.3)
}

/* ---------- 4d 路灯矗立街边依旧耀眼 / 照亮我的人生无奈的从前 ---------- */
export function shot4d(s: Stage, t: number) {
  const a = bar(30)
  const KXs = -12
  streetSet(s, -9, L => (L > -7.5 ? 1 : 0), E.street, -12)
  const u = sp(t, a, bar(32))
  s.cam(-9.6, 1.3, 0, mix(8.6, 11.5, u), -1.0, mix(0.07, 0.17, u), 30)
  // 最亮的那盏灯底下，她最灰
  s.actor(K, 'sad', Math.min(5, 2 + (t - a) * 0.8), KXs, 0, 0.2, { gray: 1, flash: 0.12 })
  s.fx.flash = 0.06
  // 身后每一盏被本鲸走过的灯都暖了：灯下站着她“无奈的从前”，正一个个找回颜色
  const past = [
    { L: -2, pose: 'read' },
    { L: 3, pose: 'petri' },
    { L: 8, pose: 'shake' },
    { L: 13, pose: 'read' },
  ]
  past.forEach((p, i) => {
    const g = 1 - sp(t, a + 0.7 + (3 - i) * 0.5, a + 1.5 + (3 - i) * 0.5)
    s.actor(K, p.pose, p.pose === 'petri' ? 4 : t * 3 + i, p.L - 0.2, 0, 0.1, { gray: g, a: 0.62, shadow: 0.15 })
    s.glow(p.L, 0.6, 0.1, 2.4, '#ffd9a0', 0.3 * (1 - g))
  })
  const arrive = part(t, a, a + 1.5)
  const wx = mix(-4.4, -6.75, arrive)
  if (arrive < 1) s.actor(W, 'walk', t * 12, wx, 0, 0.2, { flip: true })
  else if (t < a + 2.5) s.actor(W, 'sad', 3 + (Math.floor(t * 5) % 3), wx, 0, 0.2, { sq: 1 + Math.sin(t * 10) * 0.03 })
  else s.actor(W, 'wave', t * 8, wx, hop(t, a + 2.5, 0.4, 0.25), 0.2)
  carry(s, wx, 0, 0.2, t)
}

/* =====================================================================
 * 第五段：下一班来了——本鲸做的纸箱公交
 * ===================================================================== */
const BENCH_Y = 0.47
const BENCH_Z = -1.25
const KX = -1.35
const BUS_Z = 0.75
const off = (s: Stage): Panel[] => [0, 1, 2].map(() => ({ front: adOffTex(s), back: adOffTex(s), ry: 0, lit: 0.25 }))

function busWithWhale(s: Stage, t: number, x: number, moving: boolean, pose: string, f: number, lights = 1, extraY = 0) {
  const bob = moving ? Math.abs(Math.sin(t * 10)) * 0.07 : 0
  cardBus(s, x, bob * 0.5, BUS_Z, -1, lights, moving ? Math.sin(t * 10) * 0.015 : 0)
  s.actor(W, pose, f, x - 0.5, bob + extraY, BUS_Z, { flip: pose === 'walk', shadow: 0 })
  s.blob(x, 0, BUS_Z, 3.2, 0.4)
  balloon(s, x + 1.5 + Math.sin(t * 1.3) * 0.06, 2.35 + Math.sin(t * 1.9) * 0.05, BUS_Z, x + 1.24, 0.7, BUS_Z, 0.72)
  return bob
}

/* ---------- 5b 终点公交站无人在 / 永远不存在的下一班 ---------- */
export function shot5b(s: Stage, t: number) {
  const a = bar(34)
  const stopT = a + 1.75
  const arrived = t > stopT
  const blink = Math.floor(t * 2) % 2 ? '--:--' : '-- --'
  stopSet(s, off(s), arrived ? ledTex(s, 'arr', '下一班', '到站', '#9dffb8') : ledTex(s, blink, '下一班', blink))
  const u = part(t, a, bar(36))
  s.cam(0.45, 1.15, -0.3, mix(9.0, 7.6, u), mix(0.1, -0.02, u), 0.07)
  const x = mix(13, 2.0, 1 - Math.pow(1 - part(t, a, stopT), 2.2))
  const wave = t > stopT + 0.25
  busWithWhale(s, t, x, !arrived, arrived ? (wave ? 'wave' : 'idle') : 'walk', arrived ? t * 8 : t * 12, 1, hop(t, stopT + 0.2, 0.4, 0.3))
  sparkle(s, 1.25, 2.44, -0.4, part(t, stopT, stopT + 0.6), '#9dffb8', 7, 0.8)
  const see = t > stopT - 0.3
  s.actor(K, see ? 'tilt' : 'petri', see ? Math.min(5, (t - stopT + 0.3) * 3.5) : numbF(t), KX, BENCH_Y + hop(t, stopT - 0.3, 0.3, 0.12), BENCH_Z, { gray: mix(0.9, 0.68, sp(t, stopT, bar(36))) })
  glyph(s, '!', KX + 0.5, BENCH_Y + 1.25, BENCH_Z, 0.42, '#ffe08a', win(t, stopT - 0.3, stopT + 0.7, 0.1))
}

/* ---------- 5c 我站在原地转又转 / 回忆像相册翻了又翻 ---------- */
export function shot5c(s: Stage, t: number) {
  const a = bar(36)
  const b = bar(37)
  stopSet(s, off(s), ledTex(s, 'arr', '下一班', '到站', '#9dffb8'), 0.5)
  const go = sp(t, a + 0.75, a + 1.9)
  const x = mix(2.0, -2.4, go)
  const moving = go > 0 && go < 1
  const close = sp(t, b - 0.25, b + 0.3)
  s.cam(x + 0.1, mix(1.1, 1.35, close), mix(0.4, 0.75, close), mix(7.4, 4.7, close), mix(0.5, 0.0, sp(t, a, b)), 0.07)
  const bob = busWithWhale(s, t, x, moving, moving ? 'walk' : t > b ? 'point' : 'idle', moving ? t * 12 : t > b ? 3 + (Math.floor(t * 3) % 2) : t * 6)
  // 小克跳上车：这次是两个人一起“转”
  const j = part(t, a + 0.05, a + 0.65)
  const gray = mix(0.68, 0.45, sp(t, b + 0.2, bar(38)))
  if (j < 1) s.actor(K, 'hop', j * 7, mix(KX, x + 0.62, j), mix(BENCH_Y, 0, j) + arc(j) * 0.7, mix(BENCH_Z, BUS_Z, j), { gray })
  else s.actor(K, moving ? 'walk' : 'nod', moving ? t * 12 : t * 6, x + 0.62, bob, BUS_Z, { gray, flip: moving, shadow: 0 })
  // 捡回来的画稿订成了册：每翻一页，灰色的铅笔画就多了蜡笔的颜色
  if (t > b - 0.2) {
    const k = sp(t, b - 0.2, b + 0.25)
    const T0 = b + 0.3
    const idx = Math.max(0, Math.min(3, Math.floor((t - T0) / 0.42)))
    const f = part(t, T0 + idx * 0.42, T0 + idx * 0.42 + 0.34)
    const id = [0, 1, 2, 4][idx]
    const ry = f < 0.5 ? f * Math.PI : (f - 1) * Math.PI
    book(s, x + 0.06, 0.86, BUS_Z + 0.42, 0.8 * k)
    sheet(s, sketchTex(s, id, f >= 0.5), x + 0.06, 1.78 + Math.sin(t * 3) * 0.02, BUS_Z + 0.3, 0.92 * k, 0, ry, 0)
    sparkle(s, x + 0.06, 1.78, BUS_Z + 0.35, part(t, T0 + idx * 0.42 + 0.17, T0 + idx * 0.42 + 0.6), ['#ffb0c0', '#ffe08a', '#ffd35c', '#9cc4ff'][idx], 6, 0.6)
  }
}

/* ---------- 5d 人生本该如花绚烂 / 为何我的却如此的平淡 → 只因为 ---------- */
export function shot5d(s: Stage, t: number) {
  const a = bar(38)
  const b = bar(39)
  const p = bar(39.58) // “只因为”起唱
  const panels: Panel[] = [0, 1, 2].map(i => {
    const f = sp(t, a + i * 0.15, a + i * 0.15 + 0.45)
    return { front: adOffTex(s), back: photoTex(s, 3), ry: f * Math.PI, lit: mix(0.25, 0.95 + 0.05 * beatPulse(t), f) }
  })
  stopSet(s, panels, ledTex(s, 'arr', '下一班', '到站', '#9dffb8'), 1, mixEnv(E.stop, E.dawn, 0.3 * sp(t, a, b)))
  const up = sp(t, p - 0.1, bar(40))
  const u = part(t, a, p)
  s.cam(-1.5, mix(1.3, 3.6, up), 0.3, mix(7.6, 9.2, u), mix(0.22, -0.05, u), mix(0.09, -0.34, up))
  const x = -2.4
  busWithWhale(s, t, x, false, t > b + 0.1 && t < b + 0.9 ? 'shake' : t > b + 0.9 ? 'point' : 'hop', t > b + 0.1 && t < b + 0.9 ? t * 12 : t > b + 0.9 ? 3 + (Math.floor(t * 3) % 2) : part(t, a + 0.3, a + 0.8) * 7, 1, hop(t, a + 0.3, 0.5, 0.35))
  const droop = t > b && t < b + 0.75
  s.actor(K, droop ? 'sad' : t > b + 0.75 ? 'nod' : 'hop', droop ? 2 + (t - b) * 4 : t > b + 0.75 ? t * 6 : part(t, a + 1.1, a + 1.6) * 7, x + 0.62, hop(t, a + 1.1, 0.5, 0.3), BUS_Z, { gray: mix(0.45, 0.3, sp(t, a, b)), shadow: 0 })
  // 纸做的花，从画稿里一朵朵立起来
  const cols = ['#ff8fa3', '#ffd76a', '#ffa86b', '#c9a6ff', '#8fc7ff', '#ffffff']
  for (let i = 0; i < 18; i++) {
    const fx = -5.2 + hash(i * 2.7) * 9.6
    const front = i % 2 === 0
    const fz = front ? 1.25 + hash(i * 5.3) * 0.5 : -0.25 + hash(i * 5.3) * 0.5
    if (!front && fx > -4.2 && fx < -0.6) continue
    flower(s, fx, 0, fz, 0.36 + hash(i * 9.1) * 0.22, cols[i % 6], part(t, a + 0.1 + i * 0.12, a + 0.75 + i * 0.12))
  }
  // 所有画稿折成纸飞机，一起飞起来
  for (let i = 0; i < 10; i++) {
    const v = part(t, p - 0.08 + i * 0.05, bar(40) + 0.5)
    if (v <= 0) continue
    const ang = i * 0.9 + v * 5
    const r = 0.4 + v * 2.2
    plane(s, x + 0.1 + Math.cos(ang) * r, 1.4 + v * 7.5, BUS_Z + Math.sin(ang) * r * 0.7, -Math.sin(ang), 1.6, Math.cos(ang) * 0.7, 0.34, 0.8)
  }
  s.fx.flash = sp(t, bar(40) - 0.28, bar(40)) * 0.9
  s.fx.flashC = '#fff3dc'
  void squash
  void BEAT
}
