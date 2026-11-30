/** 分镜一：序章（旧童话 · 纸页皮影）→ Stop! → 标题卡 */
import {
  C2, W, H, F, PI, BEAT, text, textW, fill, grad, halo, ring, line, rect, poly, rays, speed, stripes, shards, confetti, parchment,
  wolf, prince, heart, stamp, act, walk, lerp, prog, eo, eo5, eio, back, sat, clamp, rgba, hash, hit, type Cid,
} from './core';
import { A, CAST, castTag, ringPulse } from './fx';

const INKC = '#2a160a', RED = '#b3122d';
export const idleOf = (id: Cid) => (id === 'gpt' ? 'float' : 'idle');
export const cheerOf = (id: Cid) => (id === 'gpt' ? 'cast' : 'hop');

function paperTree(c: C2, x: number, y: number, h: number, col: string) {
  if (h <= 2) return; const w = h * 0.36;
  rect(c, x - 4, y - h * 0.2, 8, h * 0.2 + 70, col);
  for (let k = 0; k < 3; k++) { const yy = y - h * 0.16 - h * 0.26 * k, ww = w * (1 - k * 0.24); poly(c, [x - ww, yy, x, yy - h * 0.4, x + ww, yy], col); }
}

/** P1–P4 0.00–20.42：古书纸页上的皮影戏（一切都是墨色剪影，只有小红帽是红的） */
export function sPrologue(c: C2, t: number) {
  const gold = t >= 17.2, GY = 770;
  parchment(c, t, gold ? 1 : 0);
  line(c, 190, GY, W - 190, GY, 3, rgba(INKC, 0.6));
  for (let i = 0; i < 40; i++) line(c, 200 + i * 38.5, GY + 8, 214 + i * 38.5, GY + 22, 1.5, rgba(INKC, 0.3));
  if (t < 12.27) {
    text(c, 'Fairy Tales', W / 2, 250, 150, { font: F.play, italic: true, weight: 700, color: INKC, a: eo(prog(t, 2.2, 1.2)) * 0.92, ls: 4 });
    text(c, '—  Chapter I  ·  Little Red  —', W / 2, 372, 32, { font: F.play, italic: true, weight: 700, color: INKC, a: eo(prog(t, 3.0, 1)) * 0.7, ls: 6 });
    // 狼（在树后升起 → 扑咬）
    const wr = prog(t, 8.24, 0.9);
    if (wr > 0) {
      const lunge = eio(prog(t, 10.1, 0.3)), wx = lerp(1430, 1040, lunge), wy = lerp(GY + 300, GY - 190, eo(wr));
      const jaw = t < 10.4 ? eio(prog(t, 9.4, 0.7)) : 1 - eo5(prog(t, 10.4, 0.07));
      rect(c, wx + 150, wy + 200, 8, 400, INKC);
      wolf(c, wx, wy, 255, jaw, INKC, RED, true, '#f1e2bf');
    }
    // 纸树：gets lost
    const trees: [number, number][] = [[330, 1], [520, 0.8], [1010, 0.9], [1270, 1.15], [1480, 0.85], [1650, 1.05]];
    trees.forEach(([x, s], i) => paperTree(c, x, GY, 230 * s * back(prog(t, 6.5 + i * 0.07, 0.35)), INKC));
    // 路牌：两片箭头反向乱转
    const sp = eo(prog(t, 6.5, 0.3));
    if (sp > 0) {
      const spin = (1 - eo(prog(t, 6.5, 1.4))) * 9;
      rect(c, 896, GY - 250 * sp, 8, 250 * sp + 60, INKC);
      for (const [dy, dir] of [[-230, 1], [-170, -1]] as const) {
        c.save(); c.translate(900, GY + dy * sp); c.rotate(spin * dir); c.scale(dir, 1);
        poly(c, [-20, -20, 90, -20, 120, 0, 90, 20, -20, 20], INKC); c.restore();
      }
    }
    // 小红帽纸偶
    const eaten = t >= 10.4, rx = lerp(-160, 700, eo(prog(t, 5.4, 1.1)));
    if (t >= 5.4 && !eaten) {
      rect(c, rx - 3, GY - 10, 6, 120, INKC);
      const shiver = t > 8.6 ? Math.sin(t * 60) * 3 : 0;
      if (t < 6.5) walk(c, 'doubao', t, rx, GY, 3.7, { sil: RED });
      else act(c, 'doubao', t > 8.3 ? 'surprise' : 'tilt', t, rx + shiver, GY, 3.7, { sil: RED, t0: t > 8.3 ? 8.3 : 6.5 });
      const qk = back(prog(t, 6.62, 0.25)) * (1 - prog(t, 8.2, 0.2));
      text(c, '?', rx + 96, GY - 330, 110 * qk, { font: F.play, italic: true, weight: 700, color: RED });
    }
    if (eaten) {
      fill(c, '#1a0904', 0.38 * eo(prog(t, 10.4, 0.2)));
      const ft = t - 10.75;
      if (ft > 0) { // 只剩一片红帽飘落
        const y = Math.min(GY - 12, GY - 330 + ft * 300), fl = y < GY - 12 ? 1 : 0, x = 800 + Math.sin(ft * 5) * 50 * fl;
        c.save(); c.translate(x, y); c.rotate(Math.sin(ft * 6) * 0.7 * fl); poly(c, [-34, 12, 0, -30, 34, 12, 0, 4], RED); c.restore();
      }
    }
  } else {
    text(c, gold ? 'and they lived' : 'The End ?', W / 2, gold ? 170 : 250, gold ? 44 : 150, { font: F.play, italic: true, weight: 700, color: INKC, a: 0.9, ls: 4 });
    if (!gold) text(c, '—  Chapter Last  ·  The Wedding  —', W / 2, 372, 32, { font: F.play, italic: true, weight: 700, color: INKC, a: 0.7, ls: 6 });
    const bump = eo(prog(t, 15.24, 0.3)), hop = Math.abs(Math.sin((t - 15.24) * PI / BEAT)) * 16 * (t > 15.24 ? 1 : 0);
    const px = lerp(lerp(-170, 700, eo(prog(t, 13.82, 0.9))), 850, bump), qx = lerp(lerp(W + 170, 1230, eo(prog(t, 14.3, 0.8))), 1075, bump);
    // 婚礼拱门
    const ar = back(prog(t, 15.24, 0.42));
    if (ar > 0) {
      c.save(); c.translate(0, (1 - ar) * -500); c.strokeStyle = INKC; c.lineWidth = 14; c.beginPath(); c.arc(960, GY, 350, PI, 0); c.stroke();
      c.lineWidth = 4; c.beginPath(); c.arc(960, GY, 322, PI, 0); c.stroke();
      for (let i = 0; i < 9; i++) { const an = PI + (i + 0.5) / 9 * PI; heart(c, 960 + Math.cos(an) * 350, GY + Math.sin(an) * 350, 34, RED); }
      for (const s of [-1, 1]) { c.save(); c.translate(960 + s * 70, GY - 330); c.rotate(Math.sin(t * 9 + s) * 0.35); rect(c, -2, 0, 4, 50, INKC); poly(c, [-26, 96, -18, 56, 0, 44, 18, 56, 26, 96], INKC); c.restore(); }
      c.restore();
    }
    rect(c, px - 3, GY - 10, 6, 120, INKC); rect(c, qx - 3, GY - 10, 6, 120, INKC);
    act(c, 'claude', 'idle', t, px, GY - hop, 3.5, { sil: INKC, wear: 'crown' });
    prince(c, qx, GY - hop, 300, Math.sin(t * 3) * 0.03, 1, '#3a2414', '#f1e2bf');
    for (let i = 0; i < 5; i++) { const ht = t - 15.5 - i * 0.26; if (ht > 0) heart(c, 962 + Math.sin(ht * 3 + i) * 60, GY - 300 - ht * 110, 26 + i * 5, RED, sat(1.6 - ht * 0.55)); }
    if (gold) {
      const k = eo5(prog(t, 17.94, 0.4));
      if (k > 0) {
        c.save(); c.beginPath(); c.rect(960 - 620 * k, 190, 1240 * k, 180); c.clip();
        poly(c, [340, 228, 1580, 228, 1540, 286, 1580, 344, 340, 344, 380, 286], '#b3122d');
        rect(c, 340, 238, 1240, 4, '#ffd24a'); rect(c, 340, 330, 1240, 4, '#ffd24a');
        text(c, 'Happily Ever After', W / 2, 290, 86, { font: F.play, italic: true, weight: 700, color: '#fff3d6', ls: 3 }); c.restore();
      }
      confetti(c, t, 17.94, 3, 110, ['#ffd24a', '#b3122d', '#fff3d6', '#e8a33d'], 960, 300, 0.85);
      stamp(c, 'THE END', 1490, 560, 78, -0.16, RED, prog(t, 19.0, 0.3), F.play);
    }
  }
  // 翻页
  const sw = prog(t, 12.05, 0.45);
  if (sw > 0 && sw < 1) {
    const x = lerp(W + 100, -(W + 500), eio(sw)), bw = W + 400;
    const g = c.createLinearGradient(x, 0, x + bw, 0);
    g.addColorStop(0, '#8a6a3a'); g.addColorStop(0.04, '#f6ead0'); g.addColorStop(0.5, '#e6d3a4'); g.addColorStop(0.96, '#d9c391'); g.addColorStop(1, '#6a4d26');
    c.fillStyle = g; c.fillRect(x, 0, bw, H);
  }
}

/** P5 20.42：Stop! —— 旧童话被按下暂停，小红帽第一次以彩色出现 */
export function sStop(c: C2, t: number) {
  sPrologue(c, 20.3);
  c.save(); c.globalCompositeOperation = 'multiply'; fill(c, '#d81b3c'); c.restore();
  const k = eo5(prog(t, 20.42, 0.16));
  c.save(); c.translate(W / 2, H / 2 + 30); c.rotate(-0.07);
  rect(c, -1300, -200 * k, 2600, 400 * k, '#07030a');
  stripes(c, 0, -216 * k, 2600, 28, 0, 64, '#ffd24a', t * 240); stripes(c, 0, 216 * k, 2600, 28, 0, 64, '#ffd24a', -t * 240);
  const s = lerp(2.6, 1, k);
  text(c, 'STOP!', 262, 12, 330, { font: F.hei, color: '#e3203e', sx: s, sy: s });
  text(c, 'STOP!', 250, 0, 330, { font: F.hei, color: '#ffffff', sx: s, sy: s });
  text(c, '停 ！ 我 不 喜 欢 这 个 故 事', 250, 164, 30, { font: F.hei, color: '#ffd24a', a: prog(t, 20.6, 0.2), ls: 8 });
  c.restore();
  halo(c, 430, 600, 460, '#ff3355', 0.5);
  ringPulse(c, t, 20.42, 430, 560, '#ffffff', 120, 900, 14, 0.5);
  A(c, 'doubao', 'surprise', t, 430, 1020, 9.4, { t0: 20.42 });
  castTag(c, t, 20.62, 590, 420, 'doubao', 0.86, 1);
  text(c, '■ PAUSE', 150, 130, 30, { font: F.dot, weight: 400, color: '#fff', a: Math.floor(t * 6) % 2 ? 1 : 0.4, ls: 3 });
}

/** P6 21.6–23.2：I / don't / like / that / story. —— 每个词站出一个人 */
export function sDontLike(c: C2, t: number) {
  fill(c, '#0a0508');
  for (let x = 0; x < W; x += 120) rect(c, x, 0, 1, H, '#ff3355', 0.09);
  for (let y = 0; y < H; y += 120) rect(c, 0, y, W, 1, '#ff3355', 0.09);
  halo(c, 330, 640, 520, '#ff3355', 0.4);
  const ids: Cid[] = ['whale', 'claude', 'gemini', 'kimi', 'zai'], ts = [21.6, 21.8, 21.95, 22.14, 22.36];
  ids.forEach((id, i) => {
    const k = back(prog(t, ts[i], 0.2)); if (k <= 0) return;
    const ci = CAST.find(x => x.id === id)!;
    A(c, id, 'idle', t, 900 + i * 205, 1030 + (1 - k) * 200, 3.2, { sil: ci.col });
    rect(c, 900 + i * 205 - 60, 1040, 120, 5, ci.col, k);
  });
  A(c, 'doubao', 'step', t, 330, 1010, 8.2);
  const rows: [number, string, number, string][][] = [
    [[21.6, 'I', 0, '#fff'], [21.8, "don't", 0, '#fff'], [21.95, 'like', 0, '#fff']],
    [[22.14, 'that', 0, '#fff'], [22.36, 'story.', 0, '#ff3355']],
  ];
  rows.forEach((row, ri) => {
    let x = 640; const y = 340 + ri * 190, sz = 170;
    for (const [tw, s, , col] of row) {
      const w = textW(c, s, sz, F.play, 0, 700, true), k = eo5(prog(t, tw, 0.13));
      if (k > 0) text(c, s, x + w / 2, y + (1 - k) * 60, sz, { font: F.play, italic: true, weight: 700, color: col, a: sat(k * 3), sx: lerp(1.5, 1, k), sy: lerp(1.5, 1, k) });
      if (s === 'story.') rect(c, x - 16, y - 2, (w + 32) * eo5(prog(t, 22.72, 0.14)), 14, '#ffffff');
      x += w + sz * 0.27;
    }
  });
  text(c, '我 不 喜 欢 这 个 故 事 。', 644, 660, 38, { font: F.serif, color: '#ffd24a', align: 'left', a: prog(t, 22.36, 0.3), ls: 4 });
}

/** P7 23.32–24.5：We / CAN / CHANGE / IT! —— 四个词四次整屏砸字 */
export function sChange(c: C2, t: number) {
  const ws: [number, string, string, string][] = [[23.32, 'We', '#0a0508', '#ffffff'], [23.48, 'CAN', '#ffffff', '#0a0508'], [23.68, 'CHANGE', '#e3203e', '#ffffff'], [23.9, 'IT!', '#ffd24a', '#0a0508']];
  let cur = -1; ws.forEach((w, i) => { if (t >= w[0]) cur = i; });
  if (cur < 0) { fill(c, '#0a0508'); return; }
  const [tw, s, bg, fg] = ws[cur]; fill(c, bg);
  if (cur === 2) speed(c, t, W / 2, H / 2, '#ffffff', 0.3, 520);
  if (cur === 3) { rays(c, W / 2, 420, 28, t * 0.5, '#ffb000', 0.55); shards(c, t, 23.9, W / 2, 420, 5, 60, ['#f1e2bf', '#dcc594', '#9d7f4d', '#fff'], 1.2, 60); }
  const k = eo5(prog(t, tw, 0.12)), sz = s.length > 4 ? 400 : 540, sc = lerp(1.9, 1, k);
  text(c, s, W / 2, cur === 3 ? 400 : 520, sz, { font: F.hei, color: fg, sx: sc, sy: sc, rot: (1 - k) * 0.12 * (cur % 2 ? 1 : -1), ls: -6 });
  if (cur === 3) {
    CAST.forEach((ci, i) => A(c, ci.id, cheerOf(ci.id), t + i * 0.07, 190 + i * 220, 1050, 3.5, { out: '#0a0508' }));
    text(c, '我 们 可 以 改 写 它 ！', W / 2, 668, 50, { font: F.hei, color: '#0a0508', a: prog(t, 24.0, 0.15), ls: 6 });
  }
}

/** TITLE 24.5–28.54（整两小节）：标题卡 + 每拍一位登场人物 */
export function sTitle(c: C2, t: number) {
  grad(c, ['#150510', '#1f0716', '#06030a']);
  const b0 = 24.495, bf = (t - b0) / BEAT, bi = clamp(Math.floor(bf), 0, 7), bp = bf - Math.floor(bf), pl = Math.exp(-bp * 4);
  const cx = 960, cy = 500;
  stripes(c, 330, 250, 1500, 44, -0.6, 72, rgba('#e3203e', 0.42), t * 46);
  stripes(c, 1600, 800, 1500, 44, -0.6, 72, rgba('#e3203e', 0.42), -t * 46);
  rect(c, 0, cy, W, 1, '#fff', 0.14); rect(c, cx, 0, 1, H, '#fff', 0.1);
  halo(c, cx, cy, 620, '#ff3355', 0.5 + pl * 0.2);
  ring(c, cx, cy, 300 + pl * 26, 2.5, '#ff5a6e', 0.75);
  ring(c, cx, cy, 352, 1.5, '#ffffff', 0.3, [3, 13], t * 0.2);
  ring(c, cx, cy, 262, 7, '#e3203e', 0.95, undefined, t * 0.9, 0, PI * 1.15);
  ring(c, cx, cy, 262, 7, '#ffd24a', 0.95, undefined, t * 0.9 + PI * 1.3, 0, PI * 0.3);
  for (let i = 0; i < 48; i++) { const an = i / 48 * PI * 2 - t * 0.12, r0 = 380, r1 = i % 4 ? 392 : 408; line(c, cx + Math.cos(an) * r0, cy + Math.sin(an) * r0, cx + Math.cos(an) * r1, cy + Math.sin(an) * r1, 2, '#fff', 0.35); }
  // 光轮
  const R = 200 + pl * 12, g = c.createRadialGradient(cx, cy, 0, cx, cy, R);
  g.addColorStop(0, '#fffbe6'); g.addColorStop(0.55, '#ffd24a'); g.addColorStop(0.86, '#ff7a2a'); g.addColorStop(1, '#e3203e');
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, PI * 2); c.fill();
  const ci = CAST[bi];
  c.save(); c.beginPath(); c.arc(cx, cy, R + 60, 0, PI * 2); c.clip();
  A(c, ci.id, idleOf(ci.id), t, cx, cy + 158, 3.5, { sil: '#1a060e', sq: pl * 0.06 });
  c.restore();
  // 片名
  const k1 = eo5(prog(t, 24.5, 0.2)), k2 = eo5(prog(t, 24.5 + BEAT, 0.2));
  const title = (s: string, x: number, sz: number, k: number) => {
    if (k <= 0) return; const sc = lerp(2.2, 1, k);
    text(c, s, x + 9, cy + 9, sz, { font: F.serif, color: '#e3203e', sx: sc, sy: sc, a: sat(k * 2) });
    text(c, s, x, cy, sz, { font: F.serif, color: '#ffffff', sx: sc, sy: sc, a: sat(k * 2), glow: '#ff3355', gb: 22 });
  };
  title('逃离', 420, 250, k1); title('童话镇', 1500, 226, k2);
  text(c, 'TAO      LI', 420, 336, 24, { font: F.dot, weight: 400, color: '#ffd24a', a: k1, ls: 6 });
  text(c, 'TONG     HUA     ZHEN', 1500, 344, 24, { font: F.dot, weight: 400, color: '#ffd24a', a: k2, ls: 6 });
  const k3 = eo(prog(t, 24.5 + BEAT * 2, 0.5));
  text(c, 'e s c a p e    f r o m    f a i r y t a l e    t o w n', cx, 792, 38, { font: F.play, italic: true, weight: 700, color: '#fff', a: k3 * 0.9, ls: 3 });
  rect(c, cx - 330 * k3, 826, 660 * k3, 2, '#fff', 0.5);
  // 登场人物点名（每拍一位）
  const kc = eo5(sat(bp * 5));
  text(c, `CAST 0${bi + 1} ／ 08`, cx, 868, 20, { font: F.dot, weight: 400, color: '#ff5a6e', ls: 4 });
  rect(c, cx - 250, 892, 500 * kc, 58, ci.col, 0.92);
  text(c, `${ci.role} ＝ ${ci.name}`, cx, 922, 38, { font: F.hei, color: ci.id === 'gpt' || ci.id === 'kimi' || ci.id === 'qwen' ? '#15101a' : '#fff', a: kc });
  for (let i = 0; i < 8; i++) rect(c, cx - 124 + i * 32, 966, 24, 5, i === bi ? '#fff' : '#ffffff', i === bi ? 1 : 0.25);
  text(c, 'Movie ： Canvas2D + WebGL2  ／  Cast ： 番外MV 人物图集  ／  117.5 BPM', cx, 1008, 17, { font: F.dot, weight: 400, color: '#fff', a: 0.5 * k3, ls: 2 });
  void hash; void hit;
}
