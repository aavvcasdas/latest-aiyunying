// Adapted from the supplied 人物/代码/笨鱼/benyu.ts. See SOURCES.md.
// The original drawing is extended with a keyline and a vocal channel.

export type Ctx = CanvasRenderingContext2D;

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const BLUE = "#4d6bfe"; // 小鲸的蓝：灰白世界里唯一的饱和色
export const BLUE_D = "#2c3fc4";
export const BLUE_L = "#8ea2ff";
export const BELLY = "#e4e9ff";

export function bowl(c: Ctx, x: number, y: number, s: number, fill = 0.85, rot = 0, glow = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(s, s);
  if (glow > 0) {
    c.shadowColor = "#ffe9a8";
    c.shadowBlur = 30 * glow;
  }
  // 饭
  if (fill > 0) {
    c.fillStyle = glow > 0 ? "#fff6d8" : "#f6f7fb";
    c.beginPath();
    c.ellipse(0, -2, 26, 9 + 16 * fill, 0, Math.PI, 0);
    c.fill();
    const r = rng(5);
    c.fillStyle = "#cfd4e6";
    for (let i = 0; i < 12; i++) {
      c.fillRect(-18 + r() * 36, -4 - r() * 18 * fill, 3, 1.5);
    }
  }
  c.shadowBlur = 0;
  // 碗身
  c.fillStyle = BLUE;
  c.beginPath();
  c.moveTo(-30, -4);
  c.quadraticCurveTo(-28, 28, 0, 30);
  c.quadraticCurveTo(28, 28, 30, -4);
  c.closePath();
  c.fill();
  c.fillStyle = "rgba(255,255,255,0.28)";
  c.beginPath();
  c.moveTo(-22, 4);
  c.quadraticCurveTo(-20, 18, -8, 22);
  c.quadraticCurveTo(-18, 14, -22, 4);
  c.fill();
  c.fillStyle = BLUE_D;
  c.beginPath();
  c.ellipse(0, -4, 31, 6, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#a9b6ff";
  c.fillRect(-12, 30, 24, 3);
  c.restore();
}

// ───────────── 小鲸 ─────────────
export type Mood = "neutral" | "sad" | "smile" | "shock" | "grit" | "sleep" | "cry" | "flat";
export interface WhaleOpts {
  x: number;
  y: number;
  s?: number;
  rot?: number;
  flip?: number; // 1 = 朝左（默认），-1 朝右
  mood?: Mood;
  tail?: number;
  bowl?: number; // 0 无，1 抱在前面
  bowlFill?: number;
  bowlRot?: number;
  bowlGlow?: number;
  blink?: number; // 0..1 眨眼
  tint?: string | null; // 整体染色（用于「热忱」「自卑」分身）
  tintBelly?: string | null;
  alpha?: number;
  silhouette?: string | null;
  rim?: string;
  open?: number;
}

function bodyPath(c: Ctx) {
  c.beginPath();
  c.moveTo(-100, 6);
  c.bezierCurveTo(-102, -46, -56, -66, 0, -62);
  c.bezierCurveTo(50, -59, 85, -42, 99, -14);
  c.bezierCurveTo(84, 30, 32, 62, -30, 58);
  c.bezierCurveTo(-76, 54, -99, 36, -100, 6);
  c.closePath();
}

export function whale(c: Ctx, o: WhaleOpts) {
  const s = o.s ?? 1;
  const mood = o.mood ?? "neutral";
  const tail = o.tail ?? 0;
  c.save();
  c.translate(o.x, o.y);
  c.rotate(o.rot ?? 0);
  c.scale(s * (o.flip ?? 1), s);
  c.globalAlpha *= o.alpha ?? 1;
  const sil = o.silhouette;
  const bellyC = sil || o.tintBelly || BELLY;
  c.lineJoin = "round";
  c.lineCap = "round";

  // 尾巴
  c.save();
  c.translate(92, -6);
  c.rotate(Math.sin(tail) * 0.22 - 0.1);
  c.translate(-92, 6);
  c.fillStyle = sil || (o.tint ? o.tint : BLUE_D);
  c.beginPath();
  c.moveTo(84, -24);
  c.bezierCurveTo(112, -28, 120, -50, 112, -74);
  c.bezierCurveTo(96, -72, 88, -88, 90, -102);
  c.bezierCurveTo(104, -94, 112, -88, 119, -86);
  c.bezierCurveTo(124, -94, 136, -102, 148, -100);
  c.bezierCurveTo(142, -82, 136, -64, 130, -48);
  c.bezierCurveTo(126, -20, 106, 2, 86, 12);
  c.closePath();
  if (o.rim) {
    c.strokeStyle = o.rim;
    c.lineWidth = 9;
    c.stroke();
  }
  c.fill();
  c.restore();

  // 身体
  c.save();
  bodyPath(c);
  if (o.rim) {
    c.strokeStyle = o.rim;
    c.lineWidth = 9;
    c.stroke();
  }
  if (sil) c.fillStyle = sil;
  else {
    const g = c.createLinearGradient(0, -62, 0, 60);
    g.addColorStop(0, o.tint ? o.tint : BLUE_L);
    g.addColorStop(0.45, o.tint ? o.tint : BLUE);
    g.addColorStop(1, o.tint ? o.tint : BLUE_D);
    c.fillStyle = g;
  }
  c.fill();
  c.clip();
  // 肚皮
  c.fillStyle = bellyC;
  c.beginPath();
  c.ellipse(-12, 66, 118, 40, -0.06, 0, Math.PI * 2);
  c.fill();
  if (!sil) {
    c.strokeStyle = "rgba(60,80,200,0.22)";
    c.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(-70 + i * 10, 32 + i * 5);
      c.quadraticCurveTo(-20, 38 + i * 6, 40 - i * 14, 40 + i * 4);
      c.stroke();
    }
  }
  c.restore();

  if (!sil) {
    // 脸
    c.fillStyle = "rgba(255,255,255,.42)";
    c.beginPath();
    c.ellipse(-30, -48, 17, 4, -0.23, 0, Math.PI * 2);
    c.ellipse(-3, -51, 5, 3, 0, 0, Math.PI * 2);
    c.fill();
    const bl = o.blink ?? 0;
    const ex = -62;
    const ey = -14;
    c.fillStyle = "rgba(255,160,180,0.86)";
    c.beginPath();
    c.ellipse(-48, 6, 9, 5, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#101a4d";
    c.fillStyle = "#101a4d";
    c.lineWidth = 3.4;
    const closed = mood === "sleep" || mood === "smile" || bl > 0.5;
    if (mood === "flat") {
      c.beginPath();
      c.moveTo(ex - 9, ey);
      c.lineTo(ex + 10, ey);
      c.stroke();
    } else if (mood === "smile") {
      c.beginPath();
      c.arc(ex, ey + 4, 8, Math.PI * 1.1, Math.PI * 1.9);
      c.stroke();
    } else if (closed) {
      c.beginPath();
      c.arc(ex, ey - 2, 8, Math.PI * 0.15, Math.PI * 0.85);
      c.stroke();
    } else {
      const big = mood === "shock" ? 1.35 : 1;
      c.beginPath();
      c.ellipse(ex, ey, 7.5 * big, 9.5 * big, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(ex - 2.5, ey - 3.5, 2.6, 0, Math.PI * 2);
      c.fill();
      if (mood === "cry") {
        c.fillStyle = "rgba(190,220,255,0.9)";
        c.beginPath();
        c.ellipse(ex + 3, ey + 18, 3.4, 6, 0, 0, Math.PI * 2);
        c.fill();
      }
    }
    // 睫毛
    c.strokeStyle = "#101a4d";
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(ex + 7, ey - 6);
    c.lineTo(ex + 14, ey - 11);
    c.stroke();
    // 眉
    c.lineWidth = 3;
    if (mood === "sad" || mood === "cry") {
      c.beginPath();
      c.moveTo(ex - 9, ey - 21);
      c.lineTo(ex + 9, ey - 15);
      c.stroke();
    } else if (mood === "grit") {
      c.beginPath();
      c.moveTo(ex - 8, ey - 14);
      c.lineTo(ex + 8, ey - 21);
      c.stroke();
    } else if (mood === "shock") {
      c.beginPath();
      c.arc(ex, ey - 24, 9, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
    }
    // 嘴
    c.lineWidth = 3;
    c.beginPath();
    if (o.open && o.open > 0.18) {
      c.ellipse(-82, 9, 7, 2 + 6 * o.open, 0, 0, Math.PI * 2);
      c.fillStyle = "#ff9caa";
      c.fill();
    } else if (mood === "smile") {
      c.arc(-82, 4, 9, 0.2, Math.PI * 0.85);
    } else if (mood === "sad" || mood === "cry") {
      c.arc(-84, 20, 8, Math.PI * 1.15, Math.PI * 1.85);
    } else if (mood === "shock") {
      c.ellipse(-86, 14, 4, 6, 0, 0, Math.PI * 2);
    } else if (mood === "grit") {
      c.moveTo(-90, 12);
      c.lineTo(-76, 14);
    } else if (mood === "flat") {
      c.moveTo(-90, 13);
      c.lineTo(-77, 13);
    } else {
      c.arc(-83, 8, 6, 0.3, Math.PI * 0.8);
    }
    c.stroke();
  }

  // 饭碗 + 胸鳍
  if ((o.bowl ?? 0) > 0) {
    if (o.rim) {
      c.fillStyle = o.rim;
      c.beginPath();
      c.ellipse(-58, 48, 32, 31, 0, 0, Math.PI * 2);
      c.fill();
    }
    bowl(c, -58, 44, 0.95, o.bowlFill ?? 0.85, o.bowlRot ?? 0, o.bowlGlow ?? 0);
    c.fillStyle = sil || (o.tint ? o.tint : BLUE_D);
    c.beginPath();
    c.ellipse(-30, 40, 24, 11, -0.35, 0, Math.PI * 2);
    c.fill();
  } else {
    c.fillStyle = sil || (o.tint ? o.tint : BLUE_D);
    c.beginPath();
    c.ellipse(-10, 28, 30, 11, 0.5, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}
