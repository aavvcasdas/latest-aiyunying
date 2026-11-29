import * as THREE from 'three';
import { FONT, Kit, PI, TAU, back, box, bt, cam, cone, cyl, disc, ei, eio, eo, glide, hit, lerp, pop, put, rnd, seg, setOp, shot, slab, slam, spOp, sprite, txt } from './core';
import { PAL, bell, bigBook, bookshelf, burst, candle, castlePaper, confettiFall, confettiPiece, desk, page, party, princeCutout, spark, weddingArch, wolf3D } from './props';
import { actor, beatHop, beatSq, paperForest, punch, stamp, thing } from './kit';
import { K } from './lyrics';

/** 书房：书桌 + 大书 + 蜡烛 + 书架（序章与尾声共用） */
export function library(k: Kit, title = '童 话', cover = PAL.leather) {
  k.add(slab(80, 80, 0x2a1a16, -0.52));
  k.add(desk(22, 14));
  k.add(bookshelf(26, 11, 4), 0, -0.5, -9);
  k.add(bookshelf(10, 11, 4), -16, -0.5, -4, 0.5);
  k.add(bookshelf(10, 11, 4), 16, -0.5, -4, -0.5);
  const bk = bigBook(7, 9, 0.7, cover, title); k.add(bk.g, 0, 0, 0);
  const cd = candle(1.3); k.add(cd.g, -6.2, 0, -2.6);
  const ink = k.add(cyl(0.45, 0.55, 0.8, 0x1d2a5a, 10), 6.0, 0, -2.4);
  const quill = put(ink, cone(0.06, 1.6, 0xfff6e0, 5, 0.01), 0.2, 0.7, 0); quill.rotation.z = -0.5;
  const dust = party(k.root, 30, i => sprite('firefly', 0.08 + rnd(i) * 0.08, 0xffe0b0, true, 0.5));
  return {
    bk, cd,
    tick(t: number) {
      cd.flame.scale.setScalar(1.1 + 0.2 * Math.sin(t * 9) + 0.1 * Math.sin(t * 17));
      cd.light.intensity = 2.6 + 0.5 * Math.sin(t * 11);
      dust.set((o, i) => { o.position.set(-6 + rnd(i) * 12, 0.5 + ((t * 0.08 + rnd(i * 3)) % 1) * 6, -4 + rnd(i * 5) * 8); });
    },
  };
}

export function reg1() {
  /* ───── P0 0–2.2：昏暗书房，一本合上的大书。蜡烛摇曳，封面缓缓掀开，金光从书页里漏出来 ───── */
  shot('P0', 0, K.inTheOld, 'library', k => {
    const L = library(k);
    const glow = k.add(sprite('glow', 7, 0xffd58a, true, 0), 0.6, 1.4, 0);
    const gem = actor(k, 'gemini').wear('bow');
    const A = cam([-4, 7.5, 15], [0, 0.8, -0.5], 40), B = cam([-1.2, 4.8, 9.5], [0.4, 1.0, -0.3], 38);
    return ({ t, hud }) => {
      L.tick(t);
      const open = eio(seg(t, K.bookOpen, K.bookOpen + 1.4));
      L.bk.cover.rotation.z = open * 2.95;
      spOp(glow, open * 0.9);
      gem.act('lookaround', t).at(5.4, 0, 2.2).flip();
      hud.fade = 1 - seg(t, 0, 0.9);
      hud.vignette = 0.6;
      return glide(A, B, seg(t, 0, K.inTheOld), 0.4);
    };
  });

  /* ───── P1 2.2–8.15：镜头落进书页——剪纸森林一棵棵立起来；小红帽提着篮子走进来，在岔路口迷了路 ───── */
  shot('P1', K.inTheOld, K.meets, 'page', k => {
    const F = paperForest(k, false);
    const red = actor(k, 'doubao').wear('hood');
    const basket = thing(k, 'prop_basket', 1.1);
    const sparks = party(k.root, 16, i => spark(i, 0xfff2a8, 0.35));
    const A = cam([0, 6.5, 13], [0, 1.0, -1], 42), B = cam([0.2, 2.6, 8.2], [0, 1.3, -0.5], 38), C = cam([0.6, 2.0, 5.6], [0.2, 1.3, 0.2], 36);
    return ({ t, bt: b }) => {
      F.popAll(t, K.inTheOld + 0.1);
      F.sun.position.y = 11 + Math.sin(t) * 0.1;
      // 小红帽：5.40 走进来 → 6.50 停在岔路口 → 6.78 冒问号、左右张望
      const walk = seg(t, K.little, K.getsLost), x = lerp(-5.2, -0.2, walk);
      if (t < K.little) { red.hide(); basket.hide(); }
      else {
        if (walk < 1) red.walkBy((x + 5.2) * 1.4).at(x, 0, 0.6);
        else red.act('tilt', t, K.lost).at(x, 0, 0.6).flip(t > 7.1 && t < 7.55).sq(beatSq(b, 0.02));
        if (t > K.lost) red.emote('fx_question', t);
        basket.at(x + (walk < 1 ? 0.36 : 0.4), 0.02 + (walk < 1 ? Math.abs(Math.sin(t * 9)) * 0.05 : 0), 0.75);
      }
      F.sign.rotation.y = -0.2 + (t > K.lost ? Math.sin((t - K.lost) * 7) * 0.25 * Math.exp(-(t - K.lost) * 1.5) : 0);
      sparks.set((o, i) => { const ph = (t * 0.35 + rnd(i)) % 1; o.position.set(-6 + rnd(i * 3) * 12, 0.8 + ph * 3.5, -5 + rnd(i * 5) * 7); spOp(o as THREE.Sprite, Math.sin(ph * PI) * 0.7 * seg(t, 2.6, 3.6)); });
      if (t < K.little) return glide(A, B, seg(t, K.inTheOld, K.little), 0.7);
      return glide(B, C, seg(t, K.little, K.meets), 0.5);
    };
  });

  /* ───── P2 8.15–12.05：夜色书页。狼眼先亮，Big / Bad / Wolf 三步逼近；and is… 扑向镜头，10.97 咬合——黑 ───── */
  shot('P2', K.meets, K.pageA, 'pageNight', k => {
    const F = paperForest(k, true);
    F.trees.forEach(m => { m.visible = true; m.rotation.x = 0; });
    F.sign.rotation.x = 0;
    const red = actor(k, 'doubao').wear('hood');
    const basket = thing(k, 'prop_basket', 1.1);
    const W = wolf3D(1.25); k.add(W.g);
    const eyeGlow = k.add(sprite('glow', 3, 0xffd43b, true, 0), 0, 0, 0);
    const A = cam([0.6, 2.0, 5.6], [0.2, 1.3, 0.2], 36);
    return ({ t, hud }) => {
      // 狼的位置：藏在树后 → big(8.79) → bad(9.11) → wolf(9.30) → and(10.10) 扑出来
      const steps: [number, number][] = [[3.8, -5.5], [3.0, -3.8], [2.4, -2.6], [2.0, -1.9]];
      let wx = steps[0][0], wz = steps[0][1];
      const stepTo = (at: number, i: number) => { const p = eo(seg(t, at, at + 0.22)); wx = lerp(wx, steps[i][0], p); wz = lerp(wz, steps[i][1], p); };
      stepTo(K.big, 1); stepTo(K.bad, 2); stepTo(K.wolf, 3);
      const lunge = ei(seg(t, K.and, K.chomp));
      wx = lerp(wx, 0.9, lunge); wz = lerp(wz, 3.6, lunge);
      W.g.position.set(wx, 0, wz); W.g.rotation.y = 0.3 + lunge * (PI / 2 - 0.45);
      const open = t < K.wolf ? 0.1 : t < K.and ? 0.25 + 0.1 * Math.sin(t * 9) : lerp(0.3, 1, seg(t, K.and, K.eaten + 0.1)) * (t < K.chomp ? 1 : 0);
      W.set(open, t);
      W.g.visible = t < K.chomp;
      eyeGlow.position.set(wx - 1.8, 1.7, wz + 0.2); spOp(eyeGlow, (t < K.big ? 0.5 + 0.3 * Math.sin(t * 6) : 0.25) * (t < K.chomp ? 1 : 0));
      // 小红帽：吃惊、发抖
      const tremble = t > K.big ? Math.sin(t * 40) * 0.03 : 0;
      red.act(t > K.big ? 'surprise' : 'idle', t, K.big).at(-1.0, 0, 0.6).tilt(tremble).flip(false);
      if (t > K.bad && t < K.and) red.emote('fx_sweat', t);
      basket.at(-0.6, 0.02, 0.75);
      // 篮子被撞翻
      if (t > K.and + 0.3) basket.rot(lerp(0, 1.4, seg(t, K.and + 0.3, K.chomp)));
      // 咬合：全黑，直到翻页
      hud.fade = t >= K.chomp ? 1 : 0;
      hud.shake = hit(t, K.big, 0.25) * 0.15 + hit(t, K.bad, 0.25) * 0.15 + hit(t, K.wolf, 0.3) * 0.2;
      hud.vignette = 0.5 + 0.4 * seg(t, K.meets, K.wolf);
      const look = cam([0.6 - lunge * 0.3, 2.0 - lunge * 0.4, 5.6], [lerp(0.2, wx - 1.2, seg(t, K.big, K.wolf) * 0.6), 1.3 + lunge * 0.3, lerp(0.2, wz, seg(t, K.big, K.wolf) * 0.5)], 36 - punch(t, K.big, 2) - punch(t, K.bad, 2) - punch(t, K.wolf, 3) - lunge * 6);
      return t < K.big ? A : look;
    };
  });

  /* ───── P3 12.05–20.35：翻页——立体城堡、婚礼拱门。公主与纸板王子；吻、钟声、彩带；"Happily Ever After" 与 THE END ───── */
  shot('P3', K.pageA, K.stop, 'golden', k => {
    k.add(slab(80, 80, 0xf3e6c8, -0.02));
    k.add(box(30, 0.06, 20, PAL.paper, 0.02), 0, -0.06, -4);
    k.add(disc(14, 0x9ed98a, 0.005), 0, 0, -2).scale.z = 0.6;
    k.add(castlePaper(1.15), 0, 0, -8);
    const arch = k.add(weddingArch(2.6), 0, 0, -1.4);
    const bells = [-1.1, 1.1].map(x => k.add(bell(), x, 4.6, -1.2));
    for (let i = 0; i < 8; i++) { k.add(cone(0.35, 1.0, i % 2 ? 0xff7a9a : 0xffd1dc, 6, 0.02), -5 + (i % 4) * 3.3, 0, 1.6 + Math.floor(i / 4) * 1.4); }
    const claude = actor(k, 'claude').wear('crown');
    const prince = k.add(princeCutout(2.15), 6, 0, -0.4);
    const guests: [import('./cast').CharId, number, number][] = [['whale', -3.6, 0.9], ['kimi', -5.0, 1.5], ['qwen', 3.6, 0.9], ['zai', 5.0, 1.5]];
    const gs = guests.map(([id, x, z]) => ({ a: actor(k, id), x, z }));
    const heart = k.add(sprite('heart', 1.0, 0xff4d6d), 0, 2.5, -0.2);
    const conf = party(k.root, 70, i => confettiPiece(i));
    const fwk = [0xffd166, 0xff7cc4, 0x7fe3ff].map(c => party(k.root, 22, i => spark(i, c, 0.45)));
    // 横幅 + THE END 牌
    const banner = k.add(new THREE.Group(), 0, 7.5, 0.6);
    put(banner, box(8.6, 1.1, 0.12, PAL.white, 0.02), 0, -0.55, -0.05);
    put(banner, box(8.2, 0.84, 0.14, 0xe01b24, 0.02), 0, -0.42, 0);
    const bannerT = txt('Happily Ever After', 0.55, { font: FONT.serif, color: '#fff', weight: '900', sp: 0.02, shadow: false }); bannerT.position.set(0, 0, 0.1); banner.add(bannerT);
    const sign = k.add(new THREE.Group(), 0, 9, 1.6);
    put(sign, box(3.8, 1.3, 0.14, PAL.paper, 0.02), 0, -0.65, -0.05);
    const signT = txt('THE END', 0.7, { font: FONT.serif, color: '#b30a14', weight: '900', shadow: false }); signT.position.z = 0.08; sign.add(signT);
    for (const s of [-1, 1]) put(sign, cyl(0.02, 0.02, 7, 0xffffff, 4, 0), s * 1.6, 0, 0);
    const A = cam([0, 3.2, 11], [0, 1.8, -1], 40), B = cam([0.3, 2.3, 7.6], [0.1, 1.5, -0.6], 36);
    const C = cam([0, 4.5, 13], [0, 3.2, -1], 42), D = cam([0, 3.6, 10.5], [0, 2.8, -0.5], 40);
    return ({ t, hud }) => {
      const T = t;
      // 钟
      const ring = t > K.married ? Math.sin((t - K.married) * 7) * 0.5 * Math.exp(-(t - K.married) * 0.5) : 0;
      bells.forEach((bl, i) => { bl.rotation.z = ring * (i ? -1 : 1); });
      // 公主：13.82 行礼 → 之后待机；王子 15.02 滑入
      claude.act(t > K.princess && t < K.prince ? 'curtsy' : 'idle', T, K.princess).at(-0.75, 0, -0.3).flip(t > K.prince);
      const pin = back(seg(t, K.prince, K.prince + 0.5));
      prince.position.set(lerp(6, 0.8, pin), 0, -0.3); prince.rotation.y = -0.25;
      prince.visible = t > K.prince - 0.05;
      // 吻：心形弹出
      const kp = pop(t, K.kiss, 0.35); heart.scale.setScalar(kp * 0.9 + 0.001); heart.position.set(0.05, 2.4 + seg(t, K.kiss, K.kiss + 1.2) * 1.0, 0.2); spOp(heart, kp * (1 - seg(t, K.kiss + 0.6, K.kiss + 1.3)));
      // 宾客：起初待机，结婚后一起跳
      gs.forEach(({ a, x, z }, i) => { const cheer = t > K.married; a.act(cheer ? 'hop' : 'idle', T + i * 0.17).at(x, 0, z).flip(x > 0); });
      confettiFall(conf, t, K.married, 0, 0.5, 11, 7, 3.4);
      arch.rotation.y = Math.sin(t * 0.5) * 0.02;
      // 横幅（17.94 弹下）、THE END（19.6 落下）、烟花（18.54 / 19.22）
      const bp = seg(t, K.happily, K.happily + 0.9);
      banner.position.y = lerp(12, 5.2, 1 - Math.pow(1 - bp, 3) * Math.cos(bp * 9)); banner.visible = t > K.happily - 0.02;
      banner.rotation.z = Math.sin(t * 2) * 0.012;
      const sp = seg(t, K.theEnd, K.theEnd + 0.35);
      sign.position.y = lerp(11, 3.2, eo(sp)) + Math.sin(seg(t, K.theEnd + 0.35, K.theEnd + 0.8) * PI) * 0.18; sign.visible = t > K.theEnd;
      burst(fwk[0], t, K.ever, -3.5, 7.5, -6, 6, 1.4, 4); burst(fwk[1], t, K.after, 3.8, 8.5, -7, 6, 1.4, 4); burst(fwk[2], t, K.after + 0.3, 0.5, 9.5, -8, 5, 1.3, 4);
      hud.shake = hit(t, K.theEnd + 0.35, 0.2) * 0.25;
      hud.vignette = 0.35;
      if (t < K.pageC) return glide(A, B, seg(t, K.pageA, K.pageC), 0.6);
      return glide(C, D, seg(t, K.pageC, K.stop), 0.5);
    };
  });

  /* ───── P4 20.35–21.5：Stop! 猫娘猛地合上书——金光彩带被压灭，镜头震一下 ───── */
  shot('P4', K.stop, K.I, 'library', k => {
    const L = library(k);
    const glow = k.add(sprite('glow', 7, 0xffd58a, true, 0.9), 0.6, 1.4, 0);
    const conf = party(k.root, 50, i => confettiPiece(i));
    const puff = party(k.root, 14, i => sprite('smoke', 0.8 + rnd(i) * 0.6, 0xd8c8b8, false, 0.6));
    const gem = actor(k, 'gemini').wear('bow');
    const word = stamp('STOP!', 1.25, { font: FONT.hei, color: '#fff', stroke: '#c8102e', sw: 0.08 });
    k.add(word, 1.0, 2.9, 3.0);
    const A = cam([3.6, 3.4, 11.5], [0.9, 1.0, -0.4], 38);
    return ({ t, hud }) => {
      L.tick(t);
      const shut = ei(seg(t, K.stop - 0.08, K.stop + 0.06));
      L.bk.cover.rotation.z = lerp(2.95, 0, shut);
      spOp(glow, 0.9 * (1 - shut));
      // 合上前书上方飘着彩带；合上瞬间炸开尘土
      conf.set((o, i) => { if (t > K.stop) { o.visible = false; return; } o.visible = true; o.position.set(-2.5 + rnd(i) * 5, 1.2 + ((t * 0.3 + rnd(i * 3)) % 1) * 4, -2 + rnd(i * 5) * 4); o.rotation.set(t * 3 + i, t * 2, 0); });
      burst(puff, t, K.stop + 0.04, 0, 1.0, 0, 5, 0.9, 1.5);
      gem.act(t > K.stop ? 'surprise' : 'idle', t, K.stop).at(4.6, 0, 1.6).flip().sq(hit(t, K.stop, 0.3) * 0.2);
      slam(word, t, K.stop + 0.02, 1, 0.14, 3.2);
      word.rotation.z = -0.08;
      hud.flash = hit(t, K.stop, 0.22) * 0.9; hud.shake = hit(t, K.stop, 0.45) * 0.9;
      hud.bars = 1.5; hud.vignette = 0.6;
      return cam([A.p[0] - seg(t, K.stop, K.I) * 0.6, A.p[1], A.p[2] - seg(t, K.stop, K.I) * 0.8], A.l, 38 - punch(t, K.stop, 5, 0.4));
    };
  });

  /* ───── P5 21.5–23.25：I don't like that story. 猫娘摇头，词一个个砸在书上；story 落下时一个红叉划过封面 ───── */
  shot('P5', K.I, K.we, 'library', k => {
    const L = library(k);
    const gem = actor(k, 'gemini').wear('bow');
    const words = [['I', K.I], ["don't", K.dont], ['like', K.like], ['that', K.that], ['story.', K.story]] as const;
    const cards = words.map(([w], i) => { const c = stamp(w, i === 4 ? 0.8 : 0.62, { font: FONT.serif, color: '#fff6e0', stroke: '#1a1020', sw: 0.06, weight: '900' }); k.add(c, -2.4 + i * 1.25, 2.1 + (i % 2) * 0.45, 2.0); c.rotation.z = (rnd(i) - 0.5) * 0.3; return c; });
    const cross = k.add(sprite('cross', 5.5, 0xc8102e), 0.3, 1.2, 0.2);
    const A = cam([2.6, 3.4, 11.0], [0.9, 1.1, -0.4], 36), B = cam([2.2, 3.0, 9.4], [0.9, 1.2, -0.3], 34);
    return ({ t, hud }) => {
      L.tick(t);
      gem.act(t > K.dont ? 'choose' : 'idle', t, K.dont).at(4.4, 0, 1.6).flip().sq(hit(t, K.story, 0.3) * 0.1);
      cards.forEach((c, i) => slam(c, t, words[i][1], 1, 0.12, 2.4));
      const cp = seg(t, K.story + 0.05, K.story + 0.2);
      spOp(cross, cp); cross.scale.setScalar(lerp(9, 5.5, eo(cp))); cross.material.rotation = -0.2;
      hud.shake = hit(t, K.story + 0.05, 0.3) * 0.5 + words.slice(0, 4).reduce((s, w) => s + hit(t, w[1], 0.15) * 0.12, 0);
      hud.flash = hit(t, K.story + 0.05, 0.15) * 0.4; hud.flashCol = '#c8102e';
      hud.bars = 1.5; hud.vignette = 0.55;
      return glide(A, B, seg(t, K.I, K.we), 0.3);
    };
  });

  /* ───── P6 23.25–24.5：We CAN CHANGE IT! 书被掀开，书页像鸟群一样冲出来；IT! 白光 ───── */
  shot('P6', K.we, bt(47), 'library', k => {
    const L = library(k);
    const gem = actor(k, 'gemini').wear('bow');
    const words = [['We', K.we, 0.9], ['CAN', K.can, 1.1], ['CHANGE', K.change, 1.3], ['IT!', K.it, 1.7]] as const;
    const cards = words.map(([w, , h], i) => { const c = stamp(w, h, { font: FONT.hei, color: i === 3 ? '#ffd166' : '#fff6e0', stroke: '#1a1020', sw: 0.07 }); k.add(c, [-3.2, -1.2, 1.2, 0.2][i], [2.2, 2.9, 3.6, 2.6][i], 2.6); c.rotation.z = (rnd(i * 7) - 0.5) * 0.25; return c; });
    const pages = party(k.root, 60, i => page(i, 0.5 + rnd(i) * 0.4));
    const flare = k.add(sprite('glow', 12, 0xffffff, true, 0), 0, 2, 0.5);
    const A = cam([2.4, 3.2, 10.0], [0.6, 1.3, -0.3], 36);
    return ({ t, hud }) => {
      L.tick(t);
      const openP = seg(t, K.change, K.change + 0.25);
      L.bk.cover.rotation.z = lerp(0, 3.0, eo(openP)) + Math.sin(seg(t, K.change + 0.25, K.change + 0.6) * PI) * 0.1;
      gem.act(t > K.can ? 'hop' : 'idle', t, K.can).at(4.4, 0, 1.6).flip();
      cards.forEach((c, i) => slam(c, t, words[i][1], 1, 0.12, 2.6));
      pages.set((o, i) => {
        const d = t - K.change - rnd(i) * 0.3;
        if (d < 0) { o.visible = false; return; }
        o.visible = true;
        const a = rnd(i * 3) * TAU, v = 6 + rnd(i * 5) * 8;
        o.position.set(Math.cos(a) * d * v * 0.5, 1 + d * (6 + rnd(i * 7) * 6) - 1.5 * d * d, Math.sin(a) * d * v * 0.5 + 0.5);
        o.rotation.set(d * 6 + i, d * 4, d * 5);
      });
      spOp(flare, seg(t, K.it, K.it + 0.1) * (1 - seg(t, K.it + 0.1, bt(47))));
      hud.flash = hit(t, K.it, 0.5) * 1.0; hud.flashCol = '#fff';
      hud.shake = hit(t, K.change, 0.4) * 0.6 + hit(t, K.it, 0.3) * 0.4;
      hud.bars = 1.5; hud.vignette = 0.5;
      const pull = seg(t, K.change, bt(47));
      return cam([A.p[0] + pull * 2, A.p[1] + pull * 2.5, A.p[2] + pull * 4], [0.4, 1.3 + pull, 0], 36 + pull * 6 - punch(t, K.it, 6));
    };
  });

  /* ───── IN 24.5–28.58：片名。五个字踩五拍落下，三位主角踩第 52/53/54 拍出现 ───── */
  shot('IN', bt(47), bt(55), 'crimson', k => {
    k.add(disc(60, 0x1a0408));
    for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; k.add(cone(0.5 + rnd(i) * 0.3, 8 + rnd(i * 3) * 6, 0x2a0810, 4), Math.cos(a) * 16, 0, Math.sin(a) * 16 - 4, a); }
    const pages = party(k.root, 40, i => page(i, 0.45 + rnd(i) * 0.4));
    const chars = [...'逃离童话镇'].map((c, i) => { const m = txt(c, 2.3, { font: FONT.brush, color: '#fff6e0', stroke: '#1a1020', sw: 0.05, rough: true, top: true, shadow: true }); k.add(m, -4.6 + i * 2.3, 4.6, 0); m.rotation.z = (rnd(i * 9) - 0.5) * 0.12; return m; });
    const sub = txt('ESCAPE FROM FAIRYTALE TOWN', 0.38, { font: FONT.serif, color: '#ffb3c1', sp: 0.12, top: true, shadow: false }); k.add(sub, 0, 2.95, 0);
    const line = k.add(box(10.5, 0.05, 0.05, 0xffb3c1, 0), 0, 3.4, 0);
    const trio = (['doubao', 'whale', 'claude'] as const).map(id => actor(k, id));
    trio[2].wear('crown'); trio[0].wear('hood');
    const spots = [0xff6b6b, 0x6bc8ff, 0xffd166].map(c => k.add(sprite('glow', 5, c, true, 0), 0, 1.2, -0.5));
    const lights = [0xff6b6b, 0x6bc8ff, 0xffd166].map(c => { const l = new THREE.PointLight(c, 0, 10, 1.5); k.root.add(l); return l; });
    return ({ t, bt: b, hud }) => {
      chars.forEach((m, i) => { slam(m, t, bt(47 + i), 1, 0.16, 3.4); m.position.y = 4.6 + Math.sin(t * 1.5 + i) * 0.05; });
      const lp = seg(t, bt(51) + 0.2, bt(52)); line.scale.x = Math.max(0.001, lp); setOp(sub, lp);
      pages.set((o, i) => { const ph = (t * 0.12 + rnd(i)) % 1; o.position.set(-12 + rnd(i * 3) * 24, ph * 10 - 1, -8 + rnd(i * 5) * 10); o.rotation.set(t * 2 + i, t * 1.5, t); });
      trio.forEach((a, i) => {
        const at = bt(52 + i), on = t >= at, x = (i - 1) * 3.2;
        if (!on) { a.hide(); spOp(spots[i], 0); lights[i].intensity = 0; return; }
        a.act('hop', t, at).at(x, 0, 1.2).size(1 + hit(t, at, 0.25) * 0.15).lift(beatHop(b, 0.12));
        spOp(spots[i], 0.55 + hit(t, at, 0.4) * 0.5); spots[i].position.set(x, 1.3, 0.8); lights[i].position.set(x, 2.5, 3); lights[i].intensity = 3;
      });
      hud.shake = chars.reduce((s, _, i) => s + hit(t, bt(47 + i), 0.18) * 0.25, 0) + hit(t, bt(52), 0.2) * 0.2;
      hud.flash = [52, 53, 54].reduce((s, kk) => s + hit(t, bt(kk), 0.12) * 0.35, 0);
      hud.bars = 1.2; hud.vignette = 0.6;
      const z = 12.5 - seg(t, bt(47), bt(55)) * 1.5;
      return cam([0, 3.0, z], [0, 2.6, 0], 40 - chars.reduce((s, _, i) => s + punch(t, bt(47 + i), 2.5, 0.25), 0) - punch(t, bt(54), 3));
    };
  });
}

