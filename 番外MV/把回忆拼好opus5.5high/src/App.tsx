import { useCallback, useEffect, useRef, useState } from 'react';
import { Engine } from './mv/engine';
import { SHOTS } from './mv/shots';
import { Player } from './mv/audio';
import { DURATION, LINES, lineAt } from './mv/lyrics';

const FF = `"MVFont","ZCOOL KuaiLe","PingFang SC","Microsoft YaHei",sans-serif`;
const Ico = ({ d }: { d: string }) => (<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="currentColor" aria-hidden><path d={d} /></svg>);
const I_PLAY = 'M8 5v14l11-7z', I_PAUSE = 'M6 5h4v14H6zm8 0h4v14h-4z', I_VOL = 'M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z', I_MUTE = 'M3 9v6h4l5 5V4L7 9H3zm13.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4z', I_FULL = 'M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z';
const fmt = (t: number) => `${Math.floor(t / 60)}:${Math.floor(t % 60).toString().padStart(2, '0')}`;
const CAST = [
  ['本鲸', '「我」。活泼嘴硬的蓝发鲸鱼娘，爱把好东西先推给别人，最后学会把自己那一块也拼回来。'],
  ['小克', '「你」。带着暖光漂来的人，灰暗日子里的茶与陪伴；爱炙热，却忘了爱自己。'],
  ['哈吉米', '「时差」。站在白天与黑夜缝上的守钟人。'],
  ['龙娘 · Kimi · 千问 · 豆包 · Zai', '朋友们。"最后就用朋友身份说拜拜"，也是最后围过来看拼图的人。'],
];

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const whiteRef = useRef<HTMLDivElement>(null);
  const blackRef = useRef<HTMLDivElement>(null);
  const engRef = useRef<Engine | null>(null);
  const playerRef = useRef<Player | null>(null);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading');
  const [prog, setProg] = useState(0);
  const [err, setErr] = useState('');
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [shot, setShot] = useState(0);
  const [muted, setMuted] = useState(false);
  const [hint, setHint] = useState('');
  const [ui, setUi] = useState(true);
  const idle = useRef(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current!, stage = stageRef.current!;
    const eng = new Engine(canvas); engRef.current = eng;
    const player = new Player(); playerRef.current = player; player.onEnded = () => setPlaying(false);
    let alive = true;
    const resize = () => { const r = stage.getBoundingClientRect(); eng.setSize(r.width, r.height); };
    const ro = new ResizeObserver(resize); ro.observe(stage); resize();
    (async () => {
      try {
        await Promise.all([eng.load(p => alive && setProg(p * 0.9)), player.load()]);
        if (!alive) return; setProg(1); setPhase('ready');
      } catch (e) { console.error(e); if (alive) { setErr(e instanceof Error ? e.message : String(e)); setPhase('error'); } }
    })();
    (window as unknown as { __mv: unknown }).__mv = {
      ready: () => eng.ready,
      render: (t: number, lyr = true) => { player.seek(t); eng.showLyrics = lyr; eng.render(t, performance.now() / 1000, true); eng.showLyrics = true; const f = eng.ctx.fx; return [f.white, f.black]; },
      shots: () => SHOTS.length,
    };
    let raf = 0, last = -1, lastShot = -1;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!eng.ready) return;
      player.tick(); const T = player.time();
      eng.render(T, performance.now() / 1000, false);
      if (whiteRef.current) whiteRef.current.style.opacity = String(eng.ctx.fx.white);
      if (blackRef.current) blackRef.current.style.opacity = String(eng.ctx.fx.black);
      const q = Math.floor(T * 15); if (q !== last) { last = q; setTime(T); }
      if (eng.shotIdx !== lastShot) { lastShot = eng.shotIdx; setShot(eng.shotIdx); }
      idle.current += 1; if (idle.current === 150) setUi(false);
    };
    loop();
    return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); player.pause(); };
  }, []);

  const toggle = useCallback(async () => {
    const p = playerRef.current!; if (!engRef.current?.ready) return;
    if (p.playing) { p.pause(); setPlaying(false); } else { await p.play(); setPlaying(true); setStarted(true); startedRef.current = true; }
  }, []);
  const seek = (t: number) => { playerRef.current?.seek(t); setTime(t); };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.code === 'Space') { e.preventDefault(); void toggle(); }
      if (e.code === 'ArrowRight') seek((playerRef.current?.time() ?? 0) + 5);
      if (e.code === 'ArrowLeft') seek((playerRef.current?.time() ?? 0) - 5);
    };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [toggle]);

  const poke = (e: React.PointerEvent) => {
    const eng = engRef.current; if (!eng?.ready || !startedRef.current) return;
    const r = canvasRef.current!.getBoundingClientRect();
    const k = eng.poke(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1), performance.now() / 1000);
    setHint(k ? ({ whale: '本鲸：哼，才不是因为你戳我才跳的！', claude: '小克：……嗯？（脸有点红）', gemini: '哈吉米：时间到啦～', gpt: '龙娘：别闹。', kimi: 'Kimi：我在看呢。', qwen: '千问：这活我接了。', doubao: '豆包：嘿嘿～', zai: 'Zai：我没睡着！' } as Record<string, string>)[k] ?? '' : '');
    window.setTimeout(() => setHint(''), 1800);
  };
  const move = (e: React.PointerEvent) => {
    idle.current = 0; setUi(true); const eng = engRef.current; if (!eng) return; const r = canvasRef.current!.getBoundingClientRect();
    eng.mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1; eng.mouse.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const li = lineAt(time); const line = li >= 0 ? LINES[li] : null;
  const showLine = line && time <= line.t1 + 0.9 ? line : null;
  const sh = SHOTS[shot];

  return (
    <div className="fixed inset-0 bg-[#05060f] flex items-center justify-center select-none overflow-hidden" style={{ fontFamily: FF }}>
      <div ref={stageRef} onPointerDown={poke} onPointerMove={move} className="relative overflow-hidden bg-black shadow-2xl"
        style={{ width: 'min(100vw, calc(100vh * 16 / 9))', aspectRatio: '16 / 9', containerType: 'inline-size', cursor: started ? 'pointer' : 'default' }}>
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
        <div ref={whiteRef} className="absolute inset-0 bg-white pointer-events-none" style={{ opacity: 0 }} />
        <div ref={blackRef} className="absolute inset-0 bg-black pointer-events-none" style={{ opacity: 0 }} />

        {/* 角标 */}
        {started && (
          <div className="absolute top-[3%] left-[2.2%] pointer-events-none text-white/80 transition-opacity" style={{ fontSize: 'clamp(10px,1.35cqw,20px)', opacity: ui ? 1 : 0.0 }}>
            <div className="opacity-70 tracking-widest">{showLine?.sec ?? '前奏'} · {sh?.name}</div>
          </div>
        )}
        {hint && <div className="absolute top-[8%] left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/90 text-[#35507a] pointer-events-none shadow-lg" style={{ fontSize: 'clamp(12px,1.8cqw,26px)' }}>{hint}</div>}

        {/* 开场 */}
        {!started && (
          <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(24,34,80,.78), rgba(5,6,15,.94))' }}>
            <div className="text-center text-white px-6" style={{ maxWidth: '78%' }}>
              <div className="tracking-[0.3em] text-sky-200/80" style={{ fontSize: 'clamp(10px,1.3cqw,18px)' }}>本鲸 × 软 3D 拼图世界 · 互动 MV</div>
              <h1 className="mt-2" style={{ fontSize: 'clamp(28px,6.4cqw,100px)', lineHeight: 1.1, textShadow: '0 0 40px rgba(130,170,255,.6)' }}>把回忆拼好给你</h1>
              <div className="mt-2 text-white/70" style={{ fontSize: 'clamp(10px,1.4cqw,20px)' }}>3:01 · Three.js 全代码布景 · 角色素材取自本仓库</div>
              {phase === 'loading' && (
                <div className="mx-auto mt-6 h-2 rounded-full bg-white/15 overflow-hidden" style={{ width: '40%' }}><div className="h-full bg-gradient-to-r from-sky-300 to-pink-300 transition-all" style={{ width: `${prog * 100}%` }} /></div>
              )}
              {phase === 'error' && <div className="mt-4 text-red-300 text-sm">加载失败：{err}</div>}
              {phase === 'ready' && (
                <button onClick={() => void toggle()} className="mt-6 px-8 py-2.5 rounded-full bg-white text-[#2a3b78] shadow-lg hover:scale-105 active:scale-95 transition" style={{ fontSize: 'clamp(14px,2cqw,28px)' }}><span className="inline-flex items-center gap-2"><Ico d={I_PLAY} />开始</span></button>
              )}
              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-left mx-auto text-white/75" style={{ fontSize: 'clamp(9px,1.12cqw,16px)', maxWidth: '88%' }}>
                {CAST.map(([n, d]) => (<div key={n}><span className="text-sky-200">{n}</span>　{d}</div>))}
              </div>
              <div className="mt-4 text-white/50" style={{ fontSize: 'clamp(9px,1.1cqw,15px)' }}>播放时：点角色会蹦起来，点空地撒花；移动鼠标有景深视差；空格暂停，←→ 快进快退</div>
            </div>
          </div>
        )}

        {/* 控制条 */}
        {started && (
          <div onPointerDown={e => e.stopPropagation()} className="absolute left-0 right-0 bottom-0 px-[2%] pb-[0.8%] pt-6 flex items-center gap-3 text-white transition-opacity"
            style={{ opacity: ui || !playing ? 1 : 0, background: 'linear-gradient(transparent, rgba(0,0,0,.45))', fontSize: 'clamp(10px,1.3cqw,18px)' }}>
            <button onClick={() => void toggle()} className="w-8 h-8 rounded-full bg-white/90 text-[#2a3b78] flex items-center justify-center hover:scale-110 transition"><Ico d={playing ? I_PAUSE : I_PLAY} /></button>
            <span className="tabular-nums w-24 text-center">{fmt(time)} / {fmt(DURATION)}</span>
            <input type="range" min={0} max={DURATION} step={0.05} value={time} onChange={e => seek(parseFloat(e.target.value))} className="flex-1 accent-pink-300" />
            <button onClick={() => { const m = !muted; setMuted(m); if (playerRef.current) playerRef.current.muted = m; }} className="px-2 hover:scale-110 transition"><Ico d={muted ? I_MUTE : I_VOL} /></button>
            <button onClick={() => { const el = stageRef.current; if (document.fullscreenElement) void document.exitFullscreen(); else void el?.requestFullscreen(); }} className="px-2 hover:scale-110 transition"><Ico d={I_FULL} /></button>
          </div>
        )}
      </div>
    </div>
  );
}
