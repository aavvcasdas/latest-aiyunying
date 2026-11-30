/**
 * 核心：时间网格 / 缓动 / 确定性噪声 / 能量包络 / 像素立绘 / 图形工具。
 * 每一帧都是歌曲时间 t 的纯函数——没有 Math.random，没有墙上时钟。
 */
import atlasJson from './atlas.json';
import actionsJson from './actions.json';
import envJson from './env.json';
import atlasUrl from '../assets/cast_atlas.png';

export const W = 1920, H = 1080;
/** 实测节拍网格：117.5 BPM；小节线落在 beat ≡ 3 (mod 4) */
export const BEAT = 0.51064, T0 = 0.495, END = 109.2;
export const PI = Math.PI, TAU = Math.PI * 2;
export type C2 = CanvasRenderingContext2D;

/* ───────── 数学 ───────── */
export const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const sat = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
export const prog = (t: number, a: number, d: number) => sat((t - a) / d);
export const eo = (x: number) => 1 - (1 - x) ** 3;
export const eo5 = (x: number) => 1 - (1 - x) ** 5;
export const ei = (x: number) => x * x * x;
export const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
export const back = (x: number, s = 1.9) => 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2;
export const elastic = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : 2 ** (-10 * x) * Math.sin((x * 10 - 0.75) * (TAU / 3)) + 1);
/** 卡点冲击：at 时刻为 1，之后指数衰减 */
export const hit = (t: number, at: number, k = 7) => (t < at ? 0 : Math.exp(-(t - at) * k));
export const beatAt = (t: number) => (t - T0) / BEAT;
export const beatT = (n: number) => T0 + n * BEAT;
/** 每拍脉冲 */
export const pulse = (t: number, k = 5) => { const b = beatAt(t); return Math.exp(-(b - Math.floor(b)) * k); };
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise = (x: number) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
/** 「一拍二」的抖动时钟（手绘线条抖动用） */
export const on2 = (t: number) => Math.floor(t * 12);

export function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/* ───────── 能量包络（由原曲离线分析烘焙，30fps） ───────── */
const dec = (s: string) => { const a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = parseInt(s[i], 36); return a; };
const ENV = envJson as { fps: number; e: string; k: string; f: string };
const eE = dec(ENV.e), eK = dec(ENV.k), eF = dec(ENV.f);
const samp = (a: Uint8Array, t: number) => { const x = clamp(t * 30, 0, a.length - 2), i = Math.floor(x); return lerp(a[i], a[i + 1], x - i) / 35; };
/** 响度 0..1 */ export const envE = (t: number) => samp(eE, t);
/** 低频鼓点 0..1 */ export const envK = (t: number) => samp(eK, t);
/** 起音强度 0..1 */ export const envF = (t: number) => samp(eF, t);

/* ───────── 字体 ───────── */
export const F = {
  serif: '"MV Serif","Noto Serif SC","Songti SC",serif',
  hei: '"MV Hei","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif',
  brush: '"MV Brush","KaiTi","STKaiti",serif',
  cute: '"MV Cute","PingFang SC",sans-serif',
  dot: '"MV Dot","MV Hei",ui-monospace,monospace',
  play: '"MV Play","MV Serif",Georgia,serif',
};
export interface TxtOpt {
  font?: string; color?: string; align?: CanvasTextAlign; base?: CanvasTextBaseline; stroke?: string; sw?: number;
  a?: number; rot?: number; sx?: number; sy?: number; ls?: number; weight?: number | string; italic?: boolean; glow?: string; gb?: number;
}
export function setFont(c: C2, size: number, fam = F.hei, weight: number | string = 900, italic = false) {
  c.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${fam}`;
}
export function text(c: C2, s: string, x: number, y: number, size: number, o: TxtOpt = {}) {
  if (o.a !== undefined && o.a <= 0.003) return;
  c.save();
  setFont(c, size, o.font, o.weight ?? 900, o.italic);
  c.textAlign = o.align ?? 'center'; c.textBaseline = o.base ?? 'middle';
  (c as unknown as { letterSpacing: string }).letterSpacing = `${o.ls ?? 0}px`;
  if (o.a !== undefined) c.globalAlpha *= sat(o.a);
  c.translate(x, y);
  if (o.rot) c.rotate(o.rot);
  if (o.sx !== undefined || o.sy !== undefined) c.scale(o.sx ?? 1, o.sy ?? 1);
  if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = o.gb ?? 30; }
  if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw ?? size * 0.12; c.strokeStyle = o.stroke; c.strokeText(s, 0, 0); c.shadowBlur = 0; }
  c.fillStyle = o.color ?? '#fff';
  c.fillText(s, 0, 0);
  c.restore();
}
export function textW(c: C2, s: string, size: number, fam = F.hei, ls = 0, weight: number | string = 900, italic = false) {
  c.save(); setFont(c, size, fam, weight, italic);
  (c as unknown as { letterSpacing: string }).letterSpacing = `${ls}px`;
  const w = c.measureText(s).width; c.restore(); return w;
}

/* ───────── 像素立绘图集 ───────── */
type Rect = [number, number, number, number];
const RECTS = (atlasJson as unknown as { s: Record<string, Rect> }).s;
const ACTS = actionsJson as unknown as Record<string, Record<string, [number, number, number]>>;
export type Cid = 'whale' | 'gpt' | 'claude' | 'doubao' | 'gemini' | 'kimi' | 'qwen' | 'zai';
export type Wear = 'hood' | 'crown' | 'witch' | 'none';
let atlas: HTMLImageElement | null = null;
const PAD = 12;
const cache = new Map<string, HTMLCanvasElement>();

export function loadAtlas(): Promise<void> {
  return new Promise((res, rej) => {
    if (atlas) return res();
    const im = new Image();
    im.onload = () => { atlas = im; res(); };
    im.onerror = () => rej(new Error('角色图集加载失败'));
    im.src = atlasUrl;
  });
}
export const hasSprite = (key: string) => !!RECTS[key];

function mk(w: number, h: number) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }

/** 取一格（带边距），按需叠加服装（都以原生像素分辨率绘制，放大后仍是像素风） */
function baseCell(key: string, wear: Wear): HTMLCanvasElement {
  const ck = `${key}|${wear}`;
  const hitc = cache.get(ck); if (hitc) return hitc;
  const r = RECTS[key];
  const cv = mk(r[2] + PAD * 2, r[3] + PAD * 2), g = cv.getContext('2d', { willReadFrequently: true })!;
  g.imageSmoothingEnabled = false;
  g.drawImage(atlas!, r[0], r[1], r[2], r[3], PAD, PAD, r[2], r[3]);
  if (wear !== 'none') {
    // 找头顶与头部中心
    const d = g.getImageData(PAD, PAD, r[2], r[3]).data;
    let top = -1, bot = 0;
    for (let y = 0; y < r[3] && top < 0; y++) for (let x = 0; x < r[2]; x++) if (d[(y * r[2] + x) * 4 + 3] > 40) { top = y; break; }
    for (let y = r[3] - 1; y > 0 && !bot; y--) for (let x = 0; x < r[2]; x++) if (d[(y * r[2] + x) * 4 + 3] > 40) { bot = y; break; }
    const bh = bot - top;
    let sx = 0, n = 0, x0 = r[2], x1 = 0;
    for (let y = top + Math.floor(bh * 0.1); y < top + Math.floor(bh * 0.3); y++) for (let x = 0; x < r[2]; x++) if (d[(y * r[2] + x) * 4 + 3] > 40) { sx += x; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; }
    const cx = PAD + (n ? sx / n : r[2] / 2), ty = PAD + top, hw = (x1 - x0) / 2;
    const src = mk(cv.width, cv.height); src.getContext('2d')!.drawImage(cv, 0, 0);
    if (wear === 'hood') {
      // 红斗篷：身后梯形披风 + 头部红色外廓 + 压住头顶的红帽檐
      const sil = mk(cv.width, cv.height), sg = sil.getContext('2d')!;
      sg.drawImage(src, 0, 0); sg.globalCompositeOperation = 'source-in'; sg.fillStyle = '#e3203e'; sg.fillRect(0, 0, cv.width, cv.height);
      g.clearRect(0, 0, cv.width, cv.height);
      g.fillStyle = '#b3122d';
      g.beginPath(); g.moveTo(cx - hw * 0.9, ty + bh * 0.32); g.lineTo(cx + hw * 0.9, ty + bh * 0.32);
      g.lineTo(cx + hw * 1.25 + 3, ty + bh * 0.9); g.lineTo(cx - hw * 1.25 - 3, ty + bh * 0.9); g.closePath(); g.fill();
      g.save(); g.beginPath(); g.rect(0, 0, cv.width, ty + bh * 0.46); g.clip();
      for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) if (dx * dx + dy * dy <= 10) g.drawImage(sil, dx, dy);
      g.restore();
      g.fillStyle = '#e3203e'; g.beginPath(); g.moveTo(cx - 3, ty - 1); g.lineTo(cx + 5, ty - 7); g.lineTo(cx + 4, ty + 1); g.closePath(); g.fill();
      g.drawImage(src, 0, 0);
      g.globalCompositeOperation = 'source-atop';
      g.fillStyle = '#e3203e'; g.fillRect(0, 0, cv.width, ty + bh * 0.105);
      g.fillStyle = '#ff5a6e'; g.fillRect(0, 0, cv.width, ty + bh * 0.03);
      g.globalCompositeOperation = 'source-over';
    } else if (wear === 'crown') {
      const y = Math.round(ty) + 2, x = Math.round(cx);
      g.fillStyle = '#ffd24a'; g.fillRect(x - 7, y - 4, 15, 4);
      g.fillRect(x - 7, y - 8, 3, 4); g.fillRect(x - 1, y - 9, 3, 5); g.fillRect(x + 5, y - 8, 3, 4);
      g.fillStyle = '#fff2b0'; g.fillRect(x - 7, y - 4, 15, 1);
      g.fillStyle = '#e3203e'; g.fillRect(x, y - 3, 1, 2);
      g.fillStyle = '#a8740f'; g.fillRect(x - 7, y - 1, 15, 1);
    } else if (wear === 'witch') {
      const y = Math.round(ty) + 5, x = Math.round(cx);
      g.fillStyle = '#1b1030';
      g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x + 8, y); g.lineTo(x + 5, y - 9); g.lineTo(x + 7, y - 15); g.lineTo(x - 2, y - 10); g.closePath(); g.fill();
      g.fillRect(x - 13, y - 1, 26, 3);
      g.fillStyle = '#9b5cff'; g.fillRect(x - 7, y - 4, 14, 2);
      g.fillStyle = '#ffd24a'; g.fillRect(x - 1, y - 4, 3, 2);
    }
  }
  cache.set(ck, cv); return cv;
}
function variant(key: string, wear: Wear, mode: string): HTMLCanvasElement {
  if (!mode) return baseCell(key, wear);
  const ck = `${key}|${wear}|${mode}`;
  const hitc = cache.get(ck); if (hitc) return hitc;
  const base = baseCell(key, wear), col = mode.slice(2);
  const sil = mk(base.width, base.height), sg = sil.getContext('2d')!;
  sg.drawImage(base, 0, 0); sg.globalCompositeOperation = 'source-in'; sg.fillStyle = col; sg.fillRect(0, 0, sil.width, sil.height);
  let out = sil;
  if (mode[0] === 'o') {
    out = mk(base.width, base.height); const og = out.getContext('2d')!;
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) if (dx * dx + dy * dy <= 2) og.drawImage(sil, dx, dy);
    og.drawImage(base, 0, 0);
  }
  cache.set(ck, out); return out;
}

export interface SprOpt { flip?: boolean; a?: number; rot?: number; sil?: string; out?: string; wear?: Wear; t0?: number; ay?: number; sq?: number }
const DEFAULT_WEAR: Partial<Record<Cid, Wear>> = { doubao: 'hood' };
/** 画一格：x,y = 脚底中心；s = 每个原生像素放大的倍数 */
export function spr(c: C2, key: string, x: number, y: number, s: number, o: SprOpt = {}) {
  const r = RECTS[key]; if (!r || !atlas) return;
  if (o.a !== undefined && o.a <= 0.003) return;
  const cv = variant(key, o.wear ?? 'none', o.sil ? 's:' + o.sil : o.out ? 'o:' + o.out : '');
  c.save();
  c.imageSmoothingEnabled = false;
  if (o.a !== undefined) c.globalAlpha *= sat(o.a);
  c.translate(x, y);
  if (o.rot) c.rotate(o.rot);
  const sq = o.sq ?? 0; // 挤压拉伸
  c.scale((o.flip ? -s : s) * (1 - sq), s * (1 + sq));
  c.drawImage(cv, -PAD - r[2] / 2, -PAD - r[3] * (o.ay ?? 1));
  c.restore();
}
/** 动作帧：循环动作按全局时间走帧；一次性动作从 t0 起播 */
export function act(c: C2, id: Cid, action: string, t: number, x: number, y: number, s: number, o: SprOpt = {}) {
  const a = ACTS[id]?.[action]; if (!a) return;
  const [n, fps, loop] = a, tt = t - (o.t0 ?? 0);
  const i = loop ? ((Math.floor(tt * fps) % n) + n) % n : clamp(Math.floor(tt * fps), 0, n - 1);
  spr(c, `act_${id}_${action}_${i}`, x, y, s, { wear: DEFAULT_WEAR[id], ...o });
}
export function walk(c: C2, id: Cid, t: number, x: number, y: number, s: number, o: SprOpt = {}) {
  const i = ((Math.floor(t * 10) % 8) + 8) % 8;
  spr(c, id === 'doubao' ? `walk_doubao_big_${i}` : `walk_${id}_${i}`, x, y, s, { wear: DEFAULT_WEAR[id], ...o });
}

/* ───────── 图形工具 ───────── */
export function fill(c: C2, col: string, a = 1) { c.save(); c.globalAlpha *= a; c.fillStyle = col; c.fillRect(-50, -50, W + 100, H + 100); c.restore(); }
export function grad(c: C2, stops: string[], x0 = 0, y0 = 0, x1 = 0, y1 = H) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  c.fillStyle = g; c.fillRect(-50, -50, W + 100, H + 100);
}
/** 加色发光圆（「残光」式的光轮） */
export function halo(c: C2, x: number, y: number, r: number, col: string, a = 1, add = true) {
  if (a <= 0 || r <= 0) return;
  c.save(); if (add) c.globalCompositeOperation = 'lighter';
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(col, a)); g.addColorStop(0.45, rgba(col, a * 0.38)); g.addColorStop(1, rgba(col, 0));
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
}
export function disc(c: C2, x: number, y: number, r: number, col: string, a = 1) {
  if (r <= 0) return; c.save(); c.globalAlpha *= a; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore();
}
export function ring(c: C2, x: number, y: number, r: number, lw: number, col: string, a = 1, dash?: number[], rot = 0, a0 = 0, a1 = TAU) {
  if (r <= 0 || a <= 0) return;
  c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = lw; if (dash) c.setLineDash(dash);
  c.beginPath(); c.arc(x, y, r, rot + a0, rot + a1); c.stroke(); c.restore();
}
export function line(c: C2, x0: number, y0: number, x1: number, y1: number, lw: number, col: string, a = 1) {
  c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.restore();
}
export function rect(c: C2, x: number, y: number, w: number, h: number, col: string, a = 1) { c.save(); c.globalAlpha *= a; c.fillStyle = col; c.fillRect(x, y, w, h); c.restore(); }
export function poly(c: C2, pts: number[], col: string, a = 1) {
  c.save(); c.globalAlpha *= a; c.fillStyle = col; c.beginPath();
  for (let i = 0; i < pts.length; i += 2) i ? c.lineTo(pts[i], pts[i + 1]) : c.moveTo(pts[i], pts[i + 1]);
  c.closePath(); c.fill(); c.restore();
}
/** 放射光束 */
export function rays(c: C2, x: number, y: number, n: number, rot: number, col: string, a = 1, r = 1600, duty = 0.5) {
  c.save(); c.globalAlpha *= a; c.fillStyle = col; c.translate(x, y); c.rotate(rot);
  const st = TAU / n; c.beginPath();
  for (let i = 0; i < n; i++) { c.moveTo(0, 0); c.arc(0, 0, r, i * st, i * st + st * duty); c.closePath(); }
  c.fill(); c.restore();
}
/** 集中线（一拍二重抽） */
export function speed(c: C2, t: number, x: number, y: number, col: string, a = 1, inner = 420, n = 90, seed = 0) {
  const k = on2(t) + seed * 99; c.save(); c.globalAlpha *= a; c.fillStyle = col; c.translate(x, y); c.beginPath();
  for (let i = 0; i < n; i++) {
    const an = (i + hash(k + i * 3.1)) / n * TAU, w = 0.004 + hash(k * 1.7 + i) * 0.016, r0 = inner * (0.75 + hash(k + i * 7.7) * 0.9);
    c.moveTo(Math.cos(an) * r0, Math.sin(an) * r0);
    c.lineTo(Math.cos(an - w) * 1500, Math.sin(an - w) * 1500); c.lineTo(Math.cos(an + w) * 1500, Math.sin(an + w) * 1500);
  }
  c.fill(); c.restore();
}
/** 网点 */
export function halftone(c: C2, step: number, col: string, fn: (x: number, y: number) => number, a = 1) {
  c.save(); c.globalAlpha *= a; c.fillStyle = col; c.beginPath();
  for (let j = 0, y = 0; y < H + step; y += step * 0.866, j++) for (let x = (j & 1) * step / 2; x < W + step; x += step) {
    const r = fn(x, y) * step * 0.62; if (r > 0.6) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); }
  }
  c.fill(); c.restore();
}
/** 警示斜纹带 */
export function stripes(c: C2, x: number, y: number, w: number, h: number, rot: number, period: number, col: string, off = 0, a = 1) {
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); c.fillStyle = col; c.beginPath();
  const o = ((off % period) + period) % period;
  for (let i = -w / 2 - h - period + o; i < w / 2 + h; i += period) { c.moveTo(i, h / 2); c.lineTo(i + period * 0.5, h / 2); c.lineTo(i + period * 0.5 + h, -h / 2); c.lineTo(i + h, -h / 2); c.closePath(); }
  c.fill(); c.restore();
}
/** 漂浮微尘 / 萤火 / 气泡 */
export function dust(c: C2, t: number, seed: number, n: number, col: string, size = 3, vy = -18, a = 1, glow = false) {
  c.save(); if (glow) c.globalCompositeOperation = 'lighter'; c.fillStyle = col;
  for (let i = 0; i < n; i++) {
    const h1 = hash(seed + i * 1.37), h2 = hash(seed * 3.1 + i * 7.9), h3 = hash(seed * 0.7 + i * 13.3);
    const x = (h1 * W + Math.sin(t * (0.3 + h3) + i) * 40 + W) % W, y = (((h2 * H + t * vy * (0.4 + h3)) % H) + H) % H;
    c.globalAlpha = a * (0.25 + 0.75 * Math.abs(Math.sin(t * (0.6 + h1 * 1.4) + i * 2.1)));
    const r = size * (0.4 + h3); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  }
  c.restore();
}
/** 彩纸 */
export function confetti(c: C2, t: number, t0: number, seed: number, n: number, cols: string[], x0 = W / 2, y0 = H * 0.4, pow = 1) {
  const dt = t - t0; if (dt < 0) return; c.save();
  for (let i = 0; i < n; i++) {
    const an = hash(seed + i) * TAU, sp = (300 + hash(seed + i * 2.3) * 1100) * pow;
    const x = x0 + Math.cos(an) * sp * (1 - Math.exp(-dt * 1.6)), y = y0 + Math.sin(an) * sp * 0.7 * (1 - Math.exp(-dt * 1.6)) + 260 * dt * dt;
    if (y > H + 40) continue;
    c.fillStyle = cols[i % cols.length]; c.save(); c.translate(x, y); c.rotate(dt * (3 + hash(i) * 8) + i); c.scale(1, Math.cos(dt * 9 + i));
    c.fillRect(-9, -5, 18, 10); c.restore();
  }
  c.restore();
}
/** 碎片（三角形向外飞散） */
export function shards(c: C2, t: number, t0: number, x0: number, y0: number, seed: number, n: number, cols: string[], pow = 1, size = 46, grav = 500) {
  const dt = t - t0; if (dt < 0) return; c.save();
  for (let i = 0; i < n; i++) {
    const an = hash(seed + i * 1.9) * TAU, sp = (240 + hash(seed + i * 4.1) * 1300) * pow, k = 1 - Math.exp(-dt * 2.2);
    const x = x0 + Math.cos(an) * sp * k, y = y0 + Math.sin(an) * sp * k + grav * dt * dt, s = size * (0.35 + hash(seed + i * 9.7));
    if (y > H + 80 || x < -80 || x > W + 80) continue;
    c.fillStyle = cols[i % cols.length]; c.globalAlpha = sat(1.6 - dt * 0.7);
    c.save(); c.translate(x, y); c.rotate(an + dt * (2 + hash(i * 3) * 7));
    c.beginPath(); c.moveTo(-s, s * 0.5); c.lineTo(s * 0.9, s * 0.2); c.lineTo(-s * 0.1, -s * 0.8); c.closePath(); c.fill(); c.restore();
  }
  c.restore();
}
/** 松林剪影层 */
export function pines(c: C2, seed: number, baseY: number, hMin: number, hMax: number, n: number, col: string, ox = 0, grow = 1) {
  c.save(); c.fillStyle = col; c.beginPath();
  const span = W + 400;
  for (let i = 0; i < n; i++) {
    const x = ((((i + hash(seed + i) * 0.7) / n * span - ox) % span) + span) % span - 200;
    const h = lerp(hMin, hMax, hash(seed * 2.3 + i * 5.1)) * grow, w = h * 0.34;
    for (let k = 0; k < 4; k++) { const yy = baseY - h * (k / 4) * 0.82, ww = w * (1 - k * 0.2); c.moveTo(x - ww, yy); c.lineTo(x, yy - h * 0.38); c.lineTo(x + ww, yy); }
    c.rect(x - w * 0.08, baseY - 4, w * 0.16, 40);
  }
  c.fill(); c.fillRect(-50, baseY, W + 100, H); c.restore();
}
/** 大灰狼头部剪影（默认朝右）；jaw 0=闭 1=全开 */
export function wolf(c: C2, x: number, y: number, s: number, jaw: number, col: string, eye: string, flip = false, teeth = '#f4ede0') {
  c.save(); c.translate(x, y); c.scale(flip ? -s : s, s);
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(-1.5, 1.2); c.lineTo(-1.25, 0.2); c.lineTo(-1.0, -0.25); c.lineTo(-1.08, -1.05); c.lineTo(-0.62, -0.52); c.lineTo(-0.5, -0.98);
  c.lineTo(-0.18, -0.46); c.lineTo(0.14, -0.36); c.lineTo(0.86, -0.13); c.lineTo(1.04, -0.05); c.lineTo(1.0, 0.08);
  c.lineTo(-0.34, 0.12); c.lineTo(-0.6, 1.2); c.closePath(); c.fill();
  c.fillStyle = teeth; c.beginPath();
  for (let i = 0; i < 7; i++) { const tx = 0.9 - i * 0.16; c.moveTo(tx, 0.07); c.lineTo(tx - 0.06, 0.07 + (i === 0 ? 0.24 : 0.15)); c.lineTo(tx - 0.12, 0.07); }
  c.fill();
  c.save(); c.translate(-0.34, 0.12); c.rotate(jaw * 0.62);
  c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.lineTo(1.22, 0.02); c.lineTo(1.16, 0.2); c.lineTo(0.2, 0.36); c.lineTo(-0.4, 0.3); c.closePath(); c.fill();
  c.fillStyle = teeth; c.beginPath();
  for (let i = 0; i < 6; i++) { const tx = 1.12 - i * 0.16; c.moveTo(tx, 0.04); c.lineTo(tx - 0.06, 0.04 - (i === 0 ? 0.22 : 0.13)); c.lineTo(tx - 0.12, 0.04); }
  c.fill(); c.restore();
  c.fillStyle = eye; c.shadowColor = eye; c.shadowBlur = 30;
  c.beginPath(); c.moveTo(-0.12, -0.2); c.lineTo(0.2, -0.16); c.lineTo(0.02, -0.06); c.closePath(); c.fill();
  c.restore();
}
/** 龙翼（蝙蝠式），open 0..1；side=1 右翼，-1 左翼 */
export function wing(c: C2, x: number, y: number, s: number, open: number, side: number, col: string, edge: string, a = 1) {
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(side * s, s);
  const N = 5, tips: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const an = lerp(-1.35, 0.5, i / (N - 1)) * (0.25 + 0.75 * open) - 0.12, len = (1 - i * 0.1) * (0.35 + 0.65 * open);
    tips.push([Math.cos(an) * len, Math.sin(an) * len]);
  }
  c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.lineTo(tips[0][0], tips[0][1]);
  for (let i = 1; i < N; i++) { const mx = (tips[i - 1][0] + tips[i][0]) / 2 * 0.72, my = (tips[i - 1][1] + tips[i][1]) / 2 * 0.72; c.quadraticCurveTo(mx, my, tips[i][0], tips[i][1]); }
  c.closePath(); c.fill();
  c.strokeStyle = edge; c.lineWidth = 0.018; c.lineCap = 'round'; c.beginPath();
  for (const p of tips) { c.moveTo(0, 0); c.lineTo(p[0], p[1]); }
  c.stroke(); c.restore();
}
/** 纸板王子（始终只是一块立牌） */
export function prince(c: C2, x: number, y: number, s: number, rot = 0, a = 1, tone = '#c9a878', ink = '#5a4024') {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.fillStyle = '#7a5a34'; c.fillRect(-0.03, -0.2, 0.06, 0.5);
  c.fillStyle = tone; c.strokeStyle = ink; c.lineWidth = 0.014; c.setLineDash([0.04, 0.03]);
  c.beginPath(); c.moveTo(-0.3, 0); c.lineTo(-0.36, -0.78); c.quadraticCurveTo(-0.3, -0.96, -0.16, -1.0);
  c.arc(0, -1.18, 0.2, PI * 0.72, PI * 0.28); c.quadraticCurveTo(0.3, -0.96, 0.36, -0.78); c.lineTo(0.3, 0); c.closePath(); c.fill(); c.stroke();
  c.setLineDash([]);
  c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-0.17, -1.34); c.lineTo(-0.2, -1.56); c.lineTo(-0.09, -1.44); c.lineTo(0, -1.6); c.lineTo(0.09, -1.44); c.lineTo(0.2, -1.56); c.lineTo(0.17, -1.34); c.closePath(); c.fill();
  c.fillStyle = ink; c.fillRect(-0.2, -0.62, 0.4, 0.035); c.fillRect(-0.2, -0.5, 0.28, 0.03);
  c.font = `900 0.13px ${F.hei}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('王子', 0, -0.26);
  c.font = `900 0.2px ${F.serif}`; c.fillText('?', 0, -1.17);
  c.restore();
}
/** 猎人立牌剪影 */
export function hunter(c: C2, x: number, y: number, s: number, col: string, a = 1) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath();
  c.moveTo(-0.26, 0); c.lineTo(-0.3, -0.8); c.quadraticCurveTo(-0.24, -1.0, -0.1, -1.02); c.lineTo(-0.16, -1.2); c.lineTo(-0.34, -1.22); c.lineTo(-0.34, -1.28); c.lineTo(-0.14, -1.3);
  c.lineTo(-0.1, -1.5); c.lineTo(0.1, -1.5); c.lineTo(0.14, -1.3); c.lineTo(0.34, -1.28); c.lineTo(0.34, -1.22); c.lineTo(0.16, -1.2); c.lineTo(0.1, -1.02);
  c.quadraticCurveTo(0.24, -1.0, 0.3, -0.8); c.lineTo(0.26, 0); c.closePath(); c.fill();
  c.save(); c.translate(0.2, -0.7); c.rotate(-0.9); c.fillRect(-0.04, -1.0, 0.07, 1.25); c.fillRect(-0.07, 0.05, 0.14, 0.3); c.restore();
  c.restore();
}
/** 猎枪剪影：以握把为原点，枪口朝右 */
export function rifle(c: C2, x: number, y: number, s: number, rot: number, col: string, a = 1) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col; c.beginPath();
  c.moveTo(-0.5, 0.02); c.lineTo(-0.46, 0.2); c.lineTo(-0.18, 0.1); c.lineTo(0, 0.07); c.lineTo(0.05, 0.16); c.lineTo(0.12, 0.16); c.lineTo(0.12, 0.06);
  c.lineTo(0.5, 0.05); c.lineTo(0.5, 0.02); c.lineTo(1.1, 0.02); c.lineTo(1.1, -0.03); c.lineTo(0.5, -0.04); c.lineTo(-0.1, -0.05); c.lineTo(-0.3, -0.03); c.closePath(); c.fill();
  c.restore();
}
/** 爱心 */
export function heart(c: C2, x: number, y: number, s: number, col: string, a = 1, strokeOnly = false, lw = 6) {
  if (a <= 0 || s <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); c.beginPath();
  c.moveTo(0, 0.42); c.bezierCurveTo(-0.9, -0.2, -0.45, -0.75, 0, -0.32); c.bezierCurveTo(0.45, -0.75, 0.9, -0.2, 0, 0.42); c.closePath();
  if (strokeOnly) { c.strokeStyle = col; c.lineWidth = lw / s; c.stroke(); } else { c.fillStyle = col; c.fill(); }
  c.restore();
}
/** 钥匙：朝右 */
export function key(c: C2, x: number, y: number, s: number, rot: number, col: string, a = 1) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 0.09; c.beginPath(); c.arc(-0.5, 0, 0.2, 0, TAU); c.stroke();
  c.fillRect(-0.3, -0.045, 0.85, 0.09); c.fillRect(0.34, 0, 0.08, 0.2); c.fillRect(0.47, 0, 0.08, 0.26); c.restore();
}
/** 红唇（吻） */
export function lips(c: C2, x: number, y: number, s: number, col: string, a = 1, rot = 0) {
  if (a <= 0 || s <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col; c.beginPath();
  c.moveTo(-0.6, 0); c.quadraticCurveTo(-0.3, -0.34, -0.1, -0.2); c.quadraticCurveTo(0, -0.14, 0.1, -0.2); c.quadraticCurveTo(0.3, -0.34, 0.6, 0);
  c.quadraticCurveTo(0, 0.08, -0.6, 0); c.moveTo(-0.6, 0.02); c.quadraticCurveTo(0, 0.52, 0.6, 0.02); c.quadraticCurveTo(0, 0.14, -0.6, 0.02); c.fill(); c.restore();
}
/** 锁 */
export function lock(c: C2, x: number, y: number, s: number, col: string, hole: string, a = 1) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
  c.strokeStyle = col; c.lineWidth = 0.13; c.beginPath(); c.arc(0, -0.3, 0.3, PI, 0); c.lineTo(0.3, -0.05); c.moveTo(-0.3, -0.3); c.lineTo(-0.3, -0.05); c.stroke();
  c.fillStyle = col; c.beginPath(); c.roundRect(-0.48, -0.05, 0.96, 0.78, 0.08); c.fill();
  c.fillStyle = hole; c.beginPath(); c.arc(0, 0.24, 0.1, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-0.05, 0.28); c.lineTo(0.05, 0.28); c.lineTo(0.09, 0.56); c.lineTo(-0.09, 0.56); c.closePath(); c.fill();
  c.restore();
}
/** 剧本稿纸 */
export function page(c: C2, x: number, y: number, w: number, h: number, rot: number, tone = '#f3ead8', a = 1) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-w / 2 + 14, -h / 2 + 18, w, h);
  c.fillStyle = tone; c.fillRect(-w / 2, -h / 2, w, h);
  c.strokeStyle = 'rgba(60,30,20,.35)'; c.lineWidth = 2; c.strokeRect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32);
  c.restore();
}
/** 吊牌标签 */
export function tag(c: C2, s: string, x: number, y: number, size: number, rot: number, bg: string, fg: string, a = 1, fam = F.hei) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot);
  const w = textW(c, s, size, fam) + size * 1.1, h = size * 1.5;
  c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
  c.fillStyle = bg; c.beginPath(); c.moveTo(-w / 2 - h * 0.35, 0); c.lineTo(-w / 2, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.closePath(); c.fill();
  c.fillStyle = fg; c.beginPath(); c.arc(-w / 2 - h * 0.05, 0, h * 0.09, 0, TAU); c.fill();
  text(c, s, size * 0.12, size * 0.04, size, { font: fam, color: fg });
  c.restore();
}
/** 印章：p 为盖下进度（0..1），带缩放冲击 */
export function stamp(c: C2, s: string, x: number, y: number, size: number, rot: number, col: string, p: number, fam = F.serif) {
  if (p <= 0) return; const k = 1 + (1 - eo5(sat(p * 2.5))) * 1.8;
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); c.globalAlpha *= sat(p * 5);
  const w = textW(c, s, size, fam, size * 0.08) + size * 0.7, h = size * 1.5;
  c.strokeStyle = col; c.lineWidth = size * 0.1; c.strokeRect(-w / 2, -h / 2, w, h);
  c.lineWidth = size * 0.03; c.strokeRect(-w / 2 + size * 0.14, -h / 2 + size * 0.14, w - size * 0.28, h - size * 0.28);
  text(c, s, size * 0.04, size * 0.03, size, { font: fam, color: col, ls: size * 0.08 });
  c.restore();
}
/** 古书纸页底（序章） */
export function parchment(c: C2, t: number, tone = 0) {
  const g = c.createRadialGradient(W / 2, H * 0.46, 100, W / 2, H / 2, 1250);
  g.addColorStop(0, tone ? '#fff3d6' : '#f1e2bf'); g.addColorStop(0.7, tone ? '#f1d99c' : '#dcc594'); g.addColorStop(1, '#9d7f4d');
  c.fillStyle = g; c.fillRect(-50, -50, W + 100, H + 100);
  c.save(); c.fillStyle = 'rgba(90,60,25,.07)';
  for (let i = 0; i < 260; i++) { const x = hash(i * 3.3) * W, y = hash(i * 7.1) * H, r = 1 + hash(i * 1.9) * 3.5; c.fillRect(x, y, r * 4, r * 0.6); }
  c.restore();
  c.save(); c.strokeStyle = 'rgba(92,56,22,.55)'; c.lineWidth = 3; c.strokeRect(54, 54, W - 108, H - 108);
  c.lineWidth = 1.5; c.strokeRect(70, 70, W - 140, H - 140);
  for (const [cx, cy, sx, sy] of [[70, 70, 1, 1], [W - 70, 70, -1, 1], [70, H - 70, 1, -1], [W - 70, H - 70, -1, -1]] as const) {
    c.save(); c.translate(cx, cy); c.scale(sx, sy); c.lineWidth = 2.5; c.beginPath();
    c.moveTo(0, 90); c.quadraticCurveTo(8, 8, 90, 0); c.moveTo(20, 60); c.bezierCurveTo(60, 60, 60, 20, 30, 28); c.stroke();
    c.beginPath(); c.arc(34, 34, 5, 0, TAU); c.fillStyle = 'rgba(92,56,22,.55)'; c.fill(); c.restore();
  }
  c.restore();
  void t;
}
/** 画面抖动/推拉的摄像机包装 */
export function cam(c: C2, zoom: number, ox = 0, oy = 0, rot = 0, cx = W / 2, cy = H / 2) {
  c.translate(cx + ox, cy + oy); c.rotate(rot); c.scale(zoom, zoom); c.translate(-cx, -cy);
}
/** 巨字背景（场景层排版） */
export function bigChar(c: C2, ch: string, x: number, y: number, size: number, col: string, a = 1, fam = F.serif, rot = 0, outline = false, lw = 4) {
  if (a <= 0) return; c.save(); c.globalAlpha *= sat(a); c.translate(x, y); c.rotate(rot);
  setFont(c, size, fam, 900); c.textAlign = 'center'; c.textBaseline = 'middle';
  if (outline) { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.strokeText(ch, 0, 0); } else { c.fillStyle = col; c.fillText(ch, 0, 0); }
  c.restore();
}
/** 泡泡 */
export function bubble(c: C2, x: number, y: number, r: number, col = '#bff3ff', a = 1) {
  if (r <= 0 || a <= 0) return; c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = Math.max(1.5, r * 0.09);
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.fillStyle = rgba('#ffffff', 0.08); c.fill();
  c.lineWidth = Math.max(1.5, r * 0.12); c.beginPath(); c.arc(x, y, r * 0.66, PI * 1.1, PI * 1.45); c.stroke(); c.restore();
}
