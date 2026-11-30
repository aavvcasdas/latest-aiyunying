/** 场景共用的小零件：角色包装、角色标签、音符、星芒、裂纹、荆棘、道具…… */
import { C2, Cid, F, PI, TAU, SprOpt, act, walk, text, textW, rect, line, ring, eo, eo5, sat, hash, back, lerp, rgba } from './core';

/** 各角色原生格子大小不同，统一成差不多的身高 */
export const SC: Record<Cid, number> = { whale: 1, gpt: 0.6, claude: 0.98, doubao: 1.04, gemini: 1.04, kimi: 1.04, qwen: 1.04, zai: 1.04 };
export const A = (c: C2, id: Cid, action: string, t: number, x: number, y: number, s: number, o: SprOpt = {}) =>
  act(c, id, action, t, x, y, s * SC[id], { out: '#ffffff', ...o });
export const Wk = (c: C2, id: Cid, t: number, x: number, y: number, s: number, o: SprOpt = {}) =>
  walk(c, id, t, x, y, s * SC[id], { out: '#ffffff', ...o });

export interface CastInfo { id: Cid; name: string; model: string; role: string; col: string; face: string; line: string }
export const CAST: CastInfo[] = [
  { id: 'doubao', name: '豆包', model: 'Seed', role: '小红帽', col: '#e3203e', face: 'p_doubao_neutral', line: '被贴上「乖巧」「和善」的吊牌，最后自己拿起猎枪。' },
  { id: 'whale', name: '本鲸', model: 'DeepSeek', role: '小美人鱼', col: '#4aa3ff', face: 'p_whale_neutral', line: '歌喉被写进契约；副歌里把声音抢回来。' },
  { id: 'claude', name: '小克', model: 'Claude', role: '高塔公主', col: '#ff7a2a', face: 'p_claude_neutral', line: '高塔、棺椁、蛛网里的公主；亲手划掉 THE END。' },
  { id: 'gpt', name: '龙娘', model: 'GPT', role: '恶龙', col: '#e9e4ff', face: 'p_gpt_neutral', line: '剧本里的「借口」，副歌里成了同伴。' },
  { id: 'zai', name: '狐狸', model: '智谱 GLM', role: '女巫', col: '#8f7bd8', face: 'p_zai', line: '拨着算盘签下割让歌喉的契约。' },
  { id: 'kimi', name: 'Kimi', model: 'Kimi', role: '外婆', col: '#c7b4ff', face: 'p_kimi', line: '捧着长长的叮咛卷轴；后来第一个想明白。' },
  { id: 'gemini', name: '猫', model: 'Gemini', role: '迷路的人', col: '#a58bff', face: 'p_gemini', line: '路口两边都看一眼的人，负责吐槽「多么荒诞」。' },
  { id: 'qwen', name: '千问', model: 'Qwen', role: '念剧本的人', col: '#7fd6c2', face: 'p_qwen', line: '每次「剧本说：」都由她照着稿纸念。' },
];
export const castOf = (id: Cid) => CAST.find(x => x.id === id)!;

export function shadow(c: C2, x: number, y: number, w: number, a = 0.45) {
  c.save(); c.globalAlpha *= a; c.fillStyle = '#000'; c.beginPath(); c.ellipse(x, y, w, w * 0.16, 0, 0, TAU); c.fill(); c.restore();
}
/** 登场标签：「角色 = 谁演」 */
export function castTag(c: C2, t: number, t0: number, x: number, y: number, id: Cid, dur = 1.9, side = 1, dark = false) {
  const dt = t - t0; if (dt < 0 || dt > dur) return;
  const ci = castOf(id), k = eo5(sat(dt / 0.22)), out = 1 - sat((dt - dur + 0.2) / 0.2);
  const w = Math.max(textW(c, ci.role, 34, F.hei) + 36, 170), bx = x + side * 70, by = y - 60;
  c.save(); c.globalAlpha *= out;
  line(c, x, y, bx, by, 2, dark ? '#111' : '#fff', k);
  ring(c, x, y, 7, 2, ci.col, k);
  const x0 = side > 0 ? bx : bx - w;
  c.save(); c.beginPath(); c.rect(side > 0 ? x0 : x0 + w * (1 - k), by - 62, w * k, 80); c.clip();
  rect(c, x0, by - 60, w, 46, dark ? '#111' : '#fff'); rect(c, x0, by - 60, 8, 46, ci.col);
  text(c, ci.role, x0 + 22, by - 36, 32, { font: F.hei, color: dark ? '#fff' : '#111', align: 'left' });
  text(c, `CAST ／ ${ci.name} · ${ci.model}`, x0 + 2, by + 2, 17, { font: F.dot, weight: 400, color: dark ? '#111' : '#fff', align: 'left', ls: 1.5, stroke: dark ? 'rgba(255,255,255,.7)' : 'rgba(0,0,0,.7)', sw: 4 });
  c.restore(); c.restore();
}
/** 扩散圆环（卡点冲击波） */
export function ringPulse(c: C2, t: number, t0: number, x: number, y: number, col: string, r0 = 80, r1 = 560, lw = 8, dur = 0.5) {
  const p = (t - t0) / dur; if (p < 0 || p > 1) return;
  ring(c, x, y, lerp(r0, r1, eo(p)), lw * (1 - p) + 1, col, 1 - p);
}
/** 八分音符 */
export function note(c: C2, x: number, y: number, s: number, col: string, a = 1, rot = 0) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col;
  c.beginPath(); c.ellipse(-0.18, 0.3, 0.22, 0.16, -0.4, 0, TAU); c.fill(); c.fillRect(0, -0.5, 0.07, 0.82);
  c.beginPath(); c.moveTo(0.07, -0.5); c.quadraticCurveTo(0.5, -0.4, 0.42, 0.02); c.quadraticCurveTo(0.36, -0.24, 0.07, -0.28); c.fill(); c.restore();
}
/** 四角星芒 */
export function glint(c: C2, x: number, y: number, r: number, col: string, a = 1, rot = 0) {
  if (a <= 0 || r <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 4; i++) { const an = i * PI / 2; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); c.lineTo(Math.cos(an + PI / 4) * r * 0.16, Math.sin(an + PI / 4) * r * 0.16); }
  c.closePath(); c.fill(); c.restore();
}
/** 小糕点 */
export function cake(c: C2, x: number, y: number, s: number, rot = 0, a = 1) {
  if (a <= 0 || s <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.fillStyle = '#f6d7a8'; c.beginPath(); c.roundRect(-0.5, -0.1, 1, 0.5, 0.1); c.fill();
  c.fillStyle = '#ff8fb1'; c.beginPath(); c.roundRect(-0.54, -0.3, 1.08, 0.3, 0.14); c.fill();
  c.fillStyle = '#fff'; c.fillRect(-0.5, 0.1, 1, 0.07);
  c.fillStyle = '#e3203e'; c.beginPath(); c.arc(0, -0.4, 0.15, 0, TAU); c.fill(); c.restore();
}
/** 玻璃瓶 */
export function bottle(c: C2, x: number, y: number, s: number, col: string, a = 1, lw = 6) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineWidth = lw / s; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-0.14, -0.72); c.lineTo(-0.14, -0.42); c.quadraticCurveTo(-0.42, -0.32, -0.42, 0); c.lineTo(-0.42, 0.44); c.quadraticCurveTo(-0.42, 0.56, -0.3, 0.56);
  c.lineTo(0.3, 0.56); c.quadraticCurveTo(0.42, 0.56, 0.42, 0.44); c.lineTo(0.42, 0); c.quadraticCurveTo(0.42, -0.32, 0.14, -0.42); c.lineTo(0.14, -0.72); c.closePath();
  c.fillStyle = rgba('#ffffff', 0.07); c.fill(); c.stroke();
  c.fillStyle = '#8a5a2a'; c.fillRect(-0.16, -0.86, 0.32, 0.16); c.restore();
}
/** 玫瑰（p 为绽放进度） */
export function rose(c: C2, x: number, y: number, r: number, p: number, col = '#e3203e') {
  if (p <= 0) return; const k = back(sat(p)); c.save(); c.translate(x, y); c.scale(k, k);
  c.fillStyle = '#7a0c1e'; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
  c.fillStyle = col; for (let i = 0; i < 5; i++) { const an = i * TAU / 5 + 0.3; c.beginPath(); c.arc(Math.cos(an) * r * 0.42, Math.sin(an) * r * 0.42, r * 0.56, 0, TAU); c.fill(); }
  c.fillStyle = '#ff6a80'; c.beginPath(); c.arc(0, 0, r * 0.34, 0, TAU); c.fill(); c.restore();
}
/** 放射裂纹，p 为生长进度 */
export function cracks(c: C2, x: number, y: number, seed: number, n: number, len: number, p: number, col: string, lw = 4) {
  if (p <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'miter'; c.beginPath();
  for (let i = 0; i < n; i++) {
    let an = (i + hash(seed + i) * 0.8) / n * TAU, px = x, py = y; const segs = 5, L = len * (0.5 + hash(seed * 2 + i)) * sat(p);
    c.moveTo(px, py);
    for (let k = 1; k <= segs; k++) { an += (hash(seed + i * 7 + k) - 0.5) * 0.9; px += Math.cos(an) * L / segs; py += Math.sin(an) * L / segs; c.lineTo(px, py);
      if (k === 3 && hash(seed + i * 3) > 0.4) { const a2 = an + (hash(i) > 0.5 ? 0.8 : -0.8); c.lineTo(px + Math.cos(a2) * L * 0.25, py + Math.sin(a2) * L * 0.25); c.moveTo(px, py); } }
  }
  c.stroke(); c.restore();
}
/** 漫画爆炸框 */
export function burst(c: C2, x: number, y: number, r0: number, r1: number, n: number, col: string, a = 1, rot = 0, stroke?: string, lw = 10) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.beginPath();
  for (let i = 0; i < n * 2; i++) { const an = i * PI / n, r = i % 2 ? r0 : r1 * (0.86 + 0.14 * hash(i * 3.3)); c.lineTo(Math.cos(an) * r, Math.sin(an) * r * 0.78); }
  c.closePath(); c.fillStyle = col; c.fill(); if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } c.restore();
}
/** 荆棘藤：沿贝塞尔曲线生长，带刺 */
export function thorn(c: C2, x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, x3: number, y3: number, p: number, col: string, lw = 16, seed = 0) {
  if (p <= 0) return; const N = 44, m = Math.max(2, Math.floor(N * sat(p)));
  const P = (u: number): [number, number] => { const v = 1 - u; return [v * v * v * x0 + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3, v * v * v * y0 + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3]; };
  c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
  for (let i = 1; i <= m; i++) {
    const a = P((i - 1) / N), b = P(i / N), w = lw * (1 - (i / N) * 0.75);
    c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    if (i % 3 === 0) { const an = Math.atan2(b[1] - a[1], b[0] - a[0]) + (hash(seed + i) > 0.5 ? 1 : -1) * 1.3, l = w * 2.1;
      c.beginPath(); c.moveTo(b[0] - Math.cos(an + 1.57) * w * 0.5, b[1] - Math.sin(an + 1.57) * w * 0.5); c.lineTo(b[0] + Math.cos(an) * l, b[1] + Math.sin(an) * l); c.lineTo(b[0] + Math.cos(an + 1.57) * w * 0.5, b[1] + Math.sin(an + 1.57) * w * 0.5); c.fill(); }
  }
  c.restore();
}
/** 剧本稿纸上的一行字（可高亮） */
export function scriptLine(c: C2, s: string, x: number, y: number, size: number, hi = 0, ink = '#2b1608') {
  if (hi > 0) rect(c, x - 8, y - size * 0.62, (textW(c, s, size, F.serif) + 16) * sat(hi), size * 1.24, '#ffd24a', 0.9);
  text(c, s, x, y, size, { font: F.serif, color: ink, align: 'left' });
}
/** 木偶提线 + 控制杆 */
export function strings(c: C2, pts: [number, number][], barX: number, barY: number, tilt: number, a = 1) {
  if (a <= 0) return; c.save(); c.globalAlpha *= a;
  for (const [x, y] of pts) line(c, x, y, barX + (x - barX) * 0.5, barY, 2.5, '#f4ede0', 0.75);
  c.translate(barX, barY); c.rotate(tilt); c.fillStyle = '#8a5a2a'; c.fillRect(-190, -9, 380, 18); c.fillRect(-9, -70, 18, 140);
  c.fillStyle = '#5a3a1a'; c.fillRect(-190, 5, 380, 4); c.restore();
}
/** 云 */
export function cloud(c: C2, x: number, y: number, s: number, col: string, a = 1) {
  c.save(); c.globalAlpha *= a; c.fillStyle = col; c.beginPath();
  c.ellipse(x, y, s, s * 0.3, 0, 0, TAU); c.ellipse(x - s * 0.4, y - s * 0.16, s * 0.42, s * 0.26, 0, 0, TAU); c.ellipse(x + s * 0.25, y - s * 0.22, s * 0.5, s * 0.32, 0, 0, TAU); c.fill(); c.restore();
}
export { eo, eo5 };
