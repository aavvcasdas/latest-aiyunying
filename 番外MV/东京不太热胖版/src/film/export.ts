import {
  AudioBufferSource,
  BufferTarget,
  CanvasSource,
  Mp4OutputFormat,
  Output,
  Quality,
  canEncodeAudio,
  canEncodeVideo,
} from 'mediabunny'
import { registerAacEncoder } from '@mediabunny/aac-encoder'
import { clamp, mix, smooth } from './clay'
import type { Director, FrameOverlayState } from './director'
import {
  MV_DURATION,
  formatTime,
  getActiveLyric,
  getMasterFadeMultiplier,
  type LyricCue,
} from './score'

export type ExportResolution = '720p' | '1080p'
export type ExportFps = 24 | 30

export interface ExportProgress {
  progress: number // 0..1
  stage: string
  frame?: number
  totalFrames?: number
  etaSeconds?: number | null
}

export interface ExportOptions {
  director: Director
  sourceCanvas: HTMLCanvasElement
  audioUrl: string
  resolution: ExportResolution
  fps: ExportFps
  includeSubtitles: boolean
  signal: AbortSignal
  onProgress: (info: ExportProgress) => void
}

const SERIF_FONT = '"Noto Serif SC", "Songti SC", "STSong", Georgia, serif'
const SANS_FONT = '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif'

const RESOLUTION_MAP: Record<ExportResolution, { width: number; height: number; bitrate: number }> = {
  '720p': { width: 1280, height: 720, bitrate: 4_000_000 },
  '1080p': { width: 1920, height: 1080, bitrate: 7_000_000 },
}

function throwIfAborted(signal: AbortSignal) {
  if (signal.aborted) {
    throw new DOMException('已取消导出', 'AbortError')
  }
}

function delay(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms))
}

async function loadAudioBytes(url: string): Promise<ArrayBuffer> {
  if (url.startsWith('data:')) {
    const commaIdx = url.indexOf(',')
    if (commaIdx === -1) throw new Error('内嵌音轨数据格式无效')
    const meta = url.slice(0, commaIdx)
    const body = url.slice(commaIdx + 1)
    if (meta.includes(';base64')) {
      const binary = window.atob(body)
      const bytes = new Uint8Array(binary.length)
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i)
      }
      return bytes.buffer
    }
    const decoded = decodeURIComponent(body)
    const bytes = new Uint8Array(decoded.length)
    for (let i = 0; i < decoded.length; i++) {
      bytes[i] = decoded.charCodeAt(i)
    }
    return bytes.buffer
  }

  const response = await fetch(url)
  if (!response.ok) throw new Error('无法读取音轨文件，请刷新页面后重试')
  return response.arrayBuffer()
}

async function decodeSoundtrack(url: string): Promise<AudioBuffer> {
  const raw = await loadAudioBytes(url)
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) {
    throw new Error('当前浏览器不支持 Web Audio 音频解码')
  }

  let ctx: AudioContext
  try {
    ctx = new AudioCtx({ sampleRate: 44100 })
  } catch {
    ctx = new AudioCtx()
  }

  try {
    return await ctx.decodeAudioData(raw)
  } finally {
    await ctx.close().catch(() => {})
  }
}

async function pickVideoEncoding(
  width: number,
  height: number,
  fps: number,
  bitrate: number
): Promise<{ quality: Quality; fullCodecString?: string } | null> {
  const fallbackProfiles =
    width <= 1280
      ? [undefined, 'avc1.4d001f', 'avc1.42e01f', 'avc1.42001f']
      : [undefined, 'avc1.4d0028', 'avc1.42e028', 'avc1.420028']
  const qualities = [new Quality({ bitrate }), new Quality('high')]

  for (const quality of qualities) {
    for (const fullCodecString of fallbackProfiles) {
      const ok = await canEncodeVideo('avc', {
        width,
        height,
        frameRate: fps,
        quality,
        latencyMode: 'quality',
        ...(fullCodecString ? { fullCodecString } : {}),
      })
      if (ok) {
        return { quality, fullCodecString }
      }
    }
  }
  return null
}

/**
 * Computes a deterministic, smoothed per-frame audio energy curve (0..1) directly
 * from the decoded soundtrack so lip-sync and bokeh shimmer match live playback.
 */
function computeFrameEnergies(
  buffer: AudioBuffer,
  totalFrames: number,
  fps: number
): Float32Array {
  const sr = buffer.sampleRate
  const chCount = buffer.numberOfChannels
  const channels: Float32Array[] = []
  for (let c = 0; c < chCount; c++) channels.push(buffer.getChannelData(c))

  const out = new Float32Array(totalFrames)
  const alpha = 1 - Math.pow(1 - 0.24, 60 / fps)
  let smoothed = 0.22

  for (let i = 0; i < totalFrames; i++) {
    const t0 = i / fps
    const start = Math.floor(t0 * sr)
    const end = Math.min(buffer.length, Math.floor((t0 + 1 / fps) * sr))
    let sumSq = 0
    let count = 0
    // Step by 4 samples for speed while keeping RMS accurate
    for (let s = start; s < end; s += 4) {
      let mono = 0
      for (let c = 0; c < chCount; c++) mono += channels[c][s]
      mono /= chCount
      sumSq += mono * mono
      count++
    }
    const rms = count > 0 ? Math.sqrt(sumSq / count) : 0
    const fade = getMasterFadeMultiplier(t0)
    const raw = clamp(((rms - 0.025) / 0.26) * fade, 0.06, 1)
    smoothed += (raw - smoothed) * alpha
    out[i] = smoothed
  }

  return out
}

function measureTrackedText(ctx: CanvasRenderingContext2D, text: string, tracking: number): number {
  const chars = Array.from(text)
  if (chars.length === 0) return 0
  let total = 0
  for (const ch of chars) total += ctx.measureText(ch).width
  return total + tracking * (chars.length - 1)
}

function drawTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  tracking: number
) {
  const chars = Array.from(text)
  if (chars.length === 0) return
  if (tracking <= 0.01) {
    ctx.textAlign = 'center'
    ctx.fillText(text, centerX, y)
    return
  }
  const widths = chars.map((ch) => ctx.measureText(ch).width)
  const total = widths.reduce((a, b) => a + b, 0) + tracking * (chars.length - 1)
  let x = centerX - total / 2
  const prevAlign = ctx.textAlign
  ctx.textAlign = 'left'
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], x, y)
    x += widths[i] + tracking
  }
  ctx.textAlign = prevAlign
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

function drawGlowText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  tracking: number,
  color: string,
  scale: number,
  strong = false
) {
  ctx.save()
  ctx.fillStyle = color
  // Warm ambient outer glow
  ctx.shadowColor = strong ? 'rgba(255, 194, 108, 0.52)' : 'rgba(255, 198, 118, 0.34)'
  ctx.shadowBlur = (strong ? 36 : 20) * scale
  ctx.shadowOffsetX = 0
  ctx.shadowOffsetY = 0
  drawTrackedText(ctx, text, cx, y, tracking)
  // Deep legible drop shadow
  ctx.shadowColor = 'rgba(10, 14, 34, 0.92)'
  ctx.shadowBlur = (strong ? 22 : 12) * scale
  ctx.shadowOffsetY = (strong ? 4 : 2) * scale
  drawTrackedText(ctx, text, cx, y, tracking)
  ctx.restore()
}

function drawSparkleIcon(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  const star4 = (x: number, y: number, rad: number) => {
    ctx.beginPath()
    ctx.moveTo(x, y - rad)
    ctx.quadraticCurveTo(x, y, x + rad, y)
    ctx.quadraticCurveTo(x, y, x, y + rad)
    ctx.quadraticCurveTo(x, y, x - rad, y)
    ctx.quadraticCurveTo(x, y, x, y - rad)
    ctx.closePath()
    ctx.fill()
  }
  ctx.save()
  ctx.fillStyle = 'rgba(252, 211, 77, 0.92)'
  ctx.shadowColor = 'rgba(255, 206, 110, 0.65)'
  ctx.shadowBlur = r * 0.9
  star4(cx - r * 0.12, cy + r * 0.08, r * 0.85)
  star4(cx + r * 0.72, cy - r * 0.56, r * 0.34)
  star4(cx + r * 0.62, cy + r * 0.62, r * 0.22)
  ctx.restore()
}

function drawVignette(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  warmth: number
) {
  const w = clamp(warmth, 0, 1)
  const r = Math.round(mix(8, 30, w))
  const g = Math.round(mix(12, 18, w))
  const b = Math.round(mix(30, 22, w))

  ctx.save()
  ctx.translate(width * 0.5, height * 0.48)
  ctx.scale(width * 0.72, height * 0.72)
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
  grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`)
  grad.addColorStop(0.56, `rgba(${r}, ${g}, ${b}, 0)`)
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.56)`)
  ctx.fillStyle = grad
  ctx.fillRect(-1.1, -1.1, 2.2, 2.2)
  ctx.restore()
}

function drawOpeningTitle(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  opacity: number
) {
  if (opacity <= 0.005) return
  const s = width / 1280
  const cx = width / 2
  const cy = height / 2 - 28 * s

  ctx.save()
  ctx.globalAlpha = clamp(opacity, 0, 1)
  ctx.textBaseline = 'middle'

  // Eyebrow
  ctx.font = `500 ${13 * s}px ${SANS_FONT}`
  drawGlowText(
    ctx,
    'SOFT 3D HEALING CHIBI MV · FIRST HALF',
    cx,
    cy - 54 * s,
    5.2 * s,
    'rgba(253, 230, 138, 0.84)',
    s
  )

  // Main title
  ctx.font = `600 ${58 * s}px ${SERIF_FONT}`
  drawGlowText(ctx, '东京不太热', cx, cy, 16 * s, '#fff6e6', s, true)

  // Delicate amber gradient divider
  const lineW = 88 * s
  const lineY = cy + 44 * s
  const lineGrad = ctx.createLinearGradient(cx - lineW / 2, lineY, cx + lineW / 2, lineY)
  lineGrad.addColorStop(0, 'rgba(252, 211, 77, 0)')
  lineGrad.addColorStop(0.5, 'rgba(252, 211, 77, 0.85)')
  lineGrad.addColorStop(1, 'rgba(252, 211, 77, 0)')
  ctx.fillStyle = lineGrad
  ctx.fillRect(cx - lineW / 2, lineY, lineW, Math.max(1, 1.2 * s))

  // Poetic tagline
  ctx.font = `500 ${17 * s}px ${SERIF_FONT}`
  drawGlowText(
    ctx,
    '一盏一盏街灯烘焙了夜',
    cx,
    cy + 70 * s,
    3.8 * s,
    'rgba(254, 243, 199, 0.88)',
    s
  )

  ctx.restore()
}

function drawSubtitle(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  cue: LyricCue
) {
  const fadeIn = smooth(time, cue.start, cue.start + 0.14)
  const fadeOut = 1 - smooth(time, cue.end - 0.14, cue.end)
  const alpha = clamp(fadeIn * fadeOut, 0, 1)
  if (alpha <= 0.01) return

  const s = width / 1280
  const cx = width / 2
  const mainSize = 27 * s
  const subSize = 14.5 * s
  const mainTracking = 2.2 * s
  const subTracking = 1.6 * s

  ctx.save()
  ctx.globalAlpha = alpha
  ctx.textBaseline = 'middle'

  ctx.font = `500 ${mainSize}px ${SERIF_FONT}`
  const mainW = measureTrackedText(ctx, cue.text, mainTracking)

  let subW = 0
  if (cue.sub) {
    ctx.font = `400 ${subSize}px ${SANS_FONT}`
    subW = measureTrackedText(ctx, cue.sub, subTracking)
  }

  const padX = 26 * s
  const padY = 12 * s
  const gap = cue.sub ? 6 * s : 0
  const boxW = Math.min(width - 64 * s, Math.max(mainW, subW) + padX * 2)
  const boxH = padY * 2 + mainSize * 1.18 + (cue.sub ? gap + subSize * 1.2 : 0)
  const boxX = cx - boxW / 2
  const boxY = height - 42 * s - boxH

  // Translucent dark-indigo cinema subtitle pill
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 16 * s)
  ctx.fillStyle = 'rgba(11, 16, 36, 0.52)'
  ctx.fill()
  ctx.lineWidth = Math.max(1, 1.1 * s)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)'
  ctx.stroke()

  const mainColor =
    cue.accent === 'cyan' ? '#dff6ff' : cue.accent === 'rose' ? '#ffe4ec' : '#fff3dc'
  const mainY = boxY + padY + mainSize * 0.59

  ctx.font = `500 ${mainSize}px ${SERIF_FONT}`
  drawGlowText(ctx, cue.text, cx, mainY, mainTracking, mainColor, s)

  if (cue.sub) {
    const subY = boxY + padY + mainSize * 1.18 + gap + subSize * 0.6
    ctx.font = `400 ${subSize}px ${SANS_FONT}`
    drawGlowText(ctx, cue.sub, cx, subY, subTracking, 'rgba(253, 230, 138, 0.86)', s)
  }

  ctx.restore()
}

function drawEndCard(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  opacity: number
) {
  if (opacity <= 0.005) return
  const s = width / 1280
  const cx = width / 2
  const cy = height / 2

  ctx.save()
  ctx.globalAlpha = clamp(opacity, 0, 1)
  ctx.fillStyle = 'rgba(9, 13, 30, 0.44)'
  ctx.fillRect(0, 0, width, height)

  drawSparkleIcon(ctx, cx, cy - 68 * s, 14 * s)

  ctx.textBaseline = 'middle'
  ctx.font = `600 ${48 * s}px ${SERIF_FONT}`
  drawGlowText(ctx, '东京不太热', cx, cy - 12 * s, 12 * s, '#fff6e8', s, true)

  ctx.font = `500 ${17 * s}px ${SERIF_FONT}`
  drawGlowText(
    ctx,
    '愿每一份笨拙的温柔，都被夜灯轻轻接住',
    cx,
    cy + 38 * s,
    3.1 * s,
    'rgba(254, 243, 199, 0.92)',
    s
  )

  ctx.font = `400 ${13 * s}px ${SANS_FONT}`
  drawGlowText(
    ctx,
    '前半首完 · 演员：本鲸 / 小克 / 龙娘 / 笨鱼',
    cx,
    cy + 70 * s,
    2.8 * s,
    'rgba(186, 230, 253, 0.78)',
    s
  )

  ctx.restore()
}

function compositeFrame(
  ctx: CanvasRenderingContext2D,
  sourceCanvas: HTMLCanvasElement,
  width: number,
  height: number,
  time: number,
  overlay: FrameOverlayState,
  includeSubtitles: boolean
) {
  ctx.drawImage(sourceCanvas, 0, 0, width, height)
  drawVignette(ctx, width, height, overlay.vignetteWarmth)

  if (overlay.curtainAlpha > 0.002) {
    ctx.fillStyle = `rgba(11, 16, 36, ${clamp(overlay.curtainAlpha, 0, 1)})`
    ctx.fillRect(0, 0, width, height)
  }

  drawOpeningTitle(ctx, width, height, overlay.titleOpacity)

  if (includeSubtitles) {
    const cue = getActiveLyric(time)
    if (cue) drawSubtitle(ctx, width, height, time, cue)
  }

  drawEndCard(ctx, width, height, overlay.endCardOpacity)
}

export async function exportFilmToMp4({
  director,
  sourceCanvas,
  audioUrl,
  resolution,
  fps,
  includeSubtitles,
  signal,
  onProgress,
}: ExportOptions): Promise<Blob> {
  throwIfAborted(signal)

  if (typeof VideoEncoder === 'undefined') {
    if (!window.isSecureContext) {
      throw new Error('当前页面非安全上下文（需 HTTPS 或 localhost），浏览器已禁用 MP4 编码。')
    }
    throw new Error('当前浏览器不支持 WebCodecs 视频编码，请使用新版 Chrome、Edge 或 Safari 导出。')
  }

  const { width, height, bitrate } = RESOLUTION_MAP[resolution]
  onProgress({ progress: 0.01, stage: '正在检查 H.264 / AAC 编码支持...' })

  const videoChoice = await pickVideoEncoding(width, height, fps, bitrate)
  if (!videoChoice) {
    throw new Error(
      resolution === '1080p'
        ? '当前浏览器或设备不支持 1080p H.264 编码，请尝试切换为 720p 或使用新版 Chrome / Edge。'
        : '当前浏览器不支持 H.264 (MP4) 编码，请使用新版 Chrome、Edge 或 Safari 导出。'
    )
  }

  throwIfAborted(signal)

  // Best-effort wait for webfonts so titles and subtitles use Noto Serif SC when available
  if (document.fonts?.ready) {
    await Promise.race([document.fonts.ready, delay(1500)])
  }

  throwIfAborted(signal)
  onProgress({ progress: 0.025, stage: '正在解码原曲音轨...' })

  const soundtrack = await decodeSoundtrack(audioUrl)
  throwIfAborted(signal)

  const channels = Math.min(2, Math.max(1, soundtrack.numberOfChannels))
  const sampleRate = soundtrack.sampleRate
  const audioQuality = new Quality({ bitrate: 160_000 })

  let canAac = await canEncodeAudio('aac', {
    numberOfChannels: channels,
    sampleRate,
    quality: audioQuality,
  })
  if (!canAac) {
    registerAacEncoder()
    canAac = await canEncodeAudio('aac', {
      numberOfChannels: channels,
      sampleRate,
      quality: audioQuality,
    })
  }

  let needsResample = false
  if (!canAac && sampleRate !== 44100) {
    const can44k = await canEncodeAudio('aac', {
      numberOfChannels: channels,
      sampleRate: 44100,
      quality: audioQuality,
    })
    if (can44k) {
      needsResample = true
      canAac = true
    }
  }
  if (!canAac) {
    throw new Error('无法初始化 AAC 音频编码器，请尝试使用新版 Chrome 或 Edge 导出。')
  }

  throwIfAborted(signal)

  const length = Math.min(MV_DURATION, soundtrack.duration)
  const totalFrames = Math.max(1, Math.ceil(length * fps))
  const totalSamples = Math.min(soundtrack.length, Math.floor(length * sampleRate))
  const energies = computeFrameEnergies(soundtrack, totalFrames, fps)

  const composite = document.createElement('canvas')
  composite.width = width
  composite.height = height
  const ctx = composite.getContext('2d', { alpha: false })
  if (!ctx) {
    throw new Error('无法创建 2D 合成画布')
  }

  // Lock the Three.js canvas to exact target 16:9 pixels (DPR = 1)
  director.resize(width, height, 1)

  const target = new BufferTarget()
  const output = new Output({
    format: new Mp4OutputFormat({ fastStart: 'in-memory' }),
    target,
  })

  const video = new CanvasSource(composite, {
    codec: 'avc',
    quality: videoChoice.quality,
    ...(videoChoice.fullCodecString ? { fullCodecString: videoChoice.fullCodecString } : {}),
    keyFrameInterval: 2,
    latencyMode: 'quality',
  })

  const audio = new AudioBufferSource({
    codec: 'aac',
    quality: audioQuality,
    ...(needsResample ? { transform: { sampleRate: 44100, numberOfChannels: channels } } : {}),
  })

  output.addVideoTrack(video, { frameRate: fps })
  output.addAudioTrack(audio)
  output.setMetadataTags({
    title: '东京不太热 · 软3D治愈Q版MV（前半首）',
    description: '演员：本鲸 / 小克 / 龙娘 / 笨鱼',
  })

  const srcChannels: Float32Array[] = []
  for (let c = 0; c < channels; c++) {
    srcChannels.push(soundtrack.getChannelData(c))
  }

  const chunkSamples = sampleRate * 2 // 2-second interleaved chunks for low memory & fast cancel
  let audioOffset = 0
  let audioClosed = false

  const feedAudioUntil = async (targetTime: number) => {
    while (audioOffset < totalSamples && audioOffset / sampleRate <= targetTime) {
      throwIfAborted(signal)
      const count = Math.min(chunkSamples, totalSamples - audioOffset)
      const chunk = new AudioBuffer({
        length: count,
        numberOfChannels: channels,
        sampleRate,
      })
      for (let c = 0; c < channels; c++) {
        const src = srcChannels[c]
        const dst = chunk.getChannelData(c)
        for (let i = 0; i < count; i++) {
          const sampleIdx = audioOffset + i
          dst[i] = src[sampleIdx] * getMasterFadeMultiplier(sampleIdx / sampleRate)
        }
      }
      await audio.add(chunk)
      audioOffset += count
    }
    if (audioOffset >= totalSamples && !audioClosed) {
      audio.close()
      audioClosed = true
    }
  }

  try {
    await output.start()
    throwIfAborted(signal)

    const renderStart = performance.now()
    let lastYield = renderStart
    const totalLabel = formatTime(length)

    for (let i = 0; i < totalFrames; i++) {
      throwIfAborted(signal)

      const t = i / fps
      const frameDur = Math.min(1 / fps, length - t)
      if (frameDur <= 0.0001) continue

      await feedAudioUntil(t + 1.0)
      throwIfAborted(signal)

      const overlay = director.evaluate(t, energies[i])
      compositeFrame(ctx, sourceCanvas, width, height, t, overlay, includeSubtitles)

      await video.add(t, frameDur)

      const now = performance.now()
      if (i === 0 || i === totalFrames - 1 || i % 6 === 0 || now - lastYield > 90) {
        const frac = (i + 1) / totalFrames
        const elapsedSec = (now - renderStart) / 1000
        const etaSeconds =
          i >= fps && frac > 0.01 ? Math.max(0, (elapsedSec / frac) * (1 - frac)) : null
        onProgress({
          progress: 0.04 + 0.935 * frac,
          stage: `正在逐帧渲染 ${formatTime(t)} / ${totalLabel}`,
          frame: i + 1,
          totalFrames,
          etaSeconds,
        })
        if (now - lastYield > 60) {
          await delay(0)
          lastYield = performance.now()
        }
      }
    }

    throwIfAborted(signal)
    await feedAudioUntil(Infinity)
    video.close()

    onProgress({
      progress: 0.985,
      stage: '正在封装 MP4 音视频文件...',
      frame: totalFrames,
      totalFrames,
      etaSeconds: null,
    })

    await output.finalize()
    throwIfAborted(signal)

    if (!target.buffer) {
      throw new Error('MP4 文件封装失败，未生成有效数据')
    }

    onProgress({
      progress: 1,
      stage: '导出完成',
      frame: totalFrames,
      totalFrames,
      etaSeconds: 0,
    })

    return new Blob([target.buffer], { type: 'video/mp4' })
  } catch (err) {
    if (output.state === 'started') {
      await output.cancel().catch(() => {})
    }
    throw err
  } finally {
    composite.width = 0
    composite.height = 0
  }
}
