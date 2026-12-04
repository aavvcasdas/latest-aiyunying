// 成片导出：canvas.captureStream + WebAudio 流 → MediaRecorder
// 优先 MP4 (H.264/AAC)，浏览器不支持时自动降级 WebM 并提示。
export interface MimePick { mime: string; ext: string; isMp4: boolean; }

const CANDIDATES: [string, string][] = [
  ['video/mp4;codecs="avc1.640028,mp4a.40.2"', 'mp4'],
  ['video/mp4;codecs="avc1.4d0028,mp4a.40.2"', 'mp4'],
  ['video/mp4;codecs="avc1.42E028,mp4a.40.2"', 'mp4'],
  ['video/mp4;codecs="avc1.42E01E,mp4a.40.2"', 'mp4'],
  ['video/mp4;codecs=avc1,mp4a.40.2', 'mp4'],
  ['video/mp4;codecs=avc1,opus', 'mp4'],
  ['video/mp4;codecs=avc1', 'mp4'],
  ['video/mp4', 'mp4'],
  ['video/webm;codecs=vp9,opus', 'webm'],
  ['video/webm;codecs=vp8,opus', 'webm'],
  ['video/webm', 'webm'],
];

export function pickMime(): MimePick | null {
  if (typeof MediaRecorder === 'undefined') return null;
  for (const [mime, ext] of CANDIDATES) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) return { mime, ext, isMp4: ext === 'mp4' };
    } catch { /* next */ }
  }
  return null;
}

export class MvRecorder {
  private rec: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  onChunkError: ((e: unknown) => void) | null = null;

  get active() { return !!this.rec && this.rec.state === 'recording'; }
  get mimeType() { return this.rec?.mimeType ?? ''; }

  start(canvas: HTMLCanvasElement, audioStream: MediaStream, fps = 30): MimePick | null {
    const pick = pickMime();
    if (!pick) return null;
    const canvasStream = canvas.captureStream(fps);
    const tracks = [
      ...canvasStream.getVideoTracks(),
      ...audioStream.getAudioTracks(),
    ];
    const stream = new MediaStream(tracks);
    this.chunks = [];
    this.rec = new MediaRecorder(stream, {
      mimeType: pick.mime,
      videoBitsPerSecond: 14_000_000,
      audioBitsPerSecond: 192_000,
    });
    this.rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) this.chunks.push(e.data); };
    this.rec.onerror = (e) => this.onChunkError?.(e);
    this.rec.start(300);
    return pick;
  }

  stop(): Promise<{ blob: Blob; pick: MimePick }> {
    const rec = this.rec!;
    const pick = pickMime()!;
    return new Promise((resolve, reject) => {
      rec.onstop = () => {
        const blob = new Blob(this.chunks, { type: rec.mimeType || pick.mime });
        this.rec = null;
        this.chunks = [];
        resolve({ blob, pick: { ...pick, mime: rec.mimeType || pick.mime } });
      };
      rec.onerror = (e) => reject(e);
      try { rec.stop(); } catch (e) { reject(e); }
    });
  }

  cancel() {
    if (this.rec && this.rec.state !== 'inactive') {
      this.rec.onstop = null;
      try { this.rec.stop(); } catch { /* noop */ }
    }
    this.rec = null;
    this.chunks = [];
  }
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 8000);
}