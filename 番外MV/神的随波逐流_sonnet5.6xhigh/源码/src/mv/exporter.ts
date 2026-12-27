import { ArrayBufferTarget, Muxer } from "mp4-muxer";
import type { Engine } from "./engine";
import { DURATION } from "./timing";

export type ExportOpts = {
  width: number;
  height: number;
  fps: number;
  bitrate: number;
  from?: number;
  to?: number;
  onProgress: (p: number, note: string) => void;
  signal: { aborted: boolean };
};

export const canExport = () => typeof window !== "undefined" && "VideoEncoder" in window && "AudioEncoder" in window;

async function pickVideo(width: number, height: number, fps: number, bitrate: number) {
  const list: { codec: string; mux: "avc" | "vp9" | "av1" }[] = [
    { codec: "avc1.640033", mux: "avc" },
    { codec: "avc1.64002a", mux: "avc" },
    { codec: "avc1.640028", mux: "avc" },
    { codec: "avc1.4d0028", mux: "avc" },
    { codec: "avc1.42001f", mux: "avc" },
    { codec: "vp09.00.41.08", mux: "vp9" },
    { codec: "av01.0.09M.08", mux: "av1" },
  ];
  for (const c of list) {
    const cfg: VideoEncoderConfig = { codec: c.codec, width, height, bitrate, framerate: fps };
    try {
      const r = await VideoEncoder.isConfigSupported(cfg);
      if (r.supported) return { cfg, mux: c.mux };
    } catch {
      /* 继续尝试下一个 */
    }
  }
  throw new Error("当前浏览器没有可用的视频编码器");
}

async function pickAudio(sampleRate: number) {
  for (const [codec, mux] of [["mp4a.40.2", "aac"], ["opus", "opus"]] as const) {
    const cfg: AudioEncoderConfig = { codec, sampleRate, numberOfChannels: 2, bitrate: 192000 };
    try {
      const r = await AudioEncoder.isConfigSupported(cfg);
      if (r.supported) return { cfg, mux };
    } catch {
      /* 继续尝试下一个 */
    }
  }
  throw new Error("当前浏览器没有可用的音频编码器");
}

export async function exportMP4(engine: Engine, songUrl: string, o: ExportOpts): Promise<Blob> {
  const { width, height, fps } = o;
  const from = o.from ?? 0;
  const to = o.to ?? DURATION;
  o.onProgress(0, "解码音频…");
  const data = await (await fetch(songUrl)).arrayBuffer();
  const ac = new AudioContext({ sampleRate: 48000 });
  const audio = await ac.decodeAudioData(data);
  await ac.close();
  const v = await pickVideo(width, height, fps, o.bitrate);
  const a = await pickAudio(audio.sampleRate);

  const muxer = new Muxer({
    target: new ArrayBufferTarget(),
    video: { codec: v.mux, width, height, frameRate: fps },
    audio: { codec: a.mux, sampleRate: audio.sampleRate, numberOfChannels: 2 },
    fastStart: "in-memory",
  });
  let failure: unknown = null;
  const venc = new VideoEncoder({ output: (chunk, meta) => muxer.addVideoChunk(chunk, meta), error: (e) => (failure = e) });
  venc.configure(v.cfg);
  const aenc = new AudioEncoder({ output: (chunk, meta) => muxer.addAudioChunk(chunk, meta), error: (e) => (failure = e) });
  aenc.configure(a.cfg);

  // 音频
  o.onProgress(0.01, "编码音频…");
  const rate = audio.sampleRate;
  const startS = Math.floor(from * rate);
  const endS = Math.min(audio.length, Math.floor(to * rate));
  const L = audio.getChannelData(0);
  const R = audio.numberOfChannels > 1 ? audio.getChannelData(1) : L;
  const CH = 4800;
  for (let i = startS; i < endS; i += CH) {
    const n = Math.min(CH, endS - i);
    const buf = new Float32Array(n * 2);
    buf.set(L.subarray(i, i + n), 0);
    buf.set(R.subarray(i, i + n), n);
    const ad = new AudioData({ format: "f32-planar", sampleRate: rate, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(((i - startS) / rate) * 1e6), data: buf });
    aenc.encode(ad);
    ad.close();
  }

  // 画面逐帧
  engine.setSize(width, height);
  const total = Math.ceil((to - from) * fps);
  const t0 = performance.now();
  for (let f = 0; f < total; f++) {
    if (o.signal.aborted) {
      venc.close();
      aenc.close();
      throw new Error("已取消");
    }
    if (failure) throw failure;
    engine.render(from + f / fps);
    const frame = new VideoFrame(engine.canvas, { timestamp: Math.round((f / fps) * 1e6), duration: Math.round(1e6 / fps) });
    venc.encode(frame, { keyFrame: f % (fps * 2) === 0 });
    frame.close();
    while (venc.encodeQueueSize > 6) await new Promise((r) => setTimeout(r, 4));
    if (f % 6 === 0) {
      const el = (performance.now() - t0) / 1000;
      const eta = (el / (f + 1)) * (total - f - 1);
      o.onProgress(0.02 + (f / total) * 0.96, `渲染 ${f + 1} / ${total} 帧 · 剩余约 ${Math.ceil(eta / 60)} 分钟`);
      await new Promise((r) => setTimeout(r, 0));
    }
  }
  o.onProgress(0.99, "封装 MP4…");
  await venc.flush();
  await aenc.flush();
  muxer.finalize();
  venc.close();
  aenc.close();
  return new Blob([muxer.target.buffer], { type: "video/mp4" });
}
