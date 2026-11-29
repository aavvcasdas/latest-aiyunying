import * as THREE from 'three';
import atlasUrl from '../assets/cast_atlas.png';
import atlasJson from '../assets/cast_atlas.json';
import actionsJson from '../assets/cast_actions.json';
import { BEAT, T0 } from './lyrics';

/* ───────── 数学 ───────── */
export const TAU = Math.PI * 2, PI = Math.PI;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const eo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const ei = (x: number) => Math.pow(clamp(x), 3);
export const eio = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const back = (x: number) => { x = clamp(x); const c = 2.2; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const elastic = (x: number) => { x = clamp(x); return x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -9 * x) * Math.sin((x * 8 - 0.75) * 2.1) + 1; };
export const hit = (t: number, at: number, dur = 0.35) => (t < at ? 0 : Math.max(0, 1 - (t - at) / dur));
export const pop = (t: number, at: number, dur = 0.28) => back(seg(t, at, at + dur));
export const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const many = <T,>(n: number, f: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => f(i));
export const beatPhase = (t: number) => { const x = ((t - T0) / BEAT) % 1; return x < 0 ? x + 1 : x; };
export const beatPulse = (t: number, sharp = 5) => Math.exp(-beatPhase(t) * sharp);
export const beatIdx = (t: number) => Math.floor((t - T0) / BEAT);
export const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

/* ───────── 天光预设 ───────── */
export interface Look { top: number; hor: number; low: number; fog: [number, number]; sun: number; sunI: number; dir: [number, number, number]; amb: number; ambI: number; }
export const LOOKS = {
  study: { top: 0x1a0f0a, hor: 0x5a2e14, low: 0x2a140a, fog: [30, 120], sun: 0xffc98a, sunI: 2.6, dir: [0.4, 0.9, 0.5], amb: 0x6a4a3a, ambI: 1.4 },
  day: { top: 0x3e86de, hor: 0xbfe0f7, low: 0xd8eefc, fog: [45, 340], sun: 0xfff2d2, sunI: 2.5, dir: [0.5, 0.8, 0.5], amb: 0xbcd0ff, ambI: 1.6 },
  forest: { top: 0x12343a, hor: 0x4f8a6a, low: 0x24462e, fog: [10, 60], sun: 0xd8ffb0, sunI: 1.9, dir: [0.3, 0.9, 0.3], amb: 0x4f8a78, ambI: 1.4 },
  cave: { top: 0x06010a, hor: 0x2a060e, low: 0x120308, fog: [5, 30], sun: 0xff7080, sunI: 1.6, dir: [0.2, 0.9, 0.6], amb: 0x552236, ambI: 1.1 },
  sea: { top: 0x0b3f86, hor: 0x2aa3c8, low: 0x14537a, fog: [10, 90], sun: 0xb8f2ff, sunI: 2.0, dir: [0.1, 1, 0.2], amb: 0x3a9fd0, ambI: 1.7 },
  deep: { top: 0x020a1e, hor: 0x0c3a6a, low: 0x041224, fog: [6, 40], sun: 0x7ad0ff, sunI: 1.6, dir: [0.1, 1, 0.2], amb: 0x1f5a90, ambI: 1.6 },
  stage: { top: 0x120a18, hor: 0x5a1842, low: 0x1a0a14, fog: [20, 110], sun: 0xffe2b0, sunI: 2.6, dir: [0.2, 0.8, 0.8], amb: 0x7a5568, ambI: 1.3 },
  night: { top: 0x070b2e, hor: 0x39408f, low: 0x141a4a, fog: [30, 220], sun: 0xb4c8ff, sunI: 2.0, dir: [-0.4, 0.75, 0.5], amb: 0x5f6ac8, ambI: 1.7 },
  magic: { top: 0x2c1763, hor: 0xb960d6, low: 0x4a2a80, fog: [25, 200], sun: 0xf3b6ff, sunI: 2.0, dir: [0.4, 0.7, 0.6], amb: 0x7a5fd8, ambI: 1.5 },
  gold: { top: 0x6a3a10, hor: 0xffd27a, low: 0xb07a30, fog: [30, 200], sun: 0xfff0c0, sunI: 2.8, dir: [-0.5, 0.6, 0.5], amb: 0xc09060, ambI: 1.5 },
  crimson: { top: 0x1a0106, hor: 0xb80e1e, low: 0x4a0410, fog: [24, 160], sun: 0xffd8d8, sunI: 2.5, dir: [0.3, 0.8, 0.7], amb: 0x90202e, ambI: 1.5 },
  magenta: { top: 0x2a0320, hor: 0xe61082, low: 0x6a0a40, fog: [26, 200], sun: 0xffffff, sunI: 2.4, dir: [0.2, 0.8, 0.8], amb: 0xc84090, ambI: 1.6 },
  dawn: { top: 0x4f7ed8, hor: 0xffc9a8, low: 0xffe6cf, fog: [45, 320], sun: 0xfff4d6, sunI: 2.6, dir: [0.5, 0.75, 0.5], amb: 0xd4ccff, ambI: 1.7 },
  black: { top: 0x000000, hor: 0x05030a, low: 0x000000, fog: [8, 50], sun: 0xffffff, sunI: 1.8, dir: [0.2, 0.9, 0.5], amb: 0x404050, ambI: 1.2 },
} satisfies Record<string, Look>;
export type LookName = keyof typeof LOOKS;

/* ───────── 卡通材质 / 墨线 ───────── */
let grad: THREE.DataTexture | null = null;
function gradMap() {
  if (!grad) { grad = new THREE.DataTexture(new Uint8Array([90, 90, 185, 255]), 4, 1, THREE.RedFormat); grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true; }
  return grad;
}
const toonCache = new Map<number, THREE.MeshToonMaterial>();
export function toon(color: number) { let m = toonCache.get(color); if (!m) { m = new THREE.MeshToonMaterial({ color, gradientMap: gradMap() }); toonCache.set(color, m); } return m; }
export const glowMat = (color: number, opacity = 1, additive = false) =>
  new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, fog: !additive, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
const inkMat = new THREE.MeshBasicMaterial({ color: 0x0b0a0c, side: THREE.BackSide });
export function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, ink = 0.04): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  if (ink > 0) {
    geo.computeBoundingBox(); const bb = geo.boundingBox!, size = new THREE.Vector3(), c = new THREE.Vector3(); bb.getSize(size); bb.getCenter(c);
    const hull = new THREE.Mesh(geo, inkMat);
    const sx = size.x > 1e-3 ? 1 + 2 * ink / size.x : 1, sy = size.y > 1e-3 ? 1 + 2 * ink / size.y : 1, sz = size.z > 1e-3 ? 1 + 2 * ink / size.z : 1;
    hull.scale.set(sx, sy, sz); hull.position.set(c.x * (1 - sx), c.y * (1 - sy), c.z * (1 - sz)); m.add(hull);
  }
  return m;
}
export const box = (w: number, h: number, d: number, color: number, ink = 0.04) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); return mesh(g, toon(color), ink); };
export const cyl = (rt: number, rb: number, h: number, color: number, segs = 14, ink = 0.04) => { const g = new THREE.CylinderGeometry(rt, rb, h, segs); g.translate(0, h / 2, 0); return mesh(g, toon(color), ink); };
export const cone = (r: number, h: number, color: number, segs = 12, ink = 0.04) => { const g = new THREE.ConeGeometry(r, h, segs); if (segs === 4) g.rotateY(PI / 4); g.translate(0, h / 2, 0); return mesh(g, toon(color), ink); };
export const ball = (r: number, color: number, ink = 0.04) => mesh(new THREE.SphereGeometry(r, 18, 12), toon(color), ink);
export const disc = (r: number, color: number, y = 0) => { const g = new THREE.CircleGeometry(r, 48); g.rotateX(-PI / 2); g.translate(0, y, 0); return new THREE.Mesh(g, toon(color)); };
export function put<T extends THREE.Object3D>(parent: THREE.Object3D, o: T, x = 0, y = 0, z = 0, ry = 0, s = 1): T { o.position.set(x, y, z); o.rotation.y = ry; if (s !== 1) o.scale.multiplyScalar(s); parent.add(o); return o; }
export function setOp(o: THREE.Object3D, a: number) {
  const alpha = clamp(a);
  o.traverse(x => {
    const mesh = x as THREE.Mesh;
    let m = mesh.material as THREE.Material | undefined;
    if (m && m !== inkMat) {
      // Do not fade the global toon cache and contaminate later shots.
      if (!mesh.userData.localOpacityMaterial) { m = m.clone(); mesh.material = m; mesh.userData.localOpacityMaterial = true; }
      m.transparent = true; m.opacity = alpha;
    }
  });
  o.visible = alpha > 0.01;
}
export function ground(size: number, color: number) { const g = new THREE.PlaneGeometry(size, size); g.rotateX(-PI / 2); return new THREE.Mesh(g, toon(color)); }
export function tree(h: number, trunk = 0x5a3a24, leaf = 0x2f7a4a, leaf2 = 0x3f9a5a) {
  const g = new THREE.Group(); put(g, cyl(h * 0.06, h * 0.08, h * 0.35, trunk, 8));
  put(g, cone(h * 0.32, h * 0.45, leaf, 8), 0, h * 0.25); put(g, cone(h * 0.26, h * 0.4, leaf2, 8), 0, h * 0.5); put(g, cone(h * 0.18, h * 0.35, leaf, 8), 0, h * 0.72);
  return g;
}

/* ───────── Canvas 贴图、粒子、天空 ───────── */
export function canvasTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export type FxName = 'glow' | 'star' | 'heart' | 'note' | 'bubble' | 'ring' | 'petal' | 'smoke' | 'leaf' | 'spark' | 'drop';
const fxCache = new Map<string, THREE.Texture>();
export function fxTex(name: FxName): THREE.Texture {
  const h = fxCache.get(name); if (h) return h;
  const S = 64;
  const t = canvasTex(S, S, c => {
    const radial = (stops: [number, string][]) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); stops.forEach(([o, col]) => g.addColorStop(o, col)); c.fillStyle = g; c.fillRect(0, 0, S, S); };
    if (name === 'glow') radial([[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,.5)'], [1, 'rgba(255,255,255,0)']]);
    else if (name === 'smoke') radial([[0, 'rgba(255,255,255,.85)'], [0.6, 'rgba(255,255,255,.3)'], [1, 'rgba(255,255,255,0)']]);
    else if (name === 'drop') radial([[0, 'rgba(255,255,255,1)'], [0.5, 'rgba(255,255,255,.9)'], [0.8, 'rgba(255,255,255,.5)'], [1, 'rgba(255,255,255,0)']]);
    else if (name === 'spark') radial([[0, 'rgba(255,255,255,1)'], [0.2, 'rgba(255,255,255,.9)'], [0.5, 'rgba(255,255,255,.1)'], [1, 'rgba(255,255,255,0)']]);
    else if (name === 'star') { radial([[0, 'rgba(255,255,255,.9)'], [0.3, 'rgba(255,244,190,.4)'], [1, 'rgba(255,220,120,0)']]); c.translate(32, 32); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(3, -3, 30, 0); c.quadraticCurveTo(3, 3, 0, 30); c.quadraticCurveTo(-3, 3, -30, 0); c.quadraticCurveTo(-3, -3, 0, -30); c.fill(); }
    else if (name === 'heart') { c.translate(32, 34); c.beginPath(); c.moveTo(0, 20); c.bezierCurveTo(-36, -4, -18, -32, 0, -10); c.bezierCurveTo(18, -32, 36, -4, 0, 20); c.fillStyle = '#ff5c8a'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#3a1028'; c.stroke(); }
    else if (name === 'note') { c.strokeStyle = '#14213d'; c.fillStyle = '#9ff0ff'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); c.moveTo(33, 44); c.lineTo(33, 10); c.lineTo(52, 18); c.lineTo(52, 30); c.lineTo(33, 22); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(23, 46, 11, 8, -0.4, 0, 7); c.fill(); c.stroke(); }
    else if (name === 'bubble') { c.beginPath(); c.arc(32, 32, 26, 0, 7); c.fillStyle = 'rgba(190,235,255,.2)'; c.fill(); c.lineWidth = 3.5; c.strokeStyle = 'rgba(235,250,255,.95)'; c.stroke(); c.beginPath(); c.arc(32, 32, 18, 3.5, 4.6); c.lineWidth = 4.5; c.strokeStyle = '#fff'; c.stroke(); }
    else if (name === 'ring') { c.beginPath(); c.arc(32, 32, 27, 0, 7); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke(); }
    else if (name === 'petal') { c.translate(32, 32); c.rotate(0.6); c.fillStyle = '#ffb3cf'; c.beginPath(); c.ellipse(0, 0, 22, 11, 0, 0, 7); c.fill(); c.fillStyle = '#ff7fae'; c.beginPath(); c.ellipse(8, 0, 9, 5, 0, 0, 7); c.fill(); }
    else if (name === 'leaf') { c.translate(32, 32); c.rotate(-0.5); c.fillStyle = '#7fd06a'; c.beginPath(); c.ellipse(0, 0, 24, 11, 0, 0, 7); c.fill(); c.strokeStyle = '#1f6b3a'; c.lineWidth = 3; c.stroke(); }
  });
  fxCache.set(name, t); return t;
}
export function sprite(name: FxName, size = 1, color = 0xffffff, additive = false, opacity = 1): THREE.Sprite {
  const m = new THREE.SpriteMaterial({ map: fxTex(name), color, transparent: true, opacity, depthWrite: false, fog: !additive, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
  const s = new THREE.Sprite(m); s.scale.set(size, size, 1); return s;
}
/** 一团粒子：每帧用 f(i, t) 返回位置/大小/透明度 */
export class Particles {
  group = new THREE.Group(); items: THREE.Sprite[];
  constructor(n: number, name: FxName, size: number, color = 0xffffff, additive = false) {
    this.items = many(n, () => sprite(name, size, color, additive));
    this.items.forEach(s => this.group.add(s));
  }
  each(f: (s: THREE.Sprite, i: number) => void) { this.items.forEach(f); }
}

export function makeSky(): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, low: { value: new THREE.Color() }, stars: { value: 0 } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 top; uniform vec3 hor; uniform vec3 low; uniform float stars; varying vec3 vDir;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
void main(){ vec3 d = normalize(vDir); float h = d.y;
 vec3 col = h > 0.0 ? mix(hor, top, pow(clamp(h,0.0,1.0), 0.6)) : mix(hor, low, clamp(-h*3.0,0.0,1.0));
 if (stars > 0.0 && h > 0.02) { vec2 g = floor(d.xz / max(d.y,0.05) * 60.0); float s = hash(g); float st = step(0.985, s) * stars; col += st * vec3(1.0); }
 gl_FragColor = vec4(col, 1.0); }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), mat); m.renderOrder = -10; m.frustumCulled = false; return m;
}

/* ───────── 文字卡片（3D 平面） ───────── */
export interface TextOpts { font?: string; size?: number; color?: string; stroke?: string; strokeW?: number; shadow?: string; pad?: number; bg?: string; rotate?: number; }
export function textCard(text: string, o: TextOpts = {}): THREE.Mesh {
  const font = o.font ?? 'MV Cute', size = o.size ?? 96, pad = o.pad ?? 24;
  const meas = document.createElement('canvas').getContext('2d')!; meas.font = `${size}px "${font}", "ZCOOL KuaiLe", sans-serif`;
  const tw = Math.ceil(meas.measureText(text).width);
  const W = tw + pad * 2 + (o.strokeW ?? 0) * 2, H = Math.ceil(size * 1.35) + pad * 2;
  const tex = canvasTex(W, H, c => {
    if (o.bg) { c.fillStyle = o.bg; c.fillRect(0, 0, W, H); }
    c.font = `${size}px "${font}", "ZCOOL KuaiLe", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (o.shadow) { c.shadowColor = o.shadow; c.shadowBlur = size * 0.25; }
    if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.strokeW ?? size * 0.12; c.strokeStyle = o.stroke; c.strokeText(text, W / 2, H / 2 + size * 0.04); }
    c.shadowBlur = 0; c.fillStyle = o.color ?? '#fff'; c.fillText(text, W / 2, H / 2 + size * 0.04);
  });
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W / 100, H / 100), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false }));
  if (o.rotate) m.rotation.z = o.rotate;
  m.renderOrder = 20; return m;
}

/* ───────── 像素角色 ───────── */
type Rect = [number, number, number, number];
const META = atlasJson as unknown as { w: number; h: number; s: Record<string, Rect> };
const ACTIONS = (actionsJson as unknown as { actions: Record<string, Record<string, { fps: number; loop: boolean; frames: string[] }>> }).actions;
export type CharId = 'whale' | 'gpt' | 'claude' | 'gemini' | 'kimi' | 'doubao' | 'qwen' | 'zai';
export type Wear = 'none' | 'hood' | 'crown' | 'tiara' | 'veil' | 'witchhat' | 'ears';
const SETS: Record<CharId, { walk: string; front: [string, string]; side?: string }> = {
  whale: { walk: 'walk_whale_', front: ['whale_idle', 'whale_blink'] },
  claude: { walk: 'walk_claude_', front: ['claude_front_0', 'claude_front_1'], side: 'claude_side_0' },
  kimi: { walk: 'walk_kimi_', front: ['kimi_front_0', 'kimi_front_1'], side: 'kimi_side_0' },
  gemini: { walk: 'walk_gemini_', front: ['gemini_front_0', 'gemini_front_1'], side: 'gemini_side_0' },
  qwen: { walk: 'walk_qwen_', front: ['qwen_front_0', 'qwen_front_1'], side: 'qwen_side_0' },
  zai: { walk: 'walk_zai_', front: ['zai_front_0', 'zai_front_1'], side: 'zai_side_0' },
  doubao: { walk: 'walk_doubao_big_', front: ['doubao_cage_0', 'doubao_cage_1'] },
  gpt: { walk: 'gpt_fly_', front: ['gpt_boss_idle', 'gpt_boss_blink'] },
};
const framesIn = (p: string) => { let n = 0; while (META.s[`${p}${n}`]) n++; return n; };

interface Frame { tex: THREE.CanvasTexture; w: number; h: number; cx: number; top: number; hw: number; }
let atlasImg: HTMLImageElement | null = null;
let atlasPix: Uint8ClampedArray | null = null;
export const atlasReady = () => !!atlasImg;
export function loadAtlas(): Promise<void> {
  if (atlasImg) return Promise.resolve();
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
      const c = cv.getContext('2d', { willReadFrequently: true })!; c.drawImage(img, 0, 0);
      atlasPix = c.getImageData(0, 0, img.width, img.height).data; atlasImg = img; res();
    };
    img.onerror = () => rej(new Error('atlas load failed')); img.src = atlasUrl;
  });
}
const MARGIN = 22;
const frameCache = new Map<string, Frame>();
const R = (c: CanvasRenderingContext2D, col: string, x: number, y: number, w: number, h: number) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
function drawWear(c: CanvasRenderingContext2D, wear: Wear, cx: number, top: number, hw: number, H: number, sil: boolean) {
  if (wear === 'none') return;
  const x = Math.round(cx), y = Math.round(top);
  if (sil) { c.globalCompositeOperation = 'source-over'; }
  if (wear === 'crown') {
    R(c, '#7a4a12', x - 7, y - 6, 15, 10); R(c, '#ffd166', x - 6, y - 1, 13, 4);
    R(c, '#ffd166', x - 6, y - 4, 3, 3); R(c, '#fff3b0', x - 1, y - 6, 3, 5); R(c, '#ffd166', x + 4, y - 4, 3, 3); R(c, '#e63946', x - 1, y, 3, 2);
  } else if (wear === 'tiara') {
    R(c, '#5a6988', x - 7, y + 1, 15, 4); R(c, '#eef6ff', x - 6, y + 2, 13, 2); R(c, '#7fe0ff', x - 1, y - 2, 3, 4); R(c, '#fff', x, y - 1, 1, 1);
  } else if (wear === 'ears') {
    for (const s of [-1, 1]) { const ex = Math.round(cx + s * hw * 0.3); for (let i = 0; i < 12; i++) R(c, '#3a2a3e', ex - Math.floor((12 - i) / 2), y + 6 - i, 12 - i, 1); for (let i = 2; i < 8; i++) R(c, '#9a6a8a', ex - Math.floor((7 - i) / 2), y + 5 - i, 7 - i, 1); }
  } else if (wear === 'witchhat') {
    R(c, '#1c0f2e', x - 16, y + 2, 33, 4); for (let i = 0; i < 20; i++) R(c, i % 7 === 3 ? '#4a2380' : '#2a1448', x - 10 + Math.floor(i / 2), y + 1 - i, 21 - i, 1); R(c, '#ffd166', x - 9, y - 1, 19, 2);
  } else if (wear === 'hood') {
    const r = Math.round(hw / 2) + 2, cy = y + r - 3;
    for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) { const d = xx * xx + yy * yy; if (d <= r * r && yy < 1) R(c, d > (r - 1.8) * (r - 1.8) ? '#8f1423' : '#e63946', x + xx, cy + yy, 1, 1); }
    // 披风：从肩后垂到脚
    const y0 = cy, y1 = H - 14;
    for (let yy = y0; yy <= y1; yy++) { const half = Math.round(r - 5 + (yy - y0) * 0.16); R(c, '#e63946', x - half, yy, half * 2, 1); R(c, '#8f1423', x - half - 1, yy, 2, 1); R(c, '#8f1423', x + half - 1, yy, 2, 1); if ((yy - y0) % 6 === 5) R(c, '#c22a3a', x - half + 3, yy, half * 2 - 6, 1); }
  } else if (wear === 'veil') {
    const r = Math.round(hw / 2) + 6;
    for (let yy = 0; yy < H * 0.55; yy++) { const half = Math.round(r - 2 + yy * 0.25); if (yy % 2 === 0) R(c, 'rgba(255,255,255,.55)', x - half, y - 2 + yy, half * 2, 1); }
    R(c, '#ffd166', x - 6, y - 1, 13, 2); R(c, '#ff9ec4', x - 1, y - 4, 3, 3);
  }
}
export function getFrame(key: string, wear: Wear = 'none', sil = false): Frame {
  const id = `${key}|${wear}|${sil ? 1 : 0}`;
  const h0 = frameCache.get(id); if (h0) return h0;
  const r = META.s[key]; if (!r) throw new Error('no sprite ' + key);
  const [x0, y0, w, h] = r; const img = atlasImg!, pix = atlasPix!;
  let top = h, bot = 0, minX = w, maxX = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (pix[((y0 + y) * img.width + x0 + x) * 4 + 3] > 100) { if (y < top) top = y; if (y > bot) bot = y; if (x < minX) minX = x; if (x > maxX) maxX = x; }
  if (top > bot) { top = 0; bot = h - 1; minX = 0; maxX = w - 1; }
  // 头部宽度（顶部 30%）
  let hminX = w, hmaxX = 0; for (let y = top; y < top + (bot - top) * 0.3; y++) for (let x = 0; x < w; x++) if (pix[((y0 + y) * img.width + x0 + x) * 4 + 3] > 100) { if (x < hminX) hminX = x; if (x > hmaxX) hmaxX = x; }
  const W = (maxX - minX + 1) + MARGIN * 2, H = (bot - top + 1) + MARGIN;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!; c.imageSmoothingEnabled = false;
  const cx = (hminX + hmaxX) / 2 - minX + MARGIN, hw = Math.max(8, hmaxX - hminX);
  const back = wear === 'hood' || wear === 'veil';
  if (back) drawWear(c, wear, cx, MARGIN, hw, H, sil);
  c.drawImage(img, x0 + minX, y0 + top, maxX - minX + 1, bot - top + 1, MARGIN, MARGIN, maxX - minX + 1, bot - top + 1);
  if (!back) drawWear(c, wear, cx, MARGIN, hw, H, sil);
  if (sil) { c.globalCompositeOperation = 'source-in'; c.fillStyle = '#14101e'; c.fillRect(0, 0, W, H); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const f = { tex, w: W, h: H, cx, top: MARGIN, hw }; frameCache.set(id, f); return f;
}

const cardGeo = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
const shadowGeo = new THREE.CircleGeometry(0.5, 20).rotateX(-PI / 2);
export const PX = 0.022; // 每像素世界单位（86px 角色 ≈ 1.9 单位高）

export class Actor {
  holder = new THREE.Group();
  bill = new THREE.Group();
  private card: THREE.Mesh;
  private mat: THREE.MeshBasicMaterial;
  private shadow: THREE.Mesh;
  wear: Wear = 'none'; sil = false; flip = false; px = PX;
  private mode: { kind: 'idle' } | { kind: 'walk'; speed: number } | { kind: 'act'; name: string; t0: number } | { kind: 'key'; key: string } = { kind: 'idle' };
  bob = 0; faceCam = true; yaw = 0; seed = 0;
  constructor(public id: CharId, wear: Wear = 'none') {
    this.wear = wear; this.seed = rnd(id.charCodeAt(0)*7+id.length)*100;
    this.mat = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, depthWrite: true });
    this.card = new THREE.Mesh(cardGeo, this.mat); this.card.renderOrder = 5;
    this.shadow = new THREE.Mesh(shadowGeo, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false }));
    this.shadow.position.y = 0.012; this.shadow.renderOrder = 1;
    this.bill.add(this.card); this.holder.add(this.bill); this.holder.add(this.shadow);
  }
  get pos() { return this.holder.position; }
  at(x: number, y: number, z: number) { this.holder.position.set(x, y, z); return this; }
  idle() { this.mode = { kind: 'idle' }; return this; }
  walk(speed = 1) { this.mode = { kind: 'walk', speed }; return this; }
  act(name: string, t0 = 0) { if (ACTIONS[this.id]?.[name]) this.mode = { kind: 'act', name, t0 }; else this.mode = { kind: 'idle' }; return this; }
  key(key: string) { this.mode = { kind: 'key', key }; return this; }
  opacity(a: number) { this.mat.opacity = clamp(a); this.card.visible = a > 0.02; (this.shadow.material as THREE.MeshBasicMaterial).opacity = 0.28 * clamp(a); this.shadow.visible = a > 0.02; }
  tint(hex: number) { this.mat.color.setHex(hex); }
  scale(s: number) { this.bill.scale.setScalar(s); this.shadow.scale.setScalar(s); }
  shadowOn(v: boolean) { this.shadow.visible = v; }
  private pickKey(t: number): string {
    const s = SETS[this.id], m = this.mode;
    if (m.kind === 'key') return m.key;
    if (m.kind === 'walk') { const n = framesIn(s.walk); const i = Math.floor(t * 9 * m.speed) % n; return `${s.walk}${((i % n) + n) % n}`; }
    if (m.kind === 'act') {
      const a = ACTIONS[this.id][m.name]; const i = Math.floor((t - m.t0) * a.fps); const n = a.frames.length;
      return a.frames[a.loop ? ((i % n) + n) % n : clamp(i, 0, n - 1)];
    }
    const blink = ((t + this.seed) % 3.7) < 0.14; return s.front[blink ? 1 : 0];
  }
  update(t: number, cam: THREE.Camera) {
    const key = this.pickKey(t);
    const f = getFrame(key, this.wear, this.sil);
    if (this.mat.map !== f.tex) { this.mat.map = f.tex; this.mat.needsUpdate = true; }
    this.card.scale.set(f.w * this.px * (this.flip ? -1 : 1), f.h * this.px, 1);
    this.card.position.x = -(f.cx - f.w / 2) * this.px * (this.flip ? -1 : 1);
    this.card.position.y = this.bob;
    const sw = f.hw * this.px * 2.2; this.shadow.scale.set(sw, 1, sw * 0.6);
    if (this.faceCam) { const d = new THREE.Vector3(); cam.getWorldPosition(d); const p = new THREE.Vector3(); this.holder.getWorldPosition(p); this.bill.rotation.y = Math.atan2(d.x - p.x, d.z - p.z); }
    else this.bill.rotation.y = this.yaw;
  }
  /** 头顶位置（世界坐标，用于挂特效） */
  headY() { const f = getFrame(this.pickKey(0), this.wear, this.sil); return f.h * this.px * this.bill.scale.y + this.bob; }
}

/* ───────── 王子：没有脸的金色纸人（剧本里的符号） ───────── */
export function princeDoll(): THREE.Group {
  const g = new THREE.Group();
  const body = put(g, box(0.7, 1.1, 0.08, 0xf2d48a, 0.03), 0, 0.5);
  put(g, box(0.5, 0.5, 0.08, 0x3c4a8a, 0.03), 0, 0.5, 0.025);
  put(g, box(0.52, 0.52, 0.08, 0xffe3b8, 0.03), 0, 1.6);
  put(g, box(0.56, 0.16, 0.08, 0xffd166, 0.03), 0, 2.1);
  for (const sx of [-1, 1]) { put(g, box(0.14, 0.5, 0.08, 0x3c4a8a, 0.03), sx * 0.22, 0); put(g, box(0.12, 0.55, 0.08, 0xffe3b8, 0.03), sx * 0.42, 0.95); }
  put(g, box(0.3, 0.3, 0.08, 0xd72638, 0.03), 0, 1.2, 0.055); // 胸口红徽
  body.name = 'body';
  // 剑
  const sw = new THREE.Group(); put(sw, box(0.06, 1.0, 0.04, 0xe8eef7, 0.02)); put(sw, box(0.3, 0.06, 0.06, 0xffd166, 0.02), 0, 0); sw.position.set(0.55, 1.1, 0.05); sw.name = 'sword'; g.add(sw);
  g.traverse(o => { (o as THREE.Mesh).renderOrder = 4; });
  return g;
}
/** 猎枪（像素味的方块枪） */
export function rifle(): THREE.Group {
  const g = new THREE.Group();
  put(g, box(1.6, 0.12, 0.1, 0x2b2b33, 0.02), 0.8, 0.1); put(g, box(0.6, 0.18, 0.12, 0x6b3a1e, 0.02), -0.1, 0.03);
  put(g, box(0.25, 0.22, 0.1, 0x6b3a1e, 0.02), 0.2, -0.1); put(g, box(0.1, 0.1, 0.08, 0x2b2b33, 0.02), 1.55, 0.18);
  return g;
}
