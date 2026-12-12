// 只做两件轻量的一致性检查：文档里写到的 npm 脚本名真的存在、站内链接点得开。
//
// 早先这里还逐项核对命令行选项、环境变量、正文里的每个路径，并要求调研文档
// 必须带"旧路径补注"。那等于把文档写法绑死：删掉的历史成片、外部 CLI 参数、
// 上游原文都会让检查长期报红，写文档变成填表。这类断言已退役，创作和文档
// 由本轮作者自己判断；机器只保证"照着敲不会敲空、点链接不会 404"。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const exists = (...p) => fs.existsSync(path.join(REPO, ...p));

/** 现行文档：根目录、模板、每部作品的说明、MV 样板的说明、给 AI 助手的 skill */
function currentDocs() {
  const docs = [
    'README.md', 'AGENTS.md', '通用模板/README.md', '媒体说明.md', '素材许可与来源.md',
    'docs/mv/制作入口.md', 'docs/prompts/本鲸_图片生成提示词与资产对应.md',
    '通用模板/角色骨架.md', 'tools/capture_contract.md',
  ];
  for (const base of ['番外MV', '通用模板/样板']) {
    for (const name of fs.readdirSync(path.join(REPO, base))) if (exists(base, name, 'README.md')) docs.push(`${base}/${name}/README.md`);
  }
  for (const base of ['.agents/skills', '.claude/skills']) {
    if (!exists(base)) continue;
    for (const name of fs.readdirSync(path.join(REPO, base))) {
      if (exists(base, name, 'SKILL.md')) docs.push(`${base}/${name}/SKILL.md`);
    }
  }
  return docs.filter((d) => exists(d));
}
const DOCS = currentDocs();
const SCRIPTS = Object.keys(JSON.parse(read('package.json')).scripts);

/** 子工程 README 里的 npm 脚本查它自己的 package.json；同时允许引用仓库根脚本 */
function scriptsFor(doc) {
  let dir = path.join(REPO, path.dirname(doc));
  const found = new Set(SCRIPTS);
  const addPkg = (pkg) => {
    if (!fs.existsSync(pkg)) return false;
    for (const name of Object.keys(JSON.parse(fs.readFileSync(pkg, 'utf8')).scripts || {})) found.add(name);
    return true;
  };
  addPkg(path.join(dir, 'package.json')) || addPkg(path.join(dir, '源码/package.json'));
  while (dir.startsWith(REPO)) {
    if (addPkg(path.join(dir, 'package.json'))) break;
    if (dir === REPO) break;
    dir = path.dirname(dir);
  }
  return found;
}

test('现行文档找得全：根目录、模板、作品、skill', () => {
  for (const d of [
    'README.md', 'AGENTS.md', 'docs/mv/制作入口.md', '通用模板/README.md',
    '.agents/skills/film-template/SKILL.md', '.claude/skills/film-template/SKILL.md',
  ]) {
    assert.ok(DOCS.includes(d), `应该查到 ${d}`);
  }
});

test('文档里写到的 npm run 脚本名都真实存在', () => {
  const bad = [];
  for (const d of DOCS) {
    const scripts = scriptsFor(d);
    for (const m of read(d).matchAll(/npm run ([a-z][a-z:-]*)/g)) if (!scripts.has(m[1])) bad.push(`${d}：npm run ${m[1]}`);
  }
  assert.deepEqual([...new Set(bad)], []);
});

test('文档里的站内链接 [文字](路径) 都点得开', () => {
  const bad = [];
  let checked = 0;
  for (const d of DOCS) {
    for (const m of read(d).matchAll(/\]\(([^)\s]+)\)/g)) {
      const target = decodeURIComponent(m[1].split('#')[0]);
      if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue; // 页内锚点、http(s)、mailto
      checked++;
      if (!exists(path.dirname(d), target)) bad.push(`${d}：(${m[1]})`);
    }
  }
  assert.deepEqual(bad, []);
  assert.ok(checked >= 3, `应该至少查到 3 个站内链接，实际 ${checked}`);
});
