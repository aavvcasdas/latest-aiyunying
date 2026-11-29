// Run from repository root after starting the adjacent Vite app on port 5180.
// node 交付/逃离童话镇_neno_opus5.5max/render.mjs --check
// node 交付/逃离童话镇_neno_opus5.5max/render.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn, execFileSync} from 'node:child_process';
import {once} from 'node:events';
import crypto from 'node:crypto';
import puppeteer from 'puppeteer-core';
import chromium, {inflate} from '@sparticuz/chromium';

const DIR=path.dirname(fileURLToPath(import.meta.url));
const ROOT=path.resolve(DIR,'../..');
const TMP='/tmp/escape-neno-render';
const OUT=path.join(DIR,'成片');
fs.mkdirSync(TMP,{recursive:true}); fs.mkdirSync(OUT,{recursive:true});
const bin=path.join(ROOT,'node_modules/@remotion/compositor-linux-x64-gnu');
const libs=await inflate(path.join(ROOT,'node_modules/@sparticuz/chromium/bin/al2023.tar.br'));
const env={...process.env,LD_LIBRARY_PATH:`${bin}:${libs}/lib:${process.env.LD_LIBRARY_PATH||''}`};
const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),env,headless:true,
 args:[...chromium.args,'--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'],
 defaultViewport:{width:1280,height:720,deviceScaleFactor:1}});
const page=await browser.newPage();
const errors=[];
page.on('pageerror',e=>{errors.push(String(e));console.error('PAGE_ERROR',String(e));});
page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(`HTTP ${r.status()} ${r.url()}`);});
try {
 await page.goto('http://127.0.0.1:5180/?capture',{waitUntil:'networkidle0',timeout:180000});
 await page.waitForFunction(()=>!!window.__mv,{timeout:180000});
 await page.evaluate(()=>document.fonts.ready);
 const meta=await page.evaluate(()=>({duration:window.__mv.duration,shots:window.__mv.shots,lines:window.__mv.lines,
  fonts:['Brush','Cute','Hei','Serif'].map(n=>document.fonts.check(`32px "MV ${n}"`)),
  viewport:document.querySelector('.mv-view').getBoundingClientRect().toJSON(),
  stage:document.querySelector('.mv-stage').getBoundingClientRect().toJSON(),
  bandBackground:getComputedStyle(document.querySelector('.mv-band')).backgroundImage,
  texts:window.__renderTexts||[]}));
 if(meta.duration!==111.5||meta.fonts.some(v=>!v)||meta.viewport.height!==720||meta.viewport.width!==1280||meta.bandBackground!=='none')throw new Error('Export geometry/font preflight failed: '+JSON.stringify(meta));
 fs.writeFileSync(path.join(TMP,'meta.json'),JSON.stringify(meta,null,2));
 // Validate actual text including dynamically built 3D text against the real font cmap.
 const glyphs=[...new Set((meta.texts.join('')+meta.lines.map(l=>l.w.map(w=>w[1]).join('')+(l.tr||'')).join('')).replace(/\s/g,''))].join('');
 fs.writeFileSync(path.join(TMP,'glyphs.txt'),glyphs);
 execFileSync('python3',['-c',`from fontTools.ttLib import TTFont
from pathlib import Path
f=TTFont(${JSON.stringify(path.join(DIR,'源码/public/mv/fonts/ZCOOLKuaiLe-Regular.ttf'))})
c=set().union(*(set(t.cmap) for t in f['cmap'].tables))
s=Path(${JSON.stringify(path.join(TMP,'glyphs.txt'))}).read_text()
m=[x for x in s if ord(x) not in c]
assert not m, 'Missing glyphs: '+''.join(m)
print('GLYPHS_OK',len(s))`],{stdio:'inherit'});
 for(const t of [4,31,52,67,88,105]){
  await page.evaluate(t=>window.__mv.seek(t),t);
  await page.screenshot({path:path.join(TMP,`check-${t}.png`),type:'png'});
 }
 // Same timestamp forward/reverse must produce identical pixels and subtitle DOM.
 async function frame(t){await page.evaluate(t=>window.__mv.seek(t),t);return page.screenshot({type:'png'});}
 const a=crypto.createHash('sha256').update(await frame(31)).digest('hex');
 await frame(88);const b=crypto.createHash('sha256').update(await frame(31)).digest('hex');
 if(a!==b)throw new Error('Non-deterministic seek at 31 seconds');
 if(errors.length)throw new Error(errors.join('\n'));
 if(process.argv.includes('--check')) {console.log('CHECK_OK',JSON.stringify({duration:meta.duration,shots:meta.shots.length,determinism:true}));}
 else {
  console.log('MIX_START');
  const mix=await page.evaluate(()=>window.__mv.mix());
  fs.writeFileSync(path.join(TMP,'mix.wav'),Buffer.from(mix.split(',')[1],'base64'));
  console.log('MIX_OK');
  const output=path.join(OUT,'逃离童话镇_neno_opus5.5max_无黑边字幕版.mp4');
  const log=fs.openSync(path.join(TMP,'ffmpeg.log'),'w');
  const ff=spawn(path.join(bin,'ffmpeg'),['-y','-f','image2pipe','-vcodec','png','-r','30','-i','pipe:0','-i',path.join(TMP,'mix.wav'),'-map','0:v:0','-map','1:a:0','-c:v','libx264','-preset','fast','-crf','16','-maxrate','12000k','-bufsize','24000k','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t','111.5','-movflags','+faststart',output],{env,stdio:['pipe','ignore',log]});
  let ffError;ff.on('error',e=>{ffError=e;});ff.stdin.on('error',e=>{ffError=e;});
  const done=once(ff,'exit');
  const total=Math.round(meta.duration*30);
  for(let i=0;i<total;i++){
   if(ffError)throw ffError;
   await page.evaluate(t=>window.__mv.seek(t),i/30);
   const png=await page.screenshot({type:'png',captureBeyondViewport:false});
   if(!ff.stdin.write(png))await once(ff.stdin,'drain');
   if(i%150===0)console.log('FRAME',i,'/',total,new Date().toISOString());
   if(errors.length)throw new Error(errors.join('\n'));
  }
  ff.stdin.end();const [code]=await done;fs.closeSync(log);
  if(code!==0)throw new Error('FFmpeg failed '+code);
  const probe=JSON.parse(execFileSync(path.join(bin,'ffprobe'),['-v','error','-show_streams','-show_format','-of','json',output],{env,encoding:'utf8'}));
  const video=probe.streams.find(s=>s.codec_type==='video'),audio=probe.streams.find(s=>s.codec_type==='audio');
  if(!audio||video.width!==1280||video.height!==720||Number(video.nb_frames)!==3345||Math.abs(Number(probe.format.duration)-111.5)>0.1)throw new Error('Bad encoded output');
  if(fs.statSync(output).size>=100*1024*1024)throw new Error('Output exceeds repository single-file cap');
  fs.writeFileSync(path.join(OUT,'qa.json'),JSON.stringify({schema:1,output:path.basename(output),sha256:crypto.createHash('sha256').update(fs.readFileSync(output)).digest('hex'),bytes:fs.statSync(output).size,width:1280,height:720,fps:30,frames:3345,duration:Number(probe.format.duration),audio:{codec:audio.codec_name,sampleRate:audio.sample_rate,channels:audio.channels,mix:'source song 0–111.5s + upstream cue-driven synthesized SFX; upstream mixdown fade'},sourceAudioDuration:212.2713,deterministicSeek31s:true,fullFrameViewport:true,captionBackground:'none',glyphCount:glyphs.length,browserErrors:errors,human_sign_off:false,full_listening_review:false,shots:meta.shots},null,2)+'\n');
  console.log('RENDER_OK',output,fs.statSync(output).size);
 }
} finally {await browser.close();}
