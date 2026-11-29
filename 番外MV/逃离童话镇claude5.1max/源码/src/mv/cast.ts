import * as THREE from 'three';
import atlasUrl from '../assets/cast_atlas.png';
import atlasJson from './cast_atlas.json';
import actionsJson from './cast_actions.json';
import { PI, TAU, clamp, rgb, type Billboard, type Faceable } from './core';

/* ───────────── 分支官方像素图集（八位 AI 娘） ───────────── */
export type CharId = 'whale' | 'gpt' | 'claude' | 'doubao' | 'gemini' | 'kimi' | 'qwen' | 'zai';
export type Wear = 'hood' | 'cape' | 'crown' | 'witch' | 'bow' | 'tail' | 'tiara';
type Rect = [number, number, number, number];
interface Anchor { cx: number; top: number; hw: number; bottom: number }
interface ActionMeta { label: string; fps: number; loop: boolean; frames: string[]; fx: string | null; size: [number, number] }
export interface AtlasData { tex: THREE.Texture; w: number; h: number; rects: Record<string, Rect>; anchors: Record<string, Anchor> }

const META = atlasJson as unknown as { w: number; h: number; s: Record<string, Rect> };
const ACT = actionsJson as unknown as { actions: Record<CharId, Record<string, ActionMeta>>; fx: Record<string, string[]> };
export const ACTIONS = ACT.actions;
export const FX = ACT.fx;
export const PX = 0.0195;            // 一个像素的世界尺寸
const M = 48;                        // 服饰叠层四周留白（像素）
/** 大格（白龙娘 boss 格 / 本鲸 big 格）按比例缩回正常身高 */
const scaleFor = (key: string) => (key.startsWith('whale_big') ? 0.6 : key.startsWith('gpt_boss') || (key.startsWith('act_gpt_') && !key.startsWith('act_gpt_hover_')) ? 0.58 : 1);

export const CAST_SETS: Record<CharId, { walk: string; front: [string, string] }> = {
  whale: { walk: 'walk_whale_', front: ['whale_idle', 'whale_blink'] },
  claude: { walk: 'walk_claude_', front: ['claude_front_0', 'claude_front_1'] },
  kimi: { walk: 'walk_kimi_', front: ['kimi_front_0', 'kimi_front_1'] },
  gemini: { walk: 'walk_gemini_', front: ['gemini_front_0', 'gemini_front_1'] },
  qwen: { walk: 'walk_qwen_', front: ['qwen_front_0', 'qwen_front_1'] },
  zai: { walk: 'walk_zai_', front: ['zai_front_0', 'zai_front_1'] },
  doubao: { walk: 'walk_doubao_big_', front: ['act_doubao_idle_0', 'act_doubao_idle_4'] },
  gpt: { walk: 'gpt_fly_', front: ['gpt_boss_idle', 'gpt_boss_blink'] },
};
const framesIn = (prefix: string) => { let n = 0; while (META.s[`${prefix}${n}`]) n++; return n; };
const WALK_N = Object.fromEntries(Object.entries(CAST_SETS).map(([id, s]) => [id, framesIn(s.walk)])) as Record<CharId, number>;
const cyc = (i: number, n: number) => ((Math.floor(i) % n) + n) % n;

let atlas: AtlasData | null = null;
export const getAtlas = () => atlas!;
export function loadAtlas(): Promise<AtlasData> {
  if (atlas) return Promise.resolve(atlas);
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
      const c = cv.getContext('2d', { willReadFrequently: true })!; c.drawImage(img, 0, 0);
      const data = c.getImageData(0, 0, img.width, img.height).data;
      const anchors: Record<string, Anchor> = {};
      for (const [key, r] of Object.entries(META.s)) {
        const [x0, y0, w, h] = r;
        let top = -1, minX = w, maxX = 0, bottom = 0;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          if (data[((y0 + y) * img.width + x0 + x) * 4 + 3] > 128) {
            if (top < 0) top = y;
            if (y < top + h * 0.3) { if (x < minX) minX = x; if (x > maxX) maxX = x; }
            bottom = y;
          }
        }
        anchors[key] = { cx: (minX + maxX) / 2, top: Math.max(0, top), hw: Math.max(8, maxX - minX), bottom };
      }
      const tex = new THREE.Texture(img);
      tex.flipY = false; tex.generateMipmaps = false; tex.premultiplyAlpha = false;
      tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.NearestFilter; tex.needsUpdate = true;
      atlas = { tex, w: img.width, h: img.height, rects: META.s, anchors };
      res(atlas);
    };
    img.onerror = () => rej(new Error('角色图集加载失败'));
    img.src = atlasUrl;
  });
}

/** 像素贴图材质：按格采样、像素边缘抗锯齿、alpha 裁切、翻转、染色、剪影、闪白、抖动淡出 */
export function pixelMat(tex: THREE.Texture, tw: number, th: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    fog: true, side: THREE.DoubleSide, transparent: true, depthWrite: true,
    uniforms: {
      map: { value: tex }, texSize: { value: new THREE.Vector2(tw, th) }, rect: { value: new THREE.Vector4(0, 0, tw, th) },
      flip: { value: 0 }, tint: { value: new THREE.Vector3(1, 1, 1) }, sil: { value: 0 }, silColor: { value: rgb(0x120e1f) },
      flash: { value: 0 }, alpha: { value: 1 }, cut: { value: 2 },
      fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 },
    },
    vertexShader: `varying vec2 vUv;
#include <fog_pars_vertex>
void main(){ vUv = uv; vec4 mvPosition = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `uniform sampler2D map; uniform vec2 texSize; uniform vec4 rect; uniform float flip; uniform vec3 tint;
uniform float sil; uniform vec3 silColor; uniform float flash; uniform float alpha; uniform float cut; varying vec2 vUv;
#include <fog_pars_fragment>
void main(){
  if (1.0 - vUv.y > cut) discard;
  vec2 uv = vUv; if (flip > 0.5) uv.x = 1.0 - uv.x;
  vec2 pix = rect.xy + vec2(uv.x, 1.0 - uv.y) * rect.zw;
  vec2 seam = floor(pix + 0.5);
  vec2 d = max(fwidth(pix), vec2(0.0001));
  pix = seam + clamp((pix - seam) / d, -0.5, 0.5);
  pix = clamp(pix, rect.xy + 0.5, rect.xy + rect.zw - 0.5);
  vec4 c = texture2D(map, pix / texSize);
  if (c.a < 0.5) discard;
  float outA = c.a * alpha;
  if (alpha < 0.999) { float n = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453); if (n > alpha) discard; }
  vec3 col = c.rgb * tint;
  col = mix(col, silColor, sil);
  col = mix(col, vec3(1.0), flash);
  gl_FragColor = vec4(col, 1.0);
#include <fog_fragment>
}`,
  });
}

/* ───────────── 服饰叠层（像素绘制，按头部锚点定位） ───────────── */
type Ctx = CanvasRenderingContext2D;
const R = (c: Ctx, col: string, x: number, y: number, w: number, h: number) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const dot = (c: Ctx, col: string, cx: number, cy: number, r: number) => { const n = Math.ceil(r); for (let y = -n; y <= n; y++) for (let x = -n; x <= n; x++) if (x * x + y * y <= r * r) R(c, col, cx + x, cy + y, 1, 1); };
const WEAR: Record<Wear, { back: boolean; draw: (c: Ctx, a: Anchor, w: number, h: number) => void }> = {
  // 小红帽：兜帽（前层）——盖住头顶与两鬓，露出脸
  hood: { back: false, draw: (c, a) => {
    const r = Math.round(a.hw / 2) + 4, cx = Math.round(a.cx) + M, cy = a.top + M + r - 1;
    for (let y = -r - 3; y <= r; y++) for (let x = -r - 3; x <= r + 3; x++) {
      const d = Math.sqrt(x * x + y * y);
      const inner = r - 3, faceCut = y > -r * 0.28 && Math.abs(x) < inner * 0.92 - Math.max(0, y) * 0.1;
      if (d <= r + 2.5 && !faceCut && y < r * 0.55) R(c, d > r + 1 ? '#8c1222' : d < inner - 2 && y < -r * 0.3 && (x + y) % 6 === 0 ? '#d12b3a' : '#e23a48', cx + x, cy + y, 1, 1);
    }
  } },
  // 小红帽：披风（背层）——从肩后垂到膝
  cape: { back: true, draw: (c, a, _w, h) => {
    const r = Math.round(a.hw / 2) + 2, cx = Math.round(a.cx) + M, cy = a.top + M + r;
    const y1 = M + Math.min(h - 5, a.bottom - 7);
    for (let y = cy; y <= y1; y++) {
      const half = Math.round(r - 1 + (y - cy) * 0.2), x0 = cx - half;
      R(c, '#e23a48', x0, y, half * 2, 1); R(c, '#8c1222', x0 - 1, y, 2, 1); R(c, '#8c1222', x0 + half * 2 - 1, y, 2, 1);
      if ((y - cy) % 7 === 6) R(c, '#c92a39', x0 + 3, y, half * 2 - 6, 1);
    }
    R(c, '#8c1222', cx - Math.round(r - 1 + (y1 - cy) * 0.2), y1 + 1, Math.round(r - 1 + (y1 - cy) * 0.2) * 2, 2);
  } },
  // 公主金冠
  crown: { back: false, draw: (c, a) => {
    const x = Math.round(a.cx) + M, y = a.top + M + 3;
    R(c, '#8a5a12', x - 8, y - 9, 17, 10); R(c, '#ffd166', x - 7, y - 4, 15, 4);
    R(c, '#ffd166', x - 7, y - 8, 3, 4); R(c, '#fff3b0', x - 1, y - 10, 3, 6); R(c, '#ffd166', x + 5, y - 8, 3, 4);
    R(c, '#e63946', x - 1, y - 3, 3, 2); R(c, '#3aa0ff', x - 6, y - 3, 2, 2); R(c, '#3aa0ff', x + 5, y - 3, 2, 2);
  } },
  tiara: { back: false, draw: (c, a) => {
    const x = Math.round(a.cx) + M, y = a.top + M + 4;
    R(c, '#5a6988', x - 7, y - 3, 15, 4); R(c, '#eef6ff', x - 6, y - 2, 13, 2); R(c, '#9ad7ff', x - 1, y - 6, 3, 5); R(c, '#ffffff', x, y - 5, 1, 1);
  } },
  // 女巫尖帽（紫黑 + 金扣 + 宽帽檐）
  witch: { back: false, draw: (c, a) => {
    const x = Math.round(a.cx) + M, y = a.top + M + 6;
    const bw = Math.round(a.hw / 2) + 9;
    R(c, '#1a0a2a', x - bw, y - 3, bw * 2 + 1, 4); R(c, '#3a1860', x - bw + 2, y - 2, bw * 2 - 3, 2);
    for (let i = 0; i < 24; i++) { const w = Math.max(1, Math.round((24 - i) * 0.62)); R(c, i % 6 === 5 ? '#4a2478' : '#2a1048', x - w + (i > 14 ? Math.round((i - 14) * 0.35) : 0), y - 4 - i, w * 2 - 1, 1); }
    R(c, '#ffd166', x - 7, y - 8, 15, 3); R(c, '#fff3b0', x - 1, y - 9, 3, 5); R(c, '#ffd166', x + 4, y - 16, 2, 2);
  } },
  // 头侧蝴蝶结
  bow: { back: false, draw: (c, a) => {
    const x = Math.round(a.cx + a.hw * 0.42) + M, y = a.top + M + 7;
    for (let i = 0; i < 7; i++) { R(c, '#0a5f8f', x - 2 - i, y - 4 - i, 1, 2 * i + 3); R(c, '#0a5f8f', x + 2 + i, y - 4 - i, 1, 2 * i + 3); }
    for (let i = 0; i < 6; i++) { R(c, '#2ce8f5', x - 2 - i, y - 3 - i, 1, 2 * i + 1); R(c, '#2ce8f5', x + 2 + i, y - 3 - i, 1, 2 * i + 1); }
    R(c, '#0099db', x - 2, y - 5, 5, 5); R(c, '#bff8ff', x - 6, y - 5, 2, 2); R(c, '#bff8ff', x + 4, y - 5, 2, 2);
  } },
  // 人鱼尾：从腰部往下盖住双腿，弯向一侧，末端分成两片尾鳍
  tail: { back: false, draw: (c, _a, w, h) => {
    const fs = Math.max(0.6, h / 120);
    const x0 = M + w * 0.5, y0 = M + h * 0.66;
    const L = Math.round(46 * fs);
    const at = (u: number): [number, number, number] => [x0 + 26 * fs * Math.pow(u, 1.6), y0 + (h * 0.34 + 8 * fs) * u, (15 - 10 * u) * fs];
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= L; i++) pts.push(at(i / L));
    const [ex, ey] = at(1);
    for (let i = 0; i < Math.round(14 * fs); i++) { pts.push([ex + i * 0.95, ey - i * 0.55, Math.max(1.5, 4.5 * fs - i * 0.2)]); pts.push([ex + i * 0.45, ey + i * 0.9, Math.max(1.5, 4.5 * fs - i * 0.2)]); }
    for (const [x, y, r] of pts) dot(c, '#0f4f6e', x, y, r + 1.4);
    for (const [x, y, r] of pts) dot(c, '#2bb6c9', x, y, r);
    for (let i = 0; i <= L; i++) { const [x, y, r] = at(i / L); if (i % 3 === 0) dot(c, '#8ff0f6', x - r * 0.45, y - r * 0.2, Math.max(1, r * 0.26)); if (i % 5 === 2) R(c, '#1d8fa8', x + r * 0.1, y, Math.max(2, r * 0.6), 1); }
    for (let i = 0; i < 6; i++) R(c, '#5fe0e8', x0 - 12 * fs + i * 4 * fs, y0 - 2, 2, 2);
  } },
};
const overlayCache = new Map<string, THREE.CanvasTexture>();
function overlayTex(at: AtlasData, wear: Wear, key: string): THREE.CanvasTexture {
  const id = `${wear}:${key}`;
  let t = overlayCache.get(id);
  if (!t) {
    const r = at.rects[key];
    const cv = document.createElement('canvas'); cv.width = r[2] + 2 * M; cv.height = r[3] + 2 * M;
    WEAR[wear].draw(cv.getContext('2d')!, at.anchors[key], r[2], r[3]);
    t = new THREE.CanvasTexture(cv);
    t.flipY = false; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.NearestFilter;
    overlayCache.set(id, t);
  }
  return t;
}

const cardGeo = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
const shadowGeo = new THREE.CircleGeometry(0.5, 20).rotateX(-PI / 2);

/**
 * 像素纸片人。
 * 关键：只绕 Y 轴转向镜头（圆柱式广告牌），纸片永远竖直、脚永远贴地——
 * 俯拍时不会像球面广告牌那样向后倒而把脚插进地面（旧版穿模的根源）。
 */
export class Actor implements Billboard {
  holder = new THREE.Group();
  private bill = new THREE.Group();
  private inner = new THREE.Group();
  private card: THREE.Mesh;
  private mat: THREE.ShaderMaterial;
  private shadow: THREE.Mesh;
  private layers: { wear: Wear; mesh: THREE.Mesh; mat: THREE.ShaderMaterial; on: boolean }[] = [];
  private key = '';
  private seed: number;
  private k = 1;
  private _size = 1; private _sq = 0; private _tilt = 0; private _lift = 0; private _alpha = 1; private _flash = 0; private _sil = 0;
  private _silCol = new THREE.Vector3(0.07, 0.05, 0.12);
  private _flip = false; private _tint: THREE.Vector3 | null = null; private _shadow = true; private _lay = 0; private _yaw: number | null = null;
  private _emote = ''; private emoteCard: THREE.Mesh | null = null; private emoteMat: THREE.ShaderMaterial | null = null;
  height = 1.7;

  constructor(private atlas: AtlasData, public id: CharId, private baseSize = 1) {
    this.mat = pixelMat(atlas.tex, atlas.w, atlas.h);
    this.card = new THREE.Mesh(cardGeo, this.mat);
    this.card.renderOrder = 2;
    this.shadow = new THREE.Mesh(shadowGeo, new THREE.MeshBasicMaterial({ color: 0x0b0a16, transparent: true, opacity: 0.28, depthWrite: false }));
    this.shadow.position.y = 0.02; this.shadow.renderOrder = 1;
    this.inner.add(this.card); this.bill.add(this.inner); this.holder.add(this.bill, this.shadow);
    this.seed = id.charCodeAt(0) * 0.37 + id.length;
    this.set(CAST_SETS[id].front[0]);
  }
  /** 每帧开头复位瞬时状态（镜头函数里再链式设置） */
  begin() { this._size = 1; this._sq = 0; this._tilt = 0; this._lift = 0; this._alpha = 1; this._flash = 0; this._sil = 0; this._flip = false; this._tint = null; this._shadow = true; this._emote = ''; this._lay = 0; this._yaw = null; }
  wear(w: Wear): this {
    if (w === 'hood') this.wear('cape');
    const tex = overlayTex(this.atlas, w, this.key);
    const mat = pixelMat(tex, tex.image.width, tex.image.height);
    const m = new THREE.Mesh(cardGeo, mat);
    m.position.z = WEAR[w].back ? -0.01 : 0.01; m.renderOrder = WEAR[w].back ? 1 : 3;
    this.inner.add(m);
    this.layers.push({ wear: w, mesh: m, mat, on: true });
    this.syncLayers();
    return this;
  }
  /** 开关某件服饰（例如副歌里甩掉兜帽） */
  wearOn(w: Wear, on: boolean): this { for (const l of this.layers) if (l.wear === w || (w === 'hood' && l.wear === 'cape')) { l.on = on; l.mesh.visible = on; } return this; }
  set(key: string): this {
    if (key === this.key) return this;
    const r = this.atlas.rects[key];
    if (!r) throw new Error(`[cast] 缺少角色精灵「${key}」`);
    this.key = key; this.k = scaleFor(key);
    (this.mat.uniforms.rect.value as THREE.Vector4).set(r[0], r[1], r[2], r[3]);
    this.card.scale.set(r[2] * PX * this.k, r[3] * PX * this.k, 1);
    this.height = r[3] * PX * this.k * this.baseSize;
    this.syncLayers();
    return this;
  }
  private syncLayers() {
    const r = this.atlas.rects[this.key];
    for (const l of this.layers) {
      const tex = overlayTex(this.atlas, l.wear, this.key);
      l.mat.uniforms.map.value = tex;
      (l.mat.uniforms.texSize.value as THREE.Vector2).set(tex.image.width, tex.image.height);
      (l.mat.uniforms.rect.value as THREE.Vector4).set(0, 0, tex.image.width, tex.image.height);
      l.mesh.scale.set((r[2] + 2 * M) * PX * this.k, (r[3] + 2 * M) * PX * this.k, 1);
      l.mesh.position.y = -M * PX * this.k;
    }
  }
  walkBy(dist: number, cycle = 1.1): this {
    const s = CAST_SETS[this.id], n = WALK_N[this.id];
    const sz = this.baseSize * this._size, L = cycle * sz;
    const ph = (((dist % L) + L) % L) / L;
    this._lift += Math.abs(Math.sin(ph * TAU)) * 0.03 * sz;
    return this.set(`${s.walk}${cyc(ph * n, n)}`);
  }
  front(T: number): this { const s = CAST_SETS[this.id], ph = (T + this.seed * 1.3) % 2.8; return this.set(ph < 0.14 ? s.front[1] : s.front[0]); }
  act(name: string, T: number, t0 = 0): this {
    const m = ACTIONS[this.id]?.[name];
    if (!m) throw new Error(`[cast] 角色 ${this.id} 没有动作「${name}」`);
    const i = Math.floor(Math.max(0, T - t0) * m.fps + 1e-6);
    return this.set(m.frames[m.loop ? cyc(i, m.frames.length) : Math.min(m.frames.length - 1, i)]);
  }
  has(name: string) { return !!ACTIONS[this.id]?.[name]; }
  idle(T: number): this { return this.act(ACTIONS[this.id]?.idle ? 'idle' : 'float', T + this.seed * 1.3); }
  emote(fx: string | null, T = 0): this {
    if (!fx) { this._emote = ''; return this; }
    const seq = FX[fx] ?? (this.atlas.rects[fx] ? [fx] : null);
    if (!seq) throw new Error(`[cast] 没有表情贴「${fx}」`);
    this._emote = seq[cyc(Math.floor(T * 6), seq.length)];
    return this;
  }
  at(x: number, y: number, z: number): this { this.holder.position.set(x, y, z); return this; }
  flip(b = true): this { this._flip = b; return this; }
  size(s: number): this { this._size = s; return this; }
  sq(a: number): this { this._sq = a; return this; }
  tilt(r: number): this { this._tilt = r; return this; }
  lift(h: number): this { this._lift = h; return this; }
  alpha(a: number): this { this._alpha = a; return this; }
  flash(v: number): this { this._flash = v; return this; }
  sil(v: number, col = 0x120e1f): this { this._sil = v; this._silCol.copy(rgb(col)); return this; }
  tint(hex: number | null): this { this._tint = hex == null ? null : rgb(hex); return this; }
  noShadow(): this { this._shadow = false; return this; }
  hide(): this { this._alpha = 0; return this; }
  /** 平躺（0 竖立 → 1 仰面躺平，给俯拍用） */
  lay(v: number): this { this._lay = v; return this; }
  /** 固定朝向（不跟镜头转） */
  yaw(r: number): this { this._yaw = r; return this; }

  private commitEmote() {
    if (!this._emote) { if (this.emoteCard) this.emoteCard.visible = false; return; }
    if (!this.emoteCard) {
      this.emoteMat = pixelMat(this.atlas.tex, this.atlas.w, this.atlas.h);
      this.emoteCard = new THREE.Mesh(cardGeo, this.emoteMat); this.emoteCard.renderOrder = 4;
      this.bill.add(this.emoteCard);
    }
    const r = this.atlas.rects[this._emote], s = this.baseSize * this._size * this.k, side = this._flip ? -1 : 1;
    (this.emoteMat!.uniforms.rect.value as THREE.Vector4).set(r[0], r[1], r[2], r[3]);
    this.emoteMat!.uniforms.alpha.value = this._alpha;
    this.emoteCard.scale.set(r[2] * PX * 1.2 * s, r[3] * PX * 1.2 * s, 1);
    const a = this.atlas.anchors[this.key], body = this.atlas.rects[this.key];
    const hx = a ? (a.cx + a.hw * 0.45 - body[2] / 2) * PX * s : 0.3 * s;
    const top = a ? (body[3] - a.top) * PX * s : this.height;
    this.emoteCard.position.set(side * hx + 0.1 * s, top + 0.02 * s, 0.03);
    this.emoteCard.visible = true;
  }

  commit(camera: THREE.Camera, cardTint: THREE.Vector3) {
    const vis = this._alpha > 0.02;
    this.holder.visible = vis;
    if (!vis) return;
    // 圆柱式广告牌：只绕 Y 轴朝向镜头
    const wp = new THREE.Vector3(); this.holder.getWorldPosition(wp);
    const yaw = this._yaw ?? Math.atan2(camera.position.x - wp.x, camera.position.z - wp.z);
    this.bill.rotation.set(-PI / 2 * this._lay, yaw, 0, 'YXZ');
    this.bill.position.y = this._lift + (this._lay > 0 ? 0.05 * this._lay : 0);
    this.commitEmote();
    const s = this.baseSize * this._size;
    this.inner.scale.set(s * (1 + this._sq * 0.6), s * (1 - this._sq), 1);
    this.inner.rotation.z = this._tilt;
    const tint = this._tint ?? cardTint;
    this.mat.uniforms.cut.value = this.layers.some(l => l.wear === 'tail' && l.on) ? 0.9 : 2;
    for (const m of [this.mat, ...this.layers.map(l => l.mat)]) {
      const u = m.uniforms;
      u.flip.value = this._flip ? 1 : 0; u.alpha.value = this._alpha; u.flash.value = this._flash; u.sil.value = this._sil;
      (u.silColor.value as THREE.Vector3).copy(this._silCol);
      (u.tint.value as THREE.Vector3).copy(tint);
    }
    const r = this.atlas.rects[this.key];
    const w = Math.min(1.6, r[2] * PX * this.k * s * 0.6);
    const k = Math.max(0.25, 1 - this._lift * 0.25);
    this.shadow.visible = this._shadow && this._sil < 0.5 && this._lay < 0.5;
    this.shadow.scale.set(w * k, 1, w * 0.45 * k);
    (this.shadow.material as THREE.MeshBasicMaterial).opacity = 0.28 * k * this._alpha;
  }
}

/** 图集里的像素道具（篮子、沙漏、书、笔、卷轴……），同样只绕 Y 轴朝向镜头 */
export class PixelThing implements Faceable {
  holder = new THREE.Group();
  private card: THREE.Mesh;
  private mat: THREE.ShaderMaterial;
  private _yaw: number | null = null;
  constructor(atlas: AtlasData, public key: string, baseSize = 1) {
    const r = atlas.rects[key];
    if (!r) throw new Error(`[cast] 缺少道具格「${key}」`);
    this.mat = pixelMat(atlas.tex, atlas.w, atlas.h);
    (this.mat.uniforms.rect.value as THREE.Vector4).set(r[0], r[1], r[2], r[3]);
    this.card = new THREE.Mesh(cardGeo, this.mat); this.card.renderOrder = 3;
    this.card.scale.set(r[2] * PX * baseSize, r[3] * PX * baseSize, 1);
    this.holder.add(this.card);
  }
  at(x: number, y: number, z: number): this { this.holder.position.set(x, y, z); this.holder.visible = true; return this; }
  size(s: number): this { this.holder.scale.setScalar(s); return this; }
  flip(b = true): this { this.mat.uniforms.flip.value = b ? 1 : 0; return this; }
  rot(z: number): this { this.card.rotation.z = z; return this; }
  alpha(a: number): this { this.mat.uniforms.alpha.value = clamp(a); this.holder.visible = a > 0.02; return this; }
  yaw(r: number | null): this { this._yaw = r; return this; }
  hide(): this { this.holder.visible = false; return this; }
  face(camera: THREE.Camera, cardTint: THREE.Vector3) {
    const wp = new THREE.Vector3(); this.holder.getWorldPosition(wp);
    this.holder.rotation.y = this._yaw ?? Math.atan2(camera.position.x - wp.x, camera.position.z - wp.z);
    (this.mat.uniforms.tint.value as THREE.Vector3).copy(cardTint);
  }
}
