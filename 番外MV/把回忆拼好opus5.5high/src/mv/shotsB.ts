// 第二幕（第 17–36 句）：回忆房间 · 被宠 · 梦 · 梦醒 · 谢谢 · 背对背 · 告白 · 拜拜 · 一个人把日子再走一遍 · 镜中
import { lerp, prog, sm, outBack, outCubic, bump, hash, clamp, mix, THREE } from './kit';
import { type Shot, type Launch, fw, seaTiles, seaAt, palC, stars, hopY, PAL } from './helpers';
import type { Ctx } from './engine';

const q6 = (k: number) => Math.round(clamp(k) * 6) / 6;
const meadow = (c: Ctx, a: number, b: number) => { c.ground = true; c.field.update((x, z, o) => { o.c.setHex(((x + z) & 1) ? a : b); }); };
const rgb = (h: number): [number, number, number] => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const bobT = (T: number) => Math.sin(T * 1.5) * 0.08;
const ring = (c: Ctx, cx: number, cy: number, cz: number, r: number, a: number, col: [number, number, number] = [1, 1, 1]) => {
  c.glow2.run(r > 0 && a > 0 ? 36 : 0, (i, o) => { const t = i / 36 * 6.283; o.x = cx + Math.cos(t) * r; o.z = cz + Math.sin(t) * r; o.y = cy; o.r = col[0]; o.g = col[1]; o.b = col[2]; o.a = a; o.s = 0.35; });
};
const roof = (c: Ctx) => {
  c.ground = true; c.field.update((x, z, o) => { if (Math.abs(x) > 5 || z > 4 || z < -3) { o.y = -6; o.c.setHex(0x1a1f3e); } else o.c.setHex(((x + z) & 1) ? 0x8a6a4a : 0x7a5a3a); });
  for (let i = 0; i < 8; i++) { const h = 3 + hash(i) * 5; const p = c.put('pg' + i, -16 + i * 4.4, h / 2 - 0.2, -13 - hash(i + 3) * 3, 1, 0); p.scale.set(3.4, h, 3); }
  c.glow2.run(90, (i, o) => { const b = Math.floor(hash(i) * 8); o.x = -16 + b * 4.4 + (hash(i + 1) - 0.5) * 3; o.y = 0.5 + hash(i + 2) * 5; o.z = -11.4 - hash(b + 3) * 3; o.r = 1; o.g = 0.85; o.b = 0.4; o.a = hash(i + 4) > 0.3 ? 0.9 : 0.2; o.s = 0.22; });
};
const ghost = (a: Ctx['A']['claude'], op: number) => { a.op = op; a.sat.value = 0.4; a.tint.setRGB(0.75, 0.85, 1); if (op < 0.01) a.vis = false; };

export const SHOTS_B: Shot[] = [
  /* 17「和你在一起画面一帧帧唤醒脑海」：黑暗里，照片随「一帧帧」一张张亮起绕她转；「唤醒」时全亮，「脑海」两蓝字浮出 */
  { li: 16, t0: 0, t1: 0, name: '回忆房间', tr: 'fade', sky: [0x090d1c, 0x1c2340], fog: [14, 40],
    run: (lt, _d, c) => {
      meadow(c, 0x1b2447, 0x222c55); c.light(0x8da2ff, 0x202848, 0.7, 0x9fb4ff, 0.8);
      const w = c.A.whale.at(0, 0, 0); w.anim(lt < c.at(16, 9) ? 'sway' : 'nod', lt, 5); w.tint.setRGB(0.9, 0.95, 1);
      const ts = [c.at(16, 0), c.at(16, 3), c.at(16, 4), c.at(16, 5), c.at(16, 6), c.at(16, 7), c.at(16, 8), c.at(16, 9)];
      const wake = prog(lt, c.at(16, 9), c.at(16, 11));
      for (let k = 0; k < 8; k++) {
        const u = prog(lt, ts[k] - 0.1, ts[k] + 0.6); if (u <= 0) continue; const e = outBack(u); const a = k * 0.785 + lt * 0.25, r = 4.0;
        const tx = Math.cos(a) * r, ty = 1.9 + 0.25 * Math.sin(lt * 1.5 + k) + 0.6 * wake * Math.sin(k), tz = Math.sin(a) * r;
        const p = c.put('pol' + k, lerp(0, tx, e), lerp(1.3, ty, e), lerp(0, tz, e), Math.max(0.01, e) * 1.1, Math.PI / 2 - a); p.rotation.z = Math.sin(lt + k) * 0.08;
      }
      c.glow2.run(8, (k, o) => { const age = lt - ts[k]; const a = k * 0.785 + lt * 0.25; o.x = Math.cos(a) * 4; o.y = 1.9; o.z = Math.sin(a) * 4; o.r = 1; o.g = 0.9; o.b = 0.7; o.a = age > 0 ? Math.max(0.15 * wake, 0.9 - age * 1.5) : 0; o.s = 2.6; });
      c.pop('脑海', 0, 3.3, 0, c.at(16, 12), 1e9, { face: true, s: 0.85 });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.orbit(0, 1.4, 0, lerp(10, 7.4, u), lt * 0.5 - 0.5, lerp(3.4, 2.2, u), 40, 1.6); } },

  /* 18「你总说我是小孩对我总是想溺爱」：你个子大大地坐着，「小孩」时摸她的头（她被按扁），「溺爱」拼图零食噼里啪啦掉下来 */
  { li: 17, t0: 0, t1: 0, name: '被宠着', sky: [0xffe3ec, 0xfff4d6], fog: [22, 60],
    run: (lt, _d, c) => {
      meadow(c, 0xffd9e6, 0xffeaf1); c.light(0xfff0f0, 0xd9b8c8, 1.3, 0xffe8d0, 2.0);
      const tKid = c.at(17, 4), tSpoil = c.at(17, 12);
      const cl = c.A.claude.at(-1.7, 0, 1.9); cl.s = 1.5; cl.anim(lt < tKid ? 'tilt' : 'nod', lt, 5);
      const w = c.A.whale.at(1.0, 0, 0); w.s = 1.05; w.anim(lt < tSpoil ? 'idle' : 'eat', lt, 7); w.flip = true;
      const pats = [tKid, tKid + 0.45, c.at(17, 8), tSpoil]; let pat = 0; pats.forEach(t => { pat = Math.max(pat, bump(lt, t, t + 0.28)); });
      w.sy = 1 - 0.15 * pat; w.sx = 1 + 0.09 * pat;
      pats.forEach((t, j) => { const age = lt - t - 0.1; if (age > 0 && age < 1.0) c.put('hr' + j, 1.0 + Math.sin(age * 4 + j) * 0.2, 1.5 + age * 1.1, 0.4, 0.5 * (1 - age), age * 3); });
      c.pop('小孩', 1.0, 2.3, 0.2, tKid, tSpoil - 0.2, { face: true, s: 0.75 });
      for (let j = 0; j < 12; j++) {
        const t = tSpoil - 0.4 + j * 0.12, age = lt - t; if (age < 0) continue; const a = j * 0.72 + 0.4, R = 1.5 + (j % 3) * 0.35; const lx = 1.0 + Math.cos(a) * R, lz = Math.sin(a) * R * 0.7 + 0.2;
        const y = age < 0.5 ? 8 - (8 - 0.45) * Math.pow(age / 0.5, 2) : 0.45 + 0.3 * Math.abs(Math.sin((age - 0.5) * 9)) * Math.exp(-(age - 0.5) * 3);
        c.put('pc' + j, lx, y, lz, 0.65, j);
      }
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [-2.6, 1.5, 8.4, 0.1, 1.0, 0.3, 38, 0.05]], [c.at(17, 4), [0.2, 1.4, 6.0, 0.6, 1.1, 0.3, 36, 0]], [c.at(17, 12), [0.4, 2.4, 7.4, 0.6, 1.0, 0.3, 40, -0.03]], [d, [0.6, 2.8, 8.0, 0.6, 1.0, 0.3, 40, -0.03]]]) },

  /* 19「我像做了一场梦梦见我们的未来」：她蜷在云上睡着（做了一场梦），「梦见」冒出一个梦泡泡，镜头钻进去，「未来」两个小人在里面蹦 */
  { li: 18, t0: 0, t1: 0, name: '梦', sky: [0x3b2f63, 0x8e7cc3], fog: [18, 55],
    run: (lt, _d, c) => {
      meadow(c, 0x8a7bc0, 0x9a8bd0); c.light(0xc5b8ff, 0x5a4a8a, 1.0, 0xd8ccff, 1.4);
      const tSleep = c.at(18, 3), tDream = c.at(18, 6), tFut = c.at(18, 12);
      c.put('pw0', 0, 0.25, -0.5, 1.25); const w = c.A.whale.at(0, 0.8, 0.9); w.rot = -1.35 * sm(prog(lt, tSleep - 0.3, tSleep + 0.5)); w.anim(lt < tSleep ? 'nod' : 'idle', lt, lt < tSleep ? 6 : 2.5); w.tint.setRGB(0.9, 0.9, 1);
      const u = prog(lt, tDream - 0.2, tDream + 1.2), e = outBack(u); const bx = lerp(0.2, 1.5, sm(u)), by = lerp(1.4, 3.8, sm(u)), r = Math.max(0.02, 1.6 * e);
      c.put('bubble', bx, by, 0, r);
      const s = 0.4 * clamp((lt - tFut + 0.6) / 0.6);
      if (s > 0) { const a = c.A.whale2.at(bx - 0.35, by - 0.8 + hopY(lt, 2, 0.12), 0); a.s = s; a.anim('hop', lt, 8); a.shadowOn = false; const b = c.A.claude2.at(bx + 0.4, by - 0.8 + hopY(lt + 0.3, 2, 0.12), 0); b.s = s; b.flip = true; b.anim('hop', lt + 0.3, 8); b.shadowOn = false; }
      c.pop('未来', bx, by + 0.75, 0.1, tFut, 1e9, { face: true, s: 0.55 });
      c.glow2.run(30, (i, o) => { const a = hash(i) * 6.28, rr = hash(i + 1) * 1.3; o.x = bx + Math.cos(a + lt) * rr; o.y = by + (hash(i + 2) - 0.5) * 2; o.z = Math.sin(a + lt) * rr; o.r = 1; o.g = 0.85; o.b = 1; o.a = u * (0.5 + 0.5 * Math.sin(lt * 3 + i)); o.s = 0.25; });
      c.hard.run(lt > tSleep ? 3 : 0, (i, o) => { const ph = (lt * 0.7 + i / 3) % 1; o.x = 0.3 + ph * 0.6; o.y = 1.4 + ph * 0.8; o.z = 1; o.r = 1; o.g = 1; o.b = 1; o.a = 1 - ph; o.s = 0.12 + 0.1 * ph; });
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [-1.8, 2.2, 7.2, 0.3, 1.4, 0.4, 40]], [c.at(18, 6), [-1.2, 2.6, 6.0, 0.8, 2.2, 0, 42]], [c.at(18, 12), [1.4, 3.6, 2.0, 1.5, 3.6, 0, 60]], [d, [1.5, 3.7, 1.1, 1.5, 3.6, 0, 68]]]) },

  /* 20「我们俩嬉嬉闹闹直到梦突然醒来」：彩色梦里你追我跑转圈；「突然」白闪，「醒来」——黑屋子里只有她一个，灰字砸下来 */
  { li: 19, t0: 0, t1: 0, name: '梦醒', sky: [0xffc8e8, 0xfff2c9], fog: [20, 60],
    run: (lt, _d, c) => {
      const T = lt + 65; const tSud = c.at(19, 10), tWake = c.at(19, 12); const dream = lt < tSud + 0.12;
      if (dream) {
        c.ground = true; c.field.update((x, z, o) => { o.c.setHSL(((x * 0.04 + z * 0.03 + T * 0.1) % 1 + 1) % 1, 0.6, 0.8); o.y = 0.1 * Math.sin(x + z + T * 3) + 0.08 * c.hit; });
        c.light(0xfff0ff, 0xd8b8e8, 1.3, 0xffe8f4, 2.0); const a = lt * 1.9;
        const w = c.A.whale.at(Math.cos(a) * 3, hopY(lt, 2.2, 0.5), Math.sin(a) * 3); w.anim(lt % 1 < 0.5 ? 'hop' : 'spin', lt, 9); w.flip = Math.sin(a) > 0;
        const cl = c.A.claude.at(Math.cos(a - 0.95) * 3, hopY(lt + 0.4, 2.2, 0.5), Math.sin(a - 0.95) * 3); cl.anim('hop', lt, 9); cl.flip = Math.sin(a - 0.95) > 0;
        c.hard.run(70, (i, o) => { const cc = new THREE.Color(PAL[i % 8]); o.x = (hash(i) - 0.5) * 14; o.z = (hash(i + 1) - 0.5) * 10; o.y = 7 - ((lt * 1.4 + hash(i + 2) * 7) % 7); o.r = cc.r; o.g = cc.g; o.b = cc.b; o.a = 0.9; o.s = 0.2; });
      } else {
        c.sky(0x090d1c, 0x1c2340); meadow(c, 0x1b2447, 0x222c55); c.light(0x8da2ff, 0x202848, 0.7, 0x9fb4ff, 0.8);
        const w = c.A.whale.at(0, 0, 0); if (lt < tWake + 0.4) w.playSpan('surprise', (lt - tSud) / (tWake + 0.4 - tSud)); else w.anim('sad', lt, 4); w.tint.setRGB(0.85, 0.9, 1);
        const age = lt - tSud; c.glow2.run(70, (i, o) => { const a = hash(i) * 6.28, s = 1.5 + hash(i + 1) * 3; o.x = Math.cos(a) * s * age; o.z = Math.sin(a) * s * age * 0.8; o.y = 1.4 + (hash(i + 2) - 0.5) * 2 * age + age * 0.8; o.r = 1; o.g = 0.8; o.b = 0.95; o.a = Math.max(0, 1 - age * 0.7); o.s = 0.4; });
        const g = c.pop('醒来', 0, 1.95, 0.9, tWake, 1e9, { face: true, s: 0.7, rise: -1.0, spin: 0.2 }); if (g) c.cam.shake = 0.5 * bump(lt, tWake, tWake + 0.4);
      }
      c.fx.white = Math.max(c.fx.white, lt < tSud + 0.12 ? prog(lt, tSud - 0.2, tSud + 0.12) : 1 - prog(lt, tSud + 0.12, tSud + 0.55));
    },
    cam: (lt, d, cm, c) => { const tS = c.at(19, 10); if (lt < tS + 0.12) cm.orbit(0, 1.2, 0, 9, lt * 0.5 + 0.5, 3.6, 40, 1.1); else cm.set(0, 1.0, lerp(5.8, 5.0, prog(lt, tS, d)), 0, 1.1, 0, 36); } },

  /* 21「想和你说声谢谢至少笑着离开」：门外一片暖光；「谢谢」她深深鞠躬，「笑着」挥手，「离开」转身蹦向门口 */
  { li: 20, t0: 0, t1: 0, name: '谢谢', sky: [0x3a4a7a, 0xf0b99b], fog: [22, 60],
    run: (lt, _d, c) => {
      meadow(c, 0xc79a6a, 0xb98a5a); c.light(0xffd7b8, 0x6a5a7a, 1.1, 0xffb98a, 2.0);
      const tThx = c.at(20, 5), tSmile = c.at(20, 9), tLeave = c.at(20, 11);
      c.put('door', 4.4, 0, -1.6, 1.1, -0.35); c.glow2.run(1, (_i, o) => { o.x = 4.4; o.y = 1.9; o.z = -1.4; o.r = 1; o.g = 0.85; o.b = 0.5; o.a = 0.4 + 0.2 * Math.sin(lt * 3); o.s = 4.5 + lt; });
      const cl = c.A.claude.at(-1.5, 0, 0.5); if (lt < tThx + 0.6) cl.anim('idle', lt, 5); else cl.playSpan('curtsy', (lt - tThx - 0.6) / 0.9);
      const w = c.A.whale; const wx = lerp(0.5, 3.6, sm(prog(lt, tLeave, tLeave + 1.4)));
      w.at(wx, lt > tLeave ? hopY(lt, 3, 0.16) : 0, 0.5);
      if (lt < tThx) w.anim('idle', lt, 6); else if (lt < tSmile) w.playSpan('bow', (lt - tThx) / (tSmile - tThx)); else if (lt < tLeave) w.anim('wave', lt, 8); else { w.anim('idle', lt, 6); w.flip = false; }
      if (lt < tLeave) w.flip = true;
      c.pop('谢谢', 0.5, 2.2, 0.5, tThx, tLeave, { face: true, s: 0.8 });
    },
    cam: (lt, _d, cm, c) => { const w = lerp(0.5, 3.6, sm(prog(lt, c.at(20, 11), c.at(20, 11) + 1.4))); cm.set(w * 0.55 + 0.4, 1.3, lerp(6.6, 7.2, prog(lt, 0, 3)), w * 0.6 - 0.2, 1.0, 0, 36); } },

  /* 22「不想闹的不愉快互相不理不睬」：一块块拼图在两人中间垒成墙（每个「不」一块），背对背；偷偷回头，又同时转回去 */
  { li: 21, t0: 0, t1: 0, name: '背对背', sky: [0x7b7f9e, 0xc5c8d9], fog: [16, 50],
    run: (lt, _d, c) => {
      meadow(c, 0xa9a8c4, 0x9a99b8); c.light(0xcfd2ea, 0x6a6a8a, 1.0, 0xdfe2f4, 1.2);
      const bricks = [c.at(21, 0), c.at(21, 4), c.at(21, 7), c.at(21, 10), c.at(21, 12), c.at(21, 13)];
      bricks.forEach((t, j) => { const u = outBack(prog(lt, t - 0.1, t + 0.3)); c.put('pc' + (j + 10), 0, -1 + u * (1.45 + j * 0.92), 0, 0.95, j * 0.2); });
      const w = c.A.whale.at(-2.0, 0, 0.3), cl = c.A.claude.at(2.0, 0, 0.3); w.flip = true; [w, cl].forEach(a => { a.sat.value = 0.65; a.tint.setRGB(0.85, 0.88, 1); });
      const peekW = bump(lt, c.at(21, 7), c.at(21, 9)) > 0.1, peekC = bump(lt, c.at(21, 9), c.at(21, 10)) > 0.1;
      if (peekW) { w.anim('lookaround', lt, 8); w.flip = false; } else w.anim('sad', lt, 3);
      if (peekC) { cl.anim('lookaround', lt, 8); cl.flip = true; } else cl.anim('idle', lt, 3);
      c.pop('不理不睬', 0, 7.4, 0, c.at(21, 10), 1e9, { face: true, s: 0.75 });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.orbit(0, 1.4, 0, 9.5, lerp(-0.9, 0.9, u), 2.6, 40, 2.4); } },

  /* 23「我想说爱这件事总要履行告白」：她抱着心一路跑，「告白」把心抛过去，你接住、行礼 */
  { li: 22, t0: 0, t1: 0, name: '告白', sky: [0x9ad0f5, 0xffe8d6], fog: [22, 60],
    run: (lt, _d, c) => {
      meadow(c, 0xc9f0b0, 0xb5e59c); c.light(0xeaf6ff, 0xb8c8a0, 1.3, 0xfff0d6, 2.2);
      const tLove = c.at(22, 3), tConf = c.at(22, 12); const u = prog(lt, 0, tConf - 0.2); const wx = lerp(-4, 0.4, u);
      const w = c.A.whale.at(wx, hopY(lt, 3, 0.2) * (u < 1 ? 1 : 0), 0.3); if (u < 1) w.anim('hop', lt, 8); else w.anim('point', lt - tConf, 6);
      const cl = c.A.claude.at(3.4, 0, 0.2); cl.flip = true; if (lt < tConf + 0.5) cl.anim(lt > tLove ? 'tilt' : 'idle', lt, 6); else if (lt < tConf + 1.0) cl.playSpan('curtsy', (lt - tConf - 0.5) / 0.5); else cl.anim('nod', lt, 7);
      const fu = prog(lt, tConf - 0.1, tConf + 0.6); const hx = lt < tConf - 0.1 ? wx + 0.65 : lerp(wx + 0.65, 3.3, sm(fu)), hy = lt < tConf - 0.1 ? 0.95 : 0.95 + Math.sin(fu * Math.PI) * 0.9;
      c.put('hrM', hx, hy + 0.04 * Math.sin(lt * 6), 0.8, 0.5 + 0.4 * sm(prog(lt, tLove, tLove + 0.5)), lt * 1.1);
      c.glow2.run(1, (_i, o) => { o.x = hx; o.y = hy; o.z = 0.8; o.r = 1; o.g = 0.5; o.b = 0.75; o.a = 0.4 + 0.3 * c.hit; o.s = 2.2; });
      c.pop('告白', 1.9, 2.8, 0.4, tConf, 1e9, { face: true, s: 0.8 });
      c.hard.run(80, (i, o) => { o.x = 9 - ((hash(i) * 22 + lt * 5) % 22); o.y = 0.4 + hash(i + 1) * 5 + Math.sin(lt * 2 + i) * 0.3; o.z = (hash(i + 2) - 0.5) * 8; o.r = 1; o.g = 0.72; o.b = 0.82; o.a = 0.9; o.s = 0.17; });
    },
    cam: (lt, d, cm, c) => { const wx = lerp(-4, 0.4, prog(lt, 0, c.at(22, 12) - 0.2)); const u = sm(prog(lt, c.at(22, 12) - 0.3, d)); cm.set(lerp(wx * 0.5 + 0.5, 2.0, u), lerp(1.0, 1.5, u), lerp(7.0, 6.4, u), lerp(wx * 0.6 + 1.2, 2.0, u), 1.1, 0, 36); } },

  /* 24「最后就用朋友身份说拜拜」+ 间奏：朋友们都在；「朋友」牌子弹起来，「拜拜」两人挥手，然后你走远、朋友们淡去，天色暗下来 */
  { li: 23, t0: 0, t1: 0, name: '拜拜', sky: [0xffd6b0, 0xfff0d8], fog: [24, 70],
    run: (lt, _d, c) => {
      const tF = c.at(23, 4), tBye = c.at(23, 9), tEnd = c.end(23);
      const k = q6(prog(lt, tEnd, tEnd + 2)); c.sky(mix(0xffd6b0, 0x5b5a8a, k).getHex(), mix(0xfff0d8, 0xe9a98f, k).getHex());
      meadow(c, mix(0xc9f0b0, 0x8fa08e, k).getHex(), mix(0xb5e59c, 0x7f9080, k).getHex()); c.light(mix(0xeaf6ff, 0xdcc8d8, k).getHex(), 0x9a98a0, 1.2, mix(0xfff0d6, 0xffb38a, k).getHex(), 2);
      const fo = 1 - prog(lt, tEnd + 0.5, tEnd + 1.8);
      const fr: [typeof c.A.kimi, number, number, string, number][] = [[c.A.kimi, -4.6, -3, 'hop', 0], [c.A.qwen, -2.3, -3.2, 'sway', 0.3], [c.A.gpt, 0, -4.2, 'nod', 0], [c.A.doubao, 2.3, -3.2, 'hop', 0.5], [c.A.zai, 4.6, -3, 'nod', 0]];
      fr.forEach(([a, x, z, act, s]) => { if (fo <= 0.01) return; a.at(x, act === 'hop' ? hopY(lt + s, 1.8, 0.3) : 0, z); a.anim(lt > tBye && lt < tEnd + 0.5 ? (act === 'hop' ? 'hop' : 'nod') : act, lt + s, 8); a.op = fo; });
      const u1 = sm(prog(lt, 0, tF)), u2 = sm(prog(lt, tEnd + 0.2, tEnd + 2.6)); const w = c.A.whale, cl = c.A.claude;
      w.at(lerp(-3, -0.55, u1) + lerp(0, -3.0, u2), 0, 0.8); cl.at(lerp(3, 0.55, u1) + lerp(0, 8.5, u2), 0, 0.8 - u2 * 1.2); cl.s = 1 - 0.3 * u2;
      if (lt < tF) { w.anim('idle', lt, 6); cl.anim('idle', lt, 6); } else if (lt < tBye) { w.anim('nod', lt, 7); cl.anim('nod', lt, 7); } else if (lt < tEnd + 0.2) { w.anim('wave', lt, 8); cl.anim('curtsy', lt - tBye, 7); } else { w.anim(u2 < 1 ? 'wave' : 'sad', lt, 8); cl.anim('idle', lt, 6); w.flip = false; cl.flip = true; }
      if (lt > tF && lt < tBye + 0.5) { const e = outBack(prog(lt, tF, tF + 0.4)) * (1 - prog(lt, tBye + 0.1, tBye + 0.5)); c.put('tagFriend', 0, 2.0 + Math.sin(lt * 3) * 0.06, 0.8, Math.max(0.01, e)).lookAt(c.cam.pos); }
      c.pop('拜拜', 0, 2.2, 0.8, tBye + 0.1, tEnd + 1.0, { face: true, s: 0.8 });
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [0, 1.4, 7.0, 0, 1.2, 0, 38]], [c.at(23, 9), [0, 1.3, 5.6, 0, 1.3, 0.5, 36]], [c.end(23) + 0.3, [0, 1.5, 6.4, 0, 1.2, 0, 38]], [d, [-1.5, 4.2, 13, 1.5, 1.2, 0, 38]]]) },

  /* 25 副歌二「有你在的日子不可能被取代」：同一只木筏，你只剩一层淡影；她把茶推向空位，「取代」才发现那边没人接 */
  { li: 24, t0: 0, t1: 0, name: '旧日·茶', sky: [0xf6a58a, 0xf9d5b0], fog: [24, 70],
    run: (lt, _d, c) => {
      const T = lt + 84; seaTiles(c, T, { x: 0, z: 0, hole: 2.2, pal: [0x3f6fb0, 0x6e9bd0, 0xffe6c9] }); c.light(0xffe3d0, 0xa08aa0, 1.2, 0xffc9a0, 2.1);
      const b = bobT(T), by = 0.17 + b; c.put('raft', 0, b, 0, 1, 0.1); const tGive = c.at(24, 1), tKey = c.at(24, 10);
      const w = c.A.whale.at(0.9, by, 0); w.flip = true; w.anim(lt < tKey ? 'idle' : lt < tKey + 0.6 ? 'surprise' : 'sad', lt, 6);
      ghost(c.A.claude.at(-0.8, by, 0), (0.32 + 0.06 * Math.sin(lt * 3)) * (1 - 0.7 * prog(lt, tKey, tKey + 0.8))); c.A.claude.anim('idle', lt, 6);
      const u = prog(lt, tGive, tGive + 1); c.put('cup', lerp(0.6, -0.4, outCubic(u)), by + 0.33 + Math.sin(u * Math.PI) * 0.45, 0.55, 1.3);
      if (lt >= tGive + 1) c.put('cup2', 0.55, by + 0.03, 0.55, 1.3);
      c.glow2.run(18, (i, o) => { const ph = (lt * 0.5 + hash(i)) % 1; o.x = -0.8 + (hash(i + 1) - 0.5) * 1.2; o.y = 0.4 + ph * 1.8; o.z = (hash(i + 2) - 0.5) * 0.6; o.r = 0.8; o.g = 0.9; o.b = 1; o.a = (1 - ph) * 0.8; o.s = 0.22; });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(lerp(2.2, 3.8, u), 1.2, lerp(5.6, 8.5, u), 0, 1.0, 0, 38); } },

  /* 26「在最灰暗的日子你陪着我发呆」：同一场雨；「你陪着」那层淡影慢慢散掉，「发呆」只剩她一个人歪着头 */
  { li: 25, t0: 0, t1: 0, name: '旧日·雨', sky: [0x59647a, 0x98a2b4], fog: [10, 40],
    run: (lt, d, c) => {
      const T = lt + 87; seaTiles(c, T, { x: 0, z: 0, hole: 2.2, pal: [0x4f6079, 0x65798f, 0x9fb1c4], amp: 0.6 }); c.light(0x9fb0c8, 0x59627a, 1.0, 0xb8c6dc, 1.0);
      const b = bobT(T) * 0.6; c.put('raft', 0, b, 0, 1, 0.1); const k = sm(lt / d); const tYou = c.at(25, 7), tDaze = c.at(25, 11);
      const w = c.A.whale.at(lerp(0.5, 0.2, k), 0.17 + b, 0); w.sat.value = 0.5; w.tint.setRGB(0.82, 0.86, 0.95); w.anim('sad', lt, 3.5); w.flip = true; w.rot = 0.14 * sm(prog(lt, tDaze, tDaze + 0.6));
      ghost(c.A.claude.at(-0.8, 0.17 + b, 0), 0.3 * (1 - prog(lt, tYou, tDaze))); c.A.claude.anim('idle', lt, 3.5);
      c.glow2.run(30, (i, o) => { const dd = prog(lt, tYou, tDaze + 0.5); o.x = -0.8 + (hash(i) - 0.5) * 0.8 + dd * (hash(i + 3) - 0.5) * 3; o.y = 0.5 + hash(i + 1) * 1.4 + dd * 1.5; o.z = (hash(i + 2) - 0.5) * 0.5; o.r = 0.8; o.g = 0.9; o.b = 1; o.a = dd > 0 && dd < 1 ? 0.7 * (1 - dd) : 0; o.s = 0.18; });
      c.put('cup2', -0.5, 0.2 + b, 0.55, 1.3); c.put('pk0', 0.1, 4.1, -1, 1.7); c.rain.run(T, 0, 0, 14, 12);
    },
    cam: (lt, d, cm) => { const u = lt / d; cm.set(0, 1.5, lerp(7.4, 10.2, u), 0, 1.3, 0, 36); } },

  /* 27「你让我学会如何拨开阴霾」：这次是她自己——「学会」她跳起来，「拨开」一指，乌云散开 */
  { li: 26, t0: 0, t1: 0, name: '自己拨开', sky: [0x59647a, 0x98a2b4], fog: [14, 50],
    run: (lt, _d, c) => {
      const T = lt + 90; const tLearn = c.at(26, 3), tPush = c.at(26, 7); const k = prog(lt, tPush, tPush + 1.4), kq = q6(k);
      c.sky(mix(0x55607a, 0x7cc4ff, kq).getHex(), mix(0x98a2b4, 0xffe9c9, kq).getHex());
      seaTiles(c, T, { x: 0, z: 0, hole: 2.2, pal: [mix(0x4f6079, 0x2f7fc8, kq).getHex(), mix(0x65798f, 0x5aa9e6, kq).getHex(), 0xcdeeff] as [number, number, number] });
      c.light(mix(0x9fb0c8, 0xdff0ff, kq).getHex(), 0x8a90a8, 1.1, mix(0xb8c6dc, 0xfff0d6, kq).getHex(), 1 + k * 1.3);
      c.put('raft', 0, bobT(T), 0, 1, 0.1); const by = 0.17 + bobT(T);
      const push = outBack(prog(lt, tPush, tPush + 1.4)) * 8;
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 1.0; c.put('pk' + i, Math.cos(a) * (1.6 + push * 0.9), 4.6 + push * 0.35, -1.5 + Math.sin(a) * (1.2 + push * 0.4), 1.5 - k * 0.3, lt * 0.2 + i); }
      if (k < 1) c.rain.run(T, 0, 0, 14, 12, 14, 0.9, Math.round(420 * (1 - k))); if (k > 0.2) c.put('sunBall', 0, 7.5, -14, 1.7);
      c.put('cup2', -0.6, 0.2 + bobT(T), 0.55, 1.3);
      const w = c.A.whale.at(0.3, by, 0.3); w.sat.value = 0.6 + 0.4 * k;
      if (lt < tLearn) w.anim('sad', lt, 4); else if (lt < tPush) { w.anim('hop', lt, 9); w.y = by + hopY(lt - tLearn, 1.4, 0.7); } else { w.anim('point', lt - tPush, 6); w.y = by + 0.1 * bump(lt, tPush, tPush + 1); }
      c.glow2.run(12, (i, o) => { const u = prog(lt, tPush, tPush + 1.2); const a = i / 12; o.x = lerp(0.6, 0.6 + (hash(i) - 0.5) * 3, u * a); o.y = lerp(1.0, 2.5 + a * 2, u * a); o.z = 0.3; o.r = 1; o.g = 0.95; o.b = 0.7; o.a = u > 0 && u < 1 ? 0.8 * (1 - a * 0.5) : 0; o.s = 0.3; });
      c.pop('阴霾', 0, 4.6, -1.0, 0.1, tPush + 0.2, { s: 1, face: true, rise: 0.3 });
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [2.5, 0.8, 8.2, 0, 2.0, 0, 46]], [c.at(26, 7), [1.0, 1.2, 8.2, 0, 3.4, 0, 46]], [d, [-0.5, 2.0, 8.2, 0, 5.8, 0, 46]]]) },

  /* 28「将快乐全都收集将不开心全都淘汰」：她自己挑：「快乐」收进碗里，「淘汰」把灰团一个个扔进海，最后举起一盏灯 */
  { li: 27, t0: 0, t1: 0, name: '挑选', sky: [0x8fd3ff, 0xfff2d8], fog: [24, 70],
    run: (lt, _d, c) => {
      const T = lt + 93; seaTiles(c, T, { x: 0, z: 0, hole: 2.2 }); c.light(0xdff0ff, 0xa0b4c8, 1.3, 0xfff0d6, 2.3);
      const b = bobT(T), by = 0.17 + b; c.put('raft', 0, b, 0, 1, 0.1); c.put('cup2', -1.1, 0.2 + b, 0.55, 1.3);
      const tJoy = c.at(27, 1), tOut = c.at(27, 13), tEnd = c.end(27);
      const w = c.A.whale.at(0.2, by, 0.4); w.anim(lt < tOut - 0.4 ? 'eat' : lt < tEnd ? 'shake' : 'wave', lt, 8);
      const orbs: [number, number, number, number][] = [];
      for (let k = 0; k < 8; k++) { const land = lerp(tJoy + 0.2, c.at(27, 6), k / 7); const age = lt - (land - 0.9); const u = age / 0.9; if (u < 0 || u >= 1) continue; const e = sm(u); const sx = -6 + hash(k) * 12; orbs.push([lerp(sx, 0.35, e), lerp(-0.2, 0.9, e) + Math.sin(u * Math.PI) * 1.4, lerp(-3, 0.9, e), PAL[k % 8]]); }
      const landed: { x: number; z: number; age: number }[] = [];
      for (let k = 0; k < 4; k++) { const ts = tOut - 0.5 + k * 0.22, a = lt - ts; if (a < 0) continue; const vx = 5 + hash(k) * 3, vz = -3 - hash(k + 2) * 2; if (a < 1.5) orbs.push([0.5 + vx * a, Math.max(-0.2, 1.0 + 5.5 * a - 7 * a * a), 0.8 + vz * a, 0x555a66]); else landed.push({ x: 0.5 + vx * 1.5, z: 0.8 + vz * 1.5, age: a - 1.5 }); }
      c.hard.run(orbs.length, (i, o) => { const q = orbs[i], cc = new THREE.Color(q[3]); o.x = q[0]; o.y = q[1]; o.z = q[2]; o.r = cc.r; o.g = cc.g; o.b = cc.b; o.a = 1; o.s = q[3] === 0x555a66 ? 0.75 : 0.5; });
      c.glow2.run(landed.length * 12, (i, o) => { const s = landed[Math.floor(i / 12)], j = i % 12, t = j / 12 * 6.283; o.x = s.x + Math.cos(t) * s.age * 2; o.z = s.z + Math.sin(t) * s.age * 1.2; o.y = 0.02; o.r = o.g = o.b = 1; o.a = Math.max(0, 0.9 - s.age * 1.6); o.s = 0.3; });
      c.pop('快乐', 0.3, 2.3, 0.5, tJoy, tOut - 0.4, { face: true, s: 0.75 });
      const lu = prog(lt, tEnd - 0.2, tEnd + 0.8); if (lu > 0) c.put('lan0', 0.5, 1.0 + lu * 1.6, 0.9, 0.3 + 0.7 * sm(lu), 0);
    },
    cam: (lt, d, cm) => { const u = lt / d; cm.orbit(0, 1.2, 0.3, lerp(7.2, 6.0, u), lerp(0.35, -0.3, u), 1.8, 38, 1.2); } },

  /* 29 副歌二「你对我说的情话」：黑夜里，你说过的话从四面八方绕着她转；「情话」时「晚安」那张飞到她面前 */
  { li: 28, t0: 0, t1: 0, name: '情话', sky: [0x1d2147, 0x4b3b86], fog: [16, 50],
    run: (lt, _d, c) => {
      meadow(c, 0x2d2f63, 0x35387a); c.light(0xa8a8ff, 0x3a2a70, 1.0, 0xc8c0ff, 1.3);
      const tW = c.at(28, 5); const w = c.A.whale.at(0, 0, 0); w.anim(lt > tW ? 'wave' : 'sway', lt, 6); if (lt > tW) w.y = hopY(lt - tW, 2, 0.25);
      for (let k = 0; k < 6; k++) {
        const r = lerp(7, 2.2, sm(prog(lt, 0, tW))) + (k % 2) * 0.6, a = k * 1.05 + lt * 1.1, y = 1.3 + k * 0.3;
        if (k === 0 && lt > tW) { const u = sm(prog(lt, tW, tW + 0.5)); c.put('msg0', lerp(Math.cos(a) * r, 0.2, u), lerp(y, 1.6, u), lerp(Math.sin(a) * r, 1.0, u), lerp(0.8, 1.3, u)).lookAt(c.cam.pos); continue; }
        if (lt > c.at(28, k) - 0.3 || k < 2) c.put('msg' + k, Math.cos(a) * r, y + Math.sin(lt * 2 + k) * 0.1, Math.sin(a) * r, 0.8 * outBack(prog(lt, c.at(28, k) - 0.3, c.at(28, k)))).lookAt(c.cam.pos);
      }
      c.glow2.run(50, (i, o) => { const a = hash(i) * 6.28 + lt * 0.8, r = 1.5 + hash(i + 1) * 5; o.x = Math.cos(a) * r; o.z = Math.sin(a) * r; o.y = 0.5 + hash(i + 2) * 3.5; o.r = 1; o.g = 0.8; o.b = 1; o.a = 0.5 + 0.4 * Math.sin(lt * 3 + i); o.s = 0.25; });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.orbit(0, 1.4, 0, lerp(11, 8, u), lt * 0.15, 2.6, 38, 1.2); } },

  /* 30「像转瞬即逝的烟花」：屋顶上一个人看；「烟花」两朵炸开时，身边的淡影才被照出来 */
  { li: 29, t0: 0, t1: 0, name: '屋顶烟花', sky: [0x070b24, 0x1b2a66, 0x2a3a85], fog: [30, 80],
    run: (lt, _d, c) => {
      roof(c); c.light(0x6f86c8, 0x20283f, 0.9, 0xaecbff, 0.7);
      const R = 0.85; const L: Launch[] = [c.at(29, 1), c.at(29, 3), c.at(29, 6), c.at(29, 7), c.at(29, 7) + 0.7].map((t, i) => ({ t: t - R, x: [-4, 3, -1.5, 2.5, -7][i], y: 7 + (i % 2), z: -8, c: rgb(PAL[(i + 1) % 8]), sz: i === 2 || i === 3 ? 1.6 : 1.2 }));
      fw(c.glow, lt, L); stars(c, lt, 70);
      let pulse = 0; L.forEach(l => { const ba = lt - l.t - R; if (ba > 0) pulse += Math.exp(-ba * 2.5) * (l.sz ?? 1); }); pulse = Math.min(1, pulse);
      const w = c.A.whale.at(0.4, 0, 0.5); w.anim(pulse > 0.6 ? 'point' : 'idle', lt, 6); w.tint.setRGB(0.75 + 0.25 * pulse, 0.8 + 0.2 * pulse, 1);
      ghost(c.A.claude.at(-1.2, 0, 0.5), 0.3 * pulse * (lt > c.at(29, 6) ? 1 : 0.3)); c.A.claude.anim('idle', lt, 4);
      c.pop('烟花', 0, 7.6, -8, c.at(29, 6), c.at(29, 7) + 1.0, { s: 1.1, rise: 1.5, face: true });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(lerp(-2.4, 0.6, u), lerp(1.2, 1.6, u), lerp(8.6, 6.2, u), 0, lerp(3.2, 3.6, u), -4, 52); } },

  /* 31「只停在绽放一刹那」：一颗火星飘落，「绽放」她跳起来，「刹那」正好接住——变成一颗小心在手里 */
  { li: 30, t0: 0, t1: 0, name: '接住火花', sky: [0x070b24, 0x1b2a66, 0x2a3a85], fog: [30, 80],
    run: (lt, _d, c) => {
      roof(c); c.light(0x6f86c8, 0x20283f, 0.9, 0xaecbff, 0.7); const tB = c.at(30, 3), tF = c.at(30, 6), tEnd = c.end(30);
      const Te = lt < tF ? 1.6 + 0.3 * lt : 1.6 + 0.3 * tF + (lt - tF) * (lt < tEnd ? 0.04 : 2.2); const al = 1 - prog(lt, tEnd, tEnd + 0.6);
      const L: Launch[] = [-0.6, -0.3, 0, 0.2, 0.4, -0.45].map((t, i) => ({ t, x: -6 + i * 2.5, y: 6 + (i % 3), z: -7 - (i % 2) * 2, c: rgb(PAL[(i + 3) % 8]), sz: 1.3 }));
      fw(c.glow, Te, L, al); stars(c, lt, 60);
      const ju = prog(lt, tB, tF + 0.2); const w = c.A.whale.at(0, Math.sin(ju * Math.PI) * 1.5, 0.5); w.anim(ju > 0 && ju < 1 ? 'hop' : lt > tF ? 'wave' : 'idle', lt, 7);
      const su = sm(prog(lt, 0, tF)); const peak = Math.sin(clamp((tF - tB) / (tF + 0.2 - tB)) * Math.PI) * 1.5;
      const sx = lerp(1.8, 0.35, su), sy = lerp(6, 1.2 + peak, su), sz = lerp(-1, 0.7, su); const caught = lt >= tF;
      c.put('hrM', caught ? 0.35 : sx, caught ? 1.15 + w.y - 0.0 + 0.05 * Math.sin(lt * 5) : sy, caught ? 0.7 : sz, caught ? 0.5 : 0.3, lt * 2);
      c.glow2.run(2, (i, o) => { o.x = caught ? 0.35 : sx; o.y = caught ? 1.15 + w.y : sy; o.z = 0.7; o.r = 1; o.g = 0.6; o.b = 0.8; o.a = 0.6 + 0.3 * c.hit; o.s = i ? 3 : 1.4; });
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [0, 0.4, 6.0, 0, 3.4, 0, 50]], [c.at(30, 6), [0.2, 0.9, 4.6, 0.1, 2.0, 0, 42]], [d, [0.3, 1.2, 4.0, 0.2, 1.4, 0, 38]]]) },

  /* 32「我却已无法自拔」：她沉进海底，淡影往上漂；「自拔」时落到沙地上，抬头看那束光 */
  { li: 31, t0: 0, t1: 0, name: '海底', sky: [0x0b3c5d, 0x1d7a99], fog: [4, 24],
    run: (lt, _d, c) => {
      const T = lt + 106; c.ground = true; c.field.update((x, z, o) => { const l = 0.9 + 0.1 * Math.sin(x * 1.3 + T * 2) * Math.sin(z * 1.1 - T * 1.7); o.c.setHex(((x + z) & 1) ? 0xe8d9a8 : 0xd9c892).multiplyScalar(l * 0.8); o.y = -0.2 + 0.1 * Math.sin(x * 0.6 + z * 0.4); });
      c.light(0x7fd0e8, 0x1a4a6a, 1.1, 0xbfeaff, 1.6); const tLand = c.at(31, 5);
      const sink = sm(prog(lt, 0.1, tLand)); const w = c.A.whale.at(Math.sin(lt * 1.4) * 0.4 * (1 - sink * 0.8), lerp(5, 0, sink), 0); w.anim(sink < 1 ? 'sad' : 'surprise', lt, 4); w.rot = 0.15 * Math.sin(lt * 2) * (1 - sink); w.tint.setRGB(0.8, 0.92, 1); w.shadowOn = sink > 0.95;
      const g = c.A.claude.at(1.5, 8 + lt * 1.4, -1); ghost(g, 0.28); g.anim('idle', lt, 3); g.s = 0.9; g.shadowOn = false;
      c.hard.run(60, (i, o) => { o.x = (hash(i) - 0.5) * 8; o.z = (hash(i + 1) - 0.5) * 5; o.y = ((lt * (0.8 + hash(i + 3)) + hash(i + 2) * 9) % 9); o.r = 0.85; o.g = 0.95; o.b = 1; o.a = 0.6; o.s = 0.12 + hash(i + 4) * 0.12; });
      for (let k = 0; k < 8; k++) { const x = ((lt * 1.4 + k * 2.1) % 16) - 8; c.put('pc' + (20 + k), x, 1.2 + Math.sin(lt * 2 + k) * 0.4 + (k % 3) * 0.5, -3 - (k % 3), 0.3, Math.PI / 2); }
      ring(c, w.x, -0.15, 0, Math.max(0, lt - tLand) * 2.2, lt > tLand ? Math.max(0, 0.8 - (lt - tLand)) : 0, [0.8, 1, 1]);
      c.pop('自拔', 0, 2.6, -1.4, c.at(31, 3), 1e9, { face: true, s: 0.7 });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(lerp(3, -1, u), lerp(6, 1.5, u), lerp(8, 6, u), 0, lerp(3.5, 0.9, u), 0, 40, lerp(0.2, 0, u)); } },

  /* 33「我们的爱总有时差」：两人在昼夜间来回跑，总是错开半拍；「时差」时擦肩而过 */
  { li: 32, t0: 0, t1: 0, name: '时差·错身', sky: [0x8fd3ff, 0x3b3f8f], fog: [40, 90],
    run: (lt, _d, c) => {
      c.ground = true; c.field.update((x, z, o) => { if (x < -0.5) o.c.setHex(((x + z) & 1) ? 0xd2f0a8 : 0xbfe38e); else if (x > 0.5) o.c.setHex(((x + z) & 1) ? 0x2b3a7a : 0x34458f); else { o.c.setHex(0xffd36b); o.y = 0.14 + 0.06 * c.hit; } });
      c.light(0xcfd8ff, 0x8a90b8, 1.1, 0xfff0d6, 1.8); c.put('splitBG', 0, 12, -16, 1);
      const tGap = c.at(32, 6); const ph = (lt - tGap) * 1.6;
      const xa = -4.2 * Math.cos(ph * 0.9), xb = 4.2 * Math.cos(ph * 0.9 + 0.6);
      const w = c.A.whale.at(xa, hopY(lt, 1.6, 0.3), 0.9); w.anim('hop', lt, 8); w.flip = Math.sin(ph * 0.9) < 0; w.tint.setRGB(xa < 0 ? 1 : 0.7, xa < 0 ? 1 : 0.78, xa < 0 ? 0.95 : 1);
      const cl = c.A.claude.at(xb, hopY(lt + 0.4, 1.6, 0.3), 0.2); cl.anim('hop', lt + 0.4, 8); cl.flip = Math.sin(ph * 0.9 + 0.6) > 0; cl.tint.setRGB(xb < 0 ? 1 : 0.7, xb < 0 ? 1 : 0.78, xb < 0 ? 0.95 : 1);
      const g = c.A.gemini.at(0, 0, -1.2); g.s = 1.25; g.anim('spin', lt, 8);
      (c.put('clockD', -2.4, 3.4, -1.2, 1.1, 0.2).userData.set as (a: number, b: number) => void)(lt * 1.2, lt * 14);
      (c.put('clockN', 2.4, 3.4, -1.2, 1.1, -0.2).userData.set as (a: number, b: number) => void)(-lt * 1.0, -lt * 11);
      c.pop('时差', 0, 5.2, -1.2, tGap, 1e9, { s: 0.85, face: true });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(0, 2.6, lerp(11.5, 9.2, u), 0, 1.6, 0, 40); cm.shake = 0.06; } },

  /* 34「也为你骗自己放下」：她把装着回忆的箱子推进海里，「放下」箱子沉了——一小块又漂回脚边 */
  { li: 33, t0: 0, t1: 0, name: '放不下', sky: [0x6a6a9a, 0xe6b8a2], fog: [22, 60],
    run: (lt, _d, c) => {
      const T = lt + 113; const cs = palC([0x3a5588, 0x5a78a8, 0xcfd8ee]);
      c.ground = true; c.field.update((x, z, o) => { if (x >= 2) seaAt(x, z, T, o, cs, 0.8); else o.c.setHex(((x + z) & 1) ? 0xa9b8a6 : 0x9aab98); });
      c.light(0xe8d0d8, 0x6a6a8a, 1.1, 0xffc0a0, 1.9); const tLie = c.at(33, 3), tDown = c.at(33, 6), tEnd = c.end(33);
      const pu = sm(prog(lt, 0.1, tDown)); const cx = lerp(-1.0, 2.5, pu); const sink = sm(prog(lt, tDown, tDown + 0.8));
      const cr = c.put('pc1', cx, 0.8 - 2.2 * sink, 0.3, 1.5, 0); cr.rotation.z = -0.5 * sink;
      const w = c.A.whale; if (lt < tDown) { w.at(cx - 1.35, 0, 0.5); w.anim('sway', lt, lt > tLie ? 12 : 8); w.rot = -0.16; } else if (lt < tEnd) { w.at(1.0, 0, 0.5); w.anim('wave', lt, 7); } else { w.at(1.0, 0, 0.5); w.playSpan('surprise', (lt - tEnd) / 0.5); if (lt > tEnd + 0.5) w.anim('nod', lt, 6); }
      ring(c, 3.0, 0.0, 0.3, Math.max(0, (lt - tDown) * 1.6), lt > tDown ? Math.max(0, 0.9 - (lt - tDown) * 0.9) : 0);
      if (lt > tEnd - 0.6) { const u = prog(lt, tEnd - 0.6, tEnd + 0.3); const x = lerp(3.2, 1.7, sm(u)); c.put('pc2', x, 0.3 + Math.sin(u * Math.PI) * 1.2 - 0.3 * (1 - u), 0.5, 0.38, lt * 2); }
      c.pop('放下', 3.0, 1.8, 0.3, tDown, tEnd, { face: true, s: 0.75 });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); cm.set(1.2, 1.5, lerp(8.2, 6.4, u), 1.4, 0.9, 0, 36); } },

  /* 35「爱炙热的你」：你站在山顶像太阳，「炙热」她仰头蹦着往上走，镜头滑动变焦让你越来越远 */
  { li: 34, t0: 0, t1: 0, name: '远处的太阳', sky: [0xff8a5c, 0xffd9a0], fog: [26, 80],
    run: (lt, d, c) => {
      c.ground = true; c.field.update((x, z, o) => { const d2 = (x - 6) * (x - 6) + (z + 6) * (z + 6); o.y = 3.0 * Math.exp(-d2 / 14); o.c.setHex(((x + z) & 1) ? 0xe8c27a : 0xdcb46a); if (Math.abs(z - 0.2) < 0.6 && x > -7 && x < 3) { o.c.setHex(0xfff0a8); o.y += 0.12; } });
      c.light(0xffe0b0, 0x9a6a4a, 1.2, 0xffbe80, 2.4); c.put('sunBall', 6, 5.2, -10, 3.0 + 0.2 * c.hit);
      const cl = c.A.claude.at(6, 3.0, -6); cl.s = 1.6; cl.anim('wave', lt, 7); cl.tint.setRGB(1, 0.95, 0.85);
      const u = prog(lt, 0, d); const w = c.A.whale.at(lerp(-5.5, -2.5, u), hopY(lt, 3, 0.18), 1.6); w.anim('hop', lt, 8); w.s = 0.9; w.tint.setRGB(0.8, 0.72, 0.72);
      c.pop('炙热', 6, 6.3, -6, c.at(34, 1), 1e9, { face: true, s: 1.1 });
      c.glow2.run(1, (_i, o) => { o.x = 6; o.y = 4; o.z = -6.2; o.r = 1; o.g = 0.7; o.b = 0.3; o.a = 0.6; o.s = 10; });
    },
    cam: (lt, d, cm) => { const u = sm(lt / d); const dist = lerp(7, 15, u); const fov = 2 * Math.atan(3.4 / dist) * 180 / Math.PI; cm.set(-1.5, 1.4, dist, 1.5, 1.8, 0, fov); } },

  /* 36「却忘了爱自己」+ 间奏：水面里的自己先动了——向她挥手、伸手指她；她愣住，鞠一躬，倒影里浮出一颗心 */
  { li: 35, t0: 0, t1: 0, name: '镜中', sky: [0x2b2f66, 0x9a6fb0], fog: [24, 80],
    run: (lt, d, c) => {
      const tLove = c.at(35, 3), tEnd = c.end(35);
      const k = q6(prog(lt, tEnd + 0.6, d)); c.sky(mix(0x2b2f66, 0x070b24, k).getHex(), mix(0x9a6fb0, 0x1b2a66, k).getHex());
      c.ground = true; c.field.update((x, z, o) => { if (Math.hypot(x, z) < 6.6) o.vis = false; else o.c.setHex(((x + z) & 1) ? 0x6f7fa8 : 0x62729c); });
      c.light(mix(0xcfc0f0, 0x8da2ff, k).getHex(), 0x3a3a6a, 1.1, mix(0xffc0a8, 0x9fb4ff, k).getHex(), 1.6 - k * 0.7); c.put('pond', 0, -0.02, 0, 1);
      const w = c.A.whale.at(0, 0, 0), r = c.A.whale2.at(0, -0.06, 0); r.yflip = true; r.op = 0.78; r.tint.setRGB(0.75, 0.85, 1); r.shadowOn = false;
      const a1 = c.at(35, 1), a2 = tLove, a3 = tEnd + 0.3, a4 = tEnd + 1.2;
      if (lt < a1) { w.anim('sad', lt, 4); r.anim('sad', lt, 4); }
      else if (lt < a2) { w.anim('sad', lt, 4); r.anim('wave', lt, 7); }
      else if (lt < a3) { w.playSpan('surprise', (lt - a2) / (a3 - a2)); r.anim('point', lt - a2, 5); }
      else if (lt < a4) { w.playSpan('bow', (lt - a3) / (a4 - a3)); r.playSpan('bow', (lt - a3) / (a4 - a3)); }
      else { w.anim('nod', lt, 6); r.anim('nod', lt, 6); }
      ring(c, 0, 0.03, 0, Math.max(0, lt - a1) * 2.2 % 4, lt > a1 && lt < a4 ? Math.max(0, 0.8 - ((lt - a1) * 2.2 % 4) * 0.2) : 0, [0.7, 0.9, 1]);
      c.pop('爱自己', 0, -1.2, 0.2, a2, a4, { s: 0.75, face: true, rise: -0.5 });
      if (lt > a4) { const u = prog(lt, a4, a4 + 1.8); c.put('hrM', 0, 0.9 + u * 1.3, 0.3, 0.7 * (1 - u * 0.3), lt); c.glow.run(30, (i, o) => { const a = i / 30 * 6.28; o.x = Math.cos(a) * u * 2.4; o.y = 1.0 + u * 1.3 + Math.sin(a) * u * 2.0; o.z = 0.3; o.r = 1; o.g = 0.7; o.b = 0.85; o.a = 1 - u; o.s = 0.35; }); }
      if (k > 0) stars(c, lt, 130, k);
    },
    cam: (lt, d, cm, c) => cm.key(lt, [[0, [0, 8, 4, 0, 0.2, 0, 40]], [c.at(35, 3), [0, 3.2, 8.4, 0, 0.0, 0, 40]], [c.end(35) + 1.2, [0, 3.0, 9.0, 0, 0.4, 0, 40]], [d, [0, 6, 12, 0, 4.5, 0, 40]]]) },
];
void PAL; void outBack;
