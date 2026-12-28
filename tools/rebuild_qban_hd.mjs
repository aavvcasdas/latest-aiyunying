#!/usr/bin/env node
// 把 人物/q版/<角色>.png 按补丁高清图集【原生分辨率】重新生成：
// 每帧用与引擎相同的 unit（(1/oldFrameScale)/upp）经 drawFrame 烘焙，不缩进旧格、不降采样；
// 版面按全表帧的脚底锚点极值放大成等格网格（同列帧脚底对齐），人物/index.json 同步更新
// cell/pad/margin 与每帧 sheet 矩形，帧名、行列、atlas 矩形、actions 保持不变。
// 五表共 386 格必须全部存在于补丁图集，缺帧直接报错（不许静默用旧图兜底或漏帧）。
// doubao 不在补丁内，保持原样；Grok / 笨鱼是独立静态图，不动。
// whale 例外：q版 whale.png 已回像素版（初始项目原图拼接，见 人物动作替换.md「本鲸版本写死」节）。
// 本工具生成的 q版/whale.png 为 HD 版，跑完后必须用总图集原图重新拼接像素版覆盖，不得直接提交工具的 whale 输出。
// split_cast.py 重跑会把五表覆盖回旧图集裁图并重建整个 index，慎跑。
// 用法：node tools/rebuild_qban_hd.mjs
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import puppeteer from 'puppeteer-core';
import chromium, { inflate } from '@sparticuz/chromium';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const libRoot = await inflate(path.join(ROOT, 'node_modules/@sparticuz/chromium/bin/al2023.tar.br'));
process.env.LD_LIBRARY_PATH = `${libRoot}/lib:${process.env.LD_LIBRARY_PATH || ''}`;

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp' };
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  res.setHeader('access-control-allow-origin', '*');
  if (urlPath === '/') { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end('<!doctype html><title>qban</title>'); return; }
  const file = path.join(ROOT, urlPath);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await puppeteer.launch({
  executablePath: await chromium.executablePath(),
  env: { ...process.env },
  headless: true,
  args: [...chromium.args, '--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 300)));
await page.goto(base + '/', { waitUntil: 'load', timeout: 60000 });

const result = await page.evaluate(async (baseUrl) => {
  const enc = (p) => baseUrl + p.split('/').map(encodeURIComponent).join('/');
  const { createHdCharacters, oldFrameScale } = await import(enc('/通用模板/engine/hd-characters/hd-characters.mjs'));
  const DATA = await (await fetch(enc('/通用模板/engine/hd-characters/hd-characters.json'))).json();
  const index = await (await fetch(enc('/人物/index.json'))).json();
  const loadImg = async (p) => { const im = new Image(); im.src = enc(p); await im.decode(); return im; };
  const hdImg = await loadImg('/通用模板/engine/hd-characters/characters-hd.webp');
  const hd = createHdCharacters(DATA, hdImg);

  // 与 engine/hd.ts 相同的取框数学：把一帧画到临时画布（原生分辨率，含旋转/缩放烘焙），
  // 同时返回脚底锚点在该画布里的像素坐标 (ax, ay)，版面按锚点对齐排格。
  function frameCanvas(frameName) {
    const fr = DATA.frames[frameName];
    const cell = DATA.cells[fr[0]];
    const [, moveX, moveY, scaleX, scaleY, rotation] = fr;
    const [, , sw, sh, upp, offX, offY] = cell;
    const unit = (1 / oldFrameScale(frameName)) / upp;
    const imgW = sw * upp * unit * Math.abs(scaleX);
    const imgH = sh * upp * unit * Math.abs(scaleY);
    const cx = (moveX + offX) * unit;
    const cy = -(moveY + offY) * unit - imgH / 2;
    const cos = Math.abs(Math.cos(rotation)), sin = Math.abs(Math.sin(rotation));
    const ex = (cos * imgW + sin * imgH) / 2, ey = (sin * imgW + cos * imgH) / 2, pad = 6;
    const cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.ceil(ex * 2 + 2 * pad));
    cv.height = Math.max(1, Math.ceil(ey * 2 + 2 * pad));
    const ax = -cx + ex + pad, ay = -cy + ey + pad;
    hd.drawFrame(cv.getContext('2d'), frameName, ax, ay, unit);
    return { cv, ax, ay };
  }

  const SHEETS = ['q版/whale.png', 'q版/gpt.png', 'q版/claude.png', 'q版/gemini.png', 'q版/本鲸扮小克.png'];
  const PAD = 12, MARGIN = 12;
  const out = {}, stats = {};
  for (const rel of SHEETS) {
    const lay = index.sheets[rel];
    if (!lay) throw new Error('index 缺版面 ' + rel);
    if (!lay.frames?.[0]?.name?.startsWith('act_')) throw new Error(rel + ' 的帧不是 act_* 序列（先从 git 恢复 act 版 index 或重跑 split_cast），拒绝重建');
    const items = lay.frames.map((f) => {
      if (!hd.has(f.name)) throw new Error(`补丁图集缺帧 ${f.name}（${rel}），拒绝漏帧生成`);
      const { cv, ax, ay } = frameCanvas(f.name);
      return { name: f.name, row: f.row, col: f.col, cv, ax, ay };
    });
    const left = Math.max(...items.map((i) => i.ax)), right = Math.max(...items.map((i) => i.cv.width - i.ax));
    const top = Math.max(...items.map((i) => i.ay)), bottom = Math.max(...items.map((i) => i.cv.height - i.ay));
    const cellW = Math.ceil(left + right), cellH = Math.ceil(top + bottom);
    const cv = document.createElement('canvas');
    cv.width = 2 * MARGIN + lay.cols * cellW + (lay.cols - 1) * PAD;
    cv.height = 2 * MARGIN + lay.rows * cellH + (lay.rows - 1) * PAD;
    const ctx = cv.getContext('2d');
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    const frames = items.map((i) => {
      const dx = Math.round(MARGIN + i.col * (cellW + PAD) + left - i.ax);
      const dy = Math.round(MARGIN + i.row * (cellH + PAD) + top - i.ay);
      ctx.drawImage(i.cv, dx, dy);
      return { name: i.name, sheet: [dx, dy, i.cv.width, i.cv.height] };
    });
    out[rel] = { png: cv.toDataURL('image/png'), cell: [cellW, cellH], pad: PAD, margin: MARGIN, frames };
    stats[rel] = { total: items.length, w: cv.width, h: cv.height };
  }
  return { out, stats };
}, base);

await browser.close();
server.close();

const indexPath = path.join(ROOT, '人物/index.json');
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
for (const rel of Object.keys(result.out)) {
  const o = result.out[rel];
  const file = path.join(ROOT, '人物', rel);
  fs.writeFileSync(file, Buffer.from(o.png.split(',')[1], 'base64'));
  const lay = index.sheets[rel];
  lay.cell = o.cell; lay.pad = o.pad; lay.margin = o.margin;
  delete lay.note;
  const rects = Object.fromEntries(o.frames.map((f) => [f.name, f.sheet]));
  for (const f of lay.frames) f.sheet = rects[f.name];
  const st = result.stats[rel];
  console.log(`${rel} ${st.w}×${st.h} · ${st.total} 格 · cell ${o.cell} → ${fs.statSync(file).size} bytes`);
}
fs.writeFileSync(indexPath, JSON.stringify(index, null, 1));
console.log('QBAN_NATIVE_OK（386 格全部来自补丁图集原生帧；doubao.png 无高清帧，未动；grok/笨鱼静态图未动）');
