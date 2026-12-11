#!/usr/bin/env node
// Read-only production routing. Never imports an engine, starts a server or writes a project.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const registryPath = '人物/角色索引.json';
const registry = JSON.parse(read(registryPath));
const digest = (p) => crypto.createHash('sha256').update(read(p)).digest('hex');
const documents = ['AGENTS.md', 'README.md', 'docs/mv/制作入口.md', '.claude/skills/film-template/SKILL.md',
  '设定/README.md', '设定/AI娘设定总纲.md', '人物/README.md', '人物/代码/笨鱼/README.md', '人物/代码/笨鱼/benyu.ts', '人物/代码/笨鱼/provenance.json', registryPath, '人物/提示词/本鲸_形象提示词.md',
  ...registry.characters.map((c) => c.persona)];
const current = () => Object.fromEntries(documents.map((p) => [p, digest(p)]));

export function context() {
  return { rules: '独立制作；不调用通用模板；仅本鲸可基于实际原图生图；历史作品默认只读；本命令不授予制作/渲染权限。',
    documents: current(), characters: registry.characters };
}

export function checkPlan(file) {
  const planFile = path.resolve(file), dir = path.dirname(planFile);
  const plan = JSON.parse(fs.readFileSync(planFile, 'utf8'));
  const errors = [];
  if (plan.schemaVersion !== 1) errors.push('schemaVersion 必须为 1');
  if (plan.implementation !== 'independent') errors.push('implementation 必须为 independent，不能使用模板运行时');
  for (const [p, hash] of Object.entries(current())) {
    if (plan.context?.[p] !== hash) errors.push(`未确认最新上下文或记录已过期：${p}`);
  }
  const cast = plan.cast;
  if (!Array.isArray(cast)) errors.push('cast 必须为数组，需逐项记录全体候选角色的取舍');
  const known = new Set(registry.characters.map((c) => c.id));
  const ids = Array.isArray(cast) ? cast.map((c) => c.id) : [];
  for (const id of ids) if (!known.has(id)) errors.push(`未知角色 ${id}，先补设定与资源索引，不静默换人`);
  if (new Set(ids).size !== ids.length) errors.push('cast 中有重复角色');
  for (const role of registry.characters) {
    const choice = Array.isArray(cast) && cast.find((c) => c.id === role.id);
    if (!choice || !['included', 'not-in-this-work'].includes(choice.decision) || typeof choice.reason !== 'string' || !choice.reason.trim()) {
      errors.push(`未明确选角取舍：${role.name} (${role.id})，需 decision 与具体 reason`);
      continue;
    }
    if (choice.decision === 'included') {
      if (!Array.isArray(choice.assets) || (role.resourceType !== 'no-image' && !choice.assets.length)) errors.push(`${role.name}需列出实际素材；无图角色可列空数组并说明表达方案，不伪造图像`);
      else for (const p of choice.assets) {
        const full = typeof p === 'string' ? path.resolve(ROOT, p) : '';
        if (!full.startsWith(ROOT + path.sep) || !fs.existsSync(full) || !fs.statSync(full).isFile()) errors.push(`${role.name}素材不存在或不在仓库内：${p}`);
      }
      if (typeof choice.performance !== 'string' || !choice.performance.trim()) errors.push(`${role.name}需说明本片表演与图片/角色代码能力，区分已有参数和新增实现`);
    }
  }
  // Local scripts are declarations only; never invoke them here.
  let pkg;
  try { pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8')); }
  catch { errors.push('计划必须位于目标独立工程根目录，且包含可读取的 package.json'); }
  for (const stage of ['preview', 'render']) {
    const key = plan.scripts?.[stage];
    const command = pkg?.scripts?.[key];
    if (typeof key !== 'string' || typeof command !== 'string' || !command.trim()) errors.push(`目标工程未声明实际 ${stage} npm 脚本名`);
    else if (/@tpl|通用模板|render_zip_mv|npm\s+(?:--prefix\s+\.\.\s+)?run\s+(?:film|new)\b/.test(command)) errors.push(`${stage}脚本仍指向历史模板入口`);
  }
  return errors;
}

function main() {
  const [command = 'context', file] = process.argv.slice(2);
  if (command === 'context') console.log(JSON.stringify(context(), null, 2));
  else if (command === 'check' && file) {
    const errors = checkPlan(file);
    if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
    else console.log('MV_CONTEXT_OK：上下文、选角声明和本地脚本检查通过；未执行脚本，不代表画面/音频/授权验收通过。');
  } else if (command === 'legacy-block') {
    console.error('根目录 new / film / preview 已停止默认调用通用模板。先运行 npm run mv:context 并阅读 docs/mv/制作入口.md；使用获授权目标独立工程的实际脚本。历史模板维护需明确授权后使用 template:* 脚本。');
    process.exitCode = 2;
  } else { console.error('用法：node tools/mv-context.mjs context | check <目标工程/制作计划.json>'); process.exitCode = 2; }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
