// 音频引擎：BGM（分支 年轮.WAV）+ 合成音效（B♭ 五声音阶，与歌曲调性一致）。
// 所有音效 cue 的时刻都来自 events.ts / 分镜表 —— 与画面同源，前瞻调度做到采样级对齐。
import {
  LANTERNS, PAGES, FLOWERS, FOOTSTEPS, ringIgnite, STUMP_RINGS, denseIgnite, DENSE_RINGS, COUNT_TIMES, WOBBLES, HEART_T, HALO_T, ORB_T, SPOT_ON,
  LIPS_T, ROOT_T, LAMP_ON, BENYU_T,
} from './events';

const PENTA = [233.08, 261.63, 293.66, 349.23, 392.0, 466.16, 523.25, 587.33, 698.46, 783.99, 932.33, 1046.5, 1174.66, 1396.91, 1567.98];
const N = {
  Bb1: 58.27, F2: 87.31, Bb2: 116.54, Eb3: 155.56, F3: 174.61, G3: 196.0, Bb3: 233.08, C4: 261.63, D4: 293.66, Eb4: 311.13,
  F4: 349.23, G4: 392.0, Bb4: 466.16, C5: 523.25, D5: 587.33, F5: 698.46, G5: 783.99, Bb5: 932.33, C6: 1046.5, D6: 1174.66, F6: 1396.91,
};

interface Cue { t: number; dur?: number; run: (a: AudioEngine, when: number, offset: number) => void }

export class AudioEngine {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private music!: GainNode;
  private sfx!: GainNode;
  private verb!: GainNode;
  private buffer: AudioBuffer | null = null;
  private src: AudioBufferSourceNode | null = null;
  private noise: AudioBuffer | null = null;
  private streamDest: MediaStreamAudioDestinationNode | null = null;
  private startCtx = 0;
  private startOff = 0;
  private next = 0;
  private live = new Set<AudioScheduledSourceNode>();
  private env: Float32Array = new Float32Array(1);
  cues: Cue[] = [];
  playing = false;
  duration = 78.878;
  onEnded: (() => void) | null = null;

  async init(url: string, onP?: (p: number, msg: string) => void) {
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain(); this.master.gain.value = 0.95; this.master.connect(ctx.destination);
    this.music = ctx.createGain(); this.music.gain.value = 0.9; this.music.connect(this.master);
    this.sfx = ctx.createGain(); this.sfx.gain.value = 0.8; this.sfx.connect(this.master);
    const conv = ctx.createConvolver();
    conv.buffer = this.impulse(2.6);
    this.verb = ctx.createGain(); this.verb.gain.value = 0.42;
    this.sfx.connect(this.verb); this.verb.connect(conv); conv.connect(this.master);
    onP?.(0.1, '正在读取 年轮.WAV …');
    const res = await fetch(url);
    if (!res.ok) throw new Error(`资源加载失败：${res.status}`);
    const arr = await res.arrayBuffer();
    onP?.(0.5, '正在解码音频 …');
    this.buffer = await ctx.decodeAudioData(arr);
    this.duration = this.buffer.duration;
    const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noise = nb;
    onP?.(0.75, '正在分析人声包络（口型同步）…');
    await this.analyzeVocal();
    this.buildCues();
    onP?.(1, '就绪');
  }

  private impulse(sec: number): AudioBuffer {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * sec);
    const b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2) * (i < 200 ? i / 200 : 1);
    }
    return b;
  }

  /** 人声频段包络（220–2800Hz），60fps，用于本鲸口型 */
  private async analyzeVocal() {
    if (!this.buffer) return;
    const SR = 16000;
    const off = new OfflineAudioContext(1, Math.ceil(this.buffer.duration * SR), SR);
    const s = off.createBufferSource(); s.buffer = this.buffer;
    const hp = off.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 220;
    const lp = off.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2800;
    s.connect(hp); hp.connect(lp); lp.connect(off.destination); s.start();
    const r = await off.startRendering();
    const d = r.getChannelData(0);
    const fps = 60, n = Math.floor(this.buffer.duration * fps);
    const raw = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const c = Math.floor((i / fps) * SR);
      let acc = 0, cnt = 0;
      for (let k = c - 200; k < c + 200; k += 2) { if (k >= 0 && k < d.length) { acc += d[k] * d[k]; cnt++; } }
      raw[i] = Math.sqrt(acc / Math.max(1, cnt));
    }
    const sorted = Array.from(raw).sort((a, b) => a - b);
    const p96 = sorted[Math.floor(sorted.length * 0.96)] || 1;
    const sm = new Float32Array(n);
    let v = 0;
    for (let i = 0; i < n; i++) {
      const x = Math.min(1, raw[i] / p96);
      v = x > v ? v + (x - v) * 0.55 : v + (x - v) * 0.18;
      sm[i] = v;
    }
    // 音节对比：当前包络减去 ±0.4s 滑动均值 —— 只在字头/重音处张嘴，伴奏铺底不会让嘴一直张着
    const W = 24, out = new Float32Array(n);
    let acc = 0;
    for (let i = 0; i < Math.min(n, W); i++) acc += sm[i];
    for (let i = 0; i < n; i++) {
      const lo = i - W - 1, hi = i + W;
      if (hi < n) acc += sm[hi];
      if (lo >= 0) acc -= sm[lo];
      const cnt = Math.min(n - 1, hi) - Math.max(0, lo + 1) + 1;
      const avg = acc / Math.max(1, cnt);
      out[i] = Math.max(0, Math.min(1, (sm[i] - avg) / 0.16 + 0.36));
    }
    this.env = out;
  }

  vocal(t: number): number {
    const i = Math.floor(t * 60);
    return i >= 0 && i < this.env.length ? this.env[i] : 0;
  }

  getStream(): MediaStream {
    if (!this.streamDest) { this.streamDest = this.ctx!.createMediaStreamDestination(); this.master.connect(this.streamDest); }
    return this.streamDest.stream;
  }

  // ---------- 合成器 ----------
  private track<T extends AudioScheduledSourceNode>(n: T, start: number, stop: number): T {
    n.start(start); n.stop(stop);
    this.live.add(n);
    n.onended = () => this.live.delete(n);
    return n;
  }
  private g(v = 1): GainNode { const g = this.ctx!.createGain(); g.gain.value = v; return g; }
  private envl(g: GainNode, t: number, a: number, peak: number, d: number) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  chime(f: number, t: number, gain = 0.05, dur = 2.2) {
    const out = this.g(); out.connect(this.sfx);
    for (const [m, a, dd] of [[1, 1, 1], [2, 0.34, 0.6], [3, 0.14, 0.4], [4.07, 0.07, 0.25]] as const) {
      const o = this.ctx!.createOscillator(); o.type = 'sine'; o.frequency.value = f * m;
      const g = this.g(); this.envl(g, t, 0.004, gain * a, dur * dd);
      o.connect(g); g.connect(out); this.track(o, t, t + dur * dd + 0.1);
    }
  }
  musicBox(f: number, t: number, gain = 0.05) {
    for (const [m, a, dd] of [[1, 1, 1.8], [3, 0.12, 0.5], [5.4, 0.04, 0.2]] as const) {
      const o = this.ctx!.createOscillator(); o.type = 'sine'; o.frequency.value = f * m;
      const g = this.g(); this.envl(g, t, 0.002, gain * a, dd);
      o.connect(g); g.connect(this.sfx); this.track(o, t, t + dd + 0.1);
    }
  }
  pluck(f: number, t: number, gain = 0.04, dur = 0.8) {
    const o = this.ctx!.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
    const o2 = this.ctx!.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2;
    const lp = this.ctx!.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 6, t); lp.frequency.exponentialRampToValueAtTime(f * 1.5, t + dur);
    const g = this.g(); this.envl(g, t, 0.004, gain, dur);
    const g2 = this.g(0.25);
    o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(this.sfx);
    this.track(o, t, t + dur + 0.1); this.track(o2, t, t + dur + 0.1);
  }
  pad(fs: number[], t: number, dur: number, gain = 0.035, offset = 0) {
    const lp = this.ctx!.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 0.3;
    const g = this.g(0.0001);
    const atk = Math.max(0.05, Math.min(1.4, dur * 0.35) - offset);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + atk);
    g.gain.setValueAtTime(gain, t + Math.max(atk, dur - offset - 1.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(atk + 0.1, dur - offset));
    lp.connect(g); g.connect(this.sfx);
    for (const f of fs) for (const det of [-6, 6]) {
      const o = this.ctx!.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = det;
      const og = this.g(0.12); o.connect(og); og.connect(lp);
      this.track(o, t, t + dur - offset + 0.2);
    }
  }
  noiseBed(t: number, dur: number, type: BiquadFilterType, freq: number, gain: number, offset = 0, q = 0.7, lfo = 0) {
    const s = this.ctx!.createBufferSource(); s.buffer = this.noise; s.loop = true;
    const f = this.ctx!.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = this.g(0.0001);
    const rem = Math.max(0.2, dur - offset);
    const atk = Math.min(1.0, rem * 0.3);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + atk);
    g.gain.setValueAtTime(gain, t + Math.max(atk, rem - 1.0));
    g.gain.exponentialRampToValueAtTime(0.0001, t + rem);
    s.connect(f); f.connect(g); g.connect(this.sfx);
    if (lfo > 0) {
      const l = this.ctx!.createOscillator(); l.frequency.value = lfo;
      const lg = this.g(freq * 0.45); l.connect(lg); lg.connect(f.frequency);
      this.track(l, t, t + rem + 0.1);
    }
    this.track(s, t, t + rem + 0.1);
  }
  whoosh(t: number, dur = 0.5, gain = 0.04, up = true) {
    const s = this.ctx!.createBufferSource(); s.buffer = this.noise; s.loop = true;
    const bp = this.ctx!.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2;
    bp.frequency.setValueAtTime(up ? 300 : 2600, t); bp.frequency.exponentialRampToValueAtTime(up ? 2600 : 300, t + dur);
    const g = this.g(0.0001);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp); bp.connect(g); g.connect(this.sfx); this.track(s, t, t + dur + 0.05);
  }
  boom(t: number, gain = 0.15, f0 = 72, f1 = 30, dur = 1.1) {
    const o = this.ctx!.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.8);
    const g = this.g(); this.envl(g, t, 0.01, gain, dur);
    o.connect(g); g.connect(this.sfx); this.track(o, t, t + dur + 0.1);
  }
  thunder(t: number, gain = 0.08) {
    const s = this.ctx!.createBufferSource(); s.buffer = this.noise; s.loop = true;
    const lp = this.ctx!.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(260, t); lp.frequency.exponentialRampToValueAtTime(90, t + 2.6);
    const g = this.g(0.0001);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.25);
    g.gain.exponentialRampToValueAtTime(gain * 0.4, t + 0.8); g.gain.exponentialRampToValueAtTime(gain * 0.7, t + 1.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
    s.connect(lp); lp.connect(g); g.connect(this.sfx); this.track(s, t, t + 2.9);
  }
  heart(t: number, gain = 0.15) { this.boom(t, gain, 62, 38, 0.24); this.boom(t + 0.26, gain * 0.7, 58, 36, 0.24); }
  tick(t: number, f: number, gain = 0.015) {
    const o = this.ctx!.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    const g = this.g(); this.envl(g, t, 0.002, gain, 0.09);
    o.connect(g); g.connect(this.sfx); this.track(o, t, t + 0.15);
  }
  puff(t: number, gain = 0.02) {
    const s = this.ctx!.createBufferSource(); s.buffer = this.noise; s.loop = true;
    const bp = this.ctx!.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(900, t); bp.frequency.exponentialRampToValueAtTime(260, t + 0.2);
    const g = this.g(); this.envl(g, t, 0.01, gain, 0.2);
    s.connect(bp); bp.connect(g); g.connect(this.sfx); this.track(s, t, t + 0.25);
  }
  paper(t: number, gain = 0.022) {
    const s = this.ctx!.createBufferSource(); s.buffer = this.noise; s.loop = true;
    const bp = this.ctx!.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 0.8;
    const g = this.g(0.0001);
    for (let k = 0; k < 4; k++) { const tt = t + k * 0.05; g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(gain * (1 - k * 0.2), tt + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.045); }
    s.connect(bp); bp.connect(g); g.connect(this.sfx); this.track(s, t, t + 0.3);
  }
  bird(t: number, gain = 0.018) {
    for (let k = 0; k < 3; k++) {
      const tt = t + k * 0.11;
      const o = this.ctx!.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(2900 + k * 180, tt); o.frequency.exponentialRampToValueAtTime(4300 - k * 120, tt + 0.07);
      const g = this.g(); this.envl(g, tt, 0.006, gain, 0.07);
      o.connect(g); g.connect(this.sfx); this.track(o, tt, tt + 0.1);
    }
  }
  crickets(t: number, dur: number, gain: number, offset = 0) {
    const rem = Math.max(0.2, dur - offset);
    const o = this.ctx!.createOscillator(); o.type = 'sine'; o.frequency.value = 4400;
    const am = this.ctx!.createOscillator(); am.type = 'square'; am.frequency.value = 28;
    const amg = this.g(0.5); const base = this.g(0);
    const gate = this.ctx!.createOscillator(); gate.type = 'square'; gate.frequency.value = 1.7;
    const gg = this.g(0.5);
    const out = this.g(0.0001);
    out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(gain, t + Math.min(1, rem * 0.3));
    out.gain.setValueAtTime(gain, t + Math.max(0.3, rem - 1)); out.gain.exponentialRampToValueAtTime(0.0001, t + rem);
    am.connect(amg); amg.connect(base.gain); gate.connect(gg); gg.connect(base.gain);
    o.connect(base); base.connect(out); out.connect(this.sfx);
    for (const n of [o, am, gate]) this.track(n, t, t + rem + 0.1);
  }
  orbTones(t: number) {
    const tm = t + (ORB_T.meet - 29.83), tp = t + (ORB_T.part - 29.83);
    const mk = (f0: number, f1: number) => {
      const o = this.ctx!.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, tm);
      const g = this.g(0.0001);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.022, t + 0.5);
      o.connect(g); g.connect(this.sfx);
      return { o, g };
    };
    const a = mk(N.D5, N.F5), b = mk(N.Bb5, N.F5 * 1.003);
    a.o.frequency.setValueAtTime(N.F5, tp); a.o.frequency.exponentialRampToValueAtTime(N.Bb4, tp + 0.9);
    a.g.gain.setValueAtTime(0.022, tp); a.g.gain.exponentialRampToValueAtTime(0.0001, tp + 1.0);
    b.g.gain.setValueAtTime(0.022, tp + 0.4); b.g.gain.exponentialRampToValueAtTime(0.0001, tp + 1.5);
    this.track(a.o, t, tp + 1.1); this.track(b.o, t, tp + 1.6);
  }
  sparkle(t: number, gain = 0.02, n = 5, up = true) {
    for (let k = 0; k < n; k++) this.chime(PENTA[up ? 9 + k : 14 - k] ?? N.Bb5, t + k * 0.06, gain, 0.9);
  }

  // ---------- Cue 表（与画面同源） ----------
  private buildCues() {
    const c: Cue[] = [];
    const at = (t: number, run: (a: AudioEngine, w: number) => void) => c.push({ t, run: (a, w) => run(a, w) });
    const bed = (t: number, dur: number, run: (a: AudioEngine, w: number, off: number) => void) => c.push({ t, dur, run });

    // 序 · 回忆：风与鸟
    bed(0, 12.9, (a, w, off) => a.noiseBed(w, 12.9, 'lowpass', 600, 0.022, off, 0.5, 0.08));
    for (const t of [1.1, 3.9, 5.6, 7.9, 10.4, 11.8]) at(t, (a, w) => a.bird(w));
    at(0.17, (a, w) => a.chime(N.Bb4, w, 0.03, 2.4));
    FOOTSTEPS.forEach((t) => at(t, (a, w) => a.puff(w, 0.011)));
    at(2.235, (a, w) => { a.chime(N.F5, w, 0.05, 2.6); a.chime(N.Bb5, w + 0.02, 0.025, 2.0); });
    at(5.12, (a, w) => a.whoosh(w, 0.9, 0.03));
    at(8.702, (a, w) => a.chime(N.D5, w, 0.035, 2.2));
    at(9.652, (a, w) => a.chime(N.Bb4, w, 0.028, 1.8));
    at(10.211, (a, w) => { a.boom(w, 0.09, 110, 70, 0.9); a.chime(N.F4, w + 0.02, 0.04, 2.6); });
    // 春去秋来：延时呼啸 + 渐快的钟摆
    at(12.965, (a, w) => a.whoosh(w, 3.1, 0.045));
    { let t = 12.97, iv = 0.42; while (t < 16.0) { const tt = t; at(tt, (a, w) => a.tick(w, 2600, 0.016)); t += iv; iv = Math.max(0.07, iv * 0.84); } }
    at(15.0, (a, w) => a.noiseBed(w, 1.0, 'bandpass', 3000, 0.03));
    // 黄昏
    at(16.117, (a, w) => a.pad([N.Eb3, N.Bb3, N.G4], w, 3.6, 0.03));
    at(18.065, (a, w) => { a.pad([N.Bb2, N.F3], w, 2.4, 0.035); a.chime(N.F4, w, 0.03, 2.4); });
    // 寒夜
    bed(19.55, 6.4, (a, w, off) => a.noiseBed(w, 6.4, 'bandpass', 380, 0.03, off, 0.7, 0.12));
    at(19.57, (a, w) => a.chime(N.Bb5, w, 0.045, 3.0));
    at(21.31, (a, w) => a.pluck(N.F5, w, 0.03, 1.4));
    // 破晓
    at(23.29, (a, w) => { [N.Bb4, N.C5, N.D5, N.F5, N.G5, N.Bb5].forEach((f, i) => a.chime(f, w + i * 0.11, 0.035, 1.8)); a.pad([N.Bb3, N.F4, N.D5], w, 2.6, 0.025); });
    // 起风 · 阴天
    at(25.984, (a, w) => a.thunder(w, 0.08));
    bed(25.984, 6.7, (a, w, off) => a.noiseBed(w, 6.7, 'lowpass', 700, 0.028, off, 0.5, 0.15));
    for (const t of [26.883, 28.23]) at(t, (a, w) => a.whoosh(w, 1.1, 0.04));
    at(29.83, (a, w) => a.orbTones(w));
    at(ORB_T.meet, (a, w) => { a.chime(N.F5, w, 0.03, 1.6); a.chime(N.Bb5, w + 0.03, 0.02, 1.4); });
    at(ORB_T.part, (a, w) => { a.pluck(N.G5, w, 0.04, 0.7); a.whoosh(w, 0.55, 0.022, false); });
    // 雨
    bed(32.62, 8.0, (a, w, off) => a.noiseBed(w, 8.0, 'highpass', 1400, 0.045, off, 0.5));
    at(32.8, (a, w) => a.thunder(w, 0.065));
    at(34.778, (a, w) => a.heart(w, 0.15));
    at(36.821, (a, w) => a.pluck(N.Bb3, w, 0.055, 1.8));
    // 荒草丛生 · 安稳
    at(39.1, (a, w) => a.noiseBed(w, 2.8, 'bandpass', 2200, 0.026));
    FLOWERS.forEach((f, i) => { if (i % 4 === 0) at(f.pop, (a, w) => a.pluck(PENTA[8 + ((i / 4) % 7)], w, 0.02, 0.5)); });
    for (const t of [40.6, 41.9, 43.2]) at(t, (a, w) => a.bird(w, 0.016));
    bed(42.326, 6.5, (a, w, off) => a.crickets(w, 6.5, 0.012, off));
    at(44.327, (a, w) => a.chime(N.G5, w, 0.04, 2.0));
    at(45.95, (a, w) => { a.boom(w, 0.05, 180, 120, 0.25); a.pad([N.Bb2, N.F3], w, 2.6, 0.025); });
    at(46.852, (a, w) => { [N.Bb5, N.D6, N.F6].forEach((f, i) => a.chime(f, w + i * 0.07, 0.028, 1.6)); });
    // 是年轮：吸气 → 闪白
    at(48.81, (a, w) => { a.whoosh(w, 0.45, 0.05, true); a.sparkle(w, 0.012, 4, true); });
    at(49.255, (a, w) => { a.boom(w, 0.2); [N.Bb5, N.D6, N.F6].forEach((f) => a.chime(f, w, 0.045, 3.0)); });
    for (let i = 0; i < STUMP_RINGS; i++) at(ringIgnite(i), (a, w) => a.tick(w, PENTA[i % PENTA.length] * 2, 0.018));
    // 副歌夜
    bed(51.378, 21.1, (a, w, off) => a.pad([N.Bb2, N.F3, N.Bb3], w, 21.1, 0.018, off));
    bed(51.4, 21.0, (a, w, off) => a.crickets(w, 21.0, 0.006, off));
    COUNT_TIMES.forEach((t, i) => at(t, (a, w) => a.chime([N.Bb5, N.C6, N.D6][i], w, 0.055, 2.0)));
    at(55.182, (a, w) => a.pluck(N.F4, w, 0.035, 1.0));
    at(HEART_T.appear, (a, w) => a.sparkle(w, 0.022, 5, true));
    at(HEART_T.sink, (a, w) => a.boom(w, 0.12, 130, 40, 0.6));
    at(HEART_T.sealed, (a, w) => { a.chime(N.Bb4, w, 0.045, 2.4); a.chime(N.F5, w + 0.04, 0.03, 2.0); });
    for (let i = 0; i < DENSE_RINGS; i++) at(denseIgnite(i), (a, w) => a.tick(w, PENTA[(i * 3) % PENTA.length] * 2, 0.011));
    at(SPOT_ON, (a, w) => { a.boom(w, 0.07, 95, 60, 0.3); a.noiseBed(w, 0.08, 'highpass', 1800, 0.05); a.chime(N.D5, w + 0.02, 0.035, 2.0); });
    for (const t of WOBBLES) at(t, (a, w) => a.chime(N.G4, w, 0.03, 1.4));
    PAGES.forEach((p) => at(p.spawn, (a, w) => a.paper(w)));
    at(68.313, (a, w) => a.chime(N.D5, w, 0.04, 2.2));
    // 幻想永恒 · 天灯
    at(69.371, (a, w) => a.pad([N.Bb3, N.D4, N.F4, N.C5], w, 3.2, 0.04));
    LANTERNS.forEach((L, i) => at(L.spawn, (a, w) => a.tick(w, PENTA[9 + (i % 6)], 0.01)));
    at(HALO_T.appear, (a, w) => a.sparkle(w, 0.02, 4, true));
    at(HALO_T.flash, (a, w) => { a.chime(N.Bb5, w, 0.05, 2.6); a.chime(N.F6, w + 0.03, 0.03, 2.0); a.boom(w, 0.06); });
    // 灯灭
    at(HALO_T.broken, (a, w) => { a.whoosh(w, 0.9, 0.032, false); a.chime(N.Eb4, w + 0.04, 0.032, 2.0); });
    LANTERNS.forEach((L) => at(L.out, (a, w) => a.puff(w, 0.018)));
    bed(74.356, 4.5, (a, w, off) => { a.noiseBed(w, 4.5, 'lowpass', 160, 0.012, off, 0.4); });
    at(76.231, (a, w) => a.musicBox(N.Bb5, w, 0.05));
    at(77.195, (a, w) => { [N.F5, N.D5, N.Bb4].forEach((f, i) => a.musicBox(f, w + i * 0.38, 0.045)); a.pluck(N.Bb2, w, 0.035, 2.2); });

    // —— v3：与新分镜同源的细节音 ——
    at(0.3, (a, w) => a.noiseBed(w, 1.7, 'bandpass', 5200, 0.011));                 // 「勾勒」：笔锋描圈的沙沙声
    at(LIPS_T.print, (a, w) => a.chime(N.D6, w, 0.022, 1.3));                       // 唇边一枚光圈
    at(ROOT_T.flow + 0.05, (a, w) => a.sparkle(w, 0.012, 4, false));                 // 记忆顺根须流下
    at(ROOT_T.trunk + 0.1, (a, w) => a.sparkle(w, 0.01, 5, true));                   // 沿树干攀升
    for (const dt of [0.02, 0.15, 0.29, 0.44]) at(LAMP_ON + dt, (a, w) => a.tick(w, 1850, 0.011)); // 路灯闪亮
    at(BENYU_T.push + 0.02, (a, w) => a.musicBox(N.F6, w, 0.016));                   // 笨鱼把碗往前推
    at(BENYU_T.back + 0.18, (a, w) => a.musicBox(N.D6, w, 0.011));                   // 又收回
    at(BENYU_T.lift, (a, w) => { a.paper(w, 0.02); a.whoosh(w, 0.6, 0.016); });     // 纸条被风卷起
    at(BENYU_T.land, (a, w) => a.puff(w, 0.014));                                    // 落进积水
    at(37.75, (a, w) => a.chime(N.Bb5, w, 0.024, 2.4));                              // 字迹显现

    c.sort((x, y) => x.t - y.t);
    this.cues = c;
  }

  /** 每帧调用：把未来 150ms 内的 cue 按精确时刻排进 AudioContext */
  schedule(T: number) {
    if (!this.ctx || !this.playing) return;
    const now = this.ctx.currentTime;
    while (this.next < this.cues.length && this.cues[this.next].t < T + 0.15) {
      const cue = this.cues[this.next++];
      const when = this.startCtx + (cue.t - this.startOff);
      if (when < now - 0.06) continue;
      cue.run(this, Math.max(when, now), 0);
    }
  }

  private silenceSfx() {
    for (const n of this.live) { try { n.stop(); } catch { /* noop */ } }
    this.live.clear();
  }

  async play(from?: number) {
    if (!this.ctx || !this.buffer) return;
    await this.ctx.resume();
    this.stopSrc();
    this.silenceSfx();
    const off = Math.max(0, Math.min(from ?? this.startOff, this.duration - 0.05));
    const src = this.ctx.createBufferSource();
    src.buffer = this.buffer;
    src.connect(this.music);
    const t0 = this.ctx.currentTime + 0.03;
    src.start(t0, off);
    this.startCtx = t0; this.startOff = off;
    this.src = src;
    this.playing = true;
    this.next = this.cues.findIndex((q) => q.t >= off);
    if (this.next < 0) this.next = this.cues.length;
    for (const q of this.cues) if (q.dur && q.t < off && off < q.t + q.dur - 0.3) q.run(this, t0, off - q.t);
    src.onended = () => {
      if (this.src === src && this.playing) { this.playing = false; this.startOff = this.duration; this.onEnded?.(); }
    };
  }

  pause() {
    if (!this.playing) return;
    this.startOff = this.getT();
    this.stopSrc();
    this.silenceSfx();
    this.playing = false;
  }

  private stopSrc() {
    if (this.src) { this.src.onended = null; try { this.src.stop(); } catch { /* noop */ } this.src.disconnect(); this.src = null; }
  }

  seek(t: number) {
    const was = this.playing;
    this.stopSrc(); this.silenceSfx();
    this.playing = false;
    this.startOff = Math.max(0, Math.min(t, this.duration));
    if (was) void this.play(this.startOff);
  }

  getT(): number {
    if (!this.ctx) return 0;
    if (!this.playing) return this.startOff;
    return Math.max(0, Math.min(this.duration, this.startOff + (this.ctx.currentTime - this.startCtx)));
  }

  /** 自检：把全部 cue 在静音下排一遍，返回异常与人声包络统计 */
  selfTest(): { cues: number; errors: string[]; vocalMean: number; vocalP90: number } {
    const errors: string[] = [];
    if (!this.ctx) return { cues: 0, errors: ['no ctx'], vocalMean: 0, vocalP90: 0 };
    const keep = this.sfx.gain.value;
    this.sfx.gain.value = 0;
    const now = this.ctx.currentTime + 0.3;
    for (const q of this.cues) {
      try { q.run(this, now, q.dur ? q.dur * 0.4 : 0); } catch (e) { errors.push(q.t.toFixed(3) + ' ' + String(e)); }
    }
    this.silenceSfx();
    this.sfx.gain.value = keep;
    const arr = Array.from(this.env).sort((a, b) => a - b);
    const mean = arr.reduce((a, b) => a + b, 0) / Math.max(1, arr.length);
    return { cues: this.cues.length, errors, vocalMean: mean, vocalP90: arr[Math.floor(arr.length * 0.9)] ?? 0 };
  }

  setMusic(v: number) { if (this.music) this.music.gain.value = v; }
  setSfx(v: number) { if (this.sfx) this.sfx.gain.value = v; }
}

export const audio = new AudioEngine();