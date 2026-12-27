import { useCallback, useEffect, useRef, useState } from "react";
import { Engine } from "./mv/engine";
import { canExport, exportMP4 } from "./mv/exporter";
import { DURATION, bar } from "./mv/timing";
import song from "./mv/assets/song.mp3";
import { cn } from "./utils/cn";

const CHAPTERS = [
  { t: 0, name: "序 · 小小的星球" },
  { t: bar(8), name: "诸事不如意" },
  { t: bar(17), name: "躲进天岩户" },
  { t: 43.8, name: "提灯敲门的人" },
  { t: bar(35), name: "八百万神的祭典" },
  { t: bar(51), name: "正确与丑恶" },
  { t: 120.4, name: "你是超级大好人" },
  { t: bar(78), name: "一起欢笑" },
  { t: bar(94), name: "天钿女之舞" },
  { t: bar(102), name: "琐碎的珍贵" },
  { t: 199.82, name: "天亮了 · 八咫镜" },
  { t: 222.3, name: "直达天际的花" },
  { t: bar(129), name: "啦啦啦" },
];

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
/** 封面用的画面时间点 */
const POSTER_T = 11.6;

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const clock = useRef({ audio: 0, perf: 0 });
  const scale = useRef(1);
  const exporting = useRef(false);
  const dirty = useRef(true);

  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [ui, setUi] = useState(true);
  const [muted, setMuted] = useState(false);
  const [quality, setQuality] = useState<"auto" | "high" | "low">("auto");
  const [dlg, setDlg] = useState(false);
  const [exp, setExp] = useState<{ p: number; note: string; url?: string; busy: boolean; size?: string }>({ p: 0, note: "", busy: false });
  const [res, setRes] = useState<"720" | "1080">("1080");
  const abort = useRef({ aborted: false });
  const hideTimer = useRef<number>(0);
  const qualityRef = useRef(quality);
  qualityRef.current = quality;
  const startedRef = useRef(false);
  startedRef.current = started;

  const fit = useCallback(() => {
    const e = engineRef.current;
    const wrap = wrapRef.current;
    const c = canvasRef.current;
    if (!e || !wrap || !c || exporting.current) return;
    const W = wrap.clientWidth,
      H = wrap.clientHeight;
    const w = Math.min(W, (H * 16) / 9);
    const h = (w * 9) / 16;
    c.style.width = `${w}px`;
    c.style.height = `${h}px`;
    const q = qualityRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pw = w * dpr * (q === "auto" ? scale.current : q === "low" ? 0.6 : 1);
    pw = Math.min(pw, q === "high" ? 2560 : 1920);
    pw = Math.max(480, Math.round(pw / 16) * 16);
    e.setSize(pw, Math.round((pw * 9) / 16));
    dirty.current = true;
  }, []);

  useEffect(() => {
    let raf = 0;
    let dead = false;
    let e: Engine;
    try {
      e = new Engine(canvasRef.current!);
    } catch (err) {
      setError("无法创建 WebGL2 画面，请使用最新版 Chrome / Edge / Safari。" + String(err));
      return;
    }
    engineRef.current = e;
    const w = window as unknown as { __mv?: unknown };
    e.ready
      .then(() => {
        if (dead) return;
        setReady(true);
        fit();
        w.__mv = {
          engine: e,
          shot: (t: number, width = 1280) => {
            exporting.current = true;
            e.setSize(width, Math.round((width * 9) / 16));
            e.render(t);
            return canvasRef.current!.toDataURL("image/jpeg", 0.88);
          },
          /** 调试：导出任意片段，返回 Blob */
          clip: (from: number, to: number, width = 640) => {
            exporting.current = true;
            return exportMP4(e, song, { width, height: (width * 9) / 16, fps: 30, bitrate: 3_000_000, from, to, signal: { aborted: false }, onProgress: () => {} });
          },
        };
      })
      .catch((err) => setError("资源加载失败：" + String(err)));

    let lastUi = 0;
    let frames = 0;
    let acc = 0;
    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const a = audioRef.current;
      if (!a || exporting.current) return;
      const dt = now - last;
      last = now;
      let t: number;
      if (!startedRef.current) t = POSTER_T;
      else {
        t = a.currentTime;
        if (!a.paused) {
          // 音频时钟 + 高精度插值，避免画面抖动
          if (Math.abs(a.currentTime - clock.current.audio) > 1e-4) {
            const predicted = clock.current.audio + (now - clock.current.perf) / 1000;
            clock.current = { audio: Math.abs(predicted - a.currentTime) < 0.06 ? predicted * 0.9 + a.currentTime * 0.1 : a.currentTime, perf: now };
          }
          t = clock.current.audio + Math.min(0.1, (now - clock.current.perf) / 1000);
        }
      }
      const moving = startedRef.current && !a.paused;
      if (!moving && !dirty.current) return;
      dirty.current = false;
      e.render(t);
      // 自适应画质
      if (moving && qualityRef.current === "auto" && dt < 250) {
        acc += dt;
        frames++;
        if (frames >= 45) {
          const avg = acc / frames;
          const before = scale.current;
          if (avg > 26 && scale.current > 0.45) scale.current = Math.max(0.45, scale.current * 0.85);
          else if (avg < 17.5 && scale.current < 1) scale.current = Math.min(1, scale.current * 1.08);
          if (before !== scale.current) fit();
          acc = 0;
          frames = 0;
        }
      }
      if (now - lastUi > 120) {
        lastUi = now;
        if (startedRef.current) setTime(a.currentTime);
      }
    };
    raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(() => fit());
    ro.observe(wrapRef.current!);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      e.renderer.dispose();
    };
  }, [fit]);

  useEffect(() => fit(), [quality, fit]);

  const poke = useCallback(() => {
    setUi(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setUi(false), 2600);
  }, []);

  const play = useCallback(async () => {
    const a = audioRef.current;
    if (!a) return;
    if (!startedRef.current) {
      setStarted(true);
      startedRef.current = true;
      a.currentTime = 0;
    }
    if (a.ended) a.currentTime = 0;
    try {
      await a.play();
      poke();
    } catch {
      setUi(true);
    }
  }, [poke]);

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) void play();
    else a.pause();
  }, [play]);

  const seek = useCallback((t: number) => {
    const a = audioRef.current;
    if (!a) return;
    if (!startedRef.current) {
      setStarted(true);
      startedRef.current = true;
    }
    a.currentTime = Math.max(0, Math.min(DURATION - 0.05, t));
    clock.current = { audio: a.currentTime, perf: performance.now() };
    setTime(a.currentTime);
    dirty.current = true;
  }, []);

  const fullscreen = useCallback(() => {
    const el = document.getElementById("mv-root");
    if (!document.fullscreenElement) void el?.requestFullscreen?.();
    else void document.exitFullscreen();
  }, []);

  useEffect(() => {
    const key = (ev: KeyboardEvent) => {
      if (dlg) return;
      const a = audioRef.current;
      if (ev.code === "Space" || ev.key === "k") {
        ev.preventDefault();
        toggle();
      } else if (ev.key === "ArrowRight") seek((a?.currentTime ?? 0) + 5);
      else if (ev.key === "ArrowLeft") seek((a?.currentTime ?? 0) - 5);
      else if (ev.key === "f") fullscreen();
      else if (ev.key === "m") setMuted((m) => !m);
      poke();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [toggle, seek, fullscreen, poke, dlg]);

  const runExport = async () => {
    const e = engineRef.current;
    if (!e) return;
    audioRef.current?.pause();
    abort.current = { aborted: false };
    exporting.current = true;
    setExp({ p: 0, note: "准备中…", busy: true });
    try {
      const h = res === "1080" ? 1080 : 720;
      const blob = await exportMP4(e, song, {
        width: (h * 16) / 9,
        height: h,
        fps: 30,
        bitrate: h === 1080 ? 12_000_000 : 7_000_000,
        signal: abort.current,
        onProgress: (p, note) => setExp((s) => ({ ...s, p, note })),
      });
      const url = URL.createObjectURL(blob);
      setExp({ p: 1, note: "导出完成", url, busy: false, size: `${(blob.size / 1048576).toFixed(0)} MB` });
    } catch (err) {
      setExp({ p: 0, note: err instanceof Error ? err.message : String(err), busy: false });
    } finally {
      exporting.current = false;
      fit();
    }
  };

  const chapter = [...CHAPTERS].reverse().find((c) => time >= c.t) ?? CHAPTERS[0];
  const showUi = started && (ui || !playing);

  return (
    <div id="mv-root" className={cn("fixed inset-0 select-none overflow-hidden bg-black text-white", !showUi && started && playing && "cursor-none")} onMouseMove={poke} onTouchStart={poke}>
      <audio
        ref={audioRef}
        src={song}
        preload="auto"
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => {
          setPlaying(false);
          dirty.current = true;
        }}
        onEnded={() => setPlaying(false)}
        onSeeked={() => (dirty.current = true)}
      />
      <div ref={wrapRef} className="absolute inset-0 flex items-center justify-center" onClick={() => started && toggle()} onDoubleClick={fullscreen}>
        <canvas ref={canvasRef} className="block" />
      </div>

      {/* 开场封面 */}
      {!started && (
        <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#0b0620]/90 via-[#0b0620]/10 to-transparent pb-[7vh]">
          {error ? (
            <p className="max-w-lg px-6 text-center text-rose-200">{error}</p>
          ) : (
            <>
              <button
                onClick={() => void play()}
                disabled={!ready}
                className="group flex items-center gap-4 rounded-full bg-gradient-to-r from-[#ff7a59] to-[#ffb347] px-10 py-4 text-lg font-bold tracking-[0.3em] text-[#3a0f2a] shadow-[0_12px_50px_rgba(255,130,80,0.55)] transition hover:scale-105 disabled:cursor-wait disabled:opacity-70"
              >
                <span className="text-2xl">{ready ? "▶" : "◌"}</span>
                {ready ? "开演" : "搭建舞台中…"}
              </button>
              <p className="mt-4 px-4 text-center text-xs tracking-widest text-white/70">「神的随波逐流」原创软 3D MV · 4 分 12 秒 · 建议戴耳机并全屏观看（F 键）</p>
            </>
          )}
        </div>
      )}

      {/* 结束 */}
      {started && !playing && audioRef.current?.ended && (
        <div className="absolute inset-x-0 top-[6vh] flex justify-center gap-3">
          <button onClick={() => (seek(0), void play())} className="rounded-full bg-white/90 px-6 py-2 font-bold text-[#2a1240] hover:bg-white">
            ↻ 再看一次
          </button>
          <button onClick={() => setDlg(true)} className="rounded-full border border-white/50 bg-black/40 px-6 py-2 font-bold hover:bg-black/60">
            导出 MP4
          </button>
        </div>
      )}

      {/* 控制条 */}
      {started && (
        <div className={cn("absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 transition-opacity duration-500 sm:px-6", showUi ? "opacity-100" : "pointer-events-none opacity-0")}>
          <div
            className="group relative h-5 cursor-pointer"
            onPointerDown={(ev) => {
              const el = ev.currentTarget;
              el.setPointerCapture(ev.pointerId);
              const r = el.getBoundingClientRect();
              seek(((ev.clientX - r.left) / r.width) * DURATION);
            }}
            onPointerMove={(ev) => {
              if (ev.buttons !== 1) return;
              const r = ev.currentTarget.getBoundingClientRect();
              seek(((ev.clientX - r.left) / r.width) * DURATION);
            }}
          >
            <div className="absolute inset-x-0 top-2 h-1 rounded bg-white/25 group-hover:h-1.5" />
            <div className="absolute left-0 top-2 h-1 rounded bg-gradient-to-r from-[#ff7a59] to-[#ffd36e] group-hover:h-1.5" style={{ width: `${(time / DURATION) * 100}%` }} />
            {CHAPTERS.slice(1).map((c) => (
              <span key={c.name} title={c.name} className="absolute top-2 h-1 w-0.5 bg-black/60 group-hover:h-1.5" style={{ left: `${(c.t / DURATION) * 100}%` }} />
            ))}
            <div className="absolute top-[3px] h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#ffe2a8] shadow" style={{ left: `${(time / DURATION) * 100}%` }} />
          </div>
          <div className="mt-1 flex items-center gap-3 text-sm">
            <button onClick={toggle} className="w-9 rounded-full bg-white/15 py-1 hover:bg-white/30" aria-label="播放/暂停">
              {playing ? "❚❚" : "▶"}
            </button>
            <span className="tabular-nums text-white/85">
              {fmt(time)} <span className="text-white/45">/ {fmt(DURATION)}</span>
            </span>
            <span className="hidden truncate text-[#ffd9a0] sm:inline">{chapter.name}</span>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={() => setMuted((m) => !m)} className="rounded-md px-2 py-1 hover:bg-white/15">
                {muted ? "🔇" : "🔊"}
              </button>
              <button onClick={() => setQuality((q) => (q === "auto" ? "high" : q === "high" ? "low" : "auto"))} className="rounded-md px-2 py-1 text-xs hover:bg-white/15">
                画质：{quality === "auto" ? "自动" : quality === "high" ? "高" : "流畅"}
              </button>
              <button onClick={() => setDlg(true)} className="rounded-md border border-white/30 px-2 py-1 text-xs hover:bg-white/15">
                导出 MP4
              </button>
              <button onClick={fullscreen} className="rounded-md px-2 py-1 hover:bg-white/15" aria-label="全屏">
                ⛶
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 导出面板 */}
      {dlg && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#171030] p-6 shadow-2xl">
            <h2 className="text-lg font-bold tracking-wide">导出成片 MP4</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/65">在本机浏览器里逐帧渲染（不掉帧），合成原曲音轨。整片 4 分 12 秒、30fps，耗时取决于显卡，一般需要几分钟到十几分钟；期间请保持本页在前台。</p>
            {!canExport() && <p className="mt-3 rounded-lg bg-rose-500/20 p-3 text-sm text-rose-200">当前浏览器不支持 WebCodecs，请用最新版 Chrome 或 Edge 打开。</p>}
            <div className="mt-4 flex gap-2">
              {(["720", "1080"] as const).map((r) => (
                <button key={r} disabled={exp.busy} onClick={() => setRes(r)} className={cn("flex-1 rounded-lg border py-2 text-sm", res === r ? "border-[#ffb347] bg-[#ffb347]/20" : "border-white/20 hover:bg-white/10")}>
                  {r === "720" ? "720p（快）" : "1080p（高清）"}
                </button>
              ))}
            </div>
            {(exp.busy || exp.note) && (
              <div className="mt-4">
                <div className="h-2 overflow-hidden rounded bg-white/10">
                  <div className="h-full bg-gradient-to-r from-[#ff7a59] to-[#ffd36e] transition-all" style={{ width: `${exp.p * 100}%` }} />
                </div>
                <p className="mt-2 text-xs text-white/60">{exp.note}</p>
              </div>
            )}
            {exp.url && (
              <a href={exp.url} download={`神のまにまに_神的随波逐流_${res}p.mp4`} className="mt-4 block rounded-lg bg-emerald-500 py-2 text-center font-bold text-emerald-950 hover:bg-emerald-400">
                ⬇ 下载视频（{exp.size}）
              </a>
            )}
            <div className="mt-4 flex justify-end gap-2">
              {exp.busy ? (
                <button onClick={() => (abort.current.aborted = true)} className="rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10">
                  取消导出
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setDlg(false);
                      dirty.current = true;
                    }}
                    className="rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
                  >
                    关闭
                  </button>
                  <button disabled={!canExport() || !ready} onClick={() => void runExport()} className="rounded-lg bg-[#ff8a5a] px-4 py-2 text-sm font-bold text-[#2a0a10] hover:bg-[#ffa06a] disabled:opacity-40">
                    开始导出
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
