import { ArrayBufferTarget, Muxer } from 'mp4-muxer'
import { loadCast } from './cast'
import { projector } from './projector'
import { currentLine, duration as fullDuration, lyrics } from './score'
import songUrl from '../media/audio/memories.mp3'

export type ExportPreset = {
  id: '540p' | '720p' | '1080p'
  label: string
  hint: string
  width: number
  height: number
  fps: number
  bitrate: number
}

export const EXPORT_PRESETS: ExportPreset[] = [
  { id: '540p', label: '540p 快速', hint: '960×540 · 24fps', width: 960, height: 540, fps: 24, bitrate: 1_800_000 },
  { id: '720p', label: '720p 推荐', hint: '1280×720 · 24fps', width: 1280, height: 720, fps: 24, bitrate: 3_600_000 },
  { id: '1080p', label: '1080p 高清', hint: '1920×1080 · 30fps', width: 1920, height: 1080, fps: 30, bitrate: 6_500_000 },
]

export type ExportProgress = {
  phase: 'preparing' | 'rendering' | 'encoding-audio' | 'finalizing' | 'done'
  frame: number
  total: number
  percent: number
  elapsedSec: number
  etaSec: number | null
  codecLabel: string
  preview?: HTMLCanvasElement
}

export type ExportOptions = {
  preset: ExportPreset
  startSec: number
  endSec: number
  subtitles: boolean
  signal: AbortSignal
  onProgress: (p: ExportProgress) => void
}

export type ExportResult = {
  blob: Blob
  filename: string
  codecLabel: string
}

function drawOverlay(g: CanvasRenderingContext2D, width: number, height: number, t: number, subtitles: boolean) {
  const shade = g.createLinearGradient(0, 0, 0, height)
  shade.addColorStop(0, '#16376614')
  shade.addColorStop(0.18, '#16376600')
  shade.addColorStop(0.74, '#01112e00')
  shade.addColorStop(1, '#011d4c78')
  g.fillStyle = shade
  g.fillRect(0, 0, width, height)

  if (!subtitles && t < 178.77) return
  const line = lyrics[currentLine(t)]
  g.save()
  g.textAlign = 'center'
  g.shadowColor = '#03163c'
  g.shadowBlur = Math.max(4, height * 0.012)
  g.shadowOffsetY = Math.max(1, height * 0.003)
  if (line && subtitles) {
    const fontSize = Math.round(height * 0.044)
    const step = fontSize * 1.12
    g.font = `600 ${fontSize}px Song, WhaleUI, sans-serif`
    g.lineJoin = 'round'
    g.lineWidth = Math.max(2.5, fontSize * 0.14)
    const n = line.text.length
    for (let i = 0; i < n; i++) {
      const dt = t - line.times[i]
      const x = width / 2 + (i - (n - 1) / 2) * step
      const lift = fontSize * 0.09 * Math.sin(Math.PI * Math.min(1, Math.max(0, dt / 0.32)))
      const y = height * 0.9 - lift
      g.strokeStyle = dt >= 0 ? 'rgba(24, 46, 98, 0.85)' : 'rgba(15, 38, 86, 0.8)'
      g.strokeText(line.text[i], x, y)
      g.fillStyle = dt >= 0 ? '#fff2b0' : '#ffffff'
      g.fillText(line.text[i], x, y)
    }
  } else if (t >= 178.77) {
    const sc = height / 720
    g.translate(0.303 * width, 0.43 * height)
    g.rotate(-0.078)
    g.shadowColor = 'rgba(29, 104, 196, 0.55)'
    g.shadowBlur = 18 * sc
    g.lineJoin = 'round'
    g.lineWidth = 7 * sc
    g.strokeStyle = '#2a79d6'
    g.fillStyle = '#ffffff'
    g.font = `800 ${Math.round(118 * sc)}px Brush, Cute, sans-serif`
    g.strokeText('把回忆', -48 * sc, 0)
    g.fillText('把回忆', -48 * sc, 0)
    g.strokeText('拼好给你', 26 * sc, 128 * sc)
    g.fillText('拼好给你', 26 * sc, 128 * sc)
    g.beginPath()
    g.moveTo(-191 * sc, 178 * sc)
    g.quadraticCurveTo(-21 * sc, 142 * sc, 196 * sc, 171 * sc)
    g.quadraticCurveTo(-21 * sc, 151 * sc, -191 * sc, 186 * sc)
    g.fill()
  }
  g.restore()
}

type VideoChoice = { codec: string; mux: 'avc' | 'vp9'; label: string }
type AudioChoice = { codec: string; mux: 'aac' | 'opus'; sampleRate: number; label: string }

async function pickVideoCodec(width: number, height: number, fps: number, bitrate: number): Promise<VideoChoice | null> {
  if (typeof VideoEncoder === 'undefined') return null
  const candidates: VideoChoice[] = [
    { codec: height > 720 ? 'avc1.4d002a' : 'avc1.4d0020', mux: 'avc', label: 'H.264' },
    { codec: height > 720 ? 'avc1.64002a' : 'avc1.640020', mux: 'avc', label: 'H.264' },
    { codec: 'avc1.42002a', mux: 'avc', label: 'H.264' },
    { codec: 'avc1.42001f', mux: 'avc', label: 'H.264' },
    { codec: 'vp09.00.10.08', mux: 'vp9', label: 'VP9' },
  ]
  for (const c of candidates) {
    try {
      const cfg: VideoEncoderConfig = {
        codec: c.codec,
        width,
        height,
        bitrate,
        framerate: fps,
        ...(c.mux === 'avc' ? { avc: { format: 'avc' } } : {}),
      }
      const res = await VideoEncoder.isConfigSupported(cfg)
      if (res.supported) return c
    } catch {
      // try next candidate
    }
  }
  return null
}

async function pickAudioCodec(): Promise<AudioChoice | null> {
  if (typeof AudioEncoder === 'undefined') return null
  const candidates: AudioChoice[] = [
    { codec: 'mp4a.40.2', mux: 'aac', sampleRate: 44100, label: 'AAC' },
    { codec: 'opus', mux: 'opus', sampleRate: 48000, label: 'Opus' },
  ]
  for (const c of candidates) {
    try {
      const res = await AudioEncoder.isConfigSupported({
        codec: c.codec,
        numberOfChannels: 2,
        sampleRate: c.sampleRate,
        bitrate: 160_000,
      })
      if (res.supported) return c
    } catch {
      // try next
    }
  }
  return null
}

async function decodeSlice(startSec: number, endSec: number, targetRate: number): Promise<AudioBuffer> {
  const res = await fetch(songUrl)
  const raw = await res.arrayBuffer()
  const ctx = new AudioContext()
  let decoded: AudioBuffer
  try {
    decoded = await ctx.decodeAudioData(raw)
  } finally {
    await ctx.close().catch(() => {})
  }
  const lenSec = Math.max(0.1, endSec - startSec)
  const totalFrames = Math.ceil(lenSec * targetRate)
  const offline = new OfflineAudioContext(2, totalFrames, targetRate)
  const src = offline.createBufferSource()
  src.buffer = decoded
  src.connect(offline.destination)
  src.start(0, startSec, lenSec)
  return offline.startRendering()
}

const tick = () => new Promise<void>(r => setTimeout(r, 0))

export async function exportVideo(opts: ExportOptions): Promise<ExportResult> {
  const { preset, signal, onProgress } = opts
  const startSec = Math.max(0, opts.startSec)
  const endSec = Math.min(fullDuration, opts.endSec)
  const { width, height, fps, bitrate } = preset
  const total = Math.max(1, Math.ceil((endSec - startSec) * fps))
  const startedAt = performance.now()

  const emit = (phase: ExportProgress['phase'], frame: number, codecLabel: string, preview?: HTMLCanvasElement) => {
    const elapsedSec = (performance.now() - startedAt) / 1000
    const percent = phase === 'done' ? 100 : Math.min(99, Math.round((frame / total) * 100))
    const etaSec = frame > 4 && phase === 'rendering' ? ((elapsedSec / frame) * (total - frame)) : null
    onProgress({ phase, frame, total, percent, elapsedSec, etaSec, codecLabel, preview })
  }

  emit('preparing', 0, '检测编码器…')
  await Promise.all([
    document.fonts.load('600 136px Song'),
    document.fonts.load('800 138px Brush'),
    document.fonts.load('700 136px Cute'),
  ]).catch(() => {})

  const vChoice = await pickVideoCodec(width, height, fps, bitrate)
  const aChoice = await pickAudioCodec()

  if (vChoice && aChoice) {
    return exportWithWebCodecs({ ...opts, startSec, endSec }, vChoice, aChoice, total, emit)
  }
  return exportWithMediaRecorder({ ...opts, startSec, endSec }, total, emit, signal)
}

async function exportWithWebCodecs(
  opts: ExportOptions,
  vChoice: VideoChoice,
  aChoice: AudioChoice,
  total: number,
  emit: (phase: ExportProgress['phase'], frame: number, codecLabel: string, preview?: HTMLCanvasElement) => void
): Promise<ExportResult> {
  const { preset, startSec, endSec, subtitles, signal } = opts
  const { width, height, fps, bitrate } = preset
  const codecLabel = `${vChoice.label} / ${aChoice.label} · MP4`
  emit('preparing', 0, codecLabel)

  const assets = await loadCast()
  const glCanvas = document.createElement('canvas')
  const fxCanvas = document.createElement('canvas')
  const out = document.createElement('canvas')
  out.width = width
  out.height = height
  const g = out.getContext('2d', { alpha: false })!
  const reel = projector(glCanvas, fxCanvas, assets)
  reel.renderer.setPixelRatio(1)
  reel.renderer.setSize(width, height, false)
  reel.stage.resize(width, height, 1)

  const target = new ArrayBufferTarget()
  const muxer = new Muxer({
    target,
    video: { codec: vChoice.mux, width, height, frameRate: fps },
    audio: { codec: aChoice.mux, numberOfChannels: 2, sampleRate: aChoice.sampleRate },
    fastStart: 'in-memory',
    firstTimestampBehavior: 'offset',
  })

  let encodeError: Error | null = null
  const videoEncoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: e => {
      encodeError = e instanceof Error ? e : new Error(String(e))
    },
  })
  videoEncoder.configure({
    codec: vChoice.codec,
    width,
    height,
    bitrate,
    framerate: fps,
    ...(vChoice.mux === 'avc' ? { avc: { format: 'avc' } } : {}),
  })

  const audioEncoder = new AudioEncoder({
    output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
    error: e => {
      encodeError = e instanceof Error ? e : new Error(String(e))
    },
  })
  audioEncoder.configure({
    codec: aChoice.codec,
    numberOfChannels: 2,
    sampleRate: aChoice.sampleRate,
    bitrate: 160_000,
  })

  try {
    const frameDurUs = Math.round(1_000_000 / fps)
    for (let i = 0; i < total; i++) {
      if (signal.aborted) throw new DOMException('已取消导出', 'AbortError')
      if (encodeError) throw encodeError
      const t = Math.min(fullDuration - 0.001, startSec + i / fps)
      reel.project(t, t, false, false)
      g.drawImage(glCanvas, 0, 0, width, height)
      g.drawImage(fxCanvas, 0, 0, width, height)
      drawOverlay(g, width, height, t, subtitles)

      const vf = new VideoFrame(out, { timestamp: i * frameDurUs, duration: frameDurUs })
      videoEncoder.encode(vf, { keyFrame: i % (fps * 2) === 0 })
      vf.close()

      while (videoEncoder.encodeQueueSize > 8) {
        if (signal.aborted) throw new DOMException('已取消导出', 'AbortError')
        await tick()
      }
      if (i % 4 === 0 || i === total - 1) {
        emit('rendering', i + 1, codecLabel, out)
        await tick()
      }
    }
    await videoEncoder.flush()
    if (encodeError) throw encodeError

    emit('encoding-audio', total, codecLabel, out)
    const pcm = await decodeSlice(startSec, endSec, aChoice.sampleRate)
    const ch0 = pcm.getChannelData(0)
    const ch1 = pcm.numberOfChannels > 1 ? pcm.getChannelData(1) : ch0
    const block = aChoice.mux === 'opus' ? 960 : 1024
    for (let offset = 0; offset < pcm.length; offset += block) {
      if (signal.aborted) throw new DOMException('已取消导出', 'AbortError')
      const count = Math.min(block, pcm.length - offset)
      const planar = new Float32Array(count * 2)
      planar.set(ch0.subarray(offset, offset + count), 0)
      planar.set(ch1.subarray(offset, offset + count), count)
      const ad = new AudioData({
        format: 'f32-planar',
        sampleRate: aChoice.sampleRate,
        numberOfFrames: count,
        numberOfChannels: 2,
        timestamp: Math.round((offset / aChoice.sampleRate) * 1_000_000),
        data: planar,
      })
      audioEncoder.encode(ad)
      ad.close()
      if (offset % (block * 64) === 0) await tick()
    }
    await audioEncoder.flush()
    if (encodeError) throw encodeError

    emit('finalizing', total, codecLabel, out)
    muxer.finalize()
    const blob = new Blob([target.buffer], { type: 'video/mp4' })
    emit('done', total, codecLabel, out)
    const suffix = startSec > 0.1 || endSec < fullDuration - 0.5 ? '_片段' : ''
    return { blob, filename: `把回忆拼好给你_本鲸x小克_${preset.id}${suffix}.mp4`, codecLabel }
  } finally {
    if (videoEncoder.state !== 'closed') videoEncoder.close()
    if (audioEncoder.state !== 'closed') audioEncoder.close()
    reel.stage.dispose()
    reel.renderer.dispose()
  }
}

async function exportWithMediaRecorder(
  opts: ExportOptions,
  total: number,
  emit: (phase: ExportProgress['phase'], frame: number, codecLabel: string, preview?: HTMLCanvasElement) => void,
  signal: AbortSignal
): Promise<ExportResult> {
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('当前浏览器不支持视频导出，请使用最新版 Chrome、Edge 或 Safari。')
  }
  const { preset, startSec, endSec, subtitles } = opts
  const { width, height, fps, bitrate } = preset
  const mime =
    [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1',
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
    ].find(m => MediaRecorder.isTypeSupported(m)) || 'video/webm'
  const isMp4 = mime.startsWith('video/mp4')
  const codecLabel = isMp4 ? 'MediaRecorder · MP4' : 'MediaRecorder · WebM'
  emit('preparing', 0, codecLabel)

  const assets = await loadCast()
  const glCanvas = document.createElement('canvas')
  const fxCanvas = document.createElement('canvas')
  const out = document.createElement('canvas')
  out.width = width
  out.height = height
  const g = out.getContext('2d', { alpha: false })!
  const reel = projector(glCanvas, fxCanvas, assets)
  reel.renderer.setPixelRatio(1)
  reel.renderer.setSize(width, height, false)
  reel.stage.resize(width, height, 1)

  const audioCtx = new AudioContext()
  const raw = await (await fetch(songUrl)).arrayBuffer()
  const decoded = await audioCtx.decodeAudioData(raw)
  const dest = audioCtx.createMediaStreamDestination()
  const src = audioCtx.createBufferSource()
  src.buffer = decoded
  src.connect(dest)

  const stream = out.captureStream(fps)
  for (const track of dest.stream.getAudioTracks()) stream.addTrack(track)
  const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: bitrate })
  const chunks: BlobPart[] = []
  recorder.ondataavailable = e => {
    if (e.data.size > 0) chunks.push(e.data)
  }

  const lenSec = endSec - startSec
  try {
    await new Promise<void>((resolve, reject) => {
      let raf = 0
      const cleanup = () => cancelAnimationFrame(raf)
      recorder.onerror = () => {
        cleanup()
        reject(new Error('录制失败，请尝试使用 Chrome/Edge 导出'))
      }
      recorder.onstop = () => {
        cleanup()
        resolve()
      }
      signal.addEventListener(
        'abort',
        () => {
          cleanup()
          try {
            if (recorder.state !== 'inactive') recorder.stop()
            src.stop()
          } catch {
            // ignore
          }
          reject(new DOMException('已取消导出', 'AbortError'))
        },
        { once: true }
      )
      recorder.start(250)
      const t0 = performance.now()
      src.start(0, startSec, lenSec)
      const loop = () => {
        if (signal.aborted) return
        const elapsed = (performance.now() - t0) / 1000
        const t = Math.min(endSec, startSec + elapsed)
        reel.project(t, t, false, false)
        g.drawImage(glCanvas, 0, 0, width, height)
        g.drawImage(fxCanvas, 0, 0, width, height)
        drawOverlay(g, width, height, t, subtitles)
        emit('rendering', Math.min(total, Math.round(elapsed * fps)), codecLabel, out)
        if (elapsed >= lenSec) {
          recorder.stop()
          return
        }
        raf = requestAnimationFrame(loop)
      }
      loop()
    })
    emit('done', total, codecLabel, out)
    const ext = isMp4 ? 'mp4' : 'webm'
    const suffix = startSec > 0.1 || endSec < fullDuration - 0.5 ? '_片段' : ''
    return {
      blob: new Blob(chunks, { type: mime }),
      filename: `把回忆拼好给你_本鲸x小克_${preset.id}${suffix}.${ext}`,
      codecLabel,
    }
  } finally {
    await audioCtx.close().catch(() => {})
    reel.stage.dispose()
    reel.renderer.dispose()
  }
}

export function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
