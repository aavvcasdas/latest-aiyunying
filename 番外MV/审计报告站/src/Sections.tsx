import { useEffect, useRef, useState, isValidElement, type ReactNode } from 'react';
import Markdown from 'react-markdown';
import {
  AlertCircle, ArrowUpRight, CheckCircle2, ChevronDown, CircleDashed, Code2, Download,
  FileCheck2, FileText, ShieldCheck, Terminal, WrapText, XCircle,
} from 'lucide-react';
import { audit, changedFiles, filesByName, fmt, guide, patchContents, save, zipName } from './data/report';
import geistLicense from './assets/Geist-OFL.txt?raw';
import scLicense from './assets/Noto-SC-OFL.txt?raw';
import { ChangeList, type OpenFile } from './Files';
import { CopyButton, PageTitle, SearchBox, Status } from './ui';

type WithFiles = { openFile: OpenFile };

function DownloadFile({ file, label, primary }: { file: string; label: string; primary?: boolean }) {
  return <button className={`btn ${primary ? 'primary' : 'secondary'}`} onClick={() => save(file)}><Download size={16}/>{label}</button>;
}

function RefLink({ path, openFile }: { path: string } & WithFiles) {
  const file = filesByName.get(path);
  if (!file) return null;
  return <button className="reference" onClick={() => openFile(file)}><span>{path}</span><ArrowUpRight size={14}/></button>;
}

function Command({ children }: { children: string }) {
  const code = children.trimEnd();
  return (
    <div className="command flex items-center gap-3">
      <Terminal size={16} className="subtle"/>
      <pre className="min-w-0 flex-1 whitespace-pre-wrap break-all">{code}</pre>
      <CopyButton label="复制命令" value={code} />
    </div>
  );
}

export function RuleReview({ openFile }: WithFiles) {
  const [opened, setOpened] = useState([0]);
  return (
    <>
      <PageTitle title="规则诊断" lead="按 8 类问题逐项判断，区分旧模型补偿、业务需要和安全边界。"
        action={<DownloadFile file="audit-report.md" label="导出报告"/>}/>
      <div className="small-heading flex items-center justify-between">
        <span>诊断结果</span>
        <button className="text-action" onClick={() => setOpened(opened.length === audit.rules.length ? [] : audit.rules.map((_,i) => i))}>
          {opened.length === audit.rules.length ? '全部折叠' : '全部展开'}
        </button>
      </div>
      <div className="rule-list">
        {audit.rules.map(([name, state, lead, detail, paths], i) => {
          const on = opened.includes(i);
          return (
            <article key={name}>
              <button className="rule-summary" aria-expanded={on} onClick={() => setOpened(on ? opened.filter(n => i !== n) : [...opened, i])}>
                <span className="index-mark">0{i+1}</span>
                <div className="text-left"><h2>{name}</h2><p>{lead}</p></div>
                <Status value={state}/><ChevronDown className="subtle" size={18}/>
              </button>
              {on && <div className="rule-body">
                <p>{detail}</p>
                <div className="refs">{paths.map(p => <RefLink key={p} path={p} openFile={openFile}/>)}</div>
              </div>}
            </article>
          );
        })}
      </div>
      <h2 className="block-heading">删除规则的统计口径</h2>
      <p className="reading">旧 Skill 第 8、12、13、15 行分别重复了独立创作、模板可选、核实角色能力和判断授权。4 处表述已合并至根规则和制作入口。另有 2 个步骤改为按需或须授权，不计作删除。没有删除文件或独有业务限制。</p>
    </>
  );
}

export function Changes({ openFile }: WithFiles) {
  const [query, setQuery] = useState('');
  const [wrap, setWrap] = useState(true);
  const added = changedFiles.reduce((n, f) => n + (f.added ?? 0), 0);
  const removed = changedFiles.reduce((n, f) => n + (f.removed ?? 0), 0);
  return (
    <>
      <PageTitle title="变更对比" lead={`基于 ${audit.base.slice(0,7)} 的统一补丁，修改 ${changedFiles.length-2} 个文件，新增 2 个文件。`}
        action={<DownloadFile file={audit.patch} label="下载补丁" primary/>}/>
      <div className="diff-controls flex flex-wrap items-center gap-3">
        <div className="diff-total flex items-center gap-3 mr-auto">
          <Code2 size={18} className="subtle"/><span>行数变更</span>
          <span className="mono success">+{added}</span><span className="mono danger">-{removed}</span>
        </div>
        <button className="btn compact secondary wrap-option" aria-pressed={wrap} onClick={() => setWrap(!wrap)}><WrapText size={16}/>{wrap ? '自动换行' : '横向滚动'}</button>
        <SearchBox query={query} onChange={setQuery} placeholder="搜索变更文件"/>
      </div>
      <ChangeList wrap={wrap} query={query} openFile={openFile}/>
    </>
  );
}

const notesKey = `astra-audit-notes-${audit.base}`;
function previousNotes(): string[] {
  try {
    const notes = JSON.parse(sessionStorage.getItem(notesKey) || '[]');
    return Array.isArray(notes) && notes.every(v => typeof v === 'string') ? notes : [];
  } catch { return []; }
}

export function Questions({ openFile }: WithFiles) {
  const [notes, setNotes] = useState(previousNotes);
  useEffect(() => {
    try { sessionStorage.setItem(notesKey, JSON.stringify(notes)); } catch { /* No storage required. */ }
  }, [notes]);
  const decisions = audit.questions.map(([name, path, question], i) => `${i+1}. ${name}（${path}）\n${question}\n答复：${notes[i]?.trim() || '待确认'}`).join('\n\n');
  return (
    <>
      <PageTitle title="待确认" lead="以下事项保持原状。答复仅供你复制给 Agent，不会上传或自动修改补丁。"
        action={<CopyButton value={decisions} label="复制确认清单">复制确认清单</CopyButton>}/>
      <div className="question-list">
        {audit.questions.map(([title, path, question, context], i) => (
          <article key={title} className="question-item">
            <div className="question-kicker">0{i + 1} / {title}</div>
            <h2>{question}</h2><p>{context}</p>
            <div className="refs"><RefLink path={path} openFile={openFile}/>
              {i === 0 && <button className="text-action" onClick={() => save('freeze-delta.csv')}>下载冻结差异 <Download size={14}/></button>}
            </div>
            <textarea aria-label={`${title}的答复`} placeholder="填写你的答复（可选）" value={notes[i] ?? ''} rows={2}
              onChange={e => setNotes(audit.questions.map((_, k) => k === i ? e.target.value : (notes[k] ?? '')))} />
          </article>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3 mt-6">
        <CopyButton value={decisions} label="复制全部答复">复制全部答复</CopyButton>
        <button className="text-action p-2" onClick={() => save('agent-decisions.md', decisions + '\n')}>导出为 Markdown <Download size={14}/></button>
      </div>
    </>
  );
}

function CheckRow({ title, children, state = 'ok' }: { title: string; children: ReactNode; state?: 'ok' | 'warning' | 'skip' }) {
  const Icon = state === 'ok' ? CheckCircle2 : state === 'warning' ? AlertCircle : CircleDashed;
  return <div className={`check-item ${state}`}><Icon size={19}/><div><h2>{title}</h2><div className="reading">{children}</div></div></div>;
}

export function Verification() {
  const filePicker = useRef<HTMLInputElement>(null);
  const [checked, setChecked] = useState<boolean | null>(null);
  const info = audit.verification;
  async function check(file: File) {
    const original = new TextEncoder().encode(patchContents);
    if (file.size !== original.byteLength) { setChecked(false); return; }
    try {
      const data = new Uint8Array(await file.arrayBuffer());
      setChecked(data.every((byte,i) => byte === original[i]));
    } catch { setChecked(false); }
  }
  return (
    <>
      <PageTitle title="验证结果" lead={`检验对象是分支 ${audit.branch} 的本地副本，未向远端提交。`}
        action={<DownloadFile file="freeze-delta.csv" label="导出冻结差异" />}/>
      <div className="check-list">
        <CheckRow title="补丁可正向应用并完整回退">通过 git apply --check 与反向预检。在隔离副本中实际应用并撤销后，原文件逐字节一致。</CheckRow>
        <CheckRow title={`文档与索引测试 ${info.testsPassed}/${info.testsPassed} 通过`}>使用 Node.js {info.node} 检查两个 Skill 的入口、站内链接、脚本名和 11 位候选角色索引。</CheckRow>
        <CheckRow title={`${info.assetsVerified} 份资产严格哈希校验通过`}>角色素材、历史作品和母版未修改。提示词从歌曲链接开始的 {fmt(2126)} 字节完全一致，包括歌词、遮字和原始换行。</CheckRow>
        <CheckRow title="模型配置与技能路由已核对">TOML 只含 model 键。两份 Skill 入口内容一致，链接指向同一份根规则与制作文档。账号侧的模型可用性未实测。</CheckRow>
        <CheckRow title="冻结检查有 371 处原有差异" state="warning">只读检查在补丁前后均未通过：新增 352 个路径，缺失 18 个路径，1 个文件内容不同。两次输出逐字节相同。未改基线或文件权限。<a href="#questions">查看待确认事项</a></CheckRow>
        <CheckRow title="旧骨架预览依赖已移除" state="warning">上游已清理刚性本鲸素材。旧预览入口仍引用 whale_cutout，不能据此认定可用。补丁只调整了文档指向，没有重新引入素材或更改渲染器。</CheckRow>
        <CheckRow title="未执行 MV 或模型任务" state="skip">没有运行调用模板、渲染、导出、全量 qa:all 或远端推理，不代表已经完成成片验收。</CheckRow>
      </div>
      <h2 className="block-heading">核对下载的补丁</h2>
      <p className="reading">选择你下载的 .patch 文件，与本报告所附补丁逐字节比较。仅在本机读取，不会上传。</p>
      <div className="hash-line"><span>SHA-256</span><code>{audit.digest}</code><CopyButton value={audit.digest} label="复制 SHA-256"/></div>
      <input type="file" hidden ref={filePicker} accept=".patch,.diff" onChange={e => { const f = e.target.files?.[0]; if (f) void check(f); e.target.value = ''; }}/>
      <div className="flex items-center flex-wrap gap-4">
        <button className="btn secondary" onClick={() => filePicker.current?.click()}><FileCheck2 size={17} />选择补丁文件</button>
        {checked !== null && <span className={`flex items-center gap-2 text-sm ${checked ? 'success' : 'danger'}`} role="status">{checked ? <CheckCircle2 size={17}/> : <XCircle size={17}/>}{checked ? '核对通过，内容完全一致。' : '文件不一致或不可读，请核对版本。'}</span>}
      </div>
    </>
  );
}

export function LocalCheck() {
  return (
    <>
      <PageTitle title="本机补查" lead="沙盒没有挂载你的个人配置、账号记忆和其他项目，以下位置需要在本机核对。"
        action={<DownloadFile file="check-local.py" label="下载只读脚本" primary/>}/>
      <div className="read-only-note"><ShieldCheck size={18}/><span>脚本离线运行，只返回路径、候选类型和行号，不回显正文或密钥。脚本不会修改文件。</span></div>
      <div className="reading">
        <p>请先阅读脚本。在目标仓库根目录用 Python 3.10 或更新版本执行，根据下载位置调整路径。可在命令末尾追加其他项目的明确路径；只检查当前项目可加 <code>--no-home</code>。</p>
        <Command>{'python3 -B "$HOME/Downloads/check-local.py" .'}</Command>
        <p>符号链接、常见凭证文件和大于 2 MiB 的文件会跳过。记忆仅列位置。命中内容可能是历史示例，先判断其作用，再决定是否更改。分享清单前请隐去私人路径。</p>
      </div>
      <h2 className="block-heading">全局与外部位置</h2>
      <div className="outside-list">
        {audit.outside.map(([title, path, reason]) => <article key={title}><h3>{title}</h3><div className="reading"><p>{path}</p><p>{reason}</p></div></article>)}
      </div>
    </>
  );
}

export function Guide() {
  return (
    <>
      <PageTitle title="Agent 使用指南" lead="将补丁应用到本地仓库，再在真实客户端核对模型和技能。" action={<DownloadFile file="agent-guide.md" label="下载指南"/>}/>
      <div className="guide-actions flex items-center flex-wrap gap-3">
        <DownloadFile file={zipName} label="下载完整迁移包" primary/>
        <a className="btn secondary" href="#verification"><FileText size={16}/>查看验证结果</a>
      </div>
      <div className="reading guide-body">
        <Markdown components={{
          h1: () => null,
          h2: ({children}) => <h2 className="block-heading">{children}</h2>,
          pre: ({ children }) => isValidElement<{ children: string }>(children) ? <Command>{String(children.props.children)}</Command> : <pre>{children}</pre>,
          a: ({ href, children }) => <a target="_blank" rel="noreferrer" href={href}>{children}<ArrowUpRight size={12}/></a>,
        }}>{guide}</Markdown>
        <details className="font-notes mt-9 pt-5">
          <summary>离线报告字体许可</summary>
          <pre className="mt-4 whitespace-pre-wrap text-xs leading-relaxed">{`Geist\n${geistLicense}\nNoto Sans SC\n${scLicense}`}</pre>
        </details>
      </div>
    </>
  );
}
