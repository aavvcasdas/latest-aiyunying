// 本鲸 —— 分支 `通用模板/engine/rigid-character.ts` 刚体骨架角色的 three.js 移植。
// 身体 + 四肢各三段（上段/下段/手掌或鞋）只做平移和旋转，表情（眼/睑/眉/泪/嘴）逐帧程序绘制。
// 另含四张按 `人物/提示词/whale_q版_绿幕.txt` 规则新增的姿态图：背影、抱膝坐、侧身仰望、侧身漫步。
import * as THREE from 'three';
import bindJson from '../assets/whale/bind.json';
import bodyUrl from '../assets/whale/body.png';
import eyeLUrl from '../assets/whale/eye_L.png';
import eyeRUrl from '../assets/whale/eye_R.png';
import aLuUrl from '../assets/whale/arm_L_upper.png';
import aLlUrl from '../assets/whale/arm_L_lower.png';
import aLeUrl from '../assets/whale/arm_L_end.png';
import aRuUrl from '../assets/whale/arm_R_upper.png';
import aRlUrl from '../assets/whale/arm_R_lower.png';
import aReUrl from '../assets/whale/arm_R_end.png';
import lLuUrl from '../assets/whale/leg_L_upper.png';
import lLlUrl from '../assets/whale/leg_L_lower.png';
import lLeUrl from '../assets/whale/leg_L_end.png';
import lRuUrl from '../assets/whale/leg_R_upper.png';
import lRlUrl from '../assets/whale/leg_R_lower.png';
import lReUrl from '../assets/whale/leg_R_end.png';
import backUrl from '../assets/whale/gen_back.png';
import sitUrl from '../assets/whale/gen_sit.png';
import lookupUrl from '../assets/whale/gen_lookup.png';
import walkUrl from '../assets/whale/gen_walk.png';
import benyuUrl from '../assets/benyu/benyu.png';

export type V2 = [number, number];
export type Limb = 'arm_R' | 'arm_L' | 'leg_R' | 'leg_L';
export type Emotion = 'neutral' | 'happy' | 'angry' | 'sad' | 'joy' | 'surprised';
export type PoseKind = 'rig' | 'back' | 'sit' | 'lookup' | 'walk';
export type ArmPose = 'rest' | 'down' | 'chest' | 'touchChest' | 'hug' | 'reach' | 'open' | 'point' | 'touchSide' | 'bow' | 'wave' | 'lips';
/** 笨鱼：分支 `人物/q版/笨鱼.png` 原作（Canvas 矢量导出，1024×1024），不重绘、不新增造型 */
export const BENYU_URL = benyuUrl;
export const BENYU_SPEC = { H: 1.08, foot: (1024 - 852) / 1024 };

interface ChainBind { root: V2; joint: V2; end: V2; tip: V2 }
interface Bind {
  w: number; h: number; ground: number;
  face: { eyes: Record<'R' | 'L', [number, number, number, number]>; mouth: V2 };
  chains: Record<Limb, ChainBind>;
}
const BIND = bindJson as unknown as Bind;

export const WHALE_URLS: Record<string, string> = {
  body: bodyUrl, eye_L: eyeLUrl, eye_R: eyeRUrl,
  arm_L_upper: aLuUrl, arm_L_lower: aLlUrl, arm_L_end: aLeUrl,
  arm_R_upper: aRuUrl, arm_R_lower: aRlUrl, arm_R_end: aReUrl,
  leg_L_upper: lLuUrl, leg_L_lower: lLlUrl, leg_L_end: lLeUrl,
  leg_R_upper: lRuUrl, leg_R_lower: lRlUrl, leg_R_end: lReUrl,
  back: backUrl, sit: sitUrl, lookup: lookupUrl, walk: walkUrl,
};

export const GENERATED_POSES = [
  { id: 'back', file: 'gen_back.png', title: '背影 · 望树空镜', url: backUrl },
  { id: 'sit', file: 'gen_sit.png', title: '抱膝 · 雨夜蜷坐', url: sitUrl },
  { id: 'lookup', file: 'gen_lookup.png', title: '仰望 · 祈愿天灯', url: lookupUrl },
  { id: 'walk', file: 'gen_walk.png', title: '漫步 · 迎风同行', url: walkUrl },
] as const;

/** 关节角（度）：[肩角(相对竖直向下), 肘屈曲]。R=角色右手（画面左侧） */
export const ARM_POSES: Record<Exclude<ArmPose, 'wave' | 'lips'>, { R: V2; L: V2 }> = {
  rest: { R: [-10, 0], L: [10, 0] },
  down: { R: [-4, 2], L: [4, -2] },
  chest: { R: [22, 78], L: [-22, -78] },
  touchChest: { R: [24, 82], L: [9, 0] },
  hug: { R: [34, 104], L: [-34, -104] },
  reach: { R: [-128, 14], L: [128, -14] },
  open: { R: [-50, -14], L: [50, 14] },
  point: { R: [-8, 0], L: [56, 16] },
  touchSide: { R: [-80, -4], L: [9, 0] },
  bow: { R: [12, 40], L: [-12, -40] },
};

export function armJoints(pose: ArmPose, t: number): { R: V2; L: V2 } {
  if (pose === 'wave') return { R: [-72, -65 + 8 * Math.sin(t * 5)], L: [10, 0] };
  if (pose === 'lips') return { R: lipsJoints(), L: [9, 0] };
  return ARM_POSES[pose];
}

let _lips: V2 | null = null;
/** 「指尖轻触嘴唇」：固定骨长下数值求解右臂肩 / 肘角，让指尖落在唇边（不拉伸骨头） */
function lipsJoints(): V2 {
  if (_lips) return _lips;
  const target: V2 = [BIND.face.mouth[0] - 10, BIND.face.mouth[1] + 14];
  let best: V2 = [24, 82], bd = Infinity;
  for (let s = -30; s <= 150; s += 1.5) {
    for (let e = -145; e <= 145; e += 1.5) {
      const p = computePose([0, 0], [s, e], [9, 0]).arm_R;
      const d = (p.tip[0] - target[0]) ** 2 + (p.tip[1] - target[1]) ** 2 + 0.015 * Math.max(0, 560 - p.joint[1]) ** 2;
      if (d < bd) { bd = d; best = [s, e]; }
    }
  }
  _lips = best;
  return best;
}

const PI = Math.PI;
const plus = (a: V2, b: V2): V2 => [a[0] + b[0], a[1] + b[1]];
const minus = (a: V2, b: V2): V2 => [a[0] - b[0], a[1] - b[1]];
const vlen = (a: V2) => Math.hypot(a[0], a[1]);
const deg = (a: number) => (a * PI) / 180;
const at = (root: V2, l: number, a: number): V2 => plus(root, [Math.sin(a) * l, Math.cos(a) * l]);
const rotate = (p: V2, a: number): V2 => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

interface ChainPose { root: V2; joint: V2; end: V2; tip: V2 }

function computePose(body: V2, R: V2, L: V2): Record<Limb, ChainPose> {
  const out = {} as Record<Limb, ChainPose>;
  for (const name of ['leg_R', 'leg_L', 'arm_R', 'arm_L'] as Limb[]) {
    const b = BIND.chains[name];
    const l1 = vlen(minus(b.joint, b.root));
    const l2 = vlen(minus(b.end, b.joint));
    const root = plus(b.root, body);
    let s = 0, e = 0;
    if (name === 'arm_R') { s = R[0]; e = Math.max(-145, Math.min(145, R[1])); }
    if (name === 'arm_L') { s = L[0]; e = Math.max(-145, Math.min(145, L[1])); }
    const joint = at(root, l1, deg(s));
    const end = at(joint, l2, deg(s + e));
    const angle = name.startsWith('arm')
      ? Math.atan2(end[1] - joint[1], end[0] - joint[0]) - Math.atan2(b.end[1] - b.joint[1], b.end[0] - b.joint[0])
      : 0;
    out[name] = { root, joint, end, tip: plus(end, rotate(minus(b.tip, b.end), angle)) };
  }
  return out;
}

/** 刚性映射：源骨段 → 目标骨段，只平移+旋转（与模板 drawLink 一致） */
function drawLink(ctx: CanvasRenderingContext2D, img: CanvasImageSource, sA: V2, sB: V2, tA: V2, tB: V2) {
  const u = minus(sB, sA), v = minus(tB, tA);
  ctx.save();
  ctx.translate(tA[0], tA[1]);
  ctx.rotate(Math.atan2(v[1], v[0]) - Math.atan2(u[1], u[0]));
  ctx.drawImage(img, -sA[0], -sA[1]);
  ctx.restore();
}

export interface Face { emotion: Emotion; strength: number; time: number; mouth?: number; blink?: number }

function faceChannels(f: Face) {
  const strength = clamp01(f.strength);
  const phase = ((f.time % 2.1) + 2.1) % 2.1;
  const blink = f.blink ?? Math.max(0, 1 - Math.abs(phase - 1.8) / 0.11);
  const joy = f.emotion === 'joy' ? strength : 0;
  const happy = f.emotion === 'happy' ? strength : 0;
  const sad = f.emotion === 'sad' ? strength : 0;
  const angry = f.emotion === 'angry' ? strength : 0;
  return {
    eye: clamp01((1 - blink) * (1 - 0.9 * joy - 0.35 * happy - 0.3 * sad)),
    mouth: clamp01(f.mouth ?? (joy * 0.85 + happy * 0.25 + (f.emotion === 'surprised' ? 0.8 * strength : 0))),
    happy, sad, angry, joy,
  };
}

/** 独立眼/睑/眉/泪/嘴（模板 drawExpression 的移植） */
function drawExpression(ctx: CanvasRenderingContext2D, img: Record<string, HTMLImageElement>, f: Face) {
  const A = BIND.face;
  const c = faceChannels(f);
  ctx.save();
  ctx.strokeStyle = '#613b4b'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const [side, box] of [['R', A.eyes.R], ['L', A.eyes.L]] as const) {
    const [x, y, w, h] = box;
    const cx = x + w / 2, cy = y + h / 2;
    if (c.eye > 0.12) {
      ctx.save();
      ctx.beginPath(); ctx.rect(x, y + h * (1 - c.eye) * 0.5, w, h * c.eye); ctx.clip();
      ctx.drawImage(img['eye_' + side], 0, 0);
      ctx.restore();
    } else {
      ctx.beginPath();
      const mid = cy + 9;
      ctx.moveTo(x + 9, mid);
      ctx.quadraticCurveTo(cx, mid + (c.joy || c.happy ? -15 : 17), x + w - 9, mid);
      ctx.stroke();
    }
    const inward = side === 'R' ? 1 : -1;
    const tilt = inward * (c.angry * 18 - c.sad * 15);
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 5 - tilt);
    ctx.quadraticCurveTo(cx, y - 3 - c.happy * 7, x + w - 12, y + 5 + tilt);
    ctx.stroke();
    if (c.sad > 0.3) {
      ctx.save();
      ctx.globalAlpha = c.sad * 0.8;
      ctx.fillStyle = '#90d5f0';
      ctx.beginPath();
      ctx.ellipse(x + (side === 'R' ? 14 : w - 14), y + h - 3, 5, 8 + 5 * Math.sin(f.time * 3) ** 2, 0, 0, 2 * PI);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.save();
  ctx.translate(A.mouth[0], A.mouth[1]);
  ctx.lineWidth = 2.5;
  if (c.mouth > 0.1) {
    ctx.fillStyle = '#773e59';
    ctx.beginPath();
    if (c.joy > 0.1) { ctx.moveTo(-16, 0); ctx.quadraticCurveTo(0, 4, 16, 0); ctx.quadraticCurveTo(0, 27, -16, 0); }
    else ctx.ellipse(0, 1, 10, 3 + c.mouth * 13, 0, 0, 2 * PI);
    ctx.fill();
    ctx.fillStyle = '#ee9fae';
    ctx.beginPath(); ctx.ellipse(0, 5 + c.mouth * 4, 6 + c.joy * 3, 3, 0, 0, 2 * PI); ctx.fill();
  } else {
    ctx.beginPath(); ctx.moveTo(-9, 0);
    ctx.quadraticCurveTo(0, c.sad ? -8 : c.angry ? -2 : 5 + c.happy * 5, 9, 0);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

function loadImg(url: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => rej(new Error('图片载入失败'));
    im.src = url;
  });
}

// ---------- 角色材质：描边逆光 / 剪影 / 去饱和 / 倒影 / 发梢微风 ----------
const CHAR_VS = /* glsl */`
#include <common>
#include <fog_pars_vertex>
varying vec2 vUv;
void main(){
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
const CHAR_FS = /* glsl */`
#include <common>
#include <fog_pars_fragment>
uniform sampler2D map;
uniform vec3 uTint; uniform vec3 uRim; uniform float uRimK; uniform float uOpacity;
uniform vec2 uTexel; uniform float uDesat; uniform float uTime; uniform float uSway;
uniform float uReflect; uniform float uSil; uniform vec3 uSilColor;
varying vec2 vUv;
void main(){
  vec2 uv = vUv;
  float band = smoothstep(0.16, 0.40, uv.y) * (1.0 - smoothstep(0.80, 0.97, uv.y));
  uv.x += sin(uv.y * 11.0 + uTime * 1.3) * uSway * band;
  if (uReflect > 0.5) uv.x += sin(uv.y * 70.0 + uTime * 3.0) * 0.004;
  vec4 c = texture2D(map, uv);
  if (c.a < 0.015) discard;
  float r = 7.0, s = 0.0;
  s += texture2D(map, uv + uTexel * vec2( r, 0.0)).a;
  s += texture2D(map, uv + uTexel * vec2(-r, 0.0)).a;
  s += texture2D(map, uv + uTexel * vec2(0.0,  r)).a;
  s += texture2D(map, uv + uTexel * vec2(0.0, -r)).a;
  s += texture2D(map, uv + uTexel * vec2( r,  r) * 0.7071).a;
  s += texture2D(map, uv + uTexel * vec2(-r,  r) * 0.7071).a;
  s += texture2D(map, uv + uTexel * vec2( r, -r) * 0.7071).a;
  s += texture2D(map, uv + uTexel * vec2(-r, -r) * 0.7071).a;
  float edge = smoothstep(0.0, 0.55, clamp(1.0 - s / 8.0, 0.0, 1.0));
  vec3 col = c.rgb * uTint;
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(l) * vec3(1.03, 1.0, 0.96), uDesat);
  col = mix(col, uSilColor, uSil);
  col += uRim * edge * uRimK;
  float a = c.a * uOpacity;
  if (uReflect > 0.5) a *= 1.0 - smoothstep(0.05, 0.62, vUv.y);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

function makeCharMat(tex: THREE.Texture, tw: number, th: number, reflect: boolean): THREE.ShaderMaterial {
  const m = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      map: { value: null },
      uTint: { value: new THREE.Color(1, 1, 1) },
      uRim: { value: new THREE.Color('#ffe2b8') },
      uRimK: { value: 0 },
      uOpacity: { value: 1 },
      uTexel: { value: new THREE.Vector2(1 / tw, 1 / th) },
      uDesat: { value: 0 },
      uTime: { value: 0 },
      uSway: { value: 0 },
      uReflect: { value: reflect ? 1 : 0 },
      uSil: { value: 0 },
      uSilColor: { value: new THREE.Color('#231a33') },
    }]),
    vertexShader: CHAR_VS,
    fragmentShader: CHAR_FS,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: !reflect,
    depthTest: !reflect,
    fog: true,
  });
  m.uniforms.map.value = tex;
  m.shadowSide = THREE.DoubleSide;
  return m;
}

function radialTex(inner: string, outer: string, size = 128): THREE.CanvasTexture {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d')!;
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gr.addColorStop(0, inner); gr.addColorStop(1, outer);
  g.fillStyle = gr; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export interface WhaleFrame {
  visible: boolean;
  pose: PoseKind;
  flipX?: boolean;
  x: number; y: number; z: number;
  R: V2; L: V2;
  face: Face;
  breathe: number;
  dip: number;
  shiver: number;
  billboardFull: boolean;
  tint: THREE.Color; rim: THREE.Color; rimK: number; desat: number; sil: number;
  opacity: number; reflect: number; sway: number; time: number; shadowK: number;
}

const SPEC: Record<PoseKind, { H: number; aspect: number; foot: number; tw: number; th: number }> = {
  rig: { H: 2.6, aspect: 912 / 1136, foot: (1136 - 1095) / 1136, tw: 912, th: 1136 },
  back: { H: 2.48, aspect: 633 / 999, foot: 7 / 1427, tw: 633, th: 999 },
  sit: { H: 1.87, aspect: 756 / 838, foot: 7 / 1117, tw: 756, th: 838 },
  lookup: { H: 2.52, aspect: 692 / 1007, foot: 0.004, tw: 692, th: 1007 },
  walk: { H: 2.48, aspect: 682 / 988, foot: 0.003, tw: 682, th: 988 },
};

export class WhaleActor {
  root = new THREE.Group();
  private group = new THREE.Group();
  private reflGroup = new THREE.Group();
  private img: Record<string, HTMLImageElement> = {};
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private rigTex: THREE.CanvasTexture;
  private meshes = {} as Record<PoseKind, THREE.Mesh>;
  private refl = {} as Record<PoseKind, THREE.Mesh>;
  private shadow: THREE.Mesh;
  private lastPose: Record<Limb, ChainPose> | null = null;
  private lastKey = '';
  ready = false;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = BIND.w; this.canvas.height = BIND.h;
    this.ctx = this.canvas.getContext('2d')!;
    this.rigTex = new THREE.CanvasTexture(this.canvas);
    this.rigTex.colorSpace = THREE.SRGBColorSpace;
    this.rigTex.anisotropy = 4;
    this.group.rotation.order = 'YXZ';
    this.reflGroup.rotation.order = 'YXZ';
    this.root.add(this.group, this.reflGroup);
    this.shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1, 40),
      new THREE.MeshBasicMaterial({ map: radialTex('rgba(20,12,30,0.85)', 'rgba(20,12,30,0)'), transparent: true, depthWrite: false }),
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.renderOrder = 2;
    this.root.add(this.shadow);
  }

  async load(onP?: (p: number) => void) {
    const keys = Object.keys(WHALE_URLS);
    let n = 0;
    await Promise.all(keys.map(async (k) => {
      this.img[k] = await loadImg(WHALE_URLS[k]);
      n++; onP?.(n / keys.length);
    }));
    const texFor = (k: PoseKind): THREE.Texture => {
      if (k === 'rig') return this.rigTex;
      const t = new THREE.Texture(this.img[k]);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      t.needsUpdate = true;
      return t;
    };
    for (const k of ['rig', 'back', 'sit', 'lookup', 'walk'] as PoseKind[]) {
      const s = SPEC[k];
      const tex = texFor(k);
      const geo = new THREE.PlaneGeometry(s.H * s.aspect, s.H);
      geo.translate(0, s.H * (0.5 - s.foot), 0);
      const m = new THREE.Mesh(geo, makeCharMat(tex, s.tw, s.th, false));
      m.castShadow = true;
      m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5, side: THREE.DoubleSide });
      m.renderOrder = 4;
      m.visible = false;
      this.group.add(m);
      this.meshes[k] = m;
      const r = new THREE.Mesh(geo, makeCharMat(tex, s.tw, s.th, true));
      r.scale.y = -1;
      r.renderOrder = 1;
      r.visible = false;
      this.reflGroup.add(r);
      this.refl[k] = r;
    }
    this.ready = true;
  }

  private drawRig(f: WhaleFrame) {
    const body: V2 = [0, f.breathe];
    const pose = computePose(body, f.R, f.L);
    this.lastPose = pose;
    const key = [f.R[0], f.R[1], f.L[0], f.L[1]].map((v) => v.toFixed(1)).join(',') + '|' +
      f.face.emotion + f.face.strength.toFixed(2) + '|' + (f.face.mouth ?? -1).toFixed(2) + '|' +
      faceChannels(f.face).eye.toFixed(2) + '|' + f.breathe.toFixed(2) + '|' + (Math.sin(f.face.time * 3) ** 2).toFixed(1);
    if (key === this.lastKey) return;
    this.lastKey = key;
    const ctx = this.ctx, img = this.img;
    ctx.clearRect(0, 0, BIND.w, BIND.h);
    const chain = (name: Limb) => {
      const b = BIND.chains[name], p = pose[name];
      drawLink(ctx, img[name + '_upper'], b.root, b.joint, p.root, p.joint);
      drawLink(ctx, img[name + '_lower'], b.joint, b.end, p.joint, p.end);
      drawLink(ctx, img[name + '_end'], b.end, b.tip, p.end, p.tip);
    };
    chain('leg_R'); chain('leg_L');
    ctx.drawImage(img.body, body[0], body[1]);
    chain('arm_R'); chain('arm_L');
    ctx.save(); ctx.translate(body[0], body[1]); drawExpression(ctx, img, f.face); ctx.restore();
    this.rigTex.needsUpdate = true;
  }

  /** 双手中点的世界坐标（用于「心事」光团） */
  handWorld(out: THREE.Vector3): THREE.Vector3 {
    const s = SPEC.rig;
    const p = this.lastPose;
    if (!p) return out.set(0, 1, 0);
    const px = (p.arm_R.end[0] + p.arm_L.end[0] + p.arm_R.tip[0] + p.arm_L.tip[0]) / 4;
    const py = (p.arm_R.end[1] + p.arm_L.end[1] + p.arm_R.tip[1] + p.arm_L.tip[1]) / 4;
    out.set((px - BIND.w / 2) / BIND.h * s.H, (BIND.ground - py) / BIND.h * s.H, 0.06);
    this.root.updateMatrixWorld(true);
    return this.meshes.rig.localToWorld(out);
  }

  /** 某只手指尖的世界坐标（唇边光圈用） */
  tipWorld(limb: 'arm_R' | 'arm_L', out: THREE.Vector3): THREE.Vector3 {
    const s = SPEC.rig;
    const p = this.lastPose;
    if (!p) return out.set(0, 1.5, 0);
    const t = p[limb].tip;
    out.set((t[0] - BIND.w / 2) / BIND.h * s.H, (BIND.ground - t[1]) / BIND.h * s.H, 0.08);
    this.root.updateMatrixWorld(true);
    return this.meshes.rig.localToWorld(out);
  }

  update(f: WhaleFrame, cam: THREE.Camera) {
    if (!this.ready) return;
    this.root.visible = f.visible && f.opacity > 0.005;
    if (!this.root.visible) return;
    for (const k of ['rig', 'back', 'sit', 'lookup', 'walk'] as PoseKind[]) {
      this.meshes[k].visible = k === f.pose;
      this.refl[k].visible = k === f.pose && f.reflect > 0.01;
    }
    if (f.pose === 'rig') this.drawRig(f);
    const shiverX = f.shiver ? Math.sin(f.time * 43) * 0.007 * f.shiver : 0;
    const walkStep = f.pose === 'walk' ? Math.abs(Math.sin(f.time * 4.8)) * 0.036 : 0;
    const walkRock = f.pose === 'walk' ? Math.sin(f.time * 4.8) * 0.025 : 0;
    const gx = f.x + shiverX, gy = f.y - f.dip * 0.07 + walkStep, gz = f.z;
    this.group.position.set(gx, gy, gz);
    this.reflGroup.position.set(gx, f.y, gz);
    const yaw = Math.atan2(cam.position.x - f.x, cam.position.z - f.z);
    let pitch = 0;
    if (f.billboardFull) {
      const hd = Math.hypot(cam.position.x - f.x, cam.position.z - f.z);
      pitch = -Math.min(1.0, Math.max(0, Math.atan2(cam.position.y - (f.y + 1.1), hd)));
    }
    this.group.rotation.set(pitch - f.dip * 0.2, yaw, walkRock);
    this.reflGroup.rotation.set(0, yaw, -walkRock);
    const br = f.pose === 'rig' ? 1 : 1 + 0.004 * Math.sin(f.time * 1.8);
    const sx = f.flipX ? -1 : 1;
    this.group.scale.set(sx, br, 1);
    this.reflGroup.scale.set(sx, 1, 1);
    const apply = (m: THREE.Mesh, op: number) => {
      const u = (m.material as THREE.ShaderMaterial).uniforms;
      (u.uTint.value as THREE.Color).copy(f.tint);
      (u.uRim.value as THREE.Color).copy(f.rim);
      u.uRimK.value = f.rimK;
      u.uDesat.value = f.desat;
      u.uSil.value = f.sil;
      u.uOpacity.value = op;
      u.uTime.value = f.time;
      u.uSway.value = f.pose === 'rig' ? 0 : f.sway;
    };
    apply(this.meshes[f.pose], f.opacity);
    if (f.reflect > 0.01) apply(this.refl[f.pose], f.reflect * f.opacity);
    const sw = f.pose === 'sit' ? 1.05 : 0.78;
    this.shadow.position.set(f.x, f.y + 0.012, f.z + 0.05);
    this.shadow.scale.set(sw, sw * 0.42, 1);
    (this.shadow.material as THREE.MeshBasicMaterial).opacity = f.shadowK * f.opacity;
  }
}

export interface SpriteFrame {
  visible: boolean; x: number; y: number; z: number; opacity: number;
  tint: THREE.Color; rim: THREE.Color; rimK: number; desat: number; sil: number;
  lean: number; time: number;
}

/** 单张立绘的公告板角色（笨鱼）：按分支设定压低透明度、轻剪影、脚下不投影（「接不上」） */
export class SpriteActor {
  root = new THREE.Group();
  private mesh: THREE.Mesh | null = null;
  ready = false;
  constructor(private url: string, private H: number, private foot: number) {
    this.root.rotation.order = 'YXZ';
    this.root.visible = false;
  }
  async load() {
    const img = await loadImg(this.url);
    const tex = new THREE.Texture(img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    const aspect = img.width / img.height;
    const geo = new THREE.PlaneGeometry(this.H * aspect, this.H);
    geo.translate(0, this.H * (0.5 - this.foot), 0);
    this.mesh = new THREE.Mesh(geo, makeCharMat(tex, img.width, img.height, false));
    this.mesh.renderOrder = 4;
    this.root.add(this.mesh);
    this.ready = true;
  }
  update(f: SpriteFrame, cam: THREE.Camera) {
    if (!this.ready || !this.mesh) return;
    this.root.visible = f.visible && f.opacity > 0.005;
    if (!this.root.visible) return;
    this.root.position.set(f.x, f.y, f.z);
    const yaw = Math.atan2(cam.position.x - f.x, cam.position.z - f.z);
    this.root.rotation.set(0, yaw, -f.lean * 0.16);
    this.root.scale.set(1, 1 + 0.012 * Math.sin(f.time * 2.1), 1);
    const u = (this.mesh.material as THREE.ShaderMaterial).uniforms;
    (u.uTint.value as THREE.Color).copy(f.tint);
    (u.uRim.value as THREE.Color).copy(f.rim);
    u.uRimK.value = f.rimK; u.uDesat.value = f.desat; u.uSil.value = f.sil;
    u.uOpacity.value = f.opacity; u.uTime.value = f.time; u.uSway.value = 0;
  }
}
