// 第一幕（第 1–16 句）：灰色原野 → 小世界 → 遇见 → 大海 → 陪伴 → 拨开阴霾 → 收集 → 烟花 → 时差 → 炙热
// 写法：每镜先写这句在唱什么，动作 / 镜头关键帧 / 场景立体字都卡在具体字的起唱时间 c.at(句, 字)。
import { lerp, prog, sm, outCubic, outBack, bump, hash, clamp, mix, THREE } from './kit';
import { type Shot, type Launch, fw, seaTiles, seaAt, palC, stars, hopY, PAL } from './helpers';
import type { Ctx } from './engine';

const q6 = (k: number) => Math.round(clamp(k) * 6) / 6;
const rgb = (h: number): [number, number, number] => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const bob = (T: number) => Math.sin(T * 1.5) * 0.08;
const grayField = (c: Ctx, hole = 0) => { c.ground = true; c.field.update((x, z, o) => { o.c.setHex(((x + z) & 1) ? 0x9aa3b5 : 0x8f98ab); o.y = -0.03 * hash(x * 13 + z * 7); if (hole && Math.hypot(x, z) < hole) o.vis = false; }); };
const meadow = (c: Ctx, a: number, b: number) => { c.ground = true; c.field.update((x, z, o) => { o.c.setHex(((x + z) & 1) ? a : b); }); };
const one = (c: Ctx, x: number, y: number, z: number, r: number, g: number, b: number, a: number, s: number) => c.glow2.run(1, (_i, o) => { o.x = x; o.y = y; o.z = z; o.r = r; o.g = g; o.b = b; o.a = a; o.s = s; });
const raftPair = (c: Ctx, T: number, k = 1) => { const b = bob(T) * k; c.put('raft', 0, b, 0, 1, 0.1); return 0.17 + b; };

export const SHOTS_A: Shot[] = [
  /* 1「我们都是渺小真实存在」：巨大灰原上一个小点；唱到「渺小」浮起小小的金字，「真实存在」她才有了颜色 */
  { li: 0, t0: 0, t1: 0, name: '渺小', sky: [0x6f7889, 0xb9c0cc], fog: [14, 45],
    run: (lt, _d, c) => {
      grayField(c); c.light(0xc7cfdd, 0x7a8296, 1.1, 0xdfe6f2, 1.2);
      for (let i = 0; i < 10; i++) { const p = c.put('pg' + i, (hash(i) - 0.5) * 17, 0.3 + 0.15 * Math.sin(lt * 1.2 + i), (hash(i + 5) - 0.5) * 15 - 2, 0.8, hash(i + 2) * 3 + lt * 0.2); p.rotation.z = (hash(i + 8) - 0.5) * 0.5; }
      const real = sm(prog(lt, c.at(0, 6), c.at(0, 6) + 0.6));
      const w = c.A.whale.at(0, 0, 0); w.sat.value = 0.08 + 0.92 * real; w.tint.setRGB(lerp(0.8, 1, real), lerp(0.84, 1, real), lerp(0.92, 1, real));
      if (lt < c.at(0, 6)) w.anim('sad', lt, 5); else w.anim('wave', lt - c.at(0, 6), 8);
      c.pop('渺小', 0, 1.95, 0.1, c.at(0, 4), c.at(0, 6) + 0.2, { s: 1, spin: 1.5, face: true });
      c.put('hrO', 7, 0.9 + 0.15 * Math.sin(lt * 3), -9, 0.7, lt);
      c.glow2.run(2, (i, o) => { if (i) { o.x = 7; o.y = 1; o.z = -9; o.r = 1; o.g = 0.7; o.b = 0.3; o.a = 0.45 + 0.3 * c.hit; o.s = 2.2; return; } o.x = 0; o.y = 0.4; o.z = 0; o.r = 0.75; o.g = 0.88; o.b = 1; o.a = 0.8 * real * (1 - prog(lt, c.at(0, 6) + 0.4, c.at(0, 9) + 0.4)); o.s = 1 + 4 * real; });
    },
    cam: (lt, _d, cm, c) => cm.key(lt, [[0, [0, 26, 22, 0, 0, 0, 34]], [c.at(0, 4), [0.6, 9, 9, 0, 0.6, 0, 38]], [c.at(0, 6), [0.4, 2.6, 6.2, 0, 1.0, 0, 40]], [c.at(0, 9) + 0.3, [0.2, 1.6, 4.6, 0, 1.0, 0, 38]]]) },

  /* 2「祈愿小世界里不只有挫败」：她在玻璃罩里低头许愿（祈愿），星升起；「挫败」两块灰石正好砸在玻璃上弹开 */
  { li: 1, t0: 0, t1: 0, name: '小世界', sky: [0x707b90, 0xc3cad6], fog: [16, 50],
    run: (lt, _d, c) => {
      grayField(c, 4.1); c.light(0xdfe6f5, 0x8a90a8, 1.2, 0xfff1dd, 2); c.put('globe', 0, 0, 0, 1);
      for (let i = 0; i < 6; i++) c.put('pc' + i, Math.cos(i * 1.05) * 2.3, 0.1, Math.sin(i * 1.05) * 2.3, 0.5, i);
      const tw = c.at(1, 0), tWorld = c.at(1, 2), tBad = c.at(1, 9);
      const w = c.A.whale.at(0, 0, 0.3); w.s = 0.8; w.sat.value = 0.35 + 0.6 * prog(lt, tWorld, tWorld + 0.8);
      if (lt < tWorld) w.playSpan('bow', (lt - tw) / (tWorld - tw)); else if (lt < tBad) w.anim('point', lt - tWorld, 6); else if (lt < tBad + 0.5) w.playSpan('surprise', (lt - tBad) / 0.5); else w.anim('shake', lt, 8);
      // 许愿的星
      const su = prog(lt, tWorld - 0.2, tWorld + 1.3);
      c.glow.run(su > 0 && su < 1 ? 24 : 0, (i, o) => { const u = clamp(su - i * 0.018), e = sm(u); o.x = Math.sin(u * 6) * 0.35 * (1 - u); o.y = lerp(1.1, 7.2, e); o.z = 0.3; o.r = 1; o.g = 0.9; o.b = 0.5; o.a = i === 0 ? 1 : 0.5 * (1 - i / 24); o.s = i === 0 ? 1.1 : 0.5; });
      // 挫败：两块砸在「挫」「败」两个字上，其余零星
      const hitsT = [tBad, c.at(1, 10), tBad - 1.4, tBad - 0.9, tBad + 0.55];
      const flashes: [number, number, number, number][] = [];
      hitsT.forEach((th, k) => {
        const df = 0.65, age = lt - (th - df); if (age < 0) return;
        const rho = 0.8 + hash(k) * 2.4, ang = (hash(k + 3) - 0.5) * 2.4 + (k % 2 ? 0 : Math.PI); const yh = 4.2 + Math.sqrt(4.2 * 4.2 - rho * rho); let x, y, z;
        if (age < df) { const u = age / df; y = 16 - (16 - yh) * u * u; x = rho * Math.cos(ang); z = rho * Math.sin(ang); }
        else { const a2 = age - df; if (a2 < 0.35) flashes.push([rho * Math.cos(ang), yh, rho * Math.sin(ang), a2]); const r = rho + 3.2 * a2; x = r * Math.cos(ang); z = r * Math.sin(ang); y = yh + 3.6 * a2 - 5.5 * a2 * a2; if (y < 0.3) return; }
        const p = c.put('pg' + k, x, y, z, k < 2 ? 1.0 : 0.65, age * 3); p.rotation.z = age * 4;
      });
      c.glow2.run(flashes.length, (i, o) => { const f = flashes[i]; o.x = f[0]; o.y = f[1]; o.z = f[2]; o.r = o.g = o.b = 1; o.a = 1 - f[3] / 0.35; o.s = 2 + f[3] * 4; });
      c.pop('挫败', 0, 9.6, 0, tBad, tBad + 0.7, { s: 1, face: true, rise: 1.2 });
      c.hard.run(80, (i, o) => { const a = hash(i) * 6.28, r = Math.sqrt(hash(i + 1)) * 3.3; o.x = Math.cos(a) * r; o.z = Math.sin(a) * r; o.y = 0.3 + ((hash(i + 2) * 6 - lt * 0.5 + 12) % 6); o.r = o.g = o.b = 1; o.a = 0.85; o.s = 0.09; });
      if (flashes.length) c.cam.shake = 0.6;
    },
    cam: (lt, _d, cm, c) => { const k = prog(lt, 0, c.at(1, 9)); cm.orbit(0, 3.6, 0, lerp(13, 11, sm(k)), lerp(-0.5, 0.35, sm(k)), lerp(2.2, 4.6, sm(prog(lt, c.at(1, 2), c.at(1, 8)))), 38, lerp(1.4, 4.4, sm(prog(lt, c.at(1, 2), c.at(1, 8))))); } },

  /* 3「直到遇见你我以为就光明起来」：「遇见」时颜色从远处你脚下涌来，「你」跳到她面前，「光明」一记闪光 */
  { li: 2, t0: 0, t1: 0, name: '遇见你', sky: [0x8d96a8, 0xd2d8e2], fog: [16, 52],
    run: (lt, _d, c) => {
      const tMeet = c.at(2, 2), tYou = c.at(2, 4), tLight = c.at(2, 9);
      const p = sm(prog(lt, tMeet - 0.5, tYou + 0.2)), cx = lerp(8, 1.6, p), cz = lerp(-13, 0.3, p); const R = Math.max(0, (lt - tMeet) * 6.5);
      const g = new THREE.Color(0x9aa3b5), g2 = new THREE.Color(0x8f98ab), m1 = new THREE.Color(0xc9eeb0), m2 = new THREE.Color(0xaee09a);
      c.ground = true; c.field.update((x, z, o) => { const dd = Math.hypot(x - cx, z - cz), k = sm((R - dd) / 1.4); const odd = (x + z) & 1; o.c.copy(odd ? g : g2).lerp(odd ? m1 : m2, k); o.y = R > 0 ? 0.4 * Math.exp(-Math.pow((dd - R) / 0.9, 2)) : 0; });
      const lk = sm(prog(lt, tMeet, tLight)); c.light(mix(0xc7cfdd, 0xfff0d6, lk).getHex(), 0x8a90a8, 1.2, mix(0xdfe6f2, 0xffe2b0, lk).getHex(), 1.6 + lk);
      c.sky(mix(0x8d96a8, 0x9ad0f5, q6(prog(lt, tLight - 0.3, tLight + 0.6))).getHex(), mix(0xd2d8e2, 0xfff1d6, q6(prog(lt, tLight - 0.3, tLight + 0.6))).getHex());
      const sat = sm((R - Math.hypot(-1.4 - cx, 0.4 - cz)) / 2.5);
      const w = c.A.whale.at(-1.4, 0, 0.4); w.sat.value = 0.12 + 0.88 * sat;
      if (lt < tYou) w.anim('sad', lt, 5); else if (lt < tYou + 0.6) w.playSpan('surprise', (lt - tYou) / 0.6); else if (lt < tLight) w.anim('nod', lt, 7); else { w.anim('hop', lt, 9); w.y = hopY(lt - tLight, 2.4, 0.5); }
      const cl = c.A.claude; const hp = (p * 7) % 1; cl.at(cx, p < 1 ? Math.abs(Math.sin(hp * Math.PI)) * 0.5 : 0, cz); cl.flip = true;
      if (p < 1) cl.playSpan('hop', hp); else cl.anim(lt < tLight ? 'tilt' : 'nod', lt, 8);
      one(c, cx, 1.5, cz, 1, 0.85, 0.5, 0.5 + 0.3 * c.hit, 3 + 2 * p);
      c.pop('光明', 0.1, 2.5, 0.6, tLight, 1e9, { face: true, rise: 0.8 });
      c.fx.white = Math.max(c.fx.white, 0.55 * bump(lt, tLight - 0.05, tLight + 0.5));
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [-3.4, 1.0, 4.4, 3, 1.1, -9, 38]], [c.at(2, 4), [-2.0, 1.3, 5.6, 1.2, 1.0, -1, 38]], [c.at(2, 9), [0.2, 1.5, 6.2, 0.1, 1.1, 0, 38]], [d, [0.3, 1.9, 7.0, 0.1, 1.3, 0, 40]]]) },

  /* 4「眼睛里看到的都是广袤无垠的大海」：镜头从她的眼睛拉出，草地一圈圈化成海；「大海」两个巨大的蓝字从海里升起 */
  { li: 3, t0: 0, t1: 0, name: '大海', sky: [0x8fd3ff, 0xf0f9ff], fog: [24, 70],
    run: (lt, _d, c) => {
      const tSea = c.at(3, 6), tBig = c.at(3, 13); const u = prog(lt, 0.2, tSea + 0.6), Rf = 26 * (1 - u); const cs = palC([0x2f7fc8, 0x5aa9e6, 0xcdeeff]);
      c.ground = true; c.field.update((x, z, o) => { const r = Math.hypot(x, z); if (r > Rf) { seaAt(x, z, lt + 10, o, cs); if (r < 2.2) o.y -= 0.4; o.y += 0.5 * Math.exp(-Math.pow((r - Rf) / 1.2, 2)); } else o.c.setHex(((x + z) & 1) ? 0xbfe8a8 : 0xa9dc94); });
      c.light(0xdff0ff, 0xa0b4c8, 1.3, 0xfff4e0, 2.2);
      const by = raftPair(c, lt); const w = c.A.whale.at(-0.6, by, 0.3), cl = c.A.claude.at(0.9, by, 0.2); cl.flip = true;
      if (lt < tSea) w.anim('idle', lt, 6); else if (lt < tSea + 0.6) w.playSpan('surprise', (lt - tSea) / 0.6); else { w.anim('hop', lt, 9); w.y = by + hopY(lt, 1.6, 0.5); }
      cl.anim(lt > tBig ? 'nod' : 'idle', lt, 6);
      const bu = prog(lt, tBig, tBig + 1.0); if (bu > 0) { c.pop('大海', 0, lerp(-1.5, 3.0, outCubic(bu)), -7, tBig, 1e9, { s: 1.5, rise: 0.2, spin: 0.3, face: true }); }
      c.glow2.run(110, (i, o) => { o.x = (hash(i) - 0.5) * 36; o.z = -2 - hash(i + 1) * 20; o.y = 0.1 * Math.sin(lt * 3 + i); o.r = o.g = o.b = 1; o.a = (0.4 + 0.6 * Math.sin(lt * 4 + i * 2.1)) * u; o.s = 0.4; });
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [-0.45, 1.25, 1.4, -0.6, 1.2, 0, 26]], [c.at(3, 6) + 0.4, [0, 3.4, 8.5, 0, 1.0, 0, 38]], [d, [0, 6.0, 13.5, 0, 1.4, -3, 44]]]) },

  /* 5「有你在的日子不可能被取代」：你递来一杯茶（有你在），她捧着喝；「取代」时两人手心冒出一颗暖橙的心 */
  { li: 4, t0: 0, t1: 0, name: '陪伴', sky: [0x8fd3ff, 0xfff1d6], fog: [24, 70],
    run: (lt, _d, c) => {
      const T = lt + 14; seaTiles(c, T, { x: 0, z: 0, hole: 2.2 }); c.light(0xdff0ff, 0xa0b4c8, 1.3, 0xfff0d6, 2.3);
      const by = raftPair(c, T); const tGive = c.at(4, 1), tTake = c.at(4, 4), tKey = c.at(4, 10);
      const cl = c.A.claude.at(-0.8, by, 0), w = c.A.whale.at(0.9, by, 0); w.flip = true;
      cl.anim(lt < tTake ? 'nod' : 'idle', lt, 6); w.anim(lt < tTake ? 'idle' : lt < tKey ? 'eat' : 'sway', lt, 6);
      const u = prog(lt, tGive, tTake); const cp = c.put('cup', lerp(-0.45, 0.55, outCubic(u)), by + 0.35 + Math.sin(u * Math.PI) * 0.45, 0.55, 1.3); cp.rotation.z = Math.sin(u * 6.28) * 0.15;
      if (lt > tTake) c.put('cup2', -0.5, by + 0.03, 0.55, 1.3);
      c.glow2.run(16, (i, o) => { const ph = (lt * 0.6 + hash(i)) % 1; o.x = (i % 2 ? 0.55 : -0.5) + Math.sin(ph * 6 + i) * 0.05; o.y = by + 0.35 + ph * 0.9; o.z = 0.55; o.r = o.g = o.b = 1; o.a = (lt > tTake ? 0.5 : 0) * (1 - ph); o.s = 0.25; });
      const hu = prog(lt, tKey, tKey + 1.3); if (hu > 0 && hu < 1) c.put('hrO', 0.05 + Math.sin(hu * 5) * 0.1, 1.7 + hu * 1.1, 0.2, 0.6 * Math.sin(hu * Math.PI) + 0.01, lt);
      c.pop('取代', 0.05, 3.3, -0.4, tKey + 0.1, 1e9, { face: true, s: 0.9 });
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [3.4, 1.3, 7.6, 0, 1.0, 0, 38]], [c.at(4, 4), [2.2, 1.1, 5.4, 0.1, 0.9, 0.3, 34]], [d, [1.2, 1.6, 6.6, 0, 1.6, 0, 38]]]) },

  /* 6「在最灰暗的日子你陪着我发呆」：下雨，一个不动的长镜头；「陪着」你挪近一步，「发呆」她把头靠过去，两人一起轻轻摇 */
  { li: 5, t0: 0, t1: 0, name: '发呆', sky: [0x59647a, 0x98a2b4], fog: [10, 40],
    run: (lt, _d, c) => {
      const T = lt + 18; seaTiles(c, T, { x: 0, z: 0, hole: 2.2, pal: [0x4f6079, 0x65798f, 0x9fb1c4], amp: 0.6 }); c.light(0x9fb0c8, 0x59627a, 1.0, 0xb8c6dc, 1.0);
      const by = raftPair(c, T, 0.6); const tWith = c.at(5, 8), tDaze = c.at(5, 11);
      const cx = lerp(-0.9, -0.45, sm(prog(lt, tWith, tWith + 0.6))); const lean = sm(prog(lt, tDaze, tDaze + 0.5));
      const w = c.A.whale.at(0.55 - 0.15 * lean, by, 0), cl = c.A.claude.at(cx, by, 0);
      [w, cl].forEach(a => { a.sat.value = 0.5; a.tint.setRGB(0.82, 0.86, 0.95); });
      w.rot = 0.12 * lean + Math.sin(lt * 1.6) * 0.03 * lean; cl.rot = Math.sin(lt * 1.6) * 0.03 * lean; w.anim('sad', lt, 3.5); w.flip = true;
      if (lt < tWith) cl.anim('idle', lt, 3.5); else if (lt < tDaze) cl.anim('lookaround', lt - tWith, 6); else cl.anim('idle', lt, 3);
      c.put('cup2', -0.1, by + 0.03, 0.6, 1.3); c.put('pk0', 0.1, 4.1 + Math.sin(T * 1.2) * 0.1, -1, 1.7); c.rain.run(T, 0, 0, 14, 12);
      c.pop('发呆', 0.05, 2.25, 0.3, tDaze + 0.2, 1e9, { face: true, s: 0.8, spin: 0.4 });
    },
    cam: (lt, d, cm) => { const u = lt / d; cm.set(0, lerp(1.7, 1.5, u), lerp(9.8, 7.6, u), 0, 1.3, 0, 36); } },

  /* 7「你让我学会如何拨开阴霾」：「拨开」你跳起来把乌云推散，「阴霾」两个灰字裂成碎块掉进海里，太阳露出来 */
  { li: 6, t0: 0, t1: 0, name: '拨开阴霾', sky: [0x59647a, 0x98a2b4], fog: [14, 50],
    run: (lt, _d, c) => {
      const T = lt + 21; const tPush = c.at(6, 7), tHaze = c.at(6, 9); const k = prog(lt, tPush, tHaze + 0.6), kq = q6(k);
      c.sky(mix(0x55607a, 0x7cc4ff, kq).getHex(), mix(0x98a2b4, 0xffe9c9, kq).getHex());
      seaTiles(c, T, { x: 0, z: 0, hole: 2.2, pal: [mix(0x4f6079, 0x2f7fc8, kq).getHex(), mix(0x65798f, 0x5aa9e6, kq).getHex(), 0xcdeeff] as [number, number, number] });
      c.light(mix(0x9fb0c8, 0xdff0ff, kq).getHex(), 0x8a90a8, 1.1, mix(0xb8c6dc, 0xfff0d6, kq).getHex(), 1 + k * 1.3);
      const by = raftPair(c, T); const push = outBack(prog(lt, tPush, tPush + 1.3)) * 8;
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.4; c.put('pk' + i, Math.cos(a) * (1.6 + push * 0.9), 4.6 + push * 0.35 + Math.sin(i) * 0.3, -1.5 + Math.sin(a) * (1.2 + push * 0.4), 1.5 - k * 0.3, lt * 0.2 + i); }
      if (k < 1) c.rain.run(T, 0, 0, 14, 12, 14, 0.9, Math.round(420 * (1 - k)));
      if (k > 0.2) c.put('sunBall', 0, 7.5, -14, 1.7);
      const g = c.pop('阴霾', 0, 4.6, -1.0, 0.2, tHaze, { s: 1, face: true, rise: 0.3 });
      if (g) g.scale.setScalar(1 + 0.04 * Math.sin(lt * 7));
      const cl = c.A.claude.at(-1.2, by, 0.3), w = c.A.whale.at(1.0, by, 0.3); w.flip = true;
      if (lt < tPush - 0.4) cl.anim('idle', lt, 5); else if (lt < tPush + 0.6) { cl.playSpan('hop', (lt - tPush + 0.4)); cl.y = by + bump(lt, tPush - 0.4, tPush + 0.6) * 1.0; } else cl.anim('nod', lt, 8);
      w.sat.value = 0.6 + 0.4 * k; if (lt < tHaze) w.anim('sad', lt, 4); else if (lt < tHaze + 0.4) w.playSpan('surprise', (lt - tHaze) / 0.4); else { w.anim('hop', lt, 9); w.y = by + hopY(lt, 1.7, 0.5); }
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [0, 0.9, 8.6, 0, 1.8, 0, 46]], [c.at(6, 7), [0.5, 1.0, 8.6, 0, 3.0, 0, 46]], [d, [0, 1.2, 8.8, 0, 5.4, -2, 48]]]) },

  /* 8「将快乐全都收集将不开心全都淘汰」：「快乐」彩色光球飞进她的碗，「收集」碗亮起；「淘汰」你一脚把灰团连同两个灰字踢飞 */
  { li: 7, t0: 0, t1: 0, name: '收集', sky: [0x8fd3ff, 0xfff2d8], fog: [24, 70],
    run: (lt, _d, c) => {
      const T = lt + 24; seaTiles(c, T, { x: 0, z: 0, hole: 2.2 }); c.light(0xdff0ff, 0xa0b4c8, 1.3, 0xfff0d6, 2.3);
      const by = raftPair(c, T); const tJoy = c.at(7, 1), tGet = c.at(7, 5), tOut = c.at(7, 13);
      const w = c.A.whale.at(0.5, by, 0.4), cl = c.A.claude.at(-1.6, by, 0.2); w.anim('eat', lt, 6); w.flip = true;
      let got = 0; const orbs: { x: number; y: number; z: number; c: number }[] = [];
      for (let k = 0; k < 10; k++) {
        const land = lerp(tJoy + 0.2, tGet + 0.15, k / 9), age = lt - (land - 0.9); if (age < 0) continue; const u = age / 0.9; if (u >= 1) { got++; continue; }
        const a = k * 2.4, e = sm(u); const sx = Math.cos(a) * 5, sy = 5 + hash(k) * 2.4, sz = -1.5 + Math.sin(a) * 2.5;
        orbs.push({ x: lerp(sx, 0.5, e), y: lerp(sy, 0.85, e) + Math.sin(u * Math.PI) * 0.6, z: lerp(sz, 0.9, e), c: PAL[k % PAL.length] });
      }
      c.glow.run(orbs.length * 2 + 1, (i, o) => { if (i === orbs.length * 2) { o.x = 0.5; o.y = 0.9; o.z = 0.9; o.r = 1; o.g = 0.85; o.b = 0.5; o.a = 0.25 + got * 0.05 + 0.2 * c.hit; o.s = 1 + got * 0.25; return; } const b = orbs[i >> 1]; const cc = new THREE.Color(b.c); o.x = b.x; o.y = b.y; o.z = b.z; o.r = cc.r; o.g = cc.g; o.b = cc.b; o.a = i & 1 ? 0.35 : 1; o.s = i & 1 ? 1.3 : 0.55; });
      w.sy = 1 + 0.06 * c.hit;
      c.pop('快乐', 0.6, 2.4, 0.6, tJoy, tOut - 0.3, { face: true, s: 0.8 });
      // 灰团：等在你脚边，「淘汰」一脚踢飞
      const fly = lt - tOut; const blobs: [number, number, number][] = [];
      for (let k = 0; k < 5; k++) { if (fly < 0) blobs.push([-1.0 + (k - 2) * 0.25, by + 0.35 + (k % 2) * 0.3 + 0.05 * Math.sin(lt * 4 + k), 0.6 - (k % 3) * 0.2]); else if (fly < 1.6) { const f = fly * (1 + k * 0.15); blobs.push([-1.0 - 7 * f, by + 0.4 + 6 * f - 6.5 * f * f, 0.4 - 1.5 * f + (k - 2) * 0.3 * f]); } }
      c.hard.run(blobs.length, (i, o) => { const b = blobs[i]; o.x = b[0]; o.y = Math.max(-0.4, b[1]); o.z = b[2]; o.r = o.g = 0.36; o.b = 0.42; o.a = 0.95; o.s = 0.75; });
      const g = c.pop('淘汰', -1.0, 1.7, 0.6, tOut - 0.6, 1e9, { face: true, s: 0.8 });
      if (g && fly > 0) { g.position.set(-1.0 - 6 * fly, 1.7 + 5 * fly - 6 * fly * fly, 0.6 - fly); g.rotation.z = fly * 5; }
      const kick = bump(lt, tOut - 0.2, tOut + 0.35); cl.anim(kick > 0 ? 'hop' : 'idle', lt, 10); cl.y = by + kick * 0.55; cl.rot = -0.3 * kick;
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [3.4, 1.6, 6.4, 0.3, 1.0, 0.3, 38]], [c.at(7, 6), [1.6, 1.4, 5.0, 0.5, 1.0, 0.6, 36]], [c.at(7, 12), [-1.2, 1.5, 6.0, -0.6, 1.0, 0.3, 38]], [d, [-3.0, 2.4, 7.6, -2.4, 1.6, 0, 42]]]) },

  /* 9「你对我说的情话」：你凑近说话，一颗颗小心飘过来；「情话」两字粉粉地浮在两人之间，她的脸一点点红 */
  { li: 8, lead: 0.3, t0: 0, t1: 0, name: '情话', sky: [0xff9e9e, 0xffe2b8], fog: [24, 70],
    run: (lt, _d, c) => {
      const T = lt + 27.7; seaTiles(c, T, { x: 0, z: 0, hole: 2.2, pal: [0x4b7fc0, 0x7aa6dd, 0xffe6ee] }); c.light(0xffe3d0, 0xb08aa0, 1.2, 0xffd7b8, 2.2);
      const by = raftPair(c, T); const tW = c.at(8, 5);
      const cl = c.A.claude.at(lerp(-0.9, -0.6, sm(lt / 1)), by, 0.2), w = c.A.whale.at(0.8, by, 0.2); w.flip = true; cl.anim('tilt', lt, 6); w.anim(lt < tW ? 'sway' : 'nod', lt, 6);
      const blush = sm(prog(lt, c.at(8, 2), tW + 0.4)); w.tint.setRGB(1, 1 - 0.12 * blush, 1 - 0.06 * blush);
      for (let k = 0; k < 8; k++) { const t0 = c.at(8, Math.min(6, k)) - 0.1, u = (lt - t0) / 0.9; if (u < 0 || u > 1) continue; c.put('hr' + k, lerp(-0.45, 0.6, u), 1.05 + Math.sin(u * Math.PI) * 0.7, 0.35, 0.45 + 0.25 * Math.sin(u * Math.PI), u * 6 + k); }
      c.pop('情话', 0.05, 2.35, 0.3, tW, 1e9, { face: true, s: 0.85, spin: 0.6 });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(lerp(0.9, 0.3, u), 1.3, lerp(5.8, 4.0, u), 0, 1.15, 0, 32); } },

  /* 10「像转瞬即逝的烟花」：夜海，烟花一朵朵升起；「烟」「花」两个字上各炸开一朵最大的，金色的「烟花」挂在天上又碎成火星 */
  { li: 9, t0: 0, t1: 0, name: '烟花', sky: [0x070b24, 0x1b2a66, 0x2a3a85], fog: [30, 80],
    run: (lt, _d, c) => {
      const T = lt + 29.6; seaTiles(c, T, { x: 0, z: 0, hole: 2.2, pal: [0x0f2347, 0x1e3e75, 0x6a9be0], amp: 0.7 }); stars(c, lt, 120);
      const tY = c.at(9, 6), tH = c.at(9, 7), R = 0.85;
      const L: Launch[] = [c.at(9, 0), c.at(9, 2), c.at(9, 4), tY, tH, c.at(9, 3)].map((t, i) => ({ t: t - R, x: [-5, 4, -1, -3.5, 3.5, 6][i], y: i === 3 || i === 4 ? 7.5 : 6 + (i % 3) * 1.2, z: -7 - (i % 2) * 3, c: rgb(PAL[i % PAL.length]), sz: i === 3 || i === 4 ? 1.5 : 1 }));
      fw(c.glow, lt, L);
      let pulse = 0; L.forEach(l => { const ba = lt - l.t - R; if (ba > 0) pulse += Math.exp(-ba * 3) * (l.sz ?? 1); }); pulse = Math.min(1, pulse);
      c.light(0x6f86c8, 0x20283f, 0.8 + pulse * 0.3, 0xaecbff, 0.5 + pulse * 1.1);
      const by = raftPair(c, T); const w = c.A.whale.at(-0.7, by, 0.2), cl = c.A.claude.at(0.8, by, 0.2);
      [w, cl].forEach(a => a.tint.setRGB(0.8 + pulse * 0.2, 0.85 + pulse * 0.15, 1));
      let hp = 0; L.forEach(l => { hp = Math.max(hp, bump(lt, l.t + R - 0.05, l.t + R + 0.45)); }); w.anim(hp > 0.1 ? 'hop' : 'point', lt, 9); w.y = by + hp * 0.6; cl.anim('nod', lt, 6);
      c.pop('烟花', 0, 7.5, -7.5, tY + 0.1, c.at(9, 7) + 1.2, { s: 1.2, rise: 1.5, face: true });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(0, lerp(0.6, 1.6, u), lerp(6.5, 9.5, u), 0, lerp(2.4, 4.0, u), -2, 52); } },

  /* 11「只停在绽放一刹那」：「绽放」她跳起来去够，「一刹那」时间冻结——火星停在半空，镜头绕两人转半圈；唱完时间再走，火星落尽 */
  { li: 10, t0: 0, t1: 0, name: '一刹那', sky: [0x070b24, 0x1b2a66, 0x2a3a85], fog: [30, 80],
    run: (lt, d, c) => {
      const T = lt + 33; const tB = c.at(10, 3), tF = c.at(10, 5), tEnd = c.end(10);
      seaTiles(c, lt < tF ? T * 0.6 : T * 0.06, { x: 0, z: 0, hole: 2.2, pal: [0x0f2347, 0x1e3e75, 0x6a9be0], amp: 0.5 });
      const Te = lt < tF ? 0.9 + lt * 0.5 : lt < tEnd ? 0.9 + tF * 0.5 + (lt - tF) * 0.02 : 0.9 + tF * 0.5 + (tEnd - tF) * 0.02 + (lt - tEnd) * 2.4;
      const al = 1 - prog(lt, tEnd + 0.1, d);
      const L: Launch[] = [-0.7, -0.4, -0.1, 0.1, 0.3, 0.45, -0.55].map((t, i) => ({ t, x: -7 + i * 2.3, y: 5.5 + (i % 3) * 1.4, z: -3 - (i % 3) * 2.2, c: rgb(PAL[(i + 2) % PAL.length]), sz: 1.2 }));
      fw(c.glow, Te, L, al); stars(c, lt, 100); c.light(0x7f94d8, 0x28304e, 1.0, 0xcfe0ff, 1.4);
      c.put('raft', 0, 0, 0, 1, 0.1); const frz = lt > tF && lt < tEnd;
      const w = c.A.whale.at(-0.7, 0.17, 0.2), cl = c.A.claude.at(0.9, 0.17, 0.2); cl.flip = true;
      const ju = clamp((frz ? tF + (lt - tF) * 0.05 : lt) - tB) / 1.1; w.anim('wave', frz ? tF : lt, 6); w.y = 0.17 + Math.sin(clamp(ju) * Math.PI) * 1.2; w.x = -0.7 + clamp(ju) * 0.5; cl.anim(frz ? 'idle' : 'nod', frz ? tF : lt, 6);
      one(c, 0.2, 2.2, 0.3, 1, 0.9, 0.6, frz ? 0.6 : 0.2, 1.6);
      c.pop('刹那', 0, 4.2, 0, tF, tEnd, { face: true, s: 0.9, spin: 0.8 });
    },
    cam: (lt, _d, cm, c) => { const tF = c.at(10, 5), tEnd = c.end(10); const u = lt < tF ? 0 : sm(prog(lt, tF, tEnd)); cm.orbit(0, 1.8, 0, lerp(9.2, 7.4, u), lerp(-0.25, 2.6, u) - (lt < tF ? (tF - lt) * 0.08 : 0), lerp(1.5, 2.4, u), 36, 2.0); } },

  /* 12「我却已无法自拔」：拼图海卷成漩涡，「无法」她开始下沉，「自拔」你扑过来伸手——没够着 */
  { li: 11, t0: 0, t1: 0, name: '无法自拔', sky: [0x1b1f4a, 0x5b4aa0], fog: [10, 40],
    run: (lt, _d, c) => {
      const tNo = c.at(11, 3), tPull = c.at(11, 5); const cA = new THREE.Color(0x4aa3e8), cB = new THREE.Color(0x3a1c71); c.ground = true; const sink = sm(prog(lt, 0, tNo + 0.4));
      c.field.update((x, z, o) => { const r = Math.hypot(x, z), th = Math.atan2(z, x), e = Math.exp(-r / 3.6), ph = lt * 0.55 * Math.exp(-r / 5); const cs = Math.cos(ph), sn = Math.sin(ph); o.dx = x * cs - z * sn - x; o.dz = x * sn + z * cs - z; o.y = -2.6 * e * sink + 0.14 * Math.sin(r * 1.4 - lt * 6 + th * 2) * (r < 11 ? 1 : 0); o.rz = ph; o.c.copy(cA).lerp(cB, Math.min(1, e * 1.3 * sink + 0.1)); });
      c.light(0x9fa8ff, 0x3a2a70, 1.0, 0xd0c8ff, 1.4);
      const wy = -1.25 * sm(prog(lt, tNo - 0.3, tPull + 1.2)); const w = c.A.whale.at(0, wy, 0); w.anim(lt < tPull ? 'sad' : 'surprise', lt, 5); w.rot = 0.15 * Math.sin(lt * 5); w.s = 1 - 0.18 * sm(prog(lt, tNo, tPull + 1.4)); w.shadowOn = false;
      const cx = lerp(4.6, 1.8, sm(prog(lt, tNo, tPull))); const cl = c.A.claude.at(cx, 0, 1.2); cl.flip = true;
      if (lt < tPull) { cl.anim('hop', lt, 9); cl.y = hopY(lt, 2.4, 0.5); } else if (lt < tPull + 0.6) { cl.playSpan('surprise', (lt - tPull) / 0.6); cl.rot = 0.35; } else cl.anim('sad', lt, 5);
      for (let k = 0; k < 12; k++) { const rr = 8 - ((lt * 0.9 + k * 0.7) % 8), a = k * 0.9 + lt * (1.2 + (8 - rr) * 0.15); c.put('pc' + k, Math.cos(a) * rr, 0.6 + Math.sin(a * 2) * 0.3 - (8 - rr) * 0.15, Math.sin(a) * rr, 0.45, a); }
      const g = c.pop('自拔', 0, 2.6, -0.6, tNo, 1e9, { face: true, s: 0.8 }); if (g) { g.rotation.z = Math.sin(lt * 2) * 0.2; g.position.y = 2.6 - 1.4 * sm(prog(lt, tPull, tPull + 2)); }
    },
    cam: (lt, d, cm, c) => { const u = sm(lt / d); const a = lt * 0.35; cm.set(Math.sin(a) * lerp(8, 4.6, u), lerp(7, 3.0, u), Math.cos(a) * lerp(8, 4.6, u), 0, -0.4, 0, lerp(40, 52, u), lt * 0.12); cm.shake = 0.15 + 0.4 * bump(lt, c.at(11, 5) - 0.1, c.at(11, 5) + 0.6); } },

  /* 13「我们的爱总有时差」：昼夜被一道金缝劈开，她在白天、你在黑夜；守钟的哈吉米在缝上，两只钟一快一慢；「时差」两蓝字压在缝上 */
  { li: 12, t0: 0, t1: 0, name: '时差', sky: [0x8fd3ff, 0x3b3f8f], fog: [40, 90],
    run: (lt, _d, c) => {
      c.ground = true; c.field.update((x, z, o) => { if (x < -0.5) o.c.setHex(((x + z) & 1) ? 0xd2f0a8 : 0xbfe38e); else if (x > 0.5) o.c.setHex(((x + z) & 1) ? 0x2b3a7a : 0x34458f); else { o.c.setHex(0xffd36b); o.y = 0.14 + 0.06 * c.hit; } });
      c.light(0xcfd8ff, 0x8a90b8, 1.1, 0xfff0d6, 1.8); c.put('splitBG', 0, 12, -16, 1);
      const tLove = c.at(12, 3), tGap = c.at(12, 6); const k = sm(lt / 3.6);
      const w = c.A.whale.at(lerp(-3.8, -1.6, k), 0, 0.6); w.anim(lt < tLove ? 'wave' : 'point', lt, 8);
      const cl = c.A.claude.at(lerp(3.8, 5.0, k), 0, 0.6); cl.anim(lt < tLove ? 'lookaround' : 'idle', lt, 6); cl.tint.setRGB(0.7, 0.78, 1); cl.flip = false;
      const g = c.A.gemini.at(0, 0, -0.8); g.s = 1.25; g.anim(lt < tGap ? 'lookaround' : 'choose', lt, 6);
      (c.put('clockD', -2.4, 3.3, -1.0, 1.0, 0.25).userData.set as (a: number, b: number) => void)(lt * 0.4, lt * 4.8);
      (c.put('clockN', 2.4, 3.3, -1.0, 1.0, -0.25).userData.set as (a: number, b: number) => void)(-lt * 0.3 + 2, -lt * 3.2);
      c.pop('时差', 0, 5.1, -1.0, tGap, 1e9, { s: 0.9, face: true });
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [-3.4, 1.9, 9, -1, 1.6, 0, 40]], [c.at(12, 6), [0, 2.4, 10, 0, 2.4, 0, 40]], [d, [3.0, 1.9, 9, 1, 1.6, 0, 40]]]) },

  /* 14「也为你骗自己放下」：「骗」她把心放上高处、转身走，「自己」走得很硬气，「放下」停住回头——心在那儿发光；唱完又跑回去抱回来 */
  { li: 13, t0: 0, t1: 0, name: '放下', sky: [0x4a3f6b, 0xe58f7b], fog: [20, 60],
    run: (lt, _d, c) => {
      meadow(c, 0x7f93b6, 0x6f83a8); c.light(0xffc9b0, 0x6a5a8a, 1.1, 0xffb38a, 2.0);
      c.put('pc3', 2.6, 0.5, 0, 1.0); c.put('pc4', 2.6, 1.3, 0, 0.85, 0.3);
      const tLie = c.at(13, 3), tSelf = c.at(13, 4), tDown = c.at(13, 6), tEnd = c.end(13);
      const w = c.A.whale; let hp: number[];
      if (lt < tLie) { const x = lerp(-1.5, 1.2, sm(lt / tLie)); w.at(x, hopY(lt, 3, 0.15), 0.5).anim('idle', lt, 6); hp = [x + 0.55, 0.95, 0.8]; }
      else if (lt < tSelf + 0.2) { w.at(1.2, 0, 0.5).playSpan('bow', (lt - tLie) / (tSelf + 0.2 - tLie)); const u = sm((lt - tLie) / (tSelf + 0.2 - tLie)); hp = [lerp(1.75, 2.6, u), lerp(0.95, 2.05, u), lerp(0.8, 0, u)]; }
      else if (lt < tDown) { const x = lerp(1.2, -1.4, sm((lt - tSelf - 0.2) / (tDown - tSelf - 0.2))); w.at(x, hopY(lt, 3, 0.12), 0.5).anim('nod', lt, 7); w.flip = true; hp = [2.6, 2.05, 0]; }
      else if (lt < tEnd) { w.at(-1.4, 0, 0.5).playSpan('surprise', (lt - tDown) / 0.5); hp = [2.6, 2.05, 0]; }
      else { const u = sm((lt - tEnd) / 0.5); const x = lerp(-1.4, 1.0, u); w.at(x, hopY(lt, 3, 0.18) * (u < 1 ? 1 : 0), 0.5).anim('nod', lt, 6); const hv = prog(lt, tEnd + 0.2, tEnd + 0.6); hp = [lerp(2.6, x - 0.35, hv), lerp(2.05, 0.7, hv), lerp(0, -0.35, hv)]; }
      c.put('hrM', hp[0], hp[1] + 0.05 * Math.sin(lt * 5), hp[2], 0.9, lt * 1.2);
      one(c, hp[0], hp[1], hp[2], 1, 0.5, 0.7, 0.3 + 0.35 * (lt > tDown && lt < tEnd ? 1 : 0.3) + 0.2 * c.hit, 2);
      const g = c.pop('放下', -1.4, 2.3, 0.5, tDown, tEnd - 0.1, { face: true, s: 0.8 }); if (g) g.rotation.z = 0.08 * Math.sin(lt * 9);
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [1.5, 1.7, 8.0, 0.6, 1.0, 0, 36]], [c.at(13, 6), [-0.4, 1.4, 6.6, 0.2, 1.2, 0, 36]], [d, [0.8, 1.4, 5.8, 0.9, 1.0, 0, 36]]]) },

  /* 15「爱炙热的你」：你像一颗小太阳站在融化的地上发光，「炙热」火字烧起来；她被晒得一下子缩远 */
  { li: 14, t0: 0, t1: 0, name: '炙热', sky: [0xff6a3d, 0xffc58a], fog: [20, 60],
    run: (lt, _d, c) => {
      const tHot = c.at(14, 1); const melt = sm(prog(lt, 0, tHot + 0.8));
      c.ground = true; c.field.update((x, z, o) => { const dd = Math.hypot(x - 2.2, z + 0.5); const m = clamp(1 - dd / 4); o.y = -0.55 * m * melt + 0.05 * c.hit * m; o.c.setHex(((x + z) & 1) ? 0xe8b27a : 0xdba46c); o.c.lerp(new THREE.Color(0xff5a2a), m * 0.9); });
      c.light(0xffd0a0, 0x9a5a3a, 1.2, 0xffb070, 2.4); c.put('sunBall', 2.2, 2.6, -3.2, 1.5 + 0.15 * c.hit);
      const cl = c.A.claude.at(2.2, 0, -0.5); cl.s = 1.25; cl.tint.setRGB(1, 0.94, 0.82); cl.anim(lt < tHot ? 'hop' : 'nod', lt, 8); if (lt < tHot) cl.y = hopY(lt, 2.2, 0.35);
      const w = c.A.whale.at(lerp(-1.2, -1.9, sm(prog(lt, tHot, tHot + 0.5))), 0, 1.6); w.s = 0.95; w.tint.setRGB(0.62, 0.55, 0.55); w.anim(lt < tHot + 0.5 ? 'surprise' : 'sad', lt, 6);
      c.pop('炙热', 2.2, 3.8, -0.6, tHot, 1e9, { face: true, s: 0.85 });
      c.glow2.run(110, (i, o) => { if (i === 0) { o.x = 2.2; o.y = 1.1; o.z = -0.3; o.r = 1; o.g = 0.5; o.b = 0.2; o.a = 0.5 + 0.25 * c.hit; o.s = 4.2; return; } const ph = (lt * 0.9 + hash(i) * 3) % 3; o.x = 2.2 + (hash(i + 1) - 0.5) * 3.4 + Math.sin(ph * 3 + i) * 0.3; o.y = 0.2 + ph * 1.4; o.z = -0.5 + (hash(i + 2) - 0.5) * 2; o.r = 1; o.g = 0.6 + 0.3 * hash(i + 3); o.b = 0.2; o.a = 1 - ph / 3; o.s = 0.28; });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(lerp(-1.4, 0.2, u), lerp(1.0, 1.5, u), lerp(8.6, 7.2, u), lerp(0.2, 0.6, u), 1.9, 0, 42); cm.shake = 0.2; } },

  /* 16「却忘了爱自己」：你黯下去，她一路蹦过来，「爱自己」时把那颗暖橙的心按回你胸口——你重新亮起 */
  { li: 15, t0: 0, t1: 0, name: '忘了爱自己', sky: [0x5d6b9a, 0xe8b4a0], fog: [20, 60],
    run: (lt, d, c) => {
      meadow(c, 0x9fb3c9, 0x8ea4bd); c.light(0xdfd0e6, 0x7a6a8a, 1.1, 0xffc8a8, 1.6);
      const tForget = c.at(15, 1), tLove = c.at(15, 3); const rec = sm(prog(lt, tLove + 0.2, tLove + 0.9));
      const cl = c.A.claude.at(2.4, 0, 0); cl.s = 1.1; cl.flip = true;
      if (lt < tLove + 0.2) { cl.anim('sad', lt, 5); const dim = sm(prog(lt, 0, tForget + 0.4)); cl.tint.setRGB(1 - 0.28 * dim, 1 - 0.28 * dim, 1 - 0.18 * dim); } else { cl.anim('nod', lt, 6); cl.tint.setRGB(0.72 + 0.28 * rec, 0.72 + 0.26 * rec, 0.82 + 0.1 * rec); }
      const wx = lerp(-6, 0.9, sm(prog(lt, 0, tLove))); const w = c.A.whale.at(wx, lt < tLove ? hopY(lt, 2.5, 0.2) : 0, 0.7); w.anim(lt < tLove ? 'hop' : 'idle', lt, 8);
      const hv = prog(lt, tLove - 0.1, tLove + 0.5); const hx = lerp(wx + 0.55, 2.3, sm(hv)); c.put('hrO', hx, 0.95 + Math.sin(hv * Math.PI) * 0.4, lerp(0.8, 0.45, hv), 0.95 * (1 - 0.25 * hv), lt);
      c.pop('爱自己', 2.4, 2.9, 0.1, tLove + 0.3, 1e9, { face: true, s: 0.85 });
      c.glow2.run(40, (i, o) => { if (i === 0) { o.x = 2.4; o.y = 1; o.z = 0.2; o.r = 1; o.g = 0.6; o.b = 0.3; o.a = 0.1 + 0.55 * rec; o.s = 3.4 * (0.4 + rec); return; } const ph = (lt * 0.6 + hash(i) * 2) % 2; o.x = 2.4 + (hash(i + 1) - 0.5) * 2.4; o.y = 0.3 + ph * 1.4; o.z = 0.2 + (hash(i + 2) - 0.5); o.r = 1; o.g = 0.7; o.b = 0.3; o.a = rec * (1 - ph / 2); o.s = 0.2; });
      c.fx.white = Math.max(c.fx.white, 0.3 * bump(lt, tLove + 0.2, tLove + 0.8));
      void d;
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [-1, 1.4, 7.5, -0.5, 1.0, 0, 38]], [c.at(15, 3), [0.8, 1.3, 6.2, 1.6, 1.0, 0, 36]], [d, [1.6, 3.6, 11, 1.4, 1.2, 0, 38]]]) },
];
void outBack;
