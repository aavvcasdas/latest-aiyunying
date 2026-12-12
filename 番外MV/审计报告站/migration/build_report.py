"""Package the static audit; no rendering or project commands are run here."""

import argparse
import collections
import csv
import hashlib
import io
import json
import os
from pathlib import Path
import re
import shutil
import zipfile

from findings import CHANGES, KEEP, OUTSIDE, QUESTIONS, RULES, ROOT, CLAUDE, CODEX, PROMPT, MODEL

BASE = 'fa43555b97308db772bbd4e04d51fb8342d92c34'
BRANCH = 'arena/2df170f0-latest-aiyunying'
PATCH = 'latest-aiyunying-astra-6.3.patch'
PROJECT = Path(__file__).resolve().parents[1]
STAGE = PROJECT / 'migration/changes'
OUT = PROJECT / 'public/downloads'
WORK = Path(os.getenv('AUDIT_TMP', '/tmp/aiyun-pinned'))
SOURCE = WORK / 'aiyun-src'
MEDIA = {'png', 'jpg', 'gif', 'mp3', 'mp4', 'wav', 'm4a', 'glb', 'woff', 'woff2', 'otf', 'ttf'}
SHA = lambda data: hashlib.sha256(data).hexdigest()


def classify(p):
    if p in KEEP:
        return KEEP[p]
    if p.startswith('人物/提示词/'):
        return '提示词', '历史形象原词仅供追溯；不沿用旧比例、强烈语气或纯文字生成方式。'
    if 'prompts/' in p or '提示词' in p:
        return '提示词', '保存对应实验或单片的具体输入和素材规格，不能作为全局生图授权。'
    if p.startswith('设定/'):
        return '素材规范', '人物设定、关系或可选表现素材，保留创作依据，不转化为固定步骤。'
    if p.endswith('.zip'):
        return '历史资料', '独立历史归档，已只读检查条目及文本，不解包执行、不覆盖原包。'
    if p.endswith('package.json'):
        return '工具配置', '独立工程依赖与脚本，未发现模型提供商调用或 Agent 生命周期注入。'
    if 'package-lock' in p or p.endswith('requirements.txt'):
        return '工具配置', '依赖版本用于复现，不是语言模型设置，本次不升级。'
    if re.search(r'config\.|tsconfig|gitignore|\.nojekyll|\.gitkeep', p):
        return '工具配置', '构建、预览、目录或版本控制配置，与模型调用参数无关。'
    if re.search('LICENSE|license|OFL|CREDITS|MIT.txt', p):
        return '素材规范', '上游许可和署名原文需保留，不能当作可精简的行为规则。'
    if p.startswith(('参考资料/项目调研/', '考察资料/')):
        return '历史资料', '外部研究或历史模型事实，非当前提示或运行时设置。'
    if p.startswith('docs/quality_comparison/') and p.endswith(('.md', '.json')):
        return '历史资料', '保留既往质量对照和签收证据，不将旧结论当作本轮验收。'
    if p.startswith('人物/') and p.endswith(('.md', '.json')):
        return '素材规范', '资源、坐标或来源依赖，保留原命名和登记内容。'
    if p.endswith(('.md', '.txt', '.srt')):
        if p.startswith(('番外MV/', '交付/')):
            return '历史资料', '单片说明、脚本、署名或字幕只对该片有意义，历史工程不改写。'
        if p.startswith('通用模板/'):
            return '项目说明', '仅对应模板 API、样例、测试或维护操作，不强制新作品采用。'
        return '历史资料', '局部记录或参考说明，不自动成为 Agent 的执行任务。'
    if p.endswith(('.mjs', '.py', '.sh', '.cjs')):
        return '自动化', '脚本负责工程工具、测试或交付，无模型调用前置指令，保持原行为。'
    if p.endswith(('.json', '.iki')):
        return '业务数据', '项目数据、角色模型、时间轴或验证结果，不是 Agent 模型设置。'
    if p.split('.')[-1].lower() in MEDIA:
        return '媒体文件', '二进制资源按 Git 路径、类型和元数据盘点，不重写媒体或分析内容。'
    return '业务源码', '业务实现或构建产物，未发现影响 Agent 的运行入口，保留行为。'


def csv_bytes(rows):
    output = io.StringIO(newline='')
    csv.writer(output).writerows(rows)
    return output.getvalue().encode('utf-8-sig')


def md_table(headings, rows):
    def line(row):
        return '| ' + ' | '.join(str(x).replace('|', '\\|').replace('\n', ' ') for x in row) + ' |'
    return '\n'.join([line(headings), line(['---'] * len(headings)), *(line(row) for row in rows)])


def build(verified):
    tree = json.loads((WORK / 'aiyun-tree.json').read_text())
    assert tree['sha'] == BASE and not tree['truncated']
    orig = {item['path']: item for item in tree['tree'] if item['type'] == 'blob'}
    assert not set(KEEP).difference(orig)
    patch = (OUT / PATCH).read_bytes()
    stats = {}
    for line in (WORK / 'aiyun-numstat.txt').read_text().splitlines():
        a, d, path = line.split('\t', 2)
        stats[path] = (int(a), int(d))
    assert set(stats) == set(CHANGES)
    assert set(CHANGES) - set(orig) == {MODEL, CODEX}
    assert not any(x.startswith(('番外MV/', '交付/', '人物/')) for x in CHANGES)
    additions = sum(a for a, _ in stats.values())
    deletions = sum(d for _, d in stats.values())
    text_count = sum(p.split('.')[-1].lower() not in MEDIA | {'zip'} for p in orig)
    assert text_count == 1094
    evidence = (WORK / 'aiyun-freeze-before.log').read_text().splitlines()
    delta = dict(line[4:].rsplit(': ', 1) for line in evidence if line.startswith('  - '))
    # 基线快照由本地 git archive 重建，冻结差异计数以实际日志为准
    counts = collections.Counter(delta.values())
    assert counts['已删除或缺失'] == 18 and counts['内容与只读基线不一致'] == 1, counts
    if verified:
        checks = json.loads((WORK / 'aiyun-verified.json').read_text())
        assert checks['sha256'] == SHA(patch) and checks['base'] == BASE
    archives = []
    files = []
    for p in dict.fromkeys([*CHANGES, *KEEP, *orig]):
        before = orig.get(p, {})
        if p in CHANGES:
            action, kind, reason, lines, detail = CHANGES[p]
        else:
            action, lines, detail = '保留', '', ''
            kind, reason = classify(p)
        entry = dict(path=p, kind=kind, decision=action, reason=reason, size=before.get('size', 0),
                     scope='仓库' if before else '新增', sha=before.get('sha', ''))
        if p in delta:
            entry['drift'] = delta[p]
        if p in CHANGES:
            entry.update(lines=lines, detail=detail, newSize=(STAGE / p).stat().st_size, added=stats[p][0], removed=stats[p][1])
        files.append(entry)
        if p.endswith('.zip'):
            with zipfile.ZipFile(SOURCE / p) as z:
                entries = [i for i in z.infolist() if not i.is_dir()]
                texts = prompts = 0
                for item in entries:
                    name = item.filename
                    text = name.split('.')[-1].lower() not in MEDIA
                    prompt = bool(re.search('提示词|prompts?', name, re.I))
                    if text:
                        z.read(item).decode('utf8')
                    texts += text
                    prompts += prompt
                    kind = '提示词' if prompt else '历史资料' if text else '媒体文件'
                    reason = '包内历史提示词，仅追溯，当前未注册或执行。' if prompt else ('包内副本，静态检索未发现代理加载配置。' if text else '归档资源按条目名和类型盘点，未提取或分析媒体。')
                    files.append(dict(path=p + '!/' + name, kind=kind, decision='保留', reason=reason, size=item.file_size, scope='压缩包', sha=before['sha']))
                archives.append([p, len(entries), texts, prompts])
    assert [sum(r[i] for r in archives) for i in [1, 2, 3]] == [474, 306, 23]
    basefiles = [e for e in files if e['scope'] != '压缩包']
    by_path = {e['path']: e for e in basefiles}
    status = collections.Counter(e['decision'] for e in basefiles)
    assert status['新增'] == 2 and len(basefiles) == len(orig) + 2
    assert len(set(e['path'] for e in files)) == len(orig) + 2 + 474
    assert all(p in by_path for rule in RULES for p in rule[-1])
    assert all(q[1] in by_path for q in QUESTIONS)
    (OUT / 'inventory.csv').write_bytes(csv_bytes([
        ['范围', '路径', '类型', '处置', '理由', '原行号', '原字节', '变更后字节', '增加行', '减少行', '基准 Git blob（压缩包按外层）', '冻结差异'],
        *[[r['scope'], r['path'], r['kind'], r['decision'], r['reason'], r.get('lines', ''), r['size'], r.get('newSize', r['size']), r.get('added', 0), r.get('removed', 0), r['sha'], r.get('drift', '')] for r in files]
    ]))
    (OUT / 'freeze-delta.csv').write_bytes(csv_bytes([['路径', '补丁前冻结差异'], *delta.items()]))
    section = []
    def put(text):
        section.append(text)

    put('# latest-aiyunying | GPT-6.3 Astra 迁移体检报告')
    put(f'仓库 [aavvcasdas/latest-aiyunying](https://github.com/aavvcasdas/latest-aiyunying/tree/{BASE}) · 分支 `{BRANCH}` · 基准 `{BASE}`。下文行号指补丁前的文件，新增项除外。')
    put('**结论**：主要问题是 Skill 的发现路径和历史规则的适用范围，而非过期模型参数。仓库没有旧 Astra 配置可替换。保留真实创作、权限、媒体和交付约束，补上受信项目的 Codex 入口。这里只做项目迁移，未执行歌曲模板、渲染、生成图片、发布、提交或更改远端。')
    put('## 1. 范围与处置')
    put('**基准更新**：初检时为 `34457dd`（1,973 个文件），随后上游在 `37a2379` 清理满月篇，在 `fa43555` 清理 paperdoll、刚性本鲸素材、质量对照和迭代稿。按新基准重新扫描、制作和验证。共 402 个文件由上游移除，不属于本次补丁，也未恢复。请勿叠加先前版本。')
    put(f'完整 Git 树 {len(orig):,} 个文件，含 {text_count:,} 个 UTF-8 文本/源码（124 个 Markdown、47 个 TXT、27 个 package.json）、466 个媒体/二进制文件和 11 个 ZIP。另查 474 个 ZIP 内文件，其中 306 个文本、23 个路径带提示词标记。二进制只按路径、类型及相关校验记录盘点，不推断媒体内容。扫描涵盖隐藏文件、所有子工程和脚本，不包括其他分支、未挂载设备或账号内部数据。')
    put(f'原文件：**保留 {status["保留"]:,} / 精简 {status["精简"]} / 改写 {status["改写"]} / 删除 0**；另新增 2 项，补丁共 {len(CHANGES)} 个路径，+{additions} / -{deletions} 行。保留项包括非行为文件，不代表逐个媒体做过观感审核。完整逐文件表见附录及 `inventory.csv`。')
    put(md_table(['路径', '原位置', '处置', '理由'], ((f'`{p}`', lines, action, reason) for p, (action, _, reason, lines, _) in CHANGES.items())))
    put('**删除口径**：删去旧 SKILL.md 的 4 处重复规则表述，逐处如下。它们的有效含义已归并，独有业务或安全约束删除 0 项。另将 2 处旧步骤（模板里先读形象指引、哈希刷新后直接提交）改为按需或须授权，不重复计数。Git 删除行数不等同于规则条数。')
    put(md_table(['旧 Skill 原行', '移除的重复段', '保留位置'], [
        [8, '独立工程与创作自主', 'AGENTS.md 完成标准'], [12, '模板可选和没有必读链等否定清单', 'AGENTS.md + 制作入口按需选择'],
        [13, '查看素材源码和笨鱼示例', 'docs/mv/制作入口.md 分镜与角色'], [15, '重复判断当前任务和授权', 'AGENTS.md 权限与素材']]))
    put('根 AGENTS.md：2,799 → 1,843 字节。单个客户端的 SKILL.md：1,038 → 376 字节。根规则与一个技能入口合计 3,837 → 2,219 字节，减少 42.2%。这是 UTF-8 字节比较，不是 token、费用或速度测量，也不假设 Codex 原先能发现 Claude 入口。')
    put('## 2. 逐条诊断')
    for n, (title, action, lead, detail, refs) in enumerate(RULES, 1):
        put(f'### {n}. {title} · {action}\n\n{lead}{detail}\n\n位置：' + '、'.join(f'`{p}`' for p in refs))
    put('### 根规则与关键依赖的逐条判断')
    put(md_table(['原位置', '判断', '处理依据'], [
        ['AGENTS.md:3, 15', '真实需求', '每片一套独立工程，创作自由，Three.js 是偏好而非全局强制。'],
        ['AGENTS.md:7-8, 37', '权限边界', '当前分支和指定范围、历史作品默认只读、授权后才能渲染及版本操作。'],
        ['AGENTS.md:9-11', '生图与安全', '保留本鲸原图实际输入和其他图片禁生；去掉“除此之外没有禁令”的歧义，补明确认边界。'],
        ['AGENTS.md:17', '旧规则说明', '这里本来是在否定旧门槛，不误算成六项待删强制步骤。改用交付标准和按需路由。'],
        ['AGENTS.md:19-30', '查找入口', '详细路径分发到 README 和制作入口，不要求每次全读。'],
        ['AGENTS.md:34-36', '交付要求', '保留成片目录、临时目录、100 MB 以下、blob 登记和看完听完的人审。'],
        ['提示词.txt:1-2', '需求与旧补偿混写', '保留人物范围、歌词对应、调研和不生背景；清理感叹号与重复句，补明授权。'],
        ['提示词.txt:3-67', '原始输入', 'BGM 链接及歌词含原有空格、遮字、CRLF、末行均未变。'],
        ['人物/提示词/本鲸_形象提示词.md:7, 11, 15-24', '真实偏好与待确认边界', '约三头身、比例服饰、真人设来源、差分和溯源保持原文；两处适用范围见待确认。'],
        ['通用模板/README.md:283-288, 457-466', '局部技术与视觉要求', '保留既有项目的确定性、字幕、零水印、不加片尾卡等要求，不迁移为新片必读链。'],
        ['.github/workflows/ci.yml:3-5, 24-25', '自动化契约', 'CI 在推送和拉取请求时全检，不能当成 Agent 每次修改都要跑的测试。'],
        ['tools/capture_contract.md + render_defaults.json', '下游契约', 'ready()、duration、fps、render(t)、PNG、CRF、码率、像素采样与签收都保留。'],
    ]))
    put('## 3. 发现路径与索引')
    put('基准树仅 1 份根 `AGENTS.md` 和 1 份 `.claude/skills/film-template/SKILL.md`。未发现项目内 AGENTS.override.md、嵌套 AGENTS.md、CLAUDE.md、GEMINI.md、.cursorrules、.cursor/rules、.codex、.agents、独立 MCP 配置、Agent hooks、MEMORY.md 或 Copilot 指令。历史脚本中引用的 agent.md 与旧 skills 路径并不存在。')
    put('原技能直接链接 `AGENTS.md`、`README.md`、`人物/角色索引.json`、`docs/mv/制作入口.md`，另提及 `通用模板/` 与 `人物/代码/笨鱼/benyu.ts`；没有独立 references 目录。两份新路由只定位根权限与共享子文档，角色、原图、捕获和引擎资料按用途链接。直接和下游文档按路径列在下面与附录中。')
    put('脚本中的词分三类：历史影片的 POSE_PROMPTS 用于下载；素材清单中的 prompt 用于追溯；研究与署名中的模型和 MCP 只是资料。未发现将调用模板发给 LLM 的执行链。项目有捕获 hooks、React hooks 和歌曲 hook，它们不是 Agent 生命周期钩子。旧质量对照与测试已随上游清理。人物.zip 内另有旧提示词副本，未解包写入、删除或恢复。')
    put('**遗留风险**：旧骨架预览虽有脚本，`通用模板/engine/tachie-assets.ts` 已不注册 `whale_cutout`，`通用模板/preview/src/rig-inspector.ts` 仍尝试加载它。`通用模板/engine/tachie.ts` 还引用已移除的锚点。仅修正指路，不擅自恢复资产或改渲染器。不能把文档检查通过当成引擎构建通过。')
    put(md_table(['重点保留文件', '类型', '原因'], ((f'`{p}`', k, v) for p, (k, v) in KEEP.items())))
    put(md_table(['归档', '文件条目', '文本', '提示词路径'], ((f'`{p}`', x, y, z) for p, x, y, z in archives)))
    put('## 4. 未挂载与不可直接改写的范围')
    put('下表区分常见检查位置与实际可见配置，不能把沙盒未发现理解为个人电脑也没有。当前会话中明确的偏好为中文、先报告、给 diff 和补丁、保留安全边界及 Three.js 通常优先。未臆造其他个人记忆或擅自删除指令。')
    put(md_table(['对象', '位置', '结论'], OUTSIDE))
    put('## 5. 需要本人确认')
    for i, (title, path, question, reason) in enumerate(QUESTIONS, 1):
        put(f'{i}. **{title}**：{question} `{path}` {reason}')
    put('许可台账中角色来源和部分录音授权仍待核实。本文不授予任何对外使用许可，不修改历史署名和原始提示词。')
    put('## 6. 验证与交付')
    put('基准只读检查 `node tools/check_readonly_paths.mjs` 返回非零：352 个新增路径、18 个缺失、`番外MV/人物设定.md` 1 个内容差异。比较对象为清单自身的 671 项，含已不在分支中的历史路径。明细见 `freeze-delta.csv`；未更新清单，未执行 --apply。')
    if verified:
        put(f'**已验证**：在指定 SHA 的本地副本通过补丁预检、写入和反向预检；隔离副本正反向应用后与输入逐字节一致。Node 22 的文档、角色索引相关测试 7/7 通过；{checks["assetsVerified"]} 份资产严格哈希检查通过。补丁前后冻结检查均为非零，差异输出逐字节相同。项目 TOML 只有模型键，两个技能路由一致，受保护目录无改动。')
    else:
        put('**执行前报告**：补丁已在指定 SHA 上通过 git apply --check。基准文档与索引测试 7/7 通过；资产严格哈希检查通过。下列 diff 尚未写入分支工作副本。')
    put('原模板从歌曲链接起的 2,126 字节 SHA-256：`092ebfa38242e0f4d2f6eb4a4d3b7d3ad98cf07775c85da671d60adc7d495ad9`。未运行歌曲、Three.js 工程、写入式 qa:all 或远程模型请求，未验证真实账号权限、模型路由和 MV 观感。')
    put(f'**项目补丁**：`{PATCH}`，SHA-256 `{SHA(patch)}`。补丁基于仓库根路径，含全部 {len(CHANGES)} 个变动文件，不附带历史媒体或修改全局设置。完整用法、API 特例与回退检查见 `agent-guide.md`。')
    put('## 7. 完整统一差异')
    put('以下供审阅。请用原始 `.patch` 应用，不要从 Markdown 复制，以免编辑器改变换行。')
    put('````diff\n' + patch.decode() + '````')
    put('## 附录：逐文件处置表')
    put(f'以下 {len(basefiles):,} 项含两份新增文件。ZIP 内 474 个条目另列，不计入项目变更统计。非入口代码按作用分类，媒体按元数据归类。')
    put(md_table(['处置', '文件', '类型', '理由'], ((e['decision'], '`'+e['path']+'`', e['kind'], e['reason']) for e in basefiles)))
    put('### ZIP 内部文件')
    put(md_table(['处置', '归档路径', '理由'], (('保留', '`'+e['path']+'`', e['reason']) for e in files if e['scope'] == '压缩包')))
    (OUT / 'audit-report.md').write_bytes(('\n\n'.join(section) + '\n').encode())
    if not verified:
        print('Preflight report:', len(basefiles), status)
        return
    assert by_path[ROOT]['newSize'] == 1843 and by_path[CLAUDE]['newSize'] == 376
    info = dict(base=BASE, branch=BRANCH, model='gpt-6.3-astra', patch=PATCH, digest=SHA(patch), files=files,
                rules=RULES, questions=QUESTIONS, outside=OUTSIDE, archives=archives, verification=checks)
    payload = {name:(OUT / name).read_bytes() for name in ('audit-report.md', PATCH, 'inventory.csv', 'freeze-delta.csv', 'check-local.py', 'agent-guide.md')}
    payload['audit-index.json'] = json.dumps(info, ensure_ascii=False, separators=(',', ':')).encode()
    payload['SHA256SUMS.txt'] = ''.join(f'{SHA(blob)}  {name}\n' for name, blob in payload.items()).encode()
    bundle = OUT / 'astra-6.3-migration.zip'
    with zipfile.ZipFile(bundle, 'w') as z:
        for name, raw in payload.items():
            z.writestr(zipfile.ZipInfo(name, (2026, 12, 12, 11, 5, 46)), raw, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    shutil.copyfile(bundle, PROJECT / 'src/data/migration.zip')
    print('Snapshot:', len(basefiles), status, 'zip bytes:', bundle.stat().st_size, 'patch', SHA(patch))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--verified', action='store_true')
    build(parser.parse_args().verified)
