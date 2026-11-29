import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const DIR=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(DIR,'../..');
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const provenance=JSON.parse(fs.readFileSync(path.join(DIR,'来源.json'),'utf8'));
for(const dep of provenance.sharedDependencies)assert.equal(sha(path.join(ROOT,dep.path)),dep.sha256,dep.path);
const player=fs.readFileSync(path.join(DIR,'源码/src/mv/Player.tsx'),'utf8');
assert.match(player,/fx\.letterbox = 0;/);
assert.ok(!player.includes('octx.fillRect(0, 0, W, lb)'));
assert.match(player,/drawSubs\(octx, t\)/);
assert.match(player,/natural > W \* 0.92/);
assert.match(player,/restoreState\(\)/);
assert.match(player,/if\(!CAPTURE\)/);
assert.ok(!player.includes('nextCut'));
assert.ok(!player.includes('.catch(() => null)'));
const engine=fs.readFileSync(path.join(DIR,'源码/src/mv/engine.ts'),'utf8');
assert.ok(!engine.includes('Math.random()'));
assert.match(engine,/localOpacityMaterial/);
const qaFile=path.join(DIR,'成片/qa.json');
if(fs.existsSync(qaFile)){
 const qa=JSON.parse(fs.readFileSync(qaFile,'utf8'));
 assert.equal(sha(path.join(DIR,'成片',qa.output)),qa.sha256);
 assert.equal(qa.frames,3345);assert.equal(qa.duration,111.5);
 assert.equal(qa.width,1280);assert.equal(qa.height,720);
 assert.equal(qa.letterbox,false);assert.equal(qa.audio.codec,'aac');
 assert.deepEqual(qa.browserErrors,[]);assert.equal(qa.human_sign_off,false);
 assert.equal(qa.rasterTolerance.checks.length,24);
 for(const c of qa.rasterTolerance.checks){assert.ok(c.mean<=0.001);assert.ok(c.max<=16);}
 if(qa.fullDecodePassed){
  assert.equal(qa.sixFrameSheets,24);assert.equal(qa.sampledFrames,144);assert.equal(qa.subtitles,30);
  assert.equal(qa.edgeScan.decodedFrames,3345);assert.deepEqual(qa.edgeScan.unreviewedCandidates,[]);
  for(const w of qa.audioVerification.windows){assert.ok(w.zeroLagCorrelation>.98);assert.equal(w.bestLagSamples,0);}
  const fingerprints=JSON.parse(fs.readFileSync(path.join(DIR,'成片',qa.sourceFingerprint),'utf8'));
  for(const [p,hash] of Object.entries(fingerprints))assert.equal(sha(path.join(DIR,p)),hash,p);
  for(const [id,frames] of Object.entries(qa.sixFrameIndices)){
   const [_,a,b]=qa.shots.find(s=>s[0]===id);
   assert.equal(frames.length,6);for(const f of frames)assert.ok(f/30>=a-1e-8 && f/30<b);
   assert.ok(fs.existsSync(path.join(DIR,'成片/逐镜六帧',id+'.jpg')));
  }
 }
}
console.log('SONNET_REBUILD_CHECK_OK · source dependencies, caption/letterbox path, capture state'+(fs.existsSync(qaFile)?', video hash and stream metadata':''));
