import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import songUrl from './assets/song.mp3';
import {
  FONT, Kit, LOOKS, SHOTS, beatInfo, beatPulse, clamp, getAtlas, loadAtlas, makeSky, makeStars,
  rgb, rnd, seg, timeU, type CamState, type Frame, type Hud, type LookName, type ShotDef,
} from './mv/engine';
import { LINES, END, FADE_A } from './mv/lyrics';
import { CUES, PAGE_TURNS } from './mv/cues';
import { AudioEngine } from './mv/audio';
import { wavBlob } from './mv/sfx';
import { registerAll } from './mv/all';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const hashId = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const params = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();
/** 出片模式（?capture）：只留舞台本身，不显示封面 / 控制条 / 结束卡，不跑自己的播放循环 */
const CAPTURE = params.has('capture');

const CHAPTERS: { label: string; t: number }[] = [
  { label: '序章 · 童话', t: 0 },
  { label: 'Stop! 改写', t: 20.35 },
  { label: '第一幕 · 森林', t: 28.58 },
  { label: '第二幕 · 深海', t: 44.75 },
  { label: '高塔与恶龙', t: 60.92 },
  { label: '副歌 · 猎枪', t: 76.7 },
  { label: '终章', t: 100.9 },
];

export default function App() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const sub2Ref = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const barTRef = useRef<HTMLDivElement>(null);
  const barBRef = useRef<HTMLDivElement>(null);
  const seekRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const engRef = useRef<AudioEngine | null>(null);
  if (!engRef.current) engRef.current = new AudioEngine(songUrl, CUES, END);
  const [ready, setReady] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [status, setStatus] = useState('布景搭建中…');
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [ui, setUi] = useState(true);
  const [chapIdx, setChapIdx] = useState(0);
  const [err, setErr] = useState('');
  const [mixing, setMixing] = useState(false);
  const uiTimer = useRef(0);
  const chapRef = useRef(0);

  useEffect(() => {
    let raf = 0, dead = false;
    const canvas = canvasRef.current!, wrap = wrapRef.current!, eng = engRef.current!;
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
      const w = wrap.clientWidth, h = wrap.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      wrap.style.setProperty('--u', `${h / 100}px`);
    };
    const ro = new ResizeObserver(resize); ro.observe(wrap); resize();

    const hud: Hud = { flash: 0, flashCol: '#fff', fade: 0, bars: 1, shake: 0, tint: '' };
    const pool = new Map<string, unknown>();
    const built = new Map<string, { kit: Kit; update: (f: Frame) => CamState }>();
    let curLine = -2, curOn = -1, activeId: string | null = null;
    const build = (s: ShotDef) => {
      let rt = built.get(s.id);
      if (!rt) { const kit = new Kit(getAtlas(), hashId(s.id), pool); rt = { kit, update: s.build(kit) }; built.set(s.id, rt); }
      return rt;
    };

    const renderAt = (t: number) => {
      let sh: ShotDef = SHOTS[0];
      for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) { sh = SHOTS[i]; break; }
      const rt = build(sh);
      if (activeId !== sh.id) {
        if (activeId) scene.remove(built.get(activeId)!.kit.root);
        scene.add(rt.kit.root); activeId = sh.id; applyLook(sh.look); (window as any).__shot = sh.id;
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

      flashRef.current!.style.opacity = String(clamp(hud.flash)); flashRef.current!.style.background = hud.flashCol;
      fadeRef.current!.style.opacity = String(clamp(Math.max(hud.fade, seg(t, END - 3.2, END - 0.4))));
      // 上下遮幅（原 hud.bars 1.3/1.45 的 letterbox）按用户要求去掉，不再有黑边
      barTRef.current!.style.height = barBRef.current!.style.height = '0%';
      canvas.style.filter = hud.tint || '';
      let page = -1;
      for (const tc of PAGE_TURNS) if (Math.abs(t - tc) < 0.3) page = (t - tc + 0.3) / 0.6;
      const pg = pageRef.current!;
      if (page < 0) pg.style.display = 'none';
      else { pg.style.display = 'block'; pg.style.transform = `translateX(${(0.5 - page) * 260}%) skewX(-14deg)`; }

      let li = -1;
      for (let i = 0; i < LINES.length; i++) if (t >= LINES[i].a && t < LINES[i].b) { li = i; break; }
      const sub = subRef.current!, sub2 = sub2Ref.current!;
      if (li !== curLine) {
        curLine = li; curOn = -1;
        if (li < 0) { sub.innerHTML = ''; sub2.textContent = ''; }
        else {
          const L = LINES[li];
          sub.className = 'mv-sub ' + (L.style === 'en' ? 'mv-sub-en' : 'mv-sub-zh');
          sub.innerHTML = L.w.map(w => `<span>${w[1].replace(/</g, '&lt;')}</span>`).join(L.style === 'en' ? ' ' : '');
          sub2.textContent = L.en ?? '';
        }
      }
      if (li >= 0) {
        const L = LINES[li]; let n = 0;
        for (const w of L.w) if (t >= w[0] - 0.03) n++;
        if (n !== curOn) { curOn = n; const sp = sub.children; for (let i = 0; i < sp.length; i++) sp[i].className = i < n - 1 ? 'on' : i === n - 1 ? 'on now' : ''; }
      }
      if (seekRef.current) seekRef.current.style.width = `${(t / END) * 100}%`;
      if (timeRef.current) timeRef.current.textContent = `${fmt(t)} / ${fmt(END)}`;

      let ci = 0;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) if (t >= CHAPTERS[i].t - 0.05) { ci = i; break; }
      if (ci !== chapRef.current) { chapRef.current = ci; setChapIdx(ci); }
    };

    const loop = () => {
      if (dead) return;
      let t = eng.time();
      if (t >= END) { eng.pause(); eng.seek(END); t = END; setEnded(true); setPlaying(false); }
      eng.setVolume(clamp(1 - seg(t, FADE_A, END - 0.6)));
      renderAt(t);
      raf = requestAnimationFrame(loop);
    };

    (async () => {
      try {
        const sample = '逃离童话镇乖巧猎枪STOP';
        await Promise.all([loadAtlas(), ...Object.values(FONT).map(f => (document as any).fonts.load(`64px ${f.split(',')[0]}`, sample).catch(() => 0))]);
        if (dead) return;
        SHOTS.length = 0;
        registerAll();
        SHOTS.sort((a, b) => a.a - b.a);
        for (const s of SHOTS) build(s);
        // 音轨比画面多留 0.5 s、最后 0.5 s 淡到静音，避免编码 AAC 后末尾被硬切
        const mix = async (withSfx = true) => URL.createObjectURL(await eng.mixdown(END + 0.5, FADE_A, withSfx));
        (window as any).__mv = {
          seek: (t: number) => renderAt(t),
          shots: SHOTS.map(s => [s.id, s.a, s.b]),
          cues: CUES,
          duration: END,
          mixdown: mix,
          sfxOnly: async () => { await eng.load(); return URL.createObjectURL(wavBlob(eng.sfx!)); },
          ready: () => true,
          /**
           * 出片专用：一次 evaluate 里连续渲染一串时间点，页内把「三维画面 + 字幕 + 叠层」合成到一张 2D canvas 再导出。
           * 整页截图一帧要十几秒（软渲染 + 全页重排），这里只做一次读像素，快一个数量级。
           */
          grab: async (t0: number, n: number, fps: number, stageSel = '.mv-stage') => {
            const stage = document.querySelector(stageSel) as HTMLElement;
            const cv = document.querySelector('canvas.mv-canvas') as HTMLCanvasElement;
            const out = document.createElement('canvas');
            out.width = stage.clientWidth || 1280; out.height = stage.clientHeight || 720;
            const g = out.getContext('2d')!;
            const sub = stage.querySelector('.mv-sub') as HTMLElement | null;
            const sub2 = stage.querySelector('.mv-sub2') as HTMLElement | null;
            const flashEl = stage.querySelector('.mv-flash') as HTMLElement | null;
            const fadeEl = stage.querySelector('.mv-fade') as HTMLElement | null;
            const pageEl = stage.querySelector('.mv-page') as HTMLElement | null;
            const frames: string[] = [];
            // preserveDrawingBuffer 一直开着，renderAt 之后画面已经在缓冲里了，
            // 因此不必等两次 rAF（那个每帧要烧掉 30+ms，全片就是十几分钟）。留一帧给 DOM 抄样式。
            const wait = () => new Promise<void>(r => requestAnimationFrame(() => r()));
            const u = out.height / 100;                 // 与 CSS 的 --u（按舞台高度算）同一条公式
            for (let i = 0; i < n; i++) {
              renderAt(clamp(t0 + i / fps, 0, END - 0.001));
              await wait();
              g.drawImage(cv, 0, 0, out.width, out.height);

              // ① 翻页层：.mv-page 在 3 个翻书拍点横穿画面（DOM 层，grab 得自己补）
              if (pageEl && pageEl.style.display !== 'none') {
                const m = /translateX\(([-0-9.]+)%\)/.exec(pageEl.style.transform);
                const px = m ? (parseFloat(m[1]) / 100) * out.width : 0;
                g.save();
                g.translate(px, 0);
                const lg = g.createLinearGradient(-out.width * 0.2, 0, out.width * 1.2, 0);
                lg.addColorStop(0, 'rgba(0,0,0,.35)'); lg.addColorStop(0.06, '#f3e3c3');
                lg.addColorStop(0.4, '#fff6e0'); lg.addColorStop(0.88, '#f6e8c8'); lg.addColorStop(1, 'rgba(120,80,40,.45)');
                g.fillStyle = lg; g.fillRect(-out.width * 0.2, -out.height * 0.1, out.width * 1.4, out.height * 1.2);
                g.restore();
              }

              // ② 画面暗角：.mv-vignette 是 DOM 层
              const vg = g.createRadialGradient(out.width / 2, out.height / 2, Math.min(out.width, out.height) * 0.42,
                out.width / 2, out.height / 2, Math.max(out.width, out.height) * 0.62);
              vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.48)');
              g.fillStyle = vg; g.fillRect(0, 0, out.width, out.height);

              // ③ 闪白 / 黑场：同样是叠在 canvas 上的 DOM 层，按 renderAt 刚写进去的 opacity 复刻
              if (flashEl && Number(flashEl.style.opacity) > 0.001) {
                g.globalAlpha = clamp(Number(flashEl.style.opacity));
                g.fillStyle = flashEl.style.background || '#fff'; g.fillRect(0, 0, out.width, out.height);
                g.globalAlpha = 1;
              }
              if (fadeEl && Number(fadeEl.style.opacity) > 0.001) {
                g.globalAlpha = clamp(Number(fadeEl.style.opacity));
                g.fillStyle = '#000'; g.fillRect(0, 0, out.width, out.height);
                g.globalAlpha = 1;
              }

              // ④ 字幕：与 .mv-sub / .mv-sub2 的样式对齐（主行逐词点亮 + 英文释义行）
              if (sub && sub2) {
                // 英文行里每个 span 是一个词，CSS 用 margin 拉开；canvas 里没有 margin，
                // 所以比较宽的那个空档在 paint 之前先把 gap 原样打上，文字本身仍然按词对齐。
                const isEn = sub.className.includes('mv-sub-en');
                const words = [...sub.children].map((e, j, arr) => {
                  const el = e as HTMLElement;
                  const s0 = el.textContent || '';
                  return {
                    s: isEn && j < arr.length - 1 ? s0 + ' ' : s0,
                    on: el.className.includes('on'), now: el.className.includes('now'),
                  };
                });
                const px = isEn ? u * 4.0 : u * 5.0;
                g.font = isEn
                  ? `italic ${px}px "MV Serif","Noto Serif SC",Georgia,serif`
                  : `400 ${px}px "MV Hei","PingFang SC","Microsoft YaHei",sans-serif`;
                const ctx2 = g as CanvasRenderingContext2D & { letterSpacing?: string };
                const hasLS = 'letterSpacing' in ctx2;
                // 中文 .36em 字距、英文字间另给 .12em 空白（CSS 用 span margin）
                const spPx = isEn ? 0 : px * 0.36;
                if (hasLS) ctx2.letterSpacing = `${spPx}px`;
                const wOf = (str: string) => hasLS
                  ? g.measureText(str).width
                  : [...str].reduce((sum, ch) => sum + g.measureText(ch).width + spPx, 0);
                const gapPx = isEn ? px * 0.24 : 0;
                const widths = words.map(w => wOf(w.s) + (isEn ? gapPx : 0));
                const totalW = widths.reduce((a, b) => a + b, 0);
                let x = (out.width - totalW) / 2;
                const baseY = out.height - u * 3.4 - u * 1.0;
                // 字幕后面的柔和暗角（与 .mv-subwrap::before 的径向渐变近似）
                // 与 .mv-subwrap::before 一致：贴着字幕的扁平椭圆。
                // 直接按「椭圆外圈半径」建渐变铺满整幅（而不是先填充一个矩形），任何边界都不会留下直线痕迹。
                g.save();
                g.translate(out.width / 2, baseY + px * 0.3);
                g.scale(1, 0.4);
                const rx = out.width * 0.3;
                const bw = g.createRadialGradient(0, 0, 0, 0, 0, rx);
                bw.addColorStop(0, 'rgba(0,0,0,.46)'); bw.addColorStop(.58, 'rgba(0,0,0,.2)'); bw.addColorStop(1, 'rgba(0,0,0,0)');
                g.fillStyle = bw;
                g.fillRect(-out.width, -out.width, out.width * 2, out.width * 2);
                g.restore();
                words.forEach((w, j) => {
                  const col = w.now ? (isEn ? '#ffd166' : '#ff4fae') : w.on ? '#ffffff' : 'rgba(255,255,255,.7)';
                  const dy = w.now ? -px * (isEn ? 0.05 : 0.07) : 0;
                  const sc = w.now ? (isEn ? 1.05 : 1.1) : 1;
                  const cx = x + widths[j] / 2;
                  g.save();
                  g.translate(cx, baseY + dy); g.scale(sc, sc); g.translate(-cx, -(baseY + dy));
                  g.lineJoin = 'round';
                  g.lineWidth = px * 0.185; g.strokeStyle = 'rgba(0,0,0,.9)';
                  g.shadowColor = w.now ? (isEn ? 'rgba(255,209,102,.55)' : 'rgba(240,18,138,.65)') : 'rgba(0,0,0,.95)';
                  g.shadowBlur = px * 0.55;
                  g.strokeText(w.s, x, baseY + dy); g.fillStyle = col; g.fillText(w.s, x, baseY + dy);
                  g.restore();
                  x += widths[j];
                });
                // 英文释义行（小一号，居中）
                const t2 = sub2.textContent || '';
                if (t2) {
                  const px2 = u * 2.5;
                  g.font = `400 ${px2}px "MV Hei","PingFang SC",sans-serif`;
                  if (hasLS) ctx2.letterSpacing = `${px2 * 0.16}px`;
                  const w2 = g.measureText(t2).width;
                  g.lineJoin = 'round'; g.lineWidth = px2 * 0.2; g.strokeStyle = 'rgba(0,0,0,.9)';
                  g.shadowColor = 'rgba(0,0,0,.95)'; g.shadowBlur = px2 * 0.5;
                  g.strokeText(t2, (out.width - w2) / 2, baseY + px * 0.95 + px2 * 1.45);
                  g.fillStyle = 'rgba(255,244,232,.92)';
                  g.fillText(t2, (out.width - w2) / 2, baseY + px * 0.95 + px2 * 1.45);
                }
              }
              frames.push(out.toDataURL('image/png'));
            }
            return frames;
          },
        };
        (window as any).__captureStage = () => wrapRef.current;
        const q = params.get('t');
        // 出片模式：不跑播放循环 —— 循环每帧都用 eng.time()（暂停时恒为 0）覆盖画面，
        // 会把 __mv.grab 逐帧 seek 出来的时刻冲掉，整片会停在 0 秒那一帧。
        if (q !== null || CAPTURE) {
          renderAt(q !== null ? parseFloat(q) : 0);
          setReady(true); setStarted(true);
          await eng.load();               // 音效轨要能取到（mixdown 用）；不出声
          setAudioReady(true);
          return;
        }
        renderAt(1.65);
        setReady(true);
        setStatus('合成音效中…');
        await eng.load(s => setStatus(s === 'song' ? '解码音乐中…' : s === 'sfx' ? '合成音效中…' : '准备就绪'));
        if (dead) return;
        setAudioReady(true);
        raf = requestAnimationFrame(loop);
      } catch (e: any) { console.error(e); setErr('加载失败：' + (e?.message ?? e)); }
    })();
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); eng.pause(); };
  }, []);

  const poke = useCallback(() => {
    setUi(true); window.clearTimeout(uiTimer.current);
    uiTimer.current = window.setTimeout(() => setUi(false), 2600);
  }, []);
  const toggle = useCallback(() => {
    const e = engRef.current!; if (!ready || !audioReady) return;
    if (!e.playing) {
      let from = e.time(); if (from >= END - 0.05) { from = 0; setEnded(false); }
      e.play(from).then(() => { setStarted(true); setPlaying(true); }).catch(() => setErr('音频无法播放，请再点一次。'));
    } else { e.pause(); setPlaying(false); }
    poke();
  }, [ready, audioReady, poke]);
  const replay = useCallback(() => {
    const e = engRef.current!; setEnded(false);
    e.play(0).then(() => { setStarted(true); setPlaying(true); }).catch(() => 0);
  }, []);
  const seekTo = useCallback((ev: React.MouseEvent<HTMLDivElement>) => {
    const r = ev.currentTarget.getBoundingClientRect();
    engRef.current!.seek(clamp((ev.clientX - r.left) / r.width) * (END - 0.1)); setEnded(false);
    ev.stopPropagation(); poke();
  }, [poke]);
  const jumpChapter = useCallback((ev: React.MouseEvent, targetT: number) => {
    ev.stopPropagation();
    const e = engRef.current!;
    e.seek(targetT);
    setEnded(false);
    if (!e.playing && ready && audioReady) {
      e.play(targetT).then(() => { setStarted(true); setPlaying(true); }).catch(() => 0);
    }
    poke();
  }, [ready, audioReady, poke]);
  const full = useCallback((ev: React.MouseEvent) => {
    ev.stopPropagation();
    if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => 0);
  }, []);
  const flipSfx = useCallback((ev: React.MouseEvent) => {
    ev.stopPropagation(); const on = !engRef.current!.sfxOn; engRef.current!.setSfx(on); setSfxOn(on); poke();
  }, [poke]);
  const download = useCallback(async (ev: React.MouseEvent) => {
    ev.stopPropagation(); if (mixing) return; setMixing(true);
    try {
      const url = URL.createObjectURL(await engRef.current!.mixdown(END, FADE_A, true));
      const a = document.createElement('a'); a.href = url; a.download = '逃离童话镇_含音效.wav'; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } finally { setMixing(false); }
  }, [mixing]);
  useEffect(() => {
    const k = (ev: KeyboardEvent) => {
      const e = engRef.current!;
      if (ev.code === 'Space') { ev.preventDefault(); toggle(); }
      if (ev.code === 'ArrowRight') { e.seek(Math.min(END - 0.2, e.time() + 5)); poke(); }
      if (ev.code === 'ArrowLeft') { e.seek(Math.max(0, e.time() - 5)); setEnded(false); poke(); }
      if (ev.code === 'KeyM') { const on = !e.sfxOn; e.setSfx(on); setSfxOn(on); poke(); }
    };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [toggle, poke]);

  const showUi = (ui || !playing) && !CAPTURE;
  const canPlay = ready && audioReady;
  return (
    <div className="mv-root" onMouseMove={poke}>
      <div ref={wrapRef} className="mv-stage" onClick={toggle} style={{ cursor: showUi ? 'pointer' : 'none' }} data-capture={CAPTURE ? '1' : undefined}>
        <canvas ref={canvasRef} className="mv-canvas" />
        <div className="mv-vignette" />
        <div className="mv-grain" />
        <div ref={flashRef} className="mv-flash" />
        <div ref={pageRef} className="mv-page" />
        <div ref={barTRef} className="mv-bar mv-bar-t" />
        <div ref={barBRef} className="mv-bar mv-bar-b" />
        <div className="mv-subwrap">
          <div ref={subRef} className="mv-sub" />
          <div ref={sub2Ref} className="mv-sub2" />
        </div>
        <div ref={fadeRef} className="mv-fade" />

        {started && !ended && !CAPTURE && (
          <div className={`mv-ctrl ${showUi ? 'show' : ''}`} onClick={e => e.stopPropagation()}>
            <div className="mv-ctrl-row">
              <button className="mv-btn" onClick={toggle} aria-label={playing ? '暂停' : '播放'}>
                {playing
                  ? <svg viewBox="0 0 24 24" width="16" height="16"><rect x="5" y="4" width="5" height="16" fill="currentColor" /><rect x="14" y="4" width="5" height="16" fill="currentColor" /></svg>
                  : <svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 4l14 8-14 8z" fill="currentColor" /></svg>}
              </button>
              <div className="mv-seek" onClick={seekTo}><div ref={seekRef} className="mv-seek-fill" /></div>
              <span ref={timeRef} className="mv-time">0:00</span>
              <button className={`mv-btn mv-btn-wide ${sfxOn ? 'on' : ''}`} onClick={flipSfx} aria-label="音效开关" title="背景音效（M 键）">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />{sfxOn ? <path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" /> : <path d="M16 9l5 6M21 9l-5 6" />}</svg>
                <span>音效</span>
              </button>
              <button className="mv-btn" onClick={full} aria-label="全屏">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
              </button>
            </div>
            <div className="mv-chapters">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.label}
                  className={`mv-chap ${chapIdx === idx ? 'active' : ''}`}
                  onClick={ev => jumpChapter(ev, ch.t)}
                >
                  {ch.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {!started && !CAPTURE && (
          <div className="mv-cover">
            <div className="mv-cover-in">
              <div className="mv-cover-kicker">立 体 童 话 书 · 三 维 音 乐 影 像</div>
              <h1 className="mv-cover-title">逃离童话镇</h1>
              <div className="mv-cover-line">Stop！我不喜欢这个故事。We CAN CHANGE IT！</div>
              <button className="mv-play" disabled={!canPlay} onClick={e => { e.stopPropagation(); toggle(); }}>
                {err ? '出错了' : canPlay ? '拉开帷幕' : status}
              </button>
              <div className="mv-cover-tip">{err || '建议佩戴耳机 · 空格暂停 · ←→ 快退快进 · M 开关背景音效'}</div>
            </div>
          </div>
        )}
        {ended && !CAPTURE && (
          <div className="mv-cover mv-cover-end">
            <div className="mv-cover-in">
              <div className="mv-cover-kicker">这 一 次 · 结 局 由 她 落 笔</div>
              <h1 className="mv-cover-title">逃离童话镇</h1>
              <button className="mv-play" onClick={e => { e.stopPropagation(); replay(); }}>再看一遍</button>
              <button className="mv-link" onClick={download}>{mixing ? '混音导出中…' : '下载混音音轨（歌曲 + 背景音效 · WAV）'}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
