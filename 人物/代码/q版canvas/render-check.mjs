// 本地核对用：把每位角色渲染成 PNG（不入库，输出到系统临时目录）。
// 用法：node --experimental-strip-types --disable-warning=ExperimentalWarning render-check.mjs [outDir]
import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync, mkdirSync } from "node:fs";
import { CAST, drawCharacter } from "./characters.ts";

const outDir = process.argv[2] ?? "/tmp/qcanvas-check";
mkdirSync(outDir, { recursive: true });

for (const e of CAST) {
  const cv = createCanvas(440, 520);
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#6b7280";
  ctx.fillRect(0, 0, 440, 520);
  drawCharacter(e.id, ctx, { x: 220, y: 494, s: 1.75 });
  writeFileSync(`${outDir}/${e.id}.png`, cv.toBuffer("image/png"));
  console.log("wrote", `${outDir}/${e.id}.png`);
}
