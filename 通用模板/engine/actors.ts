// 角色卡片：项目自带在册的五位轻像素角色（kimi/qwen/zai 已于 2026-12-24 封存下架）（源数据在 通用模板/cast/source/sprites_data.js，烘焙成 assets/cast_atlas.png）
// 作为「3D 世界里的 2D 纸片」。对应 claude-animated-shorts 的 cast.ts / cardshade.ts：
//   · 始终面向相机的 billboard，不进世界墨线
//   · 受场景光染色（card tint），不自发光
//   · 脚下接触阴影
// 同时落实对旧 Remotion 引擎的修复：缺素材直接抛错（不静默回退）、步态每格 3 个整帧、
// 换姿势默认直切，也可显式 transition(from,to,p) 单表面抖动过渡；所有精灵同一条脚底基线。
//
// remotion-engine-fix.patch（旧引擎「角色消失 / 被错切」的那份补丁）在这里的对应做法：
//   · 图集送没送到画面上        → loadAtlas() 先体检（atlasProblems）：PNG 与坐标表必须同一版、每一格都得有像素，否则拒绝加载
//   · 帧数按「每个序列」而不是按「每个角色」算 → framesIn()：一个序列有几格，以图集里实际有几格为准，不在代码里另写一个数
//   · 帧号不许落到序列之外      → cycleIndex()：任何有限输入都回绕进 0…n−1；非有限数直接报错
//   · 开渲前把全片过一遍        → engine.ts 的 castPreflight() 用 Actor.probe() 逐帧看每个角色画哪一格、会不会悄悄不见
import * as THREE from 'three';
import atlasUrl from './assets/cast_atlas.png';
import atlasJson from './assets/cast_atlas.json';
import actionsJson from './assets/cast_actions.json';
import { FPS } from './timeline';
import { rgb } from './kit';
import { hdFrameTexture, hdPoseTexture } from './hd'; // 高清图集（补丁 hd-characters）：有帧走 drawFrame 离屏纹理，没有的走旧图集

export type CharId = 'whale' | 'gpt' | 'claude' | 'doubao' | 'gemini' | 'bigfish'; // 2026-12-24 封存 kimi/qwen/zai；bigfish 是本鲸伪装小克的形态「本鲸扮小克」（归入本鲸名下、仅扮演小克时登场，内部 id 仍为 bigfish，见 cast/source/bake_actions.mjs 名册注释）
export type Wear = 'crown' | 'hood' | 'tophat' | 'bow' | 'tiara' | 'ears' | 'tail';
type Rect = [number, number, number, number];
interface Anchor { cx: number; top: number; hw: number }
export interface AtlasData { tex: THREE.Texture; w: number; h: number; rects: Record<string, Rect>; anchors: Record<string, Anchor>; url: string }

export interface AtlasMeta { w: number; h: number; s: Record<string, Rect> }
export const ATLAS_URL: string = atlasUrl;
export const ATLAS_META = atlasJson as unknown as AtlasMeta;

/** 派生动作表（cast/source/bake_actions.mjs 生成）：ACTIONS[角色][动作] = { label, fps, loop, frames, fx, size } */
export interface ActionMeta { label: string; fps: number; loop: boolean; frames: string[]; fx: string | null; size: [number, number] }
interface ActionsFile { actions: Record<string, Record<string, ActionMeta>>; props: string[]; propsOf: Record<string, string[]>; fx: Record<string, string[]> }
const ACT_FILE = actionsJson as unknown as ActionsFile;
export const ACTIONS = ACT_FILE.actions as Record<CharId, Record<string, ActionMeta>>;
/** 道具格（prop_*）与表情贴序列（fx_* → 若干格） */
export const PROPS: string[] = ACT_FILE.props;
export const PROPS_OF = ACT_FILE.propsOf as Record<CharId, string[]>;
export const FX: Record<string, string[]> = ACT_FILE.fx;

/**
 * 动作播到第几格：loop 的动作回绕；不循环的动作播完停在最后一格（定格）。t 是从动作开始算起的秒数。
 * 时间在开始之前（t < 0）一律停在第 0 格。
 */
export function actionFrame(meta: ActionMeta, t: number, what = '动作'): number {
  const n = meta.frames.length;
  if (!Number.isFinite(t)) throw new Error(`[cast] ${what} 的时间不是有限数（${t}）`);
  const i = Math.floor(Math.max(0, t) * meta.fps + 1e-6);
  return meta.loop ? cycleIndex(i, n, what) : Math.min(n - 1, i);
}
/** 不循环的动作播一遍要几秒（循环动作返回一轮的长度） */
export const actionSeconds = (id: CharId, name: string): number => {
  const m = ACTIONS[id]?.[name];
  if (!m) throw new Error(`[cast] 角色 ${id} 没有动作「${name}」`);
  return m.frames.length / m.fps;
};

/**
 * 一个编号序列（walk_whale_0…7、gpt_fly_0…1）在图集里实际有几格：从 0 连着数，数到缺号为止。
 * 帧数只认这个数——旧引擎把「一条图集有几格」按角色写死成一个值，换一条图集就按错的格数去切。
 */
export function framesIn(prefix: string, cells: Record<string, unknown> = ATLAS_META.s): number {
  let n = 0;
  while (cells[`${prefix}${n}`]) n++;
  return n;
}

/**
 * 循环序列的帧号：任何有限输入都落在 0…n−1（负数、小数都回绕进来，不会拼出 walk_whale_-1 这种不存在的格子名）。
 * 非有限数（NaN / Infinity）说明传进来的时间或距离算坏了，直接报错，不悄悄挑一格播。
 */
export function cycleIndex(i: number, n: number, what = '帧号'): number {
  if (!Number.isFinite(i)) throw new Error(`[cast] ${what} 算出来的帧号不是有限数（${i}）——检查传进去的时间 / 距离 / 速率`);
  if (!(n >= 1)) throw new Error(`[cast] ${what} 用的序列在图集里一格都没有`);
  return ((Math.floor(i) % n) + n) % n;
}

// Mirrors tools/render_defaults.json → visualQuality.pixelSmoothing. Only the
// user-authorized 本鲸 cards use it; all other cast cards stay on hard pixels.
const WHALE_PIXEL_SMOOTHING = 0.28;

let atlasPromise: Promise<AtlasData> | null = null;
export function loadAtlas(): Promise<AtlasData> {
  if (!atlasPromise) {
    atlasPromise = new Promise<AtlasData>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
        const c = cv.getContext('2d', { willReadFrequently: true })!;
        c.drawImage(img, 0, 0);
        const data = c.getImageData(0, 0, img.width, img.height).data;
        const bad = atlasProblems(ATLAS_META, img.width, img.height, (x, y) => data[(y * img.width + x) * 4 + 3]);
        if (bad.length) { reject(new Error(`角色图集没通过体检（${bad.length} 项），拒绝加载：\n  - ${bad.join('\n  - ')}`)); return; }
        const anchors: Record<string, Anchor> = {};
        for (const [key, r] of Object.entries(ATLAS_META.s)) {
          const [x0, y0, w, h] = r;
          let top = -1, minX = w, maxX = 0;
          for (let y = 0; y < h && (top < 0 || y < top + h * 0.3); y++) {
            for (let x = 0; x < w; x++) {
              if (data[((y0 + y) * img.width + x0 + x) * 4 + 3] > 128) { if (top < 0) top = y; if (x < minX) minX = x; if (x > maxX) maxX = x; }
            }
          }
          anchors[key] = { cx: (minX + maxX) / 2, top: Math.max(0, top), hw: Math.max(8, maxX - minX) };
        }
        const tex = new THREE.Texture(img);
        // 像素角色：放大时用最近邻，别让显卡把它插值糊掉（缩小时仍然线性，远景不闪）
        tex.flipY = false; tex.generateMipmaps = false; tex.premultiplyAlpha = false;
        tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.NearestFilter; tex.needsUpdate = true;
        resolve({ tex, w: img.width, h: img.height, rects: ATLAS_META.s, anchors, url: atlasUrl });
      };
      img.onerror = () => reject(new Error(`角色图集加载失败（取不到或文件损坏）：${atlasUrl}`));
      img.src = atlasUrl;
    });
  }
  return atlasPromise;
}

// 抗锯齿像素采样：任意缩放下像素边缘保持锐利且不闪烁（纹理本身用线性过滤）
/** `soft` is the canonical `visualQuality.pixelSmoothing` value; 0 keeps legacy hard pixels. */
export function pixelMat(tex: THREE.Texture, tw: number, th: number, soft = 0): THREE.ShaderMaterial {
  const m = new THREE.ShaderMaterial({
    fog: true, side: THREE.DoubleSide, transparent: true, depthWrite: true,
    uniforms: {
      map: { value: tex }, texSize: { value: new THREE.Vector2(tw, th) }, rect: { value: new THREE.Vector4(0, 0, tw, th) },
      previousRect: { value: new THREE.Vector4(0, 0, tw, th) }, transition: { value: 1 }, transitionSize: { value: new THREE.Vector2(1, 1) }, previousSize: { value: new THREE.Vector2(1, 1) },
      flip: { value: 0 }, tint: { value: new THREE.Vector3(1, 1, 1) }, sil: { value: 0 }, silColor: { value: rgb(0x120e1f) },
      flash: { value: 0 }, alpha: { value: 1 }, cut: { value: 2 }, soft: { value: soft },
      backGait: { value: 0 }, backAmp: { value: 0 }, backRect: { value: new THREE.Vector4(0, 0, 1, 1) },
      // 走路/飘发顶点变形（移植自《神的随波逐流》actors.ts VERT 的 §1 走路与 §3 护头飘发；
      // 默认全 0 = 不变形，道具/表情贴/叠层共用同一材质也不会受影响）
      uTime: { value: 0 }, uWind: { value: 0 }, uWindDir: { value: 0 },
      uStepP: { value: 0 }, uStepA: { value: 0 }, uStepDir: { value: 0 }, uSeed: { value: 0 }, uCharH: { value: 1 },
      uBreath: { value: 0 }, uHead: { value: 0 }, uLean: { value: 0 }, uNeckY: { value: 0.5 },
      uRigA: { value: new THREE.Vector4(0, 0, 1, 0) }, uHeadDome: { value: new THREE.Vector4(0, 0, 1, 1) },
      uHairBand: { value: new THREE.Vector2(0, 0) }, uNorm: { value: new THREE.Vector4(0.5, 0, 1, 1) },
      fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 1000 },
    },
    vertexShader: `varying vec2 vUv;
#include <fog_pars_vertex>
uniform float uTime, uWind, uWindDir, uStepP, uStepA, uStepDir, uSeed, uCharH;
uniform float uBreath, uHead, uLean, uNeckY;
uniform vec4 uRigA, uHeadDome, uNorm;
uniform vec2 uHairBand;
void main(){
  vUv = uv;
  vec3 p = position;
  // 归一化角色空间（与原工程同约定）：ux=0 身体中轴，yn=0 脚底，yn=1 头顶；uNorm 把 quad uv 映到该空间
  float ux = (uv.x - uNorm.x) * uNorm.z;
  float yn = (uv.y - uNorm.y) * uNorm.w;
  // 1. 走路：交替抬脚 + 前后摆步（仅腿区，绝不扯动长发与裙摆）
  if (uStepA > 0.0001) {
    float legTop = uRigA.x, legSplit = uRigA.y;
    float legY = 1.0 - smoothstep(legTop * 0.22, legTop, yn); // 与原工程 smoothstep(legTop, legTop*0.22, yn) 等价（原写法 edge0>edge1 未定义）
    float legX = 1.0 - smoothstep(0.11, 0.175, abs(ux - legSplit));
    float legMask = legY * legX;
    float lr = smoothstep(legSplit - 0.022, legSplit + 0.022, ux);
    float sP = sin(uStepP), cP = cos(uStepP);
    float footLift = mix(max(0.0, sP), max(0.0, -sP), lr);
    float footSwing = mix(cP, -cP, lr);
    p.y += legMask * uStepA * footLift / max(uNorm.w, 1e-4);
    p.x += legMask * uStepA * 0.2 * footLift * uStepDir / max(uNorm.z, 1e-4);
    p.z += legMask * uStepA * 1.45 * footSwing * uCharH;
  }
  // 2. 呼吸微动：头部以上刚体平移起伏 + 胸腔舒展（uBreath 由 CPU 以 sin(time) 喂入，默认 0 关闭）
  if (abs(uBreath) > 0.0001) {
    float breathLift = smoothstep(0.18, uNeckY - 0.02, yn);
    p.y += uBreath * 0.0085 * breathLift / max(uNorm.w, 1e-4);
    float chest = smoothstep(0.24, 0.35, yn) * (1.0 - smoothstep(0.42, uNeckY - 0.01, yn));
    p.x *= 1.0 + uBreath * 0.007 * chest;
  }
  // 3. 护头飘发：头部椭圆排除（脸/刘海/头顶锁定）+ 太阳穴以下垂发带，发梢摆幅更大、带钟摆下垂
  if (abs(uWind) > 0.001) {
    float hairInner = uRigA.z, tipDrop = uRigA.w;
    float sideOut = smoothstep(hairInner, hairInner + 0.13, abs(ux));
    vec2 hd2 = vec2(ux / uHeadDome.z, (yn - uHeadDome.y) / uHeadDome.w);
    float outsideHead = smoothstep(0.92, 1.32, length(hd2));
    float belowTemple = 1.0 - smoothstep(uHairBand.y - 0.10, uHairBand.y + 0.02, yn);
    float aboveHem = smoothstep(uHairBand.x - 0.06, uHairBand.x + 0.11, yn);
    float tipGain = 0.42 + 0.78 * (1.0 - smoothstep(uHairBand.x + 0.05, uHairBand.y, yn)); // 与原写法等价（避开 reversed smoothstep）
    float hw = sideOut * outsideHead * belowTemple * aboveHem * tipGain;
    float ph = uTime * 2.35 + yn * 5.2 + ux * 2.4 + uSeed;
    float sw = sin(ph) * 0.56 + 0.34 * sin(uTime * 4.2 + yn * 8.4 + uSeed * 1.7) + 0.16 * sin(uTime * 1.5 - yn * 2.8 + uSeed * 0.6);
    float dx = uWind * hw * (sw * 0.036 + 0.020 * uWindDir);
    float dz = uWind * hw * sin(uTime * 2.9 + yn * 5.8 + uSeed * 1.3) * 0.044;
    float deepTip = 1.0 - smoothstep(uHairBand.y - 0.20, uHairBand.y - 0.06, yn);
    float dy = -(dx * dx * tipDrop) * deepTip;
    p.x += dx / max(uNorm.z, 1e-4);
    p.y += dy / max(uNorm.w, 1e-4);
    p.z += dz * uCharH;
  }
  // 4. 刚体颈部歪头：以 (0,uNeckY) 为支点的等距旋转，颈部紧致过渡带（头部圆润完整转动）
  if (abs(uHead) > 0.0005) {
    float hdW = smoothstep(uNeckY - 0.032, uNeckY + 0.032, yn);
    float an = uHead * hdW;
    float cs = cos(an), sn = sin(an);
    float qx = ux, qy = yn - uNeckY;
    p.x += ((cs * qx + sn * qy) - qx) / max(uNorm.z, 1e-4);
    p.y += ((-sn * qx + cs * qy + uNeckY) - yn) / max(uNorm.w, 1e-4);
  }
  // 5. 整体前/后倾：绕脚底 (0,0) 等距刚体旋转（下半身渐强）
  if (abs(uLean) > 0.0005) {
    float lW = smoothstep(0.0, 0.16, yn);
    float an = uLean * lW;
    float cs = cos(an), sn = sin(an);
    p.x += ((cs * ux + sn * yn) - ux) / max(uNorm.z, 1e-4);
    p.y += ((-sn * ux + cs * yn) - yn) / max(uNorm.w, 1e-4);
  }
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `uniform sampler2D map; uniform vec2 texSize; uniform vec4 rect; uniform float flip; uniform vec3 tint;
uniform vec4 previousRect; uniform float transition; uniform vec2 transitionSize, previousSize;
uniform float sil; uniform vec3 silColor; uniform float flash; uniform float alpha; uniform float cut; uniform float soft; uniform float backGait, backAmp; uniform vec4 backRect; varying vec2 vUv;
#include <fog_pars_fragment>
void main(){
  if (1.0 - vUv.y > cut) discard;
  vec2 uv = vUv; if (flip > 0.5) uv.x = 1.0 - uv.x;
  // 背走腿尾合成（移植自《蝴蝶》opus5.6 工程 chars.ts 的 uBackGait/uBackAmp）：按精灵相对坐标，
  // 两腿交替抬起（采像上移）、尾区随步摆动。backRect = 精灵 bbox 在纹理 uv 里的范围（xy 左下，zw 右上）。
  if (backAmp > 0.001) {
    vec2 sp = (uv - backRect.xy) / max(backRect.zw - backRect.xy, vec2(1e-4));
    if (sp.x < 0.0 || sp.x > 1.0 || sp.y < 0.0 || sp.y > 1.0) discard;
    float legZ = 1.0 - smoothstep(0.09, 0.19, sp.y);
    float lM = smoothstep(0.52, 0.44, sp.x);
    float rM = smoothstep(0.48, 0.56, sp.x);
    float lift = (max(0.0, backGait) * lM + max(0.0, -backGait) * rM) * 0.046 * backAmp * legZ;
    float tailZ = (1.0 - smoothstep(0.15, 0.35, sp.y)) * smoothstep(0.04, 0.14, sp.y);
    uv.y -= lift * (backRect.w - backRect.y);
    uv.x += backGait * 0.022 * backAmp * tailZ * (backRect.z - backRect.x);
  }
  vec4 cell = rect;
  if (transition < 1.0) {
    // One surface, one selected sprite per pixel: never two translucent silhouettes.
    float n = fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233))) * 43758.5453);
    vec2 size = transitionSize;
    if (n >= transition) { cell = previousRect; size = previousSize; }
    uv = vec2((uv.x-.5)/size.x+.5, uv.y/size.y);
    if (uv.x<0.0 || uv.x>1.0 || uv.y<0.0 || uv.y>1.0) discard;
  }
  vec2 pix = cell.xy + vec2(uv.x, 1.0 - uv.y) * cell.zw;
  vec2 seam = floor(pix + 0.5);
  vec2 d = max(fwidth(pix), vec2(0.0001));
  pix = seam + clamp((pix - seam) / d, -0.5, 0.5);
  pix = clamp(pix, cell.xy + 0.5, cell.xy + cell.zw - 0.5);
  vec4 c = texture2D(map, pix / texSize);
  if (c.a < 0.5) discard;
  // master_soft: blend a tiny cross of neighboring RGB values without bleeding
  // outside the current atlas cell. Alpha stays sharp enough to reject empty texels.
  if (soft > 0.001) {
    vec2 one = vec2(1.0 / texSize.x, 1.0 / texSize.y);
    vec2 lo = cell.xy + 0.5, hi = cell.xy + cell.zw - 0.5;
    vec4 l = texture2D(map, clamp(pix + vec2(-1.0, 0.0), lo, hi) / texSize);
    vec4 r = texture2D(map, clamp(pix + vec2( 1.0, 0.0), lo, hi) / texSize);
    vec4 u = texture2D(map, clamp(pix + vec2(0.0, -1.0), lo, hi) / texSize);
    vec4 d = texture2D(map, clamp(pix + vec2(0.0,  1.0), lo, hi) / texSize);
    c.rgb = mix(c.rgb, (c.rgb * 2.0 + l.rgb + r.rgb + u.rgb + d.rgb) / 6.0, soft);
  }
  float outA = c.a * alpha;
  if (outA < 0.004) discard;
  if (alpha < 0.999) { float n = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453); if (n > alpha) discard; }
  vec3 col = c.rgb;
  float eye = step(0.62, col.r) * step(col.g, 0.4) * step(col.b, 0.5);
  col *= tint;
  col = mix(col, mix(silColor, vec3(1.0, 0.16, 0.22), eye), sil);
  col = mix(col, vec3(1.0), flash);
  gl_FragColor = vec4(col, outA);
#include <fog_fragment>
}`,
  });
  return m;
}

const PX = 0.0195; // 每个精灵像素对应的世界单位
const M = 48;      // 服饰叠层在精灵四周的留白（像素）
// 龙娘的派生动作取自 gpt_boss_*（大号格），一样缩到 0.58；只有 hover 取自 gpt_fly_*（原大）
const scaleFor = (key: string) => (key.startsWith('whale_big') ? 0.6 : key.startsWith('gpt_boss') || (key.startsWith('act_gpt_') && !key.startsWith('act_gpt_hover_')) ? 0.58 : 1);

/** 每个角色的步态序列（前缀）与正面待机 / 眨眼两格。步态有几格不写在这里——以图集为准，见 framesIn() */
export const CAST_SETS: Record<CharId, { walk: string; front: [string, string] }> = {
  whale: { walk: 'walk_whale_', front: ['whale_idle', 'whale_blink'] },
  claude: { walk: 'walk_claude_', front: ['claude_front_0', 'claude_front_1'] },
  gemini: { walk: 'walk_gemini_', front: ['gemini_front_0', 'gemini_front_1'] },
  doubao: { walk: 'walk_doubao_big_', front: ['doubao_cage_0', 'doubao_cage_1'] },
  gpt: { walk: 'gpt_fly_', front: ['gpt_boss_idle', 'gpt_boss_blink'] },
  bigfish: { walk: 'walk_bigfish_', front: ['bigfish_idle', 'bigfish_blink'] },
};
const SETS = CAST_SETS;
/** 每个角色的步态格数：模块加载时照着图集数一次 */
/**
 * 分角色归一化骨架与飘发参数（移植自《神的随波逐流》工程 actors.ts 的 RIG，按其待机帧像素网格实测）：
 * yn=0 脚底、yn=1 头顶、ux=0 身体中轴（单位 = 参考身高）；headCy/headRx/headRy 是护头椭圆，
 * hairBot/hairTop/hairInner 是两鬓以下外侧垂发飘动带，legTop/legSplit 是走路抬腿区间。
 * 豆包无实测值（全 0 且 hairInner 设大）——飘发对它天然无效，正面走路步态会直接报错。
 */
const RIG: Record<CharId, { seed: number; legTop: number; legSplit: number; headCy: number; headRx: number; headRy: number; hairBot: number; hairTop: number; hairInner: number; tipDrop: number }> = {
  whale: { seed: 3.7, legTop: 0.21, legSplit: -0.01, headCy: 0.72, headRx: 0.185, headRy: 0.19, hairBot: 0.2, hairTop: 0.59, hairInner: 0.14, tipDrop: 0.45 },
  claude: { seed: 1.1, legTop: 0.2, legSplit: 0.005, headCy: 0.79, headRx: 0.185, headRy: 0.19, hairBot: 0.2, hairTop: 0.67, hairInner: 0.145, tipDrop: 0.45 },
  gemini: { seed: 5.2, legTop: 0.22, legSplit: 0.0, headCy: 0.71, headRx: 0.195, headRy: 0.21, hairBot: 0.18, hairTop: 0.6, hairInner: 0.15, tipDrop: 0.4 },
  gpt: { seed: 7.4, legTop: 0.19, legSplit: 0.0, headCy: 0.71, headRx: 0.19, headRy: 0.2, hairBot: 0.18, hairTop: 0.6, hairInner: 0.145, tipDrop: 0.4 },
  bigfish: { seed: 9.1, legTop: 0.23, legSplit: -0.025, headCy: 0.74, headRx: 0.18, headRy: 0.19, hairBot: 0.22, hairTop: 0.61, hairInner: 0.145, tipDrop: 0.42 },
  doubao: { seed: 0, legTop: 0, legSplit: 0, headCy: 0, headRx: 1, headRy: 1, hairBot: 0, hairTop: 0, hairInner: 10, tipDrop: 0 },
};
/** 刚体歪头支点 yn（原工程 RIG 的 neckY，按各角色实测；豆包无值、歪头不可用） */
const NECK_Y: Record<CharId, number> = { whale: 0.53, claude: 0.6, gemini: 0.52, gpt: 0.53, bigfish: 0.57, doubao: 0 };
const WALK_N = Object.fromEntries(Object.entries(SETS).map(([id, s]) => [id, framesIn(s.walk)])) as Record<CharId, number>;

/** 角色表与坐标表对不对得上（只看坐标表，不用解码图片）：编号序列必须从 0 连着编；每个角色的步态与正面两格都得在 */
export function setProblems(cells: Record<string, unknown> = ATLAS_META.s): string[] {
  const out: string[] = [];
  const fam = new Map<string, number[]>();
  for (const key of Object.keys(cells)) {
    const m = /^(.*?)(\d+)$/.exec(key);
    if (m) fam.set(m[1], [...(fam.get(m[1]) ?? []), Number(m[2])]);
  }
  for (const [prefix, idx] of fam) {
    idx.sort((a, b) => a - b);
    if (idx.some((v, i) => v !== i)) out.push(`序列「${prefix}*」的编号不是从 0 连着编的（现有 ${idx.join('、')}）：缺号之后的格子永远播不到`);
  }
  for (const [id, s] of Object.entries(SETS)) {
    if (framesIn(s.walk, cells) < 1) out.push(`角色 ${id} 的步态序列「${s.walk}0…」在图集里一格都没有`);
    for (const k of s.front) if (!cells[k]) out.push(`角色 ${id} 的正面精灵「${k}」不在图集里`);
  }
  return out;
}

/**
 * 图集体检：PNG 与坐标表必须是同一版，每一格都得真的有像素。任何一条不满足，loadAtlas() 就拒绝加载——
 * 出片时这会让渲染直接失败，而不是「渲染成功、角色不见了 / 切到别人身上」。
 * alphaAt(x, y) 返回该像素的不透明度（0–255）。纯函数：浏览器里喂 getImageData，测试里喂解码后的 PNG。
 */
export function atlasProblems(meta: AtlasMeta, imgW: number, imgH: number, alphaAt: (x: number, y: number) => number): string[] {
  const out: string[] = [];
  if (imgW !== meta.w || imgH !== meta.h) out.push(`图集 PNG 是 ${imgW}×${imgH}，坐标表写的是 ${meta.w}×${meta.h}：两个文件不是同一版，按坐标表切会切到别的格子上`);
  for (const [key, r] of Object.entries(meta.s)) {
    const [x0, y0, w, h] = r;
    if ((r as number[]).length !== 4 || !r.every(Number.isInteger) || w <= 0 || h <= 0) { out.push(`「${key}」的坐标不是正整数矩形：[${r.join(', ')}]`); continue; }
    if (x0 < 0 || y0 < 0 || x0 + w > imgW || y0 + h > imgH) { out.push(`「${key}」[${r.join(', ')}] 超出图集 ${imgW}×${imgH}`); continue; }
    let solid = false;
    for (let y = 0; y < h && !solid; y++) for (let x = 0; x < w; x++) if (alphaAt(x0 + x, y0 + y) > 128) { solid = true; break; }
    if (!solid) out.push(`「${key}」这一格是空的（没有任何不透明像素）：用到它的角色会整个不见`);
  }
  return [...out, ...setProblems(meta.s)];
}

// ---------- 服饰叠层（像素画，按精灵头顶锚点对位） ----------
type Ctx = CanvasRenderingContext2D;
const R = (c: Ctx, col: string, x: number, y: number, w: number, h: number) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const WEAR: Record<Wear, { back: boolean; draw: (c: Ctx, a: Anchor, w: number, h: number) => void }> = {
  crown: { back: false, draw: (c, a) => {
    const x = Math.round(a.cx) + M, y = a.top + M + 3;
    R(c, '#7a4a12', x - 7, y - 9, 15, 10); R(c, '#ffd166', x - 6, y - 4, 13, 4);
    R(c, '#ffd166', x - 6, y - 7, 3, 3); R(c, '#fff3b0', x - 1, y - 8, 3, 4); R(c, '#ffd166', x + 4, y - 7, 3, 3);
    R(c, '#e63946', x - 1, y - 3, 3, 2); R(c, '#d9822b', x - 6, y - 1, 13, 1);
  } },
  tiara: { back: false, draw: (c, a) => {
    const x = Math.round(a.cx) + M, y = a.top + M + 4;
    R(c, '#5a6988', x - 6, y - 3, 13, 4); R(c, '#eef6ff', x - 5, y - 2, 11, 2); R(c, '#2ce8f5', x - 1, y - 5, 3, 4); R(c, '#ffffff', x, y - 4, 1, 1);
  } },
  tophat: { back: false, draw: (c, a) => {
    const x = Math.round(a.cx) + M, y = a.top + M + 5;
    R(c, '#1c0f2e', x - 12, y - 4, 25, 5); R(c, '#1c0f2e', x - 8, y - 18, 17, 15);
    R(c, '#6a35a8', x - 7, y - 17, 15, 13); R(c, '#8a55c8', x - 6, y - 16, 3, 11); R(c, '#ffd166', x - 7, y - 7, 15, 3);
    R(c, '#4a2380', x - 11, y - 3, 23, 3); R(c, '#fff3b0', x + 3, y - 15, 3, 4);
  } },
  bow: { back: false, draw: (c, a) => {
    const x = Math.round(a.cx) + M, y = a.top + M + 1;
    for (let i = 0; i < 7; i++) { R(c, '#0a5f8f', x - 2 - i, y - 4 - i, 1, 2 * i + 3); R(c, '#0a5f8f', x + 2 + i, y - 4 - i, 1, 2 * i + 3); }
    for (let i = 0; i < 6; i++) { R(c, '#2ce8f5', x - 2 - i, y - 3 - i, 1, 2 * i + 1); R(c, '#2ce8f5', x + 2 + i, y - 3 - i, 1, 2 * i + 1); }
    R(c, '#0099db', x - 2, y - 5, 5, 5); R(c, '#bff8ff', x - 6, y - 5, 2, 2); R(c, '#bff8ff', x + 4, y - 5, 2, 2);
  } },
  ears: { back: false, draw: (c, a) => {
    const y = a.top + M + 8;
    for (const s of [-1, 1]) {
      const x = Math.round(a.cx + s * a.hw * 0.26) + M;
      for (let i = 0; i < 13; i++) R(c, '#241c36', x - Math.floor((13 - i) / 2), y - i, 13 - i, 1);
      for (let i = 2; i < 9; i++) R(c, '#6a557f', x - Math.floor((8 - i) / 2), y - i, 8 - i, 1);
    }
  } },
  hood: { back: true, draw: (c, a, _w, h) => {
    const r = Math.round(a.hw / 2) + 4, cx = Math.round(a.cx) + M, cy = a.top + M + r - 3;
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      const d = x * x + y * y;
      if (d <= r * r) R(c, d > (r - 1.6) * (r - 1.6) ? '#8f1423' : '#e63946', cx + x, cy + y, 1, 1);
    }
    const y1 = M + h - 13;
    for (let y = cy; y <= y1; y++) {
      const half = Math.round(r - 3 + (y - cy) * 0.3), x0 = cx - 3 - half;
      R(c, '#e63946', x0, y, half * 2, 1); R(c, '#8f1423', x0 - 1, y, 2, 1); R(c, '#8f1423', x0 + half * 2 - 1, y, 2, 1);
      if ((y - cy) % 6 === 5) R(c, '#c22a3a', x0 + 3, y, half * 2 - 6, 1);
    }
    R(c, '#8f1423', cx - 3 - Math.round(r - 3 + (y1 - cy) * 0.3), y1 + 1, Math.round(r - 3 + (y1 - cy) * 0.3) * 2, 1);
  } },
  tail: { back: false, draw: (c, _a, w, h) => {
    // 弯向一侧、末端分叉的鱼尾；配合着色器里的 cut 裁掉裙摆以下的双腿
    const fs = Math.max(0.5, h / 148);
    const x0 = M + w * 0.5 - 2 * fs, y0 = M + h * 0.855, L = Math.round(54 * fs);
    const at = (u: number): [number, number, number] => [x0 + 36 * fs * Math.pow(u, 1.7), y0 + 50 * fs * u * (1 - 0.3 * u), (13.5 - 9.5 * u) * fs];
    const dot = (cx: number, cy: number, r: number, col: string) => { const n = Math.ceil(r); for (let y = -n; y <= n; y++) for (let x = -n; x <= n; x++) if (x * x + y * y <= r * r) R(c, col, cx + x, cy + y, 1, 1); };
    const [ex, ey] = at(1);
    const lobe = (k: number) => Array.from({ length: Math.round(15 * fs) }, (_, i): [number, number, number] => [ex + i * (k ? 0.45 : 1.0), ey + i * (k ? 1.0 : -0.5), Math.max(1.4, 4.2 * fs - i * 0.18)]);
    const pts: [number, number, number][] = [...Array.from({ length: L + 1 }, (_, i) => at(i / L)), ...lobe(0), ...lobe(1)];
    for (const [x, y, r] of pts) dot(x, y, r + 1.3, '#0f4f6e');
    for (const [x, y, r] of pts) dot(x, y, r, '#2bb6c9');
    for (let i = 0; i <= L; i++) {
      const [x, y, r] = at(i / L);
      if (i % 2 === 0) dot(x - r * 0.45, y - r * 0.2, Math.max(1, r * 0.28), '#8ff0f6');
      if (i % 5 === 2) R(c, '#1d8fa8', x + r * 0.15, y, Math.max(2, r * 0.55), 1);
    }
  } },
};

const overlayCache = new Map<string, THREE.CanvasTexture>();
function overlayTex(atlas: AtlasData, wear: Wear, key: string): THREE.CanvasTexture {
  const id = `${wear}:${key}`;
  let t = overlayCache.get(id);
  if (!t) {
    const r = atlas.rects[key];
    const cv = document.createElement('canvas'); cv.width = r[2] + 2 * M; cv.height = r[3] + 2 * M;
    WEAR[wear].draw(cv.getContext('2d')!, atlas.anchors[key], r[2], r[3]);
    t = new THREE.CanvasTexture(cv);
    t.flipY = false; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.NearestFilter;
    overlayCache.set(id, t);
  }
  return t;
}

const cardGeo = new THREE.PlaneGeometry(1, 1, 36, 52).translate(0, 0.5, 0); // 细分割网格：顶点着色器的走路/飘发变形需要密度（原工程 quadGeo 同为 36x52）
const shadowGeo = new THREE.CircleGeometry(0.5, 20).rotateX(-Math.PI / 2);

export class Actor {
  holder = new THREE.Group();
  private bill = new THREE.Group();
  private inner = new THREE.Group();
  private card: THREE.Mesh;
  private mat: THREE.ShaderMaterial;
  private shadow: THREE.Mesh;
  private layers: { wear: Wear; mesh: THREE.Mesh; mat: THREE.ShaderMaterial }[] = [];
  private key = '';
  private _hdLock = false; // 高清帧期间锁定旧路径（wear 叠层 / transition 需要与旧图集同坐标）
  private _hdOn = false; // 当前帧是否正走高清纹理
  private seed: number;
  private transitionState = '';
  private k = 1;
  // 每帧可写状态（begin() 复位）
  private _size = 1; private _sq = 0; private _tilt = 0; private _lift = 0; private _alpha = 1; private _flash = 0; private _sil = 0;
  private _flip = false; private _tint: THREE.Vector3 | null = null; private _shadow = true;
  private _backGait = 0; private _backAmp = 0; private _shiftX = 0; // 背走合成每帧状态（backWalk/back 写，begin() 复位）
  private _time = 0; // 最近一次带时间方法的 T（飘发时钟，begin() 不复位）
  private _wind = 0; private _windDir = 0; private _stepP = 0; private _stepA = 0; private _stepDir = 0; // 走路/飘发顶点变形每帧状态（wind/frontWalk 写，begin() 复位）
  private _head = 0; private _lean = 0; private _breathAmp = 0; private rigSeed = 0; // 歪头/前倾/呼吸（head/lean/breath 写，begin() 复位；rigSeed 为构造时角色种子）
  private _emote = ''; private emoteCard: THREE.Mesh | null = null; private emoteMat: THREE.ShaderMaterial | null = null;
  height = 1.6;

  constructor(private atlas: AtlasData, public id: CharId, private baseSize = 1) {
    this.mat = pixelMat(atlas.tex, atlas.w, atlas.h, id === 'whale' ? WHALE_PIXEL_SMOOTHING : 0);
    { // 本角色的归一化骨架参数（走路/飘发顶点变形用，常量只在构造时写一次）
      const rig = RIG[id], mu = this.mat.uniforms;
      (mu.uRigA.value as THREE.Vector4).set(rig.legTop, rig.legSplit, rig.hairInner, rig.tipDrop);
      (mu.uHeadDome.value as THREE.Vector4).set(0, rig.headCy, rig.headRx, rig.headRy);
      (mu.uHairBand.value as THREE.Vector2).set(rig.hairBot, rig.hairTop);
      mu.uSeed.value = rig.seed;
      mu.uNeckY.value = NECK_Y[id];
      this.rigSeed = rig.seed;
    }
    this.card = new THREE.Mesh(cardGeo, this.mat);
    this.shadow = new THREE.Mesh(shadowGeo, new THREE.MeshBasicMaterial({ color: 0x0b0a16, transparent: true, opacity: 0.3, depthWrite: false }));
    this.shadow.position.y = 0.025;
    this.inner.add(this.card); this.bill.add(this.inner); this.holder.add(this.bill, this.shadow);
    this.seed = id.charCodeAt(0) * 0.37 + id.length;
    this.set(SETS[id].front[0]);
  }

  wear(w: Wear): this {
    this._hdLock = true; // 服饰叠层按旧图集 rect 坐标绘制，基底强制走旧路径对齐
    this.layoutCard(this.key, this.atlas.rects[this.key]);
    const tex = overlayTex(this.atlas, w, this.key);
    const mat = pixelMat(tex, tex.image.width, tex.image.height, this.id === 'whale' ? WHALE_PIXEL_SMOOTHING : 0);
    const mesh = new THREE.Mesh(cardGeo, mat);
    mesh.position.z = WEAR[w].back ? -0.012 : 0.012;
    this.inner.add(mesh);
    this.layers.push({ wear: w, mesh, mat });
    this.syncLayers();
    return this;
  }

  /** 按当前 key 布置卡片：高清图集有这帧就整幅显示 drawFrame 离屏画布（rect=整画布，高度与旧格一致）；没有（如豆包）或被锁定时走旧图集 rect。 */
  private layoutCard(key: string, r: Rect): void {
    const hdTex = this._hdLock ? null : hdFrameTexture(key, this.k);
    const u = this.mat.uniforms;
    this._hdOn = !!hdTex;
    if (hdTex) {
      u.map.value = hdTex.tex;
      (u.texSize.value as THREE.Vector2).set(hdTex.w, hdTex.h);
      (u.rect.value as THREE.Vector4).set(0, 0, hdTex.w, hdTex.h);
      const wpp = (r[3] * PX * this.k) / hdTex.h; // 每高清像素的世界尺寸：画布高恰为旧格显示高度
      this.card.scale.set(hdTex.w * wpp, hdTex.h * wpp, 1);
      (u.uNorm.value as THREE.Vector4).set(hdTex.ax / hdTex.w, 1 - (hdTex.ay + hdTex.ey) / hdTex.h, hdTex.w / (2 * hdTex.ey), hdTex.h / (2 * hdTex.ey)); // 画布 uv → 归一化角色空间（脚底锚点为原点）
    } else {
      u.map.value = this.atlas.tex;
      (u.texSize.value as THREE.Vector2).set(this.atlas.w, this.atlas.h);
      (u.rect.value as THREE.Vector4).set(r[0], r[1], r[2], r[3]);
      this.card.scale.set(r[2] * PX * this.k, r[3] * PX * this.k, 1);
      (u.uNorm.value as THREE.Vector4).set(0.5, 0, r[2] / r[3], 1); // 旧图集格是紧边框：uv 即精灵相对坐标
    }
    this.height = r[3] * PX * this.k * this.baseSize;
  }
  /** 背姿势卡：高清图集 back 姿势整幅纹理，高度按正面首帧旧格钉住（与背姿势站高一致）；key 仍停在正面帧，begin() 每帧先复位回正面卡。 */
  private layoutPose(pose: string): void {
    if (this.layers.length) throw new Error(`[cast] ${this.id} 的背走/背姿势不能与 wear 叠层混用（叠层按正面旧图坐标绘制）`);
    const refKey = SETS[this.id].front[0];
    const r = this.atlas.rects[refKey];
    const k = scaleFor(refKey);
    const poseTex = hdPoseTexture(this.id, pose, k);
    if (!poseTex) throw new Error(`[cast] 角色 ${this.id} 在高清图集里没有「${pose}」姿势——背走只支持有 back 姿势的角色（本鲸/本鲸扮小克，哈吉米也有）`);
    const u = this.mat.uniforms;
    this._hdOn = true;
    u.map.value = poseTex.tex;
    (u.texSize.value as THREE.Vector2).set(poseTex.w, poseTex.h);
    (u.rect.value as THREE.Vector4).set(0, 0, poseTex.w, poseTex.h);
    const wpp = (r[3] * PX * k) / poseTex.h; // 画布高恰为正面旧格显示高度（同 layoutCard 高清分支的钉法）
    this.card.scale.set(poseTex.w * wpp, poseTex.h * wpp, 1);
    this.height = r[3] * PX * k * this.baseSize;
    this.k = k;
    const [bx, by, bw, bh] = poseTex.bbox;
    (u.backRect.value as THREE.Vector4).set(bx / poseTex.w, 1 - (by + bh) / poseTex.h, (bx + bw) / poseTex.w, 1 - by / poseTex.h);
    (u.uNorm.value as THREE.Vector4).set((bx + bw / 2) / poseTex.w, 1 - (by + bh) / poseTex.h, poseTex.w / bh, poseTex.h / bh);
  }
  set(key: string): this {
    const r = this.atlas.rects[key];
    if (!r) throw new Error(`[cast] 缺少角色精灵「${key}」——按项目规则禁止静默回退到替代造型`);
    this.key = key; this.k = scaleFor(key);
    this.layoutCard(key, r);
    this.syncLayers();
    return this;
  }
  /** 显式传入两端和进度；单材质屏幕抖动，不读取上一帧，不产生双层半透明重影。
   * 服饰叠层需要独立匹配，暂不允许 wear + transition，以免悄悄错位。 */
  transition(from: string, to: string, progress: number): this {
    if (!Number.isFinite(progress)) throw new Error('[cast] invalid transition progress');
    if (this.layers.length) throw new Error('[cast] wear layers require authored transitions');
    const wasLock = this._hdLock; this._hdLock = true; // transition 双格混合只认旧图集坐标
    const a = this.atlas.rects[from], b = this.atlas.rects[to];
    if (!a || !b) throw new Error('[cast] missing transition sprite');
    const p = Math.max(0, Math.min(1, progress));
    if (p === 0 || p === 1) return this.set(p === 0 ? from : to);
    this.set(to);
    const aw = a[2]*scaleFor(from), ah = a[3]*scaleFor(from), bw = b[2]*scaleFor(to), bh = b[3]*scaleFor(to);
    const w = Math.max(aw,bw), h = Math.max(ah,bh), u = this.mat.uniforms;
    (u.previousRect.value as THREE.Vector4).set(...a);
    (u.previousSize.value as THREE.Vector2).set(aw/w,ah/h);
    (u.transitionSize.value as THREE.Vector2).set(bw/w,bh/h);
    u.transition.value = p; this.card.scale.set(w*PX,h*PX,1);
    this.height = h*PX*this.baseSize; this.transitionState = `${from},${to},${p}`;
    this._hdLock = wasLock;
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

  /** 步态：每格固定 3 个视频帧（30fps 下 100ms），帧号只取整数，杜绝 3/4 帧交替的抖动 */
  walk(T: number, rate = 1): this {
    this._time = T;
    const s = SETS[this.id], n = WALK_N[this.id];
    const step = n === 2 ? 6 : 3;
    const f = cycleIndex((Math.round(T * FPS) * rate) / step, n, `${this.id}.walk(${T}, ${rate})`);
    return this.set(`${s.walk}${f}`);
  }
  /**
   * 位移驱动的步态：走了多远就播到哪一格，脚底不打滑。
   * dist=这个镜头里累计走过的世界距离（时间的纯函数）；cycle=播完一轮步态走多远。
   *
   * 一轮的距离必须**跟着人物大小走**（1.15 × 当前缩放，取自《坏女孩》那版的走路修复）：
   * 固定 1.7 的话，小个子一轮走完的路比大个子长，脚就会在地上蹭。
   * 同时给一点上下颠（0.035 × 缩放），不然人物像贴在地上滑。
   */
  walkBy(dist: number, cycle = 1.15): this {
    const s = SETS[this.id], n = WALK_N[this.id];
    const sz = this.baseSize * this._size;
    const L = cycle * sz;
    const ph = (((dist % L) + L) % L) / L;
    const f = cycleIndex(ph * n, n, `${this.id}.walkBy(${dist}, ${cycle})`);
    this._lift += Math.abs(Math.sin(ph * Math.PI * 2)) * 0.035 * sz;
    return this.set(`${s.walk}${f}`);
  }
  /** 从 a 走到 b（沿 x 轴），p 是这一镜的进度；走到哪一格由走过的距离决定，回头会自动转身 */
  walkX(a: number, b: number, p: number, y: number, z: number): this {
    const x = a + (b - a) * p;
    this.walkBy(Math.abs(x - a));
    this.at(x, y, z);
    if (b < a) this.flip();
    return this;
  }
  /**
   * 背姿势（back）+ 合成步态：移植自《蝴蝶》opus5.6 工程 chars.ts 的 showBack 处理——没有背走动画帧，
   * 就用单张 back 定格姿势按相位合成：左右重心摆动、落地压扁、上下浮动，着色器里两腿交替抬起、尾巴随步摆动。
   * ph 与该工程的 walkPh 同约定（sin(ph*π)）；amp 为步幅 0.35–1.15（步行 0.65、奔跑 1）。背走期间不要 flip。
   */
  backWalk(ph: number, amp = 0.65): this {
    this.layoutPose('back');
    const sz = this.baseSize * this._size;
    const a = Math.min(1.15, Math.max(0.35, amp));
    const gSin = Math.sin(ph * Math.PI), stepUp = Math.abs(gSin);
    const plant = (1 - stepUp) * 0.028 * a;
    this._tilt += gSin * 0.048 * a;
    this._sq += plant;
    this._shiftX += (gSin * 1.3 * a) / 87 * this.height; // 偏移 1.3 角色单位（站高 87 单位）折算为世界尺寸
    this._lift += stepUp * 0.026 * a * sz;
    this._backGait = gSin; this._backAmp = a;
    return this;
  }
  /** 距离驱动的背走：一轮步态走 cycle×缩放（与 walkBy 同周期约定，脚不打滑）；amp 步行 0.65、奔跑 1 */
  backWalkBy(dist: number, cycle = 1.15, amp = 0.65): this {
    const sz = this.baseSize * this._size;
    const L = cycle * sz;
    return this.backWalk(L > 0 ? (dist / L) * 2 : 0, amp);
  }
  /** 背对镜头走远：从 z=a 走到 z=b（b<a 走进场景深处），x/y 为该镜固定的横向位置与高度，p 是进度 */
  walkAway(a: number, b: number, p: number, x: number, y: number): this {
    const z = a + (b - a) * p;
    this.backWalkBy(Math.abs(z - a));
    this.at(x, y, z);
    return this;
  }
  /** 背向站立（无步态）：back 姿势 + 缓慢呼吸浮动/摇摆 */
  back(T: number): this {
    this._time = T;
    this.layoutPose('back');
    const sz = this.baseSize * this._size;
    this._lift += Math.sin(T * 2.4) * 0.01 * sz;
    this._tilt += Math.sin(T * 1.6) * 0.014;
    return this;
  }
  /**
   * 飘发强度与风向（移植自《神的随波逐流》工程的 wind/windDir）：在两鬓外侧垂发带内按时间正弦摆动，
   * 发梢摆幅更大并带钟摆下垂，头部椭圆严格锁定不变形。amp 默认 0.78（原工程的常态值），dir 为世界风向偏向
   * -1..1（走路时原工程自动逆步行方向给风，此处由各走路方法内部处理，显式调用 wind 时以传入为准）。
   * 在 `act/front/walk*` 之后链式调用；带 wear 叠层时只有底卡变形、叠层不动（头发多被叠层盖住，慎用）。
   */
  wind(amp = 0.78, dir = 0, T?: number): this {
    if (T !== undefined) this._time = T;
    this._wind = amp; this._windDir = dir;
    return this;
  }
  /**
   * 正面小步走（移植自原工程的走路参数）：正面帧上用顶点着色器合成交替抬腿 + 前后摆步，
   * 配合上下起伏与左右摇摆；phase 为步态圈数（一圈两步，与 backWalkBy 同周期），dir=+1 右/-1 左/0 朝前。
   * brisk 为快步（步幅 0.095）。走路自带飘发提速（常态 0.78 + 0.3，brisk +0.55；风向逆行走方向 0.75 倍），
   * 再链式 `.wind(…)` 可覆盖。只支持有实测骨架的角色（豆包无骨架参数，直接报错）。与 wear 混用时只有底卡变形。
   */
  frontWalk(phase: number, dir = 0, brisk = false): this {
    if (RIG[this.id].legTop <= 0) throw new Error(`[cast] 角色 ${this.id} 没有实测走路骨架参数，正面小步走只支持本鲸/本鲸扮小克/龙娘/小克/哈吉米`);
    this.set(SETS[this.id].front[0]);
    const sz = this.baseSize * this._size;
    const stride = phase * Math.PI * 2;
    this._stepP = stride;
    this._stepA = brisk ? 0.095 : 0.068;
    this._stepDir = dir;
    this._lift += Math.abs(Math.sin(stride)) * (brisk ? 0.052 : 0.03) * sz;
    this._tilt += Math.sin(stride) * (brisk ? 0.052 : 0.04);
    this._lean += dir * (brisk ? 0.075 : 0.042);
    this._wind = Math.max(this._wind, 0.78 + (brisk ? 0.55 : 0.3));
    this._windDir = -dir * 0.75;
    return this;
  }
  /** 距离驱动的正面小步走：一轮步态走 cycle×缩放（与 walkBy 同周期约定，脚不打滑） */
  frontWalkBy(dist: number, cycle = 1.15, dir = 0, brisk = false): this {
    const sz = this.baseSize * this._size;
    const L = cycle * sz;
    return this.frontWalk(L > 0 ? dist / L : 0, dir, brisk);
  }
  /** 刚体颈部歪头（弧度，支点在颈部；原工程 §4）：头部像玩偶一样圆润转动、身体不动。豆包无支点参数，直接报错。 */
  head(rad: number): this {
    if (NECK_Y[this.id] <= 0) throw new Error(`[cast] 角色 ${this.id} 没有颈部支点参数，歪头只支持本鲸/本鲸扮小克/龙娘/小克/哈吉米`);
    this._head = rad;
    return this;
  }
  /** 整体前/后倾（弧度，绕脚底；原工程 §5）：正值向前倾，与 `tilt` 的整卡侧倾不同 */
  lean(rad: number): this { this._lean = rad; return this; }
  /**
   * 呼吸微动（原工程 §2）：头部刚体起伏 + 胸腔舒展，幅度由内部时钟以 sin(time·2.1+seed·2.4) 调制。
   * amp=1 为原工程常态。在 `front`/`act` 等带时间的方法之后链式调用（与 `wind` 同理）。
   */
  breath(amp = 1): this { this._breathAmp = amp; return this; }
  /** 正面待机 + 眨眼（确定性时间表） */
  front(T: number): this {
    this._time = T;
    const s = SETS[this.id];
    const ph = (T + this.seed * 1.3) % 2.6;
    return this.set(ph < 0.13 ? s.front[1] : s.front[0]);
  }
  /**
   * 派生动作（cast_actions.json）：name 见 README「派生动作」表；t0 = 动作从全片第几秒开始。
   * 循环动作一直回绕；不循环的（点头、鞠躬、吃惊……）播完定格在最后一格。缺动作直接报错，不悄悄换成别的。
   */
  act(name: string, T: number, t0 = 0): this {
    this._time = T;
    const m = ACTIONS[this.id]?.[name];
    if (!m) throw new Error(`[cast] 角色 ${this.id} 没有派生动作「${name}」（可用：${Object.keys(ACTIONS[this.id] ?? {}).join('、')}）`);
    return this.set(m.frames[actionFrame(m, T - t0, `${this.id}.act('${name}')`)]);
  }
  /** 呼吸待机：front() 的替代品（会呼吸、会眨眼）；龙娘是悬浮待机 */
  idle(T: number): this {
    const name = ACTIONS[this.id]?.idle ? 'idle' : 'float';
    return this.act(name, T + this.seed * 1.3);
  }
  /**
   * 头顶表情贴（fx_heart / fx_sweat / fx_question / fx_zzz …，见 FX）：每帧要显示就每帧调一次，begin() 会清掉。
   * 多格的（zzz、sparkle、dizzy、steam）按 T 自动轮播。
   */
  emote(fx: string | null, T = 0): this {
    if (!fx) { this._emote = ''; return this; }
    const seq = FX[fx] ?? (this.atlas.rects[fx] ? [fx] : null);
    if (!seq) throw new Error(`[cast] 没有表情贴「${fx}」（可用：${Object.keys(FX).join('、')}）`);
    this._emote = seq[cycleIndex(Math.floor(T * 6), seq.length, `emote('${fx}')`)];
    return this;
  }
  /** 说话时的小动作：轻轻一颠一颠（每秒约 4 下）。on=false 时什么都不做，方便写成 a.talk(T, f.line === 3) */
  talk(T: number, on = true): this {
    if (on) { const w = Math.abs(Math.sin(T * 13)); this._lift += w * 0.035; this._sq += 0.025 * (w - 0.5); }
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
  sil(v: number): this { this._sil = v; return this; }
  tint(hex: number | null): this { this._tint = hex == null ? null : rgb(hex); return this; }
  noShadow(): this { this._shadow = false; return this; }
  hide(): this { this._alpha = 0; return this; }
  get x() { return this.holder.position.x; }
  get y() { return this.holder.position.y; }
  get z() { return this.holder.position.z; }

  /**
   * 这一帧的角色状态（全片预检用）：画的是哪一格、看不看得见、有没有会让它「悄悄不见」的坏数。
   * three.js 遇到 NaN 的坐标 / 缩放不报错，只是不画；透明度是 NaN 时这里的 commit() 也会把角色藏起来——都得在开渲前揪出来。
   */
  probe(): { id: CharId; key: string; shown: boolean; bad: string | null } {
    const p = this.holder.position;
    const bad = (pairs: [string, number][]) => { const hit = pairs.find(([, v]) => !Number.isFinite(v)); return hit ? `${hit[0]}=${hit[1]}` : null; };
    const a = bad([['alpha', this._alpha]]);
    if (a) return { id: this.id, key: this.key, shown: false, bad: a };
    if (!(this._alpha > 0.02)) return { id: this.id, key: this.key, shown: false, bad: null };
    return {
      id: this.id, key: this.key, shown: true,
      bad: bad([['x', p.x], ['y', p.y], ['z', p.z], ['size', this._size], ['sq', this._sq], ['tilt', this._tilt], ['lift', this._lift], ['flash', this._flash], ['sil', this._sil]]),
    };
  }

  /**
   * 这一帧会被画成什么样的全部状态，写成一行「名字=值;…」（预检用它核对：同一帧不管之前渲过哪些帧，结果都得一样）。
   * 看不见的角色只有「不显示」——反正不画，别的值是什么都无所谓。
   * 注意 begin() 只复位缩放 / 倾斜 / 透明度这些修饰量，造型和位置不复位：哪一帧没写，就停在这个页面上一次渲到的样子。
   */
  stateLine(): string {
    if (!(this._alpha > 0.02)) return '显隐=不显示';
    const p = this.holder.position, q = this.holder.quaternion, sc = this.holder.scale, t = this._tint;
    return [
      '显隐=显示', `造型=${this.key}`, `位置=${p.x},${p.y},${p.z}`, `挂点朝向与缩放=${q.x},${q.y},${q.z},${q.w},${sc.x},${sc.y},${sc.z}`,
      `大小=${this._size}`, `挤压=${this._sq}`, `倾斜=${this._tilt}`, `跳起=${this._lift}`, `透明度=${this._alpha}`, `闪白=${this._flash}`, `剪影=${this._sil}`,
      `左右翻转=${this._flip}`, `染色=${t ? `${t.x},${t.y},${t.z}` : '无'}`, `阴影=${this._shadow}`, `表情贴=${this._emote || '无'}`, `过渡=${this.transitionState}`,
    ].join(';');
  }

  begin() { this.transitionState = ''; this.mat.uniforms.transition.value = 1; this.layoutCard(this.key, this.atlas.rects[this.key]); this._emote = ''; this._size = 1; this._sq = 0; this._tilt = 0; this._lift = 0; this._alpha = 1; this._flash = 0; this._sil = 0; this._flip = false; this._tint = null; this._shadow = true; this._backGait = 0; this._backAmp = 0; this._shiftX = 0; this._wind = 0; this._windDir = 0; this._stepP = 0; this._stepA = 0; this._stepDir = 0; this._head = 0; this._lean = 0; this._breathAmp = 0; }

  private commitEmote() {
    if (!this._emote) { if (this.emoteCard) this.emoteCard.visible = false; return; }
    if (!this.emoteCard) {
      this.emoteMat = pixelMat(this.atlas.tex, this.atlas.w, this.atlas.h);
      this.emoteCard = new THREE.Mesh(cardGeo, this.emoteMat);
      this.emoteCard.position.z = 0.02;
      this.bill.add(this.emoteCard);
    }
    const r = this.atlas.rects[this._emote], a = this.atlas.anchors[this.key];
    const s = this.baseSize * this._size * this.k, body = this.atlas.rects[this.key];
    (this.emoteMat!.uniforms.rect.value as THREE.Vector4).set(r[0], r[1], r[2], r[3]);
    this.emoteCard.scale.set(r[2] * PX * Math.max(s, 0.6), r[3] * PX * Math.max(s, 0.6), 1);
    // 贴在头顶偏右：按这一格的头顶锚点算，翻转时跟着到另一边
    const side = this._flip ? -1 : 1;
    const hx = a ? (a.cx + a.hw * 0.35 - body[2] / 2) * PX * s : 0.3 * s;
    const top = a ? (body[3] - a.top) * PX * s : this.height;
    this.emoteCard.position.set(side * hx, top - 0.02 * s, 0.02);
    this.emoteCard.visible = true;
  }

  commit(cam: THREE.Camera, cardTint: THREE.Vector3) {
    const vis = this._alpha > 0.02;
    this.holder.visible = vis;
    if (!vis) return;
    this.bill.quaternion.copy(cam.quaternion);
    this.bill.position.set(this._shiftX, this._lift, 0);
    this.commitEmote();
    const s = this.baseSize * this._size;
    this.inner.scale.set(s * (1 + this._sq * 0.6), s * (1 - this._sq), 1);
    this.inner.rotation.z = this._tilt;
    const tint = this._tint ?? cardTint;
    this.mat.uniforms.cut.value = this.key.startsWith('whale_big') && this.layers.some((l) => l.wear === 'tail') ? 0.875 : 2;
    for (const m of [this.mat, ...this.layers.map((l) => l.mat)]) {
      const u = m.uniforms;
      u.flip.value = this._flip ? 1 : 0; u.alpha.value = this._alpha; u.flash.value = this._flash; u.sil.value = this._sil;
      (u.tint.value as THREE.Vector3).copy(tint);
    }
    this.mat.uniforms.backGait.value = this._backGait;
    this.mat.uniforms.backAmp.value = this._backAmp;
    if (this._backAmp > 0.001) this.mat.uniforms.flip.value = 0; // 背走着色器按未翻转坐标算腿部区域
    { // 走路/飘发顶点变形参数（只写底卡材质；叠层/表情贴保持不动）
      const wu = this.mat.uniforms;
      wu.uTime.value = this._time; wu.uWind.value = this._wind; wu.uWindDir.value = this._windDir;
      wu.uStepP.value = this._stepP; wu.uStepA.value = this._stepA; wu.uStepDir.value = this._stepDir;
      wu.uCharH.value = this.height * this._size;
      wu.uBreath.value = Math.sin(this._time * 2.1 + this.rigSeed * 2.4) * this._breathAmp;
      const flipSign = this._flip ? -1 : 1;
      wu.uHead.value = (this._head !== 0 || this._breathAmp !== 0 ? this._head + Math.sin(this._time * 0.9 + this.rigSeed * 5.0) * 0.02 : 0) * flipSign;
      wu.uLean.value = this._lean * flipSign;
    }
    const r = this.atlas.rects[this.key];
    const w = Math.min(1.5, r[2] * PX * this.k * s * 0.62);
    const k = Math.max(0.25, 1 - this._lift * 0.22);
    this.shadow.visible = this._shadow && this._sil < 0.5;
    this.shadow.scale.set(w * k, 1, w * 0.42 * k);
    (this.shadow.material as THREE.MeshBasicMaterial).opacity = 0.3 * k * this._alpha;
  }
}

/**
 * 像素道具卡（prop_* / fx_*，在 cast_atlas 里）：始终面向相机的小纸片，底边贴地或贴在给定高度。
 * 用法：const bowl = k.thing('prop_bowl'); 每帧 bowl.at(x, y, z).size(1)（或 .hide()）。
 * 规矩照旧：道具不画假手；要「拿在手里」就把它放在角色手边、略靠前（z + 0.02），不画手指。
 */
export class PixelThing {
  holder = new THREE.Group();
  private card: THREE.Mesh;
  private mat: THREE.ShaderMaterial;
  constructor(private atlas: AtlasData, public key: string, private baseSize = 1) {
    const r = atlas.rects[key];
    if (!r) throw new Error(`[cast] 缺少道具格「${key}」——按项目规则禁止静默回退`);
    this.mat = pixelMat(atlas.tex, atlas.w, atlas.h);
    (this.mat.uniforms.rect.value as THREE.Vector4).set(r[0], r[1], r[2], r[3]);
    this.card = new THREE.Mesh(cardGeo, this.mat);
    this.card.scale.set(r[2] * PX * baseSize, r[3] * PX * baseSize, 1);
    this.holder.add(this.card);
  }
  /** 换一格（同尺寸序列，比如 fx_steam_0…2） */
  set(key: string): this {
    const r = this.atlas.rects[key];
    if (!r) throw new Error(`[cast] 缺少道具格「${key}」`);
    this.key = key;
    (this.mat.uniforms.rect.value as THREE.Vector4).set(r[0], r[1], r[2], r[3]);
    this.card.scale.set(r[2] * PX * this.baseSize, r[3] * PX * this.baseSize, 1);
    return this;
  }
  at(x: number, y: number, z: number): this { this.holder.position.set(x, y, z); this.holder.visible = true; return this; }
  size(s: number): this { this.holder.scale.setScalar(s); return this; }
  flip(b = true): this { this.mat.uniforms.flip.value = b ? 1 : 0; return this; }
  hide(): this { this.holder.visible = false; return this; }
  face(cam: THREE.Camera): this { this.card.quaternion.copy(cam.quaternion); return this; }
}
