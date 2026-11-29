import puppeteer from 'puppeteer';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q, r) => { r.setHeader('Content-Type', 'text/html'); r.end(fs.readFileSync('dist/index.html')); }).listen(8766);
fs.rmSync('/tmp/dl', { recursive: true, force: true }); fs.mkdirSync('/tmp/dl', { recursive: true });
const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage(); await page.setViewport({ width: 1280, height: 720 });
page.on('pageerror', e => console.log('PAGEERR', e.message));
page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 200)); });
const client = await page.createCDPSession();
await client.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: '/tmp/dl' });
await page.goto('http://localhost:8766/', { waitUntil: 'load' });
await page.waitForFunction(() => window.__mv && window.__mv.ready(), { timeout: 60000 });
await page.evaluate(() => { const c = document.querySelector('.mv-cover'); if (c) c.style.display = 'none'; });
await page.click('.mv-export');
console.log('export started at', new Date().toISOString());
for (let i = 0; i < 40; i++) {
  await new Promise(r => setTimeout(r, 8000));
  const st = await page.evaluate(() => {
    const b = document.querySelector('.mv-export'); const t = document.querySelector('.mv-exp-title');
    const bar = document.querySelector('.mv-exp-bar > div'); const err = document.querySelector('.mv-err');
    return { btn: b?.textContent, title: t?.textContent || null, pct: bar?.style.width || null, err: err?.textContent || null, overlay: !!t };
  });
  const files = fs.readdirSync('/tmp/dl');
  console.log(`t+${(i + 1) * 8}s`, JSON.stringify(st), 'files:', files.join(','));
  if (!st.overlay && i > 1) { console.log('DONE'); break; }
}
setTimeout(() => process.exit(0), 1000);
await browser.close(); srv.close();
