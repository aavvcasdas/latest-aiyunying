/** 分镜三：预副歌 —— 高塔 / 恶龙 / 梦 / 钥匙 */
import {
  C2, W, H, F, PI, TAU, text, fill, grad, halo, disc, ring, line, rect, poly, rays, shards, confetti, dust, prince, heart, key, lips, lock, wing,
  page, tag, stamp, bigChar, spr, cam, lerp, prog, eo, eo5, eio, back, elastic, sat, rgba, hash, hit,
} from './core';
import { A, castTag, ringPulse, shadow, rose, burst, thorn, scriptLine } from './fx';

/** PC1 60.98 高塔 / 61.94 是 / 62.20 棺椁 / 63.08 纺锤 / 63.72 是 / 63.82 预设的 / 64.54 网 */
export function sPC1(c: C2, t: number) {
  if (t < 62.2) {
    // 仰拍高塔：镜头沿塔身上摇到窗前的公主
    grad(c, ['#0d0820', '#2c1958', '#140a28']);
    const tilt = (1 - eo(prog(t, 60.98, 0.95))) * 560;
    halo(c, 1150, 330 + tilt * 0.4, 620, '#d9c8ff', 0.42); disc(c, 1150, 330 + tilt * 0.4, 240, '#efe6ff');
    for (let i = 0; i < 50; i++) disc(c, hash(i * 3.3) * W, hash(i * 7.7) * 900 + tilt * 0.2, 1 + hash(i) * 2, '#fff', 0.3 + 0.5 * Math.abs(Math.sin(t * 2 + i)));
    c.save(); c.translate(0, tilt);
    poly(c, [960, 300, 1150, 30, 1340, 300], '#1c0f38'); rect(c, 1146, -40, 8, 80, '#1c0f38'); poly(c, [1154, -36, 1230, -16, 1154, 6], '#e3203e');
    rect(c, 985, 296, 330, 46, '#0b0618'); for (let i = 0; i < 6; i++) rect(c, 985 + i * 60, 270, 34, 30, '#0b0618');
    rect(c, 1010, 340, 280, 1800, '#0b0618');
    for (let j = 0; j < 24; j++) for (let i = 0; i < 4; i++) rect(c, 1016 + i * 70 + (j % 2) * 34, 360 + j * 62, 54, 3, '#2c1958', 0.6);
    // 窗与公主
    c.save(); c.beginPath(); c.moveTo(1080, 620); c.lineTo(1080, 470); c.arc(1150, 470, 70, PI, 0); c.lineTo(1220, 620); c.closePath();
    c.fillStyle = '#ffd9a0'; c.fill(); c.clip();
    A(c, 'claude', 'lookaround', t, 1150, 640, 2.2, { wear: 'crown', out: '#3a2010' });
    for (let i = 0; i < 3; i++) rect(c, 1108 + i * 40, 380, 6, 260, '#0b0618');
    c.restore();
    halo(c, 1150, 520, 260, '#ffd9a0', 0.4);
    thorn(c, 880, 1500, 940, 1150, 1080, 900, 1000, 640, prog(t, 60.98, 1.1), '#06030d', 26, 3);
    thorn(c, 1420, 1500, 1380, 1100, 1240, 880, 1310, 600, prog(t, 61.1, 1.1), '#06030d', 26, 5);
    c.restore();
    for (let i = 0; i < 6; i++) { const x = ((t - 60.9) * 300 + i * 210) % 2300 - 200, y = 200 + i * 46 + Math.sin(t * 3 + i) * 20 + tilt * 0.5, f = Math.sin(t * 14 + i) * 16; c.save(); c.strokeStyle = '#06030d'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 24, y - f); c.lineTo(x, y); c.lineTo(x + 24, y - f); c.stroke(); c.restore(); }
    castTag(c, t, 61.3, 1240, 440 + tilt, 'claude', 0.85, 1);
  } else if (t < 63.08) {
    // 棺椁：同一座塔横过来，就是一口棺
    const k = eo5(prog(t, 62.2, 0.24));
    c.save(); cam(c, lerp(1.6, 1, k), 0, 0, (1 - k) * 0.6);
    grad(c, ['#120a26', '#2a1650', '#0a0616']);
    bigChar(c, '棺', 1500, 380, 520, '#c59bff', 0.24, F.serif);
    halo(c, 900, 620, 760, '#c59bff', 0.3);
    c.save(); c.beginPath(); c.moveTo(340, 620); c.lineTo(500, 462); c.lineTo(1400, 492); c.lineTo(1460, 620); c.lineTo(1400, 748); c.lineTo(500, 778); c.closePath();
    c.fillStyle = rgba('#c59bff', 0.14); c.fill(); c.strokeStyle = '#efe6ff'; c.lineWidth = 9; c.lineJoin = 'round'; c.stroke(); c.restore();
    A(c, 'claude', 'sad', t, 900, 620, 4.4, { rot: -PI / 2, ay: 0.5, wear: 'crown', t0: -10 });
    line(c, 560, 500, 1340, 524, 3, '#ffffff', 0.5); line(c, 620, 530, 900, 538, 2, '#ffffff', 0.35);
    [62.46, 62.72, 62.97].forEach((rt, i) => { rose(c, 560 + i * 320, 850, 50, prog(t, rt, 0.2)); ringPulse(c, t, rt, 560 + i * 320, 850, '#e3203e', 30, 190, 6, 0.3); });
    thorn(c, 200, 1100, 320, 900, 700, 960, 1100, 880, prog(t, 62.2, 0.8), '#06030d', 20, 9);
    thorn(c, 1750, 1100, 1650, 940, 1380, 980, 1150, 900, prog(t, 62.3, 0.8), '#06030d', 20, 11);
    text(c, 'R . I . P ／ 沉睡，直到被吻醒', 900, 420, 22, { font: F.dot, weight: 400, color: '#efe6ff', a: 0.7, ls: 4 });
    c.restore();
  } else {
    grad(c, ['#0d0820', '#211246', '#07040f']);
    const cx = 960, cy = 580, wk = eo5(prog(t, 63.08, 0.16));
    halo(c, cx, cy, 800, '#c59bff', 0.22);
    // 纺车
    c.save(); c.translate(1440 + (1 - wk) * 500, 640);
    line(c, -200, 290, -60, 0, 14, '#5a3a1a'); line(c, 200, 290, 60, 0, 14, '#5a3a1a'); rect(c, -260, 280, 520, 16, '#5a3a1a');
    c.rotate(t * 9); c.strokeStyle = '#c9a878'; c.lineWidth = 16; c.beginPath(); c.arc(0, 0, 230, 0, TAU); c.stroke(); c.lineWidth = 6;
    for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * TAU / 10) * 226, Math.sin(i * TAU / 10) * 226); c.stroke(); }
    c.fillStyle = '#c9a878'; c.beginPath(); c.arc(0, 0, 30, 0, TAU); c.fill(); c.restore();
    // 纺锤
    c.save(); c.translate(520 - (1 - wk) * 500, 500); c.rotate(0.5); poly(c, [-230, 0, -40, -26, 230, 0, -40, 26], '#efe6ff'); rect(c, -150, -34, 60, 68, '#c9a878'); c.restore();
    const gl = hit(t, 63.08, 5); if (gl > 0.02) { halo(c, 722, 610, 160 * gl, '#ffffff', gl); }
    c.save(); c.strokeStyle = '#e3203e'; c.lineWidth = 4; c.beginPath(); c.moveTo(722, 610); c.quadraticCurveTo(960, 760 + Math.sin(t * 20) * 14, 1240, 520); c.globalAlpha = wk; c.stroke(); c.restore();
    shadow(c, 960, 800, 100);
    A(c, 'claude', t >= 64.54 ? 'petri' : 'lookaround', t, 960, 800, 4.6, { wear: 'crown', t0: 64.54 });
    if (t >= 63.82) A(c, 'gemini', t >= 64.54 ? 'surprise' : 'lookaround', t, 560, 930 + (1 - eo(prog(t, 63.82, 0.2))) * 300, 4, { t0: 64.54 });
    // 63.82 预设的：丝线射出，蛛网旋开
    const wp = prog(t, 63.82, 0.66);
    if (wp > 0) {
      const N = 14, L = 900 * eo(sat(wp * 2));
      c.save(); c.strokeStyle = rgba('#f4ede0', 0.9); c.lineWidth = 3; c.beginPath();
      for (let i = 0; i < N; i++) { const an = i / N * TAU + 0.1; c.moveTo(cx, cy); c.lineTo(cx + Math.cos(an) * L, cy + Math.sin(an) * L); }
      for (let r = 0; r < 7; r++) { if (wp < 0.25 + r * 0.1) break; const rr = 90 + r * 105;
        for (let i = 0; i < N; i++) { const a0 = i / N * TAU + 0.1, a1 = (i + 1) / N * TAU + 0.1, am = (a0 + a1) / 2; c.moveTo(cx + Math.cos(a0) * rr, cy + Math.sin(a0) * rr); c.quadraticCurveTo(cx + Math.cos(am) * rr * 0.86, cy + Math.sin(am) * rr * 0.86, cx + Math.cos(a1) * rr, cy + Math.sin(a1) * rr); } }
      c.stroke(); c.restore();
    }
    // 64.54 网
    const nk = eo5(prog(t, 64.54, 0.13));
    if (nk > 0) { const s = lerp(2.4, 1, nk); text(c, '网', 1512, 422, 460, { font: F.serif, color: '#07040f', sx: s, sy: s, a: sat(nk * 3) }); text(c, '网', 1500, 410, 460, { font: F.serif, color: '#e3203e', sx: s, sy: s, a: sat(nk * 3), stroke: '#07040f', sw: 16 }); }
    ringPulse(c, t, 64.54, cx, cy, '#ffffff', 100, 1100, 12, 0.4);
  }
}

/** PC2 64.92 恶龙 / 65.94 是 / 66.32 借口 / 67.08 印证 / 67.38 王子 / 67.84 多 / 68.14 勇敢 */
export function sPC2(c: C2, t: number) {
  if (t < 67.02) {
    grad(c, ['#2a040e', '#c8341e', '#ffb347']);
    halo(c, 960, 760, 900, '#fff0b0', 0.6); disc(c, 960, 760, 430, '#ffe9a8');
    const k = eo5(prog(t, 64.92, 0.2));
    bigChar(c, '恶龙', 960, 300, 520 * lerp(1.6, 1, k), '#1a060c', 0.42 * sat(k * 2), F.brush);
    poly(c, [0, H, 0, 830, 210, 700, 380, 870, 620, 750, 800, 910, 1120, 910, 1300, 730, 1520, 870, 1740, 690, 1920, 810, 1920, H], '#1a060c');
    const open = back(prog(t, 64.92, 0.4), 1.4) * (1 - 0.7 * eo(prog(t, 66.32, 0.3))) + Math.sin(t * 7) * 0.03;
    wing(c, 880, 560, 800, open, -1, '#1a060c', '#ff7a3d'); wing(c, 1040, 560, 800, open, 1, '#1a060c', '#ff7a3d');
    dust(c, t, 21, 60, '#ffb347', 5, -90, 0.9, true);
    const dim = eo(prog(t, 65.94, 0.2));
    fill(c, '#1a060c', 0.5 * dim);
    if (dim > 0) { poly(c, [860, -20, 1060, -20, 1320, 1080, 600, 1080], '#fff0b0', 0.16 * dim); }
    halo(c, 960, 620, 620, '#1a060c', 0.55, false); A(c, 'gpt', t < 65.94 ? 'rage' : t < 66.32 ? 'float' : 'tilt', t, 960, 1010, 7.8, { t0: 66.32, out: '#1a060c' });
    ringPulse(c, t, 64.92, 960, 560, '#ffd24a', 150, 1300, 16, 0.5);
    castTag(c, t, 65.04, 1210, 400, 'gpt', 0.86, 1);
    // 66.32 借口：她脖子上挂着的只是一块牌
    const jk = eo5(prog(t, 66.32, 0.14));
    if (jk > 0) {
      line(c, 900, 560, 880, 700, 3, '#f4ede0'); line(c, 1020, 560, 1050, 700, 3, '#f4ede0');
      tag(c, '借口', 975, 740, 110 * lerp(2.2, 1, jk), -0.05, '#ffd24a', '#1a060c', sat(jk * 4));
      spr(c, 'fx_question', 1250, 300, 14 * back(prog(t, 66.4, 0.2)), { ay: 0.5, out: '#ffffff' });
      const pk = back(prog(t, 66.32, 0.3));
      page(c, 400, lerp(1300, 620, pk), 440, 300, -0.07);
      c.save(); c.translate(400, lerp(1300, 620, pk)); c.rotate(-0.07);
      text(c, '道 具 清 单', -190, -100, 28, { font: F.hei, color: '#8a5a2a', align: 'left' }); rect(c, -190, -78, 380, 3, '#2b1608', 0.7);
      scriptLine(c, '恶龙 ×1', -190, -30, 44, 1); scriptLine(c, '用途：衬托王子', -190, 40, 34); scriptLine(c, '台词：（吼）', -190, 96, 30);
      c.restore();
    }
  } else {
    // 领奖台上的纸板王子
    fill(c, '#1c0f06'); rays(c, 960, 520, 24, t * 0.2, '#ffd24a', 0.13); halo(c, 960, 460, 800, '#ffd24a', 0.42);
    rect(c, -50, 900, W + 100, 300, '#120904'); rect(c, -50, 900, W + 100, 5, '#ffd24a', 0.5);
    rect(c, 850, 640, 220, 260, '#f4ede0'); rect(c, 670, 750, 180, 150, '#e0d4bc'); rect(c, 1070, 790, 180, 110, '#cfc0a4');
    text(c, '1', 960, 760, 130, { font: F.serif, color: '#1c0f06' }); text(c, '2', 760, 830, 80, { font: F.serif, color: '#1c0f06' }); text(c, '3', 1160, 850, 64, { font: F.serif, color: '#1c0f06' });
    prince(c, 960, 640, 330, Math.sin(t * 5) * 0.025, 1);
    [[67.38, 905, 470], [67.62, 960, 496], [67.84, 1015, 470]].forEach(([mt, mx, my]) => {
      const mk = back(prog(t, mt, 0.18), 2.4); if (mk <= 0) return;
      poly(c, [mx - 14, my - 40, mx + 14, my - 40, mx + 8, my, mx - 8, my], '#e3203e'); disc(c, mx, my + 10, 24 * mk, '#ffd24a'); disc(c, mx, my + 10, 14 * mk, '#fff3b0');
      ringPulse(c, t, mt, mx, my, '#ffd24a', 20, 240, 8, 0.3);
    });
    stamp(c, '印证', 450, 400, 130, -0.15, '#ffd24a', prog(t, 67.08, 0.25));
    shadow(c, 590, 935, 100); shadow(c, 1340, 935, 120);
    A(c, 'claude', t >= 68.14 ? 'curtsy' : 'idle', t, 590, 935, 4.3, { wear: 'crown', t0: 68.14 });
    A(c, 'gpt', t >= 68.14 ? 'bow' : 'float', t, 1340, 950, 4.5, { t0: 68.14, out: '#1c0f06' });
    const bk = eo5(prog(t, 68.14, 0.2));
    if (bk > 0) {
      tag(c, '背景板', 600, 500, 32, -0.05, '#ffffff', '#111111', bk); tag(c, '背景板', 1350, 400, 32, 0.05, '#ffffff', '#111111', bk);
      c.save(); c.beginPath(); c.rect(960 - 560 * bk, 720, 1120 * bk, 220); c.clip();
      poly(c, [400, 760, 1520, 760, 1470, 830, 1520, 900, 400, 900, 450, 830], '#c8102e'); rect(c, 400, 770, 1120, 5, '#ffd24a'); rect(c, 400, 885, 1120, 5, '#ffd24a');
      text(c, '勇  敢', 960, 834, 120, { font: F.serif, color: '#ffd24a' }); c.restore();
      confetti(c, t, 68.14, 7, 120, ['#ffd24a', '#c8102e', '#fff', '#ff9ad5'], 960, 420, 1);
    }
  }
}

function castle(c: C2, cx: number, baseY: number, w: number, h: number, col: string, seed: number, k: number) {
  if (k <= 0) return; c.save(); c.translate(0, baseY); c.scale(1, k); c.translate(0, -baseY); c.fillStyle = col;
  c.fillRect(cx - w / 2, baseY - h * 0.36, w, h * 0.36);
  for (let j = 0; j < 5; j++) {
    const tx = cx - w / 2 + (j + 0.5) * w / 5, tw = w / 5 * 0.5, th = h * (0.55 + hash(seed + j) * 0.45);
    c.fillRect(tx - tw / 2, baseY - th, tw, th);
    c.beginPath(); c.moveTo(tx - tw * 0.72, baseY - th); c.lineTo(tx, baseY - th - tw * 1.3); c.lineTo(tx + tw * 0.72, baseY - th); c.closePath(); c.fill();
  }
  c.restore();
}

/** PC3 69.20 童话 / 70.06 造的 / 70.62 梦 / 71.24 何时 / 71.50 才能 / 71.92 想 / 72.18 明白 */
export function sPC3(c: C2, t: number) {
  const wake = t >= 72.18, wk = eo(prog(t, 72.18, 0.15));
  grad(c, ['#1c1548', '#4a3488', '#c987b0']);
  dust(c, t, 31, 54, '#ffe0f0', 6, -10, 0.8, true);
  const dk = eo(prog(t, 70.62, 0.4)) * (1 - wk);
  bigChar(c, '梦', 960, 470, 640, '#ffffff', 0.24 * dk, F.serif); bigChar(c, '梦', 960, 470, 640, '#ffffff', 0.55 * dk, F.serif, 0, true, 3);
  // 71.24 何时 / 71.50 才能：指针空转
  const ck = eo(prog(t, 71.24, 0.2)) * (1 - wk);
  if (ck > 0) {
    ring(c, 960, 470, 330, 6, '#ffffff', 0.75 * ck);
    for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; line(c, 960 + Math.cos(an) * 300, 470 + Math.sin(an) * 300, 960 + Math.cos(an) * 326, 470 + Math.sin(an) * 326, 5, '#fff', 0.8 * ck); }
    const a1 = (t - 71.24) * 15, a2 = (t - 71.24) * 3.3 - 1;
    line(c, 960, 470, 960 + Math.cos(a1) * 270, 470 + Math.sin(a1) * 270, 6, '#fff', ck); line(c, 960, 470, 960 + Math.cos(a2) * 180, 470 + Math.sin(a2) * 180, 10, '#fff', ck); disc(c, 960, 470, 14, '#fff', ck);
  }
  // 69.20 童话：立体书翻开，纸雕城堡逐层立起
  castle(c, 960, 950, 1300, 330, '#5a47a8', 3, back(prog(t, 69.2, 0.35), 1.3));
  castle(c, 960, 968, 1040, 260, '#8068c8', 8, back(prog(t, 69.34, 0.35), 1.3));
  castle(c, 960, 986, 760, 190, '#b48fd6', 13, back(prog(t, 69.48, 0.35), 1.3));
  poly(c, [180, 1040, 960, 960, 960, 1090, 120, 1090], '#d9c8a4'); poly(c, [1740, 1040, 960, 960, 960, 1090, 1800, 1090], '#c2ae88'); line(c, 960, 960, 960, 1090, 3, '#8a6a3a', 0.6);
  // 70.06 造的：从天而降的风铃（王冠 / 爱心 / 钥匙 / 红唇）
  [430, 770, 1150, 1490].forEach((x, i) => {
    const k = back(prog(t, 70.06 + i * 0.06, 0.35), 1.2); if (k <= 0) return;
    const len = lerp(-120, 350 + (i % 2) * 60, k), sw = Math.sin(t * 2.2 + i * 1.7) * 0.07, fall = wake ? (t - 72.18) ** 2 * 1700 : 0;
    const ex = x + Math.sin(sw) * len, ey = Math.cos(sw) * len + fall;
    if (!wake) line(c, x, 0, ex, ey - 40, 2, '#fff', 0.7);
    c.save(); c.translate(ex, ey); c.rotate(sw * 2 + (wake ? (t - 72.18) * (i - 1.5) * 3 : 0));
    if (i === 0) poly(c, [-52, 30, -62, -34, -28, 0, 0, -48, 28, 0, 62, -34, 52, 30], '#ffd24a');
    else if (i === 1) heart(c, 0, 0, 84, '#ff3355');
    else if (i === 2) key(c, 0, 0, 96, PI / 2, '#ffd24a');
    else lips(c, 0, 0, 96, '#ff3355');
    c.restore();
  });
  // 沉睡的人 → 72.18 明白：惊醒
  shadow(c, 600, 965, 110, 0.3); shadow(c, 960, 985, 110, 0.3); shadow(c, 1320, 965, 80, 0.3);
  A(c, 'zai', wake ? 'alert' : 'doze', t, 600, 965, 4.3, { t0: 72.18 });
  if (!wake) spr(c, `fx_zzz_${Math.floor(t * 3) % 3}`, 760, 640, 7, { ay: 0.5, out: '#ffffff' });
  if (wake) A(c, 'whale', 'surprise', t, 960, 985, 4.6, { t0: 72.18 }); else spr(c, 'whale_blink', 960, 985 + Math.sin(t * 2) * 4, 4.9, { out: '#ffffff' });
  const think = t >= 71.92;
  A(c, 'kimi', wake ? 'nod' : think ? 'think' : 'sad', t, 1320, 965, 4.4, { t0: wake ? 72.18 : -10 });
  const bk = back(prog(t, 71.92, 0.2), 2.4);
  if (bk > 0) { halo(c, 1420, 560, 260 * bk, '#ffd24a', 0.6 + 0.4 * wk); spr(c, 'fx_bulb', 1420, 560, 11 * bk, { ay: 0.5, out: '#ffffff' }); }
  ringPulse(c, t, 72.18, 960, 600, '#ffffff', 100, 1500, 18, 0.5);
}

/** PC4 72.64 吻 / 73.12 如果是 / 73.86 钥匙 / 74.20 为何 / 74.76 我 / 75.02 打 / 75.28 不 / 75.52 开 */
export function sPC4(c: C2, t: number) {
  fill(c, '#f4f1f6');
  const INK = '#0d0a12', g = prog(t, 72.64, 3.2) * 0.72 + eio(prog(t, 75.6, 0.9)) * 0.6;
  for (let i = 0; i < 3; i++) ring(c, 960, 620, 330 + i * 110, 1.5, INK, 0.16, [4, 12], t * 0.1 * (i % 2 ? 1 : -1));
  rect(c, 0, 620, W, 1, INK, 0.12);
  thorn(c, -20, 1100, 220, 720, 60, 420, 400, 330, g, INK, 28, 1);
  thorn(c, -20, -20, 300, 150, 520, 40, 700, 250, g * 0.9, INK, 24, 2);
  thorn(c, W + 20, -20, 1620, 190, 1780, 400, 1560, 250, g * 0.9, INK, 24, 3);
  thorn(c, W + 20, 1100, 1720, 800, 1840, 600, 1600, 760, g, INK, 28, 4);
  thorn(c, 380, 1100, 520, 930, 260, 800, 600, 760, g * 0.8, INK, 22, 5);
  thorn(c, 1540, 1100, 1420, 950, 1680, 880, 1330, 800, g * 0.8, INK, 22, 6);
  const sg = eio(prog(t, 75.62, 0.85));
  thorn(c, -20, 520, 320, 470, 620, 680, 940, 580, sg, INK, 40, 7); thorn(c, W + 20, 560, 1620, 660, 1300, 440, 980, 600, sg, INK, 40, 8);
  thorn(c, 900, -20, 760, 200, 1100, 320, 960, 540, sg, INK, 34, 9); thorn(c, 1040, 1100, 1180, 900, 820, 780, 960, 640, sg, INK, 34, 10);
  shadow(c, 560, 940, 120, 0.25);
  ringPulse(c, t, 74.76, 560, 700, '#e3203e', 120, 560, 9, 0.45);
  A(c, 'claude', t >= 75.6 ? 'sad' : t >= 74.2 ? 'tilt' : 'idle', t, 560, 940, 5.6, { wear: 'crown', out: INK, t0: t >= 75.6 ? 75.6 : 74.2 });
  // 72.64 吻 → 73.86 钥匙
  const lk = elastic(prog(t, 72.64, 0.5)), morph = eio(prog(t, 73.5, 0.36)), kx = lerp(1010, 1190, eio(prog(t, 74.4, 0.36)));
  const thrust = Math.max(hit(t, 75.02, 14), hit(t, 75.28, 14), hit(t, 75.52, 14)), broken = t >= 75.52;
  lips(c, 1010, 540, 340 * lk * (1 - morph), '#e3203e', 1, -0.1);
  for (let i = 0; i < 4; i++) { const ht = t - 72.64 - i * 0.08; if (ht > 0 && ht < 0.9) heart(c, 1010 + (i - 1.5) * 150, 400 - ht * 120 - (i % 2) * 40, 34, '#e3203e', 1 - ht / 0.9); }
  if (morph > 0 && !broken) { key(c, kx + thrust * 96, 540, 280 * back(morph), 0, '#e3203e'); ringPulse(c, t, 73.86, 1010, 540, '#e3203e', 60, 380, 8, 0.35); }
  // 74.20 为何：锁
  const lo = eo5(prog(t, 74.2, 0.14));
  if (lo > 0) lock(c, 1540 + thrust * 16, 520, 340 * lerp(1.8, 1, lo), INK, '#f4f1f6', sat(lo * 3));
  // 75.02 打 / 75.28 不 / 75.52 开：三次撞锁，第三下钥匙碎了
  for (const ht of [75.02, 75.28, 75.52]) { const h = hit(t, ht, 9); if (h > 0.03) burst(c, 1370, 540, 24, 130 * h, 9, '#e3203e', h, ht); }
  if (broken) shards(c, t, 75.52, 1350, 540, 4, 30, ['#e3203e', INK, '#e3203e'], 0.75, 36, 900);
  if (broken) text(c, '×', 1540, 620, 200 * eo5(prog(t, 75.52, 0.12)), { font: F.hei, color: '#e3203e', a: 0.95 });
  fill(c, INK, eio(prog(t, 75.95, 0.5)));
  const rl = eio(prog(t, 76.25, 0.45)); if (rl > 0) { rect(c, 960 - 900 * rl, 538, 1800 * rl, 5, '#e3203e'); halo(c, 960, 540, 500 * rl, '#e3203e', 0.5 * rl); }
  void stamp; void H;
}
