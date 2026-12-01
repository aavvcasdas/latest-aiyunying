"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Engine } from "@/mv/engine";
import { BAR, BEAT, CAST, DUR, FPS, LYRICS, PHASE, SHOTS, lyricAt, shotAt } from "@/mv/timeline";
import {
  exportStandardMp4,
  triggerDownload,
  type ExportProgress,
  type ExportResult,
} from "@/mv/exportVideo";

declare global {
  interface Window {
    __mv?: {
      render: (t: number, clean?: boolean, w?: number, h?: number) => string;
      dur: number;
      fps: number;
      shots: typeof SHOTS;
      ready: boolean;
    };
    __seek?: (t: number) => void;
  }
}

interface DbShotRow {
  code: string;
  status: string;
  notes: string;
}

const fmt = (t: number) => {
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${m}:${s.toFixed(2).padStart(5, "0")}`;
};

export default function MvPlayer() {
  const stageRef = useRef<HTMLDivElement>(null);
  const glRef = useRef<HTMLCanvasElement>(null);
  const hudRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const tRef = useRef(0);
  const playingRef = useRef(false);

  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clean, setClean] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [sideTab, setSideTab] = useState<"shots" | "lyrics" | "review">("shots");

  // 数据库审片状态（单页内嵌，不跳转任何新路由）
  const [dbMap, setDbMap] = useState<Record<string, DbShotRow>>({});
  const [noteDraft, setNoteDraft] = useState("");
  const [savingReview, setSavingReview] = useState(false);

  // 导出 MP4 状态
  const [exportOpen, setExportOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportRes, setExportRes] = useState<"720" | "1080">("720");
  const [exportRange, setExportRange] = useState<"full" | "intro">("full");
  const [exportProg, setExportProg] = useState<ExportProgress | null>(null);
  const [exportResult, setExportResult] = useState<ExportResult | null>(null);
  const [exportErr, setExportErr] = useState<string | null>(null);
  const abortCtrlRef = useRef<AbortController | null>(null);

  const shot = useMemo(() => shotAt(t), [t]);
  const lyric = useMemo(() => lyricAt(t), [t]);
  const beat = (t - PHASE) / BEAT;
  const bar = Math.floor(beat / 4);
  const beatInBar = ((Math.floor(beat) % 4) + 4) % 4;

  // 拉取数据库分镜审片备注
  useEffect(() => {
    fetch("/api/shots")
      .then((r) => r.json())
      .then((j: { ok?: boolean; shots?: DbShotRow[] }) => {
        if (j.ok && j.shots) {
          const m: Record<string, DbShotRow> = {};
          for (const s of j.shots) m[s.code] = s;
          setDbMap(m);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setNoteDraft(dbMap[shot.id]?.notes ?? "");
  }, [shot.id, dbMap]);

  const saveShotReview = async (status?: string, notes?: string) => {
    setSavingReview(true);
    try {
      const res = await fetch(`/api/shots/${shot.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      });
      const j = (await res.json()) as { ok?: boolean; shot?: DbShotRow };
      if (j.ok && j.shot) {
        setDbMap((prev) => ({ ...prev, [shot.id]: j.shot! }));
      }
    } catch {
      /* ignore */
    } finally {
      setSavingReview(false);
    }
  };

  const seek = useCallback((nt: number) => {
    const v = Math.max(0, Math.min(DUR, nt));
    tRef.current = v;
    const a = audioRef.current;
    if (a && Math.abs(a.currentTime - v) > 0.03) {
      try {
        a.currentTime = v;
      } catch {
        /* ignore */
      }
    }
    setT(v);
    engineRef.current?.render(v);
  }, []);

  const play = useCallback(async () => {
    const a = audioRef.current;
    if (!a) return;
    if (tRef.current >= DUR - 0.02) seek(0);
    try {
      a.currentTime = tRef.current;
      await a.play();
      playingRef.current = true;
      setPlaying(true);
    } catch (e) {
      setError(`音频播放被浏览器拦截：${String(e)}`);
    }
  }, [seek]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    playingRef.current = false;
    setPlaying(false);
  }, []);

  // 引擎初始化（启用 HiDPI 超清渲染缓冲，让 3D 边缘与字幕锐利如刀）
  useEffect(() => {
    let disposed = false;
    let raf = 0;
    const gl = glRef.current!;
    const hud = hudRef.current!;
    const stage = stageRef.current!;

    const sizeOf = () => {
      const r = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.min(1280, Math.max(640, Math.floor(r.width * dpr))) & ~1;
      const h = Math.floor((w * 9) / 16) & ~1;
      return { w, h };
    };

    (async () => {
      try {
        const { createEngine } = await import("@/mv/engine");
        const { w, h } = sizeOf();
        const eng = await createEngine(gl, hud, w, h);
        if (disposed) {
          eng.dispose();
          return;
        }
        engineRef.current = eng;
        window.__mv = {
          render: (tt: number, _clean = true, ww = 1920, hh = 1080) => eng.renderToDataURL(tt, ww, hh),
          dur: DUR,
          fps: FPS,
          shots: SHOTS,
          ready: true,
        };
        window.__seek = (tt: number) => seek(tt);
        setReady(true);
        eng.render(tRef.current);

        const loop = () => {
          raf = requestAnimationFrame(loop);
          const a = audioRef.current;
          if (playingRef.current && a) {
            const ct = a.currentTime;
            if (a.ended || ct >= DUR) {
              playingRef.current = false;
              setPlaying(false);
              tRef.current = DUR;
              setT(DUR);
              eng.render(DUR);
              return;
            }
            tRef.current = ct;
            setT(ct);
            eng.render(ct);
          }
        };
        raf = requestAnimationFrame(loop);
      } catch (e) {
        setError(`引擎初始化失败：${String(e)}`);
      }
    })();

    const ro = new ResizeObserver(() => {
      if (exporting) return;
      const eng = engineRef.current;
      if (!eng) return;
      const { w, h } = sizeOf();
      eng.resize(w, h);
      eng.render(tRef.current);
    });
    ro.observe(stage);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [seek, exporting]);

  // 键盘控制
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "TEXTAREA" || (e.target as HTMLElement)?.tagName === "INPUT") return;
      if (exportOpen) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (playingRef.current) pause();
        else void play();
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        pause();
        seek(tRef.current + (e.shiftKey ? 1 : 1 / FPS));
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        pause();
        seek(tRef.current - (e.shiftKey ? 1 : 1 / FPS));
      } else if (e.code === "Home") {
        pause();
        seek(0);
      } else if (e.code === "KeyC") {
        setClean((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pause, play, seek, exportOpen]);

  const exportFrame = async () => {
    const eng = engineRef.current;
    if (!eng) return;
    pause();
    setBusy("正在渲染超清剧照 PNG…");
    await new Promise((r) => setTimeout(r, 30));
    const url = eng.renderToDataURL(tRef.current, 1920, 1080);
    triggerDownload(url, `dalabengba_${tRef.current.toFixed(2)}s_1080p.png`);
    eng.render(tRef.current);
    setBusy(null);
  };

  const exportSheet = async () => {
    const eng = engineRef.current;
    if (!eng) return;
    pause();
    setBusy(`正在渲染 ${SHOTS.length} 镜总览联系表…`);
    await new Promise((r) => setTimeout(r, 30));
    const cols = 8;
    const cw = 320;
    const ch = 180;
    const pad = 10;
    const label = 34;
    const rows = Math.ceil(SHOTS.length / cols);
    const sheet = document.createElement("canvas");
    sheet.width = cols * (cw + pad) + pad;
    sheet.height = rows * (ch + label + pad) + pad + 60;
    const g = sheet.getContext("2d")!;
    g.fillStyle = "#0b0e1e";
    g.fillRect(0, 0, sheet.width, sheet.height);
    g.fillStyle = "#fde047";
    g.font = 'bold 28px "ZCOOL KuaiLe", sans-serif';
    g.fillText(`《达拉崩吧》软3D 童话剧场版 · ${SHOTS.length} 镜全部分镜联系表 · 132.77s @ 24fps`, pad, 40);

    for (let i = 0; i < SHOTS.length; i++) {
      const s = SHOTS[i];
      const mid = s.t0 + (s.t1 - s.t0) * 0.55;
      const url = eng.renderToDataURL(mid, 640, 360);
      const img = new Image();
      await new Promise<void>((res) => {
        img.onload = () => res();
        img.src = url;
      });
      const x = pad + (i % cols) * (cw + pad);
      const y = 60 + pad + Math.floor(i / cols) * (ch + label + pad);
      g.drawImage(img, x, y, cw, ch);
      g.fillStyle = "#f8fafc";
      g.font = '18px "ZCOOL KuaiLe", sans-serif';
      g.fillText(`${s.id} ${fmt(s.t0)} ${s.title}`.slice(0, 22), x, y + ch + 24);
      setBusy(`正在渲染联系表… ${i + 1}/${SHOTS.length}`);
      await new Promise((r) => setTimeout(r, 0));
    }
    triggerDownload(sheet.toDataURL("image/png"), `dalabengba_${SHOTS.length}shots_sheet.png`);
    eng.render(tRef.current);
    setBusy(null);
  };

  // 启动真正 H.264 + AAC 标准 MP4 导出
  const startExportMp4 = async () => {
    const eng = engineRef.current;
    if (!eng || !glRef.current || !hudRef.current) return;
    pause();
    setExportErr(null);
    if (exportResult?.blobUrl) {
      URL.revokeObjectURL(exportResult.blobUrl);
    }
    setExportResult(null);
    setExporting(true);

    const ctrl = new AbortController();
    abortCtrlRef.current = ctrl;

    const [w, h] = exportRes === "1080" ? [1920, 1080] : [1280, 720];
    const prevW = hudRef.current.width;
    const prevH = hudRef.current.height;
    const savedT = tRef.current;

    try {
      eng.resize(w, h);
      const res = await exportStandardMp4({
        width: w,
        height: h,
        startSec: 0,
        endSec: exportRange === "intro" ? 28.08 : DUR,
        glCanvas: glRef.current,
        hudCanvas: hudRef.current,
        seekAndRender: (tt: number) => {
          tRef.current = tt;
          setT(tt);
          eng.render(tt);
        },
        onProgress: (p: ExportProgress) => setExportProg(p),
        signal: ctrl.signal,
      });

      setExportResult(res);
      // 自动触发一次下载，同时保留弹窗内的视频预览与手动下载链接
      triggerDownload(res.downloadUrl ?? res.blobUrl, res.filename);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (msg !== "ABORTED") {
        setExportErr(msg);
      }
    } finally {
      eng.resize(prevW, prevH);
      tRef.current = savedT;
      setT(savedT);
      eng.render(savedT);
      setExporting(false);
      abortCtrlRef.current = null;
    }
  };

  const cancelExport = () => {
    abortCtrlRef.current?.abort();
    setExporting(false);
    setExportProg(null);
  };

  const acts = useMemo(() => {
    const m = new Map<string, typeof SHOTS>();
    for (const s of SHOTS) m.set(s.act, [...(m.get(s.act) ?? []), s]);
    return [...m.entries()];
  }, []);

  return (
    <div className="min-h-screen bg-[#080b18] text-slate-100">
      <audio ref={audioRef} src="/audio/dalabengba.mp3" preload="auto" />

      {!clean && (
        <header className="flex flex-wrap items-center gap-3 border-b border-white/10 bg-[#0c1024] px-5 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-amber-400 px-2 py-0.5 text-xs font-extrabold text-black">3D MV</span>
            <h1 className="text-lg font-bold tracking-wide text-white">
              《达拉崩吧》<span className="ml-2 text-sm font-normal text-amber-300">软3D 童话剧场版 · AI娘图鉴全员参演</span>
            </h1>
          </div>

          <div className="ml-auto flex flex-wrap items-center gap-2.5 text-xs">
            <span className="hidden text-slate-400 xl:inline">
              {DUR}s · {FPS}fps · 119.728 BPM · {SHOTS.length} 镜快切 · 46 句逐词卡点
            </span>
            <button
              className="rounded-lg bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 px-4 py-1.5 text-sm font-extrabold text-slate-950 shadow-[0_0_20px_rgba(251,191,36,0.35)] transition hover:brightness-110 disabled:opacity-40"
              disabled={!ready}
              onClick={() => setExportOpen(true)}
            >
              🎬 导出 MP4 视频
            </button>
          </div>
        </header>
      )}

      <div className={`grid gap-4 p-4 ${clean ? "" : "lg:grid-cols-[1fr_350px]"}`}>
        <section>
          {/* 16:9 主舞台 */}
          <div
            ref={stageRef}
            className="relative w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
            style={{ aspectRatio: "16 / 9" }}
            onClick={() => {
              if (!exporting) {
                if (playing) pause();
                else void play();
              }
            }}
          >
            <canvas ref={glRef} className="absolute inset-0 h-full w-full" />
            <canvas ref={hudRef} className="pointer-events-none absolute inset-0 h-full w-full" />

            {!ready && !error && (
              <div className="absolute inset-0 grid place-items-center bg-black/75 text-slate-200">
                <div className="text-center">
                  <div className="mb-2 animate-pulse text-2xl font-bold text-amber-300">正在装载 {SHOTS.length} 镜软3D 童话剧场…</div>
                  <div className="text-xs text-slate-400">构建圆角黏土王国 · 3D正红飘带围巾 · 图集角色与卡拉OK引擎</div>
                </div>
              </div>
            )}
            {error && <div className="absolute inset-x-0 bottom-0 bg-red-900/85 p-3 text-sm">{error}</div>}
            {busy && (
              <div className="absolute left-3 top-3 rounded-lg border border-amber-400/40 bg-black/85 px-3 py-1.5 text-xs text-amber-200">
                {busy}
              </div>
            )}

            {ready && !playing && !busy && !exporting && (
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <div className="rounded-full border border-amber-300/40 bg-slate-950/75 px-7 py-3 text-lg font-bold tracking-wide text-amber-300 shadow-2xl backdrop-blur-sm">
                  ▶ 点击画面或按空格播放 MV
                </div>
              </div>
            )}
          </div>

          {/* 时间轴与传输控制栏 */}
          <div className="mt-3 select-none">
            <div
              className="relative h-9 w-full cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-white/5"
              onClick={(e) => {
                if (exporting) return;
                const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                seek(((e.clientX - r.left) / r.width) * DUR);
              }}
            >
              {SHOTS.map((s) => (
                <div
                  key={s.id}
                  title={`${s.id} ${s.title}`}
                  className={`absolute top-0 h-full border-l border-white/15 ${
                    s.id === shot.id ? "bg-amber-400/35" : s.act === "序章" ? "bg-indigo-500/15" : ""
                  }`}
                  style={{ left: `${(s.t0 / DUR) * 100}%`, width: `${((s.t1 - s.t0) / DUR) * 100}%` }}
                />
              ))}
              {LYRICS.map((l) => (
                <div
                  key={l.i}
                  className={`absolute bottom-0 h-2 ${
                    l.kind === "name" ? "bg-amber-400" : l.kind === "wrong" ? "bg-pink-400" : l.kind === "say" ? "bg-sky-400" : "bg-emerald-400/85"
                  }`}
                  style={{ left: `${(l.t0 / DUR) * 100}%`, width: `${((l.t1 - l.t0) / DUR) * 100}%` }}
                />
              ))}
              <div className="absolute top-0 h-full w-0.5 bg-red-400 shadow-[0_0_8px_#f87171]" style={{ left: `${(t / DUR) * 100}%` }} />
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-sm">
              <button
                className="rounded-lg bg-amber-400 px-4 py-1.5 font-extrabold text-slate-950 hover:bg-amber-300 disabled:opacity-40"
                disabled={!ready || exporting}
                onClick={() => (playing ? pause() : void play())}
              >
                {playing ? "❚❚ 暂停" : "▶ 播放"}
              </button>
              <button
                className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-white/20 disabled:opacity-40"
                disabled={exporting}
                onClick={() =>
                  seek(
                    shot.t0 - 0.001 > 0
                      ? t - shot.t0 > 0.3
                        ? shot.t0
                        : SHOTS[Math.max(0, SHOTS.indexOf(shot) - 1)]?.t0 ?? 0
                      : 0,
                  )
                }
              >
                ⏮ 上一镜
              </button>
              <button
                className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-white/20 disabled:opacity-40"
                disabled={exporting}
                onClick={() => seek(SHOTS[Math.min(SHOTS.length - 1, SHOTS.indexOf(shot) + 1)].t0)}
              >
                下一镜 ⏭
              </button>

              <span className="ml-1 font-mono text-sm text-white">
                {fmt(t)} <span className="text-slate-500">/ {fmt(DUR)}</span>
              </span>
              <span className="font-mono text-xs text-slate-400">
                [{shot.id}] 小节 {Math.max(0, bar)} · 拍 {beatInBar + 1}
                <span className="ml-2 inline-flex gap-1 align-middle">
                  {[0, 1, 2, 3].map((i) => (
                    <i
                      key={i}
                      className={`inline-block h-2 w-2 rounded-full ${i === beatInBar ? "bg-amber-300" : "bg-white/20"}`}
                    />
                  ))}
                </span>
              </span>

              <span className="ml-auto flex flex-wrap items-center gap-2 text-xs">
                <button
                  className="rounded-lg bg-gradient-to-r from-amber-400 to-orange-400 px-3.5 py-1.5 font-extrabold text-slate-950 shadow hover:brightness-110 disabled:opacity-40"
                  disabled={!ready || !!busy || exporting}
                  onClick={() => setExportOpen(true)}
                >
                  🎬 导出 MP4
                </button>
                <button
                  className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-white/20 disabled:opacity-40"
                  disabled={!ready || !!busy || exporting}
                  onClick={exportFrame}
                >
                  截帧 PNG
                </button>
                <button
                  className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-white/20 disabled:opacity-40"
                  disabled={!ready || !!busy || exporting}
                  onClick={exportSheet}
                >
                  {SHOTS.length}镜联系表
                </button>
                <button
                  className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-white/20"
                  onClick={() => setClean((v) => !v)}
                >
                  {clean ? "退出纯净 (C)" : "纯净模式 (C)"}
                </button>
              </span>
            </div>
          </div>

          {!clean && (
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                    当前分镜 · {shot.act}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {fmt(shot.t0)} – {fmt(shot.t1)} ({(shot.t1 - shot.t0).toFixed(2)}s)
                  </span>
                </div>
                <div className="mt-1 text-lg font-bold text-white">
                  {shot.id} · {shot.title}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{shot.desc}</p>
                <div className="mt-2 text-xs text-slate-400">机位调度：{shot.camera}</div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {shot.cast.map((cid) => (
                    <span
                      key={cid}
                      className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
                      style={{ background: CAST[cid]?.color ?? "#555" }}
                    >
                      {CAST[cid]?.name ?? cid}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                    实时歌词与逐词卡点印章
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    BPM 119.728 · 1小节={BAR.toFixed(2)}s
                  </span>
                </div>
                <div className="mt-1.5 text-2xl font-bold text-amber-200">
                  {lyric ? lyric.text : t < 18 ? `序章快切 (${shot.id} · ${shot.title})` : `间奏蒙太奇 (${shot.id} · ${shot.title})`}
                </div>
                {lyric?.stamps && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {lyric.stamps.map((st, idx) => (
                      <span
                        key={idx}
                        className="rounded border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-xs text-amber-200"
                      >
                        ⚡ {st.tag}
                      </span>
                    ))}
                  </div>
                )}
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                  快捷跳段：
                  <button className="ml-1.5 underline hover:text-white" onClick={() => seek(0)}>
                    0:00 九镜快切开场
                  </button>
                  {" · "}
                  <button className="underline hover:text-white" onClick={() => seek(18.0)}>
                    0:18 第一幕开口
                  </button>
                  {" · "}
                  <button className="underline hover:text-white" onClick={() => seek(51.55)}>
                    0:51 达拉崩吧绕口令
                  </button>
                  {" · "}
                  <button className="underline hover:text-white" onClick={() => seek(66.77)}>
                    1:06 间奏塔罗翻牌
                  </button>
                  {" · "}
                  <button className="underline hover:text-white" onClick={() => seek(117.45)}>
                    1:57 恶龙真名决战
                  </button>
                </p>
              </div>
            </div>
          )}
        </section>

        {/* 右侧单页多标签面板（62镜分镜表 / 46句歌词卡点 / 导演备注，无需切换任何外部网址） */}
        {!clean && (
          <aside className="flex max-h-[calc(100vh-5.5rem)] flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
            <div className="grid grid-cols-3 border-b border-white/10 bg-[#10152e] text-xs font-bold">
              <button
                className={`py-2.5 ${sideTab === "shots" ? "border-b-2 border-amber-400 text-amber-300" : "text-slate-400 hover:text-white"}`}
                onClick={() => setSideTab("shots")}
              >
                分镜 ({SHOTS.length})
              </button>
              <button
                className={`py-2.5 ${sideTab === "lyrics" ? "border-b-2 border-amber-400 text-amber-300" : "text-slate-400 hover:text-white"}`}
                onClick={() => setSideTab("lyrics")}
              >
                歌词 ({LYRICS.length})
              </button>
              <button
                className={`py-2.5 ${sideTab === "review" ? "border-b-2 border-amber-400 text-amber-300" : "text-slate-400 hover:text-white"}`}
                onClick={() => setSideTab("review")}
              >
                审片备注
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-2 text-sm">
              {sideTab === "shots" &&
                acts.map(([act, list]) => (
                  <div key={act} className="mb-2.5">
                    <div className="sticky top-0 z-10 rounded bg-[#141936] px-2.5 py-1 text-xs font-bold tracking-wider text-amber-300">
                      {act} · {list.length} 镜
                    </div>
                    {list.map((s) => {
                      const st = dbMap[s.id]?.status;
                      return (
                        <button
                          key={s.id}
                          onClick={() => seek(s.t0 + 0.02)}
                          className={`mt-0.5 flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-xs transition hover:bg-white/10 ${
                            s.id === shot.id ? "bg-amber-400/20 font-bold text-amber-200" : "text-slate-300"
                          }`}
                        >
                          <span className="w-8 font-mono text-[11px] text-amber-300/80">{s.id}</span>
                          <span className="w-11 font-mono text-[10px] text-slate-500">{fmt(s.t0)}</span>
                          <span className="flex-1 truncate">{s.title}</span>
                          {st === "ok" && <span className="text-[10px] text-emerald-400">✓</span>}
                          {st === "fix" && <span className="text-[10px] text-rose-400">!</span>}
                        </button>
                      );
                    })}
                  </div>
                ))}

              {sideTab === "lyrics" &&
                LYRICS.map((l) => (
                  <button
                    key={l.i}
                    onClick={() => seek(l.t0)}
                    className={`mb-0.5 flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs hover:bg-white/10 ${
                      lyric?.i === l.i ? "bg-emerald-400/20 font-bold text-emerald-200" : "text-slate-300"
                    }`}
                  >
                    <span className="w-6 font-mono text-[10px] text-slate-500">#{l.i}</span>
                    <span className="w-11 font-mono text-[10px] text-slate-400">{fmt(l.t0)}</span>
                    <span className="flex-1 truncate">{l.text}</span>
                  </button>
                ))}

              {sideTab === "review" && (
                <div className="space-y-3 p-2 text-xs">
                  <div className="rounded-lg border border-white/10 bg-black/30 p-3">
                    <div className="font-bold text-amber-300">
                      当前镜头：{shot.id} · {shot.title}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-slate-400">审片状态：</span>
                      {(
                        [
                          ["draft", "待审"],
                          ["ok", "通过 ✓"],
                          ["fix", "待修 !"],
                        ] as const
                      ).map(([k, lbl]) => (
                        <button
                          key={k}
                          disabled={savingReview}
                          onClick={() => void saveShotReview(k, noteDraft)}
                          className={`rounded px-2.5 py-1 ${
                            (dbMap[shot.id]?.status ?? "draft") === k
                              ? "bg-amber-400 font-bold text-black"
                              : "bg-white/10 text-slate-300 hover:bg-white/20"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={3}
                      className="mt-2.5 w-full rounded border border-white/15 bg-black/50 p-2 text-slate-200 placeholder:text-slate-500"
                      placeholder="输入当前分镜导演备注（保存至 PostgreSQL）…"
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                    />
                    <button
                      disabled={savingReview}
                      onClick={() => void saveShotReview(dbMap[shot.id]?.status ?? "draft", noteDraft)}
                      className="mt-2 w-full rounded-md bg-white/15 py-1.5 font-semibold text-white hover:bg-white/25"
                    >
                      {savingReview ? "保存中…" : "保存分镜备注"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* 标准 H.264 + AAC MP4 导出工作台弹窗 */}
      {exportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#10142a] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-extrabold text-amber-300">🎬 导出标准 H.264 + 立体声 MP4</h3>
              {!exporting && (
                <button
                  className="rounded px-2 py-0.5 text-slate-400 hover:bg-white/10 hover:text-white"
                  onClick={() => setExportOpen(false)}
                >
                  ✕
                </button>
              )}
            </div>

            {exportErr && (
              <div className="mt-3 rounded-lg border border-red-500/40 bg-red-950/60 p-3 text-xs text-red-200">
                导出异常：{exportErr}
              </div>
            )}

            {!exporting && !exportResult && (
              <div className="mt-4 space-y-4 text-sm">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300">
                    1. 选择导出时长范围
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      className={`rounded-xl border p-3 text-left transition ${
                        exportRange === "full"
                          ? "border-amber-400 bg-amber-400/15 text-white"
                          : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                      onClick={() => setExportRange("full")}
                    >
                      <div className="font-bold">完整全曲 MV (132.8s)</div>
                      <div className="mt-0.5 text-xs text-slate-400">全部 {SHOTS.length} 镜 + 46 句原曲立体声</div>
                    </button>
                    <button
                      className={`rounded-xl border p-3 text-left transition ${
                        exportRange === "intro"
                          ? "border-amber-400 bg-amber-400/15 text-white"
                          : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                      onClick={() => setExportRange("intro")}
                    >
                      <div className="font-bold">开场+首段快速试片 (28s)</div>
                      <div className="mt-0.5 text-xs text-slate-400">约 5–8 秒极速出片验证播放器</div>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300">
                    2. 选择分辨率
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      className={`rounded-xl border p-3 text-left transition ${
                        exportRes === "720"
                          ? "border-amber-400 bg-amber-400/15 text-white"
                          : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                      onClick={() => setExportRes("720")}
                    >
                      <div className="font-bold">720P 高清 (推荐·极速)</div>
                      <div className="mt-0.5 text-xs text-slate-400">1280×720 · 编码速度快 2.5 倍</div>
                    </button>
                    <button
                      className={`rounded-xl border p-3 text-left transition ${
                        exportRes === "1080"
                          ? "border-amber-400 bg-amber-400/15 text-white"
                          : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                      onClick={() => setExportRes("1080")}
                    >
                      <div className="font-bold">1080P 全高清母带</div>
                      <div className="mt-0.5 text-xs text-slate-400">1920×1080 · 10Mbps 高码率</div>
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/30 p-3 text-xs leading-relaxed text-emerald-200">
                  ✓ 采用原生 <b>H.264 (AVC) + 48kHz 双声道无损 AAC</b> 硬件混流（含 FastStart 文件头），Windows 播放器、Mac QuickTime、手机、微信、剪映、PR 均可 100% 直接打开播放！
                </div>

                <div className="flex justify-end gap-3 pt-1">
                  <button
                    className="rounded-lg px-4 py-2 text-slate-300 hover:bg-white/10"
                    onClick={() => setExportOpen(false)}
                  >
                    取消
                  </button>
                  <button
                    className="rounded-lg bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-2 font-extrabold text-slate-950 shadow-lg hover:brightness-110"
                    onClick={() => void startExportMp4()}
                  >
                    🚀 立即生成 MP4
                  </button>
                </div>
              </div>
            )}

            {exporting && (
              <div className="mt-5 space-y-4 text-center">
                <div className="text-4xl font-extrabold text-amber-300">
                  {exportProg ? `${Math.round(exportProg.ratio * 100)}%` : "0%"}
                </div>
                <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 transition-all duration-150"
                    style={{ width: `${exportProg ? exportProg.ratio * 100 : 2}%` }}
                  />
                </div>
                <div className="text-sm font-medium text-slate-200">
                  {exportProg?.phase ?? "正在初始化编码管线…"}
                </div>
                {exportProg && exportProg.etaSec > 0 && (
                  <div className="text-xs text-slate-400">
                    预计剩余约 {exportProg.etaSec} 秒 · 请保持当前标签页在前台
                  </div>
                )}
                <div className="pt-2">
                  <button
                    className="rounded-lg border border-red-500/50 bg-red-500/20 px-4 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-500/30"
                    onClick={cancelExport}
                  >
                    中止导出
                  </button>
                </div>
              </div>
            )}

            {!exporting && exportResult && (
              <div className="mt-4 space-y-4">
                <div className="rounded-lg border border-emerald-400/40 bg-emerald-950/40 px-3 py-2 text-xs text-emerald-200">
                  🎉 MP4 生成完毕！文件大小 <b>{(exportResult.sizeBytes / 1024 / 1024).toFixed(2)} MB</b>（H.264 视频 + 48kHz 立体声原曲音轨）。下方可直接试看或点击按钮保存：
                </div>

                <video
                  src={exportResult.streamUrl ?? exportResult.blobUrl}
                  controls
                  playsInline
                  className="aspect-video w-full rounded-xl border border-white/15 bg-black"
                />

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={exportResult.downloadUrl ?? exportResult.blobUrl}
                    download={exportResult.filename}
                    className="flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg hover:brightness-110"
                  >
                    ⬇ 点击保存 MP4 到本地
                  </a>
                  <a
                    href={exportResult.streamUrl ?? exportResult.blobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20"
                  >
                    ↗ 新标签页打开视频 (右键另存为)
                  </a>
                </div>

                <div className="flex justify-between pt-1 text-xs">
                  <button
                    className="text-amber-300 underline hover:text-amber-200"
                    onClick={() => setExportResult(null)}
                  >
                    ← 重新选择参数导出
                  </button>
                  <button
                    className="rounded-lg bg-white/10 px-4 py-1.5 text-slate-200 hover:bg-white/20"
                    onClick={() => setExportOpen(false)}
                  >
                    关闭窗口
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
