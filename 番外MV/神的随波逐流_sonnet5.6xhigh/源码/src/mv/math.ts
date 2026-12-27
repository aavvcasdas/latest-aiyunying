export const PI = Math.PI;
export const TAU = Math.PI * 2;

export const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const smooth = (x: number) => {
  x = clamp(x);
  return x * x * (3 - 2 * x);
};
export const sp = (t: number, a: number, b: number) => smooth(part(t, a, b));
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const easeIn = (x: number) => Math.pow(clamp(x), 3);
export const easeInOut = (x: number) => {
  x = clamp(x);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const expoOut = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(x)));
export const backOut = (x: number, k = 1.9) => {
  x = clamp(x);
  return 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2);
};
export const elasticOut = (x: number) => {
  x = clamp(x);
  if (x === 0 || x === 1) return x;
  return Math.pow(2, -9 * x) * Math.sin((x * 10 - 0.75) * (TAU / 3)) + 1;
};
export const win = (t: number, a: number, b: number, f = 0.25) => sp(t, a, a + f) * (1 - sp(t, b - f, b));
export const arc = (u: number) => (u <= 0 || u >= 1 ? 0 : 4 * u * (1 - u));
export const fract = (x: number) => x - Math.floor(x);
export const hash = (n: number) => fract(Math.sin(n * 127.1 + 311.7) * 43758.5453123);
export const hash2 = (n: number, m: number) => fract(Math.sin(n * 12.9898 + m * 78.233) * 43758.5453);
export const noise1 = (x: number) => {
  const i = Math.floor(x);
  const f = smooth(x - i);
  return mix(hash(i), hash(i + 1), f) * 2 - 1;
};
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
