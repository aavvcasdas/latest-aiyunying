/** 分镜二：主歌一（小红帽）+ 主歌二（小美人鱼）——每个词一个卡点事件 */
import {
  C2, W, H, F, PI, TAU, BEAT, text, fill, grad, halo, disc, ring, line, rect, poly, halftone, stripes, shards, dust, pines, wolf, prince, hunter, heart,
  page, tag, stamp, bigChar, bubble, spr, cam, lerp, prog, eo, eo5, eio, back, sat, rgba, hash, hit, pulse, beatAt,
} from './core';
import { A, Wk, castTag, ringPulse, shadow, note, glint, cake, bottle, burst, scriptLine, strings } from './fx';

const lastOf = (t: number, ts: number[]) => { let r = ts[0]; for (const x of ts) if (t >= x) r = x; return r; };

/* ═════════ 主歌一 ═════════ */

/** V1a 28.58 小红帽 / 29.30 迷失在 / 30.00 森林 / 30.54 提着 / 31.08 糕点篮 */
export function sV1a(c: C2, t: number) {
  const walkT = Math.min(t, 29.3) - 28.3 + Math.max(0, t - 30.54), sx = walkT * 150;
  const zo = eo(prog(t, 30.0, 0.25)) * (1 - eo(prog(t, 30.54, 0.22))), zi = eo(prog(t, 30.54, 0.3));
  c.save(); cam(c, 1.2 - zo * 0.2 + zi * 0.08, 0, 30 - zo * 30 - zi * 20, 0, 840, 700);
  grad(c, ['#03121b', '#0a2c36', '#12443f']);
  halo(c, 1480, 300, 560, '#bff3e0', 0.38); disc(c, 1480, 300, 150, '#e6fff4'); ring(c, 1480, 300, 196, 1.5, '#e6fff4', 0.45, [4, 11], t * 0.1);
  const grow = 1 + 0.5 * back(prog(t, 30.0, 0.3)) * (1 - 0.6 * eo(prog(t, 30.54, 0.3)));
  pines(c, 1, 770, 180, 340, 16, '#0c3038', sx * 0.25, grow);
  bigChar(c, '森林', 900, 440, 430, '#39a892', 0.55 * zo, F.serif, 0, true, 5);
  pines(c, 2, 850, 280, 480, 11, '#07202a', sx * 0.55, grow);
  rect(c, -400, 900, W + 800, 400, '#020c11'); rect(c, -400, 902, W + 800, 22, '#0e3a3a', 0.55);
  dust(c, t, 7, 44, '#aaffd8', 3, -14, 0.9, true);
  // 29.30 迷失在：路牌乱转，猫在路口两边张望
  const sg = eo(prog(t, 29.3, 0.25)) * (1 - eo(prog(t, 30.54, 0.25)));
  if (sg > 0) {
    const px = 1180, spin = (1 - eo(prog(t, 29.3, 1.1))) * 10;
    rect(c, px - 7, 905 - 380 * sg, 14, 380 * sg, '#6a4a2a');
    for (const [dy, dir] of [[-350, 1], [-270, -1]] as const) {
      c.save(); c.translate(px, 905 + dy * sg); c.rotate(spin * dir); c.scale(dir, 1);
      poly(c, [-30, -30, 130, -30, 172, 0, 130, 30, -30, 30], '#d9b98a'); c.restore();
      text(c, '?', px + dir * 50, 905 + dy * sg, 44, { font: F.play, italic: true, weight: 700, color: '#3a2410', a: sat(1 - spin) });
    }
    shadow(c, 1450, 905, 110, 0.4 * sg);
    A(c, 'gemini', 'lookaround', t, 1450, 905 + (1 - sg) * 400, 4.6);
    castTag(c, t, 29.42, 1540, 580, 'gemini', 1.05, 1);
  }
  halo(c, 840, 700, 340, '#ff3355', 0.32);
  shadow(c, 840, 905, 110);
  if (t < 29.3 || t >= 30.54) Wk(c, 'doubao', t, 840, 905 - Math.abs(Math.sin(t * 10)) * 6, 5.2);
  else A(c, 'doubao', 'tilt', t, 840, 905, 5.2, { t0: 29.3 });
  const qk = back(prog(t, 29.36, 0.2)) * (1 - prog(t, 30.48, 0.08));
  if (qk > 0) spr(c, 'fx_question', 950, 500, 9 * qk, { ay: 0.5, out: '#ffffff' });
  ringPulse(c, t, 28.58, 840, 700, '#ff3355', 100, 760, 10, 0.55);
  castTag(c, t, 28.64, 770, 540, 'doubao', 1.25, -1);
  // 30.54 提着 / 31.08 糕点篮（三块糕点逐拍弹出）
  if (t >= 30.54) {
    const bk = back(prog(t, 30.54, 0.22)), bx = 1010, by = 690 - Math.abs(Math.sin(t * 10)) * 8;
    halo(c, bx, by, 190, '#ffd24a', 0.45 * bk);
    spr(c, 'prop_basket', bx, by + 70, 9.5 * bk, { out: '#ffffff' });
    [31.08, 31.34, 31.6].forEach((ct, i) => {
      const p = prog(t, ct, 0.45); if (p <= 0) return; const k = eo(p);
      cake(c, bx + (i - 1) * 105 * k, by - 60 - 130 * k - (i === 1 ? 46 : 0), 62 * back(sat(p * 2.2)), (i - 1) * 0.25);
      ringPulse(c, t, ct, bx, by - 40, '#ffd24a', 30, 230, 6, 0.3);
    });
  }
  c.restore();
}

/** V1b 32.58 外婆的 / 33.14 叮咛 / 33.44 是 / 33.66 你要 / 34.14 乖巧 / 34.68 与 / 35.00 和善 */
export function sV1b(c: C2, t: number) {
  const push = eo(prog(t, 33.66, 0.45)) * 0.09;
  c.save(); cam(c, 1 + push, 0, 0, 0, 640, 640);
  grad(c, ['#1c0f0a', '#3d2012', '#5a3219']);
  for (let x = 0; x < W; x += 96) rect(c, x, 0, 44, 900, '#000', 0.07);
  // 窗
  rect(c, 130, 300, 280, 360, '#2a1408'); rect(c, 146, 316, 248, 328, '#06202a'); disc(c, 330, 400, 34, '#e6fff4'); 
  poly(c, [146, 644, 200, 520, 254, 644], '#04141a'); poly(c, [230, 644, 300, 480, 370, 644], '#04141a');
  rect(c, 264, 316, 12, 328, '#2a1408'); rect(c, 146, 474, 248, 12, '#2a1408');
  halo(c, 1580, 220, 620, '#ffb347', 0.5); line(c, 1580, 0, 1580, 190, 4, '#2a1408'); poly(c, [1520, 250, 1640, 250, 1610, 180, 1550, 180], '#7a3a12'); disc(c, 1580, 256, 22, '#fff0c0');
  rect(c, -100, 900, W + 200, 300, '#170b05'); rect(c, -100, 900, W + 200, 6, '#8a5a2a', 0.6);
  // 33.14 叮咛：长长的规矩卷轴
  const sp = eo(prog(t, 33.14, 0.5));
  if (sp > 0) {
    const sx = 1000, sy = 320, sw = 370, sh = 520 * sp;
    rect(c, sx - sw / 2 + 12, sy + 14, sw, sh, '#000', 0.3); rect(c, sx - sw / 2, sy, sw, sh, '#f3ead8');
    c.save(); c.beginPath(); c.rect(sx - sw / 2, sy, sw, sh); c.clip();
    ['一、要 听 话', '二、要 微 笑', '三、别 反 驳', '四、别 走 小 路', '五、等 人 来 救'].forEach((s, i) => {
      text(c, s, sx - 150, sy + 66 + i * 94, 38, { font: F.serif, color: i === 4 ? '#b3122d' : '#2b1608', align: 'left' });
      rect(c, sx - 150, sy + 98 + i * 94, 300, 1.5, '#2b1608', 0.3);
    });
    c.restore();
    rect(c, sx - sw / 2 - 22, sy - 20, sw + 44, 30, '#8a5a2a'); rect(c, sx - sw / 2 - 22, sy + sh - 6, sw + 44, 30, '#8a5a2a');
  }
  shadow(c, 1410, 905, 110);
  const kt = lastOf(t, [0, 33.14, 33.66, 34.14, 35.0]);
  A(c, 'kimi', kt ? 'nod' : 'idle', t, 1410, 905, 5.4, { flip: true, t0: kt });
  ringPulse(c, t, 32.58, 1410, 680, '#ffd24a', 100, 620, 8, 0.5);
  castTag(c, t, 32.64, 1480, 450, 'kimi', 1.35, 1);
  // 提线 + 吊牌
  const k1 = eo5(prog(t, 34.14, 0.14)), k2 = eo5(prog(t, 35.0, 0.14)), s1 = eo(prog(t, 34.0, 0.14)), s2 = eo(prog(t, 34.68, 0.2));
  const pts: [number, number][] = []; if (s1 > 0) pts.push([478, 640]); if (s2 > 0) pts.push([670, 690]);
  if (pts.length) strings(c, pts, 570, 48 - (1 - s1) * 140, k2 * 0.16 * Math.sin((t - 35) * 14) * hit(t, 35, 3) + k2 * 0.08, 1);
  shadow(c, 570, 905, 110);
  A(c, 'doubao', t >= 35.0 ? 'bow' : t >= 33.66 ? 'nod' : 'idle', t, 570, 905, 5.4, { t0: t >= 35.0 ? 35.0 : 33.66 });
  if (k1 > 0) { tag(c, '乖巧', 462, 646, 62 * lerp(2.4, 1, k1), -0.16, '#ffd24a', '#2a1408', sat(k1 * 4)); ringPulse(c, t, 34.14, 462, 646, '#ffd24a', 60, 360, 8, 0.35); }
  if (k2 > 0) { tag(c, '和善', 690, 706, 62 * lerp(2.4, 1, k2), 0.13, '#ffd24a', '#2a1408', sat(k2 * 4)); ringPulse(c, t, 35.0, 690, 706, '#ffd24a', 60, 360, 8, 0.35); }
  c.restore();
}

function ribs(c: C2, cx: number, cy: number, a: number, t: number, t0: number) {
  c.save(); c.lineCap = 'round';
  for (let i = 6; i >= 0; i--) {
    const rr = 250 + i * 125, al = a * (0.3 + 0.7 * hit(t, t0 + (6 - i) * 0.05, 4));
    c.strokeStyle = rgba('#b01234', sat(al)); c.lineWidth = 30 - i * 2.5;
    c.beginPath(); c.ellipse(cx, cy + i * 12, rr * 1.3, rr, 0, PI * 1.03, PI * 1.45); c.stroke();
    c.beginPath(); c.ellipse(cx, cy + i * 12, rr * 1.3, rr, 0, PI * 1.55, PI * 1.97); c.stroke();
  }
  c.restore();
}

/** V1c 36.54 狼的 / 37.42 肚腹里 / 38.40 哦 / 38.62 一片 / 39.36 黑暗 */
export function sV1c(c: C2, t: number) {
  if (t < 38.3) {
    grad(c, ['#14030a', '#33081a', '#090208']);
    halo(c, 1260, 430, 760, '#ff2244', 0.45); disc(c, 1260, 430, 330, '#c8102e'); ring(c, 1260, 430, 376, 2, '#ff5a6e', 0.5, [6, 13], t * 0.1);
    bigChar(c, '狼', 1260, 450, 540, '#4a0612', 0.9 * eo(prog(t, 36.54, 0.2)), F.brush);
    pines(c, 5, 960, 150, 300, 14, '#07020a', 0, 1);
    A(c, 'doubao', 'surprise', t, 610 + Math.sin(t * 70) * 3, 958, 4.2, { t0: 36.62 });
    const rise = back(prog(t, 36.54, 0.45), 1.1), lunge = eio(prog(t, 37.42, 0.42));
    wolf(c, lerp(1440, 1040, lunge), lerp(1560, 720, rise) - lunge * 60, lerp(520, 660, lunge), eio(prog(t, 37.42, 0.3)), '#050208', '#ffd24a', true);
    // 肚腹里：整屏利齿合拢
    const tw = eio(prog(t, 37.76, 0.4));
    if (tw > 0) {
      const yT = lerp(-150, H / 2 - 10, tw), yB = lerp(H + 150, H / 2 + 10, tw), n = 11, w = W / n;
      for (let i = 0; i < n + 1; i++) { poly(c, [i * w - w / 2, yT - 2, i * w, yT + 150, i * w + w / 2, yT - 2], '#f4ede0'); poly(c, [i * w, yB + 2, i * w + w / 2, yB - 150, i * w + w, yB + 2], '#f4ede0'); }
      rect(c, 0, yT - H, W, H, '#050208'); rect(c, 0, yB, W, H, '#050208');
      fill(c, '#050208', prog(t, 38.14, 0.14));
    }
  } else {
    fill(c, '#090206');
    const hb = Math.max(hit(t, 38.62, 5), hit(t, 39.36, 5)), dark = eo(prog(t, 39.36, 0.12));
    ribs(c, 960, 560, 1 - dark * 0.75, t, 38.62);
    halo(c, 960, 330, 320 + hb * 260, '#ff2244', (0.35 + 0.5 * hb) * (1 - dark * 0.5));
    heart(c, 960, 330, 92 * (1 + 0.35 * hb), '#c8102e', 1 - dark * 0.6);
    ringPulse(c, t, 38.62, 960, 330, '#ff3355', 80, 1000, 10, 0.6); ringPulse(c, t, 39.36, 960, 330, '#ff3355', 80, 1200, 12, 0.7);
    fill(c, '#000', dark * 0.5);
    bigChar(c, '黑暗', 1150, 590, 400, '#8a1028', dark, F.serif, 0, true, 4);
    halo(c, 960, 760, 280, '#ffb347', 0.35 * (1 - dark));
    if (dark < 0.5) A(c, 'doubao', 'surprise', t, 960, 935, 5, { t0: 38.4 });
    else { A(c, 'doubao', 'idle', t, 960, 935, 5, { out: '#e3203e' }); A(c, 'doubao', 'idle', t, 960, 935, 5, { sil: '#0c0307' }); }
    const ek = back(prog(t, 38.4, 0.2)) * (1 - prog(t, 39.3, 0.08));
    if (ek > 0) spr(c, 'fx_exclaim', 1070, 520, 10 * ek, { ay: 0.5, out: '#ffffff' });
  }
}

/** V1x 40.10 多么 / 40.60 夸张 —— 本鲸对镜头吐槽（波普插页） */
export function sV1x(c: C2, t: number) {
  fill(c, '#ffd24a');
  halftone(c, 34, '#ff9a1a', (x, y) => sat(1.15 - Math.hypot(x - 1500, y - 200) / 1300));
  poly(c, [0, H, 0, 780, W, 580, W, H], '#0a0508');
  stripes(c, 960, 680, 2400, 30, -0.104, 60, '#e3203e', t * 200);
  A(c, 'whale', 'shake', t, 480, 1100, 9.6, { t0: 40.1, out: '#0a0508' });
  const k1 = eo5(prog(t, 40.1, 0.12));
  text(c, '多么', 900, 210, 200 * lerp(2.2, 1, k1), { font: F.hei, color: '#0a0508', rot: -0.08, a: sat(k1 * 4) });
  const k2 = eo5(prog(t, 40.6, 0.12));
  if (k2 > 0) {
    const pop = t >= 40.85, infl = 1 + 0.28 * prog(t, 40.6, 0.25) + (pop ? hit(t, 40.85, 9) * 0.25 : 0), sz = 320 * infl * lerp(2, 1, k2);
    burst(c, 1330, 650, 290 * infl, 430 * infl, 14, '#fff', 1, pop ? 0.12 : 0, '#0a0508', 12);
    text(c, '夸张', 1344, 664, sz, { font: F.hei, color: '#0a0508' }); text(c, '夸张', 1330, 650, sz, { font: F.hei, color: '#e3203e' });
    if (pop) shards(c, t, 40.85, 1330, 650, 9, 30, ['#fff', '#e3203e', '#0a0508'], 0.9, 44);
  }
}

/** 剧本稿纸（千问照着念） */
function scriptPage(c: C2, t: number, t0: number, title: string, lines: [string, number, number][], stampTxt: string, stampT: number, cues: number[]) {
  const pk = back(prog(t, t0, 0.3), 1.2), py = lerp(-520, 560, pk);
  page(c, 1500, py, 600, 800, 0.045);
  c.save(); c.translate(1500, py); c.rotate(0.045);
  text(c, title, -250, -340, 26, { font: F.dot, weight: 400, color: '#8a5a2a', align: 'left', ls: 3 });
  rect(c, -250, -312, 500, 3, '#2b1608', 0.7);
  lines.forEach(([s, sz, ht], i) => scriptLine(c, s, -250, -240 + i * 88, sz, ht ? prog(t, ht, 0.22) : 0));
  for (let i = 0; i < 3; i++) rect(c, -250, 220 + i * 40, 420 - i * 90, 10, '#2b1608', 0.16);
  stamp(c, stampTxt, 110, 250, 60, -0.2, '#c8102e', prog(t, stampT, 0.25));
  c.restore();
  shadow(c, 1150, 935, 90);
  A(c, 'qwen', 'nod', t, 1150, 935, 4.6, { t0: lastOf(t, cues) });
  spr(c, 'prop_fan', 1238, 700, 7, { out: '#ffffff', rot: Math.sin(t * 6) * 0.15, ay: 0.5 });
}

/** V1d 41.00 剧本说： / 41.80 要等待 / 42.36 猎人来 / 42.80 剖开 / 43.36 这 / 43.58 磨难 */
export function sV1d(c: C2, t: number) {
  fill(c, '#0b0207');
  ribs(c, 620, 600, 0.3, t, 41.0);
  halo(c, 620, 720, 320, '#ffb347', 0.25);
  // 42.36 猎人来：天光里的猎人立牌
  const hl = eo(prog(t, 42.36, 0.3));
  if (hl > 0) {
    halo(c, 1000, 260, 520, '#fff3d6', 0.5 * hl);
    poly(c, [1000 - 34 * hl, 0, 1000 + 34 * hl, 0, 1000 + 170 * hl, 760, 1000 - 170 * hl, 760], '#fff3d6', 0.85 * hl);
    hunter(c, 1000, lerp(260, 650, hl), 300, '#0b0207', hl);
  }
  // 42.80 剖开：一刀白光
  const sl = prog(t, 42.8, 0.6);
  if (sl > 0 && sl < 1) { const w = 90 * eo5(sat(sl * 4)) * (1 - sl); poly(c, [1160 - w, -40, 1160 + w, -40, 160 + w * 0.2, 1130, 160 - w * 0.2, 1130], '#ffffff', 0.95); }
  const mk = eo5(prog(t, 43.58, 0.14));
  bigChar(c, '磨难', 640, 560, 300 * lerp(2, 1, mk), '#e3203e', sat(mk * 3) * 0.95, F.brush, -0.07);
  // 41.80 要等待：沙漏翻转，三声嘀嗒
  const hk = back(prog(t, 41.8, 0.3));
  if (hk > 0) {
    halo(c, 330, 760, 220, '#ffd24a', 0.3);
    spr(c, 'prop_hourglass', 330, 760, 13 * hk, { ay: 0.5, rot: (1 - eo5(prog(t, 41.8, 0.35))) * PI, out: '#ffffff' });
    [41.8, 42.08, 42.36].forEach((ct, i) => { ringPulse(c, t, ct, 330, 760, '#ffd24a', 120, 260, 5, 0.25); disc(c, 280 + i * 50, 540, 12 * back(prog(t, ct, 0.15)), '#ffd24a'); });
  }
  strings(c, [[535, 650], [712, 700]], 620, 46, Math.sin(t * 2) * 0.03, 0.75);
  shadow(c, 620, 905, 110);
  A(c, 'doubao', t >= 43.58 ? 'bow' : 'idle', t, 620, 905, 5.2, { t0: 43.58 });
  tag(c, '乖巧', 520, 660, 40, -0.16, '#ffd24a', '#2a1408'); tag(c, '和善', 722, 710, 40, 0.13, '#ffd24a', '#2a1408');
  scriptPage(c, t, 41.0, 'SCRIPT ／ 第三场 · 狼腹', [
    ['小红帽：（不许动）', 36, 0], ['—— 等 待 。', 50, 41.8], ['猎人：（登场）', 38, 42.36], ['剖开，这场磨难。', 38, 42.8], ['小红帽：谢谢您。', 36, 43.58],
  ], '照本宣科', 43.9, [41.0, 41.8, 42.36, 42.8, 43.58]);
  castTag(c, t, 41.08, 1120, 580, 'qwen', 1.2, -1);
}

/* ═════════ 主歌二 ═════════ */

/** V2a 44.80 小美人鱼 / 45.88 浮上 / 46.40 海面 / 46.92 歌声 / 47.42 多 / 47.68 璀璨 */
export function sV2a(c: C2, t: number) {
  const up = eio(prog(t, 45.88, 0.52)), sY = lerp(-420, 600, up) + Math.sin(t * 2) * 6;
  grad(c, ['#070b33', '#1b2a7c', '#4a5fc0']);
  for (let i = 0; i < 70; i++) { const y = hash(i * 7.7) * 620 + (sY - 600); if (y < sY - 20) disc(c, hash(i * 3.1) * W, y, 1 + hash(i) * 2.2, '#fff', 0.4 + 0.6 * Math.abs(Math.sin(t * (1 + hash(i) * 2) + i))); }
  halo(c, 420, sY - 380, 460, '#cfe0ff', 0.5); disc(c, 420, sY - 380, 110, '#f2f6ff');
  const g = c.createLinearGradient(0, sY, 0, sY + H); g.addColorStop(0, '#0a4f7c'); g.addColorStop(0.35, '#04294a'); g.addColorStop(1, '#010b1c');
  c.fillStyle = g; c.fillRect(0, sY, W, H * 2.5);
  for (let i = 0; i < 9; i++) rect(c, 420 - 150 + hash(i * 3) * 300 - i * 6, sY + 30 + i * 46 + Math.sin(t * 3 + i) * 5, 60 + hash(i) * 160 + i * 12, 5, '#f2f6ff', 0.35 * up);
  for (let i = 0; i < 6; i++) { const x = 200 + i * 320 + Math.sin(t * 0.6 + i) * 60; poly(c, [x, sY, x + 90, sY, x + 320, sY + 1500, x - 160, sY + 1500], '#bff3ff', 0.07); }
  rect(c, 420 - 40, sY, 80, 500, '#f2f6ff', 0.1);
  for (let i = 0; i < 44; i++) {
    const sp = (90 + hash(i * 7) * 130) * (1 + (t > 45.88 && t < 46.4 ? -6 : 0)), y = (((hash(i * 3) * H * 1.3 - t * sp) % (H * 1.3)) + H * 1.3) % (H * 1.3) - 60;
    if (y > sY + 24) bubble(c, hash(i) * W + Math.sin(t * 2 + i) * 14, y, 6 + hash(i * 5) * 16, '#bff3ff', 0.7);
  }
  const wy = t < 45.88 ? lerp(1040, 700, eo(prog(t, 44.8, 1.0))) : lerp(700, 752, up) + Math.sin(t * 2) * 6;
  halo(c, 960, wy - 230, 400, '#5ff0ff', 0.3);
  ringPulse(c, t, 44.8, 960, wy - 230, '#5ff0ff', 100, 700, 9, 0.55);
  // 46.92 歌声：声波与音符
  if (t >= 46.92) {
    for (let k = 0; k < 5; k++) { const ph = (((t - 46.92) * 1.5 - k * 0.2) % 1 + 1) % 1, r = 110 + ph * 620;
      ring(c, 960, wy - 250, r, 6 * (1 - ph) + 1, '#5ff0ff', (1 - ph) * 0.9, undefined, 0, -0.62, 0.62); ring(c, 960, wy - 250, r, 6 * (1 - ph) + 1, '#5ff0ff', (1 - ph) * 0.9, undefined, 0, PI - 0.62, PI + 0.62); }
    for (let i = 0; i < 8; i++) { const nt = t - 46.92 - i * 0.2; if (nt > 0) note(c, 960 + (i % 2 ? 1 : -1) * (220 + nt * 170), wy - 330 - nt * 110 + Math.sin(nt * 5 + i) * 24, 70, i % 3 ? '#ffffff' : '#5ff0ff', sat(1.8 - nt * 0.55), Math.sin(nt * 3) * 0.3); }
  }
  A(c, 'whale', t >= 46.92 ? 'sway' : 'idle', t, 960, wy, 5.4);
  castTag(c, t, 44.9, 1080, wy - 330, 'whale', 1.0, 1);
  c.fillStyle = rgba('#0a4f7c', 0.5 * up); c.fillRect(0, sY + 6, W, H * 2);
  rect(c, 0, sY - 3, W, 6, '#dff9ff', 0.85);
  // 46.40 海面：水花
  const sd = t - 46.4;
  if (sd > 0) {
    c.save(); c.strokeStyle = '#dff9ff';
    for (let k = 0; k < 3; k++) { const p = sat((sd - k * 0.12) / 0.9); if (p > 0 && p < 1) { c.globalAlpha = 1 - p; c.lineWidth = 6 * (1 - p) + 1; c.beginPath(); c.ellipse(960, sY, 160 + p * 700, 26 + p * 90, 0, 0, TAU); c.stroke(); } }
    c.restore();
    for (let i = 0; i < 26; i++) { const an = -PI / 2 + (hash(i) - 0.5) * 2.2, v = 500 + hash(i * 3) * 600, x = 960 + Math.cos(an) * v * sd, y = sY + Math.sin(an) * v * sd + 900 * sd * sd; if (y < sY) disc(c, x, y, 5 + hash(i * 5) * 7, '#dff9ff', 0.9); }
  }
  // 47.42 多 / 47.68 璀璨：满天星芒
  for (let i = 0; i < 34; i++) {
    const gt = t - (i < 6 ? 47.42 : 47.68) - hash(i * 9) * 0.45; if (gt <= 0) continue;
    glint(c, hash(i * 3.3) * W, hash(i * 7.1) * (sY + 160), (26 + hash(i) * 80) * Math.sin(Math.min(1, gt * 2.2) * PI * 0.5) * (0.6 + 0.4 * Math.sin(t * 9 + i)), i % 4 ? '#ffffff' : '#5ff0ff', sat(1.6 - gt * 0.8), t * 0.6 + i);
  }
}

/** V2b 48.92 女巫的 / 49.48 交易 / 49.82 是 / 50.02 割让 / 50.50 歌喉的 / 51.40 谈判 */
export function sV2b(c: C2, t: number) {
  grad(c, ['#0d0422', '#260c46', '#070213']);
  for (let i = 0; i < 13; i++) { const x = i * 160 + hash(i) * 60, w = 50 + hash(i * 3) * 70, h = 70 + hash(i * 5) * 190; poly(c, [x - w, -10, x + w, -10, x, h], '#06020f'); }
  halo(c, 1300, 900, 620, '#6dff9a', 0.22 + 0.06 * Math.sin(t * 3)); halo(c, 520, 700, 420, '#5ff0ff', 0.16);
  rect(c, 1580, 380, 300, 9, '#3a2014'); rect(c, 1580, 560, 300, 9, '#3a2014');
  for (let i = 0; i < 6; i++) { const bx = 1630 + (i % 3) * 96, by = i < 3 ? 320 : 500, col = ['#ff9ad5', '#6dff9a', '#ffd24a', '#5ff0ff', '#c59bff', '#ff6a5a'][i]; halo(c, bx, by, 70, col, 0.5); bottle(c, bx, by, 66, '#e9e4ff', 0.85, 3); }
  rect(c, -50, 905, W + 100, 300, '#05020c'); rect(c, -50, 905, W + 100, 4, '#9b5cff', 0.4);
  // 49.48 交易：契约落下
  const ck = back(prog(t, 49.48, 0.3), 1.2);
  if (ck > 0) {
    const cy = lerp(-420, 590, ck); page(c, 950, cy, 430, 570, -0.04);
    c.save(); c.translate(950, cy); c.rotate(-0.04);
    text(c, '契  约', 0, -212, 60, { font: F.serif, color: '#2b1608' }); rect(c, -160, -168, 320, 3, '#2b1608');
    scriptLine(c, '甲方：小美人鱼', -170, -112, 30); scriptLine(c, '割让：歌喉 ×1', -170, -48, 38, prog(t, 50.02, 0.25));
    scriptLine(c, '换取：双腿 ×1', -170, 14, 30); scriptLine(c, '附则：不得出声', -170, 74, 32, prog(t, 50.5, 0.25));
    rect(c, -170, 190, 190, 2, '#2b1608'); text(c, '签字', -170, 166, 20, { font: F.serif, color: '#2b1608', align: 'left', a: 0.7 });
    stamp(c, '成交', 90, 178, 66, -0.2, '#c8102e', prog(t, 51.4, 0.25));
    c.restore();
  }
  shadow(c, 1440, 905, 120);
  A(c, 'zai', t >= 49.48 ? 'nod' : 'idle', t, 1440, 905, 5.2, { flip: true, wear: 'witch', t0: lastOf(t, [49.48, 50.02, 51.4]) });
  ringPulse(c, t, 48.92, 1440, 680, '#c59bff', 100, 640, 8, 0.5);
  castTag(c, t, 48.98, 1500, 440, 'zai', 1.3, 1);
  const ak = back(prog(t, 49.48, 0.25));
  if (ak > 0) spr(c, 'prop_abacus', 1700, 690 + Math.sin(t * 40) * 4 * hit(t, 49.48, 4), 10 * ak, { ay: 0.5, out: '#ffffff', rot: -0.1 });
  shadow(c, 520, 905, 120);
  A(c, 'whale', t >= 51.4 ? 'sad' : 'idle', t, 520, 905, 5.2, { t0: 51.4 });
  // 50.02 割让：剪切线
  const cut = eo(prog(t, 50.02, 0.3));
  if (cut > 0 && t < 51.5) {
    c.save(); c.strokeStyle = '#ff3355'; c.lineWidth = 5; c.setLineDash([18, 12]); c.beginPath(); c.moveTo(300, 628); c.lineTo(300 + 440 * cut, 628); c.stroke(); c.restore();
    poly(c, [300 + 440 * cut, 628, 340 + 440 * cut, 604, 340 + 440 * cut, 652], '#ff3355');
  }
  // 50.50 歌喉的：声音光球被装进瓶子
  bottle(c, 1230, 720, 150, '#e9e4ff', eo(prog(t, 50.3, 0.3)), 5);
  if (t >= 50.02) {
    const m = eio(prog(t, 50.5, 0.8)), ox = lerp(570, 1230, m), oy = lerp(610, 742, m) - Math.sin(m * PI) * 230, ok = back(prog(t, 50.02, 0.25));
    for (let i = 1; i < 6; i++) { const m2 = eio(sat((t - 50.5 - i * 0.04) / 0.8)); if (m > 0 && m < 1) disc(c, lerp(570, 1230, m2), lerp(610, 742, m2) - Math.sin(m2 * PI) * 230, 22 - i * 3, '#5ff0ff', 0.4 - i * 0.06); }
    halo(c, ox, oy, 150, '#5ff0ff', m >= 1 ? 0.55 : 0.95); disc(c, ox, oy, 32 * ok, '#eaffff'); note(c, ox + 5, oy, 36 * ok, '#0d6a9a');
  }
  // 51.40 谈判：声波被压成一条直线
  const flat = eo(prog(t, 51.4, 0.3)), amp = 30 * (1 - flat) * (t >= 50.5 ? 1 - 0.5 * eio(prog(t, 50.5, 0.8)) : 1);
  c.save(); c.strokeStyle = '#5ff0ff'; c.lineWidth = 4; c.beginPath();
  for (let x = 300; x <= 760; x += 6) { const y = 990 + Math.sin(x * 0.09 + t * 16) * amp * Math.sin((x - 300) / 460 * PI); x === 300 ? c.moveTo(x, y) : c.lineTo(x, y); }
  c.stroke(); c.restore();
  text(c, flat > 0.5 ? 'VOICE ／ MUTED' : 'VOICE', 300, 1030, 18, { font: F.dot, weight: 400, color: flat > 0.5 ? '#ff3355' : '#5ff0ff', align: 'left', ls: 3 });
}

/** V2c 52.96 刀尖上 / 54.00 跳舞 / 54.86 等待 / 55.12 王子的 / 55.86 青睐 */
export function sV2c(c: C2, t: number) {
  grad(c, ['#0b0714', '#1d1134', '#0a0612']);
  const sp = eo(prog(t, 54.0, 0.2));
  poly(c, [650, -20, 770, -20, 1100, 940, 500, 940], '#ffffff', 0.05 + 0.09 * sp); halo(c, 800, 700, 460, '#c59bff', 0.2 + 0.2 * sp);
  // 54.86 等待 / 55.12 王子的：高处的纸板王子
  const bk = eo(prog(t, 54.86, 0.3)), lit = eo(prog(t, 55.12, 0.15)) * (1 - 0.8 * eo(prog(t, 56.08, 0.15)));
  if (bk > 0) {
    halo(c, 1540, 440, 420, '#ffd24a', 0.55 * lit);
    c.save(); c.globalAlpha = bk; c.fillStyle = rgba('#ffe9a8', 0.15 + 0.75 * lit); c.beginPath(); c.moveTo(1400, 640); c.lineTo(1400, 400); c.arc(1540, 400, 140, PI, 0); c.lineTo(1680, 640); c.closePath(); c.fill();
    c.strokeStyle = '#3a2a54'; c.lineWidth = 16; c.stroke(); c.restore();
    prince(c, 1540, 632, 290, 0, bk);
    rect(c, 1350, 632, 380, 18, '#3a2a54', bk); for (let i = 0; i < 9; i++) rect(c, 1366 + i * 43, 650, 12, 70, '#3a2a54', bk);
    poly(c, [1350, 720, 1730, 720, 1690, 780, 1390, 780], '#2a1c40', bk);
    tag(c, '王子（立牌）', 1560, 228, 34, -0.04, '#ffffff', '#111111', eo5(prog(t, 55.12, 0.15)));
  }
  // 55.86 青睐：递出去的心，没有被接住
  const hk = prog(t, 55.86, 0.24);
  if (hk > 0) { const u = eo(sat(hk)), fall = Math.max(0, t - 56.1), hx = lerp(920, 1330, u), hy = lerp(560, 500, u) + fall * fall * 1400; heart(c, hx, hy, 60, '#ff3355', 1); if (fall > 0) line(c, hx - 8, hy - 26, hx + 10, hy + 30, 5, '#0b0714'); }
  // 刀尖
  for (let i = 0; i < 28; i++) {
    const x = i * 70 - 10, h = (170 + hash(i) * 60) * back(prog(t, 52.96 + i * 0.012, 0.3));
    poly(c, [x, H, x + 35, H - h, x + 70, H], '#7f8aa3'); poly(c, [x, H, x + 35, H - h, x + 35, H], '#e6ecf7');
    glint(c, x + 35, H - h, 34 * Math.exp(-(((beatAt(t) + i * 0.37) % 1 + 1) % 1) * 5), '#ffffff', 1);
  }
  const dance = t >= 54.0 && t < 54.86, hop = Math.abs(Math.sin((t - 52.96) * PI / BEAT)) * (t < 54.86 ? 46 : 0);
  if (dance) { ring(c, 800, 660, 270, 4, '#ff9ad5', 0.8, [70, 46], t * 4); ring(c, 800, 660, 320, 2, '#ffffff', 0.45, [24, 60], -t * 3); }
  A(c, 'whale', t < 54.0 ? 'shiver' : dance ? 'spin' : 'idle', t, 800, 905 - hop, 5.2);
  if (t < 54.86) { const p = pulse(t, 6), n = Math.floor(beatAt(t)); burst(c, 800 + (n % 2 ? 70 : -70), 925, 12, 70 * p, 6, '#ff3355', p); }
  ringPulse(c, t, 54.0, 800, 660, '#ff9ad5', 100, 700, 8, 0.5);
}

/** V2x 56.40 多么 / 56.96 荒诞 —— 猫对镜头吐槽（波普插页） */
export function sV2x(c: C2, t: number) {
  fill(c, '#ff3d8b');
  halftone(c, 34, '#5ff0ff', (x, y) => sat(1.1 - Math.hypot(x - 380, y - 950) / 1300) * 0.95);
  poly(c, [0, 0, W, 0, W, 250, 0, 440], '#0a0508');
  stripes(c, 960, 352, 2400, 30, -0.099, 60, '#ffd24a', -t * 200);
  A(c, 'gemini', 'tilt', t, 1430, 1110, 9.6, { t0: 56.4, out: '#0a0508' });
  const qk = back(prog(t, 56.5, 0.2)); if (qk > 0) spr(c, 'fx_question', 1700, 380, 13 * qk, { ay: 0.5, out: '#0a0508' });
  const k1 = eo5(prog(t, 56.4, 0.12));
  text(c, '多么', 440, 190, 190 * lerp(2.2, 1, k1), { font: F.hei, color: '#ffffff', rot: -0.09, a: sat(k1 * 4) });
  const k2 = eo5(prog(t, 56.96, 0.12));
  if (k2 > 0) {
    const sz = 330 * lerp(2, 1, k2), flip = PI * back(prog(t, 57.12, 0.2), 1.2);
    for (const [ch, x, r] of [['荒', 400, 0], ['诞', 760, flip]] as const) {
      text(c, ch, x + 14, 744, sz, { font: F.hei, color: '#0a0508', rot: r }); text(c, ch, x, 730, sz, { font: F.hei, color: '#5ff0ff', rot: r, stroke: '#0a0508', sw: 14 });
    }
  }
}

/** V2d 57.42 剧本说： / 58.14 泡沫的 / 58.64 升华 / 58.88 是 / 59.16 真爱的 / 59.90 模样 */
export function sV2d(c: C2, t: number) {
  grad(c, ['#020c1c', '#062844', '#0a4266']);
  rect(c, 0, 705, 1200, 2, '#bff3ff', 0.4);
  const up = eo(prog(t, 58.64, 0.3));
  halo(c, 620, 300, 520, '#bff3ff', 0.22 * up); poly(c, [520, -20, 720, -20, 840, 930, 400, 930], '#bff3ff', 0.08 * up);
  const WY = 905, WH = 90 * 5.2, dis = prog(t, 58.14, 1.25);
  shadow(c, 620, WY, 110, 0.4 * (1 - dis));
  if (dis < 1) { c.save(); c.beginPath(); c.rect(0, 0, W, WY - WH * dis * 1.03); c.clip(); A(c, 'whale', t < 58.14 ? 'idle' : 'sad', t, 620, WY, 5.2, { t0: 58.14 }); c.restore(); }
  if (t >= 58.14) {
    const N = 64;
    for (let i = 0; i < N; i++) {
      const dt = t - (58.14 + hash(i) * 1.25); if (dt < 0) continue;
      const u = i / N * TAU, th = eo(prog(t, 59.16 + hash(i * 3) * 0.35, 0.45));
      const fx = 620 + (hash(i * 5) - 0.5) * 320 + Math.sin(dt * 3 + i) * 30, fy = Math.max(-80, WY - WH * hash(i) - dt * (130 + hash(i * 7) * 170) * (1 + up));
      const hx = 620 + 16 * Math.sin(u) ** 3 * 15.5, hy = 450 - (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) * 15.5;
      const x = lerp(fx, hx, th), y = lerp(fy, hy, th), pop = t - (59.9 + hash(i * 11) * 0.3), r = 9 + hash(i * 13) * 16;
      if (pop > 0) ring(c, x, y, r + pop * 150, 2.5, '#dff9ff', 1 - pop * 3.2); else bubble(c, x, y, r, '#dff9ff', 0.95);
    }
    text(c, '真 爱', 620, 440, 84, { font: F.serif, color: '#ffd9ec', a: eo(prog(t, 59.3, 0.3)) * (1 - prog(t, 59.9, 0.1)), glow: '#ff9ad5', gb: 30 });
    text(c, '（ 什 么 也 没 剩 下 ）', 620, 450, 34, { font: F.serif, color: '#dff9ff', a: eo(prog(t, 60.1, 0.3)) * 0.85, ls: 4 });
  }
  scriptPage(c, t, 57.42, 'SCRIPT ／ 第七场 · 海面', [
    ['小美人鱼：（沉默）', 36, 0], ['—— 化 为 泡 沫 。', 46, 58.14], ['（升华。）', 38, 58.64], ['旁白：这，就是真爱。', 36, 59.16], ['（全剧终）', 36, 59.9],
  ], '真爱 认证', 59.9, [57.42, 58.14, 58.64, 59.16, 59.9]);
}
