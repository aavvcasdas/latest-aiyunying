// 极简静态服务器：只服务构建产物 dist/，不做任何模块转换或依赖优化。
// 之所以不用 `vite` dev：dev 模式会做依赖预打包，并在每次重启后替换 hash，
// 浏览器缓存里的旧 hash 会拿到 504，模块图整体失效 → 页面只剩 :root 底色。
// 这里服务的是已经打包好的单文件，重启多少次都不会变。
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

import { fileURLToPath } from 'node:url'
const ROOT = fileURLToPath(new URL('./dist/', import.meta.url))
const PORT = Number(process.env.PORT ?? 5201)
const HOST = '0.0.0.0'

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.srt': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`)
    let path = decodeURIComponent(url.pathname)
    if (path.endsWith('/')) path += 'index.html'
    // 目录穿越防护
    const target = normalize(join(ROOT, path))
    if (!target.startsWith(ROOT)) {
      res.writeHead(403).end('forbidden')
      return
    }
    const info = await stat(target).catch(() => null)
    if (!info || !info.isFile()) {
      // 单页应用：任何未命中的路径回落到 index.html
      const index = await readFile(join(ROOT, 'index.html'))
      res.writeHead(200, {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-cache',
      }).end(index)
      return
    }
    const body = await readFile(target)
    res.writeHead(200, {
      'content-type': TYPES[extname(target).toLowerCase()] ?? 'application/octet-stream',
      'content-length': body.length,
      // 单文件产物，允许缓存但每次仍回源校验，避免重启后拿到旧内容
      'cache-control': 'no-cache',
    }).end(body)
  } catch (error) {
    res.writeHead(500).end(`server error: ${error.message}`)
  }
})

server.listen(PORT, HOST, () => {
  console.log(`static dist server → http://${HOST}:${PORT}/`)
  console.log(`root: ${ROOT}`)
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)))
}
