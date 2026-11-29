import * as THREE from 'three';
import { FONT, PI, TAU, box, bt, cam, clamp, cone, cyl, disc, eo, flat, glide, hit, lerp, mesh, pop, put, rnd, seg, setOp, shot, slam, smooth, spOp, sprite, torus, txt } from './core';
import { PAL, bellyTunnel, bladeFloor, bottleShelf, bubbleRise, burst, cauldron, chandelier, cottage, grotto, hills, moon, party, princeCutout, rock, sampler, scroll3D, sea, shipSilhouette, spark, voiceBottle, wolf3D } from './props';
import { actor, beatSq, hunterCamp, nightForest, paperForest, punch, stamp, thing } from './kit';

/** 海底光柱 */
function lightShafts(parent: THREE.Object3D, n = 6) {
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2 + rnd(i) * 1.5, 30), new THREE.MeshBasicMaterial({ color: 0x9ad8ff, transparent: true, opacity: 0.07 + rnd(i * 3) * 0.05, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
    m.position.set(-7 + i * 2.8 + rnd(i * 5), 6, -6 - rnd(i * 7) * 4); m.rotation.z = (rnd(i * 9) - 0.5) * 0.5; parent.add(m);
  }
}

export function reg2() {
  /* ───── V1a 28.58–32.5：小红帽迷失在森林——夜松林，萤火。她沿小径朝镜头走来，镜头倒退跟拍；30.0「森林」抬头看树 ───── */
  shot('V1a', bt(55), 32.5, 'forest', k => {
    const F = nightForest(k, { corridor: 2.4, depth: 26, seed: 1 });
    const red = actor(k, 'doubao').wear('hood');
    const basket = thing(k, 'prop_basket', 1.1);
    const post = k.add(new THREE.Group(), 1.7, 0, 1.6, -0.4);
    put(post, cyl(0.06, 0.08, 2.0, PAL.wood, 6));
    [0, 1].forEach(i => { const arm = put(post, box(1.0, 0.24, 0.06, PAL.paper, 0.02), i ? 0.45 : -0.45, 1.7 - i * 0.34, 0, i ? 0.4 : -0.5); const q = txt('？', 0.17, { font: FONT.cute, color: '#4a2a1a' }); q.position.set(0, 0.12, 0.04); arm.add(q); });
    const moonG = k.add(moon(3.2), -14, 16, -40);
    return ({ t, bt: b, hud }) => {
      F.fire(t);
      void moonG;
      // 行走：28.58 从远处 → 30.54 停下
      const w = seg(t, bt(55), 30.54);
      const z = lerp(-11, 0.4, smooth(w)), x = 0.3 * Math.sin(z * 0.6);
      if (w < 1) red.walkBy((z + 11) * 1.25).at(x, 0, z);
      else red.act(t > 31.08 ? 'tilt' : 'idle', t, 31.08).at(x, 0, z).flip(t > 31.6 && t < 32.1).sq(beatSq(b, 0.02));
      if (t > 31.3) red.emote('fx_question', t);
      basket.at(x + 0.38, 0.02 + (w < 1 ? Math.abs(Math.sin(t * 9)) * 0.05 : 0), z + 0.15);
      // 镜头：在她前方倒退；「森林」(30.0) 抬头
      const look = hit(t, 30.0, 0.9);
      const up = Math.sin(clamp(look) * PI) * 2.2;
      const camZ = z + 5.2 - w * 0.6, camY = 1.9 + up * 0.35;
      hud.vignette = 0.55;
      hud.shake = hit(t, 30.0, 0.2) * 0.12;
      return cam([x + 0.3, camY, camZ], [x, 1.15 + up, z - 1], 36 - punch(t, 30.0, 3, 0.4) - punch(t, 31.08, 2));
    };
  });

  /* ───── V1b 32.5–36.45：外婆的叮咛。小屋里 Kimi 点头叮嘱，墙上「乖巧」「和善」两块绣字牌踩词弹出；小红帽在门口乖乖点头 ───── */
  shot('V1b', 32.5, 36.45, 'cottage', k => {
    k.add(cottage());
    const kimi = actor(k, 'kimi').wear('tiara');
    const red = actor(k, 'doubao').wear('hood');
    const basket = thing(k, 'prop_basket', 1.1);
    const s1 = k.add(sampler('乖巧'), -3.6, 4.3, -4.75);
    const s2 = k.add(sampler('和善'), -0.8, 4.5, -4.75);
    const rings = [34.14, 35.0].map(() => k.add(sprite('ring', 1, 0xffd166, true, 0)));
    const A = cam([3.6, 2.5, 7.4], [-0.4, 1.6, -2], 38), B = cam([1.2, 2.8, 2.8], [-2.2, 3.7, -4.7], 34);
    return ({ t, hud }) => {
      // 外婆：每句点一次头
      const nods = [32.58, 33.14, 33.66, 34.14, 35.0];
      const last = nods.filter(n => t >= n).pop() ?? 0;
      kimi.act(last ? 'nod' : 'idle', t, last).at(-1.7, 0, -2.0).flip(false);
      // 小红帽：乖乖点头（跟在每块牌子后半拍）
      const rn = t >= 35.3 ? 35.3 : t >= 34.44 ? 34.44 : t >= 33.9 ? 33.9 : 0;
      red.act(rn ? 'nod' : 'idle', t, rn).at(1.6, 0, -0.5).flip();
      basket.at(1.2, 0.02, -0.35);
      // 绣字牌：弹出 + 荡两下
      [[s1, 34.14], [s2, 35.0]].forEach(([s, at], i) => {
        const g = s as THREE.Group, a = at as number, p = pop(t, a, 0.35);
        g.visible = t >= a; g.scale.setScalar(Math.max(0.001, p)); g.rotation.z = t > a ? Math.sin((t - a) * 9) * 0.12 * Math.exp(-(t - a) * 2.5) : 0;
        const r = rings[i]; r.position.set(g.position.x, g.position.y - 0.6, g.position.z + 0.3); const rp = seg(t, a, a + 0.5); r.scale.setScalar(0.5 + rp * 4); spOp(r, (1 - rp) * 0.8);
      });
      hud.shake = hit(t, 34.14, 0.2) * 0.15 + hit(t, 35.0, 0.2) * 0.15;
      hud.vignette = 0.5;
      return glide(A, B, seg(t, 34.9, 36.4), 0.6);
    };
  });

  /* ───── V1c 36.45–40.05：狼的肚腹里。肋骨隧道，一束光罩着小红帽；心跳——「一片黑暗」时光熄灭 ───── */
  shot('V1c', 36.45, 40.05, 'belly', k => {
    const tunnel = k.add(bellyTunnel(8, 2.4), 0, 0, 1.5);
    const red = actor(k, 'doubao').wear('hood');
    const basket = thing(k, 'prop_basket', 1.1);
    const spot = new THREE.SpotLight(0xffe0d0, 8, 20, 0.32, 0.6, 1); spot.position.set(0, 7, -0.5); k.root.add(spot, spot.target); spot.target.position.set(0, 0, -0.8);
    const pool = k.add(disc(1.4, 0x6a2030, 0.02), 0, 0, -0.8);
    const halo = k.add(sprite('glow', 4, 0xff9aa0, true, 0.5), 0, 1.2, -0.8);
    const drops = party(k.root, 10, i => sprite('glow', 0.12 + rnd(i) * 0.08, 0xff6a7a, true));
    const pulse = k.add(sprite('glow', 20, 0xff2040, true, 0), 0, 3, -6);
    const A = cam([0, 1.7, 5.2], [0, 1.1, -2.5], 38), B = cam([0, 1.5, 3.4], [0, 1.0, -1.5], 36);
    return ({ t, hud }) => {
      red.act('idle', t).at(0, 0, -0.8).tilt(0.05).sq(0.03);
      if (t > 37.0 && t < 38.4) red.emote('fx_gloom', t);
      if (t > 38.4) red.act('tilt', t, 38.4);
      basket.at(0.5, 0.02, -0.6).rot(1.4);
      // 心跳（37.42 / 38.62 / 39.36）
      const beat = hit(t, 37.42, 0.5) + hit(t, 38.62, 0.5) + hit(t, 39.36, 0.6);
      tunnel.scale.set(1 + beat * 0.03, 1 + beat * 0.02, 1);
      spOp(pulse, 0.15 + beat * 0.5);
      drops.set((o, i) => { const ph = (t * 0.5 + rnd(i)) % 1; o.position.set(-3 + rnd(i * 3) * 6, 5.5 - ph * 5.5, -1 - rnd(i * 5) * 9); spOp(o as THREE.Sprite, ph < 0.9 ? 0.7 : 0); });
      // 光：38.62 收束，39.36 熄灭
      const dim = seg(t, 38.62, 39.36);
      spot.angle = lerp(0.32, 0.12, dim); spot.intensity = lerp(8, 2.5, dim) * (t < 39.36 ? 1 : 0.0);
      pool.scale.setScalar(lerp(1, 0.4, dim)); pool.visible = t < 39.36;
      spOp(halo, 0.5 * (1 - dim));
      hud.fade = t > 39.36 ? 0.86 : 0;
      hud.vignette = 0.8;
      hud.shake = hit(t, 39.36, 0.2) * 0.2;
      return glide(A, B, seg(t, 36.45, 40.05), 0.4);
    };
  });

  /* ───── V1x 40.05–40.95：多么夸张——书页外，狼仰面躺着，肚子鼓成一个球，「夸张」砸下来 ───── */
  shot('V1x', 40.05, 40.95, 'pageNight', k => {
    const F = paperForest(k, true); F.trees.forEach(m => { m.visible = true; m.rotation.x = 0; }); F.sign.rotation.x = 0;
    const W = wolf3D(1.3); k.add(W.g, 0.4, 2.25, 0.5); W.g.rotation.set(0, 0.71, PI);
    const word = stamp('夸张', 1.4, { color: '#ffd166' }); k.add(word, -1.8, 3.4, 2.6);
    const puffs = party(k.root, 8, i => sprite('smoke', 0.5 + rnd(i) * 0.4, 0xffffff, false, 0.6));
    return ({ t, hud }) => {
      const sw = 1.5 + 0.35 * eo(seg(t, 40.1, 40.6)) + 0.18 * Math.sin(Math.max(0, t - 40.6) * 22) * Math.exp(-(t - 40.6) * 3);
      W.belly.scale.set(sw, 1.0 + (sw - 1.5) * 0.9, 1.0 + (sw - 1.5) * 0.9);
      W.set(0.15 + hit(t, 40.6, 0.4) * 0.4, t);
      W.g.position.y = 2.25 + hit(t, 40.6, 0.3) * 0.4;
      slam(word, t, 40.6, 1, 0.16, 3); word.rotation.z = -0.12;
      burst(puffs, t, 40.6, 0.4, 3.6, 1, 3, 0.8, 2);
      hud.shake = hit(t, 40.6, 0.3) * 0.45;
      hud.vignette = 0.5;
      return cam([7.5, 3.6, 8.8], [0.4, 2.3, 0.5], 38 - punch(t, 40.6, 4));
    };
  });

  /* ───── V1d 40.95–42.36：剧本说——卷轴在狼腹里展开，小红帽翻过沙漏，等 ───── */
  shot('V1d', 40.95, 42.36, 'belly', k => {
    k.add(bellyTunnel(8, 2.4), 0, 0, 1.5);
    const red = actor(k, 'doubao').wear('hood');
    const hour = thing(k, 'prop_hourglass', 1.3);
    const S = scroll3D('剧本', ['要等待猎人来', '剖开这磨难'], 4.2, 2.1); k.add(S.g, 0, 2.75, -0.6);
    const spot = new THREE.SpotLight(0xffe0d0, 7, 20, 0.5, 0.6, 1); spot.position.set(0, 7, 1); k.root.add(spot, spot.target); spot.target.position.set(0, 1, -0.8);
    const glow = k.add(sprite('glow', 6, 0xffd8c0, true, 0.35), 0, 2.9, -0.8);
    return ({ t, hud }) => {
      S.set(eo(seg(t, 41.0, 41.45)));
      red.act('idle', t).at(-0.5, 0, -0.6).tilt(0.03);
      const flipT = 41.8, fp = eo(seg(t, flipT, flipT + 0.35));
      hour.at(0.5, 0.02 + Math.sin(fp * PI) * 0.4, -0.4).rot(fp * PI);
      spOp(glow, 0.35 + hit(t, 41.0, 0.5) * 0.4);
      hud.shake = hit(t, 41.0, 0.25) * 0.25;
      hud.vignette = 0.7;
      return cam([0, 2.0, 6.4 - seg(t, 40.95, 42.36) * 0.6], [0, 1.85, -0.8], 36 - punch(t, 41.0, 3));
    };
  });

  /* ───── V1e 42.36–43.36：猎人来？——树下，智谱抱着猎枪打盹，Z 一串串往上冒 ───── */
  shot('V1e', 42.36, 43.36, 'forest', k => {
    const H = hunterCamp(k);
    return ({ t, hud }) => {
      H.sleep(t);
      hud.vignette = 0.5;
      return cam([-2.2, 1.6, 5.5 - seg(t, 42.36, 43.36) * 0.8], [0.6, 1.0, -0.8], 36);
    };
  });

  /* ───── V1f 43.36–44.75：剖开这磨难——回到狼腹，「磨难」红印砸在卷轴上，小红帽低头 ───── */
  shot('V1f', 43.36, 44.75, 'belly', k => {
    k.add(bellyTunnel(8, 2.4), 0, 0, 1.5);
    const red = actor(k, 'doubao').wear('hood');
    const hour = thing(k, 'prop_hourglass', 1.3);
    const S = scroll3D('剧本', ['要等待猎人来', '剖开这磨难'], 4.2, 2.1); k.add(S.g, 0, 2.75, -0.6); S.set(1);
    const seal = stamp('磨难', 1.0, { font: FONT.brush, color: '#c8102e', stroke: '#fff6e0', sw: 0.05 }); k.add(seal, 1.0, 2.5, -0.3); seal.rotation.z = -0.25;
    const spot = new THREE.SpotLight(0xffe0d0, 7, 20, 0.5, 0.6, 1); spot.position.set(0, 7, 1); k.root.add(spot, spot.target); spot.target.position.set(0, 1, -0.8);
    return ({ t, hud }) => {
      red.act(t > 43.58 ? 'bow' : 'idle', t, 43.58).at(-0.5, 0, -0.6);
      hour.at(0.5, 0.02, -0.4).rot(PI);
      slam(seal, t, 43.58, 1, 0.14, 2.6);
      hud.shake = hit(t, 43.58, 0.3) * 0.35;
      hud.flash = hit(t, 43.58, 0.15) * 0.3; hud.flashCol = '#c8102e';
      hud.vignette = 0.7;
      return cam([0.3, 2.0, 5.8], [0.1, 1.85, -0.8], 35 - punch(t, 43.58, 4));
    };
  });

  /* ───── V2a 44.75–46.4：小美人鱼从海底升起——光柱、泡泡，镜头跟着她往上 ───── */
  shot('V2a', 44.75, 46.4, 'deep', k => {
    k.add(disc(80, 0x062a40, -6));
    lightShafts(k.root, 7);
    for (let i = 0; i < 10; i++) { const r = rock(0.8 + rnd(i) * 1.2, 0x0f3a50); r.position.set(-9 + rnd(i * 3) * 18, -6, -4 - rnd(i * 5) * 8); k.root.add(r); }
    for (let i = 0; i < 8; i++) { const c = put(k.root, cone(0.25, 2 + rnd(i) * 2, 0x1a6a7a, 5, 0.02), -8 + i * 2.3, -6, -3 - rnd(i * 7) * 5); c.rotation.z = (rnd(i) - 0.5) * 0.3; }
    const w = actor(k, 'whale').wear('tail');
    const bub = party(k.root, 40, i => sprite('bubble', 0.3 + rnd(i) * 0.4, 0xbfe8ff, false, 0.8));
    const glow = k.add(sprite('glow', 5, 0x9ad8ff, true, 0.4), 0, 0, 0);
    return ({ t, hud }) => {
      const u = seg(t, 44.75, 46.4);
      const y = lerp(-5, 2.5, smooth(u));
      w.front(t).at(0, y, 0).noShadow().lift(Math.sin(t * 2.5) * 0.08).tilt(Math.sin(t * 2) * 0.04);
      glow.position.set(0, y + 1, -0.3);
      bubbleRise(bub, t, 0, 0, 4, 9, 0.3, -6);
      hud.vignette = 0.5;
      return cam([0.4, y + 0.9 - u * 0.4, 5.8], [0, y + 1.1, 0], 38);
    };
  });

  /* ───── V2b 46.4–48.85：浮上海面——月下海面、远处纸船。歌声化作音符盘旋升起，「璀璨」时炸成星光 ───── */
  shot('V2b', 46.4, 48.85, 'sea', k => {
    k.add(sea(260, PAL.sea, PAL.seaD, 0));
    k.add(moon(4.5), 0, 15, -90);
    k.add(shipSilhouette(1.2), 16, 0.1, -44, 0.1);
    hills(k.root, 0x071a30, 6, 90, 1.6);
    const w = actor(k, 'whale').wear('tail');
    const notes = party(k.root, 18, i => sprite('note', 0.4 + rnd(i) * 0.3, i % 3 ? 0xfff0a0 : 0xffffff, true));
    const stars = party(k.root, 40, i => spark(i, i % 2 ? 0xffffff : 0xfff0a0, 0.5));
    const splash = party(k.root, 16, i => sprite('glow', 0.25 + rnd(i) * 0.3, 0xd8f4ff, true));
    const ripple = k.add(torus(0.8, 0.03, PAL.foam, 4, 32, TAU, 0), 0, 0.03, 0); ripple.rotation.x = PI / 2;
    const glow = k.add(sprite('glow', 4, 0xfff0c0, true, 0), 0, 1.2, -0.2);
    return ({ t, bt: b, hud }) => {
      const up = eo(seg(t, 46.4, 46.75));
      const y = lerp(-1.6, -0.18, up) + Math.sin(t * 2) * 0.05;
      w.front(t).at(0, y, 0).noShadow().sq(beatSq(b, 0.02));
      if (t > 46.92) w.act('wave', t, 46.92).at(0, y, 0).noShadow();
      burst(splash, t, 46.42, 0, 0.2, 0, 3.5, 0.9, 6);
      const rp = (t - 46.4) % 1.6 / 1.6; ripple.scale.setScalar(1 + rp * 4); setOp(ripple, (1 - rp) * 0.8);
      // 音符螺旋（46.92 起）
      notes.set((o, i) => {
        const d = t - 46.92 - i * 0.07;
        if (d < 0 || t > 47.68) { o.visible = false; return; }
        o.visible = true; const a = d * 4 + i, r = 0.4 + d * 0.6;
        o.position.set(Math.cos(a) * r, 1.2 + d * 1.6, Math.sin(a) * r * 0.6);
        spOp(o as THREE.Sprite, clamp(d * 4));
      });
      burst(stars, t, 47.68, 0, 2.6, 0, 7, 1.3, 3);
      spOp(glow, seg(t, 46.92, 47.68) * 0.6 + hit(t, 47.68, 0.5));
      hud.flash = hit(t, 47.68, 0.3) * 0.6;
      hud.vignette = 0.45;
      return cam([0.5, 1.5, 7.0 - seg(t, 46.4, 48.85) * 1.2], [0, 1.2 + seg(t, 46.92, 47.68) * 0.8, -1], 38 - punch(t, 47.68, 4));
    };
  });

  /* ───── V2c 48.85–52.9：女巫的交易——洞窟里千问（女巫）与坩埚；契约卷轴展开，歌声被抽进瓶子，「谈判」盖印 ───── */
  shot('V2c', 48.85, 52.9, 'grotto', k => {
    k.add(grotto());
    const C = cauldron(); k.add(C.g, 1.9, 0, -1.6);
    k.add(bottleShelf(5), 4.6, 1.3, -1.2, -0.4); k.add(box(3.4, 1.3, 1.4, 0x2a1048, 0.02), 4.6, 0, -1.2, -0.4);
    const witch = actor(k, 'qwen').wear('witch');
    const w = actor(k, 'whale').wear('tail');
    const S = scroll3D('交易', ['歌喉', '交换', '王子的青睐'], 3.2, 2.1); k.add(S.g, 0.1, 2.25, -0.2);
    const V = voiceBottle(); k.add(V.g, 1.9, 1.75, -1.6);
    const stream = party(k.root, 16, i => sprite('note', 0.3 + rnd(i) * 0.2, 0xfff0a0, true));
    const seal = stamp('印', 0.9, { font: FONT.brush, color: '#c8102e', stroke: '#fff6e0', sw: 0.04 }); k.add(seal, 1.2, 2.1, 0.1);
    const bub = party(k.root, 24, i => sprite('bubble', 0.2 + rnd(i) * 0.3, 0xd0b0ff, false, 0.6));
    return ({ t, hud }) => {
      witch.act(t > 51.4 ? 'nod' : t > 48.92 ? 'tilt' : 'idle', t, t > 51.4 ? 51.4 : 48.92).at(2.6, 0, 0.3).flip();
      const sing = t > 50.02 && t < 50.9;
      w.front(t).at(-1.7, 0.25 + Math.sin(t * 2) * 0.08, 0.3).noShadow().tilt(Math.sin(t * 1.5) * 0.03);
      if (sing) w.emote('fx_sweat', t);
      if (t > 50.9 && t < 51.4) w.act('shake', t, 50.9).at(-1.7, 0.25 + Math.sin(t * 2) * 0.08, 0.3).noShadow();
      S.set(eo(seg(t, 49.48, 49.9)));
      // 歌声从她身上流向瓶子（50.02 → 50.9）
      stream.set((o, i) => {
        const d = (t - 50.02) / 0.9 - i * 0.05;
        if (d < 0 || d > 1) { o.visible = false; return; }
        o.visible = true;
        const p = smooth(d);
        o.position.set(lerp(-1.4, 1.9, p), lerp(1.6, 2.4, p) + Math.sin(p * PI) * 1.2, lerp(0.3, -1.6, p));
        spOp(o as THREE.Sprite, Math.sin(d * PI));
      });
      V.glow.scale.setScalar(0.3 + seg(t, 50.6, 51.0) * 0.5); V.glow.material.opacity = 0.2 + seg(t, 50.6, 51.0) * 0.8;
      (C.liquid.material as THREE.MeshBasicMaterial).color.setHex(t > 50.5 ? 0xfff0a0 : 0x7fff6a);
      slam(seal, t, 51.4, 1, 0.14, 2.4); seal.rotation.z = -0.2;
      bubbleRise(bub, t, 1.9, -1.6, 1.4, 4, 0.5, 1.8);
      hud.shake = hit(t, 51.4, 0.3) * 0.3 + hit(t, 50.02, 0.2) * 0.1;
      hud.flash = hit(t, 51.4, 0.15) * 0.3; hud.flashCol = '#c8102e';
      hud.vignette = 0.6;
      return cam([0.6 - seg(t, 48.85, 52.9) * 0.3, 1.9, 6.6 - seg(t, 48.85, 52.9) * 1.0], [0.4, 1.6, -0.4], 38 - punch(t, 51.4, 3));
    };
  });

  /* ───── V2d 52.9–56.35：刀尖上跳舞——每一拍落在一把刀尖上，红光一闪；王子是一张纸板，侧过来就什么都没有 ───── */
  shot('V2d', 52.9, 56.35, 'ballroom', k => {
    k.add(bladeFloor(11, 1.1));
    k.add(chandelier(), 0, 7.5, -1);
    for (const x of [-6, 6]) for (let i = 0; i < 4; i++) k.add(cyl(0.45, 0.5, 9, 0x3a1a2e, 10), x, 0, 4 - i * 4);
    k.add(box(30, 10, 0.5, 0x2a0c18, 0), 0, 0, -9);
    const w = actor(k, 'whale');
    const prince = k.add(princeCutout(2.2), 0, 0.6, -6.6);
    k.add(cyl(1.3, 1.5, 0.6, PAL.stone, 16), 0, 0, -6.6);
    const spotP = new THREE.SpotLight(0xffe8c0, 5, 30, 0.3, 0.5, 1); spotP.position.set(0, 9, -3); k.root.add(spotP, spotP.target); spotP.target.position.set(0, 1, -6.6);
    const pain = k.add(sprite('glow', 2.4, 0xff3050, true, 0), 0, 0.3, 0);
    const sparks = party(k.root, 12, i => spark(i, 0xffffff, 0.3));
    let lastLand = -1;
    return ({ t, bt: b, hud }) => {
      // 每拍一次落点（在刀尖网格上前后左右挪）
      const idx = b.idx, ph = b.phase;
      const land = (i: number) => [(((i * 7) % 5) - 2) * 1.1, ((((i * 3) % 3) - 1) * 1.1)];
      const [x0, z0] = land(idx), [x1, z1] = land(idx + 1);
      const hop = smooth(clamp((ph - 0.35) / 0.65));
      const x = lerp(x0, x1, hop), z = lerp(z0, z1, hop);
      const air = Math.sin(clamp((ph - 0.35) / 0.65) * PI) * 0.7;
      w.act('hop', t).at(x, 1.1, z).lift(air).noShadow().flip(x1 < x0).flash(hit(t, bt(idx), 0.18) * 0.7);
      if (t > 54.86) w.emote('fx_sweat', t);
      if (idx !== lastLand) { lastLand = idx; }
      pain.position.set(x0, 1.4, z0); spOp(pain, hit(t, bt(idx), 0.3) * 0.9);
      burst(sparks, t, bt(idx), x0, 1.15, z0, 2.5, 0.35, 6);
      // 王子：55.86「青睐」——转成侧面，纸板薄得像不存在
      const turn = eo(seg(t, 55.86, 56.3));
      prince.rotation.y = lerp(-0.1, PI / 2, turn);
      hud.shake = hit(t, bt(idx), 0.12) * 0.18;
      hud.vignette = 0.55;
      return cam([0.3, 2.6, 7.8 - seg(t, 52.9, 56.35) * 1.4], [0, 1.4, -2], 38 - punch(t, 55.86, 2));
    };
  });

  /* ───── V2x 56.35–57.38：多么荒诞——镜头整个翻过来，「荒诞」倒着砸下 ───── */
  shot('V2x', 56.35, 57.38, 'ballroom', k => {
    k.add(bladeFloor(11, 1.1));
    k.add(chandelier(), 0, 7.5, -1);
    for (const x of [-6, 6]) for (let i = 0; i < 4; i++) k.add(cyl(0.45, 0.5, 9, 0x3a1a2e, 10), x, 0, 4 - i * 4);
    const w = actor(k, 'whale');
    const word = stamp('荒诞', 1.2, { color: '#ffd166' }); k.add(word, 0.3, 2.3, 1.2);
    return ({ t, hud }) => {
      const roll = smooth(seg(t, 56.4, 56.96)) * PI;
      w.act('spin', t).at(0, 1.1, 0).noShadow().lift(0.3 + Math.sin(t * 6) * 0.1);
      slam(word, t, 56.96, 1, 0.16, 3); word.rotation.z = PI + 0.1;
      hud.shake = hit(t, 56.96, 0.3) * 0.4;
      hud.vignette = 0.6;
      return cam([0, 2.2, 6.5], [0, 1.6, 0], 38 - punch(t, 56.96, 4), roll);
    };
  });

  /* ───── V2e 57.38–60.92：剧本说：泡沫的升华是真爱的模样——黎明海面，她坐在礁石上化成泡沫，泡沫聚成一颗心，然后破掉 ───── */
  shot('V2e', 57.38, 60.92, 'dawn', k => {
    k.add(sea(260, 0x3a6fb0, 0x1a3a70, -6));
    hills(k.root, 0x2a3a6a, 6, 90, 1.6);
    const sun = k.add(sprite('glow', 26, 0xffc890, true, 0.7), -6, 4, -80);
    k.add(mesh(new THREE.CircleGeometry(3.2, 40), flat(0xffe0a0)), -6, 2.6, -85);
    const rk = k.add(rock(1.6, 0x3a3a50), 0, -0.6, 0); rk.scale.set(1.6, 0.9, 1.1);
    const w = actor(k, 'whale').wear('tail');
    const S = scroll3D('剧本', ['泡沫的升华', '是真爱的模样'], 3.4, 1.9); k.add(S.g, 3.1, 2.7, 0.2);
    const bub = party(k.root, 60, i => sprite('bubble', 0.2 + rnd(i) * 0.35, 0xffe8f0, false, 0.85));
    const heart = k.add(sprite('heart', 0.1, 0xff6b8a, true, 0), 0, 4.2, -0.5);
    const heartGlow = k.add(sprite('glow', 0.1, 0xffb3c1, true, 0), 0, 4.2, -0.6);
    const sparks = party(k.root, 30, i => spark(i, 0xffd1dc, 0.45));
    return ({ t, hud }) => {
      S.set(eo(seg(t, 57.42, 57.9)) * (1 - seg(t, 60.0, 60.4)));
      const dis = seg(t, 58.14, 59.6);
      w.front(t).at(0, 0.55, 0).alpha(1 - dis).tilt(Math.sin(t * 1.2) * 0.03);
      // 泡沫：从她身上升起，越来越多，59.16 向心形聚拢
      bub.set((o, i) => {
        const born = 58.14 + rnd(i) * 1.4, d = t - born;
        if (d < 0 || t > 60.45) { o.visible = false; return; }
        o.visible = true;
        const gather = seg(t, 59.16, 59.9);
        const a = rnd(i * 3) * TAU, r0 = 0.3 + rnd(i * 5) * 0.8;
        const fx = Math.cos(a) * r0, fy = 0.8 + d * 1.3 + rnd(i * 7), fz = Math.sin(a) * r0 * 0.5;
        const hu = rnd(i * 11) * TAU, hx = 16 * Math.pow(Math.sin(hu), 3) * 0.1, hy = (13 * Math.cos(hu) - 5 * Math.cos(2 * hu) - 2 * Math.cos(3 * hu) - Math.cos(4 * hu)) * 0.1;
        o.position.set(lerp(fx, hx * 1.1, gather), lerp(fy, 4.2 + hy * 1.1, gather), lerp(fz, -0.5, gather));
        spOp(o as THREE.Sprite, clamp(d * 3) * (1 - seg(t, 60.2, 60.45)));
      });
      const hp = pop(t, 59.9, 0.4) * (t < 60.45 ? 1 : 0);
      heart.scale.setScalar(0.1 + hp * 2.6); spOp(heart, hp * 0.9); heartGlow.scale.setScalar(0.1 + hp * 6); spOp(heartGlow, hp * 0.6);
      burst(sparks, t, 60.45, 0, 4.2, -0.5, 6, 1.2, 3);
      sun.scale.setScalar(26 + Math.sin(t) * 0.6);
      hud.flash = hit(t, 60.45, 0.25) * 0.6;
      hud.vignette = 0.4;
      const u = seg(t, 57.38, 60.92);
      return cam([0.6, 1.8 + u * 0.8, 8.4 - u * 0.8], [0.5, 1.4 + seg(t, 59.0, 60.0) * 2.0, -0.3], 38 - punch(t, 60.45, 3));
    };
  });
}

