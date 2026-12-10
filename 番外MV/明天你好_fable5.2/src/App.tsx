import { useCallback, useEffect, useRef, useState } from 'react';
import atlasUrl from './mv/assets/atlas.png';
import songUrl from './mv/assets/song.mp3';
import { DURATION, Engine } from './mv/engine';
import { loadAtlas } from './mv/kit';
import { SCENES_A } from './mv/scenesA';
import { SCENES_B } from './mv/scenesB';

declare global {
  interface Window { __mv?: { ready: boolean; seek: (t: number) => void } }
}

type Phase = 'loading' | 'ready' | 'playing' | 'paused' | 'ended' | 'error';

/** 整个界面不放一个字：只有图标、进度条和画面本身 */
export default function App() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const whiteRef = useRef<HTMLDivElement>(null);
  const blackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timeRef = useRef(0);
  const phaseRef = useRef<Phase>('loading');
  const [phase, setPhaseState] = useState<Phase>('loading');
  const [uiOn, setUiOn] = useState(true);
  const hideTimer = useRef<number>(0);

  const setPhase = useCallback((p: Phase) => { phaseRef.current = p; setPhaseState(p); }, []);

  const draw = useCallback((T: number) => {
    const eng = engineRef.current; if (!eng) return;
    const out = eng.frame(T);
    if (whiteRef.current) whiteRef.current.style.opacity = String(Math.min(1, out.white ?? 0));
    if (blackRef.current) blackRef.current.style.opacity = String(Math.min(1, out.black ?? 0));
    if (fillRef.current) fillRef.current.style.transform = `scaleX(${Math.min(1, T / DURATION)})`;
  }, []);

  useEffect(() => {
    let dead = false, raf = 0, base = 0, baseAt = 0, q = 1, last = 0, ema = 16, frames = 0;
    const canvas = canvasRef.current!, stage = stageRef.current!;
    const audio = new Audio(songUrl); audio.preload = 'auto'; audioRef.current = audio;
    audio.addEventListener('ended', () => { timeRef.current = DURATION; setPhase('ended'); setUiOn(true); });

    const fit = () => {
      const eng = engineRef.current; if (!eng) return;
      const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5, 1200 / h) * q;
      eng.resize(w, h, Math.max(0.4, dpr));
      draw(timeRef.current);
    };
    const ro = new ResizeObserver(fit); ro.observe(stage);

    loadAtlas(atlasUrl).then((atlas) => {
      if (dead) return;
      const eng = new Engine(canvas, atlas, [...SCENES_A, ...SCENES_B]);
      engineRef.current = eng;
      const w = stage.clientWidth || 1280, h = stage.clientHeight || 720;
      eng.resize(w, h, Math.max(0.5, Math.min(window.devicePixelRatio || 1, 1.5, 1200 / h)));
      eng.warm(); draw(0);
      setPhase('ready');
      window.__mv = { ready: true, seek: (t: number) => { audio.pause(); timeRef.current = t; if (phaseRef.current === 'playing') setPhase('paused'); draw(t); } };
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (phaseRef.current !== 'playing') { last = 0; return; }
        // 机器带不动就自动降一档分辨率，保住流畅
        if (last) { ema += (Math.min(200, now - last) - ema) * 0.08; frames++; if (frames > 45 && ema > 40 && q > 0.45) { q *= 0.75; frames = 0; ema = 24; fit(); } }
        last = now;
        // 音频时钟更新得不够细，用本地时钟补间，漂了再对齐
        const ct = audio.currentTime; let est = base + (now - baseAt) / 1000;
        if (Math.abs(est - ct) > 0.09 || est < ct - 0.02) { base = ct; baseAt = now; est = ct; }
        timeRef.current = Math.min(DURATION, est);
        draw(timeRef.current);
      };
      raf = requestAnimationFrame(loop);
    }).catch(() => setPhase('error'));

    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); audio.pause(); engineRef.current?.renderer.dispose(); engineRef.current = null; delete window.__mv; };
  }, [draw, setPhase]);

  const poke = useCallback(() => {
    setUiOn(true); window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => { if (phaseRef.current === 'playing') setUiOn(false); }, 2200);
  }, []);

  const play = useCallback(() => {
    const a = audioRef.current; if (!a || !engineRef.current) return;
    if (phaseRef.current === 'ended' || timeRef.current >= DURATION - 0.05) { a.currentTime = 0; timeRef.current = 0; }
    a.play().then(() => { setPhase('playing'); poke(); }).catch(() => setPhase('paused'));
  }, [poke, setPhase]);
  const pause = useCallback(() => { audioRef.current?.pause(); setPhase('paused'); setUiOn(true); }, [setPhase]);
  const toggle = useCallback(() => { if (phaseRef.current === 'playing') pause(); else if (phaseRef.current !== 'loading' && phaseRef.current !== 'error') play(); }, [pause, play]);
  const seekTo = useCallback((t: number) => {
    const a = audioRef.current; if (!a) return;
    const T = Math.max(0, Math.min(DURATION - 0.05, t));
    a.currentTime = T; timeRef.current = T; draw(T);
    if (phaseRef.current === 'ended') setPhase('paused');
  }, [draw, setPhase]);
  const restart = useCallback(() => { seekTo(0); play(); }, [play, seekTo]);
  const fullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.().catch(() => undefined);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space') { e.preventDefault(); toggle(); }
      else if (e.code === 'ArrowRight') seekTo(timeRef.current + 5);
      else if (e.code === 'ArrowLeft') seekTo(timeRef.current - 5);
      else if (e.code === 'KeyF') fullscreen();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen, seekTo, toggle]);

  const onBar = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = barRef.current!.getBoundingClientRect();
    seekTo(((e.clientX - r.left) / r.width) * DURATION);
  };

  const big = phase !== 'playing';
  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-[#0d0b14]" onPointerMove={poke} style={{ cursor: uiOn ? 'default' : 'none' }}>
      <div ref={stageRef} className="relative overflow-hidden bg-black shadow-[0_0_80px_rgba(255,190,140,0.12)]" style={{ width: 'min(100vw, 177.78vh)', height: 'min(100vh, 56.25vw)' }}>
        <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" onClick={toggle} />
        {/* 暗角、闪白、压黑 */}
        <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 58%, rgba(40,16,30,0.34) 100%)' }} />
        <div ref={whiteRef} className="pointer-events-none absolute inset-0 bg-[#fff8ec]" style={{ opacity: 0 }} />
        <div ref={blackRef} className="pointer-events-none absolute inset-0 bg-[#07060d]" style={{ opacity: 0 }} />

        {/* 中央大按钮：加载 / 播放 / 重播 */}
        <div data-ui className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${big ? 'opacity-100' : 'pointer-events-none opacity-0'}`} style={{ background: big ? 'radial-gradient(circle at center, rgba(20,12,28,0.32), rgba(20,12,28,0.05) 60%)' : 'none' }} onClick={toggle}>
          {phase === 'loading' && <div className="h-14 w-14 animate-spin rounded-full border-4 border-white/25 border-t-[#ffd9a0]" aria-label="loading" />}
          {phase === 'error' && <div className="h-14 w-14 rounded-full border-4 border-[#ff8fab]" aria-label="error" />}
          {(phase === 'ready' || phase === 'paused' || phase === 'ended') && (
            <button type="button" aria-label={phase === 'ended' ? 'replay' : 'play'} onClick={(e) => { e.stopPropagation(); if (phase === 'ended') restart(); else play(); }}
              className="group relative flex h-24 w-24 items-center justify-center rounded-full bg-white/90 shadow-[0_10px_40px_rgba(255,170,120,0.55)] outline-none transition-transform duration-200 hover:scale-110 active:scale-95">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#ffd9a0]/50" />
              {phase === 'ended' ? (
                <svg viewBox="0 0 24 24" className="relative h-10 w-10" fill="none" stroke="#ff8a5c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9" /><path d="M4 4v4.6h4.6" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" className="relative ml-1 h-10 w-10" fill="#ff8a5c"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
              )}
            </button>
          )}
        </div>

        {/* 底部控制条：只有图标 */}
        <div data-ui className={`absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/55 to-transparent px-4 pb-3 pt-8 transition-opacity duration-300 ${uiOn && phase !== 'loading' ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
          <button type="button" aria-label="toggle" onClick={toggle} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30">
            {phase === 'playing' ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.2" /><rect x="14" y="4" width="5" height="16" rx="1.2" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
            )}
          </button>
          <div ref={barRef} onPointerDown={onBar} className="group relative h-5 flex-1 cursor-pointer">
            <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/25 transition-all group-hover:h-2.5">
              <div ref={fillRef} className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#8fd3ff] via-[#ffd9a0] to-[#ff9a6c]" style={{ transform: 'scaleX(0)' }} />
            </div>
          </div>
          <button type="button" aria-label="restart" onClick={restart} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9" /><path d="M4 4v4.6h4.6" /></svg>
          </button>
          <button type="button" aria-label="fullscreen" onClick={fullscreen} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
