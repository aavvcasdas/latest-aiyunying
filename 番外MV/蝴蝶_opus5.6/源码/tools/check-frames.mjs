// Dense frame regression checks, shared by preview and deterministic MP4 export.
import fs from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

const { values: args } = parseArgs({
  options: {
    url: { type: "string", default: "http://localhost:5199/" },
    start: { type: "string", default: "66" },
    end: { type: "string", default: "76" },
    fps: { type: "string", default: "60" },
    width: { type: "string", default: "320" },
    times: { type: "string" },
    warmup: { type: "boolean", default: false },
    resize: { type: "boolean", default: false },
    out: { type: "string", default: "/tmp/mv-frame-check.json" },
  },
});

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
const page = await browser.newPage();
page.setDefaultTimeout(180_000);
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

try {
  const width = Number(args.width), height = Math.round(width * 9 / 16);
  const url = new URL(args.url);
  url.searchParams.set("render", "1");
  url.searchParams.set("w", String(width));
  url.searchParams.set("h", String(height));
  await page.goto(url.href);
  await page.waitForFunction(() => window.__FILM__?.ready);
  const times = args.times
    ? args.times.split(",").map(Number)
    : Array.from({ length: Math.round((Number(args.end) - Number(args.start)) * Number(args.fps)) + 1 }, (_, i) => Number(args.start) + i / Number(args.fps));
  const result = await page.evaluate(async ({ times, makeSheet, warmup, resize }) => {
    const film = window.__film;
    if (warmup) {
      for (let i = 0; i < film.shots.length; i++) {
        const s = film.shots[i], end = film.shotEnd(i);
        film.render(film.pre + Math.min(end - .05, s.a + 1.2));
        film.render(film.pre + s.a + (end - s.a) * .7);
      }
    }
    const canvas = document.createElement("canvas");
    canvas.width = 160; canvas.height = 90;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const sheet = document.createElement("canvas");
    const cols = 4, tw = 480, th = 270;
    sheet.width = cols * tw;
    sheet.height = makeSheet ? Math.ceil(times.length / cols) * th : 1;
    const sg = makeSheet ? sheet.getContext("2d") : null;
    const frames = [], failures = [], resizeFrames = [];
    let previous;
    for (let j = 0; j < times.length; j++) {
      const t = times[j];
      film.render(t);
      if (resize && j % 30 === 15) {
        const width = [480, 640, 960, 320][Math.floor(j / 30) % 4];
        film.setSize(width, width * 9 / 16);
        resizeFrames.push(j);
      }
      ctx.drawImage(film.canvas, 0, 0, 160, 90);
      const data = ctx.getImageData(0, 0, 160, 90).data;
      const histogram = new Uint32Array(256);
      let mean = 0, dark = 0, clipped = 0, diff = 0, n = 0;
      for (let i = 0; i < data.length; i += 4) {
        const l = Math.round(.3 * data[i] + .59 * data[i + 1] + .11 * data[i + 2]);
        histogram[l]++; mean += l; n++;
        if (l < 48) dark++;
        if (data[i] >= 250 && data[i + 1] >= 250 && data[i + 2] >= 246) clipped++;
        if (previous) diff += Math.abs(data[i] - previous[i]) + Math.abs(data[i + 1] - previous[i + 1]) + Math.abs(data[i + 2] - previous[i + 2]);
      }
      let sum = 0, p95 = 255;
      for (let i = 0; i < 256; i++) { sum += histogram[i]; if (sum >= n * .95) { p95 = i; break; } }
      mean /= n;
      const black = (dark / n > .94 && p95 < 100) || (mean < 52 && p95 < 76);
      const metric = {
        t: Number(t.toFixed(6)), shot: film.shots[film.indexAt(t - film.pre)].id,
        mean: Number(mean.toFixed(3)), darkRatio: Number((dark / n).toFixed(4)),
        clippedRatio: Number((clipped / n).toFixed(4)), p95,
        diff: Number((previous ? diff / (n * 3) : 0).toFixed(3)), black,
        resized: resizeFrames.at(-1) === j,
      };
      frames.push(metric);
      if (black && t > 1 && t < film.duration - 1 && failures.length < 12) {
        failures.push({ ...metric, image: film.canvas.toDataURL("image/jpeg", .9) });
      }
      previous = data;
      if (sg) {
        const x = (j % cols) * tw, y = Math.floor(j / cols) * th;
        sg.drawImage(film.canvas, x, y, tw, th);
        sg.fillStyle = "rgba(0,0,0,.65)"; sg.fillRect(x + 5, y + 5, 80, 24);
        sg.fillStyle = "#ffe0a0"; sg.font = "bold 16px sans-serif";
        sg.fillText(t.toFixed(3), x + 10, y + 23);
      }
      if (j % 60 === 0) await new Promise((r) => setTimeout(r, 0));
    }
    return { duration: film.duration, frames, failures, sheet: sg ? sheet.toDataURL("image/jpeg", .9) : null };
  }, { times, makeSheet: Boolean(args.times), warmup: args.warmup, resize: args.resize });

  const { duration, failures, sheet, frames } = result;
  const blackFrames = frames.filter((f) => f.black && f.t > 1 && f.t < duration - 1);
  await fs.mkdir(path.dirname(args.out), { recursive: true });
  await fs.writeFile(args.out, JSON.stringify({ width, height, duration, fps: Number(args.fps), errors, frames }, null, 2));
  for (const f of failures) {
    await fs.writeFile(`${args.out}.${f.t.toFixed(4)}.jpg`, Buffer.from(f.image.split(",")[1], "base64"));
  }
  if (sheet) await fs.writeFile(`${args.out}.jpg`, Buffer.from(sheet.split(",")[1], "base64"));
  const sorted = frames.filter((f) => f.t > 1 && f.t < duration - 1).toSorted((a, b) => a.mean - b.mean);
  console.log(JSON.stringify({
    report: args.out, frameCount: frames.length, errors,
    resizeChecks: frames.filter((f) => f.resized).length,
    blackFrames,
    darkest: sorted.slice(0, 8),
    meanClippedRatio: frames.reduce((s, f) => s + f.clippedRatio, 0) / frames.length,
  }, null, 2));
  if (errors.length || blackFrames.length) process.exitCode = 1;
} finally {
  await browser.close();
}