// 成片合成：WebGL 画面 + 电影遮幅 + 逐词卡拉OK字幕 + 片头/片尾字卡，全部画在同一张画布上，
// 预览与导出 MP4 完全一致（字幕烧录进画面）。
import { LINES } from './timeline';

const BODY_FONT = '"Noto Serif SC","Source Han Serif SC","Songti SC","STSong",serif';
const TITLE_FONT = '"ZCOOL XiaoWei","Noto Serif SC","Source Han Serif SC","Songti SC",serif';
const sm = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

export class Compositor {
  canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  w = 1280; h = 720;

  constructor(canvas: HTMLCanvasElement, w: number, h: number) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.resize(w, h);
  }

  resize(w: number, h: number) {
    this.w = w; this.h = h;
    this.canvas.width = w; this.canvas.height = h;
  }

  /** 画一层 3D 画面（叠化时以 alpha 叠第二层） */
  base(src: HTMLCanvasElement, alpha: number) {
    const { ctx, w, h } = this;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.shadowBlur = 0;
    ctx.drawImage(src, 0, 0, w, h);
    ctx.restore();
  }

  /** 遮幅 + 片头片尾字卡 + 逐词字幕（叠化期间只画一次，不重影） */
  overlay(T: number) {
    const { ctx, w, h } = this;
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    const bar = Math.round(h * 0.058);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, bar);
    ctx.fillRect(0, h - bar, w, bar);
    this.titles(T);
    this.subtitle(T, bar);
  }

  draw(src: HTMLCanvasElement, T: number) {
    this.base(src, 1);
    this.overlay(T);
  }

  private subtitle(T: number, bar: number) {
    const L = LINES.find((l) => T >= l.t - 0.3 && T < l.end + 0.05);
    if (!L) return;
    const { ctx, w, h } = this;
    const fs = Math.round(h * 0.047);
    ctx.font = `700 ${fs}px ${BODY_FONT}`;
    ctx.textBaseline = 'alphabetic';
    const gap = fs * 0.1;
    const widths = L.words.map((wd) => ctx.measureText(wd.w).width);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (L.words.length - 1);
    let x = (w - total) / 2;
    const y = h - bar - fs * 0.85;
    const alpha = sm((T - (L.t - 0.3)) / 0.3) * (1 - sm((T - (L.end - 0.15)) / 0.2));
    const grad = ctx.createLinearGradient(0, y - fs, 0, y + fs * 0.2);
    grad.addColorStop(0, '#fff8e6');
    grad.addColorStop(1, '#ffc98a');
    ctx.save();
    ctx.globalAlpha = alpha;
    L.words.forEach((wd, i) => {
      ctx.shadowColor = 'rgba(0,0,0,0.68)';
      ctx.shadowBlur = fs * 0.38;
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillText(wd.w, x, y);
      const fillDur = Math.min(0.9, Math.max(0.22, wd.d * 0.8));
      const p = Math.min(1, Math.max(0, (T - wd.t) / fillDur));
      if (p > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x - 2, y - fs * 1.25, widths[i] * p + 2, fs * 1.7);
        ctx.clip();
        ctx.shadowColor = wd.emph ? 'rgba(255,184,110,0.95)' : 'rgba(255,190,120,0.72)';
        ctx.shadowBlur = fs * (wd.emph ? 0.72 : 0.45);
        ctx.fillStyle = grad;
        ctx.fillText(wd.w, x, y);
        ctx.restore();
      }
      x += widths[i] + gap;
    });
    ctx.restore();
  }

  private titles(T: number) {
    const { ctx, w, h } = this;
    const a1 = sm((T - 0.2) / 0.6) * (1 - sm((T - 2.35) / 0.7));
    if (a1 > 0.002) this.card('年  轮', '本 鲸 · 软 3D MV', a1, h * 0.41, h * 0.12);
    const a2 = sm((T - 77.55) / 0.8);
    if (a2 > 0.002) {
      ctx.save();
      ctx.globalAlpha = a2 * 0.35;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      this.card('年  轮', '— 完 —', a2, h * 0.43, h * 0.085);
    }
  }

  private card(title: string, sub: string, a: number, y: number, size: number) {
    const { ctx, w, h } = this;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `400 ${Math.round(size)}px ${TITLE_FONT}`;
    ctx.shadowColor = 'rgba(255,214,160,0.6)';
    ctx.shadowBlur = size * 0.38;
    ctx.fillStyle = '#fff6e8';
    ctx.fillText(title, w / 2, y);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255,236,210,0.58)';
    ctx.lineWidth = Math.max(1, h / 720);
    const lw = size * 1.6;
    ctx.beginPath();
    ctx.moveTo(w / 2 - lw, y + size * 0.62); ctx.lineTo(w / 2 - size * 0.12, y + size * 0.62);
    ctx.moveTo(w / 2 + size * 0.12, y + size * 0.62); ctx.lineTo(w / 2 + lw, y + size * 0.62);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,240,220,0.92)';
    ctx.font = `700 ${Math.round(h * 0.026)}px ${BODY_FONT}`;
    ctx.fillText(sub, w / 2, y + size * 0.62);
    ctx.restore();
  }
}
