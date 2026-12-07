import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(root, path));
const atlas = read('src/assets/cast/project-atlas.png');
const meta = JSON.parse(read('src/assets/cast/project-atlas.json'));
const { actions } = JSON.parse(read('src/assets/cast/project-actions.json'));
assert.equal(createHash('sha256').update(atlas).digest('hex'), '16681c7b253e194556e97043e44b83069c05ed9ea1eb9eaf8ffaa4d832535793');
assert.equal(atlas.readUInt32BE(16), meta.w);
assert.equal(atlas.readUInt32BE(20), meta.h);
assert.equal(Object.keys(meta.s).length, 682);
assert.deepEqual(Object.keys(actions).sort(), ['claude', 'doubao', 'gemini', 'gpt', 'kimi', 'qwen', 'whale', 'zai']);

let frameCount = 0;
for (const motions of Object.values(actions)) {
  for (const action of Object.values(motions)) {
    assert.ok(action.fps > 0 && action.frames.length > 0);
    for (const frame of action.frames) {
      const rect = meta.s[frame];
      assert.ok(rect, `Missing frame ${frame}`);
      const [x, y, w, h] = rect;
      assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= meta.w && y + h <= meta.h);
      frameCount++;
    }
  }
}

const retiredNames = [[0x53f8, 0x51e4], [0x53f8, 0x98ce]].map((codepoints) => Buffer.from(String.fromCodePoint(...codepoints)));
const scan = (path) => {
  if (statSync(path).isDirectory()) {
    for (const file of readdirSync(path)) scan(resolve(path, file));
  } else {
    const bytes = readFileSync(path);
    assert.ok(!retiredNames.some((name) => bytes.includes(name)), `Product naming check failed: ${path}`);
  }
};
scan(resolve(root, 'src'));
scan(resolve(root, 'index.html'));
if (existsSync(resolve(root, 'dist/index.html'))) scan(resolve(root, 'dist/index.html'));
assert.ok(read('index.html').toString().includes('思鱼版'));
assert.equal((read('src/mv/shotsA.ts').toString() + read('src/mv/shotsB.ts').toString()).match(/id: '[A-Z0-9]+[ab]?'/g).length, 30);
console.log(`PASS: original atlas hash, 8 project characters, ${frameCount} action frames, 30 shots, clean product naming.`);