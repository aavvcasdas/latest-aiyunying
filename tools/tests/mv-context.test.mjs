import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { context, checkPlan } from '../mv-context.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const snapshot = context();

function fixture(run) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mv-routing-'));
  const file = path.join(dir, '制作计划.json');
  const plan = {
    schemaVersion: 1, implementation: 'independent', context: snapshot.documents,
    cast: snapshot.characters.map((c) => ({ id: c.id, decision: 'not-in-this-work', reason: '本次测试的明确取舍，不强制全员入镜' })),
    scripts: { preview: 'dev', render: 'render' },
  };
  const pkg = { scripts: { dev: 'vite --host 0.0.0.0', render: 'node own-renderer.mjs' } };
  const save = () => { fs.writeFileSync(file, JSON.stringify(plan)); fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify(pkg)); };
  try { save(); run({ plan, pkg, file, save }); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

test('完整名单连接当前人设、真实素材与精确的哈吉米名字', () => {
  assert.equal(snapshot.characters.length, 11);
  assert.equal(new Set(snapshot.characters.map((c) => c.id)).size, 11);
  assert.equal(snapshot.characters.find((c) => c.id === 'gemini').name, '哈吉米');
  const b = snapshot.characters.find((c) => c.id === 'benyu');
  assert.equal(b.resourceType, 'procedural-canvas');
  assert.ok(b.assets.some((a) => a.kind === 'editable-canvas-source'));
  assert.equal(b.capabilities.editableGeometry, true);
  assert.equal(b.capabilities.editableAnimation, true);
  assert.ok(b.assets.some((a) => a.path === '人物/q版/笨鱼.png'));
  assert.ok(fs.existsSync(path.join(ROOT, b.provenance)));
  for (const c of snapshot.characters) {
    assert.ok(snapshot.documents[c.persona]);
    for (const a of c.assets) assert.ok(fs.statSync(path.join(ROOT, a.path)).isFile());
  }
});
test('当前上下文是可读文件的哈希，非旧九人表白名单', () => {
  for (const [p, h] of Object.entries(snapshot.documents)) { assert.ok(read(p)); assert.match(h, /^[a-f0-9]{64}$/); }
  assert.ok(snapshot.documents['设定/README.md']);
  assert.ok(!Object.hasOwn(snapshot.documents, '番外MV/设定表.md'));
});
test('选角不强制全员出演，声明齐全的独立计划可通过', () => fixture(({ file }) => assert.deepEqual(checkPlan(file), [])));
test('笨鱼未记录而不是主动取舍，明确报漏项', () => fixture(({ plan, file, save }) => {
  plan.cast = plan.cast.filter((c) => c.id !== 'benyu'); save(); assert.match(checkPlan(file).join('\n'), /未明确选角取舍：笨鱼/);
}));
test('笨鱼使用已有静态图并说明表演可通过，无需模板 actor ID', () => fixture(({ plan, file, save }) => {
  Object.assign(plan.cast.find((c) => c.id === 'benyu'), { decision: 'included', assets: ['人物/q版/笨鱼.png'], performance: '独立图片表演，不冒充有骨架口型' });
  save(); assert.deepEqual(checkPlan(file), []);
}));
test('图片/代码假路径或未说明素材能力，不能声称准备完成', () => fixture(({ plan, file, save }) => {
  Object.assign(plan.cast.find((c) => c.id === 'benyu'), { decision: 'included', assets: ['不存在的图片.png'] }); save();
  assert.match(checkPlan(file).join('\n'), /素材不存在/); assert.match(checkPlan(file).join('\n'), /本片表演与图片\/角色代码能力/);
}));
test('无图的老大可明确无图表达，不强迫造图', () => fixture(({ plan, file, save }) => {
  Object.assign(plan.cast.find((c) => c.id === 'user'), { decision: 'included', assets: [], performance: '画外文字表达原创角色，不伪造用户肖像' });
  save(); assert.deepEqual(checkPlan(file), []);
}));
test('上下文过期、重复角色、未知角色和旧运行时都应报错', () => fixture(({ plan, file, save }) => {
  plan.context = { ...plan.context, '设定/人物/笨鱼.md': 'old' }; plan.implementation = 'template';
  plan.cast.push(plan.cast[0], { id: 'invented' }); save(); const errors = checkPlan(file).join('\n');
  for (const p of [/记录已过期/, /independent/, /重复角色/, /未知角色/]) assert.match(errors, p);
}));
test('预览/渲染须声明本地脚本，拦截显式旧模板调用但不执行任何命令', () => fixture(({ pkg, file, save }) => {
  pkg.scripts.dev = 'node 通用模板/cli/film.mjs'; delete pkg.scripts.render; save();
  const errors = checkPlan(file).join('\n'); assert.match(errors, /历史模板入口/); assert.match(errors, /实际 render npm 脚本名/);
}));
test('旧根入口退出失败且不再启动模板；模板维护入口明确另名', () => {
  const scripts = JSON.parse(read('package.json')).scripts;
  for (const name of ['new', 'film', 'preview']) {
    assert.equal(scripts[name], `node tools/mv-context.mjs legacy-block ${name}`);
    const r = spawnSync(process.execPath, ['tools/mv-context.mjs', 'legacy-block', name], { cwd: ROOT, encoding: 'utf8' });
    assert.equal(r.status, 2); assert.match(r.stderr, /停止默认调用/);
    assert.ok(scripts[`template:${name}`]);
  }
});
test('入口文档不再把当前设定说成旧卡，不再宣传模板唯一生产线', () => {
  for (const p of ['README.md', 'AGENTS.md', '.claude/skills/film-template/SKILL.md']) {
    const text = read(p);
    assert.ok(text.includes('人物/角色索引.json'), p);
    assert.ok(text.includes('docs/mv/制作入口.md'), p);
    assert.doesNotMatch(text, /唯一现行的制作模板|是详细旧卡，可能尚未同步|允许新增生图、角色差分/);
  }
});
test('历史 ZIP 渲染器不再缺省挑 fable，且在 mkdir 之前拒绝未指定工程', () => {
  const text = read('tools/render_zip_mv.mjs');
  assert.doesNotMatch(text, /\|\| 'fable'/);
  assert.ok(text.indexOf('必须显式指定历史工程') < text.indexOf('fs.mkdirSync'));
});

test('笨鱼代码可直接作为素材声明，不要求先生成动作图片', () => fixture(({ plan, file, save }) => {
  Object.assign(plan.cast.find((c) => c.id === 'benyu'), {
    decision: 'included', assets: ['人物/代码/笨鱼/benyu.ts'],
    performance: '直接驱动 tail / blink / mood，并按本片需求扩展绘制代码，不依赖 PNG 差分',
  });
  save(); assert.deepEqual(checkPlan(file), []);
}));

test('笨鱼代码与说明也纳入上下文，修改绘制能力后旧计划应失效', () => {
  for (const file of ['人物/代码/笨鱼/README.md', '人物/代码/笨鱼/benyu.ts', '人物/代码/笨鱼/provenance.json']) {
    assert.match(snapshot.documents[file], /^[a-f0-9]{64}$/);
  }
});

test('原始 Canvas 角色的表情/尾巴/眨眼/饭碗控制确实执行，不只是文档宣称', async () => {
  // In-memory command recorder only: no browser, Canvas pixels, images or MV rendering.
  const { stripTypeScriptTypes } = await import('node:module');
  const source = stripTypeScriptTypes(read('人物/代码/笨鱼/benyu.ts'));
  assert.doesNotMatch(source, /@tpl|通用模板\//);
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
