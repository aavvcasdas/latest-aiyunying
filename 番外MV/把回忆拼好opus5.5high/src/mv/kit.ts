// 软 3D 工具箱：数学、角色（纸雕多层精灵）、拼图地砖、粒子云
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import FR from '../frames.json';
import whaleU from '../assets/whale.png';
import claudeU from '../assets/claude.png';
import geminiU from '../assets/gemini.png';
import gptU from '../assets/gpt.png';
import kimiU from '../assets/kimi.png';
import qwenU from '../assets/qwen.png';
import doubaoU from '../assets/doubao.png';
import zaiU from '../assets/zai.png';

export { THREE, RoundedBoxGeometry };

/* ───────── 数学 ───────── */
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const sm = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const outCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const inCubic = (x: number) => Math.pow(clamp(x), 3);
export const outBack = (x: number) => { x = clamp(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
export const bump = (t: number, a: number, b: number) => Math.sin(Math.PI * prog(t, a, b));
export const hash = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const col = (h: number | string) => new THREE.Color(h as never);
export const mix = (a: number, b: number, t: number) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(t));

/* ───────── 图片与精灵表 ───────── */
const URLS: Record<string, string> = { whale: whaleU, claude: claudeU, gemini: geminiU, gpt: gptU, kimi: kimiU, qwen: qwenU, doubao: doubaoU, zai: zaiU };
type Sheet = { w: number; h: number; a: Record<string, number[][]> };
const SHEETS = FR as unknown as Record<string, Sheet>;
export const IMGS: Record<string, HTMLImageElement> = {};

export async function loadImages(onP?: (p: number) => void) {
  const ks = Object.keys(URLS); let n = 0;
  await Promise.all(ks.map(k => new Promise<void>((res, rej) => {
    const im = new Image(); im.onload = () => { IMGS[k] = im; onP?.(++n / ks.length); res(); }; im.onerror = () => rej(new Error('图片加载失败 ' + k)); im.src = URLS[k];
  })));
}
const fb = (sh: Sheet) => sh.a.idle ?? sh.a.hover ?? Object.values(sh.a)[0];
export const frameOf = (key: string, act: string, i: number) => { const a = SHEETS[key].a[act] ?? fb(SHEETS[key]); return a[((i % a.length) + a.length) % a.length]; };
/** 在 2D 画布上画一帧角色（做相框/拼图用） */
export function drawSprite(g: CanvasRenderingContext2D, key: string, act: string, i: number, x: number, y: number, h: number, flip = false) {
  const f = frameOf(key, act, i); const s = h / f[3];
  g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
  g.imageSmoothingEnabled = false;
  g.drawImage(IMGS[key], f[0], f[1], f[2], f[3], -f[2] * s / 2, -f[3] * s, f[2] * s, f[3] * s); g.restore();
}

/* ───────── 小贴图 ───────── */
let _shadowTex: THREE.Texture | null = null;
export function radialTex(stops: [number, string][] = [[0, 'rgba(255,255,255,1)'], [1, 'rgba(255,255,255,0)']]) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([o, s]) => gr.addColorStop(o, s));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const shadowTex = () => (_shadowTex ??= radialTex([[0, 'rgba(0,0,0,.55)'], [0.6, 'rgba(0,0,0,.25)'], [1, 'rgba(0,0,0,0)']]));
const _sky: Record<string, THREE.Texture> = {};
export function skyTex(top: number, bot: number, mid?: number) {
  const k = `${top}-${bot}-${mid}`; if (_sky[k]) return _sky[k];
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#' + new THREE.Color(top).getHexString()); if (mid !== undefined) gr.addColorStop(0.55, '#' + new THREE.Color(mid).getHexString());
  gr.addColorStop(1, '#' + new THREE.Color(bot).getHexString());
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (_sky[k] = t);
}

/* ───────── 角色：纸雕多层精灵 ───────── */
export const PXU = 0.0165;
export class Actor {
  obj = new THREE.Group(); root = new THREE.Group(); pivot = new THREE.Group();
  layers: THREE.Mesh[] = []; mats: THREE.MeshBasicMaterial[] = []; shadow: THREE.Mesh;
  tex: THREE.Texture; sat = { value: 1 };
  x = 0; y = 0; z = 0; s = 1; sx = 1; sy = 1; rot = 0; flip = false; yflip = false; gy = 0; op = 1; bb = 0.7; vis = false;
  tint = new THREE.Color(1, 1, 1); frame: number[]; clickAt = -10; shadowOn = true;
  constructor(public key: string, nLayers = 4) {
    const sh = SHEETS[key]; this.frame = fb(sh)[0];
    this.tex = new THREE.Texture(IMGS[key]); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.needsUpdate = true;
    this.tex.magFilter = THREE.LinearFilter; this.tex.minFilter = THREE.LinearFilter; this.tex.generateMipmaps = false;
    const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, 0.5, 0);
    for (let i = 0; i < nLayers; i++) {
      const m = new THREE.MeshBasicMaterial({ map: this.tex, alphaTest: 0.42, side: THREE.DoubleSide });
      m.onBeforeCompile = (sd) => {
        sd.uniforms.uSat = this.sat;
        sd.fragmentShader = sd.fragmentShader.replace('void main() {', 'uniform float uSat;\nvoid main() {')
          .replace('#include <map_fragment>', '#include <map_fragment>\n float lum=dot(diffuseColor.rgb,vec3(.299,.587,.114)); diffuseColor.rgb=mix(vec3(lum),diffuseColor.rgb,uSat);');
      };
      const me = new THREE.Mesh(geo, m); me.position.z = -i * 0.024; me.renderOrder = 2;
      this.layers.push(me); this.mats.push(m); this.pivot.add(me);
    }
    this.root.add(this.pivot);
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false }));
    this.shadow.renderOrder = 1;
    this.obj.add(this.root, this.shadow); this.obj.visible = false;
  }
  reset() {
    this.x = this.y = this.z = 0; this.s = this.sx = this.sy = 1; this.rot = 0; this.flip = false; this.yflip = false; this.gy = 0; this.op = 1; this.bb = 0.7;
    this.vis = false; this.sat.value = 1; this.tint.set(1, 1, 1); this.shadowOn = true;
  }
  at(x: number, y: number, z: number) { this.x = x; this.y = y; this.z = z; this.vis = true; return this; }
  /** 取某动作第 t 秒的帧（循环 / 单次） */
  anim(act: string, t: number, fps = 8, loop = true) {
    const a = SHEETS[this.key].a[act] ?? fb(SHEETS[this.key]); const n = a.length;
    let i = Math.floor(Math.max(0, t) * fps); i = loop ? i % n : Math.min(n - 1, i); this.frame = a[i]; return this;
  }
  /** 把动作拉伸到一段时间内（比如 0..1 播完一遍） */
  playSpan(act: string, u: number) {
    const a = SHEETS[this.key].a[act] ?? fb(SHEETS[this.key]); this.frame = a[Math.min(a.length - 1, Math.floor(clamp(u, 0, 0.999) * a.length))]; return this;
  }
  face(tx: number) { this.flip = tx < this.x; return this; }
  apply(cam: THREE.Camera, now: number) {
    this.obj.visible = this.vis; if (!this.vis) return;
    const sh = SHEETS[this.key]; const f = this.frame;
    this.tex.repeat.set(f[2] / sh.w, f[3] / sh.h); this.tex.offset.set(f[0] / sh.w, 1 - (f[1] + f[3]) / sh.h);
    // 点击弹跳（观众互动）
    const ct = (now - this.clickAt) / 0.7; let hop = 0, sq = 1;
    if (ct >= 0 && ct < 1) { hop = Math.sin(Math.PI * ct) * 0.7; sq = 1 + Math.sin(Math.PI * ct * 2) * 0.08; }
    const w = f[2] * PXU, h = f[3] * PXU;
    this.layers.forEach((l) => { l.scale.set(w, h, 1); });
    this.mats.forEach((m, i) => {
      const t = i === 0 ? 1 : 0.62 - i * 0.04; m.color.setRGB(this.tint.r * t, this.tint.g * t, this.tint.b * (i === 0 ? 1 : t + 0.1));
      m.transparent = this.op < 0.999; m.opacity = this.op;
    });
    this.root.position.set(this.x, this.y + hop, this.z);
    const dx = cam.position.x - this.x, dz = cam.position.z - this.z;
    this.root.rotation.y = Math.atan2(dx, dz) * this.bb;
    this.pivot.rotation.z = this.rot;
    this.pivot.scale.set((this.flip ? -1 : 1) * this.s * this.sx, (this.yflip ? -1 : 1) * this.s * this.sy * sq, this.s);
    const air = clamp((this.y + hop) * 0.3, 0, 1);
    this.shadow.visible = this.shadowOn && !this.yflip;
    this.shadow.position.set(this.x, this.gy + 0.03, this.z);
    this.shadow.scale.setScalar(this.s * (1.1 - air * 0.5)); (this.shadow.material as THREE.MeshBasicMaterial).opacity = (0.8 - air * 0.5) * this.op;
  }
}

/* ───────── 拼图地砖 ───────── */
export interface TileOut { y: number; c: THREE.Color; h: number; s: number; vis: boolean; rz: number; dx: number; dz: number }
export class TileField {
  mesh: THREE.InstancedMesh; N: number; d = new THREE.Object3D(); o: TileOut = { y: 0, c: new THREE.Color(), h: 1, s: 1, vis: true, rz: 0, dx: 0, dz: 0 };
  constructor(N = 35) {
    this.N = N;
    const geo = new RoundedBoxGeometry(0.94, 1, 0.94, 3, 0.13); geo.translate(0, -0.5, 0);
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshToonMaterial({ gradientMap: gradientMap() }), N * N);
    this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * N * 3), 3);
  }
  update(fn: (x: number, z: number, o: TileOut, ix: number, iz: number) => void, ox = 0, oz = 0) {
    const N = this.N, o = this.o, d = this.d; let k = 0;
    for (let iz = 0; iz < N; iz++) for (let ix = 0; ix < N; ix++, k++) {
      const x = Math.round(ox) + ix - (N - 1) / 2, z = Math.round(oz) + iz - (N - 1) / 2;
      o.y = 0; o.h = 1; o.s = 1; o.vis = true; o.rz = 0; o.dx = 0; o.dz = 0; o.c.set(0x888888);
      fn(x, z, o, ix, iz);
      d.position.set(x + o.dx, o.y, z + o.dz); d.rotation.set(0, o.rz, 0); d.scale.set(o.vis ? o.s : 0, o.vis ? o.h : 0, o.vis ? o.s : 0); d.updateMatrix();
      this.mesh.setMatrixAt(k, d.matrix); this.mesh.setColorAt(k, o.c);
    }
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor!.needsUpdate = true;
  }
}

/* ───────── 粒子云（Points，闭式计算 → 可拖进度条） ───────── */
export const POINT_SCALE = { value: 600 };
export interface PO { x: number; y: number; z: number; r: number; g: number; b: number; a: number; s: number }
export class Cloud {
  pts: THREE.Points; cap: number; pos: Float32Array; cl: Float32Array; sz: Float32Array; o: PO = { x: 0, y: 0, z: 0, r: 1, g: 1, b: 1, a: 1, s: 0.2 };
  constructor(cap: number, additive: boolean, shape: number) {
    this.cap = cap; this.pos = new Float32Array(cap * 3); this.cl = new Float32Array(cap * 4); this.sz = new Float32Array(cap);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('aCol', new THREE.BufferAttribute(this.cl, 4)); g.setAttribute('aSize', new THREE.BufferAttribute(this.sz, 1));
    const m = new THREE.ShaderMaterial({
      uniforms: { uScale: POINT_SCALE, uShape: { value: shape } }, transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: 'attribute vec4 aCol; attribute float aSize; varying vec4 vCol; uniform float uScale; void main(){ vCol=aCol; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=clamp(aSize*uScale/max(0.1,-mv.z),0.,180.); gl_Position=projectionMatrix*mv; }',
      fragmentShader: 'varying vec4 vCol; uniform float uShape; void main(){ vec2 p=gl_PointCoord-.5; float d=length(p); float a; if(uShape<.5){ a=smoothstep(.5,0.,d); a*=a*1.5; } else if(uShape<1.5){ a=1.-smoothstep(.42,.5,d); } else { float k=abs(p.x)+abs(p.y); a=1.-smoothstep(.28,.5,k); } float al=vCol.a*a; if(al<.01) discard; gl_FragColor=vec4(vCol.rgb,al); }',
    });
    this.pts = new THREE.Points(g, m); this.pts.frustumCulled = false; this.pts.visible = false; this.pts.renderOrder = 5;
  }
  run(count: number, fn: (i: number, o: PO) => void) {
    const n = Math.min(count, this.cap), o = this.o;
    for (let i = 0; i < n; i++) {
      o.x = o.y = o.z = 0; o.r = o.g = o.b = 1; o.a = 1; o.s = 0.2; fn(i, o);
      this.pos[i * 3] = o.x; this.pos[i * 3 + 1] = o.y; this.pos[i * 3 + 2] = o.z;
      this.cl[i * 4] = o.r; this.cl[i * 4 + 1] = o.g; this.cl[i * 4 + 2] = o.b; this.cl[i * 4 + 3] = o.a; this.sz[i] = o.s;
    }
    const g = this.pts.geometry; g.setDrawRange(0, n);
    (g.attributes.position as THREE.BufferAttribute).needsUpdate = true; (g.attributes.aCol as THREE.BufferAttribute).needsUpdate = true; (g.attributes.aSize as THREE.BufferAttribute).needsUpdate = true;
    this.pts.visible = n > 0;
  }
  hide() { this.pts.visible = false; }
}

/** 雨丝 */
export class Streaks {
  lines: THREE.LineSegments; pos: Float32Array; n: number;
  constructor(n: number) {
    this.n = n; this.pos = new Float32Array(n * 6);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.lines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xbcd6f5, transparent: true, opacity: 0.55, depthWrite: false }));
    this.lines.frustumCulled = false; this.lines.visible = false;
  }
  run(T: number, cx: number, cz: number, spread = 16, height = 14, speed = 14, len = 0.9, count = this.n) {
    for (let i = 0; i < this.n; i++) {
      const x = cx + (hash(i) - 0.5) * spread * 2, z = cz + (hash(i + 99) - 0.5) * spread, ph = hash(i + 7);
      const y = height - ((T * speed + ph * height * 3) % (height * 1.0));
      this.pos.set([x, y, z, x - 0.12, y + len, z], i * 6);
    }
    this.lines.geometry.setDrawRange(0, count * 2);
    (this.lines.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true; this.lines.visible = true;
  }
}

/* ───────── 卡通材质（沿用老版：4 阶色带） ───────── */
let _grad: THREE.DataTexture | null = null;
export function gradientMap(): THREE.DataTexture {
  if (!_grad) {
    const d = new Uint8Array([118, 118, 118, 255, 190, 190, 190, 255, 238, 238, 238, 255, 255, 255, 255, 255]);
    _grad = new THREE.DataTexture(d, 4, 1, THREE.RGBAFormat); _grad.minFilter = THREE.NearestFilter; _grad.magFilter = THREE.NearestFilter; _grad.generateMipmaps = false; _grad.needsUpdate = true;
  }
  return _grad;
}
const toonCache = new Map<string, THREE.MeshToonMaterial>();
export function toonU(color: THREE.ColorRepresentation, emissive?: THREE.ColorRepresentation, ei = 0, extra: THREE.MeshToonMaterialParameters = {}) {
  const m = new THREE.MeshToonMaterial({ color, gradientMap: gradientMap(), ...extra });
  if (emissive !== undefined) { m.emissive = new THREE.Color(emissive); m.emissiveIntensity = ei; }
  return m;
}
export function toon(color: THREE.ColorRepresentation, emissive?: THREE.ColorRepresentation, ei = 0) {
  const k = new THREE.Color(color).getHexString() + (emissive !== undefined ? '|' + new THREE.Color(emissive).getHexString() + ei : '');
  let m = toonCache.get(k); if (!m) { m = toonU(color, emissive, ei); toonCache.set(k, m); } return m;
}

/* ───────── 拼图块几何（凸榫 / 凹槽，沿用老版） ───────── */
export type Tabs = [number, number, number, number]; // [下, 右, 上, 左]：1 凸榫，-1 凹槽，0 平边
const TAB: [number, number][] = [[0.34, 0], [0.4, 0], [0.42, 0.06], [0.38, 0.12], [0.33, 0.2], [0.4, 0.3], [0.5, 0.3], [0.6, 0.3], [0.67, 0.2], [0.62, 0.12], [0.58, 0.06], [0.6, 0], [0.66, 0]];
function edge(s: THREE.Shape, ax: number, ay: number, bx: number, by: number, type: number) {
  if (!type) { s.lineTo(bx, by); return; }
  const dx = bx - ax, dy = by - ay, nx = dy * type, ny = -dx * type;
  const P = (i: number) => { const [u, h] = TAB[i]; return [ax + dx * u + nx * h, ay + dy * u + ny * h]; };
  const a = P(0); s.lineTo(a[0], a[1]);
  for (let i = 1; i < TAB.length; i += 3) { const c1 = P(i), c2 = P(i + 1), e = P(i + 2); s.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], e[0], e[1]); }
  s.lineTo(bx, by);
}
export function pieceShape(t: Tabs, inset = 0.985) {
  const h = 0.5 * inset; const c = [[-h, -h], [h, -h], [h, h], [-h, h]]; const s = new THREE.Shape(); s.moveTo(c[0][0], c[0][1]);
  for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; edge(s, a[0], a[1], b[0], b[1], t[i]); }
  return s;
}
const pgCache = new Map<string, THREE.BufferGeometry>();
/** 单位大小的竖立拼图块（正面朝 +Z，厚度居中） */
export function pieceGeo(t: Tabs, depth = 0.2) {
  const key = t.join(',') + '|' + depth; let g = pgCache.get(key);
  if (!g) {
    const bev = Math.min(0.05, depth * 0.3);
    const eg = new THREE.ExtrudeGeometry(pieceShape(t), { depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 0.8, bevelOffset: -bev * 0.8, bevelSegments: 2, curveSegments: 6 });
    eg.translate(0, 0, -depth / 2); g = eg; pgCache.set(key, g);
  }
  return g;
}
export const backOut = (x: number, s = 1.7) => { const t = clamp(x) - 1; return 1 + t * t * ((s + 1) * t + s); };
export const ease5 = (x: number) => { const t = clamp(x); return t * t * t * (t * (t * 6 - 15) + 10); };

/** 镜头关键帧：[[时间, [px,py,pz, tx,ty,tz, fov, roll?]], …]，段间 ease5 插值 */
export type CamKey = [number, number[]];
export function camPath(t: number, keys: CamKey[]): number[] {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, A] = keys[i], [b, B] = keys[i + 1];
    if (t <= b) { const u = ease5((t - a) / Math.max(1e-4, b - a)); return A.map((v, j) => lerp(v, B[j] ?? v, u)); }
  }
  return keys[keys.length - 1][1];
}
