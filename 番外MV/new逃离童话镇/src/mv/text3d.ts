import * as THREE from "three";
import G from "./glyphs.json";
import { LINES, type Line } from "./timeline";
import { clamp, E, hash, hit, lerp, sign } from "./kit";
import { TXT } from "./copy";

function shadeTex() {
  const c = document.createElement("canvas"); c.width = 256; c.height = 64; const x = c.getContext("2d")!;
  const v = x.createLinearGradient(0, 0, 0, 64); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(0.5, "rgba(0,0,0,0.62)"); v.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = v; x.fillRect(0, 0, 256, 64);
  x.globalCompositeOperation = "destination-in"; const h = x.createLinearGradient(0, 0, 256, 0); h.addColorStop(0, "rgba(0,0,0,0)"); h.addColorStop(0.22, "rgba(0,0,0,1)"); h.addColorStop(0.78, "rgba(0,0,0,1)"); h.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = h; x.fillRect(0, 0, 256, 64);
  return new THREE.CanvasTexture(c);
}
const GL = (G as any).g as Record<string, [number, string]>;
const cache = new Map<string, { geo: THREE.BufferGeometry | null; adv: number }>();
function parsePath(d: string) {
  const sp = new THREE.ShapePath(); const re = /([MLQCZ])([^MLQCZ]*)/g; let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const n = (m[2].match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi) || []).map(Number); const c = m[1];
    if (c === "M") sp.moveTo(n[0], -n[1]); else if (c === "L") sp.lineTo(n[0], -n[1]);
    else if (c === "Q") sp.quadraticCurveTo(n[0], -n[1], n[2], -n[3]); else if (c === "C") sp.bezierCurveTo(n[0], -n[1], n[2], -n[3], n[4], -n[5]);
  }
  return sp;
}
/** 单字挤出几何（1 = 一个字宽），带倒角，按字缓存 */
export function glyph(ch: string) {
  let r = cache.get(ch); if (r) return r;
  const g = GL[ch]; const adv = g ? g[0] / 1000 : 0.6; let geo: THREE.BufferGeometry | null = null;
  if (g && g[1]) {
    try {
      geo = new THREE.ExtrudeGeometry(parsePath(g[1]).toShapes(), { depth: 130, curveSegments: 3, bevelEnabled: true, bevelThickness: 16, bevelSize: 10, bevelSegments: 1 });
      geo.scale(1 / 1000, 1 / 1000, 1 / 1000); geo.translate(-adv / 2, -0.36, -0.065);
    } catch { geo = null; }
  }
  r = { geo, adv }; cache.set(ch, r); return r;
}
export function glyphMesh(ch: string, face: THREE.Material, side: THREE.Material) {
  const { geo } = glyph(ch); if (!geo) return null; const m = new THREE.Mesh(geo, [face, side]); return m;
}

// 每段的字色：脸 / 侧面 / 强调
const STY: Record<string, { face: number; side: number; emph: number; size: number }> = {
  intro: { face: 0xfff2d8, side: 0x7a4a22, emph: 0xffcf5a, size: 0.4 },
  title: { face: 0xffffff, side: 0x2a5bff, emph: 0xffffff, size: 1.25 },
  verse1: { face: 0xfff4ea, side: 0xa8102a, emph: 0xff4d5e, size: 0.6 },
  verse2: { face: 0xeafcff, side: 0x174f9e, emph: 0x6ff0ff, size: 0.6 },
  pre: { face: 0xf4eaff, side: 0x52247f, emph: 0xffd36b, size: 0.6 },
  chorus: { face: 0xffffff, side: 0xff5a14, emph: 0xff2f3f, size: 0.64 },
};
// 逐词强调（词序号）与“中央重砸”的词
const EMPH: Record<string, number[]> = {
  E2: [4, 7], E4: [2, 3, 4], E6: [1, 4], E7: [1, 2, 3], V1: [0, 2], V2: [4, 6], V3: [0, 4], V4: [1], V5: [0, 2, 3], M1: [0, 5], M2: [1, 3], M3: [0, 3], M4: [1], M5: [0, 1, 4],
  P1: [2, 6], P2: [0, 2], P3: [2, 6], P4: [0, 2, 5, 6, 7], C1: [6], C2: [1, 3], C3: [6], C4: [1], C5: [4], C6: [1, 3], C7: [1, 3], C8: [0, 3], C9: [5, 6],
};
const BIG: Record<string, number[]> = { E5: [0], C1: [0, 1, 2], C3: [0, 1, 2], C7: [3], C8: [0], C9: [5, 6] };

interface UV { g: THREE.Group; face: THREE.MeshStandardMaterial; side: THREE.MeshStandardMaterial; t: number; x: number; emph: boolean; big: boolean; seed: number }
interface LV { root: THREE.Group; units: UV[]; s: number; out: number; y: number; size: number; sub?: THREE.Mesh; center: boolean; shake: boolean }

export class Lyrics {
  root = new THREE.Group(); views = new Map<string, LV>(); lines: (Line & { title?: boolean })[];
  overlays: { m: THREE.Mesh; a: number; b: number; y: number; s: number }[] = [];
  shade: THREE.Mesh;
  constructor(scene: THREE.Scene) {
    scene.add(this.root);
    this.shade = new THREE.Mesh(new THREE.PlaneGeometry(13, 2.1), new THREE.MeshBasicMaterial({ map: shadeTex(), transparent: true, depthWrite: false, opacity: 0 })); this.shade.position.set(0, -2.42, -1.5); this.shade.renderOrder = -1; this.root.add(this.shade);
    const beats = [24.49, 25.0, 25.51, 26.02, 26.53];
    const title: any = { id: "TITLE", sec: "title", s: 24.4, e: 28.25, en: false, zh: "", title: true, u: [...TXT.title].map((c, i) => ({ c, t: beats[i], w: i })) };
    this.lines = [...LINES.slice(0, 7), title, ...LINES.slice(7)];
    const add = (m: THREE.Mesh, a: number, b: number, y: number, s = 1) => { m.visible = false; this.root.add(m); this.overlays.push({ m, a, b, y, s }); };
    add(sign([TXT.subtitle], { style: "neon", size: 92, glow: "#4d8bff" }, 0.62), 27.04, 28.25, -0.75);
    add(sign([TXT.subtitleEn], { style: "neon", size: 54, fg: "#cfe0ff", glow: "#4d8bff" }, 0.3), 27.3, 28.25, -1.25);
    add(sign([TXT.motto], { style: "neon", size: 88, glow: "#4d8bff" }, 0.55), 105.3, 111.2, -1.85, 1);
    add(sign([TXT.credits], { style: "neon", size: 50, fg: "#e8eeff", glow: "#2a5bff" }, 0.26), 106.6, 111.2, -2.42, 1);
  }
  private build(L: Line & { title?: boolean }, idx: number): LV {
    const sty = STY[L.title ? "title" : L.sec] ?? STY.verse1;
    const root = new THREE.Group(); this.root.add(root);
    const isEn = L.en; let size = isEn ? 0.46 : sty.size; const gap = isEn ? 0.3 : 0.03;
    const widths = L.u.map((u) => [...u.c].reduce((a, ch) => a + glyph(ch).adv * (/[，：！…—、。]/.test(ch) ? 0.7 : 1), 0));
    let total = widths.reduce((a, b) => a + b, 0) + gap * (L.u.length - 1);
    const maxW = 10.2; if (total * size > maxW) size = maxW / total;
    const units: UV[] = []; let cx = (-total * size) / 2;
    L.u.forEach((u, i) => {
      const emph = (EMPH[L.id] ?? []).includes(u.w), big = (BIG[L.id] ?? []).includes(u.w);
      const fc = emph ? sty.emph : sty.face;
      const face = new THREE.MeshStandardMaterial({ color: new THREE.Color(fc).multiplyScalar(0.85), emissive: fc, emissiveIntensity: 0.06, roughness: 0.35, metalness: 0.1, transparent: true });
      const side = new THREE.MeshStandardMaterial({ color: emph && L.sec === "chorus" ? 0x9a0f12 : sty.side, emissive: sty.side, emissiveIntensity: 0.25, roughness: 0.5, transparent: true });
      const g = new THREE.Group(); let gx = (-widths[i]) / 2;
      for (const ch of u.c) {
        const sm = /[，：！…—、。]/.test(ch) ? 0.7 : 1; const a = glyph(ch).adv * sm;
        const m = glyphMesh(ch, face, side); if (m) { m.position.x = gx + a / 2; m.scale.setScalar(sm); g.add(m); }
        gx += a;
      }
      g.scale.setScalar(size); g.visible = false; root.add(g);
      const w = widths[i] * size; units.push({ g, face, side, t: u.t, x: cx + w / 2, emph, big, seed: hash(idx * 31 + i * 7) });
      cx += w + gap * size;
    });
    const next = this.lines[idx + 1];
    const out = L.title ? 28.25 : next ? Math.min(Math.max(next.s - 0.04, L.u[L.u.length - 1].t + 0.25), L.e + 0.6) : L.e + 0.9;
    const v: LV = { root, units, s: L.s, out, y: L.title ? 0.45 : isEn ? -2.05 : -2.3, size, center: !!L.title, shake: L.sec === "chorus" };
    if (isEn && L.zh) { v.sub = sign([L.zh], { style: "neon", size: 60, fg: "#fff4e0", glow: "#000000" }, 0.34); v.sub.position.set(0, -2.74, 0); root.add(v.sub); }
    return v;
  }
  update(T: number) {
    let sh = 0;
    this.lines.forEach((L, idx) => {
      const first = L.u[0].t; let v = this.views.get(L.id);
      const live = T >= first - 0.3 && T <= (v ? v.out : L.e + 1) + 0.45;
      if (!live) { if (v) v.root.visible = false; return; }
      if (!v) { v = this.build(L, idx); this.views.set(L.id, v); }
      v.root.visible = true; const ex = clamp((T - v.out) / 0.36); if (!L.title) sh = Math.max(sh, clamp((T - first + 0.2) / 0.3) * (1 - ex));
      if (v.sub) { const a = clamp((T - first + 0.1) / 0.3) * (1 - ex); (v.sub.material as THREE.MeshBasicMaterial).opacity = a; v.sub.visible = a > 0.01; }
      v.units.forEach((u, i) => {
        const a0 = u.t - (u.big ? 0.03 : 0.06); const k = clamp((T - a0) / (u.big ? 0.12 : 0.17));
        if (T < a0) { u.g.visible = false; return; }
        u.g.visible = true; const kk = E.out3(k); const s = u.seed; const gl = hit(T, u.t, 0.22) * (v!.center ? 0.45 : 1);
        let x = lerp(u.x + (s - 0.5) * 1.2, u.x, kk), y = lerp(v!.y + 0.7 + s * 0.5, v!.y, kk), z = lerp(3.0, 0, kk);
        let sc = lerp(1.7, 1, E.back(k)) * (1 + gl * 0.16) * v!.size;
        let rx = lerp((s - 0.5) * 2.4, 0, kk), ry = lerp((0.5 - s) * 2, 0, kk) + Math.sin(T * 1.6 + i) * 0.06 * kk, rz = 0;
        if (u.big) { // 中央重砸 → 归位
          const hold = u.t + 0.24, land = u.t + 0.5; const m = E.io(clamp((T - hold) / (land - hold)));
          const bs = v!.size * 2.7 * (1 + gl * 0.25) * lerp(1.6, 1, E.back(k));
          x = lerp((i - (v!.units.length - 1) / 2) * 0.0 + (u.x - v!.units[0].x) * 2.2 - (v!.units.filter((q) => q.big).length - 1) * v!.size * 1.1, u.x, m) * 1;
          y = lerp(0.35, v!.y, m); z = lerp(1.2, 0, m); sc = lerp(bs, v!.size * (1 + gl * 0.16), m); rx = lerp(rx, 0, m); rz = (1 - m) * (s - 0.5) * 0.3;
        }
        if (v!.shake) { const sh = hit(T, u.t, 0.12) * 0.06; x += Math.sin(T * 91 + i) * sh; y += Math.cos(T * 77 + i) * sh; }
        if (ex > 0) { y += ex * ex * (1 + s * 1.5); z -= ex * 2.5; rx += ex * (s - 0.5) * 3; ry += ex * (0.5 - s) * 2; }
        u.g.position.set(x, y, z); u.g.rotation.set(rx, ry, rz); u.g.scale.setScalar(sc);
        const op = clamp(k * 3) * (1 - ex); u.face.opacity = op; u.side.opacity = op;
        u.face.emissiveIntensity = 0.06 + gl * 1.1 + (u.emph ? 0.12 : 0); u.side.emissiveIntensity = 0.12 + gl * 0.5;
      });
    });
    for (const o of this.overlays) {
      const a = clamp((T - o.a) / 0.35) * (1 - clamp((T - o.b + 0.4) / 0.4)); o.m.visible = a > 0.01; if (o.a > 100) sh = Math.max(sh, a);
      if (!o.m.visible) continue; const k = E.back(clamp((T - o.a) / 0.4));
      o.m.position.set(0, o.y + (1 - k) * -0.4, 0); o.m.scale.setScalar(o.s * (0.7 + 0.3 * k)); (o.m.material as THREE.MeshBasicMaterial).opacity = a;
    }
    (this.shade.material as THREE.MeshBasicMaterial).opacity = sh * 0.85;
  }
}
