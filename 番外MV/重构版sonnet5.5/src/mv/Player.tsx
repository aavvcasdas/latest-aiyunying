import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import songUrl from '../assets/song.mp3';
import { LOOKS, LookName, makeSky, loadAtlas, Actor, CharId, Wear, clamp, lerp, rnd } from './engine';
import type { Fx, Shot, ShotCtx } from './sets';
import { SHOTS1 } from './shots1';
import { SHOTS2 } from './shots2';
import { SHOTS3 } from './shots3';
import { LINES, END, FADE_A, BEAT, T0 } from './lyrics';
import { beatPulse } from './engine';

const RAW: Shot[] = [...SHOTS1, ...SHOTS2, ...SHOTS3];
/** 卡点：每个切点吸附到最近的实拍节拍，再提前 2 帧（与《童话镇》同法），保证切在拍上且不晚于歌词 */
function snapCuts(raw: Shot[]): Shot[] {
  const C: number[] = [0];
  for (let i = 1; i < raw.length; i++) {
    const a = raw[i].a;
    const beat = T0 + Math.round((a - T0) / BEAT) * BEAT;
    let c = Math.min(beat - 0.067, a - 0.01);
    c = Math.max(c, C[i - 1] + 0.3, a - 0.55);
    C.push(c);
  }
  return raw.map((s, i) => ({ ...s, a: C[i], b: i + 1 < raw.length ? C[i + 1] : END }));
}
const SHOTS: Shot[] = snapCuts(RAW);
const W = 1280, H = 720, FPS = 30;

const defaultFx = (): Fx => ({ flash: 0, flashColor: '#fff', vignette: 0.4, shake: 0, grade: '', letterbox: 0, title: null });
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

interface Api {
  renderAt: (t: number, dt: number, frame: number) => void;
  compose: (t: number) => void;
  out: HTMLCanvasElement;
}

/** 字幕：逐词高亮，底部渐变衬底保证可读 */
function drawSubs(c: CanvasRenderingContext2D, t: number) {
  const line = LINES.find(l => t >= l.a - 0.05 && t < l.b + 0.25);
  if (!line) return;
  // 字幕不带进下一镜：到切点即收
  const nextCut = SHOTS.find(sh => sh.a > line.a + 0.01)?.a ?? END;
  if (t >= Math.min(line.b + 0.2, nextCut)) return;
  const en = line.style === 'en';
  const bg = c.createLinearGradient(0, H - 190, 0, H);
  bg.addColorStop(0, 'rgba(0,0,0,0)'); bg.addColorStop(1, 'rgba(0,0,0,0.6)');
  c.fillStyle = bg; c.fillRect(0, H - 190, W, 190);

  c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
  c.font = `${en ? 40 : 44}px ${en ? '"MV Brush","MV Cute",serif' : '"MV Cute","ZCOOL KuaiLe",sans-serif'}`;
  const sep = en ? ' ' : '';
  const words = line.w.map(x => x[1]);
  const total = c.measureText(words.join(sep)).width;
  const sepW = c.measureText(sep).width;
  let x = W / 2 - total / 2;
  const y = H - (line.en ? 112 : 72);
  words.forEach((w, i) => {
    const at = line.w[i][0];
    const on = t >= at, fresh = on && t - at < 0.25;
    c.lineWidth = 8; c.strokeStyle = 'rgba(0,0,0,0.9)'; c.strokeText(w, x, y);
    c.fillStyle = fresh ? '#ffd166' : on ? (en ? '#ffffff' : '#ffe9a8') : 'rgba(255,255,255,0.55)';
    c.fillText(w, x, y);
    x += c.measureText(w).width + sepW;
  });
  if (line.en) {
    c.font = '26px "MV Cute","ZCOOL KuaiLe",sans-serif';
    const tw = c.measureText(line.en).width;
    c.lineWidth = 6; c.strokeStyle = 'rgba(0,0,0,0.9)';
    c.strokeText(line.en, W / 2 - tw / 2, y + 50);
    c.fillStyle = 'rgba(255,230,200,0.95)';
    c.fillText(line.en, W / 2 - tw / 2, y + 50);
  }
}

export default function Player() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const outRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const progRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [err, setErr] = useState('');
  const [exporting, setExporting] = useState(false);
  const [expPct, setExpPct] = useState(0);
  const [expMode, setExpMode] = useState<'fast' | 'live'>('fast');
  const state = useRef({ t: 0, playing: false, seek: -1 });
  const api = useRef<Api | null>(null);
  const busy = useRef(false);
  const recording = useRef<(() => void) | null>(null); // 非空＝实时录制进行中
  const busyR = useRef(false);
  const lastPct = useRef(-1);

  useEffect(() => {
    let alive = true;
    const canvas = canvasRef.current!;
    const out = outRef.current!;
    const octx = out.getContext('2d')!;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    renderer.setPixelRatio(1); renderer.setSize(W, H, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
    const scene = new THREE.Scene();
    const sky = makeSky(); scene.add(sky);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x404060, 1.4); scene.add(hemi);
    const amb = new THREE.AmbientLight(0xffffff, 0.8); scene.add(amb);
    const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(5, 8, 5); scene.add(sun);
    scene.fog = new THREE.Fog(0x000000, 30, 200);
    const cam = new THREE.PerspectiveCamera(38, W / H, 0.1, 1200);
    const fx = defaultFx();
    let cur: Shot | null = null; let update: ((t: number, dt: number) => void) | null = null;
    let group: THREE.Group | null = null; let actors: Actor[] = [];
    const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3(); let camFov = 38;
    const skyMat = sky.material as THREE.ShaderMaterial;
    const curLook = { top: new THREE.Color(), hor: new THREE.Color(), low: new THREE.Color(), sunC: new THREE.Color(), ambC: new THREE.Color(), fogN: 30, fogF: 200, sunI: 2, ambI: 1.4, stars: 0 };
    let lookName: LookName = 'study'; let lookBlend = 1;
    const starsOf = (n: LookName) => (n === 'night' ? 1 : n === 'magic' ? 0.7 : n === 'black' ? 0.3 : n === 'deep' ? 0.2 : 0);
    const tickLook = (dt: number) => {
      const L = LOOKS[lookName]; lookBlend = clamp(lookBlend + dt * 3); const k = lookBlend >= 1 ? 1 : 0.15;
      curLook.top.lerp(new THREE.Color(L.top), k); curLook.hor.lerp(new THREE.Color(L.hor), k); curLook.low.lerp(new THREE.Color(L.low), k);
      curLook.sunC.lerp(new THREE.Color(L.sun), k); curLook.ambC.lerp(new THREE.Color(L.amb), k);
      curLook.fogN = lerp(curLook.fogN, L.fog[0], k); curLook.fogF = lerp(curLook.fogF, L.fog[1], k);
      curLook.sunI = lerp(curLook.sunI, L.sunI, k); curLook.ambI = lerp(curLook.ambI, L.ambI, k);
      curLook.stars = lerp(curLook.stars, starsOf(lookName), k);
      skyMat.uniforms.top.value.copy(curLook.top); skyMat.uniforms.hor.value.copy(curLook.hor); skyMat.uniforms.low.value.copy(curLook.low); skyMat.uniforms.stars.value = curLook.stars;
      const fog = scene.fog as THREE.Fog; fog.color.copy(curLook.hor); fog.near = curLook.fogN; fog.far = curLook.fogF;
      sun.color.copy(curLook.sunC); sun.intensity = curLook.sunI; sun.position.set(L.dir[0] * 20, L.dir[1] * 20, L.dir[2] * 20);
      hemi.color.copy(curLook.hor); hemi.groundColor.copy(curLook.low); hemi.intensity = curLook.ambI * 0.8;
      amb.color.copy(curLook.ambC); amb.intensity = curLook.ambI * 0.5;
    };
    const dispose = () => {
      if (group) scene.remove(group);
      group = null; update = null; actors = [];
    };
    const build = (s: Shot) => {
      dispose(); cur = s; group = new THREE.Group(); scene.add(group);
      const ctx: ShotCtx = {
        g: group, cam, fx, actors,
        actor: (id: CharId, wear: Wear = 'none') => { const a = new Actor(id, wear); actors.push(a); return a; },
        look: (px, py, pz, tx, ty, tz, fov = 38) => { camPos.set(px, py, pz); camTgt.set(tx, ty, tz); camFov = fov; },
      };
      lookName = s.look; lookBlend = 0;
      try { update = s.build(ctx); } catch (e) { console.error(e); update = null; }
    };

    /** 渲染 3D 画面（同时用于网页播放与导出） */
    const renderAt = (t: number, dt: number, frame: number) => {
      const s = SHOTS.find(x => t >= x.a && t < x.b) ?? SHOTS[SHOTS.length - 1];
      if (s !== cur) build(s);
      Object.assign(fx, defaultFx());
      try { update?.(t, dt); } catch (e) { console.error(e); }
      const sh = fx.shake * 0.08;
      cam.position.copy(camPos);
      if (sh > 0) cam.position.add(new THREE.Vector3((rnd(frame) - 0.5) * sh, (rnd(frame + 7) - 0.5) * sh, 0));
      cam.lookAt(camTgt);
      // 副歌段：每拍一次轻微推镜（呼吸感），让画面跟着节拍
      const punch = t > 76.5 && t < 101.2 ? beatPulse(t, 8) * 1.4 : 0;
      cam.fov = camFov - punch; cam.updateProjectionMatrix();
      sky.position.copy(cam.position);
      for (const a of actors) a.update(t, cam);
      tickLook(dt);
      renderer.render(scene, cam);
    };
    /** 合成：3D 画面 + 调色 + 暗角 + 闪白 + 信箱 + 字幕 */
    const compose = (t: number) => {
      octx.save();
      octx.filter = fx.grade ? fx.grade : 'none';
      octx.drawImage(canvas, 0, 0, W, H);
      octx.restore();
      octx.filter = 'none';
      const g = octx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.62);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
      octx.globalAlpha = clamp(fx.vignette); octx.fillStyle = g; octx.fillRect(0, 0, W, H); octx.globalAlpha = 1;
      if (fx.flash > 0.001) {
        octx.globalAlpha = clamp(fx.flash); octx.fillStyle = fx.flashColor;
        octx.globalCompositeOperation = 'screen'; octx.fillRect(0, 0, W, H);
        octx.globalCompositeOperation = 'source-over'; octx.globalAlpha = 1;
      }
      // Keep the full 16:9 canvas free of hard letterbox bars for export.
      drawSubs(octx, t);
    };
    api.current = { renderAt, compose, out };

    const audio = audioRef.current!;
    let last = performance.now(); let frame = 0;
    const loop = () => {
      if (!alive) return; frame = requestAnimationFrame(loop);
      const now = performance.now(); const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const st = state.current;
      if (st.seek >= 0) { st.t = st.seek; audio.currentTime = st.seek; st.seek = -1; }
      else if (st.playing) st.t = audio.currentTime;
      const t = st.t;
      audio.volume = t < FADE_A ? 1 : clamp(1 - (t - FADE_A) / (END - 0.5 - FADE_A), 0.0001, 1);
      if (st.playing && t >= END) { audio.pause(); st.playing = false; setPlaying(false); setEnded(true); }
      if (recording.current && !st.playing) recording.current();
      if (!busy.current) { renderAt(t, dt, frame); compose(t); }
      if (progRef.current) progRef.current.style.width = `${(t / END) * 100}%`;
      if (recording.current) {
        const pct = clamp(t / END);
        if (Math.abs(pct - lastPct.current) >= 0.004) { lastPct.current = pct; setExpPct(pct); }
      }
      if (timeRef.current) timeRef.current.textContent = `${fmt(t)} / ${fmt(END)}`;
    };

    (async () => {
      try {
        const fams = ['MV Cute', 'MV Brush', 'MV Hei'];
        await Promise.all(fams.map(f => document.fonts.load(`40px "${f}"`, '逃离童话镇 STOP').catch(() => null)));
        await loadAtlas();
        if (!alive) return;
        setReady(true); last = performance.now(); loop();
      } catch (e) { setErr(String(e)); }
    })();
    const fit = () => { const w = wrap.current; if (!w) return; const r = Math.min(innerWidth / W, innerHeight / H); w.style.transform = `translate(-50%,-50%) scale(${r})`; };
    fit(); addEventListener('resize', fit);
    (window as unknown as { __mv: unknown }).__mv = {
      cuts: () => SHOTS.map(x => [x.a, x.b]),
      seek: (t: number) => { state.current.seek = t; },
      ready: () => !!api.current && lookName !== undefined,
      captureAt: (t: number, frame: number) => {
        busy.current = true;
        renderAt(t, 1 / FPS, frame);
        compose(t);
      },
    };
    return () => { alive = false; cancelAnimationFrame(frame); removeEventListener('resize', fit); dispose(); renderer.dispose(); api.current = null; };
  }, []);

  const toggle = async () => {
    if (busy.current || busyR.current || recording.current) return;
    const a = audioRef.current!; const st = state.current;
    if (st.playing) { a.pause(); st.playing = false; setPlaying(false); return; }
    if (ended || st.t >= END) { st.seek = 0; setEnded(false); }
    try { await a.play(); st.playing = true; setPlaying(true); } catch { setErr('音频播放被浏览器拦截，请再点一次'); }
  };
  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (busy.current || busyR.current || recording.current) return;
    const r = e.currentTarget.getBoundingClientRect(); const u = clamp((e.clientX - r.left) / r.width);
    state.current.seek = u * END; setEnded(false);
  };

  const download = (blob: Blob, name: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = name;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 20000);
  };
  const msg = (e: unknown) => (e instanceof Error ? e.message : String(e));

  /** 快速路径：离线逐帧渲染 → WebCodecs 编码 H.264 + AAC → MP4（约 1–3 分钟） */
  const exportFast = async (a: Api) => {
    const { Muxer, ArrayBufferTarget } = await import('mp4-muxer');
    const actx = new AudioContext({ sampleRate: 48000 });
    try {
      const buf = await actx.decodeAudioData(await (await fetch(songUrl)).arrayBuffer());
      const sr = buf.sampleRate, srcCh = buf.numberOfChannels;
      const target = new ArrayBufferTarget();
      const muxer = new Muxer({
        target,
        video: { codec: 'avc', width: W, height: H },
        audio: { codec: 'opus', numberOfChannels: 2, sampleRate: sr },
        fastStart: 'in-memory',
      });
      let fatal: string | null = null;
      const vEnc = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: e => { fatal = fatal ?? `视频：${e.message}`; } });
      vEnc.configure({ codec: 'avc1.640028', width: W, height: H, bitrate: 5_000_000, framerate: FPS });
      const aEnc = new AudioEncoder({ output: (c, m) => muxer.addAudioChunk(c, m), error: e => { fatal = fatal ?? `音频：${e.message}`; } });
      aEnc.configure({ codec: 'opus', numberOfChannels: 2, sampleRate: sr, bitrate: 192_000 });

      // 音频：原曲 + 结尾淡出（与网页播放一致）
      const N = Math.min(buf.length, Math.floor(END * sr)), CH = 1024;
      const chans = [buf.getChannelData(0), buf.getChannelData(Math.min(1, srcCh - 1))];
      for (let s0 = 0; s0 < N; s0 += CH) {
        const n = Math.min(CH, N - s0);
        const data = new Float32Array(n * 2);
        for (let i = 0; i < n; i++) {
          const tt = (s0 + i) / sr;
          const g = tt < FADE_A ? 1 : clamp(1 - (tt - FADE_A) / (END - 0.5 - FADE_A), 0, 1);
          data[i] = chans[0][s0 + i] * g;
          data[n + i] = chans[1][s0 + i] * g;
        }
        const ad = new AudioData({ format: 'f32-planar', sampleRate: sr, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round((s0 / sr) * 1e6), data });
        aEnc.encode(ad); ad.close();
      }
      await aEnc.flush();
      if (fatal) throw new Error(fatal);

      // 视频：逐帧确定性渲染
      const total = Math.ceil(END * FPS);
      for (let i = 0; i < total; i++) {
        const t = i / FPS;
        a.renderAt(t, 1 / FPS, i);
        a.compose(t);
        const vf = new VideoFrame(a.out, { timestamp: Math.round((i * 1e6) / FPS), duration: Math.round(1e6 / FPS) });
        vEnc.encode(vf, { keyFrame: i % 150 === 0 });
        vf.close();
        while (vEnc.encodeQueueSize > 6) await new Promise(r => setTimeout(r, 4));
        if (i % 8 === 0) { setExpPct(i / total); await new Promise(r => setTimeout(r, 0)); }
        if (fatal) throw new Error(fatal);
      }
      await vEnc.flush();
      muxer.finalize();
      if (fatal) throw new Error(fatal);
      download(new Blob([target.buffer], { type: 'video/mp4' }), '逃离童话镇.mp4');
    } finally { actx.close(); }
  };

  /** 兜底路径：实时录制画布 + 页面音频（约 111 秒实时）。有 MP4 容器就出 MP4，否则出 WebM */
  const exportLive = async (a: Api) => {
    const audio = audioRef.current!;
    const mime = ['video/mp4', 'video/webm;codecs=h264,opus', 'video/webm;codecs=vp9,opus']
      .find(m => { try { return MediaRecorder.isTypeSupported(m); } catch { return false; } });
    if (!mime) throw new Error('本浏览器不支持 MediaRecorder');
    const vs = a.out.captureStream(FPS);
    let as: MediaStream | null = null;
    try { as = (audio as HTMLMediaElement & { captureStream?: () => MediaStream }).captureStream?.() ?? null; } catch { as = null; }
    const mixed = new MediaStream([...vs.getVideoTracks(), ...(as ? as.getAudioTracks() : [])]);
    const rec = new MediaRecorder(mixed, { mimeType: mime, videoBitsPerSecond: 6_000_000, audioBitsPerSecond: 192_000 });
    const chunks: Blob[] = [];
    rec.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };
    const stopped = new Promise<void>((res, rej) => { rec.onstop = () => res(); rec.onerror = () => rej(new Error('录制中断')); });
    audio.pause();
    state.current.seek = 0; state.current.t = 0; lastPct.current = 0;
    audio.currentTime = 0;
    rec.start(1000);
    try {
      await audio.play();
      state.current.playing = true; setPlaying(true);
      // Assign only after play() resolves: otherwise the RAF loop can observe
      // recording.current while playing is still false and stop an empty recording.
      recording.current = () => { try { if (rec.state !== 'inactive') rec.stop(); } catch { /* noop */ } };
      await stopped;
    } finally {
      recording.current = null;
      if (rec.state !== 'inactive') { try { rec.stop(); } catch { /* noop */ } }
    }
    const blob = new Blob(chunks, { type: mime.split(';')[0] });
    if (blob.size < 4096) throw new Error('录制数据为空');
    const isMp4 = mime.includes('mp4');
    download(blob, `逃离童话镇.${isMp4 ? 'mp4' : 'webm'}`);
    if (!isMp4) setErr('本机浏览器不支持 MP4 封装，已导出 WebM 视频（可正常播放与上传）');
  };

  const exportMp4 = async () => {
    const a = api.current; if (!a || busy.current || busyR.current || exporting) return;
    const audio = audioRef.current!; audio.pause(); state.current.playing = false; setPlaying(false);
    setExporting(true); setExpPct(0); lastPct.current = -1; setErr('');
    // 能力探测：H.264 + AAC 都可用才走快速路径（Windows / macOS Chrome/Edge 通常满足）
    let fast = false;
    if ('VideoEncoder' in window && 'AudioEncoder' in window && 'VideoFrame' in window) {
      try {
        const [v, au] = await Promise.all([
          VideoEncoder.isConfigSupported({ codec: 'avc1.640028', width: W, height: H, bitrate: 5_000_000, framerate: FPS }),
          AudioEncoder.isConfigSupported({ codec: 'opus', numberOfChannels: 2, sampleRate: 48000, bitrate: 192_000 }),
        ]);
        fast = !!v.supported && !!au.supported;
      } catch { fast = false; }
    }
    try {
      if (fast) {
        setExpMode('fast'); busy.current = true;
        try { await exportFast(a); } finally { busy.current = false; }
      } else {
        setExpMode('live'); busyR.current = true;
        try { await exportLive(a); } finally { busyR.current = false; }
      }
      setExpPct(1);
    } catch (e) {
      if (fast) {
        // 快速路径失败 → 实时录制兜底
        setErr(`快速导出不可用（${msg(e)}），已改用实时录制`);
        setExpMode('live'); setExpPct(0); lastPct.current = -1; busyR.current = true;
        try { await exportLive(a); setErr(''); setExpPct(1); } catch (e2) { setErr(`导出失败：${msg(e2)}`); } finally { busyR.current = false; }
      } else setErr(`导出失败：${msg(e)}`);
    } finally {
      setExporting(false);
      state.current.t = 0; state.current.seek = 0; setEnded(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black overflow-hidden select-none">
      <div ref={wrap} className="mv-stage" style={{ width: W, height: H }}>
        <canvas ref={canvasRef} width={W} height={H} className="absolute left-0 top-0 opacity-0 pointer-events-none" />
        <canvas ref={outRef} width={W} height={H} className="block w-full h-full" />
        <div className="mv-ctrl">
          <button onClick={toggle} className="mv-btn" disabled={exporting}>{playing ? '❚❚' : '▶'}</button>
          <div className="mv-prog" onClick={seek}><div ref={progRef} className="mv-prog-fill" /></div>
          <span ref={timeRef} className="mv-time">0:00 / 1:51</span>
          <button onClick={exportMp4} disabled={!ready || exporting || playing} className="mv-export">
            {exporting ? `导出中 ${Math.round(expPct * 100)}%` : '导出 MP4'}
          </button>
        </div>
        {err && !exporting && <div className="mv-err">{err}</div>}
        {exporting && (
          <div className="mv-exporting">
            <div className="mv-exp-title">{expMode === 'fast' ? '正在逐帧渲染导出 MP4…' : '正在实时录制导出…'}</div>
            <div className="mv-exp-bar"><div style={{ width: `${expPct * 100}%` }} /></div>
            <div className="mv-exp-sub">{expMode === 'fast' ? '比实时更快，完成后会自动下载' : '请保持此页面打开、不要切换标签页（约 2 分钟）'}</div>
          </div>
        )}
        {!playing && !exporting && (
          <div className="mv-cover" onClick={toggle}>
            <div className="mv-cover-title">逃离童话镇</div>
            <div className="mv-cover-sub">立体童话书 MV · 她自己写的结局</div>
            <div className="mv-cover-play">{ready ? (ended ? '↻ 再看一遍' : '▶ 点击播放') : err ? err : '素材加载中…'}</div>
            <div className="mv-cover-cast">主演：本鲸 · 豆包 · 小克 · 龙娘 · 狐狸 · Kimi · 猫 · 千问</div>
          </div>
        )}
      </div>
      <audio ref={audioRef} src={songUrl} preload="auto" />
    </div>
  );
}
