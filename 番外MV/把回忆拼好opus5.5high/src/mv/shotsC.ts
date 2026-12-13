// 第三幕（第 37–53 句）：独自收集 · 哭泣 · 吹散 · 回不去 · 感谢 · 风景 · 天各一方 · 把回忆交给你 · 终章副歌
import { lerp, prog, sm, outBack, bump, hash, mix, clamp, THREE } from './kit';
import { type Shot, type Launch, fw, seaTiles, stars, hopY, PAL } from './helpers';
import type { Ctx } from './engine';

const rgb = (h: number): [number, number, number] => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const meadow = (c: Ctx, a: number, b: number) => { c.ground = true; c.field.update((x, z, o) => { o.c.setHex(((x + z) & 1) ? a : b); }); };
const RANK = [...Array(24).keys()].sort((a, b) => hash(a * 3.7) - hash(b * 3.7));
const rankOf = (i: number) => RANK.indexOf(i);
type V3 = [number, number, number];
/** 回忆拼图的第 i 块：e=0 散落地面，e=1 回到拼图里；blow=被风吹走 */
function bp(c: Ctx, base: V3, i: number, e: number, blow = 0, spin = 0) {
  const grp = c.prop('board'); const p = (grp.userData.pieces as THREE.Group[])[i]; const home = p.userData.home as THREE.Vector3;
  const s0 = grp.scale.x || 1; const sx = (-6.5 + 13 * hash(i * 2.3) - base[0]) / s0, sy = (0.08 - base[1]) / s0, sz = (-3.2 + 3.4 * hash(i * 3.1) - base[2]) / s0; const k = sm(e);
  p.position.set(lerp(sx, home.x, k) + blow * (7 + hash(i) * 7), lerp(sy, home.y, k) + (e > 0 && e < 1 ? Math.sin(Math.PI * e) * 2.4 : 0) + blow * hash(i + 3) * 4, lerp(sz, home.z, k) + blow * (hash(i + 5) - 0.5) * 8);
  p.rotation.set(spin * hash(i) - (1 - k) * Math.PI / 2, spin * 2, (1 - k) * hash(i + 4) * 3 + spin);
}
const putBoard = (c: Ctx, b: V3, s = 1) => { c.put('board', b[0], b[1], b[2], s); };
const split = (c: Ctx, gap: number, a = 0x9fc08a, b = 0x8fb27c) => { c.ground = true; c.field.update((x, z, o) => { if (Math.abs(x) < 0.5 && gap > 0.2) o.vis = false; o.dx = (x < 0 ? -1 : 1) * gap; o.c.setHex(((x + z) & 1) ? a : b); o.y = -0.05 * Math.abs(Math.sin(x * 3 + z)); }); };
const BB: V3 = [2.2, 3.2, -3.5];
const sparkle = (c: Ctx, pts: V3[]) => c.glow2.run(pts.length, (k, o) => { const s = pts[k]; o.x = s[0]; o.y = s[1]; o.z = s[2]; o.r = 1; o.g = 0.9; o.b = 0.6; o.a = 0.9; o.s = 1.2; });
function ringV(c: Ctx, cx: number, cy: number, cz: number, r: number, a: number) {
  c.glow2.run(a > 0 ? 36 : 0, (i, o) => { const t = i / 36 * 6.283; o.x = cx + Math.cos(t) * r; o.y = cy + Math.sin(t) * r; o.z = cz; o.r = 1; o.g = 0.9; o.b = 0.5; o.a = a; o.s = 0.4; });
}

export const SHOTS_C: Shot[] = [
  /* 37「独自收集两个人之间的回忆」：夜里她一个人捡拼图；每唱一个字飞回一块，「回忆」两个金字亮在拼图上方 */
  { li: 36, t0: 0, t1: 0, name: '收集回忆', sky: [0x070b24, 0x1b2a66, 0x2a3a85], fog: [20, 60],
    run: (lt, _d, c) => {
      meadow(c, 0x151b3c, 0x1a2146); c.light(0x9fb0ff, 0x2a3260, 0.9, 0xbfd0ff, 1.1); stars(c, lt, 130);
      putBoard(c, BB); const sp: V3[] = [];
      for (let i = 0; i < 24; i++) { const r = rankOf(i); let e = 0; if (r < 12) { const ts = c.at(36, r) - 0.55; e = prog(lt, ts, ts + 0.6); if (e >= 1 && lt < ts + 0.95) sp.push([BB[0] + (i % 6) - 2.5, BB[1] + 1.5 - Math.floor(i / 6), BB[2] + 0.3]); } bp(c, BB, i, e); }
      sparkle(c, sp);
      const w = c.A.whale.at(-2.5, hopY(lt, 2.4, 0.25), 1.5); w.anim(lt < c.at(36, 4) ? 'idle' : 'hop', lt, 9); w.tint.setRGB(0.9, 0.95, 1);
      c.pop('回忆', BB[0], BB[1] + 2.6, BB[2], c.at(36, 10), 1e9, { s: 0.9 });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(lerp(-3, 3, u), 2.4, lerp(9.5, 8.5, u), 0.8, 2.6, -1, 40); } },

  /* 38「即使每当到这时候我都会哭泣」：特写；头上一小片雨云只罩着她，「哭泣」眼泪一颗颗掉，脚下一圈圈涟漪 */
  { li: 37, t0: 0, t1: 0, name: '哭泣', sky: [0x10162f, 0x252b52], fog: [14, 40],
    run: (lt, _d, c) => {
      const T = lt + 129; meadow(c, 0x151b3c, 0x1a2146); c.light(0x8090d0, 0x20284a, 0.8, 0x90a4ff, 0.8);
      const BC: V3 = [3.2, 3.4, -8]; putBoard(c, BC); for (let i = 0; i < 24; i++) bp(c, BC, i, rankOf(i) < 12 ? 1 : 0);
      const tCry = c.at(37, 11); const w = c.A.whale.at(0, 0, 0); w.anim('sad', lt, lt > tCry ? 6 : 4); w.tint.setRGB(0.85, 0.9, 1);
      c.put('pk0', 0, 2.9, 0, 0.8); c.rain.run(T, 0, 0, 1.0, 2.9, 8, 0.5, 40);
      const tears = lt > c.at(37, 5) ? (lt > tCry ? 14 : 6) : 0;
      c.hard.run(tears, (i, o) => { const a = (lt * (lt > tCry ? 1.6 : 1.0) + hash(i)) % 1; o.x = (i % 2 ? 0.2 : -0.2) + (hash(i + 1) - 0.5) * 0.05; o.y = 1.05 - a * a * 1.05; o.z = 0.45; o.r = 0.7; o.g = 0.88; o.b = 1; o.a = a < 0.98 ? 0.95 : 0; o.s = 0.1; });
      const rr = (lt * 0.9) % 1; c.glow2.run(24, (i, o) => { const t = i / 24 * 6.28; o.x = Math.cos(t) * rr * 1.7; o.z = Math.sin(t) * rr * 1.2; o.y = 0.05; o.r = 0.7; o.g = 0.85; o.b = 1; o.a = (1 - rr) * 0.6; o.s = 0.2; });
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [0.5, 1.2, 4.8, 0, 0.95, 0, 32]], [c.at(37, 11), [0.3, 1.1, 3.4, 0, 0.95, 0, 30]], [d, [0.2, 1.05, 3.0, 0, 0.95, 0, 30]]]) },

  /* 39「为何一切 · 变得如此」：「为何」一阵风，「一切」刚拼好的拼图被吹散；「变得如此」她顶着风站不稳 */
  { li: 38, t0: 0, t1: 0, name: '被吹散', sky: [0x1b2142, 0x4a4f7a], fog: [14, 45],
    run: (lt, _d, c) => {
      meadow(c, 0x1d2448, 0x232b55); c.light(0x8aa0d8, 0x2a3260, 0.9, 0xa0b4ff, 1.0);
      const B: V3 = [1.5, 2.8, -2.5]; putBoard(c, B); const tWhy = c.at(38, 0), tAll = c.at(38, 2);
      for (let i = 0; i < 24; i++) { const r = rankOf(i); if (r < 12) { const ts = tAll - 0.1 + r * 0.12; const b = prog(lt, ts, ts + 1.4); bp(c, B, i, 1, b * b, b * 3); } else bp(c, B, i, 0); }
      const wind = sm(prog(lt, tWhy, tWhy + 0.4));
      const w = c.A.whale.at(-1.2 - 0.2 * wind, 0, 0.8); w.rot = -0.22 * wind + 0.05 * Math.sin(lt * 9) * wind; w.anim(lt < tAll ? 'surprise' : 'shake', lt, 9); w.tint.setRGB(0.85, 0.9, 1);
      c.hard.run(Math.round(130 * wind), (i, o) => { o.x = -11 + ((hash(i) * 24 + lt * 16) % 24); o.y = 0.3 + hash(i + 1) * 5; o.z = (hash(i + 2) - 0.5) * 8; o.r = 0.75; o.g = 0.82; o.b = 1; o.a = 0.5; o.s = 0.09; });
      const g = c.pop('为何', 2.2, 3.4, -0.4, tWhy, 1e9, { face: true, s: 0.8 }); if (g) g.position.x += (lt - tWhy) * 1.2;
    },
    cam: (lt, _d, cm) => { cm.set(Math.sin(lt) * 0.4, 0.8, 5.6, 1.4, 1.8, 0, 48, 0.12); cm.shake = 0.9; } },

  /* 40「无法回到过去」：滑动变焦；吹散的拼图倒着飞回去一半又停住，你的淡影越走越远；钟往回拨 */
  { li: 40, t0: 0, t1: 0, name: '回不去', sky: [0xb89f84, 0xe8d7bf], fog: [14, 50],
    run: (lt, d, c) => {
      const T = lt + 136; meadow(c, 0xcdbb98, 0xbfae8c); c.light(0xf0dfc0, 0x9a8a6a, 1.1, 0xffe2b0, 1.7);
      const B: V3 = [1.5, 2.8, -2.5]; putBoard(c, B); const tBack = c.at(40, 3), tPast = c.at(40, 5);
      for (let i = 0; i < 24; i++) { const r = rankOf(i); if (r < 12) { const b = 1 - 0.55 * prog(lt, tBack - 1 + r * 0.06, tPast); bp(c, B, i, 1, b * b, (1 - b) * 3 + 1); } else bp(c, B, i, 0); }
      const w = c.A.whale.at(-1.2, 0, 0.6); w.anim(lt < tBack ? 'sad' : 'point', lt, 6); w.tint.setRGB(0.95, 0.9, 0.85); w.sat.value = 0.6;
      const k = lt / d; const g = c.A.claude.at(lerp(0.5, 6.5, k), 0, lerp(-1, -9, k)); g.op = 0.5 * (1 - prog(lt, tPast, d)); g.sat.value = 0.4; g.tint.setRGB(1, 0.95, 0.85); g.anim('idle', lt, 4); g.s = 0.95; if (g.op < 0.01) g.vis = false;
      (c.put('clockN', -3.8, 4.3, -3, 1.7, 0.3).userData.set as (a: number, b: number) => void)(-T * 0.5, -T * 6);
      c.pop('过去', 4.5, 1.6, -6, tPast, 1e9, { face: true, s: 0.85 });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); const dist = lerp(11.5, 5.6, u); cm.set(0, 1.8, dist, 0.5, 1.4, 0, 2 * Math.atan(3.9 / dist) * 180 / Math.PI); } },

  /* 41「但我仍愿意感谢你给过我爱情」：「感谢」她鞠躬，颜色从她脚下荡开；拼图一块接一块拼满，远处的你回了一个礼 */
  { li: 41, t0: 0, t1: 0, name: '感谢', sky: [0xffd29d, 0xfff1e0], fog: [24, 70],
    run: (lt, _d, c) => {
      const tThx = c.at(41, 5), tLove = c.at(41, 12); const R = Math.max(0, (lt - tThx + 0.3) * 5.5); const cg = new THREE.Color(0xb7b0a0), cg2 = new THREE.Color(0xa8a090), m1 = new THREE.Color(0xc9f0b0), m2 = new THREE.Color(0xb5e59c);
      c.ground = true; c.field.update((x, z, o) => { const dd = Math.hypot(x + 1.8, z - 1); const k = sm((R - dd) / 1.6); const odd = (x + z) & 1; o.c.copy(odd ? cg : cg2).lerp(odd ? m1 : m2, k); o.y = R > 0 ? 0.3 * Math.exp(-Math.pow((dd - R) / 0.9, 2)) : 0; });
      c.light(0xfff0e0, 0xd8c8a8, 1.3, 0xffe2b0, 2.1); const B: V3 = [2.4, 3.0, -3.5]; putBoard(c, B);
      const sp: V3[] = [];
      for (let i = 0; i < 24; i++) { const r = rankOf(i); const ts = tThx - 0.3 + r * 0.11; const e = prog(lt, ts, ts + 0.6); bp(c, B, i, e); if (e >= 1 && lt < ts + 0.9) sp.push([B[0] + (i % 6) - 2.5, B[1] + 1.5 - Math.floor(i / 6), B[2] + 0.3]); }
      sparkle(c, sp);
      const w = c.A.whale.at(-1.8, 0, 1.0); w.sat.value = clamp(0.4 + R / 3);
      if (lt < tThx) w.anim('nod', lt, 6); else if (lt < tLove) w.playSpan('bow', (lt - tThx) / (tLove - tThx)); else w.anim('wave', lt, 8);
      const g = c.A.claude.at(6, 0, -7); g.op = lerp(0.25, 0.7, sm(prog(lt, tThx, tLove))); g.s = 1.1; if (lt > tLove) g.playSpan('curtsy', (lt - tLove) / 0.8); else g.anim('idle', lt, 5);
      c.hard.run(70, (i, o) => { o.x = (hash(i) - 0.5) * 14; o.z = (hash(i + 1) - 0.5) * 10; o.y = ((lt * 0.8 + hash(i + 2) * 5) % 5); o.r = 1; o.g = 0.82; o.b = 0.9; o.a = 0.9 * sm(R / 6); o.s = 0.14; });
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [-3, 0.8, 7, -0.5, 1.2, 0, 40]], [c.at(41, 12), [-0.6, 2.4, 9.4, 0.8, 2.4, 0, 40]], [d, [0.5, 3.4, 10.5, 1.5, 3.0, 0, 40]]]) },

  /* 42「每一场风景都是我们爱的证明」：她跳过一座座回忆小岛（木筏、雨云、烟花夜、梦泡泡）；「证明」金字落在最后一座 */
  { li: 42, t0: 0, t1: 0, name: '风景', sky: [0x8fd3ff, 0xffe8f0], fog: [30, 90],
    run: (lt, _d, c) => {
      c.ground = true; c.field.update((_x, _z, o) => { o.vis = false; }); c.light(0xeaf6ff, 0xd8c8e0, 1.3, 0xfff0d6, 2.1);
      const xs = [-9, -3, 3, 9]; xs.forEach((x, k) => c.put('isl' + k, x, 0.25 * Math.sin(lt * 1.4 + k), 0, 1.4, lt * 0.15));
      for (let k = 0; k < 6; k++) c.put('pw' + k, -12 + k * 5 + Math.sin(lt + k) * 0.5, -3.5, -3 - (k % 2) * 2, 2.2);
      const stops = [c.at(42, 0), c.at(42, 3), c.at(42, 6), c.at(42, 10)];
      let x = xs[0], y = 0, act = 'idle';
      for (let k = 0; k < 3; k++) { if (lt >= stops[k] && lt < stops[k + 1]) { const u = prog(lt, stops[k + 1] - 0.7, stops[k + 1]); x = lerp(xs[k], xs[k + 1], sm(u)); y = Math.sin(u * Math.PI) * 2.2; act = u > 0 ? 'hop' : 'wave'; } }
      if (lt >= stops[3]) { x = xs[3]; act = 'nod'; } if (lt < stops[0]) x = xs[0];
      const w = c.A.whale.at(x, 0.25 + y, 0); w.anim(act, lt, 8);
      c.pop('证明', xs[3], 3.4, 0, c.at(42, 11), 1e9, { face: true, s: 0.8 });
      c.glow2.run(40, (i, o) => { o.x = (hash(i) - 0.5) * 26; o.y = hash(i + 1) * 6 - 1; o.z = (hash(i + 2) - 0.5) * 6 - 1; o.r = 1; o.g = 0.9; o.b = 1; o.a = 0.4 + 0.4 * Math.sin(lt * 2 + i); o.s = 0.3; });
    },
    cam: (lt, _d, cm, c) => { const stops = [c.at(42, 0), c.at(42, 3), c.at(42, 6), c.at(42, 10)]; const xs = [-9, -3, 3, 9]; let x = xs[0]; for (let k = 0; k < 3; k++) if (lt >= stops[k + 1] - 0.7) x = lerp(xs[k], xs[k + 1], sm(prog(lt, stops[k + 1] - 0.7, stops[k + 1]))); cm.set(x * 0.9, 4.2, 10.5, x, 0.6, 0, 40); } },

  /* 43「就算如今天各一方」：「天各一方」大地裂开，两半各自漂远，中间的拼图桥一块块掉下去 */
  { li: 43, t0: 0, t1: 0, name: '天各一方', sky: [0x4a3f6b, 0xe58f7b], fog: [30, 90],
    run: (lt, d, c) => {
      const tSplit = c.at(43, 4); const gap = 4.5 * sm(prog(lt, tSplit - 0.2, d + 0.3)); split(c, gap, 0x9aab8a, 0x8a9c7c); c.light(0xffc9b0, 0x6a5a8a, 1.1, 0xffb38a, 2.0);
      const w = c.A.whale.at(-3 - gap, 0, 0.5); w.anim(lt < tSplit ? 'idle' : 'wave', lt, 7); const cl = c.A.claude.at(3 + gap, 0, 0.5); cl.anim(lt < tSplit ? 'idle' : 'nod', lt, 6); cl.flip = true;
      for (let i = 0; i < 8; i++) { const f = (i + 0.5) / 8; const x = lerp(w.x + 0.9, cl.x - 0.9, f); const brk = clamp((gap - 0.6 - Math.abs(i - 3.5) * -0.3 - (3.5 - Math.abs(i - 3.5)) * 0.0) / 2 - (Math.abs(i - 3.5) * 0.2)); c.put('pc' + i, x, 1.1 + Math.sin(f * 3.14) * -0.3 - brk * brk * 7, 0.5, 0.32 * (1 - 0.3 * brk), lt + i); }
      c.pop('天各一方', 0, 3.6, -1, tSplit, 1e9, { face: true, s: 0.85 });
      c.glow2.run(30, (i, o) => { o.x = (hash(i) - 0.5) * 20; o.y = 0.5 + hash(i + 1) * 5; o.z = (hash(i + 2) - 0.5) * 6; o.r = 1; o.g = 0.7; o.b = 0.6; o.a = 0.5; o.s = 0.2; });
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [0, 2.4, 9, 0, 1, 0, 40]], [c.at(43, 4), [0, 3.4, 11, 0, 1, 0, 40]], [d, [0, 10, 19, 0, 0, 0, 40]]]) },

  /* 44「祝你余生动听啊」：她把拼好的回忆抛过裂缝，「余生动听」时落到你手里；你和朋友们在那一边接住 */
  { li: 44, t0: 0, t1: 0, name: '把回忆交给你', sky: [0x6a5f9a, 0xffc29a], fog: [30, 90],
    run: (lt, _d, c) => {
      split(c, 4.5, 0x9aab8a, 0x8a9c7c); c.light(0xffd0b0, 0x7a6a9a, 1.2, 0xffbe90, 2.0);
      const tWish = c.at(44, 0), tLand = c.at(44, 4);
      const w = c.A.whale.at(-7.5, 0, 0.5); w.anim(lt < tWish + 0.3 ? 'idle' : lt < tLand ? 'wave' : 'nod', lt, 7);
      const cl = c.A.claude.at(7.5, 0, 0.5); cl.flip = true; if (lt < tLand - 0.2) cl.anim('idle', lt, 5); else if (lt < tLand + 0.5) cl.playSpan('curtsy', (lt - tLand + 0.2) / 0.7); else cl.anim('nod', lt, 7);
      const g = c.A.gpt.at(-10.2, 0, -0.6); g.anim('nod', lt, 6); g.s = 0.9;
      const fr: [typeof c.A.kimi, number, string][] = [[c.A.kimi, 4.8, 'hop'], [c.A.qwen, 10.0, 'sway'], [c.A.doubao, 6.0, 'hop'], [c.A.zai, 9.2, 'nod']];
      fr.forEach(([a, x, act], i) => { a.at(x, act === 'hop' ? hopY(lt + i * 0.3, 1.8, 0.3) : 0, -1 + (i % 2) * 1.3); a.anim(act, lt + i * 0.3, 8); a.flip = true; });
      const pth = (u: number): V3 => [lerp(-6.5, 6.2, u), 2.2 + Math.sin(u * Math.PI) * 2.2, 0.8];
      const u = sm(prog(lt, tWish, tLand)); const p = pth(u); putBoard(c, p, 0.4); for (let i = 0; i < 24; i++) bp(c, p, i, 1);
      for (let k = 0; k < 8; k++) { const uu = u - 0.03 * (k + 1); if (uu > 0 && uu < 1) { const q = pth(uu); c.put('hr' + k, q[0], q[1] - 0.8 + Math.sin(lt * 5 + k) * 0.1, q[2], 0.3 * (1 - k / 9), lt + k); } }
      c.glow2.run(24, (i, o) => { const uu = u - 0.012 * i; const q = pth(Math.max(0, uu)); o.x = q[0] + (hash(i) - 0.5) * 0.6; o.y = q[1] + (hash(i + 1) - 0.5) * 0.6; o.z = q[2]; o.r = 1; o.g = 0.85; o.b = 0.6; o.a = uu > 0 && u < 1 ? 1 - i / 24 : 0; o.s = 0.35; });
      c.pop('余生动听', 6.6, 3.6, 0.6, tLand, 1e9, { face: true, s: 0.8 });
    },
    cam: (lt, d, cm, c) => { const u = sm(prog(lt, c.at(44, 0), c.at(44, 4) + 0.3)); const x = lerp(-6, 6, u); cm.set(x * 0.85, lerp(2.5, 2.9, u), 13, x * 0.9, 2.0, 0, 40); void d; } },

  /* 45 终章「你对我说的情话」：拼好的回忆挂起来，大家围过来看；你说过的话一张张贴在上面 */
  { li: 45, t0: 0, t1: 0, name: '围观', sky: [0xffc9a9, 0xfff0d4], fog: [24, 70],
    run: (lt, _d, c) => {
      meadow(c, 0xcff3b8, 0xbbe8a4); c.light(0xfff2e0, 0xd8c8a8, 1.35, 0xffe2b0, 2.3);
      const cl = c.A.claude.at(1.5, 0, 0.2); cl.s = 1.15; if (lt < 0.8) cl.playSpan('surprise', lt / 0.8); else cl.anim('nod', lt, 7);
      const bpos: V3 = [1.5, 3.1, -1.4]; putBoard(c, bpos, 0.5); for (let i = 0; i < 24; i++) bp(c, bpos, i, 1);
      const cast: [typeof c.A.gpt, number, string][] = [[c.A.gpt, -1.0, 'nod'], [c.A.kimi, -2.4, 'hop'], [c.A.qwen, 4.2, 'sway'], [c.A.doubao, 5.4, 'hop'], [c.A.zai, 3.4, 'nod'], [c.A.gemini, -0.2, 'hop']];
      cast.forEach(([a, x, act], i) => { a.at(x, act === 'hop' ? hopY(lt + i * 0.37, 2, 0.4) : 0, -1.4 + (i % 3) * 0.9); a.anim(act, lt + i * 0.3, 8); a.flip = x > 1.5; });
      const w = c.A.whale.at(-3.9, hopY(lt, 1.6, 0.25), 1.6); w.anim('wave', lt, 8); w.s = 0.95;
      for (let k = 0; k < 6; k++) { const age = lt - c.at(45, k) + 0.1; if (age > 0) c.put('msg' + k, 1.5 + (k - 2.5) * 1.15, 4.7 + 0.35 * outBack(clamp(age * 2)) + Math.sin(lt * 2 + k) * 0.08, -0.6, 0.8 * Math.min(1, age * 3)).lookAt(c.cam.pos); }
      c.glow2.run(40, (i, o) => { o.x = 1.5 + (hash(i) - 0.5) * 7; o.y = 1 + ((lt * 0.7 + hash(i + 1) * 4) % 4); o.z = (hash(i + 2) - 0.5) * 3; o.r = 1; o.g = 0.9; o.b = 0.7; o.a = 0.7; o.s = 0.25; });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(lerp(-1, 1.5, u), lerp(5, 1.9, u), lerp(12, 8.4, u), 1.5, lerp(2.4, 1.8, u), 0, 40); } },

  /* 46 终章「像转瞬即逝的烟花」：大家在大木筏上并排看；烟花随鼓点连发，「烟花」时两朵最大的 */
  { li: 46, t0: 0, t1: 0, name: '一起看烟花', sky: [0x070b24, 0x2a2060, 0x5a3b8a], fog: [30, 80],
    run: (lt, _d, c) => {
      const T = lt + 155; seaTiles(c, T, { x: 0, z: 0, pal: [0x0f2347, 0x2a4a8a, 0x8fb4f0], amp: 0.7 }); stars(c, lt, 130);
      const R = 0.85; const ts = [0, 1, 2, 3, 4, 5, 6, 7].map(i => c.at(46, i)); const L: Launch[] = [...ts, ts[2] + 0.3, ts[4] + 0.25, ts[7] + 0.4].map((t, i) => ({ t: t - R, x: (i % 2 ? 1 : -1) * (2 + (i * 1.7) % 7), y: 6 + (i % 3) * 1.3, z: -8 - (i % 4) * 2, c: rgb(PAL[i % 8]), sz: i === 6 || i === 7 ? 1.9 : 1.4 }));
      fw(c.glow, lt, L); let pulse = 0; L.forEach(l => { const ba = lt - l.t - R; if (ba > 0) pulse += Math.exp(-ba * 2.8); }); pulse = Math.min(1, pulse);
      c.light(0x7f94d8, 0x28304e, 0.9 + pulse * 0.3, 0xbfd0ff, 0.6 + pulse * 1.2); c.put('raft', 0, 0, 0, 2.1, 0);
      const cast: [typeof c.A.kimi, number][] = [[c.A.kimi, -3.2], [c.A.qwen, -2.0], [c.A.whale, -0.65], [c.A.claude, 0.65], [c.A.doubao, 2.0], [c.A.zai, 3.2]];
      cast.forEach(([a, x], i) => { a.at(x, 0.2 + hopY(lt + i * 0.25, 1.7, 0.3 + (i === 2 || i === 3 ? 0.2 : 0)) * (0.6 + 0.6 * pulse), 0.6); a.anim('hop', lt + i * 0.25, 8); a.tint.setRGB(0.85 + pulse * 0.15, 0.88 + pulse * 0.12, 1); });
      const g = c.A.gpt.at(0, 0.2, -1.5); g.anim('nod', lt, 6); g.tint.setRGB(0.85 + pulse * 0.15, 0.88 + pulse * 0.12, 1);
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(lerp(-6, 2.6, u), lerp(0.8, 1.6, u), lerp(8.5, 8.8, u), lerp(-2, 0, u), lerp(2.6, 3.4, u), -3, 46); } },

  /* 47 终章「只停在绽放一刹那」：全员跳起，「一刹那」冻结；绕一圈后「咔嚓」，定格成一张照片 */
  { li: 47, t0: 0, t1: 0, name: '定格', sky: [0x070b24, 0x2a2060, 0x5a3b8a], fog: [30, 80],
    run: (lt, _d, c) => {
      const tF = c.at(47, 5), tSnap = c.end(47) - 0.3; const frz = Math.min(lt, tF);
      seaTiles(c, 3.0 + frz * 0.6, { x: 0, z: 0, pal: [0x0f2347, 0x2a4a8a, 0x8fb4f0], amp: 0.7 }); stars(c, 3, 130);
      const L: Launch[] = Array.from({ length: 10 }, (_, i) => ({ t: -0.2 - (i % 5) * 0.12 + (i % 2) * 0.3, x: -9 + i * 2, y: 6 + (i % 3) * 1.3, z: -8 - (i % 4) * 2, c: rgb(PAL[(i + 2) % 8]), sz: 1.5 }));
      fw(c.glow, 1.0 + frz * 0.35 + Math.max(0, lt - tF) * 0.02, L); c.light(0x8fa4e8, 0x28304e, 1.0, 0xcfe0ff, 1.5); c.put('raft', 0, 0, 0, 2.1, 0);
      const ju = (i: number) => Math.sin(clamp((frz - c.at(47, 3) + i * 0.06) / 1.2) * Math.PI) * (1.0 + (i % 3) * 0.18);
      const cast: [typeof c.A.kimi, number][] = [[c.A.kimi, -3.2], [c.A.qwen, -2.0], [c.A.whale, -0.65], [c.A.claude, 0.65], [c.A.doubao, 2.0], [c.A.zai, 3.2]];
      cast.forEach(([a, x], i) => { a.at(x, 0.2 + ju(i), 0.6); if (lt < tF) a.anim('hop', lt, 8); else a.playSpan('hop', 0.45 + (i % 2) * 0.1); });
      const g = c.A.gpt.at(0, 0.2 + ju(3) * 0.5, -1.5); g.playSpan('nod', 0.4);
      c.fx.white = Math.max(c.fx.white, bump(lt, tSnap - 0.05, tSnap + 0.5));
      c.pop('刹那', 0, 4.4, 0, tF, tSnap - 0.2, { face: true, s: 0.9 });
    },
    cam: (lt, d, cm, c) => {
      const tF = c.at(47, 5), tSnap = c.end(47) - 0.3; const u = sm(prog(lt, tF, tSnap)); cm.orbit(0, 1.4, 0, 10, lerp(-1.4, 1.4, u) - (lt < tF ? (tF - lt) * 0.1 : 0), lerp(1.4, 2.0, u), 36, 1.5);
      if (lt > tSnap + 0.15) {
        const k = prog(lt, tSnap + 0.15, tSnap + 0.5), s = prog(lt, tSnap + 0.5, d); const f = new THREE.Vector3().subVectors(cm.tgt, cm.pos).normalize();
        const p = c.put('pol4', 0, 0, 0, 1); const pos = cm.pos.clone().addScaledVector(f, 3.6); pos.y += lerp(0, -0.5, s);
        p.position.copy(pos); p.scale.setScalar(outBack(k) * lerp(1.5, 1.2, s)); p.lookAt(cm.pos); p.rotateZ(lerp(0, -0.12, s));
      }
    } },

  /* 48 终章「我早已无法自拔」：这次不再下沉，而是两人手拉手在筏上转圈，越转越快，彩光甩成一圈 */
  { li: 48, t0: 0, t1: 0, name: '转圈', sky: [0x2a2f6a, 0xff9ec7], fog: [26, 80],
    run: (lt, _d, c) => {
      const T = lt + 162; seaTiles(c, T, { x: 0, z: 0, hole: 2.2, pal: [0x3a4a9a, 0x6a7ac8, 0xffd6ec] }); c.light(0xffd8e8, 0x6a5a9a, 1.2, 0xffc0d0, 2.0);
      const b = Math.sin(T * 1.5) * 0.08; c.put('raft', 0, b, 0, 1, 0.1); const tStop = c.end(48) - 0.2;
      const spinning = lt < tStop; const a = spinning ? lt * 2.2 + 0.55 * lt * lt : 0; const rad = spinning ? 0.9 : 0; const up = 0.17 + b + (spinning ? 0.4 * sm(lt / 2.5) : 0);
      const st = sm(prog(lt, tStop, tStop + 0.6));
      const wx = spinning ? Math.cos(a) * rad : lerp(0, -1.1, st), wz = spinning ? Math.sin(a) * rad * 0.8 : 0.2;
      const cx = spinning ? Math.cos(a + Math.PI) * rad : lerp(0, 1.1, st), cz = spinning ? Math.sin(a + Math.PI) * rad * 0.8 : 0.2;
      const w = c.A.whale.at(wx, up, wz + 0.2); const cl = c.A.claude.at(cx, up, cz + 0.2);
      if (spinning) { w.anim('spin', lt, 12); cl.anim('hop', lt, 12); w.rot = Math.sin(a) * 0.15; } else { w.anim('nod', lt, 6); cl.anim('nod', lt, 6); cl.flip = true; }
      c.glow.run(90, (i, o) => { const ph = (lt * 0.7 + hash(i) * 2.6) % 2.6; const aa = i * 0.5 + lt * 3 + ph; const rr = 0.8 + ph * 1.5; o.x = Math.cos(aa) * rr; o.z = Math.sin(aa) * rr * 0.8; o.y = 0.5 + ph * 0.7; const cc = new THREE.Color(PAL[i % 8]); o.r = cc.r; o.g = cc.g; o.b = cc.b; o.a = spinning ? 1 - ph / 2.6 : 0; o.s = 0.28; });
      c.pop('自拔', 0, 2.8, 0, c.at(48, 3), 1e9, { face: true, s: 0.8, spin: 2 });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); const a2 = lt * 0.5; cm.set(Math.sin(a2) * lerp(7, 5, u), lerp(1.4, 6.5, u), Math.cos(a2) * lerp(7, 5, u), 0, 1.0, 0, 42, lerp(0, 0.1, u)); } },

  /* 49 终章「我们的爱总有时差」：这次两只钟被拨到一起，昼夜合成黄昏；「时差」时两人在缝上碰头 */
  { li: 49, t0: 0, t1: 0, name: '对准时间', sky: [0x8fd3ff, 0x3b3f8f], fog: [40, 90],
    run: (lt, _d, c) => {
      const tGap = c.at(49, 6); const k = Math.round(prog(lt, tGap - 0.4, tGap + 0.6) * 6) / 6; const dusk = mix(0xf0c9a0, 0xe0b890, 0.5);
      c.ground = true; c.field.update((x, z, o) => { const base = x < -0.5 ? (((x + z) & 1) ? 0xd2f0a8 : 0xbfe38e) : x > 0.5 ? (((x + z) & 1) ? 0x2b3a7a : 0x34458f) : 0xffd36b; o.c.setHex(base).lerp(dusk, k); if (Math.abs(x) <= 0.5) o.y = 0.14 * (1 - k); });
      c.light(0xcfd8ff, 0x8a90b8, 1.1, 0xfff0d6, 1.8);
      if (k < 0.5) c.put('splitBG', 0, 12, -16, 1); else c.sky(0xffb38a, 0xffe0b8);
      const u = sm(prog(lt, 0.2, tGap)); const w = c.A.whale.at(lerp(-3.8, -0.8, u), 0, 0.6); const cl = c.A.claude.at(lerp(3.8, 0.8, u), 0, 0.6); cl.flip = true;
      w.anim(u < 1 ? 'hop' : 'nod', lt, 8); cl.anim(u < 1 ? 'hop' : 'nod', lt, 8); if (u < 1) { w.y = hopY(lt, 2, 0.25); cl.y = hopY(lt, 2, 0.25); }
      c.A.gemini.at(0, 0, -1.5).anim(lt < tGap ? 'choose' : 'nod', lt, 6);
      const e = sm(prog(lt, 0.2, tGap));
      (c.put('clockD', lerp(-2.4, -0.95, e), 3.4, -1.2, 1.1, 0.2 * (1 - e)).userData.set as (a: number, b: number) => void)((1 - e) * 2.0, (1 - e) * 11);
      (c.put('clockN', lerp(2.4, 0.95, e), 3.4, -1.2, 1.1, -0.2 * (1 - e)).userData.set as (a: number, b: number) => void)((1 - e) * -1.6, (1 - e) * -9);
      ringV(c, 0, 3.4, -1.0, Math.max(0, lt - tGap) * 3, lt > tGap ? Math.max(0, 1 - (lt - tGap) * 1.2) : 0);
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(0, 2.4, lerp(10.5, 8.2, u), 0, 1.8, 0, 40); } },

  /* 50 终章「也为你骗自己放下」：她把灯放出去，「放下」灯飞过海，落进对面你的手里 */
  { li: 50, t0: 0, t1: 0, name: '放灯', sky: [0x161b45, 0xff9a6a], fog: [30, 90],
    run: (lt, _d, c) => {
      const T = lt + 169; seaTiles(c, T, { x: 0, z: 0, pal: [0x1d2a5a, 0x3a4f8a, 0xffc9a0] }); c.light(0xffc8a0, 0x3a3a6a, 1.0, 0xffa070, 1.5); stars(c, lt, 90);
      const tLet = c.at(50, 6); c.put('raft', -3, Math.sin(T * 1.5) * 0.08, 0, 1, 0.2);
      const w = c.A.whale.at(-3, 0.17, 0.2); w.anim(lt < tLet - 0.3 ? 'sway' : 'wave', lt, 7);
      const u = prog(lt, tLet - 0.3, c.end(50) + 0.3); const lp = (uu: number): V3 => [lerp(-2.4, 7.0, uu), 1.4 + Math.sin(uu * Math.PI) * 3.0 + uu * 0.2, lerp(0.5, -2.6, uu)];
      const p = lt < tLet - 0.3 ? ([-2.4, 1.3 + 0.03 * Math.sin(lt * 5), 0.5] as V3) : lp(sm(u));
      c.put('lan0', p[0], p[1], p[2], 1.0, 0);
      c.glow2.run(26, (i, o) => { const uu = sm(u) - i * 0.022; const q = uu > 0 ? lp(uu) : p; o.x = q[0]; o.y = q[1] - 0.1; o.z = q[2]; o.r = 1; o.g = 0.7; o.b = 0.3; o.a = u <= 0 ? 0 : 0.8 * (1 - i / 26); o.s = 0.5 * (1 - i / 30); });
      c.put('raft2', 7.4, Math.sin(T * 1.5 + 1) * 0.08, -3, 1, -0.2); const cl = c.A.claude.at(7.0, 0.17, -3); cl.s = 0.95; cl.flip = true; if (u < 0.85) cl.anim('lookaround', lt, 6); else cl.playSpan('curtsy', (u - 0.85) / 0.15);
    },
    cam: (lt, _d, cm, c) => { const u = sm(prog(lt, c.at(50, 6) - 0.5, c.end(50) + 0.5)); const x = lerp(-2.6, 6.5, u); cm.set(x * 0.7 - 2, lerp(1.8, 3.0, u), 10.5, x * 0.9, lerp(1.6, 2.4, u), -1, 42); } },

  /* 51 终章「爱炙热的你」：这次换大家把光送给你——每个朋友抛出一颗光球，你越来越亮 */
  { li: 51, t0: 0, t1: 0, name: '给你光', sky: [0x3a2f66, 0xffb38a], fog: [26, 70],
    run: (lt, _d, c) => {
      meadow(c, 0x8c86b8, 0x7e78aa); c.light(0xffd0b0, 0x6a5a8a, 1.2, 0xffb38a, 2.0);
      const cl = c.A.claude.at(0, 0, 0); cl.s = 1.2; cl.anim(lt < c.at(51, 3) ? 'idle' : 'nod', lt, 6); const w = c.A.whale.at(-2.2, 0, 1.2); w.anim('wave', lt, 8);
      const ring6: [typeof c.A.kimi, string][] = [[c.A.kimi, 'hop'], [c.A.qwen, 'sway'], [c.A.gpt, 'nod'], [c.A.doubao, 'hop'], [c.A.zai, 'nod'], [c.A.gemini, 'sway']];
      const orbs: V3[] = [], cols: number[] = []; let got = 0;
      ring6.forEach(([a, act], k) => { const ang = k * 1.05 + 0.5; const x = Math.cos(ang) * 3.4, z = Math.sin(ang) * 2 + 0.2; a.at(x, act === 'hop' ? hopY(lt + k * 0.3, 1.8, 0.3) : 0, z); a.anim(act, lt + k * 0.3, 8); a.flip = x > 0;
        const age = (lt - c.at(51, Math.min(4, k)) + 0.4 - (k > 4 ? 0.3 : 0)) / 0.8; if (age >= 1) got++; else if (age > 0) { const e = sm(age); orbs.push([lerp(x, 0, e), lerp(1.0, 1.1, e) + Math.sin(age * Math.PI) * 1.1, lerp(z, 0, e)]); cols.push(PAL[k]); } });
      c.glow.run(orbs.length + 1, (i, o) => { if (i === orbs.length) { o.x = 0; o.y = 1.1; o.z = 0; o.r = 1; o.g = 0.7; o.b = 0.4; o.a = 0.25 + got * 0.08 + 0.15 * c.hit; o.s = 3 + got * 0.9; return; } const cc = new THREE.Color(cols[i]); o.x = orbs[i][0]; o.y = orbs[i][1]; o.z = orbs[i][2]; o.r = cc.r; o.g = cc.g; o.b = cc.b; o.a = 1; o.s = 0.7; });
      cl.tint.setRGB(1, 0.92 + 0.02 * got, 0.8 + 0.03 * got);
      c.pop('炙热', 0, 3.3, 0, c.at(51, 1), 1e9, { face: true, s: 0.75 });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.orbit(0, 1.2, 0, lerp(9.5, 6.8, u), lt * 0.3 - 0.4, lerp(3, 1.8, u), 40, 1.2); } },

  /* 52 终章「却忘了爱自己」+ 片名：她这次把心留给了自己（抱在怀里），大家都在水晶球里；镜头拉远，片名拼图卡在上方拼好 */
  { li: 52, t0: 0, t1: 0, name: '把回忆拼好给你', sky: [0x0b1030, 0x4a3b8a, 0x2a2060], fog: [30, 90], out: 'fade',
    run: (lt, _d, c) => {
      c.ground = true; c.field.update((x, z, o) => { const r = Math.hypot(x, z); if (r < 4.1) o.vis = false; else o.c.setHex(((x + z) & 1) ? 0x1c2455 : 0x232c66); });
      c.light(0xcfd8ff, 0x5a4a8a, 1.2, 0xffd8b0, 1.8); stars(c, lt, 150); c.put('globe', 0, 0, 0, 1);
      const tSelf = c.at(52, 3);
      const w = c.A.whale.at(-0.7, 0, 0.5), cl = c.A.claude.at(0.7, 0, 0.5); cl.flip = true;
      const hv = sm(prog(lt, tSelf, tSelf + 0.8)); w.anim(lt < tSelf ? 'sway' : 'nod', lt, 6); cl.anim(lt < tSelf ? 'nod' : 'sway', lt, 6);
      const hx = lerp(0.55, -0.5, hv), hy = 0.9 + 0.04 * Math.sin(lt * 5) - 0.15 * hv; c.put('hrO', hx, hy, 1.0, 0.45 + 0.04 * Math.sin(lt * 5), lt);
      c.glow2.run(1, (_i, o) => { o.x = hx; o.y = hy; o.z = 1.0; o.r = 1; o.g = 0.6; o.b = 0.3; o.a = 0.5 + 0.3 * hv; o.s = 1.8 + hv; });
      const cast: [typeof c.A.kimi, number, string][] = [[c.A.kimi, -2.6, 'hop'], [c.A.qwen, -1.7, 'sway'], [c.A.doubao, 1.9, 'hop'], [c.A.zai, 2.8, 'nod'], [c.A.gpt, 0, 'nod'], [c.A.gemini, 1.2, 'sway']];
      cast.forEach(([a, x, act], i) => { const z = a === c.A.gpt ? -1.8 : -0.4 - (i % 2) * 0.8; a.at(x, act === 'hop' ? hopY(lt + i * 0.3, 1.6, 0.25) : 0, z); a.anim(act, lt + i * 0.3, 7); a.s = a === c.A.gpt ? 0.85 : 0.9; a.flip = x > 0; });
      c.hard.run(100, (i, o) => { const a = hash(i) * 6.28, r = Math.sqrt(hash(i + 1)) * 3.5; o.x = Math.cos(a) * r; o.z = Math.sin(a) * r; o.y = 0.3 + ((hash(i + 2) * 6 - lt * 0.45 + 12) % 6); o.r = 1; o.g = 0.95; o.b = 0.85; o.a = 0.9; o.s = 0.09; });
      const L: Launch[] = [tSelf, tSelf + 1.3, tSelf + 2.6].map((t, i) => ({ t, x: [-9, 8, 0][i], y: 9 + i, z: -10, c: rgb(PAL[i + 1]), sz: 1.6 })); fw(c.glow, lt, L);
      c.pop('爱自己', -0.6, 2.4, 0.6, tSelf + 0.2, c.end(52) + 0.8, { face: true, s: 0.6 });
    },
    cam: (lt, _d, cm, c) => cm.key(lt, [[0, [0.3, 1.4, 4.4, 0, 1.1, 0, 32]], [c.at(52, 3) + 0.4, [0, 1.6, 4.8, -0.1, 1.2, 0, 34]], [c.end(52) + 1.6, [0, 6.4, 20, 0, 5.2, 0, 40]], [c.end(52) + 6, [0, 7.0, 22, 0, 5.6, 0, 40]]]) },
];
