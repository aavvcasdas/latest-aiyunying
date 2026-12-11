// 导出对照图：每位角色「左=参考帧 / 右=Canvas 重构」拼成一张，方便直接比对。
// 用法：node createCanvas 版；参考帧从 人物/q版/ 读取并裁剪。
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { writeFileSync, mkdirSync } from "node:fs";
import { CAST, drawCharacter } from "./characters.ts";

const outDir = process.argv[2] ?? "./导出";
mkdirSync(outDir, { recursive: true });

const CELL_W = 360;
const CELL_H = 500;
const PAD = 14;
const COLS = 5;
const TITLE_H = 42;
const ROW_H = CELL_H + PAD;

const tags = {
  whale: "whale", claude: "claude", gpt: "gpt", gemini: "gemini", kimi: "kimi",
  qwen: "qwen", zai: "zai", doubao: "doubao", grok: "grok", benyu: "benyu",
};

// 载入参考图
const imgs = {};
for (const e of CAST) {
  const src = e.sheet ?? e.image;
  if (!src) continue;
  try {
    imgs[e.id] = await loadImage(`../../${src.replace(/^人物\//, "")}`);
  } catch (err) {
    console.error("ref load failed:", src, err.message);
  }
}

// 每位一组：参考 | 重构
const groupW = CELL_W * 2 + PAD;
const sheet = createCanvas(COLS * (groupW + PAD) + PAD, 2 * ROW_H + PAD + TITLE_H);
const c = sheet.getContext("2d");
c.fillStyle = "#39404c";
c.fillRect(0, 0, sheet.width, sheet.height);
c.fillStyle = "#ffffff";
c.font = "26px sans-serif";
c.fillText("left = reference frame   /   right = Canvas rebuild", PAD + 4, 30);

function cell(x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

CAST.forEach((e, i) => {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const gx = PAD + col * (groupW + PAD);
  const gy = TITLE_H + PAD + row * ROW_H;

  // 参考格
  cell(gx, gy, CELL_W, CELL_H, "#4d5462");
  const img = imgs[e.id];
  if (img) {
    if (e.refKind === "sheet" && e.frame) {
      const [fx, fy, fw, fh] = e.frame;
      const k = Math.min((CELL_W - 20) / fw, (CELL_H - 20) / fh);
      const dw = fw * k;
      const dh = fh * k;
      c.imageSmoothingEnabled = false;
      c.drawImage(img, fx, fy, fw, fh, gx + (CELL_W - dw) / 2, gy + (CELL_H - dh) / 2, dw, dh);
    } else {
      const k = Math.min((CELL_W - 20) / img.width, (CELL_H - 20) / img.height);
      const dw = img.width * k;
      const dh = img.height * k;
      c.drawImage(img, gx + (CELL_W - dw) / 2, gy + (CELL_H - dh) / 2, dw, dh);
    }
  }

  // 重构格
  const cx = gx + CELL_W + PAD;
  cell(cx, gy, CELL_W, CELL_H, "#4d5462");
  c.save();
  c.beginPath();
  c.rect(cx, gy, CELL_W, CELL_H);
  c.clip();
  c.translate(cx, gy);
  drawCharacter(e.id, c, { x: CELL_W / 2, y: CELL_H - 26, s: 1.62 });
  c.restore();

  // 标签
  c.fillStyle = "#ffffff";
  c.font = "bold 22px sans-serif";
  c.fillText(`${String(i + 1).padStart(2, "0")}  ${tags[e.id] ?? e.id}`, gx + 10, gy + 28);
  c.font = "16px sans-serif";
  c.fillStyle = "#cfd4dd";
  c.fillText("ref", gx + 10, gy + CELL_H - 12);
  c.fillText("canvas", cx + 10, gy + CELL_H - 12);
});

writeFileSync(`${outDir}/对照总览_左参考右重构.png`, sheet.toBuffer("image/png"));
console.log("wrote", `${outDir}/对照总览_左参考右重构.png`, sheet.width, sheet.height);
