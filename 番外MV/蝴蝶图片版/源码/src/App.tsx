import { useCallback, useEffect, useRef, useState } from "react";
import bgm from "./assets/bgm.mp3";
import { Player, Quality } from "./mv/player";

const CHAPTERS: [number, string][] = [
  [0, "很多个夏天以后"],
  [40.7, "黄昏"],
  [98.4, "烟火"],
  [134.4, "正午"],
  [163.0, "海光"],
  [191.7, "星屑"],
  [206.0, "雨"],
  [234.7, "黎明"],
  [294.2, "灯塔亮起"],
];
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const I = {
  play: "M8 5.5v13l10.5-6.5z",
  pause: "M9 5.5v13M15 5.5v13",
  full: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  sub: "M4 6h16v12H4zM7.5 14.5h4M14 14.5h2.5M7.5 11h9",
  rec: "M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14",
  up: "M12 15V4M7.5 8.5 12 4l4.5 4.5M5 20h14",
  eye: "M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  loud: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11",
  mute: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5",
};

export default function App() {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const pl = useRef<Player | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const [load, setLoad] = useState(0);
  const [err, setErr] = useState("");
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [t, setT] = useState(0);
  const [vol, setVol] = useState(1);
  const [idle, setIdle] = useState(false);
  const [quality, setQuality] = useState<Quality>("auto");
  const [note, setNote] = useState("");
  const [rec, setRec] = useState(false);
  const [subs, setSubs] = useState(true);
  const [askRec, setAskRec] = useState(false);
  const idleT = useRef(0);

  const say = useCallback((s: string) => {
    setNote(s);
    window.setTimeout(() => setNote((n) => (n === s ? "" : n)), 4200);
  }, []);

  useEffect(() => {
    let dead = false;
    let p: Player;
    try {
      p = new Player(cv.current!, wrap.current!, bgm);
    } catch {
      setErr("这台设备没有可用的 WebGL2，无法播放。请换用新版 Chrome、Edge 或 Safari，并开启硬件加速。");
      return;
    }
    pl.current = p;
    p.onTime = (x) => !dead && setT(x);
    p.onState = (s) => {
      if (dead) return;
      setPlaying(s === "play");
      setEnded(s === "end");
      if (s === "end") setRec(false);
    };
    p.onNote = say;
    p.load((k) => !dead && setLoad(k)).catch((e) => setErr("加载失败：" + (e?.message ?? e)));
    return () => {
      dead = true;
      p.dispose();
    };
  }, [say]);

  const start = useCallback(() => {
    setStarted(true);
    setEnded(false);
    pl.current?.play(0);
  }, []);
  const toggle = useCallback(() => {
    if (!started) return start();
    pl.current?.toggle();
  }, [started, start]);
  const full = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void wrap.current?.requestFullscreen?.().catch(() => say("当前页面不允许全屏，可以在新标签页打开后再试。"));
  }, [say]);
  const wake = useCallback(() => {
    setIdle(false);
    window.clearTimeout(idleT.current);
    idleT.current = window.setTimeout(() => setIdle(true), 2600);
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (load < 1 || (e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      } else if (e.code === "ArrowRight") pl.current?.seek(pl.current.time + 5);
      else if (e.code === "ArrowLeft") pl.current?.seek(pl.current.time - 5);
      else if (e.key === "f" || e.key === "F") full();
      else return;
      wake();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [load, toggle, full, wake]);

  const D = 348.9;
  const chapter = [...CHAPTERS].reverse().find((c) => t >= c[0])!;
  const showUi = started && (!idle || !playing) && !rec;
  const btn = "grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#fff3e0] transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc890]";

  return (
    <div
      ref={wrap}
      className="fixed inset-0 grid place-items-center overflow-hidden bg-[#05060f] select-none"
      style={{ cursor: idle && playing ? "none" : "default", fontFamily: `"MV Kai","LXGW WenKai","Kaiti SC","STKaiti","KaiTi",serif` }}
      onPointerMove={wake}
      onPointerDown={wake}
    >
      <canvas ref={cv} className={`block transition-opacity duration-1000 ${load < 1 ? "opacity-0" : "opacity-100"}`} onClick={() => started && !rec && toggle()} onDoubleClick={full} aria-label="瓶中夏 MV 画面" />

      {/* before the film */}
      {!started && (
        <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#0a0820]/90 via-[#0a0820]/25 to-transparent px-6 pb-[9vh] text-center text-[#fff3e0]">
          <h1 className="text-6xl tracking-[.32em] sm:text-8xl" style={{ fontFamily: `"MV Title","MV Kai","Songti SC",serif`, paddingLeft: ".32em" }}>
            瓶中夏
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#ffe3c4] sm:text-lg">把夏天的光，一瓶一瓶封存，等灯塔亮起。</p>
          {err ? (
            <p className="mt-8 max-w-md text-[#ffb9a0]">{err}</p>
          ) : load < 1 ? (
            <div className="mt-9 w-56" role="progressbar" aria-valuenow={Math.round(load * 100)} aria-label="加载进度">
              <div className="h-[3px] overflow-hidden rounded bg-white/20">
                <div className="h-full rounded bg-[#ffc890] transition-[width] duration-300" style={{ width: `${load * 100}%` }} />
              </div>
              <p className="mt-3 text-sm text-[#ffe3c4]/80">正在搭景 {Math.round(load * 100)}%</p>
            </div>
          ) : (
            <button onClick={start} className="mt-8 rounded-full bg-[#ffc890] px-12 py-3.5 text-xl tracking-[.3em] text-[#3a1c2c] shadow-[0_8px_40px_rgba(255,170,100,.45)] transition hover:scale-105 hover:bg-[#ffd8ac] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              播放
            </button>
          )}
          <p className="mt-6 text-sm text-[#ffe3c4]/70">5 分 49 秒，建议戴上耳机、全屏观看</p>
        </div>
      )}

      {/* after the film */}
      {ended && (
        <button onClick={start} className="absolute rounded-full border border-[#ffc890]/60 bg-black/40 px-9 py-3 text-lg tracking-[.2em] text-[#fff3e0] backdrop-blur transition hover:bg-black/60">
          重新播放
        </button>
      )}

      {/* transport */}
      <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pt-16 pb-4 text-[#fff3e0] transition-opacity duration-500 sm:px-8 ${showUi ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <div className="relative">
          <input
            type="range"
            min={0}
            max={D}
            step={0.05}
            value={Math.min(t, D)}
            aria-label="播放进度"
            onChange={(e) => pl.current?.seek(+e.target.value)}
            className="mv-range w-full"
            style={{ ["--p" as any]: `${(t / D) * 100}%` }}
          />
          {CHAPTERS.slice(1).map(([a, n]) => (
            <button key={n} title={n} aria-label={`跳到 ${n}`} onClick={() => pl.current?.seek(a)} className="absolute top-1/2 h-3 w-2 -translate-x-1/2 -translate-y-1/2 rounded-[3px] bg-[#ffe3c4] shadow transition hover:scale-150" style={{ left: `calc(${(a / D) * 100}% + ${(0.5 - a / D) * 14}px)` }} />
          ))}
        </div>
        <div className="mt-2 flex items-center gap-1 sm:gap-2">
          <button className={btn} onClick={toggle} aria-label={playing ? "暂停" : "播放"}>
            <Icon d={playing ? I.pause : I.play} />
          </button>
          <span className="ml-1 text-sm whitespace-nowrap tabular-nums">
            {mmss(t)} / {mmss(D + 0.2)}
          </span>
          <span className="ml-3 hidden text-sm text-[#ffd9b0] sm:inline">{chapter[1]}</span>
          <div className="ml-auto flex items-center sm:gap-1">
            <button
              className={btn}
              aria-label={vol ? "静音" : "取消静音"}
              onClick={() => {
                const v = vol ? 0 : 1;
                setVol(v);
                pl.current?.volume(v);
              }}
            >
              <Icon d={vol ? I.loud : I.mute} />
            </button>
            <button
              className="hidden h-10 rounded-full px-3 text-sm whitespace-nowrap transition hover:bg-white/15 sm:block"
              title="画质"
              onClick={() => {
                const n = { auto: "high", high: "low", low: "auto" }[quality] as Quality;
                setQuality(n);
                pl.current?.setQuality(n);
              }}
            >
              画质 {{ auto: "自动", high: "高清", low: "流畅" }[quality]}
            </button>
            <button
              className={`${btn} ${subs ? "text-[#ffc890]" : "text-[#fff3e0]/50"}`}
              title={subs ? "关闭字幕" : "开启字幕"}
              aria-label={subs ? "关闭字幕" : "开启字幕"}
              aria-pressed={subs}
              onClick={() => setSubs(pl.current?.toggleSubs() ?? true)}
            >
              <Icon d={I.eye} />
            </button>
            <button className={btn} title="换用自己的字幕 .lrc / .srt" aria-label="载入字幕文件" onClick={() => file.current?.click()}>
              <Icon d={I.up} />
            </button>
            <button className={btn} title="导出成片" aria-label="导出成片" onClick={() => setAskRec(true)}>
              <Icon d={I.rec} />
            </button>
            <button className={btn} title="全屏" aria-label="全屏" onClick={full}>
              <Icon d={I.full} />
            </button>
          </div>
        </div>
      </div>

      <input
        ref={file}
        type="file"
        accept=".lrc,.srt,.txt"
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          const n = pl.current?.subtitles(await f.text()) ?? 0;
          say(n ? `已载入 ${n} 句字幕` : "没有读到时间轴，请使用 .lrc 或 .srt 文件");
        }}
      />

      {askRec && (
        <div className="absolute inset-0 grid place-items-center bg-black/60 p-6" role="dialog" aria-modal="true">
          <div className="max-w-sm rounded-2xl bg-[#1b1533] p-7 text-[#fff3e0] shadow-2xl">
            <h2 className="text-xl">导出 1080p 成片</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#ffe3c4]">将从头播放并录制画面和声音，需要 5 分 49 秒，结束后自动下载。录制期间请保持页面在前台。</p>
            <div className="mt-6 flex justify-end gap-2">
              <button className="rounded-full px-5 py-2 transition hover:bg-white/10" onClick={() => setAskRec(false)}>
                取消
              </button>
              <button
                className="rounded-full bg-[#ffc890] px-5 py-2 text-[#3a1c2c] transition hover:bg-[#ffd8ac]"
                onClick={async () => {
                  setAskRec(false);
                  setStarted(true);
                  setRec((await pl.current?.record()) ?? false);
                }}
              >
                开始录制
              </button>
            </div>
          </div>
        </div>
      )}
      {rec && (
        <div className="absolute top-4 right-4 flex items-center gap-3 rounded-full bg-black/55 py-1.5 pr-2 pl-4 text-sm text-[#fff3e0]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff6a5a]" />
          录制中 {mmss(t)}
          <button
            className="rounded-full px-3 py-1 transition hover:bg-white/15"
            onClick={() => {
              pl.current?.cancelRecord();
              setRec(false);
            }}
          >
            取消
          </button>
        </div>
      )}
      {note && <div className="absolute top-6 rounded-full bg-black/60 px-5 py-2 text-sm text-[#fff3e0]">{note}</div>}
    </div>
  );
}
