#!/usr/bin/env node
// 【已停用，勿直接跑】原本把 人物/q版/<角色>.png 按补丁高清帧同尺寸重画；五张表现已改为素材包动作表
// （人物/<角色>/动作表.png）字节原样替换（姿势表布局、index 条目已按姿势矩形重做）。本工具只认旧
// 人物/index.json 的 act_* 序列格，入口处有守卫会直接拒绝并退出，不会覆盖动作表。留作历史工具。
// Grok / 笨鱼是 q版 目录里的独立静态图，与图集无关，不动。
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
  const atlasImg = await loadImg('/人物/atlas.png');
  const hd = createHdCharacters(DATA, hdImg);

  // 与 engine/hd.ts 相同的取框数学：把一帧画到临时画布（原生分辨率，含旋转/缩放烘焙）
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
    hd.drawFrame(cv.getContext('2d'), frameName, -cx + ex + pad, -cy + ey + pad, unit);
    return cv;
  }

  const SHEETS = ['q版/whale.png', 'q版/gpt.png', 'q版/claude.png', 'q版/gemini.png', 'q版/本鲸扮小克.png'];
  const out = {};
  const stats = {};
  for (const rel of SHEETS) {
    const lay = index.sheets[rel];
    if (!lay) throw new Error('index 缺版面 ' + rel);
    if (!lay.frames?.[0]?.name?.startsWith('act_')) throw new Error(rel + ' 已是素材包动作表(姿势格)，本工具只处理旧 act 序列格，拒绝覆盖');
    const oldImg = await loadImg('/人物/' + rel);
    const cv = document.createElement('canvas');
    cv.width = oldImg.naturalWidth; cv.height = oldImg.naturalHeight;
    const ctx = cv.getContext('2d');
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    let nHd = 0, nLegacy = 0;
    for (const f of lay.frames) {
      const [sx, sy, w, h] = f.sheet;
      if (hd.has(f.name)) {
        ctx.drawImage(frameCanvas(f.name), sx, sy, w, h);
        nHd++;
      } else {
        const [ax, ay, aw, ah] = f.atlas;
        ctx.drawImage(atlasImg, ax, ay, aw, ah, sx, sy, w, h);
        nLegacy++;
      }
    }
    out[rel] = cv.toDataURL('image/png');
    stats[rel] = { total: lay.frames.length, hd: nHd, legacy: nLegacy, w: cv.width, h: cv.height };
  }
  return { out, stats };
}, base);

await browser.close();
server.close();

for (const [rel, dataUrl] of Object.entries(result.out)) {
  const file = path.join(ROOT, '人物', rel);
  fs.writeFileSync(file, Buffer.from(dataUrl.split(',')[1], 'base64'));
  const st = result.stats[rel];
  console.log(`${rel} ${st.w}×${st.h} · ${st.total} 格（高清 ${st.hd} / 旧图兜底 ${st.legacy}）→ ${fs.statSync(file).size} bytes`);
}
console.log('QBAN_HD_OK（doubao.png 无高清帧，未动；grok/笨鱼静态图未动）');
