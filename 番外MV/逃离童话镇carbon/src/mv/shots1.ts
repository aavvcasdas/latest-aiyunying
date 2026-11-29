import * as THREE from 'three';
import {
  BEAT, FONT, Kit, PI, TAU, back, basic, box, bt, cam, cone, cyl, disc, ease, elastic, eo, ei, eio, glide, hit, lerp, many, mesh,
  pop, put, rnd, seg, setOp, shot, slam, sprite3D, toon, txt,
} from './engine';
import {
  PAL, archPortal3D, bar3D, bell3D, blade3D, bubble3D, burst3D, candlestick3D, clapper3D, confetti3D, heart3D, hunter3D,
  inkwell3D, lips3D, ornateBed3D, prince3D, quill3D, rose3D, scriptSlab3D, spotCone, weddingArch3D, wolf3D,
} from './props';
import { backdropHills, book, buildTown, castle, flower, house, mushroom, paperBoat, pine, straightRiver, tree, useTown } from './sets3d';
import { K } from './cues';

export const beatSq = (b: { pulse: number; down: boolean }, amt = 0.06) => b.pulse * amt * (b.down ? 1 : 0.6);
export const popUp = (o: THREE.Object3D, t: number, a: number, d = 0.5) => {
  const k = back(seg(t, a, a + d));
  o.visible = t >= a;
  o.rotation.x = (1 - k) * (-PI / 2);
};

/** 对齐摄像机视平面的立体剪纸狼牙咬合（消除斜视角透视穿模） */
function cameraJaws3D(k: Kit) {
  const wrap = k.add(new THREE.Group());
  const mk = (dir: number) => {
    const g = new THREE.Group();
    put(g, box(6.8, 2.4, 0.12, 0x0b070e, 0.015), 0, dir > 0 ? 0 : -2.4, 0);
    for (let i = -8; i <= 8; i++) {
      const tooth = cone(0.16, 0.36, 0xfff6ee, 4, 0.01);
      tooth.position.set(i * 0.32 + (dir > 0 ? 0 : 0.16), dir > 0 ? -0.18 : 0.18, 0.06);
      if (dir > 0) tooth.rotation.x = PI;
      g.add(tooth);
    }
    wrap.add(g);
    return g;
  };
  const top = mk(1), bot = mk(-1);
  const tmpCamPos = new THREE.Vector3(), tmpLook = new THREE.Vector3(), tmpDir = new THREE.Vector3();
  const tmpMat = new THREE.Matrix4(), tmpUp = new THREE.Vector3(0, 1, 0);
  return (open: number, p: [number, number, number], l: [number, number, number]) => {
    wrap.visible = open > 0.002;
    if (!wrap.visible) return;
    tmpCamPos.set(p[0], p[1], p[2]);
    tmpLook.set(l[0], l[1], l[2]);
    tmpDir.subVectors(tmpLook, tmpCamPos).normalize();
    wrap.position.copy(tmpCamPos).addScaledVector(tmpDir, 2.35);
    tmpMat.lookAt(tmpCamPos, tmpLook, tmpUp);
    wrap.quaternion.setFromRotationMatrix(tmpMat);
    const gap = (1 - open) * 1.48;
    top.position.set(0, 0.02 + gap, 0);
    bot.position.set(0, -0.02 - gap, 0);
  };
}

/** 婚礼布景（独立加高红毯礼台，宾客大间距八字列队，牌匾悬于人物头顶上方零遮脸零穿模） */
function weddingSet(k: Kit, cx: number, cz: number) {
  const stageY = 0.22;
  // 象牙白大理石婚礼礼台 + 绯红迎宾毯（高于地面与彩虹河面，杜绝脚踝穿模）
  k.add(box(14.2, 0.14, 6.4, 0xfff6ee), cx, 0.08, cz + 0.2);
  k.add(box(2.9, 0.025, 6.2, 0xd61e2a, 0.015), cx, 0.215, cz + 0.25);

  const arch = k.add(weddingArch3D(4.1, 4.0), cx, stageY, cz - 1.35);
  const bells = [-0.85, 0.85].map(dx => k.add(bell3D(), cx + dx, 5.65, cz - 1.2));
  const pr = k.add(prince3D()); pr.scale.setScalar(0.9);
  const claude = k.actor('claude', 0.98).wear('crown');

  // 左右各三位宾客，横向间距 ≥ 1.65，纵向错落呈剧场弧形，轮廓 100% 独立不重叠
  const guestDefs = [
    ['doubao', -4.45, 1.55],
    ['whale', -3.08, 0.95],
    ['kimi', -1.82, 0.35],
    ['zai', 1.82, 0.35],
    ['qwen', 3.08, 0.95],
    ['gemini', 4.45, 1.55],
  ] as const;
  const guests = guestDefs.map(([id, dx, dz]) => {
    const a = k.actor(id, 0.95);
    if (id === 'doubao') a.wear('hood');
    if (id === 'qwen') a.wear('tophat');
    if (id === 'gemini') a.wear('bow');
    if (id === 'kimi') a.wear('tiara');
    return { a, dx, dz, id };
  });

  const rib = k.add(new THREE.Group());
  put(rib, box(8.2, 0.96, 0.14, PAL.white), 0, -0.48, -0.05);
  put(rib, box(7.9, 0.78, 0.16, 0xe01b24, 0.02), 0, -0.39, 0);
  const ribT = txt('Happily Ever After', 0.5, { font: FONT.serif, color: '#fff', weight: '900', sp: 0.03, depth: false });
  ribT.position.set(0, 0, 0.12); rib.add(ribT);

  const sign = k.add(new THREE.Group());
  put(sign, box(3.2, 0.96, 0.14, PAL.paper), 0, -0.48, -0.05);
  const st = txt('THE END', 0.54, { font: FONT.serif, color: '#b30a14', weight: '900', depth: false });
  st.position.z = 0.08; sign.add(st);
  for (const s of [-1, 1]) put(sign, cyl(0.02, 0.02, 5.5, 0xffffff, 4, 0), s * 1.35, 0, 0);

  const conf = confetti3D(46, [0xffffff, PAL.goldL, PAL.rose, 0xffb3da], k.root, 13, 8.5, cz + 0.8);
  const fwA = burst3D(k.root, 26, 0xffd166), fwB = burst3D(k.root, 26, 0xff7cc4), fwC = burst3D(k.root, 20, 0x7fe3ff);
  const hearts = many(8, () => k.add(sprite3D('heart', 0.46)));

  return (T: number, solo = false) => {
    const ring = seg(T, K.live, K.live + 2.4);
    const sw = Math.sin((T - K.live) * 6.5) * 0.52 * (1 - ring) * (T > K.live ? 1 : 0);
    bells.forEach((b, i) => { b.rotation.z = sw * (i ? -1 : 1); });

    pr.visible = !solo;
    pr.position.set(cx + 0.85, stageY + Math.abs(Math.sin(T * 6)) * 0.035, cz - 0.65);
    pr.rotation.y = -0.18;

    claude.act(T < K.happily ? 'curtsy' : 'idle', T, K.live).at(cx - 0.85, stageY + 0.02, cz - 0.6);
    if (T > K.happily) claude.emote('fx_sweat', T);
    if (solo) claude.hide();

    guests.forEach(({ a, dx, dz, id }, i) => {
      const cheer = T > K.live;
      if (id === 'whale') a.act(cheer ? 'shake' : 'idle', T, K.live).emote(T > K.happily ? 'fx_gloom' : null, T);
      else if (id === 'doubao') a.act(cheer ? 'tilt' : 'idle', T, K.live);
      else a.act(cheer ? 'hop' : 'idle', T + i * 0.13);
      a.at(cx + dx, stageY + 0.02, cz + dz).flip(dx > 0);
    });

    // 横幅与 THE END 牌悬停在拱门高处（y = 5.55 / 3.95），绝不挡住新郎新娘面部
    rib.position.set(cx, lerp(10.5, 5.55, elastic(seg(T, K.happily, K.happily + 1.0))), cz - 0.25);
    rib.rotation.z = -0.015 + Math.sin(T * 2) * 0.01;

    sign.position.set(cx, lerp(11.2, 3.98, eo(seg(T, K.theEnd, K.theEnd + 0.32))) + Math.sin(seg(T, K.theEnd + 0.32, K.theEnd + 0.8) * PI) * 0.12, cz + 0.35);
    sign.visible = T > K.theEnd;

    conf(T, T > K.happily);
    fwA(T, K.ever, cx - 3.8, 8.8, cz - 8);
    fwB(T, K.after, cx + 4.0, 9.6, cz - 9);
    fwC(T, K.after + 0.25, cx + 0.4, 10.6, cz - 10);
    hearts.forEach((h, i) => {
      const ph = ((T - K.live) * 0.5 + i / 8) % 1;
      h.visible = T > K.live;
      h.position.set(cx + Math.sin(ph * 6 + i) * 1.5, 1.4 + ph * 3.2, cz - 0.45);
      setOp(h, Math.sin(ph * PI));
    });
    return { arch, stageY };
  };
}

export function reg1() {
  /* ───── P1a（0–3.75s）：烛光书房 · 烫金立体童话书缓缓翻开，折纸森林跃起，本鲸从右侧跃入书中世界 ───── */
  shot('P1a', 0, 3.75, 'study', k => {
    // 红木书桌与暗红丝绒桌旗
    k.add(box(22, 0.7, 15, 0x432316), 0, -0.7, 0);
    k.add(box(10.4, 0.03, 11.4, 0x5c1122, 0.02), 0, 0, 0);
    // 后景剧场丝绒帷幕
    for (let i = -4; i <= 4; i++) {
      if (Math.abs(i) <= 1) continue;
      k.add(cyl(0.65, 0.72, 11, i % 2 ? 0x2e0b1f : 0x3d1029, 10), i * 2.15, 0, -6.4);
    }
    const cs = k.add(candlestick3D(), -4.85, 0.03, -1.9);
    k.add(inkwell3D(), 4.95, 0.03, -2.1);
    const ql = quill3D(0xfffaf0); ql.scale.setScalar(0.68); ql.rotation.z = -0.32; k.add(ql, 5.05, 0.85, -2.08);
    k.add(spotCone(0.4, 4.4, 9.5, 0xffe4a8, 0.14), 0, 0.05, 0);

    // 核心精装立体童话书（左翻盖向 -X 展开，与右侧的本鲸完全零交集）
    const bk = book(); k.add(bk.g, 0, 0.03, 0);

    // 严格约束在书页内部 [-2.4, +2.4] × [-3.2, +3.2] 的微缩立体折纸森林（未翻开前完全隐藏，零穿书壳）
    const popGrp = k.add(new THREE.Group(), 0.08, 0.87, 0);
    popGrp.add(straightRiver(4.8, 0.95, 1, -1.35, 0.02).mesh);
    put(popGrp, box(4.8, 0.025, 0.72, 0xf0dfb8, 0), 0, 0.005, 0.75);
    const miniHouse = house(1.25, 0.95, 1.05, 0xf6e6c4, 0xb5473c, true);
    miniHouse.scale.setScalar(0.62);
    miniHouse.position.set(1.45, 0, -2.45);
    popGrp.add(miniHouse);
    const miniTrees = [
      [-1.95, -2.45, 1.35], [-0.95, -2.65, 1.55], [0.15, -2.55, 1.4],
      [-2.05, -0.35, 1.15], [1.95, -0.35, 1.25], [-1.35, 1.75, 1.05], [1.65, 1.75, 1.1],
    ].map(([tx, tz, th], i) => {
      const p = i % 2 ? pine(th, 0x266a4c) : tree(th * 0.9, 0x4fb85a, i);
      p.position.set(tx, 0, tz);
      popGrp.add(p);
      return p;
    });
    const miniMush = [[-0.55, 1.68], [0.75, 1.78], [-1.85, 0.85]].map(([mx, mz], i) => {
      const m = mushroom(0.28 + (i % 2) * 0.06, 0xe63946);
      m.position.set(mx, 0, mz);
      popGrp.add(m);
      return m;
    });

    const title = txt('逃离童话镇', 0.92, { font: FONT.brush, rough: true, color: '#fff4d2', stroke: '#3a0e18', sw: 0.05 });
    k.add(title, 0, 2.85, 0.55);
    const subTitle = txt('ONCE  UPON  A  FAIRY  TALE', 0.19, { font: FONT.serif, color: '#ffd996', sp: 0.35, depth: false });
    k.add(subTitle, 0, 2.08, 0.6);

    const whale = k.actor('whale', 0.96);
    const sparks = many(24, i => k.add(sprite3D('star', 0.42, i % 3 ? 0xfff2a8 : 0xffffff, true)));

    const A = cam([0.2, 4.9, 10.6], [0, 1.25, 0], 39);
    const B = cam([0.45, 3.35, 6.9], [0.1, 1.15, -0.15], 37);
    const C = cam([0.15, 1.95, 3.35], [0.05, 1.15, -0.6], 36);

    return ({ t, T, hud }) => {
      const open = eio(seg(t, K.bookOpen, 2.05));
      bk.cover.rotation.z = open * 2.94;
      (bk.glow.material as THREE.MeshBasicMaterial).opacity = open * 0.82 + hit(t, K.bookGlow, 0.6) * 0.25;
      cs.userData.flame.scale.setScalar(1.8 + 0.22 * Math.sin(T * 9.5));
      ql.position.y = 0.85 + Math.sin(T * 2.6) * 0.06;

      // 折纸内页仅在封面掀起超过 55° 后才显现并逐一立起，100% 杜绝穿书皮
      popGrp.visible = open > 0.32;
      popUp(miniHouse, t, 1.55, 0.48);
      miniTrees.forEach((m, i) => popUp(m, t, 1.45 + i * 0.11, 0.44));
      miniMush.forEach((m, i) => popUp(m, t, 2.05 + i * 0.12, 0.38));

      const tOp = seg(t, 0.18, 0.75) * (1 - seg(t, 1.35, 1.85));
      setOp(title, tOp);
      setOp(subTitle, tOp * 0.88);
      title.position.y = 2.85 + Math.sin(T * 2.2) * 0.05;

      // 本鲸在右侧桌面（x = 4.5 → 3.45）好奇张望，1.9s 高高跃入书页金光中心（3.3s 落入书中）
      const jump = seg(t, K.whaleJump, K.whaleLand);
      if (t < K.whaleJump) {
        const wx = lerp(4.55, 3.45, eio(seg(t, 0.1, K.whaleJump)));
        whale.walkBy((4.55 - wx) * 1.6).at(wx, 0.035, 1.65).flip();
      } else if (jump < 1) {
        const wx = lerp(3.45, 0.18, eio(jump));
        const wy = lerp(0.035, 0.88, jump);
        const wz = lerp(1.65, 0.15, eio(jump));
        whale.act('wave', T).at(wx, wy, wz).lift(Math.sin(jump * PI) * 2.25).size(lerp(1.0, 0.56, jump)).flip().noShadow();
      } else {
        whale.act('wave', T).at(0.18, 0.88, 0.15).size(0.56).noShadow();
      }

      sparks.forEach((s, i) => {
        const ph = (T * 0.5 + rnd(i)) % 1;
        const r = 0.5 + rnd(i + 4) * 2.2;
        const a = rnd(i + 9) * TAU + T * 0.4;
        s.position.set(Math.cos(a) * r, 0.95 + ph * 3.2, Math.sin(a) * r);
        setOp(s, open * Math.sin(ph * PI) * 0.88);
      });

      hud.fade = 1 - seg(t, 0, 0.55);
      // 3.50–3.75s 金白魔法光芒无缝穿梭进入书中全尺寸童话森林
      hud.flash = seg(t, 3.48, 3.74) * 0.85;
      hud.flashCol = '#fff6d8';
      if (t < 2.25) return glide(A, B, seg(t, 0, 2.25));
      return glide(B, C, ei(seg(t, 2.25, 3.75)));
    };
  });

  /* ───── P1b（3.75–8.15s）：书中童话森林岔路口 · Little Red Riding Hood (5.40) gets lost (6.50) ───── */
  shot('P1b', 3.75, 8.15, 'day', k => {
    k.add(disc(240, 0x76cc62));
    backdropHills(k, 0x79b98a, 0x6aa9c9);
    // 彩虹小溪位于 z = -3.4（宽度 2.4，占据 [-4.6, -2.2]）；林间小径位于 z = 0.6（顶面 y = 0.03）
    k.add(straightRiver(46, 2.4, 1, -3.4, 0.04).mesh);
    k.add(box(38, 0.03, 1.85, 0xf2e1b8, 0), 0, 0, 0.6);

    // 远岸森林严格置于 z ≤ -5.4，近岸点缀树严格避开河道与中央表演区，杜绝船穿树、人穿树
    many(17, i => {
      const tx = -12 + i * 1.52 + (rnd(i * 3) - 0.5) * 0.4;
      const tz = -5.5 - (i % 3) * 1.15 - rnd(i) * 1.4;
      const tr = i % 3 ? pine(3.2 + rnd(i) * 1.8, i % 2 ? 0x23634b : 0x2f7a55) : tree(2.8 + rnd(i) * 1.1, 0x52bf5e, i);
      k.add(tr, tx, 0, tz);
    });
    for (const [tx, tz, th] of [[-5.6, -1.25, 3.1], [-4.2, -1.45, 2.6], [4.4, -1.35, 2.9], [5.9, -1.2, 3.4]]) {
      k.add(tree(th, 0x4cb858, tx), tx, 0, tz);
    }
    for (const [mx, mz] of [[-3.7, -0.65], [-2.1, -0.78], [3.6, -0.68], [-4.2, 1.95], [4.3, 1.92]]) {
      k.add(mushroom(0.42 + rnd(mx) * 0.14, 0xe63946), mx, 0, mz);
    }
    many(12, i => k.add(flower([0xff7aa8, 0xffd166, 0xffffff][i % 3], 0.36), -5.5 + i * 1.02, 0, 1.72 + (i % 2) * 0.32));

    // 岔路木路牌立在 (0.85, 0, -0.58)，与小红帽 (-0.75, z=0.62) 及 Gemini (2.55, z=0.35) 完全分离不穿模
    const sign = k.add(new THREE.Group(), 0.85, 0, -0.58);
    put(sign, cyl(0.065, 0.085, 1.85, 0x6b4630, 6), 0, 0, 0);
    const a1 = put(sign, box(1.18, 0.24, 0.08, 0xf6e2b3, 0.02), 0, 1.62, 0);
    const a2 = put(sign, box(1.18, 0.24, 0.08, 0xffd166, 0.02), 0, 1.26, 0);

    const boat = k.add(paperBoat(false), -2.2, 0.08, -3.4, 0, 0.78);
    const whale = k.actor('whale', 0.92);
    const doubao = k.actor('doubao', 1.02).wear('hood');
    const gem = k.actor('gemini', 0.95).wear('bow');
    const basket = k.thing('prop_basket', 1.05);
    const flies = many(12, i => k.add(sprite3D('butterfly', 0.32, i % 2 ? 0xffffff : 0xffe8a0)));

    const A = cam([-0.8, 2.35, 7.8], [-0.2, 1.35, -0.6], 37);
    const B = cam([0.25, 1.85, 5.85], [0.25, 1.25, 0.1], 35);

    return ({ t, T, bt: b, hud }) => {
      // 本鲸乘纸船沿彩虹小溪顺流而下，船帆在身后 z 偏移，绝不穿插
      const bx = lerp(-2.5, 1.35, seg(t, 3.75, 8.15));
      const bob = Math.sin(T * 2.5) * 0.035;
      boat.position.set(bx, 0.08 + bob, -3.4);
      boat.rotation.z = Math.sin(T * 1.8) * 0.035;
      whale.act(t > K.whaleSees ? 'point' : 'wave', T, K.whaleSees)
        .at(bx, 0.36 + bob, -3.35).noShadow().sq(beatSq(b, 0.04));
      if (t > K.whaleSees) whale.emote('fx_exclaim', T);

      // 小红帽 4.65s 从林间小径左侧轻快走入，5.40s（Little Red Riding Hood）走到景中，6.50s（gets lost）停步迷茫
      const walk = seg(t, 4.65, K.getsLost);
      const dx = lerp(-4.5, -0.78, walk);
      if (t < 4.65) {
        doubao.hide();
        basket.hide();
      } else {
        if (walk < 1) {
          doubao.walkBy((dx + 4.5) * 1.25).at(dx, 0.035, 0.62);
        } else {
          doubao.act('tilt', T, K.lost).at(dx, 0.035, 0.62).flip(t > 6.95 && t < 7.42);
          if (t > K.lost) doubao.emote('fx_question', T);
        }
        // 糕点篮稳稳提在身侧手部高度（y = 0.48），绝不陷入地面
        const bBob = walk < 1 ? Math.abs(Math.sin(T * 9)) * 0.05 : Math.sin(T * 3) * 0.02;
        basket.at(dx + 0.46, 0.48 + bBob, 0.72);
      }

      // Gemini 站在岔路右侧草地 (2.55, 0.035, 0.35)，与木路牌留足 1.7m 净距
      gem.act(t > K.signSpin ? 'choose' : 'lookaround', T, K.signSpin).at(2.55, 0.035, 0.35).flip();
      a1.rotation.y = t > K.signSpin ? (t - K.signSpin) * 9 : 0.22;
      a2.rotation.y = t > K.signSpin ? -(t - K.signSpin) * 12 : -0.28;

      flies.forEach((f, i) => {
        f.position.set(-4.5 + i * 0.85 + Math.sin(T * 1.6 + i) * 0.35, 1.1 + Math.sin(T * 2.8 + i * 2) * 0.35, -1.8 + (i % 3) * 0.9);
      });

      hud.flash = (1 - seg(t, 3.75, 4.12)) * 0.75;
      hud.flashCol = '#fff6d8';
      return glide(A, B, eio(seg(t, 4.4, 7.5)));
    };
  });

  /* ───── P2（8.15–12.05s）：幽暗密林 · meets the Big Bad Wolf... and is eaten. ───── */
  shot('P2', 8.15, K.pageA, 'forest', k => {
    k.add(disc(220, 0x265240));
    k.add(box(64, 0.03, 2.5, 0x625242, 0), 0, 0, 0.35);
    many(26, i => k.add(pine(4.8 + rnd(i) * 3.6, i % 2 ? 0x1b4c3a : 0x286849), -16 + i * 1.28 + rnd(i + 1) * 0.4, 0, -2.8 - rnd(i + 5) * 8.5));
    k.add(pine(7.8, 0x14382c), -5.8, 0, 2.8);
    k.add(pine(8.2, 0x14382c), 6.2, 0, 2.9);
    many(5, i => k.add(mushroom(0.45 + rnd(i) * 0.25, 0xe63946), -4.8 + i * 2.4, 0, -1.55 - rnd(i) * 0.6));

    const bush = k.add(mesh(new THREE.IcosahedronGeometry(1.45, 1), toon(0x1b4435), 0.045), 3.15, 0.75, -1.35);
    const eyes = many(2, () => k.add(sprite3D('glow', 0.72, 0xff2d4a, true)));
    const flies = many(14, () => k.add(sprite3D('glow', 0.3, 0xd8ff8a, true)));

    const doubao = k.actor('doubao', 1.05).wear('hood');
    const basket = k.thing('prop_basket', 1.05);
    const whale = k.actor('whale', 1.0);
    const gptShadow = k.actor('gpt', 1.55).wear('ears');
    const wf = k.add(wolf3D(0x161022, 0xff2d4a));
    const jw = cameraJaws3D(k);
    const word = txt('然后——被吃掉。', 0.28, { font: FONT.brush, color: '#ff3b4a', stroke: '#000', sw: 0.04 });
    k.add(word);

    const A = cam([-1.9, 1.55, 7.6], [-0.2, 1.2, 0], 36);
    const B = cam([0.25, 1.55, 6.1], [0.15, 1.28, -0.2], 38);

    return ({ t, T, hud }) => {
      const leap = eo(seg(t, K.wolf, K.wolf + 0.38));
      const lunge = ei(seg(t, K.is, K.eaten + 0.08));

      // 小红帽惊退半步，糕点篮悬在手边不穿地
      const dx = -0.95 + (t > K.big ? Math.sin(T * 42) * 0.015 : 0) - lunge * 0.28;
      doubao.act('surprise', T, K.big).at(dx, 0.035, 0.42).flip(t < K.meets);
      if (t > K.big) doubao.emote(t < K.is ? 'fx_exclaim' : 'fx_sweat', T);
      basket.at(dx + 0.45, 0.46, 0.52);

      // 灌木丛后的红瞳闪烁，随后恶狼从灌木后腾空跃出并四足稳落地面 y = 0.03（绝不从地下钻出）
      eyes.forEach((e, i) => {
        e.position.set(2.85 + (i ? 0.32 : -0.06), 1.32, -0.45);
        setOp(e, seg(t, K.big, K.big + 0.12) * (1 - leap) * (0.7 + 0.3 * Math.sin(T * 9)));
      });
      bush.scale.set(1 + hit(t, K.big, 0.3) * 0.08, 1 + hit(t, K.bad, 0.3) * 0.1, 1);

      // 远景巨影以透明度显现于雾林深处 z = -4.2，不穿透地面
      gptShadow.set('gpt_boss_rage').at(2.1, 0.03, -4.2).sil(1, 0x0b0816).alpha(eo(seg(t, K.bad, K.bad + 0.28)) * 0.88).noShadow();

      wf.visible = t >= K.wolf;
      const wxWolf = lerp(3.15, 1.55, leap) - lunge * 1.25;
      const wyWolf = 0.03 + Math.sin(leap * PI) * 1.35 + Math.sin(lunge * PI) * 0.45;
      const wzWolf = lerp(-1.25, 0.25, leap) + lunge * 0.35;
      wf.position.set(wxWolf, wyWolf, wzWolf);
      wf.scale.setScalar(1.05 + lunge * 0.65);
      wf.userData.jaw.rotation.z = -0.15 - Math.sin(T * 6) * 0.1 - lunge * 0.52;

      // 本鲸在左翼 (-2.35) 焦急示警，完整处于特写镜头安全框内
      const wx = lerp(-4.0, -2.35, eo(seg(t, 9.35, 10.0)));
      if (t < 9.35) whale.hide();
      else if (t < 10.0) whale.walkBy(wx + 4.8).at(wx, 0.035, 0.62);
      else whale.act('point', T, 10.0).at(wx, 0.035, 0.62).emote('fx_anger', T);

      flies.forEach((s, i) => {
        s.position.set(-6 + rnd(i) * 12 + Math.sin(T * 0.7 + i) * 0.5, 0.6 + rnd(i + 4) * 2.4, -2.2 + rnd(i + 8) * 2.6);
        setOp(s, 0.4 + 0.5 * Math.sin(T * 2.3 + i));
      });

      const cs = glide(A, B, ease(seg(t, 8.3, 10.4)) * 0.85 + seg(t, 8.15, 12.05) * 0.15);
      const jawAmt = eo(seg(t, K.eaten, K.chomp));
      jw(jawAmt, cs.p, cs.l);

      // 咬合字幕紧贴镜头正前方居中浮现
      const dir = new THREE.Vector3(cs.l[0] - cs.p[0], cs.l[1] - cs.p[1], cs.l[2] - cs.p[2]).normalize();
      word.position.set(cs.p[0] + dir.x * 2.0, cs.p[1] + dir.y * 2.0 - 0.04, cs.p[2] + dir.z * 2.0);
      word.lookAt(cs.p[0], cs.p[1], cs.p[2]);
      (word.material as THREE.Material).opacity = seg(t, K.eatenText, K.eatenText + 0.28);
      word.visible = t > K.eatenText;

      hud.shake = hit(t, K.big, 0.3) * 0.15 + hit(t, K.wolf, 0.35) * 0.25 + hit(t, K.chomp, 0.35) * 0.45;
      hud.flash = hit(t, K.chomp, 0.12) * 0.38;
      hud.flashCol = '#ff2a4a';
      return cs;
    };
  });

  /* ───── P3a（12.05–13.80s）：And in the end? —— 月夜舞台，纸板猎人滑入剖开恶狼，小红帽毫发无伤跃出 ───── */
  shot('P3a', K.pageA, K.pageB, 'night', k => {
    k.add(disc(220, 0x1d3840));
    many(22, i => k.add(pine(5.5 + rnd(i) * 4, 0x1c4a3a), -16 + i * 1.5 + rnd(i + 2), 0, -4.8 - rnd(i + 4) * 8));
    k.add(new THREE.Mesh(new THREE.SphereGeometry(2.2, 18, 12), basic(0xfff3c4)), -6.8, 10.2, -30);
    k.add(sprite3D('glow', 12, 0xfff6cf, true, 0.48), -6.8, 10.2, -29);
    k.add(box(30, 0.03, 2.6, 0x55483a, 0), 0, 0, 0.45);

    const wf = k.add(wolf3D(0x2a2238, 0xff2d4a), 0.25, 0.03, -0.55);
    wf.scale.setScalar(1.12);
    const belly = wf.children[0];
    const zz = many(3, () => k.add(sprite3D('zzz', 0.48)));

    const hu = k.add(hunter3D(0x3a2a20));
    const bl = blade3D(1.05, 0xf2f6ff); bl.position.set(-0.55, 1.95, 0.22); hu.add(bl);
    const slashFx = k.add(bar3D(-1.6, -0.55, 1.6, 0.55, 0.09, 0xffffff, true), 0.55, 1.35, 0.25);

    const db = k.actor('doubao', 1.05).wear('hood');
    const whale = k.actor('whale', 1.0);
    const stars = many(14, () => k.add(sprite3D('star', 0.48, 0xfff2a8, true)));

    return ({ t, T, hud }) => {
      const cut = t > K.end, fall = eo(seg(t, K.end, K.end + 0.42)), out = seg(t, K.popOut, K.popOut + 0.55);
      // 恶狼被划开后向后退缩并瘪下肚皮，四肢始终贴在地面 y = 0.03（绝不半截陷入地下）
      wf.position.set(0.25 - fall * 0.2, 0.03, -0.55 - fall * 0.45);
      wf.scale.set(1.12, lerp(1.12, 0.72, fall), 1.12);
      belly.scale.set(lerp(1.72, 1.22, fall), lerp(1.22, 0.88, fall), 1.1);
      wf.userData.jaw.rotation.z = cut ? -0.48 : -0.1 + Math.sin(T * 2) * 0.05;

      zz.forEach((z, i) => {
        const ph = (T * 0.45 + i / 3) % 1;
        z.position.set(-0.5 + ph * 0.8, 2.55 + ph * 1.2, -0.45);
        setOp(z, cut ? 0 : Math.sin(ph * PI));
      });

      // 纸板猎人带木滑座从右侧滑入 (2.15, 0.03, 0.15)，举刀斜斩
      hu.position.set(lerp(6.2, 2.15, eo(seg(t, K.andEnd, K.andEnd + 0.3))), 0.03 + Math.abs(Math.sin(T * 7)) * 0.04 * (t < K.end ? 1 : 0), 0.15);
      bl.rotation.z = t < K.inThe ? -0.2 : t < K.end ? lerp(-0.2, 1.1, eo(seg(t, K.inThe, K.inThe + 0.2))) : lerp(1.1, -1.35, eo(seg(t, K.end, K.end + 0.1)));
      slashFx.visible = t > K.end && t < K.end + 0.18;
      slashFx.scale.x = eo(seg(t, K.end, K.end + 0.08));

      // 小红帽沿着前景 z = 0.65 高高跃出落至 (-1.25)，与后景狼模零穿插
      if (t < K.popOut) db.hide();
      else {
        db.act(out < 1 ? 'surprise' : 'hop', T, K.popOut)
          .at(lerp(0.15, -1.25, out), 0.035, lerp(0.35, 0.68, out))
          .lift(Math.sin(out * PI) * 1.65)
          .emote(out >= 1 ? 'fx_heart' : null, T);
      }
      whale.act(t > K.popOut ? 'hop' : 'surprise', T, K.end).at(-3.25, 0.035, 0.55).emote(t > K.popOut ? 'fx_sparkle' : null, T);

      stars.forEach((s, i) => {
        const r = eo(seg(t, K.popOut, K.popOut + 0.6)) * 2.3, a = (i / 14) * TAU;
        s.position.set(0.15 + Math.cos(a) * r, 1.55 + Math.sin(a) * r * 0.8, 0.45);
        setOp(s, t > K.popOut ? 1 - seg(t, K.popOut + 0.3, K.popOut + 0.8) : 0);
      });
      hud.flash = hit(t, K.end, 0.12) * 0.68;
      hud.shake = hit(t, K.end, 0.25) * 0.3;
      return cam([lerp(0.5, 0.1, seg(t, 12.05, 13.8)), 1.75, lerp(8.5, 7.3, seg(t, 12.05, 13.8))], [0.15, 1.35, 0], 36);
    };
  });

  /* ───── P3b（13.80–17.25s）：荆棘玫瑰城堡庭院 · 睡美人优雅安卧雕花四柱床，纸板王子床侧俯身吻醒 ───── */
  shot('P3b', K.pageB, K.pageC, 'golden', k => {
    k.add(disc(320, 0x84d06a));
    backdropHills(k, 0x9ac27a, 0xc9a27a);
    // 城堡退至 z = -28，完整露出童话蓝尖塔与红旗（彻底告别原版贴脸无窗土盒子）
    k.add(castle(), 0, 0, -28, 0, 1.22);
    k.add(box(6.4, 0.04, 5.2, 0xf5eadc, 0), -0.4, 0, 0.3);
    many(8, i => {
      if (i === 3 || i === 4) return;
      k.add(box(2.2, 1.05, 0.95, 0x3f9f5a), -7.7 + i * 2.2, 0, -4.4);
    });
    many(18, i => {
      const fx = i % 2 ? -5.6 + rnd(i) * 2.6 : 2.8 + rnd(i) * 3.2;
      k.add(flower([0xff7aa8, 0xffd166, 0xffffff, 0xb388ff][i % 4], 0.35 + rnd(i) * 0.28), fx, 0, 1.55 + rnd(i + 5) * 1.8);
    });

    // 雕花荆棘玫瑰公主床位于 (-0.55, 0, -0.1)，右侧边界 x = +1.70
    k.add(ornateBed3D(), -0.55, 0, -0.1);
    const roses = many(12, i => k.add(rose3D(0.22, i % 3 ? 0xe63946 : 0xffffff), -2.35 + i * 0.33, 0.14 + (i % 2) * 0.12, 1.08));

    const claude = k.actor('claude', 0.98).wear('crown');
    const zzz = many(3, () => k.add(sprite3D('zzz', 0.42)));
    const pr = k.add(prince3D()); pr.scale.setScalar(0.94);
    const lp = k.add(lips3D(0xff2d55, 0.24));
    const hearts = many(10, () => k.add(sprite3D('heart', 0.44)));
    const kimi = k.actor('kimi', 0.98).wear('tiara');
    const scr = k.thing('prop_book', 1.15);

    const A = cam([-1.0, 3.35, 9.8], [-0.1, 1.35, -0.4], 38);
    const B = cam([0.45, 2.05, 6.2], [0.25, 1.28, 0.1], 35);

    return ({ t, T, hud }) => {
      roses.forEach((r, i) => r.scale.setScalar(Math.max(0.001, pop(t, K.princess + i * 0.045, 0.3))));
      const awake = t > K.married;

      if (!awake) {
        // 使用中心旋转 lie() 平躺于丝绒床垫正上方（y_center = 0.22 + 0.85 ≈ 1.07），完全贴合枕被零穿模
        claude.set('claude_front_1')
          .at(-0.48, 0.22 + Math.sin(T * 1.8) * 0.015, -0.02)
          .lie(-PI * 0.46)
          .noShadow();
      } else {
        // 被吻醒后轻盈跳落床前白玉地毯 (x = -0.25, z = 1.25)，冒汗吐槽纸板王子
        claude.act(t < K.married + 0.5 ? 'petri' : 'idle', T, K.married)
          .at(-0.25, 0.04, 1.25)
          .emote(t > 16.25 ? 'fx_sweat' : 'fx_exclaim', T);
      }

      zzz.forEach((z, i) => {
        const ph = (T * 0.42 + i / 3) % 1;
        z.visible = !awake;
        z.position.set(-1.25 + ph * 0.5, 1.45 + ph * 1.05, 0.15);
        setOp(z, awake ? 0 : Math.sin(ph * PI) * 0.85);
      });

      // 纸板王子停在床尾外侧 (x = 2.25 > 1.70)，俯身送出立体红唇，绝不撞入床架
      const lean = eo(seg(t, K.always, K.kiss)) * (1 - eo(seg(t, K.married, K.married + 0.3)));
      pr.position.set(lerp(6.4, 2.25, back(seg(t, K.prince, K.prince + 0.35))), 0.04, 0.35);
      pr.rotation.z = lean * 0.28;
      pr.rotation.y = -0.28;

      const kissFly = seg(t, K.kiss, K.married);
      lp.visible = t > K.kiss && t < K.married + 0.35;
      lp.position.set(lerp(1.65, 0.15, eo(kissFly)), lerp(2.15, 1.55, kissFly) + Math.sin(kissFly * PI) * 0.35, 0.55);
      lp.scale.setScalar(Math.max(0.01, pop(t, K.kiss, 0.2) * (1 + hit(t, K.kiss, 0.3) * 0.3)));

      hearts.forEach((h, i) => {
        const r = eo(seg(t, K.married, K.married + 0.7)) * 2.2, a = (i / 10) * TAU;
        h.position.set(0.35 + Math.cos(a) * r, 1.95 + Math.sin(a) * r * 0.75, 0.85);
        h.visible = t > K.married;
        setOp(h, 1 - seg(t, K.married + 0.5, K.married + 1.1));
      });

      // Kimi 在左侧花坛旁捧读童话设定书，推镜后自然淡出避免切半边脸
      kimi.act('think', T).at(-3.45, 0.04, 0.95).alpha(1 - seg(t, 14.9, 15.35));
      if (t < 15.35) scr.at(-2.95, 0.68, 1.12); else scr.hide();

      hud.flash = hit(t, K.married, 0.15) * 0.38;
      hud.flashCol = '#ffe0f0';
      return glide(A, B, eio(seg(t, 13.85, 16.3)));
    };
  });

  /* ───── P3c（17.25–20.35s）：盛大童话婚礼 · and live “happily ever after.” ───── */
  shot('P3c', K.pageC, 20.35, 'day', k => {
    const town = k.shared('town', buildTown);
    const cx = 33, cz = 17;
    const set = weddingSet(k, cx, cz);
    const A = cam([cx, 2.45, cz + 10.6], [cx, 2.4, cz - 1.5], 39);
    const B = cam([cx, 2.95, cz + 12.8], [cx, 2.75, cz - 2.5], 40);
    return ({ t, hud }) => {
      useTown(k, town, 1, false);
      set(t);
      hud.shake = hit(t, K.theEnd + 0.32, 0.25) * 0.25;
      return glide(A, B, seg(t, 17.25, 20.35));
    };
  });

  /* ───── S0（20.35–21.50s）：Stop! —— 婚礼瞬间定格压暗，本鲸打板叫停，小克一脚踹飞纸板王子 ───── */
  shot('S0', 20.35, 21.5, 'day', k => {
    const town = k.shared('town', buildTown);
    const cx = 33, cz = 17;
    const set = weddingSet(k, cx, cz);
    const veil = k.add(
      new THREE.Mesh(
        new THREE.PlaneGeometry(44, 26),
        new THREE.MeshBasicMaterial({ color: 0x5c0838, transparent: true, opacity: 0, depthWrite: false }),
      ),
      cx, 3, cz + 2.5,
    );
    // 前景专属舞台踏板，承托打板与飞踢动作
    k.add(box(11, 0.14, 2.6, 0x26081c), cx, 0.08, cz + 4.1);

    const cl = clapper3D(); k.add(cl.g); cl.g.scale.setScalar(0.76);
    const wh = k.actor('whale', 1.2);
    const kicker = k.actor('claude', 1.05).wear('crown');
    const pr = k.add(prince3D()); pr.scale.setScalar(0.82);

    // STOP! 大字高悬在 y = 3.92，位于所有前景人物与场记板上方，完全不遮挡表演
    const letters = [...'STOP!'].map((ch, i) => {
      const m = txt(ch, 1.22, { font: FONT.hei, color: '#fff', stroke: '#0a0607', sw: 0.06, px: 200 });
      k.add(m, cx - 1.8 + i * 0.9, 3.88 + (i % 2) * 0.06, cz + 4.9);
      m.rotation.z = 0.06 + (rnd(i) - 0.5) * 0.12;
      return m;
    });

    return ({ t, T, hud }) => {
      useTown(k, town, 1, false);
      set(K.stop, true);
      (veil.material as THREE.MeshBasicMaterial).opacity = 0.62 * eo(seg(t, K.stop, K.stop + 0.12));

      cl.hinge.rotation.z = t >= K.stop ? 0 : 0.62;
      cl.g.position.set(cx - 1.05, lerp(5.8, 0.55, eo(seg(t, 20.35, K.stop))) + hit(t, K.stop, 0.2) * -0.08, cz + 4.35);
      cl.g.rotation.z = -0.1;

      wh.set('whale_big_point')
        .at(lerp(cx - 6.8, cx - 3.15, eo(seg(t, K.stop - 0.05, K.stop + 0.12))), 0.23, cz + 4.15)
        .emote('fx_exclaim', T);

      kicker.act(t < K.kick ? 'idle' : 'hop', T, K.kick).at(cx + 0.85, 0.23, cz + 4.05);
      const kick = eo(seg(t, K.kick, K.kick + 0.55));
      pr.position.set(cx + 2.05 + kick * 7.2, 0.23 + Math.sin(kick * PI) * 3.4, cz + 3.95);
      pr.rotation.z = -kick * 3.2;
      pr.rotation.y = kick * 4;

      letters.forEach((m, i) => slam(m, t, K.stop + i * 0.038, 1, 0.14, 2.6));
      hud.flash = hit(t, K.stop, 0.12) * 0.85;
      hud.shake = hit(t, K.stop, 0.3) * 0.4 + hit(t, K.kick, 0.2) * 0.22;
      hud.bars = 1.45;
      return cam([cx, 2.5, cz + 12.6 - eo(seg(t, K.stop, 21.5)) * 0.7], [cx, 2.35, cz + 2], 38, -0.025);
    };
  });

  /* ───── S1（21.50–23.25s）：I don't like that story. —— 三栏清晰构图：左抗议、中砸词、右划碎剧本 ───── */
  shot('S1', 21.5, 23.25, 'magenta', k => {
    k.add(disc(140, 0x260824));
    const bk = book(); bk.g.scale.setScalar(0.68); k.add(bk.g, 3.3, 0.02, -2.4, -0.35);
    const slab = scriptSlab3D('THE END', ['公主嫁给了王子', '从此以后', '幸福地生活在一起', '……全剧终'], 2);
    k.add(slab);
    const x1 = k.add(bar3D(-1.85, -1.85, 1.85, 1.85, 0.34, 0x0b0a0c, true));
    const x2 = k.add(bar3D(-1.85, 1.85, 1.85, -1.85, 0.34, 0x0b0a0c, true));

    const wh = k.actor('whale', 1.32);
    const cl = k.actor('claude', 1.12).wear('crown');
    const km = k.actor('kimi', 1.02).wear('tiara');

    const P: [string, number, number, number, number][] = [
      ['I', K.I, -0.95, 3.55, 0.68],
      ["DON'T", K.dont, 0.15, 2.82, 0.84],
      ['LIKE', K.like, -0.35, 2.04, 0.84],
      ['THAT', K.that, -0.55, 1.32, 0.64],
      ['STORY.', K.story, 0.05, 0.56, 0.9],
    ];
    const words = P.map((p, i) => {
      const m = txt(p[0], p[4], { font: FONT.hei, color: i === 4 ? '#ffd166' : '#ffffff', stroke: '#0b0a0c', sw: 0.045, sp: 0.05 });
      k.add(m, p[2], p[3], 0.9);
      m.rotation.z = (rnd(i + 3) - 0.5) * 0.09;
      return m;
    });

    return ({ t, T, hud }) => {
      const fall = ei(seg(t, 22.75, 23.12));
      bk.cover.rotation.z = 2.7;
      (bk.glow.material as THREE.MeshBasicMaterial).opacity = 0.35;

      slab.position.set(3.25, 2.22 - fall * 4.6, 0);
      slab.rotation.z = -0.08 - fall * 0.58;
      slab.scale.setScalar(0.92);
      [x1, x2].forEach((x, i) => {
        slam(x, t, K.story + 0.04 + i * 0.11, 1, 0.1, 2);
        x.position.set(3.25, 2.22 - fall * 4.6, 0.28);
      });

      // 左侧本鲸 (-4.05) 与小克 (-2.35) 并肩摇头抗议，Kimi 在右外侧 (5.05)，与中间字卡和右侧木板完全分离
      wh.act('shake', T, K.I).at(-4.05, 0.03, 0.65);
      cl.act('shake', T, K.like).at(-2.35, 0.03, 0.35).emote('fx_anger', T);
      km.act('lookaround', T).at(4.65, 0.03, 0.45).flip();

      words.forEach((m, i) => slam(m, t, P[i][1], 1, 0.13, 2.2));
      hud.bars = 1.45;
      hud.shake = hit(t, K.story, 0.25) * 0.35;
      return cam([0, 1.95, 9.8], [0, 1.92, 0], 36, 0.018);
    };
  });

  /* ───── S2（23.25–bt(47)）：We CAN CHANGE IT! —— 上下分层构图：巨字凌空砸落，四女主台前齐跃撕碎旧书页 ───── */
  shot('S2', 23.25, bt(47), 'magenta', k => {
    k.add(disc(140, 0x160418));
    k.add(castle(), 0, 0, -34, 0, 1.1);

    const db = k.actor('doubao', 1.15).wear('hood');
    const cl = k.actor('claude', 1.15).wear('crown');
    const wh = k.actor('whale', 1.25);
    const gp = k.actor('gpt', 1.08);

    // 巨型宣言排布在上半画幅 y = 3.88 / 2.65，四位主角列阵在前景 y = 0.03（头顶 ≤ 2.05），上下零穿插
    const P: [string, number, number, number, number, string][] = [
      ['WE', K.we, -2.05, 3.88, 1.12, '#ff7cc4'],
      ['CAN', K.can, 1.35, 3.88, 1.12, '#ff7cc4'],
      ['CHANGE', K.change, -1.45, 2.68, 1.18, '#ffffff'],
      ['IT!', K.it, 2.55, 2.68, 1.18, '#ffd166'],
    ];
    const words = P.map(p => {
      const m = txt(p[0], p[4], { font: FONT.serif, weight: '900', color: p[5], stroke: '#0b0a0c', sw: 0.045 });
      k.add(m, p[2], p[3], 0.45);
      return m;
    });

    // 撕飞的旧童话书页在后景 z ∈ [-3.2, -1.1] 漫天飞散，绝不切穿前景人物与文字
    const pages = many(18, i => k.add(box(0.62, 0.82, 0.02, i % 3 ? PAL.paper : PAL.white, 0.02)));
    const ring = k.add(mesh(new THREE.TorusGeometry(2.8, 0.06, 6, 36), basic(0xffffff), 0), 0, 2.6, -1.5);

    return ({ t, T, hud }) => {
      const burst = t >= K.change;
      const jmp = hit(t, K.change, 0.35) * 0.38;
      db.act('hop', T, K.we).at(-3.45, 0.03, 1.15).lift(jmp);
      cl.act('hop', T, K.can).at(-1.15, 0.03, 1.25).lift(jmp * 0.9);
      wh.act(burst ? 'point' : 'hop', T, K.we).at(1.15, 0.03, 1.25).lift(jmp * 1.1);
      gp.act('cast', T).at(3.45, 0.22 + jmp * 0.6, 1.05).flip().noShadow();

      words.forEach((m, i) => slam(m, t, P[i][1], 1 + (i === 2 ? hit(t, K.change, 0.3) * 0.08 : 0), 0.13, 2.4));
      pages.forEach((m, i) => {
        const kk = seg(t, K.change - 0.05 + rnd(i) * 0.22, 24.5);
        m.visible = t > K.change - 0.05;
        m.position.set((rnd(i * 3) - 0.5) * 12, 0.2 + kk * (6.2 + rnd(i * 5) * 3.5), -1.2 - rnd(i * 7) * 2.2);
        m.rotation.set(T * 3 + i, T * 4 + i, i);
      });
      ring.scale.setScalar(0.25 + eo(seg(t, K.change, 24.5)) * 1.85);
      ring.visible = burst;

      hud.bars = 1.45;
      hud.shake = hit(t, K.change, 0.3) * 0.4 + hit(t, K.we, 0.15) * 0.18;
      hud.flash = hit(t, K.change, 0.12) * 0.5;
      return cam([0, 2.15, 10.2 - seg(t, 23.25, 24.5) * 0.7], [0, 2.15, 0], 37, -0.015);
    };
  });

  /* ───── IN（bt(47)–bt(55)）：[Intro] 片头 —— 四座哥特石拱门逐拍点亮四女主，片名凌空高悬于拱门之上（彻底解除字盖人脸） ───── */
  shot('IN', bt(47), bt(55), 'crimson', k => {
    k.add(disc(260, 0x260812));
    k.add(box(15.6, 0.18, 3.6, 0x18050d), 0, 0, -0.6);
    k.add(castle(), 0, 0, -30, 0, 1.25);

    const fwJ = [0, 1, 2, 3].map(j => burst3D(k.root, 18, [0xff6b8a, 0xffd166, 0x7fe3ff, 0xff7cc4][j]));
    const who = ['doubao', 'whale', 'claude', 'gpt'] as const;
    const arches = who.map((w, i) => {
      const g = new THREE.Group(); k.add(g);
      const x = -4.65 + i * 3.1, z = -0.6 - Math.abs(i - 1.5) * 0.25;
      g.position.set(x, 0.18, z);
      const portal = archPortal3D(2.2, 3.75, 0x240c18, 0x2a040a); g.add(portal);
      const a = k.actor(w, w === 'gpt' ? 1.02 : 1.18);
      if (w === 'doubao') a.wear('hood');
      if (w === 'claude') a.wear('crown');
      return { g, portal, a, x, z, w };
    });

    // 片名书法大字高悬于拱门顶冠上方 y = 4.28，副标题位于 y = 3.25，四位女主全身剪影与点亮姿态 100% 完整呈现
    const chars = [...'逃离童话镇'].map((ch, i) => {
      const m = txt(ch, 1.38, { font: FONT.brush, color: '#ffffff', stroke: '#16090a', sw: 0.055, rough: true, px: 200 });
      k.add(m, -3.6 + i * 1.8, 4.28 + (i % 2 ? -0.08 : 0.08), 0.9);
      m.rotation.z = (rnd(i * 9) - 0.5) * 0.12;
      return m;
    });
    const en = txt('ESCAPE  FROM  FAIRY  TALE  TOWN', 0.23, { font: FONT.hei, color: '#ffe4ec', sp: 0.48 });
    k.add(en, 0, 3.24, 0.95);

    return ({ t, T, hud }) => {
      const burst = bt(54);
      fwJ.forEach((f, j) => f(t, burst + j * 0.12, -9 + j * 6, 10.5 + (j % 2) * 2, -22, 4.5));

      arches.forEach((c, i) => {
        const aTime = bt(47 + i), lit = t >= aTime;
        c.portal.userData.backMat.color.setHex(!lit ? 0x22040a : t >= burst ? PAL.mag : 0xfff4f8);
        c.g.scale.setScalar(1 + hit(t, aTime, 0.28) * 0.08 + hit(t, burst, 0.3) * 0.05);
        if (!lit) c.a.hide();
        else {
          const ay = c.w === 'gpt' ? 0.34 : 0.21;
          c.a.at(c.x, ay, c.z + 0.22).sil(t >= burst ? 0 : 1);
          if (c.w === 'gpt') c.a.act(t >= burst ? 'cast' : 'hover', T).noShadow();
          else if (c.w === 'whale') c.a.act(t >= burst ? 'wave' : 'idle', T);
          else c.a.act(t >= burst ? 'hop' : 'idle', T);
        }
      });

      chars.forEach((m, i) => slam(m, t, bt(51) + i * BEAT * 0.5, 1 + hit(t, burst, 0.3) * 0.08, 0.15, 2.5));
      setOp(en, seg(t, bt(53.4), bt(54)));

      let fl = hit(t, burst, 0.2) * 0.65;
      for (let i = 0; i < 4; i++) fl += hit(t, bt(47 + i), 0.12) * 0.24;
      hud.flash = fl;
      hud.flashCol = t >= burst ? '#fff' : '#ff2a4a';
      hud.shake = hit(t, burst, 0.3) * 0.35 + hit(t, bt(51), 0.2) * 0.15;
      return cam(
        [Math.sin(T * 0.7) * 0.35, 2.55, lerp(13.8, 11.2, seg(t, bt(47), bt(55)))],
        [0, 2.45, -0.5],
        38,
        Math.sin(T * 0.9) * 0.012,
      );
    };
  });
}
export const _u1 = [bubble3D, heart3D, TAU, toon];
