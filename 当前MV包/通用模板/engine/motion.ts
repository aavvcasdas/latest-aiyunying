// 可寻址运动：解析解 / 固定种子连续噪声 / 固定步长预烘焙。
// 物理允许依赖上一物理步，但渲染器只能查询不可变轨迹，不依赖上一次 render。
import type { CamState } from './core';
import type { FaceState } from './rigid-character';
const finite = (...v: number[]) => { if (!v.every(Number.isFinite)) throw new Error('[motion] nonfinite input'); };
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const hash = (n: number, seed: number) => { let x = Math.imul(n ^ seed, 0x45d9f3b); x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };
/** C2 连续的值噪声；负时间也连续。seed 应为固定整数，不是每帧调用 rnd。 */
export function noiseAt(t: number, seed = 1): number {
  finite(t, seed); const i = Math.floor(t), u = t - i, s = u * u * u * (u * (u * 6 - 15) + 10);
  return (hash(i, seed) * (1 - s) + hash(i + 1, seed) * s) * 2 - 1;
}
/** 欠阻尼 / 临界 / 过阻尼弹簧的精确解；v 是初速度，可用于接续动作。 */
export function springAt(t: number, from = 0, to = 1, frequency = 2, damping = 0.65, velocity = 0): number {
  finite(t, from, to, frequency, damping, velocity);
  if (frequency <= 0 || damping < 0) throw new Error('[motion] invalid spring');
  if (t <= 0) return from;
  const w = frequency * Math.PI * 2, x = from - to;
  if (Math.abs(damping - 1) < 1e-6) return to + (x + (velocity + w * x) * t) * Math.exp(-w * t);
  if (damping < 1) { const d = w * Math.sqrt(1 - damping * damping); return to + Math.exp(-damping * w * t) * (x * Math.cos(d * t) + (velocity + damping * w * x) / d * Math.sin(d * t)); }
  const d = Math.sqrt(damping * damping - 1), r1 = -w / (damping + d), r2 = -w * (damping + d), a = (velocity - r2 * x) / (r1 - r2);
  return to + a * Math.exp(r1 * t) + (x - a) * Math.exp(r2 * t);
}
/** 在 build 阶段执行一次的固定步长模拟。step 必须纯；随机输入用 noiseAt(stepIndex, seed)。 */
export function bakeMotion(initial: readonly number[], duration: number, hz: number, step: (state: readonly number[], t: number, dt: number) => readonly number[]) {
  finite(duration, hz, ...initial);
  if (duration <= 0 || hz <= 0 || !initial.length || Math.ceil(duration * hz) > 1e6) throw new Error('[motion] invalid bake range');
  const n = Math.ceil(duration * hz);
  const data: number[][] = [Array.from(initial)];
  for (let i = 1; i <= n; i++) {
    const next = Array.from(step(Object.freeze([...data[i - 1]]), (i - 1) / hz, 1 / hz));
    if (next.length !== initial.length) throw new Error('[motion] changed state dimensions');
    finite(...next); data.push(next);
  }
  // 只暴露查询接口，调用者不能修改缓存；插值时间夹在已烘焙范围内。
  return (t: number): number[] => { finite(t); const f = Math.min(duration, Math.max(0, t)) * hz, i = Math.min(n, Math.floor(f)), j = Math.min(n, i + 1), u = f - i; return data[i].map((v, k) => v + (data[j][k] - v) * u); };
}
/** 雨滴按编号与生命周期取样，落点每轮变化但跳帧一致。 */
export function rainAt(t: number, index: number, seed = 1, life = 1.2) {
  finite(t, index, seed, life); if (life <= 0) throw new Error('[motion] invalid rain lifetime');
  const age = t / life + hash(index, seed), cycle = Math.floor(age), p = age - cycle;
  return { x: noiseAt(index * 73 + cycle, seed) * 8, y: (1 - p) * 12, z: noiseAt(index * 37 + cycle, seed + 1) * 6, p };
}
export interface CameraMotion { seed?: number; position?: number; roll?: number; frequency?: number; punch?: number }
/** 加在作者给定机位上，幅度单位为世界单位和弧度；绝不覆盖构图。 */
export function breatheCamera(c: CamState, t: number, o: CameraMotion): CamState {
  const seed = o.seed ?? 1, f = o.frequency ?? 0.65, a = o.position ?? 0.018, roll = o.roll ?? 0.0015;
  finite(t, seed, f, a, roll, o.punch ?? 0); if (a < 0 || f < 0 || roll < 0) throw new Error('[motion] invalid camera motion');
  return { ...c, p: [c.p[0] + noiseAt(t * f, seed) * a, c.p[1] + noiseAt(t * f, seed + 3) * a, c.p[2] + noiseAt(t * f, seed + 7) * a * 0.4], l: [...c.l], roll: c.roll + noiseAt(t * f * 0.7, seed + 11) * roll };
}
export interface MouthCue { start: number; end: number; open: number }
/** 实测 RMS / 人工音素可转成该时间表；不把节拍晃动冒充口型。句间强制闭口。 */
export function mouthAt(t: number, cues: readonly MouthCue[]): number {
  finite(t); let end = -Infinity;
  for (const c of cues) { finite(c.start, c.end, c.open); if (c.start < end || c.end <= c.start || c.open < 0 || c.open > 1) throw new Error('[motion] invalid mouth cues'); end = c.end; }
  const c = cues.find(c => t >= c.start && t < c.end); return c ? clamp(c.open) : 0;
}

/** 直接喂给具备独立嘴部的刚性角色 renderRigid；无嘴部层的单图角色不能伪造口型。 */
export function faceWithSpeech(face: FaceState, cues: readonly MouthCue[]): FaceState {
  return { ...face, mouth: mouthAt(face.time, cues) };
}
