// 渲染《逃离童话镇》fable5.22d 版。
// 用法（仓库根目录）：
//   1. 先启动预览：node_modules/.bin/vite --config 番外MV/逃离童话镇_fable5.22d/源码/vite.config.ts
//   2. node 番外MV/逃离童话镇_fable5.22d/render.mjs --check   # 只做预检
//   3. node 番外MV/逃离童话镇_fable5.22d/render.mjs           # 逐帧渲染 + 编码
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import crypto from 'node:crypto';
import pngjs from 'pngjs';
const { PNG } = pngjs;
import puppeteer from 'puppeteer-core';
import chromium, { inflate } from '@sparticuz/chromium';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(DIR, '../..');
const TMP = '/tmp/escape-fable522d-render';
const OUT = path.join(DIR, '成片');
const PORT = 5182;
fs.mkdirSync(TMP, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });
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
const errors = [];
page.on('pageerror', (e) => { errors.push(String(e)); console.error('PAGE_ERROR', String(e)); });
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('favicon.ico')) errors.push(`HTTP ${r.status()} ${r.url()}`); });
// 记录实际画到画布上的文字及其字体
await page.evaluateOnNewDocument(() => {
  window.__renderTexts = [];
  for (const method of ['fillText', 'strokeText']) {
    const original = CanvasRenderingContext2D.prototype[method];
    CanvasRenderingContext2D.prototype[method] = function (...args) {
      try { window.__renderTexts.push({ t: String(args[0]), f: this.font }); } catch { /* noop */ }
      return original.apply(this, args);
    };
  }
});
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
try {
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle0', timeout: 180000 });
  await page.waitForFunction(() => window.__mv?.ready === true, { timeout: 180000 });
  await page.evaluate(() => document.fonts.ready);
  const meta = await page.evaluate(() => ({
    duration: window.__mv.duration,
    shots: window.__mv.shots,
    fonts: ['Serif', 'Hei', 'Brush', 'Dot', 'UI', 'Play'].map((n) => document.fonts.check(`400 40px "MV ${n}"`)),
    cw: window.__mv.png().length,
  }));
  if (meta.duration !== 109.2) throw new Error('Timeline duration mismatch: ' + meta.duration);
  if (meta.fonts.some((v) => !v)) throw new Error('Font preflight failed: ' + JSON.stringify(meta.fonts));
  const frame = async (t) => {
    await page.evaluate((tt) => window.__mv.frame(tt), t);
    const png = await page.evaluate(() => window.__mv.png());
    return Buffer.from(png.split(',')[1], 'base64');
  };
  // 逐镜正序 / 逆序确定性检查
  const checkpoints = meta.shots.map(([id, a]) => ({ id, t: a + 0.5 }));
  const first = {};
  for (const c of checkpoints) {
    const png = await frame(c.t);
    first[c.id] = sha(png);
    fs.writeFileSync(path.join(TMP, `forward-${c.id}.png`), png);
  }
  const raster = [];
  for (const c of [...checkpoints].reverse()) {
    const png = await frame(c.t);
    const a = PNG.sync.read(fs.readFileSync(path.join(TMP, `forward-${c.id}.png`)));
    const b = PNG.sync.read(png);
    let sum = 0, max = 0, above = 0;
    for (let i = 0; i < a.data.length; i++) { if (i % 4 === 3) continue; const d = Math.abs(a.data[i] - b.data[i]); sum += d; max = Math.max(max, d); if (d > 16) above++; }
    raster.push({ id: c.id, exact: sha(png) === first[c.id], mean: sum / (a.width * a.height * 3), max, channelsAbove16: above });
    if (sha(png) !== first[c.id]) fs.writeFileSync(path.join(TMP, `reverse-${c.id}.png`), png);
  }
  fs.writeFileSync(path.join(TMP, 'determinism.json'), JSON.stringify(raster, null, 2));
  const bad = raster.filter((r) => !r.exact);
  if (bad.length) console.warn('DETERMINISM_WARNING', JSON.stringify(bad));
  const texts = await page.evaluate(() => window.__renderTexts);
  fs.writeFileSync(path.join(TMP, 'render_texts.json'), JSON.stringify(texts));
  const glyphs = [...new Set(texts.map((x) => x.t).join('').replace(/\s/g, ''))].join('');
  fs.writeFileSync(path.join(TMP, 'glyphs.txt'), glyphs);
  // 分镜总览（每镜一格）
  const sheet = await page.evaluate((times) => window.__mv.sheet(times, 6, 480), checkpoints.map((c) => c.t));
  fs.writeFileSync(path.join(OUT, '分镜总览.jpg'), Buffer.from(sheet.split(',')[1], 'base64'));
  if (process.argv.includes('--check')) {
    console.log('CHECK_OK', JSON.stringify({ duration: meta.duration, shots: meta.shots.length, fonts: true, determinism: bad.length === 0 }));
  } else {
    console.log('ENCODE_START');
    const output = path.join(OUT, '逃离童话镇_fable5.22d.mp4');
    const log = fs.openSync(path.join(TMP, 'ffmpeg.log'), 'w');
    const song = path.join(DIR, '源码/src/assets/song.mp3');
    const ff = spawn(path.join(BIN, 'ffmpeg'), [
      '-y', '-f', 'image2pipe', '-vcodec', 'png', '-r', '30', '-i', 'pipe:0',
      '-i', song,
      '-map', '0:v:0', '-map', '1:a:0',
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '23', '-maxrate', '7000k', '-bufsize', '14000k', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '192k', '-t', '109.2',
      '-movflags', '+faststart', output,
    ], { env, stdio: ['pipe', 'ignore', log] });
    let ffError;
    ff.on('error', (e) => { ffError = e; });
    ff.stdin.on('error', (e) => { ffError = e; });
    const done = once(ff, 'exit');
    const total = Math.round(meta.duration * 30);
    for (let i = 0; i < total; i++) {
      if (ffError) throw ffError;
      await frame(i / 30);
      const png = await page.evaluate(() => window.__mv.png());
      const buf = Buffer.from(png.split(',')[1], 'base64');
      if (!ff.stdin.write(buf)) await once(ff.stdin, 'drain');
      if (i % 150 === 0) console.log('FRAME', i, '/', total, new Date().toISOString());
      if (errors.length) throw new Error(errors.join('\n'));
    }
    ff.stdin.end();
    const [code] = await done;
    fs.closeSync(log);
    if (code !== 0) throw new Error('FFmpeg failed ' + code);
    const probe = JSON.parse(execFileSync(path.join(BIN, 'ffprobe'), ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', output], { env, encoding: 'utf8' }));
    const video = probe.streams.find((s) => s.codec_type === 'video');
    const audio = probe.streams.find((s) => s.codec_type === 'audio');
    if (!audio || video.width !== 1920 || video.height !== 1080 || Number(video.nb_frames) !== total || Math.abs(Number(probe.format.duration) - 109.2) > 0.1) {
      throw new Error('Bad encoded output: ' + JSON.stringify({ w: video.width, h: video.height, n: video.nb_frames, d: probe.format.duration }));
    }
    if (fs.statSync(output).size >= 100 * 1024 * 1024) throw new Error('Output exceeds repository single-file cap');
    fs.writeFileSync(path.join(OUT, 'qa.json'), JSON.stringify({
      schema: 1, output: path.basename(output),
      sha256: sha(fs.readFileSync(output)), bytes: fs.statSync(output).size,
      width: 1920, height: 1080, fps: 30, frames: total, duration: Number(probe.format.duration),
      audio: { codec: audio.codec_name, sampleRate: audio.sample_rate, channels: audio.channels, source: '源码/src/assets/song.mp3（逃离童话镇 (2).mp3，截 0–109.2s）' },
      deterministicSeek: bad.length === 0, glyphCount: glyphs.length,
      browserErrors: errors, human_sign_off: false, full_listening_review: false,
      shots: meta.shots,
    }, null, 2) + '\n');
    console.log('RENDER_OK', output, fs.statSync(output).size);
  }
} finally {
  await browser.close();
}
