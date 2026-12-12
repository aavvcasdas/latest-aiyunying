import { AudioBufferSource, BufferTarget, CanvasSource, Mp4OutputFormat, Output, Quality, canEncodeAudio, canEncodeVideo } from 'mediabunny'
import { registerAacEncoder } from '@mediabunny/aac-encoder'
import { direct } from './director'
import { fit, reset } from './art'
import { makeStage } from './stage'
import { beats, DURATION, lyricAt } from './score'

export interface ExportOptions {
  audioUrl: string
  signal: AbortSignal
  onProgress: (progress: number, message: string) => void
  // Used by smoke tests; the UI always exports the complete film.
  duration?: number
}

function throwIfAborted(signal: AbortSignal) {
  if (signal.aborted) throw new DOMException('Export canceled', 'AbortError')
}

function drawSubtitle(ctx: CanvasRenderingContext2D, time: number, width: number, height: number) {
  const cue = lyricAt(beats(time))
  if (!cue.words) return
  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.lineJoin = 'round'
  const size = width / 1280 * 34
  const baseline = height - size * 1.42
  const write = (text: string, y: number, fontSize: number, color: string) => {
    ctx.font = `900 ${fontSize}px MV, sans-serif`
    ctx.lineWidth = fontSize * .22
    ctx.strokeStyle = '#161b42'
    ctx.strokeText(text, width / 2, y, width * .83)
    ctx.fillStyle = color
    ctx.fillText(text, width / 2, y, width * .83)
  }
  if (cue.meaning) {
    write(cue.kana ?? '', baseline - size * 1.3, size * .62, '#ffec9d')
    write(`${cue.words}  ${cue.meaning}`, baseline, size, '#fffefa')
  } else {
    write(cue.words, baseline, size, '#fffefa')
  }
  ctx.restore()
}

async function decodeSong(url: string) {
  const response = await fetch(url)
  if (!response.ok) throw new Error('无法读取音轨，请重新加载页面')
  const data = await response.arrayBuffer()
  const context = new AudioContext()
  try {
    return await context.decodeAudioData(data)
  } finally {
    await context.close()
  }
}

export async function exportFilm({ audioUrl, signal, onProgress, duration = DURATION }: ExportOptions): Promise<Blob> {
  throwIfAborted(signal)
  onProgress(.005, '正在检查 MP4 编码支持...')
  // Mediabunny selects native WebCodecs when available; the extension fills in AAC on Safari/Firefox.
  if (!(await canEncodeAudio('aac', { numberOfChannels: 2, sampleRate: 44100 }))) registerAacEncoder()
  const width = 1280, height = 720, fps = 24
  if (!(await canEncodeVideo('avc', { width, height, frameRate: fps }))) {
    throw new Error('此浏览器不支持 H.264 编码，请用新版 Chrome 或 Edge 导出')
  }
  throwIfAborted(signal)
  onProgress(.015, '正在解码歌曲...')
  const soundtrack = await decodeSong(audioUrl)
  throwIfAborted(signal)

  const background = document.createElement('canvas')
  const actors = document.createElement('canvas')
  const composite = document.createElement('canvas')
  background.width = composite.width = width
  background.height = composite.height = height
  const bg = background.getContext('2d', { alpha: false, willReadFrequently: true })!
  const ctx = composite.getContext('2d', { alpha: false })!
  const stage = makeStage(actors)
  const target = new BufferTarget()
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target })
  const video = new CanvasSource(composite, { codec: 'avc', bitrate: new Quality('high') })
  const audio = new AudioBufferSource({ codec: 'aac', bitrate: 160_000 })
  output.addVideoTrack(video, { frameRate: fps })
  output.addAudioTrack(audio)
  output.setMetadataTags({ title: '人是猫 | 本鲸与笨鱼' })

  try {
    await output.start()
    throwIfAborted(signal)
    // Send audio first, then generate video at absolute song times, never at wall-clock times.
    const length = Math.min(duration, soundtrack.duration)
    let encodedAudio = soundtrack
    if (length < soundtrack.duration - .001) {
      encodedAudio = new AudioBuffer({ length: Math.floor(length * soundtrack.sampleRate), numberOfChannels: soundtrack.numberOfChannels, sampleRate: soundtrack.sampleRate })
      for (let channel = 0; channel < soundtrack.numberOfChannels; channel++) {
        encodedAudio.copyToChannel(soundtrack.getChannelData(channel).subarray(0, encodedAudio.length), channel)
      }
    }
    await audio.add(encodedAudio)
    const frames = Math.ceil(length * fps)
    for (let i = 0; i < frames; i++) {
      throwIfAborted(signal)
      const t = i / fps
      const f = fit(bg, width, height, beats(t) < 2.5 || beats(t) >= 322)
      const edge = stage.software ? 774 : width
      const ratio = Math.min(1, edge / width)
      stage.resize(Math.round(width * ratio), Math.round(height * ratio), f.w, f.h)
      reset(f)
      const shadow = direct(stage, f, t)
      stage.render(shadow, stage.software, bg)
      ctx.drawImage(background, 0, 0)
      if (actors.style.visibility !== 'hidden') ctx.drawImage(actors, 0, 0, width, height)
      drawSubtitle(ctx, t, width, height)
      await video.add(t, Math.min(1 / fps, length - t))
      if (i % 12 === 0) {
        onProgress(.035 + .945 * (i + 1) / frames, `正在逐帧渲染 ${Math.floor(t / 60).toString().padStart(2, '0')}:${Math.floor(t % 60).toString().padStart(2, '0')} / ${Math.floor(length / 60).toString().padStart(2, '0')}:${Math.floor(length % 60).toString().padStart(2, '0')}`)
        await new Promise<void>(resolve => setTimeout(resolve, 0))
      }
    }
    throwIfAborted(signal)
    onProgress(.985, '正在封装音视频文件...')
    await output.finalize()
    if (!target.buffer) throw new Error('MP4 文件封装失败')
    onProgress(1, '导出完成')
    return new Blob([target.buffer], { type: 'video/mp4' })
  } catch (error) {
    if (output.state === 'started') await output.cancel()
    throw error
  } finally {
    stage.dispose()
  }
}