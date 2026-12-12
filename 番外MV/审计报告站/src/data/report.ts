import { unzipSync } from 'fflate';
import zipUrl from './migration.zip?url&inline';

export type Decision = '精简' | '改写' | '新增' | '保留' | '删除';
export type FileEntry = {
  path: string;
  scope: '仓库' | '新增' | '压缩包';
  kind: string;
  decision: Decision;
  reason: string;
  size: number;
  sha: string;
  drift?: string;
  lines?: string;
  detail?: string;
  newSize?: number;
  added?: number;
  removed?: number;
};

type Snapshot = {
  base: string;
  branch: string;
  model: string;
  patch: string;
  digest: string;
  files: FileEntry[];
  rules: [string, Decision, string, string, string[]][];
  questions: [string, string, string, string][];
  outside: [string, string, string][];
  archives: [string, number, number, number][];
  verification: {
    node: string;
    testsPassed: number;
    assetsVerified: number;
    freezeLog: string;
    audioAndLyrics: string;
    lyrics: string;
  };
};

// Keep the original ZIP and patch bytes intact, even in the standalone HTML.
const bytes = Uint8Array.from(atob(zipUrl.split(',')[1]), c => c.charCodeAt(0));
const archive = unzipSync(bytes);
const text = (name: string) => new TextDecoder().decode(archive[name]);
export const audit: Snapshot = JSON.parse(text('audit-index.json'));
export const repoUrl = 'https://github.com/aavvcasdas/latest-aiyunying';
export const commitUrl = `${repoUrl}/tree/${audit.base}`;
export const projectFiles = audit.files.filter(f => f.scope !== '压缩包');
export const zipFiles = audit.files.filter(f => f.scope === '压缩包');
export const changedFiles = projectFiles.filter(f => f.decision !== '保留');
export const originalCount = projectFiles.filter(f => f.scope === '仓库').length;
export const filesByName = new Map(audit.files.map(f => [f.path, f]));
export const fmt = new Intl.NumberFormat('en-US').format;
export const sizeLabel = (n: number) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`;
export const zipName = 'astra-6.3-migration.zip';
export const patchContents = text(audit.patch);
export const guide = text('agent-guide.md');
export const patchFor = new Map(patchContents.trimEnd().split(/(?=^diff --git )/m).map(block => [
  block.split('\n', 1)[0].split(' b/')[1], block + (block.endsWith('\n') ? '' : '\n'),
]));

export const downloadItems = [
  { name: zipName, label: '完整迁移包', type: 'ZIP' },
  { name: audit.patch, label: '项目补丁', type: 'PATCH' },
  { name: 'audit-report.md', label: '完整体检报告', type: 'MD' },
  { name: 'inventory.csv', label: '逐文件清单', type: 'CSV' },
  { name: 'agent-guide.md', label: 'Agent 使用指南', type: 'MD' },
  { name: 'freeze-delta.csv', label: '冻结差异清单', type: 'CSV' },
  { name: 'check-local.py', label: '本机补查脚本', type: 'PY' },
];
export function save(name: string, value?: string) {
  const raw = name === zipName ? bytes : archive[name];
  const blob = value === undefined
    ? new Blob([new Uint8Array(raw)], { type: name === zipName ? 'application/zip' : 'application/octet-stream' })
    : new Blob([value], { type: 'text/plain;charset=utf-8' });
  const address = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = address;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(address), 10000);
}

export function linkFor(file: FileEntry) {
  const path = file.path.split('!/')[0].split('/').map(encodeURIComponent).join('/');
  return `${repoUrl}/blob/${audit.base}/${path}`;
}
