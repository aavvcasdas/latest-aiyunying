import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MVWorld } from './mv/world';
import { BENYU_SPEC, BENYU_URL, GENERATED_POSES, SpriteActor, WhaleActor } from './mv/whale';
import { audio } from './mv/audio';
import { Compositor } from './mv/compositor';
import { loadMvFonts } from './mv/fonts';
import { LINES, SONG_DURATION } from './mv/timeline';
import { NOTE_TEXT } from './mv/events';
import { DISSOLVE_COUNT, SHOTS, TOTAL_BEATS, direct, shotIndex, shotInfos, transitionAt, type DirectorCtx } from './mv/shots';
import { MvRecorder, pickMime, downloadBlob } from './mv/recorder';
import { buildAssetsZip } from './mv/bundle';
import wavUrl from './assets/nianlun.wav';

declare global {
  interface Window {
    __mv?: {
      ready: boolean;
      shotCount: number;
      renderAt: (t: number) => void;
      size: (w: number, h: number) => void;
      selfTest: () => unknown;
    };
  }
}

type Phase = 'boot' | 'ready' | 'playing' | 'ended';
const RES = { '720p': [1280, 720], '1080p': [1920, 1080] } as const;
type ResKey = keyof typeof RES;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const fmt = (t: number) => {
  const s = Math.max(0, Math.min(SONG_DURATION, t));
  const m = Math.floor(s / 60);
  const r = s - m * 60;
  return `${m}:${r < 10 ? '0' : ''}${r.toFixed(1)}`;
};

interface Engine { world: MVWorld; whale: WhaleActor; benyu: SpriteActor; comp: Compositor; gl: HTMLCanvasElement; ctx: DirectorCtx }

export default function App() {
  const viewRef = useRef<HTMLCanvasElement>(null);
  const eng = useRef<Engine | null>(null);
  const dirty = useRef(true);
  const barRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const shotRef = useRef(-1);
  const beatRef = useRef(-1);
  const lineRef = useRef(-2);
  const recRef = useRef<MvRecorder | null>(null);
  const cancelRef = useRef(false);

  const [phase, setPhase] = useState<Phase>('boot');
  const [boot, setBoot] = useState({ p: 0, msg: '载入本鲸刚体骨架与姿态…' });
  const [playing, setPlaying] = useState(false);
  const [shot, setShot] = useState(0);
  const [beat, setBeat] = useState(0);
  const [line, setLine] = useState(-1);
  const [music, setMusic] = useState(0.9);
  const [sfx, setSfx] = useState(0.8);
  const [res, setRes] = useState<ResKey>('1080p');
  const [exporting, setExporting] = useState(false);
  const [expP, setExpP] = useState(0);
  const [packing, setPacking] = useState(false);
  const [packMsg, setPackMsg] = useState('');
  const [includeAudioInZip, setIncludeAudioInZip] = useState(true);
  const [toast, setToast] = useState('');
  const infos = useMemo(() => shotInfos(), []);
  const mime = useMemo(() => pickMime(), []);

  const renderAt = useCallback((T: number) => {
    const e = eng.current;
    if (!e) return;
    const tr = transitionAt(T);
    if (tr && tr.k < 0.999) {
      direct(T, e.ctx, tr.a); e.world.render(); e.comp.base(e.gl, 1);
      direct(T, e.ctx, tr.b); e.world.render(); e.comp.base(e.gl, tr.k);
    } else {
      direct(T, e.ctx); e.world.render(); e.comp.base(e.gl, 1);
    }
    e.comp.overlay(T);
  }, []);

  const syncUi = useCallback((T: number) => {
    const k = (T / SONG_DURATION) * 100;
    if (barRef.current) barRef.current.style.width = `${k}%`;
    if (headRef.current) headRef.current.style.left = `${k}%`;
    if (timeRef.current) timeRef.current.textContent = fmt(T);
    const si = shotIndex(T);
    if (si !== shotRef.current) { shotRef.current = si; setShot(si); }
    let bi = 0;
    SHOTS[si].beats.forEach((b, i) => { if (T >= b.t - 0.02) bi = i; });
    const bk = si * 100 + bi;
    if (bk !== beatRef.current) { beatRef.current = bk; setBeat(bi); }
    const li = LINES.findIndex((L) => T >= L.t - 0.25 && T < L.end);
    if (li !== lineRef.current) { lineRef.current = li; setLine(li); }
  }, []);

  useEffect(() => {
    let alive = true;
    const gl = document.createElement('canvas');
    gl.width = 1280; gl.height = 720;
    const world = new MVWorld(gl, 1280, 720);
    const whale = new WhaleActor();
    const benyu = new SpriteActor(BENYU_URL, BENYU_SPEC.H, BENYU_SPEC.foot);
    world.scene.add(whale.root, benyu.root);
    const comp = new Compositor(viewRef.current!, 1280, 720);
    const ctx: DirectorCtx = { world, whale, benyu, vocal: (t) => audio.vocal(t) };
    eng.current = { world, whale, benyu, comp, gl, ctx };
    (async () => {
      try {
        await Promise.all([
          loadMvFonts(),
          benyu.load(),
          whale.load((p) => { if (alive) setBoot({ p: p * 0.38, msg: '载入本鲸骨架、4 套姿态与笨鱼…' }); }),
        ]);
        world.setNoteText(NOTE_TEXT);
        await audio.init(wavUrl, (p, msg) => { if (alive) setBoot({ p: 0.38 + p * 0.62, msg }); });
      } catch (err) {
        if (alive) setBoot({ p: 0, msg: '载入失败：' + String(err) });
        return;
      }
      if (!alive) return;
      audio.onEnded = () => { setPlaying(false); setPhase('ended'); };
      renderAt(1.4);
      syncUi(0);
      setPhase('ready');
      window.__mv = {
        ready: true,
        shotCount: SHOTS.length,
        renderAt: (t: number) => renderAt(t),
        size: (w: number, h: number) => { world.resize(w, h); comp.resize(w, h); },
        selfTest: () => audio.selfTest(),
      };
    })();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!audio.playing && !dirty.current) return;
      dirty.current = false;
      const T = audio.getT();
      renderAt(T);
      audio.schedule(T);
      syncUi(T);
    };
    raf = requestAnimationFrame(loop);
    return () => { alive = false; cancelAnimationFrame(raf); world.dispose(); };
  }, [renderAt, syncUi]);

  useEffect(() => { audio.setMusic(music); }, [music]);
  useEffect(() => { audio.setSfx(sfx); }, [sfx]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  const play = useCallback(async () => {
    if (phase === 'boot' || exporting) return;
    if (audio.playing) { audio.pause(); setPlaying(false); setPhase('ready'); dirty.current = true; return; }
    const from = audio.getT() >= SONG_DURATION - 0.1 ? 0 : audio.getT();
    await audio.play(from);
    setPlaying(true); setPhase('playing');
  }, [phase, exporting]);

  const seekTo = useCallback((t: number) => {
    if (exporting) return;
    audio.seek(Math.max(0, Math.min(SONG_DURATION - 0.05, t)));
    dirty.current = true;
    if (!audio.playing && phase === 'ended') setPhase('ready');
  }, [exporting, phase]);

  const restart = useCallback(async () => {
    if (exporting || phase === 'boot') return;
    await audio.play(0);
    setPlaying(true); setPhase('playing');
  }, [exporting, phase]);

  const onBar = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const go = (x: number) => seekTo(((x - rect.left) / rect.width) * SONG_DURATION);
    go(e.clientX);
    const mv = (ev: PointerEvent) => go(ev.clientX);
    const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', mv);
    window.addEventListener('pointerup', up);
  }, [seekTo]);

  const doExport = useCallback(async () => {
    const e = eng.current;
    if (!e || exporting || phase === 'boot') return;
    const pick = pickMime();
    if (!pick) { setToast('当前浏览器不支持 MediaRecorder 录制，请使用 Chrome / Edge / Safari'); return; }
    const [W, H] = RES[res];
    cancelRef.current = false;
    setExporting(true); setExpP(0);
    audio.pause();
    e.world.resize(W, H); e.comp.resize(W, H);
    audio.seek(0);
    renderAt(0);
    await sleep(300);
    const rec = new MvRecorder();
    recRef.current = rec;
    try {
      if (!rec.start(e.comp.canvas, audio.getStream(), 30)) throw new Error('录制启动失败');
      await audio.play(0);
      setPlaying(true); setPhase('playing');
      await new Promise<void>((resolve) => {
        const tick = () => {
          if (cancelRef.current) { resolve(); return; }
          const T = audio.getT();
          setExpP(T / SONG_DURATION);
          if (!audio.playing || T >= audio.duration - 0.03) { resolve(); return; }
          setTimeout(tick, 150);
        };
        tick();
      });
      if (cancelRef.current) {
        rec.cancel();
        setToast('已取消导出');
      } else {
        await sleep(450);
        const { blob } = await rec.stop();
        downloadBlob(blob, `new年轮_v3_无黑边_${res}.${pick.ext}`);
        setToast(`已导出 ${pick.ext.toUpperCase()}（${res}，${(blob.size / 1048576).toFixed(1)} MB）${pick.isMp4 ? '' : '：此浏览器不支持 MP4 编码，已改用 WebM'}`);
      }
    } catch (err) {
      rec.cancel();
      setToast('导出失败：' + String(err));
    } finally {
      recRef.current = null;
      audio.pause();
      setPlaying(false);
      setExporting(false);
      setPhase('ready');
      e.world.resize(1280, 720); e.comp.resize(1280, 720);
      dirty.current = true;
    }
  }, [exporting, phase, res, renderAt]);

  const doPackAssets = useCallback(async () => {
    const e = eng.current;
    if (!e || packing || phase === 'boot') return;
    setPacking(true);
    setPackMsg('准备素材清单…');
    try {
      const { blob, fileCount } = await buildAssetsZip(e.world.getProceduralTextures(), {
        includeAudio: includeAudioInZip,
        onProgress: (_, msg) => setPackMsg(msg),
      });
      const suffix = includeAudioInZip ? '完整迁移包(含WAV)' : '素材配置包';
      downloadBlob(blob, `年轮_本鲸MV_v3_${suffix}.zip`);
      setToast(`已打包 ${fileCount} 个文件（${(blob.size / 1048576).toFixed(1)} MB）`);
    } catch (err) {
      setToast('打包失败：' + String(err));
    } finally {
      setPacking(false);
      setPackMsg('');
    }
  }, [packing, phase, includeAudioInZip]);

  const cur = infos[shot];

  return (
    <div className="min-h-screen bg-[radial-gradient(1100px_620px_at_50%_-8%,#2b2442,#120f1c_62%,#0a0911)] text-white/90">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6">
        <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-serif text-3xl tracking-[0.4em] text-amber-50">年轮</h1>
            <p className="mt-1.5 text-xs leading-5 text-white/50">
              主演 · 本鲸（分支 <code className="text-amber-200/80">rigid/whale</code> 刚体骨架 + 背影 / 抱膝 / 仰望 / 漫步）｜ 客串 · 笨鱼（分支原作，仅「我的笨」一段）
              <br />曲 · 分支《年轮.WAV》 ｜ 机位以首版为底重构：少切换、多运镜，时间流逝处用叠化 ｜ 画面 · 字幕 · 音效同一时间轴
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] text-white/45">
            <span className="rounded-full border border-white/10 px-2.5 py-1">{SHOTS.length} 镜 · {TOTAL_BEATS} 拍</span>
            <span className="rounded-full border border-white/10 px-2.5 py-1">硬切 {SHOTS.length - 1 - DISSOLVE_COUNT} · 叠化 {DISSOLVE_COUNT}</span>
            <span className="rounded-full border border-white/10 px-2.5 py-1">{mime?.isMp4 ? 'MP4 (H.264) 导出' : 'WebM 导出'}</span>
          </div>
        </header>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]" style={{ aspectRatio: '16 / 9' }}>
          <canvas ref={viewRef} className="block h-full w-full" />
          {phase === 'boot' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0c0a14]">
              <div className="font-serif text-2xl tracking-[0.5em] text-amber-50/90">年轮</div>
              <div className="h-1 w-64 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-200 to-rose-300 transition-all duration-300" style={{ width: `${boot.p * 100}%` }} />
              </div>
              <div className="px-6 text-center text-xs text-white/50">{boot.msg}</div>
            </div>
          )}
          {phase === 'ready' && !exporting && !playing && (
            <button onClick={play} className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/25 transition hover:bg-black/15">
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-amber-100/50 bg-amber-50/10 backdrop-blur-sm transition group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="h-8 w-8 translate-x-0.5 fill-amber-50"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span className="rounded-full bg-black/40 px-4 py-1.5 text-xs tracking-wider text-white/75">点击播放 · 建议戴耳机</span>
            </button>
          )}
          {phase === 'ended' && !exporting && (
            <div className="absolute inset-0 flex items-end justify-center pb-[12%]">
              <button onClick={restart} className="rounded-full border border-amber-100/40 bg-black/50 px-6 py-2 text-sm tracking-widest text-amber-50 backdrop-blur hover:bg-black/70">再看一遍</button>
            </div>
          )}
          {exporting && (
            <div className="absolute inset-x-0 top-0 flex items-center gap-3 bg-black/70 px-4 py-2 backdrop-blur-sm">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-400" />
              <span className="text-xs text-white/85">正在实时录制 {res}（请保持此标签页在前台）</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full bg-gradient-to-r from-rose-300 to-amber-200" style={{ width: `${expP * 100}%` }} />
              </div>
              <span className="w-10 text-right text-[11px] tabular-nums text-white/70">{Math.round(expP * 100)}%</span>
              <button onClick={() => { cancelRef.current = true; }} className="rounded border border-white/25 px-2 py-0.5 text-[11px] text-white/80 hover:bg-white/10">取消</button>
            </div>
          )}
        </div>

        <div className="mt-3 select-none">
          <div className="relative h-6 cursor-pointer" onPointerDown={onBar}>
            <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/10">
              <div ref={barRef} className="h-full rounded-full bg-gradient-to-r from-amber-200/80 to-rose-300/80" style={{ width: '0%' }} />
            </div>
            {SHOTS.map((s, i) => (
              <div
                key={i}
                title={`${s.id} ${s.name}`}
                className={'absolute top-1/2 -translate-y-1/2 ' + (s.tin ? 'h-3 w-1.5 rounded-sm bg-gradient-to-r from-transparent to-amber-100/40' : 'h-3 w-px bg-white/30')}
                style={{ left: `${(s.t0 / SONG_DURATION) * 100}%` }}
              />
            ))}
            <div ref={headRef} className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-50 bg-rose-400 shadow" style={{ left: '0%' }} />
          </div>
          <div className="mt-0.5 flex justify-between text-[11px] tabular-nums text-white/45">
            <span ref={timeRef}>0:00.0</span>
            <span>{fmt(SONG_DURATION)}</span>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <button onClick={play} disabled={phase === 'boot' || exporting} className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50/15 text-amber-50 transition hover:bg-amber-50/25 disabled:opacity-40">
            {playing
              ? <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
              : <svg viewBox="0 0 24 24" className="h-5 w-5 translate-x-0.5 fill-current"><path d="M8 5v14l11-7z" /></svg>}
          </button>
          <button onClick={restart} disabled={phase === 'boot' || exporting} className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10 disabled:opacity-40">从头播放</button>
          <div className="h-6 w-px bg-white/10" />
          <label className="flex items-center gap-2 text-[11px] text-white/55">音乐
            <input type="range" min={0} max={1} step={0.01} value={music} onChange={(e) => setMusic(Number(e.target.value))} className="w-20 accent-amber-200" />
          </label>
          <label className="flex items-center gap-2 text-[11px] text-white/55">音效
            <input type="range" min={0} max={1.2} step={0.01} value={sfx} onChange={(e) => setSfx(Number(e.target.value))} className="w-20 accent-rose-300" />
          </label>
          <div className="flex-1" />
          <button
            onClick={doPackAssets}
            disabled={phase === 'boot' || packing}
            className="flex items-center gap-1.5 rounded-lg border border-amber-200/40 bg-amber-200/10 px-3 py-2 text-xs text-amber-100 transition hover:bg-amber-200/20 disabled:opacity-40"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M20 6h-8l-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-5 9-3 3-3-3h2v-4h2v4h2z" /></svg>
            {packing ? (packMsg || '打包中…') : '打包全部素材 (.zip)'}
          </button>
          <select value={res} disabled={exporting} onChange={(e) => setRes(e.target.value as ResKey)} className="rounded-lg border border-white/15 bg-[#1a1626] px-2 py-1.5 text-xs text-white/80">
            <option value="1080p">1920×1080</option>
            <option value="720p">1280×720</option>
          </select>
          <button onClick={doExport} disabled={phase === 'boot' || exporting} className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-300 to-amber-200 px-4 py-2 text-xs font-semibold tracking-wider text-[#2a1a22] transition hover:brightness-110 disabled:opacity-40">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M12 3v10.6l3.3-3.3 1.4 1.4-5.7 5.7-5.7-5.7 1.4-1.4L10 13.6V3h2zm-7 15h14v2H5v-2z" /></svg>
            下载无黑边 {mime?.isMp4 ? 'MP4' : 'WebM'}
          </button>
        </div>

        <p className="mt-3 text-xs leading-6 text-amber-100/70">
          无黑边版 · 完整 16:9 画面，不裁切、不拉伸。选择分辨率后点击“下载无黑边”，浏览器会从头录制约 79 秒并下载视频。
          录制时请保持本页在前台，不要切换标签、锁屏或关闭页面。若不支持 MP4，按钮会显示 WebM；可先选 720p 减轻设备负担。
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-[1.15fr_1fr]">
          <section className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between text-[11px] tracking-widest text-white/40">
              <span>当前分镜 {String(shot + 1).padStart(2, '0')} / {SHOTS.length}</span>
              {cur && <span className={cur.tin === '硬切' ? '' : 'text-amber-200/70'}>入场 · {cur.tin}</span>}
            </div>
            {cur && (
              <>
                <div className="mt-1 font-serif text-lg text-amber-50">{cur.name}</div>
                <div className="mt-1 text-xs text-white/45">{fmt(cur.t0)} – {fmt(cur.t1)} ｜ 「{cur.lyric}」 ｜ {cur.pose}</div>
                <p className="mt-2 text-[13px] leading-6 text-white/70">{cur.note}</p>
                <ol className="mt-3 space-y-1 border-l border-white/10 pl-3">
                  {cur.beats.map((b, i) => (
                    <li key={i} className={'text-[12px] leading-5 transition ' + (i === beat ? 'text-amber-100' : i < beat ? 'text-white/45' : 'text-white/30')}>
                      <span className="mr-2 inline-block w-9 tabular-nums text-[10px] text-white/30">{fmt(b.t)}</span>{b.text}
                    </li>
                  ))}
                </ol>
              </>
            )}
          </section>
          <section className="max-h-80 overflow-y-auto rounded-xl border border-white/10 bg-white/[0.03] p-3">
            {LINES.map((L, i) => (
              <button key={i} onClick={() => seekTo(L.t)} className={'block w-full rounded px-2 py-1 text-left font-serif text-sm transition ' + (i === line ? 'bg-amber-50/10 text-amber-100' : 'text-white/45 hover:text-white/75')}>
                <span className="mr-2 inline-block w-10 text-[10px] tabular-nums text-white/30">{fmt(L.t)}</span>{L.text}
              </button>
            ))}
          </section>
        </div>

        <section className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-sm tracking-[0.28em] text-amber-100/90">迁移素材打包清单</h2>
              <p className="mt-1 text-xs text-white/50">
                刚体骨架 15 部件 + <code className="text-amber-200/80">bind.json</code>、4 套生成姿态、笨鱼原作与设定摘要、程序化贴图（年轮 / 树皮 / 纸页 / 云 / 纸条 / 唇印光圈）、中文字体子集、生图提示词、{SHOTS.length} 镜分镜脚本（Markdown + JSON）与卡点事件表。
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex cursor-pointer items-center gap-1.5 text-xs text-white/65">
                <input type="checkbox" checked={includeAudioInZip} onChange={(e) => setIncludeAudioInZip(e.target.checked)} className="accent-amber-200" />
                含原曲 nianlun.wav (14MB)
              </label>
              <button onClick={doPackAssets} disabled={phase === 'boot' || packing} className="rounded-lg bg-amber-100/15 px-3.5 py-1.5 text-xs text-amber-50 transition hover:bg-amber-100/25 disabled:opacity-40">
                {packing ? (packMsg || '打包中…') : '立即下载 ZIP'}
              </button>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {GENERATED_POSES.map((p) => (
              <div key={p.id} className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-black/25 p-2">
                <img src={p.url} alt={p.title} className="h-14 w-11 shrink-0 rounded bg-white/[0.04] object-contain" />
                <div className="min-w-0">
                  <div className="truncate text-xs text-amber-50/90">{p.title}</div>
                  <div className="truncate text-[10px] text-white/40">{p.file}</div>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-2.5 rounded-lg border border-sky-200/20 bg-black/25 p-2">
              <img src={BENYU_URL} alt="笨鱼" className="h-14 w-11 shrink-0 rounded bg-white/[0.04] object-contain" />
              <div className="min-w-0">
                <div className="truncate text-xs text-sky-100/90">笨鱼 · 分支原作</div>
                <div className="truncate text-[10px] text-white/40">人物/q版/笨鱼.png</div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5">
          <h2 className="mb-2 font-serif text-sm tracking-[0.3em] text-white/60">分镜 · 节拍（{SHOTS.length} 镜 / {TOTAL_BEATS} 拍）</h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {infos.map((s) => (
              <button
                key={s.idx}
                onClick={() => seekTo(s.t0 + 0.02)}
                className={'rounded-lg border p-3 text-left transition ' + (s.idx === shot ? 'border-amber-100/45 bg-amber-50/[0.08]' : s.benyu ? 'border-sky-200/25 bg-sky-100/[0.03] hover:bg-white/[0.06]' : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.06]')}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-amber-50/90">{String(s.idx + 1).padStart(2, '0')} · {s.name}</span>
                  <span className="shrink-0 text-[10px] tabular-nums text-white/35">{fmt(s.t0)} · {s.tin}</span>
                </div>
                <div className="mt-1 font-serif text-[12px] text-rose-100/70">「{s.lyric}」</div>
                <p className="mt-1 text-[11px] leading-[18px] text-white/50">{s.note}</p>
                <ul className="mt-1.5 space-y-0.5">
                  {s.beats.map((b, i) => (
                    <li key={i} className="text-[10px] leading-4 text-white/38">
                      <span className="mr-1.5 tabular-nums text-white/25">{fmt(b.t)}</span>{b.text}
                    </li>
                  ))}
                </ul>
                <div className="mt-1.5 text-[10px] text-white/35">{s.pose}</div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/15 bg-black/85 px-5 py-2 text-xs text-white/90 backdrop-blur">{toast}</div>
      )}
    </div>
  );
}
