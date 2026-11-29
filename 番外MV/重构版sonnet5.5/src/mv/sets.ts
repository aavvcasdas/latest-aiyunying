import * as THREE from 'three';
import { Actor, CharId, Wear, LookName, box, cyl, cone, ball, put, toon, tree, canvasTex, many, rnd, PI, TAU, glowMat, textCard, disc } from './engine';

/* ───────── 镜头上下文 ───────── */
export interface Fx { flash: number; flashColor: string; vignette: number; shake: number; grade: string; letterbox: number; title: { text: string; sub?: string; alpha: number } | null; }
export interface ShotCtx {
  g: THREE.Group; cam: THREE.PerspectiveCamera; fx: Fx; actors: Actor[];
  actor(id: CharId, wear?: Wear): Actor;
  look(px: number, py: number, pz: number, tx: number, ty: number, tz: number, fov?: number): void;
}
export interface Shot { a: number; b: number; look: LookName; build(S: ShotCtx): (t: number, dt: number) => void; }
export const sh = (a: number, b: number, look: LookName, build: Shot['build']): Shot => ({ a, b, look, build });

/* ───────── 纸质大狼（剪影纸片，立在书页上） ───────── */
export function paperWolf(dark = 0x16101f): THREE.Group {
  const g = new THREE.Group();
  const m = new THREE.MeshBasicMaterial({ color: dark, side: THREE.DoubleSide });
  const shape = new THREE.Shape();
  const p: [number, number][] = [[-1.6, 0], [-1.5, 1.1], [-1.9, 2.2], [-1.0, 1.7], [-0.2, 1.8], [0.5, 2.6], [0.7, 1.9], [1.8, 1.6], [1.3, 1.1], [1.9, 0.9], [1.2, 0.6], [1.0, 0]];
  p.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y))); shape.closePath();
  const rim = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: 0x7a1a2a, side: THREE.DoubleSide })); rim.scale.set(1.07, 1.07, 1); rim.position.z = -0.01; g.add(rim);
  const body = new THREE.Mesh(new THREE.ShapeGeometry(shape), m); g.add(body);
  const eye = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), glowMat(0xff2d4a, 1)); eye.position.set(0.95, 1.5, 0.01); g.add(eye);
  const eye2 = eye.clone(); eye2.position.set(0.6, 1.5, 0.01); eye2.scale.setScalar(0.8); g.add(eye2);
  g.traverse(o => { o.renderOrder = 3; });
  return g;
}

/* ───────── 立体童话书 ───────── */
export interface Book { g: THREE.Group; cover: THREE.Group; pageL: THREE.Mesh; pageR: THREE.Mesh; popR: THREE.Group; popL: THREE.Group; flyPage: THREE.Mesh; }
export function pageTex(title?: string, lines: string[] = [], tint = '#f6ecd6'): THREE.CanvasTexture {
  return canvasTex(512, 640, c => {
    c.fillStyle = tint; c.fillRect(0, 0, 512, 640);
    c.strokeStyle = 'rgba(120,80,40,.35)'; c.lineWidth = 3; c.strokeRect(24, 24, 464, 592);
    c.fillStyle = 'rgba(120,80,40,.55)'; c.font = '44px "MV Brush", "MV Cute", serif'; c.textAlign = 'center';
    if (title) c.fillText(title, 256, 110);
    c.font = '26px "MV Cute", sans-serif'; c.fillStyle = 'rgba(90,60,30,.5)';
    lines.forEach((l, i) => c.fillText(l, 256, 180 + i * 48));
    for (let i = lines.length; i < 8; i++) { c.fillRect(70, 190 + i * 48, 372 * (0.6 + rnd(i) * 0.4), 3); }
  });
}
export function makeBook(cover = 0x7a1f2b, coverTitle = '童话镇', titleSize = 150): Book {
  const g = new THREE.Group();
  const W = 5, H = 6.4, T = 0.5;
  // 书脊 + 底封
  put(g, box(W * 2 + 0.3, T * 0.2, H + 0.3, 0x4a1118, 0.05), 0, 0);
  put(g, box(W * 2, T, H, 0xf1e5c8, 0.03), 0, T * 0.2); // 纸张厚度
  const pageMat = (tex: THREE.Texture) => new THREE.MeshBasicMaterial({ map: tex });
  const pg = new THREE.PlaneGeometry(W - 0.2, H - 0.2).rotateX(-PI / 2);
  const pageL = new THREE.Mesh(pg, pageMat(pageTex('很久很久以前', ['小红帽', '提着糕点篮', '走进森林']))); pageL.position.set(-W / 2, T * 1.2 + 0.005, 0); g.add(pageL);
  const pageR = new THREE.Mesh(pg, pageMat(pageTex())); pageR.position.set(W / 2, T * 1.2 + 0.005, 0); g.add(pageR);
  const popR = new THREE.Group(); popR.position.set(W / 2, T * 1.2 + 0.01, 0); g.add(popR);
  const popL = new THREE.Group(); popL.position.set(-W / 2, T * 1.2 + 0.01, 0); g.add(popL);
  // 封面：绕左边脊线旋转
  const cover_ = new THREE.Group(); cover_.position.set(-W, T * 1.2, 0);
  const cv = put(cover_, box(W, T * 0.35, H + 0.2, cover, 0.05), W / 2, 0);
  cv.position.x = W / 2;
  const title = textCard(coverTitle, { font: 'MV Brush', size: titleSize, color: '#ffd166', stroke: '#3a0a10', strokeW: 10 }); title.rotation.x = -PI / 2; title.position.set(W / 2, T * 0.36 + 0.01, -0.2); cover_.add(title);
  
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.55, 48).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd166 })); ring.position.set(W / 2, T * 0.36 + 0.012, -0.2); cover_.add(ring);
  g.add(cover_);
  // 飞页（翻页转场用）
  const flyPage = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.2, H - 0.2).rotateX(-PI / 2).translate((W - 0.2) / 2, 0, 0), new THREE.MeshBasicMaterial({ map: pageTex(), side: THREE.DoubleSide }));
  flyPage.position.set(0, T * 1.2 + 0.02, 0); flyPage.visible = false; g.add(flyPage);
  return { g, cover: cover_, pageL, pageR, popR, popL, flyPage };
}
/** 翻页：u∈[0,1] 右页绕书脊翻到左侧 */
export function flipPage(b: Book, u: number) {
  if (u <= 0 || u >= 1) { b.flyPage.visible = false; return; }
  b.flyPage.visible = true; b.flyPage.rotation.z = u * PI;
}

/* ───────── 书桌房间（序章） ───────── */
export function studyRoom(): THREE.Group {
  const g = new THREE.Group();
  const desk = put(g, box(40, 1, 30, 0x5b3a26, 0.05), 0, -1); desk.position.y = -1;
  // 木纹
  const tex = canvasTex(256, 256, c => { c.fillStyle = '#6b4530'; c.fillRect(0, 0, 256, 256); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 3; for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(0, i * 19 + rnd(i) * 8); c.bezierCurveTo(80, i * 19 + 10, 170, i * 19 - 10, 256, i * 19 + rnd(i + 9) * 8); c.stroke(); } });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 4);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(40, 30).rotateX(-PI / 2), new THREE.MeshToonMaterial({ map: tex })); top.position.y = 0.001; g.add(top); desk.visible = true;
  // 蜡烛
  const candle = new THREE.Group(); put(candle, cyl(0.5, 0.6, 0.25, 0xc8a24a, 16)); put(candle, cyl(0.26, 0.28, 2.2, 0xfff2d2, 12), 0, 0.25); const flame = put(candle, ball(0.22, 0xffb347, 0), 0, 2.6); flame.name = 'flame';
  const fl = new THREE.PointLight(0xffb060, 30, 30, 1.6); fl.position.set(0, 2.9, 0); candle.add(fl); candle.position.set(8.5, 0, -4); g.add(candle);
  // 墨水瓶、羽毛笔、散页
  const ink = put(g, cyl(0.5, 0.6, 0.9, 0x1d2a4a, 14), -8.5, 0, -3.5); put(ink, cyl(0.3, 0.3, 0.3, 0x111827, 10), 0, 0.9);
  const quill = put(g, box(0.1, 3.2, 0.1, 0xf4f1ea, 0.02), -8.0, 0.9, -3.4); quill.rotation.z = 0.7; quill.rotation.x = -0.4;
  for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 6).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: pageTex(undefined, [], '#efe3c6') })); p.position.set(-12 + rnd(i) * 26, 0.01 + i * 0.004, -11 + rnd(i + 3) * 6); p.rotation.y = (rnd(i + 7) - 0.5) * 0.8; g.add(p); }
  // 后墙书架（远景）
  for (let i = 0; i < 12; i++) { const bk = put(g, box(1.2, 3 + rnd(i) * 1.5, 0.8, [0x8a2b3a, 0x2b5a8a, 0x3a7a4a, 0xc08a2a][i % 4], 0.03), -9 + i * 1.6, 0, -14); bk.rotation.y = (rnd(i + 2) - 0.5) * 0.3; }
  return g;
}

/* ───────── 纸雕森林（右页） ───────── */
export function popForest(scale = 0.6): THREE.Group {
  const g = new THREE.Group();
  const spots: [number, number, number][] = [[-1.6, -2.2, 1.5], [1.7, -2.5, 1.7], [-1.9, 0.2, 1.3], [1.9, 0.4, 1.5], [-0.9, 2.1, 1.2], [1.2, 2.3, 1.4], [0.2, -3.2, 1.1], [-2.3, 1.6, 1.1]];
  spots.forEach(([x, z, h]) => put(g, tree(h * 2.2 * scale, 0x6a4a2e, 0x2f7a4a, 0x4aa060), x, 0, z));
  const path = disc(0.9, 0xe9dcc0); path.scale.set(0.7, 1, 3.0); path.position.y = 0.004; g.add(path);
  for (let i = 0; i < 7; i++) put(g, ball(0.09, 0xff6b6b, 0.01), (rnd(i) - 0.5) * 3.5, 0.08, (rnd(i + 5) - 0.5) * 5);
  return g;
}
/* ───────── 纸雕城堡（婚礼） ───────── */
export function popCastle(): THREE.Group {
  const g = new THREE.Group();
  const tower = (x: number, z: number, h: number, r: number) => { put(g, cyl(r, r, h, 0xfbe9f0, 12), x, 0, z); put(g, cone(r * 1.3, r * 2.2, 0xe56b8c, 12), x, h, z); put(g, box(r * 0.5, r * 0.8, 0.02, 0x8fd3ff, 0.01), x, h * 0.6, z + r + 0.01); };
  tower(-1.6, -1.6, 2.6, 0.45); tower(1.6, -1.6, 2.6, 0.45); tower(0, -2.4, 3.6, 0.55); tower(-1.9, 0.4, 1.8, 0.35); tower(1.9, 0.4, 1.8, 0.35);
  put(g, box(3.2, 1.6, 1.4, 0xfff3f7, 0.03), 0, 0, -1.6);
  put(g, box(0.8, 1.1, 0.1, 0x7a3a56, 0.02), 0, 0, -0.85);
  // 爱心花拱
  const arch = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.12, 10, 28, PI), toon(0xff8fb3)); arch.position.set(0, 0.6, 0.9); g.add(arch);
  for (let i = 0; i < 9; i++) { const a = PI * (i / 8); put(g, ball(0.14, i % 2 ? 0xffd166 : 0xff5c8a, 0.01), Math.cos(a) * 1.3, 0.6 + Math.sin(a) * 1.3, 0.9); }
  const carpet = disc(1, 0xd72638); carpet.scale.set(0.9, 1, 2.2); carpet.position.set(0, 0.004, 1.4); g.add(carpet);
  return g;
}

/* ───────── 真·森林（第一段） ───────── */
export function bigForest(n = 70, radius = 30, seed = 1): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const a = rnd(i + seed) * TAU, r = 5 + rnd(i * 3 + seed) * radius;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.abs(x) < 2.4 && z > -40) continue;
    put(g, tree(4 + rnd(i * 7 + seed) * 5, 0x3a2418, 0x1f5a3a, 0x2f7a4a), x, 0, z, rnd(i) * TAU, 1);
  }
  for (let i = 0; i < 24; i++) { const m = put(g, cyl(0.06, 0.08, 0.35, 0xf1e5c8, 8, 0.01), (rnd(i + 40) - 0.5) * 14, 0, -rnd(i + 60) * 40 + 5); put(m, cone(0.3, 0.26, 0xff6b6b, 10, 0.02), 0, 0.3); }
  const path = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 90).rotateX(-PI / 2), toon(0x8a6a44)); path.position.set(0, 0.01, -30); g.add(path);
  return g;
}

/* ───────── 海面（第二段） ───────── */
export function waterPlane(size = 200, base = 0x1f6fc4, hi = 0x5fc8f0): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    fog: true, side: THREE.DoubleSide, transparent: true,
    uniforms: { uTime: { value: 0 }, uBase: { value: new THREE.Color(base) }, uHi: { value: new THREE.Color(hi) }, uAlpha: { value: 0.94 }, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 } },
    vertexShader: `varying vec2 vUv; uniform float uTime;
#include <fog_pars_vertex>
void main(){ vUv = uv; vec3 p = position; p.y += sin(p.x*0.8 + uTime*1.3)*0.08 + cos(p.z*0.6 + uTime*0.9)*0.08; vec4 mvPosition = modelViewMatrix * vec4(p,1.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `uniform float uTime; uniform vec3 uBase; uniform vec3 uHi; uniform float uAlpha; varying vec2 vUv;
#include <fog_pars_fragment>
void main(){ vec2 u = vUv*60.0; float w = sin(u.x*1.3 + uTime*1.4 + sin(u.y*0.7+uTime)*1.5) * cos(u.y*0.9 - uTime*0.8);
 float band = step(0.72, w); vec3 col = mix(uBase, uHi, band*0.85 + 0.08*w);
 gl_FragColor = vec4(col, uAlpha);
#include <fog_fragment>
}`,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size, 60, 60).rotateX(-PI / 2), mat); m.renderOrder = 0; m.name = 'water'; return m;
}
export const tickWater = (w: THREE.Object3D, t: number) => { const m = (w as THREE.Mesh).material as THREE.ShaderMaterial; m.uniforms.uTime.value = t; };

/* ───────── 石塔 ───────── */
export function tower(h = 16): THREE.Group {
  const g = new THREE.Group();
  put(g, cyl(1.6, 1.9, h, 0x6a6f86, 16)); put(g, cone(2.2, 3.2, 0x3c2a5a, 16), 0, h);
  for (let i = 0; i < 12; i++) put(g, box(0.5, 0.6, 0.5, 0x7a7f96, 0.02), Math.cos(i / 12 * TAU) * 1.65, h - 0.3, Math.sin(i / 12 * TAU) * 1.65);
  // 棺椁形窗
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.2), glowMat(0xffd27a, 0.95)); win.position.set(0, h - 2.6, 1.62); win.name = 'win'; g.add(win);
  const rim = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.5), new THREE.MeshBasicMaterial({ color: 0x1a1020 })); rim.position.set(0, h - 2.6, 1.6); g.add(rim);
  for (let i = 0; i < 8; i++) { const v = new THREE.Mesh(new THREE.PlaneGeometry(0.6 + rnd(i) * 0.6, 1.2 + rnd(i + 4)), toon(0x2f6a3a)); v.position.set(Math.cos(i * 1.3) * 1.75, 1 + rnd(i * 5) * (h - 6), Math.sin(i * 1.3) * 1.75); v.lookAt(v.position.x * 2, v.position.y, v.position.z * 2); g.add(v); }
  return g;
}
/* ───────── 纺锤 ───────── */
export function spindle(): THREE.Group {
  const g = new THREE.Group(); put(g, cyl(0.04, 0.04, 1.6, 0x4a3a2a, 8)); put(g, cyl(0.3, 0.22, 0.6, 0xd9c7a0, 12), 0, 0.4); put(g, cone(0.05, 0.3, 0xe8eef7, 8), 0, 1.6);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), glowMat(0xff2d4a)); tip.position.y = 1.9; tip.name = 'tip'; g.add(tip); return g;
}
/* ───────── 蛛网（直线段） ───────── */
export function web(r = 10, spokes = 14, rings = 7): THREE.LineSegments {
  const pts: number[] = [];
  for (let i = 0; i < spokes; i++) { const a = i / spokes * TAU; pts.push(0, 0, 0, Math.cos(a) * r, Math.sin(a) * r, 0); }
  for (let k = 1; k <= rings; k++) { const rr = r * k / rings; for (let i = 0; i < spokes; i++) { const a = i / spokes * TAU, b = (i + 1) / spokes * TAU; pts.push(Math.cos(a) * rr, Math.sin(a) * rr, 0, Math.cos(b) * rr, Math.sin(b) * rr, 0); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }));
}
/* ───────── 巨门 ───────── */
export function bigDoor(): THREE.Group {
  const g = new THREE.Group();
  put(g, box(7, 10, 1.2, 0x3a2a5a, 0.05), 0, 0); // 门框墙
  const door = new THREE.Group(); put(door, box(2.4, 8.4, 0.5, 0x8a5a2a, 0.04), 1.2, 0); put(door, box(2.2, 8.2, 0.1, 0xa8743a, 0.02), 1.2, 0.1, 0.3);
  const lock = put(door, box(0.9, 1.3, 0.2, 0xffd166, 0.03), 1.2, 3.3, 0.55);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.2, 16), new THREE.MeshBasicMaterial({ color: 0x100a14 })); hole.position.set(0, 0.55, 0.11); lock.add(hole); // 对应锁心
  const slot = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.45), new THREE.MeshBasicMaterial({ color: 0x100a14 })); slot.position.set(0, 0.3, 0.11); lock.add(slot);
  door.position.set(-1.2, 0.3, 0.4); door.name = 'door'; g.add(door);
  const door2 = door.clone(); door2.scale.x = -1; door2.position.x = 1.2; door2.name = 'door2'; g.add(door2);
  put(g, cone(4.2, 2.4, 0x2a1a4a, 4), 0, 10);
  return g;
}
/* ───────── 云朵 ───────── */
export function cloud(s = 1, color = 0xffffff): THREE.Group {
  const g = new THREE.Group(); [[0, 0, 0, 1], [0.9, 0.1, 0.2, 0.75], [-0.9, 0.05, -0.1, 0.8], [0.3, 0.4, -0.2, 0.7], [-0.4, 0.45, 0.2, 0.65]].forEach(([x, y, z, r]) => put(g, ball(r * s, color, 0.02), x * s, y * s, z * s)); return g;
}
/* ───────── 剧本卷轴（竖立的纸） ───────── */
export function scroll(title: string, lines: string[]): THREE.Group {
  const g = new THREE.Group();
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(4, 5).translate(0, 2.5, 0), new THREE.MeshBasicMaterial({ map: pageTex(title, lines, '#f3e6c8'), side: THREE.DoubleSide })); paper.name = 'paper'; g.add(paper);
  const rod = (y: number) => { const r = cyl(0.14, 0.14, 4.6, 0x8a5a2a, 10); r.rotation.z = PI / 2; r.position.set(-2.3, y, 0); g.add(r); };
  rod(0); rod(5);
  return g;
}
export const star = (n: number) => many(n, i => i);
