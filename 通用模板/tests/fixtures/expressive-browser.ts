// Tiny synthetic WebGL checks only; no movie, audio mux, or image files written.
import * as THREE from 'three';
import React from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {LyricBar, DialogBar} from '../../engine/subtitles';
import { FilmEngine, castPreflight } from '../../engine/engine';
import { loadAtlas } from '../../engine/actors';
import { planByCues } from '../../engine/timeline';
import { loadFonts, fontCss } from '../../engine/fonts';
import { SpatialPost } from '../../engine/post';
import { EXPRESSIVE_SHOT } from '../../样板/mv/shots/expressive';

declare global { interface Window { __expressiveQA: Promise<unknown> } }
window.__expressiveQA = (async () => {
  await Promise.all([loadFonts(), loadFonts('serif')]);
  if (!document.fonts.check(`24px ${fontCss('serif')}`, '明天你好')) throw new Error('serif not ready');
  const host=document.createElement('div');host.style.cssText=`position:relative;width:640px;height:360px;font-family:${fontCss('serif')}`;document.body.append(host);
  const root=createRoot(host);
  flushSync(()=>root.render(React.createElement(LyricBar,{text:'这是测试长句换行的歌词。明天你好，我们慢慢走，也记得抬头看看天。',cue:{i:0,p:.5,age:1},fps:30,S:1/3,layout:{anchor:'top',align:'left',inset:30,maxWidth:600,treatment:'plain'}})));
  const spans=host.querySelectorAll('span'), a=spans[0].getBoundingClientRect(),b=spans[1].getBoundingClientRect(),container=host.getBoundingClientRect();
  if(a.x!==b.x||a.y!==b.y||a.width!==b.width||a.height!==b.height)throw new Error('lyric highlight wrapping mismatch');
  if(a.right>container.right||a.bottom>container.bottom||a.left<container.left)throw new Error('subtitle overflow');
  flushSync(()=>root.render(React.createElement(DialogBar,{text:'对话字幕也可以在上方。',cue:{i:0,p:.5,age:1},fps:30,S:1/3,who:null,face:null,atlas:null,layout:{anchor:'top',align:'right',inset:30}})));
  const dialog=host.firstElementChild as HTMLElement;
  if(getComputedStyle(dialog).justifyContent!=='flex-start'||getComputedStyle(dialog).alignItems!=='flex-end')throw new Error('dialog placement ignored');
  root.unmount();host.remove();
  const atlas = await loadAtlas();
  const tl = planByCues([0],[2],[{id:'EX'}],{tail:0,lead:0,minGap:0,beat:'none'});
  const report = castPreflight([EXPRESSIVE_SHOT],tl,atlas);
  if (report.problems.length) throw new Error(report.problems.join('\n'));
  const canvas = document.getElementById('qa') as HTMLCanvasElement;
  const engine = new FilmEngine(canvas,192,108,atlas,[EXPRESSIVE_SHOT]);
  const gl = engine.renderer.getContext();
  const read = () => { const b=new Uint8Array(192*108*4);gl.readPixels(0,0,192,108,gl.RGBA,gl.UNSIGNED_BYTE,b);let hash=2166136261;for(const v of b)hash=Math.imul(hash^v,16777619);return hash>>>0; };
  const frames=[0,15,30,33,36,45,59], hashes = new Map<number,number>();
  for(const f of frames){engine.render(f,tl);hashes.set(f,read());}
  for(const f of [59,0,36,15,45,33,30]){engine.render(f,tl);if(read()!==hashes.get(f))throw new Error(`pixel order mismatch ${f}`);}
  // Fresh engine/page history must agree, not just repeated queries on one instance.
  engine.dispose();
  const fresh=new FilmEngine(canvas,192,108,atlas,[EXPRESSIVE_SHOT]);
  for(const f of [36,0,59]){fresh.render(f,tl);if(read()!==hashes.get(f))throw new Error(`fresh engine mismatch ${f}`);}
  fresh.dispose();
  // Independent known synthetic scene: effects must actually alter pixels.
  const renderer = new THREE.WebGLRenderer({canvas,preserveDrawingBuffer:true});renderer.setSize(192,108,false);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x101820);
  const camera=new THREE.PerspectiveCamera(45,192/108,.1,50);camera.position.z=7;
  const near=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.5,1.5),new THREE.MeshBasicMaterial({color:0xffffff}));scene.add(near);
  const far=new THREE.Mesh(new THREE.BoxGeometry(3,3,1),new THREE.MeshBasicMaterial({color:0xe4b067}));far.position.set(2,0,-5);scene.add(far);
  const post=new SpatialPost(192,108);
  post.render(renderer,scene,camera,{});const identity=read();
  const changed:Record<string,number>={};
  for(const [name,settings] of Object.entries({dof:{focus:2,focusRange:.1,aperture:12},bloom:{bloom:1,threshold:.2,radius:8},grade:{saturation:0,contrast:1.2},outline:{outline:1},vignette:{vignette:.8}})){
    post.render(renderer,scene,camera,settings);changed[name]=read();if(changed[name]===identity)throw new Error(`${name} had no pixel effect`);
  }
  post.render(renderer,scene,camera,{});if(read()!==identity)throw new Error('post settings leaked');
  if(gl.getError()!==gl.NO_ERROR)throw new Error('WebGL error');
  post.dispose();renderer.dispose();
  return {font:'both loaded',subtitles:'layout and multiline highlight passed',frames:frames.length,order:'identical',fresh:'identical',preflight:report.problems,effects:Object.keys(changed),media_written:false};
})();
