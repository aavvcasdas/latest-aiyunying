import { useMemo } from 'react';
import { patchFor } from './data/report';

function readDiff(path: string) {
  const patch = patchFor.get(path) ?? '';
  let before = 0, after = 0;
  const start = patch.indexOf('@@');
  return patch.slice(start).replace(/\r?\n$/, '').split(/\r?\n/).map(line => {
    const range = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line);
    if (range) {
      before = Number(range[1]);
      after = Number(range[2]);
      return { type: 'range', body: line, oldLine: null, newLine: null, sign: '' };
    }
    const sign = line[0];
    return {
      type: sign === '+' ? 'added' : sign === '-' ? 'removed' : 'context',
      body: line.slice(1), sign,
      oldLine: sign === '+' ? null : before++, newLine: sign === '-' ? null : after++,
    };
  });
}

export function Diff({ path, wrap }: { path: string; wrap: boolean }) {
  const rows = useMemo(() => readDiff(path), [path]);
  return (
    <div className={`diff-view ${wrap ? 'wrapping' : ''}`} tabIndex={0} aria-label={`${path} 的逐行变更`}>
      <div className="diff-lines">
        {rows.map((row, i) => (
          <div key={i} className={`diff-row ${row.type}`}>
            <span className="lineno">{row.oldLine}</span><span className="lineno">{row.newLine}</span>
            <span className="sign">{row.sign}</span><code>{row.body || ' '}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
