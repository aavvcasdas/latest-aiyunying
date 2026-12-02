import { useCallback, useEffect, useRef, useState } from "react";
import songUrl from "./assets/song.mp3";
import { createMV, THEME, ARC, BOARD } from "./mv";
import type { MV } from "./mv/engine";
import { DUR, FADE_AT, LINES } from "./mv/timeline";

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const SECTIONS: [number, string][] = [[0, "旧剧本"], [24.49, "片名"], [28.5, "小红帽"], [44.75, "小美人鱼"], [60.92, "高塔"], [76.7, "副歌·改写"], [100.9, "黎明"]];
const CAPTURE = typeof location !== "undefined" && new URLSearchParams(location.search).has("capture");

class Player {
  buf: AudioBuffer | null = null; ctx: AudioContext | null = null; src: AudioBufferSourceNode | null = null; gain: GainNode | null = null;
  t0 = 0; off = 0; playing = false; vol = 0.9;
  async load() { const arr = await (await fetch(songUrl)).arrayBuffer(); this.buf = await new OfflineAudioContext(2, 44100, 44100).decodeAudioData(arr); }
  async play(from: number) {
    if (!this.buf) return; if (!this.ctx) this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ latencyHint: "interactive" });
    const ctx = this.ctx; if (ctx.state !== "running") await ctx.resume(); this.stopSrc();
    const g = ctx.createGain(); g.connect(ctx.destination); const s = ctx.createBufferSource(); s.buffer = this.buf; s.connect(g);
    const when = ctx.currentTime + 0.05; const fadeVal = (t: number) => (t < FADE_AT ? 1 : Math.max(0, 1 - (t - FADE_AT) / (DUR - 0.4 - FADE_AT)));
    g.gain.setValueAtTime(this.vol * fadeVal(from), when);
    if (from < FADE_AT) g.gain.setValueAtTime(this.vol, when + (FADE_AT - from));
    g.gain.linearRampToValueAtTime(0.0001, when + Math.max(0.05, DUR - 0.4 - from));
    s.start(when, Math.max(0, from)); this.src = s; this.gain = g; this.t0 = when; this.off = from; this.playing = true;
  }
  stopSrc() { if (this.src) { try { this.src.stop(); } catch { /* 已停 */ } this.src.disconnect(); this.src = null; } }
  pause() { this.off = this.time(); this.stopSrc(); this.playing = false; }
  time() { if (!this.playing || !this.ctx) return this.off; const lat = (this.ctx.outputLatency || 0) + (this.ctx.baseLatency || 0); return Math.max(this.off, this.off + this.ctx.currentTime - this.t0 - lat); }
}

export default function App() {
  const wrap = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const mvRef = useRef<MV | null>(null), player = useRef(new Player()), T = useRef(0), dirty = useRef(true);
  const [ready, setReady] = useState(false), [audioOk, setAudioOk] = useState(false), [err, setErr] = useState("");
  const [started, setStarted] = useState(false), [playing, setPlaying] = useState(false), [t, setT] = useState(0), [board, setBoard] = useState(false);

  useEffect(() => {
    let dead = false;
    player.current.load().then(() => !dead && setAudioOk(true)).catch((e) => setErr("音频解码失败：" + e));
    (async () => {
      try {
        const r = wrap.current!.getBoundingClientRect();
        const mv = await createMV(canvas.current!, Math.max(320, Math.round(r.width)), Math.max(180, Math.round(r.height)));
        if (dead) return; mvRef.current = mv;
        (window as any).__mv = { duration: DUR, fps: 30, shots: mv.shots.length, ready: () => true,
          render: (s: number, w = 1280, h = Math.round((w * 9) / 16)) => { mv.resize(w, h); T.current = s; mv.render(s); return canvas.current!.toDataURL("image/png"); } };
        mv.render(0); setReady(true);
      } catch (e: any) { console.error(e); setErr(String(e?.message || e)); }
    })();
    return () => { dead = true; };
  }, []);

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const ro = new ResizeObserver(() => { const r = el.getBoundingClientRect(); mvRef.current?.resize(Math.max(320, Math.round(r.width)), Math.max(180, Math.round(r.height))); dirty.current = true; });
    ro.observe(el); return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0, last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop); const mv = mvRef.current; if (!mv) return; const p = player.current;
      if (p.playing) { T.current = p.time(); dirty.current = true; if (T.current >= DUR) { p.pause(); p.off = DUR; T.current = DUR; setPlaying(false); } }
      if (dirty.current) { dirty.current = false; mv.render(T.current); }
      if (now - last > 80) { last = now; setT(T.current); }
    };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }, []);

  const play = useCallback(async () => {
    const p = player.current; if (!p.buf) return; let from = T.current; if (from >= DUR - 0.3) from = 0;
    try { await p.play(from); setPlaying(true); setStarted(true); setBoard(false); } catch (e) { setErr("播放失败：" + e); }
  }, []);
  const pause = useCallback(() => { player.current.pause(); T.current = player.current.off; setPlaying(false); }, []);
  const seek = useCallback((v: number) => { const p = player.current; T.current = v; dirty.current = true; setT(v); if (p.playing) void p.play(v); else p.off = v; }, []);
  const toggle = useCallback(() => (player.current.playing ? pause() : void play()), [play, pause]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.code === "Space") { e.preventDefault(); toggle(); }
      if (e.code === "ArrowRight") seek(Math.min(DUR, T.current + 3)); if (e.code === "ArrowLeft") seek(Math.max(0, T.current - 3));
      if (e.code === "KeyB") setBoard((b) => !b);
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [toggle, seek]);

  const cur = LINES.filter((l) => t >= l.u[0].t - 0.15 && t <= l.e + 0.5).slice(-1)[0];
  const canPlay = ready && audioOk;

  if (CAPTURE) return (<div ref={wrap} className="fixed inset-0 bg-black"><canvas ref={canvas} className="w-full h-full block" /></div>);

  return (
    <div className="fixed inset-0 bg-[#05060b] text-white select-none overflow-hidden flex flex-col items-center justify-center" style={{ fontFamily: "'PingFang SC','Microsoft YaHei','Noto Sans SC',system-ui,sans-serif" }}>
      <div className="relative w-full" style={{ maxWidth: "calc((100vh - 92px) * 16 / 9)", aspectRatio: "16 / 9" }}>
        <div ref={wrap} className="absolute inset-0 bg-black overflow-hidden rounded-sm">
          <canvas ref={canvas} className="w-full h-full block" onClick={() => started && toggle()} />
        </div>

        {!started && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6" style={{ background: "radial-gradient(ellipse at 50% 38%, rgba(40,70,190,.45), rgba(3,4,10,.94) 68%)" }}>
            <div className="text-[11px] tracking-[0.5em] text-blue-200/70 mb-3">THREE.JS · 逐字卡点 · 番外 MV</div>
            <h1 className="text-6xl md:text-8xl font-black tracking-[0.18em] mb-2" style={{ background: "linear-gradient(180deg,#ffffff,#7ea2ff)", WebkitBackgroundClip: "text", color: "transparent", textShadow: "0 0 40px rgba(77,107,254,.35)" }}>逃离童话镇</h1>
            <div className="text-blue-200/90 tracking-[0.4em] text-sm md:text-base mb-5">大肥鱼改稿版</div>
            <p className="max-w-2xl text-[13px] md:text-sm text-blue-50/75 leading-relaxed mb-7">{THEME}</p>
            {err ? <div className="text-red-300 text-sm max-w-lg">{err}</div> : (
              <div className="flex gap-3">
                <button disabled={!canPlay} onClick={() => void play()} className="px-9 py-3 rounded-full bg-[#4d6bfe] hover:bg-[#6b86ff] disabled:opacity-40 transition text-lg tracking-[0.3em] shadow-[0_0_30px_rgba(77,107,254,.55)]">
                  {canPlay ? "▶ 开始播放" : ready ? "正在解码音乐…" : "正在搭建童话镇…"}
                </button>
                <button onClick={() => setBoard(true)} className="px-6 py-3 rounded-full border border-blue-200/40 hover:bg-white/10 transition tracking-[0.2em]">分镜表</button>
              </div>
            )}
            <div className="mt-5 text-[11px] text-blue-200/45">空格 播放/暂停 · ←/→ 快退/快进 3 秒 · B 分镜表 · 建议戴耳机</div>
          </div>
        )}

        {started && !playing && t >= DUR - 0.3 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/45"><button onClick={() => void play()} className="px-8 py-3 rounded-full border border-white/50 hover:bg-white/10 tracking-[0.3em]">↺ 重播</button></div>
        )}

        {board && (
          <div className="absolute inset-0 overflow-y-auto bg-[#05070f]/95 backdrop-blur-sm p-5 md:p-8 text-[13px] leading-relaxed z-20">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-2xl font-black tracking-widest text-blue-200">分镜表 · 逐字卡点</h2>
                <button onClick={() => setBoard(false)} className="px-3 py-1 border border-white/30 rounded hover:bg-white/10">关闭</button>
              </div>
              <p className="text-blue-50/80 mb-4">{THEME}</p>
              <div className="grid md:grid-cols-2 gap-2 mb-5">
                {ARC.map(([a, b]) => <div key={a} className="rounded border border-blue-300/15 bg-white/[0.03] p-3"><div className="text-blue-200 font-bold mb-1">{a}</div><div className="text-white/75">{b}</div></div>)}
              </div>
              <div className="text-[11px] text-blue-200/60 mb-2">点击任意一行跳到该处 · 时间为实测起音（秒）</div>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {BOARD.map(([tm, ly, sc, sync]) => (
                  <button key={tm} onClick={() => { seek(Math.max(0, parseFloat(tm) - 0.3)); setBoard(false); }} className="w-full text-left grid gap-x-4 py-2 hover:bg-blue-400/10 px-2" style={{ gridTemplateColumns: "5.5rem minmax(0,15rem) minmax(0,10rem) 1fr" }}>
                    <span className="tabular-nums text-blue-300/80">{tm}</span><span className="text-white">{ly}</span><span className="text-amber-200/85">{sc}</span><span className="text-white/70">{sync}</span>
                  </button>
                ))}
              </div>
              <p className="text-white/50 mt-4 text-[12px]">角色全部取自原工程（逃离童话镇_neno_opus5.5max）的角色图集与动作表；没有生成任何背景图片，所有场景都由 three.js 程序化搭建。BGM 起音由谐波/打击分离后的人声谐波起音、117.5 BPM 十六分音符网格与原工程逐词时间共同对齐。</p>
            </div>
          </div>
        )}
      </div>

      <div className="w-full flex flex-col items-center gap-1 px-4 pt-2" style={{ height: 92 }}>
        <div className="h-7 text-lg md:text-xl tracking-[0.2em] flex gap-[2px] whitespace-nowrap overflow-hidden max-w-full">
          {cur && cur.u.map((u, i) => <span key={i} className="transition-colors" style={{ color: t >= u.t ? (cur.sec === "chorus" ? "#ffb27a" : "#9fb4ff") : "rgba(255,255,255,.25)", textShadow: t >= u.t && t < u.t + 0.25 ? "0 0 14px #6f8cff" : "none", marginRight: cur.en ? "0.4em" : 0 }}>{u.c}</span>)}
        </div>
        <div className="flex items-center gap-3 w-full max-w-5xl">
          <button onClick={toggle} disabled={!canPlay} className="w-9 h-9 shrink-0 rounded-full bg-[#4d6bfe] hover:bg-[#6b86ff] disabled:opacity-40 grid place-items-center text-sm">{playing ? "❚❚" : "▶"}</button>
          <span className="text-xs tabular-nums w-10 text-right text-white/70">{fmt(t)}</span>
          <div className="relative flex-1 h-6 flex items-center">
            <input type="range" min={0} max={DUR} step={0.02} value={t} onChange={(e) => seek(parseFloat(e.target.value))} className="w-full accent-[#4d6bfe]" />
            {SECTIONS.map(([s, n]) => <span key={n} className="absolute -bottom-2 text-[9px] text-white/40 pointer-events-none -translate-x-1/2 whitespace-nowrap" style={{ left: `${(s / DUR) * 100}%` }}>{n}</span>)}
          </div>
          <span className="text-xs tabular-nums w-10 text-white/50">{fmt(DUR)}</span>
          <button onClick={() => setBoard((b) => !b)} className="px-3 h-8 rounded-full border border-white/25 hover:bg-white/10 text-xs tracking-widest">分镜表</button>
          <button onClick={() => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())} className="px-3 h-8 rounded-full border border-white/25 hover:bg-white/10 text-xs">⛶</button>
        </div>
      </div>
    </div>
  );
}
