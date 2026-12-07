import { useCallback, useEffect, useRef, useState } from 'react';
import { World } from './mv/world';
import { Overlay } from './mv/overlay';
import { loadProjectCast } from './mv/rig';
import { SHOTS } from './mv/shots';
import { LYRICS, DURATION, CAST_INFO } from './mv/data';
import audioUrl from './assets/yuai-sifish.m4a';
import { downloadExport, exportMovie, renderStill, ExportCancelled, type ExportProgress, type ExportResult } from './mv/exporter';

type Phase = 'ready' | 'playing' | 'paused' | 'ended';
const fmt = (time: number) => `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}`;

const Icon = {
  play: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  ),
  pause: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="5" width="4.2" height="14" rx="1.4" />
      <rect x="13.8" y="5" width="4.2" height="14" rx="1.4" />
    </svg>
  ),
  replay: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12a8 8 0 1 0 2.6-5.9" />
      <path d="M4 4v4.6h4.6" />
    </svg>
  ),
  sound: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5H4Z" fill="currentColor" />
      <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />
    </svg>
  ),
  mute: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5H4Z" fill="currentColor" />
      <path d="m16 9.5 5 5M21 9.5l-5 5" />
    </svg>
  ),
  export: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v11m0 0 4.2-4.2M12 14 7.8 9.8M5 17v3h14v-3" />
    </svg>
  ),
  full: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  ),
};

export default function App() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const lyricMainRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const castDialogRef = useRef<HTMLDialogElement>(null);
  const exportDialogRef = useRef<HTMLDialogElement>(null);
  const exportingRef = useRef(false);
  const exportCancelRef = useRef<(() => void) | null>(null);
  const [exportState, setExportState] = useState<'idle' | 'running' | 'done' | 'error'>('idle');
  const [exportProgress, setExportProgress] = useState<ExportProgress>({ phase: 'preparing', ratio: 0, message: '' });
  const [exportResult, setExportResult] = useState<ExportResult | null>(null);
  const [exportError, setExportError] = useState('');
  const [exportQuality, setExportQuality] = useState<'720' | '540'>('720');
  const worldRef = useRef<World | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const state = useRef({ t: 0, playing: false, base: 0, perf: 0, silent: false, lyric: -2, shot: -1 });
  const [phase, setPhase] = useState<Phase>('ready');
  const phaseRef = useRef<Phase>('ready');
  phaseRef.current = phase;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [silent, setSilent] = useState(false);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  const [lyricIdx, setLyricIdx] = useState(-1);
  const [shotIdx, setShotIdx] = useState(0);
  const [hide, setHide] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const seek = useCallback((time: number) => {
    const s = state.current;
    s.t = Math.max(0, Math.min(DURATION, time));
    s.base = s.t;
    s.perf = performance.now();
    const audio = audioRef.current;
    if (audio && audio.readyState > 0) audio.currentTime = s.t;
    if (phaseRef.current === 'ended' && s.t < DURATION) setPhase('paused');
  }, []);

  const pause = useCallback(() => {
    state.current.playing = false;
    audioRef.current?.pause();
    setPhase('paused');
  }, []);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !worldRef.current) return;
    const s = state.current;
    if (s.t >= DURATION - 0.05) seek(0);
    audio.muted = mutedRef.current;
    try {
      if (audio.error) throw new Error('Audio decoding failed');
      await audio.play();
      s.silent = false;
      setSilent(false);
    } catch (e) {
      if (e instanceof DOMException && e.name === 'NotAllowedError') {
        setError('声音被浏览器拦住了，请允许音频播放后重试。');
        return;
      }
      s.silent = true;
      setSilent(true);
    }
    s.base = s.t;
    s.perf = performance.now();
    s.playing = true;
    phaseRef.current = 'playing';
    setPhase('playing');
  }, [seek]);

  const toggle = useCallback(() => {
    if (phaseRef.current === 'playing') pause();
    else void play();
  }, [pause, play]);

  const replay = useCallback(() => {
    seek(0);
    void play();
  }, [seek, play]);

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    if (audioRef.current) audioRef.current.muted = next;
    setMuted(next);
  }, []);

  const fullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen?.();
    else void stageRef.current?.requestFullscreen?.().catch(() => {});
  }, []);

  const wake = useCallback(() => {
    setHide(false);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (!document.activeElement?.closest('.controls')) setHide(true);
    }, 2800);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let world: World | null = null;
    let audio: HTMLAudioElement | null = null;
    let observer: ResizeObserver | null = null;
    let raf = 0;
    const overlay = new Overlay(layerRef.current!);
    const stage = stageRef.current!;
    const canvas = canvasRef.current!;
    const s = state.current;

    const audioFailed = () => {
      if (cancelled) return;
      s.silent = true;
      s.base = s.t;
      s.perf = performance.now();
      setSilent(true);
    };
    const ended = () => {
      s.t = DURATION;
      s.playing = false;
      setPhase('ended');
    };

    const initialize = async () => {
      let atlas;
      try {
        atlas = await loadProjectCast();
      } catch {
        if (!cancelled) setError('项目人物素材没能加载，请刷新后重试。');
        return;
      }
      if (cancelled) return;
      try {
        world = new World(canvas, overlay, atlas);
      } catch (e) {
        console.error(e);
        setError('3D 舞台没能启动，请检查浏览器的 WebGL 和硬件加速设置。');
        return;
      }
      worldRef.current = world;
      audio = new Audio(audioUrl);
      audio.preload = 'auto';
      audio.addEventListener('error', audioFailed);
      audio.addEventListener('ended', ended);
      audioRef.current = audio;
      let dirty = true;
      const fit = () => {
        const rect = stage.getBoundingClientRect();
        world?.resize(Math.max(2, Math.floor(rect.width)), Math.max(2, Math.floor(rect.height)));
        dirty = true;
      };
      observer = new ResizeObserver(fit);
      observer.observe(stage);
      fit();
      setLoading(false);
      const previewStart = performance.now();
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let lastPaint = -Infinity;
      let lastTime = -1;
      let lastPoster = true;

      const loop = () => {
        if (cancelled || !world || !audio) return;
        raf = requestAnimationFrame(loop);
        if (exportingRef.current) return;
        const now = performance.now();
        if (s.playing) {
          s.t = s.silent ? s.base + (now - s.perf) / 1000 : audio.currentTime;
          if (s.t >= DURATION) {
            s.t = DURATION;
            s.playing = false;
            audio.pause();
            setPhase('ended');
          }
        }
        const poster = phaseRef.current === 'ready';
        const visualTime = poster ? reducedMotion ? 1.5 : (now - previewStart) / 1000 : s.t;
        if (!dirty && lastPoster === poster && (lastTime === visualTime || now - lastPaint < 1000 / 30)) return;
        dirty = false;
        lastTime = visualTime;
        lastPoster = poster;
        lastPaint = now;
        world.frame(visualTime, poster);
        const fx = world.fx;
        stage.style.background = `linear-gradient(180deg, ${fx.skyTop}, ${fx.skyBot} 70%)`;
        canvas.style.filter = fx.blur > 0.1 ? `blur(${fx.blur.toFixed(1)}px)` : '';
        if (flashRef.current) flashRef.current.style.opacity = String(fx.flash);
        if (fadeRef.current) fadeRef.current.style.opacity = String(fx.fade);
        if (!poster && s.shot !== fx.shot) {
          s.shot = fx.shot;
          setShotIdx(fx.shot);
        }
        let lyric = -1;
        for (let i = 0; i < LYRICS.length; i++) {
          if (!poster && s.t >= LYRICS[i].s - 0.05 && s.t <= LYRICS[i].e + 0.5) lyric = i;
        }
        if (lyric !== s.lyric) {
          s.lyric = lyric;
          setLyricIdx(lyric);
        }
        if (lyric >= 0 && lyricMainRef.current) {
          const line = LYRICS[lyric];
          const progress = Math.max(0, Math.min(100, (s.t - line.s) / Math.max(0.5, line.e - line.s - 0.4) * 100));
          lyricMainRef.current.style.setProperty('--p', `${progress}%`);
        }
        const progress = s.t / DURATION * 100;
        if (fillRef.current) fillRef.current.style.width = `${progress}%`;
        if (knobRef.current) knobRef.current.style.left = `${progress}%`;
        if (rangeRef.current) rangeRef.current.value = String(s.t);
        if (timeRef.current) timeRef.current.textContent = `${fmt(s.t)} / ${fmt(DURATION)}`;
      };
      loop();
      (window as unknown as { __mv: unknown }).__mv = {
        seek,
        world,
        audio,
        pause,
        exportTest: async (seconds = 3, quality: '720' | '540' = '720') => {
          pause();
          exportingRef.current = true;
          try {
            const [width, height] = quality === '720' ? [1280, 720] : [960, 540];
            const { promise } = exportMovie(world!, audioUrl, () => {}, { duration: seconds, width, height });
            const result = await promise;
            return { name: result.name, note: result.note, mime: result.blob.type, size: result.blob.size, url: result.url };
          } finally {
            exportingRef.current = false;
            world!.endCapture();
          }
        },
        still: (t: number) => renderStill(world!, t),
      };
    };
    void initialize();
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer?.disconnect();
      if (audio) {
        audio.removeEventListener('error', audioFailed);
        audio.removeEventListener('ended', ended);
        audio.pause();
      }
      world?.dispose();
      worldRef.current = null;
      audioRef.current = null;
    };
  }, [seek, pause]);

  useEffect(() => {
    if (phase === 'playing') wake();
    else setHide(false);
    return () => { if (hideTimer.current) clearTimeout(hideTimer.current); };
  }, [phase, wake]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (castDialogRef.current?.open || exportDialogRef.current?.open) return;
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (e.code === 'Space' && target?.closest('button, a')) return;
      if (e.code === 'Space') { e.preventDefault(); toggle(); }
      else if (e.code === 'ArrowRight' && phaseRef.current !== 'ready') { e.preventDefault(); seek(state.current.t + 5); }
      else if (e.code === 'ArrowLeft' && phaseRef.current !== 'ready') { e.preventDefault(); seek(state.current.t - 5); }
      else if (e.key.toLowerCase() === 'f') fullscreen();
      else if (e.key.toLowerCase() === 'm') toggleMute();
      else return;
      wake();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggle, seek, fullscreen, toggleMute, wake]);

  const showCast = () => {
    if (phaseRef.current === 'playing') pause();
    castDialogRef.current?.showModal();
  };

  const openExport = () => {
    if (phaseRef.current === 'playing') pause();
    if (!exportDialogRef.current?.open) exportDialogRef.current?.showModal();
  };

  const startExport = async () => {
    const world = worldRef.current;
    if (!world || exportingRef.current) return;
    if (phaseRef.current === 'playing') pause();
    exportingRef.current = true;
    setExportState('running');
    setExportResult(null);
    setExportError('');
    setExportProgress({ phase: 'preparing', ratio: 0, message: '正在检查浏览器编码能力' });
    const [width, height] = exportQuality === '720' ? [1280, 720] : [960, 540];
    const handle = exportMovie(world, audioUrl, setExportProgress, { width, height });
    exportCancelRef.current = handle.cancel;
    try {
      const result = await handle.promise;
      setExportResult(result);
      setExportState('done');
      downloadExport(result);
    } catch (e) {
      if (e instanceof ExportCancelled) {
        setExportState('idle');
        setExportProgress({ phase: 'preparing', ratio: 0, message: '' });
      } else {
        console.error(e);
        setExportError(e instanceof Error ? e.message : '导出失败，请刷新后重试。');
        setExportState('error');
      }
    } finally {
      exportingRef.current = false;
      exportCancelRef.current = null;
      world.endCapture();
      world.frame(state.current.t);
    }
  };

  const cancelExport = () => {
    exportCancelRef.current?.();
    setExportProgress((p) => ({ ...p, message: '正在取消…' }));
  };

  const closeExport = () => {
    if (exportingRef.current) {
      cancelExport();
      return;
    }
    exportDialogRef.current?.close();
    setExportState('idle');
    setExportResult(null);
    setExportError('');
  };

  const line = lyricIdx >= 0 ? LYRICS[lyricIdx] : null;
  const shot = SHOTS[shotIdx];

  return (
    <div className="app">
      <div ref={stageRef} className="stage" data-phase={phase} data-hide={phase === 'playing' && hide ? '1' : '0'} onPointerMove={wake} onPointerDown={wake} onFocusCapture={wake}>
        <canvas ref={canvasRef} className="stage-canvas" aria-label="雨爱思鱼版，项目原版人物与 three.js 软 3D 舞台" onClick={() => phase !== 'ready' && toggle()} />
        <div ref={layerRef} className="mv-layer" aria-hidden="true" />
        <div ref={flashRef} className="mv-flash" />
        <div ref={fadeRef} className="mv-fade" />
        <header className="topbar">
          <div className="brand"><b>雨爱</b><i>思鱼版</i></div>
          {phase === 'ready' ? <span className="edition">特别放映 / 01</span> : (
            <div className="slate"><span className="slate-id">{shot.id}</span><span>镜头 {String(shotIdx + 1).padStart(2, '0')} / {SHOTS.length}</span></div>
          )}
        </header>

        <div className="lyric" data-on={line && phase !== 'ready' ? '1' : '0'}>
          {line && <div key={lyricIdx} className="lyric-in">
            <div className="lyric-pill"><div ref={lyricMainRef} className="lyric-main">{line.text}</div></div>
            <div className="lyric-note note-in"><b>{line.tag}</b>{line.note}</div>
          </div>}
        </div>
        {silent && phase !== 'ready' && <p className="hint" role="status">音轨暂时无法解码，正在无声播放。</p>}

        <nav className="controls" aria-label="MV 播放控制" inert={phase === 'ready' || !!error}>
          <button className="btn btn-main" onClick={phase === 'ended' ? replay : toggle} aria-label={phase === 'playing' ? '暂停' : '播放'}>{phase === 'playing' ? Icon.pause : Icon.play}</button>
          <button className="btn" onClick={replay} aria-label="从头重播">{Icon.replay}</button>
          <span ref={timeRef} className="time">0:00 / 2:11</span>
          <div className="track">
            <div className="track-segs">{SHOTS.map((s, i) => <i key={s.id} data-on={i <= shotIdx ? '1' : '0'} style={{ flexGrow: (SHOTS[i + 1]?.t0 ?? DURATION) - s.t0, background: i % 2 ? '#a9cdfb' : '#8fbcf8' }} />)}</div>
            <div ref={fillRef} className="track-fill" /><div ref={knobRef} className="track-knob" />
            <input ref={rangeRef} className="track-input" type="range" min="0" max={DURATION} step="0.05" defaultValue="0" aria-label="播放进度，秒" onInput={(e) => seek(Number(e.currentTarget.value))} />
          </div>
          <button className="btn btn-text" data-on={muted ? '0' : '1'} onClick={toggleMute} aria-label={muted ? '取消静音' : '静音'} aria-pressed={muted}>{muted ? Icon.mute : Icon.sound}</button>
          <button className="btn btn-export" onClick={openExport} aria-label="导出 MP4" title="导出 MP4">{Icon.export}</button>
          <button className="btn" onClick={fullscreen} aria-label="切换全屏">{Icon.full}</button>
        </nav>

        {phase === 'ready' && !error && <section className="opening" aria-labelledby="mv-title">
          <p className="opening-kicker">番外 MV · 原班人马出演</p>
          <h1 id="mv-title" className="opening-title">雨爱<span>思鱼版</span></h1>
          <p className="opening-line">下的不是雨，是鱼。</p>
          <div className="opening-actions">
            <button className="card-play" onClick={() => void play()} disabled={loading}>{Icon.play}{loading ? '准备舞台中' : '开播'}</button>
            <button className="cast-link" onClick={showCast}>原班人马 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14m-5-5 5 5-5 5" /></svg></button>
            <button className="cast-link" onClick={openExport}>{Icon.export}导出 MP4</button>
          </div>
          <p className="opening-sound">建议打开声音，让鱼落下来。</p>
        </section>}

        {phase === 'ended' && !error && <section className="card card-end">
          <p className="card-kicker">雨爱 · 思鱼版</p>
          <h2 className="card-title card-title-sm">全剧终</h2>
          <p className="card-line">雨停了。鱼还在饭盆里。</p>
          <button className="card-play" onClick={replay}>{Icon.replay}再看一遍</button>
        </section>}
        {error && <section className="card card-end" role="alert">
          <h2 className="error-title">舞台需要一点帮助</h2><p className="card-line">{error}</p>
          <button className="card-play" onClick={() => window.location.reload()}>{Icon.replay}重新准备</button>
        </section>}

        <dialog ref={castDialogRef} className="cast-dialog" aria-labelledby="cast-title" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
          <div className="cast-sheet">
            <button className="dialog-close" aria-label="关闭演员表" onClick={() => castDialogRef.current?.close()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
            <p className="card-kicker">CAST / 项目原版人物</p>
            <h2 id="cast-title">熟悉的原班人马。</h2>
            <p className="cast-intro">沿用项目原画与动作帧，不重绘，不换色。</p>
            <ul className="cast-grid">{CAST_INFO.map((c) => <li key={c.id}>
              <img src={c.portrait} alt={`${c.name}的项目原版造型`} width="132" height="150" />
              <b>{c.name}</b><span>{c.tag}</span>
            </li>)}</ul>
            <p className="cast-source">人物使用项目现有动作图集；布景、鱼雨与道具由 three.js 实时渲染。</p>
          </div>
        </dialog>

        <dialog
          ref={exportDialogRef}
          className="export-dialog"
          aria-labelledby="export-title"
          onCancel={(e) => {
            e.preventDefault();
            closeExport();
          }}
          onClick={(e) => { if (e.target === e.currentTarget && !exportingRef.current) closeExport(); }}
        >
          <div className="export-sheet">
            <button className="dialog-close" aria-label="关闭导出窗口" onClick={closeExport} disabled={exportState === 'running'}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
            <p className="card-kicker">EXPORT / 本机导出</p>
            <h2 id="export-title">导出 MP4</h2>
            <p className="export-lead">把整支 MV 连同 BGM、歌词和镜头里的字卡一起导出。视频在你的浏览器里生成，不会上传。</p>
            <ul className="export-facts">
              <li><b>{exportQuality === '720' ? '1280 × 720' : '960 × 540'}</b><span>16:9 · H.264</span></li>
              <li><b>30 fps</b><span>时长 2:11</span></li>
              <li><b>含声音</b><span>原曲 BGM</span></li>
              <li><b>含歌词字卡</b><span>画面里看到的都会保留</span></li>
            </ul>
            <div className="export-quality" role="group" aria-label="导出清晰度">
              <span>清晰度</span>
              <button data-on={exportQuality === '720'} onClick={() => setExportQuality('720')}>720p <i>标准</i></button>
              <button data-on={exportQuality === '540'} onClick={() => setExportQuality('540')}>540p <i>更快</i></button>
            </div>

            {exportState === 'idle' && <>
              <p className="export-capability">
                <span className="dot" /> {'VideoEncoder' in window ? '优先在本机离线编码；视设备性能约 2–6 分钟，导出期间请保持页面在前台。' : '这台浏览器没有离线编码器，将改用实时录制，进度约需 2 分 11 秒。'}
              </p>
              <div className="export-actions">
                <button className="card-play" onClick={() => void startExport()}>{Icon.export}开始导出</button>
                <button className="export-cancel" onClick={closeExport}>先不导出</button>
              </div>
            </>}

            {exportState === 'running' && <>
              <div className="export-progress" role="status" aria-live="polite">
                <div className="export-progress-head">
                  <span>{exportProgress.message || '正在准备导出'}</span>
                  <b>{Math.round(exportProgress.ratio * 100)}%</b>
                </div>
                <div className="export-bar"><i style={{ width: `${Math.max(2, exportProgress.ratio * 100)}%` }} /></div>
                <p>{exportProgress.phase === 'video' ? '正在逐帧渲染并编码视频，请勿关闭页面。' : exportProgress.phase === 'audio' ? '正在编码音轨。' : '很快就好。'}</p>
              </div>
              <div className="export-actions">
                <button className="export-cancel" onClick={cancelExport}>取消导出</button>
              </div>
            </>}

            {exportState === 'done' && exportResult && <>
              <div className="export-success">
                <span className="export-check">✓</span>
                <div><b>{exportResult.name}</b><p>{exportResult.note}</p></div>
              </div>
              <div className="export-actions">
                <button className="card-play" onClick={() => downloadExport(exportResult)}>{Icon.export}再次保存</button>
                <button className="export-cancel" onClick={closeExport}>关闭</button>
              </div>
              <p className="export-hint">文件已开始下载；若浏览器拦截了自动下载，请点“再次保存”。</p>
            </>}

            {exportState === 'error' && <>
              <p className="export-error" role="alert">{exportError}</p>
              <div className="export-actions">
                <button className="card-play" onClick={() => void startExport()}>{Icon.export}重试</button>
                <button className="export-cancel" onClick={closeExport}>关闭</button>
              </div>
            </>}
          </div>
        </dialog>
      </div>
    </div>
  );
}
