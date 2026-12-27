// 确定性逐帧 MP4 导出器：基于 WebCodecs + mp4-muxer 输出恒定 60fps 1920×1080 MP4（零掉帧、零音画漂移）
import { ArrayBufferTarget, Muxer } from "mp4-muxer";
import type { Film } from "./film";

export type ExportProgress = {
  phase: "init" | "audio" | "video" | "mux";
  frame: number;
  totalFrames: number;
  etaSec: number;
  codec: string;
};

export type ExportOptions = {
  film: Film;
  audioUrl: string;
  width?: number;
  height?: number;
  fps?: number;
  duration?: number;
  onProgress?: (p: ExportProgress) => void;
  signal?: AbortSignal;
};

type VideoPick = { muxCodec: "avc" | "vp9" | "av1"; config: VideoEncoderConfig; label: string };
type AudioPick = { muxCodec: "aac" | "opus"; config: AudioEncoderConfig };

const sleep = (ms = 0) => new Promise<void>((r) => setTimeout(r, ms));

async function pickVideoEncoder(width: number, height: number, fps: number): Promise<VideoPick> {
  if (typeof VideoEncoder === "undefined") {
    throw new Error("当前浏览器不支持 WebCodecs VideoEncoder，请使用最新版 Chrome 或 Edge");
  }
  const bitrate = width >= 1920 ? 18_000_000 : 10_000_000;
  // 按兼容性优先级探测：优先 H.264 High@L5.0（支持 1080p60），再降级到 Main/Baseline 或 MP4 内 VP9/AV1
  const candidates: Array<{ muxCodec: "avc" | "vp9" | "av1"; codec: string; label: string; avc?: boolean }> = [
    { muxCodec: "avc", codec: "avc1.640032", label: "H.264 High@L5.0", avc: true },
    { muxCodec: "avc", codec: "avc1.64002a", label: "H.264 High@L4.2", avc: true },
    { muxCodec: "avc", codec: "avc1.4d0032", label: "H.264 Main@L5.0", avc: true },
    { muxCodec: "avc", codec: "avc1.42e02a", label: "H.264 Baseline", avc: true },
    { muxCodec: "vp9", codec: "vp09.00.41.08", label: "VP9 (MP4)" },
    { muxCodec: "av1", codec: "av01.0.09M.08", label: "AV1 (MP4)" },
  ];
  const accels: HardwareAcceleration[] = ["prefer-hardware", "no-preference"];
  for (const c of candidates) {
    for (const hardwareAcceleration of accels) {
      const cfg: VideoEncoderConfig = {
        codec: c.codec,
        width,
        height,
        bitrate,
        framerate: fps,
        hardwareAcceleration,
        ...(c.avc ? { avc: { format: "avc" } } : {}),
      };
      try {
        const res = await VideoEncoder.isConfigSupported(cfg);
        if (res.supported) return { muxCodec: c.muxCodec, config: res.config ?? cfg, label: c.label };
      } catch {
        // 继续探测下一编码配置
      }
    }
  }
  throw new Error("未找到可用的 1080p60 视频编码器，请开启浏览器硬件加速后重试");
}

async function pickAudioEncoder(): Promise<AudioPick | null> {
  if (typeof AudioEncoder === "undefined") return null;
  const candidates: AudioPick[] = [
    { muxCodec: "aac", config: { codec: "mp4a.40.2", numberOfChannels: 2, sampleRate: 48000, bitrate: 256_000 } },
    { muxCodec: "opus", config: { codec: "opus", numberOfChannels: 2, sampleRate: 48000, bitrate: 192_000 } },
  ];
  for (const c of candidates) {
    try {
      const res = await AudioEncoder.isConfigSupported(c.config);
      if (res.supported) return { muxCodec: c.muxCodec, config: res.config ?? c.config };
    } catch {
      // 继续探测下一音频编码
    }
  }
  return null;
}

async function decodeTo48kStereo(audioUrl: string, duration: number): Promise<AudioBuffer> {
  const resp = await fetch(audioUrl);
  const buf = await resp.arrayBuffer();
  const sampleRate = 48000;
  const tempCtx = new AudioContext({ sampleRate });
  let decoded: AudioBuffer;
  try {
    decoded = await tempCtx.decodeAudioData(buf);
  } finally {
    await tempCtx.close();
  }
  const targetFrames = Math.ceil(Math.min(duration, decoded.duration) * sampleRate);
  const off = new OfflineAudioContext(2, targetFrames, sampleRate);
  const src = off.createBufferSource();
  src.buffer = decoded;
  src.connect(off.destination);
  src.start(0);
  return await off.startRendering();
}

export function canExportMp4(): boolean {
  return typeof VideoEncoder !== "undefined" && typeof VideoFrame !== "undefined";
}

export async function exportMp4(opts: ExportOptions): Promise<Blob> {
  const { film, audioUrl, onProgress, signal } = opts;
  const width = opts.width ?? 1920;
  const height = opts.height ?? 1080;
  const fps = opts.fps ?? 60;
  const duration = opts.duration ?? film.duration;
  const totalFrames = Math.max(1, Math.round(duration * fps));

  const checkAbort = () => {
    if (signal?.aborted) throw new DOMException("已取消导出", "AbortError");
  };

  onProgress?.({ phase: "init", frame: 0, totalFrames, etaSec: 0, codec: "" });
  const vPick = await pickVideoEncoder(width, height, fps);
  const aPick = await pickAudioEncoder();
  checkAbort();

  const target = new ArrayBufferTarget();
  const muxer = new Muxer({
    target,
    video: { codec: vPick.muxCodec, width, height, frameRate: fps },
    ...(aPick ? { audio: { codec: aPick.muxCodec, numberOfChannels: 2, sampleRate: 48000 } } : {}),
    fastStart: "in-memory",
    firstTimestampBehavior: "offset",
  });

  let encodeError: Error | null = null;
  const vEnc = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: (e) => { encodeError = e instanceof Error ? e : new Error(String(e)); },
  });
  vEnc.configure(vPick.config);

  // 1. 先完整编码音轨（< 1 秒，保证音画采样级对齐）
  if (aPick) {
    onProgress?.({ phase: "audio", frame: 0, totalFrames, etaSec: 0, codec: vPick.label });
    const pcm = await decodeTo48kStereo(audioUrl, duration);
    checkAbort();
    const aEnc = new AudioEncoder({
      output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
      error: (e) => { encodeError = e instanceof Error ? e : new Error(String(e)); },
    });
    aEnc.configure(aPick.config);
    const ch0 = pcm.getChannelData(0);
    const ch1 = pcm.numberOfChannels > 1 ? pcm.getChannelData(1) : ch0;
    const chunkLen = 4096;
    const totalSamples = pcm.length;
    for (let offset = 0; offset < totalSamples; offset += chunkLen) {
      checkAbort();
      if (encodeError) throw encodeError;
      const len = Math.min(chunkLen, totalSamples - offset);
      const planar = new Float32Array(len * 2);
      planar.set(ch0.subarray(offset, offset + len), 0);
      planar.set(ch1.subarray(offset, offset + len), len);
      const ad = new AudioData({
        format: "f32-planar",
        sampleRate: 48000,
        numberOfFrames: len,
        numberOfChannels: 2,
        timestamp: Math.round((offset * 1_000_000) / 48000),
        data: planar,
      });
      aEnc.encode(ad);
      ad.close();
      while (aEnc.encodeQueueSize > 16) await sleep(4);
    }
    await aEnc.flush();
    aEnc.close();
  }

  // 2. 确定性逐帧以 1920×1080 渲染全部 60fps 帧（不依赖实时播放速度，零掉帧）
  const prevW = film.W, prevH = film.H;
  film.setSize(width, height);
  const startTime = performance.now();
  const frameUs = 1_000_000 / fps;
  try {
    for (let i = 0; i < totalFrames; i++) {
      checkAbort();
      if (encodeError) throw encodeError;
      const t = Math.min(film.duration - 0.0005, i / fps);
      film.render(t);
      const vf = new VideoFrame(film.canvas, {
        timestamp: Math.round(i * frameUs),
        duration: Math.round(frameUs),
      });
      vEnc.encode(vf, { keyFrame: i % (fps * 2) === 0 });
      vf.close();

      while (vEnc.encodeQueueSize > 8) {
        checkAbort();
        await sleep(6);
      }
      if (i % 4 === 0 || i === totalFrames - 1) {
        const elapsed = (performance.now() - startTime) / 1000;
        const rate = (i + 1) / Math.max(0.05, elapsed);
        const etaSec = Math.max(0, (totalFrames - i - 1) / Math.max(0.1, rate));
        onProgress?.({ phase: "video", frame: i + 1, totalFrames, etaSec, codec: vPick.label });
        await sleep(0);
      }
    }
    onProgress?.({ phase: "mux", frame: totalFrames, totalFrames, etaSec: 0, codec: vPick.label });
    await vEnc.flush();
    if (encodeError) throw encodeError;
    muxer.finalize();
    return new Blob([target.buffer], { type: "video/mp4" });
  } finally {
    try { if (vEnc.state !== "closed") vEnc.close(); } catch { /* noop */ }
    film.setSize(prevW, prevH);
  }
}
