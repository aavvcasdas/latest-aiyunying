// 渲染《达拉崩吧》opus5.5max（Claude 重构版 · 软3D 童话剧场）
// 用法（仓库根目录）：
//   1. 先启动预览：cd 番外MV/达拉崩吧opus5.5max/源码 && npm run dev -- -p 5183
//   2. node 番外MV/达拉崩吧opus5.5max/render.mjs --check   # 只做预检
//   3. node 番外MV/达拉崩吧opus5.5max/render.mjs           # 逐帧渲染 + 编码
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import puppeteer from 'puppeteer-core';
import chromium, { inflate } from '@sparticuz/chromium';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(DIR, '../..');
const SRC = path.join(DIR, '源码');
const TMP = '/tmp/dala-opus55max-render';
const OUT = path.join(DIR, '成片');
const PORT = 5183;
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
page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('/api/') && !m.text().includes('Failed to load resource')) errors.push(m.text()); });
page.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('favicon.ico') && !r.url().includes('/api/')) errors.push(`HTTP ${r.status} ${r.url()}`); });

const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const FFMPEG = path.join(BIN, 'ffmpeg');
const FFPROBE = path.join(BIN, 'ffprobe');
try {
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle0', timeout: 180000 });
  await page.waitForFunction(() => window.__mv?.ready === true, { timeout: 180000 });
  await page.evaluate(() => document.fonts.ready);
  const meta = await page.evaluate(() => ({
    dur: window.__mv.dur,
    fps: window.__mv.fps,
    shots: window.__mv.shots.map((s) => ({ id: s.id, t0: s.t0, t1: s.t1 })),
  }));
  if (meta.dur !== 132.77) throw new Error('Timeline duration mismatch: ' + meta.dur);
  if (errors.length) throw new Error('页面报错: ' + JSON.stringify(errors.slice(0, 5)));
  console.log('CHECK_OK', JSON.stringify({ duration: meta.dur, fps: meta.fps, shots: meta.shots.length, errors: 0 }));

  if (process.argv.includes('--check')) {
    // 抽一张样帧验证渲染
    const png = await page.evaluate((t) => window.__mv.render(t, true, 1920, 1080), 60);
    const buf = Buffer.from(png.split(',')[1], 'base64');
    fs.writeFileSync(path.join(TMP, 'sample.png'), buf);
    console.log('SAMPLE_OK', buf.length);
    await browser.close();
    process.exit(0);
  }

  const DUR = meta.dur;
  const FPS = meta.fps;
  const N = Math.round(DUR * FPS);
  const audio = path.join(SRC, 'public/audio/dalabengba.mp3');
  const outMp4 = path.join(OUT, '达拉崩吧opus5.5max.mp4');
  const enc = spawn(FFMPEG, [
    '-y', '-f', 'image2pipe', '-vcodec', 'png', '-r', String(FPS), '-i', 'pipe:0',
    '-i', audio,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '23',
    '-maxrate', '7000k', '-bufsize', '14000k', '-pix_fmt', 'yuv420p',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '44100',
    '-t', DUR.toFixed(3), '-movflags', '+faststart', outMp4,
  ], { stdio: ['pipe', 'inherit', 'inherit'], env });
  enc.stdin.on('error', () => {});
  let done = 0;
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    const t = i / FPS;
    const png = await page.evaluate((tt) => window.__mv.render(tt, true, 1920, 1080), t);
    const buf = Buffer.from(png.split(',')[1], 'base64');
    if (!enc.stdin.write(buf)) await new Promise((r) => enc.stdin.once('drain', r));
    done++;
    if (done % 150 === 0 || done === N) {
      console.log(`FRAME ${done} / ${N} ${new Date().toISOString()}`);
    }
  }
  enc.stdin.end();
  const rc = await new Promise((r) => enc.on('close', r));
  if (rc !== 0) throw new Error('ffmpeg exited with ' + rc);
  const outBuf = fs.readFileSync(outMp4);
  const probe = execFileSync(FFPROBE, ['-v', 'error',
    '-show_entries', 'format=duration,size',
    '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate',
    '-of', 'json', outMp4]).toString();
  const qa = {
    schema: 1,
    output: '达拉崩吧opus5.5max.mp4',
    sha256: sha(outBuf),
    bytes: outBuf.length,
    ...JSON.parse(probe),
    audio: '源码/public/audio/dalabengba.mp3（自 番外MV/达拉崩吧/dalabengba.mp4 抽取的原曲音轨）',
    source: '达拉崩吧opus5.5max.zip（Claude 重构版，软3D 童话剧场）',
    deterministicSeek: false,
    browserErrors: errors,
    human_sign_off: false,
    full_listening_review: false,
  };
  fs.writeFileSync(path.join(OUT, 'qa.json'), JSON.stringify(qa, null, 2));
  console.log('RENDER_OK', outMp4, outBuf.length, `耗时 ${((Date.now() - t0) / 1000).toFixed(0)}s`);
} catch (e) {
  console.error('FAIL', e);
  process.exitCode = 1;
} finally {
  await browser.close().catch(() => {});
}
