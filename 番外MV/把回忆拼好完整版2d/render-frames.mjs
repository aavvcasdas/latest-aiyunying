// 阶段一：把每一帧渲染成 JPEG 存盘（无时间戳概念，纯素材）
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const root = process.argv[2] || process.cwd();
const FPS = 24, W = 1280, H = 720;
const dir = path.join(root, 'tmp/frames');
fs.mkdirSync(dir, { recursive: true });

const html = fs.readFileSync(path.join(root, 'dist/index.html'));
const server = http.createServer((q, s) => { s.setHeader('content-type', 'text/html; charset=utf-8'); s.end(html); });
await new Promise(r => server.listen(0, '127.0.0.1', r));
const b = await puppeteer.launch({ executablePath: '/tmp/chromium', args: chromium.args, headless: 'shell', protocolTimeout: 7200000 });
const pg = await b.newPage();
await pg.setViewport({ width: W, height: H });
await pg.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'load', timeout: 120000 });
await pg.waitForFunction('window.__mv && window.__mv.ready()', { timeout: 180000 });
const duration = await pg.evaluate(() => 181.24);
const total = Math.ceil(duration * FPS);
console.log(`渲染 ${total} 帧 @ ${W}x${H}`);

const BATCH = 120;
const t0 = Date.now();
let done = 0;
for (let s = 0; s < total; s += BATCH) {
  const e = Math.min(s + BATCH, total);
  const frames = await pg.evaluate(async (s, e, FPS, W, H) => {
    const out = [];
    for (let i = s; i < e; i++) out.push(window.__mv.frame(i / FPS, W, H, .92));
    return out;
  }, s, e, FPS, W, H);
  for (let i = 0; i < frames.length; i++) {
    const n = String(s + i).padStart(6, '0');
    fs.writeFileSync(path.join(dir, `${n}.jpg`), Buffer.from(frames[i].split(',')[1], 'base64'));
  }
  done = e;
  const el = (Date.now() - t0) / 1000;
  const eta = el / done * (total - done) / 60;
  console.log(`  ${done}/${total}  ${el.toFixed(0)}s  剩余约 ${eta.toFixed(0)} 分钟`);
}
console.log('全部帧完成');
await b.close(); server.close();
