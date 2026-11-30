/** 分镜四：副歌 + 尾声 */
import {
  C2, W, H, F, PI, TAU, BEAT, text, textW, setFont, fill, grad, halo, disc, ring, line, rect, poly, rays, speed, halftone, stripes, shards, confetti, pines,
  wolf, prince, rifle, heart, wing, tag, stamp, bigChar, spr, act, parchment, lerp, prog, eo, eo5, eio, back, sat, rgba, hash, hit, type Cid,
} from './core';
import { A, Wk, CAST, ringPulse, shadow, note, cake, bottle, rose, cracks, burst, thorn, cloud, SC } from './fx';
import { idleOf, cheerOf } from './scenes1';

/** 去 / 他 / 的：三个字三次整屏砸下 */
function slam3(c: C2, t: number, ts: number[], pal: [string, string][], id: Cid, right: boolean) {
  const chars = ['去', '他', '的'];
  let cur = -1; ts.forEach((x, i) => { if (t >= x) cur = i; });
  if (cur < 0) { fill(c, '#07030a'); rect(c, 60, 538, 1800, 5, '#e3203e'); halo(c, 960, 540, 500, '#e3203e', 0.5); return; }
  const [bg, fg] = pal[cur]; fill(c, bg);
  speed(c, t, W / 2, H / 2, fg, 0.2, 600, 70, cur);
  const k = eo5(prog(t, ts[cur], 0.11)), sc = lerp(2.3, 1, k), tx = right ? 1160 : 760;
  stripes(c, 960, 70, 2400, 50, 0, 90, fg, t * 700 * (cur % 2 ? 1 : -1), 0.9); stripes(c, 960, H - 70, 2400, 50, 0, 90, fg, -t * 700 * (cur % 2 ? 1 : -1), 0.9);
  text(c, chars[cur], tx, 560, 880, { font: F.hei, color: fg, sx: sc, sy: sc, rot: (cur - 1) * 0.08 + (1 - k) * 0.25 });
  for (let i = 0; i < cur; i++) text(c, chars[i], (right ? 1700 : 130) + 0, 240 + i * 150, 120, { font: F.hei, color: fg, a: 0.55 });
  A(c, id, 'hop', t, right ? 420 : 1500, 1070, 7.6, { out: fg });
}
/** C1a 76.76 去 / 77.24 他 / 77.42 的 */
export const sC1a = (c: C2, t: number) => slam3(c, t, [76.76, 77.24, 77.42], [['#e3203e', '#ffffff'], ['#ffffff', '#07030a'], ['#07030a', '#e3203e']], 'doubao', false);
/** C2a 80.84 去 / 81.32 他 / 81.48 的 */
export const sC2a = (c: C2, t: number) => slam3(c, t, [80.84, 81.32, 81.48], [['#1e50e6', '#ffffff'], ['#5ff0ff', '#07030a'], ['#07030a', '#5ff0ff']], 'whale', true);

/** C1b 77.52 乖巧 / 78.12 只会 / 78.58 饲养 / 79.14 恶狼 */
export function sC1b(c: C2, t: number) {
  grad(c, ['#3a0410', '#b01030', '#2a030c']);
  halftone(c, 40, '#ff5a6e', (_x, y) => sat(0.9 - (H - y) / 700) * 0.55, 0.5);
  speed(c, t, 660, 640, '#ffffff', 0.13, 560);
  const feed = [78.58, 78.76, 78.94], big = eo5(prog(t, 79.14, 0.12)), wa = eo(prog(t, 78.12, 0.3));
  let wsz = 170; feed.forEach(f => { wsz += 110 * eo(prog(t, f + 0.12, 0.12)); }); wsz = lerp(wsz, 640, big);
  if (wa > 0) {
    c.save(); c.globalAlpha = wa; halo(c, 1420, 560, wsz * 1.5, '#000000', 0.55, false);
    wolf(c, 1440 - big * 40, 640, wsz, lerp(0.12, 1, big) + (big > 0 ? 0 : 0.3 * Math.max(...feed.map(f => hit(t, f + 0.12, 8)))), '#0a0206', '#ffd24a', true); c.restore();
  }
  ringPulse(c, t, 77.52, 640, 680, '#ffffff', 120, 1100, 16, 0.45); ringPulse(c, t, 79.14, 1400, 600, '#ffd24a', 200, 1300, 18, 0.45);
  shadow(c, 640, 935, 130);
  A(c, 'doubao', 'step', t, 640, 935, 6);
  spr(c, 'prop_basket', 800, 760, 9, { out: '#ffffff' });
  feed.forEach((f) => { const p = prog(t, f, 0.14); if (p > 0 && p < 1) cake(c, lerp(800, 1300, eo(p)), lerp(680, 620, p) - Math.sin(p * PI) * 130, 62, p * 6); });
  // 吊牌被扯下、划掉
  const flung = (s: string, t0: number, tk: number, x0: number, y0: number, x1: number, y1: number, dir: number) => {
    const p = eo(prog(t, t0, 0.5)), fall = Math.max(0, t - tk - 0.08), x = lerp(x0, x1, p), y = lerp(y0, y1, p) - Math.sin(p * PI) * 90 + fall * fall * 1700;
    if (y > H + 100) return;
    c.save(); c.translate(x, y); c.rotate(dir * (0.2 + p * 0.25 + fall * 3));
    tag(c, s, 0, 0, 78, 0, '#ffd24a', '#2a1408'); const sk = eo5(prog(t, tk, 0.1)); rect(c, -150, -9, 300 * sk, 18, '#07030a'); c.restore();
  };
  flung('乖巧', 77.52, 78.12, 560, 660, 1130, 470, 1); flung('和善', 77.62, 78.22, 730, 700, 250, 500, -1);
}

/** C1c 79.52 我要 / 79.76 驯服 / 80.08 龙的 / 80.46 翅膀 */
export function sC1c(c: C2, t: number) {
  grad(c, ['#0a1450', '#2f4cc0', '#ff8f5a']);
  rays(c, 960, 620, 18, t * 0.3, '#ffffff', 0.09);
  for (let i = 0; i < 8; i++) cloud(c, (((hash(i) * 2700 - (t - 79.5) * 1000 * (0.5 + hash(i * 3))) % 2700) + 2700) % 2700 - 350, 160 + hash(i * 5) * 760, 190 + hash(i * 7) * 200, '#ffffff', 0.3);
  const rise = eo(prog(t, 80.46, 0.3)) * 80, wy = 650 - rise;
  const wo = t < 80.08 ? 0 : t < 80.46 ? 0.26 * back(prog(t, 80.08, 0.15)) + 0.07 * Math.sin((t - 80.08) * 34) : back(prog(t, 80.46, 0.3), 1.5);
  if (wo > 0) { halo(c, 960, wy, 760 * wo, '#ffd24a', 0.5); wing(c, 900, wy, 900, wo, -1, '#ffd24a', '#fff8d6'); wing(c, 1020, wy, 900, wo, 1, '#ffd24a', '#fff8d6'); }
  const gk = eo(prog(t, 79.76, 0.25));
  if (gk > 0) {
    const gx = lerp(2200, 1470, gk), gy = 440 + Math.sin(t * 5) * 16;
    c.save(); c.strokeStyle = '#ffd24a'; c.lineWidth = 7; c.beginPath(); c.moveTo(1010, 640 - rise); c.quadraticCurveTo(1240, 720, gx - 110, gy + 60); c.stroke();
    c.beginPath(); c.ellipse(gx, gy + 70, 170 * back(prog(t, 79.84, 0.2)), 46, -0.1, 0, TAU); c.stroke(); c.restore();
    halo(c, gx, gy + 60, 300, '#0a1450', 0.6, false); act(c, 'gpt', 'hover', t, gx, gy + 300, 5.2, { out: '#0a1450' });
    spr(c, 'fx_heart', gx + 150, gy - 190, 8 * back(prog(t, 79.9, 0.2)), { ay: 0.5, out: '#ffffff' });
  }
  ringPulse(c, t, 79.52, 960, 640, '#ffffff', 120, 800, 12, 0.4);
  A(c, 'doubao', 'hop', t, 960, 880 - rise, 6.6);
  ringPulse(c, t, 80.46, 960, wy, '#ffffff', 150, 1500, 20, 0.5);
  confetti(c, t, 80.46, 5, 80, ['#ffd24a', '#fff8d6', '#ffb000'], 960, wy, 1.15);
}

/** C2b 81.62 沉默 / 82.12 只能 / 82.64 交换 / 83.16 假象 */
export function sC2b(c: C2, t: number) {
  grad(c, ['#0a0630', '#1d1d78', '#061030']);
  for (let i = 0; i < 5; i++) { const x = 100 + i * 420 + Math.sin(t * 0.7 + i) * 50; poly(c, [x, -20, x + 110, -20, x + 380, 1100, x - 200, 1100], '#bff3ff', 0.05); }
  const sing = t >= 82.64, broke = t >= 83.16;
  // 镜中的「王子」——交换来的假象
  halo(c, 1590, 460, 380, '#ffd24a', 0.25);
  c.save(); c.beginPath(); c.ellipse(1590, 460, 150, 215, 0, 0, TAU); c.fillStyle = rgba('#c9e6ff', broke ? 0.08 : 0.3); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 16; c.stroke();
  if (!broke) { c.clip(); prince(c, 1590, 640, 240, 0, 0.95); }
  c.restore();
  if (broke) { cracks(c, 1590, 460, 8, 9, 220, 1, '#ffffff', 4); shards(c, t, 83.16, 1590, 460, 6, 50, ['#ffffff', '#c9e6ff', '#ffd24a', '#c9a878'], 1, 54, 800); ringPulse(c, t, 83.16, 1590, 460, '#ffffff', 150, 900, 14, 0.4); }
  // 装着声音的玻璃瓶
  if (!sing) {
    const sh = Math.sin(t * 60) * 6 * (t >= 82.12 ? 1 : 0.2);
    halo(c, 1170 + sh, 660, 260, '#5ff0ff', 0.55); bottle(c, 1170 + sh, 640, 250, '#e9e4ff', 1, 7);
    disc(c, 1170 + sh, 690, 44, '#eaffff'); note(c, 1176 + sh, 690, 48, '#0d6a9a');
    cracks(c, 1170 + sh, 660, 3, 7, 170, prog(t, 82.12, 0.2), '#ffffff', 4); cracks(c, 1170 + sh, 640, 5, 6, 190, prog(t, 82.38, 0.2), '#ffffff', 4);
  } else {
    shards(c, t, 82.64, 1170, 650, 2, 46, ['#e9e4ff', '#5ff0ff', '#ffffff'], 1, 50, 700);
    const m = eo5(prog(t, 82.64, 0.18)); if (m < 1) { halo(c, lerp(1170, 640, m), lerp(690, 600, m), 200, '#5ff0ff', 1); disc(c, lerp(1170, 640, m), lerp(690, 600, m), 40, '#eaffff'); }
    for (let k = 0; k < 6; k++) { const ph = (((t - 82.82) * 1.9 - k * 0.166) % 1 + 1) % 1; if (t > 82.82) ring(c, 620, 600, 140 + ph * 1300, 12 * (1 - ph) + 1, '#5ff0ff', (1 - ph) * 0.9); }
    for (let i = 0; i < 9; i++) { const nt = t - 82.84 - i * 0.07; if (nt > 0) note(c, 700 + nt * (300 + i * 60), 520 - i * 30 + Math.sin(nt * 6 + i) * 40 + (i % 2) * 220, 80, i % 2 ? '#ffffff' : '#5ff0ff', sat(1.5 - nt * 0.8), Math.sin(nt * 4) * 0.3); }
  }
  // 沉默：被打上叉的嘴
  if (!sing) { const k = eo5(prog(t, 81.62, 0.13)), s = lerp(2, 1, k); c.save(); c.translate(850, 500); c.scale(s, s); ring(c, 0, 0, 86, 8, '#ffffff', 0.9); line(c, -48, -48, 48, 48, 14, '#ff3355'); line(c, 48, -48, -48, 48, 14, '#ff3355'); c.restore(); }
  halo(c, 620, 680, 420, '#5ff0ff', sing ? 0.45 : 0.15);
  shadow(c, 620, 935, 130);
  A(c, 'whale', sing ? 'sway' : 'sad', t, 620, 935, 6, { t0: -10 });
  ringPulse(c, t, 81.62, 620, 680, '#ffffff', 120, 900, 12, 0.4);
}

/** C2c 83.50 这次 / 83.82 不用 / 84.10 王子 / 84.56 登场 */
export function sC2c(c: C2, t: number) {
  grad(c, ['#22060c', '#3a0a14', '#1a0508']);
  poly(c, [760, -20, 1160, -20, 1420, 900, 500, 900], '#fff3d6', 0.13); halo(c, 960, 620, 620, '#ffd9a0', 0.3);
  rect(c, -50, 890, W + 100, 300, '#3a2010'); for (let i = 0; i < 12; i++) rect(c, i * 170, 890, 3, 200, '#1a0c06', 0.6); rect(c, -50, 890, W + 100, 6, '#ffd24a', 0.5);
  const gone = t >= 84.56, dt = Math.max(0, t - 84.56);
  const px = lerp(2300, 960, eo5(prog(t, 83.5, 0.25))) + dt * 2800, py = 890 - dt * 1100, pr = dt * 13;
  rect(c, px - 5, py, 10, gone ? 0 : 200, '#7a5a34');
  prince(c, px, py, 420, pr + Math.sin(t * 20) * 0.02 * (gone ? 0 : 1), 1);
  if (!gone) {
    tag(c, '我来拯救——', px + 30, 250, 40, -0.05, '#ffffff', '#111111', eo5(prog(t, 83.6, 0.1)));
    const x1 = eo5(prog(t, 83.82, 0.1)), x2 = eo5(prog(t, 83.96, 0.1));
    if (x1 > 0) line(c, px - 240, 380, px - 240 + 480 * x1, 380 + 500 * x1, 40, '#e3203e');
    if (x2 > 0) line(c, px + 240, 380, px + 240 - 480 * x2, 380 + 500 * x2, 40, '#e3203e');
  } else {
    stamp(c, 'NO PRINCE', 960, 560, 150, -0.1, '#e3203e', prog(t, 84.56, 0.25), F.hei);
    for (let i = 0; i < 5; i++) line(c, 1100 + i * 90, 700 - i * 60, 1300 + i * 150, 620 - i * 100, 6, '#ffffff', sat(1 - dt * 4));
  }
  shadow(c, 470, 905, 110); shadow(c, 1450, 905, 120);
  const sh = t >= 84.1;
  A(c, 'claude', gone ? 'hop' : sh ? 'shake' : 'idle', t, 470, 905, 4.8, { wear: 'crown', t0: 84.1 });
  A(c, 'whale', gone ? 'hop' : sh ? 'shake' : 'idle', t, 1450, 905, 4.8, { t0: 84.1 });
  // 幕布
  for (const s of [-1, 1]) {
    c.save(); c.translate(960, 0); c.scale(s, 1);
    poly(c, [640, -20, 1000, -20, 1000, H + 20, 720, H + 20, 760, 600], '#8a0c22');
    for (let i = 0; i < 5; i++) line(c, 720 + i * 60, 0, 760 + i * 56, H, 6, '#5a0816', 0.7);
    c.restore();
  }
  for (let i = 0; i < 13; i++) { c.fillStyle = '#a81030'; c.beginPath(); c.arc(80 + i * 160, 0, 96, 0, PI); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 4; c.stroke(); }
}

/** C3 84.96 如果 / 85.52 被 / 85.98 爱 / 86.24 才是 / 86.46 终章 ｜ 86.94 我要 / 87.58 自己 / 88.10 写 / 88.52 答案 */
export function sC3(c: C2, t: number) {
  const torn = t >= 88.1, INKC = '#2a160a';
  if (!torn) {
    parchment(c, t, 1);
    text(c, 'THE END', 960, 290, 210, { font: F.play, italic: true, weight: 700, color: INKC, ls: 6 });
    text(c, '—  and she was loved, happily ever after.  —', 960, 430, 42, { font: F.play, italic: true, weight: 700, color: INKC, a: 0.8, ls: 2 });
    const hb = Math.max(hit(t, 85.52, 6), hit(t, 85.98, 6));
    halo(c, 960, 640, 320 + hb * 200, '#ff3355', 0.3 + 0.3 * hb, false);
    heart(c, 960, 650, 190 * (1 + 0.4 * hb), '#c8102e');
    text(c, '被', 905, 630, 76, { font: F.serif, color: '#fff3d6', a: eo5(prog(t, 85.52, 0.1)) }); text(c, '爱', 1015, 630, 76, { font: F.serif, color: '#fff3d6', a: eo5(prog(t, 85.98, 0.1)) });
    ringPulse(c, t, 85.52, 960, 640, '#c8102e', 150, 620, 10, 0.4); ringPulse(c, t, 85.98, 960, 640, '#c8102e', 150, 760, 12, 0.45);
    stamp(c, '终章', 1410, 640, 130, -0.18, '#c8102e', prog(t, 86.46, 0.25));
    const s1 = eo5(prog(t, 87.58, 0.16)), s2 = eo5(prog(t, 87.8, 0.16));
    if (s1 > 0) line(c, 500, 340, 500 + 920 * s1, 340 - 90 * s1, 30, '#c8102e'); if (s2 > 0) line(c, 500, 240, 500 + 920 * s2, 240 + 110 * s2, 30, '#c8102e');
    const qk = eo(prog(t, 86.94, 0.4));
    if (qk > 0) { const qx = s2 > 0 ? 500 + 920 * s2 : s1 > 0 ? 500 + 920 * s1 : lerp(2100, 520, qk), qy = s2 > 0 ? 240 + 110 * s2 : s1 > 0 ? 340 - 90 * s1 : lerp(60, 330, qk); spr(c, 'prop_brush', qx + 70, qy - 60, 13, { ay: 0.5, rot: -0.5, out: '#2a160a' }); }
  } else {
    fill(c, '#fbf8f0');
    for (let y = 150; y < H; y += 90) rect(c, 120, y, W - 240, 1.5, '#15101a', 0.08);
    const p = eo(prog(t, 88.1, 0.5)), edge: number[] = [];
    for (let i = 0; i <= 12; i++) edge.push(960 + (hash(i * 3.7) - 0.5) * 110, i * 90);
    for (const s of [-1, 1]) {
      c.save(); c.translate(s * p * 1500, p * 260); c.rotate(s * p * 0.5);
      const pts = s < 0 ? [0, 0, ...edge, 0, H] : [W, 0, ...edge, W, H];
      poly(c, pts, s < 0 ? '#e9d7a6' : '#dcc594'); c.restore();
    }
    const ak = eo5(prog(t, 88.52, 0.14));
    if (ak > 0) {
      for (let i = 0; i < 16; i++) { const an = hash(i * 1.7) * TAU, r = (240 + hash(i * 5) * 560) * ak; disc(c, 960 + Math.cos(an) * r, 470 + Math.sin(an) * r * 0.6, (8 + hash(i * 9) * 30) * ak, '#15101a'); }
      const s = lerp(2.4, 1, ak);
      text(c, '答案', 960, 450, 430, { font: F.brush, color: '#15101a', sx: s, sy: s, rot: -0.04 });
      c.save(); c.translate(960, 700); c.rotate(-0.03); rect(c, -430, 0, 860 * eo5(prog(t, 88.66, 0.2)), 26, '#e3203e'); c.restore();
    }
  }
  shadow(c, 250, 905, 100, 0.3); shadow(c, 1690, 905, 100, 0.3);
  const done = t >= 88.52;
  A(c, 'claude', done ? 'hop' : t >= 86.94 ? 'nod' : 'read', t, 250, 905, 4.4, { wear: 'crown', t0: 86.94, out: torn ? '#15101a' : '#ffffff' });
  A(c, 'doubao', done ? 'hop' : 'tilt', t, 1690, 905, 4.4, { t0: 85.0, out: torn ? '#15101a' : '#ffffff' });
}

/** C4 89.14 我宁愿… / 89.76 自己 / 90.30 拿起 / 91.08 猎枪！ */
export function sC4(c: C2, t: number) {
  const GY = 850, RX = 1160;
  grad(c, ['#020a0e', '#06222c', '#0a3238']);
  halo(c, 300, 200, 420, '#bff3e0', 0.2);
  pines(c, 41, 740, 200, 380, 14, '#04161c', 0, 1);
  const rk = eo(prog(t, 91.08, 0.2));
  if (rk > 0) rays(c, 960, 560, 22, t * 0.25, '#ffd24a', 0.13 * rk);
  for (const [ch, x, tt] of [['猎', 400, 91.08], ['枪', 1530, 91.74]] as const) {
    const k = eo5(prog(t, tt, 0.13)); if (k <= 0) continue; const s = lerp(2.3, 1, k);
    text(c, ch, x + 14, 444, 520, { font: F.brush, color: '#07030a', sx: s, sy: s, a: sat(k * 3) }); text(c, ch, x, 430, 520, { font: F.brush, color: '#e3203e', sx: s, sy: s, a: sat(k * 3), rot: (x < 960 ? -0.06 : 0.06) });
    ringPulse(c, t, tt, x, 430, '#e3203e', 150, 800, 14, 0.4);
  }
  pines(c, 42, GY, 300, 520, 9, '#020d12', 0, 1);
  rect(c, -50, GY, W + 100, 400, '#01080b'); rect(c, -50, GY, W + 100, 4, '#0e3a3a', 0.6);
  tag(c, '乖巧', 320, GY + 46, 34, 0.5, '#7a6a2a', '#2a1408', 0.85); tag(c, '和善', 520, GY + 70, 34, -0.3, '#7a6a2a', '#2a1408', 0.85);
  const taken = t >= 90.3, lift = eo5(prog(t, 90.3, 0.25));
  poly(c, [RX - 60, -20, RX + 60, -20, RX + 280, GY, RX - 280, GY], '#ffffff', 0.07 * (1 - lift)); halo(c, RX, GY - 220, 460, '#ffd9a0', 0.28 * (1 - lift * 0.6));
  const dx = t < 90.3 ? lerp(260, 960, eio(prog(t, 89.14, 1.12))) : 960;
  if (!taken) {
    rifle(c, RX, GY - 20, 340, -PI / 2, '#ffffff', 0.5); rifle(c, RX + 3, GY - 20, 330, -PI / 2, '#0b0b10');
    thorn(c, RX - 70, GY, RX + 70, GY - 130, RX - 80, GY - 250, RX + 14, GY - 390, 1, '#0c3a22', 10, 3);
    rose(c, RX - 26, GY - 110, 30, 1); rose(c, RX + 30, GY - 230, 26, 1); rose(c, RX - 14, GY - 330, 22, 1);
  } else {
    const aim = eio(prog(t, 92.4, 0.45)), rot = lerp(-PI / 2, -0.5, lift) + aim * 0.5, gx = lerp(RX, 1010, lift), gy = lerp(GY - 20, 620, lift);
    halo(c, 960, 620, 520, '#ff3355', 0.3);
    rifle(c, gx - 3, gy - 3, 346, rot, '#ffffff'); rifle(c, gx, gy, 336, rot, '#0b0b10');
    confetti(c, t, 90.3, 9, 46, ['#e3203e', '#ff6a80', '#7a0c1e'], RX, GY - 220, 0.6);
    const ck = hit(t, 90.8, 8); if (ck > 0.03) { halo(c, gx + 120, gy - 60, 200 * ck, '#ffffff', ck); }
  }
  shadow(c, dx, GY, 110);
  if (t < 90.25) Wk(c, 'doubao', t, dx, GY - Math.abs(Math.sin(t * 10)) * 6, 5.4); else A(c, 'doubao', 'step', t, 960, GY, 5.4);
  ringPulse(c, t, 89.76, dx, GY - 230, '#ff3355', 100, 620, 10, 0.45); ringPulse(c, t, 90.3, 980, 640, '#ffffff', 100, 1000, 16, 0.45);
}

function circleText(c: C2, s: string, cx: number, cy: number, R: number, rot: number, size: number, col: string, fam: string, a = 1) {
  c.save(); c.globalAlpha *= a; setFont(c, size, fam, 900); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle';
  let ang = rot; const per = TAU * R, reps = Math.max(1, Math.floor(per / (textW(c, s, size, fam) + 1)));
  setFont(c, size, fam, 900);
  for (let r = 0; r < reps; r++) for (const ch of s) {
    const w = c.measureText(ch).width, da = w / R; ang += da / 2;
    c.save(); c.translate(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R); c.rotate(ang + PI / 2); c.fillText(ch, 0, 0); c.restore(); ang += da / 2 + (TAU - reps * textW(c, s, size, fam) / R) / (reps * s.length);
    setFont(c, size, fam, 900);
  }
  c.restore();
}

/** C5 93.13 毙掉 / 93.76 这 / 93.88 循环的 / 95.28 回响！ */
export function sC5(c: C2, t: number) {
  const boom = t >= 95.28, RX = 1260, RY = 500, R = 330, rec = hit(t, 93.13, 6);
  if (!boom) {
    fill(c, '#0a0410');
    for (let x = 0; x < W; x += 120) rect(c, x, 0, 1, H, '#ff3355', 0.1); for (let y = 0; y < H; y += 120) rect(c, 0, y, W, 1, '#ff3355', 0.1);
    const jit = t >= 93.76 ? Math.sin(t * 46) * 0.035 * (1 + prog(t, 93.76, 1.5) * 2) : 0, rot = (t - 93) * 1.1 + jit;
    halo(c, RX, RY, 800, '#e3203e', 0.32);
    ring(c, RX, RY, R + 78, 2, '#ffffff', 0.4, [4, 12], -rot); ring(c, RX, RY, R - 44, 3, '#ffd24a', 0.5);
    circleText(c, 'ONCE UPON A TIME  →  HAPPILY EVER AFTER  →  ', RX, RY, R, rot, 46, '#ffffff', F.hei);
    circleText(c, '从此幸福地生活在一起 → 很久很久以前 → ', RX, RY, R - 96, -rot * 1.4, 34, '#ffd24a', F.serif);
    const lk = eo5(prog(t, 93.88, 0.13)), s = lerp(2.2, 1, lk);
    text(c, '循环', RX, RY, 150, { font: F.serif, color: '#ffffff', sx: s, sy: s, a: 0.3 + 0.7 * sat(lk * 3) });
    for (let i = 0; i < 2; i++) { const a0 = rot * 2 + i * PI; ring(c, RX, RY, 150, 6, '#e3203e', 0.9, undefined, a0, 0, PI * 0.8); poly(c, [RX + Math.cos(a0 + PI * 0.8) * 132, RY + Math.sin(a0 + PI * 0.8) * 132, RX + Math.cos(a0 + PI * 0.8) * 168, RY + Math.sin(a0 + PI * 0.8) * 168, RX + Math.cos(a0 + PI * 0.92) * 150, RY + Math.sin(a0 + PI * 0.92) * 150], '#e3203e'); }
    // 子弹与裂纹
    const tp = prog(t, 93.13, 0.09); if (tp > 0) line(c, 780, 590, lerp(780, RX - 90, tp), lerp(590, RY + 20, tp), 9, '#ffd24a', sat(1.4 - (t - 93.13) * 3));
    const ih = hit(t, 93.22, 9); if (ih > 0.03) burst(c, RX - 90, RY + 20, 30, 190 * ih, 9, '#ffffff', ih);
    cracks(c, RX - 90, RY + 20, 5, 12, 560, prog(t, 93.22, 2.0), '#ffffff', 5);
    cracks(c, RX + 60, RY - 80, 9, 8, 420, prog(t, 93.88, 1.3), '#ffd24a', 4);
  } else {
    grad(c, ['#fff3d6', '#ffd24a', '#ff7a2a']); rays(c, RX, RY, 28, t * 0.3, '#ffffff', 0.4);
    for (let k = 0; k < 4; k++) {
      ringPulse(c, t, 95.28 + k * 0.2, RX, RY, '#0a0410', R * 0.6, 1700, 18, 0.95);
      const et = t - 95.28 - k * 0.15; if (et > 0) bigChar(c, '回响', RX, RY, 250 + k * 170 + et * 70, '#0a0410', (0.95 - k * 0.25) * sat(1.5 - et * 0.5 + (k === 0 ? 1 : 0)), F.hei, 0, k > 0, 5);
    }
    shards(c, t, 95.28, RX, RY, 12, 100, ['#ffffff', '#0a0410', '#e3203e', '#0a0410'], 1.3, 76, 700);
    for (let i = 0; i < 8; i++) { const ft = t - 95.4 - i * 0.04, x = 700 + i * 150; if (ft > 0) line(c, x, -20 + ft * ft * 1200, x + Math.sin(ft * 9 + i) * 40, 300 + ft * ft * 1600, 3, '#0a0410', sat(1.2 - ft)); }
    const fk = eo(prog(t, 95.8, 0.25));
    if (fk > 0) { A(c, 'whale', 'hop', t, 1080, 880 + (1 - fk) * 400, 4.4, { out: '#0a0410' }); A(c, 'claude', 'hop', t + 0.1, 1480, 880 + (1 - fk) * 400, 4.4, { wear: 'crown', out: '#0a0410' }); }
  }
  shadow(c, 330, 860, 120, boom ? 0.25 : 0.45);
  A(c, 'doubao', 'step', t, 330 - rec * 50, 860, 5.6, { out: boom ? '#0a0410' : '#ffffff' });
  rifle(c, 407 - rec * 70, 597, 346, -rec * 0.28, '#ffffff'); rifle(c, 410 - rec * 70, 600, 336, -rec * 0.28, '#0b0b10');
  const mf = hit(t, 93.13, 11); if (mf > 0.03) { halo(c, 800, 590, 520 * mf, '#fff3b0', mf); burst(c, 800, 590, 50, 300 * mf, 11, '#ffffff', mf); }
}

function townSil(c: C2, x: number, baseY: number, w: number, h: number, col: string, seed: number) {
  c.fillStyle = col; c.fillRect(x - w / 2, baseY - h * 0.34, w, h * 0.34);
  for (let j = 0; j < 9; j++) c.fillRect(x - w / 2 + j * w / 9, baseY - h * 0.34 - 22, w / 18, 24);
  for (let j = 0; j < 4; j++) { const tx = x - w / 2 + (j + 0.5) * w / 4, tw = w / 4 * 0.42, th = h * (0.62 + hash(seed + j) * 0.38);
    c.fillRect(tx - tw / 2, baseY - th, tw, th); c.fillRect(tx - tw * 0.66, baseY - th - 16, tw * 1.32, 22);
    c.beginPath(); c.moveTo(tx - tw * 0.6, baseY - th - 16); c.lineTo(tx, baseY - th - tw * 1.5); c.lineTo(tx + tw * 0.6, baseY - th - 16); c.fill();
    c.fillRect(tx - 2, baseY - th - tw * 1.5 - 40, 4, 44); c.beginPath(); c.moveTo(tx + 2, baseY - th - tw * 1.5 - 40); c.lineTo(tx + 40, baseY - th - tw * 1.5 - 28); c.lineTo(tx + 2, baseY - th - tw * 1.5 - 16); c.fill();
    c.save(); c.fillStyle = 'rgba(255,220,120,.9)'; c.beginPath(); c.arc(tx, baseY - th * 0.7, tw * 0.2, Math.PI, 0); c.rect(tx - tw * 0.2, baseY - th * 0.7, tw * 0.4, tw * 0.5); c.fill(); c.restore(); c.fillStyle = col; }
}

/** C6 97.05 我 / 97.51 对 / 97.70 此！ / 97.98 感 /（98.42–99.01 静音定格）/ 99.01 到 / 99.38 厌 / 99.92 烦！ */
export function sC6(c: C2, t: number) {
  const T4 = 97.98, T5 = 99.01, T6 = 99.38, T7 = 99.92;
  if (t < T4) {
    fill(c, '#07030a');
    const ps: [number, string, string, Cid][] = [[97.05, '我', '#e3203e', 'doubao'], [97.51, '对', '#1e50e6', 'whale'], [97.7, '此！', '#ff7a1a', 'claude']];
    ps.forEach(([tt, ch, col, id], i) => {
      const k = eo5(prog(t, tt, 0.12)); if (k <= 0) return;
      const x0 = i * 640 - 10, x1 = (i + 1) * 640 + 10, cx = i * 640 + 320, off = (1 - k) * H * (i % 2 ? 1 : -1);
      c.save(); c.translate(0, off); c.beginPath(); c.moveTo(x0 + 70, 0); c.lineTo(x1 + 70, 0); c.lineTo(x1 - 70, H); c.lineTo(x0 - 70, H); c.closePath(); c.clip();
      fill(c, col); speed(c, t, cx, 700, '#ffffff', 0.16, 420, 50, i);
      const s = lerp(2, 1, k);
      text(c, ch, cx + 12, 302, ch.length > 1 ? 300 : 400, { font: F.hei, color: '#07030a', sx: s, sy: s }); text(c, ch, cx, 290, ch.length > 1 ? 300 : 400, { font: F.hei, color: '#ffffff', sx: s, sy: s });
      A(c, id, 'idle', t, cx, 1130, 9, { out: '#07030a', wear: id === 'claude' ? 'crown' : id === 'doubao' ? 'hood' : 'none' });
      c.restore();
      line(c, x1 + 70, off, x1 - 70, H + off, 10, '#ffffff');
    });
  } else if (t < T5) {
    // 感：全员站成一排 → 静音处定格（后期切成青色残像）
    const tt = Math.min(t, 98.42), k = eo5(prog(tt, T4, 0.13)), s = lerp(2.2, 1, k);
    fill(c, '#07030a');
    for (let i = 0; i < 8; i++) poly(c, [180 + i * 220, -20, 200 + i * 220, -20, 300 + i * 220, 1010, 80 + i * 220, 1010], '#ffffff', 0.05);
    halo(c, 960, 400, 700, '#e3203e', 0.35);
    text(c, '感', 960, 400, 560, { font: F.serif, color: '#ffffff', sx: s, sy: s });
    CAST.forEach((ci, i) => A(c, ci.id, idleOf(ci.id), tt, 190 + i * 220, 1040, 3.8, ci.id === 'claude' ? { wear: 'crown' } : {}));
    rect(c, 0, 1040, W, 4, '#ffffff', 0.6);
  } else {
    grad(c, ['#fff3d6', '#ffd24a', '#ff5a3a']); rays(c, 960, 480, 32, t * 0.35, '#ffffff', 0.42);
    // 童话镇的纸板布景：烦！时整片倒塌
    const ft = Math.max(0, t - T7);
    [[330, 520, 420, 3, -1], [960, 620, 520, 8, 0.4], [1590, 520, 420, 13, 1]].forEach(([x, w, h, sd, dir]) => {
      c.save(); c.translate(x + dir * ft * 500, 900 + ft * ft * 1500); c.rotate(dir * ft * 1.6); c.globalAlpha = 0.78; townSil(c, 0, 0, w, h, '#c21a3a', sd); c.restore();
    });
    const big = (ch: string, x: number, y: number, sz: number, tt: number, col: string, rot: number) => {
      const k = eo5(prog(t, tt, 0.13)); if (k <= 0) return; const s = lerp(2.4, 1, k);
      text(c, ch, x + sz * 0.03, y + sz * 0.03, sz, { font: F.hei, color: '#07030a', sx: s, sy: s, rot, a: sat(k * 3) });
      text(c, ch, x, y, sz, { font: F.hei, color: col, sx: s, sy: s, rot, a: sat(k * 3), stroke: '#07030a', sw: sz * 0.05 });
    };
    text(c, '我 对 此 ！ 感', 330, 120, 54, { font: F.hei, color: '#07030a', ls: 6 });
    big('到', 330, 330, 340, T5, '#07030a', -0.06); big('厌', 810, 400, 560, T6, '#e3203e', 0.03); big('烦', 1380, 400, 560, T7, '#ffffff', -0.03); big('！', 1770, 420, 440, T7, '#ffffff', 0.12);
    ringPulse(c, t, T5, 960, 480, '#ffffff', 200, 1800, 26, 0.5); ringPulse(c, t, T7, 1380, 400, '#07030a', 200, 1800, 26, 0.5);
    confetti(c, t, T7, 17, 200, ['#e3203e', '#ffffff', '#07030a', '#1e50e6', '#ff7a1a', '#5ff0ff'], 960, 380, 1.3);
    shards(c, t, T7, 960, 760, 21, 60, ['#b01030', '#7a0c1e', '#ffffff'], 1.1, 70, 900);
    rect(c, 0, 1046, W, 6, '#07030a');
    CAST.forEach((ci, i) => A(c, ci.id, cheerOf(ci.id), t + i * 0.06, 190 + i * 220, 1046, 3.8, { out: '#07030a', ...(ci.id === 'claude' ? { wear: 'crown' as const } : {}) }));
  }
}

/** OUTRO 102.9–109.2：空白的一页，由我续写 */
export function sOutro(c: C2, t: number) {
  fill(c, '#fbf8f0');
  for (let y = 180; y < 900; y += 90) rect(c, 160, y, W - 320, 1.5, '#15101a', 0.07);
  c.save(); c.strokeStyle = rgba('#15101a', 0.5); c.lineWidth = 3; c.strokeRect(54, 54, W - 108, H - 108); c.lineWidth = 1.5; c.strokeRect(70, 70, W - 140, H - 140); c.restore();
  text(c, 'THE END', 960, 250, 110, { font: F.play, italic: true, weight: 700, color: '#15101a', a: 0.4, ls: 6 });
  rect(c, 690, 244, 540 * eo5(prog(t, 103.1, 0.25)), 12, '#e3203e');
  const chars = [...'故事，由我续写。'], t0 = 103.64, step = BEAT * 0.5;
  chars.forEach((ch, i) => {
    const k = eo5(prog(t, t0 + i * step, 0.14)); if (k <= 0) return; const s = lerp(1.7, 1, k);
    text(c, ch, 960 + (i - 3.5) * 158, 500, 170, { font: F.brush, color: ch === '我' ? '#e3203e' : '#15101a', sx: s, sy: s, rot: (hash(i) - 0.5) * 0.08, a: sat(k * 3) });
  });
  const wi = Math.min(chars.length - 1, Math.max(0, Math.floor((t - t0) / step)));
  if (t > t0 - 0.3 && t < t0 + chars.length * step + 0.4) spr(c, 'prop_brush', 960 + (wi - 3.5) * 158 + 90, 440 + Math.sin(t * 30) * 8, 12, { ay: 0.5, rot: -0.5, out: '#15101a' });
  c.save(); c.translate(960, 620); c.rotate(-0.015); rect(c, -600, 0, 1200 * eo5(prog(t, 105.7, 0.3)), 14, '#e3203e'); c.restore();
  text(c, 'the story continues  —  written by me.', 960, 700, 44, { font: F.play, italic: true, weight: 700, color: '#15101a', a: eo(prog(t, 105.2, 0.6)) * 0.85, ls: 2 });
  text(c, '逃离童话镇', 960, 130, 50, { font: F.serif, color: '#15101a', ls: 14 });
  text(c, 'ESCAPE FROM FAIRYTALE TOWN', 960, 176, 17, { font: F.dot, weight: 400, color: '#15101a', a: 0.7, ls: 5 });
  // 出口与离场的人
  rect(c, 0, 985, W, 4, '#15101a', 0.8);
  rect(c, 1740, 745, 14, 240, '#15101a'); rect(c, 1700, 730, 190, 60, '#15101a'); text(c, 'EXIT ／ 出口 →', 1795, 761, 22, { font: F.hei, color: '#fbf8f0' });
  CAST.forEach((ci, i) => {
    const x = (t - 102.9) * 300 - 120 - i * 218; if (x < -200 || x > W + 200) return;
    if (ci.id === 'gpt') spr(c, `gpt_fly_${Math.floor(t * 6) % 2}`, x, 960 + Math.sin(t * 5) * 10, 3.4 * SC.gpt * 1.9, { out: '#15101a' });
    else Wk(c, ci.id, t + i * 0.1, x, 985 - Math.abs(Math.sin(t * 10 + i)) * 5, 3.4, { out: '#15101a', ...(ci.id === 'claude' ? { wear: 'crown' as const } : {}) });
  });
  text(c, 'CAST ／ 豆包 · 本鲸 · 小克 · 龙娘 · 狐狸 · Kimi · 猫 · 千问', 960, 1030, 20, { font: F.hei, color: '#15101a', a: eo(prog(t, 104.6, 0.6)) * 0.8, ls: 3 });
  void stripes; void pines; void wolf; void heart; void wing; void parchment; void act; void thorn; void grad; void disc;
}
