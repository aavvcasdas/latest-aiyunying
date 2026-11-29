import puppeteer from 'puppeteer'; import fs from 'fs';
const out = process.argv[2]; const names = process.argv.slice(3);
const files = names.map(n => `/tmp/shots/s_${Number(n).toFixed(1)}.jpg`);
const imgs = files.map((f, i) => `<div style="position:relative"><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}" style="width:640px;height:360px;display:block"><span style="position:absolute;left:4px;top:4px;color:#0f0;font:18px monospace;background:#000a;padding:0 4px">${names[i]}s</span></div>`).join('');
const b = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] }); const p = await b.newPage();
await p.setViewport({ width: 1284, height: 364 * Math.ceil(files.length / 2) });
await p.setContent(`<body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(2,640px);gap:4px">${imgs}</body>`);
await p.screenshot({ path: out, quality: 62 }); await b.close();
