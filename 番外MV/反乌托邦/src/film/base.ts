import levels from './levels.json'

/* ---------- 数学小工具 ---------- */
export const TAU = Math.PI * 2
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
/** 线性 0..1 */
export const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
export const smooth = (x: number) => {
  x = clamp(x)
  return x * x * (3 - 2 * x)
}
/** 平滑 0..1 */
export const sp = (t: number, a: number, b: number) => smooth(part(t, a, b))
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp(x), 3)
export const easeIn = (x: number) => Math.pow(clamp(x), 3)
export const backOut = (x: number) => {
  x = clamp(x)
  const c = 1.70158
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2)
}
/** 在 [a,b] 内为 1，两端柔和淡入淡出 */
export const win = (t: number, a: number, b: number, f = 0.25) => sp(t, a, a + f) * (1 - sp(t, b - f, b))
/** 抛物线 0→1→0 */
export const arc = (u: number) => (u <= 0 || u >= 1 ? 0 : 4 * u * (1 - u))
export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}
/** 在 t0 起跳一次 */
export const hop = (t: number, t0: number, d = 0.4, h = 0.3) => arc((t - t0) / d) * h
/** 落地时的挤压回弹（1 为正常） */
export const squash = (t: number, t0: number, d = 0.35, k = 0.16) => {
  const u = (t - t0) / d
  return u <= 0 || u >= 1 ? 1 : 1 - Math.sin(u * Math.PI * 2) * k * (1 - u)
}

/* ---------- 节拍 ---------- */
export const DURATION = 113.38
export const BPM = 121.67
export const BEAT = 60 / BPM
export const BAR = BEAT * 4
export const BAR0 = 0.858
/** 第 n 小节（可为小数）的时间 */
export const bar = (n: number) => BAR0 + n * BAR
export const beatPhase = (t: number) => {
  const b = (t - BAR0) / BEAT
  return b - Math.floor(b)
}
export const beatIndex = (t: number) => Math.floor((t - BAR0) / BEAT)
/** 每拍一次的衰减脉冲 1→0 */
export const beatPulse = (t: number) => Math.pow(1 - beatPhase(t), 3)

const L = levels as { fps: number; full: number[]; low: number[]; mid: number[] }
function sample(arr: number[], t: number) {
  const x = clamp(t, 0, DURATION) * L.fps
  const i = Math.floor(x)
  const a = arr[Math.min(arr.length - 1, i)] ?? 0
  const b = arr[Math.min(arr.length - 1, i + 1)] ?? a
  return mix(a, b, x - i) / 99
}
/** 低频（鼓/贝斯）能量 0..1 */
export const kick = (t: number) => sample(L.low, t)
export const energy = (t: number) => sample(L.full, t)

/* ---------- 歌词 ---------- */
export type Line = { a: number; b: number; text: string }
const B = bar
export const LYRICS: Line[] = [
  { a: 0.05, b: B(1), text: '只因为　你那渴望自由的心脏' },
  { a: B(1), b: B(2), text: '困在一张没空隙的网' },
  { a: B(2), b: B(3), text: '我们的周围并非没光亮' },
  { a: B(3), b: B(4), text: '只是太耀眼将我们灼伤' },
  { a: B(4), b: B(5), text: '在这个世界难免会迷茫' },
  { a: B(5), b: B(6), text: '但别再把小刀带在身上' },
  { a: B(6), b: B(7), text: '至少我还在为你而歌唱' },
  { a: B(7), b: B(8), text: '在黑暗漫长的反乌托邦' },
  { a: B(8), b: B(9), text: '天空和地球转啊转' },
  { a: B(9), b: B(10), text: '我站在地上看了又看' },
  { a: B(10), b: B(11), text: '终点公交站无人在' },
  { a: B(11), b: B(12), text: '永远不存在的下一班' },
  { a: B(12), b: B(13), text: '我站在原地转又转' },
  { a: B(13), b: B(14), text: '回忆像相册翻了又翻' },
  { a: B(14), b: B(15), text: '人生本该如花绚烂' },
  { a: B(15), b: B(16), text: '为何我的却如此的平淡' },
  { a: B(16), b: B(17), text: '就把我吉他带走吧' },
  { a: B(17), b: B(18), text: '就把我的歌也带走吧' },
  { a: B(18), b: B(20), text: '连同我的理想我的人生统统都带走吧' },
  { a: B(20), b: B(21), text: '也许某个看不见的地方' },
  { a: B(21), b: B(21.85), text: '签字笔画出了乌托邦' },
  { a: B(21.85), b: B(24), text: '我会八小时清醒　八小时做梦　八小时种朵花' },
  { a: B(24), b: B(25), text: '夜晚的凉风吹过身边' },
  { a: B(25), b: B(26), text: '空荡的街上只剩想念' },
  { a: B(26), b: B(27), text: '想念你天真无邪笑颜' },
  { a: B(27), b: B(28), text: '回头你却早就已经不见' },
  { a: B(28), b: B(29), text: '不堪的生活每天重演' },
  { a: B(29), b: B(30), text: '这世界早已换了人间' },
  { a: B(30), b: B(31), text: '路灯矗立街边依旧耀眼' },
  { a: B(31), b: B(32), text: '照亮我的人生无奈的从前' },
  { a: B(32), b: B(33), text: '天空和地球转啊转' },
  { a: B(33), b: B(34), text: '我站在地上看了又看' },
  { a: B(34), b: B(35), text: '终点公交站无人在' },
  { a: B(35), b: B(36), text: '永远不存在的下一班' },
  { a: B(36), b: B(37), text: '我站在原地转又转' },
  { a: B(37), b: B(38), text: '回忆像相册翻了又翻' },
  { a: B(38), b: B(39), text: '人生本该如花绚烂' },
  { a: B(39), b: B(39.58), text: '为何我的却如此的平淡' },
  { a: B(39.58), b: B(41), text: '只因为　你那渴望自由的心脏' },
  { a: B(41), b: B(42), text: '困在一张没空隙的网' },
  { a: B(42), b: B(43), text: '我们的周围并非没光亮' },
  { a: B(43), b: B(44), text: '只是太耀眼将我们灼伤' },
  { a: B(44), b: B(45), text: '在这个世界难免会迷茫' },
  { a: B(45), b: B(46), text: '但别再把小刀带在身上' },
  { a: B(46), b: B(47), text: '至少我还在为你而歌唱' },
  { a: B(47), b: B(48), text: '在黑暗漫长的反乌托邦' },
  { a: B(48) + 0.15, b: B(50), text: '活下去　不想活成没用的零件' },
  { a: B(50) + 0.1, b: B(52), text: '活下去　胡乱唱着却没人能听见' },
  { a: B(52) + 0.1, b: B(54), text: '活下去　不想活成没用的零件' },
  { a: B(54), b: B(55.38), text: '活下去　但你的歌声我永远能听见' },
  { a: B(55.38), b: 113.1, text: '在这反乌托邦里' },
]

export const CHAPTERS = [
  { t: 0, name: '隔着格子的歌' },
  { t: B(8), name: '不来的那一班' },
  { t: B(16), name: '都带走吧' },
  { t: B(24), name: '路灯与从前' },
  { t: B(32), name: '纸箱公交' },
  { t: B(39.58), name: '发着光的半平米' },
  { t: B(48), name: '活下去' },
]
