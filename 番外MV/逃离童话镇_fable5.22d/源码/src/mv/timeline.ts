/**
 * 时间线：镜头表 + 后期参数。一帧 = f(t)。
 * 切点全部落在实测拍点或词的起音上；IMPACTS 是逐词卡点的闪白 / 震屏表。
 */
import { C2, END, W, H, hit, prog, eio, eo, pulse, envK, envE, sat } from './core';
import { defPost, hex3, type Post } from './post';
import { drawLyrics, drawHUD } from './typo';
import { sPrologue, sStop, sDontLike, sChange, sTitle } from './scenes1';
import { sV1a, sV1b, sV1c, sV1x, sV1d, sV2a, sV2b, sV2c, sV2x, sV2d } from './scenes2';
import { sPC1, sPC2, sPC3, sPC4 } from './scenes3';
import { sC1a, sC1b, sC1c, sC2a, sC2b, sC2c, sC3, sC4, sC5, sC6, sOutro } from './scenes4';

export interface Shot {
  id: string; a: number; name: string; draw: (c: C2, t: number) => void;
  /** HUD 颜色（亮底镜头用深色） */ hud?: string; /** 切入闪白强度 */ cut?: number; bars?: number;
  /** 色调映射 [暗部, 亮部, 强度] */ grade?: [string, string, number];
  post?: (p: Post, t: number) => void;
}
const DARK = '#1a0f14';
export const SHOTS: Shot[] = [
  { id: 'P1', a: 0, name: '旧童话 · 纸页皮影', draw: sPrologue, hud: '#3a2410', cut: 0, bars: 0.058, grade: ['#3a1c08', '#fff0cc', 0.3],
    post: (p, t) => { p.grain = 0.13; p.boil = 1.5; p.bloom = 0.22; p.vig = 0.75; p.scan = 0; p.ca = 0.0016; p.fade = 1 - eo(prog(t, 0.2, 1.8)); p.sat = 0.92; } },
  { id: 'P5', a: 20.42, name: 'Stop!', draw: sStop, cut: 0.9, post: (p, t) => { p.glitch = hit(t, 20.42, 3.2) * 1.2; p.ca = 0.004 + hit(t, 20.42, 4) * 0.012; p.boil = 0.4; } },
  { id: 'P6', a: 21.5, name: "I don't like that story", draw: sDontLike, cut: 0.25 },
  { id: 'P7', a: 23.25, name: 'We CAN CHANGE IT!', draw: sChange, cut: 0, post: (p) => { p.scan = 0.05; p.vig = 0.3; p.bloom = 0.3; } },
  { id: 'TITLE', a: 24.495, name: '标题卡 · 登场人物', draw: sTitle, cut: 0.9,
    post: (p, t) => { p.bloom = 0.6; p.punch += pulse(t, 6) * 0.012; const z = eio(prog(t, 28.26, 0.28)); p.zoom = z * 2.2; p.punch += z * 0.5; p.flash = Math.max(p.flash, z * z); } },
  { id: 'V1a', a: 28.54, name: '森林里的小红帽', draw: sV1a, cut: 0.7, bars: 0.058, grade: ['#001418', '#e0fff2', 0.16] },
  { id: 'V1b', a: 32.5, name: '外婆的叮咛', draw: sV1b, cut: 0.35, bars: 0.058, grade: ['#1e0a00', '#ffe6b8', 0.14] },
  { id: 'V1c', a: 36.45, name: '狼的肚腹里', draw: sV1c, cut: 0.5, bars: 0.058, grade: ['#1a0008', '#ffd9d0', 0.12], post: (p, t) => { p.vig = 0.7; if (t > 39.36) p.bloom = 0.9; } },
  { id: 'V1x', a: 40.05, name: '多么夸张（插页）', draw: sV1x, hud: DARK, cut: 0.6, post: (p) => { p.scan = 0; p.vig = 0.2; p.bloom = 0.15; p.boil = 1.2; } },
  { id: 'V1d', a: 40.95, name: '剧本说：等待猎人', draw: sV1d, cut: 0.5, bars: 0.058, grade: ['#1a0008', '#ffe6d0', 0.1] },
  { id: 'V2a', a: 44.75, name: '小美人鱼浮上海面', draw: sV2a, cut: 0.6, bars: 0.058, grade: ['#000a2a', '#d6f6ff', 0.16], post: (p, t) => { p.bloom = 0.7 + sat((t - 47.42) * 2) * 0.5; } },
  { id: 'V2b', a: 48.85, name: '女巫的契约', draw: sV2b, cut: 0.35, bars: 0.058, grade: ['#0c0024', '#ecdcff', 0.14] },
  { id: 'V2c', a: 52.9, name: '刀尖上跳舞', draw: sV2c, cut: 0.4, bars: 0.058, grade: ['#0a0420', '#f0e6ff', 0.12] },
  { id: 'V2x', a: 56.35, name: '多么荒诞（插页）', draw: sV2x, hud: DARK, cut: 0.6, post: (p) => { p.scan = 0; p.vig = 0.2; p.bloom = 0.15; p.boil = 1.2; } },
  { id: 'V2d', a: 57.38, name: '剧本说：化为泡沫', draw: sV2d, cut: 0.5, bars: 0.058, grade: ['#001026', '#dff6ff', 0.14], post: (p, t) => { p.bloom = 0.5 + sat((t - 58.64) * 2) * 0.2; } },
  { id: 'PC1', a: 60.92, name: '高塔 · 棺椁 · 网', draw: sPC1, cut: 0.6, bars: 0.04, grade: ['#0a0220', '#efe2ff', 0.14] },
  { id: 'PC2', a: 64.88, name: '恶龙是借口', draw: sPC2, cut: 0.7, bars: 0.04, grade: ['#200408', '#fff0c8', 0.1], post: (p) => { p.bloom = 0.35; } },
  { id: 'PC3', a: 69.15, name: '童话造的梦', draw: sPC3, cut: 0.5, bars: 0.04, post: (p, t) => { const w = t < 72.18 ? 1 : 0; p.bloom = 0.45 + w * 0.3; p.ca = 0.003 + w * 0.003; p.boil = 0.6 + w * 0.8; } },
  { id: 'PC4', a: 72.6, name: '吻是钥匙，打不开', draw: sPC4, hud: DARK, cut: 0.8, bars: 0.04, post: (p, t) => { p.bloom = 0.12; p.vig = 0.3 + eio(prog(t, 75.6, 1)) * 0.5; p.scan = 0.04; p.grain = 0.09; } },
  { id: 'C1a', a: 76.7, name: '去 · 他 · 的', draw: sC1a, cut: 0, post: (p) => { p.scan = 0.05; p.vig = 0.3; p.bloom = 0.3; p.ca = 0.0045; } },
  { id: 'C1b', a: 77.5, name: '乖巧只会饲养恶狼', draw: sC1b, cut: 0.8 },
  { id: 'C1c', a: 79.5, name: '驯服龙的翅膀', draw: sC1c, cut: 0.6, post: (p, t) => { p.bloom = 0.45 + hit(t, 80.46, 2) * 0.5; } },
  { id: 'C2a', a: 80.82, name: '去 · 他 · 的（二）', draw: sC2a, cut: 0, post: (p) => { p.scan = 0.05; p.vig = 0.3; p.bloom = 0.3; p.ca = 0.0045; } },
  { id: 'C2b', a: 81.6, name: '沉默只能交换假象', draw: sC2b, cut: 0.8 },
  { id: 'C2c', a: 83.48, name: '这次不用王子登场', draw: sC2c, cut: 0.6 },
  { id: 'C3', a: 84.94, name: '终章？自己写答案', draw: sC3, hud: '#3a2410', cut: 0.6, post: (p, t) => { p.bloom = 0.25; p.scan = 0.04; p.vig = 0.45; if (t < 88.1) { p.grain = 0.11; p.boil = 1.2; } } },
  { id: 'C4', a: 89.12, name: '自己拿起猎枪', draw: sC4, cut: 0.6, bars: 0.04, grade: ['#001418', '#e0fff2', 0.12] },
  { id: 'C5', a: 93.1, name: '毙掉循环的回响', draw: sC5, cut: 0, post: (p, t) => { p.glitch = t > 93.76 && t < 95.28 ? 0.25 + prog(t, 93.76, 1.5) * 0.5 : 0; if (t >= 95.28) { p.bloom = 0.4; p.vig = 0.3; } } },
  { id: 'C6', a: 97.0, name: '我对此！感到厌烦！', draw: sC6, cut: 0.5,
    post: (p, t) => {
      if (t >= 98.42 && t < 99.01) { // 全曲静音断点：青色残像定格
        p.sat = 1; p.gAmt = 1; p.gA = [0, 0.05, 0.08]; p.gB = [0.25, 1, 1]; p.scan = 0.6; p.ca = 0.007; p.glitch = 0.18; p.bloom = 0.9; p.boil = 0; p.flash = hit(t, 98.42, 22) * 0.7; p.fc = [0.6, 1, 1];
      } else if (t >= 99.01) { p.bloom = 0.35; p.vig = 0.3; p.punch += eo(prog(t, 100.2, 2.6)) * 0.05; }
    } },
  { id: 'OUT', a: 102.9, name: '尾声 · 由我续写', draw: sOutro, hud: DARK, cut: 0.8, post: (p, t) => { p.bloom = 0.12; p.vig = 0.35; p.scan = 0.03; p.grain = 0.09; p.fade = eio(prog(t, 107.3, 1.8)); } },
];
export const shotAt = (t: number): number => { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k].a) i = k; return i; };

/** 逐词卡点冲击：[时刻, 震屏, 闪白] */
const IMPACTS: [number, number, number][] = [
  [10.4, 0.5, 0], [15.24, 0.2, 0], [17.94, 0.2, 0.2], [20.42, 1, 0], [22.72, 0.3, 0], [23.32, 0.5, 0.3], [23.48, 0.5, 0.3], [23.68, 0.6, 0.3], [23.9, 1, 0.6],
  [30.0, 0.4, 0.15], [31.08, 0.15, 0], [31.34, 0.15, 0], [31.6, 0.15, 0], [34.14, 0.5, 0.15], [35.0, 0.6, 0.15], [36.54, 0.8, 0.2], [37.42, 0.6, 0], [38.62, 0.4, 0], [39.36, 0.6, 0],
  [40.6, 0.4, 0], [40.85, 0.7, 0.4], [41.0, 0.6, 0], [42.8, 0.8, 0.7], [43.58, 0.7, 0.2],
  [46.4, 0.5, 0.4], [47.68, 0.2, 0.35], [49.48, 0.4, 0], [51.4, 0.8, 0.25], [54.0, 0.3, 0.2], [56.96, 0.5, 0], [57.42, 0.5, 0], [59.9, 0.3, 0.3],
  [61.26, 0.3, 0.25], [62.2, 0.9, 0.7], [63.08, 0.5, 0.4], [64.54, 0.9, 0.5], [64.92, 1, 0.3], [66.32, 0.6, 0.2], [67.08, 0.6, 0.6], [67.38, 0.25, 0], [67.62, 0.25, 0], [67.84, 0.25, 0], [68.14, 0.7, 0.3],
  [70.62, 0.2, 0.2], [72.18, 0.8, 0.8], [72.64, 0.3, 0], [74.2, 0.6, 0], [75.02, 0.8, 0], [75.28, 0.9, 0], [75.52, 1.2, 0.3],
  [76.76, 1.1, 0.5], [77.24, 1, 0.4], [77.42, 1, 0.4], [77.52, 0.8, 0], [78.12, 0.5, 0.15], [78.58, 0.3, 0], [79.14, 1.1, 0.4], [79.76, 0.4, 0], [80.08, 0.4, 0], [80.46, 1.2, 0.7],
  [80.84, 1.1, 0.5], [81.32, 1, 0.4], [81.48, 1, 0.4], [82.12, 0.4, 0], [82.38, 0.4, 0], [82.64, 1, 0.6], [83.16, 1.1, 0.5], [83.82, 0.7, 0.2], [83.96, 0.7, 0], [84.56, 0.9, 0.4],
  [85.52, 0.5, 0], [85.98, 0.6, 0], [86.46, 0.8, 0.2], [87.58, 0.5, 0], [87.8, 0.5, 0], [88.1, 0.9, 0.8], [88.52, 1, 0.3],
  [89.76, 0.3, 0], [90.3, 0.8, 0.4], [90.8, 0.3, 0.2], [91.08, 1, 0.4], [91.74, 1, 0.3], [93.13, 1.4, 0.95], [93.76, 0.4, 0], [93.88, 0.6, 0.15], [95.28, 1.4, 0.9],
  [97.05, 0.9, 0.4], [97.51, 0.9, 0.4], [97.7, 0.9, 0.4], [97.98, 1, 0.5], [99.01, 1.4, 1], [99.38, 1.2, 0.4], [99.92, 1.6, 0.7], [103.64, 0.2, 0],
];

export interface Layers { scene: C2; text: C2; scale: number }
/** 渲染一帧：画场景层与文字层，返回这一帧的后期参数 */
export function renderFrame(L: Layers, t: number): Post {
  const { scene: sc, text: tx, scale } = L;
  t = Math.max(0, Math.min(END, t));
  const si = shotAt(t), shot = SHOTS[si];
  sc.setTransform(scale, 0, 0, scale, 0, 0); sc.globalAlpha = 1; sc.globalCompositeOperation = 'source-over'; sc.shadowBlur = 0;
  sc.fillStyle = '#000'; sc.fillRect(0, 0, W, H);
  sc.save(); shot.draw(sc, t); sc.restore();
  tx.setTransform(1, 0, 0, 1, 0, 0); tx.globalAlpha = 1; tx.clearRect(0, 0, tx.canvas.width, tx.canvas.height);
  tx.setTransform(scale, 0, 0, scale, 0, 0);
  drawLyrics(tx, t);
  const frozen = t >= 98.42 && t < 99.01;
  drawHUD(tx, t, { shot: si + 1, shots: SHOTS.length, id: shot.id, col: frozen ? '#7ffcff' : (shot.id === 'C6' && t >= 99.01) || (shot.id === 'C5' && t >= 95.28) ? DARK : shot.hud ?? '#ffffff', a: sat((t - 0.8) / 1.2) * (1 - eio(prog(t, 107.3, 1.2))) });

  const p = defPost();
  const chorus = t >= 76.7 && t < 102.9;
  p.bars = shot.bars ?? 0;
  if (shot.grade) { p.gA = hex3(shot.grade[0]); p.gB = hex3(shot.grade[1]); p.gAmt = shot.grade[2]; }
  if (chorus) { p.ca = 0.003; p.bloom = 0.58; p.grain = 0.06; }
  const k = envK(t), e = envE(t);
  p.punch += k * (chorus ? 0.014 : 0.006); p.bloom += k * 0.22 + e * 0.08;
  shot.post?.(p, t);
  if (shot.cut) p.flash = Math.max(p.flash, hit(t, shot.a, 16) * shot.cut);
  for (const [at, sh, fl] of IMPACTS) {
    const d = t - at; if (d < 0 || d > 0.6) continue;
    const h = Math.exp(-d * 9);
    p.shx += Math.sin(t * 97 + at) * h * 0.007 * sh; p.shy += Math.cos(t * 83 + at * 2) * h * 0.009 * sh; p.punch += h * 0.018 * sh;
    if (fl) p.flash = Math.max(p.flash, Math.exp(-d * 18) * fl);
    p.ca += h * 0.003 * sh;
  }
  if (frozen) { p.shx = 0; p.shy = 0; p.punch = 0; }
  return p;
}
