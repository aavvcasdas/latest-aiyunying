import songUrl from '../assets/song.mp3';
import { DURATION } from './lyrics';

/** 音频时钟：画面永远跟着音乐走；解码失败时退回墙钟 */
export class Player {
  el = new Audio(); playing = false; t = 0; silent = false; private wall = 0; onEnded?: () => void;
  async load() {
    try {
      const blob = await (await fetch(songUrl)).blob();
      this.el.src = URL.createObjectURL(blob); this.el.preload = 'auto';
      await new Promise<void>((res, rej) => { this.el.onloadedmetadata = () => res(); this.el.onerror = () => rej(new Error('audio')); this.el.load(); });
    } catch (e) { console.warn('音频加载失败，改为无声播放', e); this.silent = true; }
  }
  time(): number {
    if (!this.playing) return this.t;
    const v = this.silent ? (performance.now() - this.wall) / 1000 : this.el.currentTime;
    return Math.min(DURATION, v);
  }
  async play() {
    if (this.t >= DURATION - 0.1) this.t = 0;
    if (!this.silent) { try { this.el.currentTime = this.t; await this.el.play(); } catch { this.silent = true; } }
    this.wall = performance.now() - this.t * 1000; this.playing = true;
  }
  pause() { if (!this.playing) return; this.t = this.time(); this.playing = false; this.el.pause(); }
  seek(t: number) { this.t = Math.max(0, Math.min(DURATION - 0.01, t)); if (this.playing) { if (!this.silent) this.el.currentTime = this.t; this.wall = performance.now() - this.t * 1000; } }
  set muted(v: boolean) { this.el.muted = v; }
  tick() { if (this.playing && this.time() >= DURATION - 0.03) { this.playing = false; this.t = DURATION; this.el.pause(); this.onEnded?.(); } }
}
