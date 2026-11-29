import * as THREE from 'three';

/* ───────────── 节拍（原曲实测：117.5 BPM，T0 = 0.495s；强拍 k ≡ 3 mod 4） ───────────── */
export const BEAT = 0.51064;
export const T0 = 0.495;
export const bt = (k: number) => T0 + k * BEAT;
export interface BeatInfo { idx: number; phase: number; pulse: number; down: boolean }
export const beatInfo = (t: number): BeatInfo => {
  const rel = (t - T0) / BEAT;
  const idx = Math.floor(rel);
  const phase = rel - idx;
  return { idx, phase, pulse: Math.exp(-phase * 5), down: ((idx % 4) + 4) % 4 === 3 };
};

/* ───────────── 数学 ───────────── */
export const PI = Math.PI;
export const TAU = Math.PI * 2;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const eo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const ei = (x: number) => Math.pow(clamp(x), 3);
export const eio = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const back = (x: number) => { x = clamp(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const elastic = (x: number) => { x = clamp(x); return x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -8 * x) * Math.sin((x * 7 - 0.75) * 2.1) + 1; };
export const bounce = (x: number) => { x = clamp(x); const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
/** 冲击衰减：at 时刻为 1，dur 内线性回落到 0 */
export const hit = (t: number, at: number, dur = 0.35) => (t < at ? 0 : Math.max(0, 1 - (t - at) / dur));
/** 弹出：at 开始，dur 内带回弹地从 0 到 1 */
export const pop = (t: number, at: number, dur = 0.3) => (t < at ? 0 : back(seg(t, at, at + dur)));
export const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const many = <T,>(n: number, f: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => f(i));
export const rgb = (hex: number) => new THREE.Vector3(((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
export const timeU = { value: 0 };
export const INK = 0x120a14;

/* ───────────── 天光预设 ───────────── */
export interface Look { top: number; hor: number; low: number; fog: [number, number]; sun: number; sunI: number; dir: [number, number, number]; amb: number; ambI: number; card: number; stars: number }
export const LOOKS = {
  library: { top: 0x1a1020, hor: 0x5a3a2a, low: 0x1a0f0c, fog: [14, 70], sun: 0xffc58a, sunI: 2.2, dir: [-0.5, 0.8, 0.6], amb: 0x8a6a5a, ambI: 1.4, card: 0xffe6c8, stars: 0 },
  page: { top: 0xf4e4c4, hor: 0xfff4de, low: 0xd8c4a0, fog: [30, 120], sun: 0xfff2d8, sunI: 2.4, dir: [0.4, 0.9, 0.5], amb: 0xd8c8b8, ambI: 1.6, card: 0xffffff, stars: 0 },
  pageNight: { top: 0x2b2340, hor: 0x5b4a6a, low: 0x241a2c, fog: [18, 80], sun: 0xc8c0ff, sunI: 2.0, dir: [0.3, 0.9, 0.4], amb: 0x7a6a9a, ambI: 1.5, card: 0xe8e0ff, stars: 0.6 },
  golden: { top: 0xf0a060, hor: 0xffe2b0, low: 0xc08050, fog: [30, 160], sun: 0xffd090, sunI: 2.7, dir: [-0.6, 0.5, 0.5], amb: 0xa08ad0, ambI: 1.4, card: 0xfff0dc, stars: 0 },
  forest: { top: 0x0d2a30, hor: 0x2f6a5a, low: 0x0a1a16, fog: [10, 55], sun: 0xbfffd0, sunI: 1.9, dir: [0.3, 0.9, 0.3], amb: 0x3f7a6a, ambI: 1.4, card: 0xc8e8d8, stars: 0.3 },
  cottage: { top: 0x3a2418, hor: 0xb0703a, low: 0x2a1810, fog: [12, 60], sun: 0xffc078, sunI: 2.4, dir: [0.5, 0.8, 0.5], amb: 0x9a7050, ambI: 1.5, card: 0xffe0c0, stars: 0 },
  belly: { top: 0x080204, hor: 0x3a0810, low: 0x050102, fog: [5, 30], sun: 0xff6070, sunI: 1.8, dir: [0.2, 0.9, 0.6], amb: 0x4a1824, ambI: 1.0, card: 0xf0c8d0, stars: 0 },
  sea: { top: 0x061a44, hor: 0x1f5fa0, low: 0x041024, fog: [25, 150], sun: 0xc8e8ff, sunI: 2.0, dir: [-0.3, 0.9, 0.4], amb: 0x3a6ab0, ambI: 1.6, card: 0xd0e8ff, stars: 1 },
  deep: { top: 0x02101e, hor: 0x0a3a5a, low: 0x02080e, fog: [6, 40], sun: 0x9ad8ff, sunI: 1.7, dir: [0.1, 1, 0.2], amb: 0x2a6a8a, ambI: 1.6, card: 0xbfe4ff, stars: 0 },
  grotto: { top: 0x1a0830, hor: 0x6a2a8a, low: 0x100420, fog: [8, 50], sun: 0xe0a0ff, sunI: 2.0, dir: [0.4, 0.7, 0.6], amb: 0x6a4aa0, ambI: 1.5, card: 0xf0dcff, stars: 0 },
  ballroom: { top: 0x1a0a16, hor: 0x5a1a3a, low: 0x100408, fog: [14, 80], sun: 0xffe0c0, sunI: 2.5, dir: [0.2, 0.8, 0.8], amb: 0x8a5068, ambI: 1.3, card: 0xfff0e0, stars: 0 },
  dawn: { top: 0x5a7ac0, hor: 0xffc8a0, low: 0x3a4a7a, fog: [30, 200], sun: 0xffd8b0, sunI: 2.4, dir: [-0.7, 0.35, 0.5], amb: 0xa0a0e0, ambI: 1.5, card: 0xffe8dc, stars: 0.3 },
  storm: { top: 0x1a1024, hor: 0x5a2a44, low: 0x100810, fog: [20, 120], sun: 0xffb0c0, sunI: 2.2, dir: [0.5, 0.7, 0.4], amb: 0x6a3a5a, ambI: 1.4, card: 0xffe0e8, stars: 0.4 },
  crimson: { top: 0x1e0208, hor: 0x8a0a1a, low: 0x100104, fog: [20, 140], sun: 0xffd8d8, sunI: 2.4, dir: [0.3, 0.8, 0.7], amb: 0x8a2030, ambI: 1.5, card: 0xffeef0, stars: 0.3 },
  magenta: { top: 0x2a0424, hor: 0xd01878, low: 0x180210, fog: [22, 160], sun: 0xffffff, sunI: 2.4, dir: [0.2, 0.8, 0.8], amb: 0xc04090, ambI: 1.6, card: 0xffffff, stars: 0.2 },
  dream: { top: 0x1a1248, hor: 0x7a4ab8, low: 0x100a30, fog: [30, 180], sun: 0xf0c8ff, sunI: 2.0, dir: [0.4, 0.7, 0.6], amb: 0x7a5fd8, ambI: 1.5, card: 0xf0e0ff, stars: 0.9 },
  void: { top: 0x050308, hor: 0x1a0c14, low: 0x030204, fog: [20, 120], sun: 0xffffff, sunI: 2.4, dir: [0.2, 0.8, 0.8], amb: 0x6a4a5a, ambI: 1.3, card: 0xffffff, stars: 0 },
  morning: { top: 0x6ab0ee, hor: 0xffe4c8, low: 0x9ab0c0, fog: [40, 260], sun: 0xfff4d8, sunI: 2.6, dir: [0.5, 0.7, 0.5], amb: 0xd4d0ff, ambI: 1.7, card: 0xffffff, stars: 0 },
} satisfies Record<string, Look>;
export type LookName = keyof typeof LOOKS;

/* ───────────── 卡通材质 + 墨线外壳 ───────────── */
let gradTex: THREE.DataTexture | null = null;
function gradient() {
  if (!gradTex) {
    gradTex = new THREE.DataTexture(new Uint8Array([88, 88, 170, 255]), 4, 1, THREE.RedFormat);
    gradTex.minFilter = gradTex.magFilter = THREE.NearestFilter;
    gradTex.needsUpdate = true;
  }
  return gradTex;
}
const toonCache = new Map<number, THREE.MeshToonMaterial>();
export function toon(color: number): THREE.MeshToonMaterial {
  let m = toonCache.get(color);
  if (!m) { m = new THREE.MeshToonMaterial({ color, gradientMap: gradient() }); toonCache.set(color, m); }
  return m;
}
export const toonMap = (map: THREE.Texture, color = 0xffffff) => new THREE.MeshToonMaterial({ map, color, gradientMap: gradient() });
export const flat = (color: number, opacity = 1, additive = false, depthWrite = true) =>
  new THREE.MeshBasicMaterial({ color, transparent: opacity < 1 || additive, opacity, depthWrite: additive ? false : depthWrite, side: THREE.DoubleSide, fog: !additive, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
export function faceted<T extends THREE.BufferGeometry>(g: T): THREE.BufferGeometry {
  const n = g.index ? g.toNonIndexed() : g; n.computeVertexNormals(); return n;
}
const inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
export function isInk(m: THREE.Material) { return m === inkMat; }
/** 网格 + 背面放大的墨线外壳（ink 为线宽，世界单位） */
export function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, ink = 0.04): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  if (ink > 0) {
    geo.computeBoundingBox();
    const bb = geo.boundingBox!, size = new THREE.Vector3(), c = new THREE.Vector3();
    bb.getSize(size); bb.getCenter(c);
    const hull = new THREE.Mesh(geo, inkMat);
    const sx = size.x > 1e-3 ? 1 + (2 * ink) / size.x : 1, sy = size.y > 1e-3 ? 1 + (2 * ink) / size.y : 1, sz = size.z > 1e-3 ? 1 + (2 * ink) / size.z : 1;
    hull.scale.set(sx, sy, sz);
    hull.position.set(c.x * (1 - sx), c.y * (1 - sy), c.z * (1 - sz));
    m.add(hull);
  }
  return m;
}
export const box = (w: number, h: number, d: number, color: number, ink = 0.04) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); return mesh(g, toon(color), ink); };
export const cyl = (rt: number, rb: number, h: number, color: number, segs = 14, ink = 0.04) => { const g = new THREE.CylinderGeometry(rt, rb, h, segs); g.translate(0, h / 2, 0); return mesh(segs < 8 ? faceted(g) : g, toon(color), ink); };
export const cone = (r: number, h: number, color: number, segs = 12, ink = 0.04) => { const g = new THREE.ConeGeometry(r, h, segs); if (segs === 4) g.rotateY(PI / 4); g.translate(0, h / 2, 0); return mesh(segs < 8 ? faceted(g) : g, toon(color), ink); };
export const ball = (r: number, color: number, low = false, ink = 0.04) => mesh(low ? faceted(new THREE.IcosahedronGeometry(r, 1)) : new THREE.SphereGeometry(r, 16, 12), toon(color), ink);
export const torus = (r: number, tube: number, color: number, seg1 = 10, seg2 = 28, arc = TAU, ink = 0.03) => mesh(new THREE.TorusGeometry(r, tube, seg1, seg2, arc), toon(color), ink);
export const disc = (r: number, color: number, y = 0, segs = 40) => { const g = new THREE.CircleGeometry(r, segs); g.rotateX(-PI / 2); g.translate(0, y, 0); return new THREE.Mesh(g, toon(color)); };
export const slab = (w: number, d: number, color: number, y = 0) => { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-PI / 2); g.translate(0, y, 0); return new THREE.Mesh(g, toon(color)); };
/** 立在地上的薄片（纸片布景）：w×h 的平面，底边在 y=0，可贴 canvas 纹理 */
export function card(w: number, h: number, mat: THREE.Material): THREE.Mesh {
  const g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0);
  const m = new THREE.Mesh(g, mat); return m;
}
export function put<T extends THREE.Object3D>(parent: THREE.Object3D, o: T, x = 0, y = 0, z = 0, ry = 0, s = 1): T {
  o.position.set(x, y, z); o.rotation.y = ry; if (s !== 1) o.scale.multiplyScalar(s); parent.add(o); return o;
}
export function setOp(o: THREE.Object3D, a: number) {
  const alpha = clamp(a);
  o.traverse(x => {
    const m = (x as THREE.Mesh).material as THREE.Material | undefined;
    if (m && !isInk(m)) { m.transparent = true; m.opacity = alpha; }
  });
  o.visible = alpha > 0.01;
}
export function tintAll(o: THREE.Object3D, color: number) {
  o.traverse(x => {
    const m = (x as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined;
    if (m && !isInk(m) && m.color) { const c = m.clone(); c.color.setHex(color); (x as THREE.Mesh).material = c; }
  });
}

/* ───────────── Canvas 纹理 & 贴片粒子 ───────────── */
export function canvasTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, srgb = true): THREE.CanvasTexture {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export type FxName = 'star' | 'glow' | 'heart' | 'note' | 'bubble' | 'spark' | 'ring' | 'leaf' | 'page' | 'firefly' | 'smoke' | 'shard' | 'zzz' | 'cross';
const fxCache = new Map<string, THREE.Texture>();
export function fxTex(name: FxName): THREE.Texture {
  const got = fxCache.get(name); if (got) return got;
  const S = 64;
  const t = canvasTex(S, S, c => {
    const rad = (stops: [number, string][], r = S / 2) => { const g = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, r); stops.forEach(s => g.addColorStop(s[0], s[1])); c.fillStyle = g; c.fillRect(0, 0, S, S); };
    c.lineJoin = 'round';
    switch (name) {
      case 'glow': rad([[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']]); break;
      case 'firefly': rad([[0, 'rgba(255,255,255,1)'], [0.18, 'rgba(255,255,255,0.9)'], [0.5, 'rgba(255,255,255,0.18)'], [1, 'rgba(255,255,255,0)']]); break;
      case 'smoke': rad([[0, 'rgba(255,255,255,0.7)'], [0.6, 'rgba(255,255,255,0.25)'], [1, 'rgba(255,255,255,0)']]); break;
      case 'star': {
        c.fillStyle = '#fff'; c.beginPath();
        for (let i = 0; i < 10; i++) { const r = i % 2 ? 11 : 28, a = (i / 10) * TAU - PI / 2; c.lineTo(S / 2 + Math.cos(a) * r, S / 2 + Math.sin(a) * r); }
        c.closePath(); c.fill(); break;
      }
      case 'spark': {
        c.fillStyle = '#fff'; c.beginPath();
        for (let i = 0; i < 8; i++) { const r = i % 2 ? 5 : 30, a = (i / 8) * TAU; c.lineTo(S / 2 + Math.cos(a) * r, S / 2 + Math.sin(a) * r); }
        c.closePath(); c.fill(); break;
      }
      case 'heart': {
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(32, 56);
        c.bezierCurveTo(4, 36, 6, 8, 32, 20); c.bezierCurveTo(58, 8, 60, 36, 32, 56); c.fill(); break;
      }
      case 'note': {
        c.fillStyle = '#fff'; c.beginPath(); c.ellipse(22, 48, 11, 8, -0.4, 0, TAU); c.fill();
        c.fillRect(30, 10, 5, 40); c.beginPath(); c.moveTo(30, 10); c.quadraticCurveTo(52, 16, 48, 34); c.quadraticCurveTo(46, 22, 35, 20); c.fill(); break;
      }
      case 'bubble': {
        c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 3; c.beginPath(); c.arc(32, 32, 27, 0, TAU); c.stroke();
        rad([[0, 'rgba(255,255,255,0.05)'], [0.75, 'rgba(255,255,255,0.12)'], [0.95, 'rgba(255,255,255,0.5)'], [1, 'rgba(255,255,255,0)']], 30);
        c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.ellipse(21, 20, 6, 3.5, -0.7, 0, TAU); c.fill(); break;
      }
      case 'ring': { c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(32, 32, 26, 0, TAU); c.stroke(); break; }
      case 'leaf': { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(10, 54); c.quadraticCurveTo(10, 10, 54, 10); c.quadraticCurveTo(54, 54, 10, 54); c.fill(); break; }
      case 'page': { c.fillStyle = '#fff'; c.fillRect(14, 8, 36, 48); c.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 6; i++) c.fillRect(19, 16 + i * 6, 26 - (i % 2) * 8, 2); break; }
      case 'shard': { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(32, 4); c.lineTo(56, 40); c.lineTo(36, 60); c.lineTo(10, 30); c.closePath(); c.fill(); break; }
      case 'zzz': { c.fillStyle = '#fff'; c.font = 'bold 44px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Z', 32, 34); break; }
      case 'cross': { c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 12); c.lineTo(52, 52); c.moveTo(52, 12); c.lineTo(12, 52); c.stroke(); break; }
    }
  });
  fxCache.set(name, t);
  return t;
}
/** 朝向镜头的贴片（Sprite）——用于粒子/光斑/音符等 */
export function sprite(name: FxName, size = 1, color = 0xffffff, additive = false, opacity = 1): THREE.Sprite {
  const m = new THREE.SpriteMaterial({ map: fxTex(name), color, transparent: true, opacity, depthWrite: false, fog: !additive, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
  const s = new THREE.Sprite(m); s.scale.setScalar(size); s.renderOrder = 5; return s;
}
export const spOp = (s: THREE.Sprite, a: number) => { s.material.opacity = clamp(a); s.visible = a > 0.01; };

/* ───────────── 天空与星 ───────────── */
export function makeSky(): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: { top: { value: new THREE.Vector3() }, hor: { value: new THREE.Vector3() }, low: { value: new THREE.Vector3() } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 top; uniform vec3 hor; uniform vec3 low; varying vec3 vDir;
void main(){ float y = normalize(vDir).y; vec3 c = y > 0.0 ? mix(hor, top, pow(y, 0.6)) : mix(hor, low, pow(min(-y*4.0,1.0), 0.7)); gl_FragColor = vec4(c,1.0); }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(700, 24, 16), mat);
  m.renderOrder = -10; m.frustumCulled = false; return m;
}
export function makeStars(): THREE.Points {
  const pos: number[] = [];
  for (let i = 0; i < 600; i++) {
    const a = rnd(i * 1.7) * TAU, e = Math.asin(0.03 + rnd(i * 3.1 + 5) * 0.95), r = 650;
    pos.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 2.4, sizeAttenuation: false, depthTest: false, depthWrite: false, fog: false, transparent: true }));
  p.renderOrder = -9; p.frustumCulled = false; return p;
}

/* ───────────── 三维文字牌 ───────────── */
export const FONT = {
  brush: '"MV Brush","Ma Shan Zheng","KaiTi","STKaiti",serif',
  cute: '"MV Cute","ZCOOL KuaiLe","PingFang SC","Microsoft YaHei",sans-serif',
  hei: '"MV Hei","ZCOOL QingKe HuangYou","PingFang SC","Microsoft YaHei",sans-serif',
  serif: '"MV Serif","Noto Serif SC","Songti SC","SimSun",serif',
};
export interface TxtOpt { font?: string; color?: string; stroke?: string; sw?: number; vertical?: boolean; px?: number; sp?: number; weight?: string; shadow?: boolean; top?: boolean; rough?: boolean }
/** 生成一块文字平面：h = 单字高度（世界单位）。top=true 时不做深度测试（永远浮在最上层） */
export function txt(s: string, h: number, o: TxtOpt = {}): THREE.Mesh {
  const px = o.px ?? 140, font = `${o.weight ?? '400'} ${px}px ${o.font ?? FONT.brush}`;
  const probe = document.createElement('canvas').getContext('2d')!; probe.font = font;
  const chars = [...s];
  const sp = (o.sp ?? 0) * px, pad = px * 0.3 + (o.sw ?? 0) * px * 2;
  const ws = chars.map(ch => probe.measureText(ch).width);
  let W: number, H: number;
  if (o.vertical) { W = px + pad * 2; H = chars.length * px * 1.04 + sp * (chars.length - 1) + pad * 2; }
  else { W = ws.reduce((a, b) => a + b, 0) + sp * (chars.length - 1) + pad * 2; H = px * 1.25 + pad * 2; }
  const cv = document.createElement('canvas'); cv.width = Math.ceil(W); cv.height = Math.ceil(H);
  const g = cv.getContext('2d')!;
  g.font = font; g.textBaseline = 'middle'; g.textAlign = 'center'; g.lineJoin = 'round';
  let x = pad, y = pad;
  chars.forEach((ch, i) => {
    const cx = o.vertical ? W / 2 : x + ws[i] / 2, cy = o.vertical ? y + px * 0.52 : H / 2;
    if (o.stroke) { g.strokeStyle = o.stroke; g.lineWidth = (o.sw ?? 0.08) * px * 2; g.strokeText(ch, cx, cy); }
    g.fillStyle = o.color ?? '#fff'; g.fillText(ch, cx, cy);
    if (o.vertical) y += px * 1.04 + sp; else x += ws[i] + sp;
  });
  if (o.rough) {
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < (W * H) / 1100; i++) { g.fillStyle = `rgba(0,0,0,${0.3 + rnd(i) * 0.4})`; g.fillRect(rnd(i * 3.1) * W, rnd(i * 5.3) * H, 2 + rnd(i * 7.7) * px * 0.12, 1 + rnd(i * 9.1) * 2); }
  }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const k = h / px;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: !o.top, side: THREE.DoubleSide, fog: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W * k, H * k), mat);
  m.renderOrder = o.top ? 40 : 20;
  if (o.shadow) {
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(W * k, H * k), new THREE.MeshBasicMaterial({ map: tex, color: 0x000000, transparent: true, opacity: 0.5, depthWrite: false, depthTest: !o.top, side: THREE.DoubleSide, fog: false }));
    sh.position.set(h * 0.06, -h * 0.06, -0.02); sh.renderOrder = m.renderOrder - 1; m.add(sh);
  }
  m.userData.w = W * k; m.userData.h = H * k;
  return m;
}
/** 砸入：at 时刻从 from 倍缩放砸到 s，并淡入 */
export function slam(o: THREE.Object3D, t: number, at: number, s = 1, dur = 0.2, from = 2.6) {
  if (t < at) { o.visible = false; return 0; }
  o.visible = true;
  const p = seg(t, at, at + dur);
  const k = lerp(from, 1, eo(p)) * (1 + 0.05 * Math.sin(p * PI));
  o.scale.setScalar(s * k);
  setOp(o, clamp(p * 4));
  return 1 - p;
}

/* ───────────── 镜头 & 镜头表 ───────────── */
export type V3 = [number, number, number];
export interface CamState { p: V3; l: V3; fov: number; roll: number }
export const cam = (p: V3, l: V3, fov = 38, roll = 0): CamState => ({ p, l, fov, roll });
const mix3 = (a: V3, b: V3, e: number): V3 => [lerp(a[0], b[0], e), lerp(a[1], b[1], e), lerp(a[2], b[2], e)];
export const mixCam = (a: CamState, b: CamState, e: number): CamState => ({ p: mix3(a.p, b.p, e), l: mix3(a.l, b.l, e), fov: lerp(a.fov, b.fov, e), roll: lerp(a.roll, b.roll, e) });
/** 平滑推拉：u∈[0,1]，k 控制缓动比例 */
export const glide = (a: CamState, b: CamState, u: number, k = 0.6): CamState => mixCam(a, b, lerp(clamp(u), smooth(u), k));

export interface Hud { flash: number; flashCol: string; fade: number; bars: number; shake: number; tint: string; vignette: number }
export interface Frame { t: number; lt: number; u: number; dur: number; bt: BeatInfo; hud: Hud }
export interface ShotDef { id: string; a: number; b: number; look: LookName; build: (k: Kit) => (f: Frame) => CamState }
export const SHOTS: ShotDef[] = [];
export function shot(id: string, a: number, b: number, look: LookName, build: ShotDef['build']) { SHOTS.push({ id, a, b, look, build }); }

/** 一个镜头的容器：根节点 + 这镜里的角色/道具列表 */
export class Kit {
  root = new THREE.Group();
  actors: Billboard[] = [];
  faces: Faceable[] = [];
  constructor(public seed: number) {}
  add<T extends THREE.Object3D>(o: T, x = 0, y = 0, z = 0, ry = 0, s = 1): T { return put(this.root, o, x, y, z, ry, s); }
  r(i: number) { return rnd(i * 7.13 + this.seed * 0.37); }
}
export interface Billboard { begin(): void; commit(cam: THREE.Camera, tint: THREE.Vector3): void }
export interface Faceable { face(cam: THREE.Camera, tint: THREE.Vector3): void }
