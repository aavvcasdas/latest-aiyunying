import * as THREE from "three";
import G from "./glyphs.json";
import { LINE } from "./timeline";

// ───────── 数学 / 卡点工具 ─────────
export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const P = (T: number, a: number, b: number) => clamp((T - a) / (b - a));
export const E = {
  in: (t: number) => t * t,
  out: (t: number) => 1 - (1 - t) * (1 - t),
  out3: (t: number) => 1 - Math.pow(1 - t, 3),
  io: (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  back: (t: number) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
};
/** 起音后弹出（带回弹），之前为 0 */
export const pop = (T: number, t0: number, d = 0.3) => (T < t0 ? 0 : E.back(clamp((T - t0) / d)));
/** 起音后指数衰减的冲击包络 */
export const hit = (T: number, t0: number, k = 0.25) => (T < t0 ? 0 : Math.exp(-(T - t0) / k));
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** 第 id 句第 i 个字（词）的起音时间 */
export const U = (id: string, i: number) => LINE[id].u[Math.min(i, LINE[id].u.length - 1)].t;
/** 在一组时间点里，T 已经越过了几个 */
export const count = (T: number, ts: number[]) => { let n = 0; for (const t of ts) if (T >= t) n++; return n; };
export const col = (hex: number) => new THREE.Color(hex);

// ───────── 字形 → 画布文字（与 3D 挤出字同一套字形） ─────────
const GL = (G as any).g as Record<string, [number, string]>;
const P2 = new Map<string, Path2D>();
const gpath = (ch: string) => { let p = P2.get(ch); if (!p) { p = new Path2D(GL[ch]?.[1] || ""); P2.set(ch, p); } return p; };
export function tw(s: string, size: number) { let w = 0; for (const ch of s) w += (GL[ch]?.[0] ?? 600) * size / 1000; return w; }
export function drawText(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, align: "left" | "center" | "right" = "left", stroke = 0) {
  let cx = align === "center" ? x - tw(s, size) / 2 : align === "right" ? x - tw(s, size) : x;
  for (const ch of s) {
    const g = GL[ch]; const adv = (g?.[0] ?? 600) * size / 1000;
    if (g && g[1]) {
      ctx.save(); ctx.translate(cx, y); ctx.scale(size / 1000, size / 1000);
      const p = gpath(ch);
      if (stroke > 0) { ctx.lineWidth = (stroke * 1000) / size; ctx.lineJoin = "round"; ctx.stroke(p); }
      ctx.fill(p); ctx.restore();
    } else if (!g && ch.trim()) {
      ctx.save(); ctx.font = `bold ${Math.round(size * 0.9)}px sans-serif`;
      if (stroke > 0) { ctx.lineWidth = stroke; ctx.strokeText(ch, cx, y); }
      ctx.fillText(ch, cx, y); ctx.restore();
    }
    cx += adv;
  }
}
export function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas"); c.width = Math.max(2, Math.ceil(w)); c.height = Math.max(2, Math.ceil(h));
  return [c, c.getContext("2d")!];
}
export function rrect(x: CanvasRenderingContext2D, X: number, Y: number, W: number, H: number, r: number) {
  x.beginPath(); x.moveTo(X + r, Y); x.lineTo(X + W - r, Y); x.quadraticCurveTo(X + W, Y, X + W, Y + r); x.lineTo(X + W, Y + H - r);
  x.quadraticCurveTo(X + W, Y + H, X + W - r, Y + H); x.lineTo(X + r, Y + H); x.quadraticCurveTo(X, Y + H, X, Y + H - r); x.lineTo(X, Y + r); x.quadraticCurveTo(X, Y, X + r, Y); x.closePath();
}
export function texOf(c: HTMLCanvasElement) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

// ───────── 标牌 ─────────
export type SignStyle = "paper" | "plate" | "bubble" | "card" | "ui" | "neon" | "stamp" | "ink" | "tag" | "gold" | "wood";
export interface SignOpt { style?: SignStyle; size?: number; sizes?: number[]; fg?: string; fgs?: string[]; accent?: string; pad?: number; minW?: number; glow?: string; align?: "center" | "left" }
const STY: Record<SignStyle, { bg?: string; fg: string; bd?: string; bw?: number; r?: number }> = {
  paper: { bg: "#f2e6c8", fg: "#3b2a18", bd: "#9a7a46", bw: 5, r: 6 },
  plate: { bg: "#191d29", fg: "#ffd9d9", bd: "#ff3b3b", bw: 8, r: 10 },
  bubble: { bg: "#ffffff", fg: "#1a1a1a", bd: "#222222", bw: 6, r: 40 },
  card: { bg: "#f7ecd2", fg: "#3b2a18", bd: "#b8892b", bw: 6, r: 14 },
  ui: { bg: "rgba(13,17,28,0.93)", fg: "#e6ecff", bd: "#4d6bfe", bw: 4, r: 18 },
  neon: { fg: "#ffffff" },
  stamp: { fg: "#d8232a", bd: "#d8232a", bw: 10, r: 18 },
  ink: { fg: "#2a5bd7" },
  tag: { bg: "#fff6dc", fg: "#5a2a10", bd: "#c79a4a", bw: 4, r: 8 },
  gold: { bg: "#2a1608", fg: "#ffd36b", bd: "#ffd36b", bw: 6, r: 8 },
  wood: { bg: "#6b4423", fg: "#fff1d0", bd: "#3d2412", bw: 8, r: 6 },
};
export function signCanvas(lines: string[], o: SignOpt = {}) {
  const st = STY[o.style ?? "paper"]; const S = o.size ?? 64;
  const sizes = lines.map((_, i) => o.sizes?.[i] ?? S);
  const pad = o.pad ?? S * 0.55; const lh = sizes.map((s) => s * 1.3);
  const W = Math.ceil(Math.max(o.minW ?? 0, ...lines.map((l, i) => tw(l, sizes[i]))) + pad * 2);
  const tail = o.style === "bubble" ? S * 0.7 : 0;
  const H = Math.ceil(lh.reduce((a, b) => a + b, 0) + pad * 1.6 + tail);
  const [c, x] = canvas(W, H); const bw = st.bw ?? 0; const r = st.r ?? 0;
  if (st.bg) {
    x.fillStyle = st.bg; rrect(x, bw / 2, bw / 2, W - bw, H - bw - tail, r); x.fill();
    if (o.style === "bubble") { x.beginPath(); x.moveTo(W * 0.22, H - tail - bw); x.lineTo(W * 0.16, H - 2); x.lineTo(W * 0.36, H - tail - bw); x.closePath(); x.fill(); }
    if (o.style === "paper" || o.style === "card" || o.style === "tag") {
      const R = rng(W * 7 + H); for (let i = 0; i < (W * H) / 260; i++) { x.fillStyle = R() < 0.5 ? "rgba(90,60,20,0.06)" : "rgba(255,255,255,0.08)"; x.fillRect(R() * W, R() * (H - tail), 2 + R() * 3, 2 + R() * 3); }
    }
  }
  if (st.bd && bw) {
    x.strokeStyle = o.accent ?? st.bd; x.lineWidth = bw; rrect(x, bw / 2, bw / 2, W - bw, H - bw - tail, r); x.stroke();
    if (o.style === "card") { x.lineWidth = 2; rrect(x, bw * 2.2, bw * 2.2, W - bw * 4.4, H - bw * 4.4 - tail, r * 0.6); x.stroke(); }
    if (o.style === "bubble") { x.beginPath(); x.moveTo(W * 0.22, H - tail - bw); x.lineTo(W * 0.16, H - 2); x.lineTo(W * 0.36, H - tail - bw); x.stroke(); x.fillStyle = st.bg!; x.fillRect(W * 0.2, H - tail - bw * 2, W * 0.15, bw * 1.6); }
  }
  let y = pad * 0.8;
  lines.forEach((l, i) => {
    const s = sizes[i]; const base = y + (lh[i] - s) / 2 + s * 0.86;
    x.fillStyle = o.fgs?.[i] ?? o.fg ?? st.fg;
    if (o.style === "neon" || o.glow) { x.shadowColor = o.glow ?? x.fillStyle as string; x.shadowBlur = s * 0.35; }
    if (o.style === "neon") { x.strokeStyle = "rgba(0,0,0,0.55)"; drawText(x, l, W / 2, base, s, "center", s * 0.08); }
    drawText(x, l, o.align === "left" ? pad : W / 2, base, s, o.align === "left" ? "left" : "center");
    x.shadowBlur = 0; y += lh[i];
  });
  if (o.style === "stamp") { // 做旧：随机擦掉一些墨点
    x.globalCompositeOperation = "destination-out"; const R = rng(W + H * 3);
    for (let i = 0; i < (W * H) / 120; i++) { x.fillStyle = `rgba(0,0,0,${0.3 + R() * 0.6})`; x.fillRect(R() * W, R() * H, 1 + R() * 3, 1 + R() * 3); }
    x.globalCompositeOperation = "source-over";
  }
  return c;
}
/** 标牌网格：高度 h 个世界单位，宽度按画布比例 */
export function sign(lines: string[], o: SignOpt = {}, h = 1, lit = false) {
  const c = signCanvas(lines, o); const tex = texOf(c);
  const mat = lit
    ? new THREE.MeshLambertMaterial({ map: tex, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })
    : new THREE.MeshBasicMaterial({ map: tex, color: o.style === "neon" || o.style === "ink" || o.style === "stamp" ? 0xffffff : 0xd2d2d2, transparent: true, depthWrite: !(o.style === "neon" || o.style === "stamp" || o.style === "ink"), side: THREE.DoubleSide, fog: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry((h * c.width) / c.height, h), mat);
  m.renderOrder = 5; return m;
}
/** 会随状态重绘的画布标牌（深度思考面板、进度条等）；draw(ctx,w,h,state) */
export class LiveSign {
  c: HTMLCanvasElement; x: CanvasRenderingContext2D; tex: THREE.CanvasTexture; mesh: THREE.Mesh; st = "";
  constructor(w: number, h: number, worldH: number, private draw: (x: CanvasRenderingContext2D, w: number, h: number, s: any) => void) {
    [this.c, this.x] = canvas(w, h); this.tex = texOf(this.c);
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry((worldH * w) / h, worldH), new THREE.MeshBasicMaterial({ map: this.tex, color: 0xd6d6d6, transparent: true, side: THREE.DoubleSide, fog: false, depthWrite: false }));
    this.mesh.renderOrder = 6;
  }
  set(state: any) { const k = JSON.stringify(state); if (k === this.st) return; this.st = k; this.x.clearRect(0, 0, this.c.width, this.c.height); this.draw(this.x, this.c.width, this.c.height, state); this.tex.needsUpdate = true; }
}

// ───────── 纸板剪影：童话里的“角色”都是剧本里的纸片道具（狼、王子、外婆、猎人…），只有 AI 娘是活的 ─────────
export type Spec = [Path2D, string | null];
export const pth = {
  poly(...pts: number[]) { const p = new Path2D(); p.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) p.lineTo(pts[i], pts[i + 1]); p.closePath(); return p; },
  circ(x: number, y: number, r: number) { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); return p; },
  ell(x: number, y: number, rx: number, ry: number, rot = 0) { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); return p; },
  rect(x: number, y: number, w: number, h: number) { const p = new Path2D(); p.rect(x, y, w, h); return p; },
  heart(cx: number, cy: number, s: number) { const p = new Path2D(); p.moveTo(cx, cy + s * 0.9); p.bezierCurveTo(cx - s * 1.4, cy + s * 0.1, cx - s * 0.9, cy - s * 0.9, cx, cy - s * 0.35); p.bezierCurveTo(cx + s * 0.9, cy - s * 0.9, cx + s * 1.4, cy + s * 0.1, cx, cy + s * 0.9); p.closePath(); return p; },
};
export function paperTex(w: number, h: number, specs: Spec[], main: string, edge = "#f1e6c9", ew = 9) {
  const [c, x] = canvas(w, h); x.lineJoin = "round";
  for (const [p, cc] of specs) if (cc === null) { x.fillStyle = edge; x.strokeStyle = edge; x.lineWidth = ew * 2; x.stroke(p); x.fill(p); }
  for (const [p, cc] of specs) { x.fillStyle = cc ?? main; x.fill(p); }
  x.globalCompositeOperation = "source-atop"; const R = rng(w * 13 + h);
  for (let i = 0; i < (w * h) / 90; i++) { x.fillStyle = R() < 0.5 ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.06)"; x.fillRect(R() * w, R() * h, 1 + R() * 3, 1 + R() * 3); }
  x.globalCompositeOperation = "source-over";
  return texOf(c);
}
/** 纸板网格：轴心在底边中点（方便做“立起来”的弹出动画）。uv0/uv1 可只取半张（撕成两半） */
export function paper(tex: THREE.Texture, w: number, h: number, uv0 = 0, uv1 = 1, pivot: "base" | "center" = "base") {
  const g = new THREE.PlaneGeometry(w * (uv1 - uv0), h); if (pivot === "base") g.translate(0, h / 2, 0);
  const uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setX(i, uv0 + uv.getX(i) * (uv1 - uv0));
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide }));
  m.renderOrder = 3; return m;
}
const { poly, circ, ell, rect } = pth;
export const CUT = {
  tree: () => paperTex(256, 256, [[poly(128, 8, 200, 92, 166, 92, 222, 168, 176, 168, 238, 236, 18, 236, 80, 168, 34, 168, 90, 92, 56, 92), null], [rect(114, 232, 28, 22), null], [rect(114, 232, 28, 22), "#6b4a2b"]], "#2f6b4f"),
  girl: () => paperTex(256, 256, [[poly(128, 26, 186, 118, 204, 244, 52, 244, 70, 118), null], [ell(186, 196, 26, 17), null], [circ(128, 96, 27), "#f4d2b5"], [ell(186, 196, 26, 17), "#a8743c"], [circ(118, 96, 3), "#3a2a1a"], [circ(138, 96, 3), "#3a2a1a"]], "#c8102e"),
  wolfHead: () => paperTex(512, 320, [[ell(318, 170, 150, 112), null], [poly(250, 92, 282, 6, 330, 80), null], [poly(340, 80, 384, 8, 410, 98), null], [poly(214, 120, 18, 168, 26, 214, 226, 222), null], [circ(258, 140, 17), "#ff2a2a"], [circ(262, 136, 6), "#fff4c0"], [poly(40, 210, 52, 246, 66, 212), "#fff7e8"], [poly(80, 213, 92, 248, 106, 214), "#fff7e8"], [poly(122, 216, 134, 250, 148, 217), "#fff7e8"], [poly(166, 218, 178, 252, 190, 219), "#fff7e8"], [circ(30, 186, 12), "#111111"]], "#3c4250"),
  wolfJaw: () => paperTex(512, 160, [[poly(226, 14, 24, 22, 44, 70, 240, 104), null], [poly(52, 26, 62, 0, 74, 28), "#fff7e8"], [poly(96, 24, 106, 0, 118, 26), "#fff7e8"], [poly(140, 22, 150, 0, 162, 24), "#fff7e8"], [poly(184, 20, 194, 0, 206, 22), "#fff7e8"]], "#2c313c"),
  castle: () => paperTex(256, 256, [[rect(40, 110, 176, 136), null], [rect(26, 70, 46, 176), null], [rect(184, 70, 46, 176), null], [rect(104, 40, 48, 206), null], [poly(20, 74, 49, 18, 78, 74), null], [poly(178, 74, 207, 18, 236, 74), null], [poly(98, 44, 128, -4, 158, 44), null], [poly(20, 74, 49, 18, 78, 74), "#c23b6b"], [poly(178, 74, 207, 18, 236, 74), "#c23b6b"], [poly(98, 44, 128, -4, 158, 44), "#c23b6b"], [rect(110, 190, 36, 56), "#5a2a3a"]], "#f0c6d4"),
  princess: () => paperTex(256, 256, [[poly(128, 96, 196, 246, 60, 246), null], [circ(128, 72, 24), null], [poly(106, 54, 112, 28, 121, 44, 128, 24, 135, 44, 144, 28, 150, 54), null], [circ(128, 72, 24), "#f4d2b5"], [poly(106, 54, 112, 28, 121, 44, 128, 24, 135, 44, 144, 28, 150, 54), "#ffcc33"]], "#f29bbd"),
  prince: () => paperTex(256, 256, [[rect(102, 94, 52, 100), null], [rect(106, 190, 18, 56), null], [rect(132, 190, 18, 56), null], [circ(128, 70, 24), null], [poly(102, 96, 72, 230, 128, 206), null], [rect(166, 40, 10, 130), null], [poly(106, 52, 112, 28, 121, 42, 128, 24, 135, 42, 144, 28, 150, 52), null], [circ(128, 70, 24), "#f4d2b5"], [rect(166, 40, 10, 130), "#d9dde6"], [rect(156, 150, 30, 8), "#c9a227"], [poly(106, 52, 112, 28, 121, 42, 128, 24, 135, 42, 144, 28, 150, 52), "#ffcc33"]], "#3d5bd9"),
  grandma: () => paperTex(256, 256, [[poly(128, 88, 190, 246, 66, 246), null], [circ(128, 72, 26), null], [circ(128, 40, 16), null], [circ(128, 72, 26), "#f1d0b6"], [circ(128, 40, 16), "#d8d8e0"], [circ(117, 74, 8), "#ffffff"], [circ(139, 74, 8), "#ffffff"]], "#7d6bb5"),
  cottage: () => paperTex(256, 256, [[rect(48, 112, 160, 134), null], [poly(26, 118, 128, 28, 230, 118), null], [poly(26, 118, 128, 28, 230, 118), "#9c3d2e"], [rect(110, 172, 38, 74), "#4a2c1a"], [rect(62, 140, 32, 30), "#ffd98a"], [rect(164, 140, 32, 30), "#ffd98a"]], "#d29a63"),
  hunter: () => paperTex(256, 256, [[rect(100, 96, 56, 100), null], [rect(104, 192, 20, 56), null], [rect(132, 192, 20, 56), null], [circ(128, 74, 22), null], [poly(92, 58, 164, 58, 150, 30, 106, 30), null], [rect(150, 60, 70, 10), null], [circ(128, 74, 22), "#f1cfb2"], [rect(150, 60, 70, 10), "#3b2a1a"], [poly(92, 58, 164, 58, 150, 30, 106, 30), "#5a3d1f"]], "#4b6b3a"),
  ship: () => paperTex(512, 384, [[poly(40, 270, 472, 270, 420, 352, 92, 352), null], [rect(246, 40, 12, 232), null], [poly(262, 50, 262, 240, 420, 236), null], [poly(240, 70, 240, 236, 110, 232), null], [poly(262, 50, 262, 240, 420, 236), "#f6efe0"], [poly(240, 70, 240, 236, 110, 232), "#f6efe0"], [poly(258, 40, 300, 54, 258, 66), "#c8102e"]], "#7a4a2a"),
  heart: (c = "#ff5c8a") => paperTex(256, 256, [[pth.heart(128, 120, 100), null]], c),
};

// ───────── 天空 / 星星 / 光晕 ─────────
export function sky(top: number, mid: number, bot: number, r = 300) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: col(top) }, mid: { value: col(mid) }, bot: { value: col(bot) }, sun: { value: new THREE.Vector3(0, 0.15, -1).normalize() }, sunC: { value: col(0x000000) } },
    vertexShader: "varying vec3 vP; void main(){ vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform vec3 top,mid,bot,sun,sunC; varying vec3 vP; void main(){ float h=vP.y; vec3 c=h>0.?mix(mid,top,pow(clamp(h,0.,1.),.55)):mix(mid,bot,pow(clamp(-h,0.,1.),.45)); float s=max(dot(normalize(vP),sun),0.); c+=sunC*(pow(s,40.)*1.5+pow(s,4.)*.35); gl_FragColor=vec4(c,1.); }",
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16), mat); m.renderOrder = -10; m.frustumCulled = false;
  return m as THREE.Mesh & { material: THREE.ShaderMaterial };
}
let _dot: THREE.Texture | null = null;
export function dotTex() {
  if (_dot) return _dot; const [c, x] = canvas(64, 64); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.75)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return (_dot = texOf(c));
}
export function bubbleTex() { const [c, x] = canvas(64, 64); x.strokeStyle = "rgba(220,250,255,0.95)"; x.lineWidth = 3; x.beginPath(); x.arc(32, 32, 27, 0, 7); x.stroke(); x.fillStyle = "rgba(200,240,255,0.18)"; x.fill(); x.fillStyle = "rgba(255,255,255,0.95)"; x.beginPath(); x.ellipse(22, 21, 7, 4, -0.6, 0, 7); x.fill(); return texOf(c); }
export function noteTex() { const [c, x] = canvas(64, 64); x.fillStyle = "#ffffff"; x.beginPath(); x.ellipse(22, 48, 11, 8, -0.4, 0, 7); x.fill(); x.fillRect(30, 10, 5, 38); x.beginPath(); x.moveTo(35, 10); x.quadraticCurveTo(52, 16, 50, 32); x.quadraticCurveTo(46, 22, 35, 22); x.fill(); return texOf(c); }
export function starTex() { const [c, x] = canvas(64, 64); x.fillStyle = "#fff"; x.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 7 : 30; x.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } x.fill(); const g = x.createRadialGradient(32, 32, 0, 32, 32, 18); g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return texOf(c); }
export function bitTex() { const [c, x] = canvas(32, 32); x.fillStyle = "#fff"; x.fillRect(4, 8, 24, 16); return texOf(c); }
export function glow(color: number, size = 1, opacity = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  s.scale.setScalar(size); s.renderOrder = 8; return s;
}

// ───────── 粒子：逐粒子位置 / 尺寸 / 透明度 / 颜色，全部由时间决定（可任意拖动进度） ─────────
export const PT_SCALE = { value: 600 };
export class Pts {
  pts: THREE.Points; pos: Float32Array; size: Float32Array; alpha: Float32Array; colr: Float32Array; n: number;
  constructor(n: number, tex: THREE.Texture, additive = true) {
    this.n = n; const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(n * 3); this.size = new Float32Array(n); this.alpha = new Float32Array(n); this.colr = new Float32Array(n * 3).fill(1);
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); g.setAttribute("aSize", new THREE.BufferAttribute(this.size, 1));
    g.setAttribute("aAlpha", new THREE.BufferAttribute(this.alpha, 1)); g.setAttribute("aColor", new THREE.BufferAttribute(this.colr, 3));
    const m = new THREE.ShaderMaterial({
      uniforms: { tex: { value: tex }, uScale: PT_SCALE }, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: "attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale; void main(){ vA=aAlpha; vC=aColor; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=aSize*uScale/max(0.1,-mv.z); }",
      fragmentShader: "uniform sampler2D tex; varying float vA; varying vec3 vC; void main(){ vec4 t=texture2D(tex,gl_PointCoord); float a=t.a*vA; if(a<0.01) discard; gl_FragColor=vec4(vC*t.rgb,a); }",
    });
    this.pts = new THREE.Points(g, m); this.pts.frustumCulled = false; this.pts.renderOrder = 9;
  }
  set(i: number, x: number, y: number, z: number, s: number, a: number, c?: THREE.Color) {
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z; this.size[i] = s; this.alpha[i] = a;
    if (c) { this.colr[i * 3] = c.r; this.colr[i * 3 + 1] = c.g; this.colr[i * 3 + 2] = c.b; }
  }
  commit() { const g = this.pts.geometry; (["position", "aSize", "aAlpha", "aColor"] as const).forEach((k) => ((g.getAttribute(k) as THREE.BufferAttribute).needsUpdate = true)); }
}
/** 漂浮尘埃 / 萤火虫 / 数据微光：在盒子里缓慢游动 */
export function motes(n: number, box: [number, number, number], center: [number, number, number], color: number, size = 0.08, seed = 1) {
  const p = new Pts(n, dotTex()); const R = rng(seed); const base = Array.from({ length: n }, () => [R(), R(), R(), R() * 6.28, 0.3 + R()]);
  const c = col(color);
  return { obj: p.pts, update(T: number, k = 1) { for (let i = 0; i < n; i++) { const b = base[i]; const t = T * 0.15 * b[4]; p.set(i, center[0] + (b[0] - 0.5) * box[0] + Math.sin(t + b[3]) * 0.4, center[1] + (b[1] - 0.5) * box[1] + Math.sin(t * 1.3 + b[3] * 2) * 0.3, center[2] + (b[2] - 0.5) * box[2] + Math.cos(t + b[3]) * 0.4, size * (0.6 + b[4] * 0.6), k * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(T * 2 * b[4] + b[3]))), c); } p.commit(); } };
}
/** 一次性爆发：t0 时从 o 点炸开，带重力 */
export function burst(n: number, tex: THREE.Texture, colors: number[], seed = 3, additive = true) {
  const p = new Pts(n, tex, additive); const R = rng(seed);
  const v = Array.from({ length: n }, () => { const a = R() * 6.283, b = Math.acos(2 * R() - 1), s = 0.6 + R() * 1.4; return [Math.sin(b) * Math.cos(a) * s, Math.abs(Math.cos(b)) * s + 0.3, Math.sin(b) * Math.sin(a) * s, R()]; });
  const cs = colors.map(col);
  return { obj: p.pts, fire(T: number, t0: number, o: [number, number, number], spd = 3, life = 1.2, size = 0.15, grav = 2.5) {
    for (let i = 0; i < n; i++) { const u = T - t0; if (u < 0 || u > life) { p.set(i, 0, -999, 0, 0, 0); continue; } const q = v[i]; const k = 1 - Math.exp(-u * 3);
      p.set(i, o[0] + q[0] * spd * k, o[1] + q[1] * spd * k - grav * u * u * 0.5, o[2] + q[2] * spd * k, size * (0.6 + q[3]), (1 - u / life) * (u < 0.05 ? u / 0.05 : 1), cs[i % cs.length]); }
    p.commit(); } };
}

// ───────── 程序化 3D 道具 ─────────
export const M = {
  std: (c: number, o: Partial<THREE.MeshStandardMaterialParameters> = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, metalness: 0.05, ...o }),
  flat: (c: number, o: Partial<THREE.MeshStandardMaterialParameters> = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, flatShading: true, ...o }),
  glow: (c: number, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, fog: false }),
  add: (c: number, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }),
};
export function heartShape(s = 1) { const h = new THREE.Shape(); h.moveTo(0, -0.9 * s); h.bezierCurveTo(-1.4 * s, -0.1 * s, -0.9 * s, 0.9 * s, 0, 0.35 * s); h.bezierCurveTo(0.9 * s, 0.9 * s, 1.4 * s, -0.1 * s, 0, -0.9 * s); return h; }
export function heart3d(s: number, c: number) { const g = new THREE.ExtrudeGeometry(heartShape(s), { depth: s * 0.35, bevelEnabled: true, bevelSize: s * 0.08, bevelThickness: s * 0.08, bevelSegments: 2, curveSegments: 10 }); g.center(); return new THREE.Mesh(g, M.std(c, { emissive: c, emissiveIntensity: 0.35, roughness: 0.4 })); }
/** 摊开的大书：返回 group 与左右两页（页面上可以贴东西） */
export function openBook(w = 2.4, d = 3.2, cover = 0x6b1f2a, page = 0xf3e7cc) {
  const g = new THREE.Group(); const cm = M.std(cover, { roughness: 0.6 }); const pm = M.std(page, { roughness: 0.95 });
  const L = new THREE.Group(), R = new THREE.Group();
  for (const [grp, s] of [[L, -1], [R, 1]] as [THREE.Group, number][]) {
    const cv = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, 0.06, d + 0.16), cm); cv.position.set((s * (w + 0.12)) / 2, 0.03, 0); grp.add(cv);
    const pg = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), pm); pg.position.set((s * w) / 2, 0.14, 0); grp.add(pg);
    grp.rotation.z = -s * 0.06; g.add(grp);
  }
  return { g, L, R, top: 0.23 };
}
export function padlock(c = 0xd9a520) {
  const g = new THREE.Group(); const m = M.std(c, { metalness: 0.8, roughness: 0.3 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.75, 0.3), m); g.add(body);
  const sh = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.07, 8, 20, Math.PI), M.std(0xcfd6e0, { metalness: 0.9, roughness: 0.25 })); sh.position.y = 0.37; g.add(sh);
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.32, 10), M.glow(0x221100)); hole.rotation.x = Math.PI / 2; hole.position.y = -0.05; g.add(hole);
  return g;
}
export function quill(c = 0x4d8bff) {
  const g = new THREE.Group();
  const fs = new THREE.Shape(); fs.moveTo(0, 0); fs.quadraticCurveTo(0.32, 0.7, 0.08, 1.9); fs.quadraticCurveTo(-0.22, 0.9, 0, 0);
  const f = new THREE.Mesh(new THREE.ExtrudeGeometry(fs, { depth: 0.03, bevelEnabled: false, curveSegments: 12 }), M.std(c, { emissive: c, emissiveIntensity: 0.6, side: THREE.DoubleSide }));
  f.position.set(0, 0.25, -0.015); g.add(f);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.012, 2.2, 6), M.std(0xf4f0e6)); shaft.position.y = 1.0; g.add(shaft);
  const nib = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.22, 6), M.std(0x222a44, { metalness: 0.8, roughness: 0.3 })); nib.rotation.x = Math.PI; nib.position.y = -0.1; g.add(nib);
  return g;
}
export function goldKey() {
  const g = new THREE.Group(); const m = M.std(0xffc93c, { metalness: 0.85, roughness: 0.28, emissive: 0x6b4a00, emissiveIntensity: 0.4 });
  const bow = new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape(0.42), { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, curveSegments: 10 }), m); bow.position.set(0, 0.2, -0.05); g.add(bow);
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.5, 10), m); sh.position.y = -0.85; g.add(sh);
  for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.22 - i * 0.04, 0.09, 0.08), m); t.position.set(0.12, -1.35 + i * 0.16, 0); g.add(t); }
  return g;
}
export function rifle() {
  const g = new THREE.Group(); const wood = M.std(0x6b3f1f, { roughness: 0.6 }); const steel = M.std(0x3a4150, { metalness: 0.85, roughness: 0.3 });
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.22, 0.12), wood); stock.position.set(-0.55, -0.05, 0); stock.rotation.z = -0.12; g.add(stock);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.16, 0.12), steel); body.position.set(0.15, 0, 0); g.add(body);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 10), steel); barrel.rotation.z = Math.PI / 2; barrel.position.set(1.15, 0.04, 0); g.add(barrel);
  const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 10), steel); scope.rotation.z = Math.PI / 2; scope.position.set(0.2, 0.16, 0); g.add(scope);
  const tip = new THREE.Object3D(); tip.position.set(1.92, 0.04, 0); tip.name = "tip"; g.add(tip);
  return g;
}
export function bun() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 10), M.std(0xfff8ee, { roughness: 0.9 })); b.scale.y = 0.75; g.add(b); const d = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), M.glow(0xd8232a)); d.position.y = 0.165; g.add(d); return g; }
/** 低多边形树（树干 + 三层锥） */
export function treeGeo() {
  const parts: THREE.BufferGeometry[] = [];
  const trunk = new THREE.CylinderGeometry(0.12, 0.18, 1.0, 6); trunk.translate(0, 0.5, 0); parts.push(trunk);
  for (let i = 0; i < 3; i++) { const c = new THREE.ConeGeometry(1.1 - i * 0.25, 1.4, 7); c.translate(0, 1.4 + i * 0.75, 0); parts.push(c); }
  return parts;
}
