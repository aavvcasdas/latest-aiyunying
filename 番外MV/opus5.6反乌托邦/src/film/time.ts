import levels from '../assets/levels.json'

/* ---------- 数学 ---------- */
export const TAU = Math.PI * 2
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
export const smooth = (x: number) => {
  x = clamp(x)
  return x * x * (3 - 2 * x)
}
export const sp = (t: number, a: number, b: number) => smooth(part(t, a, b))
export const outExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(x)))
export const outCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3)
export const inCubic = (x: number) => Math.pow(clamp(x), 3)
export const inExpo = (x: number) => (x <= 0 ? 0 : Math.pow(2, 10 * clamp(x) - 10))
export const inOut = (x: number) => {
  x = clamp(x)
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}
export const backOut = (x: number, c = 1.7) => {
  x = clamp(x)
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2)
}
export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}
/** 平滑随机抖动，用于手持机位 */
export const wob = (t: number, seed = 0) =>
  Math.sin(t * 1.7 + seed * 5.1) * 0.5 + Math.sin(t * 3.1 + seed * 2.3) * 0.3 + Math.sin(t * 5.3 + seed) * 0.2

/* ---------- 节拍：对原曲低频起音拟合得到 122.0 BPM，首个强拍 1.132s ---------- */
export const DURATION = 113.38
export const BPM = 122
export const BEAT = 60 / BPM
export const BAR = BEAT * 4
export const BAR0 = 1.132
export const B = (n: number) => BAR0 + n * BAR
export const beatAt = (t: number) => (t - BAR0) / BEAT
/** 每拍衰减脉冲 1→0 */
export const pulse = (t: number, k = 4) => {
  const b = beatAt(t)
  return b < 0 ? 0 : Math.exp(-(b - Math.floor(b)) * k)
}

const L = levels as { low: number[]; mid: number[]; high: number[] }
const sample = (a: number[], t: number) => {
  const x = clamp(t, 0, DURATION) * 30
  const i = Math.floor(x)
  return mix(a[Math.min(i, a.length - 1)], a[Math.min(i + 1, a.length - 1)], x - i) / 99
}
export const low = (t: number) => sample(L.low, t)
export const mid = (t: number) => sample(L.mid, t)
export const high = (t: number) => sample(L.high, t)

/* ---------- 歌词 ---------- */
export type Line = { a: number; b: number; text: string; big?: boolean }
export const LYRICS: Line[] = [
  { a: 0.45, b: B(1) - 0.05, text: '只因为 你那渴望自由的心脏' },
  { a: B(1) - 0.1, b: B(2), text: '困在一张没空隙的网' },
  { a: B(2) - 0.1, b: B(3), text: '我们的周围并非没光亮' },
  { a: B(3) - 0.1, b: B(4), text: '只是太耀眼将我们灼伤' },
  { a: B(4) - 0.1, b: B(5), text: '在这个世界难免会迷茫' },
  { a: B(5) - 0.1, b: B(6), text: '但别再把小刀带在身上' },
  { a: B(6) - 0.1, b: B(7), text: '至少我还在为你而歌唱' },
  { a: B(7) - 0.1, b: B(8), text: '在黑暗漫长的反乌托邦' },
  { a: B(8) - 0.05, b: B(9), text: '天空和地球转啊转' },
  { a: B(9) - 0.05, b: B(10), text: '我站在地上看了又看' },
  { a: B(10) - 0.05, b: B(11), text: '终点公交站无人在' },
  { a: B(11) - 0.05, b: B(12), text: '永远不存在的下一班' },
  { a: B(12) - 0.05, b: B(13), text: '我站在原地转又转' },
  { a: B(13) - 0.05, b: B(14), text: '回忆像相册翻了又翻' },
  { a: B(14) - 0.05, b: B(15), text: '人生本该如花绚烂' },
  { a: B(15) - 0.05, b: B(16) - 0.05, text: '为何我的却如此的平淡' },
  { a: B(16) - 0.15, b: B(17) - 0.1, text: '就把我吉他带走吧' },
  { a: B(17) - 0.15, b: B(18) - 0.1, text: '就把我的歌也带走吧' },
  { a: B(18) - 0.1, b: B(20) - 0.45, text: '连同我的理想我的人生统统都带走吧' },
  { a: B(20) - 0.45, b: B(21) - 0.2, text: '也许某个看不见的地方' },
  { a: B(21) - 0.2, b: B(22) - 0.42, text: '签字笔画出了乌托邦' },
  { a: B(22) - 0.42, b: B(24) - 0.15, text: '我会八小时清醒 八小时做梦 八小时种朵花' },
  { a: B(24) - 0.1, b: B(25), text: '夜晚的凉风吹过身边' },
  { a: B(25) - 0.1, b: B(26), text: '空荡的街上只剩想念' },
  { a: B(26) - 0.1, b: B(27), text: '想念你天真无邪笑颜' },
  { a: B(27) - 0.1, b: B(28), text: '回头你却早就已经不见' },
  { a: B(28) - 0.1, b: B(29), text: '不堪的生活每天重演' },
  { a: B(29) - 0.1, b: B(30), text: '这世界早已换了人间' },
  { a: B(30) - 0.1, b: B(31), text: '路灯矗立街边依旧耀眼' },
  { a: B(31) - 0.1, b: B(32), text: '照亮我的人生无奈的从前' },
  { a: B(32) - 0.05, b: B(33), text: '天空和地球转啊转' },
  { a: B(33) - 0.05, b: B(34), text: '我站在地上看了又看' },
  { a: B(34) - 0.05, b: B(35), text: '终点公交站无人在' },
  { a: B(35) - 0.05, b: B(36), text: '永远不存在的下一班' },
  { a: B(36) - 0.05, b: B(37), text: '我站在原地转又转' },
  { a: B(37) - 0.05, b: B(38), text: '回忆像相册翻了又翻' },
  { a: B(38) - 0.05, b: B(38.8), text: '人生本该如花绚烂' },
  { a: B(38.8), b: B(39.55), text: '为何我的却如此的平淡' },
  { a: B(39.55), b: B(41) - 0.05, text: '只因为 你那渴望自由的心脏' },
  { a: B(41) - 0.1, b: B(42), text: '困在一张没空隙的网' },
  { a: B(42) - 0.1, b: B(43), text: '我们的周围并非没光亮' },
  { a: B(43) - 0.1, b: B(44), text: '只是太耀眼将我们灼伤' },
  { a: B(44) - 0.1, b: B(45), text: '在这个世界难免会迷茫' },
  { a: B(45) - 0.1, b: B(46), text: '但别再把小刀带在身上' },
  { a: B(46) - 0.1, b: B(47), text: '至少我还在为你而歌唱' },
  { a: B(47) - 0.1, b: B(48), text: '在黑暗漫长的反乌托邦' },
  { a: B(48), b: B(48.75), text: '活下去', big: true },
  { a: B(48.75), b: B(50), text: '不想活成没用的零件' },
  { a: B(50), b: B(50.75), text: '活下去', big: true },
  { a: B(50.75), b: B(52), text: '胡乱唱着却没人能听见' },
  { a: B(52), b: B(52.75), text: '活下去', big: true },
  { a: B(52.75), b: B(54), text: '不想活成没用的零件' },
  { a: B(54), b: B(54.7), text: '活下去', big: true },
  { a: B(54.7), b: B(55.9), text: '但你的歌声我永远能听见' },
  { a: B(55.9), b: 113.1, text: '在这反乌托邦里' },
]

/** 七条法令 = 七个章节 */
export const ARTICLES = [
  { t: 0, no: '第一条', law: '心脏归公' },
  { t: B(8), no: '第二条', law: '禁止等待' },
  { t: B(16), no: '第三条', law: '上交歌声' },
  { t: B(24), no: '第四条', law: '禁止怀念' },
  { t: B(32), no: '第五条', law: '禁止盛开' },
  { t: B(39.55), no: '第六条', law: '禁止歌唱' },
  { t: B(48), no: '第七条', law: '活下去' },
]
