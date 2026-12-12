import { useCallback, useEffect, useRef, useState } from 'react';
import { Captions, Download, Maximize, Minimize, Repeat, RotateCcw, Volume1, Volume2, VolumeX } from 'lucide-react';
import { DURATION, lineAt } from './mv/lyrics';
import { loadPoster } from './mv/poster';
import type { Film } from './mv/film';

const master = '/hito-wa-neko.mp4';

function clock(n: number) {
  const seconds = n >= DURATION - 0.01 ? Math.ceil(DURATION) : Math.floor(n);
  return `${Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
}

export default function App() {
  const frame = useRef<HTMLElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  const screen = useRef<HTMLCanvasElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [repeat, setRepeat] = useState(false);
  const [cc, setCc] = useState(true);
  const [full, setFull] = useState(false);
  const [time, setTime] = useState(0);
  const [hover, setHover] = useState<number>();
  const [started, setStarted] = useState(false);
  // 本包未附带 public/hito-wa-neko.mp4（逐帧渲染成片），因此默认直接走 WebGL 实时演出。
  // 显式加 ?live=0 仍可强制走 mp4（成片放回 public/ 后可用）。
  const [live, setLive] = useState(
    () => new URLSearchParams(location.search).get('live') !== '0',
  );
  const first = useRef(true);

  const enter = useCallback(() => {
    if (!first.current) return;
    first.current = false;
    setStarted(true);
  }, []);

  const wake = useCallback(() => {
    setVisible(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (!media.current?.paused && !controls.current?.querySelector('input:active')) setVisible(false);
    }, 2100);
  }, []);

  const seek = useCallback(
    (target: number) => {
      const a = media.current!;
      enter();
      setEnded(false);
      a.currentTime = Math.min(DURATION, Math.max(0, target));
      setTime(a.currentTime);
      wake();
    },
    [wake, enter],
  );

  const toggle = useCallback(() => {
    const a = media.current!;
    if (a.paused) {
      if (a.ended || a.currentTime >= DURATION - 0.01) seek(0);
      a.play().catch((e) => {
        if (e.name !== 'AbortError' && live) setError('音频加载失败，点击重试');
      });
    } else a.pause();
    wake();
  }, [wake, seek, live]);

  const fullscreen = useCallback(async () => {
    wake();
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (frame.current?.requestFullscreen) {
        await frame.current.requestFullscreen();
        const display = window.screen.orientation as ScreenOrientation & {
          lock?: (value: 'landscape') => Promise<void>;
        };
        if (window.innerHeight > window.innerWidth && navigator.maxTouchPoints > 0) {
          await display?.lock?.('landscape').catch(() => {});
        }
      } else {
        const video = media.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
        if (video.webkitEnterFullscreen && !live) video.webkitEnterFullscreen();
        else setFull((prev) => !prev);
      }
    } catch {
      setFull(!!document.fullscreenElement);
    }
  }, [wake, live]);

  useEffect(() => {
    const a = media.current!;
    const canvas = screen.current!;
    let film: Film | undefined;
    let animation = 0,
      lastTime = -1,
      tick = -1000;
    let disposed = false;
    let poster: (t: number) => void;
    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const resize = () => {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(2, devicePixelRatio, 1920 / Math.max(w, h));
      const width = Math.round(w * dpr),
        height = Math.round(h * dpr);
      if (film) film.resize(width, height);
      else {
        canvas.width = width;
        canvas.height = height;
      }
      tick = -1000;
      lastTime = -1;
    };
    function draw(now: number) {
      if (disposed) return;
      const t = a.currentTime;
      if (first.current) {
        if (tick < 0 || (motion && now - tick > 1000 / 27)) {
          poster(motion ? now / 1000 : 0);
          tick = now;
        }
      } else if (t !== lastTime && (a.paused || now - tick > 29 || lastTime < 0)) {
        film?.seek(t);
        setTime(t);
        tick = now;
        lastTime = t;
      }
      animation = requestAnimationFrame(draw);
    }
    const observer = new ResizeObserver(resize);
    loadPoster(canvas)
      .then(async (paint) => {
        if (disposed) return;
        poster = paint;
        resize();
        observer.observe(canvas);
        draw(performance.now());
        setReady(true);
        // The default is the frame-accurate master. ?live=1 runs the same score
        // against the audio clock in a real WebGL context.
        if (live) {
          const renderer = await import('./mv/film');
          if (disposed) return;
          film = new renderer.Film(canvas);
          resize();
        }
      })
      .catch(() => setError('画面加载失败，点击重试'));
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(animation);
      clearTimeout(timer.current);
      film?.dispose();
    };
  }, [live]);

  useEffect(() => {
    const onFull = () => setFull(!!document.fullscreenElement);
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof HTMLButtonElement && (e.key === ' ' || e.key === 'Enter')) return;
      if (e.target instanceof HTMLInputElement && e.target.closest('.volume') && e.key.startsWith('Arrow')) return;
      const a = media.current!;
      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          toggle();
          break;
        case 'arrowright':
          seek(a.currentTime + 5);
          break;
        case 'arrowleft':
          seek(a.currentTime - 5);
          break;
        case 'arrowup':
          a.muted = false;
          a.volume = Math.min(1, a.volume + 0.1);
          break;
        case 'arrowdown':
          a.volume = Math.max(0, a.volume - 0.1);
          break;
        case 'm':
          a.muted = !a.muted;
          break;
        case 'c':
          setCc((prev) => !prev);
          break;
        case 'f':
          void fullscreen();
          break;
        case 'l':
          setRepeat((prev) => !prev);
          break;
        case 'home':
          seek(0);
          break;
        default:
          return;
      }
      e.preventDefault();
      wake();
    };
    document.addEventListener('keydown', key);
    document.addEventListener('fullscreenchange', onFull);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('fullscreenchange', onFull);
    };
  }, [toggle, seek, fullscreen, wake]);

  const showBar = visible || !playing;
  const volumeOff = muted || !volume;
  const playLabel = ended ? '重播' : playing ? '暂停' : '播放';
  const [cue, vocal, translation, reading] = lineAt(time);
  return (
    <main
      ref={frame}
      className={`player relative h-full w-full select-none overflow-hidden ${showBar ? '' : 'hide-ui'} ${full ? 'full' : ''}`}
      aria-label="人是猫，音乐视频"
      onMouseMove={wake}
      onTouchStart={wake}
    >
      <h1 className="sr-only">人是猫 · Hito wa Neko · 本鲸与笨鱼</h1>
      <video
        ref={media}
        preload="metadata"
        playsInline
        className={`movie absolute inset-0 size-full object-contain cursor-pointer ${started && !live ? 'active' : ''}`}
        src={live ? '/hitowaneko.mp3' : master}
        loop={repeat}
        onClick={toggle}
        onError={() => {
          if (!live) setLive(true);
          else setError('音频加载失败，点击重试');
        }}
        onPlay={() => {
          enter();
          setEnded(false);
          setPlaying(true);
          wake();
        }}
        onPause={() => {
          setPlaying(false);
          setTime(media.current!.currentTime);
        }}
        onEnded={() => {
          setPlaying(false);
          setEnded(true);
          setTime(DURATION);
        }}
        onSeeking={enter}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onVolumeChange={(e) => {
          setVolume(e.currentTarget.volume);
          setMuted(e.currentTarget.muted);
        }}
      />
      <canvas
        ref={screen}
        className={`screen absolute inset-0 size-full cursor-pointer ${ready ? 'is-ready' : ''} ${started && !live ? 'is-hidden' : ''}`}
        onClick={toggle}
        aria-label="人是猫，本鲸与笨鱼的音乐动画"
      />
      {!ready && !error && (
        <div aria-label="加载中" className="loading absolute inset-0 flex items-center justify-center gap-2">
          <i />
          <i />
          <i />
        </div>
      )}
      {error && (
        <button className="absolute inset-0 bg-slate-950/75 text-xl" onClick={() => location.reload()}>
          {error}
        </button>
      )}
      <div className="shade absolute inset-x-0 bottom-0 pointer-events-none" />
      {started && cc && vocal && (
        <div className="subtitles pointer-events-none absolute inset-x-0 text-center" key={cue}>
          {reading && <span className="reading block">{reading}</span>}
          <span>{vocal}</span>
          {translation && <span className="translation">{translation}</span>}
        </div>
      )}
      <div
        className="controls absolute inset-x-0 bottom-0 flex items-center"
        ref={controls}
        onFocus={wake}
        onPointerUp={wake}
        onMouseLeave={wake}
      >
        <button
          className="play shrink-0 grid place-items-center"
          aria-label={playLabel}
          title={playLabel + ' (Space)'}
          onClick={toggle}
        >
          {ended ? (
            <RotateCcw size={26} strokeWidth={3} />
          ) : playing ? (
            <svg viewBox="0 0 32 32" width="27" fill="currentColor">
              <rect x="6" y="4" width="7" height="24" rx="2.5" />
              <rect x="19" y="4" width="7" height="24" rx="2.5" />
            </svg>
          ) : (
            <svg viewBox="0 0 32 32" width="29" fill="currentColor">
              <path d="M7 5.9Q7 1.3 11 3.5L28 13.5Q32 16 28 18.5L11 28.5Q7 30.7 7 26.1Z" />
            </svg>
          )}
        </button>
        <span className="clock shrink-0 tabular-nums">
          {clock(time)}
          <span className="separator">/</span>
          <span className="total">{clock(Math.ceil(DURATION))}</span>
        </span>
        <div
          className="timeline relative flex items-center grow min-w-10"
          onPointerMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            setHover(Math.max(0, Math.min(1, (event.clientX - bounds.x) / bounds.width)));
          }}
          onPointerLeave={() => setHover(undefined)}
        >
          <input
            type="range"
            min={0}
            max={DURATION}
            value={time}
            onChange={(e) => seek(+e.target.value)}
            step="0.01"
            aria-label="播放进度"
            aria-valuetext={clock(time)}
            style={{ '--fill': `${(time / DURATION) * 100}%` } as React.CSSProperties}
          />
          {hover != null && (
            <span className="hint time-hint" style={{ left: `${hover * 100}%` }}>
              {clock(hover * DURATION)}
            </span>
          )}
        </div>
        <div className="icons flex items-center">
          <div className="volume relative flex items-center">
            <button
              className="icon-btn"
              aria-label={volumeOff ? '取消静音' : '静音'}
              onClick={() => {
                const a = media.current!;
                if (!volume) a.volume = 0.7;
                a.muted = !volumeOff;
              }}
            >
              {volumeOff ? <VolumeX /> : volume > 0.4 ? <Volume2 /> : <Volume1 />}
            </button>
            <div className="volume-adjust absolute flex items-center justify-center">
              <input
                aria-label="音量"
                value={volumeOff ? 0 : volume}
                type="range"
                min={0}
                max={1}
                step={0.02}
                style={{ '--fill': `${(volumeOff ? 0 : volume) * 100}%` } as React.CSSProperties}
                onChange={(e) => {
                  media.current!.muted = false;
                  media.current!.volume = +e.target.value;
                }}
              />
            </div>
          </div>
          <button className="icon-btn" aria-label="单曲循环" aria-pressed={repeat} onClick={() => setRepeat(!repeat)}>
            <Repeat />
            <span className="hint">{repeat ? '关闭循环' : '单曲循环'} (L)</span>
          </button>
          <button className="icon-btn captions" aria-label="歌词字幕" aria-pressed={cc} onClick={() => setCc(!cc)}>
            <Captions />
            <span className="hint">{cc ? '关闭字幕' : '开启字幕'} (C)</span>
          </button>
          <a href="/hito-wa-neko.srt" className="icon-btn download" aria-label="下载歌词字幕" download="人是猫 - 歌词.srt">
            <Download />
            <span className="hint">下载歌词</span>
          </a>
          <button className="icon-btn expand" aria-label={full ? '退出全屏' : '全屏'} onClick={fullscreen}>
            {full ? <Minimize /> : <Maximize />}
            <span className="hint">{full ? '退出全屏' : '全屏'} (F)</span>
          </button>
        </div>
      </div>
    </main>
  );
}
