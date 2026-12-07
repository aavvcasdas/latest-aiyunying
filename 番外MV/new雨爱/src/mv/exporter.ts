import { ArrayBufferTarget, Muxer } from 'mp4-muxer';
import type { World } from './world';
import type { Sticker } from './overlay';
import { DURATION, LYRICS } from './data';
import { SHOTS } from './shots';

export const EXPORT_WIDTH = 1280;
export const EXPORT_HEIGHT = 720;
export const EXPORT_FPS = 30;

export type ExportPhase = 'preparing' | 'audio' | 'video' | 'finalizing' | 'done';
export interface ExportProgress {
  phase: ExportPhase;
  ratio: number;
  message: string;
}
export interface ExportResult {
  blob: Blob;
  url: string;
  name: string;
  note: string;
}
export class ExportCancelled extends Error {}
export class ExportUnavailable extends Error {}
export interface ExportHandle {
  cancel: () => void;
  promise: Promise<ExportResult>;
}

const FONT = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif';
const sleep = (ms = 0) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function plain(html: string) {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

function textOf(sticker: Sticker, local: number) {
  const raw = typeof sticker.html === 'function' ? sticker.html(local) : sticker.html;
  return plain(raw);
}

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function lines(text: string, maxWidth: number, ctx: CanvasRenderingContext2D) {
  const out: string[] = [];
  for (const raw of text.split('\n')) {
    let line = '';
    for (const char of raw) {
      if (ctx.measureText(line + char).width > maxWidth && line) {
        out.push(line);
        line = char;
      } else line += char;
    }
    out.push(line);
  }
  return out;
}

function pixelScale(width: number) {
  return width / EXPORT_WIDTH;
}

/** Draw film captions, reaction stickers and the current lyric on top of a WebGL frame. */
function drawContent(ctx: CanvasRenderingContext2D, world: World, t: number, width: number, height: number, heightScale = true) {
  const k = pixelScale(width);
  const ky = heightScale ? height / EXPORT_HEIGHT : k;
  const shot = SHOTS[world.fx.shot];
  const lt = world.fx.lt;
  const canvasW = width;
  const canvasH = height;
  const at = (sticker: Sticker): [number, number] | null => {
    if (sticker.xy) return sticker.xy;
    if (sticker.on) return world.projectOn(sticker.on);
    if (sticker.at) return world.projectAt(sticker.at);
    return null;
  };

  const stickers = shot?.st ?? [];
  for (const sticker of stickers) {
    if (lt < sticker.a || lt >= sticker.b) continue;
    if (sticker.k === 'frame') {
      ctx.save();
      const bw = 50 * k;
      ctx.fillStyle = '#fffdf8';
      ctx.fillRect(0, 0, canvasW, bw);
      ctx.fillRect(0, canvasH - bw * 2.4, canvasW, bw * 2.4);
      ctx.fillRect(0, 0, bw, canvasH);
      ctx.fillRect(canvasW - bw, 0, bw, canvasH);
      ctx.shadowColor = 'rgba(20,40,70,.16)';
      ctx.shadowBlur = 30 * k;
      ctx.strokeStyle = 'rgba(30,60,100,.2)';
      ctx.lineWidth = 3 * k;
      ctx.strokeRect(bw, bw, canvasW - bw * 2, canvasH - bw * 3.4);
      ctx.shadowColor = 'transparent';
      const caption = textOf(sticker, lt - sticker.a);
      ctx.fillStyle = '#4d6b94';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${28 * ky}px ${FONT}`;
      ctx.fillText(caption, canvasW / 2, canvasH - bw * 1.1);
      ctx.restore();
      continue;
    }
    if (sticker.k === 'count') {
      const alpha = Math.min(1, (sticker.b - lt) / 0.15);
      const text = textOf(sticker, lt - sticker.a);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(((sticker.xy?.[0] ?? 50) / 100) * canvasW, ((sticker.xy?.[1] ?? 30) / 100) * canvasH);
      ctx.rotate(((sticker.rot ?? 0) * Math.PI) / 180);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 ${Math.min(220, canvasH * 0.32)}px ${FONT}`;
      ctx.strokeStyle = '#ff7a6b';
      ctx.lineWidth = 12 * k;
      ctx.lineJoin = 'round';
      ctx.strokeText(text, 0, 0);
      ctx.fillStyle = '#fff';
      ctx.fillText(text, 0, 0);
      ctx.restore();
      continue;
    }
    if (sticker.k === 'title') {
      let text = textOf(sticker, lt - sticker.a).split('\n').filter(Boolean);
      if (text.length === 1 && text[0].includes('思鱼版')) text = [text[0].replace('思鱼版', ''), '思鱼版'];
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = '#2f6fd6';
      ctx.lineJoin = 'round';
      let y = canvasH * ((sticker.xy?.[1] ?? 42) / 100) - canvasH * 0.08;
      if (text.length <= 1) {
        const size = Math.min(190, canvasH * 0.24);
        ctx.font = `900 ${size}px ${FONT}`;
        ctx.lineWidth = size * 0.1;
        ctx.strokeText(text[0] ?? '全剧终', canvasW / 2, y);
        ctx.fillText(text[0] ?? '全剧终', canvasW / 2, y);
      } else {
        const size = Math.min(150, canvasH * 0.18);
        ctx.font = `900 ${size}px ${FONT}`;
        ctx.lineWidth = size * 0.1;
        for (const line of text) {
          ctx.strokeText(line, canvasW / 2, y);
          ctx.fillText(line, canvasW / 2, y);
          y += size * 1.15;
        }
      }
      ctx.restore();
      continue;
    }

    const pos = at(sticker);
    if (!pos) continue;
    const x = (pos[0] + (sticker.dx ?? 0)) / 100 * canvasW;
    const y = (pos[1] + (sticker.dy ?? 0)) / 100 * canvasH;
    const rot = ((sticker.rot ?? 0) * Math.PI) / 180;
    const text = textOf(sticker, lt - sticker.a);
    if (!text) continue;
    const alpha = Math.min(1, (sticker.b - lt) / 0.14);

    const style = () => {
      const spec: Record<string, { size: number; weight: number; color: string; bg: string; border: string; max: number }> = {
        tag: { size: 25, weight: 700, color: '#2a4d7c', bg: 'rgba(255,255,255,.82)', border: 'rgba(255,255,255,.95)', max: 0.44 },
        toast: { size: 32, weight: 800, color: '#1b3963', bg: 'rgba(255,255,255,.88)', border: '#fff', max: 0.66 },
        bubble: { size: 28, weight: 800, color: '#24324f', bg: '#fff', border: '#fff', max: 0.52 },
        ui: { size: 26, weight: 800, color: '#17345e', bg: 'rgba(255,255,255,.88)', border: '#fff', max: 0.6 },
        stamp: { size: 34, weight: 900, color: '#e5484d', bg: 'rgba(255,255,255,.8)', border: '#e5484d', max: 0.42 },
        caption: { size: 32, weight: 800, color: '#fff', bg: '#2f7cf6', border: '#2f7cf6', max: 0.6 },
        big: { size: 92, weight: 900, color: '#fff', bg: '', border: '', max: 0.8 },
      };
      return spec[sticker.k] ?? spec.tag;
    };
    const cfg = style();
    const size = cfg.size * k;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${cfg.weight} ${size}px ${FONT}`;
    const wrapped = lines(text, canvasW * cfg.max, ctx);
    const lineH = size * 1.32;
    const textW = Math.max(...wrapped.map((line) => ctx.measureText(line).width), 1);
    const boxW = textW + size * 1.25;
    const boxH = wrapped.length * lineH + size * 0.62;
    if (sticker.k === 'big') {
      ctx.strokeStyle = '#2f6fd6';
      ctx.lineJoin = 'round';
      ctx.lineWidth = size * 0.09;
      wrapped.forEach((line, i) => {
        const yy = (i - (wrapped.length - 1) / 2) * lineH;
        ctx.strokeText(line, 0, yy);
        ctx.fillText(line, 0, yy);
      });
    } else {
      if (sticker.k === 'bubble') {
        ctx.fillStyle = cfg.bg;
        ctx.shadowColor = 'rgba(35,70,130,.18)';
        ctx.shadowBlur = 16 * k;
        rounded(ctx, -boxW / 2, -boxH - size * 0.35, boxW, boxH, size * 0.55);
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.beginPath();
        ctx.moveTo(-size * 0.34, -size * 0.35);
        ctx.lineTo(0, size * 0.06);
        ctx.lineTo(size * 0.34, -size * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.translate(0, -size * 0.35);
      } else if (sticker.k === 'caption') {
        const grd = ctx.createLinearGradient(-boxW / 2, 0, boxW / 2, 0);
        grd.addColorStop(0, '#2f7cf6');
        grd.addColorStop(1, '#6aa8ff');
        ctx.fillStyle = grd;
        rounded(ctx, -boxW / 2, -boxH / 2, boxW, boxH, boxH / 2);
        ctx.fill();
      } else if (sticker.k === 'stamp') {
        ctx.fillStyle = cfg.bg;
        rounded(ctx, -boxW / 2, -boxH / 2, boxW, boxH, size * 0.25);
        ctx.fill();
        ctx.strokeStyle = cfg.border;
        ctx.lineWidth = size * 0.14;
        ctx.stroke();
      } else {
        ctx.fillStyle = cfg.bg;
        ctx.shadowColor = 'rgba(35,70,130,.18)';
        ctx.shadowBlur = 16 * k;
        rounded(ctx, -boxW / 2, -boxH / 2, boxW, boxH, size * 0.7);
        ctx.fill();
        ctx.shadowColor = 'transparent';
      }
      ctx.fillStyle = cfg.color;
      wrapped.forEach((line, i) => ctx.fillText(line, 0, (i - (wrapped.length - 1) / 2) * lineH));
    }
    ctx.restore();
  }

  // Subtitles / current lyric
  let lyric: (typeof LYRICS)[number] | null = null;
  for (const line of LYRICS) {
    if (t >= line.s - 0.05 && t <= line.e + 0.4) lyric = line;
  }
  if (lyric) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const size = Math.max(18, Math.min(40, 26 * k));
    ctx.font = `800 ${size}px ${FONT}`;
    const tw = ctx.measureText(lyric.text).width;
    const px = width / 2;
    const py = height - 108 * k;
    ctx.fillStyle = 'rgba(255,255,255,.78)';
    rounded(ctx, px - tw / 2 - size, py - size, tw + size * 2, size * 2, size);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255,255,255,.95)';
    ctx.lineWidth = 2 * k;
    ctx.stroke();
    const grad = ctx.createLinearGradient(px - tw / 2, 0, px + tw / 2, 0);
    grad.addColorStop(0, '#1c5fd8');
    grad.addColorStop(1, '#4d78b8');
    ctx.fillStyle = grad;
    ctx.fillText(lyric.text, px, py);

    const noteSize = 15 * k;
    ctx.font = `600 ${noteSize}px ${FONT}`;
    const note = `${lyric.tag}   ${lyric.note}`;
    const nw = ctx.measureText(note).width;
    const ny = py + size * 2.1;
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    rounded(ctx, px - nw / 2 - noteSize, ny - noteSize, nw + noteSize * 2, noteSize * 2, noteSize);
    ctx.fill();
    ctx.fillStyle = '#35557f';
    ctx.fillText(note, px, ny);
    ctx.restore();
  }
}

async function muxAudio(
  audioData: ArrayBuffer,
  codec: 'aac' | 'opus',
  duration: number,
  muxer: Muxer<ArrayBufferTarget>,
  onProgress: (ratio: number) => void,
  isCancelled: () => boolean,
) {
  const sampleRate = codec === 'aac' ? 44100 : 48000;
  const ctx = new OfflineAudioContext(2, Math.ceil(sampleRate * duration), sampleRate);
  const decoded = await ctx.decodeAudioData(audioData.slice(0));
  const a = decoded.getChannelData(0);
  const b = decoded.numberOfChannels > 1 ? decoded.getChannelData(1) : a;
  const total = Math.min(Math.ceil(duration * sampleRate), decoded.length);
  const encoder = new AudioEncoder({
    output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
    error: (error) => {
      throw error;
    },
  });
  encoder.configure({
    codec: codec === 'aac' ? 'mp4a.40.2' : 'opus',
    sampleRate,
    numberOfChannels: 2,
    bitrate: 160000,
  });
  const framesPerChunk = codec === 'aac' ? 1024 : 960;
  for (let offset = 0; offset < total; offset += framesPerChunk) {
    if (isCancelled()) throw new ExportCancelled('导出已取消');
    const n = Math.min(framesPerChunk, total - offset);
    const data = new Float32Array(n * 2);
    data.set(a.subarray(offset, offset + n), 0);
    data.set(b.subarray(offset, offset + n), n);
    const audio = new AudioData({
      format: 'f32-planar',
      sampleRate,
      numberOfFrames: n,
      numberOfChannels: 2,
      timestamp: Math.round((offset / sampleRate) * 1e6),
      data,
    });
    encoder.encode(audio);
    audio.close();
    if (offset % (framesPerChunk * 40) === 0) {
      onProgress(offset / total);
      await sleep(0);
    }
    while (encoder.encodeQueueSize > 12) await sleep(2);
  }
  await encoder.flush();
  encoder.close();
}

async function renderWithWebCodecs(
  world: World,
  audioData: ArrayBuffer,
  audioCodec: 'aac' | 'opus',
  duration: number,
  width: number,
  height: number,
  onProgress: (progress: ExportProgress) => void,
  isCancelled: () => boolean,
): Promise<ExportResult> {
  const fps = EXPORT_FPS;
  const muxer = new Muxer<ArrayBufferTarget>({
    target: new ArrayBufferTarget(),
    video: { codec: 'avc', width, height },
    audio: { codec: audioCodec, numberOfChannels: 2, sampleRate: audioCodec === 'aac' ? 44100 : 48000 },
    fastStart: 'in-memory',
  });

  onProgress({ phase: 'audio', ratio: 0, message: '正在整理原声与混音' });
  await muxAudio(audioData, audioCodec, duration, muxer, (ratio) =>
    onProgress({ phase: 'audio', ratio, message: '正在整理原声与混音' }), isCancelled);

  let encoderError: Error | null = null;
  const encoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: (error) => {
      encoderError = error as Error;
    },
  });
  encoder.configure({
    codec: 'avc1.42001f',
    width,
    height,
    bitrate: 5_500_000,
    framerate: fps,
    latencyMode: 'quality',
    avc: { format: 'avc' },
  });

  const out = document.createElement('canvas');
  out.width = width;
  out.height = height;
  const ctx = out.getContext('2d', { alpha: false })!;
  const glCanvas = world.renderer.domElement;
  const total = Math.ceil(duration * fps);
  world.beginCapture(width, height);
  try {
    for (let i = 0; i < total; i++) {
      if (isCancelled()) throw new ExportCancelled('导出已取消');
      if (encoderError) throw encoderError;
      const t = i / fps;
      world.frame(t, false, true);
      const scale = width / EXPORT_WIDTH;
      ctx.save();
      ctx.fillStyle = '#eaf1fc';
      ctx.fillRect(0, 0, width, height);
      if (world.fx.blur > 0.1) ctx.filter = `blur(${(world.fx.blur * scale).toFixed(1)}px)`;
      ctx.drawImage(glCanvas, 0, 0, width, height);
      ctx.restore();
      drawContent(ctx, world, t, width, height);
      if (world.fx.flash > 0.01) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, world.fx.flash);
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }
      if (world.fx.fade > 0.01) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, world.fx.fade);
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, '#fff7ee');
        grad.addColorStop(1, '#ffffff');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }
      const frame = new VideoFrame(out, {
        timestamp: Math.round((t * 1e6)),
        duration: Math.round(1e6 / fps),
      });
      encoder.encode(frame, { keyFrame: i % (fps * 2) === 0 });
      frame.close();
      while (encoder.encodeQueueSize > 5) {
        await sleep(2);
        if (encoderError) throw encoderError;
      }
      if (i % 6 === 0 || i === total - 1) {
        onProgress({ phase: 'video', ratio: (i + 1) / total, message: `正在渲染第 ${i + 1} / ${total} 帧` });
        await sleep(0);
      }
    }
    await encoder.flush();
    encoder.close();
    onProgress({ phase: 'finalizing', ratio: 1, message: '正在封装 MP4' });
    muxer.finalize();
    const blob = new Blob([muxer.target.buffer], { type: 'video/mp4' });
    const url = URL.createObjectURL(blob);
    onProgress({ phase: 'done', ratio: 1, message: 'MP4 已生成' });
    return {
      blob,
      url,
      name: '雨爱_思鱼版.mp4',
      note: `${audioCodec === 'aac' ? 'H.264 + AAC' : 'H.264 + Opus 音轨（此浏览器不支持 AAC）'}，${width}×${height}，30fps`,
    };
  } finally {
    world.endCapture();
  }
}

function pickMime(candidates: string[]) {
  return candidates.find((mime) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(mime));
}

/** Realtime MediaRecorder fallback for browsers without H.264 WebCodecs encoding. */
async function recordRealtime(
  world: World,
  audioSrc: string,
  duration: number,
  onProgress: (progress: ExportProgress) => void,
  isCancelled: () => boolean,
): Promise<ExportResult> {
  const mime = pickMime([
    'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
  ]);
  if (!mime || typeof world.renderer.domElement.captureStream !== 'function') {
    throw new ExportUnavailable('这台浏览器不支持 MP4 编码。请使用最新版 Chrome、Edge 或 Safari。');
  }
  const recordingAudio = new Audio(audioSrc);
  const audioCtx = new AudioContext();
  await audioCtx.resume();
  const source = audioCtx.createMediaElementSource(recordingAudio);
  const destination = audioCtx.createMediaStreamDestination();
  source.connect(destination);
  const stream = world.renderer.domElement.captureStream(EXPORT_FPS);
  for (const track of destination.stream.getAudioTracks()) stream.addTrack(track);
  const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 5_500_000 });
  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size) chunks.push(event.data);
  };
  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });
  await recordingAudio.play();
  recorder.start(1000);
  let raf = 0;
  try {
    await new Promise<void>((resolve, reject) => {
      const stop = () => {
        cancelAnimationFrame(raf);
        resolve();
      };
      const tick = () => {
        if (isCancelled()) {
          stop();
          reject(new ExportCancelled('导出已取消'));
          return;
        }
        if (recordingAudio.ended || recordingAudio.currentTime >= duration - 0.05) {
          stop();
          return;
        }
        world.frame(recordingAudio.currentTime);
        onProgress({
          phase: 'video',
          ratio: Math.min(1, recordingAudio.currentTime / duration),
          message: '正在实时录制（此浏览器没有离线编码器）',
        });
        raf = requestAnimationFrame(tick);
      };
      tick();
    });
  } finally {
    if (recorder.state !== 'inactive') recorder.stop();
    recordingAudio.pause();
    await stopped;
    source.disconnect();
    await audioCtx.close();
  }
  const type = mime.startsWith('video/mp4') ? 'video/mp4' : 'video/webm';
  const blob = new Blob(chunks, { type });
  const isMp4 = type === 'video/mp4';
  return {
    blob,
    url: URL.createObjectURL(blob),
    name: isMp4 ? '雨爱_思鱼版.mp4' : '雨爱_思鱼版.webm',
    note: isMp4 ? '浏览器实时录制 MP4（含音频）' : '此浏览器的 WebCodecs 不可用，已改用实时录制 WebM',
  };
}

export function exportMovie(
  world: World,
  audioSrc: string,
  onProgress: (progress: ExportProgress) => void,
  opts?: { duration?: number; width?: number; height?: number; audioFetch?: () => Promise<ArrayBuffer> },
): ExportHandle {
  let cancelled = false;
  const isCancelled = () => cancelled;
  const duration = opts?.duration ?? DURATION;
  const width = opts?.width ?? EXPORT_WIDTH;
  const height = opts?.height ?? EXPORT_HEIGHT;
  const promise = (async () => {
    onProgress({ phase: 'preparing', ratio: 0, message: '正在检查浏览器编码能力' });
    let audioData: ArrayBuffer | null = null;
    const getAudio = async (): Promise<ArrayBuffer> => {
      if (audioData) return audioData;
      onProgress({ phase: 'preparing', ratio: 0.05, message: '正在读取原声音轨' });
      const data = opts?.audioFetch ? await opts.audioFetch() : await fetch(audioSrc).then((r) => {
        if (!r.ok) throw new Error('音轨读取失败');
        return r.arrayBuffer();
      });
      audioData = data;
      return data;
    };
    try {
      if (typeof VideoEncoder !== 'undefined') {
        const h264 = await VideoEncoder.isConfigSupported({
          codec: 'avc1.42001f',
          width,
          height,
          bitrate: 5_500_000,
          framerate: EXPORT_FPS,
          avc: { format: 'avc' },
        }).catch(() => ({ supported: false }));
        if (h264.supported) {
          let audioCodec: 'aac' | 'opus' = 'aac';
          if (typeof AudioEncoder !== 'undefined') {
            const aac = await AudioEncoder.isConfigSupported({
              codec: 'mp4a.40.2',
              sampleRate: 44100,
              numberOfChannels: 2,
              bitrate: 160000,
            }).catch(() => ({ supported: false }));
            audioCodec = aac.supported ? 'aac' : 'opus';
          } else audioCodec = 'opus';
          const data = await getAudio();
          return await renderWithWebCodecs(world, data, audioCodec, duration, width, height, onProgress, isCancelled);
        }
      }
      return await recordRealtime(world, audioSrc, duration, onProgress, isCancelled);
    } finally {
      if (cancelled) world.endCapture();
    }
  })();
  return { cancel: () => { cancelled = true; }, promise };
}

export interface StillResult {
  dataUrl: string;
  width: number;
  height: number;
}

/** Render one finished frame including captions and subtitles without encoding. */
export async function renderStill(world: World, t: number, width = EXPORT_WIDTH, height = EXPORT_HEIGHT): Promise<StillResult> {
  const out = document.createElement('canvas');
  out.width = width;
  out.height = height;
  const ctx = out.getContext('2d', { alpha: false })!;
  world.beginCapture(width, height);
  try {
    world.frame(t, false, true);
    ctx.fillStyle = '#eaf1fc';
    ctx.fillRect(0, 0, width, height);
    if (world.fx.blur > 0.1) ctx.filter = `blur(${world.fx.blur.toFixed(1)}px)`;
    ctx.drawImage(world.renderer.domElement, 0, 0, width, height);
    ctx.filter = 'none';
    drawContent(ctx, world, t, width, height, false);
    return { dataUrl: out.toDataURL('image/png'), width, height };
  } finally {
    world.endCapture();
  }
}

export function downloadExport(result: ExportResult) {
  const a = document.createElement('a');
  a.href = result.url;
  a.download = result.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
