import { ArrayBufferTarget, Muxer } from 'mp4-muxer'
import songUrl from '../assets/song.mp3'
import { CHAPTERS, DURATION, LYRICS, clamp, win } from './base'
import { FONT } from './props'
import { direct } from './scenes3'
import { Stage } from './stage'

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

export type ExportPhase = 'preparing' | 'rendering' | 'encoding-audio' | 'finalizing' | 'done'

export type ExportProgress = {
  phase: ExportPhase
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
  scopeTag?: string
  subtitles: boolean
  signal: AbortSignal
  onProgress: (p: ExportProgress) => void
}

export type ExportResult = {
  blob: Blob
  filename: string
  codecLabel: string
  isMp4: boolean
}

type VideoChoice = { codec: string; mux: 'avc' | 'vp9'; label: string }
type AudioChoice = { codec: string; mux: 'aac' | 'opus'; sampleRate: number; label: string }

const tick = () => new Promise<void>(r => setTimeout(r, 0))

function throwIfAborted(signal: AbortSignal) {
  if (signal.aborted) throw new DOMException('已取消导出', 'AbortError')
}

/* ---------- 烧录叠加层：复刻 App.tsx + index.css 的暗角 / 闪白 / 标题 / 字幕 / 淡出 ---------- */
function measureTracked(g: CanvasRenderingContext2D, text: string, tracking: number) {
  const chars = Array.from(text)
  if (!chars.length) return 0
  let total = 0
  for (let i = 0; i < chars.length; i++) {
    total += g.measureText(chars[i]).width
    if (i < chars.length - 1) total += tracking
  }
  return total
}

function drawTracked(
  g: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  tracking: number,
  mode: 'fill' | 'stroke',
  align: 'left' | 'center' = 'left'
) {
  const chars = Array.from(text)
  let cx = align === 'center' ? x - measureTracked(g, text, tracking) / 2 : x
  g.textAlign = 'left'
  for (const ch of chars) {
    if (mode === 'stroke') g.strokeText(ch, cx, y)
    else g.fillText(ch, cx, y)
    cx += g.measureText(ch).width + tracking
  }
}

function drawOverlay(
  g: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  fx: Stage['fx'],
  subtitles: boolean
) {
  // 1. 暗角
  g.save()
  g.translate(w * 0.5, h * 0.46)
  g.scale(1.15, 1)
  const r = Math.hypot(w * 0.5, h * 0.54)
  const vig = g.createRadialGradient(0, 0, r * 0.52, 0, 0, r)
  vig.addColorStop(0, 'rgba(8, 10, 30, 0)')
  vig.addColorStop(1, 'rgba(8, 10, 30, 0.34)')
  g.fillStyle = vig
  g.fillRect(-w, -h, w * 2, h * 2)
  g.restore()

  // 2. 闪白
  if (fx.flash > 0.001) {
    g.save()
    g.globalAlpha = clamp(fx.flash)
    g.fillStyle = fx.flashC
    g.fillRect(0, 0, w, h)
    g.restore()
  }

  // 3. 片头小标题
  if (fx.title > 0.001) {
    const x0 = w * 0.042
    const y0 = h * 0.05
    const mainSize = w * 0.036
    const subSize = w * 0.0125
    g.save()
    g.globalAlpha = clamp(fx.title)
    g.textBaseline = 'top'
    g.font = `${mainSize}px ${FONT}`
    g.fillStyle = '#ffffff'
    g.shadowColor = '#1b2266'
    g.shadowOffsetY = mainSize * 0.08
    g.shadowBlur = mainSize * 0.35
    g.fillText('反乌托邦', x0, y0)
    g.font = `${subSize}px ${FONT}`
    g.fillStyle = '#ffe2b0'
    g.shadowOffsetY = subSize * 0.08
    g.shadowBlur = subSize * 0.5
    drawTracked(g, '至少我还在为你而歌唱', x0, y0 + mainSize + w * 0.008, subSize * 0.3, 'fill', 'left')
    g.restore()
  }

  // 4. 章节名
  let ci = 0
  for (let i = 0; i < CHAPTERS.length; i++) if (t >= CHAPTERS[i].t - 0.05) ci = i
  const chapAlpha = ci === 0 ? 0 : win(t, CHAPTERS[ci].t + 0.15, CHAPTERS[ci].t + 3.4, 0.5)
  if (chapAlpha > 0.001) {
    const x0 = w * 0.042
    const y0 = h * 0.05
    const badge = w * 0.029
    const fs = w * 0.019
    g.save()
    g.globalAlpha = clamp(chapAlpha)
    g.beginPath()
    g.arc(x0 + badge / 2, y0 + badge / 2, badge / 2, 0, Math.PI * 2)
    g.fillStyle = 'rgba(255, 207, 122, 0.95)'
    g.fill()
    g.font = `${w * 0.0135}px ${FONT}`
    g.fillStyle = '#2a2f6b'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(String(ci + 1).padStart(2, '0'), x0 + badge / 2, y0 + badge / 2 + w * 0.0008)

    g.font = `${fs}px ${FONT}`
    g.fillStyle = '#ffffff'
    g.shadowColor = 'rgba(27, 34, 102, 0.92)'
    g.shadowOffsetY = fs * 0.08
    g.shadowBlur = fs * 0.38
    drawTracked(g, CHAPTERS[ci].name, x0 + badge + w * 0.009, y0 + badge / 2, fs * 0.12, 'fill', 'left')
    g.restore()
  }

  // 5. 片尾标题
  if (fx.end > 0.001) {
    const y0 = h * 0.09
    const mainSize = w * 0.064
    const subSize = w * 0.017
    g.save()
    g.globalAlpha = clamp(fx.end)
    g.textBaseline = 'top'
    g.font = `${mainSize}px ${FONT}`
    g.fillStyle = '#ffffff'
    g.shadowColor = '#1b2266'
    g.shadowOffsetY = mainSize * 0.06
    g.shadowBlur = mainSize * 0.45
    drawTracked(g, '反乌托邦', w * 0.5, y0, mainSize * 0.14, 'fill', 'center')

    g.font = `${subSize}px ${FONT}`
    g.fillStyle = '#ffe6bd'
    g.shadowOffsetY = subSize * 0.08
    g.shadowBlur = subSize * 0.5
    drawTracked(g, '活下去 · 你的歌声我永远能听见', w * 0.5, y0 + mainSize + w * 0.014, subSize * 0.34, 'fill', 'center')
    g.restore()
  }

  // 6. 同步卡拉 OK 字幕
  if (subtitles) {
    let li = -1
    for (let i = 0; i < LYRICS.length; i++) if (t >= LYRICS[i].a - 0.12 && t < LYRICS[i].b - 0.04) li = i
    if (li >= 0) {
      const L = LYRICS[li]
      const age = t - (L.a - 0.12)
      const inT = clamp(age / 0.32)
      const easeIn = 1 - Math.pow(1 - inT, 3)
      const fs = w * 0.0315
      const tracking = fs * 0.06
      const baseY = h * (1 - 0.072) - fs * 0.6 + (1 - easeIn) * w * 0.005
      const scale = 0.97 + 0.03 * easeIn
      const p = clamp((t - L.a) / Math.max(0.4, L.b - L.a - 0.25)) * 1.06 - 0.03

      g.save()
      g.globalAlpha = easeIn
      g.translate(w * 0.5, baseY)
      g.scale(scale, scale)
      g.font = `${fs}px ${FONT}`
      g.textBaseline = 'middle'
      g.lineJoin = 'round'
      g.miterLimit = 2

      // 外描边与投影
      g.strokeStyle = '#1b2266'
      g.lineWidth = fs * 0.26
      g.shadowColor = 'rgba(8, 10, 40, 0.78)'
      g.shadowOffsetY = fs * 0.09
      g.shadowBlur = fs * 0.38
      drawTracked(g, L.text, 0, 0, tracking, 'stroke', 'center')

      // 渐变扫色填充
      g.shadowColor = 'transparent'
      g.shadowBlur = 0
      g.shadowOffsetY = 0
      const tw = Math.max(1, measureTracked(g, L.text, tracking))
      const grad = g.createLinearGradient(-tw / 2, 0, tw / 2, 0)
      const s0 = clamp(p - 0.04)
      const s1 = clamp(p + 0.04)
      grad.addColorStop(0, '#ffe9b0')
      grad.addColorStop(s0, '#ffcf7a')
      grad.addColorStop(s1, '#ffffff')
      grad.addColorStop(1, '#ffffff')
      g.fillStyle = grad
      drawTracked(g, L.text, 0, 0, tracking, 'fill', 'center')
      g.restore()
    }
  }

  // 7. 淡入淡出
  if (fx.fade > 0.001) {
    g.save()
    g.globalAlpha = clamp(fx.fade)
    g.fillStyle = fx.fadeC
    g.fillRect(0, 0, w, h)
    g.restore()
  }
}

/* ---------- 编码器探测 ---------- */
async function pickVideoCodec(width: number, height: number, fps: number, bitrate: number): Promise<VideoChoice | null> {
  if (typeof VideoEncoder === 'undefined' || typeof VideoFrame === 'undefined') return null
  const candidates: VideoChoice[] = [
    { codec: height > 720 ? 'avc1.4d002a' : 'avc1.4d0020', mux: 'avc', label: 'H.264' },
    { codec: height > 720 ? 'avc1.64002a' : 'avc1.640020', mux: 'avc', label: 'H.264' },
    { codec: 'avc1.42002a', mux: 'avc', label: 'H.264' },
    { codec: 'avc1.42001f', mux: 'avc', label: 'H.264' },
    { codec: height > 720 ? 'vp09.00.41.08' : 'vp09.00.31.08', mux: 'vp9', label: 'VP9' },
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
      // 继续尝试下一个编码配置
    }
  }
  return null
}

async function pickAudioCodec(): Promise<AudioChoice | null> {
  if (typeof AudioEncoder === 'undefined' || typeof AudioData === 'undefined') return null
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
      // 继续尝试下一个编码配置
    }
  }
  return null
}

async function decodeSlice(startSec: number, endSec: number, targetRate: number, alignFrames: number): Promise<AudioBuffer> {
  const res = await fetch(songUrl)
  const raw = await res.arrayBuffer()
  // 使用 OfflineAudioContext 解码，不依赖实时音频上下文的用户手势窗口
  const decoder = new OfflineAudioContext(2, 1, targetRate)
  const decoded = await decoder.decodeAudioData(raw)
  const safeEnd = Math.min(endSec, decoded.duration)
  const lenSec = Math.max(0.1, safeEnd - startSec)
  const rawFrames = Math.ceil(lenSec * targetRate)
  const totalFrames = Math.max(alignFrames, Math.ceil(rawFrames / alignFrames) * alignFrames)
  const offline = new OfflineAudioContext(2, totalFrames, targetRate)
  const src = offline.createBufferSource()
  src.buffer = decoded
  src.connect(offline.destination)
  src.start(0, startSec, lenSec)
  return offline.startRendering()
}

function buildFilename(preset: ExportPreset, scopeTag: string | undefined, ext: 'mp4' | 'webm') {
  const tag = scopeTag ? `_${scopeTag.replace(/[\\/:*?"<>|\s]+/g, '')}` : ''
  return `反乌托邦${tag}_${preset.id}.${ext}`
}

export function isWebCodecsAvailable() {
  return typeof VideoEncoder !== 'undefined' && typeof AudioEncoder !== 'undefined' && typeof VideoFrame !== 'undefined' && typeof AudioData !== 'undefined'
}

/* ---------- 主入口 ---------- */
export async function exportVideo(opts: ExportOptions): Promise<ExportResult> {
  const startSec = clamp(opts.startSec, 0, DURATION - 0.1)
  const endSec = clamp(opts.endSec, startSec + 0.1, DURATION)
  const { width, height, fps, bitrate } = opts.preset
  const total = Math.max(1, Math.ceil((endSec - startSec) * fps))
  const startedAt = performance.now()

  const emit = (phase: ExportPhase, frame: number, codecLabel: string, preview?: HTMLCanvasElement) => {
    const elapsedSec = (performance.now() - startedAt) / 1000
    const percent =
      phase === 'done'
        ? 100
        : phase === 'finalizing'
          ? 99
          : phase === 'encoding-audio'
            ? 96
            : Math.min(95, Math.round((frame / total) * 95))
    const etaSec = phase === 'rendering' && frame > 4 ? (elapsedSec / frame) * (total - frame) : null
    opts.onProgress({ phase, frame, total, percent, elapsedSec, etaSec, codecLabel, preview })
  }

  emit('preparing', 0, '检测编码器…')
  await Promise.race([document.fonts.load('40px KuaiLe', '反乌托邦下一班至少我还在为你而歌唱'), new Promise(r => setTimeout(r, 2500))]).catch(() => {})
  throwIfAborted(opts.signal)

  const vChoice = await pickVideoCodec(width, height, fps, bitrate)
  const aChoice = await pickAudioCodec()
  throwIfAborted(opts.signal)

  const normalized: ExportOptions = { ...opts, startSec, endSec }
  if (vChoice && aChoice) {
    return exportWithWebCodecs(normalized, vChoice, aChoice, total, emit)
  }
  return exportWithMediaRecorder(normalized, total, emit)
}

/* ---------- 路径 A：WebCodecs + mp4-muxer（离线逐帧，稳定输出 MP4） ---------- */
async function exportWithWebCodecs(
  opts: ExportOptions,
  vChoice: VideoChoice,
  aChoice: AudioChoice,
  total: number,
  emit: (phase: ExportPhase, frame: number, codecLabel: string, preview?: HTMLCanvasElement) => void
): Promise<ExportResult> {
  const { preset, startSec, endSec, scopeTag, subtitles, signal } = opts
  const { width, height, fps, bitrate } = preset
  const codecLabel = `${vChoice.label} / ${aChoice.label} · MP4`
  emit('preparing', 0, codecLabel)

  const glCanvas = document.createElement('canvas')
  const stage = await Stage.create(glCanvas)
  stage.resize(width, height, 1)

  const out = document.createElement('canvas')
  out.width = width
  out.height = height
  const g = out.getContext('2d', { alpha: false })!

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
    const keyEvery = Math.max(1, Math.round(fps * 2))

    for (let i = 0; i < total; i++) {
      throwIfAborted(signal)
      if (encodeError) throw encodeError

      const t = Math.min(endSec, startSec + i / fps)
      direct(stage, t)
      g.drawImage(glCanvas, 0, 0, width, height)
      drawOverlay(g, width, height, t, stage.fx, subtitles)

      const frame = new VideoFrame(out, {
        timestamp: i * frameDurUs,
        duration: frameDurUs,
      })
      try {
        videoEncoder.encode(frame, { keyFrame: i % keyEvery === 0 })
      } finally {
        frame.close()
      }

      while (videoEncoder.encodeQueueSize > 8) {
        throwIfAborted(signal)
        if (encodeError) throw encodeError
        await tick()
      }

      if (i === 0 || i % 3 === 0 || i === total - 1) {
        emit('rendering', i + 1, codecLabel, out)
        await tick()
      }
    }

    await videoEncoder.flush()
    if (encodeError) throw encodeError
    throwIfAborted(signal)

    emit('encoding-audio', total, codecLabel, out)
    await tick()

    const block = aChoice.mux === 'opus' ? 960 : 1024
    const pcm = await decodeSlice(startSec, endSec, aChoice.sampleRate, block)
    throwIfAborted(signal)

    const ch0 = pcm.getChannelData(0)
    const ch1 = pcm.numberOfChannels > 1 ? pcm.getChannelData(1) : ch0

    for (let offset = 0; offset < pcm.length; offset += block) {
      throwIfAborted(signal)
      if (encodeError) throw encodeError

      const count = Math.min(block, pcm.length - offset)
      const planar = new Float32Array(count * 2)
      planar.set(ch0.subarray(offset, offset + count), 0)
      planar.set(ch1.subarray(offset, offset + count), count)

      const data = new AudioData({
        format: 'f32-planar',
        sampleRate: aChoice.sampleRate,
        numberOfFrames: count,
        numberOfChannels: 2,
        timestamp: Math.round((offset / aChoice.sampleRate) * 1_000_000),
        data: planar,
      })
      try {
        audioEncoder.encode(data)
      } finally {
        data.close()
      }

      if (audioEncoder.encodeQueueSize > 16) {
        await tick()
      }
    }

    await audioEncoder.flush()
    if (encodeError) throw encodeError
    throwIfAborted(signal)

    emit('finalizing', total, codecLabel, out)
    await tick()

    muxer.finalize()
    const blob = new Blob([target.buffer], { type: 'video/mp4' })
    emit('done', total, codecLabel, out)
    return {
      blob,
      filename: buildFilename(preset, scopeTag, 'mp4'),
      codecLabel,
      isMp4: true,
    }
  } finally {
    try {
      if (videoEncoder.state !== 'closed') videoEncoder.close()
    } catch {
      // ignore
    }
    try {
      if (audioEncoder.state !== 'closed') audioEncoder.close()
    } catch {
      // ignore
    }
    stage.dispose(true)
  }
}

/* ---------- 路径 B：MediaRecorder 实时录制回退（兼容无 WebCodecs 的浏览器） ---------- */
async function exportWithMediaRecorder(
  opts: ExportOptions,
  total: number,
  emit: (phase: ExportPhase, frame: number, codecLabel: string, preview?: HTMLCanvasElement) => void
): Promise<ExportResult> {
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('当前浏览器不支持视频导出，请使用最新版 Chrome、Edge 或 Safari。')
  }
  const { preset, startSec, endSec, scopeTag, subtitles, signal } = opts
  const { width, height, fps, bitrate } = preset

  const mime =
    [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1',
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
    ].find(m => MediaRecorder.isTypeSupported(m)) ?? ''

  const isMp4 = mime.startsWith('video/mp4')
  const codecLabel = isMp4 ? '实时录制 · MP4' : '实时录制 · WebM'
  emit('preparing', 0, codecLabel)

  const glCanvas = document.createElement('canvas')
  const stage = await Stage.create(glCanvas)
  stage.resize(width, height, 1)

  const out = document.createElement('canvas')
  out.width = width
  out.height = height
  const g = out.getContext('2d', { alpha: false })!

  const audioCtx = new AudioContext()
  if (audioCtx.state === 'suspended') await audioCtx.resume().catch(() => {})
  let src: AudioBufferSourceNode | null = null
  let stream: MediaStream | null = null

  try {
    const raw = await (await fetch(songUrl)).arrayBuffer()
    const decoded = await audioCtx.decodeAudioData(raw)
    throwIfAborted(signal)

    const dest = audioCtx.createMediaStreamDestination()
    src = audioCtx.createBufferSource()
    src.buffer = decoded
    src.connect(dest)

    stream = out.captureStream(fps)
    for (const track of dest.stream.getAudioTracks()) stream.addTrack(track)

    const recorder = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: bitrate } : { videoBitsPerSecond: bitrate })
    const chunks: BlobPart[] = []
    recorder.ondataavailable = e => {
      if (e.data.size > 0) chunks.push(e.data)
    }

    const lenSec = Math.max(0.1, Math.min(endSec, decoded.duration) - startSec)
    if (audioCtx.state === 'suspended') await audioCtx.resume().catch(() => {})

    await new Promise<void>((resolve, reject) => {
      let raf = 0
      const stopRaf = () => cancelAnimationFrame(raf)
      const onAbort = () => {
        stopRaf()
        try {
          if (recorder.state !== 'inactive') recorder.stop()
          src?.stop()
        } catch {
          // ignore
        }
        reject(new DOMException('已取消导出', 'AbortError'))
      }
      signal.addEventListener('abort', onAbort, { once: true })
      recorder.onerror = () => {
        stopRaf()
        signal.removeEventListener('abort', onAbort)
        reject(new Error('录制失败，请换用最新版 Chrome 或 Edge 重试。'))
      }
      recorder.onstop = () => {
        stopRaf()
        signal.removeEventListener('abort', onAbort)
        if (!signal.aborted) resolve()
      }

      recorder.start(250)
      const t0 = performance.now()
      src!.start(0, startSec, lenSec)

      const loop = () => {
        if (signal.aborted) return
        const elapsed = (performance.now() - t0) / 1000
        const t = Math.min(endSec, startSec + elapsed)
        direct(stage, t)
        g.drawImage(glCanvas, 0, 0, width, height)
        drawOverlay(g, width, height, t, stage.fx, subtitles)
        emit('rendering', Math.min(total, Math.round(elapsed * fps)), codecLabel, out)
        if (elapsed >= lenSec) {
          try {
            src?.stop()
          } catch {
            // ignore
          }
          if (recorder.state !== 'inactive') recorder.stop()
          return
        }
        raf = requestAnimationFrame(loop)
      }
      loop()
    })

    const blob = new Blob(chunks, { type: mime || (isMp4 ? 'video/mp4' : 'video/webm') })
    emit('done', total, codecLabel, out)
    return {
      blob,
      filename: buildFilename(preset, scopeTag, isMp4 ? 'mp4' : 'webm'),
      codecLabel,
      isMp4,
    }
  } finally {
    try {
      src?.stop()
    } catch {
      // ignore
    }
    stream?.getTracks().forEach(t => t.stop())
    await audioCtx.close().catch(() => {})
    stage.dispose(true)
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
