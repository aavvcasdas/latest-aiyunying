import * as THREE from 'three';
import { sh, tower, spindle, web, bigDoor, cloud, makeBook, studyRoom, popCastle, paperWolf } from './sets';
import { seg, eo, ei, eio, back, hit, pop, lerp, clamp, rnd, sprite, Particles, textCard, princeDoll, rifle, put, box, cyl, cone, ball, ground, glowMat, PI, TAU, beatPulse, beatIdx, many, toon, setOp, Actor, CharId } from './engine';
import { K } from './lyrics';

/** 高塔是棺椁 纺锤是预设的网 (60.92 – 64.88) */
const towerShot = sh(60.92, 64.88, 'night', S => {
  S.g.add(ground(300, 0x1a2040));
  const tw = tower(16); S.g.add(tw);
  const cla = S.actor('claude', 'tiara'); cla.at(-0.5, 13.3, 2.3); S.g.add(cla.holder);
  const balcony = put(S.g, cyl(2.4, 2.4, 0.3, 0x50556e, 16), 0, 13.1, 1.2);
  void balcony;
  const sp = spindle(); sp.position.set(1.7, 13.4, 0.2); S.g.add(sp);
  const wb = web(14, 16, 8); wb.position.set(1.7, 15.3, 0.4); wb.scale.setScalar(0.001); S.g.add(wb);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(3, 40), new THREE.MeshBasicMaterial({ color: 0xfff6d0, fog: false })); moon.position.set(-14, 22, -40); S.g.add(moon);
  const glowM = sprite('glow', 14, 0xfff6d0, true, 0.6); glowM.position.copy(moon.position); S.g.add(glowM);
  const hills = many(6, i => put(S.g, ball(10 + rnd(i) * 8, 0x202a52), (rnd(i + 1) - 0.5) * 80, -8, -30 - rnd(i + 2) * 30));
  void hills;
  const lid = put(S.g, box(3.2, 0.25, 4.4, 0x14081e, 0.03), 0, 16.6, 1.6); lid.visible = false;
  const vines = new Particles(30, 'leaf', 0.5, 0x8fd08a); S.g.add(vines.group);
  const tipLight = new THREE.PointLight(0xff2d4a, 0, 12, 1.6); tipLight.position.set(1.7, 15.4, 0.5); S.g.add(tipLight);
  return t => {
    cla.act(t < 62.2 ? 'sad' : 'petri', t < 62.2 ? 60.98 : 62.2);
    // 棺椁盖子 62.2 盖下来（她自己躺下的——不是受害）
    const cover = eo(seg(t, 62.2, 62.9)); lid.visible = t > 62.2; lid.position.y = 20 - cover * 4.4; setOp(lid, 0.8);
    const grow = eo(seg(t, 63.08, 64.54)); wb.scale.setScalar(Math.max(0.001, grow)); wb.rotation.z = t * 0.1; (wb.material as THREE.LineBasicMaterial).opacity = 0.9 * grow;
    tipLight.intensity = 40 * grow * (0.6 + 0.4 * beatPulse(t)); sp.rotation.y = t * 4;
    vines.each((s, i) => { const a = i / 30 * TAU * 3; s.position.set(Math.cos(a) * 1.9, 1 + (i / 30) * 13, Math.sin(a) * 1.9); s.material.rotation = a; });
    const u = eio(seg(t, 60.92, 62.0)), v = eio(seg(t, 63.08, 64.8));
    S.look(lerp(4.5, 2.6, u) + v * 2, lerp(7, 13.2, u) + v * 1.6, lerp(13, 9, u) - v * 1.5, lerp(-0.4, -0.4, u) + v * 1.2, lerp(11, 14.4, u) + v * 0.4, 1.0, lerp(50, 38, u));
    S.fx.vignette = 0.5; S.fx.grade = 'saturate(.9) contrast(1.1)'; S.fx.flash = hit(t, 63.08, 0.3) * 0.5; S.fx.flashColor = '#ff6a8a';
  };
});

/** 恶龙是借口 印证王子多勇敢 (64.88 – 69.15) */
const dragonShot = sh(64.88, 69.15, 'crimson', S => {
  S.g.add(ground(300, 0x3a0a14));
  const castle = popCastle(); castle.scale.setScalar(2.6); castle.position.set(0, 0, -10); S.g.add(castle);
  const gpt = S.actor('gpt'); gpt.px = 0.034; gpt.at(0, 4.6, -6); gpt.shadowOn(false); S.g.add(gpt.holder);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(4, 32).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35 })); shadow.position.set(0, 0.02, -6); S.g.add(shadow);
  const hill = put(S.g, ball(4, 0x5a1a24), 3, -2.8, 1); hill.scale.set(1.4, 0.8, 1);
  const prince = princeDoll(); prince.position.set(1.8, 0.35, 1.5); prince.scale.setScalar(1.1); S.g.add(prince);
  const sword = prince.getObjectByName('sword')!;
  const spot = new THREE.SpotLight(0xffe8b0, 0, 40, 0.3, 0.6); spot.position.set(1.8, 12, 6); spot.target.position.set(1.8, 1, 1.5); S.g.add(spot, spot.target);
  const brave = textCard('勇敢', { font: 'MV Brush', size: 150, color: '#ffd166', stroke: '#5a1a24', strokeW: 12, shadow: 'rgba(255,200,80,.7)' }); brave.position.set(1.8, 4.6, 1.5); S.g.add(brave);
  const excuse = textCard('借口', { font: 'MV Hei', size: 140, color: '#fff', stroke: '#8f1423', strokeW: 12 }); excuse.position.set(-3, 7, -4); S.g.add(excuse);
  const q = textCard('?', { font: 'MV Cute', size: 150, color: '#fff', stroke: '#5a1a24', strokeW: 10 }); q.position.set(2.0, 9.6, -6); S.g.add(q);
  const embers = new Particles(60, 'spark', 0.3, 0xff8a4a, true); S.g.add(embers.group);
  const stars = new Particles(16, 'star', 0.8, 0xffd166, true); S.g.add(stars.group);
  return t => {
    gpt.act(t < 66.32 ? 'float' : t < 68.14 ? 'tilt' : 'shake', t < 66.32 ? 64.9 : t < 68.14 ? 66.32 : 68.14); gpt.bob = Math.sin(t * 1.8) * 0.3;
    gpt.at(Math.sin(t * 0.6) * 1.5, 4.6 + Math.sin(t * 1.8) * 0.3, -6); shadow.position.x = gpt.pos.x; shadow.scale.setScalar(1 + 0.1 * Math.sin(t * 1.8));
    const ex = pop(t, 66.32, 0.3); excuse.scale.setScalar(Math.max(0.001, ex)); excuse.visible = t > 66.32 && t < 68.0; excuse.lookAt(S.cam.position); excuse.rotation.z = -0.1;
    const qq = pop(t, 66.5, 0.3); q.scale.setScalar(Math.max(0.001, qq) * (1 + 0.1 * Math.sin(t * 4))); q.visible = t > 66.5 && t < 68.1; q.position.set(gpt.pos.x + 2.0, 9.6, -6); q.lookAt(S.cam.position);
    // 王子：67.08 聚光灯亮，摆 pose 举剑；68.14 "勇敢" 贴纸
    const pose = eo(seg(t, 67.08, 67.5)); spot.intensity = 500 * pose; sword.rotation.z = -pose * 2.4; sword.position.y = 1.1 + pose * 0.6; prince.rotation.z = -pose * 0.12; prince.position.y = 0.35 + pose * 0.2;
    const br = pop(t, 68.14, 0.3); brave.scale.setScalar(Math.max(0.001, br)); brave.visible = t > 68.14; brave.lookAt(S.cam.position); brave.rotation.z = 0.15;
    stars.each((s, i) => { const u = seg(t, 68.14 + rnd(i) * 0.2, 69.1); const a = rnd(i + 1) * TAU; s.position.set(1.8 + Math.cos(a) * u * 3, 2.5 + Math.sin(a) * u * 2.5 + 1, 1.6); s.material.opacity = u > 0 ? 1 - u : 0; });
    embers.each((s, i) => { const k = (t * 0.2 * (0.5 + rnd(i)) + rnd(i + 1)) % 1; s.position.set((rnd(i + 2) - 0.5) * 40, k * 14, -20 + rnd(i + 3) * 30); s.material.opacity = 0.7 * Math.sin(k * PI); });
    // 相机：仰视巨龙 → 67.08 甩到王子的英雄低角度
    const u = eio(seg(t, 66.9, 67.4));
    S.look(lerp(-4, -1.2, u), lerp(2.2, 1.1, u), lerp(8.5, 9.5, u), lerp(0, 2.6, u), lerp(5.2, 2.0, u), lerp(-6, 1.5, u), lerp(46, 40, u));
    S.fx.vignette = 0.45; S.fx.grade = 'saturate(1.1) contrast(1.1)'; S.fx.flash = hit(t, 67.08, 0.3) * 0.6 + hit(t, 68.14, 0.2) * 0.5; S.fx.flashColor = '#ffe8b0'; S.fx.shake = hit(t, 64.92, 0.5) * 0.6;
  };
});

/** 童话造的梦 何时才能想明白 (69.15 – 72.6) */
const dreamShot = sh(69.15, 72.6, 'magic', S => {
  const ids: CharId[] = ['gemini', 'qwen', 'kimi', 'zai', 'doubao', 'claude'];
  const girls = ids.map((id, i) => { const a = S.actor(id); const ang = i / ids.length * TAU; a.at(Math.cos(ang) * 3.7, 1.5 + rnd(i) * 1.2, Math.sin(ang) * 3.7); a.shadowOn(false); S.g.add(a.holder); const c = cloud(0.8, 0xf4e6ff); c.position.set(a.pos.x, a.pos.y - 0.6, a.pos.z); S.g.add(c); return { a, c, ang, base: a.pos.y }; });
  const whale = S.actor('whale'); whale.at(0, 0, 0); S.g.add(whale.holder);
  const floor = put(S.g, cloud(2.4, 0xf4e6ff), 0, -1.8, 0); void floor;
  const qs = girls.map(() => { const q = textCard('?', { font: 'MV Cute', size: 120, color: '#fff', stroke: '#4a2a80', strokeW: 10 }); q.visible = false; S.g.add(q); return q; });
  const stars = new Particles(120, 'spark', 0.2, 0xffffff, true); stars.each((s, i) => s.position.set((rnd(i) - 0.5) * 60, (rnd(i + 1) - 0.5) * 30, (rnd(i + 2) - 0.5) * 60)); S.g.add(stars.group);
  const dream = textCard('梦', { font: 'MV Brush', size: 220, color: '#f0dcff', stroke: '#4a2a80', strokeW: 12, shadow: 'rgba(255,255,255,.6)' }); dream.position.set(0, 4.3, -4); S.g.add(dream);
  return t => {
    girls.forEach((gr, i) => { gr.a.pos.y = gr.base + Math.sin(t * 1.2 + i) * 0.3; gr.c.position.y = gr.a.pos.y - 0.6; gr.a.act(['lookaround', 'tilt', 'think', 'doze', 'tilt', 'read'][i], 69.2); });
    whale.act(t < 71.92 ? 'idle' : 'surprise', 71.92);
    const d = pop(t, 70.62, 0.4); dream.scale.setScalar(Math.max(0.001, d) * (1 + 0.04 * Math.sin(t * 2))); dream.lookAt(S.cam.position); dream.visible = t > 70.62;
    qs.forEach((q, i) => { const on = t > 71.24 + i * 0.08; q.visible = on; const u = pop(t, 71.24 + i * 0.08, 0.3); q.scale.setScalar(Math.max(0.001, u) * 0.6); q.position.set(girls[i].a.pos.x, girls[i].a.pos.y + 2.3, girls[i].a.pos.z); q.lookAt(S.cam.position); });
    stars.each((s, i) => { s.material.opacity = 0.4 + 0.5 * Math.sin(t * 2 + i); });
    const a = -0.4 + (t - 69.15) * 0.22;
    S.look(Math.sin(a) * 11.5, 3.6, Math.cos(a) * 11.5, 0, 1.6, 0, 46);
    S.fx.vignette = 0.4; S.fx.grade = 'saturate(1.2) brightness(1.03)';
  };
});

/** 吻如果是钥匙 为何我打不开 (72.6 – 76.7) */
const doorShot = sh(72.6, 76.7, 'gold', S => {
  S.g.add(ground(200, 0x2a1a3a));
  const door = bigDoor(); door.position.set(0, 0, -3); S.g.add(door);
  const whale = S.actor('whale'); whale.at(0, 0, 3.5); S.g.add(whale.holder);
  const key = new THREE.Group(); const kh = sprite('heart', 0.8); kh.position.y = 0.35; key.add(kh); put(key, box(0.1, 0.5, 0.1, 0xffd166, 0.02), 0, -0.5); put(key, box(0.3, 0.1, 0.1, 0xffd166, 0.02), 0.1, -0.45); S.g.add(key);
  const keyGlow = sprite('glow', 1.6, 0xffd166, true, 0.6); key.add(keyGlow);
  const cross = textCard('✕', { font: 'MV Hei', size: 300, color: '#ff2d4a', stroke: '#3a0a10', strokeW: 14 }); cross.position.set(0, 4, 1); cross.visible = false; S.g.add(cross);
  const why = textCard('为何', { font: 'MV Brush', size: 130, color: '#fff', stroke: '#4a2a10', strokeW: 10 }); why.position.set(-3.5, 6.5, -1); S.g.add(why);
  const candles = many(6, i => { const c = put(S.g, cyl(0.12, 0.14, 1.2 + rnd(i), 0xfff2d2, 8), i < 3 ? -5 : 5, 0, -2 + (i % 3) * 2); const l = new THREE.PointLight(0xffb060, 10, 10, 1.6); l.position.y = 1.4 + rnd(i); c.add(l); return c; });
  void candles;
  const dust = new Particles(50, 'glow', 0.1, 0xffe0a0, true); dust.each((s, i) => s.position.set((rnd(i) - 0.5) * 12, rnd(i + 1) * 8, (rnd(i + 2) - 0.5) * 10)); S.g.add(dust.group);
  const d1 = door.getObjectByName('door')!, d2 = door.getObjectByName('door2')!;
  return t => {
    const walk = seg(t, 72.64, 73.86); whale.at(0, 0, lerp(3.5, 0.3, eo(walk))); if (walk < 1) whale.walk(1); else if (t < 75.52) whale.act('point', 73.86); else whale.act('hop', 75.52);
    const ku = eo(seg(t, 73.4, 73.86)); key.position.set(lerp(0.5, 0, ku), lerp(1.4, 3.65, ku), lerp(0.6, -2.0, ku)); key.rotation.z = Math.sin(t * 3) * 0.1 * (1 - ku);
    const twist = t > 74.2 ? Math.sin((t - 74.2) * 14) * 0.5 * (1 - seg(t, 75.5, 75.9)) : 0; key.rotation.y = twist; d1.rotation.y = -Math.abs(twist) * 0.02; d2.rotation.y = Math.abs(twist) * 0.02;
    d1.position.x = -1.2 + hit(t, 75.52, 0.4) * Math.sin(t * 60) * 0.05;
    cross.visible = t > 75.52; cross.scale.setScalar(Math.max(0.001, pop(t, 75.52, 0.25))); cross.lookAt(S.cam.position);
    const w = pop(t, 74.2, 0.3); why.scale.setScalar(Math.max(0.001, w)); why.visible = t > 74.2 && t < 75.5; why.lookAt(S.cam.position);
    dust.each((s, i) => { s.position.y = (rnd(i + 1) * 8 + t * 0.2) % 8; s.material.opacity = 0.4 + 0.3 * Math.sin(t * 2 + i); });
    const u = eio(seg(t, 72.6, 74.0)), v = seg(t, 74.2, 75.52), p = hit(t, 75.52, 0.5);
    S.look(lerp(-4, 1.5, u) - v * 0.7, lerp(1.6, 1.4, u) + v * 0.1, lerp(9, 6.6, u) - v * 0.4 - p * 0.4, lerp(0, 0, u), lerp(1.5, 1.05, u), lerp(-2, -0.6, v), lerp(40, 37, u));
    S.fx.vignette = 0.45; S.fx.grade = `saturate(${1.1 - p * 0.6}) contrast(1.1)`; S.fx.shake = p * 1.3; S.fx.flash = hit(t, 75.52, 0.2) * 0.9; S.fx.flashColor = '#ff6a7a';
  };
});

/** 副歌 1a：去他的，乖巧只会饲养恶狼 (76.7 – 79.48) */
const chorusWolves = sh(76.7, 79.48, 'crimson', S => {
  S.g.add(ground(300, 0x2a0810));
  const dou = S.actor('doubao', 'hood'); dou.px = 0.03; dou.at(0, 0, 0); S.g.add(dou.holder);
  const hoodFly = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), new THREE.MeshBasicMaterial({ color: 0xe63946, side: THREE.DoubleSide, transparent: true })); hoodFly.visible = false; S.g.add(hoodFly);
  const wolves = many(5, i => { const w = paperWolf(0x1a0a14); const a = i / 5 * TAU + 0.5; w.position.set(Math.cos(a) * 7.6, 0, Math.sin(a) * 7.6); w.lookAt(0, 0, 0); w.scale.setScalar(0.001); S.g.add(w); return w; });
  const slam = textCard('去他的', { font: 'MV Brush', size: 240, color: '#fff', stroke: '#b80e1e', strokeW: 18, shadow: 'rgba(0,0,0,.6)' }); slam.position.set(0, 3.4, 1); S.g.add(slam);
  const rings = new Particles(4, 'ring', 1, 0xffffff, true); S.g.add(rings.group);
  const spot = new THREE.SpotLight(0xffffff, 400, 40, 0.5, 0.7); spot.position.set(0, 12, 4); spot.target.position.set(0, 0, 0); S.g.add(spot, spot.target);
  const embers = new Particles(60, 'spark', 0.3, 0xff6a4a, true); S.g.add(embers.group);
  return t => {
    const slamU = pop(t, K.wo - 20.29, 0.22); // 76.76
    slam.visible = t >= 76.76 && t < 78.5; slam.scale.setScalar(Math.max(0.001, slamU) * 0.72 * (1 + 0.05 * beatPulse(t))); slam.lookAt(S.cam.position); slam.rotation.z = -0.1;
    // 77.52 帽子飞走；豆包踩拍（这是她自己的拍子）
    const off = t > 77.52; dou.wear = off ? 'none' : 'hood';
    hoodFly.visible = off; const fu = seg(t, 77.52, 78.6); hoodFly.position.set(0.3 + fu * 1.5, 1.9 + fu * 4 - fu * fu * 1.5, 0.2); hoodFly.rotation.set(fu * 5, fu * 3, fu * 2); hoodFly.material.opacity = 1 - fu;
    dou.act(off ? 'step' : 'idle', 77.52);
    wolves.forEach((w, i) => { const g = back(seg(t, 77.52 + i * 0.18, 78.58 + i * 0.1)) * (1 - ei(seg(t, 79.14, 79.45))); w.scale.setScalar(Math.max(0.001, g * 0.72)); w.position.y = Math.abs(Math.sin(t * 6 + i)) * 0.1; const a = i / 5 * TAU + 0.5 + (t - 77.5) * 0.3; w.position.x = Math.cos(a) * (7.6 - g * 1.0); w.position.z = Math.sin(a) * (7.6 - g * 1.0); w.lookAt(0, 0, 0); });
    rings.each((s, i) => { const u = seg(t, 79.14 + i * 0.06, 79.5); s.position.set(0, 1, 0); s.scale.setScalar(0.5 + u * 14); s.material.opacity = u > 0 ? (1 - u) : 0; });
    embers.each((s, i) => { const k = (t * 0.3 * (0.5 + rnd(i)) + rnd(i + 1)) % 1; s.position.set((rnd(i + 2) - 0.5) * 30, k * 10, (rnd(i + 3) - 0.5) * 30); s.material.opacity = 0.7 * Math.sin(k * PI); });
    const p = hit(t, 76.76, 0.4) + hit(t, 79.14, 0.4);
    const a = (t - 76.7) * 0.35;
    S.look(Math.sin(a) * 8.6, 2.9 - p * 0.3, Math.cos(a) * 8.6 - p, 0, 1.4, 0, 42 - p * 6);
    S.fx.vignette = 0.5; S.fx.grade = 'saturate(1.2) contrast(1.15)'; S.fx.shake = p * 1.2; S.fx.flash = hit(t, 76.76, 0.2) + hit(t, 79.14, 0.3) * 0.8; S.fx.flashColor = '#ff3a4a';
  };
});

/** 副歌 1b：我要驯服龙的翅膀 (79.48 – 80.8) */
const chorusRide = sh(79.48, 80.8, 'crimson', S => {
  const gpt = S.actor('gpt'); gpt.px = 0.04; gpt.shadowOn(false); gpt.at(0, 3, 0); S.g.add(gpt.holder);
  const whale = S.actor('whale'); whale.shadowOn(false); whale.px = 0.02; S.g.add(whale.holder);
  const clouds = many(14, i => { const c = cloud(1.5 + rnd(i) * 2, 0x7a1a2a); c.position.set((rnd(i + 1) - 0.5) * 50, -4 - rnd(i + 2) * 6, -rnd(i + 3) * 60); S.g.add(c); return c; });
  const lines = new Particles(40, 'smoke', 0.3, 0xffd0d0, true); S.g.add(lines.group);
  const wing = textCard('翅膀', { font: 'MV Brush', size: 180, color: '#ffd166', stroke: '#5a0a14', strokeW: 14 }); wing.position.set(0, 7.5, -6); S.g.add(wing);
  return t => {
    gpt.act('hover', 79.5); gpt.bob = Math.sin(t * 6) * 0.2; gpt.at(0, 3 + Math.sin(t * 2) * 0.3, 0);
    whale.at(0.2, gpt.pos.y + 2.3 + Math.sin(t * 6) * 0.2, 0.15); whale.act('hop', 79.52);
    clouds.forEach((c, i) => { c.position.z += 0.9; if (c.position.z > 12) c.position.z = -60; void i; });
    lines.each((s, i) => { const k = (t * 2.5 + rnd(i)) % 1; s.position.set((rnd(i + 1) - 0.5) * 16, (rnd(i + 2) - 0.5) * 10 + 3, -40 + k * 52); s.scale.set(0.15, 2.5, 1); s.material.opacity = 0.4 * Math.sin(k * PI); });
    const w = pop(t, 80.46, 0.3); wing.scale.setScalar(Math.max(0.001, w)); wing.visible = t > 80.46; wing.lookAt(S.cam.position);
    const u = eio(seg(t, 79.48, 80.8));
    S.look(lerp(-5, 2, u), lerp(2, 5.5, u), lerp(9, 7.5, u), 0, 4.5, 0, 46);
    S.fx.vignette = 0.4; S.fx.grade = 'saturate(1.2) contrast(1.1)'; S.fx.shake = 0.15; S.fx.flash = hit(t, 79.52, 0.3) * 0.5; S.fx.flashColor = '#fff';
  };
});

/** 副歌 2：去他的，沉默只能交换假象 / 这次不用王子登场 (80.8 – 84.92) */
const chorusStage = sh(80.8, 84.92, 'magenta', S => {
  S.g.add(ground(300, 0x2a0a20));
  put(S.g, cyl(6, 6.4, 0.5, 0x4a1a3a, 40), 0, 0, 0);
  const whale = S.actor('whale'); whale.at(-1.5, 0.5, 0.5); S.g.add(whale.holder);
  const zai = S.actor('zai', 'witchhat'); zai.at(2.8, 0.5, -0.5); S.g.add(zai.holder);
  const qwen = S.actor('qwen'); qwen.at(4.8, 0.5, 1.6); qwen.opacity(0); S.g.add(qwen.holder);
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.2, 16), new THREE.MeshPhysicalMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.4, roughness: 0.1 })); jar.position.set(0.8, 1.1, 0.3); S.g.add(jar);
  const shards = many(14, i => { const s = put(S.g, box(0.2 + rnd(i) * 0.2, 0.3, 0.05, 0xbfe8ff, 0.01), 0.8, 1.1, 0.3); s.visible = false; return s; });
  const notes = new Particles(26, 'note', 0.5); S.g.add(notes.group);
  const prince = princeDoll(); prince.position.set(-3.4, 0.5, 2.0); S.g.add(prince);
  const trap = put(S.g, box(1.6, 0.06, 1.6, 0x14060f, 0.01), -3.4, 0.5, 2.0); trap.visible = false;
  const slam = textCard('去他的', { font: 'MV Brush', size: 240, color: '#fff', stroke: '#e61082', strokeW: 18, shadow: 'rgba(0,0,0,.6)' }); slam.position.set(0, 3.6, 1.5); S.g.add(slam);
  const no = textCard('✕ 不用登场', { font: 'MV Hei', size: 120, color: '#fff', stroke: '#b80e1e', strokeW: 12 }); no.position.set(-3.0, 3.6, 2.5); no.visible = false; S.g.add(no);
  const lights = many(4, i => { const l = new THREE.SpotLight(0xffffff, 150, 40, 0.3, 0.6); l.position.set(Math.cos(i * 1.57) * 8, 10, Math.sin(i * 1.57) * 8); l.target.position.set(0, 0, 0); S.g.add(l, l.target); return l; });
  const confetti = new Particles(60, 'petal', 0.2); S.g.add(confetti.group);
  return t => {
    const slamU = pop(t, 80.84, 0.22); slam.visible = t >= 80.84 && t < 82.3; slam.scale.setScalar(Math.max(0.001, slamU) * 0.72 * (1 + 0.05 * beatPulse(t))); slam.lookAt(S.cam.position); slam.rotation.z = 0.1;
    whale.act(t < 81.62 ? 'idle' : t < 82.64 ? 'point' : 'wave', t < 82.64 ? 81.62 : 82.64);
    zai.act(t < 82.64 ? 'idle' : 'alert', 82.64); zai.flip = true;
    const brk = t > 82.64; jar.visible = !brk;
    shards.forEach((s, i) => { s.visible = brk; const u = seg(t, 82.64, 83.5); const a = rnd(i) * TAU; s.position.set(0.8 + Math.cos(a) * u * 3, 1.1 + u * 2 - u * u * 3 + 0.5, 0.3 + Math.sin(a) * u * 2); s.rotation.set(u * 5, u * 3, 0); setOp(s, 1 - u); });
    notes.each((s, i) => { const u = seg(t, 82.64 + rnd(i) * 0.2, 84.2); const a = rnd(i + 1) * TAU; s.position.set(0.8 + Math.cos(a) * u * 5, 1.2 + u * 5, 0.3 + Math.sin(a) * u * 3); s.material.opacity = u > 0 && u < 1 ? 1 - u * 0.6 : 0; s.scale.setScalar(0.4 + u * 0.3); });
    // 83.5 这次不用王子登场：活板门打开，王子掉下去
    trap.visible = t > 84.0; const drop = ei(seg(t, 84.1, 84.7)); prince.position.y = 0.5 - drop * 4; prince.rotation.z = drop * 0.6; prince.visible = drop < 1;
    no.visible = t > 84.56; no.scale.setScalar(Math.max(0.001, pop(t, 84.56, 0.25)) * 0.45); no.position.y = 3.3; no.lookAt(S.cam.position); no.rotation.z = -0.12;
    const qw = eo(seg(t, 83.5, 83.9)); qwen.opacity(qw); qwen.at(4.8 - qw * 1.2, 0.5, 1.6); qwen.flip = true; qwen.act(t < 84.1 ? 'idle' : 'bow', 84.1);
    lights.forEach((l, i) => { l.color.setHSL(((t * 0.5) + i * 0.25) % 1, 0.7, 0.75); l.intensity = 120 + 100 * beatPulse(t); });
    confetti.each((s, i) => { const u = (t - 84.1 - rnd(i) * 0.4); s.position.set(-3.4 + (rnd(i + 1) - 0.5) * 5, 4 - u * 2.5, 2 + (rnd(i + 2) - 0.5) * 3); s.material.opacity = u > 0 && u < 1.6 ? 1 : 0; s.material.color.setHSL(rnd(i + 3), 0.8, 0.7); s.material.rotation = u * 4 + i; });
    const p = hit(t, 80.84, 0.4) + hit(t, 82.64, 0.4) + hit(t, 84.56, 0.3);
    const u = eio(seg(t, 83.3, 84.0));
    S.look(lerp(-1, 0, u), 2.6, lerp(9.8, 9.4, u) - p * 0.6, lerp(0.2, -0.2, u), 1.6, lerp(0.3, 1.0, u), 42 - p * 5);
    S.fx.vignette = 0.45; S.fx.grade = 'saturate(1.25) contrast(1.1)'; S.fx.shake = p * 1.1; S.fx.flash = hit(t, 80.84, 0.2) + hit(t, 82.64, 0.25) * 0.8 + hit(t, 84.56, 0.2) * 0.6; S.fx.flashColor = '#ff8ad0';
  };
});

/** 如果被爱才是终章——我要自己写答案 (84.92 – 89.1) */
const answerShot = sh(84.92, 89.1, 'dawn', S => {
  // 一条摊开的巨大书页大道，所有人一起向镜头走来
  const road = new THREE.Mesh(new THREE.PlaneGeometry(10, 120).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0xf6ecd6 })); road.position.set(0, 0.01, -40); S.g.add(road);
  S.g.add(ground(400, 0xffd9c0));
  for (let i = 0; i < 24; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(7, 0.08).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0xd9c7a0 })); l.position.set(0, 0.02, -i * 5 + 4); S.g.add(l); }
  const ids: CharId[] = ['whale', 'doubao', 'claude', 'gemini', 'kimi', 'qwen', 'zai'];
  const offs = [[0, 0], [-1.6, -1.5], [1.6, -1.5], [-3, -3.2], [3, -3.2], [-1.4, -4.8], [1.5, -4.8]];
  const cast = ids.map((id, i) => { const a = S.actor(id, id === 'claude' ? 'tiara' : 'none'); a.at(offs[i][0], 0, offs[i][1]); S.g.add(a.holder); return a; });
  const gpt = S.actor('gpt'); gpt.px = 0.035; gpt.shadowOn(false); gpt.at(0, 4.5, -7); S.g.add(gpt.holder);
  const quill = new THREE.Group(); put(quill, box(0.14, 3.2, 0.14, 0xf4f1ea, 0.02)); put(quill, cone(0.09, 0.4, 0xffd166, 8, 0.02), 0, -0.4).rotation.x = PI; quill.visible = false; S.g.add(quill);
  const answer = textCard('答案', { font: 'MV Brush', size: 260, color: '#2a1a10', stroke: '#fff', strokeW: 6, shadow: 'rgba(255,200,120,.8)' }); answer.position.set(0, 5, -6); S.g.add(answer);
  const ink = new Particles(20, 'drop', 0.4, 0x2a1a10); S.g.add(ink.group);
  const end = textCard('终章', { font: 'MV Brush', size: 150, color: '#8f1423', stroke: '#fff', strokeW: 8 }); end.position.set(-3.5, 4.2, -4); S.g.add(end);
  const sun = sprite('glow', 24, 0xffe0b0, true, 0.9); sun.position.set(0, 8, -80); S.g.add(sun);
  const petals = new Particles(60, 'petal', 0.3); S.g.add(petals.group);
  return t => {
    const walkEnd = 86.94; const z = Math.min(t, walkEnd) - 84.92;
    cast.forEach((a, i) => { a.at(offs[i][0], 0, offs[i][1] + z * 1.6); if (t < walkEnd) a.walk(1); else a.act(i === 0 ? 'point' : ['step', 'hop', 'sway', 'nod', 'sway', 'hop'][i - 1] ?? 'idle', walkEnd); });
    gpt.act('hover', 85); gpt.at(Math.sin(t) * 1.5, 4.5 + Math.sin(t * 2) * 0.3, -7 + z * 1.6);
    const e = pop(t, 86.46, 0.3); end.scale.setScalar(Math.max(0.001, e)); end.visible = t > 86.46 && t < 88.0; end.lookAt(S.cam.position);
    const q = back(seg(t, 87.58, 88.0)); quill.visible = t > 87.58; quill.scale.setScalar(Math.max(0.001, q) * 0.5); quill.position.set(cast[0].pos.x + 0.9, 1.2 + Math.sin(t * 2) * 0.1, cast[0].pos.z + 0.2); quill.rotation.z = -0.5 + (t > 88.1 ? Math.sin((t - 88.1) * 20) * 0.3 * (1 - seg(t, 88.5, 89)) : 0);
    const an = pop(t, 88.52, 0.3); answer.scale.setScalar(Math.max(0.001, an)); answer.visible = t > 88.52; answer.position.set(0, 5, cast[0].pos.z - 6); answer.lookAt(S.cam.position);
    ink.each((s, i) => { const u = seg(t, 88.52 + rnd(i) * 0.1, 89.1); const a = rnd(i + 1) * TAU; s.position.set(Math.cos(a) * u * 5, 5 + Math.sin(a) * u * 3, cast[0].pos.z - 5.5); s.material.opacity = u > 0 ? 1 - u : 0; });
    petals.each((s, i) => { const k = (t * 0.15 * (0.5 + rnd(i)) + rnd(i + 1)) % 1; s.position.set((rnd(i + 2) - 0.5) * 24, 9 - k * 9, cast[0].pos.z - 10 + rnd(i + 3) * 20); s.material.rotation = t * 2 + i; s.material.opacity = 0.9; });
    const u = eio(seg(t, 84.92, 86.9)), v = eio(seg(t, 87.4, 88.6));
    const cz = cast[0].pos.z;
    S.look(lerp(0, -3.5, v), lerp(1.4, 2.2, u) + v, cz + lerp(9, 6.5, u) + v, 0, lerp(1.2, 1.6, u) + v * 2, cz - v * 2, lerp(38, 42, v));
    S.fx.vignette = 0.3; S.fx.grade = 'saturate(1.1) brightness(1.05)'; S.fx.flash = hit(t, 88.52, 0.3) * 0.6 + hit(t, 86.46, 0.2) * 0.4; S.fx.flashColor = '#fff';
  };
});

/** 我宁愿…自己拿起猎枪！ (89.1 – 93.08) */
const rifleShot = sh(89.1, 93.08, 'black', S => {
  S.g.add(ground(200, 0x0a0608));
  const whale = S.actor('whale'); whale.at(0, 0, 0); S.g.add(whale.holder);
  const spot = new THREE.SpotLight(0xffffff, 300, 40, 0.35, 0.8); spot.position.set(0, 10, 4); spot.target.position.set(0, 0, 0); S.g.add(spot, spot.target);
  const gun = rifle(); gun.position.set(2.5, 0.2, 0.3); gun.rotation.z = 0.15; S.g.add(gun);
  const gunGlow = sprite('glow', 2.5, 0xffd166, true, 0); gunGlow.position.set(2.5, 0.3, 0.3); S.g.add(gunGlow);
  const muzzle = sprite('star', 3, 0xffffff, true, 0); S.g.add(muzzle);
  const muzzleLight = new THREE.PointLight(0xffe0a0, 0, 30, 1.2); muzzleLight.position.set(2.2, 1.0, 0.3); S.g.add(muzzleLight);
  const targets = many(5, i => { const w = i < 3 ? paperWolf(0x1a0a14) : princeDoll(); w.position.set(-6 + i * 3, 0, -8); w.scale.setScalar(i < 3 ? 1.1 : 1.6); w.lookAt(0, 0, 10); S.g.add(w); return w; });
  const smoke = new Particles(20, 'smoke', 1, 0xffffff); S.g.add(smoke.group);
  const txt = textCard('猎枪！', { font: 'MV Brush', size: 240, color: '#fff', stroke: '#b80e1e', strokeW: 18, shadow: 'rgba(255,0,40,.7)' }); txt.position.set(0, 4.2, -2); S.g.add(txt);
  return t => {
    const up = eo(seg(t, 89.76, 90.3)), take = eo(seg(t, 90.3, 90.9));
    whale.act(t < 89.76 ? 'sad' : t < 90.3 ? 'surprise' : t < 91.08 ? 'point' : 'hop', t < 89.76 ? 89.14 : t < 90.3 ? 89.76 : t < 91.08 ? 90.3 : 91.08);
    void up;
    gun.position.set(lerp(2.4, 0.7, take), lerp(1.0, 0.85, take), 0.3); gun.rotation.z = lerp(0.15, 0.05, take); gun.rotation.y = lerp(0.4, 0, take);
    gunGlow.position.copy(gun.position); gunGlow.material.opacity = (1 - take) * (0.5 + 0.5 * beatPulse(t)) * (t > 89.5 ? 1 : 0);
    spot.intensity = 120 + 200 * seg(t, 89.76, 90.3);
    const fire = t >= 91.08; const f = hit(t, 91.08, 0.35);
    muzzle.position.set(2.3, 1.02, 0.35); muzzle.material.opacity = f; muzzle.scale.setScalar(2 + (1 - f) * 3); muzzleLight.intensity = f * 400;
    gun.position.x -= f * 0.3;
    targets.forEach((w, i) => { const u = seg(t, 91.08 + i * 0.05, 91.6); w.position.y = -u * u * 3; w.rotation.x = u * 1.4; w.visible = u < 1; void fire; });
    smoke.each((s, i) => { const u = seg(t, 91.1 + rnd(i) * 0.3, 92.8); s.position.set(2.3 + u * (1 + rnd(i + 1)), 1.0 + u * 2 * rnd(i + 2), 0.4); s.material.opacity = u > 0 ? (1 - u) * 0.6 : 0; s.scale.setScalar(0.5 + u * 2); });
    const tu = pop(t, 91.08, 0.25); txt.scale.setScalar(Math.max(0.001, tu) * 0.65); txt.position.y = 3.2; txt.visible = t > 91.08; txt.lookAt(S.cam.position); txt.rotation.z = -0.08;
    const u = eio(seg(t, 89.1, 90.3)), v = eio(seg(t, 90.3, 91.0)), p = hit(t, 91.08, 0.5);
    S.look(lerp(0, 3.5, u) - v * 1.5, lerp(1.2, 1.6, u), lerp(7.4, 6.4, u) + v * 1 + p * 0.8, 0.3, 1.3, 0, lerp(34, 38, u) + p * 6);
    S.fx.vignette = 0.75 - p * 0.4; S.fx.grade = `contrast(1.15) saturate(${0.8 + p})`; S.fx.shake = p * 1.8; S.fx.flash = hit(t, 91.08, 0.25); S.fx.flashColor = '#fff';
    S.fx.letterbox = 1 - seg(t, 91.08, 91.4);
  };
});

/** 毙掉这循环的回响！ (93.08 – 96.98) */
const loopShot = sh(93.08, 96.98, 'crimson', S => {
  S.g.add(ground(300, 0x1a0408));
  const whale = S.actor('whale'); whale.at(0, 0, 0); S.g.add(whale.holder);
  const gun = rifle(); gun.position.set(0.7, 0.85, 0.3); S.g.add(gun);
  const N = 12;
  const pages = many(N, i => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3), new THREE.MeshBasicMaterial({ color: 0xf6ecd6, side: THREE.DoubleSide })); g.add(p); const tx = textCard(['小红帽', '被吃掉', '等猎人', '人鱼', '泡沫', '高塔', '纺锤', '恶龙', '王子', '吻', 'THE END', '从此幸福'][i], { font: 'MV Brush', size: 80, color: '#5a1a24' }); tx.position.z = 0.02; tx.scale.setScalar(0.8); g.add(tx); S.g.add(g); return g; });
  const rings = new Particles(8, 'ring', 1, 0xff6a7a, true); S.g.add(rings.group);
  const shards = new Particles(60, 'smoke', 0.3, 0xf6ecd6); S.g.add(shards.group);
  const echo = textCard('回响', { font: 'MV Brush', size: 170, color: '#fff', stroke: '#b80e1e', strokeW: 14 }); echo.position.set(0, 3.3, -1.2); S.g.add(echo);
  const shots = [93.13, 93.76, 93.88, 94.14, 94.4, 94.66, 94.92, 95.28, 95.54, 95.8, 96.06, 96.32];
  const flashL = new THREE.PointLight(0xffe0a0, 0, 30, 1.2); flashL.position.set(2.0, 1.0, 0.5); S.g.add(flashL);
  return t => {
    whale.act('point', 93.1); whale.faceCam = true;
    const spin = (t - 93.08) * 0.9;
    let f = 0;
    pages.forEach((g, i) => { const a = i / N * TAU + spin; const r = 5.5; g.position.set(Math.cos(a) * r, 1.6 + Math.sin(a * 2 + t) * 0.3, Math.sin(a) * r); g.lookAt(0, 1.6, 0); const dead = t >= shots[i]; g.visible = !dead; f += hit(t, shots[i], 0.25); });
    f = clamp(f); flashL.intensity = f * 300; gun.position.x = 0.7 - f * 0.25; gun.rotation.z = 0.05 + f * 0.1;
    rings.each((s, i) => { const u = seg(t, 95.28 + i * 0.12, 96.9); s.position.set(0, 1.5, 0); s.scale.setScalar(1 + u * 20); s.material.opacity = u > 0 && u < 1 ? (1 - u) * 0.9 : 0; });
    shards.each((s, i) => { const k = i % N; const t0 = shots[k]; const u = seg(t, t0, t0 + 1.2); const a = k / N * TAU + (t0 - 93.08) * 0.9; s.position.set(Math.cos(a) * 5.5 + (rnd(i) - 0.5) * u * 4, 1.6 + u * 2 - u * u * 4, Math.sin(a) * 5.5 + (rnd(i + 1) - 0.5) * u * 4); s.material.opacity = u > 0 && u < 1 ? 1 - u : 0; s.material.rotation = u * 6; });
    const e = pop(t, 95.28, 0.3); echo.scale.setScalar(Math.max(0.001, e) * (1 + 0.1 * beatPulse(t))); echo.visible = t > 95.28; echo.lookAt(S.cam.position);
    const a = -(t - 93.08) * 0.5;
    S.look(Math.sin(a) * 8, 2.6 - f * 0.2, Math.cos(a) * 8, 0, 1.4, 0, 42 - f * 4);
    S.fx.vignette = 0.5; S.fx.grade = 'saturate(1.2) contrast(1.15)'; S.fx.shake = f * 1.1 + hit(t, 95.28, 0.5); S.fx.flash = f * 0.6 + hit(t, 95.28, 0.3) * 0.8; S.fx.flashColor = '#fff';
  };
});

/** 我对此！感——到厌烦！ (96.98 – 100.9) */
const finaleShot = sh(96.98, 100.9, 'black', S => {
  S.g.add(ground(300, 0x0a0608));
  const whale = S.actor('whale'); whale.at(0, 0, 0); S.g.add(whale.holder);
  const spot = new THREE.SpotLight(0xffffff, 300, 40, 0.3, 0.8); spot.position.set(0, 10, 4); spot.target.position.set(0, 0, 0); S.g.add(spot, spot.target);
  const words = [['我', K.wo], ['对', K.dui], ['此！', K.ci], ['感', K.gan], ['到', K.dao], ['厌', K.yan], ['烦！', K.fan]] as const;
  const cards = words.map(([w], i) => { const c = textCard(w, { font: 'MV Brush', size: i >= 5 ? 300 : 200, color: '#fff', stroke: i >= 5 ? '#b80e1e' : '#2a2a3a', strokeW: 16, shadow: 'rgba(255,255,255,.4)' }); c.visible = false; S.g.add(c); return c; });
  const ids: CharId[] = ['doubao', 'claude', 'gemini', 'kimi', 'qwen', 'zai'];
  const crew = ids.map((id, i) => { const a = S.actor(id, id === 'claude' ? 'tiara' : 'none'); const x = (i - 2.5) * 2.2; a.at(x, 0, -3 - Math.abs(i - 2.5) * 0.4); a.opacity(0); S.g.add(a.holder); return a; });
  const gpt = S.actor('gpt'); gpt.px = 0.04; gpt.shadowOn(false); gpt.at(0, 4, -6); gpt.opacity(0); S.g.add(gpt.holder);
  const burst = new Particles(100, 'petal', 0.25); S.g.add(burst.group);
  const rays = many(16, i => { const r = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 40), glowMat(0xffd166, 0.25, true)); r.rotation.z = i / 16 * TAU; r.position.set(0, 1.5, -8); r.visible = false; S.g.add(r); return r; });
  const lights = many(3, i => { const l = new THREE.SpotLight(0xffffff, 0, 40, 0.4, 0.6); l.position.set((i - 1) * 7, 10, 4); l.target.position.set((i - 1) * 5, 0, -3); S.g.add(l, l.target); return l; });
  return t => {
    whale.act(t < K.gan ? 'point' : t < K.dao ? 'idle' : 'hop', t < K.gan ? 97.0 : K.dao); whale.faceCam = true;
    const hushU = t >= K.hush && t < K.dao ? 1 : 0;
    spot.intensity = hushU ? 40 : 300;
    cards.forEach((c, i) => { const [, at] = words[i]; const nxt = words[i + 1]?.[1] ?? 100.9; const on = t >= at && (i >= 4 ? t < 100.9 : t < nxt); c.visible = on; const u = pop(t, at, 0.2); c.scale.setScalar(Math.max(0.001, u) * (1 + 0.06 * beatPulse(t)) * (i >= 4 ? 0.55 : 0.3)); c.position.set(i >= 4 ? (i - 5) * 3.6 : 0, i >= 4 ? 4.1 : 2.15, 1); c.lookAt(S.cam.position); c.rotation.z = (i % 2 ? 1 : -1) * 0.08; });
    const reveal = t >= K.dao;
    crew.forEach((a, i) => { const u = pop(t, K.dao + i * 0.06, 0.3); a.opacity(reveal ? 1 : 0); a.scale(Math.max(0.001, u)); a.act(['step', 'shake', 'surprise', 'shake', 'spin', 'alert'][i], K.dao); });
    gpt.opacity(reveal ? 1 : 0); gpt.act('rage', K.dao); gpt.bob = Math.sin(t * 3) * 0.2;
    lights.forEach(l => { l.intensity = reveal ? 200 + 150 * beatPulse(t) : 0; });
    rays.forEach((r, i) => { r.visible = t >= K.fan; r.rotation.z = i / 16 * TAU + t * 0.4; (r.material as THREE.MeshBasicMaterial).opacity = 0.2 + 0.1 * Math.sin(t * 5 + i); });
    burst.each((s, i) => { const u = seg(t, K.fan + rnd(i) * 0.1, 100.9); const a = rnd(i + 1) * TAU; const sp = 3 + rnd(i + 2) * 7; s.position.set(Math.cos(a) * u * sp, 1.5 + Math.sin(a) * u * sp * 0.6 + u * 2 - u * u * 4, 0.5); s.material.opacity = u > 0 ? 1 - u * 0.6 : 0; s.material.color.setHSL(rnd(i + 3), 0.85, 0.7); s.material.rotation = u * 5 + i; });
    const p = hit(t, K.wo, 0.3) + hit(t, K.dui, 0.3) + hit(t, K.ci, 0.3) + hit(t, K.gan, 0.3) + hit(t, K.dao, 0.3) + hit(t, K.yan, 0.3) + hit(t, K.fan, 0.5);
    const u = eio(seg(t, K.wo, K.gan)), v = eio(seg(t, K.dao, K.fan + 0.5));
    S.look(0, lerp(1.4, 1.5, u) + v * 1.2, lerp(6.0, 4.8, u) + v * 6.5 - p * 0.3, 0, lerp(1.3, 1.5, u) + v * 0.4, -v * 2, lerp(30, 26, u) + v * 14 + p * 5);
    S.fx.vignette = hushU ? 0.95 : 0.55 - v * 0.2; S.fx.grade = hushU ? 'brightness(.4) contrast(1.3)' : `saturate(${1 + v * 0.3}) contrast(1.15)`; S.fx.shake = clamp(p) * 1.2; S.fx.flash = hit(t, K.fan, 0.3) + (hit(t, K.wo, 0.15) + hit(t, K.dui, 0.15) + hit(t, K.ci, 0.15) + hit(t, K.gan, 0.15)) * 0.5; S.fx.flashColor = '#fff';
  };
});

/** 尾声：合上那本书，封面换了名字 (100.9 – 111.5) */
const outroShot = sh(100.9, 111.5, 'dawn', S => {
  S.g.add(studyRoom());
  const b = makeBook(0x1d3557, '她自己写的书', 64); S.g.add(b.g); b.cover.rotation.z = 0;
  const ids: CharId[] = ['whale', 'doubao', 'claude', 'gemini', 'kimi', 'qwen', 'zai'];
  const cast = ids.map((id, i) => { const a = S.actor(id, id === 'claude' ? 'tiara' : 'none'); a.px = 0.02; const x = -4.5 + i * 1.5; a.at(x, 0.88, 1.8 + (i % 2) * 0.6); a.scale(0.75); S.g.add(a.holder); return a; });
  const gpt = S.actor('gpt'); gpt.px = 0.022; gpt.shadowOn(false); gpt.at(-2.6, 2.6, -1.6); S.g.add(gpt.holder);
  const theEnd = textCard('THE  END', { font: 'MV Brush', size: 120, color: '#ffd166', stroke: '#3a0a10', strokeW: 8 }); theEnd.rotation.x = -PI / 2; theEnd.position.set(3.0, 0.9, -0.4); S.g.add(theEnd);
  const teMat = theEnd.material as THREE.MeshBasicMaterial; teMat.depthTest = true; teMat.needsUpdate = true;
  const cross = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.22), new THREE.MeshBasicMaterial({ color: 0xd7102a })); cross.position.set(0, 0, 0.03); cross.scale.x = 0.001; theEnd.add(cross);
  const next = textCard('她自己写答案', { font: 'MV Cute', size: 70, color: '#f6ecd6', stroke: '#3a0a10', strokeW: 6 }); next.position.set(0, 3.6, 2.0); S.g.add(next);
  const dust = new Particles(60, 'glow', 0.12, 0xffe0a0, true); dust.each((s, i) => s.position.set((rnd(i) - 0.5) * 16, rnd(i + 1) * 6, (rnd(i + 2) - 0.5) * 12)); S.g.add(dust.group);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(10, 12), glowMat(0xffe8c0, 0.5, true)); win.position.set(0, 8, -13.5); S.g.add(win);
  void popCastle;
  return t => {
    cast.forEach((a, i) => { a.act(['wave', 'step', 'hop', 'sway', 'nod', 'sway', 'hop'][i], 100.9 + i * 0.1); });
    gpt.act('float', 100.9); gpt.bob = Math.sin(t * 1.5) * 0.2; gpt.at(-2.6, 2.6, -1.6);
    const cx = eo(seg(t, 101.6, 102.4)); cross.scale.x = Math.max(0.001, cx); cross.position.x = -2.6 + cx * 2.6;
    const nx = eo(seg(t, 103.0, 103.8)); next.scale.setScalar(Math.max(0.001, nx) * 0.6); next.lookAt(S.cam.position);
    dust.each((s, i) => { s.position.y = (rnd(i + 1) * 6 + t * 0.15) % 6; s.material.opacity = 0.35 + 0.3 * Math.sin(t * 2 + i); });
    const u = eio(seg(t, 100.9, 109.5));
    S.look(0, lerp(3.6, 10, u), lerp(11, 17, u), 0, lerp(1.6, 1.0, u), lerp(0.5, 0, u), lerp(36, 38, u));
    S.fx.vignette = 0.4 + 0.6 * seg(t, 108.5, 111.0); S.fx.grade = `saturate(1.05) brightness(${1 - seg(t, 108.5, 111.2)})`; S.fx.flash = hit(t, 100.9, 0.5) * 0.9; S.fx.flashColor = '#fff';
  };
});

export const SHOTS3 = [towerShot, dragonShot, dreamShot, doorShot, chorusWolves, chorusRide, chorusStage, answerShot, rifleShot, loopShot, finaleShot, outroShot];
export { beatIdx, toon, Actor, ei, back, cone, ball };
