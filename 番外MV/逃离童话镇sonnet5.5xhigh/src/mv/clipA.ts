/**
 * 片段一《小红帽迷失》—— 12 个分镜，逐词卡点（词的起唱时间全部来自 lyrics.ts 的实测表）。
 * 空间规矩（防穿模）：背景 z ≤ −1.5；角色站在 z ≈ 0（引擎再把卡片朝镜头挪 0.3）；
 * 角色身前的道具 z ≥ 角色 z + 0.5；任何 3D 物体都不会横穿角色所在平面。
 */
import * as THREE from 'three';
import {
  FONT, PI, TAU, back, ball, box, cam, cone, cyl, disc, eio, eo, hit, lerp, many, mesh, pop, put, rnd, seg, setOp, shot,
  slam, sprite3D, toon, txt, useClip,
} from './engine';
import {
  PAL, bar3D, blade3D, bubble3D, dragon3D, hunter3D, key3D, lips3D, musicStage3D, padlock3D, prince3D, scriptSlab3D, shards3D,
  spindle3D, spotCone, tag3D, tower3D,
} from './props';
import { backdropHills, book, clock as clockProp, hourglass, house, mushroom, pine, rock, straightRiver, tree } from './sets3d';
import { W_A } from './lyrics';
import { appear, cake3D, ripple, shk, sqz, wolfPro } from './kit2';

const W = W_A;
const bigWord = (s: string, h: number, color: string, stroke = '#10040a') => txt(s, h, { font: FONT.brush, color, rough: true, stroke, sw: 0.05, top: true });

export function regA() {
  useClip('a');

  /* ───────── 1 · 小红帽 迷失 在 森林 提着 糕点篮 ───────── */
  shot('a1', 0, 3.95, 'forest', k => {
    const [wHood, wLost, wAt, wForest, wHold, wBasket] = W[0];
    k.add(disc(220, 0x2f6b4f));
    k.add(box(70, 0.015, 2.2, 0xf6e2b3, 0), 0, 0.005, 0);
    k.add(straightRiver(80, 3.6, 1, -4.6, 0.04).mesh);
    const back0: THREE.Object3D[] = [];
    for (let i = 0; i < 36; i++) {
      const tr = i % 3 ? pine(2.8 + rnd(i) * 2.6, i % 2 ? 0x1f6b55 : 0x17805f) : tree(2.3 + rnd(i) * 1.3, 0x3aa86a, i);
      k.add(tr, -22 + i * 1.25 + rnd(i * 3) * 0.6, 0, -7.6 - (i % 3) * 1.7 - rnd(i * 7) * 2); back0.push(tr);
    }
    const mid = many(9, i => { const tr = pine(2.3 + rnd(i + 40) * 1.5, 0x1a7a55); k.add(tr, -9.5 + i * 2.35, 0, -2.6 - rnd(i) * 0.5); return tr; });
    const edge = [-6.6, -5.4, 5.4, 6.8].map((x, i) => { const tr = pine(2.0 + rnd(i) * 0.8, 0x124739); k.add(tr, x, 0, 2.8); return tr; });
    many(6, i => k.add(mushroom(0.4 + rnd(i) * 0.3, 0xe63946), -7 + i * 2.7, 0, -1.4 - rnd(i) * 0.4));
    // 路牌（x=2.4, z=-1.0）：迷失时三块牌子乱转
    const sign = new THREE.Group(); k.add(sign, 2.4, 0, -1.0);
    put(sign, cyl(0.06, 0.08, 1.9, 0x6b4630, 6), 0, 0, 0);
    const bd = [0xf6e2b3, 0xffd166, 0xffb3c8].map((c, i) => put(sign, box(1.15, 0.22, 0.07, c, 0.025), 0, 1.72 - i * 0.36, 0));
    // 地图红点针：「在」——你在这里
    const pin = new THREE.Group(); k.add(pin, -1.7, 0, 0.9);
    put(pin, cone(0.14, 0.5, 0xe63946, 8), 0, 0, 0).rotation.x = PI; pin.children[0].position.y = 0.5;
    put(pin, ball(0.22, 0xe63946, true), 0, 0.72, 0);
    const spot = k.add(spotCone(0.2, 1.9, 8, 0xff6a6a, 0.14), 0, 0, -0.2);
    const ring = sprite3D('ring', 1, 0xff5a5a, true, 0); k.add(ring, 0, 0.25, 0.9);
    const db = k.actor('doubao').wear('hood');
    const basket = k.thing('prop_basket');
    const cakes = [0xff9ad0, 0xffffff, 0xffd166].map(c => k.add(cake3D(c)));
    const big = bigWord('森林', 1.2, '#e9ffd8', '#0d2a1d'); k.add(big, -0.7, 2.8, 0.9); /*F*/
    const lost = bigWord('迷失', 1.0, '#fff3c4', '#2a1204'); k.add(lost, 1.9, 2.6, 0.9); /*F*/

    return ({ t, T, bt, hud }) => {
      const forest = seg(t, wForest, wForest + 0.55);
      const x = lerp(-1.1, 0.7, seg(t, wLost, 3.95));
      // 小红帽：起唱瞬间蹦出来
      if (t < wHood) db.hide(); else db.size(Math.max(0.001, back(seg(t, wHood, wHood + 0.28))));
      if (t < wLost) db.set('doubao_cage_0').at(x, 0, 0.1);
      else if (t < wAt) db.act('tilt', T, wLost).at(x, 0, 0.1).emote('fx_question', T);
      else if (t < wHold) db.act('surprise', T, wAt).at(x, 0, 0.1).emote('fx_dizzy', T);
      else db.walkBy((x + 4) * 1.2).at(x, 0, 0.1);
      spot.position.set(x, 0, 0.1); spot.visible = t >= wHood && t < wLost + 0.1; (spot.material as THREE.Material).opacity = 0.16 * (1 - seg(t, wLost - 0.1, wLost + 0.1));
      ripple(ring, t, wHood, 3.4, 0.6); ring.position.set(x, 0.12, 0.9);
      // 迷失：路牌疯转 + 字
      bd.forEach((b, i) => { b.rotation.y = t > wLost ? (t - wLost) * (9 + i * 5) * (i % 2 ? -1 : 1) : 0.25 - i * 0.2; });
      slam(lost, t, wLost, 1, 0.16, 2.2); lost.visible = t >= wLost && t < wAt + 0.15;
      // 在：红点针落在脚边
      pin.visible = t >= wAt; const pk = seg(t, wAt, wAt + 0.3);
      pin.position.set(x - 1.2, Math.max(0, (1 - eo(pk)) * 4.5) + Math.abs(Math.sin(pk * PI * 2.5)) * 0.18 * (1 - pk), 0.9);
      // 森林：树木拔地而起，镜头拉开
      mid.forEach((tr, i) => { tr.visible = t >= wForest + i * 0.03; tr.scale.y = Math.max(0.01, back(seg(t, wForest + i * 0.03, wForest + 0.35 + i * 0.03))); });
      back0.forEach((tr, i) => { tr.scale.y = i % 4 === 0 ? 1 : Math.max(0.01, back(seg(t, wForest, wForest + 0.5 + (i % 5) * 0.05))); });
      edge.forEach(tr => { tr.visible = t >= wForest + 0.1; tr.scale.y = Math.max(0.01, back(seg(t, wForest + 0.1, wForest + 0.5))); });
      slam(big, t, wForest, 1, 0.16, 2.3); big.visible = t >= wForest && t < wHold + 0.1;
      // 提着 / 糕点篮
      const hold = back(seg(t, wHold, wHold + 0.22));
      basket.holder.visible = t >= wHold; basket.at(x + 0.42, 0.3 + (1 - hold) * 0.9 + Math.abs(Math.sin(T * 6)) * 0.05, 0.7).size(0.001 + hold);
      [wBasket, wBasket + 0.24, wBasket + 0.5].forEach((tt, i) => {
        const c = cakes[i]; c.visible = t > tt; const kk = back(seg(t, tt, tt + 0.22));
        c.position.set(x + 0.32 + i * 0.1, 0.62 + kk * 0.22 + hit(t, tt, 0.3) * 0.14, 0.9); c.rotation.z = (i - 1) * 0.25; c.scale.setScalar(Math.max(0.001, kk));
      });
      hud.shake = shk(t, [wHood, wLost, wForest], 0.12) + shk(t, [wBasket], 0.06);
      const pull = eio(forest);
      return cam([lerp(x + 0.8, 0, pull), lerp(1.8, 2.9, pull), lerp(5.8, 9.4, pull)], [lerp(x + 0.3, 0, pull), lerp(1.45, 1.6, pull), 0], 35,
        t > wLost && t < wForest ? Math.sin((t - wLost) * 9) * 0.05 * (1 - seg(t, wAt, wForest)) : 0);
    };
  });

  /* ───────── 2 · 外婆的 叮咛 是 你要 乖巧 与 和善 ───────── */
  shot('a2', 3.95, 8.2, 'day', k => {
    const [wGran, wBell, wIs, wYou, wGood, wAnd, wKind] = W[1];
    k.add(disc(240, 0x7fcf66)); backdropHills(k, 0x79b98a, 0x6aa9c9);
    k.add(house(3.2, 2.3, 2.6, 0xf6e6c4, 0xb5473c, true), 4.0, 0, -2.6, -0.3);
    const glow = k.add(sprite3D('glow', 3.6, 0xffe2a0, true, 0), 3.5, 1.2, -1.2);
    many(14, i => k.add(i % 2 ? tree(3.0 + rnd(i), 0x4fb85a, i) : pine(3.5 + rnd(i) * 2, 0x2f7a55), -14 + i * 2.1, 0, -6 - rnd(i * 3) * 5));
    many(12, i => { const fx = -7 + i * 1.2; if (Math.abs(fx + 1.1) > 1.4) k.add(flowerAt(i), fx, 0, 1.6 + rnd(i) * 0.9); });
    const gran = k.actor('kimi').wear('tiara');
    const db = k.actor('doubao').wear('hood');
    const wh = k.actor('whale');
    const bub = bubble3D('出门在外，要听话', 0.28); k.add(bub);
    const ringA = sprite3D('ring', 1, 0xffe08a, true, 0), ringB = sprite3D('ring', 1, 0xffe08a, true, 0); k.add(ringA, 2.1, 2.3, 0.6); k.add(ringB, 2.1, 2.3, 0.6);
    const arrow = new THREE.Group(); k.add(arrow, 0, 2.7, 0.9); put(arrow, cone(0.2, 0.5, PAL.mag, 6), 0, 0, 0).rotation.z = PI;
    const spot = k.add(spotCone(0.25, 1.7, 8, 0xfff0b0, 0.17), -1.2, 0, 0.1);
    const halo = mesh(new THREE.TorusGeometry(0.38, 0.045, 8, 28), toon(0xffd84a), 0.02); k.add(halo);
    const tg1 = k.add(tag3D('乖巧')), tg2 = k.add(tag3D('和善'));
    const st1 = k.add(cyl(0.02, 0.02, 4, 0xffffff, 5, 0)), st2 = k.add(cyl(0.02, 0.02, 4, 0xffffff, 5, 0));
    const tie = k.add(bar3D(-2.2, 0, -0.5, 0, 0.06, PAL.mag));

    return ({ t, T, bt, hud }) => {
      const tug = eo(seg(t, wKind + 0.5, wKind + 0.9));
      if (t < wGran - 0.05) gran.hide(); else gran.size(Math.max(0.001, back(seg(t, wGran, wGran + 0.3)))).act(t < wGood ? (t < wIs ? 'idle' : 'nod') : 'think', T, wGood).at(2.2, 0, 0).flip().sq(sqz(bt, 0.03));
      db.size(1).act(t < wKind ? (t < wYou ? 'idle' : 'surprise') : 'bow', T, t < wKind ? wYou : wKind).at(-1.25, 0, 0.1).lift(tug * 0.18);
      wh.act('shake', T).at(-4.2, 0, -1.2).emote('fx_gloom', T);
      glow.visible = t >= wGran; setOp(glow, Math.min(1, seg(t, wGran, wGran + 0.3)) * 0.6);
      // 叮咛：气泡 + 两圈铃声涟漪
      bub.visible = t >= wBell && t < wGood + 0.2; bub.position.set(1.25, 3.3, 0.5); bub.scale.setScalar(Math.max(0.01, pop(t, wBell) * (1 - seg(t, wGood - 0.1, wGood + 0.2))));
      ripple(ringA, t, wBell, 3.4, 0.8); ripple(ringB, t, wBell + 0.18, 3.4, 0.8);
      // 是 → 你要：小箭头指向小红帽，聚光灯落下
      arrow.visible = t >= wYou - 0.1 && t < wGood + 0.2; arrow.position.set(-1.2, 3.0 + Math.sin(T * 9) * 0.12, 0.9);
      spot.visible = t >= wYou; (spot.material as THREE.Material).opacity = 0.17 * seg(t, wYou, wYou + 0.2);
      // 乖巧：吊牌砸在头顶，光环
      const P = [[-2.3, 1.55, wGood, -0.14], [-0.2, 1.35, wKind, 0.12]];
      [tg1, tg2].forEach((tg, i) => {
        const p = P[i], on = t >= p[2]; tg.visible = on;
        const s = on ? Math.max(0.001, (1 + 0.05 * Math.sin(seg(t, p[2], p[2] + 0.2) * PI)) * (1 + (1 - eo(seg(t, p[2], p[2] + 0.15))) * 1.6)) * 0.72 : 0.001; tg.scale.setScalar(s);
        tg.position.set(p[0], p[1] + tug * 0.18 + Math.sin(T * 3 + i) * 0.02, 0.9); tg.rotation.z = p[3];
        const st = i ? st2 : st1; st.visible = on; st.position.set(p[0], p[1] + 2.4 + tug * 0.18, 0.88);
      });
      halo.visible = t >= wGood; halo.rotation.x = PI / 2 - 0.4; halo.position.set(-1.25, db.height + 0.15 + Math.sin(T * 4) * 0.05, 0.1);
      // 与：丝带把两块牌子系在一起
      tie.visible = t >= wAnd; const tk = eo(seg(t, wAnd, wAnd + 0.3)); tie.scale.set(Math.max(0.001, tk), 1, 1); tie.position.set(-1.25, 1.15, 0.92);
      hud.shake = shk(t, [wGood, wKind, wBell], 0.2, 0.22);
      const z = eio(seg(t, wBell, wGood));
      return cam([lerp(0.4, -0.5, z), lerp(1.7, 1.55, z), lerp(8.0, 5.8, z) - seg(t, wGood, 8.2) * 0.3], [lerp(0.5, -0.4, z), lerp(1.4, 1.35, z), 0], 36);
    };
  });

  /* ───────── 3a · 狼的 肚腹里：狼先完整、清楚地亮相，再张嘴吞下小红帽 ───────── */
  shot('a3a', 8.2, 9.95, 'night', k => {
    const [wWolf, wBelly] = W[2];
    k.add(disc(200, 0x232a62));
    k.add(sprite3D('glow', 17, 0xb6c4ff, true, 0.5), 0.8, 3.4, -7);             // 月晕：给狼一圈背光，轮廓永远压得住深色背景
    k.add(new THREE.Mesh(new THREE.CircleGeometry(2.6, 28), new THREE.MeshBasicMaterial({ color: 0xf2f4ff })), 3.6, 6.4, -9);
    many(18, i => k.add(pine(3 + rnd(i) * 3.4, 0x14204a), -20 + i * 2.4, 0, -9.5 - rnd(i) * 2.2));
    const wf = wolfPro(); wf.scale.setScalar(1.05); k.add(wf, 0.6, 0, -0.8);
    const db = k.actor('doubao').wear('hood');
    const word = bigWord('狼', 1.9, '#f4f6ff', '#c8102e'); k.add(word, -3.9, 3.4, 0.9); /*F*/
    const sh = k.add(sprite3D('ring', 1, 0xffb02e, true, 0), 0.2, 2.9, 0.4);

    return ({ t, T, bt, hud }) => {
      const reveal = back(seg(t, wWolf, wWolf + 0.32)), open = eo(seg(t, wBelly - 0.1, wBelly + 0.25)), gulp = seg(t, wBelly + 0.05, wBelly + 0.5);
      wf.visible = t >= wWolf; wf.scale.setScalar(Math.max(0.001, 1.05 * reveal));
      wf.position.set(0.6, hit(t, wWolf, 0.3) * 0.12, -0.8);
      wf.userData.jaw.rotation.z = -0.1 - open * 0.75 - Math.sin(T * 5) * 0.03 + hit(t, wBelly + 0.5, 0.2) * 0.5;
      wf.userData.head.rotation.z = -0.1 * open + Math.sin(T * 2) * 0.02;
      wf.userData.tail.rotation.z = -0.95 + Math.sin(T * 5) * 0.12;
      wf.userData.glows.forEach((g: THREE.Sprite) => { (g.material as THREE.SpriteMaterial).opacity = 0.55 + 0.45 * Math.sin(T * 6) * 0.5 + hit(t, wWolf, 0.4) * 0.5; });
      // 小红帽被吸向狼嘴：弧线上升、缩小、旋转
      const mouth = [-1.4, 1.95];
      const sx = lerp(-3.6, mouth[0] - 0.4, eo(gulp)), sy = lerp(0, mouth[1], eo(gulp)) + Math.sin(gulp * PI) * 0.9;
      if (t >= wBelly + 0.5) db.hide(); else db.act(t < wBelly ? 'surprise' : 'spin', T, wBelly).at(sx + Math.sin(T * 40) * 0.01 * (1 - gulp), sy, 0.5).size(1 - gulp * 0.8).emote(t < wBelly ? 'fx_exclaim' : null, T);
      slam(word, t, wWolf, 1, 0.16, 2.4);
      ripple(sh, t, wBelly + 0.5, 4.4, 0.6);
      hud.shake = shk(t, [wWolf], 0.3, 0.3) + shk(t, [wBelly + 0.5], 0.3, 0.2); hud.flash = hit(t, wBelly + 0.5, 0.12) * 0.55;
      const push = eio(seg(t, wBelly - 0.15, wBelly + 0.55));
      return cam([lerp(0.2, -0.8, push), lerp(2.3, 2.2, push), lerp(9.6, 6.2, push)], [lerp(0.2, -0.9, push), lerp(1.6, 1.9, push), 0], 38);
    };
  });

  /* ───────── 3b · 哦 一片 黑暗：狼身侧开一扇「肚腹窗」，灯一格格熄灭，狼的眼睛一直亮着 ───────── */
  shot('a3b', 9.95, 11.85, 'night', k => {
    const [wOh, wPiece, wDark] = [W[2][2], W[2][3], W[2][4]];
    k.add(disc(200, 0x232a62));
    k.add(sprite3D('glow', 17, 0xb6c4ff, true, 0.5), 0.2, 3.6, -7);
    k.add(new THREE.Mesh(new THREE.CircleGeometry(2.6, 28), new THREE.MeshBasicMaterial({ color: 0xf2f4ff })), -3.4, 6.4, -9);
    many(18, i => k.add(pine(3 + rnd(i) * 3.4, 0x14204a), -20 + i * 2.4, 0, -9.5 - rnd(i) * 2.2));
    const wf = wolfPro(); wf.scale.setScalar(1.15); k.add(wf, -0.9, 0, -1.0);
    // 肚腹窗（狼的局部坐标，身体前表面 z≈0.95，窗贴在 0.97）
    const win = new THREE.Group(); put(wf, win, 0.62, 1.05, 0.97);
    const wMat = new THREE.MeshBasicMaterial({ color: 0xff8da0 });
    win.add(new THREE.Mesh(new THREE.CircleGeometry(0.78, 36), wMat));
    const rim = mesh(new THREE.TorusGeometry(0.78, 0.07, 8, 36), toon(0x7a1426), 0.02); rim.position.z = 0.02; win.add(rim);
    const ribs = many(4, i => { const r = mesh(new THREE.TorusGeometry(0.62 - i * 0.04, 0.035, 6, 20, PI), toon(0x9a2238), 0.0); r.position.set(0, -0.25 + i * 0.2, 0.03); r.scale.set(1, 0.4, 1); win.add(r); return r; });
    const lamp = sprite3D('glow', 1.5, 0xffc060, true, 0.8); lamp.position.set(-0.35, 0.3, 0.2); win.add(lamp);
    const db = k.actor('doubao').wear('hood');
    const word = bigWord('黑暗', 1.2, '#ff4d63', '#12020a'); k.add(word, 2.6, 2.4, 1.0); /*F*/

    return ({ t, T, bt, hud }) => {
      const open = back(seg(t, wOh - 0.05, wOh + 0.3)), s1 = seg(t, wPiece, wPiece + 0.18), s2 = seg(t, wDark, wDark + 0.25);
      const lightK = (1 - 0.55 * s1) * (1 - 0.9 * s2);
      win.visible = t >= wOh - 0.05; win.scale.setScalar(Math.max(0.001, open));
      wMat.color.setRGB(1.0 * lightK + 0.06, 0.55 * lightK + 0.02, 0.63 * lightK + 0.04);
      ribs.forEach((r, i) => { r.scale.set(1 + Math.sin(T * 3 + i) * 0.03, 0.4, 1); });
      setOp(lamp, lightK * (0.7 + 0.2 * Math.sin(T * 20))); lamp.visible = lightK > 0.05;
      wf.userData.jaw.rotation.z = -0.1 + Math.sin(T * 3) * 0.04;
      wf.userData.tail.rotation.z = -0.95 + Math.sin(T * 2.5) * 0.08;
      wf.userData.glows.forEach((g: THREE.Sprite) => { (g.material as THREE.SpriteMaterial).opacity = 0.7 + 0.3 * s2; g.scale.setScalar(1.1 + 0.9 * s2 + hit(t, wDark, 0.5) * 0.6); });
      // 小红帽缩在窗里：窗中心世界坐标 = 狼位置 + 1.9·局部
      const cx = -0.9 + 0.62 * 1.15, cy = 1.05 * 1.15, cz = -1.0 + 0.97 * 1.15;
      db.act(t < wPiece ? 'bow' : 'sway', T, wOh).at(cx, cy - 0.45, cz + 0.6).size(0.46).sil(s2 * 0.95, 0x120508).emote(t < wDark ? 'fx_gloom' : null, T);
      slam(word, t, wDark, 1, 0.3, 1.5);
      hud.flash = hit(t, wOh, 0.1) * 0.25; hud.shake = shk(t, [wOh, wPiece, wDark], 0.14, 0.2);
      return cam([lerp(-0.2, 0.1, seg(t, 9.95, 11.85)), 2.1, lerp(8.6, 6.4, eio(seg(t, wOh, 11.85)))], [lerp(-0.2, -0.1, seg(t, 9.95, 11.85)), 1.5, 0], 37);
    };
  });

  /* ───────── 4 · 多么 夸张：八音盒小舞台，「夸张」像气球一样吹胀再啵地炸开 ───────── */
  shot('a4', 11.85, 12.95, 'stage', k => {
    const [wHow, wBig] = W[3]; const popT = wBig + 0.26;
    k.add(disc(90, 0x2a1426));
    const stg = k.add(musicStage3D(), 0, 0, 0);
    for (const s of [-1, 1]) k.add(box(3.6, 9, 0.6, 0x9c2a3a), s * 7.4, 0, -3.2);
    k.add(box(22, 9, 0.4, 0x3a0e24), 0, 0, -5.0);
    k.add(spotCone(0.3, 3.0, 9, 0xfff0d0, 0.15), 0, 0.8, -0.5);
    const wh = k.actor('whale', 1.15), db = k.actor('doubao').wear('hood');
    const basket = k.thing('prop_basket', 1.3);
    const small = txt('多么', 0.55, { font: FONT.hei, color: '#fff', sp: 0.25, top: true }); k.add(small, -2.1, 4.2, 1.0);
    const bg = [...'夸张'].map((ch, i) => { const m = txt(ch, 1.4, { font: FONT.hei, color: '#ffd166', stroke: '#0b0a0c', sw: 0.05, px: 200, top: true }); k.add(m, -0.85 + i * 1.7, 3.3, 1.2); return m; });
    const bits = shards3D(14, [0xffd166, 0xffffff, 0xff7cc4], 0.16); bits.forEach(m => k.add(m));
    return ({ t, T, hud }) => {
      stg.userData.top.rotation.y = T * 0.8;
      wh.set('whale_big_point').at(-1.9, 0.8, 0.1).emote('fx_sweat', T);
      db.act('tilt', T, 11.85).at(1.4, 0.8, 0.1).flip();
      basket.at(2.05, 1.0, 0.75);
      slam(small, t, wHow, 1, 0.12, 1.8);
      bg.forEach((m, i) => {
        const t0 = wBig + i * 0.06; m.visible = t >= t0;
        const inf = seg(t, t0, popT), after = t >= popT;
        const sc = after ? 1 + hit(t, popT, 0.35) * 0.35 * Math.sin((t - popT) * 60) : 0.2 + inf * 1.55 + Math.sin(T * 40) * 0.04 * inf;
        m.scale.set(sc * (after ? 1 : 1 + inf * 0.12), sc, 1); (m.material as THREE.Material).opacity = 1;
      });
      bits.forEach((m, i) => {
        const kk = seg(t, popT, popT + 0.6), ang = rnd(i * 3) * TAU; m.visible = kk > 0 && kk < 1;
        m.position.set(Math.cos(ang) * kk * 3.2, 3.4 + Math.sin(ang) * kk * 2.2 - kk * kk, 1.6); m.rotation.set(kk * 9, kk * 7, i);
      });
      hud.shake = shk(t, [wBig], 0.25, 0.2) + shk(t, [popT], 0.4, 0.25); hud.flash = hit(t, popT, 0.1) * 0.4;
      return cam([0, 2.6, 9.0], [0, 2.2, 0], 36);
    };
  });

  /* ───────── 5 · 剧本说 要等待 猎人来 剖开 这 磨难 ───────── */
  shot('a5', 12.95, 16.3, 'crimson', k => {
    const [wScript, wWait, wHunter, wCut, wThis, wTrial] = W[4];
    k.add(disc(120, 0x3a0c18));
    k.add(new THREE.Mesh(new THREE.PlaneGeometry(9, 12), new THREE.MeshBasicMaterial({ color: 0xffe9f4 })), 2.8, 3.0, -5.2);   // 肚外的天光
    const hu = hunter3D(0x16090a); k.add(hu, 2.8, 0, -4.2);
    const dL = k.add(box(7, 10, 0.5, 0x4a0f1c), -0.8, 0, -3.4), dR = k.add(box(7, 10, 0.5, 0x4a0f1c), 6.4, 0, -3.4);
    many(5, i => { const m = mesh(new THREE.TorusGeometry(3.4 + i * 0.1, 0.16, 6, 22, PI), toon(0x6a1424), 0.04); k.add(m, -0.6, 0.1, -1.9 - i * 1.0); m.visible = true; });
    const hg = hourglass(1.05, 0xf2c14e, 0x8a5a3c); k.add(hg.g, 0.05, 0.02, 0.55);
    const wh = k.actor('whale'), db = k.actor('doubao').wear('hood'), zai = k.actor('zai');
    const slab = scriptSlab3D('剧 本', ['第一幕 · 森林', '小红帽：迷路。', '大灰狼：吞下她。', '小红帽：等待。', '猎人：剖开，救出。'], 3); slab.scale.setScalar(0.62); k.add(slab);
    const wait = txt('等 待', 0.7, { font: FONT.hei, color: '#fff', top: true }); k.add(wait, 0, 4.5, 1.0);
    const big = bigWord('磨难', 1.16, '#ff3040', '#100204'); k.add(big, 2.8, 3.2, 1.0);
    const slash = k.add(box(9, 0.14, 0.05, 0xffffff, 0)); slash.rotation.z = -0.6;
    const slit = k.add(box(0.35, 10, 0.1, 0xfff0f6, 0), 2.8, 0, -3.1);

    return ({ t, T, hud }) => {
      const gap = eo(seg(t, wHunter, wHunter + 0.25)) * 0.28, open = eo(seg(t, wCut, wCut + 0.45));
      dL.position.x = -0.8 - gap * 1.0 - open * 4.6; dR.position.x = 6.4 + gap * 1.0 + open * 4.6;
      slit.visible = t >= wHunter && open < 0.5; slit.scale.x = 0.2 + gap * 3;
      hu.visible = t >= wHunter; hu.position.y = lerp(-3.2, 0, back(seg(t, wHunter, wHunter + 0.4)));
      hu.position.z = lerp(-4.2, -2.6, seg(t, wThis, wThis + 0.4));
      slab.position.set(-3.5, 2.7 + Math.sin(T * 2) * 0.05, 0.9); slab.rotation.set(0, 0.2, 0.05);
      slam(slab, t, wScript, 0.62, 0.18, 2.1);
      wh.act('point', T).at(-1.5, 0, 0.1).emote('fx_anger', T);
      db.act(t < wCut ? 'idle' : t < wTrial ? 'surprise' : 'tilt', T, wCut).at(1.2, 0, 0.1).sil(0.35 * (1 - open));
      zai.hide(); if (t >= wCut) zai.act('alert', T, wCut).at(3.6, 0, -1.2).alpha(open);
      hg.g.visible = t >= wWait - 0.1; hg.g.scale.setScalar(Math.max(0.001, back(seg(t, wWait - 0.1, wWait + 0.2))));
      if (t < wWait + 0.9) hg.set(seg(t, wWait, wWait + 0.9) * 0.8, T, true);
      else if (t < wWait + 1.4) hg.flip(seg(t, wWait + 0.9, wWait + 1.4), 0.8, T);
      else hg.set(0.2 + seg(t, wWait + 1.4, 16.3) * 0.6, T, true);
      slam(wait, t, wWait, 1, 0.14, 2); wait.visible = t >= wWait && t < wHunter;
      slam(big, t, wTrial, 1, 0.16, 2.5); big.rotation.z = -0.08;
      const sl = seg(t, wCut, wCut + 0.16); slash.visible = t >= wCut && sl < 1; slash.position.set(2.8, 3.0, 0.9); slash.scale.set(lerp(0.1, 1, sl), 1, 1);
      hud.flash = hit(t, wCut, 0.2) * 0.7; hud.shake = shk(t, [wCut], 0.35, 0.3) + shk(t, [wTrial, wThis], 0.28, 0.25);
      return cam([lerp(0, 0.6, seg(t, 12.95, 16.3)), 1.9, lerp(8.3, 7.2, seg(t, 12.95, 16.3))], [0.3, 1.9, 0], 36);
    };
  });

  /* ───────── 6 · 高塔 是 棺椁：塔拔地而起，然后横躺成棺 ───────── */
  shot('b1', 16.3, 18.1, 'crimson', k => {
    const [wTower, wIs, wCoffin] = W[5];
    k.add(disc(200, 0x2a1020));
    many(10, i => k.add(rock(1.0 + rnd(i) * 1.2, 0x3a1a2a, i), -14 + i * 3, 0.2, -9 - (i % 2) * 2));
    const tw = tower3D(7, 0x4a3a66, 0x2a1a44); const pivot = new THREE.Group(); k.add(pivot, 3.4, 0, -3.4); pivot.add(tw);
    const eq = [0, 1].map(i => k.add(box(1.4, 0.2, 0.2, 0xffffff, 0.02), 0.3, 3.6 - i * 0.42, 0.9));
    const cl = k.actor('claude');
    const word = bigWord('棺椁', 1.36, '#fff1f1', '#2a0610'); k.add(word, -2.6, 3.2, 1.0);
    const dust = shards3D(10, [0x8a6a7a, 0xb08a9a], 0.2); dust.forEach(m => k.add(m));
    return ({ t, T, hud }) => {
      const up = back(seg(t, wTower, wTower + 0.4)), fall = ease3(seg(t, wCoffin, wCoffin + 0.34));
      pivot.visible = t >= wTower; pivot.scale.y = Math.max(0.001, up); pivot.rotation.z = fall * (PI / 2);
      pivot.position.set(3.4 - fall * 0.2, 0, -3.4);
      eq.forEach((b, i) => { b.visible = t >= wIs && t < wCoffin + 0.1; b.scale.x = Math.max(0.001, pop(t, wIs + i * 0.05)); });
      cl.set('claude_front_0'); cl.act(t < wCoffin ? 'sad' : 'nod', T, wCoffin).at(-0.9, 0, 0.2).sq(sqz({ pulse: hit(t, wCoffin + 0.34, 0.3) }, 0.1));
      slam(word, t, wCoffin, 1, 0.16, 2.3);
      dust.forEach((m, i) => { const kk = seg(t, wCoffin + 0.3, wCoffin + 0.9); m.visible = kk > 0 && kk < 1; const a = rnd(i) * PI; m.position.set(-2.4 + rnd(i * 2) * 5 + 3, 0.3 + kk * 1.6 * rnd(i + 5), -1.0 + Math.sin(a)); m.rotation.set(kk * 5, kk * 4, i); m.scale.setScalar(1 - kk); });
      hud.shake = shk(t, [wTower], 0.25, 0.25) + shk(t, [wCoffin + 0.34], 0.5, 0.35); hud.flash = hit(t, wCoffin + 0.34, 0.1) * 0.35;
      const look = seg(t, wCoffin - 0.1, wCoffin + 0.35);
      return cam([lerp(0.4, 0.0, look), lerp(1.0, 2.2, eio(look)), lerp(7.2, 9.0, look)], [lerp(2.6, 0.5, look), lerp(4.2, 1.7, eio(look)), 0], 38);
    };
  });

  /* ───────── 7 · 纺锤 是 预设的 网：线从纺锤射出，织成网，收紧罩住小克 ───────── */
  shot('b2', 18.1, 20.45, 'magic', k => {
    const [wSpin, wIs, wSet, wNet] = W[5].slice(3);
    k.add(disc(200, 0x2a1a50));
    many(8, i => k.add(rock(1.0 + rnd(i) * 1.1, 0x4a3a7a, i), -12 + i * 3.4, 0.2, -9));
    const sp = spindle3D(); k.add(sp, 0.2, 0, -2.0);
    const tip = new THREE.Vector3(2.6, 3.4, -2.0).add(new THREE.Vector3(0.2, 0, 0));
    const cl = k.actor('claude');
    const eq = [0, 1].map(i => k.add(box(1.2, 0.2, 0.2, 0xffffff, 0.02), -0.1, 4.6 - i * 0.4, 0.5));
    const word = bigWord('网', 1.63, '#fff7ff', '#220a40'); k.add(word, 3.6, 3.2, 1.0);
    const cx = -2.4, cy = 1.1;
    const spokes = many(14, i => { const g = new THREE.Group(); k.add(g, cx, cy, 1.0); g.rotation.z = (i / 14) * TAU; g.add(bar3D(0, 0, 2.6, 0, 0.04, 0xffffff, true)); return g; });
    const rings = many(3, j => many(14, i => { const a0 = (i / 14) * TAU, a1 = ((i + 1) / 14) * TAU, r = 0.9 + j * 0.8; const b = bar3D(Math.cos(a0) * r, Math.sin(a0) * r, Math.cos(a1) * r, Math.sin(a1) * r, 0.04, 0xffffff, true); const gg = new THREE.Group(); gg.add(b); k.add(gg, cx, cy, 1.0); return gg; }));
    const thread = new THREE.Group(); k.add(thread); thread.add(bar3D(0, 0, 1, 0, 0.035, 0xffe6ff, true));
    return ({ t, T, hud }) => {
      sp.visible = t >= wSpin; sp.scale.setScalar(Math.max(0.001, back(seg(t, wSpin, wSpin + 0.3))));
      sp.userData.wheel.rotation.z = -T * (t >= wSpin ? 9 : 0) * (1 + hit(t, wSpin, 0.5));
      eq.forEach((b, i) => { b.visible = t >= wIs && t < wNet; b.scale.x = Math.max(0.001, pop(t, wIs + i * 0.05)); });
      // 预设的：14 根辐线先射出，3 圈环线随后织上
      const sp0 = seg(t, wSet, wSet + 0.35), tighten = eio(seg(t, wNet, wNet + 0.22));
      const R = 1 - 0.55 * tighten;
      spokes.forEach((g, i) => { g.visible = t >= wSet + i * 0.012; g.scale.set(Math.max(0.001, eo(seg(t, wSet + i * 0.012, wSet + 0.3 + i * 0.012))) * R, 1, 1); g.position.set(cx, cy, 1.0); });
      rings.forEach((ro, j) => ro.forEach((b, i) => { const on = t >= wSet + 0.18 + j * 0.1 + i * 0.008; b.visible = on; b.scale.setScalar(on ? R : 0.001); b.position.set(cx + 0, cy, 1.0); }));
      void sp0;
      thread.visible = t >= wSet && t < wSet + 0.4; const ang = Math.atan2(cy - tip.y, cx - tip.x), len = Math.hypot(cx - tip.x, cy - tip.y);
      thread.position.set(tip.x, tip.y, -1.6); thread.rotation.z = ang; thread.scale.set(len * eo(seg(t, wSet, wSet + 0.25)) / 1, 1, 1);
      cl.act(t < wNet ? 'lookaround' : 'shake', T, wNet).at(cx, 0, 0.1);
      slam(word, t, wNet, 1, 0.16, 2.4);
      hud.shake = shk(t, [wSpin, wSet], 0.18, 0.2) + shk(t, [wNet], 0.45, 0.3); hud.flash = hit(t, wNet, 0.09) * 0.4;
      return cam([lerp(0, -0.8, seg(t, 18.1, 20.45)), 2.4, 9.0], [lerp(0.4, -0.6, seg(t, 18.1, 20.45)), 2.0, 0], 38);
    };
  });

  /* ───────── 8 · 恶龙 是 借口：龙拔地而起，是一辆木头小推车 ───────── */
  shot('b3', 20.45, 22.25, 'savanna', k => {
    const [wDragon, wIs, wExcuse] = W[6];
    k.add(disc(220, 0xc2652a));
    many(8, i => k.add(rock(1.2 + rnd(i) * 1.4, 0x9a4a22, i), -14 + i * 4, 0.2, -10));
    const dr = dragon3D(0x3a2024, 0x5c202a); dr.scale.setScalar(0.62); const dg = new THREE.Group(); k.add(dg, 0, 0, -2.8); dg.add(dr);
    const cart = new THREE.Group(); k.add(cart, 0, 0, -2.8); put(cart, box(5.2, 0.28, 1.5, PAL.wood), 0, 0.5, 0);
    const wheels = [-1.9, 1.9].map(x => [-0.85, 0.85].map(z => put(cart, mesh(new THREE.TorusGeometry(0.5, 0.12, 6, 14), toon(PAL.woodD), 0.03), x, 0.5, z))).flat();
    const rope = k.add(bar3D(-5.5, 0, -2.6, 0, 0.06, 0x8a6a3a)); rope.position.z = -2.4;
    const zai = k.actor('zai'), gp = k.actor('gpt', 1.0);
    const tag = k.add(tag3D('借口', 0xfff6e0, '#b30a14'));
    const ripA = sprite3D('ring', 1, 0xffb060, true, 0); k.add(ripA, 0, 1.2, -1.0);
    const flame = sprite3D('glow', 2.2, 0xff7a20, true, 0.9); k.add(flame, -2.5, 3.9, -1.5);
    const word = bigWord('恶龙', 1.50, '#fff0d0', '#3a0e04'); k.add(word, -3.0, 3.2, 1.0);
    return ({ t, T, hud }) => {
      const rise = back(seg(t, wDragon, wDragon + 0.45));
      dg.visible = cart.visible = t >= wDragon;
      dg.position.set(0, lerp(-3.5, 0.62, rise) + Math.sin(T * 5) * 0.04, -2.8);
      cart.position.y = lerp(-3.5, 0, rise);
      dr.rotation.y = -0.15 + Math.sin(T * 2) * 0.05;
      wheels.forEach(w => { w.rotation.z = -T * (t >= wIs ? 4 : 0); });
      rope.visible = t >= wIs; rope.position.x = -3.4 + (t - wIs) * 0.6;
      flame.visible = t >= wDragon && t < wIs; setOp(flame, 0.9 * (1 - seg(t, wIs - 0.2, wIs)));
      ripple(ripA, t, wDragon, 7, 0.7);
      gp.hide();
      if (t < wIs - 0.05) zai.hide(); else zai.act('hop', T, wIs).at(-4.4 + (t - wIs) * 0.6, 0, -1.0).emote('fx_sweat', T);
      tag.visible = t >= wExcuse; const dk = seg(t, wExcuse, wExcuse + 0.2);
      tag.scale.setScalar(Math.max(0.001, 1.15 * (1 + (1 - eo(dk)) * 1.2))); tag.position.set(0.4, lerp(5.0, 3.3, eo(dk)) + hit(t, wExcuse, 0.25) * 0.15, 0.9); tag.rotation.z = -0.1;
      slam(word, t, wDragon, 1, 0.16, 2.4); word.visible = t >= wDragon && t < wExcuse;
      hud.shake = shk(t, [wDragon], 0.35, 0.35) + shk(t, [wExcuse], 0.25, 0.22); hud.flash = hit(t, wExcuse, 0.1) * 0.3;
      return cam([lerp(0, 0.2, seg(t, 20.45, 22.25)), 2.6, lerp(9.4, 10.4, seg(t, wIs, 22.25))], [0, 2.1, 0], 38);
    };
  });

  /* ───────── 9 · 印证 王子 多 勇敢：盖章认证，纸板王子升起 ───────── */
  shot('b4', 22.25, 24.45, 'golden', k => {
    const [wSeal, wPrince, wMuch, wBrave] = W[6].slice(3);
    k.add(disc(160, 0xa04a2a));
    k.add(box(10, 0.06, 4.0, 0xc01e34, 0), 0, 0, -0.2);                                   // 红毯（比地面略高，角色的影子压在毯上）
    k.add(box(9, 5.2, 0.3, 0xfff1d6), 0, 0.2, -3.8);
    const mark = txt('印 证', 1.6, { font: FONT.brush, color: '#c8102e', rough: true, depth: false }); k.add(mark, 0, 3.4, -3.6); mark.rotation.z = -0.1;
    const seal = new THREE.Group(); k.add(seal, 0, 8, -3.3); put(seal, cyl(0.7, 0.7, 0.35, 0xc8102e, 16), 0, 0, 0); put(seal, cyl(0.25, 0.35, 1.2, 0x8a5a3c, 10), 0, 0.35, 0);
    const pr = prince3D(); k.add(pr, 0, 0, -0.8);
    const wh = k.actor('whale'), qw = k.actor('qwen');
    const tg = k.add(tag3D('勇敢', 0xffe9a0, '#b30a14'));
    const burstS = shards3D(18, [0xffd166, 0xffffff, 0xff7cc4, 0xfff3b0], 0.14); burstS.forEach(m => k.add(m));
    const glint = sprite3D('glow', 1.4, 0xfff0a0, true, 0); k.add(glint, 0.1, 4.1, -0.2);
    return ({ t, T, bt, hud }) => {
      const dropK = ease3(seg(t, wSeal - 0.18, wSeal)), up = back(seg(t, wPrince, wPrince + 0.4));
      seal.position.y = lerp(8, 3.2, dropK) + (t > wSeal ? Math.sin((t - wSeal) * 30) * 0.02 : 0); seal.visible = t < wSeal + 0.6;
      mark.visible = t >= wSeal; mark.scale.setScalar(Math.max(0.001, pop(t, wSeal, 0.18) * (1 + hit(t, wSeal, 0.3) * 0.2)));
      pr.visible = t >= wPrince; pr.position.set(0, lerp(-3.4, 0, up), -0.8); pr.scale.setScalar(1 + hit(t, wMuch, 0.3) * 0.1 + bt.pulse * 0.02);
      pr.rotation.z = Math.sin(T * 3) * 0.015;
      glint.visible = t >= wMuch; setOp(glint, hit(t, wMuch, 0.5) * 1.2 + 0.2); glint.scale.setScalar(1.2 + hit(t, wMuch, 0.4) * 2.6);
      wh.act('shake', T).at(-3.2, 0, 0.4).emote('fx_sweat', T);
      qw.act('hop', T, wBrave).at(3.3, 0, 0.4).flip();
      tg.visible = t >= wBrave; const dk = seg(t, wBrave, wBrave + 0.2);
      tg.scale.setScalar(Math.max(0.001, 1.2 * (1 + (1 - eo(dk)) * 1.2))); tg.position.set(1.7, lerp(5.2, 3.3, eo(dk)), 0.9); tg.rotation.z = 0.1;
      burstS.forEach((m, i) => { const kk = seg(t, wBrave, wBrave + 0.8), a = rnd(i * 3) * TAU; m.visible = kk > 0 && kk < 1; m.position.set(1.7 + Math.cos(a) * kk * 3.6, 3.3 + Math.sin(a) * kk * 2.6 - kk * kk * 1.4, 1.2); m.rotation.set(kk * 9, kk * 7, i); m.scale.setScalar(1 - kk * 0.7); });
      hud.shake = shk(t, [wSeal, wBrave], 0.35, 0.25) + shk(t, [wPrince], 0.22, 0.25); hud.flash = hit(t, wBrave, 0.1) * 0.45 + hit(t, wSeal, 0.08) * 0.3;
      return cam([lerp(0, 0.3, seg(t, 22.25, 24.45)), 2.5, lerp(9.4, 8.2, seg(t, 22.25, 24.45))], [0, 2.1, 0], 36);
    };
  });

  /* ───────── 10 · 童话 造的 梦 何时 才能 想 明白 ───────── */
  shot('b5', 24.45, 28.0, 'magic', k => {
    const [wTale, wMade, wDream, wWhen, wCan, wThink, wGet] = W[7];
    k.add(disc(200, 0x2a1763));
    const bk = book(); k.add(bk.g, 0, 0, -1.2, 0, 0.45);
    const bub = many(7, i => { const s = sprite3D('bubble', 0.9 + rnd(i) * 0.7, 0xffffff, false, 0.9); k.add(s); return s; });
    const stars = many(10, i => { const s = sprite3D('star', 0.5, 0xfff3b0, true, 0.9); k.add(s); return s; });
    const wh = k.actor('whale'), km = k.actor('kimi').wear('tiara');
    const c1 = clockProp(1.15), c2 = clockProp(0.8); k.add(c1.g, -3.4, 3.3, -1.0); k.add(c2.g, 3.4, 3.1, -1.0);
    const word = bigWord('梦', 1.84, '#fff3ff', '#2a0a4a'); k.add(word, 0, 3.2, 1.0);
    const flashRing = sprite3D('ring', 1, 0xfff6a0, true, 0); k.add(flashRing, -2.8, 2.6, 0.9);
    return ({ t, T, hud }) => {
      bk.cover.rotation.z = -eo(seg(t, wTale, wTale + 0.5)) * PI * 0.92;
      bk.glow.visible = true; (bk.glow.material as THREE.Material).opacity = eo(seg(t, wTale, wTale + 0.5)) * 0.9;
      bk.g.position.y = Math.sin(T * 1.6) * 0.08;
      bub.forEach((s, i) => { const t0 = wMade + i * 0.05, kk = seg(t, t0, t0 + 1.6); s.visible = kk > 0 && kk < 1; s.position.set(-1.5 + i * 0.5 + Math.sin(T * 2 + i) * 0.2, 1.3 + kk * 3.2, -0.2); (s.material as THREE.SpriteMaterial).opacity = 0.9 * (1 - kk * kk); });
      stars.forEach((s, i) => { const t0 = wDream + i * 0.03, kk = seg(t, t0, t0 + 0.9); s.visible = kk > 0 && kk < 1; const a = rnd(i) * TAU; s.position.set(Math.cos(a) * (0.6 + kk * 3.2), 4.4 + Math.sin(a) * (0.4 + kk * 1.6), 0.6); (s.material as THREE.SpriteMaterial).opacity = 1 - kk; });
      slam(word, t, wDream, 1, 0.18, 2.4); word.visible = t >= wDream && t < wWhen + 0.1;
      c1.g.visible = c2.g.visible = t >= wWhen; const cp = back(seg(t, wWhen, wWhen + 0.3)); c1.g.scale.setScalar(Math.max(0.001, cp));
      c2.g.scale.setScalar(Math.max(0.001, back(seg(t, wCan, wCan + 0.3))));
      c2.g.visible = t >= wCan;
      c1.mh.rotation.z = -T * (t >= wWhen ? 7 : 0); c1.hh.rotation.z = -T * 0.6; c2.mh.rotation.z = -T * (t >= wCan ? 12 : 0); c2.hh.rotation.z = -T * 1.0;
      wh.act(t < wThink ? 'sway' : 'point', T, wThink).at(-2.5, 0, 0.5).emote(t >= wGet ? 'fx_bulb' : t >= wThink ? 'fx_question' : null, T);
      km.act('think', T).at(2.5, 0, 0.5).flip();
      ripple(flashRing, t, wGet, 6, 0.6);
      hud.flash = hit(t, wGet, 0.16) * 0.85; hud.shake = shk(t, [wTale, wDream], 0.16, 0.22) + shk(t, [wGet], 0.3, 0.25);
      return cam([lerp(0, 0.2, seg(t, 24.45, 28)), lerp(2.6, 2.9, seg(t, 24.45, 28)), lerp(9.8, 8.0, eio(seg(t, wWhen, 28)))], [0, 2.4, 0], 36);
    };
  });

  /* ───────── 11 · 吻 如果是 钥匙 为何 我 打 不 开：唇变钥匙，钥匙打不开锁 ───────── */
  shot('b6', 28.0, 32.1, 'crimson', k => {
    const [wKiss, wIf, wKey, wWhy, wMe, wHit, wNot, wOpen] = W[8];
    k.add(disc(200, 0x2a0a14));
    many(8, i => k.add(rock(1.0 + rnd(i), 0x4a1a24, i), -14 + i * 4, 0.2, -9));
    const lips = lips3D(0xff2d55, 0.9); const lp = new THREE.Group(); k.add(lp, 0, 2.7, 0.4); lp.add(lips);
    const ky = key3D(0xffffff); const kg = new THREE.Group(); k.add(kg, -0.2, 2.35, 0.1); kg.add(ky);
    const lock = padlock3D(); k.add(lock, 1.9, 2.6, -0.4);
    const db = k.actor('doubao').wear('hood');
    const x1 = bar3D(-0.9, -0.9, 0.9, 0.9, 0.2, 0xff2030), x2 = bar3D(-0.9, 0.9, 0.9, -0.9, 0.2, 0xff2030); k.add(x1, 1.9, 2.0, 0.6); k.add(x2, 1.9, 2.0, 0.6);
    const spark = sprite3D('star', 1, 0xffffff, true, 0); k.add(spark, 0.9, 3.2, 0.7);
    const word = bigWord('打不开', 1.09, '#ff3a4e', '#10020a'); k.add(word, -1.9, 3.3, 1.0);
    return ({ t, T, hud }) => {
      // 吻 → 如果是：红唇鼓起，缩进去，钥匙长出来
      lp.visible = t >= wKiss && t < wKey; const lk = back(seg(t, wKiss, wKiss + 0.28)), shrink = seg(t, wIf, wIf + 0.3);
      lp.scale.setScalar(Math.max(0.001, lk * (1 - shrink))); lp.position.set(0, 2.7, 0.4);
      const pulse = Math.sin(T * 8) * 0.04 * (1 - shrink);
      lp.scale.multiplyScalar(1 + pulse);
      kg.visible = t >= wIf; const kg0 = back(seg(t, wIf, wIf + 0.35));
      const spin = eo(seg(t, wKey, wKey + 0.5)) * TAU;
      // 钥匙先竖着悬在空中（钥匙），为何 → 横过来对准锁孔；打 → 推进；不 → 拧偏；开 → 卡死被弹回
      const turn = eo(seg(t, wWhy, wWhy + 0.3)), push = eo(seg(t, wHit, wHit + 0.14)), bounce = seg(t, wOpen, wOpen + 0.22);
      kg.scale.setScalar(Math.max(0.001, 0.5 * kg0));
      kg.rotation.set(0, spin * (1 - turn), lerp(0, PI / 2, turn));
      kg.rotation.x = t > wNot ? Math.sin((t - wNot) * 50) * 0.5 * (1 - seg(t, wOpen, wOpen + 0.05)) : 0;
      kg.position.set(lerp(-0.2, -1.6, turn) + push * 1.35 - hit(t, wOpen, 0.25) * 0.9, lerp(3.3, 2.38, turn), 0.15);
      lock.rotation.z = t > wHit ? Math.sin((t - wHit) * 38) * 0.1 * hit(t, wHit, 0.5) + (t > wNot ? Math.sin((t - wNot) * 44) * 0.12 * hit(t, wNot, 0.4) : 0) + hit(t, wOpen, 0.5) * Math.sin((t - wOpen) * 55) * 0.18 : 0;
      lock.userData.shackle.rotation.z = 0;
      spark.visible = t >= wKey && t < wKey + 0.5; setOp(spark, hit(t, wKey, 0.4)); spark.scale.setScalar(1 + hit(t, wKey, 0.4) * 2);
      [x1, x2].forEach(x => { x.visible = t >= wOpen; x.scale.setScalar(Math.max(0.001, pop(t, wOpen, 0.2))); });
      if (t < wMe - 0.1) db.hide(); else db.act(t < wHit ? 'hop' : t < wOpen ? 'sway' : 'bow', T, wMe).at(-2.5, 0, 0.1).size(Math.max(0.001, back(seg(t, wMe - 0.1, wMe + 0.2)))).emote(t < wWhy ? null : t < wOpen ? 'fx_question' : 'fx_gloom', T);
      slam(word, t, wOpen, 1, 0.18, 2.3);
      hud.shake = shk(t, [wHit, wNot], 0.18, 0.2) + shk(t, [wOpen], 0.5, 0.35); hud.flash = hit(t, wOpen, 0.1) * 0.5; hud.fade = seg(t, 31.2, 32.1) * 0.9;
      return cam([lerp(0, 0.5, seg(t, 28, 32.1)), 2.5, lerp(9.2, 7.4, eio(seg(t, wWhy, 32.1)))], [lerp(0, 0.3, seg(t, 28, 32.1)), 2.4, 0], 36);
    };
  });
}

function flowerAt(i: number) {
  const g = new THREE.Group();
  put(g, cyl(0.02, 0.02, 0.38, 0x3f9f5a, 5, 0), 0, 0, 0);
  put(g, ball(0.1, [0xff7aa8, 0xffd166, 0xffffff][i % 3], true, 0.012), 0, 0.42, 0);
  return g;
}
const ease3 = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
void blade3D; void eio;
