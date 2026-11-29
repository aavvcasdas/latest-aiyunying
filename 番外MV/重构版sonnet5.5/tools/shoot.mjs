import puppeteer from 'puppeteer';
import http from 'http'; import fs from 'fs'; import path from 'path';
const dist = process.argv[2]; const times = process.argv.slice(3).map(Number);
fs.mkdirSync('/tmp/shots', { recursive: true });
const srv = http.createServer((req, res) => { res.setHeader('Content-Type', 'text/html'); res.end(fs.readFileSync(path.join(dist, 'index.html'))); }).listen(8765);
const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage(); await page.setViewport({ width: 1280, height: 720 });
page.on('pageerror', e => console.log('PAGEERR', e.message)); page.on('console', m => { if (m.type()==='error') console.log('CONSOLE', m.text().slice(0,300)); });
await page.goto('http://localhost:8765/', { waitUntil: 'load' });
await page.waitForFunction(() => window.__mv && window.__mv.ready(), { timeout: 60000 });
await new Promise(r => setTimeout(r, 800));
await page.evaluate(() => { const c = document.querySelector('.mv-cover'); if (c) c.style.display = 'none'; });
for (const t of times) { await page.evaluate(t => window.__mv.seek(t), t); await new Promise(r => setTimeout(r, 900)); await page.screenshot({ path: `/tmp/shots/s_${t.toFixed(1)}.jpg`, quality: 70 }); console.log('shot', t); }
await browser.close(); srv.close();
