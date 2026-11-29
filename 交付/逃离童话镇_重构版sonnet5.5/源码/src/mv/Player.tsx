import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import songUrl from '../../../../逃离童话镇_neno_opus5.5max/源码/public/audio/song.mp3';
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
  const line = LINES.find(l => t >= l.a && t < l.b);
  if (!line) return;
  const en = line.style === 'en';
  const bg = c.createLinearGradient(0, H - 190, 0, H);
  bg.addColorStop(0, 'rgba(0,0,0,0)'); bg.addColorStop(1, 'rgba(0,0,0,0.25)');
  c.fillStyle = bg; c.fillRect(0, H - 190, W, 190);

  c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
  c.font = `${en ? 40 : 44}px ${en ? '"MV Brush","MV Cute",serif' : '"MV Cute","ZCOOL KuaiLe",sans-serif'}`;
  const sep = en ? ' ' : '';
  const words = line.w.map(x => x[1]);
  const natural = c.measureText(words.join(sep)).width;
  if (natural > W * 0.92) c.font = c.font.replace(/^[0-9.]+px/, `${(en ? 40 : 44) * W * 0.92 / natural}px`);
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

const CAPTURE=new URLSearchParams(location.search).has('capture');
export default function Player(){
  const wrap=useRef<HTMLDivElement>(null),canvasRef=useRef<HTMLCanvasElement>(null),outRef=useRef<HTMLCanvasElement>(null),audioRef=useRef<HTMLAudioElement>(null);
  const [ready,setReady]=useState(false),[err,setErr]=useState('');
  useEffect(()=>{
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
      const L = LOOKS[lookName]; lookBlend = clamp(lookBlend + dt * 3); const k = 1;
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
    let restoreState = () => {};
    const snapshot = (g: THREE.Group, list: Actor[]) => {
      const resets: (() => void)[] = [];
      g.traverse(o => {
        const p=o.position.clone(), q=o.quaternion.clone(), s=o.scale.clone(), v=o.visible;
        resets.push(()=>{o.position.copy(p);o.quaternion.copy(q);o.scale.copy(s);o.visible=v;});
        const object=o as THREE.Mesh;
        const materials=object.material ? (Array.isArray(object.material)?object.material:[object.material]) : [];
        for(const material of materials){
          const m=material as THREE.MeshBasicMaterial & {rotation?:number};
          const opacity=m.opacity, color=m.color?.clone(), rotation=m.rotation;
          resets.push(()=>{m.opacity=opacity;if(color)m.color.copy(color);if(rotation!==undefined)m.rotation=rotation;});
        }
      });
      for(const a of list){
        const record=a as unknown as Record<string,unknown>;
        const values=Object.fromEntries(['wear','sil','flip','px','bob','faceCam','yaw','mode'].map(k=>[k,record[k]]));
        resets.push(()=>Object.assign(record,values));
      }
      return ()=>resets.forEach(f=>f());
    };
    const build = (s: Shot) => {
      dispose(); cur = s; group = new THREE.Group(); scene.add(group);
      const ctx: ShotCtx = {
        g: group, cam, fx, actors,
        actor: (id: CharId, wear: Wear = 'none') => { const a = new Actor(id, wear); actors.push(a); return a; },
        look: (px, py, pz, tx, ty, tz, fov = 38) => { camPos.set(px, py, pz); camTgt.set(tx, ty, tz); camFov = fov; },
      };
      lookName = s.look; lookBlend = 0;
      update = s.build(ctx);
      restoreState = snapshot(group, actors);
    };

    /** 渲染 3D 画面（同时用于网页播放与导出） */
    const renderAt = (t: number, dt: number, frame: number) => {
      const s = SHOTS.find(x => t >= x.a && t < x.b) ?? SHOTS[SHOTS.length - 1];
      if (s !== cur) build(s);
      Object.assign(fx, defaultFx());
      restoreState();
      cam.position.set(0, 0, 10); cam.lookAt(0, 0, 0);
      update?.(t, dt);
      cam.position.copy(camPos); cam.lookAt(camTgt);
      restoreState(); update?.(t, dt);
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
      // User requested no letterbox: composite the full 1280x720 scene.
      fx.letterbox = 0;
      drawSubs(octx, t);
    };

    let alive=true, frame=0, loaded=false;
    const seek = (t:number) => { if(!loaded) throw new Error('Assets not ready'); renderAt(Math.max(0,Math.min(END-1/FPS,t)),1/FPS,Math.round(t*FPS)); compose(t); };
    const tick = () => { if(!alive)return; if(!CAPTURE){ const audio=audioRef.current!; const t=Math.min(audio.currentTime,END-1/FPS); seek(t); audio.volume=t<FADE_A?1:clamp(1-(t-FADE_A)/(END-.5-FADE_A)); frame=requestAnimationFrame(tick); } };
    (async()=>{
      await Promise.all(['MV Cute','MV Brush','MV Hei'].map(f=>document.fonts.load(`40px "${f}"`,'逃离童话镇 STOP')));
      await loadAtlas();
      if(!alive)return;
      loaded=true;
      (window as unknown as {__FILM__:unknown}).__FILM__={ready:()=>loaded,duration:END,fps:FPS,shots:SHOTS.map((s,i)=>[`S${String(i+1).padStart(2,'0')}`,s.a,s.b]),lines:LINES,render:seek,png:()=>out.toDataURL('image/png')};
      seek(0); setReady(true); tick();
    })().catch(e=>{setErr(String(e));console.error(e);});
    const fit=()=>{const w=wrap.current;if(w)w.style.transform=`translate(-50%,-50%) scale(${Math.min(innerWidth/W,innerHeight/H)})`;};
    fit();addEventListener('resize',fit);
    return()=>{alive=false;cancelAnimationFrame(frame);removeEventListener('resize',fit);dispose();renderer.dispose();};
  },[]);
  return <div><div ref={wrap} className="mv-stage" style={{width:W,height:H}}>
    <canvas ref={canvasRef} width={W} height={H} style={{display:'none'}}/>
    <canvas ref={outRef} width={W} height={H} style={{display:'block'}}/>
    {!CAPTURE && <div className="mv-ctrl"><button className="mv-btn" disabled={!ready} onClick={()=>{const a=audioRef.current!;if(a.paused)void a.play().catch(e=>setErr(String(e)));else a.pause();}}>播放 / 暂停</button><input type="range" min="0" max={END} step=".033333" defaultValue="0" onChange={e=>{audioRef.current!.currentTime=Number(e.target.value);}}/>{err}</div>}
  </div><audio ref={audioRef} src={songUrl} preload="auto"/></div>;
}
