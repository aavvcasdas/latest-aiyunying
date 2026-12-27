import * as THREE from "three";
import frames from "./frames.json";
import atlas0 from "./assets/atlas0.webp";
import atlas1 from "./assets/atlas1.webp";
import atlas2 from "./assets/atlas2.webp";
import grokUrl from "./assets/grok.webp";
import { canvasTex } from "./gfx";
import { clamp, smooth, TAU } from "./math";

export type CharId = "claude" | "whale" | "gemini" | "gpt" | "bigfish" | "grok";

const HEIGHT: Record<CharId, number> = { claude: 2.05, whale: 1.92, gemini: 2.12, gpt: 2.1, bigfish: 1.92, grok: 3.0 };

/**
 * 分角色归一化骨架与护头飘发参数（由各角色待机帧像素网格实测）
 * 坐标系：yn=0 脚底，yn=1 头顶，ux=0 身体中轴（单位 = 角色参考身高 ref_h）
 * - headCy / headRx / headRy：刚体头部保护椭圆，禁止飘发变形压扁头部
 * - neckY：刚体歪头支点（位于下巴/领口）
 * - hairBot / hairTop / hairInner：两鬓以下外侧垂发/裙摆/尾巴飘动带
 * - legTop / legSplit：走路交替抬腿与前后摆幅区间
 */
type CharRig = {
  seed: number;
  legTop: number;
  legSplit: number;
  neckY: number;
  headCy: number;
  headRx: number;
  headRy: number;
  hairBot: number;
  hairTop: number;
  hairInner: number;
  tipDrop: number;
};

const RIG: Record<CharId, CharRig> = {
  whale: { seed: 3.7, legTop: 0.21, legSplit: -0.01, neckY: 0.53, headCy: 0.72, headRx: 0.185, headRy: 0.19, hairBot: 0.2, hairTop: 0.59, hairInner: 0.14, tipDrop: 0.45 },
  claude: { seed: 1.1, legTop: 0.2, legSplit: 0.005, neckY: 0.6, headCy: 0.79, headRx: 0.185, headRy: 0.19, hairBot: 0.2, hairTop: 0.67, hairInner: 0.145, tipDrop: 0.45 },
  gemini: { seed: 5.2, legTop: 0.22, legSplit: 0.0, neckY: 0.52, headCy: 0.71, headRx: 0.195, headRy: 0.21, hairBot: 0.18, hairTop: 0.6, hairInner: 0.15, tipDrop: 0.4 },
  gpt: { seed: 7.4, legTop: 0.19, legSplit: 0.0, neckY: 0.53, headCy: 0.71, headRx: 0.19, headRy: 0.2, hairBot: 0.18, hairTop: 0.6, hairInner: 0.145, tipDrop: 0.4 },
  bigfish: { seed: 9.1, legTop: 0.23, legSplit: -0.025, neckY: 0.57, headCy: 0.74, headRx: 0.18, headRy: 0.19, hairBot: 0.22, hairTop: 0.61, hairInner: 0.145, tipDrop: 0.42 },
  grok: { seed: 11.3, legTop: 0.23, legSplit: 0.005, neckY: 0.59, headCy: 0.74, headRx: 0.165, headRy: 0.175, hairBot: 0.05, hairTop: 0.65, hairInner: 0.16, tipDrop: 0.35 },
};

let ATLAS: THREE.Texture[] = [];
let GROK: THREE.Texture;

export async function loadTextures() {
  const loader = new THREE.TextureLoader();
  const load = async (u: string) => {
    const t = await loader.loadAsync(u);
    t.colorSpace = THREE.SRGBColorSpace;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.anisotropy = 4;
    return t;
  };
  [...ATLAS] = await Promise.all([load(atlas0), load(atlas1), load(atlas2)]);
  GROK = await load(grokUrl);
}

export function actionLength(c: CharId, a: string) {
  const m = (frames.chars as Record<string, { a: Record<string, number[]> }>)[c];
  return m?.a[a]?.length ?? 1;
}

export type ActorOpts = {
  x?: number;
  y?: number;
  z?: number;
  a?: string;
  f?: number;
  /** 可选：显式混合到另一个动作帧（用于动作切换过渡） */
  mixA?: string;
  mixF?: number;
  mixK?: number;
  /** 是否自动对小数帧 f 做帧间平滑混合（默认开启） */
  blend?: boolean;
  h?: number;
  flip?: boolean;
  rz?: number;
  sx?: number;
  sy?: number;
  /** 柔和挤压回弹（正=拉长，负=压扁，动作切换阻尼弹动） */
  sq?: number;
  lift?: number;
  /** 走路周期驱动（周期/秒），自动计算交替抬腿、前后摆步、上下起伏与摇摆 */
  walk?: number;
  walkPhase?: number;
  /** 行走方向偏向：+1 右 / -1 左 / 0 朝前 */
  walkDir?: number;
  /** 显式迈步相位与幅度（供 beat 同步的 walk() 辅助函数传入） */
  walkP?: number;
  walkA?: number;
  /** 护头飘发强度（默认 0.78，0 关闭） */
  wind?: number;
  /** 世界风向偏向 -1..+1（自动随 flip 修正保持世界风向一致） */
  windDir?: number;
  /** 刚体颈部支点歪头弧度（自动叠加微小呼吸摆头） */
  head?: number;
  /** 整体围绕脚底前/后倾弧度（刚体旋转，保持头部圆润不变形） */
  lean?: number;
  /** 呼吸幅度（默认 1） */
  breath?: number;
  /** 个体相位种子 */
  seed?: number;
  gray?: number;
  sil?: number;
  silColor?: string;
  tint?: string;
  bright?: number;
  alpha?: number;
  outline?: number;
  outlineColor?: string;
  outlineA?: number;
  rim?: number;
  rimColor?: string;
  rimDir?: [number, number];
  shadow?: number;
  foot?: number;
  up?: THREE.Vector3;
  billboard?: boolean;
  ry?: number;
  noCast?: boolean;
  /** 水面倒影波纹（>0 时仅做波纹扭曲，不做正常人物飘发/走路） */
  wave?: number;
  renderOrder?: number;
};

const VERT = /* glsl */ `
uniform vec4 uRect, uRect2, uFrameNorm;
uniform float uCharH, uWave, uTime, uSeed;
uniform float uBreath, uHead, uLean, uSq;
uniform float uWind, uWindDir;
uniform float uStepP, uStepA, uStepDir;
uniform float uLegTop, uLegSplit, uNeckY, uHairInner, uTipDrop;
uniform vec4 uHeadDome; // (0, headCy, headRx, headRy)
uniform vec2 uHairBand; // (hairBot, hairTop)
varying vec2 vUv, vUv2, vLocal;
varying float vDist;

void main(){
  vLocal = uv;
  vUv = uRect.xy + uv * uRect.zw;
  vUv2 = uRect2.xy + uv * uRect2.zw;
  vec3 p = position;

  if (uWave > 0.0) {
    // 仅用于水面倒影波纹
    float side = abs(uv.x - 0.5) * 2.0;
    p.x += sin(uTime * 2.2 + uv.y * 7.0) * uWave * side * side;
    p.y += sin(uTime * 2.2 + uv.x * 5.0) * uWave * 0.4 * side;
  } else {
    // 等距归一化角色空间：ux=0 身体中轴，yn=0 脚底，yn=1 头顶（X/Y 比例严格 1:1，防止歪头/飘发压扁头部）
    vec3 pm = vec3(uFrameNorm.x + uv.x * uFrameNorm.z, uFrameNorm.y + uv.y * uFrameNorm.w, 0.0);
    float ux = pm.x;
    float yn = pm.y;

    // 1. 走路：交替抬脚 + 前后 3D 摆步（严格限定在双脚/小腿内侧，不扯动长发与裙摆）
    if (uStepA > 0.0001) {
      float legY = smoothstep(uLegTop, uLegTop * 0.22, yn);
      float legX = 1.0 - smoothstep(0.11, 0.175, abs(ux - uLegSplit));
      float legMask = legY * legX;
      float lr = smoothstep(uLegSplit - 0.022, uLegSplit + 0.022, ux);
      float sP = sin(uStepP);
      float cP = cos(uStepP);
      float footLift = mix(max(0.0, sP), max(0.0, -sP), lr);
      float footSwing = mix(cP, -cP, lr);
      pm.y += legMask * uStepA * footLift;
      pm.z += legMask * uStepA * 1.45 * footSwing;
      pm.x += legMask * uStepA * 0.2 * footLift * uStepDir;
    }

    // 2. 呼吸微动：头部整体刚体平移起伏，胸腔轻微舒展（头部完全不压扁）
    float breathLift = smoothstep(0.18, uNeckY - 0.02, yn);
    pm.y += uBreath * 0.0085 * breathLift;
    float chest = smoothstep(0.24, 0.35, yn) * (1.0 - smoothstep(0.42, uNeckY - 0.01, yn));
    pm.x *= 1.0 + uBreath * 0.007 * chest;

    // 3. 护头型飘发：刚体头部圆顶排除 + 太阳穴以下垂发带，仅水平 X 与纵深 Z 柔波摆动
    if (abs(uWind) > 0.001) {
      float sideOut = smoothstep(uHairInner, uHairInner + 0.13, abs(ux));
      vec2 hd = vec2(ux / uHeadDome.z, (yn - uHeadDome.y) / uHeadDome.w);
      // 整个脸部/刘海/额头/头顶/发饰/耳根严格锁定为 0
      float outsideHead = smoothstep(0.92, 1.32, length(hd));
      // 垂发垂直区间：从发梢(hairBot)到太阳穴以下(hairTop)
      float belowTemple = 1.0 - smoothstep(uHairBand.y - 0.10, uHairBand.y + 0.02, yn);
      float aboveHem = smoothstep(uHairBand.x - 0.06, uHairBand.x + 0.11, yn);
      // 发梢越往下摆幅越舒展
      float tipGain = 0.42 + 0.78 * smoothstep(uHairBand.y, uHairBand.x + 0.05, yn);
      float hw = sideOut * outsideHead * belowTemple * aboveHem * tipGain;

      float ph = uTime * 2.35 + yn * 5.2 + ux * 2.4 + uSeed;
      float sw = sin(ph) * 0.56 + 0.34 * sin(uTime * 4.2 + yn * 8.4 + uSeed * 1.7) + 0.16 * sin(uTime * 1.5 - yn * 2.8 + uSeed * 0.6);
      float dx = uWind * hw * (sw * 0.036 + 0.020 * uWindDir);
      float dz = uWind * hw * sin(uTime * 2.9 + yn * 5.8 + uSeed * 1.3) * 0.044;
      pm.x += dx;
      pm.z += dz;
      // 仅对远离头部的下垂发梢加极微小的钟摆弧度，绝不拉扁头部
      float deepTip = 1.0 - smoothstep(uHairBand.y - 0.20, uHairBand.y - 0.06, yn);
      pm.y -= (dx * dx * uTipDrop) * deepTip;
    }

    // 4. 刚体颈部歪头：紧致过渡带 + 等距 2D 旋转矩阵，头部像玩偶一样圆润完整地转动
    if (abs(uHead) > 0.0005) {
      float hdW = smoothstep(uNeckY - 0.032, uNeckY + 0.032, yn);
      vec2 q = vec2(pm.x, pm.y - uNeckY);
      float an = uHead * hdW;
      float cs = cos(an), sn = sin(an);
      pm.x = cs * q.x + sn * q.y;
      pm.y = -sn * q.x + cs * q.y + uNeckY;
    }

    // 5. 整体前/后倾：围绕脚底做等距刚体旋转（避免水平错切压扁或拉斜头部）
    if (abs(uLean) > 0.0005) {
      float lW = smoothstep(0.0, 0.16, yn);
      float an = uLean * lW;
      float cs = cos(an), sn = sin(an);
      vec2 q = pm.xy;
      pm.x = cs * q.x + sn * q.y;
      pm.y = -sn * q.x + cs * q.y;
    }

    // 6. 柔和动作切换回弹（限制幅度，且主要作用于下半身以保护头部比例）
    if (abs(uSq) > 0.0005) {
      float bodyY = pm.y;
      float kHead = mix(1.0, 0.45, smoothstep(uNeckY - 0.06, uNeckY + 0.12, yn));
      float sq = uSq * kHead;
      pm.y = bodyY * (1.0 + sq);
      pm.x *= 1.0 - sq * 0.55;
    }

    // 映射回 quadGeo 局部空间
    p.x = (pm.x - uFrameNorm.x) / max(uFrameNorm.z, 1e-5);
    p.y = (pm.y - uFrameNorm.y) / max(uFrameNorm.w, 1e-5);
    p.z = pm.z * uCharH;
  }

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */ `
uniform sampler2D map, map2;
uniform vec2 uTexel, uTexel2;
uniform float uMix;
uniform float uOutline, uOutlineA; uniform vec3 uOutlineColor;
uniform vec3 uRimColor; uniform float uRim; uniform vec2 uRimDir;
uniform vec3 uTint; uniform float uGray, uSil, uAlpha, uBright, uFoot; uniform vec3 uSilColor;
uniform vec3 uFogColor; uniform float uFogDensity;
uniform vec4 uRect, uRect2;
varying vec2 vUv, vUv2, vLocal;
varying float vDist;

float A1(vec2 q){
  vec2 lo = uRect.xy, hi = uRect.xy + uRect.zw;
  if (q.x < lo.x || q.y < lo.y || q.x > hi.x || q.y > hi.y) return 0.0;
  return texture2D(map, q).a;
}
float A2(vec2 q){
  vec2 lo = uRect2.xy, hi = uRect2.xy + uRect2.zw;
  if (q.x < lo.x || q.y < lo.y || q.x > hi.x || q.y > hi.y) return 0.0;
  return texture2D(map2, q).a;
}
vec4 sampleChar(vec2 uv1, vec2 uv2){
  vec4 c1 = texture2D(map, uv1);
  if (uMix <= 0.001) return c1;
  vec4 c2 = texture2D(map2, uv2);
  float al = mix(c1.a, c2.a, uMix);
  vec3 rgb = (c1.rgb * c1.a * (1.0 - uMix) + c2.rgb * c2.a * uMix) / max(al, 0.0001);
  return vec4(rgb, al);
}
float sampleAlpha(vec2 off){
  float a1 = A1(vUv + off * uTexel);
  if (uMix <= 0.001) return a1;
  return mix(a1, A2(vUv2 + off * uTexel2), uMix);
}

void main(){
  vec4 c = sampleChar(vUv, vUv2);
  float a = c.a;
  float ol = 0.0;
  if (uOutlineA > 0.0) {
    for (int i = 0; i < 8; i++) {
      float an = float(i) * 0.7853981;
      ol = max(ol, sampleAlpha(vec2(cos(an), sin(an)) * uOutline));
    }
    ol = smoothstep(0.05, 0.7, ol);
  }
  vec3 col = c.rgb;
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(l) * vec3(0.9, 0.95, 1.08), uGray);
  col *= uTint;
  col *= mix(1.0 - uFoot, 1.0, smoothstep(0.0, 0.42, vLocal.y));
  if (uRim > 0.0) {
    float e = sampleAlpha(uRimDir * 6.0);
    float e2 = sampleAlpha(uRimDir * 13.0);
    float rim = a * clamp((1.0 - e) * 0.8 + (1.0 - e2) * 0.35, 0.0, 1.0);
    col += uRimColor * rim * uRim;
  }
  col *= uBright;
  col = mix(col, uSilColor, uSil);
  float oa = ol * uOutlineA;
  float outA = a + oa * (1.0 - a);
  vec3 outC = (col * a + uOutlineColor * oa * (1.0 - a)) / max(outA, 0.0001);
  if (outA * uAlpha < 0.04) discard;
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * vDist * vDist);
  outC = mix(outC, uFogColor, fogF);
  gl_FragColor = vec4(outC, outA * uAlpha);
}`;

const DEPTH_FRAG = /* glsl */ `
#include <packing>
uniform sampler2D map, map2;
uniform float uAlpha, uMix;
varying vec2 vUv, vUv2, vLocal;
varying float vDist;
void main(){
  float a = texture2D(map, vUv).a;
  if (uMix > 0.001) a = mix(a, texture2D(map2, vUv2).a, uMix);
  if (a * uAlpha < 0.5) discard;
  gl_FragColor = packDepthToRGBA(gl_FragCoord.z);
}`;

let _blob: THREE.Texture;
function blobTex() {
  if (_blob) return _blob;
  _blob = canvasTex(128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(10,8,30,0.62)");
    gr.addColorStop(0.55, "rgba(10,8,30,0.3)");
    gr.addColorStop(1, "rgba(10,8,30,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  });
  return _blob;
}

// 细分网格 36×52，让飘发、交替迈步与呼吸曲线柔和丝滑
const quadGeo = new THREE.PlaneGeometry(1, 1, 36, 52).translate(0.5, 0.5, 0);
const UP = new THREE.Vector3(0, 1, 0);
const _z = new THREE.Vector3();
const _x = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _wp = new THREE.Vector3();

type FrameRef = {
  tex: THREE.Texture;
  tw: number;
  th: number;
  x: number;
  y: number;
  w: number;
  h: number;
  ox: number;
  oy: number;
  refH: number;
};

function resolveFrame(id: CharId, a: string | undefined, f: number | undefined): FrameRef {
  const P = frames.pad;
  if (id === "grok") {
    const [gw, gh] = frames.grok;
    return { tex: GROK, tw: gw, th: gh, x: P, y: P, w: gw - P * 2, h: gh - P * 2, ox: -(gw - P * 2) / 2, oy: 0, refH: gh - 16 };
  }
  const meta = (frames.chars as Record<string, { h: number; a: Record<string, number[]> }>)[id];
  const list = meta.a[a ?? "idle"] ?? meta.a.idle ?? meta.a.float;
  const n = list.length;
  const fi = ((Math.floor(f ?? 0) % n) + n) % n;
  const fr = frames.frames[list[fi]];
  const [ai, x, y, w, h, ox, oy] = fr;
  const [tw, th] = frames.sizes[ai];
  return { tex: ATLAS[ai], tw, th, x, y, w, h, ox, oy, refH: meta.h };
}

export class Actor {
  root = new THREE.Group();
  body = new THREE.Group();
  quad: THREE.Mesh;
  shadow: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  depthMat: THREE.ShaderMaterial;
  up = new THREE.Vector3(0, 1, 0);
  billboard = true;
  ry = 0;

  constructor(public id: CharId) {
    const rig = RIG[id];
    const shared = {
      map: { value: null },
      map2: { value: null },
      uTexel: { value: new THREE.Vector2() },
      uTexel2: { value: new THREE.Vector2() },
      uRect: { value: new THREE.Vector4(0, 0, 1, 1) },
      uRect2: { value: new THREE.Vector4(0, 0, 1, 1) },
      uFrameNorm: { value: new THREE.Vector4(-0.3, 0, 0.6, 1) },
      uCharH: { value: HEIGHT[id] },
      uMix: { value: 0 },
      uAlpha: { value: 1 },
      uWave: { value: 0 },
      uTime: { value: 0 },
      uSeed: { value: rig.seed },
      uBreath: { value: 0 },
      uHead: { value: 0 },
      uLean: { value: 0 },
      uSq: { value: 0 },
      uWind: { value: 0.78 },
      uWindDir: { value: 0 },
      uStepP: { value: 0 },
      uStepA: { value: 0 },
      uStepDir: { value: 0 },
      uLegTop: { value: rig.legTop },
      uLegSplit: { value: rig.legSplit },
      uNeckY: { value: rig.neckY },
      uHeadDome: { value: new THREE.Vector4(0, rig.headCy, rig.headRx, rig.headRy) },
      uHairBand: { value: new THREE.Vector2(rig.hairBot, rig.hairTop) },
      uHairInner: { value: rig.hairInner },
      uTipDrop: { value: rig.tipDrop },
    };
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        ...shared,
        uOutline: { value: 4 },
        uOutlineA: { value: 0 },
        uOutlineColor: { value: new THREE.Color("#fff") },
        uRimColor: { value: new THREE.Color("#ffe2b8") },
        uRim: { value: 0.3 },
        uRimDir: { value: new THREE.Vector2(-0.7, 0.7) },
        uTint: { value: new THREE.Color(1, 1, 1) },
        uGray: { value: 0 },
        uSil: { value: 0 },
        uSilColor: { value: new THREE.Color("#000") },
        uBright: { value: 1 },
        uFoot: { value: 0.16 },
        uFogColor: { value: new THREE.Color() },
        uFogDensity: { value: 0 },
      },
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
    });
    this.depthMat = new THREE.ShaderMaterial({
      uniforms: shared,
      vertexShader: VERT,
      fragmentShader: DEPTH_FRAG,
      side: THREE.DoubleSide,
    });
    this.quad = new THREE.Mesh(quadGeo, this.mat);
    this.quad.customDepthMaterial = this.depthMat;
    this.quad.frustumCulled = false;
    this.body.add(this.quad);
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
    );
    this.shadow.renderOrder = -1;
    this.root.add(this.shadow, this.body);
    this.root.visible = false;
  }

  hide() {
    this.root.visible = false;
  }

  set(o: ActorOpts, time: number) {
    this.root.visible = true;
    const u = this.mat.uniforms;
    const rig = RIG[this.id];
    const P = frames.pad;
    const s0 = o.h ?? HEIGHT[this.id];
    const seed = o.seed ?? rig.seed;
    const actName = o.a ?? "idle";
    const fVal = o.f ?? 0;

    // 1. 主帧与跨动作/帧间平滑混合
    const f1 = resolveFrame(this.id, actName, fVal);
    let mixK = 0;
    let f2 = f1;
    if (this.id !== "grok") {
      if (o.mixA !== undefined && (o.mixK ?? 0) > 0.001) {
        f2 = resolveFrame(this.id, o.mixA, o.mixF ?? 0);
        mixK = clamp(o.mixK ?? 0);
      } else if (o.blend !== false) {
        const len = actionLength(this.id, actName);
        if (len > 1) {
          const frac = fVal - Math.floor(fVal);
          if (frac > 0.56) {
            f2 = resolveFrame(this.id, actName, Math.floor(fVal) + 1);
            // 仅在同一动作尺寸相近时做丝滑帧间混合，避免 UV 错位
            if (Math.abs(f2.w - f1.w) < f1.w * 0.16 && Math.abs(f2.h - f1.h) < f1.h * 0.16) {
              mixK = smooth((frac - 0.56) / 0.44);
            }
          }
        }
      }
    }

    const s = s0 / f1.refH;
    u.map.value = f1.tex;
    u.uTexel.value.set(1 / f1.tw, 1 / f1.th);
    if (this.id === "grok") u.uRect.value.set(0, 0, 1, 1);
    else u.uRect.value.set((f1.x - P) / f1.tw, 1 - (f1.y + f1.h + P) / f1.th, (f1.w + 2 * P) / f1.tw, (f1.h + 2 * P) / f1.th);

    u.map2.value = f2.tex;
    u.uTexel2.value.set(1 / f2.tw, 1 / f2.th);
    if (this.id === "grok") u.uRect2.value.set(0, 0, 1, 1);
    else u.uRect2.value.set((f2.x - P) / f2.tw, 1 - (f2.y + f2.h + P) / f2.th, (f2.w + 2 * P) / f2.tw, (f2.h + 2 * P) / f2.th);
    u.uMix.value = mixK;

    // 归一化矩形供 VERT 还原等距角色空间（ux=0 中轴，yn=0 脚底，yn=1 头顶）
    u.uFrameNorm.value.set((f1.ox - P) / f1.refH, (-f1.oy - P) / f1.refH, (f1.w + 2 * P) / f1.refH, (f1.h + 2 * P) / f1.refH);
    u.uCharH.value = s0;

    // 2. 走路参数（支持 walk 速度驱动 或 walkP/walkA 节拍驱动）
    const walkSpd = o.walk ?? 0;
    const isWalking = walkSpd > 0 || (o.walkA ?? 0) > 0;
    const stride = walkSpd > 0 ? (time * walkSpd + (o.walkPhase ?? 0)) * TAU : (o.walkP ?? 0);
    const brisk = walkSpd > 1.85 || (o.walkA ?? 0) >= 0.088;
    const stepA = walkSpd > 0 ? (brisk ? 0.095 : 0.068) : (o.walkA ?? 0);
    const walkBob = walkSpd > 0 ? Math.abs(Math.sin(stride)) * (brisk ? 0.052 : 0.03) * s0 : 0;
    const walkRoll = walkSpd > 0 ? Math.sin(stride) * (brisk ? 0.052 : 0.04) : 0;

    const lift = (o.lift ?? 0) + walkBob;
    this.quad.position.set((f1.ox - P) * s, (-f1.oy - P) * s + lift, 0);
    this.quad.scale.set((f1.w + 2 * P) * s, (f1.h + 2 * P) * s, 1);
    this.quad.castShadow = !o.noCast;

    const flip = o.flip ? -1 : 1;
    this.body.scale.set((o.sx ?? 1) * flip, o.sy ?? 1, 1);
    this.body.rotation.z = (o.rz ?? 0) + walkRoll;

    // 3. 呼吸、歪头、前倾、阻尼回弹、护头飘发
    const windBase = o.wind ?? (this.id === "grok" ? 0.72 : 0.78);
    const windBoost = isWalking ? (brisk ? 0.55 : 0.3) : 0;
    const wDirWorld = o.windDir ?? (o.walkDir ? -o.walkDir * 0.75 : 0);

    u.uSeed.value = seed;
    u.uBreath.value = Math.sin(time * 2.1 + seed * 2.4) * (o.breath ?? 1);
    u.uHead.value = ((o.head ?? 0) + Math.sin(time * 0.9 + seed * 5.0) * 0.02) * flip;
    const leanBase = o.lean ?? (walkSpd > 0 && o.walkDir ? o.walkDir * (brisk ? 0.075 : 0.042) : 0);
    u.uLean.value = leanBase * flip;
    u.uSq.value = clamp(o.sq ?? 0, -0.14, 0.14);
    u.uWind.value = o.wave ? 0 : windBase + windBoost;
    u.uWindDir.value = wDirWorld * flip;
    u.uStepP.value = stride;
    u.uStepA.value = stepA;
    u.uStepDir.value = (o.walkDir ?? 0) * flip;
    u.uWave.value = o.wave ?? 0;
    u.uTime.value = time;

    // 4. 色彩/轮廓/边缘光/阴影
    u.uGray.value = o.gray ?? 0;
    u.uSil.value = o.sil ?? 0;
    u.uSilColor.value.set(o.silColor ?? "#0b0a18");
    u.uTint.value.set(o.tint ?? "#ffffff");
    u.uBright.value = o.bright ?? 0.95;
    u.uAlpha.value = o.alpha ?? 1;
    u.uOutline.value = o.outline ?? 4;
    u.uOutlineA.value = o.outlineA ?? (o.outline ? 1 : 0);
    u.uOutlineColor.value.set(o.outlineColor ?? "#fff7ec");
    u.uRim.value = (o.rim ?? 0.28) * 0.7;
    u.uRimColor.value.set(o.rimColor ?? "#ffd8a8");
    const rd = o.rimDir ?? [-0.7, 0.7];
    u.uRimDir.value.set(rd[0] * flip, rd[1]);
    u.uFoot.value = o.foot ?? 0.14;
    this.quad.renderOrder = o.renderOrder ?? 0;

    this.root.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0);
    this.up.copy(o.up ?? UP).normalize();
    this.billboard = o.billboard ?? true;
    this.ry = o.ry ?? 0;

    const sh = o.shadow ?? 1;
    const k = 1 / (1 + lift * 0.8);
    this.shadow.visible = sh > 0;
    this.shadow.scale.set(s0 * 0.66 * k, 1, s0 * 0.3 * k);
    this.shadow.position.y = 0.02;
    (this.shadow.material as THREE.MeshBasicMaterial).opacity = sh * k * (o.alpha ?? 1);
  }

  /** 绕自身 up 轴面向相机 */
  orient(camera: THREE.Camera, fog: THREE.FogExp2) {
    if (!this.root.visible) return;
    this.mat.uniforms.uFogColor.value.copy(fog.color);
    this.mat.uniforms.uFogDensity.value = fog.density * 0.55;
    this.root.getWorldPosition(_wp);
    if (this.billboard) {
      _z.copy(camera.position).sub(_wp);
      _z.addScaledVector(this.up, -_z.dot(this.up));
      if (_z.lengthSq() < 1e-4) _z.set(0, 0, 1);
      _z.normalize();
    } else {
      _z.set(Math.sin(this.ry), 0, Math.cos(this.ry));
      _z.addScaledVector(this.up, -_z.dot(this.up)).normalize();
    }
    _x.crossVectors(this.up, _z).normalize();
    _m.makeBasis(_x, this.up, _z);
    this.root.quaternion.setFromRotationMatrix(_m);
  }
}
