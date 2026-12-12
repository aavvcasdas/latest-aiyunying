import { useEffect } from 'react';
import {
  ArrowUpRight, BookOpenText, CheckCircle2, ChevronDown, CircleHelp, Download,
  FileArchive, GitBranch, GitCommitHorizontal, GitCompareArrows, LayoutDashboard,
  Menu, MonitorCog, Moon, PanelLeftClose, PanelLeftOpen, ScanLine, ShieldCheck,
  Sun, X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { audit, changedFiles, commitUrl, fmt, originalCount, repoUrl, save, zipName } from './data/report';
import { CopyButton, ExportMenu, GithubMark, Logo, usePopover } from './ui';
import Orbit from './Orbit';

const nav = [
  { id: 'report', label: '体检概览', icon: LayoutDashboard, count: 0 },
  { id: 'rules', label: '规则诊断', icon: ScanLine, count: 0 },
  { id: 'changes', label: '变更对比', icon: GitCompareArrows, count: changedFiles.length },
  { id: 'questions', label: '待确认', icon: CircleHelp, count: audit.questions.length },
  { id: 'verification', label: '验证结果', icon: ShieldCheck, count: 0 },
  { id: 'local', label: '本机补查', icon: MonitorCog, count: 0 },
  { id: 'guide', label: 'Agent 使用指南', icon: BookOpenText, count: 0 },
] as const;

type Page = (typeof nav)[number]['id'];

export function currentPage(): Page {
  return nav.find(link => link.id === window.location.hash.slice(1))?.id ?? 'report';
}

type RailProps = {
  page: Page;
  compact: boolean;
  opened: boolean;
  close: () => void;
  toggleWidth: () => void;
};

export function Rail({ page, compact, opened, close, toggleWidth }: RailProps) {
  useEffect(() => {
    if (!opened) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [opened, close]);
  const sizeLabel = compact ? '展开侧边栏' : '收起侧边栏';
  return (
    <>
      {opened && <div className="menu-backdrop" aria-hidden onClick={close} />}
      <aside className={`rail ${opened ? 'opened' : ''}`}>
        <div className="brand-row flex items-center justify-between">
          <a className="brand flex items-center" href="#report" aria-label="Astra Audit 体检概览" onClick={close}>
            <Logo/><span className="rail-text">Astra <span>Audit</span></span>
          </a>
          <button className="icon-btn mobile-trigger" onClick={close} aria-label="关闭导航"><X size={19}/></button>
        </div>
        <nav className="flex-1" aria-label="报告导航">
          {['迁移审计', '工具与指南'].map((title, i) => (
            <div key={title} className="nav-group">
              <div className="nav-heading rail-text">{title}</div>
              {(i === 0 ? nav.slice(0, 4) : nav.slice(4)).map(({ id, icon: Icon, label, count }) => (
                <a href={`#${id}`} key={id} className="rail-link" aria-current={id === page ? 'page' : undefined}
                  aria-label={label} title={compact ? label : undefined} onClick={() => { close(); if (page === id) window.scrollTo(0, 0); }}>
                  {id === page && <motion.span layoutId="nav-highlight" className="nav-highlight" transition={{ type: 'spring', bounce: 0.12, duration: 0.36 }} />}
                  <Icon size={19} strokeWidth={1.85}/>
                  <span className="rail-text">{label}</span>
                  {count > 0 && <span className={`nav-count rail-text ${id === 'questions' ? 'attention' : ''}`}>{count}</span>}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <div className="rail-bottom">
          <button className="rail-link" onClick={() => { save(zipName); close(); }} aria-label="下载完整迁移包" title="下载完整迁移包 (ZIP)">
            <FileArchive size={18}/><span className="rail-text">完整迁移包</span><Download className="ml-auto rail-text" size={16} />
          </button>
          <hr/>
          <button className="rail-link size-toggle" aria-label={sizeLabel} title={sizeLabel} onClick={toggleWidth}>
            {compact ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18}/>}
            <span className="rail-text">{sizeLabel}</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export function TopBar({ light, toggleTheme, toggleMenu }: { light: boolean; toggleTheme: () => void; toggleMenu: () => void }) {
  const { ref, open, setOpen } = usePopover();
  const theme = light ? '切换到深色模式' : '切换到浅色模式';
  return (
    <header className="topbar flex items-center justify-between gap-3">
      <div className="repo-info flex min-w-0 items-center">
        <button className="icon-btn mobile-trigger" onClick={toggleMenu} aria-label="打开导航"><Menu size={21}/></button>
        <a className="repo-link flex min-w-0 items-center" href={repoUrl} target="_blank" rel="noreferrer" title="打开项目仓库">
          <GithubMark/><span className="owner muted">aavvcasdas</span><span className="owner subtle">/</span>
          <strong className="truncate">latest-aiyunying</strong>
        </a>
        <span className="bar-divider" />
        <div className="branch-container relative min-w-0" ref={ref}>
          <button className="branch-toggle flex max-w-full items-center gap-2" aria-label="分支与提交信息" aria-expanded={open} onClick={() => setOpen(!open)}>
            <GitBranch className="shrink-0" size={16} />
            <span className="truncate">{audit.branch}</span>
            <ChevronDown className="shrink-0" size={14}/>
          </button>
          {open && (
            <div className="popover branch-pop">
              <p>审计分支</p>
              <div><code>{audit.branch}</code><CopyButton label="复制分支名" value={audit.branch}/></div>
              <p>基准提交</p>
              <div><code>{audit.base}</code><CopyButton label="复制完整提交哈希" value={audit.base}/></div>
              <a href={commitUrl} rel="noreferrer" target="_blank" className="flex items-center gap-1 accent">查看 GitHub 快照 <ArrowUpRight size={15}/></a>
            </div>
          )}
        </div>
      </div>
      <div className="top-actions flex shrink-0 items-center">
        <button aria-label={theme} title={theme} className="icon-btn theme-btn" onClick={toggleTheme}>
          {light ? <Moon size={19}/> : <Sun size={19}/>}
        </button>
        <a className="repo-external" href={`${repoUrl}/tree/${encodeURIComponent(audit.branch)}`} target="_blank" rel="noreferrer" aria-label="打开项目分支">
          <span>查看仓库</span><ArrowUpRight size={16}/>
        </a>
      </div>
    </header>
  );
}

export function ReportHero() {
  return (
    <section className="report-hero relative">
      <div className="absolute inset-0 overflow-hidden"><Orbit/></div>
      <motion.div className="hero-content relative" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42 }}>
        <div className="hero-status flex items-center">
          <span className="flex items-center gap-1.5"><CheckCircle2 size={15} strokeWidth={2.1}/>静态审计完成</span>
          <span className="bar-divider"/>
          <a className="flex items-center gap-1.5" href={`${repoUrl}/commit/${audit.base}`} target="_blank" rel="noreferrer" title="查看基准提交">
            <GitCommitHorizontal size={17}/><span className="mono">{audit.base.slice(0, 7)}</span>
          </a>
          <CopyButton label="复制提交哈希" value={audit.base} />
        </div>
        <h1>GPT-6.3 Astra <span>迁移报告</span></h1>
        <p><span className="whitespace-nowrap">共扫描 <strong>{fmt(originalCount)}</strong> 个文件，</span><span className="whitespace-nowrap">修改 <strong>{changedFiles.length - 2}</strong> 个，</span><span className="whitespace-nowrap">新增 <strong>2</strong> 个，移除 <strong>4</strong> 处重复规则。</span></p>
        <div className="hero-buttons flex flex-wrap items-center gap-3">
          <button className="btn primary" onClick={() => save(audit.patch)}><Download size={17} strokeWidth={2.1}/>下载补丁</button>
          <ExportMenu />
        </div>
      </motion.div>
    </section>
  );
}
