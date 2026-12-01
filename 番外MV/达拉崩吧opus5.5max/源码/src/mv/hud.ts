import { drawSprite } from "./atlas";
import { FONT } from "./kit";
import { DUR, LEAD, backOut, charTimes, clamp01, easeOut, seg, type Lyric } from "./timeline";

export interface Dialog {
  who: string;
  portrait: string;
  text: string;
  side?: "left" | "right";
  pos?: "top" | "bottom";
  t0: number;
  overflow?: boolean;
}

export interface HudState {
  flash: number;
  fade: number;
  tint: { color: string; a: number } | null;
  alarm: number;
  letterbox: number;
  speed: number;
  vignette: number;
  sepia: number;
  dialog: Dialog | null;
  card: { title: string; sub?: string; a: number; style: "title" | "chapter" | "vs" | "end" } | null;
  chip: { title: string; sub: string; color: string; a: number } | null;
  bubble: { text: string; x: number; y: number; a: number } | null;
  rpg: { lv: number; hp: number; gold: number; exp: number; name: string } | null;
  items: { labels: string[]; shown: number; burnt: number } | null;
  nameGrid: { text: string; filled: number } | null;
  brainstorm: number;
  banner: { text: string; a: number; color?: string; y?: number; scale?: number } | null;
  counters: { text: string; x: number; y: number; a: number; color?: string }[];
  hideLyric: boolean;
}

export const freshHud = (): HudState => ({
  flash: 0,
  fade: 0,
  tint: null,
  alarm: 0,
  letterbox: 0,
  speed: 0,
  vignette: 0,
  sepia: 0,
  dialog: null,
  card: null,
  chip: null,
  bubble: null,
  rpg: null,
  items: null,
  nameGrid: null,
  brainstorm: 0,
  banner: null,
  counters: [],
  hideLyric: false,
});

const INK = "#0b1024";

function rrect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

/** 描边文字：深色粗描边 + 轻投影，无发光（亮度适中、边缘锐利） */
function outlined(g: CanvasRenderingContext2D, text: string, x: number, y: number, fill: string, lw: number, shadow = true) {
  g.lineJoin = "round";
  g.miterLimit = 2;
  if (shadow) {
    g.fillStyle = "rgba(0,0,0,0.5)";
    g.fillText(text, x + lw * 0.3, y + lw * 0.4);
  }
  g.lineWidth = lw;
  g.strokeStyle = INK;
  g.strokeText(text, x, y);
  g.fillStyle = fill;
  g.fillText(text, x, y);
}

const WRONG_COLORS = ["#ff9aa8", "#ffd27a", "#ffb27a", "#8fd0ff", "#8fe0a0"];
const WRONG_GROUPS = [0, 0, 0, 1, 1, 2, 2, 2, 3, 3, 4, 4, 4];

const SPK: Record<string, { label: string; col: string }> = {
  narrator: { label: "", col: "#ffd98a" },
  whale: { label: "鲸鱼娘", col: "#9fd4ff" },
  claude: { label: "女王", col: "#ffbf99" },
  gpt: { label: "GPT龙娘", col: "#ffa3a3" },
  doubao: { label: "豆包", col: "#ffb8da" },
};

/** 底部大字歌词：柔和白字 + 深色描边，唱过的字变为说话人的柔和主题色 */
function drawLyric(g: CanvasRenderingContext2D, W: number, H: number, t: number, ly: Lyric, s: number) {
  const chars = Array.from(ly.text.replace(/\s/g, ""));
  const times = charTimes(ly);
  const holdEnd = ly.i === 46 ? DUR + 1 : ly.t1 + 0.35;
  const fadeIn = seg(t, ly.t0 - LEAD - 0.1, ly.t0 - LEAD + 0.05);
  const fadeOut = ly.i === 46 ? 1 : 1 - seg(t, holdEnd - 0.2, holdEnd);
  const A = Math.min(fadeIn, fadeOut);
  if (A <= 0) return;

  // 底部渐变压暗带（不是刺眼的框）
  const bandTop = H * 0.72;
  const grad = g.createLinearGradient(0, bandTop, 0, H);
  grad.addColorStop(0, "rgba(4,6,16,0)");
  grad.addColorStop(0.5, `rgba(4,6,16,${0.42 * A})`);
  grad.addColorStop(1, `rgba(4,6,16,${0.66 * A})`);
  g.fillStyle = grad;
  g.fillRect(0, bandTop, W, H - bandTop);

  const long = chars.length >= 11;
  const size = (long ? 80 : 90) * s;
  const gap = size * (long ? 1.02 : 1.06);
  const total = gap * (chars.length - 1);
  const y = H * 0.885;
  const x0 = W / 2 - total / 2;
  const spk = SPK[ly.who] ?? SPK.narrator;
  const isWrong = ly.kind === "wrong";

  g.save();
  g.globalAlpha = A;
  if (spk.label) {
    g.font = `${32 * s}px ${FONT}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const tw = g.measureText(spk.label).width;
    const cw = tw + 36 * s;
    const ch = 48 * s;
    const cx = x0 - size * 0.62 - cw - 10 * s;
    g.fillStyle = "rgba(10,14,32,0.82)";
    rrect(g, cx, y - ch / 2, cw, ch, ch / 2);
    g.fill();
    g.lineWidth = 3 * s;
    g.strokeStyle = spk.col;
    g.stroke();
    g.fillStyle = spk.col;
    g.fillText(spk.label, cx + cw / 2, y + 1 * s);
  }
  g.font = `${size}px ${FONT}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  chars.forEach((ch, i) => {
    const ts = times[i] - LEAD * 0.5;
    const tn = i < chars.length - 1 ? times[i + 1] - LEAD * 0.5 : ly.t1;
    const sung = t >= ts;
    const cur = sung && t < tn;
    const fill = !sung ? "#e4e8f2" : cur ? "#ffffff" : isWrong ? WRONG_COLORS[WRONG_GROUPS[i]] ?? spk.col : spk.col;
    const lift = cur ? -7 * s * Math.sin(clamp01((t - ts) / Math.max(0.1, tn - ts)) * Math.PI) : 0;
    const sc = cur ? 1.12 : 1;
    g.save();
    g.translate(x0 + i * gap, y + lift);
    g.scale(sc, sc);
    outlined(g, ch, 0, 0, fill, 11 * s);
    g.restore();
  });
  g.restore();
}

function drawDialog(g: CanvasRenderingContext2D, W: number, H: number, t: number, d: Dialog, img: HTMLImageElement, s: number) {
  const k = easeOut(seg(t, d.t0, d.t0 + 0.18));
  const boxW = (d.overflow ? 1000 : 900) * s;
  const boxH = 176 * s;
  const left = d.side === "left";
  const x = left ? 60 * s : W - boxW - 60 * s;
  const y = (d.pos === "top" ? 46 * s : H - boxH - 230 * s) + (1 - k) * 24 * s;
  g.save();
  g.globalAlpha = k;
  g.fillStyle = "rgba(10,14,36,0.92)";
  rrect(g, x, y, boxW, boxH, 16 * s);
  g.fill();
  g.lineWidth = 4 * s;
  g.strokeStyle = d.overflow ? "#ff7b7b" : "#e8c56a";
  g.stroke();
  const ps = (64 * 2.1 * s) / 64;
  const px = left ? x + 18 * s : x + boxW - 18 * s - 64 * ps;
  g.fillStyle = "#151b38";
  rrect(g, px - 4 * s, y + 18 * s - 4 * s, 64 * ps + 8 * s, 64 * ps + 8 * s, 8 * s);
  g.fill();
  drawSprite(g, img, d.portrait, px, y + 18 * s, ps);
  const tx = left ? px + 64 * ps + 24 * s : x + 28 * s;
  g.textAlign = "left";
  g.textBaseline = "top";
  g.font = `${30 * s}px ${FONT}`;
  g.fillStyle = "#f0cf78";
  g.fillText(d.who, tx, y + 18 * s);
  g.font = `${54 * s}px ${FONT}`;
  const n = Math.floor(seg(t, d.t0, d.t0 + (d.overflow ? 1.8 : 0.45)) * d.text.length + 0.999);
  g.textBaseline = "middle";
  outlined(g, d.text.slice(0, n), tx, y + 108 * s, d.overflow && n > 8 ? "#ffb3b3" : "#f6f7fb", 6 * s, false);
  if (d.overflow && n > 8) {
    g.strokeStyle = "#ff7b7b";
    g.lineWidth = 5 * s;
    const rx = x + boxW;
    g.beginPath();
    g.moveTo(rx - 6 * s, y + 20 * s);
    g.lineTo(rx + 16 * s, y + 58 * s);
    g.lineTo(rx - 4 * s, y + 96 * s);
    g.lineTo(rx + 20 * s, y + 150 * s);
    g.stroke();
  }
  g.restore();
}

function drawNameGrid(g: CanvasRenderingContext2D, W: number, H: number, t: number, ng: NonNullable<HudState["nameGrid"]>, s: number) {
  const chars = Array.from(ng.text);
  const cell = 78 * s;
  const gap = 8 * s;
  const x0 = W / 2 - (13 * (cell + gap)) / 2;
  const y0 = H * 0.06;
  const overflow = ng.filled > 8;
  g.save();
  g.fillStyle = "rgba(10,14,36,0.92)";
  rrect(g, x0 - 22 * s, y0, 8 * (cell + gap) + 36 * s, cell + 74 * s, 14 * s);
  g.fill();
  g.lineWidth = 3.5 * s;
  g.strokeStyle = overflow ? "#ff7b7b" : "#e8c56a";
  g.stroke();
  g.font = `${30 * s}px ${FONT}`;
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.fillStyle = overflow ? "#ff9e9e" : "#f0cf78";
  g.fillText(overflow ? `⚠ 昵称输入 ${ng.filled}/8 · 爆格溢出！` : `昵称输入  ${ng.filled}/8`, x0, y0 + 28 * s);
  for (let i = 0; i < 13; i++) {
    if (i >= 8 && i >= ng.filled) continue;
    const cx = x0 + i * (cell + gap);
    const cy = y0 + 52 * s;
    const over = i >= 8;
    const on = i < ng.filled;
    const jit = over ? Math.sin(t * 35 + i) * 3 * s : 0;
    g.fillStyle = over ? "rgba(150,30,30,0.95)" : on ? "rgba(32,56,130,0.92)" : "rgba(255,255,255,0.08)";
    rrect(g, cx, cy + jit, cell, cell - 8 * s, 10 * s);
    g.fill();
    g.lineWidth = 2.5 * s;
    g.strokeStyle = over ? "#ff9e9e" : on ? "#e8c56a" : "rgba(255,255,255,0.25)";
    g.stroke();
    if (on && chars[i]) {
      g.font = `${46 * s}px ${FONT}`;
      g.textAlign = "center";
      outlined(g, chars[i], cx + cell / 2, cy + (cell - 8 * s) / 2 + jit, over ? "#ffe9a0" : "#ffffff", 7 * s, false);
    }
  }
  g.restore();
}

function drawBrainstorm(g: CanvasRenderingContext2D, W: number, H: number, stage: number, s: number) {
  const items = [
    { txt: "候选①：护食本鲸　✕ 太短", col: "#c9cfdd", border: "#7c86a0", bg: "rgba(12,16,36,0.92)" },
    { txt: "候选②：干饭剑圣　✕ 不够长", col: "#c9cfdd", border: "#7c86a0", bg: "rgba(12,16,36,0.92)" },
    { txt: "★ 终极：13 字真名拉满！", col: "#ffe08a", border: "#e8c56a", bg: "rgba(70,40,8,0.94)" },
  ];
  for (let i = 0; i < Math.min(3, stage); i++) {
    const bx = W * 0.5 + i * 18 * s;
    const by = H * (0.12 + i * 0.11);
    const bw = 620 * s;
    const bh = 76 * s;
    g.save();
    g.fillStyle = items[i].bg;
    rrect(g, bx, by, bw, bh, 14 * s);
    g.fill();
    g.lineWidth = 3 * s;
    g.strokeStyle = items[i].border;
    g.stroke();
    g.font = `${38 * s}px ${FONT}`;
    g.textAlign = "left";
    g.textBaseline = "middle";
    outlined(g, items[i].txt, bx + 26 * s, by + bh / 2, items[i].col, 6 * s, false);
    g.restore();
  }
}

function drawCard(g: CanvasRenderingContext2D, W: number, H: number, t: number, c: NonNullable<HudState["card"]>, s: number) {
  g.save();
  g.globalAlpha = c.a;
  g.textAlign = "center";
  g.textBaseline = "middle";
  if (c.style === "title") {
    const bw = 980 * s;
    const bh = 250 * s;
    const bx = W / 2 - bw / 2;
    const by = H * 0.06;
    g.fillStyle = "rgba(12,16,40,0.9)";
    rrect(g, bx, by, bw, bh, 24 * s);
    g.fill();
    g.lineWidth = 5 * s;
    g.strokeStyle = "#e8c56a";
    g.stroke();
    g.font = `${136 * s}px ${FONT}`;
    const chars = Array.from(c.title);
    const gap = 146 * s;
    chars.forEach((ch, i) => {
      const yy = by + 98 * s + Math.sin(t * 3 + i) * 4 * s;
      outlined(g, ch, W / 2 + (i - (chars.length - 1) / 2) * gap, yy, "#ffd978", 16 * s);
    });
    if (c.sub) {
      g.font = `${38 * s}px ${FONT}`;
      outlined(g, c.sub, W / 2, by + 200 * s, "#f3f4f8", 7 * s, false);
    }
  } else if (c.style === "chapter") {
    g.fillStyle = "rgba(10,12,30,0.88)";
    g.fillRect(0, H * 0.36, W, H * 0.25);
    g.fillStyle = "#e8c56a";
    g.fillRect(W * 0.2, H * 0.36, W * 0.6, 4 * s);
    g.fillRect(W * 0.2, H * 0.61 - 4 * s, W * 0.6, 4 * s);
    g.font = `${104 * s}px ${FONT}`;
    outlined(g, c.title, W / 2, H * 0.46, "#ffd978", 14 * s);
    if (c.sub) {
      g.font = `${40 * s}px ${FONT}`;
      outlined(g, c.sub, W / 2, H * 0.55, "#f3f4f8", 7 * s, false);
    }
  } else if (c.style === "vs") {
    g.font = `${240 * s}px ${FONT}`;
    const sc = 1 + (1 - c.a) * 0.5;
    g.save();
    g.translate(W / 2, H * 0.42);
    g.scale(sc, sc);
    g.rotate(-0.1);
    outlined(g, "VS", 0, 0, "#ffd978", 26 * s);
    g.restore();
    g.font = `${64 * s}px ${FONT}`;
    outlined(g, c.title, W * 0.25, H * 0.2, "#9fd4ff", 12 * s);
    outlined(g, c.sub ?? "", W * 0.75, H * 0.62, "#ffa3a3", 12 * s);
  } else {
    g.fillStyle = "rgba(6,8,22,0.8)";
    rrect(g, W * 0.16, H * 0.2, W * 0.68, H * 0.5, 26 * s);
    g.fill();
    g.lineWidth = 3 * s;
    g.strokeStyle = "#e8c56a";
    g.stroke();
    g.font = `${120 * s}px ${FONT}`;
    outlined(g, c.title, W / 2, H * 0.34, "#ffd978", 16 * s);
    if (c.sub) {
      g.font = `${36 * s}px ${FONT}`;
      c.sub.split("\n").forEach((ln, i) => outlined(g, ln, W / 2, H * 0.48 + i * 52 * s, "#f3f4f8", 7 * s, false));
    }
  }
  g.restore();
}

function drawRpg(g: CanvasRenderingContext2D, t: number, r: NonNullable<HudState["rpg"]>, s: number) {
  g.save();
  const x = 44 * s;
  const y = 38 * s;
  const sw = 520 * s;
  g.fillStyle = "rgba(10,14,36,0.9)";
  rrect(g, x, y, sw, 136 * s, 16 * s);
  g.fill();
  g.lineWidth = 3.5 * s;
  g.strokeStyle = "#e8c56a";
  g.stroke();
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.font = `${38 * s}px ${FONT}`;
  g.fillStyle = "#ffffff";
  g.fillText(`${r.name}  LV.${r.lv}`, x + 24 * s, y + 36 * s);
  g.fillStyle = "#ffd978";
  g.textAlign = "right";
  g.fillText(`G ${String(r.gold).padStart(2, "0")}`, x + sw - 24 * s, y + 36 * s);
  g.textAlign = "left";
  g.font = `${32 * s}px ${FONT}`;
  for (let i = 0; i < 5; i++) {
    const on = i < r.hp;
    const blink = !on || (r.hp <= 2 && Math.floor(t * 4) % 2 === 0);
    g.fillStyle = on ? (blink ? "#ff9db2" : "#ff5a7a") : "rgba(255,255,255,0.22)";
    g.fillText("♥", x + 24 * s + i * 36 * s, y + 78 * s);
  }
  g.fillStyle = "rgba(255,255,255,0.18)";
  rrect(g, x + 24 * s, y + 106 * s, sw - 48 * s, 14 * s, 7 * s);
  g.fill();
  g.fillStyle = "#6cc4ff";
  rrect(g, x + 24 * s, y + 106 * s, (sw - 48 * s) * clamp01(r.exp), 14 * s, 7 * s);
  g.fill();
  g.restore();
}

function drawItems(g: CanvasRenderingContext2D, W: number, H: number, it: NonNullable<HudState["items"]>, s: number) {
  g.save();
  const n = it.labels.length;
  const slot = 190 * s;
  const gap = 22 * s;
  const total = n * slot + (n - 1) * gap;
  const x0 = W / 2 - total / 2;
  const y = H * 0.1;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "rgba(10,14,36,0.92)";
  rrect(g, x0 - 26 * s, y - 58 * s, total + 52 * s, slot + 62 * s, 16 * s);
  g.fill();
  g.lineWidth = 3.5 * s;
  g.strokeStyle = "#e8c56a";
  g.stroke();
  g.font = `${32 * s}px ${FONT}`;
  g.fillStyle = "#f0cf78";
  g.fillText(`空耳道具栏  ITEM ${Math.min(it.shown, n)}/${n}`, W / 2, y - 28 * s);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (slot + gap);
    const on = i < it.shown;
    g.fillStyle = on ? "rgba(36,46,70,0.95)" : "rgba(255,255,255,0.06)";
    rrect(g, x, y, slot, slot - 46 * s, 12 * s);
    g.fill();
    g.strokeStyle = on ? WRONG_COLORS[i] : "rgba(255,255,255,0.25)";
    g.lineWidth = 3 * s;
    g.stroke();
    if (on) {
      g.font = `${42 * s}px ${FONT}`;
      outlined(g, it.labels[i], x + slot / 2, y + (slot - 46 * s) / 2, i < it.burnt ? "#6b7280" : WRONG_COLORS[i], 8 * s, false);
      if (i < it.burnt) {
        g.strokeStyle = "#ff6b6b";
        g.lineWidth = 7 * s;
        g.beginPath();
        g.moveTo(x + 20 * s, y + 20 * s);
        g.lineTo(x + slot - 20 * s, y + slot - 66 * s);
        g.moveTo(x + slot - 20 * s, y + 20 * s);
        g.lineTo(x + 20 * s, y + slot - 66 * s);
        g.stroke();
      }
    }
  }
  g.restore();
}

export function drawHud(g: CanvasRenderingContext2D, W: number, H: number, t: number, st: HudState, img: HTMLImageElement, ly: Lyric | null) {
  const s = W / 1920;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, W, H);

  // ① 画面层效果（全部在文字之下）
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 0.98);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, `rgba(0,0,0,${0.26 + st.vignette * 0.4})`);
  g.fillStyle = vg;
  g.fillRect(0, 0, W, H);
  if (st.alarm > 0) {
    const rg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.92);
    rg.addColorStop(0, "rgba(255,40,40,0)");
    rg.addColorStop(1, `rgba(255,40,40,${st.alarm * 0.5})`);
    g.fillStyle = rg;
    g.fillRect(0, 0, W, H);
  }
  if (st.sepia > 0) {
    g.save();
    g.globalCompositeOperation = "multiply";
    g.fillStyle = `rgba(214,170,110,${st.sepia})`;
    g.fillRect(0, 0, W, H);
    g.restore();
  }
  if (st.tint) {
    g.save();
    g.globalAlpha = st.tint.a;
    g.fillStyle = st.tint.color;
    g.fillRect(0, 0, W, H);
    g.restore();
  }
  if (st.speed > 0) {
    g.save();
    g.strokeStyle = `rgba(255,248,226,${0.42 * st.speed})`;
    g.lineWidth = 3 * s;
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * Math.PI * 2 + Math.sin(i * 7.3) * 0.05;
      const r0 = H * (0.36 + 0.09 * ((Math.sin(i * 3.1 + Math.floor(t * 20)) + 1) / 2));
      g.beginPath();
      g.moveTo(W / 2 + Math.cos(a) * r0, H * 0.46 + Math.sin(a) * r0);
      g.lineTo(W / 2 + Math.cos(a) * H, H * 0.46 + Math.sin(a) * H);
      g.stroke();
    }
    g.restore();
  }
  if (st.flash > 0) {
    g.fillStyle = `rgba(255,251,240,${Math.min(0.36, st.flash * 0.45)})`;
    g.fillRect(0, 0, W, H);
  }
  if (st.letterbox > 0) {
    g.fillStyle = "#000";
    const bh = H * 0.075 * st.letterbox;
    g.fillRect(0, 0, W, bh);
    g.fillRect(0, H - bh, W, bh);
  }

  // ② 游戏 UI
  if (st.rpg) drawRpg(g, t, st.rpg, s);
  if (st.items) drawItems(g, W, H, st.items, s);
  if (st.nameGrid) drawNameGrid(g, W, H, t, st.nameGrid, s);
  if (st.brainstorm > 0) drawBrainstorm(g, W, H, st.brainstorm, s);
  if (st.banner) {
    const b = st.banner;
    g.save();
    g.globalAlpha = b.a;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const sc = (b.scale ?? 1) * (1.18 - 0.18 * easeOut(b.a));
    g.translate(W / 2, H * (b.y ?? 0.15));
    g.scale(sc, sc);
    g.font = `${80 * s}px ${FONT}`;
    const tw = g.measureText(b.text).width + 72 * s;
    g.fillStyle = "rgba(10,14,34,0.86)";
    rrect(g, -tw / 2, -58 * s, tw, 116 * s, 20 * s);
    g.fill();
    g.lineWidth = 4 * s;
    g.strokeStyle = b.color ?? "#e8c56a";
    g.stroke();
    outlined(g, b.text, 0, 3 * s, b.color ?? "#ffd978", 12 * s, false);
    g.restore();
  }
  for (const c of st.counters) {
    g.save();
    g.globalAlpha = c.a;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `${86 * s}px ${FONT}`;
    const pop = 1 + 0.25 * (1 - easeOut(c.a));
    g.translate(c.x * W, c.y * H);
    g.scale(pop, pop);
    outlined(g, c.text, 0, 0, c.color ?? "#ffd978", 13 * s);
    g.restore();
  }
  if (st.chip) {
    const c = st.chip;
    g.save();
    g.globalAlpha = c.a;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `${84 * s}px ${FONT}`;
    const tw = Math.max(g.measureText(c.title).width, 300 * s) + 90 * s;
    const ch = 170 * s;
    const cx = W / 2 - tw / 2;
    const cy = H * 0.885 - ch / 2;
    g.fillStyle = "rgba(10,14,34,0.84)";
    rrect(g, cx, cy, tw, ch, 26 * s);
    g.fill();
    g.lineWidth = 5 * s;
    g.strokeStyle = c.color;
    g.stroke();
    g.font = `${34 * s}px ${FONT}`;
    g.fillStyle = c.color;
    g.fillText(c.sub, W / 2, cy + 40 * s);
    g.font = `${84 * s}px ${FONT}`;
    outlined(g, c.title, W / 2, cy + 108 * s, "#ffffff", 12 * s, false);
    g.restore();
  }
  if (st.bubble) {
    const b = st.bubble;
    g.save();
    g.globalAlpha = b.a;
    const sc = 0.7 + 0.3 * backOut(b.a);
    g.translate(b.x * W, b.y * H);
    g.scale(sc, sc);
    g.font = `${62 * s}px ${FONT}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const tw = g.measureText(b.text).width + 70 * s;
    const bh = 120 * s;
    g.fillStyle = "rgba(255,252,244,0.97)";
    rrect(g, -tw / 2, -bh / 2, tw, bh, 40 * s);
    g.fill();
    g.beginPath();
    g.moveTo(-tw * 0.22, bh / 2 - 4 * s);
    g.lineTo(-tw * 0.36, bh / 2 + 46 * s);
    g.lineTo(-tw * 0.06, bh / 2 - 4 * s);
    g.closePath();
    g.fill();
    g.lineWidth = 6 * s;
    g.strokeStyle = INK;
    rrect(g, -tw / 2, -bh / 2, tw, bh, 40 * s);
    g.stroke();
    g.fillStyle = "#1b2140";
    g.fillText(b.text, 0, 4 * s);
    g.restore();
  }

  // ③ 歌词（永远在闪光之上，不会被冲淡）
  if (ly && !st.hideLyric) drawLyric(g, W, H, t, ly, s);
  if (st.dialog) drawDialog(g, W, H, t, st.dialog, img, s);
  if (st.card) drawCard(g, W, H, t, st.card, s);
  if (st.fade > 0) {
    g.fillStyle = `rgba(0,0,0,${st.fade})`;
    g.fillRect(0, 0, W, H);
  }
}
