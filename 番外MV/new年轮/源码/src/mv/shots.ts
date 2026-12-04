// 分镜导演 v3：33 镜 · 以首版机位为底按歌词意境重构 —— 少切换、多运镜。
// 每镜 2–4 个机位关键帧（时间参数化 Hermite 样条，单调切线不过冲）+ 硬切 / 叠化转场，切点落在实测词界上。
// 唯一主角本鲸；笨鱼依分支设定「每集只碰一次、脚下无影、不新增造型」，只出现在「我的笨」一段。
import * as THREE from 'three';
import { MVWorld, groundH, type Env } from './world';
import { WhaleActor, SpriteActor, armJoints, type ArmPose, type Emotion, type PoseKind, type V2, type WhaleFrame, type SpriteFrame } from './whale';
import { LINES } from './timeline';
import {
  worldTime, GROUND_WAVES, STUMP_RINGS, ringIgnite, DENSE_RINGS, denseIgnite, COUNT_TIMES, COUNT_RINGS,
  STUMP_WAVES, WOBBLES, RINGS_OUT, ORB_T, HEART_T, HALO_T, SPOT_ON, THEATER_OPEN, LANTERNS, PAGES, FLOWERS, FLASHES,
  LIPS_T, ROOT_T, LAMP_ON, BENYU_T, BENYU_POS, NOTE_POS, hash,
} from './events';

type V3 = [number, number, number];

const BASE: Env = {
  skyTop: '#8fbbe6', skyBot: '#f7e6da', sunGlow: '#ffe1bf', sunGlowK: 0.7,
  fog: '#e6dbd3', fogDensity: 0.017,
  ground: '#b4cf9c', canopy: '#f3bccb', canopyGlow: 0, trunk: '#9a7d6b', grass: '#b9c97a',
  hemiSky: '#fff1e2', hemiGnd: '#8f7a6a', hemiInt: 1.15,
  sunColor: '#fff0dc', sunInt: 2.2, sunAz: 125, sunEl: 38,
  starK: 0, moonK: 0, cloudK: 0.7, cloudColor: '#ffffff',
  petalK: 0, leafK: 0, snowK: 0, rainK: 0, fireflyK: 0, fireflyColor: '#ffe9a8', dustK: 0.3, dustColor: '#fff0d0',
  bokehK: 0, bokehColor: '#ffd9b0',
  ringK: 0.12, ringColor: '#ffe0b0', godRayK: 0.3, lampK: 0,
  bloom: 0.34, vignette: 0.5, warmth: 0.3, grain: 0.5, exposure: 0.88,
  charTint: '#ffffff', rimColor: '#ffe6c4', rimK: 0.15, desat: 0,
};
const E = (o: Partial<Env>, from: Env = BASE): Env => ({ ...from, ...o });
const SPRING = E({ petalK: 0.9, godRayK: 0.45, ringK: 0.14, bokehK: 0.06, lampK: 0 });
const DUSK = E({
  skyTop: '#5c5288', skyBot: '#f6a983', sunGlow: '#ff9a66', sunGlowK: 1.25, fog: '#c39a98', fogDensity: 0.026,
  ground: '#8f7a6e', canopy: '#b9774e', trunk: '#6f5648', hemiSky: '#e3b2a8', hemiGnd: '#4f4048', hemiInt: 0.8,
  sunColor: '#ffa070', sunInt: 1.7, sunAz: 191, sunEl: 7, leafK: 0.25, dustK: 0.5, dustColor: '#ffc89a', godRayK: 0.4,
  lampK: 0, bloom: 0.55, vignette: 0.6, warmth: 0.55, charTint: '#c9a8b6', rimColor: '#ffb27a', rimK: 0.95, ringK: 0.08, cloudColor: '#ffc0a8',
});
const OVERCAST = E({
  skyTop: '#8e93ad', skyBot: '#cfc9d3', sunGlow: '#d8d4e0', sunGlowK: 0.15, fog: '#bbb7c6', fogDensity: 0.03,
  ground: '#93a08a', canopy: '#7a937c', trunk: '#6c5e58', hemiSky: '#d3d3df', hemiGnd: '#6a6870', hemiInt: 1.0,
  sunColor: '#e0e0ea', sunInt: 0.6, sunAz: 160, sunEl: 40, cloudK: 1, cloudColor: '#a9a6b8', leafK: 0.45, dustK: 0,
  lampK: 0.5, ringK: 0.06, ringColor: '#c8d0ff', godRayK: 0, bloom: 0.35, vignette: 0.55, warmth: 0.05, charTint: '#dcdde8', rimK: 0, desat: 0.22,
});
const STAGE = E({
  skyTop: '#0a1029', skyBot: '#202d52', sunGlow: '#3a5a9a', sunGlowK: 0.2, fog: '#18213c', fogDensity: 0.028,
  ground: '#222a3f', canopy: '#33485a', trunk: '#6a5548', hemiSky: '#4c628f', hemiGnd: '#1a1f2e', hemiInt: 0.75,
  sunColor: '#8fa8e0', sunInt: 0.6, sunAz: 200, sunEl: 35, starK: 1, moonK: 0.7, cloudK: 0.12, cloudColor: '#3d4a70',
  fireflyK: 0.6, fireflyColor: '#a8ffe0', dustK: 0.2, dustColor: '#bfe8ff', ringK: 0.5, ringColor: '#ffd59a', godRayK: 0,
  lampK: 0, bokehK: 0.06, bokehColor: '#ffd59a', bloom: 0.55, vignette: 0.62, warmth: 0.15, charTint: '#c9d3f0', rimColor: '#ffd59a', rimK: 0.55,
});

export const ENVS: Record<string, Env> = {
  mist: E({
    skyTop: '#bfb2d6', skyBot: '#f3ddd3', sunGlow: '#ffe0c8', sunGlowK: 0.6, fog: '#ddcfd0', fogDensity: 0.022,
    ground: '#aebd98', canopy: '#eab5c4', petalK: 0.55, cloudK: 0.9, cloudColor: '#fff6f0', dustK: 0.4, ringK: 0.18,
    godRayK: 0.3, lampK: 0.35, bloom: 0.38, warmth: 0.32, sunAz: 150, sunEl: 22, exposure: 0.84,
  }),
  spring: SPRING,
  memory: E({ desat: 0.08, bloom: 0.38, bokehK: 0.12, fogDensity: 0.02, warmth: 0.42, lampK: 0.45, charTint: '#fff4ea', rimK: 0.18, rimColor: '#ffe8c8', vignette: 0.58 }, SPRING),
  summer: E({
    skyTop: '#86bfe6', skyBot: '#eef6ef', sunGlow: '#fff2d6', fog: '#e2efe6', fogDensity: 0.018, ground: '#9cc887', canopy: '#82c27c',
    sunAz: 185, sunEl: 62, sunInt: 2.5, petalK: 0.1, ringK: 0.08, godRayK: 0.25, cloudK: 0.85, lampK: 0,
  }),
  autumn: E({
    skyTop: '#e2a57c', skyBot: '#f6dcbc', sunGlow: '#ffcf98', sunGlowK: 0.8, fog: '#e6c6a6', fogDensity: 0.014, exposure: 0.85, ground: '#cdb07a',
    canopy: '#e7a24c', trunk: '#8a6a55', leafK: 1, sunAz: 245, sunEl: 26, sunColor: '#ffe0b4', warmth: 0.5, grass: '#d1b06a', ringK: 0.12, godRayK: 0.5, lampK: 0,
  }),
  dusk: DUSK,
  dusk2: E({
    skyTop: '#3f3a6e', skyBot: '#d98a86', sunGlow: '#e07a8a', sunGlowK: 0.7, sunEl: 1, sunInt: 0.9, fog: '#8f7590', hemiInt: 0.65,
    lampK: 0.95, charTint: '#a996b6', rimColor: '#ff9a8a', rimK: 0.6, godRayK: 0,
  }, DUSK),
  night: E({
    skyTop: '#0e1531', skyBot: '#2d3b61', sunGlow: '#5d74b8', sunGlowK: 0.25, fog: '#27324f', fogDensity: 0.03, ground: '#c5d1e6',
    canopy: '#dfe7f4', canopyGlow: 0.05, trunk: '#4f475a', hemiSky: '#6c80b4', hemiGnd: '#2a3044', hemiInt: 0.75, sunColor: '#9fb6ea',
    sunInt: 0.65, sunAz: 210, sunEl: 32, starK: 1, moonK: 0.9, cloudK: 0.15, cloudColor: '#5d6a92', snowK: 1, dustK: 0, ringK: 0.1,
    lampK: 1.0, ringColor: '#b8d4ff', godRayK: 0, bloom: 0.5, vignette: 0.66, warmth: 0.08, charTint: '#aebde4', rimColor: '#a8c8ff', rimK: 0.45, grass: '#8fa0b8',
  }),
  dawn: E({
    skyTop: '#7183b8', skyBot: '#ffd0a8', sunGlow: '#ffcf9a', sunGlowK: 1.15, fog: '#e3c8c2', fogDensity: 0.026, ground: '#e4e0ea',
    canopy: '#efe6ef', trunk: '#6d5f6a', hemiSky: '#f2d8d0', hemiGnd: '#6f6670', hemiInt: 1.0, sunColor: '#ffd6a8', sunInt: 1.6,
    sunAz: 150, sunEl: 6, starK: 0.12, moonK: 0.15, cloudK: 0.7, cloudColor: '#ffd9c8', snowK: 0.22, ringK: 0.16, ringColor: '#ffe0c0',
    lampK: 0.45, godRayK: 0.35, bloom: 0.5, vignette: 0.5, warmth: 0.42, charTint: '#ffe9dc', rimColor: '#ffd0a0', rimK: 0.55,
  }),
  overcast: OVERCAST,
  overcast2: E({ skyTop: '#6d7290', skyBot: '#aaa7b8', fog: '#9d9aae', fogDensity: 0.034, hemiInt: 0.85, charTint: '#cdd0de', desat: 0.3, leafK: 0.3, lampK: 0.68 }, OVERCAST),
  rain: E({
    skyTop: '#5d6480', skyBot: '#979db1', fog: '#878da2', fogDensity: 0.038, ground: '#5f6873', canopy: '#5e7766', trunk: '#55494a',
    hemiSky: '#aab2c8', hemiGnd: '#40444f', hemiInt: 0.85, sunInt: 0.35, cloudK: 1, cloudColor: '#7d8299', rainK: 1, leafK: 0,
    lampK: 0.88, ringK: 0.05, ringColor: '#b8c8ff', bloom: 0.38, vignette: 0.62, warmth: 0, charTint: '#c3c9d8', rimColor: '#bcd0ff', rimK: 0.18,
    desat: 0.38, bokehK: 0.25, bokehColor: '#a8b8e0',
  }, OVERCAST),
  golden: E({
    skyTop: '#e8b98b', skyBot: '#fbe6c4', sunGlow: '#ffd296', sunGlowK: 1.1, fog: '#efd6b2', fogDensity: 0.024, ground: '#bda56c',
    canopy: '#cdb15a', trunk: '#8a6c56', grass: '#cdb466', hemiSky: '#ffe9cc', hemiGnd: '#7a6650', hemiInt: 1.05, sunColor: '#ffdca8',
    sunInt: 2.0, sunAz: 235, sunEl: 16, cloudK: 0.7, cloudColor: '#ffe6cc', fireflyK: 0.75, fireflyColor: '#ffe9a0', dustK: 0.85,
    lampK: 0.35, dustColor: '#ffe6b8', leafK: 0.15, ringK: 0.12, godRayK: 0.55, bokehK: 0.12, bokehColor: '#ffd9a0', bloom: 0.42, warmth: 0.5, exposure: 0.86,
    charTint: '#fff0dc', rimColor: '#ffcf8a', rimK: 0.55,
  }),
  stage: STAGE,
  dream: E({
    skyTop: '#2f2556', skyBot: '#c98a7e', sunGlow: '#ffb980', sunGlowK: 0.42, fog: '#4f4066', fogDensity: 0.024, ground: '#3e3450',
    hemiSky: '#b89ac8', hemiGnd: '#3a3048', hemiInt: 0.85, sunColor: '#ffd4a0', sunInt: 1.0, sunAz: 180, sunEl: 3, starK: 0.7,
    moonK: 0.3, fireflyK: 0.45, fireflyColor: '#ffd9a0', dustK: 0.45, dustColor: '#ffd9a0', ringK: 0.7, ringColor: '#ffd98f',
    bokehK: 0.08, bokehColor: '#ffcf90', bloom: 0.5, vignette: 0.55, warmth: 0.4, exposure: 0.8, charTint: '#ffe6d6', rimColor: '#ffd08a', rimK: 0.75,
  }, STAGE),
  void: E({
    skyTop: '#05060d', skyBot: '#0e0e1a', sunGlow: '#202040', sunGlowK: 0.1, fog: '#0a0a13', fogDensity: 0.035, ground: '#13131e',
    hemiSky: '#3c3c60', hemiGnd: '#0c0c14', hemiInt: 0.7, sunColor: '#8c92c8', sunInt: 0.7, sunAz: 15, sunEl: 28, starK: 0.25, moonK: 0, cloudK: 0,
    fireflyK: 0.08, fireflyColor: '#ffe0a8', dustK: 0.3, dustColor: '#ffe6c0', ringK: 0.18, bokehK: 0, bloom: 0.5, vignette: 0.85,
    warmth: 0.3, charTint: '#efe6ff', rimColor: '#fff0d0', rimK: 0.4,
  }, STAGE),
};

// ---------- 分镜数据结构 ----------
interface CharDef {
  pose: PoseKind;
  x: number; z: number;
  x1?: number; z1?: number;
  flipX?: boolean;
  arms?: [number, ArmPose][];
  face?: [number, Emotion, number, number?][];
  sing?: boolean; freeze?: boolean; shiver?: number; dip?: [number, number][];
  sil?: number; full?: boolean;
}
export interface CamKey { t: number; p: V3; l: V3; fov?: number }
interface CamDef { rel?: boolean; keys: CamKey[] }
export interface Beat { t: number; text: string }
export interface Shot {
  id: string; t0: number; t1: number; name: string; lyric: string; note: string;
  world: 'tree' | 'stump'; env: [number, string, number?][]; char?: CharDef; cam: CamDef;
  /** 入场转场：缺省为硬切 */
  tin?: { type: 'dissolve'; dur: number };
  extras?: { benyu?: boolean; print?: boolean };
  beats: Beat[];
}

const K = (t: number, p: V3, l: V3, fov?: number): CamKey => ({ t, p, l, fov });
const A = { x: 3.0, z: 5.4 };        // 树前站位
const START = { x: 4.9, z: 5.8 };    // 开场背影
const BENCH = { x: -1.1, z: 3.6 };   // 长椅暖灯旁
const W_END = { x: 1.3, z: 4.85 };   // 逆风走到的位置（两盏光 / 落雨）
const SIT = { x: 2.7, z: 3.4 };      // 雨中积水抱膝
const TRUNK = { x: 1.55, z: 0.75 };  // 手抚树干
const STAGEP = { x: 0, z: 1.2 };     // 年轮舞台

export const SHOTS: Shot[] = [
  // ── 圆圈勾勒成指纹 ──
  { id: 'S01', t0: 0, t1: 1.829, name: '序 · 圆圈勾勒', lyric: '圆圈勾勒', world: 'tree', env: [[0, 'mist']],
    note: '高空俯瞰晨雾里的古树：地面金色年轮像笔锋一样一圈圈被勾勒出来，镜头缓缓下降，她小小的背影站在圈纹边缘',
    char: { pose: 'back', x: START.x, z: START.z },
    cam: { keys: [K(0, [3.4, 19.5, 27.0], [1.0, 1.5, 2.5], 44), K(1.0, [3.6, 12.5, 23.0], [1.4, 2.4, 2.6], 42), K(1.829, [3.8, 7.2, 19.4], [1.8, 3.0, 2.8], 40)] },
    beats: [{ t: 0, text: '俯瞰晨雾：古树、长椅与路灯静立' }, { t: 0.969, text: '「勾勒」：年轮由内向外逐圈描出，笔锋处闪亮' }, { t: 1.4, text: '镜头下降，背影小小地站在圈纹边缘' }] },
  { id: 'S02', t0: 1.829, t1: 3.168, name: '独行 · 成指纹', lyric: '成指纹', world: 'tree', env: [[1.829, 'mist'], [2.2, 'spring', 0.9]],
    tin: { type: 'dissolve', dur: 0.45 },
    note: '叠化至侧面跟拍：她缓步走向古树；「指纹」落拍，一圈年轮波从树下荡出、漫过脚边',
    char: { pose: 'walk', x: START.x, z: START.z, x1: A.x, z1: A.z, flipX: true },
    cam: { keys: [K(1.829, [5.7, 1.5, 9.9], [3.95, 1.32, 5.35], 37), K(3.168, [3.6, 1.58, 8.7], [2.1, 1.55, 4.4], 36)] },
    beats: [{ t: 1.829, text: '叠化：侧面跟拍，她迎着古树缓步走近' }, { t: 2.235, text: '「指纹」：年轮波从树根荡出，漫过脚下' }] },

  // ── 印在我的嘴唇 ──
  { id: 'S03', t0: 3.168, t1: 5.0, name: '背影 · 望树', lyric: '印在我的', world: 'tree', env: [[3.168, 'spring']],
    note: '身后低机位缓推：花瓣与许愿丝带在风里晃，长椅空着，她静静望着那棵树',
    char: { pose: 'back', x: A.x, z: A.z },
    cam: { rel: true, keys: [K(3.168, [1.2, 1.45, 7.3], [-1.35, 1.9, -5.5], 38), K(5.0, [0.7, 1.42, 5.6], [-1.0, 2.25, -5.5], 38)] },
    beats: [{ t: 3.168, text: '身后低机位，花瓣斜飘' }, { t: 4.156, text: '缓推向背影，树冠在画面上方压下来' }] },
  { id: 'S04', t0: 5.0, t1: 6.491, name: '嘴唇 · 指尖一印', lyric: '嘴唇', world: 'tree', env: [[5.0, 'spring'], [5.5, 'memory', 0.9]],
    extras: { print: true },
    note: '正面近景：她抬起指尖轻触嘴唇，一枚细小的光圈印在唇边——像年轮留下的指纹',
    char: { pose: 'rig', x: A.x, z: A.z, sing: true, arms: [[5.0, 'rest'], [5.12, 'lips']], face: [[5.0, 'neutral', 0.35], [5.6, 'sad', 0.2]] },
    cam: { rel: true, keys: [K(5.0, [0.32, 1.9, 2.95], [0, 1.76, 0], 33), K(6.491, [0.12, 1.86, 2.48], [0, 1.74, 0], 33)] },
    beats: [{ t: 5.0, text: '正面近景，眼神放低' }, { t: 5.12, text: '「嘴唇」：指尖抬起，轻触唇边' }, { t: LIPS_T.print, text: '一枚细小光圈印在唇上，随即淡去' }] },

  // ── 回忆苦涩的吻痕 ──
  { id: 'S05', t0: 6.491, t1: 8.191, name: '回忆 · 长椅旁', lyric: '回忆苦涩', world: 'tree', env: [[6.491, 'memory']],
    tin: { type: 'dissolve', dur: 0.7 },
    note: '叠化进回忆：长椅与暖灯旁，她侧身仰望树冠深处，画面褪成旧照片的暖色',
    char: { pose: 'lookup', x: BENCH.x, z: BENCH.z },
    cam: { rel: true, keys: [K(6.491, [1.65, 1.55, 3.85], [-0.4, 1.6, -0.4], 35), K(8.191, [1.0, 1.68, 3.2], [-0.2, 1.75, -0.6], 35)] },
    beats: [{ t: 6.491, text: '叠化：色调褪暖，前景光斑浮动' }, { t: 7.338, text: '「苦涩」：侧身仰望，镜头慢慢横移' }] },
  { id: 'S06', t0: 8.191, t1: 9.632, name: '吻痕 · 抚心', lyric: '的吻痕', world: 'tree', env: [[8.191, 'memory']],
    tin: { type: 'dissolve', dur: 0.5 },
    note: '叠化回近景：她把手按在胸口，眉眼在回忆里蹙起，背景的长椅虚成一片暖雾',
    char: { pose: 'rig', x: A.x, z: A.z, sing: true, arms: [[8.191, 'rest'], [8.45, 'touchChest']], face: [[8.191, 'sad', 0.42]] },
    cam: { rel: true, keys: [K(8.191, [-0.62, 1.78, 2.75], [0.05, 1.74, 0], 32), K(9.632, [-0.4, 1.76, 2.35], [0.03, 1.73, 0], 32)] },
    beats: [{ t: 8.191, text: '叠化：左侧 3/4 近景' }, { t: 8.45, text: '手按住胸口，眉眼低垂' }, { t: 8.702, text: '「吻痕」：镜头再贴近一点' }] },

  // ── 是树根 ──
  { id: 'S07', t0: 9.632, t1: 12.965, name: '树根 · 记忆入土', lyric: '是树根', world: 'tree', env: [[9.632, 'spring']],
    note: '形状匹配剪：胸口 → 树皮上的年轮刻痕；镜头沿根须下探，金色光点顺根须流进树心，再沿树干攀升到樱色树冠',
    cam: { keys: [K(9.632, [2.2, 1.42, 2.85], [0.62, 1.44, 0.78], 36), K(10.35, [2.95, 0.6, 4.3], [0.95, 0.32, 1.35], 40), K(11.55, [3.9, 2.3, 7.0], [0.25, 3.3, 0.4], 43), K(12.965, [4.6, 6.6, 8.8], [0, 9.6, 0], 46)] },
    beats: [{ t: 9.632, text: '树皮年轮刻痕微距（与上一镜胸口匹配剪）' }, { t: ROOT_T.flow, text: '「树根」：镜头下探根须，光点顺根流向树心' }, { t: ROOT_T.trunk, text: '光点沿树干攀升' }, { t: 11.6, text: '摇升至粉色树冠，光柱穿过枝叶' }] },

  // ── 春去秋来的茂盛 ──
  { id: 'S08', t0: 12.965, t1: 16.117, name: '春去秋来 · 延时', lyric: '春去秋来的茂盛', world: 'tree',
    env: [[12.965, 'spring'], [13.45, 'summer', 0.85], [14.45, 'autumn', 0.7]],
    note: '一镜到底的延时摄影：她一动不动，树冠由樱粉染作浓绿再烧成金黄，云影飞驰，镜头缓缓横移',
    char: { pose: 'rig', x: A.x, z: A.z, freeze: true, face: [[12.965, 'neutral', 0.15]] },
    cam: { keys: [K(12.965, [-1.6, 2.4, 16.7], [0.8, 4.3, 0], 40), K(16.117, [2.7, 2.8, 15.0], [0.9, 4.5, 0.3], 40)] },
    beats: [{ t: 12.985, text: '「春去秋来」：延时开始，她静止不动' }, { t: 13.45, text: '树冠转为盛夏浓绿' }, { t: 14.45, text: '秋色铺开，落叶擦过镜头' }, { t: 15.151, text: '「茂盛」：金红树冠撑满天际' }] },

  // ── 却遮住了黄昏 ──
  { id: 'S09', t0: 16.117, t1: 19.55, name: '黄昏 · 被遮住', lyric: '却遮住了黄昏', world: 'tree', env: [[16.117, 'dusk'], [18.15, 'dusk2', 1.1]],
    tin: { type: 'dissolve', dur: 0.6 },
    note: '叠化至逆光低机位：夕阳沉到粗壮的树干与茂密树冠后面，她只剩金边剪影；镜头左摇让长椅与路灯入画，「黄昏」一到，路灯闪了两下才亮起',
    char: { pose: 'rig', x: A.x, z: A.z, sil: 0.5, face: [[16.117, 'neutral', 0.2]] },
    cam: { rel: true, keys: [K(16.117, [-0.95, 0.9, 4.5], [0, 2.45, -4], 40), K(17.2, [-0.7, 1.05, 3.95], [0, 2.75, -5.5], 40), K(18.0, [0.75, 1.55, 5.05], [-2.6, 2.0, -1.8], 38), K(19.55, [0.95, 1.65, 5.4], [-2.8, 2.05, -1.9], 38)] },
    beats: [{ t: 16.117, text: '叠化：低机位逆光，金边剪影' }, { t: 16.655, text: '「遮住」：夕阳沉到树干后' }, { t: 17.3, text: '镜头左摇，长椅与路灯入画' }, { t: LAMP_ON, text: '「黄昏」：路灯闪烁两下后亮起' }] },

  // ── 寒夜剩我一个人 ──
  { id: 'S10', t0: 19.55, t1: 22.742, name: '寒夜 · 剩我一个人', lyric: '寒夜剩我一个人', world: 'tree', env: [[19.55, 'night']],
    tin: { type: 'dissolve', dur: 0.7 },
    note: '叠化入雪夜：先看见路灯下空空的长椅，镜头摇向抱着双臂发抖的她，再一路升高拉远，雪野里只剩她一个',
    char: { pose: 'rig', x: A.x, z: A.z, shiver: 1, arms: [[19.55, 'hug']], face: [[19.55, 'sad', 0.55]] },
    cam: { keys: [K(19.55, [0.6, 1.35, 9.9], [-2.4, 0.95, 2.9], 36), K(21.1, [1.3, 1.5, 9.6], [2.9, 1.4, 5.3], 36), K(22.742, [1.2, 5.0, 16.0], [2.4, 1.6, 4.6], 44)] },
    beats: [{ t: 19.55, text: '叠化：雪落在空长椅与孤灯下' }, { t: 20.416, text: '「剩」：镜头缓缓摇过雪地' }, { t: 20.892, text: '「我」：抱紧双臂发抖的她入画' }, { t: 21.31, text: '「一个人」：升高拉远，她缩成雪野一点' }] },

  // ── 等清晨 ──
  { id: 'S11', t0: 22.742, t1: 25.984, name: '等 · 清晨', lyric: '等清晨', world: 'tree', env: [[22.742, 'night'], [23.29, 'dawn', 1.8]],
    tin: { type: 'dissolve', dur: 0.8 },
    note: '长叠化像等了一整夜：闭眼的近景里，地平线一点点亮起；「清晨」后她睁开眼，放下双臂，浅浅地笑',
    char: { pose: 'rig', x: A.x, z: A.z, sing: true, arms: [[22.742, 'hug'], [24.3, 'rest']], face: [[22.742, 'sad', 0.25, 1], [23.55, 'neutral', 0.2, 0], [24.35, 'happy', 0.42, 0]] },
    cam: { rel: true, keys: [K(22.742, [0.24, 1.92, 2.58], [0, 1.82, 0], 32), K(23.85, [0.16, 1.9, 2.46], [0, 1.82, 0], 32), K(25.984, [-0.38, 1.8, 3.35], [0, 1.72, 0], 34)] },
    beats: [{ t: 22.742, text: '长叠化：闭眼等待，雪还在下' }, { t: 23.29, text: '「清晨」：晨光染上脸颊' }, { t: 23.6, text: '睁眼，放下双臂' }, { t: 24.35, text: '镜头缓缓后拉，嘴角弯起' }] },

  // ── 世间最毒的仇恨 ──
  { id: 'S12', t0: 25.984, t1: 29.287, name: '逆风 · 世间最毒', lyric: '世间最毒的仇恨', world: 'tree', env: [[25.984, 'overcast'], [28.23, 'overcast2', 0.9]],
    note: '雷声里天色陡然转灰；她侧身迎风向前，长发与丝带向后扬起，镜头平行跟拍',
    char: { pose: 'walk', x: 3.6, z: 5.9, x1: W_END.x, z1: W_END.z, flipX: true },
    cam: { keys: [K(25.984, [2.7, 1.5, 10.0], [3.45, 1.45, 5.85], 37), K(27.6, [1.75, 1.55, 9.45], [2.4, 1.48, 5.35], 36.5), K(29.287, [0.45, 1.6, 8.95], [1.35, 1.5, 4.9], 36)] },
    beats: [{ t: 25.984, text: '雷声，天色转灰' }, { t: 26.883, text: '「最毒」：狂风卷起落叶与丝带' }, { t: 28.23, text: '「仇恨」：她仍逆风向前' }] },

  // ── 是有缘却无分 ──
  { id: 'S13', t0: 29.287, t1: 32.589, name: '有缘无分 · 断弦', lyric: '是有缘却无分', world: 'tree', env: [[29.287, 'overcast2']],
    note: '对称正面缓推：暖金与冰蓝两盏光从两侧靠近，金丝牵连；「却」时几乎相触，「无分」时丝线断开，光擦肩而过',
    char: { pose: 'rig', x: W_END.x, z: W_END.z, arms: [[29.287, 'rest'], [30.1, 'touchChest']], face: [[29.287, 'sad', 0.45], [31.19, 'sad', 0.62]] },
    cam: { rel: true, keys: [K(29.287, [0, 1.7, 5.0], [0, 1.66, 0], 36), K(30.697, [0, 1.74, 4.3], [0, 1.68, 0], 36), K(32.589, [-0.12, 1.8, 3.4], [0, 1.72, 0], 35)] },
    beats: [{ t: 29.307, text: '对称构图，两盏光从画外飞入' }, { t: 29.832, text: '「有缘」：金丝牵起' }, { t: 30.697, text: '「却」：两光几乎相触' }, { t: 31.19, text: '「无分」：丝线断裂，光擦肩远去' }] },

  // ── 可惜你从未心疼 ──
  { id: 'S14', t0: 32.589, t1: 35.821, name: '落雨 · 从未心疼', lyric: '可惜你从未心疼', world: 'tree', env: [[32.589, 'overcast2'], [32.62, 'rain', 0.55]],
    note: '雨落下来，镜头从中景一路推到泪光特写；「心疼」处两声心跳，蓝色年轮在雨地漾开',
    char: { pose: 'rig', x: W_END.x, z: W_END.z, sing: true, face: [[32.589, 'sad', 0.7], [34.778, 'sad', 0.95]] },
    cam: { rel: true, keys: [K(32.589, [-0.65, 1.62, 4.1], [0, 1.6, 0], 36), K(34.778, [-0.22, 1.88, 2.48], [0, 1.82, 0], 32), K(35.821, [-0.1, 1.88, 2.22], [0, 1.84, 0], 31)] },
    beats: [{ t: 32.609, text: '「可惜」：中景，雨幕落下' }, { t: 32.8, text: '雷光一闪' }, { t: 34.778, text: '「心疼」：推至泪光特写，心跳两声' }] },

  // ── 我的笨（笨鱼 · 全片唯一一次） ──
  { id: 'S15', t0: 35.821, t1: 37.35, name: '我的笨 · 灯下的笨鱼', lyric: '我的', world: 'tree', env: [[35.821, 'rain']],
    extras: { benyu: true },
    note: '她抱膝蜷在雨里；远处路灯下的长椅上坐着笨鱼——不靠近、脚下没有影子。笨鱼把碗往前推了一点，又收回去；长椅上的纸条被风卷起',
    char: { pose: 'sit', x: SIT.x, z: SIT.z },
    cam: { keys: [K(35.821, [5.6, 1.0, 9.6], [0.0, 0.9, 3.0], 38), K(37.35, [3.0, 0.95, 7.3], [-1.9, 0.85, 3.1], 30)] },
    beats: [{ t: 35.841, text: '「我的」：低机位，抱膝的她与积水倒影' }, { t: BENYU_T.push, text: '灯下长椅：笨鱼把碗往前推了一点' }, { t: BENYU_T.back, text: '又收了回去' }, { t: BENYU_T.lift, text: '「笨」：长椅上的纸条被风卷起' }] },
  { id: 'S16', t0: 37.35, t1: 39.053, name: '纸条 · 这个错', lyric: '笨', world: 'tree', env: [[37.35, 'rain']],
    note: '纸条落进她脚边的积水里：「这个错，不是你的。」——笨鱼说不出话，只能写在纸上',
    char: { pose: 'sit', x: SIT.x, z: SIT.z },
    cam: { keys: [K(37.35, [2.45, 1.25, 5.05], [2.0, 0.25, 4.35], 36), K(37.75, [2.32, 0.95, 4.85], [2.0, 0.05, 4.35], 34), K(39.053, [2.22, 0.78, 4.66], [2.0, 0.03, 4.36], 33)] },
    beats: [{ t: 37.35, text: '纸条打着旋落下' }, { t: BENYU_T.land, text: '落进积水，涟漪散开' }, { t: 37.75, text: '字迹显现：这个错，不是你的。' }] },

  // ── 荒草丛生的青春 ──
  { id: 'S17', t0: 39.053, t1: 42.326, name: '荒草丛生 · 青春', lyric: '荒草丛生的青春', world: 'tree', env: [[39.053, 'rain'], [39.3, 'golden', 1.8]],
    tin: { type: 'dissolve', dur: 0.7 },
    note: '叠化为延时：纸条留在前景，雨停放晴，荒草把它一点点盖住、高过她的肩；「青春」时萤火升起',
    char: { pose: 'sit', x: SIT.x, z: SIT.z, freeze: true },
    cam: { rel: true, keys: [K(39.053, [-2.3, 0.32, 3.5], [-0.2, 0.22, 0.5], 36), K(40.885, [-2.0, 0.62, 3.2], [0, 0.6, 0], 37), K(42.326, [-1.5, 1.05, 2.85], [0.05, 0.95, 0], 38)] },
    beats: [{ t: 39.073, text: '叠化：纸条在前景，雨歇放晴' }, { t: 39.956, text: '「丛生」：荒草延时疯长，盖住纸条' }, { t: 41.337, text: '「青春」：萤火从草海升起' }] },

  // ── 倒也过的安稳 ──
  { id: 'S18', t0: 42.326, t1: 44.0, name: '倒也 · 金田漫步', lyric: '倒也过的', world: 'tree', env: [[42.326, 'golden']],
    note: '平行跟拍：她起身穿过齐膝的金色荒草，白山茶开在脚边，步子很轻',
    char: { pose: 'walk', x: 1.7, z: 4.85, x1: 2.85, z1: 5.3, flipX: false },
    cam: { keys: [K(42.326, [0.9, 1.38, 8.9], [1.7, 1.28, 4.85], 36), K(44.0, [2.6, 1.48, 8.75], [2.85, 1.3, 5.3], 36)] },
    beats: [{ t: 42.346, text: '「倒也」：平行跟拍，缓步穿过草浪' }, { t: 43.352, text: '「过的」：路过白山茶' }] },
  { id: 'S19', t0: 44.0, t1: 45.538, name: '安稳 · 合掌', lyric: '安稳', world: 'tree', env: [[44.0, 'golden']],
    note: '正面中近景：双手轻合在胸前，浅浅地笑，年轮微光拂过草尖',
    char: { pose: 'rig', x: A.x, z: A.z, sing: true, arms: [[44.0, 'rest'], [44.327, 'chest']], face: [[44.0, 'happy', 0.3], [44.327, 'happy', 0.45]] },
    cam: { rel: true, keys: [K(44.0, [0.6, 1.55, 4.0], [0, 1.5, 0], 35), K(45.538, [0.22, 1.6, 3.3], [0, 1.52, 0], 35)] },
    beats: [{ t: 44.0, text: '正面中近景' }, { t: 44.327, text: '「安稳」：双手合拢，嘴角弯起' }] },

  // ── 代替你陪着我的 · 是 ──
  { id: 'S20', t0: 45.538, t1: 49.255, name: '陪着我的 · 古树化光', lyric: '代替你陪着我的·是', world: 'tree', env: [[45.538, 'golden']],
    note: '她伸手扶住树干；「陪着」时整棵树亮起回应；镜头压低仰拍掠过她，树冠越来越亮，直到化作一片光',
    char: { pose: 'rig', x: TRUNK.x, z: TRUNK.z, arms: [[45.538, 'rest'], [45.85, 'touchSide']], face: [[45.538, 'neutral', 0.2], [46.852, 'happy', 0.35], [48.81, 'surprised', 0.25]] },
    cam: { rel: true, keys: [K(45.538, [1.55, 1.55, 4.2], [-0.62, 1.55, 0], 37), K(46.852, [1.1, 1.42, 3.5], [-0.75, 1.95, 0], 38), K(48.2, [1.65, 0.95, 3.05], [-1.2, 4.3, -0.6], 42), K(49.255, [2.6, 1.55, 6.6], [-0.8, 4.6, -0.6], 46)] },
    beats: [{ t: 45.558, text: '「代替」：伸手扶住树干' }, { t: 46.852, text: '「陪着」：树冠金光回应' }, { t: 47.816, text: '镜头压低，仰拍掠过她的头顶' }, { t: 48.83, text: '「是」：强光自树心漫出' }] },

  // ── 年轮 ──
  { id: 'S21', t0: 49.255, t1: 51.378, name: '年轮 · 舞台', lyric: '年轮', world: 'stump', env: [[49.255, 'stage']],
    note: '闪白——古树化作巨大的年轮树桩，十六圈金环由内向外依次点亮，她张开双臂；镜头升高后拉',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, arms: [[49.255, 'open'], [50.4, 'rest']], face: [[49.255, 'surprised', 0.35], [50.3, 'neutral', 0.3]] },
    cam: { keys: [K(49.255, [0, 2.25, 6.4], [0, 1.75, 1.0], 42), K(51.378, [0.6, 5.6, 14.4], [0, 1.5, 0], 46)] },
    beats: [{ t: 49.255, text: '「年轮」：闪白，树桩舞台出现' }, { t: 49.36, text: '金环由内向外点亮' }, { t: 50.4, text: '镜头升高后拉，她放下双臂' }] },

  // ── 数着一圈圈年轮 ──
  { id: 'S22', t0: 51.378, t1: 54.69, name: '数着 · 一圈圈', lyric: '数着一圈圈年轮', world: 'stump', env: [[51.378, 'stage']],
    note: '沿年轮外缘缓慢环绕：她伸指去数，每数一圈就亮一圈，金色沙漏浮起',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, arms: [[51.378, 'rest'], [51.75, 'point']], face: [[51.378, 'neutral', 0.5]] },
    cam: { keys: [K(51.378, [6.6, 1.75, 6.0], [0, 1.6, 1.0], 38), K(52.95, [4.3, 2.2, 8.3], [0, 1.5, 1.0], 38), K(54.69, [1.4, 2.6, 9.1], [0, 1.42, 1.1], 37)] },
    beats: [{ t: 51.398, text: '「数着」：环绕机位，伸指' }, { t: COUNT_TIMES[0], text: '第一圈' }, { t: COUNT_TIMES[1], text: '第二圈' }, { t: COUNT_TIMES[2], text: '第三圈，沙漏浮现' }] },

  // ── 我认真 ──
  { id: 'S23', t0: 54.69, t1: 56.362, name: '我认真 · 凝视', lyric: '我认真', world: 'stump', env: [[54.69, 'stage']],
    note: '正面特写：脚下金光从下方勾出轮廓，眼神笃定',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, sing: true, face: [[54.69, 'neutral', 0.9]] },
    cam: { rel: true, keys: [K(54.69, [0.26, 1.94, 2.5], [0, 1.88, 0], 31), K(56.362, [0.1, 1.9, 2.2], [0, 1.88, 0], 31)] },
    beats: [{ t: 54.71, text: '特写，金色底光' }, { t: 55.182, text: '「认真」：镜头再贴近' }] },

  // ── 将心事都封存 ──
  { id: 'S24', t0: 56.362, t1: 59.473, name: '封存 · 琥珀沉入树心', lyric: '将心事都封存', world: 'stump', env: [[56.362, 'stage']],
    note: '琥珀心事在掌心发光；「封存」时她低头鞠身，镜头跟着琥珀一路下沉，没入年轮，荡出金色圆浪',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, arms: [[56.362, 'rest'], [56.65, 'chest'], [58.358, 'bow']], face: [[56.362, 'sad', 0.3], [58.358, 'neutral', 0.3, 1], [59.1, 'neutral', 0.3]] },
    cam: { rel: true, keys: [K(56.362, [-0.35, 1.62, 3.25], [0, 1.4, 0], 35), K(58.358, [-0.1, 1.42, 2.8], [0, 1.15, 0], 35), K(59.473, [0.35, 1.3, 3.1], [0, 0.95, 0.2], 36)] },
    beats: [{ t: 56.848, text: '「心事」：琥珀晶在掌心凝成' }, { t: 58.358, text: '「封存」：低头鞠身' }, { t: 58.62, text: '琥珀没入树心，金色圆浪荡开' }] },

  // ── 密密麻麻是我的自尊 ──
  { id: 'S25', t0: 59.473, t1: 61.376, name: '密密麻麻 · 俯瞰', lyric: '密密麻麻', world: 'stump', env: [[59.473, 'stage']],
    note: '天顶俯瞰旋转上升：64 道细密金纹从圆心向外燃满木桩，她是圆心旁小小的一点',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, full: true, face: [[59.473, 'neutral', 0.4]] },
    cam: { keys: [K(59.473, [1.4, 9.0, 4.0], [0, 0.9, 0.6], 42), K(61.376, [-0.6, 16.8, 4.7], [0, 0.9, 0.4], 46)] },
    beats: [{ t: 59.493, text: '「密密麻麻」：细纹由内向外燃满' }, { t: 60.5, text: '镜头旋转上升' }] },
  { id: 'S26', t0: 61.376, t1: 64.397, name: '是我的自尊 · 顶光', lyric: '是我的自尊', world: 'stump', env: [[61.376, 'stage']],
    note: '镜头从高处降下，绒布幕布在暗处现身；「自尊」时一道顶光落下，压到低机位仰拍，她站得笔直',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, sing: true, arms: [[61.376, 'down']], face: [[61.376, 'neutral', 0.7], [62.914, 'neutral', 0.9]] },
    cam: { rel: true, keys: [K(61.376, [-0.8, 5.6, 6.8], [0, 1.1, 0], 41), K(62.914, [0, 1.5, 4.4], [0, 1.62, 0], 37), K(64.397, [0, 0.8, 3.5], [0, 1.98, 0], 34)] },
    beats: [{ t: 61.376, text: '「是」：高处缓降，幕布显现' }, { t: 62.914, text: '「自尊」：顶光轰然落下' }, { t: 63.6, text: '压到低机位仰拍' }] },

  // ── 修改一次次离分 ──
  { id: 'S27', t0: 64.397, t1: 67.8, name: '修改 · 一次次离分', lyric: '修改一次次离分', world: 'stump', env: [[64.397, 'stage']],
    note: '手稿纸页从年轮中盘旋飞起；镜头绕她半圈，每一个重音年轮都晃动着被重写',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, face: [[64.397, 'neutral', 0.35], [66.763, 'sad', 0.4]] },
    cam: { rel: true, keys: [K(64.397, [-2.6, 1.65, 3.6], [0.2, 1.9, 0], 38), K(66.0, [-1.2, 1.9, 4.25], [0.1, 2.05, 0], 38), K(67.8, [0.7, 1.78, 3.65], [0, 1.85, 0], 36)] },
    beats: [{ t: 64.417, text: '「修改」：纸页飞起，年轮晃动' }, { t: 65.347, text: '「一次次」：环绕半圈' }, { t: 66.763, text: '「离分」：最后一次震荡，她垂下眼' }] },

  // ── 我承认 ──
  { id: 'S28', t0: 67.8, t1: 69.371, name: '我承认 · 闭眼', lyric: '我承认', world: 'stump', env: [[67.8, 'stage']],
    note: '极近特写：她闭上眼，轻轻点头',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, sing: true, face: [[67.8, 'sad', 0.45], [67.95, 'sad', 0.45, 1], [68.75, 'sad', 0.4]], dip: [[68.313, 1], [68.75, 0]] },
    cam: { rel: true, keys: [K(67.8, [-0.2, 1.93, 2.42], [0, 1.88, 0], 31), K(69.371, [-0.1, 1.9, 2.2], [0, 1.88, 0], 31)] },
    beats: [{ t: 67.82, text: '特写，闭眼' }, { t: 68.313, text: '「承认」：轻轻点头' }] },

  // ── 曾幻想过永恒 ──
  { id: 'S29', t0: 69.371, t1: 70.815, name: '幻想 · 天灯升起', lyric: '曾幻想', world: 'stump', env: [[69.371, 'stage'], [69.4, 'dream', 1.1]],
    tin: { type: 'dissolve', dur: 0.6 },
    note: '叠化入梦：天灯从年轮四周缓缓升起，她侧身仰望，头顶浮现三重光环',
    char: { pose: 'lookup', x: STAGEP.x, z: STAGEP.z },
    cam: { rel: true, keys: [K(69.371, [-1.1, 1.15, 3.8], [0.1, 2.15, 0], 39), K(70.815, [-0.5, 1.55, 4.45], [0, 2.6, 0], 39)] },
    beats: [{ t: 69.391, text: '「曾」：叠化入梦，暖灯升起' }, { t: 69.851, text: '「幻想」：光环浮现' }] },
  { id: 'S30', t0: 70.815, t1: 72.472, name: '永恒 · 张开双臂', lyric: '过永恒', world: 'stump', env: [[70.815, 'dream']],
    note: '宏大拉远：她向星空张开双臂笑着，光环在「永恒」处闪亮',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, arms: [[70.815, 'reach']], face: [[70.815, 'joy', 0.65]] },
    cam: { rel: true, keys: [K(70.815, [0, 1.4, 4.3], [0, 2.2, 0], 40), K(72.472, [0, 3.6, 7.8], [0, 3.5, -1], 44)] },
    beats: [{ t: 70.815, text: '「过」：张开双臂' }, { t: 71.378, text: '「永恒」：光环闪耀，镜头升高拉远' }] },

  // ── 可惜从没人陪我演这剧本 ──
  { id: 'S31', t0: 72.472, t1: 74.356, name: '梦碎 · 灯灭', lyric: '可惜从没人', world: 'stump', env: [[72.472, 'dream'], [72.55, 'void', 1.4]],
    note: '光环碎散，天灯一盏一盏熄灭，她慢慢放下双臂',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, arms: [[72.472, 'reach'], [72.72, 'rest']], face: [[72.472, 'joy', 0.35], [72.7, 'sad', 0.6]] },
    cam: { rel: true, keys: [K(72.472, [0, 2.2, 8.2], [0, 2.6, 0], 40), K(74.356, [0.35, 1.9, 7.5], [0, 2.2, 0], 40)] },
    beats: [{ t: 72.492, text: '「可惜」：光环碎散' }, { t: 72.6, text: '天灯逐一熄灭' }, { t: 73.474, text: '「从没人」：她放下双臂' }] },
  { id: 'S32', t0: 74.356, t1: 77.195, name: '陪我演 · 空座剧场', lyric: '陪我演这', world: 'stump', env: [[74.356, 'void']],
    tin: { type: 'dissolve', dur: 0.5 },
    note: '叠化到观众席最后一排：绒布幕布与一排排空座，镜头沿中央过道慢慢推向舞台；「演」时她对着空座深深鞠躬',
    char: { pose: 'rig', x: STAGEP.x, z: STAGEP.z, arms: [[74.356, 'rest'], [76.231, 'bow']], face: [[74.356, 'neutral', 0.35], [76.231, 'neutral', 0.3, 1]], dip: [[76.28, 1]] },
    cam: { keys: [K(74.356, [-1.8, 2.3, 13.8], [0, 1.35, 1.8], 38), K(75.773, [-0.6, 2.0, 11.2], [0, 1.42, 1.5], 37), K(77.195, [0, 1.72, 8.3], [0, 1.45, 1.25], 36)] },
    beats: [{ t: 74.356, text: '叠化：观众席深处，空座无人' }, { t: 75.337, text: '「陪」：沿中央过道推进' }, { t: 76.231, text: '「演」：深深鞠躬谢幕' }] },
  { id: 'S33', t0: 77.195, t1: 78.878, name: '剧本 · 背影落幕', lyric: '剧本', world: 'stump', env: [[77.195, 'void']],
    note: '从她身后望向空荡荡的观众席，年轮由外向内逐圈熄灭，聚光灯合拢',
    char: { pose: 'back', x: STAGEP.x, z: STAGEP.z },
    cam: { rel: true, keys: [K(77.195, [0.35, 1.5, -3.4], [0, 1.2, 6], 38), K(78.878, [0.2, 1.75, -4.8], [0, 1.0, 8.5], 38)] },
    beats: [{ t: 77.195, text: '「剧本」：反打背影' }, { t: 77.6, text: '年轮由外向内熄灭' }, { t: 78.0, text: '片尾字卡' }] },
];

// 关键帧 FOV 缺省时继承上一帧
for (const s of SHOTS) {
  let f = 40;
  for (const k of s.cam.keys) { if (k.fov === undefined) k.fov = f; f = k.fov; }
}
export const TOTAL_BEATS = SHOTS.reduce((n, s) => n + s.beats.length, 0);
export const DISSOLVE_COUNT = SHOTS.filter((s) => s.tin).length;

// ---------- 工具 ----------
const sm = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
const eio = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
const eout = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const _ca = new THREE.Color(), _cb = new THREE.Color();
function lerpHex(a: string, b: string, k: number) { _ca.set(a); _cb.set(b); return '#' + _ca.lerp(_cb, k).getHexString(); }
function lerpEnv(a: Env, b: Env, k: number): Env {
  const o = { ...a } as Record<string, unknown>;
  const A2 = a as unknown as Record<string, unknown>, B2 = b as unknown as Record<string, unknown>;
  for (const key of Object.keys(A2)) {
    const va = A2[key], vb = B2[key];
    if (typeof va === 'number' && typeof vb === 'number') o[key] = va + (vb - va) * k;
    else if (typeof va === 'string' && typeof vb === 'string') o[key] = k <= 0 ? va : k >= 1 ? vb : lerpHex(va, vb, k);
  }
  return o as unknown as Env;
}

export function shotAt(T: number): Shot {
  for (const s of SHOTS) if (T >= s.t0 && T < s.t1) return s;
  return SHOTS[SHOTS.length - 1];
}
export function shotIndex(T: number): number {
  const i = SHOTS.findIndex((s) => T >= s.t0 && T < s.t1);
  return i < 0 ? SHOTS.length - 1 : i;
}

/** 叠化窗口：新镜头从 t0 开始渐显，上一镜在 t1 之后按末端速度继续运动 dur 秒 */
export function transitionAt(T: number): { a: Shot; b: Shot; k: number } | null {
  const i = shotIndex(T);
  const s = SHOTS[i];
  if (i > 0 && s.tin && T >= s.t0 && T < s.t0 + s.tin.dur) {
    return { a: SHOTS[i - 1], b: s, k: sm((T - s.t0) / s.tin.dur) };
  }
  return null;
}

// ---------- 机位：时间参数化 Hermite 样条（内部切线取相邻割线均值，异号置零防过冲；端点半速） ----------
interface CamPrep { t: number[]; P: number[][]; m: number[][] }
const camCache = new Map<CamDef, CamPrep>();
function prepCam(cam: CamDef): CamPrep {
  let c = camCache.get(cam);
  if (c) return c;
  const t = cam.keys.map((k) => k.t);
  const P = cam.keys.map((k) => [k.p[0], k.p[1], k.p[2], k.l[0], k.l[1], k.l[2], k.fov ?? 40]);
  const n = P.length;
  const sec: number[][] = [];
  for (let i = 0; i < n - 1; i++) sec.push(P[i].map((v, d) => (P[i + 1][d] - v) / Math.max(1e-6, t[i + 1] - t[i])));
  const m: number[][] = [];
  for (let i = 0; i < n; i++) {
    if (n === 1) m.push(P[0].map(() => 0));
    else if (i === 0) m.push(sec[0].map((v) => v * 0.5));
    else if (i === n - 1) m.push(sec[n - 2].map((v) => v * 0.5));
    else m.push(sec[i - 1].map((v, d) => (v * sec[i][d] <= 0 ? 0 : (v + sec[i][d]) / 2)));
  }
  c = { t, P, m };
  camCache.set(cam, c);
  return c;
}
function evalCam(cam: CamDef, T: number): number[] {
  const { t, P, m } = prepCam(cam);
  const n = P.length;
  if (n === 1) return P[0];
  if (T <= t[0]) return P[0].map((v, d) => v + m[0][d] * (T - t[0]));
  if (T >= t[n - 1]) return P[n - 1].map((v, d) => v + m[n - 1][d] * (T - t[n - 1]));
  let i = 0;
  while (i < n - 2 && T > t[i + 1]) i++;
  const h = t[i + 1] - t[i], u = (T - t[i]) / h;
  const u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  return P[i].map((v, d) => h00 * v + h10 * h * m[i][d] + h01 * P[i + 1][d] + h11 * h * m[i + 1][d]);
}

function envAt(shot: Shot, T: number): Env {
  let cur = ENVS[shot.env[0][1]];
  for (let i = 1; i < shot.env.length; i++) {
    const [t, name, dur = 1] = shot.env[i];
    if (T < t) break;
    cur = lerpEnv(cur, ENVS[name], sm((T - t) / dur));
  }
  return cur;
}

function armsAt(keys: [number, ArmPose][] | undefined, T: number): { R: V2; L: V2 } {
  if (!keys || !keys.length) return armJoints('rest', T);
  let k = 0;
  for (let i = 0; i < keys.length; i++) if (T >= keys[i][0]) k = i;
  const cur = armJoints(keys[k][1], T);
  if (k === 0) return cur;
  const prev = armJoints(keys[k - 1][1], T);
  const b = eio((T - keys[k][0]) / 0.42);
  return {
    R: [lerp(prev.R[0], cur.R[0], b), lerp(prev.R[1], cur.R[1], b)],
    L: [lerp(prev.L[0], cur.L[0], b), lerp(prev.L[1], cur.L[1], b)],
  };
}

function faceAt(keys: CharDef['face'], T: number): { emotion: Emotion; strength: number; blink?: number } {
  if (!keys || !keys.length) return { emotion: 'neutral', strength: 0.2 };
  let k = 0;
  for (let i = 0; i < keys.length; i++) if (T >= keys[i][0]) k = i;
  const [t, emo, st, bl] = keys[k];
  const dt = T - t;
  let strength = st;
  let blink: number | undefined;
  if (k > 0) {
    const [, pe, ps, pb] = keys[k - 1];
    strength = pe === emo ? lerp(ps, st, sm(dt / 0.35)) : lerp(0, st, sm(dt / 0.3));
    if (bl !== undefined) blink = lerp(pb ?? 0, bl, sm(dt / 0.3));
    else if (pb !== undefined && dt < 0.32) blink = lerp(pb, 0, sm(dt / 0.32));
  } else if (bl !== undefined) blink = bl;
  return { emotion: emo, strength, blink };
}

function dipAt(keys: [number, number][] | undefined, T: number): number {
  if (!keys) return 0;
  let v = 0, prev = 0;
  for (const [t, a] of keys) { if (T >= t) { v = lerp(prev, a, eio((T - t) / 0.35)); prev = a; } }
  return v;
}

function lineActive(T: number): boolean {
  for (const L of LINES) if (T >= L.t && T < L.end - 0.08) return true;
  return false;
}

export interface DirectorCtx { world: MVWorld; whale: WhaleActor; benyu?: SpriteActor; vocal: (t: number) => number }

const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _hand = new THREE.Vector3();
const _m4 = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _col = new THREE.Color();
const _white = new THREE.Color(1, 1, 1);
const _lit = new THREE.Color(2.15, 1.12, 0.46);
const _dark = new THREE.Color(0.22, 0.16, 0.13);
const frame: WhaleFrame = {
  visible: false, pose: 'rig', flipX: false, x: 0, y: 0, z: 0, R: [-10, 0], L: [10, 0],
  face: { emotion: 'neutral', strength: 0.2, time: 0 }, breathe: 0, dip: 0, shiver: 0, billboardFull: false,
  tint: new THREE.Color(), rim: new THREE.Color(), rimK: 0, desat: 0, sil: 0, opacity: 1, reflect: 0, sway: 0, time: 0, shadowK: 0.4,
};
const bframe: SpriteFrame = {
  visible: false, x: 0, y: 0, z: 0, opacity: 0.86, tint: new THREE.Color(), rim: new THREE.Color('#ffcf8a'),
  rimK: 0.55, desat: 0, sil: 0.18, lean: 0, time: 0,
};

/** 每帧导演：环境 → 机位 → 本鲸 / 笨鱼 → 年轮与意象 → 闪白（全部为 T 的函数；override 用于叠化时渲染上一镜） */
export function direct(T: number, c: DirectorCtx, override?: Shot) {
  const w = c.world, whale = c.whale;
  const shot = override ?? shotAt(T);
  const e = { ...envAt(shot, T) };
  if (shot.world === 'tree' && T >= 46.852 && T < 48.81) e.canopyGlow += 0.7 * Math.exp(-(T - 46.852) * 1.0);
  if (shot.world === 'tree' && T >= 48.81) { e.canopyGlow += sm((T - 48.81) / 0.44) * 1.3; e.fireflyK = 1; }
  if (shot.id === 'S09') {
    // 「黄昏」：路灯闪两下才亮
    if (T < LAMP_ON) e.lampK = 0;
    else {
      const k = (T - LAMP_ON) / 0.62;
      e.lampK = 0.95 * (k >= 0.82 ? 1 : Math.sin((T - LAMP_ON) * 52) > 0.15 ? 1 : 0.2);
    }
  }
  w.setMode(shot.world);
  w.applyEnv(e);
  const Wt = worldTime(T);

  const ch = shot.char;
  const kk = Math.min(1, Math.max(0, (T - shot.t0) / (shot.t1 - shot.t0)));
  const ax = ch ? (ch.x1 !== undefined ? lerp(ch.x, ch.x1, kk) : ch.x) : 0;
  const az = ch ? (ch.z1 !== undefined ? lerp(ch.z, ch.z1, kk) : ch.z) : 0;
  const ay = shot.world === 'stump' ? 0.9 : groundH(ax, az);

  // —— 机位 ——
  const cv = evalCam(shot.cam, T);
  const o: V3 = shot.cam.rel ? [ax, ay, az] : [0, 0, 0];
  const hx = Math.sin(T * 0.83) * 0.018 + Math.sin(T * 2.1) * 0.006;
  const hy = Math.cos(T * 0.97) * 0.015 + Math.sin(T * 1.7) * 0.005;
  w.camera.position.set(o[0] + cv[0] + hx, o[1] + cv[1] + hy, o[2] + cv[2]);
  w.camera.lookAt(o[0] + cv[3], o[1] + cv[4], o[2] + cv[5]);
  if (Math.abs(w.camera.fov - cv[6]) > 1e-3) { w.camera.fov = cv[6]; w.camera.updateProjectionMatrix(); }

  // —— 本鲸 ——
  frame.visible = !!ch;
  if (ch) {
    const arms = armsAt(ch.arms, T);
    const f = faceAt(ch.face, T);
    const v = c.vocal(T);
    frame.pose = ch.pose;
    frame.flipX = !!ch.flipX;
    frame.x = ax; frame.y = ay; frame.z = az;
    frame.R = arms.R; frame.L = arms.L;
    frame.time = ch.freeze ? 0.5 : T;
    frame.face = {
      emotion: f.emotion, strength: f.strength, time: frame.time, blink: ch.freeze ? 0 : f.blink,
      mouth: ch.sing && lineActive(T) ? Math.max(0, Math.min(1, (v - 0.42) / 0.45)) * 0.45 : undefined,
    };
    if (frame.face.mouth !== undefined && frame.face.mouth < 0.12) frame.face.mouth = 0;
    frame.breathe = ch.freeze ? 0 : 1.2 * Math.sin(T * 1.7);
    frame.dip = dipAt(ch.dip, T);
    frame.shiver = ch.shiver ?? 0;
    frame.billboardFull = !!ch.full;
    frame.tint.set(e.charTint);
    frame.rim.set(e.rimColor);
    frame.rimK = e.rimK;
    frame.desat = e.desat;
    frame.sil = ch.sil ?? 0;
    frame.opacity = 1;
    frame.reflect = shot.world === 'tree' ? e.rainK * 0.38 : 0;
    frame.sway = 0.0028 + e.leafK * 0.002;
    frame.shadowK = shot.world === 'stump' ? 0.5 : 0.42;
  }
  whale.update(frame, w.camera);

  // —— 笨鱼：灯下长椅，压低透明度、轻剪影、无影子；把碗往前推一点又收回 ——
  if (c.benyu) {
    const on = !!shot.extras?.benyu;
    bframe.visible = on;
    if (on) {
      const push = sm((T - BENYU_T.push) / 0.25) * (1 - sm((T - BENYU_T.back) / 0.25));
      bframe.x = BENYU_POS[0] + push * 0.08;
      bframe.y = BENYU_POS[1];
      bframe.z = BENYU_POS[2] + push * 0.01;
      bframe.lean = push;
      bframe.time = T;
      bframe.tint.set(e.charTint).lerp(_white, 0.35);
      bframe.rim.set('#ffcf8a');
      bframe.rimK = 0.55;
      bframe.desat = e.desat * 0.5;
      bframe.sil = 0.18;
      bframe.opacity = 0.86;
    }
    c.benyu.update(bframe, w.camera);
  }

  // —— 笨鱼的纸条：长椅 → 风里飞到本鲸脚边 → 留在原地被荒草盖住 ——
  const noteOn = shot.world === 'tree' && T >= 35.821 && T < 49.255;
  w.note.visible = noteOn;
  if (noteOn) {
    const [bx, by, bz] = NOTE_POS.bench, [lx, ly, lz] = NOTE_POS.land;
    if (T < BENYU_T.lift) {
      w.note.position.set(bx, by, bz);
      w.note.rotation.set(-Math.PI / 2, 0.48, 0);
    } else if (T < BENYU_T.land) {
      const u = (T - BENYU_T.lift) / (BENYU_T.land - BENYU_T.lift);
      const q = eio(u);
      const cx = -1.0, cy = 2.0, cz = 3.3; // 先在灯光里被风托高，再斜斜飘向本鲸
      w.note.position.set(
        (1 - q) * (1 - q) * bx + 2 * (1 - q) * q * cx + q * q * lx,
        (1 - q) * (1 - q) * by + 2 * (1 - q) * q * cy + q * q * ly,
        (1 - q) * (1 - q) * bz + 2 * (1 - q) * q * cz + q * q * lz,
      );
      w.note.rotation.set(-Math.PI / 2 + Math.sin(u * 9) * 0.9 * (1 - u), 0.48 + u * (0.11 + Math.PI * 2), Math.cos(u * 7) * 0.7 * (1 - u));
    } else {
      w.note.position.set(lx, ly, lz);
      w.note.rotation.set(-Math.PI / 2, 0.59, 0);
    }
    const flying = T >= BENYU_T.lift && T < BENYU_T.land;
    w.noteMat.emissiveIntensity = shot.id === 'S16' ? 0.55 : flying ? 0.6 : e.rainK > 0.5 ? 0.3 : 0.12;
  }

  // —— 唇边「印」：指尖触唇处一枚极小的光圈 ——
  const printOn = !!shot.extras?.print && T >= LIPS_T.print && T < shot.t1 + 0.1;
  w.printRing.visible = printOn;
  if (printOn) {
    whale.tipWorld('arm_R', _v);
    _v2.copy(w.camera.position).sub(_v).normalize();
    w.printRing.position.copy(_v).addScaledVector(_v2, 0.12);
    const a = sm((T - LIPS_T.print) / 0.18) * (1 - sm((T - 6.05) / 0.4));
    (w.printRing.material as THREE.SpriteMaterial).opacity = a * 0.95;
    w.printRing.scale.setScalar(0.07 + 0.09 * sm((T - LIPS_T.print) / 0.7));
  }

  // —— 回忆…是树根：光点顺根须流进树心，再沿树干攀升 ——
  const rootOn = shot.world === 'tree' && T >= ROOT_T.flow - 0.05 && T < 12.95;
  w.rootGlows.forEach((s, idx) => {
    const r = idx % 7, j = Math.floor(idx / 7);
    const u = (T - (ROOT_T.flow + j * 0.42 + hash(r + 3) * 0.18)) / 1.25;
    const on = rootOn && u > 0 && u < 1;
    s.visible = on;
    if (!on) return;
    const cu = 0.8 * (1 - u); // 根须末端埋在土里，从露出地面的一段开始流
    w.rootCurves[r].getPointAt(cu, _v);
    const rad = 0.48 + (0.06 - 0.48) * Math.pow(cu, 0.75);
    s.position.set(_v.x, _v.y + rad * 0.92, _v.z);
    (s.material as THREE.SpriteMaterial).opacity = Math.sin(Math.PI * u) * 0.95;
    s.scale.setScalar(0.22 + 0.18 * Math.sin(Math.PI * u));
  });
  const trunkOn = shot.world === 'tree' && T >= ROOT_T.trunk && T < 12.95;
  w.trunkGlows.forEach((s, j) => {
    const u = (T - (ROOT_T.trunk + j * 0.28)) / 1.6;
    const on = trunkOn && u > 0 && u < 1;
    s.visible = on;
    if (!on) return;
    const y = 0.7 + u * 6.2;
    const R = 1.25 - 0.75 * Math.pow(Math.min(1, y / 9.2), 0.75);
    const ang = 1.09 + (j - 2.5) * 0.18;
    s.position.set(Math.cos(ang) * R * 1.04, y, Math.sin(ang) * R * 1.04);
    (s.material as THREE.SpriteMaterial).opacity = Math.sin(Math.PI * u) * 0.9;
    s.scale.setScalar(0.26 + 0.14 * Math.sin(Math.PI * u));
  });

  // —— 树干年轮刻痕 + 雨夜积水 ——
  if (shot.world === 'tree') {
    const markBoost = T >= 9.63 && T < 12.965 ? 0.95 : T >= 45.5 && T < 48.8 ? 0.8 : 0.25;
    w.treeMark.children.forEach((m, i) => {
      ((m as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = markBoost * (0.5 + 0.5 * Math.sin(T * 2.2 - i * 0.7));
    });
    w.puddle.visible = e.rainK > 0.05;
    (w.puddle.material as THREE.MeshStandardMaterial).opacity = e.rainK * 0.68;
  } else {
    w.puddle.visible = false;
  }

  // —— 树桩沙漏 ——
  const hgOn = shot.world === 'stump' && T >= 52.8 && T < 68.5;
  w.hourglass.visible = hgOn;
  if (hgOn) {
    w.hourglass.position.y = 1.08 + Math.sin(T * 1.6) * 0.06;
    w.hourglass.rotation.y = T * 0.65;
    w.hourglass.rotation.z = Math.sin(T * 0.9) * 0.08;
  }

  // —— 年轮（地面：开场「勾勒」逐圈描出；树桩：点燃 / 数圈 / 封存 / 晃动 / 熄灭） ——
  _col.set(e.ringColor).multiplyScalar(1.7);
  if (shot.world === 'tree') {
    const gr = w.groundRings;
    gr.color(_col);
    gr.radii.forEach((r, i) => {
      const st = 0.08 + i * 0.105;
      gr.sweep(i, T < 2.8 ? sm((T - st) / 0.6) : 1);
      let op = e.ringK * (0.6 + 0.4 * Math.sin(i * 1.7 + T * 0.9));
      if (T < 2.8) op += 0.55 * sm((T - st) / 0.25) * (1 - sm((T - 2.0) / 0.8));
      for (const wv of GROUND_WAVES) {
        const dt = T - wv.t;
        if (dt < 0 || dt > 4.5) continue;
        const R = 1.6 + dt * 5.2;
        op += wv.amp * Math.exp(-(((R - r) / 0.9) ** 2)) * Math.exp(-dt * 0.5);
      }
      gr.set(i, op);
    });
  } else {
    const sr = w.stumpRings;
    sr.color(_col);
    for (let i = 0; i < STUMP_RINGS; i++) {
      const r = sr.radii[i];
      const ign = sm((T - ringIgnite(i)) / 0.2);
      let op = ign * (0.3 + 0.55 * e.ringK) * (0.75 + 0.25 * Math.sin(T * 1.3 + i * 0.9));
      COUNT_TIMES.forEach((t, j) => { if (T >= t && i === COUNT_RINGS[j]) op += 1.3 * Math.exp(-(T - t) * 1.8); });
      let scale = 1;
      for (const wv of STUMP_WAVES) {
        const dt = T - wv.t;
        if (dt < 0 || dt > 4) continue;
        const R = 0.3 + dt * 4.0;
        op += wv.amp * Math.exp(-(((R - r) / 0.55) ** 2)) * Math.exp(-dt * 0.7);
      }
      for (const t of WOBBLES) {
        const dt = T - t;
        if (dt >= 0 && dt < 2) scale += 0.035 * Math.sin(i * 2.1 + dt * 13) * Math.exp(-dt * 2.2);
      }
      const outT = RINGS_OUT.t0 + ((STUMP_RINGS - 1 - i) / (STUMP_RINGS - 1)) * (RINGS_OUT.t1 - RINGS_OUT.t0 - 0.35);
      op *= 1 - sm((T - outT) / 0.35);
      sr.set(i, op, scale);
    }
    const dr = w.denseRings;
    dr.color(_col);
    for (let i = 0; i < DENSE_RINGS; i++) {
      const rev = sm((T - denseIgnite(i)) / 0.12);
      const fade = 1 - sm((T - 63.6) / 0.8) * 0.8;
      dr.set(i, T < 59.47 || T > 72.6 ? 0 : rev * fade * 0.55 * (0.7 + 0.3 * Math.sin(i * 0.7 + T * 2)));
    }
  }

  // —— 草与野花 ——
  const grow = shot.world === 'tree' ? sm((T - 39.1) / 2.7) : 0;
  w.grassU.uGrow.value = grow;
  w.grass.visible = grow > 0.01;
  w.flowers.visible = grow > 0.01;
  if (w.flowers.visible) {
    FLOWERS.forEach((fl, i) => {
      const a = T - fl.pop;
      const s = a <= 0 ? 0 : a < 0.25 ? eout(a / 0.25) * 1.25 : 1 + 0.25 * Math.exp(-(a - 0.25) * 6);
      _v.set(fl.x, 0.4 + hash(i + 140) * 0.28 + Math.sin(Wt * 1.5 + i) * 0.02, fl.z);
      _s.setScalar(Math.max(0.0001, s));
      _m4.compose(_v, _q.identity(), _s);
      w.flowers.setMatrixAt(i, _m4);
    });
    w.flowers.instanceMatrix.needsUpdate = true;
  }

  // —— 雨中涟漪 ——
  const rainOn = shot.world === 'tree' && e.rainK > 0.05;
  w.ripples.forEach((m, j) => {
    if (!rainOn) { m.visible = false; return; }
    const p = 0.8 + hash(j) * 0.6, ph = hash(j + 5) * p;
    const cyc = Math.floor((T + ph) / p), u = (T + ph) / p - cyc;
    const px = ax + (hash(j * 13 + cyc * 7.1) - 0.5) * 7, pz = az + (hash(j * 17 + cyc * 3.3) - 0.5) * 5 + 0.5;
    m.visible = true;
    m.position.set(px, groundH(px, pz) + 0.02, pz);
    m.scale.setScalar(0.06 + u * 0.5);
    (m.material as THREE.MeshBasicMaterial).opacity = e.rainK * (1 - u) * (1 - u) * 0.55;
  });

  // —— 两盏光 + 断弦丝线（有缘却无分） ——
  const orbOn = T >= ORB_T.appear && T < ORB_T.gone;
  const xs: number[] = [0, 0], ys: number[] = [0, 0];
  w.orbs.forEach((s, i) => {
    s.visible = orbOn;
    if (!orbOn) return;
    const dir = i === 0 ? -1 : 1;
    let x: number;
    if (T < ORB_T.meet) x = ax + dir * (0.12 + 2.4 * (1 - eio((T - ORB_T.appear) / (ORB_T.meet - ORB_T.appear))));
    else x = ax + dir * 0.12 - dir * (T - ORB_T.meet) * 1.5;
    const y = ay + 1.82 + Math.sin(T * 2.3 + i * 2) * 0.06 + (i === 0 ? 0.05 : -0.05);
    xs[i] = x; ys[i] = y;
    s.position.set(x, y, az + 1.0);
    const near = Math.exp(-(((T - ORB_T.meet) / 0.35) ** 2));
    let op = sm((T - ORB_T.appear) / 0.4);
    if (i === 0) op *= 1 - sm((T - ORB_T.part) / 0.7);
    else op *= 1 - sm((T - (ORB_T.part + 0.5)) / 0.8);
    const sm2 = s.material as THREE.SpriteMaterial;
    sm2.opacity = Math.min(1, op * (0.85 + 0.4 * near));
    sm2.color.set(i === 0 ? '#ffcf8a' : '#a9d4ff').multiplyScalar(2.4 + 1.2 * near);
    s.scale.setScalar(0.95 + 0.45 * near);
  });
  w.threadBeads.forEach((b, idx) => {
    b.visible = orbOn;
    if (!orbOn) return;
    const u = idx / (w.threadBeads.length - 1);
    const broken = T >= ORB_T.part;
    const dt = Math.max(0, T - ORB_T.part);
    const gap = broken ? sm(dt / 0.35) * 0.35 : 0;
    const halfShift = u < 0.5 ? -gap : gap;
    const drop = broken ? dt * dt * (1.2 - Math.abs(u - 0.5) * 1.8) : 0;
    const arc = Math.sin(u * Math.PI) * (broken ? 0.04 : 0.26);
    b.position.set(lerp(xs[0], xs[1], u) + halfShift, lerp(ys[0], ys[1], u) + arc - drop, az + 1.0);
    const op = sm((T - ORB_T.appear) / 0.35) * (1 - sm((T - ORB_T.part) / 0.75));
    const mat = b.material as THREE.SpriteMaterial;
    mat.opacity = Math.max(0, op * 0.85);
    mat.color.set(u < 0.5 ? '#ffdc9a' : '#b7dcff').multiplyScalar(1.5);
  });

  // —— 心事光团 + 琥珀晶 ——
  const heartOn = shot.world === 'stump' && T >= HEART_T.appear && T < HEART_T.sealed + 0.1;
  w.heart.visible = heartOn;
  w.crystal.visible = heartOn;
  if (heartOn) {
    whale.handWorld(_hand);
    _hand.z += 0.12;
    const grow2 = eout((T - HEART_T.appear) / 0.5);
    let pos = _hand, sc = 0.75 * grow2;
    if (T >= HEART_T.sink) {
      const k = eio((T - HEART_T.sink) / (HEART_T.sealed - HEART_T.sink));
      pos = _v.set(lerp(_hand.x, ax, k), lerp(_hand.y, 0.93, k), lerp(_hand.z, az + 0.2, k));
      sc *= 1 - 0.7 * k;
    }
    w.heart.position.copy(pos);
    w.heart.scale.setScalar(sc * (1 + 0.06 * Math.sin(T * 9)));
    (w.heart.material as THREE.SpriteMaterial).opacity = Math.min(1, grow2 * 1.1);
    w.crystal.position.copy(pos);
    w.crystal.rotation.set(T * 1.4, T * 2.1, 0.3);
    w.crystal.scale.setScalar(Math.max(0.01, sc * 1.15));
    (w.crystal.material as THREE.MeshBasicMaterial).opacity = Math.min(1, grow2 * 0.95);
    w.heartLight.position.copy(pos);
    w.heartLight.intensity = 6 * grow2;
  } else w.heartLight.intensity = 0;

  // —— 永恒光环 ——
  const haloOn = shot.world === 'stump' && T >= HALO_T.appear && T < HALO_T.broken + 0.8;
  w.halo.visible = haloOn;
  if (haloOn) {
    const a = eout((T - HALO_T.appear) / 0.7);
    const br = T >= HALO_T.broken ? (T - HALO_T.broken) / 0.8 : 0;
    const fl = T >= HALO_T.flash ? 0.8 * Math.exp(-(T - HALO_T.flash) * 2.2) : 0;
    w.halo.position.set(ax, ay + 3.05 + Math.sin(T * 1.4) * 0.05, az);
    w.halo.scale.setScalar((0.6 + 0.4 * a) * (1 + br * 0.7));
    w.halo.rotation.set(0.25 * Math.sin(T * 0.7), T * 0.6, 0.12);
    w.halo.children.forEach((m, i) => {
      (m as THREE.Mesh).rotation.z = T * (i === 1 ? -0.9 : 0.4);
      ((m as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = Math.min(1, (0.85 * a + fl) * (1 - sm(br)));
    });
  }

  // —— 天灯 ——
  const lanternOn = shot.world === 'stump' && T >= 69.4 && T < 76.5;
  w.lanterns.visible = lanternOn;
  w.lanternGlow.visible = lanternOn;
  if (lanternOn) {
    const gp = w.lanternGlow.geometry.attributes.position as THREE.BufferAttribute;
    const ga = w.lanternGlow.geometry.attributes.aAlpha as THREE.BufferAttribute;
    LANTERNS.forEach((L, i) => {
      const age = T - L.spawn;
      if (age <= 0) {
        _s.setScalar(0.0001); _m4.compose(_v.set(0, -10, 0), _q.identity(), _s);
        w.lanterns.setMatrixAt(i, _m4); ga.setX(i, 0); return;
      }
      const x = Math.cos(L.a) * L.r + Math.sin(age * 0.8 + L.ph) * 0.15;
      const z = Math.sin(L.a) * L.r * 0.8 + 0.6;
      const y = L.y0 + age * L.speed * (T > L.out ? 0.6 : 1);
      const camD = Math.hypot(x - w.camera.position.x, y - w.camera.position.y, z - w.camera.position.z);
      const nearFade = sm((camD - 2.2) / 2.0);
      const outK = sm((T - L.out) / 0.3);
      const fade = (1 - sm((T - L.out - 0.18) / 0.45)) * nearFade;
      const sc = eout(age / 0.4) * fade;
      _e.set(Math.sin(age + L.ph) * 0.08, age * 0.3, Math.cos(age * 0.9 + L.ph) * 0.08);
      _q.setFromEuler(_e);
      _s.setScalar(Math.max(0.0001, sc));
      _m4.compose(_v.set(x, y, z), _q, _s);
      w.lanterns.setMatrixAt(i, _m4);
      const flick = 0.9 + 0.1 * Math.sin(T * 7 + L.ph * 3);
      _col.copy(_lit).multiplyScalar(flick).lerp(_dark, outK);
      w.lanterns.setColorAt(i, _col);
      gp.setXYZ(i, x, y, z);
      ga.setX(i, (1 - outK) * sc * 0.9 * flick);
    });
    w.lanterns.instanceMatrix.needsUpdate = true;
    if (w.lanterns.instanceColor) w.lanterns.instanceColor.needsUpdate = true;
    gp.needsUpdate = true; ga.needsUpdate = true;
  }

  // —— 纸页 ——
  w.pages.forEach((m, i) => {
    const P = PAGES[i];
    const age = T - P.spawn;
    const on = shot.world === 'stump' && age > 0 && age < 3.4 && T < 68.05;
    m.visible = on;
    if (!on) return;
    const px = Math.cos(P.a) * P.r, py = 0.95 + age * P.speed, pz = Math.sin(P.a) * P.r * 0.8 + 0.4;
    const camD = Math.hypot(px - w.camera.position.x, py - w.camera.position.y, pz - w.camera.position.z);
    m.position.set(px, py, pz);
    m.rotation.set(age * 2.1 + P.ph, age * 1.3, Math.sin(age * 3 + P.ph) * 0.6);
    (m.material as THREE.MeshBasicMaterial).opacity = sm(age / 0.25) * (1 - sm((age - 2.2) / 0.6)) * (1 - sm((T - 67.55) / 0.4)) * sm((camD - 0.9) / 0.8);
  });

  // —— 剧场幕布 / 空座 / 脚灯 / 顶光 ——
  const theaterOn = shot.world === 'stump' && T >= THEATER_OPEN;
  w.seats.visible = theaterOn;
  w.curtainL.visible = w.curtainR.visible = shot.world === 'stump' && T >= 61.376;
  const openShift = theaterOn ? sm((T - THEATER_OPEN) / 1.4) * 0.9 : 0;
  w.curtainL.position.x = -5.6 + openShift;
  w.curtainR.position.x = 5.6 - openShift;
  w.seatFill.intensity = theaterOn ? 11.5 * sm((T - THEATER_OPEN) / 1.2) : 0;
  const footOn = shot.world === 'stump' && T >= 72.5;
  w.footlights.forEach((b) => { b.visible = footOn; });

  let spot = 0;
  if (T >= SPOT_ON && T < 64.397) spot = 45 * sm((T - SPOT_ON) / 0.08);
  else if (T >= 64.397 && T < 69.371) spot = 18;
  else if (T >= 72.6 && T < 77.195) spot = 52 * sm((T - 72.6) / 1.6);
  else if (T >= 77.195) spot = 52 * (1 - sm((T - 77.195) / 1.5));
  w.spot.intensity = shot.world === 'stump' ? spot : 0;
  w.spotBeam.visible = w.spot.intensity > 0.5;
  (w.spotBeam.material as THREE.ShaderMaterial).uniforms.uK.value = (w.spot.intensity / 52) * 0.07;

  // —— 闪白 ——
  let fl = 0, flc = '#ffffff', latest = -1;
  for (const f of FLASHES) {
    const dt = T - f.t;
    if (dt >= 0 && dt < 3) { fl += f.amt * Math.exp(-dt * f.decay); if (f.t > latest) { latest = f.t; flc = f.color; } }
  }
  w.grade.uniforms.uFlash.value = fl;
  (w.grade.uniforms.uFlashColor.value as THREE.Color).set(flc);

  w.update(T, Wt);
}

export interface ShotInfo {
  idx: number; id: string; t0: number; t1: number; name: string; lyric: string; note: string; pose: string;
  beats: Beat[]; tin: string; benyu: boolean;
}
const POSE_LABELS: Record<PoseKind, string> = {
  rig: '本鲸 · 骨架正面', back: '本鲸 · 背影', sit: '本鲸 · 抱膝', lookup: '本鲸 · 侧身仰望', walk: '本鲸 · 侧身漫步',
};
export function shotInfos(): ShotInfo[] {
  return SHOTS.map((s, idx) => ({
    idx, id: s.id, t0: s.t0, t1: s.t1, name: s.name, lyric: s.lyric, note: s.note,
    pose: (s.char ? POSE_LABELS[s.char.pose] : '空镜') + (s.extras?.benyu ? ' + 笨鱼' : ''),
    beats: s.beats, tin: s.tin ? `叠化 ${s.tin.dur}s` : '硬切', benyu: !!s.extras?.benyu,
  }));
}

/** 人类可读的分镜脚本（随素材包导出） */
export function storyboardMarkdown(): string {
  const f = (t: number) => { const m = Math.floor(t / 60); const s = t - m * 60; return `${m}:${s < 10 ? '0' : ''}${s.toFixed(2)}`; };
  const out: string[] = [
    `# 年轮 · 本鲸软3D MV 分镜脚本（v3 · ${SHOTS.length} 镜 · ${TOTAL_BEATS} 拍）`,
    '',
    '- 机位：以首版 29 镜为底，每镜 2–4 个关键帧，时间参数化 Hermite 样条连续运镜；切点落在实测词界。',
    `- 转场：硬切 ${SHOTS.length - 1 - DISSOLVE_COUNT} 次 / 叠化 ${DISSOLVE_COUNT} 次（时间流逝、进出回忆与梦境处用叠化）。`,
    '- 角色：唯一主角本鲸；笨鱼依 `设定/人物/笨鱼.md`「每集只碰一次」，只出现在「我的笨」，脚下无影、压低透明度，纸上的字取自设定原句。',
    '',
    '| # | 时间 | 歌词 | 镜头 | 入场 | 人物 |',
    '|---|---|---|---|---|---|',
  ];
  SHOTS.forEach((s, i) => {
    const who = (s.char ? POSE_LABELS[s.char.pose] : '空镜') + (s.extras?.benyu ? ' + 笨鱼' : '');
    out.push(`| ${i + 1} | ${f(s.t0)}–${f(s.t1)} | ${s.lyric} | ${s.name} | ${s.tin ? `叠化 ${s.tin.dur}s` : '硬切'} | ${who} |`);
  });
  out.push('', '## 逐镜节拍与机位', '');
  SHOTS.forEach((s, i) => {
    out.push(`### ${i + 1}. ${s.name}（${f(s.t0)}–${f(s.t1)} ·「${s.lyric}」）`, '', s.note, '');
    for (const b of s.beats) out.push(`- ${f(b.t)}　${b.text}`);
    out.push('', `机位关键帧（${s.cam.rel ? '相对角色站位' : '世界坐标'}）：`);
    for (const k of s.cam.keys) out.push(`- t=${k.t.toFixed(3)}s　位置 (${k.p.join(', ')}) → 注视 (${k.l.join(', ')})　FOV ${k.fov}`);
    out.push('');
  });
  return out.join('\n');
}
