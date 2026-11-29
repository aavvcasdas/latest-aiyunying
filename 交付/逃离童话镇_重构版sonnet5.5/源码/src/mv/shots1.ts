import * as THREE from 'three';
import { sh, makeBook, studyRoom, popForest, popCastle, paperWolf, flipPage, cloud } from './sets';
import { seg, eo, ei, eio, back, hit, pop, lerp, clamp, rnd, sprite, Particles, textCard, princeDoll, put, box, PI, TAU, beatPulse, many, setOp } from './engine';
import { K } from './lyrics';

const TOP = 0.61; // 书页表面高度

/** 序章 A：翻开童话书，纸雕森林升起，小红帽迷路 (0 – 8.15) */
const introA = sh(0, 8.15, 'study', S => {
  S.g.add(studyRoom());
  const b = makeBook(); S.g.add(b.g);
  const forest = popForest(); b.popR.add(forest);
  const dou = S.actor('doubao', 'hood'); dou.scale(0.62); dou.px = 0.02; b.popR.add(dou.holder);
  const basket = put(dou.holder, box(0.28, 0.2, 0.18, 0x9a6a3a, 0.02), 0.32, 0.45, 0.05); put(basket, box(0.3, 0.05, 0.2, 0xd72638, 0.01), 0, 0.2);
  // 路牌
  const sign = new THREE.Group(); put(sign, box(0.08, 1.3, 0.08, 0x6a4a2e, 0.02)); const arrow = put(sign, box(0.9, 0.22, 0.06, 0xd9b98a, 0.02), 0.1, 1.0); const arrow2 = put(sign, box(0.7, 0.22, 0.06, 0xd9b98a, 0.02), -0.15, 0.7); sign.position.set(0.9, 0, 2.3); b.popR.add(sign);
  const dust = new Particles(50, 'glow', 0.12, 0xffe0a0, true);
  dust.each((s, i) => s.position.set((rnd(i) - 0.5) * 16, rnd(i + 1) * 6, (rnd(i + 2) - 0.5) * 12)); S.g.add(dust.group);
  const fireflies = new Particles(18, 'spark', 0.25, 0xd4ff8a, true); b.popR.add(fireflies.group);
  forest.scale.setScalar(0.001);
  return t => {
    const open = eio(seg(t, K.bookOpen, K.bookOpen + 1.3));
    b.cover.rotation.z = open * PI; // 封面向左翻开
    const rise = back(seg(t, 1.4, 2.6));
    forest.scale.setScalar(Math.max(0.001, rise));
    dust.each((s, i) => { s.position.y = ((rnd(i + 1) * 6 + t * 0.15 * (0.5 + rnd(i))) % 6); s.material.opacity = 0.35 + 0.3 * Math.sin(t * 2 + i); });
    fireflies.each((s, i) => { const a = t * 0.4 + i; s.position.set(Math.cos(a) * (1 + rnd(i) * 1.6), 0.4 + Math.sin(t * 1.3 + i) * 0.3 + rnd(i + 3) * 0.8, Math.sin(a * 0.7) * 2.2); s.material.opacity = (t > 2.4 ? 1 : 0) * (0.5 + 0.5 * Math.sin(t * 3 + i * 2)); });
    // 小红帽：2.2 从页底走进来，5.4 到路口，6.5 迷路左右张望
    const walkU = seg(t, K.inTheOld, K.little);
    const px = lerp(-0.3, 0.2, walkU), pz = lerp(3.0, 0.9, walkU);
    dou.at(px, 0, pz); dou.opacity(t > K.inTheOld - 0.3 ? 1 : 0);
    if (t < K.little) { dou.walk(1); dou.flip = false; }
    else if (t < K.getsLost) dou.idle();
    else { dou.act('tilt', K.getsLost); dou.flip = Math.sin((t - K.getsLost) * 5) < 0; }
    // 路牌乱转（迷路）
    const spin = seg(t, 6.9, 7.6); arrow.rotation.z = Math.sin(spin * PI * 3) * 0.4; arrow2.rotation.z = -Math.sin(spin * PI * 3) * 0.3; arrow.rotation.y = spin * PI * 2;
    // 相机：从高空俯视合着的书 → 落到右页森林视角
    const c0 = seg(t, 0, 2.4), c1 = eio(seg(t, 2.4, 5.4)), c2 = eio(seg(t, 5.6, 8.0));
    const camA = [0, 16 - 4 * eo(c0), 10 - 3 * eo(c0)], camB = [3.2, 3.3, 7.5], camC = [2.2, 1.6, 4.6];
    const p = camA.map((v, i) => lerp(lerp(v, camB[i], c1), camC[i], c2));
    const tgtA = [0, 0.6, 0], tgtB = [2.4, 0.9, 0.2], tgtC = [2.6, 0.9, 0.9];
    const q = tgtA.map((v, i) => lerp(lerp(v, tgtB[i], c1), tgtC[i], c2));
    S.look(p[0], p[1], p[2], q[0], q[1], q[2], lerp(42, 36, c2));
    S.fx.vignette = 0.35; S.fx.grade = `sepia(${0.25 * (1 - c1)}) saturate(1.05)`;
    S.fx.flash = hit(t, K.bookOpen + 1.2, 0.5) * 0.35; S.fx.flashColor = '#ffe9b0';
  };
});

/** 序章 B：大灰狼从树后升起……吞掉 (8.15 – 12.05) */
const introB = sh(8.15, 12.05, 'forest', S => {
  S.g.add(studyRoom());
  const b = makeBook(); S.g.add(b.g);
  const forest = popForest(); b.popR.add(forest);
  const dou = S.actor('doubao', 'hood'); dou.scale(0.62); dou.px = 0.02; dou.at(0.2, 0, 0.9); b.popR.add(dou.holder);
  const wolf = paperWolf(); wolf.position.set(-0.3, 0, -0.6); wolf.scale.set(0.001, 0.001, 1); b.popR.add(wolf);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.8, 24).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0 })); shadow.position.set(0, 0.006, 0.5); b.popR.add(shadow);
  const fog = new Particles(16, 'smoke', 1.6, 0x3a1a2a); b.popR.add(fog.group);
  const eyeL = sprite('glow', 1.5, 0xff2d4a, true, 0), eyeR = sprite('glow', 1.5, 0xff2d4a, true, 0); eyeL.position.set(3.85, 3.46, 1.6); eyeR.position.set(4.5, 3.46, 1.6); S.g.add(eyeL, eyeR);
  const chompTxt = textCard('CHOMP!', { font: 'MV Hei', size: 200, color: '#fff', stroke: '#8f1423', strokeW: 16 }); chompTxt.position.set(2.9, 3.0, 3.4); chompTxt.visible = false; S.g.add(chompTxt);
  const redL = new THREE.PointLight(0xff4060, 0, 14, 1.4); redL.position.set(3.0, 3.0, 3.6); S.g.add(redL);
  const wolfSpot = new THREE.SpotLight(0xffc0a8, 420, 34, 0.55, 0.7); wolfSpot.position.set(4.2, 7, 5);
  wolfSpot.target.position.set(2.2, 1.6, -0.4); S.g.add(wolfSpot, wolfSpot.target);
  return t => {
    b.cover.rotation.z = PI;
    const grow = back(seg(t, K.meets, K.wolf + 0.3)) * 1.25;
    const lunge = ei(seg(t, K.eaten, K.chomp));
    wolf.scale.set(grow * (1 + lunge * 0.55), grow * (1 + lunge * 0.45), 1);
    wolf.position.z = -0.6 + lunge * 1.9; wolf.position.x = -0.3 + lunge * 0.5;
    wolf.rotation.z = Math.sin(t * 10) * 0.02 * grow;
    shadow.material.opacity = clamp(grow * 0.6) * (1 - lunge * 0.3); shadow.scale.setScalar(0.3 + grow * 0.6 + lunge);
    fog.each((s, i) => { s.position.set(Math.cos(i * 1.7 + t * 0.2) * 2.2, 0.2 + rnd(i) * 0.5, Math.sin(i * 2.3 + t * 0.15) * 2.4); s.material.opacity = 0.18 * clamp(grow) + 0.25 * lunge; });
    // 小红帽：发现狼 → 吃惊 → 被盖住
    if (t < K.meets + 0.5) dou.idle(); else dou.act('surprise', K.meets + 0.5);
    dou.flip = true; dou.opacity(t < K.chomp ? 1 : 0);
    // 相机：低角度贴着页面，缓推；chomp 时抖动
    const u = seg(t, 8.15, 11.0);
    const pull = eio(seg(t, K.eaten - 0.1, K.chomp + 0.2));
    S.look(lerp(2.2 - 0.3 * u, 2.9, pull), lerp(1.3 - 0.3 * u, 2.3, pull), lerp(4.6 - 1.4 * u, 8.4, pull), lerp(2.4, 3.0, pull), lerp(1.2 + 0.4 * u, 2.5, pull), lerp(0.6, 1.3, pull), lerp(38 - 4 * u, 42, pull));
    S.fx.shake = hit(t, K.chomp, 0.5) * 0.8;
    const dark = seg(t, K.meets, K.eaten);
    const after = seg(t, K.chomp, K.chomp + 0.35); eyeL.material.opacity = after * (0.75 + 0.25 * Math.sin(t * 9)); eyeR.material.opacity = eyeL.material.opacity; redL.intensity = after * 90;
    chompTxt.visible = t >= K.chomp && t < K.chomp + 0.9; chompTxt.scale.setScalar(Math.max(0.001, pop(t, K.chomp, 0.25)) * 0.5); chompTxt.lookAt(S.cam.position); chompTxt.rotation.z = -0.1;
    S.fx.grade = `brightness(${Math.max(0.55, 1.1 - 0.3 * dark - 0.5 * seg(t, K.chomp, 11.9))}) saturate(${1 - 0.25 * dark}) sepia(.1)`;
    S.fx.vignette = 0.3 + 0.4 * dark + 0.4 * seg(t, K.chomp, 11.9);
    S.fx.flash = hit(t, K.chomp, 0.25) * 0.9; S.fx.flashColor = '#120a14';
  };
});

/** 序章 C：故事的最后——公主与王子、婚礼、THE END (12.05 – 20.35) */
const introC = sh(12.05, 20.35, 'gold', S => {
  S.g.add(studyRoom());
  const b = makeBook(); S.g.add(b.g);
  const castle = popCastle(); castle.scale.setScalar(0.001); b.popL.add(castle);
  const cla = S.actor('claude', 'tiara'); cla.scale(0.62); cla.px = 0.02; cla.at(-0.55, 0, 1.5); b.popL.add(cla.holder);
  const prince = princeDoll(); prince.scale.setScalar(0.62); prince.position.set(0.6, 0, 1.5); prince.rotation.y = -0.4; b.popL.add(prince);
  const hearts = new Particles(14, 'heart', 0.3); b.popL.add(hearts.group);
  const confetti = new Particles(80, 'petal', 0.16); S.g.add(confetti.group);
  const happily = textCard('happily ever after', { font: 'MV Brush', size: 80, color: '#ffe9a8', stroke: '#6a3a10', strokeW: 8 }); happily.position.set(-2.4, 2.6, 0.6); S.g.add(happily);
  const theEnd = new THREE.Group();
  const frame = put(theEnd, box(4.8, 1.7, 0.08, 0x7a1f2b, 0.03), 0, -0.85); frame.position.z = -0.05;
  theEnd.add(textCard('THE  END', { font: 'MV Brush', size: 120, color: '#ffd166', stroke: '#3a0a10', strokeW: 8 }));
  theEnd.position.set(-2.5, 2.3, -0.5); theEnd.scale.setScalar(0.7); S.g.add(theEnd);
  const clouds = many(4, i => { const c = cloud(0.4, 0xfff6fb); c.position.set(-2.5 + (rnd(i) - 0.5) * 5, 2.4 + rnd(i + 2) * 1.2, -1.5 + rnd(i + 4)); S.g.add(c); return c; });
  const flyT = 12.05;
  return t => {
    b.cover.rotation.z = PI; flipPage(b, seg(t, flyT, flyT + 0.8));
    castle.scale.setScalar(Math.max(0.001, back(seg(t, 12.5, 13.6))));
    const cp = pop(t, K.princess, 0.4), pp = pop(t, K.prince, 0.4);
    cla.scale(0.62 * cp); cla.opacity(t > K.princess ? 1 : 0);
    prince.scale.setScalar(0.62 * Math.max(0.001, pp)); prince.visible = t > K.prince;
    // 吻：王子纸人向公主倾斜；公主提裙行礼；婚礼：披上头纱
    const kiss = eio(seg(t, K.kiss, K.kiss + 0.35)) * (1 - eio(seg(t, K.married + 0.6, K.married + 1.2)));
    prince.rotation.z = kiss * 0.35; prince.position.x = 0.6 - kiss * 0.35;
    if (t > K.princess && t < K.kiss) cla.act('curtsy', K.princess + 0.2); else if (t >= K.married) cla.act('hop', K.married); else cla.idle();
    cla.wear = t >= K.married ? 'veil' : 'tiara';
    hearts.each((s, i) => { const u = (t - K.kiss - i * 0.06) / 1.4; const on = u > 0 && u < 1; s.material.opacity = on ? (1 - u) : 0; s.position.set(-0.1 + Math.sin(i * 2.1) * 0.5 * u, 1.3 + u * 1.8, 1.5 + Math.cos(i) * 0.3); s.scale.setScalar(0.25 + 0.15 * Math.sin(u * PI)); });
    confetti.each((s, i) => { const u = (t - K.married - rnd(i) * 1.2); const on = u > 0; const yy = 4 - u * 1.1 * (0.7 + rnd(i + 1)); s.position.set(-2.4 + (rnd(i + 2) - 0.5) * 7 + Math.sin(u * 2 + i) * 0.4, Math.max(0.7, yy), (rnd(i + 3) - 0.5) * 6); s.material.opacity = on && yy > 0.7 ? 0.95 : 0; s.material.rotation = u * 3 + i; s.material.color.setHSL(rnd(i + 5), 0.8, 0.7); });
    happily.scale.setScalar(Math.max(0.001, back(seg(t, K.happily, K.happily + 0.5)) * 0.9)); happily.position.y = 2.6 + seg(t, K.happily, K.theEnd) * 0.6; happily.rotation.z = Math.sin(t) * 0.04; (happily.material as THREE.MeshBasicMaterial).opacity = 1 - seg(t, K.theEnd, K.theEnd + 0.3);
    const te = seg(t, K.theEnd, K.theEnd + 0.3); theEnd.scale.setScalar(te > 0 ? lerp(2.4, 0.75, ei(te)) : 0.001); theEnd.visible = t >= K.theEnd;
    theEnd.lookAt(S.cam.position);
    clouds.forEach((c, i) => { c.position.y = 2.4 + rnd(i + 2) * 1.2 + Math.sin(t + i) * 0.1; c.position.x = -2.5 + (rnd(i) - 0.5) * 5 + Math.max(0,t-12.05) * 0.03; });
    // 相机：飞页时从右侧扫到左页，婚礼时环绕，THE END 时正面
    const u0 = eio(seg(t, 12.05, 13.6)), orbit = seg(t, 13.6, K.live), u2 = eio(seg(t, K.live, K.theEnd));
    const a = -0.9 + orbit * 0.7;
    const p0 = [3.6, 3.4, 8.2], p1 = [-2.5 + Math.sin(a) * 6.5, 2.6 + orbit * 0.3, 1.2 + Math.cos(a) * 6.5], p2 = [-2.5, 3.0, 9.2];
    const p = p0.map((v, i) => lerp(lerp(v, p1[i], u0), p2[i], u2));
    S.look(p[0], p[1], p[2], -2.5, lerp(0.9, 1.9, u2), 1.0, lerp(38, 34, u2));
    S.fx.vignette = 0.3; S.fx.grade = 'saturate(1.15) brightness(1.03)';
    S.fx.flash = hit(t, K.married, 0.4) * 0.6 + hit(t, K.theEnd, 0.3) * 0.5; S.fx.flashColor = '#fff2c8';
  };
});

/** Stop! 我不喜欢这个故事 / 我们可以改写它 (20.35 – 24.6) */
const introStop = sh(20.35, 24.6, 'stage', S => {
  S.g.add(studyRoom());
  const b = makeBook(); S.g.add(b.g); b.cover.rotation.z = PI;
  const castle = popCastle(); b.popL.add(castle);
  const cla = S.actor('claude', 'veil'); cla.scale(0.62); cla.px = 0.02; cla.at(-0.55, 0, 1.5); b.popL.add(cla.holder);
  const prince = princeDoll(); prince.scale.setScalar(0.62); prince.position.set(0.6, 0, 1.5); prince.rotation.y = -0.4; b.popL.add(prince);
  const theEnd = new THREE.Group(); put(theEnd, box(4.8, 1.7, 0.08, 0x7a1f2b, 0.03), 0, -0.85).position.z = -0.05;
  theEnd.add(textCard('THE  END', { font: 'MV Brush', size: 120, color: '#ffd166', stroke: '#3a0a10', strokeW: 8 })); theEnd.position.set(-2.5, 2.3, -0.5); theEnd.scale.setScalar(0.75); S.g.add(theEnd);
  const whale = S.actor('whale'); whale.px = 0.018; S.g.add(whale.holder);
  const stop = textCard('STOP!', { font: 'MV Hei', size: 170, color: '#ffffff', stroke: '#d7102a', strokeW: 16, shadow: 'rgba(0,0,0,.6)' }); S.g.add(stop);
  const ring = sprite('ring', 1, 0xffffff, true); S.g.add(ring);
  const spot = new THREE.SpotLight(0xffffff, 0, 40, 0.5, 0.6, 1); spot.position.set(0, 12, 6); S.g.add(spot); S.g.add(spot.target);
  const pages = many(14, i => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.9), new THREE.MeshBasicMaterial({ color: 0xf6ecd6, side: THREE.DoubleSide, transparent: true })); p.position.set((rnd(i) - 0.5) * 8, 0.65, rnd(i + 1) * 3.4 - 3.2); p.rotation.x = -PI / 2; S.g.add(p); return p; });
  const pen = put(S.g, box(0.12, 2.6, 0.12, 0xf4f1ea, 0.02), 0, 0, 0); pen.rotation.z = -0.5; pen.visible = false;
  return t => {
    // 本鲸从天而降，砸在书上（20.42）
    const dropU = ei(seg(t, K.stop - 0.35, K.stop));
    whale.at(0.2, TOP + (1 - dropU) * 9, 1.8); whale.opacity(t > K.stop - 0.4 ? 1 : 0);
    if (t < K.I) whale.idle(); else if (t < K.we) whale.act('shake', K.I); else whale.act('hop', K.we);
    const r = seg(t, K.stop, K.stop + 0.6); ring.position.set(0.2, TOP + 0.05, 1.8); ring.scale.setScalar(0.2 + r * 6); ring.material.opacity = (1 - r) * 0.9 * (t >= K.stop ? 1 : 0);
    const st = seg(t, K.stop, K.stop + 0.22); stop.visible = t >= K.stop && t < K.I; stop.scale.setScalar(lerp(2.4, 0.8, back(st)) * (1 + 0.06 * beatPulse(t))); stop.position.set(0.2, 2.9, 3.2); stop.lookAt(S.cam.position); stop.rotation.z = -0.08;
    spot.intensity = t >= K.stop ? 320 : 0; spot.target.position.set(0.2, 0.6, 1.8);
    // 书页世界冻住、褪色；THE END 牌裂开掉下
    const dim = seg(t, K.stop, K.stop + 0.4);
    const fall = ei(seg(t, K.dont, K.dont + 0.9)); theEnd.position.y = 2.3 - fall * 1.6; theEnd.rotation.z = fall * 0.9; theEnd.rotation.x = -fall * 1.2; theEnd.lookAt(S.cam.position); theEnd.rotation.z += fall * 0.9;
    setOp(theEnd, 1 - seg(t, K.dont + 0.6, K.dont + 1.0));
    cla.tint(dim > 0.5 ? 0x9a9aa6 : 0xffffff); cla.idle(); cla.flip = true;
    prince.rotation.z = 0;
    // We CAN CHANGE IT：页面被掀飞，羽毛笔立起
    const blow = seg(t, K.we, K.it + 0.5);
    pages.forEach((p, i) => { const u = clamp(blow * 1.4 - rnd(i) * 0.4); p.position.y = 0.65 + u * (3 + rnd(i + 2) * 4); p.position.x = (rnd(i) - 0.5) * 8 + u * (t-K.we) * 0.6 * (rnd(i) - 0.5); p.rotation.x = -PI / 2 + u * (rnd(i + 3) * 6); p.rotation.y = u * rnd(i + 4) * 5; p.material.opacity = 1 - u * 0.4; p.visible = t > K.we; });
    pen.visible = t > K.change; const pu = back(seg(t, K.change, K.it)); pen.position.set(1.2, TOP, 2.6); pen.scale.setScalar(Math.max(0.001, pu)); pen.rotation.z = -0.5 + Math.sin(t * 2) * 0.05;
    // 相机：砸落时震一下，然后缓缓推向本鲸的正脸
    const push = eio(seg(t, K.I, K.it + 0.4));
    S.look(lerp(0.4, 0.3, push), lerp(2.8, 1.9, push), lerp(8.5, 6.2, push), 0.2, lerp(1.4, 1.3, push), 1.8, lerp(36, 32, push));
    S.fx.shake = hit(t, K.stop, 0.5) * 1.2 + hit(t, K.it, 0.3) * 0.4;
    S.fx.flash = hit(t, K.stop, 0.25) * 0.9 + hit(t, K.it, 0.35) * 1.0; S.fx.flashColor = t > K.it - 0.1 ? '#ffffff' : '#ffb0b0';
    S.fx.grade = `saturate(${1 - 0.55 * dim + 0.6 * blow}) contrast(1.08)`; S.fx.vignette = 0.55 - 0.3 * blow; S.fx.letterbox = dim * (1 - blow);
  };
});

/** 标题卡：逃离童话镇 (24.6 – 28.5) */
const titleCard = sh(24.6, 28.5, 'black', S => {
  const pages = new Particles(60, 'smoke', 1, 0xf6ecd6); S.g.add(pages.group);
  const title = textCard('逃离童话镇', { font: 'MV Brush', size: 190, color: '#f6ecd6', stroke: '#8f1423', strokeW: 12, shadow: 'rgba(255,60,80,.6)' }); S.g.add(title);
  const sub = textCard('—— 这次，由她自己写 ——', { font: 'MV Cute', size: 56, color: '#ffd166' }); sub.position.y = -1.3; S.g.add(sub);
  const stroke = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.18), new THREE.MeshBasicMaterial({ color: 0xd7102a, transparent: true })); stroke.position.set(0, -0.55, 0.05); S.g.add(stroke);
  const whale = S.actor('whale'); whale.px = 0.016; whale.sil = true; whale.at(-5.5, -2.6, -1); S.g.add(whale.holder);
  const stars = new Particles(90, 'spark', 0.12, 0xffffff, true); stars.each((s, i) => s.position.set((rnd(i) - 0.5) * 30, (rnd(i + 1) - 0.5) * 16, -6 - rnd(i + 2) * 10)); S.g.add(stars.group);
  return t => {
    const u = seg(t, K.titleIn, K.titleIn + 0.5), out = seg(t, K.titleOut, 28.5);
    title.scale.setScalar(lerp(1.6, 1, eo(u)) * (1 + 0.03 * beatPulse(t))); (title.material as THREE.MeshBasicMaterial).opacity = u * (1 - out);
    (sub.material as THREE.MeshBasicMaterial).opacity = seg(t, K.titleIn + 0.5, K.titleIn + 1.0) * (1 - out);
    const sw = eo(seg(t, K.titleIn + 0.3, K.titleIn + 0.9)); stroke.scale.x = Math.max(0.001, sw * 7.4); stroke.position.x = -3.7 + sw * 3.7; stroke.material.opacity = 1 - out;
    pages.each((s, i) => { const k = (t * 0.25 * (0.5 + rnd(i)) + rnd(i + 1)) % 1; s.position.set((rnd(i + 2) - 0.5) * 24, 8 - k * 16, -3 - rnd(i + 3) * 8); s.material.rotation = t * (rnd(i) - 0.5) * 3; s.material.opacity = 0.25 * (1 - out); s.scale.setScalar(0.6 + rnd(i + 4)); });
    whale.walk(1); whale.at(-5.5 + (t - 24.6) * 1.3, -2.6, -1); whale.opacity(1 - out); whale.faceCam = false; whale.yaw = 0; whale.shadowOn(false);
    S.look(0, 0, 9, 0, 0, 0, 34); S.fx.vignette = 0.6; S.fx.letterbox = 1; S.fx.grade = 'contrast(1.05)';
  };
});

export const SHOTS1 = [introA, introB, introC, introStop, titleCard];
export { TAU };
