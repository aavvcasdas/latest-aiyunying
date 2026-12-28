import { Director, END } from "./director";
import { parseSubs } from "./text";

export type Quality = "auto" | "high" | "low";
const STEPS = [1080, 900, 720, 576, 450];

/** Audio is the only clock. Everything on screen is a pure function of its time. */
export class Player {
  d: Director;
  audio = new Audio();
  onTime: (t: number) => void = () => {};
  onState: (s: "play" | "pause" | "end") => void = () => {};
  onNote: (s: string) => void = () => {};
  private raf = 0;
  private url = "";
  private est = 0;
  private last = 0;
  private uiT = 0;
  private dirty = true;
  private step = 0;
  private slow = 0;
  private avg = 0.016;
  private base = 0;
  private locked = false;
  private q: Quality = "auto";
  private ro: ResizeObserver;
  private ac: AudioContext | null = null;
  private tap: MediaStreamAudioDestinationNode | null = null;
  private rec: MediaRecorder | null = null;
  private dead = false;

  constructor(
    public cv: HTMLCanvasElement,
    public box: HTMLElement,
    src: string,
  ) {
    this.d = new Director(cv);
    this.url = src;
    if (src.startsWith("data:")) {
      const i = src.indexOf(",");
      const b = atob(src.slice(i + 1));
      const u = new Uint8Array(b.length);
      for (let k = 0; k < b.length; k++) u[k] = b.charCodeAt(k);
      this.url = URL.createObjectURL(new Blob([u], { type: "audio/mpeg" }));
    }
    this.audio.src = this.url;
    this.audio.preload = "auto";
    this.audio.onended = () => this.finish();
    this.audio.onplay = () => this.onState("play");
    this.audio.onpause = () => !this.audio.ended && this.onState("pause");
    this.ro = new ResizeObserver(() => this.fit());
    this.ro.observe(box);
    this.fit();
  }
  get time() {
    return this.audio.currentTime;
  }
  private fit() {
    const W = this.box.clientWidth || 1280;
    const H = this.box.clientHeight || 720;
    const w = Math.min(W, (H * 16) / 9);
    const h = (w * 9) / 16;
    this.cv.style.width = `${w}px`;
    this.cv.style.height = `${h}px`;
    const want = h * Math.min(window.devicePixelRatio || 1, 2);
    const cap = this.rec ? 1080 : this.q === "high" ? 1080 : this.q === "low" ? 576 : STEPS[this.step];
    const rh = this.rec ? 1080 : Math.round(Math.min(cap, Math.max(360, want)) / 2) * 2;
    this.d.size(Math.round((rh * 16) / 9 / 2) * 2, rh, rh >= 900 || this.rec ? 4 : 2);
    this.dirty = true;
  }
  async load(cb: (k: number) => void) {
    const fast = new URLSearchParams(location.search).has("fast");
    await this.d.load(cb, !fast);
    if (this.dead) return;
    this.fit();
    (window as any).__mv = this;
    this.d.render(26.6);
    this.dirty = false;
    const loop = () => {
      if (this.dead) return;
      this.raf = requestAnimationFrame(loop);
      this.tick();
    };
    loop();
  }
  private tick() {
    const now = performance.now() / 1000;
    const dt = Math.min(0.6, now - this.last);
    this.last = now;
    const a = this.audio;
    if (!a.paused && !a.ended) {
      this.est += dt;
      const e = a.currentTime - this.est;
      if (Math.abs(e) > 0.12) this.est = a.currentTime;
      else this.est += e * 0.06;
      this.d.render(this.est);
      this.adapt(dt);
      if (now - this.uiT > 0.2) {
        this.uiT = now;
        this.onTime(this.est);
      }
    } else if (this.dirty) this.d.render(this.started ? this.est : 26.6);
    this.dirty = false;
  }
  private started = false;
  /** lower the resolution only while that actually buys frame rate */
  private adapt(dt: number) {
    if (this.q !== "auto" || this.rec || this.locked) return;
    this.avg += (dt - this.avg) * 0.04;
    this.slow = dt > 0.024 ? this.slow + 1 : Math.max(0, this.slow - 0.5);
    if (this.slow < 60) return;
    this.slow = 0;
    if (this.step < STEPS.length - 1) {
      this.base ||= this.avg;
      this.step++;
    } else {
      // the display or the CPU is the limit, not the pixels: go back to full quality
      if (this.avg > this.base * 0.93) this.step = 0;
      this.locked = true;
    }
    this.fit();
  }
  play(t?: number) {
    this.started = true;
    if (t !== undefined) {
      this.audio.currentTime = t;
      this.est = t;
    }
    void this.ac?.resume();
    this.audio.play().catch(() => this.onNote("浏览器拦截了播放，请再点一次"));
  }
  toggle() {
    if (this.audio.ended) this.play(0);
    else if (this.audio.paused) this.play();
    else this.audio.pause();
  }
  seek(t: number) {
    if (this.rec) return;
    t = Math.max(0, Math.min(END - 0.1, t));
    this.started = true;
    this.audio.currentTime = t;
    this.est = t;
    this.dirty = true;
    this.onTime(t);
    if (this.audio.paused) this.onState("pause");
  }
  volume(v: number) {
    this.audio.volume = v;
  }
  setQuality(q: Quality) {
    this.q = q;
    this.step = 0;
    this.slow = 0;
    this.base = 0;
    this.locked = false;
    this.fit();
  }
  subtitles(src: string) {
    const s = parseSubs(src);
    this.d.text.subs = s;
    this.d.text.on = true;
    this.dirty = true;
    return s.length;
  }
  /** hide or show the built-in lines */
  toggleSubs() {
    this.d.text.on = !this.d.text.on;
    this.dirty = true;
    return this.d.text.on;
  }
  private finish() {
    this.onState("end");
    this.onTime(END);
    if (this.rec && this.rec.state !== "inactive") this.rec.stop();
  }
  async record(): Promise<boolean> {
    const types = ["video/mp4;codecs=avc1.640028,mp4a.40.2", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
    const type = typeof MediaRecorder === "undefined" ? undefined : types.find((x) => MediaRecorder.isTypeSupported(x));
    if (!type || !this.cv.captureStream) {
      this.onNote("这个浏览器不支持录制，请使用新版 Chrome 或 Edge");
      return false;
    }
    if (!this.ac) {
      this.ac = new AudioContext();
      const s = this.ac.createMediaElementSource(this.audio);
      this.tap = this.ac.createMediaStreamDestination();
      s.connect(this.ac.destination);
      s.connect(this.tap);
    }
    await this.ac.resume();
    const v = this.cv.captureStream(60);
    const m = new MediaStream([...v.getVideoTracks(), ...this.tap!.stream.getAudioTracks()]);
    const chunks: Blob[] = [];
    const r = new MediaRecorder(m, { mimeType: type, videoBitsPerSecond: 18_000_000, audioBitsPerSecond: 256_000 });
    r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    r.onstop = () => {
      const ok = this.rec === r;
      this.rec = null;
      this.fit();
      if (!ok) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(chunks, { type }));
      a.download = `瓶中夏.${type.includes("mp4") ? "mp4" : "webm"}`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
      this.onNote("导出完成");
    };
    this.rec = r;
    this.fit();
    this.play(0);
    r.start(1000);
    return true;
  }
  cancelRecord() {
    const r = this.rec;
    this.rec = null;
    if (r && r.state !== "inactive") r.stop();
    this.audio.pause();
    this.fit();
  }
  dispose() {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.audio.pause();
    if (this.url.startsWith("blob:")) URL.revokeObjectURL(this.url);
    this.d.r.dispose();
  }
}
