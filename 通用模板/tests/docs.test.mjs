// 现行文档里写的命令和路径，必须真的能敲。
//
// 这份测试只查"当前作者自己维护的规则与入口"，不查历史作品的 README。
// 历史 MV 的 README 记录的是当年怎么做的：里面有已删除的成片、外部工具的选项（--port 之类），
// 把它们当成"现行命令"来验证只会产生噪音，逼着大家为一个假错误改历史记录。
// 所以：扫描范围 = 根规则 + 制作入口 + 创作参考 + 通用模板说明 + 样板 README + skill。
//
// 测试项：
//   · npm 脚本名、film.mjs 的子命令要存在
//   · 行内代码里出现的仓库路径要存在（外部工具选项不管）
//   · 站内链接要能点开
// 旧的"每个 --flag 都要在 CLI 源码里"和"参考资料旧路径补注"两项已移除：
// 前者分不清外部工具和自己的选项，后者是围绕一份上游原文的元规则，不属于创作约束。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const exists = (...p) => fs.existsSync(path.join(REPO, ...p));

/** 现行文档：仓库自己的规则页、入口页和模板说明。不含历史 MV 的 README。 */
function currentDocs() {
  const docs = [
    'README.md', 'AGENTS.md',
    'docs/mv/制作入口.md', 'docs/mv/创作参考.md',
    '通用模板/README.md', '媒体说明.md', '素材许可与来源.md',
  ];
  for (const base of ['通用模板/样板']) {
    for (const name of fs.readdirSync(path.join(REPO, base))) if (exists(base, name, 'README.md')) docs.push(`${base}/${name}/README.md`);
  }
  const skills = '.claude/skills';
  for (const name of fs.readdirSync(path.join(REPO, skills))) if (exists(skills, name, 'SKILL.md')) docs.push(`${skills}/${name}/SKILL.md`);
  return docs.filter((d) => exists(d));
}
const DOCS = currentDocs();

const CLI_DIR = '通用模板/cli';
const FILM = read(`${CLI_DIR}/film.mjs`);
const SCRIPTS = Object.keys(JSON.parse(read('package.json')).scripts);
const MODES = /<((?:[a-z]+\|)+[a-z]+)>/.exec(FILM)[1].split('|');
const TOP = new Set(fs.readdirSync(REPO));

/** 行内代码 `…` 和代码块里的每一行 */
function codeSpans(text) {
  const blocks = [...text.matchAll(/```[a-z]*\n([\s\S]*?)```/g)].flatMap((m) => m[1].split('\n'));
  const inline = [...text.replace(/```[\s\S]*?```/g, '').matchAll(/`([^`\n]+)`/g)].map((m) => m[1]);
  return { inline, all: [...inline, ...blocks] };
}

test('现行文档找得全：根规则、入口、创作参考、模板、样板、skill', () => {
  for (const d of ['README.md', 'AGENTS.md', 'docs/mv/制作入口.md', 'docs/mv/创作参考.md', '通用模板/README.md', '.claude/skills/film-template/SKILL.md']) {
    assert.ok(DOCS.includes(d), `应该查到 ${d}`);
  }
  assert.ok(MODES.includes('full') && MODES.includes('strip') && MODES.length >= 12, `film.mjs 的子命令表读出来是 ${MODES}`);
});

test('文档里的命令都敲得出来：npm 脚本、film 的子命令', () => {
  const bad = [];
  for (const d of DOCS) {
    const text = read(d);
    for (const m of text.matchAll(/npm run ([a-z][a-z:-]*)/g)) if (!SCRIPTS.includes(m[1])) bad.push(`${d}：npm run ${m[1]}（package.json 里没有这个脚本）`);
    for (const m of text.matchAll(/(?:npm run film --|film\.mjs)[ \t]+([a-z]+)\b/g)) if (!MODES.includes(m[1])) bad.push(`${d}：film ${m[1]}（没有这个子命令）`);
  }
  assert.deepEqual(bad, []);
});

test('文档里写的仓库路径都在：从仓库根写起的、相对文档所在目录的', () => {
  const bad = [];
  let checked = 0;
  for (const d of DOCS) {
    const base = path.dirname(d);
    for (const raw of codeSpans(read(d)).inline) {
      const tok = raw.trim().replace(/（[^）]*）$/, '').replace(/[,，:：]+$/, '');
      // 占位符、通配符、省略号、示例名不是具体路径
      if (/[<>*…{}$|=\s]|NN|DayN|Day1[5-9]|某首歌|<[^>]+>/.test(tok)) continue;
      // 外部路径（绝对路径、用户上传的包）不查
      if (tok.startsWith('/') || tok.includes('://')) continue;
      // 媒体清单（成片/音轨/上传包）本来就会记录已删除的东西，不是"现行路径"；
      // 外部归档包不在仓库里，也不算断链。
      if (/\.(mp4|webm|wav|mp3|m4a|zip|png|jpg)$/i.test(tok)) continue;
      if (tok.includes('remotion-fix-and-mv-recreation.zip')) continue;
      const p = tok.replace(/\/$/, ''), first = p.split('/')[0];
      if (!p.includes('/') && !TOP.has(first)) continue;
      if (TOP.has(first)) { checked++; if (!exists(p)) bad.push(`${d}：${tok}`); continue; }
      if (exists(base, first)) { checked++; if (!exists(base, p)) bad.push(`${d}：${tok}（相对 ${base || '.'}/）`); }
    }
  }
  assert.deepEqual([...new Set(bad)], []);
  assert.ok(checked > 30, `应该查到不少路径，实际只查了 ${checked} 处——多半是提取规则坏了`);
});

test('文档里的站内链接都点得开', () => {
  const bad = [];
  let checked = 0;
  for (const d of DOCS) {
    for (const m of read(d).matchAll(/\]\(([^)\s]+)\)/g)) {
      const target = decodeURIComponent(m[1].split('#')[0]);
      if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue;
      checked++;
      if (!exists(path.dirname(d), target)) bad.push(`${d}：(${m[1]})`);
    }
  }
  assert.deepEqual(bad, []);
  assert.ok(checked >= 3, `应该至少查到 3 个站内链接，实际 ${checked}`);
});

test('这个测试自己查得出问题：编一份带错的文档，两类错都要被抓到', () => {
  const text = '跑 `npm run filmm -- info x`、`npm run film -- render 番外MV/童话镇`；看 `通用模板/engine/nope.ts`。';
  const { inline } = codeSpans(text);
  assert.deepEqual([...text.matchAll(/npm run ([a-z][a-z:-]*)/g)].map((m) => m[1]).filter((s) => !SCRIPTS.includes(s)), ['filmm']);
  assert.deepEqual([...text.matchAll(/(?:npm run film --|film\.mjs)[ \t]+([a-z]+)\b/g)].map((m) => m[1]).filter((s) => !MODES.includes(s)), ['render']);
  assert.deepEqual(inline.filter((t) => t.includes('/') && !/\s/.test(t) && !exists(t)), ['通用模板/engine/nope.ts']);
});
