import { clamp, mix } from "./math";
import { FULL, LOW, MID } from "./levels";

export const DURATION = 252.0;
export const BPM = 135;
export const BEAT = 60 / BPM;
export const BAR = BEAT * 4;
/** 第 0 小节强拍（离线对 135BPM 网格与和声变化拟合得到） */
export const BAR0 = 0.706;
export const bar = (n: number) => BAR0 + n * BAR;
export const beatPos = (t: number) => (t - BAR0) / BEAT;
export const beatIdx = (t: number) => Math.floor(beatPos(t));
export const beatFrac = (t: number) => beatPos(t) - Math.floor(beatPos(t));
export const barFrac = (t: number) => {
  const b = (t - BAR0) / BAR;
  return b - Math.floor(b);
};
/** 每拍衰减脉冲 1→0 */
export const pulse = (t: number, k = 6) => (t < BAR0 - BEAT ? 0 : Math.exp(-beatFrac(t) * k));
/** 每小节强拍脉冲 */
export const barPulse = (t: number, k = 9) => (t < BAR0 - BEAT ? 0 : Math.exp(-barFrac(t) * k));

function decode(s: string) {
  const bin = atob(s);
  const a = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return a;
}
const F = decode(FULL);
const L = decode(LOW);
const M = decode(MID);
function sample(a: Uint8Array, t: number) {
  const x = clamp(t * 30, 0, a.length - 1);
  const i = Math.floor(x);
  return mix(a[i], a[Math.min(a.length - 1, i + 1)], x - i) / 255;
}
export const energy = (t: number) => sample(F, t);
export const bass = (t: number) => sample(L, t);
export const voice = (t: number) => sample(M, t);
