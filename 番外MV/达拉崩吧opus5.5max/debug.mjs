import puppeteer from 'puppeteer-core';
import chromium, { inflate } from '@sparticuz/chromium';
import path from 'node:path';

const ROOT = '/home/user/latest-aiyunying';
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
page.on('pageerror', (e) => console.error('PAGE_ERROR', String(e).slice(0, 500)));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.error('CONSOLE', m.type(), m.text().slice(0, 300)); });
page.on('requestfailed', (r) => console.error('REQ_FAIL', r.url(), r.failure()?.errorText));
await page.goto('http://127.0.0.1:5183/', { waitUntil: 'networkidle0', timeout: 180000 });
for (let i = 0; i < 20; i++) {
  await new Promise((r) => setTimeout(r, 10000));
  const st = await page.evaluate(() => ({
    ready: window.__mv?.ready ?? false,
    hasMv: !!window.__mv,
    hasCanvas: !!document.querySelector('canvas'),
  }));
  console.log('tick', i, JSON.stringify(st));
  if (st.ready) break;
}
const info = await page.evaluate(() => ({
  webgl: (() => { try { const c = document.createElement('canvas'); return !!c.getContext('webgl2') || !!c.getContext('webgl'); } catch (e) { return String(e); } })(),
}));
console.log('WEBGL', JSON.stringify(info));
await browser.close();
