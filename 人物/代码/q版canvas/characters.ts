// Q 版全员 Canvas 形象（阶段一：静态站姿，体型与参照图一致）。
// 参照：人物/q版/*.png 的 idle 帧（见每条的 ref 坐标）+ 人物/提示词/*_q版_绿幕.txt。
// 笨鱼复用已有 人物/代码/笨鱼/benyu.ts，不重复造。

import {
  begin, end, ell, vgrad, star4, crescent, bow, frillHem,
  drawFace, drawLegs, drawArms, hairBack, hairFront, hairCurls, twinTails, HEAD_CY,
  type Ctx, type ChibiOpts, type FaceCfg,
} from "./chibi.ts";
import { whale as drawBenyuWhale } from "../笨鱼/benyu.ts";

export type { Ctx, ChibiOpts };

const SKIN = "#ffe0cc";
const SKIN_D = "#f5c9a8";

// ── 通用躯干/裙摆 ────────────────────────────────────────

function torso(c: Ctx, fill: string) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(-27, -146);
  c.quadraticCurveTo(0, -158, 27, -146);
  c.lineTo(21, -114);
  c.quadraticCurveTo(0, -106, -21, -114);
  c.closePath();
  c.fill();
}

function skirt(c: Ctx, fill: string, hemY: number, halfW: number) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(-21, -118);
  c.lineTo(21, -118);
  c.quadraticCurveTo(halfW, (hemY - 118) / 2 - 118, halfW, hemY);
  c.quadraticCurveTo(0, hemY + 8, -halfW, hemY);
  c.quadraticCurveTo(-halfW, (hemY - 118) / 2 - 118, -21, -118);
  c.closePath();
  c.fill();
}

function neck(c: Ctx) {
  c.fillStyle = SKIN;
  c.fillRect(-7, -168, 14, 16);
}

// ── 本鲸 whale ────────────────────────────────────────────
// 参照 q版/whale.png idle_0 [10,358,84,90]：深蓝长发+白女仆头饰+鲸鳍耳+蓝白女仆裙+鲸尾。

function drawWhaleTail(c: Ctx) {
  const g = vgrad(c, -90, -10, [[0, "#16265e"], [1, "#2f5bb8"]]);
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(14, -84);
  c.bezierCurveTo(42, -88, 56, -74, 54, -56);
  c.bezierCurveTo(68, -64, 82, -68, 92, -62);
  c.bezierCurveTo(88, -48, 76, -40, 62, -38);
  c.bezierCurveTo(48, -36, 36, -46, 30, -60);
  c.bezierCurveTo(24, -70, 18, -78, 14, -84);
  c.closePath();
  c.fill();
}

export function drawWhale(c: Ctx, o: ChibiOpts) {
  begin(c, o);
  const hair: FaceCfg = { skin: SKIN, eyeL: "#2f7fe0", eyeR: "#2f7fe0", lash: "#1e3a5f", blush: "rgba(244,114,182,0.45)" };
  const hc = { top: "#16265e", mid: "#24418f", tip: "#4a72c8", length: -18, width: 74, style: "long" as const, ahoge: true };
  drawWhaleTail(c);
  hairBack(c, hc);
  drawLegs(c, { leg: "#f8fafc", shoe: "#1e3a8a", shoeDark: "#172554", style: "mary", sock: "#ffffff" }, -62);
  skirt(c, "#1e3a8a", -64, 52);
  frillHem(c, -62, 52, "#f8fafc");
  // 白围裙 + 小鲸刺绣
  c.fillStyle = "#f8fafc";
  c.beginPath();
  c.moveTo(-16, -114);
  c.lineTo(16, -114);
  c.lineTo(22, -70);
  c.quadraticCurveTo(0, -62, -22, -70);
  c.closePath();
  c.fill();
  ell(c, 0, -88, 6, 4.5, "#3b82f6");
  ell(c, 5, -92, 3.5, 2.6, "#3b82f6");
  torso(c, "#1e3a8a");
  c.fillStyle = "#f8fafc";
  c.beginPath();
  c.moveTo(-12, -150); c.lineTo(12, -150); c.lineTo(8, -136); c.lineTo(-8, -136); c.closePath(); c.fill();
  bow(c, 0, -140, 9, 6, "#1e3a8a", "#172554");
  drawArms(c, { sleeve: "#1e3a8a", cuff: "#f8fafc", sleeveStyle: "puff", skin: SKIN });
  neck(c);
  drawFace(c, hair, o);
  hairFront(c, hc);
  // 女仆头纱：横跨发顶的白荷叶边带（画在头发之上，保证看得见）
  c.strokeStyle = "#f8fafc";
  c.lineWidth = 12;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-42, -214);
  c.quadraticCurveTo(0, -252, 42, -214);
  c.stroke();
  for (let i = 0; i <= 11; i++) {
    const t = i / 11;
    const bx = -42 + t * 84;
    const by = -213 - Math.sin(t * Math.PI) * 27;
    ell(c, bx, by, 4.8, 3.8, "#f8fafc");
  }
  // 鲸鳍耳：横向张开的鳍，深蓝外缘 + 白色内鳍
  for (const side of [-1, 1]) {
    c.fillStyle = "#1e3a8a";
    c.beginPath();
    c.moveTo(side * 42, -208);
    c.quadraticCurveTo(side * 66, -212, side * 74, -198);
    c.quadraticCurveTo(side * 66, -188, side * 44, -192);
    c.closePath();
    c.fill();
    c.fillStyle = "#7ea6e0";
    c.beginPath();
    c.moveTo(side * 47, -204);
    c.quadraticCurveTo(side * 63, -206, side * 66, -197);
    c.quadraticCurveTo(side * 58, -193, side * 47, -195);
    c.closePath();
    c.fill();
  }
  end(c);
}

// ── 小克 claude ───────────────────────────────────────────
// 参照 q版/claude.png idle_0 [10,250,92,92]：橘色长发+花饰+奶油/棕色洋装。

export function drawClaude(c: Ctx, o: ChibiOpts) {
  begin(c, o);
  const face: FaceCfg = { skin: SKIN, eyeL: "#d97706", eyeR: "#d97706", lash: "#7c2d12", blush: "rgba(251,146,60,0.5)" };
  const hc = { top: "#c2410c", mid: "#f97316", tip: "#fdba74", length: -22, width: 76, style: "long" as const };
  hairCurls(c, hc, 13);
  hairBack(c, hc);
  drawLegs(c, { leg: "#fff7ed", shoe: "#78350f", shoeDark: "#451a03", style: "mary", sock: "#fff7ed" }, -56);
  skirt(c, "#fef3c7", -58, 56);
  frillHem(c, -56, 56, "#fff7ed");
  // 棕色外裙片（外侧弧线）
  c.fillStyle = "#5b2c14";
  for (const side of [-1, 1]) {
    c.beginPath();
    c.moveTo(side * 6, -116);
    c.lineTo(side * 34, -116);
    c.quadraticCurveTo(side * 44, -90, side * 48, -62);
    c.lineTo(side * 20, -62);
    c.quadraticCurveTo(side * 12, -90, side * 6, -116);
    c.closePath();
    c.fill();
  }
  bow(c, -34, -78, 8, 6, "#f97316", "#c2410c");
  bow(c, 34, -78, 8, 6, "#f97316", "#c2410c");
  torso(c, "#fef3c7");
  c.fillStyle = "#5b2c14";
  c.beginPath();
  c.moveTo(-14, -148); c.lineTo(14, -148); c.lineTo(11, -118); c.lineTo(-11, -118); c.closePath(); c.fill();
  bow(c, 0, -142, 8, 5, "#f97316", "#c2410c");
  drawArms(c, { sleeve: "#fef3c7", cuff: "#ffffff", sleeveStyle: "puff", skin: SKIN });
  neck(c);
  drawFace(c, face, o);
  hairFront(c, hc);
  // 侧花 + 黑缎带
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ell(c, 36 + Math.cos(a) * 7, -230 + Math.sin(a) * 7, 5, 3.4, "#fb923c");
  }
  ell(c, 36, -230, 4, 4, "#fde68a");
  bow(c, 44, -216, 7, 5, "#1f2937", "#111827");
  end(c);
}

// ── 龙娘 gpt ──────────────────────────────────────────────
// 参照 q版/gpt.png bow_0 [10,16,138,178]：白发+龙角+白龙翼+白长裙+龙尾。

function drawDragonWing(c: Ctx, side: -1 | 1) {
  c.fillStyle = "#f1f5f9";
  c.strokeStyle = "#cbd5e1";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(side * 18, -148);
  c.bezierCurveTo(side * 58, -162, side * 82, -142, side * 78, -112);
  c.bezierCurveTo(side * 66, -120, side * 60, -116, side * 54, -100);
  c.bezierCurveTo(side * 44, -110, side * 36, -108, side * 30, -96);
  c.bezierCurveTo(side * 24, -114, side * 16, -132, side * 18, -148);
  c.closePath();
  c.fill();
  c.stroke();
}

function drawDragonTail(c: Ctx) {
  c.fillStyle = "#e2e8f0";
  c.strokeStyle = "#cbd5e1";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(16, -72);
  c.bezierCurveTo(44, -66, 56, -44, 50, -22);
  c.bezierCurveTo(46, -8, 32, -4, 22, -10);
  c.bezierCurveTo(30, -16, 34, -26, 30, -38);
  c.bezierCurveTo(26, -50, 18, -60, 16, -72);
  c.closePath();
  c.fill();
  c.stroke();
  // 鳞纹
  c.strokeStyle = "#cbd5e1";
  c.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.arc(38 - i * 4, -52 + i * 12, 6, 0.4, 2.4);
    c.stroke();
  }
}

export function drawGpt(c: Ctx, o: ChibiOpts) {
  begin(c, o);
  const face: FaceCfg = { skin: SKIN, eyeL: "#8b5cf6", eyeR: "#8b5cf6", lash: "#4c1d95", blush: "rgba(196,181,253,0.55)" };
  const hc = { top: "#cbd5e1", mid: "#e2e8f0", tip: "#f8fafc", length: -8, width: 84, style: "long" as const, ahoge: true };
  drawDragonWing(c, -1);
  drawDragonWing(c, 1);
  hairCurls(c, hc, 13);
  hairBack(c, hc);
  drawLegs(c, { leg: SKIN, shoe: "#f8fafc", shoeDark: "#cbd5e1", style: "mary" }, -28);
  drawDragonTail(c);
  skirt(c, "#f8fafc", -28, 48);
  // 淡紫内衬 + 金线
  c.fillStyle = "#ddd6fe";
  c.beginPath();
  c.moveTo(-10, -30); c.lineTo(10, -30); c.lineTo(16, -44); c.lineTo(-16, -44); c.closePath(); c.fill();
  c.strokeStyle = "#d4af37";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-14, -60); c.lineTo(14, -60);
  c.moveTo(-10, -84); c.lineTo(10, -84);
  c.stroke();
  torso(c, "#f8fafc");
  // 单肩斜领
  c.fillStyle = SKIN;
  c.beginPath();
  c.moveTo(-20, -148); c.lineTo(4, -140); c.lineTo(2, -128); c.lineTo(-16, -134); c.closePath(); c.fill();
  drawArms(c, { sleeve: "#f8fafc", cuff: "#ddd6fe", sleeveStyle: "wide", skin: SKIN });
  neck(c);
  drawFace(c, face, o);
  hairFront(c, hc);
  // 龙角：向外弯
  for (const side of [-1, 1]) {
    c.fillStyle = "#f8fafc";
    c.strokeStyle = "#cbd5e1";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(side * 18, -240);
    c.quadraticCurveTo(side * 34, -254, side * 32, -268);
    c.quadraticCurveTo(side * 22, -256, side * 10, -242);
    c.closePath();
    c.fill();
    c.stroke();
  }
  end(c);
}

// ── 哈吉米 gemini ─────────────────────────────────────────
// 参照 q版/gemini.png idle_0 [906,130,94,86]：蓝紫分色长发+异色瞳+星饰+白蓝装。
// 猫耳猫尾按提示词/立绘补画（Q版帧里被头发遮住）。

function drawCatTail(c: Ctx) {
  const g = vgrad(c, -80, -10, [[0, "#7dd3fc"], [1, "#c4b5fd"]]);
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(14, -78);
  c.bezierCurveTo(44, -76, 56, -56, 50, -34);
  c.bezierCurveTo(46, -18, 34, -12, 26, -18);
  c.bezierCurveTo(34, -26, 36, -40, 30, -52);
  c.bezierCurveTo(24, -62, 16, -68, 14, -78);
  c.closePath();
  c.fill();
  ell(c, 30, -16, 7, 6, "#f8fafc");
}

export function drawGemini(c: Ctx, o: ChibiOpts) {
  begin(c, o);
  const face: FaceCfg = { skin: SKIN, eyeL: "#38bdf8", eyeR: "#a78bfa", lash: "#312e81", blush: "rgba(196,181,253,0.55)" };
  drawCatTail(c);
  // 分色后发：左右两半
  const top = HEAD_CY - 30;
  const bot = -14;
  for (const [side, col] of [[-1, "#7dd3fc"], [1, "#c4b5fd"]] as [number, string][]) {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(side * 2, top + 4);
    c.bezierCurveTo(side * 34, top - 8, side * 56, HEAD_CY - 10, side * 52, HEAD_CY + 26);
    c.bezierCurveTo(side * 58, (HEAD_CY + bot) / 2, side * 46, (HEAD_CY + bot) / 2 + 10, side * 34, bot + 14);
    c.lineTo(side * 2, bot + 16);
    c.closePath();
    c.fill();
  }
  drawLegs(c, { leg: "#f1f5f9", shoe: "#334155", shoeDark: "#1e293b", style: "sneaker" }, -58);
  skirt(c, "#f8fafc", -60, 46);
  c.fillStyle = "#3b82f6";
  c.beginPath();
  c.moveTo(-8, -118); c.lineTo(8, -118); c.lineTo(14, -64); c.lineTo(-14, -64); c.closePath(); c.fill();
  torso(c, "#f8fafc");
  star4(c, 0, -132, 7, "#fbbf24");
  drawArms(c, { sleeve: "#f8fafc", cuff: "#3b82f6", sleeveStyle: "long", skin: SKIN });
  neck(c);
  drawFace(c, face, o);
  // 前发：左蓝右紫
  const hcL = { top: "#7dd3fc", mid: "#bae6fd", tip: "#7dd3fc", length: -14, width: 56, style: "long" as const };
  const hcR = { top: "#c4b5fd", mid: "#ddd6fe", tip: "#c4b5fd", length: -14, width: 56, style: "long" as const };
  c.save();
  c.beginPath(); c.rect(-60, -260, 60, 130); c.clip();
  hairFront(c, hcL);
  c.restore();
  c.save();
  c.beginPath(); c.rect(0, -260, 60, 130); c.clip();
  hairFront(c, hcR);
  c.restore();
  // 猫耳（短而宽）
  for (const [side, col] of [[-1, "#7dd3fc"], [1, "#c4b5fd"]] as [number, string][]) {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(side * 14, -240);
    c.lineTo(side * 28, -258);
    c.lineTo(side * 34, -236);
    c.closePath();
    c.fill();
    c.fillStyle = "#f8fafc";
    c.beginPath();
    c.moveTo(side * 20, -240);
    c.lineTo(side * 27, -250);
    c.lineTo(side * 30, -238);
    c.closePath();
    c.fill();
  }
  // 星发饰
  star4(c, -30, -226, 6, "#fbbf24");
  star4(c, 30, -226, 6, "#fbbf24");
  end(c);
}

// ── Kimi ──────────────────────────────────────────────────
// 参照 q版/kimi.png idle_0 [10,238,57,86]：深蓝长发+蓝缎带月牙+白蓝裙+蓝靴。

export function drawKimi(c: Ctx, o: ChibiOpts) {
  begin(c, o);
  const face: FaceCfg = { skin: SKIN, eyeL: "#2563eb", eyeR: "#2563eb", lash: "#172554", blush: "rgba(147,197,253,0.5)" };
  const hc = { top: "#172554", mid: "#1e3a5f", tip: "#3b82f6", length: -6, width: 78, style: "long" as const };
  hairBack(c, hc);
  drawLegs(c, { leg: SKIN, shoe: "#1e3a8a", shoeDark: "#172554", style: "boot" }, -58);
  skirt(c, "#dbeafe", -60, 48);
  frillHem(c, -58, 48, "#eff6ff");
  c.fillStyle = "#1e3a8a";
  for (const side of [-1, 1]) {
    c.beginPath();
    c.moveTo(side * 4, -116); c.lineTo(side * 30, -116);
    c.quadraticCurveTo(side * 38, -90, side * 42, -64);
    c.lineTo(side * 16, -64);
    c.quadraticCurveTo(side * 8, -90, side * 4, -116);
    c.closePath(); c.fill();
  }
  torso(c, "#f8fafc");
  // 深蓝披肩
  c.fillStyle = "#1e3a8a";
  c.beginPath();
  c.moveTo(-27, -146); c.lineTo(27, -146); c.lineTo(20, -122); c.lineTo(-20, -122); c.closePath(); c.fill();
  // 蓝腰带
  c.fillStyle = "#1d4ed8";
  c.fillRect(-20, -118, 40, 7);
  ell(c, 0, -114, 4, 3, "#fbbf24");
  drawArms(c, { sleeve: "#f8fafc", cuff: "#1e3a8a", sleeveStyle: "long", skin: SKIN });
  neck(c);
  drawFace(c, face, o);
  hairFront(c, hc);
  // 蓝缎带 + 金月牙
  bow(c, -40, -222, 8, 6, "#2563eb", "#1e3a8a");
  crescent(c, -30, -232, 7, "#fbbf24");
  end(c);
}

// ── 千问 qwen ─────────────────────────────────────────────
// 参照 q版/qwen.png idle_0 [10,238,51,86]：浅紫蓝长发+小贝雷帽+白裙+深蓝外袍。

export function drawQwen(c: Ctx, o: ChibiOpts) {
  begin(c, o);
  const face: FaceCfg = { skin: SKIN, eyeL: "#6d7fb8", eyeR: "#6d7fb8", lash: "#3b3a6b", blush: "rgba(196,181,253,0.5)" };
  // 参照帧：蓝紫色长发、头顶白色发带、深紫披风 + 白色围裙长裙
  const hc = { top: "#5b62b8", mid: "#7c83d0", tip: "#a5abe4", length: -16, width: 74, style: "long" as const };
  // 深紫兜帽外缘（参照帧：头后一圈兜帽，前缘露出蓝紫长发）
  c.fillStyle = "#3f3d7a";
  c.beginPath();
  c.arc(0, -216, 62, Math.PI * 0.62, Math.PI * 2.38);
  c.closePath();
  c.fill();
  c.strokeStyle = "#e8e6ff";
  c.lineWidth = 4;
  c.lineCap = "round";
  c.beginPath();
  c.arc(0, -216, 60, Math.PI * 0.66, Math.PI * 2.34);
  c.stroke();
  hairBack(c, hc);
  drawLegs(c, { leg: SKIN, shoe: "#4c4a8a", shoeDark: "#33325f", style: "mary" }, -28);
  skirt(c, "#f8fafc", -28, 54);
  // 深紫外袍两片（敞开的披风）
  c.fillStyle = "#3f3d7a";
  for (const side of [-1, 1]) {
    c.beginPath();
    c.moveTo(side * 10, -148);
    c.lineTo(side * 40, -146);
    c.quadraticCurveTo(side * 52, -100, side * 50, -40);
    c.lineTo(side * 26, -36);
    c.quadraticCurveTo(side * 28, -96, side * 10, -148);
    c.closePath();
    c.fill();
  }
  // 披风金线滚边
  c.strokeStyle = "rgba(212,175,55,0.6)";
  c.lineWidth = 2;
  for (const side of [-1, 1]) {
    c.beginPath();
    c.moveTo(side * 14, -142);
    c.quadraticCurveTo(side * 30, -100, side * 30, -44);
    c.stroke();
  }
  torso(c, "#f8fafc");
  // 胸前白纱层
  c.fillStyle = "rgba(255,255,255,0.75)";
  c.beginPath();
  c.moveTo(-16, -146); c.lineTo(16, -146); c.lineTo(20, -112); c.lineTo(-20, -112); c.closePath(); c.fill();
  bow(c, 0, -146, 6.5, 4.5, "#5b62b8", "#3f3d7a");
  drawArms(c, { sleeve: "#3f3d7a", cuff: "#f8fafc", sleeveStyle: "long", skin: SKIN });
  neck(c);
  drawFace(c, face, o);
  hairFront(c, hc);
  // 头顶银白发带（露在兜帽前缘）
  c.save();
  c.translate(-6, -232);
  c.rotate(-0.14);
  c.fillStyle = "#f8fafc";
  c.beginPath();
  c.roundRect?.(-20, -4, 40, 8, 4);
  if (!c.roundRect) c.rect(-20, -4, 40, 8);
  c.fill();
  c.restore();
  end(c);
}

// ── 狐狸 zai ──────────────────────────────────────────────
// 参照 q版/zai.png idle_0 [682,238,94,86]：黑长发+白蕾丝头饰+黑白女仆裙。
// 狐耳狐尾按提示词/立绘补画（Q版帧里被头发遮住）。

function drawFoxTail(c: Ctx) {
  c.fillStyle = "#1f2937";
  c.beginPath();
  c.moveTo(-14, -80);
  c.bezierCurveTo(-46, -78, -58, -56, -52, -32);
  c.bezierCurveTo(-48, -16, -36, -10, -28, -16);
  c.bezierCurveTo(-36, -26, -38, -42, -32, -56);
  c.bezierCurveTo(-26, -66, -18, -72, -14, -80);
  c.closePath();
  c.fill();
  ell(c, -34, -14, 8, 7, "#f8fafc");
}

export function drawZai(c: Ctx, o: ChibiOpts) {
  begin(c, o);
  const face: FaceCfg = { skin: SKIN, eyeL: "#3b82f6", eyeR: "#3b82f6", lash: "#111827", blush: "rgba(148,163,184,0.5)" };
  const hc = { top: "#111827", mid: "#1f2937", tip: "#4b5563", length: -8, width: 84, style: "hime" as const };
  drawFoxTail(c);
  // 头后白蕾丝软帽（bonnet）：大圆 + 外圈扇贝荷叶边，位于头发之后、脸之前
  // 拱冠里的深色纱帘（发色更深一档）
  c.fillStyle = "#0b1220";
  c.beginPath();
  c.arc(0, -212, 60, Math.PI * 0.58, Math.PI * 2.42);
  c.closePath();
  c.fill();
  // 白色蕾丝外缘：厚弧 + 扇贝
  c.strokeStyle = "#f8fafc";
  c.lineWidth = 7;
  c.lineCap = "round";
  c.beginPath();
  c.arc(0, -212, 63, Math.PI * 0.58, Math.PI * 2.42);
  c.stroke();
  for (let i = 0; i <= 17; i++) {
    const a = Math.PI * (0.58 + (i / 17) * 1.84);
    ell(c, Math.cos(a) * 68, -212 + Math.sin(a) * 68, 6, 4.8, "#f8fafc");
  }
  // 两侧垂下的蕾丝边（贴着脸侧发）
  for (const side of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      ell(c, side * (58 - j * 3), -168 + j * 17, 5.2, 6.4, "#f8fafc");
    }
  }
  hairBack(c, hc);
  drawLegs(c, { leg: "#f8fafc", shoe: "#111827", shoeDark: "#030712", style: "mary", sock: "#ffffff" }, -60);
  skirt(c, "#111827", -62, 50);
  frillHem(c, -60, 50, "#f8fafc");
  // 白围裙前片
  c.fillStyle = "#f8fafc";
  c.beginPath();
  c.moveTo(-13, -116); c.lineTo(13, -116); c.lineTo(18, -68); c.lineTo(-18, -68); c.closePath(); c.fill();
  torso(c, "#111827");
  c.fillStyle = "#f8fafc";
  c.beginPath();
  c.moveTo(-11, -150); c.lineTo(11, -150); c.lineTo(8, -137); c.lineTo(-8, -137); c.closePath(); c.fill();
  bow(c, 0, -141, 8, 5, "#111827", "#030712");
  drawArms(c, { sleeve: "#111827", cuff: "#f8fafc", sleeveStyle: "long", skin: SKIN });
  neck(c);
  drawFace(c, face, o);
  hairFront(c, hc);
  // 狐耳（从发间探出，短而宽、向外倾）
  for (const side of [-1, 1]) {
    c.fillStyle = "#111827";
    c.beginPath();
    c.moveTo(side * 16, -242);
    c.lineTo(side * 34, -256);
    c.lineTo(side * 36, -238);
    c.closePath();
    c.fill();
    c.fillStyle = "#f8fafc";
    c.beginPath();
    c.moveTo(side * 22, -242);
    c.lineTo(side * 32, -250);
    c.lineTo(side * 33, -240);
    c.closePath();
    c.fill();
  }
  end(c);
}

// ── 豆包 doubao ───────────────────────────────────────────
// 参照 q版/doubao.png idle_0 [10,238,41,86]：棕色短发+黑T恤黑裤+白鞋（休闲）。

export function drawDoubao(c: Ctx, o: ChibiOpts) {
  begin(c, o);
  const face: FaceCfg = { skin: SKIN, eyeL: "#92400e", eyeR: "#92400e", lash: "#451a03", blush: "rgba(251,191,36,0.4)" };
  const hc = { top: "#5b3a1e", mid: "#7c4a2d", tip: "#a16207", length: -140, width: 64, style: "bob" as const };
  hairBack(c, hc);
  drawLegs(c, { leg: "#111827", shoe: "#f8fafc", shoeDark: "#cbd5e1", style: "sneaker" }, -72);
  // 黑T恤（下摆到大腿）
  torso(c, "#111827");
  c.fillStyle = "#111827";
  c.beginPath();
  c.moveTo(-21, -118); c.lineTo(21, -118); c.lineTo(24, -70); c.lineTo(-24, -70); c.closePath(); c.fill();
  drawArms(c, { sleeve: "#111827", cuff: "#111827", sleeveStyle: "short", skin: SKIN });
  neck(c);
  drawFace(c, face, o);
  hairFront(c, hc);
  end(c);
}

// ── Grok ──────────────────────────────────────────────────
// 参照 q版/grok.png（单图 941×1672）：金色双马尾+黑蝠翼缎带+金月冠+尖耳+黑哥特裙。

export function drawGrok(c: Ctx, o: ChibiOpts) {
  begin(c, o);
  const face: FaceCfg = { skin: SKIN, eyeL: "#2563eb", eyeR: "#2563eb", lash: "#1e3a8a", blush: "rgba(244,114,182,0.45)" };
  const hc = { top: "#c8952b", mid: "#e8c25a", tip: "#f7e4a8", length: -30, width: 72, style: "twin" as const };
  hairCurls(c, hc, 16);
  hairBack(c, hc);
  twinTails(c, hc);
  drawLegs(c, { leg: "#1f2937", shoe: "#111827", shoeDark: "#030712", style: "mary" }, -58);
  skirt(c, "#111827", -60, 52);
  // 酒红内衬 + 金边
  c.fillStyle = "#7f1d1d";
  c.beginPath();
  c.moveTo(-16, -62); c.lineTo(16, -62); c.lineTo(24, -76); c.lineTo(-24, -76); c.closePath(); c.fill();
  c.strokeStyle = "#d4af37";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-40, -64); c.lineTo(40, -64);
  c.stroke();
  torso(c, "#111827");
  // 白褶边领 + 红宝石
  c.fillStyle = "#f8fafc";
  c.beginPath();
  c.moveTo(-12, -150); c.lineTo(12, -150); c.lineTo(9, -138); c.lineTo(-9, -138); c.closePath(); c.fill();
  ell(c, 0, -140, 4, 5, "#dc2626");
  // 金扣
  for (let i = 0; i < 3; i++) ell(c, 0, -128 + i * 7, 1.8, 1.8, "#d4af37");
  drawArms(c, { sleeve: "#111827", cuff: "#f8fafc", sleeveStyle: "puff", skin: SKIN, glove: "#111827" });
  neck(c);
  // 尖耳
  for (const side of [-1, 1]) {
    c.fillStyle = SKIN;
    c.beginPath();
    c.moveTo(side * 40, -212);
    c.lineTo(side * 56, -204);
    c.lineTo(side * 40, -196);
    c.closePath();
    c.fill();
  }
  drawFace(c, face, o);
  hairFront(c, hc);
  // 马尾黑蝠翼缎带（外侧张开的三尖蝠翼 + 束结）
  for (const side of [-1, 1]) {
    const x = side * 32;
    c.fillStyle = "#111827";
    c.beginPath();
    c.moveTo(x, -228);
    c.lineTo(x + side * 34, -246);
    c.lineTo(x + side * 26, -228);
    c.lineTo(x + side * 36, -216);
    c.lineTo(x + side * 22, -216);
    c.lineTo(x + side * 30, -202);
    c.lineTo(x + side * 6, -216);
    c.closePath();
    c.fill();
    ell(c, x + side * 8, -220, 8, 7, "#111827");
    ell(c, x + side * 8, -220, 4.5, 4, "#dc2626");
  }
  // 金月冠
  crescent(c, 0, -256, 12, "#d4af37");
  for (const dx of [-14, -7, 7, 14]) {
    c.fillStyle = "#d4af37";
    c.beginPath();
    c.moveTo(dx - 3, -250);
    c.lineTo(dx, -262);
    c.lineTo(dx + 3, -250);
    c.closePath();
    c.fill();
  }
  end(c);
}

// ── 笨鱼 benyu（复用已有代码）─────────────────────────────

export function drawBenyu(c: Ctx, o: ChibiOpts) {
  // benyu 原函数以身体中心为原点；这里把"身体中心"放到 Q 版躯干中段的高度
  // （脚底上方约 86px），并依据躯干宽度自动求缩放，避免体型和他人不一致。
  const s = o.s ?? 1;
  const k = s * 0.7; // 小鲸身宽 200 → 约 140，在 Q 版人物里视觉占比接近参考图
  drawBenyuWhale(c, {
    x: o.x,
    y: o.y - 80 * s,
    s: k,
    flip: o.flip ?? 1,
    mood: "neutral",
    bowl: 1,
    blink: o.blink ?? 0,
    alpha: o.alpha ?? 1,
  });
}

// ── 注册表 ────────────────────────────────────────────────

export interface CastEntry {
  id: string;
  name: string;
  alias: string;
  refKind: "sheet" | "image";
  sheet?: string; // 相对仓库根的路径
  frame?: [number, number, number, number]; // sheet 内 [x,y,w,h]
  image?: string;
  mouth: "smile" | "open" | "flat" | "o";
  draw: (c: Ctx, o: ChibiOpts) => void;
}

export const CAST: CastEntry[] = [
  { id: "whale", name: "本鲸", alias: "鲸鱼娘 · DeepSeek", refKind: "sheet", sheet: "人物/q版/whale.png", frame: [10, 358, 84, 90], mouth: "smile", draw: drawWhale },
  { id: "claude", name: "小克", alias: "Claude", refKind: "sheet", sheet: "人物/q版/claude.png", frame: [10, 250, 92, 92], mouth: "open", draw: drawClaude },
  { id: "gpt", name: "龙娘", alias: "GPT", refKind: "sheet", sheet: "人物/q版/gpt.png", frame: [10, 16, 138, 178], mouth: "smile", draw: drawGpt },
  { id: "gemini", name: "哈吉米", alias: "Gemini", refKind: "sheet", sheet: "人物/q版/gemini.png", frame: [906, 130, 94, 86], mouth: "smile", draw: drawGemini },
  { id: "kimi", name: "Kimi", alias: "月之暗面", refKind: "sheet", sheet: "人物/q版/kimi.png", frame: [10, 238, 57, 86], mouth: "smile", draw: drawKimi },
  { id: "qwen", name: "千问", alias: "Qwen", refKind: "sheet", sheet: "人物/q版/qwen.png", frame: [10, 238, 51, 86], mouth: "smile", draw: drawQwen },
  { id: "zai", name: "狐狸", alias: "智谱 GLM", refKind: "sheet", sheet: "人物/q版/zai.png", frame: [682, 238, 94, 86], mouth: "smile", draw: drawZai },
  { id: "doubao", name: "豆包", alias: "Seed", refKind: "sheet", sheet: "人物/q版/doubao.png", frame: [10, 238, 41, 86], mouth: "smile", draw: drawDoubao },
  { id: "grok", name: "Grok", alias: "哥特少女", refKind: "image", image: "人物/q版/grok.png", mouth: "smile", draw: drawGrok },
  { id: "benyu", name: "笨鱼", alias: "原创鲸鱼", refKind: "image", image: "人物/q版/笨鱼.png", mouth: "smile", draw: drawBenyu },
];

export function drawCharacter(id: string, c: Ctx, o: ChibiOpts) {
  const e = CAST.find((x) => x.id === id);
  if (!e) throw new Error(`unknown character: ${id}`);
  e.draw(c, { mouth: e.mouth, ...o });
}
