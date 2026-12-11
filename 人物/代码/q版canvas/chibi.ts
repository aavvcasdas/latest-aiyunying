// Q 版全员共享骨架：2.5 头身、脚底原点（y=0 为脚底，向上为负）。
// 所有人物共用同一套体型，保证「体型一致」；每人只换头发/服装/配饰/配色。
// 阶段一（本文件）：静态站姿。阶段二再加手臂/腿/头部的动作参数（见 README）。

export type Ctx = CanvasRenderingContext2D;

export interface ChibiOpts {
  x: number; // 脚底中心 x（画布坐标）
  y: number; // 脚底 y（画布坐标）
  s?: number; // 缩放，1 = 高 252
  flip?: number; // -1 水平镜像
  blink?: number; // 0..1，>0.5 闭眼
  mouth?: "smile" | "open" | "flat" | "o"; // 嘴型（脸部，非身体动作）
  alpha?: number;
}

export const H = 252; // 总高（脚底到头顶，不含高发饰）
export const HEAD_CY = -204; // 头中心 y
export const HEAD_R = 44; // 脸圆半径
export const SHOULDER_Y = -150;
export const WAIST_Y = -116;

// ── 基础工具 ──────────────────────────────────────────────

export function ell(c: Ctx, x: number, y: number, rx: number, ry: number, fill: string) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fill();
}

export function vgrad(c: Ctx, y0: number, y1: number, stops: [number, string][]) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  for (const [p, col] of stops) g.addColorStop(p, col);
  return g;
}

/** 四角星（Gemini / Kimi 等的星饰） */
export function star4(c: Ctx, x: number, y: number, r: number, fill: string) {
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.32;
    const px = x + Math.cos(a) * rr;
    const py = y + Math.sin(a) * rr;
    if (i === 0) c.moveTo(px, py);
    else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
}

/** 弯月（Kimi / Grok 冠饰）：evenodd 挖空，不依赖合成模式（任意底色都成立） */
export function crescent(c: Ctx, x: number, y: number, r: number, fill: string) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.arc(x + r * 0.45, y - r * 0.18, r * 0.82, 0, Math.PI * 2);
  c.fill("evenodd");
}

/** 蝴蝶结：两片翼 + 中心结 */
export function bow(c: Ctx, x: number, y: number, w: number, h: number, fill: string, dark: string) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x - w, y - h, x - w * 1.15, y - h * 0.2);
  c.quadraticCurveTo(x - w * 1.15, y + h * 0.7, x, y + h * 0.25);
  c.closePath();
  c.fill();
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + w, y - h, x + w * 1.15, y - h * 0.2);
  c.quadraticCurveTo(x + w * 1.15, y + h * 0.7, x, y + h * 0.25);
  c.closePath();
  c.fill();
  c.fillStyle = dark;
  ell(c, x, y + h * 0.1, w * 0.22, h * 0.3, dark);
}

/** 荷叶边下摆：浅波浪 */
export function frillHem(c: Ctx, y: number, halfW: number, fill: string, waves = 9) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(-halfW, y - 5);
  for (let i = 0; i < waves; i++) {
    const x0 = -halfW + (i / waves) * halfW * 2;
    const x1 = -halfW + ((i + 0.5) / waves) * halfW * 2;
    c.quadraticCurveTo(x1, y + 5, x0 + (halfW * 2) / waves, y - 5);
  }
  c.lineTo(halfW, y - 12);
  c.lineTo(-halfW, y - 12);
  c.closePath();
  c.fill();
}

// ── 脸 ────────────────────────────────────────────────────

export interface FaceCfg {
  skin: string;
  eyeL: string; // 左眼虹膜色
  eyeR: string; // 右眼虹膜色（异色瞳用）
  lash: string; // 睫毛/描边色
  blush: string;
}

export function drawFace(c: Ctx, cfg: FaceCfg, o: ChibiOpts) {
  // 脸圆
  ell(c, 0, HEAD_CY, HEAD_R, HEAD_R * 0.96, cfg.skin);
  // 耳朵（小圆耳，多数被头发盖住，只露一点）
  ell(c, -HEAD_R + 2, HEAD_CY + 4, 7, 9, cfg.skin);
  ell(c, HEAD_R - 2, HEAD_CY + 4, 7, 9, cfg.skin);

  const blink = o.blink ?? 0;
  const mouth = o.mouth ?? "smile";
  const ey = HEAD_CY + 4; // 眼中心 y
  const ex = 16; // 眼中心 x 偏移

  for (const side of [-1, 1]) {
    const x = side * ex;
    const iris = side < 0 ? cfg.eyeL : cfg.eyeR;
    if (blink > 0.5) {
      // 闭眼：下弯弧线
      c.strokeStyle = cfg.lash;
      c.lineWidth = 3;
      c.lineCap = "round";
      c.beginPath();
      c.arc(x, ey - 2, 7, Math.PI * 0.15, Math.PI * 0.85);
      c.stroke();
    } else {
      // 眼白 + 虹膜 + 瞳孔 + 高光
      ell(c, x, ey, 7.5, 10, "#ffffff");
      ell(c, x, ey + 1, 6.2, 8.6, iris);
      ell(c, x, ey + 1.5, 3.1, 4.6, "#1a1a2e");
      ell(c, x - 2.2, ey - 2.4, 2.4, 3.2, "#ffffff");
      ell(c, x + 2.4, ey + 4.4, 1.3, 1.7, "rgba(255,255,255,0.85)");
      // 上睫毛：粗弧
      c.strokeStyle = cfg.lash;
      c.lineWidth = 3.2;
      c.lineCap = "round";
      c.beginPath();
      c.arc(x, ey - 1, 7.8, Math.PI * 1.08, Math.PI * 1.92);
      c.stroke();
    }
  }
  // 眉（很淡，Q版多为刘海略挡）
  c.strokeStyle = "rgba(90,60,50,0.3)";
  c.lineWidth = 1.8;
  c.lineCap = "round";
  for (const side of [-1, 1]) {
    const bx = side * ex;
    c.beginPath();
    c.moveTo(bx - side * 6, ey - 14.5);
    c.quadraticCurveTo(bx, ey - 17.5, bx + side * 6, ey - 15.5);
    c.stroke();
  }
  // 腮红
  ell(c, -25, HEAD_CY + 16, 7, 4.2, cfg.blush);
  ell(c, 25, HEAD_CY + 16, 7, 4.2, cfg.blush);
  // 鼻：小点
  ell(c, 0, HEAD_CY + 12, 1.6, 1.2, "rgba(200,140,120,0.7)");
  // 嘴
  c.strokeStyle = "#b0503f";
  c.fillStyle = "#c96a5a";
  c.lineWidth = 2.4;
  c.lineCap = "round";
  const my = HEAD_CY + 22;
  if (mouth === "open") {
    c.beginPath();
    c.ellipse(0, my + 2, 6.5, 5.5, 0, 0, Math.PI * 2);
    c.fill();
    ell(c, 0, my + 4.5, 4, 2.4, "#e88a7a");
  } else if (mouth === "o") {
    c.beginPath();
    c.ellipse(0, my + 1, 3.4, 4.2, 0, 0, Math.PI * 2);
    c.fill();
  } else if (mouth === "flat") {
    c.beginPath();
    c.moveTo(-5, my + 1);
    c.lineTo(5, my + 1);
    c.stroke();
  } else {
    c.beginPath();
    c.arc(0, my - 2, 6, Math.PI * 0.2, Math.PI * 0.8);
    c.stroke();
  }
}

// ── 腿与鞋 ────────────────────────────────────────────────

export interface LegsCfg {
  leg: string; // 腿/袜颜色
  shoe: string; // 鞋颜色
  shoeDark: string;
  style: "mary" | "boot" | "sneaker" | "heel" | "flat";
  sock?: string; // 短袜颜色（有则画袜口）
}

export function drawLegs(c: Ctx, cfg: LegsCfg, hemY: number) {
  // 腿：两条短腿，略外八
  for (const side of [-1, 1]) {
    const x = side * 12;
    c.fillStyle = cfg.leg;
    c.beginPath();
    c.moveTo(x - 6.5, hemY + 4);
    c.lineTo(x + 6.5, hemY + 4);
    c.lineTo(x + 5.5, -14);
    c.lineTo(x - 5.5, -14);
    c.closePath();
    c.fill();
    if (cfg.sock) {
      c.fillStyle = cfg.sock;
      c.fillRect(x - 5.5, -26, 11, 8);
      // 袜口花边
      ell(c, x, -26, 6.5, 2.6, cfg.sock);
    }
    // 鞋
    const sy = -8;
    c.fillStyle = cfg.shoe;
    if (cfg.style === "boot") {
      c.beginPath();
      c.moveTo(x - 7, -30);
      c.lineTo(x + 7, -30);
      c.lineTo(x + 7, -4);
      c.quadraticCurveTo(x + 7, 0, x + 2, 0);
      c.lineTo(x - 6, 0);
      c.quadraticCurveTo(x - 8, 0, x - 8, -4);
      c.closePath();
      c.fill();
      c.fillStyle = cfg.shoeDark;
      c.fillRect(x - 7, -30, 14, 4);
    } else if (cfg.style === "sneaker") {
      c.beginPath();
      c.ellipse(x, sy, 9, 6.5, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#ffffff";
      c.fillRect(x - 9, -3, 18, 3);
    } else if (cfg.style === "heel") {
      c.beginPath();
      c.moveTo(x - 6, -16);
      c.lineTo(x + 6, -16);
      c.quadraticCurveTo(x + 9, -8, x + 8, -2);
      c.lineTo(x - 5, -2);
      c.quadraticCurveTo(x - 7, -8, x - 6, -16);
      c.closePath();
      c.fill();
      c.fillStyle = cfg.shoeDark;
      c.fillRect(x + 4, -2, 3, 4); // 跟
    } else {
      // 玛丽珍 / 平底：圆头 + 横带
      c.beginPath();
      c.ellipse(x, sy, 8.5, 6, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = cfg.shoeDark;
      c.fillRect(x - 8.5, -11, 17, 3);
      ell(c, x, -9.5, 2, 1.6, "#f5d67b"); // 金扣
    }
  }
}

// ── 手臂 ──────────────────────────────────────────────────

export interface ArmsCfg {
  sleeve: string; // 袖颜色
  cuff: string; // 袖口颜色
  sleeveStyle: "puff" | "long" | "short" | "wide";
  skin: string;
  glove?: string; // 手套颜色（有则手臂为手套色）
}

export function drawArm(c: Ctx, cfg: ArmsCfg, side: -1 | 1) {
  const sx = side * 27;
  const sy = SHOULDER_Y + 4;
  const ex = side * 36;
  const ey = -118;
  const hx = side * 37;
  const hy = -94;
  const armCol = cfg.glove ?? cfg.sleeve;
  c.strokeStyle = armCol;
  c.lineCap = "round";
  if (cfg.sleeveStyle === "puff") {
    // 泡泡袖：肩部大圆 + 细臂
    ell(c, sx, sy + 2, 11, 10, cfg.sleeve);
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(sx + side * 4, sy + 8);
    c.lineTo(ex, ey);
    c.stroke();
    ell(c, ex, ey, 6, 5, cfg.cuff);
  } else if (cfg.sleeveStyle === "wide") {
    // 宽袖：三角大袖
    c.fillStyle = cfg.sleeve;
    c.beginPath();
    c.moveTo(sx, sy);
    c.lineTo(sx + side * 20, ey + 6);
    c.lineTo(sx + side * 8, ey + 14);
    c.lineTo(sx - side * 4, sy + 14);
    c.closePath();
    c.fill();
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(sx + side * 6, ey + 8);
    c.lineTo(hx, hy);
    c.stroke();
  } else if (cfg.sleeveStyle === "short") {
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(sx, sy);
    c.lineTo(ex, ey);
    c.stroke();
    ell(c, ex, ey, 6.5, 5.5, cfg.cuff);
    // 露出手臂
    c.strokeStyle = cfg.skin;
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(ex, ey);
    c.lineTo(hx, hy);
    c.stroke();
  } else {
    // 长袖
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(sx, sy);
    c.lineTo(ex, ey);
    c.lineTo(hx, hy);
    c.stroke();
    ell(c, hx, hy, 5.5, 4.5, cfg.cuff);
  }
  // 手
  ell(c, hx, hy + 5, 6, 7, cfg.glove ?? cfg.skin);
}

export function drawArms(c: Ctx, cfg: ArmsCfg) {
  drawArm(c, cfg, -1);
  drawArm(c, cfg, 1);
}

// ── 头发 ──────────────────────────────────────────────────

export interface HairCfg {
  top: string; // 发顶色
  mid: string;
  tip: string; // 发尾色
  length: number; // 后发垂到 y（负值，如 -60）
  width: number; // 后发半宽
  style: "long" | "bob" | "twin" | "hime" | "split";
  ahoge?: boolean; // 呆毛（仅本鲸/龙娘）
}

/** 后发：贴头收窄 → 腰侧外扩 → 发尾波浪外翘（在身体之后画） */
export function hairBack(c: Ctx, cfg: HairCfg) {
  const top = HEAD_CY - 30;
  const bot = cfg.length;
  const w = cfg.width;
  const midY = (HEAD_CY + bot) / 2;
  const g = vgrad(c, top, bot + 20, [
    [0, cfg.top],
    [0.55, cfg.mid],
    [1, cfg.tip],
  ]);
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(2, top - 14);
    // 外侧：贴头 → 脸颊最宽 → 中段略收 → 发尾再扬
    c.bezierCurveTo(w * 0.46, top - 12, w * 0.72, HEAD_CY - 30, w * 0.8, HEAD_CY - 8);
    c.bezierCurveTo(w * 0.9, HEAD_CY + 10, w * 0.96, HEAD_CY + 18, w * 0.94, HEAD_CY + 34);
    c.bezierCurveTo(w * 0.92, midY - 10, w * 0.84, midY + 6, w * 0.82, midY + 18);
    c.bezierCurveTo(w * 0.86, bot - 4, w * 0.9, bot + 2, w * 0.9, bot + 10);
    // 发尾：外翘 + 回卷波浪
    c.quadraticCurveTo(w * 0.78, bot + 24, w * 0.6, bot + 12);
    c.quadraticCurveTo(w * 0.66, bot + 26, w * 0.42, bot + 14);
    c.quadraticCurveTo(w * 0.46, bot + 24, w * 0.24, bot + 10);
    // 内侧回到头顶
    c.quadraticCurveTo(w * 0.3, bot - 8, w * 0.2, midY);
    c.bezierCurveTo(w * 0.16, HEAD_CY + 10, w * 0.12, HEAD_CY - 30, 2, top - 14);
    c.closePath();
    c.fill();
    // 发丝高光（很淡，只在内侧）
    c.strokeStyle = "rgba(255,255,255,0.12)";
    c.lineWidth = 5;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(w * 0.42, HEAD_CY - 20);
    c.bezierCurveTo(w * 0.52, HEAD_CY + 20, w * 0.72, midY - 10, w * 0.62, bot - 8);
    c.stroke();
    c.restore();
  }
}

/** 前发：连成片的刘海 + 脸侧发（在脸之后画） */
export function hairFront(c: Ctx, cfg: HairCfg) {
  const top = HEAD_CY - 34;
  const g = vgrad(c, top, HEAD_CY + 10, [
    [0, cfg.top],
    [1, cfg.mid],
  ]);
  c.fillStyle = g;
  // 头顶盖 + 刘海（一条路径，底边带尖）
  c.beginPath();
  c.moveTo(-HEAD_R - 4, HEAD_CY - 6);
  c.bezierCurveTo(-HEAD_R - 6, top - 4, -20, top - 8, 0, top - 8);
  c.bezierCurveTo(20, top - 8, HEAD_R + 6, top - 4, HEAD_R + 4, HEAD_CY - 6);
  c.lineTo(HEAD_R - 8, HEAD_CY - 18);
  // 刘海尖：右 → 左
  const tips: [number, number][] = [
    [30, -14], [18, -6], [6, -2], [-6, -2], [-18, -6], [-30, -14],
  ];
  for (const [x, dy] of tips) c.lineTo(x, HEAD_CY + dy);
  c.lineTo(-HEAD_R + 8, HEAD_CY - 18);
  c.closePath();
  c.fill();
  // 脸侧发：宽根、尖尾，贴脸垂下
  for (const side of [-1, 1]) {
    const x = side * (HEAD_R - 3);
    const len = cfg.style === "bob" ? 30 : 56;
    c.beginPath();
    c.moveTo(x - side * 9, HEAD_CY - 12);
    c.quadraticCurveTo(x + side * 7, HEAD_CY + len * 0.45, x + side * 3, HEAD_CY + len);
    c.quadraticCurveTo(x - side * 6, HEAD_CY + len * 0.5, x - side * 11, HEAD_CY - 8);
    c.closePath();
    c.fill();
  }
  // 呆毛（仅指定角色）
  if (cfg.ahoge) {
    c.strokeStyle = cfg.mid;
    c.lineWidth = 4;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(0, top - 6);
    c.bezierCurveTo(6, top - 20, 18, top - 22, 20, top - 12);
    c.stroke();
  }
}

/** 双马尾（Grok）：从耳侧起束，先上扬再向外下垂，避免与后发重叠成一片 */
export function twinTails(c: Ctx, cfg: HairCfg) {
  const g = vgrad(c, HEAD_CY - 30, -24, [
    [0, cfg.top],
    [0.5, cfg.mid],
    [1, cfg.tip],
  ]);
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(34, HEAD_CY - 26);
    // 外扬的束身
    c.bezierCurveTo(62, HEAD_CY - 40, 84, HEAD_CY + 6, 78, HEAD_CY + 52);
    c.bezierCurveTo(74, -100, 66, -60, 62, -24);
    // 发尾波浪
    c.quadraticCurveTo(56, -14, 46, -22);
    c.quadraticCurveTo(46, -10, 38, -18);
    // 内侧收紧回起点
    c.bezierCurveTo(48, -54, 46, HEAD_CY + 10, 34, HEAD_CY - 26);
    c.closePath();
    c.fill();
    // 束发带
    c.fillStyle = "#111827";
    ell(c, 40, HEAD_CY - 14, 9, 6, "#111827");
    c.restore();
  }
}

/** 卷发底座：在主体之前画一排半圆，压上 hairBack 后形成波浪发缘（Grok / Claude / 龙娘） */
export function hairCurls(c: Ctx, cfg: HairCfg, r = 15) {
  const w = cfg.width;
  const bot = cfg.length;
  const y0 = HEAD_CY - 4;
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    let i = 0;
    for (let y = y0; y < bot + r; y += r * 1.25, i++) {
      const t = (y - y0) / Math.max(1, bot - y0);
      // 沿外侧轮廓向内收一点，只让一半露在主体外
      const x = w * (0.86 - 0.06 * Math.sin(t * Math.PI));
      const rr = r * (1 - 0.18 * t);
      const col = t > 0.6 ? cfg.tip : cfg.mid;
      c.fillStyle = col;
      c.beginPath();
      c.ellipse(x + (i % 2 ? 2 : -2), y, rr, rr * 0.92, 0, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }
}

// ── 通用变换 ──────────────────────────────────────────────

export function begin(c: Ctx, o: ChibiOpts) {
  c.save();
  c.translate(o.x, o.y);
  c.scale((o.s ?? 1) * (o.flip ?? 1), o.s ?? 1);
  c.globalAlpha *= o.alpha ?? 1;
  c.lineJoin = "round";
  c.lineCap = "round";
}

export function end(c: Ctx) {
  c.restore();
}
