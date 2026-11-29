// Start the adjacent Vite app on 5181, then run from repo root with optional --check.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
import crypto from 'node:crypto';
import pngjs from 'pngjs';
const {PNG}=pngjs;
import puppeteer from 'puppeteer-core';
import chromium,{inflate} from '@sparticuz/chromium';
const DIR=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(DIR,'../..');
const TMP='/tmp/sonnet-rebuild-render',OUT=path.join(DIR,'成片');
fs.mkdirSync(TMP,{recursive:true});fs.mkdirSync(OUT,{recursive:true});
const BIN=path.join(ROOT,'node_modules/@remotion/compositor-linux-x64-gnu');
const lib=await inflate(path.join(ROOT,'node_modules/@sparticuz/chromium/bin/al2023.tar.br'));
const env={...process.env,LD_LIBRARY_PATH:`${BIN}:${lib}/lib:${process.env.LD_LIBRARY_PATH||''}`};
const browser=await puppeteer.launch({executablePath:await chromium.executablePath(),env,headless:true,args:[...chromium.args,'--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'],defaultViewport:{width:1280,height:720,deviceScaleFactor:1}});
const page=await browser.newPage(),errors=[];
page.on('pageerror',e=>{errors.push(String(e));console.error('PAGE_ERROR',String(e));});
page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(`HTTP ${r.status()} ${r.url()}`);});
await page.evaluateOnNewDocument(()=>{
 window.__renderTexts=new Set();
 for(const method of ['fillText','strokeText']){
  const original=CanvasRenderingContext2D.prototype[method];
  CanvasRenderingContext2D.prototype[method]=function(...args){window.__renderTexts.add(String(args[0]));return original.apply(this,args);};
 }
});
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
try{
 await page.goto('http://127.0.0.1:5181/?capture',{waitUntil:'networkidle0',timeout:180000});
 await page.waitForFunction(()=>window.__FILM__?.ready(),{timeout:180000});
 await page.evaluate(()=>document.fonts.ready);
 const meta=await page.evaluate(()=>({duration:window.__FILM__.duration,shots:window.__FILM__.shots,lines:window.__FILM__.lines,fonts:['Cute','Brush','Hei'].map(n=>document.fonts.check(`40px "MV ${n}"`))}));
 if(meta.duration!==111.5||meta.fonts.some(x=>!x))throw new Error('Timeline/font preflight failed');
 async function frame(t){const png=await page.evaluate(t=>{window.__FILM__.render(t);return window.__FILM__.png();},t);return Buffer.from(png.split(',')[1],'base64');}
 // Check every shot in forward/reverse order, not only one lucky frame.
 const checkpoints=meta.shots.map(([id,a,b])=>({id,t:(a+Math.min(meta.duration,b))/2}));
 const first={};for(const c of checkpoints){const png=await frame(c.t);first[c.id]=sha(png);fs.writeFileSync(path.join(TMP,`forward-${c.id}.png`),png);}
 const rasterChecks=[];
 for(const c of [...checkpoints].reverse()){
  const png=await frame(c.t),old=fs.readFileSync(path.join(TMP,`forward-${c.id}.png`));
  const a=PNG.sync.read(old),b=PNG.sync.read(png);let sum=0,max=0,above16=0;
  for(let i=0;i<a.data.length;i++){if(i%4===3)continue;const d=Math.abs(a.data[i]-b.data[i]);sum+=d;max=Math.max(max,d);if(d>16)above16++;}
  const mean=sum/(1280*720*3);rasterChecks.push({id:c.id,exact:sha(png)===first[c.id],mean,max,channelsAbove16:above16});
  if(mean>0.001||above16){fs.writeFileSync(path.join(TMP,`reverse-${c.id}.png`),png);throw new Error('Seek state differs '+JSON.stringify(rasterChecks.at(-1)));}
 }
 fs.writeFileSync(path.join(TMP,'determinism.json'),JSON.stringify(rasterChecks,null,2));
 const texts=await page.evaluate(()=>[...window.__renderTexts]);
 const glyphs=[...new Set(texts.join('').replace(/\s/g,''))].join('');
 fs.writeFileSync(path.join(TMP,'glyphs.txt'),glyphs);
 const font=path.resolve(DIR,'../逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/ZCOOLKuaiLe-Regular.ttf');
 execFileSync('python3',['-c',`from fontTools.ttLib import TTFont
from pathlib import Path
f=TTFont(${JSON.stringify(font)})
c=set().union(*(set(t.cmap) for t in f['cmap'].tables))
s=Path(${JSON.stringify(path.join(TMP,'glyphs.txt'))}).read_text()
m=[x for x in s if ord(x) not in c]
assert not m, 'Missing glyphs: '+''.join(m)
print('GLYPHS_OK',len(s))`],{stdio:'inherit'});
 fs.writeFileSync(path.join(TMP,'meta.json'),JSON.stringify(meta,null,2));
 for(const t of [4,22,31,52,67,88,105])fs.writeFileSync(path.join(TMP,`check-${t}.png`),await frame(t));
 if(errors.length)throw new Error(errors.join('\n'));
 console.log('CHECK_OK',JSON.stringify({duration:meta.duration,shots:meta.shots.length,determinism:'all shots forward/reverse',glyphs:glyphs.length}));
 if(!process.argv.includes('--check')){
  const output=path.join(OUT,'逃离童话镇_重构版sonnet5.5_无黑边字幕版.mp4');
  execFileSync('python3',[path.join(DIR,'音轨.py')],{env,stdio:'inherit'});
  const song=path.join(TMP,'mix.wav');
  const log=fs.openSync(path.join(TMP,'ffmpeg.log'),'w');
  const ff=spawn(path.join(BIN,'ffmpeg'),['-y','-f','image2pipe','-vcodec','png','-r','30','-i','pipe:0','-i',song,'-map','0:v:0','-map','1:a:0','-c:v','libx264','-preset','fast','-crf','18','-maxrate','6000k','-bufsize','12000k','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t','111.5','-movflags','+faststart',output],{env,stdio:['pipe','ignore',log]});
  let ffError;ff.on('error',e=>{ffError=e;});ff.stdin.on('error',e=>{ffError=e;});const done=once(ff,'exit');
  for(let i=0;i<3345;i++){
   if(ffError)throw ffError;
   if(!ff.stdin.write(await frame(i/30)))await once(ff.stdin,'drain');
   if(i%150===0)console.log('FRAME',i,'/ 3345',new Date().toISOString());
   if(errors.length)throw new Error(errors.join('\n'));
  }
  ff.stdin.end();const [code]=await done;fs.closeSync(log);if(code!==0)throw new Error('FFmpeg failed '+code);
  const probe=JSON.parse(execFileSync(path.join(BIN,'ffprobe'),['-v','error','-show_streams','-show_format','-of','json',output],{env,encoding:'utf8'}));
  const v=probe.streams.find(s=>s.codec_type==='video'),a=probe.streams.find(s=>s.codec_type==='audio');
  if(!a||v.width!==1280||v.height!==720||Number(v.nb_frames)!==3345||Math.abs(Number(probe.format.duration)-111.5)>.1)throw new Error('Encoded output invalid');
  const bytes=fs.statSync(output).size;if(bytes>=100*1024**2)throw new Error('Output exceeds single-file cap');
  fs.writeFileSync(path.join(OUT,'qa.json'),JSON.stringify({schema:1,output:path.basename(output),sha256:sha(fs.readFileSync(output)),bytes,width:1280,height:720,fps:30,frames:3345,duration:Number(probe.format.duration),audio:{codec:a.codec_name,sampleRate:a.sample_rate,channels:a.channels,mix:'matching original song 0–111.5s, linear fade 104.2–111.0s; no added SFX in this source'},sourceAudioDuration:212.2713,deterministicSeekAllShots:true,rasterTolerance:{meanAbsoluteChannelError:0.001,maxChannelError:16,checks:rasterChecks},fullFrameViewport:true,letterbox:false,burnedInSubtitles:true,glyphCount:glyphs.length,browserErrors:errors,human_sign_off:false,full_listening_review:false,shots:meta.shots},null,2)+'\n');
  console.log('RENDER_OK',output,bytes);
 }
}finally{await browser.close();}
