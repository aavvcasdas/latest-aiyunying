import * as THREE from 'three';
import { FONT, PI, TAU, box, cam, clamp, cone, cyl, disc, eo, glide, hit, lerp, pop, put, rnd, seg, setOp, shot, slab, slam, smooth, spOp, sprite, txt } from './core';
import { PAL, bigDoor, burst, cloud, coffinRoom, confettiFall, confettiPiece, frame, heartKey, hills, moon, page, party, pedestal, pine, princeCutout, spark, spinningWheel, tower, web } from './props';
import { actor, beatHop, beatSq, punch, stamp } from './kit';

/** 高塔外景（塔 + 荒原 + 云） */
function towerLand(k: import('./core').Kit) {
  k.add(disc(120, 0x2a2434));
  hills(k.root, 0x1e1a2a, 8, 70, 1.5);
  const tw = k.add(tower(14, 2.2), 0, 0, 0);
  for (let i = 0; i < 16; i++) { const a = rnd(i) * TAU, d = 6 + rnd(i * 3) * 14; const p = pine(2 + rnd(i * 5) * 3, 0x1f3a3a, 0x16302e); p.position.set(Math.cos(a) * d, 0, Math.sin(a) * d); k.root.add(p); }
  const clouds = [0, 1, 2, 3, 4].map(i => { const c = cloud(1.4 + rnd(i) * 0.8, 0x5a4a6a); c.position.set(-20 + i * 10 + rnd(i * 3) * 4, 12 + rnd(i * 5) * 6, -18 - rnd(i * 7) * 10); c.scale.y *= 0.6; k.root.add(c); return c; });
  return { tw, clouds };
}

export function reg3() {
  /* ───── PC1a 60.92–62.2：高塔是——闪电里，镜头从塔脚一路摇上去 ───── */
  shot('PC1a', 60.92, 62.2, 'storm', k => {
    const L = towerLand(k);
    k.add(moon(3, 0xd8d0ff), 18, 22, -70);
    const bolt = k.add(sprite('glow', 40, 0xd8e0ff, true, 0), 0, 20, -30);
    const A = cam([7, 1.2, 13], [0, 5, 0], 44), B = cam([5, 13, 9], [0, 13.5, 0], 40);
    return ({ t, hud }) => {
      L.clouds.forEach((c, i) => { c.position.x += 0.0; c.position.y = 12 + rnd(i * 5) * 6 + Math.sin(t * 0.3 + i) * 0.2; });
      spOp(bolt, hit(t, 60.98, 0.25) * 0.9);
      hud.flash = hit(t, 60.98, 0.12) * 0.9; hud.flashCol = '#e8ecff';
      hud.shake = hit(t, 60.98, 0.4) * 0.5;
      hud.vignette = 0.55;
      return glide(A, B, seg(t, 60.92, 62.2), 0.5);
    };
  });

  /* ───── PC1b 62.2–63.08：棺椁——正俯拍塔顶卧室：公主躺在六角床上，四支蜡烛，像一口棺 ───── */
  shot('PC1b', 62.2, 63.08, 'storm', k => {
    k.add(coffinRoom(4.2));
    const claude = actor(k, 'claude').wear('crown');
    const petals = party(k.root, 24, i => { const m = confettiPiece(i, [0x8a1a3a, 0xc8304a, 0x5a0a20]); m.rotation.x = -PI / 2; return m; });
    petals.set((o, i) => { const a = rnd(i) * TAU, d = 1.2 + rnd(i * 3) * 2.6; o.position.set(Math.cos(a) * d, 0.03, Math.sin(a) * d); o.rotation.z = rnd(i * 5) * TAU; });
    return ({ t, hud }) => {
      // 平躺：头朝 -z（枕头那端）
      claude.front(t).at(0, 0.62, 0.1).lay(1).yaw(0).noShadow();
      hud.shake = hit(t, 62.2, 0.3) * 0.45;
      hud.vignette = 0.7;
      const u = seg(t, 62.2, 63.08);
      return cam([0, 10 - u * 2.2, 0.02], [0, 0, 0], 38 - punch(t, 62.2, 5));
    };
  });

  /* ───── PC1c 63.08–64.88：纺锤是预设的网——纺车飞转、针尖闪光；蛛网从暗处张开，「网」字时整个铺满镜头 ───── */
  shot('PC1c', 63.08, 64.88, 'storm', k => {
    k.add(disc(12, 0x2a2434));
    k.add(new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 6, 24, 1, true), new THREE.MeshToonMaterial({ color: 0x4a4458, side: THREE.BackSide })), 0, 3, 0);
    const SW = spinningWheel(); k.add(SW.g, -0.9, 0, 0, 0.35);
    const claude = actor(k, 'claude').wear('crown');
    const W = k.add(web(6, 8, 14), 0, 1.6, 2.2);
    const glint = k.add(sprite('spark', 0.6, 0xffffff, true, 0), -1.6, 1.65, -0.1);
    const candles = [[-3, -2], [3, -2.5], [2.5, 2]].map(([x, z]) => { k.add(cyl(0.1, 0.12, 1.1, PAL.cream, 8, 0.01), x, 0, z); return k.add(sprite('glow', 1.3, 0xffc870, true), x, 1.35, z); });
    return ({ t, hud }) => {
      SW.wheel.rotation.z = -t * 9;
      spOp(glint, 0.4 + 0.6 * Math.abs(Math.sin(t * 7)));
      claude.act(t > 63.5 ? 'tilt' : 'idle', t, 63.5).at(1.3, 0, 0.4).flip();
      candles.forEach((c, i) => c.scale.setScalar(1.2 + 0.2 * Math.sin(t * 9 + i)));
      // 网：63.72 开始张，64.54「网」啪地撑满
      const wp = 0.15 + 0.35 * eo(seg(t, 63.72, 64.5)) + 0.5 * eo(seg(t, 64.54, 64.66));
      W.scale.setScalar(wp * 1.4); (W.material as THREE.LineBasicMaterial).opacity = 0.25 + wp * 0.7; W.visible = t > 63.5;
      W.rotation.z = t * 0.1;
      hud.flash = hit(t, 64.54, 0.15) * 0.5; hud.flashCol = '#fff';
      hud.shake = hit(t, 64.54, 0.3) * 0.35 + hit(t, 63.08, 0.2) * 0.2;
      hud.vignette = 0.65;
      return cam([0.4, 1.7, 6.2 - seg(t, 63.08, 64.88) * 1.2], [0, 1.3, 0], 38 - punch(t, 64.54, 4) - punch(t, 63.08, 3));
    };
  });

  /* ───── PC2a 64.88–67.08：恶龙是借口——白龙娘盘旋在塔顶怒吼，然后歪头：她只是个借口 ───── */
  shot('PC2a', 64.88, 67.08, 'crimson', k => {
    const L = towerLand(k);
    const gpt = actor(k, 'gpt', 1.6);
    const fire = party(k.root, 20, i => sprite('glow', 0.5 + rnd(i) * 0.5, i % 2 ? 0xff6a2a : 0xffc040, true));
    const glow = k.add(sprite('glow', 8, 0xff6a2a, true, 0), 0, 0, 0);
    const roarRing = k.add(sprite('ring', 1, 0xffc0a0, true, 0), 0, 0, 0);
    return ({ t, bt: b, hud }) => {
      const x = 3.6 + Math.sin(t * 0.8) * 0.4, y = 11.5 + Math.sin(t * 1.6) * 0.35;
      const mode = t > 66.32 ? 'tilt' : 'rage';
      gpt.act(mode, t, t > 66.32 ? 66.32 : 64.92).at(x, y, 0.5).noShadow().flip().sq(beatSq(b, 0.02));
      if (t > 66.32) gpt.emote('fx_question', t);
      // 火焰呼吸（64.92 ~ 65.9）
      fire.set((o, i) => { const d = (t - 64.92) * 1.6 - rnd(i) * 0.6; if (d < 0 || d > 1 || t > 66.1) { o.visible = false; return; } o.visible = true; o.position.set(x - 1.2 - d * 4.5 + (rnd(i * 3) - 0.5) * d * 2, y + 0.2 - d * 2.2 + (rnd(i * 5) - 0.5) * d, 0.6 + (rnd(i * 7) - 0.5) * d * 2); o.scale.setScalar((0.5 + rnd(i) * 0.5) * (1 + d * 2)); spOp(o as THREE.Sprite, (1 - d) * 0.9); });
      glow.position.set(x - 2, y - 0.5, 0.4); spOp(glow, hit(t, 64.92, 1.2) * 0.8);
      roarRing.position.set(x - 0.6, y, 0.6); const rp = seg(t, 64.92, 65.5); roarRing.scale.setScalar(1 + rp * 14); spOp(roarRing, (1 - rp) * 0.7);
      L.clouds.forEach((c, i) => { c.position.y = 12 + rnd(i * 5) * 6 + Math.sin(t * 0.3 + i) * 0.2; });
      hud.shake = hit(t, 64.92, 0.6) * 0.5;
      hud.flash = hit(t, 64.92, 0.2) * 0.4; hud.flashCol = '#ff8a4a';
      hud.vignette = 0.55;
      const u = seg(t, 64.88, 67.08);
      return cam([1.0 - u * 1.2, 5.5 + u * 3.5, 12.5 - u * 2.5], [2.6, 10.8, 0], 40 - punch(t, 64.92, 4) - punch(t, 66.32, 2));
    };
  });

  /* ───── PC2b 67.08–69.15：印证王子多勇敢——塔脚的讲台上，纸板王子被聚光灯照着，勋章一枚枚弹出，「勇敢」金印 + 彩带；龙在后头摇头 ───── */
  shot('PC2b', 67.08, 69.15, 'crimson', k => {
    k.add(disc(120, 0x2a2434));
    hills(k.root, 0x1e1a2a, 8, 70, 1.5);
    k.add(tower(14, 2.2), -5, 0, -8);
    k.add(pedestal(1.4, 0.7), 0, 0, 0);
    const prince = k.add(princeCutout(2.3), 0, 0.7, 0);
    const spot = new THREE.SpotLight(0xfff0d0, 0, 30, 0.3, 0.5, 1); spot.position.set(2, 9, 6); k.root.add(spot, spot.target); spot.target.position.set(0, 1.5, 0);
    const beam = k.add(new THREE.Mesh(new THREE.ConeGeometry(2.2, 10, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })), 0.8, 5.6, 2.4);
    beam.rotation.x = 0.35; beam.rotation.z = -0.12;
    const medals = [67.38, 67.62, 67.84].map((_, i) => k.add(sprite('star', 0.7, 0xffd166), -0.9 + i * 0.9, 3.4, 0.4));
    const word = stamp('勇敢', 0.95, { font: FONT.brush, color: '#ffd166', stroke: '#1a1020', sw: 0.06 }); k.add(word, 1.9, 2.5, 1.0); word.rotation.z = -0.2;
    const conf = party(k.root, 50, i => confettiPiece(i, [0xffd166, 0xffffff, 0xff7a9a]));
    const gpt = actor(k, 'gpt', 1.0);
    return ({ t, hud }) => {
      const on = t >= 67.08;
      spot.intensity = on ? 6 : 0; (beam.material as THREE.MeshBasicMaterial).opacity = on ? 0.16 + hit(t, 67.08, 0.3) * 0.2 : 0;
      prince.position.y = 0.7 + Math.abs(Math.sin(t * 5)) * 0.03; prince.rotation.y = -0.15 + Math.sin(t * 1.5) * 0.06;
      medals.forEach((m, i) => { const at = [67.38, 67.62, 67.84][i], p = pop(t, at, 0.3); m.scale.setScalar(0.7 * p + 0.001); spOp(m, p); m.position.y = 3.4 + Math.sin(t * 3 + i) * 0.06; });
      slam(word, t, 68.14, 1, 0.14, 2.6);
      confettiFall(conf, t, 68.14, 0, 0.5, 7, 6, 2.6);
      gpt.act('shake', t, 68.14).at(-3.6, 5.5, -6).noShadow().flip(false);
      hud.shake = hit(t, 68.14, 0.3) * 0.4 + [67.38, 67.62, 67.84].reduce((s, a) => s + hit(t, a, 0.12) * 0.1, 0);
      hud.flash = hit(t, 67.08, 0.2) * 0.4 + hit(t, 68.14, 0.15) * 0.4; hud.flashCol = '#fff0d0';
      hud.vignette = 0.5;
      const u = seg(t, 67.08, 69.15);
      return cam([2.6 - u * 0.8, 2.2, 7.5 - u * 1.2], [0, 1.9, 0], 38 - punch(t, 67.08, 3) - punch(t, 68.14, 4));
    };
  });

  /* ───── PC3 69.15–72.6：童话造的梦——星空虚空里三张金框书页浮着：森林 / 海 / 高塔。猫娘站在中间左右看，「明白」时灯泡亮 ───── */
  shot('PC3', 69.15, 72.6, 'dream', k => {
    k.add(disc(60, 0x120c30));
    const pages = party(k.root, 30, i => page(i, 0.4 + rnd(i) * 0.4));
    const mk = (x: number, z: number, build: (g: THREE.Group) => void) => {
      const g = k.add(new THREE.Group(), x, 0.9, z);
      put(g, frame(3.2, 3.6), 0, 0, 0);
      put(g, new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.6).translate(0, 1.8, 0), new THREE.MeshToonMaterial({ color: 0x2a2060 })), 0, 0, -0.08);
      put(g, box(3.2, 0.05, 1.6, 0x3a3070, 0), 0, 0, 0.6);
      build(g);
      return g;
    };
    const fA = mk(-4.4, -2.2, g => { put(g, pine(2.6, 0x2f6b4a, 0x1f4f3c), -0.9, 0, 0.2); put(g, pine(2.0, 0x245a44, 0x1f4f3c), 1.0, 0, 0.1); });
    const fB = mk(0, -3.4, g => { put(g, moon(0.5), 0.8, 2.8, -0.05); put(g, slab(3.0, 1.4, 0x1f5fa0, 0.02), 0, 0, 0.5); });
    const fC = mk(4.4, -2.2, g => { put(g, tower(3.0, 0.45), 0, 0, 0.1); });
    const red = actor(k, 'doubao', 0.62).wear('hood');
    const wh = actor(k, 'whale', 0.62).wear('tail');
    const cl = actor(k, 'claude', 0.62).wear('crown');
    const gem = actor(k, 'gemini').wear('bow');
    const bulb = k.add(sprite('glow', 3, 0xfff0a0, true, 0), 0, 2.6, 1.2);
    const frames = [fA, fB, fC];
    return ({ t, bt: b, hud }) => {
      [69.2, 70.06, 70.62].forEach((at, i) => { const p = pop(t, at, 0.4); frames[i].scale.setScalar(Math.max(0.001, p)); frames[i].visible = t >= at; frames[i].position.y = 0.9 + Math.sin(t * 1.2 + i * 2) * 0.12; });
      red.front(t).at(-4.4, 0.95 + Math.sin(t * 1.2) * 0.12, -1.6).alpha(t >= 69.2 ? 1 : 0);
      wh.front(t).at(0, 0.95 + Math.sin(t * 1.2 + 2) * 0.12 + 0.25, -2.6).alpha(t >= 70.06 ? 1 : 0).noShadow();
      cl.front(t).at(4.4, 0.95 + Math.sin(t * 1.2 + 4) * 0.12, -1.6).alpha(t >= 70.62 ? 1 : 0);
      // 猫娘：69.2 起左右张望（choose），71.24「何时」歪头，72.18「明白」灯泡
      const look = t < 71.24 ? 'choose' : t < 72.18 ? 'tilt' : 'hop';
      gem.act(look, t, t < 71.24 ? 69.2 : t < 72.18 ? 71.24 : 72.18).at(0, 0, 1.6).sq(beatSq(b, 0.02));
      if (t > 71.24 && t < 72.18) gem.emote('fx_question', t);
      if (t >= 72.18) gem.emote('fx_bulb', t);
      spOp(bulb, hit(t, 72.18, 0.6) * 0.9);
      pages.set((o, i) => { const ph = (t * 0.06 + rnd(i)) % 1; o.position.set(-10 + rnd(i * 3) * 20, ph * 9 - 0.5, -7 + rnd(i * 5) * 8); o.rotation.set(t * 0.8 + i, t * 0.6, t * 0.5); });
      hud.flash = hit(t, 72.18, 0.3) * 0.7; hud.flashCol = '#fff6d0';
      hud.vignette = 0.5;
      const u = seg(t, 69.15, 72.6);
      return cam([Math.sin(u * PI) * 0.8, 2.2, 9.5 - u * 1.5], [0, 1.6, 0], 40 - punch(t, 72.18, 3));
    };
  });

  /* ───── PC4 72.6–76.7：吻如果是钥匙，为何我打不开——巨门前，一枚心形钥匙三次撞锁、碎掉；镜头最后钻进锁孔 ───── */
  shot('PC4', 72.6, 76.7, 'void', k => {
    k.add(disc(60, 0x1a1420));
    k.add(slab(10, 30, 0x2a2230, 0.01), 0, 0, 8);
    const D = bigDoor(5.2, 8.5); k.add(D.g, 0, 0, 0);
    for (const x of [-4.6, 4.6]) { k.add(cyl(0.12, 0.14, 2.2, PAL.iron, 6), x, 0, 3); k.add(sprite('glow', 1.6, 0xff9a3a, true), x, 2.5, 3); }
    const claude = actor(k, 'claude').wear('crown');
    const key = k.add(heartKey(), 1.2, 3.8, 3.5); key.rotation.z = -PI / 2;
    const kiss = k.add(sprite('heart', 0.1, 0xff4d6d), -0.4, 2.6, 3.4);
    const shards = party(k.root, 24, i => spark(i, 0xffd166, 0.4));
    const hole = new THREE.Vector3(0.5, 8.5 * 0.45, 0.3);
    return ({ t, hud }) => {
      claude.act(t > 75.6 ? 'shake' : t > 74.2 ? 'idle' : 'idle', t, 75.6).at(-1.1, 0, 3.2).flip(false);
      if (t > 75.62) claude.emote('fx_sweat', t);
      // 72.64 吻：心形冒出；73.86 钥匙出现；74.2 飞向锁孔；75.02 / 75.28 / 75.52 三次撞；75.62 碎
      const kp = pop(t, 72.64, 0.35) * (1 - seg(t, 73.6, 73.9)); kiss.scale.setScalar(0.1 + kp * 0.9); spOp(kiss, kp); kiss.position.y = 2.6 + seg(t, 72.64, 73.9) * 0.8;
      const show = pop(t, 73.86, 0.3);
      const fly = smooth(seg(t, 74.2, 74.75));
      const jab = [75.02, 75.28, 75.52].reduce((s, a) => s + hit(t, a, 0.2), 0);
      key.visible = t >= 73.86 && t < 75.62;
      key.scale.setScalar(Math.max(0.001, show) * 0.9);
      key.position.set(lerp(1.2, hole.x, fly), lerp(3.8, hole.y + 0.5, fly), lerp(3.5, hole.z + 0.9, fly) - jab * 0.25);
      key.rotation.set(0, 0, -PI / 2 + Math.sin(t * 3) * 0.05 * (1 - fly) + (jab > 0 ? Math.sin(t * 60) * 0.1 : 0));
      burst(shards, t, 75.62, hole.x, hole.y + 0.3, hole.z + 0.8, 5, 1.0, 6);
      hud.shake = [75.02, 75.28, 75.52].reduce((s, a) => s + hit(t, a, 0.18) * 0.35, 0) + hit(t, 75.62, 0.3) * 0.5;
      hud.flash = hit(t, 75.62, 0.15) * 0.5 + hit(t, 72.64, 0.12) * 0.2; hud.flashCol = '#ffd1dc';
      hud.vignette = 0.6 + seg(t, 76.0, 76.7) * 0.4;
      // 76.0 起镜头钻进锁孔
      const dive = smooth(seg(t, 76.0, 76.7));
      const A = cam([0.3, 2.6, 11], [0, 3.0, 0], 40), B = cam([hole.x, hole.y, 2.2], [hole.x, hole.y, 0], 22);
      const base = glide(A, cam([0.4, 2.8, 9.0], [0.2, 3.0, 0], 38), seg(t, 72.6, 76.0), 0.5);
      const c = dive > 0 ? glide(base, B, dive, 0.3) : base;
      c.fov -= [75.02, 75.28, 75.52].reduce((s, a) => s + punch(t, a, 2), 0);
      hud.fade = seg(t, 76.45, 76.7);
      return c;
    };
  });
}

void clamp; void cone; void eo; void lerp; void beatHop; void setOp; void txt; void slab; void box;
