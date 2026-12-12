import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, ChevronDown, Copy, Download, FileDown, X } from 'lucide-react';
import { downloadItems, save, type Decision } from './data/report';

export function Logo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="36" height="36" fill="none">
      <defs>
        <linearGradient id="astra-logo" x1="8" y1="6" x2="32" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ede0ff"/><stop offset=".47" stopColor="#b296ff"/><stop offset="1" stopColor="#7857f6"/>
        </linearGradient>
      </defs>
      <path d="M21.7 1.2C22.4 14 24 16.5 38 19c-14.4 2.2-16.7 4.6-20 19.5C17.2 24.8 15.5 22 2 20.6 15.9 17.6 18.2 15 21.7 1.2Z" fill="url(#astra-logo)"/>
      <path d="m34 2 .9 4.2L39 7l-4.1 1-1 4.2L33 8l-4-1 4-.9L34 2Z" fill="#c8b1ff"/>
      <path d="M9.8 19.6C5 23.9 1 28.1 2.3 30.1c1.9 3.1 18.7-4.3 27.1-10.4 4.9-3.6 9-7.5 8.2-9-1-1.8-6 .1-9.5 1.7" stroke="url(#astra-logo)" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

export function GithubMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
      <path d="M12 .5a11.8 11.8 0 0 0-3.7 23c.6.1.8-.25.8-.57v-2.2c-3.3.72-4-1.4-4-1.4-.54-1.38-1.32-1.75-1.32-1.75-1.08-.74.09-.72.09-.72 1.19.08 1.82 1.22 1.82 1.22 1.06 1.8 2.79 1.28 3.47.98.1-.77.42-1.3.76-1.6-2.65-.3-5.43-1.32-5.43-5.86 0-1.3.46-2.36 1.23-3.19-.13-.3-.54-1.51.11-3.15 0 0 1-.32 3.27 1.22a11.36 11.36 0 0 1 5.96 0c2.28-1.54 3.27-1.22 3.27-1.22.65 1.64.24 2.85.12 3.15a4.6 4.6 0 0 1 1.22 3.19c0 4.55-2.79 5.55-5.45 5.85.43.38.81 1.1.81 2.23v3.25c0 .32.22.68.82.56A11.8 11.8 0 0 0 12 .5Z" />
    </svg>
  );
}

export function Status({ value }: { value: Decision }) {
  return <span className="decision" data-state={value}>{value}</span>;
}

export function CopyButton({ value, label, children }: { value: string; label: string; children?: ReactNode }) {
  const [state, setState] = useState<'ok' | 'failed' | null>(null);
  useEffect(() => {
    if (!state) return;
    const timer = setTimeout(() => setState(null), 1750);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState('ok');
    } catch {
      const field = document.createElement('textarea');
      field.value = value;
      field.style.cssText = 'position:fixed;left:-100vw;top:0;';
      (document.querySelector('dialog[open]') ?? document.body).appendChild(field);
      field.select();
      try { setState(document.execCommand('copy') ? 'ok' : 'failed'); }
      catch { setState('failed'); }
      field.remove();
    }
  }

  return (
    <button className={children ? 'btn secondary' : 'icon-btn copy'} aria-label={label} title={label} onClick={copy}>
      {state === 'ok' ? <Check className="success" size={15} /> : <Copy size={15} />}
      {children && (state === 'ok' ? '已复制' : state === 'failed' ? '复制失败，请手动复制' : children)}
      {state && !children && <span className="tooltip" role="status">{state === 'ok' ? '已复制' : '请手动复制'}</span>}
    </button>
  );
}

export function usePopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const checkOutside = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        ref.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('pointerdown', checkOutside);
    document.addEventListener('focusin', checkOutside);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', checkOutside);
      document.removeEventListener('focusin', checkOutside);
      document.removeEventListener('keydown', key);
    };
  }, [open]);
  return { ref, open, setOpen };
}

export function ExportMenu() {
  const { ref, open, setOpen } = usePopover();
  return (
    <div className="relative" ref={ref}>
      <button className="btn secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
        <FileDown size={17} />导出报告<ChevronDown className="subtle -mr-1" size={15}/>
      </button>
      {open && (
        <div className="popover export-pop">
          {downloadItems.slice(2, 6).map(item => (
            <button key={item.name} className="menu-line" onClick={() => { save(item.name); setOpen(false); }}>
              <Download size={15} />{item.label}<span className="ml-auto mono subtle text-xs">{item.type}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function PageTitle({ title, lead, action }: { title: string; lead: string; action?: ReactNode }) {
  return (
    <header className="page-title flex flex-wrap items-center justify-between gap-5">
      <div><h1>{title}</h1><p className="muted mt-2.5">{lead}</p></div>
      {action}
    </header>
  );
}

export function SearchBox({ query, onChange, placeholder = '搜索文件或路径' }: { query: string; onChange: (s: string) => void; placeholder?: string }) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]') || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.key === '/' && !e.metaKey && !e.ctrlKey) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  return (
    <label className="search-box">
      <svg className="shrink-0" aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5" strokeLinecap="round"/></svg>
      <input ref={input} aria-label={placeholder} type="text" value={query} placeholder={placeholder} onChange={e => onChange(e.target.value)}
        onKeyDown={e => { if (e.key === 'Escape') { if (query) onChange(''); else e.currentTarget.blur(); } }} />
      {query ? <button aria-label="清空搜索" onClick={() => onChange('')}><X size={15}/></button> : <kbd>/</kbd>}
    </label>
  );
}
