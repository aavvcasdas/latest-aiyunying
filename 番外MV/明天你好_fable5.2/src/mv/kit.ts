// 工具库：卡通材质、低面数布景零件、天空、粒子群，以及把分支图集里的像素角色立成 3D 世界里的纸片。
import * as THREE from 'three';
import { ATLAS_H, ATLAS_W, RECTS } from './atlas';

export type C = THREE.ColorRepresentation;
export type V3 = [number, number, number];

/* ---------- 数学小工具 ---------- */
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** x 从 a 走到 b 时输出 0→1（夹紧，线性） */
export const seg = (a: number, b: number, x: number) => clamp((x - a) / (b - a));
/** 平滑版 seg */
export const ss = (a: number, b: number, x: number) => { const u = seg(a, b, x); return u * u * (3 - 2 * u); };
export const eout = (u: number) => 1 - Math.pow(1 - clamp(u), 3);
export const ein = (u: number) => Math.pow(clamp(u), 3);
export const eio = (u: number) => { const x = clamp(u); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
/** 带回弹的弹出 */
export const back = (u: number) => { const x = clamp(u) - 1; return 1 + 2.7 * x * x * x + 1.7 * x * x; };
export const frac = (x: number) => x - Math.floor(x);
export const mixV = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
export const hop = (t: number, period: number, h: number) => Math.abs(Math.sin((t / period) * Math.PI)) * h;
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** 实测：一小节 2.5 秒，四拍；第一拍落在 0.30 秒 */
export const BEAT = 0.625;
export const BEAT0 = 0.3;
export const beatPulse = (T: number, sharp = 5) => Math.exp(-sharp * frac((T - BEAT0) / BEAT));

/* ---------- 材质 ---------- */
let gmap: THREE.DataTexture | null = null;
function gradientMap() {
  if (!gmap) {
    const v = [110, 168, 218, 255];
    gmap = new THREE.DataTexture(new Uint8Array(v.flatMap((x) => [x, x, x, 255])), 4, 1, THREE.RGBAFormat);
    gmap.minFilter = gmap.magFilter = THREE.NearestFilter; gmap.needsUpdate = true;
  }
  return gmap;
}
const toonCache = new Map<string, THREE.MeshToonMaterial>();
export function toon(c: C, o: { own?: boolean; emissive?: C; ei?: number; opacity?: number; side?: THREE.Side } = {}): THREE.MeshToonMaterial {
  const plain = !o.own && o.emissive === undefined && o.opacity === undefined && o.side === undefined;
  const key = String(new THREE.Color(c).getHex());
  if (plain) { const m = toonCache.get(key); if (m) return m; }
  const m = new THREE.MeshToonMaterial({ color: c, gradientMap: gradientMap() });
  if (o.emissive !== undefined) { m.emissive.set(o.emissive); m.emissiveIntensity = o.ei ?? 1; }
  if (o.opacity !== undefined) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = false; }
  if (o.side !== undefined) m.side = o.side;
  if (plain) toonCache.set(key, m);
  return m;
}
/** 不受光的纯色（灯泡、太阳、光环） */
export function basic(c: C, o: { opacity?: number; fog?: boolean; add?: boolean; side?: THREE.Side } = {}) {
  const m = new THREE.MeshBasicMaterial({ color: c, fog: o.fog ?? true });
  if (o.opacity !== undefined) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = false; }
  if (o.add) { m.blending = THREE.AdditiveBlending; m.transparent = true; m.depthWrite = false; }
  if (o.side !== undefined) m.side = o.side;
  return m;
}
type Mat = C | THREE.Material;
const asMat = (m: Mat) => (m instanceof THREE.Material ? m : toon(m));

/* ---------- 几何零件（原点都在底面中心） ---------- */
const flat = <T extends THREE.BufferGeometry>(g: T) => { const n = g.index ? g.toNonIndexed() : g; n.computeVertexNormals(); return n; };
export const box = (w: number, h: number, d: number, m: Mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), asMat(m));
export const cyl = (rt: number, rb: number, h: number, m: Mat, segs = 14) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs).translate(0, h / 2, 0), asMat(m));
export const cone = (r: number, h: number, m: Mat, segs = 7) => new THREE.Mesh(flat(new THREE.ConeGeometry(r, h, segs).translate(0, h / 2, 0)), asMat(m));
/** 低面数圆球（中心在原点） */
export const blob = (r: number, m: Mat, detail = 1) => new THREE.Mesh(flat(new THREE.IcosahedronGeometry(r, detail)), asMat(m));
export const ball = (r: number, m: Mat, segs = 20) => new THREE.Mesh(new THREE.SphereGeometry(r, segs, Math.round(segs * 0.7)), asMat(m));
export const disc = (r: number, m: Mat, segs = 40) => new THREE.Mesh(new THREE.CircleGeometry(r, segs).rotateX(-Math.PI / 2), asMat(m));
export const ring = (r: number, tube: number, m: Mat, segs = 40) => new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, segs), asMat(m));
export function put<T extends THREE.Object3D>(o: T, x = 0, y = 0, z = 0, parent?: THREE.Object3D): T { o.position.set(x, y, z); parent?.add(o); return o; }

export function tree(o: { h?: number; c?: C; c2?: C; trunk?: C; round?: boolean } = {}): THREE.Group {
  const g = new THREE.Group(); const h = o.h ?? 3; const c = o.c ?? 0x7fc8a0; const c2 = o.c2 ?? c;
  g.add(cyl(h * 0.045, h * 0.065, h * 0.4, o.trunk ?? 0x9a6a4a, 6));
  if (o.round) {
    put(blob(h * 0.3, c), 0, h * 0.62, 0, g).scale.set(1, 0.9, 1);
    put(blob(h * 0.2, c2), h * 0.17, h * 0.84, 0.05, g);
    put(blob(h * 0.17, c2), -h * 0.19, h * 0.76, -0.05, g);
  } else {
    put(cone(h * 0.3, h * 0.42, c), 0, h * 0.28, 0, g);
    put(cone(h * 0.24, h * 0.36, c2), 0, h * 0.5, 0, g);
    put(cone(h * 0.16, h * 0.3, c), 0, h * 0.7, 0, g);
  }
  return g;
}
export function cloud(c: C = 0xffffff, s = 1, m?: THREE.Material): THREE.Group {
  const g = new THREE.Group(); const mat = m ?? toon(c);
  const parts: [number, number, number, number][] = [[0, 0, 0, 1], [1.05, -0.12, 0.1, 0.72], [-1.0, -0.15, -0.1, 0.66], [0.45, 0.42, -0.15, 0.62], [-0.4, 0.3, 0.2, 0.55]];
  for (const [x, y, z, r] of parts) put(blob(r, mat), x, y, z, g);
  g.scale.set(s, s * 0.72, s * 0.8);
  return g;
}
export function house(wall: C, roof: C, w = 2.2, h = 1.8): THREE.Group {
  const g = new THREE.Group();
  g.add(box(w, h, w * 0.9, wall));
  const r = put(cone(w * 0.85, h * 0.7, roof, 4), 0, h, 0, g); r.rotation.y = Math.PI / 4;
  put(box(w * 0.22, h * 0.45, 0.06, 0x8a5a44), 0, 0, w * 0.45, g);
  const win = basic(0xfff1b8);
  put(box(w * 0.2, w * 0.2, 0.06, win), -w * 0.28, h * 0.5, w * 0.45, g);
  put(box(w * 0.2, w * 0.2, 0.06, win), w * 0.28, h * 0.5, w * 0.45, g);
  return g;
}
export function lamp(h = 3, light: C = 0xffe2a0, pole: C = 0x6b6480): THREE.Group {
  const g = new THREE.Group();
  g.add(cyl(0.05, 0.08, h, pole, 6));
  put(cyl(0.2, 0.12, 0.08, pole, 8), 0, h, 0, g);
  const bulbMat = basic(light); const bulb = put(ball(0.19, bulbMat, 10), 0, h + 0.24, 0, g);
  const halo = put(glow(light, 2.6, 0.55), 0, h + 0.24, 0, g);
  g.userData = { bulb, bulbMat, halo };
  return g;
}
export function bird(c: C = 0xffffff): THREE.Group {
  const g = new THREE.Group();
  const body = put(blob(0.13, c, 0), 0, 0.13, 0, g); body.scale.set(1, 0.9, 1.4);
  put(blob(0.08, c, 0), 0, 0.27, 0.13, g);
  const bk = put(cone(0.03, 0.09, 0xffb04a, 4), 0, 0.26, 0.2, g); bk.rotation.x = Math.PI / 2;
  const wl = put(box(0.2, 0.02, 0.14, c), -0.12, 0.17, 0, g), wr = put(box(0.2, 0.02, 0.14, c), 0.12, 0.17, 0, g);
  g.userData = { wl, wr };
  return g;
}
export function flapBird(b: THREE.Group, a: number) { (b.userData.wl as THREE.Mesh).rotation.z = -a; (b.userData.wr as THREE.Mesh).rotation.z = a; }

/* ---------- 光晕、影子、天空 ---------- */
function radialTex(stops: [number, string][]) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d')!; const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [p, col] of stops) g.addColorStop(p, col);
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let glowTex: THREE.Texture | null = null, shadowTex: THREE.Texture | null = null;
export function glow(c: C, size = 2, opacity = 0.8, fog = false): THREE.Sprite {
  glowTex ??= radialTex([[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,0.55)'], [0.6, 'rgba(255,255,255,0.14)'], [1, 'rgba(255,255,255,0)']]);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: c, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog }));
  s.scale.set(size, size, 1);
  return s;
}
export function shadowBlob(opacity = 0.3): THREE.Mesh {
  shadowTex ??= radialTex([[0, 'rgba(0,0,0,1)'], [0.55, 'rgba(0,0,0,0.6)'], [1, 'rgba(0,0,0,0)']]);
  return new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTex, color: 0x2a1a30, transparent: true, opacity, depthWrite: false }));
}
export function skyDome(top: C, mid: C, bot: C): THREE.Mesh {
  const m = new THREE.ShaderMaterial({
    uniforms: { top: { value: new THREE.Color(top) }, mid: { value: new THREE.Color(mid) }, bot: { value: new THREE.Color(bot) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying vec3 vP;
      void main(){ float h = normalize(vP).y; vec3 c = h > 0.0 ? mix(mid, top, smoothstep(0.0, 0.75, h)) : mix(mid, bot, smoothstep(0.0, -0.35, h));
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
      }`,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 16), m); mesh.renderOrder = -10; mesh.frustumCulled = false;
  return mesh;
}
export function setSky(sky: THREE.Mesh, top: C, mid: C, bot: C) {
  const u = (sky.material as THREE.ShaderMaterial).uniforms;
  (u.top.value as THREE.Color).set(top); (u.mid.value as THREE.Color).set(mid); (u.bot.value as THREE.Color).set(bot);
}
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
export const mixC = (a: C, b: C, u: number) => _c1.set(a).lerp(_c2.set(b), clamp(u)).getHex();
export function stars(n: number, seed = 7, size = 1.6, c: C = 0xffffff): THREE.Points {
  const r = rng(seed); const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, h = 0.04 + r() * 0.9, k = Math.sqrt(1 - h * h);
    pos[i * 3] = Math.cos(a) * k * 260; pos[i * 3 + 1] = h * 260; pos[i * 3 + 2] = Math.sin(a) * k * 260;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: c, size, sizeAttenuation: false, fog: false, transparent: true, depthWrite: false }));
  p.frustumCulled = false; p.renderOrder = -9;
  return p;
}

/* ---------- 粒子群（雨、米粒、纸屑、萤火、花） ---------- */
export class Swarm {
  mesh: THREE.InstancedMesh; private d = new THREE.Object3D(); private col = new THREE.Color();
  constructor(geo: THREE.BufferGeometry, mat: THREE.Material, public n: number, parent?: THREE.Object3D) {
    this.mesh = new THREE.InstancedMesh(geo, mat, n); this.mesh.frustumCulled = false;
    for (let i = 0; i < n; i++) { this.hide(i); this.mesh.setColorAt(i, this.col.set(0xffffff)); }
    parent?.add(this.mesh);
  }
  put(i: number, x: number, y: number, z: number, s = 1, rx = 0, ry = 0, rz = 0, sy = s) {
    const d = this.d; d.position.set(x, y, z); d.rotation.set(rx, ry, rz); d.scale.set(s, sy, s); d.updateMatrix(); this.mesh.setMatrixAt(i, d.matrix);
  }
  hide(i: number) { this.put(i, 0, -999, 0, 0); }
  color(i: number, c: C) { this.mesh.setColorAt(i, this.col.set(c)); }
  flush() { this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true; }
}
export const GEO = {
  grain: new THREE.BoxGeometry(0.06, 0.035, 0.035),
  chip: new THREE.BoxGeometry(0.1, 0.012, 0.06),
  drop: new THREE.BoxGeometry(0.025, 0.3, 0.025),
  dot: flat(new THREE.IcosahedronGeometry(0.06, 0)),
  petal: flat(new THREE.IcosahedronGeometry(0.11, 0)),
  star: flat(new THREE.OctahedronGeometry(0.12, 0)),
};

/* ---------- 像素角色纸片 ---------- */
export interface Atlas { tex: THREE.Texture }
export function loadAtlas(url: string): Promise<Atlas> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const tex = new THREE.Texture(img);
      tex.flipY = false; tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
      tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
      resolve({ tex });
    };
    img.onerror = () => reject(new Error('atlas'));
    img.src = url;
  });
}
const frameCache = new Map<string, string[]>();
function framesOf(prefix: string): string[] {
  let f = frameCache.get(prefix);
  if (!f) { f = []; while (RECTS[`${prefix}${f.length}`]) f.push(`${prefix}${f.length}`); frameCache.set(prefix, f); }
  return f;
}
/** 每个像素在世界里的长度：标准角色约 90 像素高 ≈ 1.7 米 */
export const PX = 1.7 / 90;
const planeGeo = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
const VERT = `varying vec2 vUv;
#include <common>
#include <fog_pars_vertex>
void main(){ vUv = uv; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`;
const FRAG = `uniform sampler2D map; uniform vec4 rect; uniform float flip; uniform vec3 tint; uniform float sil; uniform vec3 silColor; uniform float alpha; uniform float glowAmt;
varying vec2 vUv;
#include <common>
#include <fog_pars_fragment>
void main(){
  vec2 uv = vUv; if (flip > 0.5) uv.x = 1.0 - uv.x;
  vec4 c = texture2D(map, vec2(rect.x + uv.x * rect.z, rect.y + (1.0 - uv.y) * rect.w));
  if (c.a < 0.5) discard;
  float th = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (alpha < 0.999 && th > alpha) discard;
  vec3 rgb = mix(c.rgb * tint, silColor, sil) + vec3(glowAmt);
  gl_FragColor = vec4(rgb, 1.0);
  #include <fog_fragment>
  #include <colorspace_fragment>
}`;
export interface Look { flip?: boolean; tint?: C; sil?: number; silColor?: C; alpha?: number; glow?: number; s?: number; sx?: number; sy?: number; rot?: number; spin?: number }

export class Actor {
  g = new THREE.Group(); mesh: THREE.Mesh; mat: THREE.ShaderMaterial; shadow: THREE.Mesh | null = null;
  key = ''; w = 1; h = 1;
  /** 镜头俯视时，纸片跟着后仰多少（1 = 完全正对镜头） */
  tilt = 0.7;
  constructor(public atlas: Atlas, public id: string, public size = 1, withShadow = true) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
        map: { value: atlas.tex }, rect: { value: new THREE.Vector4(0, 0, 1, 1) }, flip: { value: 0 },
        tint: { value: new THREE.Color(1, 1, 1) }, sil: { value: 0 }, silColor: { value: new THREE.Color(0x6b7190) }, alpha: { value: 1 }, glowAmt: { value: 0 },
      },
      vertexShader: VERT, fragmentShader: FRAG, fog: true, side: THREE.DoubleSide,
    });
    this.mesh = new THREE.Mesh(planeGeo, this.mat); this.g.add(this.mesh); this.g.visible = false;
    if (withShadow) { this.shadow = shadowBlob(0.3); this.shadow.visible = false; }
  }
  /** 换造型格；图集里没有就直接报错，不拿别的造型顶替 */
  set(key: string): this {
    const r = RECTS[key];
    if (!r) throw new Error(`[cast] no frame "${key}"`);
    if (key !== this.key) { this.key = key; (this.mat.uniforms.rect.value as THREE.Vector4).set(r[0] / ATLAS_W, r[1] / ATLAS_H, r[2] / ATLAS_W, r[3] / ATLAS_H); }
    this.w = r[2] * PX * this.size; this.h = r[3] * PX * this.size;
    this.mesh.scale.set(this.w, this.h, 1);
    return this;
  }
  /** name：idle / walk / hop / sad / eat …；t 是动作开始后的秒数 */
  play(name: string, t: number, fps = 8, loop = true): this {
    const prefix = name === 'walk' ? `walk_${this.id}_` : `act_${this.id}_${name}_`;
    const fr = framesOf(prefix);
    if (!fr.length) throw new Error(`[cast] ${this.id} has no action "${name}"`);
    const i = Math.floor(Math.max(0, t) * fps + 1e-6);
    return this.set(loop ? fr[i % fr.length] : fr[Math.min(fr.length - 1, i)]);
  }
  at(x: number, y: number, z: number, ground = 0): this {
    this.g.position.set(x, y, z); this.g.visible = true;
    if (this.shadow) {
      const k = 1 / (1 + Math.max(0, y - ground) * 0.7);
      this.shadow.position.set(x, ground + 0.03, z); this.shadow.visible = true;
      this.shadow.scale.set(this.w * 0.9 * k, 1, this.w * 0.42 * k);
    }
    return this;
  }
  look(o: Look): this {
    const u = this.mat.uniforms;
    if (o.flip !== undefined) u.flip.value = o.flip ? 1 : 0;
    if (o.tint !== undefined) (u.tint.value as THREE.Color).set(o.tint);
    if (o.sil !== undefined) u.sil.value = o.sil;
    if (o.silColor !== undefined) (u.silColor.value as THREE.Color).set(o.silColor);
    if (o.alpha !== undefined) { u.alpha.value = o.alpha; if (this.shadow) (this.shadow.material as THREE.MeshBasicMaterial).opacity = 0.3 * o.alpha; }
    if (o.glow !== undefined) u.glowAmt.value = o.glow;
    if (o.s !== undefined) this.mesh.scale.multiplyScalar(o.s);
    if (o.sx !== undefined) this.mesh.scale.x *= o.sx;
    if (o.sy !== undefined) this.mesh.scale.y *= o.sy;
    if (o.rot !== undefined) this.mesh.rotation.z = o.rot;
    if (o.spin !== undefined) { // 绕身体中心打滚
      const hh = this.mesh.scale.y / 2;
      this.mesh.rotation.z = o.spin; this.mesh.position.set(Math.sin(o.spin) * hh, hh - Math.cos(o.spin) * hh, 0);
    }
    return this;
  }
  /** 引擎每帧调用：复位修饰量并先藏起来，镜头里 at() 过的才出现 */
  begin() {
    const u = this.mat.uniforms;
    u.flip.value = 0; (u.tint.value as THREE.Color).setRGB(1, 1, 1); u.sil.value = 0; u.alpha.value = 1; u.glowAmt.value = 0;
    this.mesh.scale.set(this.w, this.h, 1); this.mesh.rotation.z = 0; this.mesh.position.set(0, 0, 0);
    this.g.visible = false;
    if (this.shadow) { this.shadow.visible = false; (this.shadow.material as THREE.MeshBasicMaterial).opacity = 0.3; }
  }
}
