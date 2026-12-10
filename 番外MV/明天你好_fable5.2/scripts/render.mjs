// Deterministic frame capture, not real-time recording. Intermediate data stays in /tmp.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import puppeteer from 'puppeteer-core';
import chromium, { inflate } from '@sparticuz/chromium';

const root = path.resolve(import.meta.dirname, '..');
const arg = (key, fallback) => { const i = process.argv.indexOf(key); return i < 0 ? fallback : process.argv[i + 1]; };
const fps = Number(arg('--fps', '24'));
const width = Number(arg('--width', '1280'));
const height = Number(arg('--height', '720'));
const duration = 79.62;
if (![fps, width, height].every(n => Number.isFinite(n) && n > 0) || width % 2 || height % 2) throw Error('Invalid fps or dimensions');
const output = path.resolve(arg('--output', path.join(root, '成片/明天你好_fable5.2.mp4')));
if (fs.existsSync(output)) throw Error(`Refusing to overwrite ${output}`);
const ffmpeg = process.env.FFMPEG_BIN || 'ffmpeg';
if (spawnSync(ffmpeg, ['-version']).status !== 0) throw Error('Set FFMPEG_BIN to an available ffmpeg executable');
const html = fs.readFileSync(path.join(root, 'dist/index.html'));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mingtian-render-'));
const silent = path.join(tmp, 'silent.mp4');
const result = path.join(tmp, 'final.mp4');
const errors = [];
const started = Date.now();
const server = http.createServer((req, res) => { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(html); });
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
let browser, encoder;
const run = (args) => new Promise((resolve, reject) => {
  const p = spawn(ffmpeg, args, { stdio: ['ignore', 'ignore', 'pipe'] }); let log = '';
  p.stderr.on('data', data => { log = (log + data).slice(-12000); });
  p.on('error', reject); p.on('close', code => code === 0 ? resolve() : reject(Error(log)));
});
try {
  const binDir = path.resolve(root, 'node_modules/@sparticuz/chromium/bin');
  const libs = await inflate(path.join(binDir, 'al2023.tar.br'));
  process.env.LD_LIBRARY_PATH = `${libs}/lib:${process.env.LD_LIBRARY_PATH || ''}`;
  browser = await puppeteer.launch({ executablePath: await chromium.executablePath(), args: [...chromium.args, '--no-sandbox', '--enable-unsafe-swiftshader'], headless: true });
  const page = await browser.newPage();
  page.setDefaultTimeout(180000);
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  page.on('pageerror', error => { errors.push(String(error)); console.error('PAGE ERROR:', String(error)); });
  await page.goto(`http://127.0.0.1:${server.address().port}`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.__mv?.ready, { timeout: 180000 });
  await page.addStyleTag({ content: '[data-ui]{display:none!important}*{cursor:none!important;transition:none!important;animation:none!important}' });
  const count = Math.ceil(duration * fps);
  console.log(JSON.stringify({ state: 'ready', fps, width, height, duration, frames: count, tmp }));
  const ffLog = fs.openSync(path.join(tmp, 'encode.log'), 'w');
  encoder = spawn(ffmpeg, ['-y', '-v', 'warning', '-f', 'image2pipe', '-framerate', String(fps), '-vcodec', 'png', '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p', silent], { stdio: ['pipe', 'ignore', ffLog] });
  let encodeError;
  encoder.on('error', e => { encodeError = e; });
  encoder.stdin.on('error', e => { encodeError = e; });
  const encoded = new Promise((resolve, reject) => encoder.on('close', code => code === 0 ? resolve() : reject(Error(`Encoder exit ${code}; see ${tmp}/encode.log`))));
  encoded.catch(() => {});
  for (let i = 0; i < count; i++) {
    if (encodeError) throw encodeError;
    await page.evaluate(t => window.__mv.seek(t), i / fps);
    const image = await page.screenshot({ type: 'png', optimizeForSpeed: true });
    if (!encoder.stdin.write(image)) await once(encoder.stdin, 'drain');
    if (i % (fps * 5) === 0) fs.writeFileSync(path.join(tmp, `sample-${String(i).padStart(5, '0')}.png`), image);
    if (errors.length) throw Error(errors.join('\n'));
    if (i % fps === 0 || i === count - 1) {
      const progress = { frame: i + 1, total: count, percent: +((i + 1) / count * 100).toFixed(2), elapsed_s: +((Date.now() - started) / 1000).toFixed(1) };
      fs.writeFileSync(path.join(tmp, 'progress.json'), JSON.stringify(progress)); console.log(JSON.stringify(progress));
    }
  }
  encoder.stdin.end(); await encoded;
  await browser.close(); browser = null;
  await run(['-y', '-v', 'error', '-i', silent, '-i', path.join(root, 'src/mv/assets/song.mp3'), '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(duration), '-movflags', '+faststart', result]);
  // Full decode catches truncated output and corrupt frames before publishing.
  await run(['-v', 'error', '-i', result, '-f', 'null', '-']);
  if (fs.statSync(result).size >= 100 * 1024 * 1024) throw Error('Output exceeds repository single-file size limit');
  fs.mkdirSync(path.dirname(output), { recursive: true }); fs.copyFileSync(result, output);
  const report = { fps, width, height, duration, frames: count, bytes: fs.statSync(output).size, elapsed_s: (Date.now() - started) / 1000, page_errors: errors, full_decode: 'passed', human_review: 'not completed', output: path.relative(root, output) };
  fs.writeFileSync(path.join(root, 'render-report.json'), JSON.stringify(report, null, 2) + '\n');
  console.log('COMPLETE', JSON.stringify(report));
} finally {
  if (browser) await browser.close();
  if (encoder && encoder.exitCode === null) encoder.kill('SIGTERM');
  server.close();
}
