// 阶段二：本地起 HTTP 服务提供帧与音频，页面内按 24fps 实时推帧录制。
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const root = process.argv[2] || process.cwd();
const outPath = process.argv[3] || path.join(root, '成片/把回忆拼好完整版2d.mp4');
const FPS = 24, W = 1280, H = 720;
const dir = path.join(root, 'tmp/frames');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg')).sort();
console.log(`帧数 ${files.length}`);

const PAGE = `<!doctype html><meta charset=utf-8><body><script>
window.run = async (FPS, W, H, count) => {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const imgs = new Array(count);
  for (let i = 0; i < count; i++) {
    const im = new Image();
    im.src = '/f/' + String(i).padStart(6, '0') + '.jpg';
    imgs[i] = im;
  }
  await Promise.all(imgs.map(im => im.decode().catch(() => {})));
  const stream = c.captureStream(0);
  const vt = stream.getVideoTracks()[0];
  const ac = new AudioContext(); await ac.resume();
  const ab = await (await fetch('/audio.mp3')).arrayBuffer();
  const buf = await ac.decodeAudioData(ab);
  const srcNode = ac.createBufferSource(); srcNode.buffer = buf;
  const dest = ac.createMediaStreamDestination(); srcNode.connect(dest);
  for (const t of dest.stream.getAudioTracks()) stream.addTrack(t);
  const mime = ['video/mp4;codecs=avc1.42E01E','video/mp4'].find(m => MediaRecorder.isTypeSupported(m));
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4_000_000 });
  const chunks = []; rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  const done = new Promise(r => { rec.onstop = r; });
  rec.start(); srcNode.start();
  const slot = 1000 / FPS, start = performance.now();
  for (let i = 0; i < count; i++) {
    ctx.drawImage(imgs[i], 0, 0, W, H);
    vt.requestFrame?.();
    if (i % (FPS * 10) === 0) console.log('ENC ' + i + '/' + count);
    const due = start + (i + 1) * slot;
    const w = due - performance.now();
    if (w > 0) await new Promise(r => setTimeout(r, w));
  }
  await new Promise(r => setTimeout(r, 500));
  rec.stop(); await done;
  const blob = new Blob(chunks, { type: mime });
  const u8 = new Uint8Array(await blob.arrayBuffer());
  window.__out = u8;
  return { mime, size: u8.length, audioDur: buf.duration };
};
</script>`;

const server = http.createServer((q, s) => {
  if (q.url === '/audio.mp3') {
    s.setHeader('content-type', 'audio/mpeg');
    return s.end(fs.readFileSync(path.join(root, 'src/mv/assets/memories.mp3')));
  }
  if (q.url.startsWith('/f/')) {
    const n = q.url.slice(3);
    const f = path.join(dir, n);
    if (fs.existsSync(f)) { s.setHeader('content-type', 'image/jpeg'); return s.end(fs.readFileSync(f)); }
    s.statusCode = 404; return s.end();
  }
  s.setHeader('content-type', 'text/html; charset=utf-8');
  s.end(PAGE);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));

const b = await puppeteer.launch({ executablePath: '/tmp/chromium', args: chromium.args, headless: 'shell', protocolTimeout: 7200000 });
const pg = await b.newPage();
pg.on('console', m => { const t = m.text(); if (t.startsWith('ENC')) console.log(t); });
pg.on('pageerror', e => console.error('[err]', e.message));
await pg.setViewport({ width: W, height: H });
await pg.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'load' });
const t0 = Date.now();
const r = await pg.evaluate((FPS, W, H, n) => window.run(FPS, W, H, n), FPS, W, H, files.length);
fs.mkdirSync(path.dirname(outPath), { recursive: true });
// 分块把 400MB 级的字节取回来，避免单次序列化把渲染进程撑爆
const CHUNK = 4 * 1024 * 1024;
const fd = fs.openSync(outPath, 'w');
for (let off = 0; off < r.size; off += CHUNK) {
  const b64 = await pg.evaluate((off, len) => {
    const u8 = window.__out.subarray(off, off + len);
    let s = ''; const C = 0x8000;
    for (let i = 0; i < u8.length; i += C) s += String.fromCharCode.apply(null, u8.subarray(i, i + C));
    return btoa(s);
  }, off, Math.min(CHUNK, r.size - off));
  fs.writeSync(fd, Buffer.from(b64, 'base64'));
  if (off % (CHUNK * 8) === 0) console.log('  取回', (off / 1048576).toFixed(0), '/', (r.size / 1048576).toFixed(0), 'MB');
}
fs.closeSync(fd);
console.log(`完成 ${outPath}  ${r.mime}  ${r.size} B  音轨 ${r.audioDur.toFixed(2)}s  耗时 ${((Date.now()-t0)/60000).toFixed(1)} 分钟`);
await b.close(); server.close();
