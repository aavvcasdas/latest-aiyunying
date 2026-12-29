import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { context } from '../mv-context.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const snapshot = context();

test('索引列出全体候选角色、人设页和真实素材文件', () => {
  assert.equal(snapshot.characters.length, 8); // 封存 kimi/qwen/zai 后 8 条；bigfish 已归入本鲸（whale.forms「本鲸扮小克」），不再单列
  assert.equal(new Set(snapshot.characters.map((c) => c.id)).size, 8);
  assert.equal(snapshot.characters.find((c) => c.id === 'gemini').name, '哈吉米');
  assert.equal(snapshot.characters.find((c) => c.id === 'whale').forms[0].name, '本鲸扮小克'); // bigfish 归入本鲸名下，仅扮演小克时登场
  for (const c of snapshot.characters) {
    assert.ok(fs.statSync(path.join(ROOT, c.persona)).isFile(), c.persona);
    for (const a of c.assets) assert.ok(fs.statSync(path.join(ROOT, a.path)).isFile(), a.path);
  }
});

test('索引只是素材清单，不含文档哈希、必读列表或计划校验', () => {
  assert.deepEqual(Object.keys(snapshot), ['characters']);
  for (const key of ['documents', 'rules', 'context', 'cast', 'implementation']) {
    assert.equal(Object.hasOwn(snapshot, key), false);
  }
});

test('笨鱼是可编辑代码角色，代码路径在索引里', () => {
  const b = snapshot.characters.find((c) => c.id === 'benyu');
  assert.equal(b.resourceType, 'procedural-canvas');
  assert.ok(b.assets.some((a) => a.kind === 'editable-canvas-source'));
  assert.equal(b.capabilities.editableGeometry, true);
  assert.equal(b.capabilities.editableAnimation, true);
  assert.ok(fs.existsSync(path.join(ROOT, b.provenance)));
});

// 真正读源码验证：参数确实改变绘制，且任意时刻查询可复现。
test('原始 Canvas 角色的表情/尾巴/眨眼/饭碗控制确实执行，不只是文档宣称', async () => {
  const { stripTypeScriptTypes } = await import('node:module');
  const source = stripTypeScriptTypes(read('人物/代码/笨鱼/benyu.ts'));
  const { whale } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
  function trace(options) {
    const calls = [], states = []; let state = { globalAlpha: 1 };
    const c = new Proxy({}, {
      get(_, key) {
        if (key in state) return state[key];
        if (key === 'createLinearGradient') return (...args) => {
          calls.push([key, ...args]); return { addColorStop: (...s) => calls.push(['colorStop', ...s]) };
        };
        return (...args) => {
          calls.push([key, ...args]);
          if (key === 'save') states.push({ ...state });
          if (key === 'restore') state = states.pop();
        };
      },
      set(_, key, value) {
        state[key] = value;
        calls.push(['set', key, typeof value === 'object' ? 'gradient' : value]); return true;
      },
    });
    whale(c, { x: 0, y: 0, ...options });
    assert.equal(states.length, 0, 'save/restore balanced');
    assert.equal(state.globalAlpha, 1);
    return calls;
  }
  const moods = snapshot.characters.find((c) => c.id === 'benyu').capabilities.existingMoods;
  assert.equal(moods.length, 8);
  assert.equal(new Set(moods.map((mood) => JSON.stringify(trace({ mood })))).size, 8);
  assert.notDeepEqual(trace({ tail: 0 }), trace({ tail: 1 }));
  assert.notDeepEqual(trace({ blink: 0 }), trace({ blink: 1 }));
  assert.notDeepEqual(trace({ bowl: 0 }), trace({ bowl: 1 }));
  assert.notDeepEqual(trace({ bowl: 1, bowlFill: 0 }), trace({ bowl: 1, bowlFill: 1 }));
  assert.notDeepEqual(trace({ bowl: 1, bowlRot: 0 }), trace({ bowl: 1, bowlRot: 0.5 }));
  assert.notDeepEqual(trace({ flip: 1 }), trace({ flip: -1 }));
  const later = trace({ tail: 7, blink: 1, mood: 'cry', bowl: 1 });
  trace({ tail: 1, mood: 'smile' });
  assert.deepEqual(trace({ tail: 7, blink: 1, mood: 'cry', bowl: 1 }), later, 'arbitrary-time queries are deterministic');
});
