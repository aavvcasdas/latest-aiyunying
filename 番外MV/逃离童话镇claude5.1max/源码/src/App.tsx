import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import songUrl from './assets/song.mp3';
import { FONT, LOOKS, SHOTS, beatInfo, clamp, makeSky, makeStars, rgb, rnd, seg, timeU, type CamState, type Frame, type Hud, type LookName, type ShotDef, Kit } from './mv/core';
import { loadAtlas } from './mv/cast';
import { LINES, END, FADE_A, PAGE_TURNS } from './mv/lyrics';
import { registerAll } from './mv/all';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const hashId = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const params = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();
const CAPTURE = params.has('capture');

const CAST = [
  ['豆包', '小红帽 · 甩掉兜帽，自己拿起猎枪'], ['本鲸', '小美人鱼 · 砸碎装着歌喉的瓶子'], ['小克', '公主 · 划掉 THE END，自己写答案'],
  ['龙娘', '恶龙 · 她只是个借口，最后载着公主飞走'], ['猫娘', '读故事的人 · 第一个喊 Stop 的人'], ['Kimi', '外婆 · 叮咛乖巧与和善'],
  ['千问', '女巫 · 交易与契约'], ['智谱', '猎人 · 在树下睡着，枪被拿走了'],
];

export default function App() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const sub2Ref = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const vigRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const barTRef = useRef<HTMLDivElement>(null);
  const barBRef = useRef<HTMLDivElement>(null);
  const seekRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const shotRef = useRef<HTMLSpanElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('布景搭建中…');
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [ui, setUi] = useState(true);
  const [err, setErr] = useState('');
  const uiTimer = useRef(0);

  useEffect(() => {
    let raf = 0, dead = false;
    const canvas = canvasRef.current!, wrap = wrapRef.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: CAPTURE });
    } catch { setErr('当前浏览器无法启用 WebGL，无法播放三维 MV。'); return; }
    renderer.setClearColor(0x000000);
    renderer.toneMapping = THREE.NoToneMapping;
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
      (u.top.value as THREE.Vector3).copy(rgb(L.top)); (u.hor.value as THREE.Vector3).copy(rgb(L.hor)); (u.low.value as THREE.Vector3).copy(rgb(L.low));
      fog.color.setHex(L.hor); fog.near = L.fog[0]; fog.far = L.fog[1];
      sun.color.setHex(L.sun); sun.intensity = L.sunI; sun.position.set(L.dir[0], L.dir[1], L.dir[2]).multiplyScalar(60);
      hemi.color.setHex(L.amb); hemi.groundColor.setHex(L.amb).multiplyScalar(0.45); hemi.intensity = L.ambI;
      cardTint.copy(rgb(L.card)); stars.visible = L.stars > 0; (stars.material as THREE.PointsMaterial).opacity = L.stars;
    };
    const resize = () => {
      const w = wrap.clientWidth, h = wrap.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      wrap.style.setProperty('--u', `${h / 100}px`);
    };
    const ro = new ResizeObserver(resize); ro.observe(wrap); resize();

    const hud: Hud = { flash: 0, flashCol: '#fff', fade: 0, bars: 1, shake: 0, tint: '', vignette: 0.5 };
    const built = new Map<string, { kit: Kit; update: (f: Frame) => CamState }>();
    let curLine = -2, curOn = -1, activeId: string | null = null;
    const build = (s: ShotDef) => {
      let rt = built.get(s.id);
      if (!rt) { const kit = new Kit(hashId(s.id)); rt = { kit, update: s.build(kit) }; built.set(s.id, rt); }
      return rt;
    };

    const renderAt = (t: number) => {
      let sh: ShotDef = SHOTS[0];
      for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) { sh = SHOTS[i]; break; }
      const rt = build(sh);
      if (activeId !== sh.id) {
        if (activeId) scene.remove(built.get(activeId)!.kit.root);
        scene.add(rt.kit.root); activeId = sh.id; applyLook(sh.look);
        if (shotRef.current) shotRef.current.textContent = sh.id;
      }
      hud.flash = 0; hud.flashCol = '#fff'; hud.fade = 0; hud.bars = 1; hud.shake = 0; hud.tint = ''; hud.vignette = 0.5;
      const dur = sh.b - sh.a, u = clamp((t - sh.a) / dur), bt = beatInfo(t);
      timeU.value = t;
      for (const a of rt.kit.actors) a.begin();
      const cs = rt.update({ t, lt: t - sh.a, u, dur, bt, hud });
      const s = hud.shake * 0.12;
      const sx = (rnd(Math.floor(t * 60)) - 0.5) * s, sy = (rnd(Math.floor(t * 60) + 9) - 0.5) * s;
      cam.position.set(cs.p[0] + sx, cs.p[1] + sy, cs.p[2]);
      cam.up.set(0, 1, 0); cam.lookAt(cs.l[0] + sx * 0.5, cs.l[1] + sy * 0.5, cs.l[2]); if (cs.roll) cam.rotateZ(cs.roll);
      cam.fov = cs.fov - (bt.down ? 0.5 : 0.18) * bt.pulse; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      sky.position.copy(cam.position); stars.position.copy(cam.position);
      for (const a of rt.kit.actors) a.commit(cam, cardTint);
      for (const f of rt.kit.faces) f.face(cam, cardTint);
      renderer.render(scene, cam);

      // ── 叠层：闪白 / 黑场 / 遮幅 / 暗角 / 翻页
      flashRef.current!.style.opacity = String(clamp(hud.flash)); flashRef.current!.style.background = hud.flashCol;
      fadeRef.current!.style.opacity = String(clamp(Math.max(hud.fade, seg(t, END - 3.0, END - 0.3))));
      barTRef.current!.style.height = barBRef.current!.style.height = `${7 * hud.bars}%`;
      vigRef.current!.style.opacity = String(clamp(hud.vignette));
      canvas.style.filter = hud.tint || '';
      let pg = -1;
      for (const tc of PAGE_TURNS) if (Math.abs(t - tc) < 0.28) pg = (t - tc + 0.28) / 0.56;
      const pe = pageRef.current!;
      if (pg < 0) pe.style.display = 'none';
      else { pe.style.display = 'block'; pe.style.transform = `translateX(${(0.5 - pg) * 260}%) skewX(-12deg)`; }

      // ── 字幕（逐词点亮）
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
          sub2.textContent = L.zh ?? '';
        }
      }
      if (li >= 0) {
        const L = LINES[li]; let n = 0;
        for (const w of L.w) if (t >= w[0] - 0.03) n++;
        if (n !== curOn) { curOn = n; const sp = sub.children; for (let i = 0; i < sp.length; i++) sp[i].className = i < n - 1 ? 'on' : i === n - 1 ? 'on now' : ''; }
      }
      if (seekRef.current) seekRef.current.style.width = `${(t / END) * 100}%`;
      if (timeRef.current) timeRef.current.textContent = `${fmt(t)} / ${fmt(END)}`;
    };

    const loop = () => {
      if (dead) return;
      const au = audioRef.current!;
      let t = au.currentTime;
      if (t >= END) { au.pause(); t = END; setEnded(true); setPlaying(false); }
      au.volume = clamp(1 - seg(t, FADE_A, END - 0.6));
      renderAt(t);
      raf = requestAnimationFrame(loop);
    };

    (async () => {
      try {
        const sample = '逃离童话镇乖巧猎枪STOP';
        await Promise.all([loadAtlas(), ...Object.values(FONT).map(f => (document as any).fonts.load(`64px ${f.split(',')[0]}`, sample).catch(() => 0))]);
        if (dead) return;
        registerAll();
        SHOTS.sort((a, b) => a.a - b.a);
        setStatus('搭建布景中…');
        await new Promise(r => setTimeout(r, 30));
        for (const s of SHOTS) build(s);
        (window as any).__mv = { seek: (t: number) => renderAt(t), shots: SHOTS.map(s => [s.id, s.a, s.b]), duration: END };
        const q = params.get('t');
        if (q !== null || CAPTURE) { renderAt(q !== null ? parseFloat(q) : 0); setReady(true); setStarted(true); return; }
        renderAt(0);
        const au = new Audio(songUrl); au.preload = 'auto'; audioRef.current = au;
        au.addEventListener('play', () => setPlaying(true)); au.addEventListener('pause', () => setPlaying(false));
        setReady(true); setStatus('准备就绪');
        raf = requestAnimationFrame(loop);
      } catch (e: any) { console.error(e); setErr('加载失败：' + (e?.message ?? e)); }
    })();
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); audioRef.current?.pause(); };
  }, []);

  const poke = useCallback(() => {
    setUi(true); window.clearTimeout(uiTimer.current);
    uiTimer.current = window.setTimeout(() => setUi(false), 2600);
  }, []);
  const start = useCallback(() => {
    const au = audioRef.current; if (!au) return;
    setStarted(true); setEnded(false);
    au.currentTime = 0; au.play().catch(() => 0); poke();
  }, [poke]);
  const toggle = useCallback(() => {
    const au = audioRef.current; if (!au) return;
    if (ended) { start(); return; }
    if (au.paused) au.play().catch(() => 0); else au.pause();
    poke();
  }, [ended, start, poke]);
  const seekTo = useCallback((frac: number) => {
    const au = audioRef.current; if (!au) return;
    au.currentTime = clamp(frac) * (END - 0.05); setEnded(false); poke();
  }, [poke]);
  const fullscreen = useCallback(() => {
    const el = wrapRef.current?.parentElement; if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!started) { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); start(); } return; }
      const au = audioRef.current; if (!au) return;
      if (e.code === 'Space') { e.preventDefault(); toggle(); }
      else if (e.code === 'ArrowRight') { au.currentTime = Math.min(END - 0.05, au.currentTime + 5); poke(); }
      else if (e.code === 'ArrowLeft') { au.currentTime = Math.max(0, au.currentTime - 5); setEnded(false); poke(); }
      else if (e.key === 'f' || e.key === 'F') fullscreen();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [started, start, toggle, poke, fullscreen]);

  return (
    <div className="mv-root" onMouseMove={poke}>
      <div className="mv-stage-wrap">
        <div ref={wrapRef} className="mv-stage" onClick={() => { if (started && !CAPTURE) toggle(); }}>
          <canvas ref={canvasRef} className="mv-canvas" />
          <div ref={vigRef} className="mv-vignette" />
          {!CAPTURE && <div className="mv-grain" />}
          <div ref={pageRef} className="mv-page" />
          <div ref={flashRef} className="mv-flash" />
          <div ref={fadeRef} className="mv-fade" />
          <div ref={barTRef} className="mv-bar mv-bar-t" />
          <div ref={barBRef} className="mv-bar mv-bar-b" />
          <div className="mv-subs">
            <div ref={subRef} className="mv-sub mv-sub-zh" />
            <div ref={sub2Ref} className="mv-sub2" />
          </div>

          {!started && !CAPTURE && (
            <div className="mv-cover" onClick={e => e.stopPropagation()}>
              <div className="mv-cover-inner">
                <div className="mv-eyebrow">立体童话书 · 像素纸片人 · 三维 MV</div>
                <h1 className="mv-title">逃离童话镇</h1>
                <div className="mv-sub-title">Escape from Fairytale Town</div>
                <p className="mv-desc">小红帽、小美人鱼、睡美人——三个被剧本写死的女孩，这一次自己拿起猎枪。八位 AI 娘分饰八角，四十个镜头，卡在原曲实测的每一个拍点上。</p>
                <div className="mv-cast">
                  {CAST.map(([n, r]) => <div key={n} className="mv-cast-row"><b>{n}</b><span>{r}</span></div>)}
                </div>
                {err ? <div className="mv-err">{err}</div> : (
                  <button className="mv-play" disabled={!ready} onClick={start}>
                    {ready ? '▶  播放 MV' : status}
                  </button>
                )}
                <div className="mv-hint">空格 播放 / 暂停 · ← → 快进快退 · F 全屏</div>
              </div>
            </div>
          )}

          {started && !CAPTURE && (
            <div className={'mv-ctrl ' + (ui || !playing ? 'show' : '')} onClick={e => e.stopPropagation()}>
              <button className="mv-btn" onClick={toggle}>{ended ? '↻' : playing ? '❚❚' : '▶'}</button>
              <div className="mv-seek" onClick={e => { const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect(); seekTo((e.clientX - r.left) / r.width); }}>
                <div ref={seekRef} className="mv-seek-fill" />
              </div>
              <span ref={timeRef} className="mv-time">0:00 / {fmt(END)}</span>
              <span ref={shotRef} className="mv-shot" />
              <button className="mv-btn" onClick={fullscreen}>⛶</button>
            </div>
          )}
          {ended && !CAPTURE && (
            <div className="mv-end" onClick={e => { e.stopPropagation(); start(); }}>
              <div className="mv-end-title">逃离童话镇</div>
              <div className="mv-end-sub">她没有等谁来拯救。点击重播</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
