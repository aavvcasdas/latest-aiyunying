// 导出 PNG：每位角色单独一张（透明底，3 倍尺寸）+ 一张全员总览图。
// 用法：node --experimental-strip-types --disable-warning=ExperimentalWarning export.mjs [outDir]
import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync, mkdirSync } from "node:fs";
import { CAST, drawCharacter } from "./characters.ts";

const outDir = process.argv[2] ?? "./导出";
mkdirSync(outDir, { recursive: true });

const W = 760;
const H = 940;
const S = 3; // 人物高 252*3 = 756
const BASE_Y = H - 60;

const names = {
  whale: "01_whale_benjing",
  claude: "02_claude_xiaoke",
  gpt: "03_gpt_longniang",
  gemini: "04_gemini_hajimi",
  kimi: "05_kimi",
  qwen: "06_qwen_qianwen",
  zai: "07_zai_huli",
  doubao: "08_doubao",
  grok: "09_grok",
  benyu: "10_benyu",
};

// 总览图上的短标签（缺中文字体，用英文避免方块）
const tags = {
  whale: "whale", claude: "claude", gpt: "gpt", gemini: "gemini", kimi: "kimi",
  qwen: "qwen", zai: "zai", doubao: "doubao", grok: "grok", benyu: "benyu",
};

// 1) 单张透明底
for (const e of CAST) {
  const cv = createCanvas(W, H);
  const ctx = cv.getContext("2d");
  drawCharacter(e.id, ctx, { x: W / 2, y: BASE_Y, s: S });
  const file = `${outDir}/${names[e.id] ?? e.id}.png`;
  writeFileSync(file, cv.toBuffer("image/png"));
  console.log("wrote", file);
}

// 2) 总览图（2 行 × 5 列，深灰底）
const COLS = 5;
const CW = 380;
const CH = 520;
const PAD = 16;
const rows = Math.ceil(CAST.length / COLS);
const sheet = createCanvas(COLS * (CW + PAD) + PAD, rows * (CH + PAD) + PAD);
const sctx = sheet.getContext("2d");
sctx.fillStyle = "#3f4450";
sctx.fillRect(0, 0, sheet.width, sheet.height);
CAST.forEach((e, i) => {
  const cx = PAD + (i % COLS) * (CW + PAD);
  const cy = PAD + Math.floor(i / COLS) * (CH + PAD);
  sctx.fillStyle = "#545a68";
  sctx.fillRect(cx, cy, CW, CH);
  sctx.save();
  sctx.translate(cx, cy);
  // 裁到格子内
  sctx.beginPath();
  sctx.rect(0, 0, CW, CH);
  sctx.clip();
  drawCharacter(e.id, sctx, { x: CW / 2, y: CH - 34, s: 1.6 });
  sctx.restore();
  sctx.fillStyle = "#ffffff";
  sctx.font = "24px sans-serif";
  sctx.fillText(`${String(i + 1).padStart(2, "0")}  ${tags[e.id] ?? e.id}`, cx + 14, cy + 32);
});
writeFileSync(`${outDir}/全员总览.png`, sheet.toBuffer("image/png"));
console.log("wrote", `${outDir}/全员总览.png`);
