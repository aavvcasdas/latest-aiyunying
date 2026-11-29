// Check the adapted app and its downloaded dependencies without writing to 番外MV.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const dir=path.dirname(fileURLToPath(import.meta.url));
const src=path.join(dir,'源码');
const source=JSON.parse(fs.readFileSync(path.join(dir,'来源.json'),'utf8'));
for(const a of source.assets){
 const b=fs.readFileSync(path.join(src,a.target));
 assert.equal(crypto.createHash('sha256').update(b).digest('hex'),a.sha256,a.target);
}
const css=fs.readFileSync(path.join(src,'src/app/globals.css'),'utf8');
assert.match(css,/\.mv-view\s*\{ height: 100%; \}/);
assert.match(css,/\.mv-band\s*\{[^}]*background: none;/);
assert.match(css,/\.mv-sec, \.mv-bar \{ display: none !important;/);
assert.match(css,/\.mv-grain \{ display: none;/);
const player=fs.readFileSync(path.join(src,'src/components/mv/MVStudio.tsx'),'utf8');
assert.match(player,/if \(!CAPTURE\) raf = requestAnimationFrame\(loop\);/);
assert.match(player,/sub\.scrollWidth > available/);
assert.ok(!/document\.fonts\.load\([^\n]*\.catch\(/.test(player), 'Font load errors must propagate');
const qa=path.join(dir,'成片/qa.json');
if(fs.existsSync(qa)){
 const q=JSON.parse(fs.readFileSync(qa,'utf8'));
 const b=fs.readFileSync(path.join(dir,'成片',q.output));
 assert.equal(crypto.createHash('sha256').update(b).digest('hex'),q.sha256);
 assert.equal(q.frames,3345);assert.equal(q.width,1280);assert.equal(q.height,720);
 assert.equal(q.audio.codec,'aac');assert.deepEqual(q.browserErrors,[]);
 assert.equal(q.human_sign_off,false);
}
console.log('ESCAPE_CHECK_OK · downloaded asset hashes, full-frame caption layout, deterministic capture clock'+(fs.existsSync(qa)?', encoded video hash':''));
