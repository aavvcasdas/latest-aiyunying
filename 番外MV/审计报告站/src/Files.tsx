import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUp, ArrowUpDown, ArrowUpRight, BookText, Box, Boxes, Braces,
  ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, CodeXml,
  FileArchive, FileCode2, FileCog, FileImage, FileText, GitCompareArrows,
  ListFilter, SearchX, ScrollText, ShieldCheck, SlidersHorizontal, Terminal, X,
} from 'lucide-react';
import { audit, changedFiles, fmt, linkFor, patchFor, projectFiles, sizeLabel, zipFiles, type FileEntry } from './data/report';
import { CopyButton, SearchBox, Status, usePopover } from './ui';
import { Diff } from './Diff';

export type OpenFile = (file: FileEntry, list?: FileEntry[]) => void;
const PAGE_SIZE = 20;
const labels = ['全部', '精简', '改写', '保留', '新增', '删除'];
const actions = ['不限', '有变更', ...labels.slice(1)];
const kinds = ['不限', ...new Set(audit.files.map(f => f.kind))];
const projectScopes = ['项目文件', '压缩包内部', '项目与压缩包'];
const defaults = { scope: 0, kind: '不限', decision: '不限' };
type Filter = typeof defaults;
type Sort = { key: 'path' | 'kind' | 'decision'; reverse: boolean } | null;

const fileIcons = {
  '规则文件': [FileText, '#82acff'], 'Skill': [Box, '#b597ff'], '提示词': [ScrollText, '#eab571'],
  '模型配置': [FileCog, '#6ed7b6'], '项目说明': [BookText, '#84b6fc'], '素材规范': [ShieldCheck, '#74cecd'],
  '工具配置': [Braces, '#78c6ee'], '自动化': [Terminal, '#ce9eed'], '交付契约': [GitCompareArrows, '#65ceb3'],
  '历史资料': [FileText, '#97a9c7'], '业务源码': [FileCode2, '#78aefe'], '业务数据': [Boxes, '#9c92f2'],
  '媒体文件': [FileImage, '#b69cde'],
} as const;

export function FileName({ file }: { file: FileEntry }) {
  const [Icon, color] = file.path.endsWith('.zip') ? [FileArchive, '#f2ba7d'] as const : (fileIcons[file.kind as keyof typeof fileIcons] ?? [CodeXml, '#97a9c7']);
  const segment = file.path.lastIndexOf('/') + 1;
  return (
    <span className="filename" title={file.path}>
      <Icon size={19} color={color} strokeWidth={1.8} />
      <span className="truncate"><span className="dirname">{file.path.slice(0, segment)}</span><wbr/><span className="basename">{file.path.slice(segment)}</span></span>
    </span>
  );
}

function Filters({ filter, change }: { filter: Filter; change: (filter: Filter) => void }) {
  const { ref, open, setOpen } = usePopover();
  const count = Number(filter.scope !== 0) + Number(filter.kind !== '不限') + Number(filter.decision !== '不限');
  return (
    <div className="relative" ref={ref}>
      <button className={`filter-btn btn secondary compact ${count ? 'active-filter' : ''}`} aria-expanded={open} aria-label="筛选文件" onClick={() => setOpen(!open)}>
        <SlidersHorizontal size={16}/><span>筛选</span>{count > 0 && <b>{count}</b>}
      </button>
      {open && (
        <div className="popover filters">
          <div className="flex items-center justify-between"><strong>筛选文件</strong>
            <button className="text-action" onClick={() => change(defaults)}>重置</button>
          </div>
          <label>检查范围<select value={filter.scope} onChange={e => change({ ...filter, scope: Number(e.target.value) })}>
            {projectScopes.map((s, i) => <option key={s} value={i}>{s}</option>)}
          </select></label>
          <label>处理方式<select value={filter.decision} onChange={e => change({ ...filter, decision: e.target.value })}>
            {actions.map(s => <option key={s}>{s}</option>)}
          </select></label>
          <label>文件类型<select value={filter.kind} onChange={e => change({ ...filter, kind: e.target.value })}>
            {kinds.map(s => <option key={s}>{s}</option>)}
          </select></label>
          <button className="btn primary compact w-full" onClick={() => setOpen(false)}>查看结果</button>
        </div>
      )}
    </div>
  );
}

export function Files({ openFile }: { openFile: OpenFile }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>(defaults);
  const [sort, setSort] = useState<Sort>(null);
  const [page, setPage] = useState(1);
  const [pageText, setPageText] = useState('');
  const listRef = useRef<HTMLElement>(null);
  const selectedFiles = useMemo(() => {
    const source = filter.scope === 1 ? zipFiles : filter.scope === 2 ? audit.files : projectFiles;
    const needle = query.toLowerCase().trim();
    const result = source.filter(file => {
      if (filter.kind !== '不限' && filter.kind !== file.kind) return false;
      if (filter.decision === '有变更' ? file.decision === '保留' : filter.decision !== '不限' && filter.decision !== file.decision) return false;
      return !needle || [file.path, file.kind, file.decision, file.reason, file.detail].some(s => s?.toLowerCase().includes(needle));
    });
    if (sort) result.sort((a,b) => (sort.reverse ? -1 : 1) * a[sort.key].localeCompare(b[sort.key], 'zh-CN'));
    return result;
  }, [filter, query, sort]);
  const maxPage = Math.ceil(selectedFiles.length / PAGE_SIZE);
  const visible = selectedFiles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const reset = () => { setFilter(defaults); setSort(null); setQuery(''); setPage(1); setPageText(''); };
  const jump = (next: number) => {
    setPage(Math.max(1, Math.min(next, maxPage)));
    setPageText('');
    if ((listRef.current?.getBoundingClientRect().top ?? 0) < 50) listRef.current?.scrollIntoView({ block: 'start' });
  };
  function header(label: string, key: NonNullable<Sort>['key']) {
    const on = sort?.key === key;
    const Icon = on ? (sort.reverse ? ArrowDown : ArrowUp) : ArrowUpDown;
    return (
      <button className={`sort ${on ? 'sorting' : ''}`} onClick={() => {
        setSort(on && sort.reverse ? null : { key, reverse: on });
        setPage(1); setPageText('');
      }} aria-label={`按${label}排序`}>{label}<Icon size={13} /></button>
    );
  }
  const active = [filter.scope ? projectScopes[filter.scope] : '', filter.decision === '不限' ? '' : filter.decision, filter.kind === '不限' ? '' : filter.kind].filter(Boolean);
  return (
    <section className="files-section" ref={listRef} aria-label="文件清单">
      <div className="files-toolbar flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <h2>文件清单</h2>
          <span className="count-text" title="包含 2 个新增文件" aria-live="polite">{fmt(selectedFiles.length)}</span>
        </div>
        <div className="file-tools flex items-center gap-2.5">
          <SearchBox query={query} onChange={q => { setQuery(q); setPage(1); setPageText(''); }}/>
          <Filters filter={filter} change={f => { setFilter(f); setPage(1); setPageText(''); }} />
        </div>
      </div>
      {active.length > 0 && <div className="active-filters flex flex-wrap items-center gap-2.5"><ListFilter size={15}/>{active.join(' / ')}<button className="text-action" onClick={() => { setFilter(defaults); setPage(1); }}>清除筛选</button></div>}
      <div className="file-table">
        <div className="file-grid file-head">
          <span>{header('文件路径', 'path')}</span>
          <span className="file-kind">{header('类型', 'kind')}</span>
          <span>{header('处理方式', 'decision')}</span>
          <span className="file-reason">诊断说明</span><span />
        </div>
        {visible.map(file => (
          <button key={file.path} className="file-grid file-row" aria-label={`${file.path}，${file.decision}。${file.reason} 查看文件诊断`} onClick={() => openFile(file, selectedFiles)}>
            <FileName file={file}/>
            <span className="file-kind">{file.kind}</span>
            <span><Status value={file.decision}/></span>
            <span className="file-reason">{file.reason}</span>
            <ChevronRight className="row-chevron" size={16} />
          </button>
        ))}
        {!visible.length && (
          <div className="no-files">
            <SearchX size={30}/><strong>没有匹配的文件</strong>
            <span>试试其他关键词或调整筛选范围。</span><button onClick={reset} className="btn secondary compact">清除搜索与筛选</button>
          </div>
        )}
      </div>
      {maxPage > 0 && (
        <footer className="pagination flex flex-wrap items-center justify-between gap-3">
          <span>显示 {fmt((page - 1) * PAGE_SIZE + 1)} 至 {fmt((page - 1) * PAGE_SIZE + visible.length)}，共 {fmt(selectedFiles.length)} 项</span>
          <div className="flex items-center gap-1">
            <button className="icon-btn" aria-label="第一页" onClick={() => jump(1)} disabled={page === 1}><ChevronsLeft size={17}/></button>
            <button className="icon-btn" aria-label="上一页" onClick={() => jump(page - 1)} disabled={page === 1}><ChevronLeft size={17}/></button>
            <form className="flex items-center gap-2 px-2" onSubmit={e => { e.preventDefault(); jump(Number(pageText) || page); }}>
              <input inputMode="numeric" aria-label="跳转页码" onFocus={e => e.currentTarget.select()} onBlur={() => setPageText('')}
                value={pageText || String(page)} onChange={e => setPageText(e.target.value.replace(/\D/g, ''))} /> / {maxPage}
            </form>
            <button className="icon-btn" aria-label="下一页" onClick={() => jump(page + 1)} disabled={page === maxPage}><ChevronRight size={17}/></button>
            <button className="icon-btn" aria-label="最后一页" onClick={() => jump(maxPage)} disabled={page === maxPage}><ChevronsRight size={17}/></button>
          </div>
        </footer>
      )}
      <p className="scope-note">项目清单含 2 个新增文件。可通过筛选查看 ZIP 内部条目。账号记忆与其他工作区需要<a href="#local">本机补查</a>。</p>
    </section>
  );
}

export function FilePanel({ file, list, openFile, close }: { file: FileEntry; list: FileEntry[]; openFile: OpenFile; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const index = list.indexOf(file);
  const diff = patchFor.get(file.path);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => { el.close(); };
  }, []);
  useEffect(() => {
    body.current?.scrollTo(0, 0);
  }, [file]);
  return (
    <dialog className="file-panel" ref={dialog} aria-labelledby="inspector-title" onCancel={close}
      onClick={e => { if (e.target === e.currentTarget && e.clientX < e.currentTarget.getBoundingClientRect().left) close(); }}>
      <div className="drawer-top flex items-center justify-between">
        <div className="flex items-center gap-2.5"><FileText size={18}/><strong id="inspector-title">文件诊断</strong></div>
        <button className="icon-btn" aria-label="关闭诊断" onClick={close}><X size={19}/></button>
      </div>
      <div className="drawer-content" ref={body}>
        <div className="flex items-start gap-2">
          <h2 className="break-all">{file.path}</h2>
          <CopyButton value={file.path} label="复制文件路径"/>
        </div>
        <div className="file-info flex flex-wrap items-center gap-3">
          <Status value={file.decision}/><span>{file.kind}</span>
          <span>{file.scope === '新增' ? sizeLabel(file.newSize!) : sizeLabel(file.size)}</span>
          {file.lines && file.scope !== '新增' && <span>原行号 {file.lines}</span>}
        </div>
        <p className="detail-summary">{file.detail || file.reason}</p>
        {file.drift && <p className="drift-note">冻结检查：{file.drift}。此差异在补丁前已存在，<a href="#questions" onClick={close}>查看待确认项</a>。</p>}
        {diff ? (
          <>
            <div className="flex items-center justify-between gap-2 mt-7 mb-3">
              <h3>变更对比</h3>
              <span className="mono flex items-center gap-3 text-sm"><span className="success">+{file.added}</span><span className="danger">-{file.removed}</span><CopyButton value={diff} label="复制差异"/></span>
            </div>
            <Diff path={file.path} wrap />
          </>
        ) : (
          <dl className="static-meta">
            <dt>检查来源</dt><dd>{file.scope === '压缩包' ? 'ZIP 内部文件，仅静态盘点' : 'Git 仓库基准提交'}</dd>
            <dt>{file.scope === '压缩包' ? '压缩包 ' : ''}Git blob</dt>
            <dd className="mono flex items-center gap-2 break-all">{file.sha}<CopyButton value={file.sha} label="复制 blob"/></dd>
          </dl>
        )}
        {file.sha && <a className="open-source" href={linkFor(file)} target="_blank" rel="noreferrer">查看基准{file.scope === '压缩包' ? '压缩包' : '文件'}<ArrowUpRight size={15}/></a>}
      </div>
      <footer className="drawer-bottom flex items-center justify-between">
        <span>{fmt(index + 1)} / {fmt(list.length)}</span>
        <div className="flex items-center gap-2">
          <button className="btn compact secondary" onClick={() => openFile(list[index - 1], list)} disabled={index <= 0}><ChevronLeft size={15}/>上一项</button>
          <button className="btn compact secondary" onClick={() => openFile(list[index + 1], list)} disabled={index === list.length - 1}>下一项<ChevronRight size={15}/></button>
        </div>
      </footer>
    </dialog>
  );
}

export function ChangeList({ wrap, query, openFile }: { wrap: boolean; query: string; openFile: OpenFile }) {
  const [expanded, setExpanded] = useState(() => new Set([changedFiles[0].path]));
  const subset = changedFiles.filter(f => f.path.toLowerCase().includes(query.toLowerCase().trim()));
  const showAll = subset.every(f => expanded.has(f.path));
  if (!subset.length) return <div className="no-files"><SearchX/>没有匹配的变更，请调整搜索关键词。</div>;
  return (
    <div>
      <div className="small-heading flex items-center justify-between">
        <span>共 {subset.length} 份差异</span>
        <button className="text-action" onClick={() => setExpanded(new Set(showAll ? [] : subset.map(f => f.path)))}>{showAll ? '全部折叠' : '全部展开'}</button>
      </div>
      {subset.map(file => {
        const expandedHere = expanded.has(file.path);
        return (
          <div className="diff-file" key={file.path}>
            <button className="diff-toggle" aria-expanded={expandedHere} onClick={() => {
              const next = new Set(expanded);
              if (expandedHere) next.delete(file.path); else next.add(file.path);
              setExpanded(next);
            }}>
              {expandedHere ? <ChevronDown size={17}/> : <ChevronRight size={17}/>}
              <FileName file={file} />
              <span className="flex ml-auto gap-3 items-center mono text-xs"><span className="success">+{file.added}</span><span className="danger">-{file.removed}</span></span>
            </button>
            {expandedHere && <>
              <div className="diff-meta flex items-center justify-between gap-2">
                <button className="text-action" onClick={() => openFile(file, subset)}>查看诊断 <ArrowUpRight size={14}/></button>
                <CopyButton value={patchFor.get(file.path)!} label="复制差异"/>
              </div>
              <Diff path={file.path} wrap={wrap}/>
            </>}
          </div>
        );
      })}
    </div>
  );
}
