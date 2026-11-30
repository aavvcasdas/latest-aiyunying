/**
 * 字面层：逐词逐字卡点的歌词排版 + HUD。
 * 画在独立的文字画布上，不吃场景后期，所以始终锐利。
 */
import { C2, F, W, H, text, textW, eo, eo5, sat, hit, lerp, rect, beatAt, rgba, pulse } from './core';
import { LINES, DEF, sectionAt, lineAt, type Line } from './lyrics';

interface G { ch: string; x: number; y: number; size: number; tc: number; em: boolean; row: number; w: number; wi: number }
interface Lay { g: G[]; rows: { x0: number; x1: number; y: number }[]; vert: boolean }
const lays = new Map<number, Lay>();
export function resetTypo() { lays.clear(); }
const famOf = (L: Line) => F[L.p.font ?? 'serif'];

function layout(c: C2, li: number): Lay {
  const got = lays.get(li); if (got) return got;
  const L = LINES[li], p = L.p, size = p.size ?? 90, fam = famOf(L), g: G[] = [];
  const rows: Lay['rows'] = [];
  if (p.k === 'en') {
    const sz = p.size ?? 54, y = p.y ?? 902, sp = sz * 0.3; let x = 0;
    L.w.forEach(([tw, s], wi) => { const w = textW(c, s, sz, F.play, 0, 700, true); g.push({ ch: s, x: x + w / 2, y, size: sz, tc: tw, em: false, row: 0, w, wi }); x += w + sp; });
    const off = W / 2 - (x - sp) / 2; g.forEach(q => (q.x += off));
    rows.push({ x0: off, x1: off + x - sp, y });
  } else if (p.k === 'row') {
    let row = 0, x = 0; rows.push({ x0: 0, x1: 0, y: 0 });
    L.w.forEach(([tw, s], wi) => {
      if (p.br !== undefined && wi === p.br) { row++; x = p.indent ?? 0; rows.push({ x0: x, x1: x, y: 0 }); }
      if (s.startsWith(' ') && x > rows[row].x0) x += size * 0.45;
      const str = s.trim(), em = p.em?.includes(wi) ?? false, sz = em ? size * 1.28 : size;
      const tn = wi + 1 < L.w.length ? L.w[wi + 1][0] : L.b, chars = [...str], per = Math.min(0.17, ((tn - tw) / chars.length) * 0.85);
      chars.forEach((ch, ci) => { const w = textW(c, ch, sz, fam); g.push({ ch, x: x + w / 2, y: 0, size: sz, tc: tw + ci * per, em, row, w, wi }); x += w; });
      x += size * 0.04; rows[row].x1 = x;
    });
    rows.forEach((r, i) => {
      const off = (p.x ?? 0) + (p.align === 'c' ? -(r.x1 + r.x0) / 2 : p.align === 'r' ? -r.x1 : 0), y = (p.y ?? 200) + i * size * 1.34;
      g.forEach(q => { if (q.row === i) { q.x += off; q.y = y; } });
      r.x0 += off; r.x1 += off; r.y = y;
    });
  } else if (p.k === 'vert') {
    let col = 0, yy = 0; rows.push({ x0: p.x ?? 0, x1: 0, y: p.y ?? 150 });
    L.w.forEach(([tw, s], wi) => {
      if (p.cols?.includes(wi)) { col++; yy = 0; rows.push({ x0: (p.x ?? 0) - col * size * 1.42, x1: 0, y: p.y ?? 150 }); }
      const str = s.trim(), em = p.em?.includes(wi) ?? false, sz = em ? size * 1.26 : size;
      const tn = wi + 1 < L.w.length ? L.w[wi + 1][0] : L.b, chars = [...str], per = Math.min(0.17, ((tn - tw) / chars.length) * 0.85);
      chars.forEach((ch, ci) => { g.push({ ch, x: (p.x ?? 0) - col * size * 1.42, y: (p.y ?? 150) + yy + sz / 2, size: sz, tc: tw + ci * per, em, row: col, w: sz, wi }); yy += sz * 1.04; });
      rows[col].x1 = yy;
    });
  }
  const lay = { g, rows, vert: p.k === 'vert' };
  lays.set(li, lay); return lay;
}

function drawLine(c: C2, t: number, li: number) {
  const L = LINES[li], p = L.p; if (p.k === 'none') return;
  const lay = layout(c, li), fam = p.k === 'en' ? F.play : famOf(L);
  const col = p.col ?? (p.k === 'en' ? '#2b1608' : DEF.col), acc = p.acc ?? (p.k === 'en' ? '#b3122d' : DEF.acc);
  const stroke = p.stroke ?? (p.k === 'en' ? 'rgba(246,234,204,.92)' : DEF.stroke), anim = p.anim ?? 'rise';
  const q = sat((t - (L.b - 0.13)) / 0.13), outA = 1 - q;
  if (outA <= 0) return;
  // 装饰：进度下划线 + 序号
  let lastX = -1, lastY = -1;
  for (const g of lay.g) if (t >= g.tc) { lastX = g.x + g.w / 2; lastY = g.y + g.size / 2; }
  c.save(); c.globalAlpha = outA;
  if (p.k === 'row') {
    lay.rows.forEach((r, i) => {
      const gs = lay.g.filter(x => x.row === i && t >= x.tc); if (!gs.length) return;
      const x1 = gs[gs.length - 1].x + gs[gs.length - 1].w / 2, k = eo(sat((t - gs[gs.length - 1].tc) / 0.14));
      const x0 = r.x0, sz = p.size ?? 90;
      rect(c, x0, r.y + sz * 0.66, lerp(Math.max(0, x1 - x0 - 60), x1 - x0, k), Math.max(3, sz * 0.045), acc, 0.95);
      rect(c, x0, r.y + sz * 0.66 + sz * 0.09, (x1 - x0) * 0.35, 2, col, 0.6);
    });
    const r0 = lay.rows[0], sz = p.size ?? 90;
    text(c, `No.${String(li).padStart(2, '0')} ／ ${L.sec}`, r0.x0 + 4, r0.y - sz * 0.86, 19, { font: F.dot, weight: 400, color: acc, align: 'left', ls: 2, a: sat((t - L.a) / 0.2) * 0.95, stroke: 'rgba(0,0,0,.6)', sw: 4 });
  } else if (p.k === 'vert') {
    lay.rows.forEach((r, i) => {
      const gs = lay.g.filter(x => x.row === i && t >= x.tc); if (!gs.length) return;
      const y1 = gs[gs.length - 1].y + gs[gs.length - 1].size / 2, sz = p.size ?? 90;
      rect(c, r.x0 + sz * 0.72, r.y, Math.max(3, sz * 0.045), y1 - r.y, acc, 0.95);
    });
    const r0 = lay.rows[0], sz = p.size ?? 90;
    text(c, `No.${String(li).padStart(2, '0')}`, r0.x0 + sz * 0.72, r0.y - 22, 19, { font: F.dot, weight: 400, color: acc, ls: 2, a: sat((t - L.a) / 0.2) * 0.95, stroke: 'rgba(0,0,0,.6)', sw: 4 });
  } else if (p.k === 'en') {
    const r = lay.rows[0], k = eo(sat((t - L.a) / 0.5));
    rect(c, W / 2 - 260 * k, r.y + 44, 520 * k, 2, col, 0.5);
    if (L.zh) text(c, L.zh, W / 2, r.y + 84, 34, { font: F.serif, weight: 700, color: '#5a3212', ls: 5, a: sat((t - L.a - 0.1) / 0.4), stroke: 'rgba(246,234,204,.9)', sw: 7 });
  }
  void lastX; void lastY;
  // 字
  for (const g of lay.g) {
    const dt = t - g.tc; if (dt < 0) continue;
    let a = 1, dy = 0, sx = 1, sy = 1, rot = 0;
    if (p.k === 'en') { const k = eo(sat(dt / 0.35)); a = k; dy = (1 - k) * 22; }
    else if (anim === 'rise') { const k = eo(sat(dt / 0.17)); a = k; dy = (1 - k) * g.size * 0.42; rot = (1 - k) * 0.12; }
    else if (anim === 'cut') { const k = eo5(sat(dt / 0.12)); sy = 0.05 + 0.95 * k; sx = 1 + (1 - k) * 0.5; a = sat(dt / 0.03); }
    else { const k = eo5(sat(dt / 0.15)); sx = sy = lerp(2.5, 1, k); a = sat(dt / 0.04); rot = (1 - k) * (g.wi % 2 ? 0.14 : -0.14); }
    const x = g.x + q * (lay.vert ? 0 : 46), y = g.y + dy + (lay.vert ? q * 46 : 0);
    const glow = hit(t, g.tc, 3.4);
    if (anim === 'cut' && dt < 0.12) rect(c, g.x - g.w * 0.6, g.y - 3, g.w * 1.2, 6, '#fff', (1 - dt / 0.12) * a);
    const italic = p.k === 'en', weight = p.k === 'en' ? 700 : 900;
    if (anim === 'slam') text(c, g.ch, x + g.size * 0.055, y + g.size * 0.055, g.size, { font: fam, color: acc, a: a * 0.95, sx, sy, rot, weight });
    text(c, g.ch, x, y, g.size, { font: fam, color: g.em ? acc : col, a, sx, sy, rot, stroke, sw: g.size * (p.k === 'en' ? 0.16 : 0.13), italic, weight });
    if (!g.em && glow > 0.03 && p.k !== 'en') text(c, g.ch, x, y, g.size, { font: fam, color: acc, a: a * glow * 0.9, sx, sy, rot, weight });
    if (g.em && glow > 0.03) text(c, g.ch, x, y, g.size, { font: fam, color: '#ffffff', a: a * glow * 0.7, sx, sy, rot, weight });
  }
  c.restore();
}

export function drawLyrics(c: C2, t: number) {
  for (let i = 0; i < LINES.length; i++) { const L = LINES[i]; if (t >= L.a - 0.05 && t <= L.b + 0.02) drawLine(c, t, i); }
}

export interface HudInfo { shot: number; shots: number; id: string; col: string; a: number }
export function drawHUD(c: C2, t: number, info: HudInfo) {
  if (info.a <= 0.01) return;
  const col = info.col, dim = 0.62 * info.a, sec = sectionAt(t);
  c.save();
  // 角标
  c.strokeStyle = rgba(col.length === 7 ? col : '#ffffff', 0.5 * info.a); c.lineWidth = 2;
  for (const [x, y, sx, sy] of [[34, 16, 1, 1], [W - 34, 16, -1, 1], [34, H - 16, 1, -1], [W - 34, H - 16, -1, -1]] as const) {
    c.beginPath(); c.moveTo(x, y + 22 * sy); c.lineTo(x, y); c.lineTo(x + 22 * sx, y); c.stroke();
  }
  const o = { font: F.dot, weight: 400 as const, color: col, a: dim, ls: 1.5 };
  // 左上：片名 + 段落
  text(c, '「逃离童话镇」', 50, 33, 21, { font: F.hei, color: col, a: dim + 0.15, align: 'left' });
  text(c, `ESCAPE FROM FAIRYTALE TOWN ／ ${sec.name}`, 208, 34, 17, { ...o, align: 'left' });
  // 右上：BPM / 小节 / 拍
  const n = Math.floor(beatAt(t)), bar = Math.floor((n - 3) / 4) + 2, bib = (((n - 3) % 4) + 4) % 4;
  text(c, `BPM 117.5 · 4/4 ／ BAR ${String(Math.max(0, bar)).padStart(3, '0')}`, W - 142, 34, 17, { ...o, align: 'right' });
  for (let i = 0; i < 4; i++) rect(c, W - 128 + i * 20, 26, 13, 13, col, (i === bib ? 0.55 + 0.45 * pulse(t, 6) : 0.22) * info.a);
  // 左下：当前歌词标签
  const li = lineAt(t);
  if (li >= 0) {
    const L = LINES[li], s = L.zh ?? L.w.map(x => x[0] <= t + 5 ? x[1] : '').join('').replace(/ /g, '　');
    text(c, `【${s.replace(/[，。]$/, '')}】`, 50, H - 31, 20, { font: F.hei, weight: 900, color: col, a: dim + 0.12, align: 'left', ls: 1 });
  }
  // 右下：时间码 + 镜号
  const mm = Math.floor(t / 60), ss = Math.floor(t % 60), ff = Math.floor((t % 1) * 30);
  const tc = `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}:${String(ff).padStart(2, '0')}`;
  text(c, `SHOT ${String(info.shot).padStart(2, '0')}/${info.shots} · ${info.id} ／ ${tc}`, W - 50, H - 31, 17, { ...o, align: 'right' });
  c.restore();
}
