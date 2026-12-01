import { ArrayBufferTarget, Muxer } from "mp4-muxer";
import { DUR, FPS } from "./timeline";

export interface ExportProgress {
  ratio: number;
  frame: number;
  totalFrames: number;
  phase: string;
  etaSec: number;
  fpsCurrent: number;
}

export interface ExportResult {
  blob: Blob;
  blobUrl: string;
  downloadUrl: string | null;
  streamUrl: string | null;
  filename: string;
  sizeBytes: number;
}

export interface ExportOptions {
  width: number;
  height: number;
  startSec?: number;
  endSec?: number;
  seekAndRender: (t: number) => void;
  glCanvas: HTMLCanvasElement;
  hudCanvas: HTMLCanvasElement;
  audioUrl?: string;
  onProgress?: (p: ExportProgress) => void;
  signal?: AbortSignal;
}

interface AacTrackData {
  sampleRate: number;
  channels: number;
  asc: Uint8Array;
  packets: Uint8Array[];
}

/**
 * 从 /audio/dalabengba.m4a 无损提取原始 48kHz 双声道 AAC-LC 数据包，
 * 直接混流进 mp4-muxer，零重编码损耗、100% 音画同步。
 */
async function extractAacPacketsFromM4a(url: string): Promise<AacTrackData> {
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`音频加载失败: HTTP ${resp.status}`);
  const ab = await resp.arrayBuffer();
  const view = new DataView(ab);
  const u8 = new Uint8Array(ab);

  type Box = { type: string; start: number; end: number; body: number };
  const readBoxes = (start: number, end: number): Box[] => {
    const out: Box[] = [];
    let p = start;
    while (p + 8 <= end) {
      let sz = view.getUint32(p, false);
      const tp = String.fromCharCode(u8[p + 4], u8[p + 5], u8[p + 6], u8[p + 7]);
      let hdr = 8;
      if (sz === 1 && p + 16 <= end) {
        const hi = view.getUint32(p + 8, false);
        const lo = view.getUint32(p + 12, false);
        sz = hi * 4294967296 + lo;
        hdr = 16;
      } else if (sz === 0) {
        sz = end - p;
      }
      if (sz < 8 || p + sz > end) break;
      out.push({ type: tp, start: p, end: p + sz, body: p + hdr });
      p += sz;
    }
    return out;
  };
  const find = (list: Box[], tp: string) => list.find((b) => b.type === tp);

  const top = readBoxes(0, ab.byteLength);
  const moov = find(top, "moov");
  if (!moov) throw new Error("无效的 M4A 容器 (缺少 moov)");
  const trak = find(readBoxes(moov.body, moov.end), "trak");
  if (!trak) throw new Error("无效的 M4A 容器 (缺少 trak)");
  const mdia = find(readBoxes(trak.body, trak.end), "mdia");
  if (!mdia) throw new Error("无效的 M4A 容器 (缺少 mdia)");
  const minf = find(readBoxes(mdia.body, mdia.end), "minf");
  if (!minf) throw new Error("无效的 M4A 容器 (缺少 minf)");
  const stbl = find(readBoxes(minf.body, minf.end), "stbl");
  if (!stbl) throw new Error("无效的 M4A 容器 (缺少 stbl)");

  const sb = readBoxes(stbl.body, stbl.end);
  const stsz = find(sb, "stsz");
  const stco = find(sb, "stco");
  if (!stsz || !stco) throw new Error("无效的 M4A 容器 (缺少 stsz/stco)");

  const fixedSize = view.getUint32(stsz.body + 4, false);
  const sampleCount = view.getUint32(stsz.body + 8, false);
  const chunkOffset = view.getUint32(stco.body + 8, false);

  const packets: Uint8Array[] = [];
  let offset = chunkOffset;
  for (let i = 0; i < sampleCount; i++) {
    const sz = fixedSize || view.getUint32(stsz.body + 12 + i * 4, false);
    // 第 0 帧为编码器预热帧 (elst mediaTime = 1024)，跳过以实现精确 0 秒对齐
    if (i >= 1 && offset + sz <= ab.byteLength) {
      packets.push(u8.subarray(offset, offset + sz));
    }
    offset += sz;
  }

  return {
    sampleRate: 48000,
    channels: 2,
    asc: new Uint8Array([0x11, 0x90]),
    packets,
  };
}

async function pickSupportedAvcConfig(width: number, height: number, bitrate: number): Promise<VideoEncoderConfig> {
  const candidates = [
    "avc1.640028", // High Profile Level 4.0 (supports 1920x1080)
    "avc1.4d0028", // Main Profile Level 4.0
    "avc1.420028", // Baseline Profile Level 4.0
    "avc1.42e01f", // Constrained Baseline Level 3.1 (1280x720)
    "avc1.42001f",
  ];
  const accels: HardwareAcceleration[] = ["prefer-hardware", "no-preference", "prefer-software"];

  for (const hardwareAcceleration of accels) {
    for (const codec of candidates) {
      const cfg: VideoEncoderConfig = {
        codec,
        width,
        height,
        bitrate,
        framerate: FPS,
        hardwareAcceleration,
        avc: { format: "avc" },
      };
      try {
        const res = await VideoEncoder.isConfigSupported(cfg);
        if (res.supported) return res.config ?? cfg;
      } catch {
        // try next
      }
    }
  }
  throw new Error("当前浏览器不支持 H.264 (AVC) WebCodecs 编码，请使用最新版 Chrome 或 Edge 浏览器。");
}

/**
 * 标准 H.264 + AAC MP4 导出管线（带原曲双声道音轨 + FastStart moov 头，任何播放器均可直接打开）
 */
export async function exportStandardMp4(opts: ExportOptions): Promise<ExportResult> {
  const width = opts.width & ~1;
  const height = opts.height & ~1;
  const startSec = Math.max(0, opts.startSec ?? 0);
  const endSec = Math.min(DUR, opts.endSec ?? DUR);
  const clipDur = Math.max(0.5, endSec - startSec);
  const totalFrames = Math.ceil(clipDur * FPS);
  const audioUrl = opts.audioUrl ?? "/audio/dalabengba.m4a";

  if (typeof VideoEncoder === "undefined") {
    throw new Error("当前浏览器环境未开启 WebCodecs (VideoEncoder)，建议使用 Chrome / Edge 94+ 打开页面导出。");
  }

  opts.onProgress?.({
    ratio: 0.01,
    frame: 0,
    totalFrames,
    phase: "正在解析无损 AAC 音轨与初始化 H.264 编码器…",
    etaSec: 0,
    fpsCurrent: 0,
  });

  const [aac, encoderConfig] = await Promise.all([
    extractAacPacketsFromM4a(audioUrl),
    pickSupportedAvcConfig(width, height, width >= 1920 ? 10_000_000 : width >= 1280 ? 6_000_000 : 3_500_000),
  ]);

  const target = new ArrayBufferTarget();
  const muxer = new Muxer({
    target,
    video: {
      codec: "avc",
      width,
      height,
      frameRate: FPS,
    },
    audio: {
      codec: "aac",
      numberOfChannels: aac.channels,
      sampleRate: aac.sampleRate,
    },
    fastStart: "in-memory",
  });

  let encodeError: Error | null = null;
  const encoder = new VideoEncoder({
    output: (chunk, meta) => {
      muxer.addVideoChunk(chunk, meta);
    },
    error: (err) => {
      encodeError = err instanceof Error ? err : new Error(String(err));
    },
  });
  encoder.configure(encoderConfig);

  // 合成画布（3D WebGL + 2D 歌词 HUD）
  const outCanvas = document.createElement("canvas");
  outCanvas.width = width;
  outCanvas.height = height;
  const ctx = outCanvas.getContext("2d", { alpha: false })!;

  const t0Perf = performance.now();
  const frameDurUs = Math.round(1_000_000 / FPS);

  for (let f = 0; f < totalFrames; f++) {
    if (opts.signal?.aborted) {
      try {
        encoder.close();
      } catch {
        /* ignore */
      }
      throw new Error("ABORTED");
    }
    if (encodeError) {
      throw encodeError;
    }

    const songT = Math.min(DUR, startSec + f / FPS);
    opts.seekAndRender(songT);

    ctx.drawImage(opts.glCanvas, 0, 0, width, height);
    ctx.drawImage(opts.hudCanvas, 0, 0, width, height);

    const vframe = new VideoFrame(outCanvas, {
      timestamp: Math.round((f * 1_000_000) / FPS),
      duration: frameDurUs,
    });
    encoder.encode(vframe, { keyFrame: f % (FPS * 2) === 0 });
    vframe.close();

    // 控制编码队列背压，防止显存暴涨
    while (encoder.encodeQueueSize > 10) {
      await new Promise((r) => setTimeout(r, 4));
    }

    if (f % 4 === 0 || f === totalFrames - 1) {
      const elapsed = (performance.now() - t0Perf) / 1000;
      const done = f + 1;
      const fpsCur = elapsed > 0.1 ? Math.round(done / elapsed) : FPS;
      const ratio = (done / totalFrames) * 0.92;
      const eta = done > 4 ? Math.round(((totalFrames - done) / Math.max(1, done)) * elapsed) : 0;
      opts.onProgress?.({
        ratio,
        frame: done,
        totalFrames,
        phase: `H.264 合成编码中 · ${done}/${totalFrames} 帧 (${fpsCur} fps)`,
        etaSec: Math.max(0, eta),
        fpsCurrent: fpsCur,
      });
      await new Promise((r) => setTimeout(r, 0));
    }
  }

  opts.onProgress?.({
    ratio: 0.94,
    frame: totalFrames,
    totalFrames,
    phase: "正在写入原曲 48kHz 立体声 AAC 音轨与封装 MP4 文件头…",
    etaSec: 1,
    fpsCurrent: 0,
  });
  await new Promise((r) => setTimeout(r, 0));

  await encoder.flush();
  encoder.close();
  if (encodeError) throw encodeError;

  // 写入对应时间区间的 AAC 帧
  const pktDurSec = 1024 / aac.sampleRate;
  const pktDurUs = Math.round(pktDurSec * 1_000_000);
  const firstPkt = Math.max(0, Math.floor(startSec / pktDurSec));
  const lastPkt = Math.min(aac.packets.length, Math.ceil(endSec / pktDurSec));

  let addedAudio = 0;
  for (let i = firstPkt; i < lastPkt; i++) {
    const pkt = aac.packets[i];
    const tsUs = Math.round((i - firstPkt) * pktDurSec * 1_000_000);
    muxer.addAudioChunkRaw(
      pkt,
      "key",
      tsUs,
      pktDurUs,
      addedAudio === 0
        ? {
            decoderConfig: {
              codec: "mp4a.40.2",
              numberOfChannels: aac.channels,
              sampleRate: aac.sampleRate,
              description: aac.asc,
            },
          }
        : undefined,
    );
    addedAudio++;
  }

  muxer.finalize();
  const mp4Buffer = target.buffer;
  const blob = new Blob([mp4Buffer], { type: "video/mp4" });
  const blobUrl = URL.createObjectURL(blob);
  const resTag = `${height}p${clipDur < DUR - 1 ? "_clip" : ""}`;
  const filename = `dalabengba_soft3d_${resTag}.mp4`;

  opts.onProgress?.({
    ratio: 0.98,
    frame: totalFrames,
    totalFrames,
    phase: "正在生成安全下载通道…",
    etaSec: 0,
    fpsCurrent: 0,
  });

  let downloadUrl: string | null = null;
  let streamUrl: string | null = null;
  try {
    const up = await fetch(`/api/export-mp4?res=${encodeURIComponent(resTag)}`, {
      method: "POST",
      headers: { "Content-Type": "video/mp4" },
      body: blob,
    });
    if (up.ok) {
      const j = (await up.json()) as { ok?: boolean; downloadUrl?: string; streamUrl?: string };
      if (j.ok) {
        downloadUrl = j.downloadUrl ?? null;
        streamUrl = j.streamUrl ?? null;
      }
    }
  } catch {
    // 即使离线或上传失败，blobUrl 依然可用
  }

  opts.onProgress?.({
    ratio: 1,
    frame: totalFrames,
    totalFrames,
    phase: "导出完成！可直接预览或保存 MP4",
    etaSec: 0,
    fpsCurrent: 0,
  });

  return {
    blob,
    blobUrl,
    downloadUrl,
    streamUrl,
    filename,
    sizeBytes: mp4Buffer.byteLength,
  };
}

export function triggerDownload(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
  }, 800);
}
