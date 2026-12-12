import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'dist');
const port = Number(process.env.PORT || 5202);
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.zip':'application/zip', '.md':'text/markdown; charset=utf-8', '.csv':'text/csv; charset=utf-8', '.txt':'text/plain; charset=utf-8', '.py':'text/plain; charset=utf-8' };

createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = join(root, normalize(p).replace(/^(\.\.[/\\])+/, ''));
    if (!file.startsWith(root)) { res.writeHead(403); return res.end('forbidden'); }
    let target = file;
    try { await stat(target); } catch { target = join(root, 'index.html'); }
    const body = await readFile(target);
    res.writeHead(200, { 'content-type': types[extname(target).toLowerCase()] || 'application/octet-stream', 'access-control-allow-origin': '*' });
    res.end(body);
  } catch (e) { res.writeHead(500); res.end(String(e)); }
}).listen(port, '0.0.0.0', () => console.log(`审计报告站: http://0.0.0.0:${port}`));
