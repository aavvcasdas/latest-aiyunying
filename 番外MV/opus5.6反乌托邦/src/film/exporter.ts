import { ArrayBufferTarget, Muxer } from 'mp4-muxer'
import songUrl from '../assets/song.mp3'
import { Film } from './film'
import { DURATION } from './time'

export type Preset = { id: string; w: number; h: number; fps: number; bitrate: number }
export const PRESETS: Preset[] = [
  { id: '720p', w: 1280, h: 720, fps: 30, bitrate: 8_000_000 },
  { id: '1080p', w: 1920, h: 1080, fps: 30, bitrate: 16_000_000 },
  { id: '1080p60', w: 1920, h: 1080, fps: 60, bitrate: 22_000_000 },
]
export const canExport = () => typeof VideoEncoder !== 'undefined' && typeof AudioEncoder !== 'undefined'

/** 本地逐帧渲染：与播放完全相同的画面，合成原曲音轨 */
export async function exportMp4(p: Preset, lyrics: boolean, signal: AbortSignal, onProgress: (f: number) => void, end = DURATION): Promise<Blob> {
  const { w, h, fps, bitrate } = p
  let vcodec = ''
  let vmux: 'avc' | 'vp9' = 'avc'
  for (const [c, m] of [['avc1.64002a', 'avc'], ['avc1.4d002a', 'avc'], ['avc1.42002a', 'avc'], ['vp09.00.41.08', 'vp9']] as const) {
    if ((await VideoEncoder.isConfigSupported({ codec: c, width: w, height: h, bitrate, framerate: fps })).supported) {
      vcodec = c
      vmux = m
      break
    }
  }
  if (!vcodec) throw new Error('当前浏览器没有可用的视频编码器')

  const ac = new OfflineAudioContext(2, Math.ceil(end * 48000), 48000)
  const src = ac.createBufferSource()
  src.buffer = await ac.decodeAudioData(await (await fetch(songUrl)).arrayBuffer())
  src.connect(ac.destination)
  src.start()
  const pcm = await ac.startRendering()
  let acodec = ''
  let amux: 'aac' | 'opus' = 'aac'
  for (const [c, m] of [['mp4a.40.2', 'aac'], ['opus', 'opus']] as const) {
    if ((await AudioEncoder.isConfigSupported({ codec: c, sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 })).supported) {
      acodec = c
      amux = m
      break
    }
  }
  if (!acodec) throw new Error('当前浏览器没有可用的音频编码器')

  const target = new ArrayBufferTarget()
  const mux = new Muxer({ target, video: { codec: vmux, width: w, height: h, frameRate: fps }, audio: { codec: amux, sampleRate: 48000, numberOfChannels: 2 }, fastStart: 'in-memory' })
  let err: unknown = null
  const ve = new VideoEncoder({ output: (c, m) => mux.addVideoChunk(c, m), error: e => (err = e) })
  ve.configure({ codec: vcodec, width: w, height: h, bitrate, framerate: fps })
  const ae = new AudioEncoder({ output: (c, m) => mux.addAudioChunk(c, m), error: e => (err = e) })
  ae.configure({ codec: acodec, sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 })

  const film = new Film(document.createElement('canvas'), document.createElement('canvas'), true)
  try {
    const CH = 4800
    for (let i = 0; i < pcm.length; i += CH) {
      const n = Math.min(CH, pcm.length - i)
      const d = new Float32Array(n * 2)
      d.set(pcm.getChannelData(0).subarray(i, i + n), 0)
      d.set(pcm.getChannelData(1).subarray(i, i + n), n)
      const a = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: n, numberOfChannels: 2, timestamp: (i / 48000) * 1e6, data: d })
      ae.encode(a)
      a.close()
    }
    await ae.flush()

    await film.init()
    film.resize(w, h)
    const out = document.createElement('canvas')
    out.width = w
    out.height = h
    const g = out.getContext('2d')!
    const N = Math.floor(end * fps)
    for (let i = 0; i < N; i++) {
      if (signal.aborted) throw new DOMException('已取消', 'AbortError')
      if (err) throw err
      film.draw(i / fps, { lyrics })
      g.drawImage(film.gl, 0, 0)
      g.drawImage(film.ov, 0, 0)
      const f = new VideoFrame(out, { timestamp: Math.round((i / fps) * 1e6), duration: Math.round(1e6 / fps) })
      ve.encode(f, { keyFrame: i % (fps * 2) === 0 })
      f.close()
      while (ve.encodeQueueSize > 6) await new Promise(r => setTimeout(r, 4))
      if (i % 4 === 0) {
        onProgress(i / N)
        await new Promise(r => setTimeout(r, 0))
      }
    }
    await ve.flush()
    if (err) throw err
    mux.finalize()
    onProgress(1)
    return new Blob([target.buffer], { type: 'video/mp4' })
  } finally {
    film.dispose()
    if (ve.state !== 'closed') ve.close()
    if (ae.state !== 'closed') ae.close()
  }
}
