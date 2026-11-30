// 从预览服务截单帧画面（不渲染整片）
import puppeteer from 'puppeteer-core';
import chromium, { inflate } from '@sparticuz/chromium';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/home/user/latest-aiyunying';
const PORT = 5182;
const OUTDIR = '/tmp/cover_cands';
fs.mkdirSync(OUTDIR, { recursive: true });
const BIN = path.join(ROOT, 'node_modules/@remotion/compositor-linux-x64-gnu');
const lib = await inflate(path.join(ROOT, 'node_modules/@sparticuz/chromium/bin/al2023.tar.br'));
const env = { ...process.env, LD_LIBRARY_PATH: `${BIN}:${lib}/lib:${process.env.LD_LIBRARY_PATH || ''}` };
const browser = await puppeteer.launch({
  executablePath: await chromium.executablePath(),
  env, headless: true,
  args: [...chromium.args, '--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  defaultViewport: { width: 2560, height: 1440, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle0', timeout: 180000 });
await page.waitForFunction(() => window.__mv?.ready === true, { timeout: 180000 });
await page.evaluate(() => document.fonts.ready);

const times = [
  [33.0, 'V1b'],
  [46.0, 'V2a'],
  [62.0, 'PC1'],
  [90.0, 'C4'],
  [98.7, 'C6'],
];
for (const [t, tag] of times) {
  await page.evaluate((tt) => window.__mv.frame(tt), t);
  const png = await page.evaluate(() => window.__mv.png());
  const buf = Buffer.from(png.split(',')[1], 'base64');
  const f = path.join(OUTDIR, `${tag}_t${t}.png`);
  fs.writeFileSync(f, buf);
  console.log('saved', f, buf.length);
}
await browser.close();
