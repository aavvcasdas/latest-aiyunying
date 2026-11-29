'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  FONT, Kit, LOOKS, SHOTS, beatInfo, beatPulse, clamp, getAtlas, loadAtlas, makeSky, makeStars,
  rgb, rnd, seg as segF, setShotFilter, timeU, type CamState, type Frame, type Hud, type LookName, type ShotDef,
} from '@/mv/engine';
import { AudioEngine } from '@/mv/audio';
import { reg2 } from '@/mv/shots2';
import { reg3 } from '@/mv/shots3';
import { reg4 } from '@/mv/shots4';
import { SEGMENTS, beatNo, segCues, segToSong, songToSeg, type SegmentDef } from '@/mv/segments';

/** ?capture：出片模式。只用 __mv.seek 逐帧渲染，控制条 / 封面 / 分镜表全不渲染，画面区铺满 16:9。 */
const CAPTURE = typeof location !== 'undefined' && /(^|[?&])capture(&|=|$)/.test(location.search);
const START_SEG = (() => {
  if (typeof location === 'undefined') return 0;
  const m = /[?&]seg=(\d+)/.exec(location.search);
  return m ? Math.max(0, Math.min(1, Number(m[1]) - 1)) : 0;
})();

const fmt = (s: number) => `${Math.floor(s / 60)}:${(Math.max(0, s) % 60).toFixed(2).padStart(5, '0')}`;
const hashId = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export default function MVStudio() {
  const [idx, setIdx] = useState(START_SEG);
  const seg = SEGMENTS[idx];
  return (
    <main className={CAPTURE ? 'studio studio-capture' : 'studio'}>
      {!CAPTURE && <header className="studio-head">
        <div>
          <div className="studio-kicker">逃离童话镇 · opus5.5max 立体童话书 · 片段精做</div>
          <h1 className="studio-title">按歌词逐词分镜 · 卡点精修</h1>
        </div>
        <nav className="studio-tabs" aria-label="片段">
          {SEGMENTS.map((s, i) => (
            <button key={s.id} className={i === idx ? 'on' : ''} onClick={() => setIdx(i)}>
              <span className="no">片段{s.no === 1 ? '一' : '二'}</span>
              <span className="nm">{s.title}</span>
              <span className="du">{s.dur.toFixed(2)}s</span>
            </button>
          ))}
        </nav>
      </header>}
      <Player key={seg.id} seg={seg} />
    </main>
  );
}

function Player({ seg }: { seg: SegmentDef }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const secRef = useRef<HTMLSpanElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const seekRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const shotRef = useRef<HTMLSpanElement>(null);
  const boardRef = useRef<HTMLOListElement>(null);
  const engRef = useRef<AudioEngine | null>(null);
  if (!engRef.current) engRef.current = new AudioEngine(seg.audio, segCues(seg), seg.dur);

  const [ready, setReady] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [status, setStatus] = useState('布景搭建中…');
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [err, setErr] = useState('');
  const [mixing, setMixing] = useState(false);
  const boardSeg = useMemo(() => seg.board.map(b => songToSeg(seg, b.t)), [seg]);

  useEffect(() => {
    let raf = 0, dead = false;
    const canvas = canvasRef.current!, view = viewRef.current!, stage = stageRef.current!, eng = engRef.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    } catch { setErr('当前浏览器无法启用 WebGL，无法播放三维 MV。'); return; }
    renderer.setClearColor(0x000000);
    renderer.setOpaqueSort((a, b) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || a.z - b.z);
    renderer.setTransparentSort((a, b) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || b.z - a.z);

    const scene = new THREE.Scene();
    const sky = makeSky(), stars = makeStars();
    const sun = new THREE.DirectionalLight(0xffffff, 2.5);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1.5);
    const fog = new THREE.Fog(0xffffff, 10, 100);
    scene.fog = fog;
    scene.add(sky, stars, sun, sun.target, hemi);
    const cam = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 1500);
    const cardTint = new THREE.Vector3(1, 1, 1);
    const applyLook = (name: LookName) => {
      const L = LOOKS[name], u = (sky.material as THREE.ShaderMaterial).uniforms;
      (u.top.value as THREE.Vector3).copy(rgb(L.top)); (u.hor.value as THREE.Vector3).copy(rgb(L.hor)); (u.low.value as THREE.Vector3).copy(rgb(L.hor)).multiplyScalar(0.8);
      fog.color.setHex(L.hor); fog.near = L.fog[0]; fog.far = L.fog[1];
      sun.color.setHex(L.sun); sun.intensity = L.sunI; sun.position.set(L.dir[0], L.dir[1], L.dir[2]).multiplyScalar(60);
      hemi.color.setHex(L.amb); hemi.groundColor.setHex(L.amb).multiplyScalar(0.5); hemi.intensity = L.ambI;
      cardTint.copy(rgb(L.card)); stars.visible = L.stars > 0; (stars.material as THREE.PointsMaterial).color.setScalar(L.stars);
    };
    const resize = () => {
      const w = Math.max(1, view.clientWidth), h = Math.max(1, view.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      cam.aspect = w / h; cam.updateProjectionMatrix();
      stage.style.setProperty('--u', `${stage.clientHeight / 100}px`);
    };
    const ro = new ResizeObserver(resize); ro.observe(stage); resize();

    const hud: Hud = { flash: 0, flashCol: '#fff', fade: 0, bars: 1, shake: 0, tint: '' };
    const pool = new Map<string, unknown>();
    const built = new Map<string, { kit: Kit; update: (f: Frame) => CamState }>();
    let shots: ShotDef[] = [];
    let curLine = -2, curOn = -1, curBoard = -2, activeId: string | null = null;
    const build = (s: ShotDef) => {
      let rt = built.get(s.id);
      if (!rt) { const kit = new Kit(getAtlas(), hashId(s.id), pool); rt = { kit, update: s.build(kit) }; built.set(s.id, rt); }
      return rt;
    };

    const renderAt = (st: number) => {
      if (!shots.length) return;
      const t = segToSong(seg, st);            // 片段时间 → 原曲时间（所有镜头 / 卡点都按原曲实测时间写）
      let sh = shots[0];
      for (let i = shots.length - 1; i >= 0; i--) if (t >= shots[i].a) { sh = shots[i]; break; }
      const rt = build(sh);
      if (activeId !== sh.id) {
        if (activeId) scene.remove(built.get(activeId)!.kit.root);
        scene.add(rt.kit.root); activeId = sh.id; applyLook(sh.look);
        if (shotRef.current) shotRef.current.textContent = sh.id;
      }
      hud.flash = 0; hud.flashCol = '#fff'; hud.fade = 0; hud.bars = 1; hud.shake = 0; hud.tint = '';
      const dur = sh.b - sh.a, u = clamp((t - sh.a) / dur), bt = beatInfo(t);
      timeU.value = t;
      for (const a of rt.kit.actors) a.begin();
      const cs = rt.update({ t, T: t, lt: t - sh.a, p: u, u, dur, bp: beatPulse(t), bt, hud });
      const s = hud.shake;
      cam.position.set(cs.p[0] + (rnd(Math.floor(t * 60)) - 0.5) * s, cs.p[1] + (rnd(Math.floor(t * 60) + 9) - 0.5) * s, cs.p[2]);
      cam.up.set(0, 1, 0); cam.lookAt(cs.l[0], cs.l[1], cs.l[2]); if (cs.roll) cam.rotateZ(cs.roll);
      cam.fov = cs.fov - (bt.down ? 0.45 : 0.15) * bt.pulse; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      sky.position.copy(cam.position); stars.position.copy(cam.position);
      for (const a of rt.kit.actors) a.commit(cam, cardTint);
      for (const th of rt.kit.things) th.face(cam, cardTint);
      renderer.render(scene, cam);

      // ── 叠层（只覆盖画面区，永远盖不到下方字幕带）：闪白 / 黑场 / 顶部遮幅
      flashRef.current!.style.opacity = String(clamp(hud.flash));
      flashRef.current!.style.background = hud.flashCol;
      const edge = Math.max(1 - segF(st, 0, 0.3), segF(st, seg.dur - 0.6, seg.dur - 0.04));
      fadeRef.current!.style.opacity = String(clamp(Math.max(hud.fade, edge)));
      // 上下遮幅（原 1.3/1.45 的 letterbox）按用户要求去掉，成片不再有黑边
      barRef.current!.style.height = '0%';
      canvas.style.filter = hud.tint || '';

      // ── 字幕带（逐词点亮）
      let li = -1;
      for (let i = 0; i < seg.lines.length; i++) if (t >= seg.lines[i].a && t < seg.lines[i].b) { li = i; break; }
      const sub = subRef.current!;
      if (li !== curLine) {
        curLine = li; curOn = -1;
        if (li < 0) { sub.innerHTML = ''; if (secRef.current) secRef.current.textContent = ''; }
        else {
          const L = seg.lines[li];
          sub.innerHTML = L.w.map(w => `<span>${esc(w[1])}</span>`).join('');
          if (secRef.current) secRef.current.textContent = `[${L.sec}]`;
        }
      }
      if (li >= 0) {
        const L = seg.lines[li]; let n = 0;
        for (const w of L.w) if (t >= w[0] - 0.03) n++;
        if (n !== curOn) {
          curOn = n; const sp = sub.children;
          for (let i = 0; i < sp.length; i++) sp[i].className = i < n - 1 ? 'on' : i === n - 1 ? 'on now' : '';
        }
      }

      // ── 分镜表：高亮当前词
      let bi = -1;
      for (let i = 0; i < seg.board.length; i++) if (t >= seg.board[i].t - 0.03) bi = i;
      if (bi !== curBoard) {
        const box = boardRef.current;
        if (box) {
          const rows = box.querySelectorAll<HTMLLIElement>('li[data-i]');
          rows.forEach(r => r.classList.remove('now'));
          const r = bi >= 0 ? rows[bi] : undefined;
          if (r) { r.classList.add('now'); box.scrollTop = Math.max(0, r.offsetTop - box.clientHeight / 2 + r.clientHeight / 2); }
        }
        curBoard = bi;
      }
      if (seekRef.current) seekRef.current.style.width = `${clamp(st / seg.dur) * 100}%`;
      if (timeRef.current) timeRef.current.textContent = `${fmt(st)} / ${fmt(seg.dur)}  ·  原曲 ${t.toFixed(2)}s · 第 ${beatNo(t)} 拍`;
    };

    const loop = () => {
      if (dead) return;
      let t = eng.time();
      if (t >= seg.dur) { eng.pause(); eng.seek(seg.dur); t = seg.dur; setPlaying(false); setEnded(true); }
      renderAt(Math.min(t, seg.dur - 0.001));
      raf = requestAnimationFrame(loop);
    };

    (async () => {
      try {
        const sample = '小红帽狼肚腹乖巧猎枪厌烦';
        await Promise.all([loadAtlas(), ...Object.values(FONT).map(f => document.fonts.load(`64px ${f.split(',')[0]}`, sample).catch(() => 0))]);
        if (dead) return;
        SHOTS.length = 0;
        setShotFilter(seg.shots, seg.starts);
        reg2(); reg3(); reg4();
        setShotFilter(null);
        shots = [...SHOTS].sort((a, b) => a.a - b.a);
        for (const s of shots) build(s); // 预先搭好本片段所有布景，切镜头零卡顿
        // renderAt 同时画三维画面和逐词字幕，所以 seek 既能给播放器用，也能给逐帧出片用
        (window as unknown as { __mv: unknown }).__mv = {
          seek: (x: number) => renderAt(clamp(x, 0, seg.dur - 0.001)),
          shots: shots.map(s => [s.id, s.a, s.b]),
          duration: seg.dur,
          toSong: (x: number) => segToSong(seg, x),
          // 出片用的混音：与「导出混音」按钮同一个参数（片尾多留 0.6 s、最后 0.25 s 淡出）
          mixdown: (withSfx = true) => eng.mixdown(seg.dur + 0.6, seg.dur - 0.25, withSfx),
          ready: () => true,
          /**
           * 出片专用：一次 evaluate 里连续渲染一串时间点，直接在页面内把「三维画面 + 字幕」合成到一张 2D canvas 上导出。
           * 走整页截图的话，每帧要等浏览器重排 + 合成（实测 0.3 fps 都不到）；这里只做一次读像素。
           */
          grab: async (t0: number, n: number, fps: number, stageSel = '.mv-stage') => {
            const stage = document.querySelector(stageSel) as HTMLElement;
            const cv = document.querySelector('canvas.mv-canvas') as HTMLCanvasElement;
            const out = document.createElement('canvas');
            out.width = stage.clientWidth || 1280; out.height = stage.clientHeight || 720;
            const g = out.getContext('2d')!;
            const band = stage.querySelector('.mv-band') as HTMLElement | null;
            const sec = stage.querySelector('.mv-sec') as HTMLElement | null;
            const sub = stage.querySelector('.mv-sub') as HTMLElement | null;
            const flashEl = stage.querySelector('.mv-flash') as HTMLElement | null;
            const fadeEl = stage.querySelector('.mv-fade') as HTMLElement | null;
            const frames: string[] = [];
            const wait = () => new Promise<void>(r => requestAnimationFrame(() => requestAnimationFrame(() => r())));
            for (let i = 0; i < n; i++) {
              renderAt(clamp(t0 + i / fps, 0, seg.dur - 0.001));
              await wait();
              g.drawImage(cv, 0, 0, out.width, out.height);
              // 画面暗角：.mv-vignette 是 DOM 层，grab 只取 WebGL canvas，得在这里补
              const vg = g.createRadialGradient(out.width / 2, out.height / 2, Math.min(out.width, out.height) * 0.42,
                out.width / 2, out.height / 2, Math.max(out.width, out.height) * 0.62);
              vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)');
              g.fillStyle = vg; g.fillRect(0, 0, out.width, out.height);
              // 闪白 / 黑场：同样是 DOM 层叠在上面的，按 renderAt 刚写进去的 opacity 复刻
              if (flashEl && Number(flashEl.style.opacity) > 0.001) {
                g.globalAlpha = clamp(Number(flashEl.style.opacity));
                g.fillStyle = flashEl.style.background || '#fff';
                g.fillRect(0, 0, out.width, out.height);
                g.globalAlpha = 1;
              }
              if (fadeEl && Number(fadeEl.style.opacity) > 0.001) {
                g.globalAlpha = clamp(Number(fadeEl.style.opacity));
                g.fillStyle = '#000'; g.fillRect(0, 0, out.width, out.height);
                g.globalAlpha = 1;
              }
              // 字幕：与 .mv-band / .mv-sub / .mv-sec 的样式对齐
              if (sub && band) {
                const txts = [...sub.children].map((e, j) => {
                  const el = e as HTMLElement;
                  return { s: el.textContent || '', on: el.className.includes('on'), now: el.className.includes('now'), j };
                });
                // 字号按舞台高度换算，和 .mv-sub 的 calc(var(--u) * 4.9) 同一条公式（--u = 高度/100）
                const px = (out.height / 100) * 4.9;
                g.font = `400 ${px}px "MV Hei","PingFang SC","Microsoft YaHei",sans-serif`;
                // Chrome 的 letterSpacing 已经计入 measureText().width，不能再额外加一次间距；
                // 老浏览器没有这个属性时，退化成逐字量宽 + 手加字距。
                const ctx2 = g as CanvasRenderingContext2D & { letterSpacing?: string };
                const spPx = px * 0.18;
                const hasLS = 'letterSpacing' in ctx2;
                if (hasLS) ctx2.letterSpacing = `${spPx}px`;
                const wOf = (str: string) => hasLS
                  ? g.measureText(str).width
                  : [...str].reduce((sum, ch) => sum + g.measureText(ch).width + spPx, 0);
                const widths = txts.map(t => wOf(t.s));
                const totalW = widths.reduce((a, b) => a + b, 0);
                let x = (out.width - totalW) / 2;
                const y = out.height - (out.height / 100) * 3.2 - (out.height / 100) * 2.45;
                const baseY = y + px * 0.36;
                // 字幕底部的柔和暗角（与 CSS 的 radial-gradient 近似）
                const grd = g.createRadialGradient(out.width / 2, baseY, px * 0.4, out.width / 2, baseY, out.width * 0.42);
                grd.addColorStop(0, 'rgba(0,0,0,.52)'); grd.addColorStop(.55, 'rgba(0,0,0,.26)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
                g.fillStyle = grd; g.fillRect(0, baseY - px * 2.4, out.width, px * 4.8);
                txts.forEach((t, j) => {
                  const col = t.now ? '#ff4fae' : t.on ? '#ffffff' : 'rgba(255,255,255,.58)';
                  const dy = t.now ? -px * 0.06 : 0;
                  const sc = t.now ? 1.1 : 1;
                  g.save();
                  g.translate(x + widths[j] / 2, baseY + dy); g.scale(sc, sc); g.translate(-(x + widths[j] / 2), -(baseY + dy));
                  g.lineWidth = px * 0.16; g.strokeStyle = '#000';
                  g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = px * 0.5;
                  g.strokeText(t.s, x, baseY + dy); g.fillStyle = col; g.fillText(t.s, x, baseY + dy);
                  g.restore();
                  x += widths[j];
                });
              }
              if (sec && sec.textContent) {
                const px2 = (out.height / 100) * 1.55;
                g.font = `600 ${px2}px ui-monospace, Menlo, monospace`;
                g.fillStyle = 'rgba(255,124,196,.75)';
                g.fillText(sec.textContent, (out.width / 100) * 2.4 * 1.0, out.height - (out.height / 100) * 9.4);
              }
              frames.push(out.toDataURL('image/png'));
            }
            return frames;
          },
        };
        renderAt(0);
        setReady(true);
        await eng.load(s => setStatus(s === 'song' ? '解码片段音频中…' : s === 'sfx' ? '合成卡点音效中…' : '准备就绪'));
        if (dead) return;
        setAudioReady(true);
        // 出片模式下不跑播放循环：循环每帧都用 eng.time()（暂停时恒为 0）覆盖画面，
        // 会把 __mv.grab 逐帧 seek 出来的时刻冲掉，导致整片都停在 0 秒那一帧。
        if (!CAPTURE) raf = requestAnimationFrame(loop);
      } catch (e) {
        console.error(e);
        setErr('加载失败：' + (e instanceof Error ? e.message : String(e)));
      }
    })();
    return () => {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); eng.pause();
      void eng.ctx?.close().catch(() => 0);
    };
  }, [seg]);

  const canPlay = ready && audioReady && !err;
  const toggle = useCallback(async () => {
    const e = engRef.current!;
    if (!canPlay) return;
    if (e.playing) { e.pause(); setPlaying(false); return; }
    let from = e.time();
    if (from >= seg.dur - 0.05) from = 0;
    setEnded(false);
    await e.play(from);
    setPlaying(true);
  }, [canPlay, seg.dur]);
  const seekTo = useCallback((x: number) => {
    const e = engRef.current!;
    e.seek(clamp(x, 0, seg.dur - 0.05));
    setEnded(false);
  }, [seg.dur]);
  const onSeekBar = useCallback((ev: React.MouseEvent<HTMLDivElement>) => {
    const r = ev.currentTarget.getBoundingClientRect();
    seekTo(clamp((ev.clientX - r.left) / r.width) * seg.dur);
  }, [seekTo, seg.dur]);
  const flipSfx = useCallback(() => { const e = engRef.current!; const on = !e.sfxOn; e.setSfx(on); setSfxOn(on); }, []);
  const full = useCallback(() => {
    const el = stageRef.current;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (el) void el.requestFullscreen?.().catch(() => 0);
  }, []);
  const download = useCallback(async () => {
    if (mixing) return;
    setMixing(true);
    try {
      const url = URL.createObjectURL(await engRef.current!.mixdown(seg.dur + 0.6, seg.dur - 0.25, true));
      const a = document.createElement('a'); a.href = url; a.download = `${seg.title}_含卡点音效.wav`; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } finally { setMixing(false); }
  }, [mixing, seg.dur, seg.title]);

  useEffect(() => {
    const k = (ev: KeyboardEvent) => {
      const e = engRef.current!;
      if (ev.code === 'Space') { ev.preventDefault(); void toggle(); }
      if (ev.code === 'ArrowRight') seekTo(e.time() + 1);
      if (ev.code === 'ArrowLeft') seekTo(e.time() - 1);
      if (ev.code === 'KeyM') flipSfx();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [toggle, seekTo, flipSfx]);

  let lastShot = '';
  return (
    <section className="player">
      <div ref={stageRef} className="mv-stage">
        <div ref={viewRef} className="mv-view" onClick={() => void toggle()}>
          <canvas ref={canvasRef} className="mv-canvas" />
          <div className="mv-vignette" />
          <div className="mv-grain" />
          <div ref={flashRef} className="mv-flash" />
          <div ref={barRef} className="mv-bar" />
          <div ref={fadeRef} className="mv-fade" />
          {!CAPTURE && (!playing && !ended) && (
            <div className="mv-cover">
              <button className="mv-play" disabled={!canPlay} onClick={e => { e.stopPropagation(); void toggle(); }}>
                {err ? '出错了' : canPlay ? (engRef.current && engRef.current.time() > 0.05 ? '继续播放' : `播放片段${seg.no === 1 ? '一' : '二'}`) : status}
              </button>
              <div className="mv-cover-tip">{err || '空格 播放/暂停 · ←→ 逐秒 · M 开关卡点音效 · 点击下方分镜表任意一词可跳转'}</div>
            </div>
          )}
          {!CAPTURE && ended && (
            <div className="mv-cover">
              <button className="mv-play" onClick={e => { e.stopPropagation(); void toggle(); }}>再看一遍</button>
            </div>
          )}
        </div>
        {/* 专用字幕带：位于画面区之外，任何三维元素 / 闪白 / 黑场都盖不到 */}
        <div className="mv-band">
          <span ref={secRef} className="mv-sec" />
          <div ref={subRef} className="mv-sub" />
        </div>
      </div>

      {!CAPTURE && <div className="mv-ctrl">
        <button className="mv-btn" onClick={() => void toggle()} disabled={!canPlay} aria-label={playing ? '暂停' : '播放'}>
          {playing
            ? <svg viewBox="0 0 24 24" width="18" height="18"><rect x="5" y="4" width="5" height="16" fill="currentColor" /><rect x="14" y="4" width="5" height="16" fill="currentColor" /></svg>
            : <svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 4l14 8-14 8z" fill="currentColor" /></svg>}
        </button>
        <div className="mv-seek" onClick={onSeekBar}>
          {seg.parts.slice(1).map(p => <i key={p.a} className="mv-cut" style={{ left: `${(p.a / seg.dur) * 100}%` }} title={`剪接点 ${p.a.toFixed(2)}s`} />)}
          <div ref={seekRef} className="mv-seek-fill" />
        </div>
        <span ref={timeRef} className="mv-time">0:00.00</span>
        <span className="mv-shot">镜头 <b ref={shotRef}>—</b></span>
        <button className={`mv-btn wide ${sfxOn ? 'on' : ''}`} onClick={flipSfx} title="卡点音效（M）">{sfxOn ? '音效 开' : '音效 关'}</button>
        <button className="mv-btn wide" onClick={() => void download()} disabled={!canPlay}>{mixing ? '混音中…' : '导出混音'}</button>
        <button className="mv-btn" onClick={full} aria-label="全屏">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
        </button>
      </div>}

      {!CAPTURE && <div className="studio-grid">
        <aside className="studio-info">
          <h2>片段{seg.no === 1 ? '一' : '二'} · {seg.title}</h2>
          <dl>
            <dt>音频</dt><dd>{seg.file} · {seg.dur.toFixed(2)} s</dd>
            <dt>段落</dt><dd>{seg.sections}</dd>
            <dt>对齐</dt>
            <dd>
              {seg.parts.map(p => (
                <div key={p.a} className="map">片段 {p.a.toFixed(2)}–{Math.min(p.b, seg.dur).toFixed(2)} s ← 原曲 {(p.a + p.off).toFixed(2)}–{(Math.min(p.b, seg.dur) + p.off).toFixed(2)} s</div>
              ))}
            </dd>
            <dt>节拍</dt><dd>117.5 BPM · 逐词时间 = 原曲逐词识别 + 拍点吸附，经起音检测复核</dd>
          </dl>
          <ul className="notes">{seg.notes.map(n => <li key={n}>{n}</li>)}</ul>
          <div className="lyric">
            {seg.lines.map((l, i) => (
              <p key={i}><span className="tag">{l.sec}</span>{l.w.map(w => w[1]).join('')}</p>
            ))}
          </div>
        </aside>
        <div className="studio-board">
          <div className="board-head"><span>片段时间</span><span>拍</span><span>词</span><span>分镜</span></div>
          <ol ref={boardRef} className="board">
            {seg.board.map((b, i) => {
              const st = boardSeg[i];
              const first = b.shot !== lastShot; lastShot = b.shot;
              return (
                <li key={`${b.t}-${b.w}`} data-i={i} className={first ? 'first' : ''} onClick={() => st !== null && seekTo(st - 0.12)}>
                  <span className="tm">{st === null ? '—' : `${st.toFixed(2)}s`}</span>
                  <span className="bt">{beatNo(b.t)}</span>
                  <span className="w">{b.w}</span>
                  <span className="d"><em>{b.shot}</em>{b.d}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>}
    </section>
  );
}
