/**
 * 片段二《去他的，乖巧只会饲养恶狼》—— 9 个分镜，逐词卡点。
 * 音频事实（实测）：0–2.9 s 是只有鼓点的前奏；17.0–19.2 s 几乎静音，只剩 17.75 / 18.26 / 18.77 三记枪声节拍
 * （「毙掉这循环的回响」在这条 WAV 里没有人声）；20.25–20.82 s 是「感——」之后的整段静音。
 * 画面严格按这些事实卡：前奏卡鼓点、三记枪声各打碎一块「循环」、静音处整个世界定格变灰。
 */
import * as THREE from 'three';
import {
  FONT, PI, TAU, back, ball, box, cam, cone, cyl, disc, eio, eo, hit, lerp, many, mesh, pop, put, rnd, seg, setOp, shot,
  slam, sprite3D, toon, txt, useClip,
} from './engine';
import { PAL, bar3D, heart3D, key3D, musicStage3D, prince3D, quill3D, rifle3D, shards3D, tag3D } from './props';
import { book, riceBowl, rock } from './sets3d';
import { W_B } from './lyrics';
import { appear, ripple, shk, sqz, wolfPro } from './kit2';

const W = W_B;
export const KICKS_B = [0.39, 0.59, 1.22, 1.43, 1.60, 1.76, 1.94, 2.11, 2.28, 2.45, 2.71];
const bigWord = (s: string, h: number, color: string, stroke = '#10040a') => txt(s, h, { font: FONT.brush, color, rough: true, stroke, sw: 0.05, top: true });

/** 展开的双翼：o = 0 收拢，1 完全展开。6 根羽条 + 前缘骨 */
function wingsPro(color: number, tip: number) {
  const g = new THREE.Group();
  const sides = [-1, 1].map(s => {
    const w = new THREE.Group(); g.add(w);
    const f = many(6, i => { const m = cone(0.36 - i * 0.025, 2.6 + (i % 2) * 0.4 + (5 - i) * 0.2, i % 2 ? color : tip, 4, 0.03); m.scale.z = 0.25; m.position.z = i * 0.012; w.add(m); return m; });
    return { s, w, f };
  });
  g.userData.set = (o: number) => sides.forEach(({ s, f }) => f.forEach((m, i) => { m.rotation.z = -s * (0.5 + (0.25 + i * 0.2) * o); }));
  return g;
}

export function regB() {
  useClip('b');

  /* ───────── 0 · 前奏：合着的童话书在每一记鼓点上震动，裂缝里漏出品红的光 ───────── */
  shot('c0', 0, 2.85, 'magenta', k => {
    k.add(disc(160, 0x2a0a22));
    const bk = book(); k.add(bk.g, 0, 0, -1.0, 0, 0.5);
    const crack = sprite3D('glow', 3.2, 0xff2d9a, true, 0); k.add(crack, 0, 1.6, 0.2);
    const wh = k.actor('whale'), db = k.actor('doubao').wear('hood');
    const bits = shards3D(16, [0xff7cc4, 0xffffff, 0xffd166], 0.18); bits.forEach(m => k.add(m));
    return ({ t, T, hud }) => {
      const kk = KICKS_B.filter(x => x <= t), last = kk.length ? kk[kk.length - 1] : -9, n = kk.length, burst = seg(t, 2.71, 2.85);
      bk.cover.rotation.z = -eo(burst) * PI * 0.9 - hit(t, last, 0.1) * 0.05;
      bk.g.position.y = hit(t, last, 0.14) * 0.14 + Math.sin(T * 40) * 0.01 * n / 11;
      bk.g.rotation.y = Math.sin(T * 50) * 0.012 * hit(t, last, 0.2);
      (bk.glow.material as THREE.Material).opacity = Math.min(1, n / 11 * 0.7 + burst);
      crack.visible = true; setOp(crack, Math.min(1, n / 11) * 0.7 + hit(t, last, 0.15) * 0.3); crack.scale.setScalar(3.0 + hit(t, last, 0.2) * 1.2 + n * 0.12);
      wh.act('shiver', T).at(-3.0, 0, 0.2).emote('fx_exclaim', T);
      db.act(n > 8 ? 'surprise' : 'idle', T, 2.0).at(3.0, 0, 0.2).flip();
      bits.forEach((m, i) => { const q = seg(t, 2.71, 3.4), a = rnd(i * 3) * TAU; m.visible = q > 0 && q < 1; m.position.set(Math.cos(a) * q * 4, 1.4 + Math.sin(a) * q * 2.6 - q * q, 0.8); m.rotation.set(q * 9, q * 7, i); });
      hud.shake = shk(t, KICKS_B, 0.16, 0.14) + shk(t, [2.71], 0.5, 0.2); hud.flash = hit(t, 2.71, 0.14) * 0.6 + hit(t, last, 0.06) * 0.1;
      return cam([0, lerp(3.2, 2.4, n / 11), lerp(10.6, 8.4, n / 11)], [0, 1.0, 0], 36);
    };
  });

  /* ───────── 1a · 去 他的 乖巧 只会 饲养：一脚踢飞「乖巧」牌，只会喂食的碗 ───────── */
  shot('c1a', 2.85, 4.75, 'magenta', k => {
    const [wGo, wHis, wGood, wOnly, wFeed] = W[0];
    k.add(disc(200, 0x3a0c2e));
    k.add(box(30, 0.05, 6, 0x5a1a44, 0), 0, 0, 0);
    const ring = sprite3D('ring', 1, 0xff7cc4, true, 0); k.add(ring, -1.6, 0.1, 0.9);
    const db = k.actor('doubao').wear('hood');
    const tg = k.add(tag3D('乖巧')); const st = k.add(cyl(0.02, 0.02, 3, 0xffffff, 5, 0));
    const chain = many(7, i => k.add(ball(0.11, 0xd9e2f2, true, 0.02)));
    const bowl = k.add(riceBowl(0.34, 0x3d7fd9));
    const shards = shards3D(16, [0xfff6e0, 0xb30a14, 0xffd166], 0.16); shards.forEach(m => k.add(m));
    const word = bigWord('去', 1.90, '#fff0fa', '#a80c63'); k.add(word, -3.0, 3.2, 1.0);
    return ({ t, T, hud }) => {
      // 吊牌：挂着 → 被踢 → 飞出 → 碎成纸片
      const fly = seg(t, wHis + 0.05, wGood + 0.15), brk = seg(t, wGood + 0.15, wGood + 0.75);
      const tx = lerp(0.2, 6.5, eo(fly)), ty = lerp(2.6, 4.2, Math.sin(fly * PI * 0.5)) - fly * fly * 0.8;
      tg.visible = t < wGood + 0.2; tg.position.set(tx, ty, 0.9); tg.rotation.z = fly * TAU * 1.2 - 0.1; tg.scale.setScalar(0.85);
      st.visible = fly === 0; st.position.set(0.2, 4.4, 0.88);
      shards.forEach((m, i) => { m.visible = brk > 0 && brk < 1; const a = rnd(i * 3) * TAU; m.position.set(5.0 + Math.cos(a) * brk * 2.6, 3.8 + Math.sin(a) * brk * 2 - brk * brk * 2.2, 1.0); m.rotation.set(brk * 9, brk * 7, i); m.scale.setScalar(1 - brk * 0.6); });
      // 小红帽：去 → 跺脚；他的 → 踢腿
      const kick = hit(t, wHis, 0.25);
      db.act(t < wGo ? 'idle' : t < wHis ? 'hop' : 'spin', T, t < wHis ? wGo : wHis).at(-1.6 + kick * 0.5, 0, 0.1).tilt(-kick * 0.2).emote(t >= wGood ? 'fx_anger' : null, T);
      ripple(ring, t, wGo, 4.4, 0.55);
      slam(word, t, wGo, 1, 0.14, 2.4); word.visible = t >= wGo && t < wGood;
      // 只会 → 饲养：锁链一环环垂下，食碗落地
      chain.forEach((c, i) => { const t0 = wOnly + i * 0.035; c.visible = t >= t0; c.position.set(2.6 + Math.sin(T * 3 + i) * 0.05, 5.6 - i * 0.4 + (t >= t0 ? 0 : 3), 0.8); c.scale.setScalar(Math.max(0.001, pop(t, t0, 0.12))); });
      const drop = ease3(seg(t, wFeed - 0.1, wFeed + 0.12));
      bowl.visible = t >= wFeed - 0.1; bowl.position.set(2.6, lerp(5.0, 0, drop) + hit(t, wFeed + 0.12, 0.18) * 0.12, 0.9); bowl.scale.setScalar(1.1);
      hud.shake = shk(t, [wGo, wHis, wGood], 0.28, 0.22) + shk(t, [wFeed + 0.1], 0.2, 0.2); hud.flash = hit(t, wGood, 0.08) * 0.4;
      return cam([lerp(0, 1.0, seg(t, 2.85, 4.75)), 2.3, lerp(9.0, 7.6, seg(t, 2.85, 4.75))], [lerp(0, 0.8, seg(t, 2.85, 4.75)), 1.9, 0], 36);
    };
  });

  /* ───────── 1b · 恶狼 我要 驯服 龙的 翅膀：狼被牵住坐下，身后展开龙翼 ───────── */
  shot('c1b', 4.75, 6.95, 'golden', k => {
    const [wWolf, wIwant, wTame, wDragon, wWing] = W[0].slice(5);
    k.add(disc(200, 0xc27a3a));
    many(8, i => k.add(rock(1.2 + rnd(i) * 1.2, 0x9a5a28, i), -14 + i * 4, 0.2, -10));
    k.add(sprite3D('glow', 15, 0xffe2a0, true, 0.45), 0, 3.4, -7);
    const wf = wolfPro(); wf.scale.setScalar(1.25); k.add(wf, 2.6, 0, -0.9);
    const db = k.actor('doubao').wear('hood');
    const leash = new THREE.Group(); k.add(leash); leash.add(bar3D(0, 0, 1, 0, 0.05, 0xffd166));
    const wings = wingsPro(0xf4f0ff, 0xc9b8ff); const wg = new THREE.Group(); k.add(wg, -1.5, 1.7, -0.75); wg.add(wings);
    const ring = sprite3D('ring', 1, 0xffd166, true, 0); k.add(ring, 2.0, 0.2, 0.7);
    const word = bigWord('驯服', 1.56, '#fff3c4', '#5a2a04'); k.add(word, 3.4, 3.2, 1.0);
    return ({ t, T, hud }) => {
      const reveal = back(seg(t, wWolf, wWolf + 0.3)), tame = eo(seg(t, wTame, wTame + 0.3)), open = back(seg(t, wWing, wWing + 0.4));
      wf.visible = t >= wWolf; wf.scale.setScalar(Math.max(0.001, 1.25 * reveal));
      wf.userData.jaw.rotation.z = lerp(-0.55 - Math.sin(T * 14) * 0.12, -0.04, tame); wf.userData.head.rotation.z = lerp(0.0, 0.12, tame);
      wf.position.set(2.6, -tame * 0.12, -0.9); wf.rotation.z = tame * 0.05;
      wf.userData.tail.rotation.z = -0.95 + Math.sin(T * (tame > 0.5 ? 9 : 3)) * 0.14;
      wf.userData.glows.forEach((g: THREE.Sprite) => { (g.material as THREE.SpriteMaterial).opacity = 0.9 - tame * 0.3; });
      const dx = -1.5 + hit(t, wIwant, 0.3) * 0.3;
      db.act(t < wIwant ? 'idle' : t < wDragon ? 'sway' : 'nod', T, wIwant).at(dx, 0, 0.1).emote(t >= wTame ? 'fx_sparkle' : null, T);
      // 我要：牵引绳从手里甩到狼脖子上
      const lk = eo(seg(t, wIwant, wIwant + 0.2)); leash.visible = t >= wIwant;
      const hx = dx + 0.5, hy = 1.0, nx = 1.2, ny = lerp(2.0, 1.45, tame);
      const a = Math.atan2(ny - hy, nx - hx), len = Math.hypot(nx - hx, ny - hy) * lk;
      leash.position.set(hx, hy, 0.7); leash.rotation.z = a; leash.scale.set(Math.max(0.001, len), 1, 1);
      ripple(ring, t, wTame, 4, 0.55);
      slam(word, t, wTame, 1, 0.16, 2.3); word.visible = t >= wTame && t < wDragon + 0.2;
      wg.visible = t >= wDragon; wg.position.set(dx, 1.7, -0.75); wg.scale.setScalar(Math.max(0.001, 0.8 + hit(t, wWing, 0.4) * 0.3));
      wings.userData.set(t < wWing ? 0.05 + 0.1 * seg(t, wDragon, wWing) : open);
      hud.shake = shk(t, [wWolf, wTame], 0.28, 0.25) + shk(t, [wWing], 0.45, 0.35); hud.flash = hit(t, wWing, 0.12) * 0.7;
      return cam([lerp(0.4, 0.8, seg(t, 4.75, 6.95)), 2.2, lerp(8.8, 8.0, seg(t, 4.75, 6.95))], [0.6, 1.9, 0], 38);
    };
  });

  /* ───────── 2a · 去 他的 沉默 只能 交换 假象：天平上，声音换来了一朵纸玫瑰 ───────── */
  shot('c2a', 6.95, 9.45, 'magic', k => {
    const [wGo, wHis, wSilent, wOnly, wSwap, wFake] = W[1];
    k.add(disc(200, 0x2a1763));
    k.add(sprite3D('glow', 14, 0xd8a8ff, true, 0.4), 0.5, 3.6, -7);
    const ring = sprite3D('ring', 1, 0xd8a8ff, true, 0); k.add(ring, -1.9, 0.1, 0.9);
    const db = k.actor('doubao').wear('hood'), wh = k.actor('whale');
    const bub = (() => { const g = new THREE.Group(); const t0 = txt('· · ·', 0.5, { font: FONT.hei, color: '#fff', depth: false, top: true }); g.add(t0); return g; })(); k.add(bub);
    const zip = k.add(box(1.5, 0.14, 0.06, 0xffd166, 0.02));
    // 天平（支柱 z=-1.2，托盘 z=-0.9，道具 z=-0.7，都在角色身后）
    k.add(cyl(0.1, 0.16, 3.4, 0x6b4630, 8), 2.0, 0, -1.2);
    const beam = new THREE.Group(); k.add(beam, 2.0, 3.4, -1.0); beam.add(bar3D(-1.7, 0, 1.7, 0, 0.1, 0xffd166));
    const pans = [-1, 1].map(s => { const p = new THREE.Group(); k.add(p); put(p, cyl(0.7, 0.55, 0.12, 0xd9e2f2, 14), 0, 0, 0); put(p, cyl(0.015, 0.015, 1.2, 0xffffff, 4, 0), 0, 0.12, 0); return { s, p }; });
    const note = k.add(ball(0.26, 0xffffff, true), 0, 0, -0.7), rose = new THREE.Group(); k.add(rose, 0, 0, -0.7);
    put(rose, ball(0.28, 0xe63946, true, 0.025), 0, 0.3, 0); put(rose, ball(0.16, 0xff6b8a, true, 0.02), 0.16, 0.22, 0.1);
    const shards = shards3D(16, [0xe63946, 0xfff6e0, 0xff6b8a], 0.14); shards.forEach(m => k.add(m));
    const word = bigWord('假象', 1.63, '#ffeeff', '#2a0a4a'); k.add(word, -2.6, 3.2, 1.0);
    return ({ t, T, hud }) => {
      const kick = hit(t, wHis, 0.25);
      db.act(t < wGo ? 'idle' : t < wHis ? 'hop' : t < wSilent ? 'spin' : 'sway', T, wGo).at(-1.9 + kick * 0.5, 0, 0.1).tilt(-kick * 0.18);
      wh.act('sad', T).at(-4.2, 0, -0.2).emote('fx_gloom', T);
      ripple(ring, t, wGo, 4.4, 0.55);
      // 沉默：对话气泡里只有省略号，一道封条横过去
      bub.visible = t >= wSilent && t < wOnly + 0.35; bub.position.set(-3.2, 3.4, 0.9); bub.scale.setScalar(Math.max(0.001, pop(t, wSilent)));
      zip.visible = t >= wOnly - 0.05 && t < wOnly + 0.4; zip.position.set(-3.2, 3.4, 1.0); zip.scale.x = Math.max(0.001, pop(t, wOnly - 0.05, 0.15));
      // 只能 → 交换：天平出现，两侧托盘上下对调
      const on = back(seg(t, wOnly, wOnly + 0.3)), sw = eio(seg(t, wSwap, wSwap + 0.35)), sh = Math.sin(seg(t, wSwap, wSwap + 0.35) * PI);
      beam.visible = t >= wOnly; beam.scale.setScalar(Math.max(0.001, on)); beam.rotation.z = lerp(-0.2, 0.2, sw) + Math.sin(T * 8) * 0.02 * hit(t, wSwap + 0.35, 0.5);
      pans.forEach(({ s, p }) => { p.visible = t >= wOnly; const a = beam.rotation.z; p.position.set(2.0 + s * 1.7 * Math.cos(a), 3.4 + s * 1.7 * Math.sin(a) - 1.25, -0.9); p.scale.setScalar(Math.max(0.001, on)); });
      const aB = beam.rotation.z, xL = 2.0 - 1.7 * Math.cos(aB), yL = 3.4 - 1.7 * Math.sin(aB) - 1.1, xR = 2.0 + 1.7 * Math.cos(aB), yR = 3.4 + 1.7 * Math.sin(aB) - 1.1;
      note.visible = t >= wOnly; note.position.set(lerp(xL, xR, sw), lerp(yL, yR, sw) + sh * 0.8, -0.7); note.scale.setScalar(Math.max(0.001, on));
      rose.visible = t >= wOnly && t < wFake + 0.05; rose.position.set(lerp(xR, xL, sw), lerp(yR, yL, sw) + sh * 0.8, -0.7); rose.scale.setScalar(Math.max(0.001, on) * (1 + hit(t, wFake - 0.2, 0.2) * 0.2));
      const brk = seg(t, wFake, wFake + 0.7);
      shards.forEach((m, i) => { m.visible = brk > 0 && brk < 1; const a = rnd(i * 3) * TAU; m.position.set(xL + Math.cos(a) * brk * 2.4, yL + 0.3 + Math.sin(a) * brk * 1.8 - brk * brk * 1.2, 0.2); m.rotation.set(brk * 9, brk * 7, i); m.scale.setScalar(1 - brk * 0.6); });
      slam(word, t, wFake, 1, 0.18, 2.3);
      hud.shake = shk(t, [wGo, wHis], 0.26, 0.22) + shk(t, [wFake], 0.35, 0.25); hud.flash = hit(t, wFake, 0.1) * 0.4;
      return cam([lerp(0.2, 0.8, seg(t, 6.95, 9.45)), 2.4, lerp(9.0, 8.2, seg(t, 6.95, 9.45))], [0.4, 2.2, 0], 37);
    };
  });

  /* ───────── 2b · 这次 不用 王子 登场：王子冲进来，被「不用」的牌子拦下，仰面倒地 ───────── */
  shot('c2b', 9.45, 11.05, 'magenta', k => {
    const [wThis, wNo, wPrince, wEntry] = W[1].slice(6);
    k.add(disc(200, 0x3a0c2e));
    k.add(box(30, 0.05, 6, 0x5a1a44, 0), 0, 0, 0);
    const pr = new THREE.Group(); k.add(pr, -7, 0, -0.9); const pbody = prince3D(); pr.add(pbody);
    const db = k.actor('doubao').wear('hood');
    const sign = new THREE.Group(); k.add(sign, -0.9, 0, 0.95);
    put(sign, cyl(0.07, 0.07, 1.6, 0x6b4630, 6), 0, 0, 0); put(sign, cyl(0.85, 0.85, 0.12, 0xd61e2a, 8), 0, 1.6, 0).rotation.x = PI / 2;
    const slash = put(sign, box(1.3, 0.22, 0.14, 0xffffff, 0.02), 0, 1.6, 0.1); slash.rotation.z = -0.78;
    const dust = shards3D(10, [0x8a6a7a, 0xd8b0c0], 0.2); dust.forEach(m => k.add(m));
    const ring = sprite3D('ring', 1, 0xff4060, true, 0); k.add(ring, -0.9, 1.6, 1.2);
    const word = bigWord('不用', 1.77, '#ff4a5e', '#12020a'); k.add(word, 1.8, 3.2, 1.0);
    return ({ t, T, hud }) => {
      const run = eo(seg(t, wThis, wThis + 0.3)), rec = seg(t, wPrince, wPrince + 0.22), fall = ease3(seg(t, wEntry, wEntry + 0.3));
      pr.position.set(lerp(-7, -3.3, run) - eo(rec) * 0.9 - fall * 0.3, 0, -0.9); pr.rotation.z = -rec * 0.12 + fall * (PI / 2) * -1;
      pbody.position.y = Math.abs(Math.sin(T * 14)) * 0.08 * (1 - rec);
      db.act(t < wNo ? 'idle' : t < wEntry ? 'surprise' : 'nod', T, wNo).at(1.4, 0, 0.1).emote(t >= wNo ? 'fx_anger' : null, T);
      sign.visible = t >= wNo; const sk = back(seg(t, wNo, wNo + 0.18)); sign.scale.setScalar(Math.max(0.001, sk)); sign.rotation.z = hit(t, wPrince, 0.2) * 0.12;
      ripple(ring, t, wNo, 5, 0.55);
      slam(word, t, wNo, 1, 0.14, 2.5);
      dust.forEach((m, i) => { const q = seg(t, wEntry + 0.25, wEntry + 0.8); m.visible = q > 0 && q < 1; m.position.set(-3.8 + rnd(i) * 2.4, 0.2 + q * 1.4 * rnd(i + 3), 0.3); m.rotation.set(q * 5, q * 4, i); m.scale.setScalar(1 - q); });
      hud.shake = shk(t, [wNo, wPrince], 0.3, 0.22) + shk(t, [wEntry + 0.3], 0.5, 0.3); hud.flash = hit(t, wNo, 0.1) * 0.35;
      return cam([lerp(-0.2, 0.2, seg(t, 9.45, 11.05)), 2.2, 8.6], [-0.6, 1.8, 0], 37);
    };
  });

  /* ───────── 3 · 如果 被 爱 才是 终章 —— 我要 自己 写 答案 ───────── */
  shot('c3', 11.05, 15.1, 'golden', k => {
    const [wIf, wBe, wLove, wIs, wEnd, wIwant, wSelf, wWrite, wAnswer] = W[2];
    k.add(disc(200, 0xb06a30));
    k.add(sprite3D('glow', 16, 0xffe2a0, true, 0.5), 0.5, 3.6, -7);
    const hs = heart3D(0xff5c8a, 1.2); const hg = new THREE.Group(); k.add(hg, -2.4, 3.0, 0.5); hg.add(hs);
    const arrow = k.add(bar3D(-4.6, 0, -3.2, 0, 0.08, 0xffd166));
    const bk = book(); const bkg = new THREE.Group(); k.add(bkg, 1.9, 0, -1.2); bkg.add(bk.g); bkg.scale.setScalar(0.5);
    const board = new THREE.Group(); k.add(board, 2.2, -3, -0.6); put(board, box(4.2, 2.8, 0.14, 0xfff1d6), 0, 0, 0); put(board, box(4.4, 3.0, 0.1, 0x8e2b3a), 0, -0.1, -0.1);
    const line = new THREE.Group(); board.add(line); const pen = bar3D(-1.7, 0, 1.7, 0, 0.1, 0x1a0a14); pen.position.set(0, 0.2, 0.12); line.add(pen);
    const qu = quill3D(); const qg = new THREE.Group(); k.add(qg); qg.add(qu);
    const db = k.actor('doubao').wear('hood');
    const word = bigWord('答案', 1.84, '#fff3b0', '#6a2a04'); k.add(word, 2.2, 3.2, 1.0);
    const end = bigWord('终章', 1.09, '#ffffff', '#4a1a04'); k.add(end, 1.9, 3.2, 1.0);
    const bits = shards3D(20, [0xffd166, 0xffffff, 0xfff3b0, 0xff7cc4], 0.15); bits.forEach(m => k.add(m));
    const flare = sprite3D('glow', 1, 0xfff0a0, true, 0); k.add(flare, 2.2, 2.7, 0.9);
    return ({ t, T, bt, hud }) => {
      // 如果 → 被 → 爱：小心形被「递」过来，越鼓越大
      hg.visible = t >= wIf && t < wIwant; const hk = back(seg(t, wIf, wIf + 0.25)), big = 1 + eo(seg(t, wLove, wLove + 0.25)) * 0.9;
      hg.scale.setScalar(Math.max(0.001, hk * big * (1 + bt.pulse * 0.08))); hg.position.set(lerp(-3.0, -1.1, eo(seg(t, wBe, wBe + 0.3))), 3.0 + Math.sin(T * 3) * 0.1, 0.5); hg.rotation.y = Math.sin(T * 2) * 0.3;
      arrow.visible = t >= wBe && t < wLove; arrow.scale.x = Math.max(0.001, pop(t, wBe, 0.18)); arrow.position.set(-3.6 + eo(seg(t, wBe, wBe + 0.3)) * 1.1, 3.0, 0.5);
      // 才是 → 终章：书啪地合上
      const shut = ease3(seg(t, wIs, wEnd)), sink = ease3(seg(t, wIwant - 0.1, wIwant + 0.3));
      bkg.visible = sink < 1; bkg.position.set(1.9, -sink * 3, -1.2); bk.cover.rotation.z = -(1 - shut) * PI * 0.92;
      (bk.glow.material as THREE.Material).opacity = (1 - shut) * 0.6;
      slam(end, t, wEnd, 1, 0.16, 2.2); end.visible = t >= wEnd && t < wIwant;
      // 我要 → 自己 → 写 → 答案
      const rise = ease3(seg(t, wIwant, wIwant + 0.35));
      board.visible = t >= wIwant; board.position.set(2.2, lerp(-3, 2.4, rise), -0.6);
      const wr = seg(t, wWrite, wAnswer); line.scale.x = Math.max(0.001, wr); line.position.x = -1.7 + wr * 1.7;
      qg.visible = t >= wIwant; qg.scale.setScalar(0.8);
      const qx = lerp(-0.4, 0.5 + wr * 3.0, seg(t, wSelf, wWrite + 0.01)) , qy = lerp(1.2, 3.0 + Math.sin(T * 5) * 0.04, eo(seg(t, wSelf, wSelf + 0.3)));
      qg.position.set(t < wSelf ? -0.4 : qx, t < wSelf ? lerp(0.2, 1.4, eo(seg(t, wIwant, wIwant + 0.3))) : qy, 0.9); qg.rotation.z = -0.5;
      db.act(t < wIwant ? 'bow' : t < wWrite ? 'nod' : 'hop', T, wIwant).at(-1.7, 0, 0.1).emote(t >= wAnswer ? 'fx_sparkle' : null, T);
      slam(word, t, wAnswer, 1, 0.2, 2.5);
      flare.visible = t >= wAnswer; setOp(flare, hit(t, wAnswer, 0.5)); flare.scale.setScalar(2 + hit(t, wAnswer, 0.4) * 6);
      bits.forEach((m, i) => { const q = seg(t, wAnswer, wAnswer + 0.8), a = rnd(i * 3) * TAU; m.visible = q > 0 && q < 1; m.position.set(2.2 + Math.cos(a) * q * 3.4, 2.7 + Math.sin(a) * q * 2.4 - q * q, 1.2); m.rotation.set(q * 9, q * 7, i); m.scale.setScalar(1 - q * 0.7); });
      hud.shake = shk(t, [wLove, wEnd, wWrite], 0.22, 0.22) + shk(t, [wAnswer], 0.4, 0.3); hud.flash = hit(t, wAnswer, 0.12) * 0.55 + hit(t, wEnd, 0.08) * 0.25;
      return cam([lerp(0, 0.5, seg(t, 11.05, 15.1)), 2.5, lerp(9.2, 7.8, seg(t, wIwant, 15.1))], [0.2, 2.2, 0], 36);
    };
  });

  /* ───────── 4 · 我宁愿… 自己 拿起 猎枪：灯暗下来，枪从地下升起 ───────── */
  shot('c4', 15.1, 16.65, 'night', k => {
    const [wRather, wSelf, wPick, wGun] = [W[3][0], ...W[4]];
    k.add(disc(200, 0x232a62));
    k.add(sprite3D('glow', 15, 0xb6c4ff, true, 0.4), 0, 3.4, -7);
    many(12, i => k.add(rock(1.0 + rnd(i), 0x2a2f6a, i), -14 + i * 3, 0.2, -9));
    const dots = [0, 1, 2].map(i => k.add(ball(0.17, 0xffffff, true, 0.02), -0.5 + i * 0.5, 3.7, 0.9));
    const db = k.actor('doubao').wear('hood');
    const rf = new THREE.Group(); k.add(rf); const rifle = rifle3D(); rf.add(rifle);
    const glint = sprite3D('star', 1, 0xffffff, true, 0); k.add(glint);
    const word = bigWord('猎枪', 1.70, '#fff3c4', '#14041a'); k.add(word, 2.5, 3.1, 1.0);
    const spot = k.add(new THREE.Mesh(new THREE.ConeGeometry(2.4, 8, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xdfe6ff, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide })), 0, 4, 0.1);
    return ({ t, T, hud }) => {
      dots.forEach((d, i) => { const t0 = wRather + i * 0.16; d.visible = t >= t0 && t < wSelf + 0.1; d.scale.setScalar(Math.max(0.001, pop(t, t0, 0.14))); d.position.y = 3.7 + Math.sin(T * 8 + i) * 0.05; });
      const turn = seg(t, wSelf, wSelf + 0.2);
      db.act(t < wSelf ? 'bow' : t < wPick ? 'nod' : 'hop', T, wSelf).at(-0.3, 0, 0.1).flip(turn < 0.5 && t < wSelf).sil(0.6 * (1 - turn), 0x0a0c24);
      // 拿起：枪由下往上竖起，到肩侧，枪口指向右上
      const up = back(seg(t, wPick, wPick + 0.28)), aim = eo(seg(t, wGun, wGun + 0.2));
      rf.visible = t >= wPick; rf.position.set(lerp(-0.3, 0.9, up), lerp(-1.2, 1.2, up), 1.0); rf.rotation.z = lerp(1.2, 0.18 + aim * 0.06, up); rf.scale.setScalar(0.95 + aim * 0.05);
      glint.visible = t >= wGun; setOp(glint, hit(t, wGun, 0.45)); glint.position.set(3.0, 1.9, 1.1); glint.scale.setScalar(1 + hit(t, wGun, 0.4) * 3.2);
      slam(word, t, wGun, 1, 0.16, 2.4);
      (spot.material as THREE.Material).opacity = 0.1 + 0.08 * seg(t, wSelf, wGun);
      hud.shake = shk(t, [wPick, wGun], 0.28, 0.22); hud.flash = hit(t, wGun, 0.1) * 0.4;
      return cam([lerp(0, 0.7, seg(t, 15.1, 16.65)), 2.3, lerp(9.4, 8.0, eio(seg(t, wSelf, 16.65)))], [lerp(-0.2, 0.7, seg(t, 15.1, 16.65)), 2.0, 0], 36);
    };
  });

  /* ───────── 5 · 毙掉 这循环的 回响：三记枪声，依次打碎「循环」 ───────── */
  shot('c5', 16.65, 19.15, 'crimson', k => {
    const [w1, w2, w3] = W[5];
    k.add(disc(200, 0x2a0a14));
    const CX = 1.7, CY = 2.9, CZ = -1.4, N = 16;
    const loop = new THREE.Group(); k.add(loop, CX, CY, CZ);
    const cards = many(N, i => { const a = (i / N) * TAU; const c = new THREE.Group(); const m = box(0.95, 1.35, 0.1, i % 2 ? 0xfff6e0 : 0xffd9e6, 0.03); m.position.y = -0.675; c.add(m); c.position.set(Math.cos(a) * 2.7, Math.sin(a) * 2.7, 0); c.rotation.z = a - PI / 2; loop.add(c); return c; });
    const link = loop.add(mesh(new THREE.TorusGeometry(2.7, 0.05, 6, 40), toon(0xff4060), 0)) && loop.children[loop.children.length - 1];
    void link;
    const echo = [0, 1, 2].map(() => { const s = sprite3D('ring', 1, 0xff7088, true, 0); k.add(s, CX, CY, CZ + 0.4); return s; });
    const db = k.actor('doubao').wear('hood');
    const rf = new THREE.Group(); k.add(rf, -2.7, 1.45, 1.0); rf.add(rifle3D()); rf.scale.setScalar(0.9);
    const muzzle = sprite3D('glow', 1, 0xffd080, true, 0); k.add(muzzle, -0.6, 1.8, 1.1);
    const bullet = k.add(box(0.5, 0.06, 0.06, 0xfff0a0, 0)); 
    const shards = shards3D(30, [0xfff6e0, 0xffd9e6, 0xff4060, 0xffd166], 0.2); shards.forEach(m => k.add(m));
    const ws = [w1, w2, w3].map((_, i) => { const m = bigWord(['毙掉', '这循环的', '回响！'][i], 0.7, i === 2 ? '#ffe566' : '#ffffff', '#3a0610'); k.add(m, [-2.7, 0.3, 3.4][i], 3.3, 1.0); return m; });
    return ({ t, T, bt, hud }) => {
      const shots = [w1, w2, w3], last = shots.filter(x => x <= t).pop() ?? -9;
      const done = t >= w3 + 0.05;
      // 循环：缓慢自转 + 随鼓点膨胀；前两枪各崩掉几张牌，第三枪整体粉碎
      loop.visible = t < w3 + 0.02; loop.rotation.z = -T * 0.6 - (t >= w1 ? 0.2 : 0); loop.scale.setScalar(1 + bt.pulse * 0.04 + hit(t, last, 0.2) * 0.06);
      cards.forEach((c, i) => {
        const gone = (t >= w1 && i % 8 === 0 && i < N) || (t >= w2 && i % 4 === 1);
        const q = gone ? seg(t, i % 8 === 0 ? w1 : w2, (i % 8 === 0 ? w1 : w2) + 0.5) : 0;
        c.visible = !(gone && q >= 1); c.position.set(Math.cos((i / N) * TAU) * (2.7 + q * 4), Math.sin((i / N) * TAU) * (2.7 + q * 4), q * 1.2); c.rotation.z = (i / N) * TAU - PI / 2 + q * 6;
      });
      echo.forEach((s, i) => { const ph = ((t - 16.65 + i * 0.5) % 1.5) / 1.5; s.visible = t < w3; s.scale.setScalar(2 + ph * 7); (s.material as THREE.SpriteMaterial).opacity = (1 - ph) * 0.5; });
      db.act(t >= w1 ? 'surprise' : 'idle', T, 16.65).at(-3.9, 0, 0.1).flip(false).tilt(-hit(t, last, 0.15) * 0.12).emote(done ? 'fx_sparkle' : null, T);
      rf.position.set(-2.55 - hit(t, last, 0.15) * 0.35, 1.45 + hit(t, last, 0.15) * 0.1, 1.0); rf.rotation.z = hit(t, last, 0.15) * 0.18;
      muzzle.visible = last > 0 && t - last < 0.1; setOp(muzzle, hit(t, last, 0.1) * 1.4); muzzle.scale.setScalar(1.6 + hit(t, last, 0.1) * 1.4);
      const bk = seg(t, last, last + 0.07); bullet.visible = last > 0 && bk < 1 && !done; bullet.position.set(lerp(-0.5, CX - 2.7, bk), lerp(1.8, CY, bk), 1.0);
      shards.forEach((m, i) => { const q = seg(t, w3, w3 + 1.0), a = rnd(i * 3) * TAU; m.visible = q > 0 && q < 1; m.position.set(CX + Math.cos(a) * q * 6, CY + Math.sin(a) * q * 4 - q * q * 2.2, 0.3 + rnd(i) * 1.5); m.rotation.set(q * 9, q * 7, i); m.scale.setScalar(1 - q * 0.6); });
      ws.forEach((m, i) => { slam(m, t, shots[i], 1, 0.14, 2.4); });
      hud.shake = shk(t, [w1, w2], 0.4, 0.28) + shk(t, [w3], 0.75, 0.45); hud.flash = hit(t, w1, 0.06) * 0.5 + hit(t, w2, 0.06) * 0.5 + hit(t, w3, 0.14) * 0.9;
      return cam([lerp(0.2, 0.9, seg(t, 16.65, 19.15)), 2.5, lerp(10.2, 8.4, eio(seg(t, 16.65, 17.75)))], [0.8, 2.4, 0], 38);
    };
  });

  /* ───────── 6 · 我 对此 感—— 到 厌 烦：字牌一块块砸下；静音处整个世界定格变灰 ───────── */
  shot('c6', 19.15, 22.5, 'magenta', k => {
    const [wI, wThis, wFeel, wTo, wSick, wBore] = W[6];
    k.add(disc(200, 0x3a0c2e));
    k.add(sprite3D('glow', 16, 0xff5ab0, true, 0.45), 0, 3.4, -7);
    const db = k.actor('doubao').wear('hood'), wh = k.actor('whale'), cl = k.actor('claude');
    const w1 = bigWord('我', 1.77, '#ffffff', '#a80c63'); k.add(w1, -4.4, 3.2, 1.0);
    const w2 = bigWord('对此！', 1.77, '#ffffff', '#a80c63'); k.add(w2, -0.9, 3.2, 1.0);
    const w3 = bigWord('感', 1.90, '#ffe0f0', '#a80c63'); k.add(w3, 3.8, 3.2, 1.0);
    const w4 = bigWord('到', 1.3, '#ffffff', '#a80c63'); k.add(w4, -3.9, 3.2, 1.0);
    const w5 = bigWord('厌', 1.7, '#ff4060', '#12020a'); k.add(w5, -1.0, 3.2, 1.0);
    const w6 = bigWord('烦！', 1.7, '#ff2d55', '#12020a'); k.add(w6, 2.4, 3.2, 1.0);
    const bits = shards3D(36, [0xff2d9a, 0xffffff, 0xffd166, 0xff4060], 0.2); bits.forEach(m => k.add(m));
    const rings = [0, 1, 2].map(() => { const s = sprite3D('ring', 1, 0xff4aa0, true, 0); k.add(s, 0, 2.4, 0.8); return s; });
    return ({ t, T, bt, hud }) => {
      const silent = t >= 20.25 && t < 20.82, Tf = silent ? 20.25 : T;
      db.act(t < wFeel ? 'idle' : t < wBore ? 'tilt' : 'spin', Tf, wFeel).at(0, 0, 0.1).emote(t >= wI ? 'fx_anger' : null, Tf).sq(silent ? 0 : sqz(bt, 0.04));
      wh.act('shake', Tf).at(-3.2, 0, 0.1).emote(t >= wThis ? 'fx_anger' : null, Tf);
      cl.act('shake', Tf).at(3.2, 0, 0.1).flip().emote(t >= wFeel ? 'fx_anger' : null, Tf);
      slam(w1, t, wI, 1, 0.14, 2.6); slam(w2, t, wThis, 1, 0.14, 2.6);
      // 感——：字被拉长，整条静音里一直在颤
      slam(w3, t, wFeel, 1, 0.16, 2.6); w3.scale.x *= 1 + seg(t, wFeel + 0.2, 20.25) * 0.6; w3.position.y = 3.2 + (silent ? Math.sin(T * 60) * 0.02 : 0);
      [w1, w2, w3].forEach(m => { m.visible = t >= (m === w1 ? wI : m === w2 ? wThis : wFeel) && t < wTo - 0.02; });
      slam(w4, t, wTo, 1, 0.14, 2.6); slam(w5, t, wSick, 1, 0.14, 2.8); slam(w6, t, wBore, 1, 0.2, 3.2);
      w6.scale.multiplyScalar(1 + hit(t, 21.84, 0.3) * 0.18);
      bits.forEach((m, i) => { const q = seg(t, 21.84, 22.5), a = rnd(i * 3) * TAU; m.visible = q > 0 && q < 1; m.position.set(Math.cos(a) * q * 7, 2.6 + Math.sin(a) * q * 4.5 - q * q * 1.5, 0.8 + rnd(i) * 1.2); m.rotation.set(q * 9, q * 7, i); m.scale.setScalar(1 - q * 0.5); });
      rings.forEach((s, i) => { const t0 = [wI, wThis, 21.84][i], q = seg(t, t0, t0 + 0.7); s.visible = q > 0 && q < 1; s.scale.setScalar(2 + q * 10); (s.material as THREE.SpriteMaterial).opacity = (1 - q) * 0.7; });
      hud.tint = silent ? 'grayscale(1) contrast(1.15) brightness(0.9)' : '';
      hud.shake = shk(t, [wI, wThis, wTo, wSick], 0.3, 0.2) + shk(t, [wBore, 21.84], 0.65, 0.4) + (silent ? Math.sin(T * 55) * 0.03 : 0);
      hud.flash = hit(t, wFeel, 0.08) * 0.3 + hit(t, wBore, 0.1) * 0.5 + hit(t, 21.84, 0.16) * 0.95;
      const push = seg(t, wFeel, 20.82);
      return cam([0, lerp(2.6, 2.2, push), lerp(9.8, 8.2, eio(push)) - seg(t, wTo, 22.5) * 0.1], [0, 2.4, 0], 36 + hit(t, 21.84, 0.3) * 2);
    };
  });
}

const ease3 = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
void appear; void PAL; void key3D; void musicStage3D; void tag3D; void heart3D; void cyl; void cone;
