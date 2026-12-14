import { mkdtemp, rename, rm, writeFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const width = 1280,
  height = 720,
  fps = 24
const directory = await mkdtemp('.render-')
const server = await createServer({ server: { host: '127.0.0.1', port: 5218, hmr: false }, logLevel: 'error' })
await server.listen()
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
let encoder
try {
  const page = await browser.newPage({ viewport: { width, height } })
  page.on('console', m => {
    if (m.type() === 'error') console.error(m.text())
  })
  await page.route('**/render.html', route =>
    route.fulfill({ contentType: 'text/html', body: '<!doctype html><meta charset="utf-8">' })
  )
  await page.goto(`${server.resolvedUrls.local[0]}render.html`)
  const duration = await page.evaluate(
    async ({ width, height }) => {
      const { projector } = await import('/src/film/projector.ts')
      const { loadCast } = await import('/src/film/cast.ts')
      const { lyrics, currentLine, duration } = await import('/src/film/score.ts')
      for (const [family, file, weight] of [
        ['Song', 'lyrics', '600'],
        ['Brush', 'title', '800'],
        ['Cute', 'cute', '700'],
      ]) {
        const font = new FontFace(family, `url(/src/media/fonts/${file}.woff2)`, { weight })
        document.fonts.add(await font.load())
      }
      const canvas = document.createElement('canvas')
      const light = document.createElement('canvas')
      const reel = projector(canvas, light, await loadCast())
      reel.renderer.setSize(width, height, false)
      reel.stage.resize(width, height, 1)
      const output = document.createElement('canvas')
      output.width = width
      output.height = height
      const g = output.getContext('2d', { alpha: false, willReadFrequently: true })
      const shade = g.createLinearGradient(0, 0, 0, height)
      shade.addColorStop(0, '#16376614')
      shade.addColorStop(0.17, '#16376600')
      shade.addColorStop(0.74, '#01112e00')
      shade.addColorStop(1, '#011d4c6c')
      window.poster = (w, h) => {
        reel.stage.sky.clearCache()
        reel.renderer.setSize(w, h, false)
        reel.stage.resize(w, h, 1)
        reel.project(0.3, 0, true)
        output.width = w
        output.height = h
        g.drawImage(canvas, 0, 0)
        g.drawImage(light, 0, 0)
        return output.toDataURL('image/webp', 0.93).split(',')[1]
      }
      // Advance by frame number, not wall time, so encoding can run on a slow machine.
      window.frame = t => {
        reel.project(t)
        g.drawImage(canvas, 0, 0)
        g.drawImage(light, 0, 0)
        g.fillStyle = shade
        g.fillRect(0, 0, width, height)
        const line = lyrics[currentLine(t)]
        g.save()
        g.textAlign = 'center'
        g.fillStyle = 'white'
        g.shadowColor = '#03163c'
        g.shadowBlur = 8
        g.shadowOffsetY = 2
        if (line) {
          g.font = '600 31px Song'
          const n = line.text.length
          for (let i = 0; i < n; i++) {
            const dt = t - line.times[i]
            const x = width / 2 + (i - (n - 1) / 2) * 35
            const y = height * 0.896 - 3 * Math.sin(Math.PI * Math.min(1, Math.max(0, dt / 0.32)))
            g.fillStyle = dt >= 0 ? '#fff3b8' : 'white'
            g.fillText(line.text[i], x, y)
            g.fillText(line.text[i], x, y)
          }
        } else if (t >= 178.77) {
          g.translate(0.303 * width, 0.43 * height)
          g.rotate(-0.098)
          g.shadowColor = '#106fbc96'
          g.font = '800 118px Brush'
          g.fillText('把回忆', -54, 0)
          g.fillText('拼好给你', 29, 126)
          g.beginPath()
          g.moveTo(-191, 178)
          g.quadraticCurveTo(-21, 142, 196, 171)
          g.quadraticCurveTo(-21, 151, -191, 186)
          g.fill()
        }
        g.restore()
        return output.toDataURL('image/jpeg', 0.94).split(',')[1]
      }
      return duration
    },
    { width, height }
  )

  encoder = spawn(
    process.env.FFMPEG || 'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-f',
      'image2pipe',
      '-framerate',
      String(fps),
      '-c:v',
      'mjpeg',
      '-i',
      'pipe:0',
      '-i',
      'src/media/audio/memories.mp3',
      '-map',
      '0:v:0',
      '-map',
      '1:a:0',
      '-c:v',
      'libx264',
      '-threads',
      '2',
      '-preset',
      'fast',
      '-crf',
      '21',
      '-maxrate',
      '2050k',
      '-bufsize',
      '4100k',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-movflags',
      '+faststart',
      '-t',
      String(duration),
      `${directory}/Memories.mp4`,
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] }
  )
  const finished = once(encoder, 'close')
  const start = Date.now()
  const frames = Math.ceil(duration * fps)
  for (let i = 0; i < frames; i++) {
    if (encoder.exitCode !== null) throw Error(`Encoder stopped at ${i}`)
    const data = await page.evaluate(t => window.frame(t), i / fps)
    if (!encoder.stdin.write(Buffer.from(data, 'base64'))) await once(encoder.stdin, 'drain')
    if (i % 120 === 0) console.log(`${i}/${frames} frames | ${(Date.now() - start) / 1000} seconds`)
  }
  encoder.stdin.end()
  const [code] = await finished
  if (code !== 0) throw Error(`FFmpeg exited with ${code}`)
  await rename(`${directory}/Memories.mp4`, 'public/Memories.mp4')
  for (const [name, w, h] of [
    ['cover', 1536, 930],
    ['portrait', 657, 1380],
  ]) {
    const data = await page.evaluate(([w, h]) => window.poster(w, h), [w, h])
    await writeFile(`src/media/${name}.webp`, Buffer.from(data, 'base64'))
  }
  console.log('Rendered', frames, 'frames')
} finally {
  if (encoder?.exitCode === null) encoder.kill()
  await browser.close()
  await server.close()
  await rm(directory, { recursive: true, force: true })
}
