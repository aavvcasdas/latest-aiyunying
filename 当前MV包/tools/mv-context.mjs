#!/usr/bin/env node
// 可选的只读素材索引：只把 人物/角色索引.json 打印出来，方便一眼看到有哪些角色和文件。
// 不校验任何东西，不判断"有没有读过"，也不授予或限制任何权限。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function context() {
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, '人物/角色索引.json'), 'utf8'));
  return { characters: registry.characters };
}

function main() {
  const [command = 'context'] = process.argv.slice(2);
  if (command === 'context') {
    console.log(JSON.stringify(context(), null, 2));
    return;
  }
  if (command === 'legacy-block') {
    console.error('根目录 new / film / preview 是历史模板入口。做片子请用目标工程自己的脚本；维护模板用 template:* 脚本。');
    process.exitCode = 2;
    return;
  }
  console.error('用法：node tools/mv-context.mjs context');
  process.exitCode = 2;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
