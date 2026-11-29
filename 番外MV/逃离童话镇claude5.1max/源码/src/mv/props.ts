import * as THREE from 'three';
import { FONT, PI, TAU, ball, box, canvasTex, card, clamp, cone, cyl, disc, faceted, flat, lerp, many, mesh, put, rnd, seg, slab, sprite, toon, toonMap, torus, txt, timeU, rgb } from './core';

export const PAL = {
  paper: 0xf6e9cf, paperDark: 0xd9c4a0, ink: 0x1a1020, wood: 0x6b4630, woodL: 0x9a6a44, leather: 0x7a1e2a, gold: 0xf1c453, goldL: 0xffe08a,
  red: 0xe23a48, redD: 0x8c1222, grass: 0x6fc26a, grassD: 0x3e8a4e, pine: 0x2d6b4f, pineD: 0x1f4f3c, trunk: 0x5a3a26, stone: 0x8a8ea0, stoneD: 0x5a5e70,
  white: 0xffffff, cream: 0xfff6e0, sea: 0x1f6fb5, seaD: 0x0d3a6e, foam: 0xd8f4ff, purple: 0x6a3aa8, purpleD: 0x2a1048, magenta: 0xe0348a, teal: 0x2bb6c9,
  wolf: 0x3a3340, wolfD: 0x241f2c, wolfL: 0x59506a, blood: 0x7a0a1a, flesh: 0xa8283a, silver: 0xd8dde8, iron: 0x3a3a44, navy: 0x1d2a5a, skin: 0xf4d2b8,
};

/* ───────────── 地面 / 背景 ───────────── */
export const ground = (r: number, color: number, y = 0) => disc(r, color, y, 48);
export function hills(parent: THREE.Object3D, color: number, n = 7, R = 60, scale = 1) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rnd(i) * 0.4, d = R + rnd(i * 3) * 20;
    const h = mesh(new THREE.SphereGeometry(12 + rnd(i * 5) * 10, 10, 6), toon(color), 0);
    h.scale.set(1.6 * scale, 0.5 * scale, 1 * scale);
    h.position.set(Math.cos(a) * d, -3, Math.sin(a) * d);
    parent.add(h);
  }
}
export function cloud(scale = 1, color = 0xffffff): THREE.Group {
  const g = new THREE.Group();
  const puffs: [number, number, number, number][] = [[0, 0, 0, 1.1], [1.1, -0.1, 0.1, 0.85], [-1.05, -0.15, -0.1, 0.8], [0.4, 0.5, 0.2, 0.75], [-0.4, 0.45, -0.2, 0.65], [1.9, -0.3, 0, 0.55], [-1.8, -0.35, 0, 0.5]];
  for (const [x, y, z, r] of puffs) put(g, ball(r, color, true, 0.025), x, y, z);
  g.scale.setScalar(scale);
  return g;
}

/* ───────────── 树木与植被 ───────────── */
export function pine(h: number, color = PAL.pine, dark = PAL.pineD): THREE.Group {
  const g = new THREE.Group();
  put(g, cyl(0.1 * h / 4, 0.14 * h / 4, h * 0.3, PAL.trunk, 7));
  const tiers = 3;
  for (let i = 0; i < tiers; i++) {
    const y = h * (0.22 + i * 0.22), r = (h * 0.26) * (1 - i * 0.22), hh = h * 0.36;
    put(g, cone(r, hh, i % 2 ? dark : color, 7), 0, y, 0, rnd(i) * 1.5);
  }
  return g;
}
export function roundTree(h: number, color = PAL.grass, seed = 0): THREE.Group {
  const g = new THREE.Group();
  put(g, cyl(0.07 * h, 0.1 * h, h * 0.45, PAL.trunk, 7));
  put(g, ball(h * 0.32, color, true), 0, h * 0.62, 0, 0);
  put(g, ball(h * 0.22, color, true), h * 0.2, h * 0.5 + rnd(seed) * 0.1 * h, 0.05 * h);
  put(g, ball(h * 0.2, color, true), -h * 0.2, h * 0.52, -0.05 * h);
  return g;
}
/** 纸片树：立体书里「立起来」的剪纸（正面画树影，边缘留白像剪纸） */
const paperTreeCache = new Map<string, THREE.Texture>();
export function paperTree(h: number, color: string, kind: 'pine' | 'round' = 'pine'): THREE.Mesh {
  const key = `${color}:${kind}`;
  let tex = paperTreeCache.get(key);
  if (!tex) {
    tex = canvasTex(128, 192, c => {
      const draw = (inset: number, col: string) => {
        c.fillStyle = col; c.beginPath();
        if (kind === 'pine') {
          c.moveTo(64, 6 + inset); c.lineTo(100 - inset, 70); c.lineTo(84 - inset, 70); c.lineTo(112 - inset, 120); c.lineTo(92 - inset, 120); c.lineTo(120 - inset * 1.4, 160 - inset);
          c.lineTo(72, 160 - inset); c.lineTo(72, 190 - inset); c.lineTo(56, 190 - inset); c.lineTo(56, 160 - inset); c.lineTo(8 + inset * 1.4, 160 - inset); c.lineTo(36 + inset, 120); c.lineTo(16 + inset, 120); c.lineTo(44 + inset, 70); c.lineTo(28 + inset, 70); c.closePath();
        } else {
          c.arc(64, 70, 54 - inset, 0, TAU); c.moveTo(72, 100); c.rect(54 + inset, 100, 20 - inset * 2, 90 - inset);
        }
        c.fill();
      };
      draw(0, '#1a1020'); draw(5, '#fff6e0'); draw(10, color);
    });
    paperTreeCache.set(key, tex);
  }
  const m = card(h * 0.66, h, new THREE.MeshToonMaterial({ map: tex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }));
  m.geometry = m.geometry.clone(); m.geometry.translate(0, 0, 0);
  return m;
}
export function mushroom(r: number, cap = PAL.red): THREE.Group {
  const g = new THREE.Group();
  put(g, cyl(r * 0.4, r * 0.5, r * 1.1, PAL.cream, 8));
  const c = put(g, ball(r, cap, false), 0, r * 1.0, 0); c.scale.y = 0.6;
  for (let i = 0; i < 4; i++) put(g, ball(r * 0.16, PAL.white, false, 0), Math.cos(i * 1.7) * r * 0.55, r * 1.2 + rnd(i) * r * 0.2, Math.sin(i * 1.7) * r * 0.55);
  return g;
}
export function grass(n: number, R: number, color = PAL.grassD, seed = 0): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const a = rnd(i + seed) * TAU, d = Math.sqrt(rnd(i * 3 + seed)) * R;
    const b = cone(0.08, 0.3 + rnd(i * 7) * 0.3, color, 3, 0.012);
    b.position.set(Math.cos(a) * d, 0, Math.sin(a) * d); b.rotation.z = (rnd(i * 11) - 0.5) * 0.5; g.add(b);
  }
  return g;
}
export function rock(r: number, color = PAL.stone): THREE.Mesh { const m = ball(r, color, true); m.scale.set(1.3, 0.7, 1); return m; }
export function signpost(labels: string[]): THREE.Group {
  const g = new THREE.Group();
  put(g, cyl(0.06, 0.08, 2.1, PAL.wood, 6));
  labels.forEach((s, i) => {
    const arm = put(g, new THREE.Group(), 0, 1.85 - i * 0.36, 0, i % 2 ? 0.5 : -0.6);
    const b = put(arm, box(1.1, 0.26, 0.06, PAL.paper, 0.02), i % 2 ? 0.45 : -0.45, -0.13, 0);
    const t = txt(s, 0.17, { font: FONT.cute, color: '#4a2a1a' }); t.position.set(0, 0.13, 0.04); b.add(t);
  });
  return g;
}

/* ───────────── 大童话书 / 书桌 / 蜡烛 ───────────── */
export interface Book { g: THREE.Group; cover: THREE.Group; pages: THREE.Mesh; frontTitle: THREE.Mesh; w: number; d: number }
/** 合上的大书：w 宽 d 深 h 厚；封面绕书脊（x = -w/2）打开 */
export function bigBook(w = 7, d = 9, h = 0.7, coverColor = PAL.leather, title = '童 话', titleColor = '#f1c453'): Book {
  const g = new THREE.Group();
  const back = put(g, box(w, 0.12, d, coverColor, 0.03), 0, 0, 0);
  const pages = put(g, box(w - 0.3, h, d - 0.3, PAL.paper, 0.02), 0.1, 0.12, 0);
  // 书页侧面的纹路
  for (let i = 0; i < 5; i++) put(g, box(w - 0.3, 0.012, d - 0.28, PAL.paperDark, 0), 0.1, 0.12 + (i + 0.5) * h / 5, 0);
  const cover = put(g, new THREE.Group(), -w / 2, 0.14 + h, 0);
  const cv = put(cover, box(w, 0.12, d, coverColor, 0.03), w / 2, 0, 0);
  put(cover, box(w - 0.9, 0.02, d - 0.9, 0x000000, 0), w / 2, 0.12, 0).visible = false;
  const frame = put(cover, new THREE.Group(), w / 2, 0.125, 0);
  const gm = toon(PAL.gold);
  put(frame, new THREE.Mesh(new THREE.BoxGeometry(w - 1.0, 0.03, 0.08), gm), 0, 0, -(d / 2 - 0.55));
  put(frame, new THREE.Mesh(new THREE.BoxGeometry(w - 1.0, 0.03, 0.08), gm), 0, 0, d / 2 - 0.55);
  put(frame, new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, d - 1.0), gm), -(w / 2 - 0.55), 0, 0);
  put(frame, new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, d - 1.0), gm), w / 2 - 0.55, 0, 0);
  const frontTitle = txt(title, 0.9, { font: FONT.brush, color: titleColor, vertical: true, shadow: false });
  frontTitle.rotation.x = -PI / 2; frontTitle.position.set(w / 2, 0.15, 0); cover.add(frontTitle);
  // 书脊
  put(g, box(0.32, h + 0.26, d, coverColor, 0.03), -w / 2 - 0.1, 0, 0);
  void back; void cv;
  return { g, cover, pages, frontTitle, w, d };
}
export function desk(w = 16, d = 10): THREE.Group {
  const g = new THREE.Group();
  put(g, box(w, 0.5, d, PAL.wood, 0.03), 0, -0.5, 0);
  put(g, box(w - 0.6, 0.06, d - 0.6, PAL.woodL, 0), 0, 0, 0).position.y = -0.02;
  return g;
}
export function candle(h = 1.2): { g: THREE.Group; flame: THREE.Sprite; light: THREE.PointLight } {
  const g = new THREE.Group();
  put(g, cyl(0.42, 0.5, 0.14, PAL.gold, 12));
  put(g, cyl(0.22, 0.25, h, PAL.cream, 10), 0, 0.14, 0);
  put(g, cyl(0.02, 0.02, 0.12, 0x222222, 5), 0, 0.14 + h, 0);
  const flame = put(g, sprite('glow', 1.2, 0xffb347, true), 0, h + 0.5, 0);
  const light = new THREE.PointLight(0xffa040, 3, 12, 1.4); light.position.set(0, h + 0.6, 0); g.add(light);
  return { g, flame, light };
}
export function bookshelf(w = 12, h = 9, rows = 4): THREE.Group {
  const g = new THREE.Group();
  put(g, box(w, h, 0.6, PAL.wood, 0.03));
  const cols = [0x7a1e2a, 0x1d2a5a, 0x2d6b4f, 0x9a6a44, 0x6a3aa8, 0xa8283a, 0xb08a3a, 0x3a5a8a];
  for (let r = 0; r < rows; r++) {
    put(g, box(w, 0.12, 0.9, PAL.woodL, 0.02), 0, (r + 1) * (h / rows) - 0.12, 0.15);
    let x = -w / 2 + 0.3;
    for (let i = 0; x < w / 2 - 0.5; i++) {
      const bw = 0.32 + rnd(i * 3 + r) * 0.28, bh = h / rows * (0.55 + rnd(i + r * 7) * 0.3);
      put(g, box(bw, bh, 0.7, cols[(i + r * 3) % cols.length], 0.02), x + bw / 2, r * (h / rows), 0.2);
      x += bw + 0.06;
    }
  }
  return g;
}

/* ───────────── 纸板王子（无脸） ───────────── */
let princeTex: THREE.Texture | null = null;
export function princeCutout(h = 2.1): THREE.Group {
  if (!princeTex) princeTex = canvasTex(160, 320, c => {
    const outline = (f: () => void) => { c.save(); c.lineJoin = 'round'; c.strokeStyle = '#1a1020'; c.lineWidth = 10; f(); c.stroke(); c.strokeStyle = '#fff6e0'; c.lineWidth = 6; f(); c.stroke(); c.restore(); };
    const bodyPath = () => { c.beginPath(); c.moveTo(80, 70); c.lineTo(132, 112); c.lineTo(124, 200); c.lineTo(106, 200); c.lineTo(108, 300); c.lineTo(52, 300); c.lineTo(54, 200); c.lineTo(36, 200); c.lineTo(28, 112); c.closePath(); };
    outline(bodyPath); c.fillStyle = '#1d2a5a'; bodyPath(); c.fill();
    c.fillStyle = '#e23a48'; c.beginPath(); c.moveTo(60, 96); c.lineTo(118, 170); c.lineTo(108, 182); c.lineTo(50, 108); c.closePath(); c.fill();
    c.fillStyle = '#f1c453'; for (const y of [120, 150]) { c.beginPath(); c.arc(80, y, 6, 0, TAU); c.fill(); }
    c.fillStyle = '#e8e8f0'; c.fillRect(66, 200, 28, 100);
    const headPath = () => { c.beginPath(); c.ellipse(80, 50, 30, 34, 0, 0, TAU); };
    outline(headPath); c.fillStyle = '#f4d2b8'; headPath(); c.fill();
    c.fillStyle = '#7a4a2a'; c.beginPath(); c.ellipse(80, 28, 32, 16, 0, PI, TAU); c.fill();
    c.fillStyle = '#f1c453'; c.beginPath(); c.moveTo(50, 22); c.lineTo(58, 2); c.lineTo(68, 16); c.lineTo(80, 0); c.lineTo(92, 16); c.lineTo(102, 2); c.lineTo(110, 22); c.closePath(); c.fill();
    c.fillStyle = '#e8e8f0'; c.save(); c.translate(136, 150); c.rotate(-0.3); c.fillRect(-4, -70, 8, 90); c.fillStyle = '#f1c453'; c.fillRect(-14, 16, 28, 8); c.restore();
  });
  const g = new THREE.Group();
  const m = card(h * 0.5, h, new THREE.MeshToonMaterial({ map: princeTex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }));
  m.renderOrder = 2; g.add(m);
  const brace = put(g, box(0.08, h * 0.5, 0.08, PAL.paperDark, 0.015), 0, 0, -0.25); brace.rotation.x = 0.45;
  put(g, box(h * 0.42, 0.08, 0.5, PAL.paperDark, 0.02), 0, 0, -0.1);
  g.userData.card = m;
  return g;
}

/* ───────────── 大灰狼（低多边形卡通，可张嘴） ───────────── */
export interface Wolf { g: THREE.Group; jaw: THREE.Group; head: THREE.Group; eyes: THREE.Sprite[]; belly: THREE.Mesh; set(open: number, t: number): void }
export function wolf3D(s = 1): Wolf {
  const g = new THREE.Group();
  const body = put(g, new THREE.Group(), 0, 1.15, 0);
  const belly = put(body, ball(0.78, PAL.wolfL, true), 0.1, 0, 0); belly.scale.set(1.5, 0.95, 1);
  put(body, ball(0.62, PAL.wolfL, true), -0.95, 0.2, 0).scale.set(1.0, 0.9, 0.9);
  // 腿
  for (const [x, z] of [[-0.75, 0.32], [-0.75, -0.32], [0.9, 0.32], [0.9, -0.32]]) { put(g, cyl(0.13, 0.16, 1.0, PAL.wolfD, 7), x, 0.1, z); put(g, box(0.36, 0.14, 0.3, PAL.wolfD, 0.02), x, 0, z); }
  // 尾
  const tail = put(body, cone(0.3, 1.5, PAL.wolfD, 7), 1.2, 0.2, 0); tail.rotation.z = -2.2;
  // 头
  const head = put(body, new THREE.Group(), -1.55, 0.55, 0);
  put(head, box(0.95, 0.85, 0.9, PAL.wolf, 0.035), 0, -0.4, 0);
  put(head, box(0.9, 0.36, 0.55, PAL.wolfL, 0.03), -0.75, -0.1, 0); // 上颚
  put(head, ball(0.14, 0x111016, true, 0.01), -1.2, 0.18, 0); // 鼻
  for (const z of [-0.28, 0.28]) { const e = put(head, cone(0.16, 0.45, PAL.wolfD, 4), 0.1, 0.42, z); e.rotation.x = z > 0 ? 0.2 : -0.2; }
  const eyes = [-0.3, 0.3].map(z => put(head, sprite('firefly', 0.42, 0xffd43b, true), -0.4, 0.08, z));
  for (const z of [-0.3, 0.3]) put(head, box(0.22, 0.1, 0.12, 0x100c14, 0), -0.42, 0.22, z).rotation.z = z > 0 ? 0.35 : -0.35;
  // 上牙
  for (let i = 0; i < 4; i++) { const t = put(head, cone(0.045, 0.16, PAL.cream, 4, 0.008), -0.5 - i * 0.2, -0.28, 0.28); t.rotation.x = PI; put(head, cone(0.045, 0.16, PAL.cream, 4, 0.008), -0.5 - i * 0.2, -0.28, -0.28).rotation.x = PI; }
  // 下颚（可开合）
  const jaw = put(head, new THREE.Group(), -0.3, -0.42, 0);
  put(jaw, box(0.9, 0.3, 0.5, PAL.wolfL, 0.03), -0.45, -0.3, 0);
  put(jaw, box(0.8, 0.1, 0.4, 0x7a0a1a, 0), -0.45, 0.0, 0);
  for (let i = 0; i < 4; i++) { put(jaw, cone(0.04, 0.15, PAL.cream, 4, 0.008), -0.2 - i * 0.2, 0.0, 0.22); put(jaw, cone(0.04, 0.15, PAL.cream, 4, 0.008), -0.2 - i * 0.2, 0.0, -0.22); }
  g.scale.setScalar(s);
  return {
    g, jaw, head, eyes, belly,
    set(open: number, t: number) {
      jaw.rotation.z = -open * 0.9;
      head.rotation.z = open * 0.25;
      body.position.y = 1.15 + Math.sin(t * 2.2) * 0.03;
      tail.rotation.z = -2.2 + Math.sin(t * 3) * 0.2;
      eyes.forEach(e => { e.material.opacity = 0.75 + 0.25 * Math.sin(t * 7 + 1); });
    },
  };
}

/* ───────────── 狼腹（肋骨隧道） ───────────── */
export function bellyTunnel(n = 7, gap = 2.2): THREE.Group {
  const g = new THREE.Group();
  put(g, slab(30, 60, 0x2a0408), 0, 0, 0);
  for (let i = 0; i < n; i++) {
    const z = -i * gap, r = 3.4 + Math.sin(i * 1.3) * 0.3;
    const rib = mesh(new THREE.TorusGeometry(r, 0.26, 8, 24, PI), toon(PAL.flesh), 0.03); rib.position.set(0, 0.3, z); g.add(rib);
    const rib2 = mesh(new THREE.TorusGeometry(r + 0.7, 0.3, 8, 24, PI), toon(PAL.blood), 0.03); rib2.position.set(0, 0.2, z - gap / 2); g.add(rib2);
  }
  const wallL = put(g, box(0.5, 9, n * gap + 6, 0x3a0810, 0), -5.2, -0.5, -(n * gap) / 2 + 2); const wallR = wallL.clone(); wallR.position.x = 5.2; g.add(wallR);
  put(g, box(14, 0.5, n * gap + 6, 0x3a0810, 0), 0, 7.2, -(n * gap) / 2 + 2);
  return g;
}

/* ───────────── 剧本卷轴 ───────────── */
export interface Scroll { g: THREE.Group; set(open: number): void }
export function scroll3D(title: string, lines: string[], w = 5.2, h = 2.6): Scroll {
  const g = new THREE.Group();
  const sheet = put(g, new THREE.Group());
  const paper = put(sheet, new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshToonMaterial({ color: PAL.paper, side: THREE.DoubleSide })), 0, 0, 0);
  const back = put(sheet, new THREE.Mesh(new THREE.PlaneGeometry(w, h), flat(PAL.ink)), 0, 0, -0.012);
  const tt = txt(title, 0.46, { font: FONT.hei, color: '#8c1222', shadow: false }); tt.position.set(-w / 2 + tt.userData.w / 2 + 0.25, h / 2 - 0.42, 0.01); sheet.add(tt);
  lines.forEach((s, i) => { const t = txt(s, 0.3, { font: FONT.serif, color: '#3a2a22', shadow: false }); t.position.set(-w / 2 + t.userData.w / 2 + 0.3, h / 2 - 1.05 - i * 0.48, 0.01); sheet.add(t); });
  const seal = txt('印', 0.34, { font: FONT.brush, color: '#c92a39', stroke: '#c92a39', sw: 0.02, shadow: false }); seal.position.set(w / 2 - 0.55, -h / 2 + 0.45, 0.012); sheet.add(seal);
  const rollL = put(g, cyl(0.2, 0.2, h + 0.4, PAL.woodL, 10), -w / 2, -h / 2 - 0.2, 0); const rollR = put(g, cyl(0.2, 0.2, h + 0.4, PAL.woodL, 10), w / 2, -h / 2 - 0.2, 0);
  void paper; void back;
  return { g, set(open: number) { const o = clamp(open); sheet.scale.x = Math.max(0.001, o); rollL.position.x = -w / 2 * o; rollR.position.x = w / 2 * o; g.visible = o > 0.002; } };
}

/* ───────────── 绣字牌（外婆的叮咛） ───────────── */
export function sampler(text: string, w = 2.2, h = 1.2, frameColor = PAL.woodL): THREE.Group {
  const g = new THREE.Group();
  put(g, box(w, h, 0.1, frameColor, 0.03), 0, -h / 2, 0);
  put(g, box(w - 0.3, h - 0.3, 0.04, PAL.cream, 0), 0, -h / 2 + 0.15, 0.06);
  const t = txt(text, h * 0.46, { font: FONT.cute, color: '#8c1222', shadow: false }); t.position.set(0, 0, 0.11); g.add(t);
  for (let i = 0; i < 2; i++) for (const sx of [-1, 1]) put(g, ball(0.05, PAL.red, false, 0), sx * (w / 2 - 0.3), -h / 2 + (i ? 0.3 : h - 0.3), 0.1);
  return g;
}

/* ───────────── 小屋内景 ───────────── */
export function cottage(): THREE.Group {
  const g = new THREE.Group();
  put(g, slab(16, 16, 0x8a5a3a), 0, 0, 0);
  for (let i = 0; i < 9; i++) put(g, box(16, 0.02, 0.06, 0x6a4028, 0), 0, 0.005, -7 + i * 1.75);
  put(g, box(16, 7, 0.4, 0xd8b890, 0.03), 0, 0, -5);
  put(g, box(0.4, 7, 12, 0xcfae84, 0.03), -8, 0, 1);
  // 窗（夜色 + 月）
  const win = put(g, new THREE.Group(), 2.8, 2.4, -4.78);
  put(win, box(2.6, 2.4, 0.2, PAL.wood, 0.02), 0, 0, 0);
  put(win, new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.0), flat(0x1a2a5a)), 0, 1.0, 0.12);
  put(win, new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.0, 0.05), toon(PAL.wood)), 0, 1.0, 0.14);
  put(win, new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 0.05), toon(PAL.wood)), 0, 1.0, 0.14);
  put(win, sprite('glow', 0.9, 0xfff2b0, true), 0.5, 1.4, 0.2);
  // 摇椅
  const chair = put(g, new THREE.Group(), -2.2, 0, -2.6, 0.5);
  put(chair, box(1.4, 0.12, 1.2, PAL.woodL, 0.02), 0, 0.55, 0);
  put(chair, box(1.4, 1.4, 0.12, PAL.woodL, 0.02), 0, 0.6, -0.55);
  for (const x of [-0.6, 0.6]) { const r = put(chair, torus(0.9, 0.05, PAL.wood, 6, 20, PI), x, 0.9, 0); r.rotation.y = PI / 2; r.rotation.x = PI; }
  // 桌子 + 油灯
  const table = put(g, new THREE.Group(), 0.4, 0, -3.2);
  put(table, cyl(0.9, 0.9, 0.08, PAL.woodL, 14), 0, 0.9, 0); put(table, cyl(0.1, 0.14, 0.9, PAL.wood, 8));
  put(table, cyl(0.16, 0.2, 0.3, PAL.gold, 10), 0, 0.98, 0); put(table, cyl(0.22, 0.14, 0.5, 0xfff0c0, 10, 0.01), 0, 1.28, 0);
  put(table, sprite('glow', 1.6, 0xffb347, true), 0, 1.55, 0);
  const lamp = new THREE.PointLight(0xffa050, 2.5, 10, 1.5); lamp.position.set(0.4, 1.9, -3.0); g.add(lamp);
  // 地毯
  put(g, disc(2.4, 0x9a2a3a, 0.012), 0.2, 0, 0.8).scale.z = 0.7;
  put(g, disc(1.9, 0xc9553a, 0.016), 0.2, 0, 0.8).scale.z = 0.7;
  // 门（右侧）
  put(g, box(1.6, 3.2, 0.2, PAL.wood, 0.03), 6.2, 0, -4.85);
  put(g, ball(0.08, PAL.gold, false, 0), 5.7, 1.5, -4.7);
  return g;
}

/* ───────────── 海 / 月 / 船 ───────────── */
export function seaMat(base = PAL.sea, deep = PAL.seaD, moonDir = 0.0): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide, fog: true, transparent: false,
    uniforms: { uTime: timeU, uBase: { value: rgb(base) }, uDeep: { value: rgb(deep) }, uMoon: { value: moonDir }, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 } },
    vertexShader: `varying vec2 vUv; varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xyz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `uniform float uTime; uniform vec3 uBase; uniform vec3 uDeep; uniform float uMoon; varying vec2 vUv; varying vec3 vW;
#include <fog_pars_fragment>
void main(){
  float w1 = sin(vW.z * 0.9 + uTime * 1.3 + sin(vW.x * 0.5) * 1.5);
  float w2 = sin(vW.x * 0.7 - uTime * 0.9 + vW.z * 0.3);
  float band = step(0.88, fract(vW.z * 0.35 - uTime * 0.25 + w2 * 0.12));
  float band2 = step(0.93, fract(vW.z * 0.9 + uTime * 0.18 + w1 * 0.08));
  vec3 col = mix(uDeep, uBase, 0.5 + 0.5 * w1 * 0.4);
  col += vec3(0.85, 0.92, 1.0) * (band * 0.28 + band2 * 0.18);
  float moon = exp(-abs(vW.x - uMoon) * 0.35) * smoothstep(-40.0, -4.0, -vW.z) * 0.5;
  col += vec3(1.0, 0.95, 0.8) * moon * (0.5 + 0.5 * step(0.5, fract(vW.z * 0.6 - uTime * 0.4)));
  gl_FragColor = vec4(col, 1.0);
#include <fog_fragment>
}`,
  });
}
export function sea(size = 200, base?: number, deep?: number, moonDir = 0): THREE.Mesh {
  const g = new THREE.PlaneGeometry(size, size, 1, 1); g.rotateX(-PI / 2);
  const m = new THREE.Mesh(g, seaMat(base, deep, moonDir)); m.renderOrder = -1; return m;
}
export function moon(r = 4, color = 0xfff4cc): THREE.Group {
  const g = new THREE.Group();
  put(g, new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ color, fog: false })));
  put(g, sprite('glow', r * 5, color, true, 0.55), 0, 0, -0.5);
  return g;
}
export function shipSilhouette(s = 1): THREE.Group {
  const g = new THREE.Group();
  const col = 0x0b0a16;
  const hull = put(g, box(4, 0.9, 0.3, col, 0), 0, 0, 0);
  put(g, cyl(0.06, 0.06, 3.6, col, 5, 0), 0.2, 0.9, 0); put(g, cyl(0.06, 0.06, 2.6, col, 5, 0), -1.4, 0.9, 0);
  const sail = (w: number, h: number, x: number, y: number) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(w, 0); sh.lineTo(w * 0.8, h); sh.lineTo(w * 0.1, h); sh.closePath(); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), flat(col)); m.position.set(x, y, 0); g.add(m); };
  sail(1.8, 1.8, -0.7, 1.6); sail(1.4, 1.3, -2.1, 1.4);
  void hull; g.scale.setScalar(s);
  return g;
}

/* ───────────── 女巫洞窟 ───────────── */
export function grotto(): THREE.Group {
  const g = new THREE.Group();
  put(g, slab(40, 40, 0x1e0a34), 0, 0, 0);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU, d = 9 + rnd(i * 3) * 4;
    put(g, cone(1.0 + rnd(i) * 1.2, 4 + rnd(i * 5) * 5, i % 2 ? PAL.purpleD : 0x3a1860, 6), Math.cos(a) * d, 0, Math.sin(a) * d);
    const st = put(g, cone(0.7 + rnd(i * 7) * 0.8, 3 + rnd(i * 9) * 3, 0x2a1048, 6), Math.cos(a + 0.2) * (d - 1), 9, Math.sin(a + 0.2) * (d - 1)); st.rotation.x = PI;
  }
  for (let i = 0; i < 9; i++) {
    const a = rnd(i + 20) * TAU, d = 4 + rnd(i * 3 + 20) * 5;
    const c = put(g, mesh(faceted(new THREE.OctahedronGeometry(0.35 + rnd(i) * 0.3, 0)), flat(i % 2 ? 0xd07aff : 0x7ae8ff, 0.9), 0), Math.cos(a) * d, 0.3, Math.sin(a) * d);
    c.scale.y = 2.2;
    put(g, sprite('glow', 2.2, i % 2 ? 0xd07aff : 0x7ae8ff, true, 0.5), Math.cos(a) * d, 0.8, Math.sin(a) * d);
  }
  return g;
}
export function cauldron(): { g: THREE.Group; liquid: THREE.Mesh } {
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) put(g, cyl(0.08, 0.1, 0.45, PAL.iron, 6), Math.cos(i * 2.1) * 0.7, 0, Math.sin(i * 2.1) * 0.7);
  const pot = put(g, ball(1.0, 0x24242e, false), 0, 1.05, 0); pot.scale.y = 0.85;
  put(g, torus(0.86, 0.1, 0x3a3a48, 8, 24), 0, 1.72, 0).rotation.x = PI / 2;
  const liquid = put(g, disc(0.8, 0x7fff6a, 1.7), 0, 0, 0);
  (liquid.material as THREE.Material) = flat(0x7fff6a);
  put(g, sprite('glow', 3.2, 0x7fff6a, true, 0.6), 0, 2.2, 0);
  const pl = new THREE.PointLight(0x7fff6a, 2.2, 8, 1.6); pl.position.set(0, 2.4, 0); g.add(pl);
  return { g, liquid };
}
export function bottleShelf(n = 5): THREE.Group {
  const g = new THREE.Group();
  put(g, box(n * 0.7 + 0.4, 0.1, 0.8, PAL.wood, 0.02), 0, 0, 0);
  const cols = [0x7ae8ff, 0xff7ac8, 0x7fff6a, 0xffd166, 0xd07aff, 0xff8a5a];
  for (let i = 0; i < n; i++) {
    const x = -((n - 1) / 2) * 0.7 + i * 0.7;
    put(g, cyl(0.16, 0.2, 0.5, cols[i % cols.length], 8, 0.02), x, 0.1, 0);
    put(g, cyl(0.07, 0.07, 0.25, 0xd8dde8, 8, 0.015), x, 0.6, 0);
    put(g, cyl(0.08, 0.08, 0.1, PAL.woodL, 6, 0.01), x, 0.85, 0);
  }
  return g;
}
/** 装歌喉的玻璃瓶（里面有光） */
export function voiceBottle(): { g: THREE.Group; glow: THREE.Sprite } {
  const g = new THREE.Group();
  put(g, mesh(new THREE.CylinderGeometry(0.42, 0.5, 1.1, 10).translate(0, 0.55, 0), flat(0xbfe8ff, 0.45), 0.02));
  put(g, cyl(0.16, 0.16, 0.4, 0xbfe8ff, 8, 0.015), 0, 1.1, 0);
  put(g, cyl(0.18, 0.18, 0.16, PAL.woodL, 6, 0.01), 0, 1.5, 0);
  const glow = put(g, sprite('note', 0.6, 0xfff0a0, true), 0, 0.55, 0);
  put(g, sprite('glow', 1.8, 0xfff0a0, true, 0.6), 0, 0.55, 0);
  return { g, glow };
}

/* ───────────── 刀尖舞池 ───────────── */
export function bladeFloor(n = 9, step = 1.1): THREE.Group {
  const g = new THREE.Group();
  const tex = canvasTex(256, 256, c => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? '#2a0c18' : '#4a1a2e'; c.fillRect(x * 32, y * 32, 32, 32); } });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 6); tex.magFilter = THREE.NearestFilter;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), toonMap(tex)); fl.rotation.x = -PI / 2; g.add(fl);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i - (n - 1) / 2) * step, z = (j - (n - 1) / 2) * step;
    const b = cone(0.17, 1.0 + rnd(i * 9 + j) * 0.25, PAL.silver, 4, 0.02); b.scale.z = 0.35; b.rotation.y = rnd(i + j * 3) * 1.2;
    b.position.set(x, 0, z); g.add(b);
    put(g, cyl(0.08, 0.1, 0.12, PAL.iron, 6, 0.01), x, 0, z);
  }
  return g;
}
export function chandelier(): THREE.Group {
  const g = new THREE.Group();
  put(g, cyl(0.03, 0.03, 4, PAL.gold, 5, 0), 0, 0, 0);
  put(g, torus(1.4, 0.08, PAL.gold, 8, 24), 0, 0, 0).rotation.x = PI / 2;
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; put(g, cyl(0.06, 0.06, 0.4, PAL.cream, 6, 0.01), Math.cos(a) * 1.4, 0, Math.sin(a) * 1.4); put(g, sprite('glow', 0.9, 0xffc870, true), Math.cos(a) * 1.4, 0.55, Math.sin(a) * 1.4); }
  return g;
}

/* ───────────── 高塔 / 棺椁卧室 / 纺车 / 蛛网 ───────────── */
export function tower(h = 14, r = 2.2): THREE.Group {
  const g = new THREE.Group();
  const tex = canvasTex(128, 128, c => { c.fillStyle = '#8a8ea0'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#6a6e82'; for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) c.fillRect(x * 32 + (y % 2) * 16 + 1, y * 16 + 1, 30, 14); });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, h / 2.5); tex.magFilter = THREE.NearestFilter;
  const body = mesh(new THREE.CylinderGeometry(r, r * 1.08, h, 16).translate(0, h / 2, 0), toonMap(tex), 0.05); g.add(body);
  put(g, cyl(r * 1.25, r * 1.25, 0.5, PAL.stoneD, 16), 0, h, 0);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; put(g, box(0.5, 0.5, 0.5, PAL.stoneD, 0.02), Math.cos(a) * r * 1.1, h + 0.5, Math.sin(a) * r * 1.1, -a); }
  put(g, cone(r * 1.35, h * 0.32, PAL.leather, 10), 0, h + 0.5, 0);
  put(g, ball(0.18, PAL.gold, false, 0.01), 0, h + 0.5 + h * 0.32, 0);
  // 窗
  const win = put(g, new THREE.Group(), 0, h * 0.78, r * 1.0);
  put(win, box(0.9, 1.3, 0.2, 0x100c18, 0), 0, 0, 0);
  put(win, sprite('glow', 2.6, 0xffc870, true, 0.8), 0, 0.7, 0.3);
  // 荆棘藤
  for (let k = 0; k < 3; k++) {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) { const a = i * 0.55 + k * 2.1, y = (i / 24) * h * 0.7; pts.push(new THREE.Vector3(Math.cos(a) * (r + 0.25), y, Math.sin(a) * (r + 0.25))); }
    const curve = new THREE.CatmullRomCurve3(pts);
    const vine = mesh(new THREE.TubeGeometry(curve, 80, 0.09, 6, false), toon(0x2a4a2a), 0.02); g.add(vine);
    for (let i = 0; i < 18; i++) { const p = curve.getPointAt(i / 18), n = p.clone().setY(0).normalize(); const th = cone(0.06, 0.3, 0x1a2e1a, 4, 0.008); th.position.copy(p).add(n.multiplyScalar(0.1)); th.lookAt(p.clone().add(n)); th.rotateX(PI / 2); g.add(th); }
  }
  return g;
}
export function coffinRoom(R = 4.2): THREE.Group {
  const g = new THREE.Group();
  put(g, disc(R, 0x3a3444, 0), 0, 0, 0);
  put(g, mesh(new THREE.CylinderGeometry(R + 0.3, R + 0.3, 3, 24, 1, true), toon(0x5a5466), 0), 0, 1.5, 0);
  // 床（棺椁形：六边形）
  const sh = new THREE.Shape(); sh.moveTo(-0.7, 1.4); sh.lineTo(0.7, 1.4); sh.lineTo(0.95, 0.6); sh.lineTo(0.6, -1.5); sh.lineTo(-0.6, -1.5); sh.lineTo(-0.95, 0.6); sh.closePath();
  const bed = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: false }), toon(PAL.wood), 0.03); bed.rotation.x = -PI / 2; bed.position.y = 0; g.add(bed);
  const mat = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false }), toon(0x8a1a3a), 0.02); mat.rotation.x = -PI / 2; mat.position.y = 0.5; mat.scale.set(0.9, 0.95, 1); g.add(mat);
  put(g, box(0.9, 0.16, 0.4, PAL.cream, 0.015), 0, 0.62, -1.0);
  for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; put(g, cyl(0.1, 0.12, 1.2, PAL.cream, 8, 0.01), Math.cos(a) * 2.2, 0, Math.sin(a) * 2.2); put(g, sprite('glow', 1.2, 0xffc870, true), Math.cos(a) * 2.2, 1.45, Math.sin(a) * 2.2); }
  return g;
}
export function spinningWheel(): { g: THREE.Group; wheel: THREE.Group; needle: THREE.Mesh } {
  const g = new THREE.Group();
  put(g, box(1.8, 0.12, 0.5, PAL.woodL, 0.02), 0, 0, 0);
  for (const x of [-0.6, 0.6]) put(g, cyl(0.05, 0.06, 1.2, PAL.wood, 6), x, 0.1, 0.08);
  const wheel = put(g, new THREE.Group(), 0, 1.25, 0.08);
  put(wheel, torus(0.85, 0.07, PAL.wood, 8, 28), 0, 0, 0);
  for (let i = 0; i < 8; i++) { const sp = put(wheel, cyl(0.025, 0.025, 0.8, PAL.woodL, 5, 0.008), 0, 0, 0); sp.rotation.z = (i / 8) * TAU; }
  put(wheel, ball(0.1, PAL.wood, false, 0.01));
  put(g, cyl(0.05, 0.06, 0.9, PAL.wood, 6), -0.7, 0.1, -0.1);
  const needle = put(g, cone(0.035, 0.7, PAL.silver, 5, 0.01), -0.7, 1.0, -0.1); needle.rotation.z = -0.5;
  put(g, sprite('spark', 0.5, 0xffffff, true), -0.9, 1.65, -0.1);
  return { g, wheel, needle };
}
export function web(r = 4, rings = 7, spokes = 12): THREE.LineSegments {
  const pos: number[] = [];
  for (let s = 0; s < spokes; s++) { const a = (s / spokes) * TAU; pos.push(0, 0, 0, Math.cos(a) * r, Math.sin(a) * r, 0); }
  for (let k = 1; k <= rings; k++) {
    const rr = (k / rings) * r;
    for (let s = 0; s < spokes; s++) {
      const a0 = (s / spokes) * TAU, a1 = ((s + 1) / spokes) * TAU, sag = 0.9;
      pos.push(Math.cos(a0) * rr, Math.sin(a0) * rr, 0, Math.cos((a0 + a1) / 2) * rr * sag, Math.sin((a0 + a1) / 2) * rr * sag, 0);
      pos.push(Math.cos((a0 + a1) / 2) * rr * sag, Math.sin((a0 + a1) / 2) * rr * sag, 0, Math.cos(a1) * rr, Math.sin(a1) * rr, 0);
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, fog: false }));
  l.renderOrder = 6; return l;
}

/* ───────────── 讲台 / 大门 / 钥匙 ───────────── */
export function pedestal(r = 1.2, h = 0.6, color = PAL.stone): THREE.Group {
  const g = new THREE.Group(); put(g, cyl(r, r * 1.15, h, color, 16)); put(g, cyl(r * 1.1, r * 1.1, 0.1, PAL.gold, 16), 0, h, 0); return g;
}
export function bigDoor(w = 5, h = 8): { g: THREE.Group; left: THREE.Group; right: THREE.Group; hole: THREE.Mesh } {
  const g = new THREE.Group();
  const frame = put(g, new THREE.Group());
  put(frame, box(w + 1.6, h + 0.8, 1.0, PAL.stoneD, 0.04), 0, 0, -0.5);
  const arch = mesh(new THREE.CylinderGeometry(w / 2 + 0.8, w / 2 + 0.8, 1.0, 24, 1, false, 0, PI).rotateX(PI / 2).rotateZ(0), toon(PAL.stoneD), 0.04); arch.rotation.x = PI / 2; arch.position.set(0, h + 0.8, -0.5); frame.add(arch);
  const tex = canvasTex(128, 256, c => { c.fillStyle = '#5a3a26'; c.fillRect(0, 0, 128, 256); c.fillStyle = '#4a2e1c'; for (let i = 0; i < 5; i++) c.fillRect(i * 26 + 2, 0, 3, 256); c.fillStyle = '#3a2214'; for (let y = 0; y < 256; y += 40) c.fillRect(0, y, 128, 4); });
  tex.magFilter = THREE.NearestFilter;
  const leaf = (sx: number) => {
    const grp = put(g, new THREE.Group(), sx * w / 2, 0, 0);
    const m = mesh(new THREE.BoxGeometry(w / 2, h, 0.3).translate(-sx * w / 4, h / 2, 0), toonMap(tex), 0.04); grp.add(m);
    for (let i = 0; i < 3; i++) put(grp, box(w / 2 - 0.2, 0.18, 0.12, PAL.iron, 0.015), -sx * w / 4, h * (0.18 + i * 0.3), 0.18);
    put(grp, torus(0.22, 0.05, PAL.gold, 8, 18), -sx * 0.45, h * 0.45, 0.25).rotation.x = PI / 2;
    return grp;
  };
  const left = leaf(-1), right = leaf(1);
  const circ = new THREE.Shape(); circ.absarc(0, 0.22, 0.22, 0, TAU, false);
  const slot = new THREE.Shape(); slot.moveTo(-0.12, 0.1); slot.lineTo(0.12, 0.1); slot.lineTo(0.18, -0.4); slot.lineTo(-0.18, -0.4); slot.closePath();
  const hole = new THREE.Mesh(new THREE.ShapeGeometry([circ, slot]), flat(0x05030a));
  hole.position.set(0.5, h * 0.45, 0.17); hole.renderOrder = 3; right.add(hole);
  return { g, left, right, hole };
}
export function heartKey(): THREE.Group {
  const g = new THREE.Group();
  put(g, cyl(0.06, 0.06, 1.3, PAL.gold, 8, 0.012), 0, -0.9, 0);
  put(g, box(0.28, 0.12, 0.12, PAL.gold, 0.012), 0.14, -0.85, 0); put(g, box(0.2, 0.12, 0.12, PAL.gold, 0.012), 0.1, -0.6, 0);
  put(g, sprite('heart', 0.9, 0xff4d6d), 0, 0.5, 0);
  put(g, sprite('glow', 1.6, 0xff8fa3, true, 0.5), 0, 0.5, -0.02);
  return g;
}

/* ───────────── 猎枪 ───────────── */
export function shotgun(): THREE.Group {
  const g = new THREE.Group(); // 枪口朝 +x，握把在原点附近
  put(g, box(1.1, 0.16, 0.1, PAL.wood, 0.015), -0.95, -0.14, 0).rotation.z = 0.08;
  put(g, box(0.2, 0.36, 0.11, PAL.wood, 0.015), -1.5, -0.3, 0);
  put(g, box(0.9, 0.12, 0.09, PAL.iron, 0.015), 0.1, -0.02, 0);
  const b1 = put(g, cyl(0.045, 0.045, 1.9, PAL.iron, 8, 0.012), 0.0, 0.04, 0.03); b1.rotation.z = -PI / 2;
  const b2 = put(g, cyl(0.045, 0.045, 1.9, PAL.iron, 8, 0.012), 0.0, 0.04, -0.03); b2.rotation.z = -PI / 2;
  put(g, box(0.55, 0.1, 0.12, PAL.woodL, 0.012), 0.75, -0.08, 0);
  put(g, torus(0.1, 0.02, PAL.iron, 6, 12, PI), -0.35, -0.12, 0).rotation.z = PI;
  put(g, box(0.05, 0.06, 0.03, PAL.gold, 0), 1.85, 0.1, 0);
  return g;
}

/* ───────────── 循环之环（纸做的循环箭头） ───────────── */
export interface Loop { g: THREE.Group; parts: THREE.Group[]; set(t: number, spin: number, burst: number): void }
export function loopRing(R = 4, n = 3): Loop {
  const g = new THREE.Group();
  const parts: THREE.Group[] = [];
  for (let i = 0; i < n; i++) {
    const p = put(g, new THREE.Group());
    const arc = mesh(new THREE.TorusGeometry(R, 0.32, 6, 30, TAU / n - 0.35), toon(PAL.paper), 0.03); p.add(arc);
    const a = TAU / n - 0.35;
    const head = put(p, cone(0.8, 1.2, PAL.paper, 4, 0.03), Math.cos(a) * R, Math.sin(a) * R, 0); head.rotation.z = a - PI / 2 + PI;
    const lbl = txt('剧本', 0.42, { font: FONT.hei, color: '#8c1222', shadow: false }); lbl.position.set(Math.cos(a / 2) * R, Math.sin(a / 2) * R, 0.34); lbl.rotation.z = a / 2 - PI / 2; p.add(lbl);
    p.rotation.z = (i / n) * TAU; p.userData.base = (i / n) * TAU;
    parts.push(p);
  }
  return {
    g, parts,
    set(t: number, spin: number, burst: number) {
      parts.forEach((p, i) => {
        const base = p.userData.base as number;
        p.rotation.z = base + spin;
        const b = clamp(burst);
        const a = base + spin + PI / n;
        p.position.set(Math.cos(a) * b * 9, Math.sin(a) * b * 9 - b * b * 5, b * 4);
        p.rotation.x = b * (2 + i); p.rotation.y = b * (1.5 + i * 0.7);
        p.visible = b < 1;
      });
      g.rotation.y = Math.sin(t * 0.7) * 0.15;
    },
  };
}

/* ───────────── 舞台（幕布 + 活板门） ───────────── */
export function stage(): { g: THREE.Group; trap: THREE.Group; spot: THREE.SpotLight } {
  const g = new THREE.Group();
  put(g, box(18, 1.0, 10, PAL.wood, 0.03), 0, -1.0, 0);
  put(g, slab(18, 10, PAL.woodL, 0.005), 0, 0, 0);
  for (let i = 0; i < 12; i++) put(g, box(18, 0.012, 0.05, PAL.wood, 0), 0, 0.01, -5 + i * 0.85);
  put(g, box(20, 12, 0.4, 0x3a0a14, 0), 0, 0, -5.2);
  // 幕布
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 6; i++) { const c = put(g, cyl(0.5, 0.55, 10, i % 2 ? 0xb01830 : 0x8c1222, 8, 0.02), sx * (5.4 + i * 0.75), 0, -4.6); c.scale.z = 0.6; }
  }
  put(g, box(20, 1.6, 1.2, 0x8c1222, 0.03), 0, 9.2, -4.2);
  for (let i = 0; i < 9; i++) put(g, cone(0.55, 0.9, 0xb01830, 8, 0.02), -8 + i * 2, 8.3, -3.9).rotation.x = PI;
  put(g, box(20, 0.3, 1.2, PAL.gold, 0.02), 0, 9.0, -4.1);
  // 活板门
  const trap = put(g, new THREE.Group(), 0, 0.02, 0.6);
  put(trap, box(2.6, 0.08, 2.0, 0x7a5236, 0.02), 0, 0, 1.0);
  put(g, box(2.8, 0.06, 2.2, 0x120a08, 0), 0, -0.05, 1.6);
  const spot = new THREE.SpotLight(0xfff0d0, 6, 30, 0.35, 0.5, 1); spot.position.set(0, 10, 6); g.add(spot); g.add(spot.target); spot.target.position.set(0, 0, 1);
  return { g, trap, spot };
}

/* ───────────── 魔镜（照出假象） ───────────── */
export function mirror(w = 2.6, h = 4): { g: THREE.Group; face: THREE.Mesh; cracks: THREE.Mesh } {
  const g = new THREE.Group();
  put(g, box(w + 0.5, h + 0.5, 0.25, PAL.gold, 0.03), 0, -0.25, -0.15);
  const face = put(g, new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), flat(0xcfd8e8)), 0, 0, 0);
  const cr = canvasTex(256, 384, c => {
    c.strokeStyle = '#1a1020'; c.lineWidth = 4; c.lineCap = 'round';
    const lines: [number, number, number, number][] = [[128, 200, 20, 40], [128, 200, 240, 60], [128, 200, 60, 370], [128, 200, 220, 350], [128, 200, 10, 240], [128, 200, 250, 200], [128, 200, 128, 10], [80, 120, 150, 90], [170, 280, 90, 310]];
    for (const [x0, y0, x1, y1] of lines) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  });
  const cracks = put(g, new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), new THREE.MeshBasicMaterial({ map: cr, transparent: true, depthWrite: false })), 0, 0, 0.02);
  cracks.visible = false; cracks.renderOrder = 4;
  return { g, face, cracks };
}

/* ───────────── 婚礼布景：拱门、钟、彩带、城堡剪纸 ───────────── */
export function weddingArch(r = 2.4): THREE.Group {
  const g = new THREE.Group();
  const a = torus(r, 0.18, 0xf8f0e8, 8, 30, PI); a.position.y = 1.2; g.add(a);
  for (const x of [-r, r]) put(g, cyl(0.16, 0.18, 1.2, 0xf8f0e8, 8), x, 0, 0);
  for (let i = 0; i < 11; i++) { const t = (i / 10) * PI; put(g, ball(0.26, i % 2 ? 0xff7a9a : 0xffd1dc, true, 0.02), Math.cos(t) * r, 1.2 + Math.sin(t) * r, 0.1); put(g, ball(0.16, PAL.grass, true, 0.015), Math.cos(t) * r + 0.2, 1.2 + Math.sin(t) * r - 0.1, 0.2); }
  return g;
}
export function bell(): THREE.Group {
  const g = new THREE.Group();
  const b = mesh(new THREE.ConeGeometry(0.5, 0.9, 12).translate(0, -0.45, 0), toon(PAL.gold), 0.03); g.add(b);
  put(g, torus(0.5, 0.08, PAL.goldL, 6, 16), 0, -0.9, 0).rotation.x = PI / 2;
  put(g, ball(0.12, PAL.wood, false, 0.01), 0, -1.0, 0);
  put(g, ball(0.1, PAL.goldL, false, 0.01), 0, 0.05, 0);
  return g;
}
export function castlePaper(s = 1): THREE.Group {
  const g = new THREE.Group();
  const cols = { wall: 0xf3e6ff, roof: 0x7a4ad8, dark: 0xd8c8f0 };
  put(g, box(6, 3.2, 0.5, cols.wall, 0.04));
  for (const x of [-2.6, 2.6]) { put(g, cyl(0.7, 0.7, 4.6, cols.dark, 10), x, 0, 0.1); put(g, cone(0.95, 1.8, cols.roof, 10), x, 4.6, 0.1); }
  put(g, cyl(0.55, 0.55, 6.5, cols.wall, 10), 0, 0, -0.1); put(g, cone(0.8, 1.6, cols.roof, 10), 0, 6.5, -0.1);
  for (let i = 0; i < 7; i++) put(g, box(0.5, 0.5, 0.4, cols.wall, 0.02), -2.1 + i * 0.7, 3.2, 0);
  put(g, box(1.2, 1.6, 0.2, 0x5a3a7a, 0.02), 0, 0, 0.3);
  const flag = put(g, box(0.02, 1.0, 0.02, 0x3a2a4a, 0), 0, 8.1, -0.1); put(flag, box(0.5, 0.3, 0.02, PAL.red, 0.01), 0.25, 0.65, 0);
  g.scale.setScalar(s);
  return g;
}

/* ───────────── 粒子群：彩带 / 泡泡 / 音符 / 萤火 / 纸片 ───────────── */
export interface Party { items: THREE.Object3D[]; set(f: (o: THREE.Object3D, i: number) => void): void }
export function party(parent: THREE.Object3D, n: number, make: (i: number) => THREE.Object3D): Party {
  const items = many(n, i => { const o = make(i); parent.add(o); return o; });
  return { items, set(f) { items.forEach((o, i) => f(o, i)); } };
}
export const confettiPiece = (i: number, cols = [0xffffff, PAL.goldL, 0xff7a9a, 0x7ae8ff, 0xd07aff]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.26), flat(cols[i % cols.length])); m.renderOrder = 5; return m; };
/** 彩带雨：从 at 开始，每片沿自己的相位飘落 */
export function confettiFall(p: Party, t: number, at: number, cx: number, cz: number, spread = 8, top = 7, life = 3.2) {
  p.set((o, i) => {
    const d = t - at - rnd(i) * 0.8;
    if (d < 0 || d > life) { o.visible = false; return; }
    o.visible = true;
    const u = d / life;
    o.position.set(cx + (rnd(i * 3) - 0.5) * spread + Math.sin(d * 3 + i) * 0.4, top * (1 - u * u) + 0.3, cz + (rnd(i * 5) - 0.5) * spread * 0.6);
    o.rotation.set(d * 3 + i, d * 2.2, d * 4);
  });
}
export function bubbleRise(p: Party, t: number, cx: number, cz: number, spread = 3, h = 5, speed = 0.35, baseY = 0) {
  p.set((o, i) => {
    const ph = (t * speed * (0.7 + rnd(i) * 0.6) + rnd(i * 3)) % 1;
    o.position.set(cx + (rnd(i * 7) - 0.5) * spread + Math.sin(t * 1.5 + i) * 0.25, baseY + ph * h, cz + (rnd(i * 11) - 0.5) * spread * 0.5);
    const s = 0.2 + rnd(i * 13) * 0.35; o.scale.setScalar(s * (0.6 + 0.4 * Math.sin(ph * PI)));
    (o as THREE.Sprite).material.opacity = Math.sin(ph * PI) * 0.9;
  });
}
export function fireflies(p: Party, t: number, cx: number, cz: number, R = 8, h = 3) {
  p.set((o, i) => {
    const a = rnd(i) * TAU + t * 0.12 * (rnd(i * 3) - 0.5), d = rnd(i * 5) * R;
    o.position.set(cx + Math.cos(a) * d, 0.6 + rnd(i * 7) * h + Math.sin(t * 0.9 + i) * 0.3, cz + Math.sin(a) * d);
    (o as THREE.Sprite).material.opacity = 0.35 + 0.65 * Math.max(0, Math.sin(t * 1.7 + i * 2.3));
  });
}
/** 爆散：at 时刻从 (cx,cy,cz) 炸开，重力下落 */
export function burst(p: Party, t: number, at: number, cx: number, cy: number, cz: number, speed = 7, life = 1.6, g = 9) {
  p.set((o, i) => {
    const d = t - at;
    if (d < 0 || d > life) { o.visible = false; return; }
    o.visible = true;
    const a = rnd(i) * TAU, e = (rnd(i * 3) - 0.3) * PI * 0.8, v = speed * (0.5 + rnd(i * 5));
    o.position.set(cx + Math.cos(a) * Math.cos(e) * v * d, cy + Math.sin(e) * v * d - 0.5 * g * d * d, cz + Math.sin(a) * Math.cos(e) * v * d);
    o.rotation.set(d * 5 + i, d * 3, d * 4);
    const s = 1 - seg(d, life * 0.6, life); o.scale.setScalar(s);
  });
}
export const spark = (i: number, col = 0xffffff, size = 0.4) => sprite(i % 3 ? 'spark' : 'star', size, col, true);
export const page = (i: number, size = 0.5) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.75, size), new THREE.MeshToonMaterial({ map: canvasTex(32, 42, c => { c.fillStyle = '#f6e9cf'; c.fillRect(0, 0, 32, 42); c.fillStyle = '#7a6a5a'; for (let k = 0; k < 6; k++) c.fillRect(5, 8 + k * 5, 20 - (k % 2) * 6, 2); }), side: THREE.DoubleSide })); m.rotation.set(rnd(i), rnd(i * 3), rnd(i * 5)); return m; };

/* ───────────── 画框（梦中的三张页） ───────────── */
export function frame(w: number, h: number, color = PAL.gold): THREE.Group {
  const g = new THREE.Group();
  put(g, box(w + 0.3, 0.15, 0.15, color, 0.02), 0, h, 0); put(g, box(w + 0.3, 0.15, 0.15, color, 0.02), 0, -0.15, 0);
  put(g, box(0.15, h + 0.15, 0.15, color, 0.02), -w / 2 - 0.075, -0.15, 0); put(g, box(0.15, h + 0.15, 0.15, color, 0.02), w / 2 + 0.075, -0.15, 0);
  return g;
}
export const lerpV = lerp;
