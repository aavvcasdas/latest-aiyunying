import { useCallback, useEffect, useRef, useState } from "react";
import { Film, loadFonts } from "./mv/film";
import { buildShots } from "./mv/shots";
import { canExportMp4, exportMp4, type ExportProgress } from "./mv/exportMp4";
import { PRE } from "./mv/core";
import mixUrl from "./assets/mix.mp3?inline";

const DUR = 215.5 + PRE;
const CHAPTERS = ([[-PRE, "破屏"], [11.5, "入园"], [34, "褪色"], [57.6, "雨中奔跑"], [85.2, "夜游"], [103.4, "破茧"], [130.3, "风暴"], [152.3, "魔法与崩塌"], [175.7, "晚霞"], [190, "入场券"]] as [number, string][]).map(([t, n]) => [t + PRE, n] as const);
const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
type Stage = "load" | "ready" | "play" | "error";

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
);

export default function Player() {
  const cv = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const film = useRef<Film | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const slider = useRef<HTMLDivElement>(null);
  const graph = useRef<{ ctx: AudioContext; dest: MediaStreamAudioDestinationNode } | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const exportingRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const [stage, setStage] = useState<Stage>("load");
  const [prog, setProg] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [expInfo, setExpInfo] = useState<ExportProgress | null>(null);
  const [note, setNote] = useState("");
  const [ui, setUi] = useState(true);
  const hide = useRef(0);

  useEffect(() => {
    let dead = false, raf = 0;
    const q = new URLSearchParams(location.search), offline = q.has("render");
    (async () => {
      try {
        await loadFonts();
        if (dead) return;
        const shots = buildShots();
        const w0 = +(q.get("w") ?? 1280), h0 = +(q.get("h") ?? 720);
        const f = film.current ?? new Film(cv.current!, offline ? w0 : 640, offline ? h0 : 360, shots, DUR);
        film.current = f;
        if (offline) {
          const w = window as unknown as {
            __film: Film;
            __FILM__: { ready: boolean; duration: number; fps: number; render: (t: number) => void };
            __exportMp4: (dur?: number, fps?: number, width?: number, height?: number) => Promise<Blob>;
          };
          w.__film = f;
          w.__FILM__ = { ready: true, duration: DUR, fps: 60, render: (t: number) => f.render(t) };
          w.__exportMp4 = (dur = 2, fps = 60, width = 1920, height = 1080) =>
            exportMp4({ film: f, audioUrl: mixUrl, duration: dur, fps, width, height });
          return;
        }
        // 逐镜预热：建模 + 编译着色器，播放时不再卡顿
        for (let i = 0; i < shots.length; i++) {
          const e = f.shotEnd(i);
          f.render(PRE + Math.min(e - 0.05, shots[i].a + 1.2));
          f.render(PRE + shots[i].a + (e - shots[i].a) * 0.7);
          setProg((i + 1) / shots.length);
          await new Promise((r) => setTimeout(r, 0));
          if (dead) return;
        }
        let scale = 1, last = performance.now(), acc = 0, n = 0, base = 0, baseT = 0, dirty = 3, lastT = -1;
        const fit = () => {
          if (exportingRef.current) return;
          const r = box.current!.getBoundingClientRect(), k = Math.min(r.width / 16, r.height / 9);
          const w = Math.max(480, Math.min(1920, k * 16 * Math.min(devicePixelRatio, 2) * scale));
          f.setSize(Math.round(w / 16) * 16, Math.round(w / 16) * 9);
          cv.current!.style.width = `${k * 16}px`;
          cv.current!.style.height = `${k * 9}px`;
          dirty = 3;
        };
        fit();
        const ro = new ResizeObserver(fit);
        ro.observe(box.current!);
        setStage("ready");
        const loop = (now: number) => {
          if (dead) { ro.disconnect(); return; }
          raf = requestAnimationFrame(loop);
          if (exportingRef.current) { dirty = 3; last = now; return; }
          const a = audio.current!;
          let t = a.currentTime;
          if (!a.paused) {
            const est = baseT + (now - base) / 1000;
            if (Math.abs(est - t) > 0.08) { base = now; baseT = t; } else { baseT += (t - est) * 0.04; t = est; }
          } else { base = now; baseT = t; }
          if (!a.paused || Math.abs(t - lastT) > 0.001 || dirty > 0) { f.render(t); lastT = t; dirty--; }
          if (bar.current) bar.current.style.width = `${(t / DUR) * 100}%`;
          if (clock.current) clock.current.textContent = `${fmt(t)} / ${fmt(DUR)}`;
          slider.current?.setAttribute("aria-valuenow", String(Math.round(t)));
          const dt = now - last; last = now;
          if (!a.paused && dt < 400 && !rec.current) {
            acc += dt; n++;
            if (n >= 60) { const m = acc / n; if (m > 26 && scale > 0.4) { scale *= 0.82; fit(); } acc = n = 0; }
          }
        };
        raf = requestAnimationFrame(loop);
      } catch (e) {
        console.error(e);
        if (!dead) setStage("error");
      }
    })();
    return () => { dead = true; cancelAnimationFrame(raf); abortRef.current?.abort(); };
  }, []);

  const poke = useCallback(() => {
    setUi(true);
    clearTimeout(hide.current);
    hide.current = window.setTimeout(() => !audio.current?.paused && !exportingRef.current && setUi(false), 2400);
  }, []);
  const toggle = useCallback(() => {
    if (exportingRef.current) return;
    const a = audio.current;
    if (!a || !film.current) return;
    if (a.paused) { if (a.ended || a.currentTime > DUR - 0.2) a.currentTime = 0; void a.play(); setStage("play"); } else a.pause();
    poke();
  }, [poke]);
  const seek = (x: number) => { const a = audio.current, r = slider.current?.getBoundingClientRect(); if (a && r && !exportingRef.current) a.currentTime = Math.min(DUR - 0.3, Math.max(0, ((x - r.left) / r.width) * DUR)); poke(); };
  const full = useCallback(() => { if (document.fullscreenElement) void document.exitFullscreen(); else void box.current?.requestFullscreen?.().catch(() => setNote("当前环境不支持全屏")); }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const a = audio.current;
      if (!a || exportingRef.current || (stage !== "ready" && stage !== "play")) return;
      if (e.code === "Space" && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); toggle(); }
      if (e.code === "ArrowRight") { a.currentTime = Math.min(DUR - 0.3, a.currentTime + 5); poke(); }
      if (e.code === "ArrowLeft") { a.currentTime = Math.max(0, a.currentTime - 5); poke(); }
      if (e.code === "KeyF") full();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [stage, toggle, full, poke]);

  const downloadBlob = (blob: Blob, name: string) => {
    const u = URL.createObjectURL(blob), l = document.createElement("a");
    l.href = u; l.download = name; l.click();
    setTimeout(() => URL.revokeObjectURL(u), 15000);
  };

  // 导出 1920×1080 60fps 恒定帧率 MP4（优先 WebCodecs 逐帧离线渲染；不支持时回退 MediaRecorder）
  const handleExport = async () => {
    const a = audio.current!, f = film.current!;
    if (exportingRef.current) {
      abortRef.current?.abort();
      if (rec.current) { rec.current.stop(); a.pause(); }
      return;
    }
    if (canExportMp4()) {
      a.pause();
      const ac = new AbortController();
      abortRef.current = ac;
      exportingRef.current = true;
      setExporting(true);
      setStage("play");
      setUi(true);
      setNote("正在逐帧渲染 1920×1080 · 60fps MP4（零掉帧模式）...");
      try {
        const blob = await exportMp4({
          film: f,
          audioUrl: mixUrl,
          width: 1920,
          height: 1080,
          fps: 60,
          duration: DUR,
          signal: ac.signal,
          onProgress: (info) => {
            setExpInfo(info);
            if (bar.current) bar.current.style.width = `${(info.frame / info.totalFrames) * 100}%`;
          },
        });
        downloadBlob(blob, "蝴蝶_本鲸_1080p60fps.mp4");
        setNote("1920×1080 · 60fps MP4 导出完成，已自动下载");
      } catch (err) {
        if ((err as Error)?.name === "AbortError") setNote("已取消导出");
        else setNote(`导出失败：${(err as Error)?.message ?? String(err)}`);
      } finally {
        exportingRef.current = false;
        abortRef.current = null;
        setExporting(false);
        setExpInfo(null);
      }
      return;
    }

    // 兼容旧浏览器的 MediaRecorder 60fps 录制回退
    const type = ["video/mp4;codecs=avc1.640032,mp4a.40.2", "video/mp4;codecs=avc1.640028,mp4a.40.2", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm"].find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
    if (!type) { setNote("这个浏览器不支持导出 MP4，请使用最新版 Chrome 或 Edge"); return; }
    if (!graph.current) {
      const ctx = new AudioContext(), src = ctx.createMediaElementSource(a), dest = ctx.createMediaStreamDestination();
      src.connect(dest); src.connect(ctx.destination);
      graph.current = { ctx, dest };
    }
    await graph.current.ctx.resume();
    a.pause(); a.currentTime = 0;
    f.setSize(1920, 1080);
    const st = cv.current!.captureStream(60);
    graph.current.dest.stream.getAudioTracks().forEach((t) => st.addTrack(t));
    const chunks: Blob[] = [], r = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 20_000_000, audioBitsPerSecond: 256_000 });
    r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    r.onstop = () => {
      downloadBlob(new Blob(chunks, { type }), `蝴蝶_本鲸_1080p60fps.${type.includes("mp4") ? "mp4" : "webm"}`);
      rec.current = null; exportingRef.current = false; setExporting(false); setNote("导出完成");
    };
    rec.current = r; exportingRef.current = true; r.start(1000); setExporting(true); setStage("play");
    setNote("正在以 1920×1080 · 60fps 实时录制，播完后自动下载，请保持页面在前台");
    void a.play();
  };

  const btn = "grid h-10 w-10 place-items-center rounded-full text-amber-50 transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-amber-300";
  const show = ui || !playing || exporting;
  const pct = expInfo ? Math.round((expInfo.frame / expInfo.totalFrames) * 100) : 0;
  return (
    <div ref={box} onPointerMove={poke} className={`fixed inset-0 grid place-items-center overflow-hidden bg-black ${show ? "" : "cursor-none"}`}>
      <canvas ref={cv} onClick={() => (stage === "play" && !exporting ? toggle() : undefined)} className="block" />
      <audio ref={audio} src={mixUrl} preload="auto" onPlay={() => { setPlaying(true); poke(); }} onPause={() => { setPlaying(false); setUi(true); }} onEnded={() => { setPlaying(false); setUi(true); rec.current?.stop(); }} />

      {stage !== "play" && (
        <div className="absolute inset-0 grid place-items-center bg-[#12123a] text-center" style={{ fontFamily: "MVKuai, sans-serif" }}>
          <div className="flex flex-col items-center px-6">
            <h1 className="text-[clamp(5rem,17vw,11rem)] leading-none text-[#fff6df]" style={{ fontFamily: "MVLong, serif" }}>蝴蝶</h1>
            <p className="mt-3 text-lg tracking-wider text-[#9fd4ff]">本鲸 × 本鲸扮小克 · 立体书原创 MV</p>
            <button onClick={toggle} disabled={stage !== "ready"} className="relative mt-8 flex h-24 w-72 items-center overflow-hidden rounded-xl bg-[#ffcb45] text-[#b5331f] transition enabled:cursor-pointer enabled:hover:-translate-y-1 enabled:hover:-rotate-1 focus-visible:outline-4 focus-visible:outline-white disabled:bg-[#3a3a78] disabled:text-[#cfd0ff]">
              <span className="absolute inset-y-0 left-0 bg-[#ffcb45]/25" style={{ width: stage === "load" ? `${prog * 100}%` : 0 }} />
              <span className="relative flex-1 text-2xl">{stage === "load" ? "正在搭建乐园" : stage === "error" ? "无法启动" : "入场"}</span>
              <span className="relative grid h-full w-20 place-items-center border-l-2 border-dashed border-current text-lg">{stage === "load" ? `${Math.round(prog * 100)}%` : stage === "error" ? "!" : <Icon d="M7 4v16l13-8z" />}</span>
            </button>
            <p className="mt-6 text-base text-[#c9caf5]">{stage === "error" ? "需要支持 WebGL 2 的浏览器，请开启硬件加速后刷新" : "3 分 41 秒，建议戴上耳机全屏观看 · 支持 1080p 60帧 MP4 导出"}</p>
          </div>
        </div>
      )}

      {stage === "play" && (
        <div className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-4 pb-3 pt-14 text-sm text-amber-50 transition-opacity duration-300 sm:px-8 ${show ? "opacity-100" : "pointer-events-none opacity-0"}`} style={{ fontFamily: "MVKuai, sans-serif" }}>
          {(note || expInfo) && (
            <div role="status" className="mb-2 flex flex-wrap items-center justify-between gap-2 text-amber-100">
              <span>
                {expInfo
                  ? expInfo.phase === "audio"
                    ? "正在编码 48kHz 立体声音轨..."
                    : expInfo.phase === "mux"
                      ? "正在封装 MP4 文件..."
                      : `导出 1920×1080 60fps MP4 (${expInfo.codec}) · ${expInfo.frame}/${expInfo.totalFrames} 帧 (${pct}%) · 约剩 ${fmt(expInfo.etaSec)}`
                  : note}
              </span>
            </div>
          )}
          <div ref={slider} role="slider" tabIndex={0} aria-label="播放进度" aria-valuemin={0} aria-valuemax={Math.round(DUR)} aria-valuenow={0} className="relative flex h-6 cursor-pointer touch-none items-center" onPointerDown={(e) => { if (exporting) return; e.currentTarget.setPointerCapture(e.pointerId); seek(e.clientX); }} onPointerMove={(e) => e.buttons && !exporting && seek(e.clientX)}>
            <div className="relative h-1.5 w-full rounded-full bg-white/25">
              <div ref={bar} className="absolute inset-y-0 left-0 rounded-full bg-[#ff9a3a]" />
              {CHAPTERS.slice(1).map(([t, n]) => <span key={n} title={n} className="absolute top-1/2 h-3 w-0.5 -translate-y-1/2 bg-white/80" style={{ left: `${(t / DUR) * 100}%` }} />)}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button className={btn} onClick={toggle} disabled={exporting} aria-label={playing ? "暂停" : "播放"}><Icon d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4v16l13-8z"} /></button>
            <span ref={clock} className="ml-1 tabular-nums">0:00</span>
            <button className="ml-auto h-10 rounded-full bg-white/10 px-4 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-amber-300" onClick={handleExport}>
              {exporting ? "取消导出" : "导出 1080p 60帧 MP4"}
            </button>
            <button className={btn} onClick={full} aria-label="全屏"><Icon d="M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z" /></button>
          </div>
        </div>
      )}
    </div>
  );
}
