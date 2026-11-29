import * as THREE from 'three';
import { FONT, Kit, PI, TAU, box, bt, cam, clamp, cone, cyl, disc, ei, eo, flat, glide, hit, lerp, pop, put, rnd, seg, setOp, shot, slab, slam, smooth, spOp, sprite, txt } from './core';
import type { CharId } from './cast';
import { PAL, bottleShelf, burst, castlePaper, cauldron, cloud, confettiFall, confettiPiece, grotto, hills, loopRing, mirror, page, party, princeCutout, sampler, scroll3D, shotgun, spark, stage, tower, voiceBottle, weddingArch, wolf3D } from './props';
import { actor, beatHop, beatSq, brushCard, hunterCamp, nightForest, punch, stamp, thing, voidStage } from './kit';
import { K } from './lyrics';
import { library } from './shots1';

/** 「去他的」三连：三位主角并排，三个大字踩词砸下 */
function trioShot(id: string, a: number, b: number, at: [number, number, number], color: string, stroke: string, dist: number) {
  shot(id, a, b, 'magenta', k => {
    voidStage(k, 0x3a0a2a, 0x200614);
    const trio = (['doubao', 'whale', 'claude'] as CharId[]).map(c => actor(k, c));
    trio[1].wear('tail'); trio[2].wear('crown');
    const words = [...'去他的'].map((c, i) => { const m = stamp(c, 2.4, { font: FONT.brush, color, stroke, sw: 0.07 }); k.add(m, (i - 1) * 3.3, 3.3, 2.4); m.rotation.z = (rnd(i * 5 + a) - 0.5) * 0.25; return m; });
    const flares = at.map(() => k.add(sprite('glow', 7, 0xff6bb0, true, 0), 0, 2.5, 1));
    return ({ t, bt: bb, hud }) => {
      trio.forEach((p, i) => { const x = (i - 1) * 3.2; p.act('hop', t, a).at(x, i === 1 ? 0.3 : 0, 0).lift(beatHop(bb, 0.18)).sq(beatSq(bb, 0.04)).flash(at.reduce((s, w) => s + hit(t, w, 0.1) * 0.6, 0)); if (i === 1) p.noShadow(); });
      words.forEach((w, i) => { slam(w, t, at[i], 1, 0.13, 3.2); w.position.y = 3.3 + Math.sin(t * 3 + i) * 0.04; });
      flares.forEach((f, i) => { f.position.x = (i - 1) * 3.3; spOp(f, hit(t, at[i], 0.4) * 0.8); });
      hud.shake = at.reduce((s, w) => s + hit(t, w, 0.22) * 0.5, 0);
      hud.flash = at.reduce((s, w) => s + hit(t, w, 0.1) * 0.35, 0); hud.flashCol = '#ff9ad0';
      hud.bars = 1.2; hud.vignette = 0.5;
      return cam([0, 2.6, dist - seg(t, a, b) * 1.2], [0, 2.1, 0], 40 - at.reduce((s, w) => s + punch(t, w, 5, 0.25), 0));
    };
  });
}

/** 书的最后一页（C3 用）：摊开的大页面 + THE END + 婚礼小图 */
function lastPage(k: Kit) {
  k.add(slab(80, 80, 0x2a1a16, -0.1));
  k.add(box(30, 0.12, 20, PAL.paper, 0.02), 0, -0.12, 0);
  k.add(box(30.4, 0.04, 20.4, PAL.paperDark, 0), 0, -0.15, 0);
  k.add(box(0.08, 0.14, 20, PAL.paperDark, 0), 0, -0.1, 0);
  for (let i = 0; i < 9; i++) k.add(box(11, 0.012, 0.05, 0xcdb996, 0), -7.5, 0.01, -5 + i * 1.1);
  const vign = k.add(new THREE.Group(), 7, 0.02, -2);
  put(vign, castlePaper(0.6), 0, 0, -1.5); put(vign, weddingArch(1.4), 0, 0, 1.2);
  const end = txt('THE END', 1.9, { font: FONT.serif, color: '#8c1222', weight: '900', shadow: false }); end.rotation.x = -PI / 2; end.position.set(-6.5, 0.03, -3.6); k.add(end);
  return { end };
}

export function reg4() {
  /* ───── C1a 76.7–77.52：去 / 他 / 的 ───── */
  trioShot('C1a', 76.7, 77.52, [76.76, 77.24, 77.42], '#fff6e0', '#1a1020', 11);

  /* ───── C1b 77.52–79.48：乖巧只会饲养恶狼——她把兜帽一把扯下甩掉；挂在树上的「乖巧」「和善」牌炸碎；狼扑上来，她没退 ───── */
  shot('C1b', 77.52, 79.48, 'crimson', k => {
    const F = nightForest(k, { corridor: 3.4, depth: 22, seed: 3, fireflies: 16 });
    const red = actor(k, 'doubao').wear('hood');
    const W = wolf3D(1.3); k.add(W.g, 3.2, 0, -1.6); W.g.rotation.y = 0.25;
    const hoodCloth = k.add(new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), flat(PAL.red)), 0, 0, 0); hoodCloth.visible = false;
    const s1 = k.add(sampler('乖巧', 1.6, 0.9), -3.8, 3.4, -3.2, 0.3), s2 = k.add(sampler('和善', 1.6, 0.9), -5.6, 2.9, -2.4, 0.5);
    const shards = [s1, s2].map(() => party(k.root, 16, i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.3), flat(i % 2 ? PAL.cream : PAL.woodL)); return m; }));
    const flare = k.add(sprite('glow', 6, 0xff6b6b, true, 0), -1.2, 1.4, 0.8);
    const red2 = new THREE.PointLight(0xff3050, 0, 14, 1.5); red2.position.set(0, 3, 2); k.root.add(red2);
    return ({ t, bt: b, hud }) => {
      F.fire(t);
      // 77.52「乖巧」：兜帽甩掉
      const off = t >= 77.52;
      red.wearOn('hood', !off);
      const pose = t > 79.14 ? 'surprise' : t > 78.12 ? 'idle' : 'hop';
      red.act(pose, t, t > 79.14 ? 79.14 : 77.52).at(-1.2, 0, 0.4).flip(false).lift(t < 78.12 ? beatHop(b, 0.12) : 0).sq(beatSq(b, 0.03)).flash(hit(t, 77.52, 0.2) * 0.8 + hit(t, 79.14, 0.15) * 0.4);
      const d = t - 77.52;
      hoodCloth.visible = off && d < 1.4;
      hoodCloth.position.set(-1.2 - d * 2.2, 2.0 + d * 3.5 - 2.5 * d * d, 0.6 + d * 1.5); hoodCloth.rotation.set(d * 5, d * 3, d * 4);
      spOp(flare, hit(t, 77.52, 0.5) * 0.9);
      // 77.78 牌子炸碎
      [s1, s2].forEach((s, i) => { const gone = t >= 77.78 + i * 0.1; s.visible = !gone; burst(shards[i], t, 77.78 + i * 0.1, s.position.x, s.position.y - 0.4, s.position.z, 4, 1.2, 7); });
      // 狼：78.58 张嘴，79.14 扑一步
      const lunge = eo(seg(t, 79.14, 79.34));
      W.g.position.set(lerp(3.2, 1.3, lunge), 0, lerp(-1.6, -0.2, lunge));
      W.set(t > 78.58 ? 0.55 + 0.45 * lunge : 0.15 + 0.1 * Math.sin(t * 8), t);
      W.head.rotation.z += lunge * 0.3;
      red2.intensity = 1.5 + hit(t, 79.14, 0.5) * 4;
      hud.shake = hit(t, 77.52, 0.3) * 0.45 + hit(t, 77.78, 0.3) * 0.3 + hit(t, 79.14, 0.35) * 0.6;
      hud.flash = hit(t, 77.52, 0.15) * 0.6 + hit(t, 79.14, 0.1) * 0.3; hud.flashCol = '#ffb3b3';
      hud.vignette = 0.6;
      const u = seg(t, 77.52, 79.48);
      return cam([1.6 - u * 0.8, 1.9, 7.2 - u * 1.5], [0.2, 1.3, -0.3], 38 - punch(t, 77.52, 4) - punch(t, 79.14, 5));
    };
  });

  /* ───── C1c 79.48–80.8：我要驯服龙的翅膀——公主骑在白龙娘背上冲破云层；「翅膀」时龙张开双翼，星光炸开 ───── */
  shot('C1c', 79.48, 80.8, 'dawn', k => {
    k.add(disc(200, 0x2a3a6a, -30));
    hills(k.root, 0x1e2a4a, 8, 90, 2.2);
    k.add(tower(14, 2.2), 6, -22, -20);
    const clouds = [0, 1, 2, 3, 4, 5, 6].map(i => { const c = cloud(1.6 + rnd(i) * 1.4, 0xf4e8ff); c.position.set(-16 + rnd(i * 3) * 32, -4 + rnd(i * 5) * 8, -22 + rnd(i * 7) * 14); c.scale.y *= 0.6; k.root.add(c); return c; });
    const gpt = actor(k, 'gpt', 1.2);
    const cl = actor(k, 'claude', 0.95).wear('crown');
    const trail = party(k.root, 24, i => spark(i, i % 2 ? 0xffffff : 0xffd1dc, 0.35));
    const bloom = party(k.root, 36, i => spark(i, i % 2 ? 0xfff0a0 : 0xffffff, 0.55));
    const sun = k.add(sprite('glow', 30, 0xffd8a0, true, 0.7), 14, 10, -70);
    return ({ t, hud }) => {
      const u = seg(t, 79.48, 80.8);
      const gy = 2 + u * 3.5 + Math.sin(t * 4) * 0.15, gx = -1 + u * 1.5;
      const spread = t >= 80.46;
      gpt.act(spread ? 'cast' : 'float', t, spread ? 80.46 : 79.48).at(gx, gy, 0).noShadow().flip(false).size(1 + hit(t, 80.46, 0.3) * 0.12);
      // 公主坐在龙背上（略靠镜头一侧，画在龙前面）
      cl.act('hop', t, 79.48).at(gx - 0.35, gy + 0.85, 0.45).noShadow().flip(false).tilt(-0.08);
      clouds.forEach((c, i) => { c.position.y -= 0.0; c.position.y = -4 + rnd(i * 5) * 8 - u * 9 + i * 0.2; c.position.x += 0.0; });
      trail.set((o, i) => { const ph = (t * 1.2 + rnd(i)) % 1; o.position.set(gx + 0.8 + ph * 3 + (rnd(i * 3) - 0.5), gy - 0.5 - ph * 2.5 + (rnd(i * 5) - 0.5), (rnd(i * 7) - 0.5) * 2); spOp(o as THREE.Sprite, (1 - ph) * 0.8); });
      burst(bloom, t, 80.46, gx, gy + 1, 0.3, 7, 1.0, 2);
      sun.scale.setScalar(30 + Math.sin(t * 2) * 1);
      hud.flash = hit(t, 80.46, 0.3) * 0.7 + hit(t, 79.52, 0.1) * 0.3; hud.flashCol = '#fff2d8';
      hud.shake = hit(t, 80.46, 0.3) * 0.3;
      hud.vignette = 0.4;
      return cam([gx + 3.5 - u * 1.0, gy - 0.5 + u * 0.8, 7 - u * 1.0], [gx, gy + 0.6, 0], 42 - punch(t, 80.46, 5), -0.08 + u * 0.05);
    };
  });

  /* ───── C2a 80.8–81.62：去 / 他 / 的（第二次，红字白边，更近） ───── */
  trioShot('C2a', 80.8, 81.62, [80.84, 81.32, 81.48], '#ff3b5c', '#fff6e0', 9);

  /* ───── C2b 81.62–83.46：沉默只能交换假象——她砸碎装歌喉的瓶子，撕掉契约；魔镜里的王子碎成裂纹 ───── */
  shot('C2b', 81.62, 83.46, 'grotto', k => {
    k.add(grotto());
    const C = cauldron(); k.add(C.g, 1.9, 0, -1.6);
    k.add(bottleShelf(5), 4.6, 1.3, -1.2, -0.4); k.add(box(3.4, 1.3, 1.4, 0x2a1048, 0.02), 4.6, 0, -1.2, -0.4);
    const witch = actor(k, 'qwen').wear('witch');
    const w = actor(k, 'whale').wear('tail');
    const S = scroll3D('交易', ['歌喉', '交换', '王子的青睐'], 3.6, 2.4); k.add(S.g, 0.1, 2.6, -0.2);
    const V = voiceBottle(); k.add(V.g, 1.9, 1.75, -1.6);
    const M = mirror(2.6, 4); k.add(M.g, -4.2, 0, -1.4, 0.55);
    const ghost = princeCutout(2.4); ghost.position.set(0, 0.3, 0.1); ghost.rotation.y = 0; M.g.add(ghost);
    ((ghost.userData.card as THREE.Mesh).material as THREE.MeshToonMaterial).transparent = true; ((ghost.userData.card as THREE.Mesh).material as THREE.MeshToonMaterial).opacity = 0.55;
    const glass = party(k.root, 20, i => spark(i, 0xbfe8ff, 0.35));
    const notes = party(k.root, 20, i => sprite('note', 0.35 + rnd(i) * 0.3, 0xfff0a0, true));
    const rips = party(k.root, 14, i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), flat(PAL.paper)); m.rotation.set(rnd(i), rnd(i * 3), 0); return m; });
    const flare = k.add(sprite('glow', 6, 0xfff0a0, true, 0), 1.9, 2.3, -1.4);
    return ({ t, bt: b, hud }) => {
      witch.act(t > 82.12 ? 'shake' : 'idle', t, 82.12).at(2.8, 0, 0.5).flip();
      const mode = t < 82.12 ? 'shake' : 'hop';
      w.act(mode, t, t < 82.12 ? 81.62 : 82.12).at(-1.4, 0.25 + Math.sin(t * 2) * 0.08, 0.4).noShadow().lift(t >= 82.12 ? beatHop(b, 0.2) : 0).flash(hit(t, 82.12, 0.2) * 0.6);
      // 82.12 瓶子碎：歌声飞回她身上
      const broke = t >= 82.12;
      V.g.visible = !broke;
      burst(glass, t, 82.12, 1.9, 2.3, -1.5, 5, 1.0, 7);
      notes.set((o, i) => { const d = (t - 82.12) / 0.6 - i * 0.03; if (d < 0 || d > 1) { o.visible = false; return; } o.visible = true; const p = smooth(d); o.position.set(lerp(1.9, -1.2, p), lerp(2.3, 1.6, p) + Math.sin(p * PI) * 1.4, lerp(-1.5, 0.5, p)); spOp(o as THREE.Sprite, Math.sin(d * PI)); });
      spOp(flare, hit(t, 82.12, 0.5) * 0.9 + seg(t, 82.6, 83.46) * 0.0);
      // 82.64 契约撕掉
      S.set(1 - ei(seg(t, 82.64, 82.9)));
      burst(rips, t, 82.64, 0.1, 2.4, -0.1, 3.5, 1.2, 5);
      // 83.16 镜子碎
      M.cracks.visible = t >= 83.16;
      (M.face.material as THREE.MeshBasicMaterial).color.setHex(t >= 83.16 ? 0x8a94a8 : 0xcfd8e8);
      ghost.visible = t < 83.16 + 0.05 || Math.sin(t * 40) > 0.3; (ghost.userData.card as THREE.Mesh).visible = t < 83.4;
      hud.shake = hit(t, 82.12, 0.3) * 0.5 + hit(t, 82.64, 0.25) * 0.3 + hit(t, 83.16, 0.3) * 0.6;
      hud.flash = hit(t, 82.12, 0.15) * 0.5 + hit(t, 83.16, 0.15) * 0.6; hud.flashCol = '#fff';
      hud.vignette = 0.55;
      const u = seg(t, 81.62, 83.46);
      return cam([0.4 - u * 1.4, 1.9, 6.4 - u * 0.6], [lerp(0.4, -1.6, seg(t, 82.9, 83.3)), 1.7, -0.4], 38 - punch(t, 82.12, 4) - punch(t, 83.16, 4));
    };
  });

  /* ───── C2c 83.46–84.92：这次不用王子登场——舞台聚光灯下的纸板王子，「不用」红印，活板门一开，他掉下去了 ───── */
  shot('C2c', 83.46, 84.92, 'ballroom', k => {
    const St = stage(); k.add(St.g);
    const prince = k.add(princeCutout(2.3), 0, 0.02, 1.6);
    const word = stamp('不用', 1.6, { font: FONT.hei, color: '#ff3b5c', stroke: '#fff6e0', sw: 0.07 }); k.add(word, 0.2, 3.2, 3.6); word.rotation.z = -0.18;
    const crowd: [CharId, number, number][] = [['kimi', -4.4, 1.0], ['gemini', -6.2, 1.8], ['zai', 4.4, 1.0], ['qwen', 6.2, 1.8]];
    const cs = crowd.map(([id, x, z]) => { const a = actor(k, id); if (id === 'gemini') a.wear('bow'); if (id === 'qwen') a.wear('witch'); if (id === 'kimi') a.wear('tiara'); return { a, x, z }; });
    const puff = party(k.root, 10, i => sprite('smoke', 0.6 + rnd(i) * 0.5, 0xd8c8b8, false, 0.6));
    return ({ t, bt: b, hud }) => {
      slam(word, t, 83.82, 1, 0.13, 2.8);
      const open = ei(seg(t, 84.1, 84.22));
      St.trap.rotation.x = open * PI / 2;
      const fall = seg(t, 84.12, 84.5);
      prince.position.set(0, 0.02 - fall * fall * 6, 1.6); prince.rotation.z = fall * 0.6; prince.visible = fall < 1;
      burst(puff, t, 84.12, 0, 0.4, 1.6, 2.5, 0.8, 1.5);
      // 84.56「登场」聚光灯扫向空位
      St.spot.target.position.set(Math.sin(Math.max(0, t - 84.56) * 12) * 1.5 * Math.exp(-(t - 84.56) * 3), 0, 1.6);
      cs.forEach(({ a, x, z }, i) => a.act(t > 84.1 ? 'hop' : 'idle', t + i * 0.1, 84.1).at(x, 0, z).flip(x > 0).lift(t > 84.1 ? beatHop(b, 0.15) : 0));
      hud.shake = hit(t, 83.82, 0.25) * 0.4 + hit(t, 84.1, 0.3) * 0.5;
      hud.flash = hit(t, 83.82, 0.12) * 0.4; hud.flashCol = '#ff6b8a';
      hud.vignette = 0.5;
      return cam([0, 2.8, 11.5 - seg(t, 83.46, 84.92) * 1.5], [0, 2.0, 0.5], 40 - punch(t, 83.82, 4) - punch(t, 84.1, 3));
    };
  });

  /* ───── C3 84.92–89.1：如果被爱才是终章——我要自己写答案。公主拿着笔走到 THE END 跟前，两笔红墨划掉，写下「答案」 ───── */
  shot('C3', 84.92, 89.1, 'golden', k => {
    lastPage(k);
    const cl = actor(k, 'claude').wear('crown');
    const brush = thing(k, 'prop_brush', 1.6);
    const strokes = [0, 1].map(i => { const m = k.add(box(6.6, 0.1, 0.35, 0xc8102e, 0), -6.5, 0.02, -3.6 + (i ? 0.35 : -0.35)); m.rotation.y = i ? 0.12 : -0.1; m.scale.x = 0.001; return m; });
    const ans = brushCard('答案', 2.2, { color: '#c8102e', stroke: '#fff6e0', sw: 0.03, shadow: false }); ans.rotation.x = -PI / 2; ans.position.set(-6.3, 0.05, -0.6); k.add(ans);
    const sub = txt('这一次，她自己写。', 0.5, { font: FONT.brush, color: '#5a3a2a', shadow: false }); sub.rotation.x = -PI / 2; sub.position.set(-6.3, 0.04, 1.2); k.add(sub);
    const ink = party(k.root, 16, i => sprite('glow', 0.18 + rnd(i) * 0.2, 0xc8102e, false, 0.95));
    const pulse = k.add(sprite('glow', 7, 0xffd166, true, 0), -6.5, 0.6, -3.6);
    return ({ t, hud }) => {
      // 84.96 走入 → 86.0 站定在字前
      const w = seg(t, 84.96, 86.0), x = lerp(-1.0, -5.0, smooth(w));
      if (w < 1) cl.walkBy((x + 1) * -1.3).at(x, 0, -1.8).flip(false);
      else cl.act(t > 86.94 ? 'hop' : 'idle', t, 86.94).at(x, 0, -1.8).flip(false).lift(t > 86.94 && t < 87.4 ? Math.sin(seg(t, 86.94, 87.4) * PI) * 0.4 : 0);
      brush.at(x - 0.55, 0.05 + (w < 1 ? Math.abs(Math.sin(t * 9)) * 0.05 : 0.2 + Math.sin(t * 3) * 0.05), -1.5).rot(-0.6 + (t > 86.9 && t < 88.0 ? Math.sin((t - 86.9) * 14) * 0.5 : 0));
      // 86.46「终章」THE END 发亮；86.94 / 87.58 两笔划掉；88.1 开始写，88.52「答案」
      spOp(pulse, hit(t, 86.46, 0.8) * 0.8);
      strokes.forEach((s, i) => { const p = eo(seg(t, i ? 87.58 : 86.94, (i ? 87.58 : 86.94) + 0.28)); s.scale.x = Math.max(0.001, p); s.position.x = -6.5 - 3.3 * (1 - p) * (i ? -1 : 1); });
      ans.visible = t >= 88.52; const ap = pop(t, 88.52, 0.3); ans.scale.setScalar(Math.max(0.001, ap * 1.1));
      setOp(sub, seg(t, 88.9, 89.1));
      burst(ink, t, 86.94, -5.6, 0.3, -3.6, 3, 0.8, 4);
      hud.shake = hit(t, 86.94, 0.25) * 0.35 + hit(t, 87.58, 0.25) * 0.3 + hit(t, 88.52, 0.3) * 0.4;
      hud.flash = hit(t, 88.52, 0.15) * 0.4; hud.flashCol = '#ffe0b0';
      hud.vignette = 0.45;
      const u = seg(t, 84.92, 89.1);
      return glide(cam([-2.5, 6.5, 6], [-4.5, 0.4, -2.2], 42), cam([-5.0, 5.2, 2.6], [-6.2, 0.3, -2.4], 36), u, 0.5);
    };
  });

  /* ───── C4a 89.1–91.06：我宁愿…自己拿起——猎人还在树下睡；她走过去，把猎枪拿了起来；猎人惊醒 ───── */
  shot('C4a', 89.1, 91.06, 'forest', k => {
    const H = hunterCamp(k);
    const red = actor(k, 'doubao');
    const gun = H.gun;
    const glint = k.add(sprite('spark', 0.8, 0xffffff, true, 0), 0, 0, 0);
    return ({ t, hud }) => {
      H.sleep(t, t > 90.55);
      const w = seg(t, 89.14, 89.76), x = lerp(-4.6, -0.6, smooth(w));
      if (w < 1) red.walkBy((x + 4.6) * 1.3).at(x, 0, 0.1);
      else red.act(t > 90.3 ? 'nod' : 'idle', t, 90.3).at(x, 0, 0.1).flip(false);
      // 90.3 拿起：枪从树边移到她身侧，转成平举
      const g = eo(seg(t, 90.3, 90.7));
      gun.position.set(lerp(0.35, x + 0.25, g), lerp(0.12, 0.95, g), lerp(-0.9, 0.5, g));
      gun.rotation.set(0, lerp(0.3, 0.0, g), lerp(1.15, 0.12, g));
      glint.position.set(gun.position.x + 1.6, gun.position.y + 0.2, gun.position.z + 0.1); spOp(glint, hit(t, 90.72, 0.3));
      hud.flash = hit(t, 90.72, 0.1) * 0.3;
      hud.shake = hit(t, 90.55, 0.2) * 0.15;
      hud.vignette = 0.55;
      const u = seg(t, 89.1, 91.06);
      return cam([-2.0 + u * 0.8, 1.7, 6.0 - u * 1.4], [0.0, 1.0, -0.6], 36 - punch(t, 90.3, 2));
    };
  });

  /* ───── C4b 91.06–93.08：猎枪！——仰拍英雄镜：她横端猎枪，风卷起书页；黑暗里狼眼亮起 ───── */
  shot('C4b', 91.06, 93.08, 'crimson', k => {
    nightForest(k, { corridor: 3.0, depth: 22, seed: 5, fireflies: 14 });
    const red = actor(k, 'doubao');
    const gun = k.add(shotgun(), 0.25, 1.02, 0.42);
    const pages = party(k.root, 26, i => page(i, 0.3 + rnd(i) * 0.3));
    const eyes = [[-3.2, 1.9, -7], [-2.6, 1.9, -7]].map(([x, y, z]) => k.add(sprite('firefly', 0.5, 0xffd43b, true, 0), x, y, z));
    const rim = new THREE.PointLight(0xff3050, 2.5, 16, 1.4); rim.position.set(2, 3, -2); k.root.add(rim);
    return ({ t, bt: b, hud }) => {
      red.act('idle', t).at(0, 0, 0).flip(false).sq(beatSq(b, 0.02)).flash(hit(t, 91.08, 0.15) * 0.4);
      // 91.08「猎枪！」枪口抬平（咔）
      const up = eo(seg(t, 91.08, 91.3));
      gun.rotation.set(0, 0.25, lerp(-0.6, 0.28, up));
      gun.position.set(0.25, lerp(0.8, 1.02, up), 0.42);
      pages.set((o, i) => { const ph = (t * 0.5 + rnd(i)) % 1; o.position.set(-6 + ph * 12, 0.3 + rnd(i * 3) * 3 + Math.sin(ph * 6 + i) * 0.5, -3 + rnd(i * 5) * 5); o.rotation.set(t * 4 + i, t * 3, t * 2); });
      eyes.forEach(e => spOp(e, seg(t, 92.0, 92.5) * (0.7 + 0.3 * Math.sin(t * 7))));
      rim.intensity = 2.5 + b.pulse * 1.5;
      hud.shake = hit(t, 91.08, 0.25) * 0.35;
      hud.vignette = 0.6;
      const u = seg(t, 91.06, 93.08);
      return cam([0.3, 0.85 + u * 0.15, 5.0 - u * 1.4], [0.1, 1.15, 0], 34 - punch(t, 91.08, 3) - u * 2);
    };
  });

  /* ───── C5 93.08–96.98：毙掉这循环的回响——砰！子弹穿过「剧本」循环之环，环碎、狼散成纸片；「回响」时一圈冲击波 ───── */
  shot('C5', 93.08, 96.98, 'void', k => {
    k.add(disc(70, 0x1a0a12));
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; k.add(cone(0.7, 9 + rnd(i) * 7, 0x2a0a18, 4), Math.cos(a) * 20, 0, Math.sin(a) * 20 - 5, a); }
    const red = actor(k, 'doubao');
    const gun = k.add(shotgun(), -3.0, 1.0, 2.4);
    const L = loopRing(3.6, 3); k.add(L.g, 3.2, 3.4, -2);
    const W = wolf3D(1.3); k.add(W.g, 3.6, 0, -2.4); W.g.rotation.y = 0.2;
    const muzzle = k.add(sprite('spark', 2.4, 0xfff0a0, true, 0), 0, 0, 0);
    const tracer = k.add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 0.06).translate(0.5, 0, 0), new THREE.MeshBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })), -1.2, 1.1, 2.4);
    const paper = party(k.root, 70, i => page(i, 0.35 + rnd(i) * 0.4));
    const wolfPaper = party(k.root, 40, i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.5), flat(i % 3 ? PAL.wolf : PAL.wolfL)); return m; });
    const shock = k.add(sprite('ring', 1, 0xffffff, true, 0), 3.2, 3.4, -1.5);
    const shock2 = k.add(sprite('ring', 1, 0xff6b8a, true, 0), 3.2, 3.4, -1.4);
    const echo = [0, 1, 2].map(i => { const m = stamp('回响', 1.5, { font: FONT.brush, color: '#fff6e0', stroke: '#1a1020', sw: 0.05 }); k.add(m, 2.6 + i * 0.5, 5.8 + i * 0.45, 1.5 - i * 0.6); return m; });
    const smoke = party(k.root, 10, i => sprite('smoke', 0.6 + rnd(i) * 0.5, 0xd8d0d8, false, 0.6));
    return ({ t, hud }) => {
      const shotAt = 93.13;
      red.act(t > shotAt ? 'surprise' : 'idle', t, shotAt).at(-3.6, 0, 2.4).flip(true).sq(hit(t, shotAt, 0.3) * 0.2);
      gun.position.set(-3.0 - hit(t, shotAt, 0.2) * 0.35, 1.0, 2.75); gun.rotation.set(0, 0.28, 0.25 + hit(t, shotAt, 0.25) * 0.3);
      // 枪口焰 + 弹道
      const tip = new THREE.Vector3(1.9, 0.1, 0).applyEuler(gun.rotation).add(gun.position);
      muzzle.position.copy(tip); muzzle.scale.setScalar(2.4 + hit(t, shotAt, 0.1) * 2); spOp(muzzle, hit(t, shotAt, 0.18));
      burst(smoke, t, shotAt, tip.x, tip.y, tip.z, 1.5, 1.2, 0.5);
      const target = new THREE.Vector3(3.2, 3.4, -2);
      const tl = seg(t, shotAt, shotAt + 0.16), dir = target.clone().sub(tip);
      tracer.visible = t > shotAt && t < shotAt + 0.4;
      tracer.position.copy(tip); tracer.lookAt(target); tracer.rotateY(-PI / 2);
      tracer.scale.x = dir.length() * tl; (tracer.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - seg(t, shotAt + 0.16, shotAt + 0.4));
      // 环：旋转 → 93.29 中弹炸散
      const hitAt = shotAt + 0.16;
      L.set(t, t * 1.6, seg(t, hitAt, hitAt + 0.9));
      burst(paper, t, hitAt, 3.2, 3.4, -2, 7, 2.6, 2.5);
      // 狼：93.76「这」散成纸片
      const gone = t >= 93.76;
      W.g.visible = !gone; W.set(0.3, t);
      burst(wolfPaper, t, 93.76, 3.6, 1.3, -2.4, 5, 2.2, 3);
      // 95.28「回响」冲击波 + 三层回响字
      const sp = seg(t, 95.28, 96.3);
      shock.scale.setScalar(1 + sp * 40); spOp(shock, (1 - sp) * 0.9);
      const sp2 = seg(t, 95.28 + 0.12, 96.5); shock2.scale.setScalar(1 + sp2 * 30); spOp(shock2, (1 - sp2) * 0.7);
      echo.forEach((m, i) => { slam(m, t, 95.28 + i * 0.1, 1 - i * 0.12, 0.14, 2.4); setOp(m, (1 - i * 0.3) * (1 - seg(t, 96.4, 96.9))); m.visible = t >= 95.28 + i * 0.1; });
      hud.shake = hit(t, shotAt, 0.5) * 1.0 + hit(t, hitAt, 0.4) * 0.5 + hit(t, 93.76, 0.3) * 0.3 + hit(t, 95.28, 0.5) * 0.7;
      hud.flash = hit(t, shotAt, 0.25) * 1.0 + hit(t, 95.28, 0.3) * 0.8; hud.flashCol = '#fff';
      hud.vignette = 0.55;
      const u = seg(t, 93.08, 96.98);
      return cam([0.2 + u * 0.6, 2.6, 11 - u * 1.4], [0.2, 2.2, 0], 40 - punch(t, shotAt, 6) - punch(t, 95.28, 5));
    };
  });

  /* ───── C6 96.98–100.9：我 对 此！感——（静默，画面褪色定格）——到 厌 烦！八位一起 ───── */
  shot('C6', 96.98, 100.9, 'magenta', k => {
    voidStage(k, 0x3a0a2a, 0x200614);
    const line: [CharId, number, number][] = [['doubao', -4.6, 0.4], ['whale', -2.75, 0.2], ['claude', -0.9, 0.4], ['gemini', 0.9, 0.4], ['kimi', 2.75, 0.2], ['qwen', 4.6, 0.4], ['zai', -1.9, -1.8], ['gpt', 1.9, -2.0]];
    const cast = line.map(([id, x, z]) => { const a = actor(k, id, id === 'gpt' ? 1.1 : 1); if (id === 'whale') a.wear('tail'); if (id === 'claude') a.wear('crown'); if (id === 'gemini') a.wear('bow'); if (id === 'qwen') a.wear('witch'); if (id === 'kimi') a.wear('tiara'); return { a, id, x, z }; });
    const words = [['我', K.wo], ['对', K.dui], ['此！', K.ci], ['感', K.gan]] as const;
    const cards = words.map(([w], i) => { const m = stamp(w, 1.7, { font: FONT.brush, color: '#fff6e0', stroke: '#1a1020', sw: 0.06 }); k.add(m, -4.2 + i * 2.6, 4.4 + (i % 2) * 0.4, 2.6); m.rotation.z = (rnd(i * 3) - 0.5) * 0.2; return m; });
    const big = [['厌', K.yan, -2.3], ['烦！', K.fan, 2.4]] as const;
    const bigs = big.map(([w, , x]) => { const m = stamp(w, 3.4, { font: FONT.brush, color: '#ff3b5c', stroke: '#fff6e0', sw: 0.07 }); k.add(m, x, 4.6, 3.2); m.rotation.z = (rnd(x) - 0.5) * 0.2; return m; });
    const sparks = party(k.root, 60, i => spark(i, i % 2 ? 0xff6bb0 : 0xffffff, 0.5));
    return ({ t, bt: b, hud }) => {
      const frozen = t >= K.gan && t < K.dao;
      const T = frozen ? K.gan : t;
      const run = t >= 100.35;
      cast.forEach(({ a, id, x, z }, i) => {
        if (run) {
          const dir = x < 0 ? -1 : 1, d = (t - 100.35) * 7;
          a.walkBy(d * 1.4).at(x + dir * d, id === 'whale' ? 0.3 : 0, z).flip(dir > 0);
          if (id === 'gpt') a.act('hover', t, 100.35).at(x + dir * d, 1.2 + d * 0.5, z).noShadow();
          if (id === 'whale') a.noShadow();
          return;
        }
        const hop = t < K.gan || t >= K.dao;
        a.act(id === 'gpt' ? (hop ? 'cast' : 'float') : (hop ? 'hop' : 'idle'), T + i * 0.05, 96.98).at(x, id === 'whale' ? 0.3 : 0, z).lift(hop && id !== 'gpt' ? beatHop(b, 0.2) : 0).sq(beatSq(b, 0.03)).flash(hit(t, K.yan, 0.12) * 0.5 + hit(t, K.fan, 0.12) * 0.7);
        if (id === 'whale') a.noShadow();
      });
      cards.forEach((c, i) => { slam(c, t, words[i][1], 1, 0.12, 2.6); c.visible = c.visible && t < K.hush; });
      bigs.forEach((m, i) => slam(m, t, big[i][1], 1, 0.16, 3.4));
      burst(sparks, t, K.fan, 0, 2.5, 1, 9, 1.6, 4);
      // 静默：褪色定格 + 遮幅收紧
      hud.tint = frozen ? 'grayscale(1) contrast(1.15) brightness(0.8)' : '';
      hud.bars = frozen ? 2.2 : 1.2;
      hud.shake = frozen ? 0 : words.reduce((s, w) => s + hit(t, w[1], 0.2) * 0.4, 0) + hit(t, K.yan, 0.3) * 0.7 + hit(t, K.fan, 0.4) * 0.9;
      hud.flash = hit(t, K.dao, 0.15) * 0.6 + hit(t, K.fan, 0.25) * 0.9 + hit(t, K.yan, 0.15) * 0.5; hud.flashCol = '#ffd1e0';
      hud.vignette = 0.5;
      const u = seg(t, 96.98, 100.9);
      return cam([0, 2.8, 14 - u * 2.5 - hit(t, K.fan, 0.6) * 1.2], [0, 2.2, 0], 42 - words.reduce((s, w) => s + punch(t, w[1], 3), 0) - punch(t, K.yan, 4) - punch(t, K.fan, 6));
    };
  });

  /* ───── OUT 100.9–111.5：清晨书房。书合上了，封面换成了她们自己的书名；八个人列队从桌上走向窗外的光 ───── */
  shot('OUT', 100.9, 130, 'morning', k => {
    const L = library(k, '逃离童话镇', 0x1d2a5a);
    L.bk.cover.rotation.z = 0;
    k.add(disc(0.22, 0x0b0a16, 0.0), 1.6, 0.96, -1.2).rotation.x = 0;
    // 窗与晨光
    const win = k.add(new THREE.Group(), 9, 3.5, -8.6);
    put(win, box(5.2, 6.4, 0.3, 0xf4e8d8, 0.03), 0, 0, 0);
    put(win, new THREE.Mesh(new THREE.PlaneGeometry(4.6, 5.8), new THREE.MeshBasicMaterial({ color: 0xfff6e0, fog: false })), 0, 3.2, 0.2);
    put(win, box(0.14, 5.8, 0.1, 0xf4e8d8, 0), 0, 0.3, 0.25); put(win, box(4.6, 0.14, 0.1, 0xf4e8d8, 0), 0, 3.2, 0.25);
    const beam = k.add(new THREE.Mesh(new THREE.PlaneGeometry(7, 26), new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })), 6, 4, -2);
    beam.rotation.set(0, 0.3, -0.9);
    const sunL = new THREE.DirectionalLight(0xfff0d0, 1.5); sunL.position.set(10, 8, 2); k.root.add(sunL);
    const order: CharId[] = ['doubao', 'whale', 'claude', 'gemini', 'kimi', 'qwen', 'zai', 'gpt'];
    const cast = order.map(id => { const a = actor(k, id, id === 'gpt' ? 1.05 : 1); if (id === 'claude') a.wear('crown'); if (id === 'gemini') a.wear('bow'); if (id === 'kimi') a.wear('tiara'); return a; });
    const pages = party(k.root, 20, i => page(i, 0.3 + rnd(i) * 0.3));
    const card = brushCard('这一次，她自己写结局。', 0.72, { color: '#fff6e0', stroke: '#2a1a16', sw: 0.03 }); k.add(card, 0, 3.0, 5.5);
    return ({ t, hud }) => {
      L.tick(t);
      // 列队：从书的左侧走到右侧出画（队首 100.9 出发）
      cast.forEach((a, i) => {
        const d = Math.max(0, t - 100.9 - i * 0.55) * 1.6;
        const x = -7.5 + d, z = 2.6 + (i % 2) * 0.5 - (i === 7 ? 0.8 : 0);
        if (i === 7) a.act('hover', t).at(x, 1.1 + Math.sin(t * 2) * 0.1, z).noShadow().flip(true);
        else a.walkBy(d * 1.35).at(x, 0, z).flip(true);
        a.alpha(d > 0 ? 1 : 0);
        if (x > 12) a.hide();
      });
      pages.set((o, i) => { const ph = (t * 0.05 + rnd(i)) % 1; o.position.set(-8 + rnd(i * 3) * 16, 7 - ph * 7, -4 + rnd(i * 5) * 8); o.rotation.set(t * 0.8 + i, t * 0.6, t * 0.5); });
      const cp = seg(t, 103.6, 104.6) * (1 - seg(t, 108.0, 108.9));
      setOp(card, cp); card.position.y = 3.0 + (1 - cp) * 0.2;
      hud.vignette = 0.45;
      hud.bars = 1.2;
      const u = seg(t, 100.9, 111.5);
      return cam([-1 + u * 1.5, 3.2 + u * 1.2, 11 + u * 3], [1.5 + u * 1.5, 1.4, -0.5], 40);
    };
  });
}

void clamp; void cyl; void confettiFall; void confettiPiece; void bt;
