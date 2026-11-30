import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import songUrl from './assets/song.mp3';
import { END, W, H, loadAtlas, spr } from './mv/core';
import { Compositor } from './mv/post';
import { renderFrame, SHOTS, shotAt } from './mv/timeline';
import { resetTypo } from './mv/typo';
import { SECTIONS, sectionAt } from './mv/lyrics';
import { BOARD } from './mv/board';
import { CAST } from './mv/fx';

type Q = '720p' | '900p' | '1080p';
const QW: Record<Q, number> = { '720p': 1280, '900p': 1600, '1080p': 1920 };
/** 画面比音频略微提前，抵消声音输出延迟 */
const VIS_LEAD = 0.035;
const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const SEC_COL: Record<string, string> = { PROLOGUE: '#c9a878', TITLE: '#ffd24a', 'VERSE 1': '#39a892', 'VERSE 2': '#4aa3ff', 'PRE-CHORUS': '#a58bff', CHORUS: '#ff3355', OUTRO: '#e9e4ff' };

async function loadFonts() {
  const s = '逃离童话镇 ABC abc 123';
  const fs = ['900 40px "MV Serif"', '900 40px "MV Hei"', '400 40px "MV Brush"', '400 20px "MV Dot"', 'italic 700 40px "MV Play"'];
  try { await Promise.race([Promise.all(fs.map(f => document.fonts.load(f, s))), new Promise(r => setTimeout(r, 6000))]); } catch { /* 用回退字体 */ }
}

function Face({ k }: { k: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const c = ref.current?.getContext('2d'); if (!c) return; c.clearRect(0, 0, 96, 96); spr(c, k, 48, 96, 1.5); }, [k]);
  return <canvas ref={ref} width={96} height={96} className="h-16 w-16 shrink-0 rounded-md bg-black/40" style={{ imageRendering: 'pixelated' }} />;
}

export default function Player() {
  const outRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const S = useRef({
    scene: null as HTMLCanvasElement | null, text: null as HTMLCanvasElement | null, comp: null as Compositor | null,
    audio: null as HTMLAudioElement | null, playing: false, base: 0, baseNow: 0, dirty: true, t: 26.2, raf: 0, lastUi: 0, scale: 1,
  });
  const [ready, setReady] = useState(false);
  const [err, setErr] = useState('');
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(26.2);
  const [vol, setVol] = useState(0.9);
  const [quality, setQuality] = useState<Q>(() => (typeof window !== 'undefined' && window.innerWidth * (window.devicePixelRatio || 1) > 2400 ? '1080p' : '900p'));
  const [gl, setGl] = useState(true);

  const draw = useCallback((t: number) => {
    const s = S.current; if (!s.scene || !s.text || !s.comp) return;
    const sc = s.scene.getContext('2d')!, tx = s.text.getContext('2d')!;
    const p = renderFrame({ scene: sc, text: tx, scale: s.scale }, t);
    s.comp.render(s.scene, s.text, p, t);
  }, []);

  // 载入：图集 / 字体 / 音频
  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const a = new Audio(); a.preload = 'auto';
        try { const b = await (await fetch(songUrl)).blob(); a.src = URL.createObjectURL(b); } catch { a.src = songUrl; }
        S.current.audio = a;
        await Promise.all([loadAtlas(), loadFonts()]);
        if (dead) return;
        resetTypo(); setReady(true);
      } catch (e) { setErr(String((e as Error).message || e)); }
    })();
    return () => { dead = true; S.current.audio?.pause(); };
  }, []);

  // 画布尺寸
  useEffect(() => {
    const out = outRef.current; if (!out || !ready) return;
    const s = S.current, w = QW[quality], h = Math.round(w * 9 / 16);
    out.width = w; out.height = h;
    if (!s.scene) { s.scene = document.createElement('canvas'); s.text = document.createElement('canvas'); }
    s.scene.width = w; s.scene.height = h; s.text!.width = w; s.text!.height = h; s.scale = w / W;
    if (!s.comp) { s.comp = new Compositor(out, !new URLSearchParams(location.search).has('nogl')); setGl(s.comp.webgl); }
    s.dirty = true;
  }, [quality, ready]);

  // 主循环：以音频时钟为准，帧间用高精度时钟插值
  useEffect(() => {
    if (!ready) return;
    const s = S.current;
    const loop = () => {
      const a = s.audio; let t = s.t;
      if (s.playing && a) {
        const now = performance.now() / 1000, at = a.currentTime; let est = s.base + (now - s.baseNow);
        if (Math.abs(est - at) > 0.07) { s.base = at; s.baseNow = now; est = at; }
        t = est + VIS_LEAD;
        if (t >= END - 0.02 || a.ended) { a.pause(); s.playing = false; setPlaying(false); t = END - 0.02; }
      }
      if (s.playing || s.dirty) { try { draw(t); } catch (e) { console.error(e); } s.dirty = false; s.t = t; }
      const now = performance.now();
      if (now - s.lastUi > 110) { s.lastUi = now; setTime(s.t); }
      s.raf = requestAnimationFrame(loop);
    };
    s.raf = requestAnimationFrame(loop);
    // 截帧 / 审片接口
    (window as unknown as Record<string, unknown>).__mv = {
      ready: true, duration: END, shots: SHOTS.map((s) => [s.id, s.a]),
      frame: (t: number) => { s.t = t; draw(t); },
      png: () => outRef.current!.toDataURL('image/png'),
      sheet: (times: number[], cols = 4, cw = 480) => {
        const ch = Math.round(cw * 9 / 16), rows = Math.ceil(times.length / cols), cv = document.createElement('canvas');
        cv.width = cols * cw; cv.height = rows * (ch + 22); const g = cv.getContext('2d')!; g.fillStyle = '#111'; g.fillRect(0, 0, cv.width, cv.height);
        times.forEach((t, i) => { draw(t); const x = (i % cols) * cw, y = Math.floor(i / cols) * (ch + 22); g.drawImage(outRef.current!, x, y, cw, ch); g.fillStyle = '#fff'; g.font = '14px monospace'; g.fillText(`${t.toFixed(2)}s  ${SHOTS[shotAt(t)].id}`, x + 6, y + ch + 16); });
        return cv.toDataURL('image/jpeg', 0.82);
      },
    };
    return () => cancelAnimationFrame(s.raf);
  }, [ready, draw]);

  const seek = useCallback((t: number) => {
    const s = S.current; t = Math.max(0, Math.min(END - 0.05, t));
    s.t = t; s.dirty = true; if (s.audio) { try { s.audio.currentTime = t; } catch { /* noop */ } }
    s.base = t; s.baseNow = performance.now() / 1000; setTime(t); setStarted(true);
  }, []);
  const toggle = useCallback(() => {
    const s = S.current, a = s.audio; if (!a || !ready) return;
    if (s.playing) { a.pause(); s.playing = false; setPlaying(false); return; }
    let t = s.t; if (!started || t >= END - 0.3) t = 0;
    try { a.currentTime = t; } catch { /* noop */ }
    a.volume = vol;
    a.play().then(() => { s.base = a.currentTime; s.baseNow = performance.now() / 1000; s.playing = true; setPlaying(true); setStarted(true); }).catch(e => setErr('音频无法播放：' + e.message));
  }, [ready, started, vol]);
  useEffect(() => { if (S.current.audio) S.current.audio.volume = vol; }, [vol]);

  const full = useCallback(() => { const el = stageRef.current; if (!el) return; if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen?.(); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'SELECT') return;
      if (e.code === 'Space') { e.preventDefault(); toggle(); }
      else if (e.code === 'ArrowRight') seek(S.current.t + 2);
      else if (e.code === 'ArrowLeft') seek(S.current.t - 2);
      else if (e.code === 'KeyF') full();
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [toggle, seek, full]);

  const onBar = (e: React.PointerEvent) => {
    const el = barRef.current; if (!el) return; const r = el.getBoundingClientRect();
    const go = (x: number) => seek(((x - r.left) / r.width) * END);
    go(e.clientX);
    const mv = (ev: PointerEvent) => go(ev.clientX), up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
  };

  const cur = useMemo(() => { let i = -1; for (let k = 0; k < BOARD.length; k++) if (time >= BOARD[k].t - 0.02) i = k; return i; }, [time]);
  useEffect(() => {
    const box = listRef.current; if (!box || cur < 0 || !playing) return;
    const el = box.querySelector<HTMLElement>(`[data-i="${cur}"]`); if (!el) return;
    box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2, behavior: 'smooth' });
  }, [cur, playing]);
  const sec = sectionAt(time), shot = SHOTS[shotAt(time)];

  return (
    <div className="min-h-screen bg-[#0a0508] text-[#f3e9ee]">
      <div className="mx-auto max-w-[1500px] px-4 pb-16 pt-6 sm:px-6">
        <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="mb-1 flex items-center gap-2 text-[11px] tracking-[0.3em] text-[#ff5a6e]"><span className="inline-block h-2 w-2 bg-[#ff3355]" />VOCALOID-STYLE LYRIC MV ／ 文字PV</div>
            <h1 className="text-3xl font-black tracking-[0.12em] sm:text-4xl" style={{ fontFamily: '"MV Serif","Noto Serif SC",serif' }}>逃离童话镇</h1>
            <p className="mt-1 text-xs tracking-[0.25em] text-white/50">ESCAPE FROM FAIRYTALE TOWN · 117.5 BPM · {SHOTS.length} SHOTS · {BOARD.length} 个词点</p>
          </div>
          <div className="text-right text-[11px] leading-5 text-white/45">
            <div>每一帧 = f(歌曲时间)：Canvas2D 场景层 + 文字层 → {gl ? 'WebGL2 后期' : '2D 合成（WebGL2 不可用）'}</div>
            <div>空格 播放/暂停 · ← → 快退/快进 2 秒 · F 全屏</div>
          </div>
        </header>

        <div ref={stageRef} className="group relative overflow-hidden rounded-lg bg-black shadow-[0_0_0_1px_rgba(255,51,85,.25),0_30px_80px_-20px_rgba(255,51,85,.35)]">
          <canvas ref={outRef} onClick={toggle} className="block aspect-video w-full cursor-pointer bg-black" />
          {!ready && (
            <div className="absolute inset-0 grid place-items-center bg-[#0a0508]">
              <div className="text-center"><div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#ff3355] border-t-transparent" /><div className="text-sm tracking-[0.4em] text-white/60">{err || '载入图集 · 字体 · 音频'}</div></div>
            </div>
          )}
          {ready && !playing && (
            <button onClick={toggle} className="absolute inset-0 grid place-items-center bg-black/35 transition hover:bg-black/20" aria-label="播放">
              <span className="flex flex-col items-center gap-4">
                <span className="grid h-24 w-24 place-items-center rounded-full border-2 border-white/80 bg-[#ff3355] shadow-[0_0_60px_rgba(255,51,85,.8)] transition group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-1 h-10 w-10 fill-white"><path d="M7 4v16l13-8z" /></svg>
                </span>
                <span className="rounded bg-black/60 px-3 py-1 text-sm tracking-[0.35em] text-white/90">{started ? (time >= END - 0.3 ? '重 播' : '继 续') : '播 放 MV（请开声音）'}</span>
              </span>
            </button>
          )}
        </div>

        {/* 控制条 */}
        <div className="mt-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-3 sm:px-4">
          <div ref={barRef} onPointerDown={onBar} className="relative h-7 cursor-pointer touch-none select-none">
            <div className="absolute inset-x-0 top-2.5 flex h-2 overflow-hidden rounded-full">
              {SECTIONS.map((s, i) => { const b = SECTIONS[i + 1]?.a ?? END; return <div key={s.name} title={s.zh} style={{ width: `${((b - s.a) / END) * 100}%`, background: SEC_COL[s.name], opacity: 0.32 }} />; })}
            </div>
            <div className="absolute left-0 top-2.5 h-2 rounded-full bg-white" style={{ width: `${(time / END) * 100}%` }} />
            {SHOTS.map(s => <div key={s.id} className="absolute top-1.5 h-4 w-px bg-white/35" style={{ left: `${(s.a / END) * 100}%` }} />)}
            <div className="absolute top-0.5 h-6 w-1.5 -translate-x-1/2 rounded bg-[#ff3355] shadow-[0_0_12px_#ff3355]" style={{ left: `${(time / END) * 100}%` }} />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <button onClick={toggle} disabled={!ready} className="rounded bg-[#ff3355] px-4 py-1.5 font-bold tracking-widest text-white transition hover:bg-[#ff5a6e] disabled:opacity-40">{playing ? '暂停' : '播放'}</button>
            <span className="font-mono text-sm tabular-nums text-white/90">{fmt(time)} <span className="text-white/35">/ {fmt(END)}</span></span>
            <span className="rounded px-2 py-0.5 font-bold" style={{ background: SEC_COL[sec.name], color: '#0a0508' }}>{sec.zh}</span>
            <span className="text-white/60">镜头 <b className="text-white">{shot.id}</b> · {shot.name}</span>
            <span className="ml-auto flex items-center gap-2 text-white/60">音量
              <input type="range" min={0} max={1} step={0.01} value={vol} onChange={e => setVol(+e.target.value)} className="w-24 accent-[#ff3355]" /></span>
            <label className="flex items-center gap-2 text-white/60">画质
              <select value={quality} onChange={e => setQuality(e.target.value as Q)} className="rounded border border-white/15 bg-black/60 px-2 py-1 text-white">
                <option value="720p">720p（流畅）</option><option value="900p">900p</option><option value="1080p">1080p</option>
              </select></label>
            <button onClick={full} className="rounded border border-white/15 px-3 py-1 text-white/80 transition hover:border-[#ff3355] hover:text-white">全屏</button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          {/* 逐词分镜表 */}
          <section className="rounded-lg border border-white/10 bg-white/[0.03]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <h2 className="text-sm font-black tracking-[0.3em]">逐词分镜表</h2><span className="text-[11px] text-white/45">一个词 = 一个卡点事件 · 点击跳转</span>
            </div>
            <div ref={listRef} className="relative max-h-[560px] overflow-y-auto">
              {BOARD.map((b, i) => {
                const on = i === cur, newShot = i === 0 || BOARD[i - 1].shot !== b.shot;
                return (
                  <button key={i} data-i={i} onClick={() => seek(b.t - 0.04)} className={`flex w-full items-start gap-3 px-4 py-2 text-left text-[13px] transition ${on ? 'bg-[#ff3355]/20' : 'hover:bg-white/5'} ${newShot ? 'border-t border-white/10' : ''}`}>
                    <span className="w-12 shrink-0 pt-0.5 font-mono text-[11px] tabular-nums text-white/45">{b.t.toFixed(2)}</span>
                    <span className={`hidden w-12 shrink-0 pt-0.5 font-mono text-[11px] sm:block ${newShot ? 'text-[#ffd24a]' : 'text-transparent'}`}>{b.shot}</span>
                    <span className={`w-20 shrink-0 font-black sm:w-28 ${on ? 'text-[#ff5a6e]' : 'text-white'}`}>{b.w}</span>
                    <span className="flex-1 leading-5 text-white/70">{b.who && <span className="mr-2 rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-white/85">{b.who}</span>}{b.d}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="space-y-6">
            {/* 登场人物 */}
            <section className="rounded-lg border border-white/10 bg-white/[0.03]">
              <div className="border-b border-white/10 px-4 py-3"><h2 className="text-sm font-black tracking-[0.3em]">登场人物 <span className="ml-2 text-[11px] font-normal tracking-normal text-white/45">来自分支工程的人物图集</span></h2></div>
              <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2">
                {CAST.map(ci => (
                  <div key={ci.id} className="flex gap-3 bg-[#0e070b] p-3">
                    {ready ? <Face k={ci.face} /> : <div className="h-16 w-16 shrink-0 rounded-md bg-black/40" />}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2"><span className="h-3 w-1.5" style={{ background: ci.col }} /><b className="text-sm">{ci.role}</b><span className="text-[11px] text-white/50">＝ {ci.name} · {ci.model}</span></div>
                      <p className="mt-1 text-[12px] leading-5 text-white/60">{ci.line}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="px-4 py-3 text-[11px] leading-5 text-white/40">王子与猎人始终只是纸板立牌——这首歌里不需要他们登场。人物形象是社区二创的拟人，不是任何厂商的官方设定。</p>
            </section>
            {/* 制作说明 */}
            <section className="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-[12px] leading-6 text-white/65">
              <h2 className="mb-2 text-sm font-black tracking-[0.3em] text-white">制作说明</h2>
              <ul className="list-disc space-y-1 pl-4">
                <li><b className="text-white/90">确定性引擎</b>：每一帧都是歌曲时间的纯函数，拖到任何位置画面都一致。</li>
                <li><b className="text-white/90">三层合成</b>：场景层（插画 / 镜头 / 粒子）→ 后期（线条抖动、色散、辉光、故障、渐变映射、颗粒）→ 清晰的文字层。</li>
                <li><b className="text-white/90">卡点</b>：离线分析原曲得到 117.5 BPM 网格与鼓点包络；镜头切在小节线上，每个词的事件落在它的起音时刻。</li>
                <li><b className="text-white/90">色彩脚本</b>：旧童话是褪色纸页 → 主歌冷绿 / 深蓝 → 预副歌紫与落日 → 副歌红金 → 静音处一帧青色残像 → 空白页。</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
void H;
