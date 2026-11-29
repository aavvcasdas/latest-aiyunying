import * as THREE from 'three';
import { sh, bigForest, scroll, waterPlane, tickWater } from './sets';
import { seg, eo, ei, eio, back, hit, pop, lerp, clamp, rnd, sprite, Particles, textCard, princeDoll, put, box, cyl, cone, ball, disc, ground, glowMat, PI, TAU, beatPulse, many, toon, setOp } from './engine';

/** 小红帽迷失在森林 / 外婆的叮咛 (28.5 – 36.45) */
const forestWalk = sh(28.5, 36.45, 'forest', S => {
  S.g.add(ground(300, 0x24562e)); S.g.add(bigForest(90, 34, 3));
  const dou = S.actor('doubao', 'hood'); S.g.add(dou.holder);
  const basket = put(dou.holder, box(0.3, 0.2, 0.2, 0x9a6a3a, 0.02), 0.45, 0.55, 0.05); put(basket, box(0.32, 0.05, 0.22, 0xd72638, 0.01), 0, 0.2); put(basket, box(0.04, 0.3, 0.04, 0x6a4a2e, 0.01), 0, 0.2);
  const rays = many(6, i => { const r = new THREE.Mesh(new THREE.PlaneGeometry(0.8 + rnd(i), 30), glowMat(0xd8ffb0, 0.08, true)); r.position.set(-6 + i * 2.6, 10, -12 - rnd(i + 2) * 10); r.rotation.z = 0.35; r.rotation.y = 0.3; S.g.add(r); return r; });
  const leaves = new Particles(40, 'leaf', 0.3, 0xffffff); S.g.add(leaves.group);
  const fireflies = new Particles(30, 'spark', 0.35, 0xd4ff8a, true); S.g.add(fireflies.group);
  // 外婆的叮咛：Kimi 的巨大幻影（她负责把旧句找回来）
  const kimi = S.actor('kimi'); kimi.px = 0.09; kimi.at(0, 4, -26); S.g.add(kimi.holder); kimi.shadowOn(false);
  const halo = sprite('glow', 14, 0xcfd8ff, true, 0); halo.position.set(0, 9, -27); S.g.add(halo);
  const w1 = textCard('乖巧', { font: 'MV Brush', size: 130, color: '#fff', stroke: '#2a3a7a', strokeW: 10 }); const w2 = textCard('和善', { font: 'MV Brush', size: 130, color: '#fff', stroke: '#2a3a7a', strokeW: 10 });
  w1.position.set(-3.2, 5.5, -18); w2.position.set(3.4, 6.2, -18); S.g.add(w1, w2);
  return t => {
    const z = -(t - 28.5) * 1.5;
    dou.at(0, 0, z); dou.walk(0.9); dou.faceCam = true;
    if (t > 34.0 && t < 34.9) dou.act('nod', 34.0); else if (t >= 34.9 && t < 35.8) dou.act('nod', 34.9); else dou.walk(0.9);
    basket.rotation.z = Math.sin(t * 6) * 0.08;
    leaves.each((s, i) => { const k = (t * 0.12 * (0.6 + rnd(i)) + rnd(i + 1)) % 1; s.position.set((rnd(i + 2) - 0.5) * 20 + Math.sin(t + i) * 0.6, 9 - k * 9, z - 12 + rnd(i + 3) * 22); s.material.rotation = t * 2 + i; s.material.opacity = 0.85; });
    fireflies.each((s, i) => { s.position.set((rnd(i) - 0.5) * 10, 0.5 + rnd(i + 1) * 2.5 + Math.sin(t * 1.5 + i) * 0.3, z - 6 + rnd(i + 2) * 14); s.material.opacity = 0.4 + 0.5 * Math.sin(t * 3 + i * 1.7); });
    rays.forEach((r, i) => { (r.material as THREE.MeshBasicMaterial).opacity = 0.05 + 0.04 * Math.sin(t * 0.7 + i); r.position.z = z - 12 - rnd(i + 2) * 10; });
    // 幻影出现：32.58 淡入；34.14 / 35.0 两个词砸出
    const app = eo(seg(t, 32.4, 33.3)); kimi.opacity(app * 0.75); kimi.at(0, 3 + Math.sin(t * 0.8) * 0.2, z - 26); kimi.act('think', 32.4); kimi.tint(0xd8e0ff);
    halo.material.opacity = app * 0.5; halo.position.set(0, 8.5, z - 27);
    const a1 = pop(t, 34.14, 0.35), a2 = pop(t, 35.0, 0.35);
    w1.scale.setScalar(Math.max(0.001, a1)); w2.scale.setScalar(Math.max(0.001, a2)); w1.position.z = z - 18; w2.position.z = z - 18; w1.lookAt(S.cam.position); w2.lookAt(S.cam.position);
    w1.position.y = 5.5 - seg(t, 34.14, 36.4) * 2.5; w2.position.y = 6.2 - seg(t, 35.0, 36.4) * 2.5;
    // 相机：侧跟 → 前方仰拍（看到幻影）
    const u = eio(seg(t, 32.0, 33.4));
    S.look(lerp(3.6, -2.5, u), lerp(1.7, 1.2, u), z + lerp(4.5, 4.5, u), 0, lerp(1.1, 2.6, u), z - lerp(0.5, 8, u), lerp(38, 46, u));
    S.fx.vignette = 0.45; S.fx.grade = 'saturate(1.1)';
    S.fx.flash = (hit(t, 34.14, 0.2) + hit(t, 35.0, 0.2)) * 0.3; S.fx.flashColor = '#cfd8ff';
  };
});

/** 狼的肚腹里 一片黑暗 / 多么夸张 (36.45 – 40.95) */
const wolfBelly = sh(36.45, 40.95, 'cave', S => {
  S.g.add(ground(100, 0x2a0810));
  const ribs = many(16, i => { const r = new THREE.Mesh(new THREE.TorusGeometry(3.2 + rnd(i) * 0.6, 0.35, 10, 24), toon(i % 2 ? 0x5a1020 : 0x47101c)); r.position.set(0, 2.6, -i * 2.4); S.g.add(r); return r; });
  const dou = S.actor('doubao', 'hood'); dou.at(0, 0, -3); S.g.add(dou.holder);
  const lamp = new THREE.PointLight(0xff8090, 40, 20, 1.6); lamp.position.set(0, 3, -1); S.g.add(lamp);
  const eyes = many(6, i => { const e = sprite('glow', 0.5, 0xff2d4a, true, 0); e.position.set((rnd(i) - 0.5) * 7, 1 + rnd(i + 1) * 3, -8 - rnd(i + 2) * 12); S.g.add(e); return e; });
  const goo = new Particles(24, 'drop', 0.3, 0xff6a8a); S.g.add(goo.group);
  const exag1 = textCard('多么', { font: 'MV Hei', size: 200, color: '#fff', stroke: '#8f1423', strokeW: 16 });
  const exag2 = textCard('夸张', { font: 'MV Hei', size: 240, color: '#ffd166', stroke: '#8f1423', strokeW: 18 });
  exag1.position.set(-1.4, 3.2, 0.5); exag2.position.set(1.2, 2.4, 1.0); S.g.add(exag1, exag2);
  const sweat = sprite('glow', 0.5, 0x7fe0ff, false, 0); S.g.add(sweat);
  return t => {
    dou.act('tilt', 36.6); dou.flip = Math.floor(t * 1.5) % 2 === 0;
    ribs.forEach((r, i) => { const s = 1 + 0.04 * Math.sin(t * 2.2 - i * 0.5); r.scale.set(s, s, 1); });
    const dark = seg(t, 38.4, 39.6); lamp.intensity = 40 * (1 - dark * 0.95) + 400 * hit(t, 40.1, 0.3) + 500 * hit(t, 40.6, 0.3);
    eyes.forEach((e, i) => { e.material.opacity = dark * (0.5 + 0.5 * Math.sin(t * 4 + i * 2)); });
    goo.each((s, i) => { const k = (t * 0.3 + rnd(i)) % 1; s.position.set((rnd(i + 1) - 0.5) * 6, 5 - k * 5, -1 - rnd(i + 2) * 14); s.material.opacity = 0.6 * (1 - dark); s.scale.set(0.2, 0.5 + k * 0.5, 1); });
    sweat.position.set(dou.pos.x + 0.5, 1.8 + Math.sin(t * 8) * 0.05, dou.pos.z + 0.1); sweat.material.opacity = 0.8 * (1 - dark);
    const e1 = pop(t, 40.1, 0.25), e2 = pop(t, 40.6, 0.25);
    exag1.scale.setScalar(Math.max(0.001, e1)); exag2.scale.setScalar(Math.max(0.001, e2)); exag1.visible = t > 40.1; exag2.visible = t > 40.6; exag1.lookAt(S.cam.position); exag2.lookAt(S.cam.position); exag1.rotation.z = -0.15; exag2.rotation.z = 0.12;
    // 相机：沿着食道推进 → 黑暗中只剩眼睛 → 夸张时猛推
    const u = eio(seg(t, 36.45, 38.4)), punch = hit(t, 40.1, 0.4) + hit(t, 40.6, 0.4);
    S.look(0.6, 1.6, lerp(4.6, 1.8, u) - punch * 0.6, 0, 1.2, -3, lerp(60, 44, u) - punch * 10);
    S.fx.vignette = 0.6 + dark * 0.4 - (t > 40.05 ? 0.5 : 0); S.fx.grade = `brightness(${1 - 0.6 * dark + (t > 40.05 ? 0.75 : 0)}) contrast(1.15)`;
    S.fx.shake = punch * 1.3; S.fx.flash = hit(t, 40.1, 0.2) + hit(t, 40.6, 0.2); S.fx.flashColor = '#ffffff';
  };
});

/** 剧本说：要等待猎人来 剖开这磨难 (40.95 – 44.75) */
const scriptHunter = sh(40.95, 44.75, 'stage', S => {
  S.g.add(ground(100, 0x2a1a28));
  const sc = scroll('剧 本', ['第一幕', '小红帽 —— 在狼腹中', '静 坐 等 待', '直到猎人到来', '剖开这磨难']); sc.position.set(0, 0.3, -4); S.g.add(sc);
  const dou = S.actor('doubao', 'hood'); dou.at(-1.5, 0, 0.6); S.g.add(dou.holder);
  // 猎人：绿色的无脸纸人，扛着枪
  const hunter = princeDoll(); hunter.traverse(o => { const m = (o as THREE.Mesh).material as THREE.MeshToonMaterial; if (m?.color) { const local = m.clone(); (o as THREE.Mesh).material = local; const c = local.color.getHex(); if (c === 0x3c4a8a) local.color.setHex(0x2f5a3a); if (c === 0xffd166) local.color.setHex(0x6a4a2e); } });
  hunter.position.set(2.6, 0, 0); hunter.rotation.y = -0.3; S.g.add(hunter);
  const doorLight = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 6), glowMat(0xfff0c0, 0.75)); doorLight.position.set(2.6, 3, -1.2); S.g.add(doorLight);
  const spotD = new THREE.SpotLight(0xff9aa8, 300, 30, 0.5, 0.7); spotD.position.set(-1.5, 9, 4); S.g.add(spotD, spotD.target); spotD.target.position.set(-1.5, 0, 0.6);
  const hour = new THREE.Group(); put(hour, cone(0.35, 0.6, 0xffd166, 10, 0.02), 0, 0.6).rotation.x = PI; put(hour, cone(0.35, 0.6, 0xffd166, 10, 0.02), 0, 0.6); hour.position.set(-1.5, 2.3, 0.6); S.g.add(hour);
  const blade = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 7), glowMat(0xffffff, 1, true)); blade.position.set(0, 3, -3.9); blade.scale.y = 0.001; S.g.add(blade);
  const halves = [sc.getObjectByName('paper')!];
  const dust = new Particles(26, 'smoke', 0.8, 0xffe8c0); S.g.add(dust.group);
  return t => {
    dou.idle(); dou.flip = true;
    hour.rotation.y = t * 1.5; hour.position.y = 2.3 + Math.sin(t * 2) * 0.08;
    hunter.position.y = Math.abs(Math.sin(t * 2.3)) * 0.05; // 猎人原地踏步，并不进来
    (doorLight.material as THREE.MeshBasicMaterial).opacity = 0.55 + 0.2 * beatPulse(t);
    const cut = eo(seg(t, 42.8, 43.1)); blade.scale.y = Math.max(0.001, cut) * (1 - seg(t, 43.4, 43.8)); blade.position.y = 6 - cut * 3;
    const split = eo(seg(t, 43.0, 43.6)); halves[0].rotation.y = split * 0.35; halves[0].position.x = split * 0.3;
    dust.each((s, i) => { const u = seg(t, 43.0 + rnd(i) * 0.3, 44.4); s.position.set((rnd(i + 1) - 0.5) * 3, 0.5 + u * 4 * rnd(i + 2), -3.5 + rnd(i + 3)); s.material.opacity = u > 0 ? (1 - u) * 0.5 : 0; });
    // 相机：慢横移，从小红帽摇到猎人，再回到剧本
    const u = eio(seg(t, 41.6, 42.9)), v = eio(seg(t, 43.3, 44.6));
    S.look(lerp(-0.9, lerp(1.6, 0, v), u), 2.2, 9.5, lerp(-0.9, lerp(2.2, 0, v), u), lerp(1.4, 2.5, v), lerp(0, -3, v), 38);
    S.fx.vignette = 0.5; S.fx.grade = 'contrast(1.1) saturate(.9)'; S.fx.shake = hit(t, 43.58, 0.4) * 0.5; S.fx.flash = hit(t, 42.8, 0.3) * 0.5; S.fx.flashColor = '#fff';
  };
});

/** 小美人鱼浮上海面 歌声多璀璨 (44.75 – 48.85) */
const seaRise = sh(44.75, 48.85, 'sea', S => {
  const water = waterPlane(260, 0x1b63b8, 0x7fe0ff); S.g.add(water);
  const rock = put(S.g, ball(1.6, 0x3a3f5a), 0, -0.9, 0); rock.scale.set(1.4, 0.7, 1.1);
  const whale = S.actor('whale'); whale.at(0, 0.2, 0); S.g.add(whale.holder);
  const moon = sprite('glow', 9, 0xfff6d0, true, 0.9); moon.position.set(-8, 10, -40); S.g.add(moon);
  const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(2.6, 40), new THREE.MeshBasicMaterial({ color: 0xfff6d0, fog: false })); moonDisc.position.copy(moon.position); S.g.add(moonDisc);
  const splash = new Particles(40, 'drop', 0.35, 0xcff6ff); S.g.add(splash.group);
  const notes = new Particles(22, 'note', 0.55); S.g.add(notes.group);
  const stars = new Particles(60, 'star', 0.5, 0xfff0a0, true); S.g.add(stars.group);
  const rocks = many(7, i => put(S.g, ball(0.8 + rnd(i) * 1.6, 0x2c3350), (rnd(i + 1) - 0.5) * 30, -0.6, -8 - rnd(i + 2) * 20));
  void rocks;
  const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.05);
  return t => {
    tickWater(water, t);
    const rise = eo(seg(t, 44.8, 46.4)); whale.at(0, -2.2 + rise * 2.5, 0); whale.bob = Math.sin(t * 2) * 0.05;
    whale.act(t < 46.9 ? 'idle' : 'sway', 46.9);
    splash.each((s, i) => { const u = seg(t, 45.6 + rnd(i) * 0.6, 47.2); const k = u; s.position.set((rnd(i + 1) - 0.5) * 4 * k, 0.2 + Math.sin(k * PI) * (1 + rnd(i + 2) * 2), (rnd(i + 3) - 0.5) * 3); s.material.opacity = u > 0 && u < 1 ? 0.9 : 0; });
    notes.each((s, i) => { const u = ((t - 46.92) * 0.6 + rnd(i)) % 1; const on = t > 46.92; s.position.set(Math.sin(i * 2 + u * 4) * 1.5 * (1 + u), 1.8 + u * 5, Math.cos(i) * 1.2); s.material.opacity = on ? Math.sin(u * PI) : 0; s.scale.setScalar(0.4 + 0.3 * u); });
    const burst = seg(t, 47.68, 48.6);
    stars.each((s, i) => { const a = rnd(i) * TAU, r = 1 + burst * (4 + rnd(i + 1) * 6); s.position.set(Math.cos(a) * r, 1.5 + Math.sin(a * 1.3) * r * 0.6 + burst * 2, Math.sin(a) * r * 0.5); s.material.opacity = t > 47.68 ? (1 - burst) : 0; s.scale.setScalar(0.22 + rnd(i + 2) * 0.3); });
    const u = eio(seg(t, 44.75, 46.6)), v = eio(seg(t, 46.9, 48.8));
    S.look(lerp(-3.5, 2.5 + v * 1.5, u), lerp(0.6, 2.2, u) + v * 1.5, lerp(5, 6.5, u), 0, lerp(0.4, 1.4, u), 0, lerp(40, 34, u));
    S.fx.vignette = 0.35; S.fx.grade = 'saturate(1.15)'; S.fx.flash = hit(t, 47.68, 0.4) * 0.6; S.fx.flashColor = '#dffaff';
    void clip;
  };
});

/** 女巫的交易 是割让歌喉的谈判 (48.85 – 52.9) */
const witchDeal = sh(48.85, 52.9, 'deep', S => {
  S.g.add(ground(200, 0x0a2a4a));
  const zai = S.actor('zai', 'witchhat'); zai.at(1.9, 0, 0); S.g.add(zai.holder);
  const whale = S.actor('whale'); whale.at(-1.9, 0, 0.3); S.g.add(whale.holder);
  const cauldron = put(S.g, cyl(0.8, 0.6, 0.9, 0x1e1e2a, 14), 3.0, 0, 1.2); const brew = new THREE.Mesh(new THREE.CircleGeometry(0.72, 20).rotateX(-PI / 2), glowMat(0x7fff8a, 0.9)); brew.position.y = 0.9; cauldron.add(brew);
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.2, 16, 1, false), new THREE.MeshPhysicalMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.35, roughness: 0.1, transmission: 0.5 })); jar.position.set(0.3, 0.6, 0.6); S.g.add(jar);
  const jarGlow = sprite('glow', 1.4, 0x9ff0ff, true, 0); jarGlow.position.copy(jar.position); S.g.add(jarGlow);
  const contract = scroll('契 约', ['甲方：女巫', '乙方：小人鱼', '以歌喉换双腿', '', '签字：________']); contract.scale.setScalar(0.42); contract.position.set(0.1, 2.2, -1.4); S.g.add(contract);
  const notes = new Particles(20, 'note', 0.45); S.g.add(notes.group);
  const bubbles = new Particles(50, 'bubble', 0.3, 0xffffff); S.g.add(bubbles.group);
  const weeds = many(14, i => { const w = put(S.g, cone(0.25, 2 + rnd(i) * 3, 0x1f6a5a, 6, 0.02), (rnd(i + 1) - 0.5) * 26, 0, -4 - rnd(i + 2) * 14); return w; });
  const light = new THREE.PointLight(0x7fff8a, 30, 14, 1.5); light.position.set(3.0, 1.6, 1.2); S.g.add(light);
  const abacus = put(S.g, box(0.9, 0.5, 0.08, 0x6a3a1e, 0.02), 3.3, 1.0, 0.4);
  return t => {
    zai.act(t < 51.4 ? 'idle' : 'nod', 51.4); zai.flip = true;
    whale.act(t < 50.0 ? 'idle' : t < 51.2 ? 'sad' : 'shake', t < 51.2 ? 50.0 : 51.2);
    weeds.forEach((w, i) => { w.rotation.z = Math.sin(t * 1.2 + i) * 0.12; });
    abacus.rotation.z = Math.sin(t * 3) * 0.1; abacus.position.y = 1.0 + Math.sin(t * 2) * 0.05;
    const show = back(seg(t, 49.48, 49.9)); contract.scale.setScalar(0.34 * Math.max(0.001, show)); contract.rotation.y = Math.sin(t) * 0.1;
    const drain = seg(t, 50.02, 51.4);
    notes.each((s, i) => { const u = (drain * 2.2 - rnd(i) * 0.8); const k = clamp(u % 1); const on = u > 0 && drain < 1; const sx = lerp(-1.9, 0.3, k), sy = lerp(1.6, 0.8, k) + Math.sin(k * PI) * 1.2; s.position.set(sx, sy, 0.6); s.material.opacity = on ? 1 : 0; });
    jarGlow.material.opacity = drain * 0.9 * (0.7 + 0.3 * beatPulse(t));
    bubbles.each((s, i) => { const k = (t * 0.15 * (0.5 + rnd(i)) + rnd(i + 1)) % 1; s.position.set((rnd(i + 2) - 0.5) * 18, k * 9, -2 + (rnd(i + 3) - 0.5) * 10); s.material.opacity = 0.5; s.scale.setScalar(0.15 + rnd(i + 4) * 0.35); });
    const u = eio(seg(t, 48.85, 50.0)), v = eio(seg(t, 51.3, 52.8));
    S.look(lerp(-1.5, 0.4, u) + v * 1.0, 1.7 + v * 0.3, lerp(10.5, 9.2, u) - v * 1.0, lerp(-0.5, 0.4, u) + v * 0.8, 1.2, 0.3, 40);
    S.fx.vignette = 0.5; S.fx.grade = 'saturate(1.1) contrast(1.05)';
  };
});

/** 刀尖上跳舞，等待王子的青睐 / 多么荒诞 (52.9 – 57.38) */
const knifeDance = sh(52.9, 57.38, 'stage', S => {
  S.g.add(ground(100, 0x1a0a14));
  const stage = put(S.g, cyl(3.2, 3.6, 0.5, 0x4a1a3a, 32), 0, 0, 0);
  const knives = many(60, i => { const a = rnd(i) * TAU, r = 0.6 + rnd(i + 1) * 2.4; const k = put(S.g, cone(0.09, 0.9 + rnd(i + 2) * 0.5, 0xd8e2f0, 6, 0.015), Math.cos(a) * r, 0.5, Math.sin(a) * r); return k; });
  const whale = S.actor('whale'); whale.at(0, 1.3, 0); S.g.add(whale.holder);
  const throne = new THREE.Group(); put(throne, box(1.6, 0.8, 1.4, 0x7a1f2b, 0.03)); put(throne, box(1.6, 2.4, 0.3, 0x7a1f2b, 0.03), 0, 0.8, -0.55); put(throne, box(1.7, 0.3, 0.4, 0xffd166, 0.02), 0, 3.1, -0.55); throne.position.set(5.2, 0, -1); throne.rotation.y = -0.6; S.g.add(throne);
  const prince = princeDoll(); prince.position.set(5.1, 0.8, -0.8); prince.rotation.y = PI + 0.4; S.g.add(prince);
  const spotA = new THREE.SpotLight(0xffd2e0, 260, 30, 0.4, 0.6); spotA.position.set(0, 10, 3); spotA.target.position.set(0, 1, 0); S.g.add(spotA, spotA.target);
  const spotB = new THREE.SpotLight(0xffe0a0, 160, 30, 0.35, 0.6); spotB.position.set(5.2, 10, 3); spotB.target.position.set(5.2, 1, -1); S.g.add(spotB, spotB.target);
  const curtains = many(2, i => put(S.g, box(5, 10, 0.4, 0x8f1423, 0.03), i ? 9 : -9, 0, -5));
  void curtains; void stage;
  const pain = new Particles(12, 'drop', 0.25, 0xff4a6a); S.g.add(pain.group);
  const ab1 = textCard('多么', { font: 'MV Hei', size: 200, color: '#fff', stroke: '#5a1842', strokeW: 16 }); const ab2 = textCard('荒诞', { font: 'MV Hei', size: 240, color: '#ff9ec4', stroke: '#3a0a20', strokeW: 18 });
  ab1.position.set(-1.6, 4.2, 1.5); ab2.position.set(1.4, 3.2, 2.0); S.g.add(ab1, ab2);
  const zzz = textCard('Z z z', { font: 'MV Cute', size: 70, color: '#cfd8ff' }); zzz.position.set(5.2, 3.6, -0.6); S.g.add(zzz);
  return t => {
    whale.act('sway', 52.96); whale.bob = Math.abs(Math.sin(t * 7)) * 0.18; whale.at(Math.sin(t * 1.3) * 0.6, 1.3, Math.cos(t * 1.1) * 0.5);
    pain.each((s, i) => { const u = ((t * 1.2) + rnd(i)) % 1; s.position.set(whale.pos.x + (rnd(i + 1) - 0.5) * 0.8, 1.4 + u * 0.8, whale.pos.z + 0.3); s.material.opacity = (1 - u) * 0.8; });
    knives.forEach((k, i) => { k.scale.y = 1 + 0.08 * Math.sin(t * 8 + i); });
    zzz.position.y = 3.6 + Math.sin(t * 2) * 0.15; zzz.scale.setScalar(0.8 + 0.2 * Math.sin(t * 2)); zzz.lookAt(S.cam.position);
    const e1 = pop(t, 56.4, 0.25), e2 = pop(t, 56.96, 0.25);
    ab1.scale.setScalar(Math.max(0.001, e1)); ab2.scale.setScalar(Math.max(0.001, e2)); ab1.visible = t > 56.4; ab2.visible = t > 56.96; ab1.lookAt(S.cam.position); ab2.lookAt(S.cam.position); ab1.rotation.z = 0.12; ab2.rotation.z = -0.1;
    spotA.color.setHSL(t > 56.35 ? (t * 3) % 1 : 0.95, 0.6, 0.8);
    const u = eio(seg(t, 54.6, 55.6)), v = eio(seg(t, 55.9, 56.4));
    const tx = lerp(0, lerp(5.2, 2.6, v), u);
    S.look(lerp(-2, lerp(3.2, 2.6, v), u), 2.4, lerp(8.8, 9.4, u) - hit(t, 56.4, 0.4) - hit(t, 56.96, 0.4), tx, 1.6, 0, 40);
    S.fx.vignette = 0.55; S.fx.grade = 'contrast(1.1) saturate(1.1)'; S.fx.shake = (hit(t, 56.4, 0.4) + hit(t, 56.96, 0.4)) * 1.2; S.fx.flash = (hit(t, 56.4, 0.2) + hit(t, 56.96, 0.2)) * 0.8; S.fx.flashColor = '#fff';
  };
});

/** 剧本说：泡沫的升华 是真爱的模样 (57.38 – 60.92) */
const foam = sh(57.38, 60.92, 'dawn', S => {
  const water = waterPlane(260, 0x3f7fc8, 0xffe0c0); water.position.y = -3; S.g.add(water);
  const cliff = put(S.g, box(6, 3.2, 5, 0x4a4a5e, 0.05), 0, -3, -1);
  put(cliff, disc(2.8, 0x5a7a4a, 3.21), 0, 0, 0);
  const whale = S.actor('whale'); whale.at(0, 0.2, 0.6); S.g.add(whale.holder);
  const sun = sprite('glow', 16, 0xffd9a0, true, 0.9); sun.position.set(6, 2, -50); S.g.add(sun);
  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(3.4, 40), new THREE.MeshBasicMaterial({ color: 0xffefc8, fog: false })); sunDisc.position.copy(sun.position); S.g.add(sunDisc);
  const bubbles = new Particles(80, 'bubble', 0.3, 0xffffff); S.g.add(bubbles.group);
  const sc = scroll('剧 本', ['第二幕', '小人鱼 —— 化作泡沫', '剧本批注：', '"这就是真爱的模样"']); sc.scale.setScalar(0.5); sc.position.set(-3.2, 0.3, -1); sc.rotation.y = 0.5; S.g.add(sc);
  const love = textCard('真爱', { font: 'MV Brush', size: 150, color: '#ffe9a8', stroke: '#8a4a10', strokeW: 10 }); love.position.set(2.2, 3.4, -2); S.g.add(love);
  return t => {
    tickWater(water, t);
    const dis = seg(t, 58.14, 59.9); whale.opacity(1 - dis); whale.act('sad', 57.4); whale.bob = dis * 1.5;
    bubbles.each((s, i) => { const u0 = (t - 58.14) * 0.5 - rnd(i) * 0.8; const u = clamp(u0); const on = u0 > 0 && u0 < 1.4; s.position.set(whale.pos.x + (rnd(i + 1) - 0.5) * (0.6 + u * 3), 0.3 + u * 7 + rnd(i + 2), whale.pos.z + (rnd(i + 3) - 0.5)); s.material.opacity = on ? 0.9 * (1 - u * 0.5) : 0; s.scale.setScalar(0.15 + rnd(i + 4) * 0.4); });
    sun.position.y = 2 + seg(t, 57.38, 60.9) * 2.5; sunDisc.position.y = sun.position.y;
    const lv = pop(t, 59.16, 0.4); love.scale.setScalar(Math.max(0.001, lv)); love.lookAt(S.cam.position); love.position.y = 3.4 + seg(t, 59.16, 60.9) * 0.8; love.rotation.z = -0.1;
    const u = eio(seg(t, 57.38, 60.9));
    S.look(lerp(-3, 1.5, u), lerp(1.4, 3.2, u), lerp(5.5, 8, u), 0, lerp(1, 2.4, u), 0, 38);
    S.fx.vignette = 0.35; S.fx.grade = 'saturate(1.1) sepia(.1)';
  };
});

export const SHOTS2 = [forestWalk, wolfBelly, scriptHunter, seaRise, witchDeal, knifeDance, foam];
export { ei, setOp };
