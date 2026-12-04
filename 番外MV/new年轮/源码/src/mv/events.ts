// 视听共用事件时刻表 —— 画面与音效都从这里取时间，卡点天然一致。
// 全部为 T（歌曲秒）的纯函数/常量：可任意拖动、逐帧导出都可复现。
export const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** 延时摄影段：世界时间加速（角色静止、云与光飞逝） */
export const TIMELAPSE = [
  { t0: 12.965, t1: 16.117, speed: 7 },
  { t0: 39.053, t1: 42.326, speed: 4 },
];
export function worldTime(T: number): number {
  let w = T;
  for (const s of TIMELAPSE) w += (s.speed - 1) * Math.max(0, Math.min(T, s.t1) - s.t0);
  return w;
}

/** 地面年轮波（树的世界） */
export const GROUND_WAVES = [
  { t: 0.17, amp: 0.45 },
  { t: 2.235, amp: 1.0 },
  { t: 10.211, amp: 1.0 },
  { t: 23.29, amp: 0.75 },
  { t: 34.778, amp: 0.9 },
  { t: 44.327, amp: 0.55 },
  { t: 46.852, amp: 0.9 },
];

/** 树桩年轮：点燃 / 数圈 / 封存 / 晃动 / 熄灭 */
export const STUMP_RINGS = 16;
export const ringIgnite = (i: number) => 49.36 + i * 0.085;
export const DENSE_RINGS = 64;
export const denseIgnite = (i: number) => 59.5 + i * 0.026;
export const COUNT_TIMES = [52.32, 52.72, 53.12];
export const COUNT_RINGS = [4, 7, 10];
export const STUMP_WAVES = [
  { t: 51.398, amp: 0.55 },
  { t: 58.62, amp: 1.25 },
  { t: 62.914, amp: 0.8 },
  { t: 66.763, amp: 0.6 },
  { t: 71.378, amp: 1.0 },
];
export const WOBBLES = [64.417, 65.347, 66.763];
export const RINGS_OUT = { t0: 77.195, t1: 78.7 };

/** 「有缘却无分」两盏光 + 断弦丝线 */
export const ORB_T = { appear: 29.32, meet: 30.697, part: 31.19, gone: 32.55 };
/** 「将心事都封存」心事琥珀晶与光团 */
export const HEART_T = { appear: 56.55, sink: 58.358, sealed: 58.62 };
/** 「曾幻想过永恒」光环 */
export const HALO_T = { appear: 69.851, flash: 71.378, broken: 72.472 };
/** 顶光 & 剧场 */
export const SPOT_ON = 62.914;
export const THEATER_OPEN = 72.472;

/** v3 歌词意象 */
export const LIPS_T = { touch: 5.12, print: 5.5 };          // 印在我的嘴唇：指尖触唇 → 唇边一枚光圈
export const ROOT_T = { flow: 10.211, trunk: 10.85 };       // 回忆…是树根：光点顺根须流入树心，再沿树干攀升
export const LAMP_ON = 18.065;                              // 黄昏：路灯闪两下亮起
/** 笨鱼（我的笨）：按设定「每集只碰一次」——把碗往前推一点又收回；纸条被风卷到本鲸脚边 */
export const BENYU_T = { push: 36.35, back: 36.75, lift: 36.85, land: 37.55 };
export const BENYU_POS: [number, number, number] = [-2.56, 0.465, 3.08];
export const NOTE_POS = {
  bench: [-2.03, 0.47, 2.81] as [number, number, number],
  land: [2.0, 0.03, 4.35] as [number, number, number],
};
/** 纸上的字：取自 `设定/人物/笨鱼.md` 示例原句，不新增对白 */
export const NOTE_TEXT = ['这个错，', '不是你的。'];

/** 漫步镜头与脚步（与 walk 姿态的步频 |sin(4.8t)| 落地点对齐） */
export const WALK_WINDOWS: [number, number][] = [[1.829, 3.168], [25.984, 29.287], [42.326, 44.0]];
export const STEP_PERIOD = Math.PI / 4.8;
export const FOOTSTEPS: number[] = WALK_WINDOWS.flatMap(([a, b]) => {
  const out: number[] = [];
  for (let k = Math.ceil(a / STEP_PERIOD); k * STEP_PERIOD < b; k++) out.push(+(k * STEP_PERIOD).toFixed(3));
  return out;
});

/** 天灯：升起与熄灭（熄灭顺序随机但确定） */
export interface Lantern { spawn: number; out: number; a: number; r: number; y0: number; speed: number; ph: number }
const ORDER = Array.from({ length: 36 }, (_, i) => i).sort((a, b) => hash(a + 50) - hash(b + 50));
export const LANTERNS: Lantern[] = Array.from({ length: 36 }, (_, i) => ({
  spawn: 69.42 + i * 0.058 + hash(i) * 0.04,
  out: 72.52 + ORDER.indexOf(i) * 0.05,
  a: hash(i + 7) * Math.PI * 2,
  r: 1.5 + hash(i + 13) * 4.6,
  y0: 0.95 + hash(i + 21) * 0.5,
  speed: 0.5 + hash(i + 31) * 0.55,
  ph: hash(i + 41) * 6.283,
}));

/** 「修改一次次离分」纸页 */
export const PAGES = Array.from({ length: 14 }, (_, i) => ({
  spawn: 64.42 + i * 0.2 + hash(i + 60) * 0.08,
  a: hash(i + 70) * 6.283,
  r: 0.9 + hash(i + 80) * 3.4,
  speed: 0.55 + hash(i + 90) * 0.4,
  ph: hash(i + 100) * 6.283,
}));

/** 「荒草丛生」野花绽放 */
export const FLOWERS = Array.from({ length: 48 }, (_, i) => {
  const a = hash(i + 110) * Math.PI * 2;
  const r = 2.4 + hash(i + 120) * 8.5;
  return { pop: 39.55 + i * 0.045 + hash(i + 130) * 0.05, x: Math.cos(a) * r, z: Math.sin(a) * r * 0.85 + 1.5, c: i % 3 };
});

/** 闪白（色, 强度, 衰减） */
export const FLASHES = [
  { t: 23.29, color: '#ffe6c8', amt: 0.16, decay: 2.2 },
  { t: 25.984, color: '#c9c8ff', amt: 0.12, decay: 5 },
  { t: 31.19, color: '#cde0ff', amt: 0.1, decay: 6.5 },
  { t: 32.8, color: '#dfe6ff', amt: 0.16, decay: 6 },
  { t: 49.255, color: '#fff1d6', amt: 0.9, decay: 2.4 },
  { t: 62.914, color: '#fff4dc', amt: 0.22, decay: 3 },
  { t: 71.378, color: '#ffd98f', amt: 0.24, decay: 2.5 },
];
