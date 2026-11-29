#!/usr/bin/env node
// 给「整页截图太慢」的 Next.js MV 工程出帧：在页面里连续 seek，然后把「三维画面 + 字幕」合成到
// 一张 2D canvas 上，用 toDataURL 一次性取回。比逐帧 page.screenshot 快一个数量级。
//
// 页面要求：window.__mv.grab(t0, n, fps, stageSel) → string[]（PNG dataURL）
//
// 用法：
//   node tools/grab_mv_frames.mjs --url "http://127.0.0.1:3122/?seg=2&capture" \
//     --out /tmp/frames --dur 22.77 --fps 30 [--batch 12] [--w 1280 --h 720]
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import chromium, { inflate } from '@sparticuz/chromium';

const argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const url = opt('--url', '');
const outDir = path.resolve(opt('--out', '/tmp/frames'));
const DUR = Number(opt('--dur', 30));
const FPS = Number(opt('--fps', 30));
const BATCH = Number(opt('--batch', 12));
const W = Number(opt('--w', 1280));
const H = Number(opt('--h', 720));
const from = Number(opt('--from', 0));
const to = Number(opt('--to', DUR));
if (!url) { console.error('用法：node tools/grab_mv_frames.mjs --url <站点> --out <帧目录> --dur <秒>'); process.exit(2); }

const libRoot = await inflate(path.join(process.cwd(), 'node_modules/@sparticuz/chromium/bin/al2023.tar.br'));
process.env.LD_LIBRARY_PATH = `${libRoot}/lib:${process.env.LD_LIBRARY_PATH || ''}`;

fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (/\.png$/i.test(f)) fs.unlinkSync(path.join(outDir, f));

const browser = await puppeteer.launch({
  executablePath: await chromium.executablePath(),
  env: { ...process.env },
  headless: true,
  args: [...chromium.args, '--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[page error]', String(e).slice(0, 300)));
page.on('console', (m) => { if (m.type() === 'error') console.log('[console]', m.text().slice(0, 300)); });

await page.goto(url, { waitUntil: 'load', timeout: 180000 });
await page.waitForFunction(() => !!(window.__mv && typeof window.__mv.grab === 'function'), { timeout: 300000, polling: 300 });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 1200));

const total = Math.round((to - from) * FPS);
const t0 = Date.now();
for (let start = 0; start < total; start += BATCH) {
  const n = Math.min(BATCH, total - start);
  const base = from + start / FPS;
  const frames = await page.evaluate((b, c, f, sel) => window.__mv.grab(b, c, f, sel), base, n, FPS, '.mv-stage');
  frames.forEach((d, i) => {
    const b = Buffer.from(d.slice(d.indexOf(',') + 1), 'base64');
    fs.writeFileSync(path.join(outDir, `f${String(start + i).padStart(5, '0')}.png`), b);
  });
  const done = start + n;
  const sec = (Date.now() - t0) / 1000;
  console.log(`${done}/${total} 张 · ${(done / sec).toFixed(2)} fps · 预计还需 ${Math.round((sec / done) * (total - done))}s`);
}
console.log(`GRAB_OK ${total} 帧 → ${outDir}`);
await browser.close();
