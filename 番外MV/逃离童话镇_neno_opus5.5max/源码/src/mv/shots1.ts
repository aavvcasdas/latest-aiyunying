import * as THREE from 'three';
import {
  BEAT, FONT, Kit, PI, TAU, back, basic, box, bt, cam, cone, cyl, disc, ease, elastic, eo, ei, eio, glide, hit, lerp, many, mesh,
  pop, put, rnd, seg, setOp, shot, slam, sprite3D, toon, txt,
} from './engine';
import {
  PAL, archPortal3D, bar3D, bell3D, blade3D, bubble3D, burst3D, clapper3D, confetti3D, dome3D, heart3D, hunter3D, lips3D,
  prince3D, quill3D, rose3D, scriptSlab3D, signpost3D, spotCone, stainedWindow3D, stick3D, weddingArch3D, wolf3D,
} from './props';
import { backdropHills, book, buildTown, castle, flower, mushroom, paperBoat, pine, straightRiver, tree, useTown, wheel } from './sets3d';
import { K } from './cues';

export const beatSq = (b: { pulse: number; down: boolean }, amt = 0.06) => b.pulse * amt * (b.down ? 1 : 0.6);
export const popUp = (o: THREE.Object3D, t: number, a: number, d = 0.5) => {
  const k = back(seg(t, a, a + d)); o.visible = t >= a; o.rotation.x = (1 - k) * (-PI / 2);
};

/** 婚礼布景（P3c 用；S0 定格时再搭一份，冻结在同一刻） */
function weddingSet(k: Kit, cx: number, cz: number) {
  const arch = k.add(weddingArch3D(3.8, 3.8), cx, 0.05, cz - 1.4);
  const bells = [-0.85, 0.85].map(dx => k.add(bell3D(), cx + dx, 5.65, cz - 1.3));
  const pr = k.add(prince3D()); pr.scale.setScalar(0.92);
  const claude = k.actor('claude').wear('crown');
  // 宾客分两翼错落站在广场前景内，全员在 16:9 画幅中露出完整鞋脚，互不重叠
  const guests = ([
    ['whale', -2.55, 0.55], ['doubao', -3.75, 1.25], ['kimi', -1.85, 1.85],
    ['qwen', 2.55, 0.55], ['gemini', 3.75, 1.25], ['zai', 1.85, 1.85],
  ] as const).map(([id, dx, dz]) => {
    const a = k.actor(id, 0.96);
    if (id === 'doubao') a.wear('hood');
    if (id === 'qwen') a.wear('tophat');
    if (id === 'gemini') a.wear('bow');
    if (id === 'kimi') a.wear('tiara');
    return { a, dx, dz, id };
  });
  // 红金绸带横幅高挂在拱门上方，与下方 THE END 牌留足垂直间距，绝不互压
  const rib = k.add(new THREE.Group());
  put(rib, box(8.2, 1.0, 0.14, PAL.white), 0, -0.5, -0.05);
  put(rib, box(7.9, 0.8, 0.16, 0xe01b24, 0.02), 0, -0.4, 0);
  const ribT = txt('Happily Ever After', 0.5, { font: FONT.serif, color: '#fff', weight: '900', sp: 0.03, depth: false });
  ribT.position.set(0, 0, 0.12); rib.add(ribT);

  const sign = k.add(new THREE.Group());
  put(sign, box(3.4, 1.05, 0.14, PAL.paper), 0, -0.52, -0.05);
  const st = txt('THE END', 0.56, { font: FONT.serif, color: '#b30a14', weight: '900', depth: false });
  st.position.z = 0.08; sign.add(st);
  for (const s of [-1, 1]) put(sign, cyl(0.02, 0.02, 6, 0xffffff, 4, 0), s * 1.4, 0.52, 0);

  const conf = confetti3D(46, [0xffffff, PAL.goldL, PAL.rose, 0xffb3da], k.root, 12, 8, cz + 1);
  const fwA = burst3D(k.root, 26, 0xffd166), fwB = burst3D(k.root, 26, 0xff7cc4), fwC = burst3D(k.root, 20, 0x7fe3ff);
  const hearts = many(8, () => k.add(sprite3D('heart', 0.48)));

  return (T: number, solo = false) => {
    const ring = seg(T, K.live, K.live + 2.4), sw = Math.sin((T - K.live) * 6.5) * 0.55 * (1 - ring) * (T > K.live ? 1 : 0);
    bells.forEach((b, i) => { b.rotation.z = sw * (i ? -1 : 1); });
    pr.visible = !solo;
    pr.position.set(cx + 0.85, 0.05 + Math.abs(Math.sin(T * 6)) * 0.04, cz - 0.55); pr.rotation.y = -0.15;
    claude.act(T < K.happily ? 'curtsy' : 'idle', T, K.live).at(cx - 0.85, 0.05, cz - 0.55);
    if (T > K.happily) claude.emote('fx_sweat', T);
    if (solo) claude.hide();
    guests.forEach(({ a, dx, dz, id }, i) => {
      const cheer = T > K.live;
      if (id === 'whale') a.act(cheer ? 'shake' : 'idle', T, K.live).emote(T > K.happily ? 'fx_gloom' : null, T);
      else if (id === 'doubao') a.act(cheer ? 'tilt' : 'idle', T, K.live);
      else a.act(cheer ? 'hop' : 'idle', T + i * 0.13);
      a.at(cx + dx, 0.05, cz + dz).flip(dx > 0);
    });
    rib.position.set(cx, lerp(11.5, 5.55, elastic(seg(T, K.happily, K.happily + 1.0))), cz + 0.35);
    rib.rotation.z = -0.015 + Math.sin(T * 2) * 0.01;
    sign.position.set(cx, lerp(12, 3.65, eo(seg(T, K.theEnd, K.theEnd + 0.32))) + Math.sin(seg(T, K.theEnd + 0.32, K.theEnd + 0.8) * PI) * 0.12, cz + 1.5);
    sign.visible = T > K.theEnd;
    conf(T, T > K.happily);
    fwA(T, K.ever, cx - 3.6, 8.8, cz - 8); fwB(T, K.after, cx + 3.8, 9.6, cz - 9); fwC(T, K.after + 0.25, cx + 0.4, 10.5, cz - 10);
    hearts.forEach((h, i) => {
      const ph = ((T - K.live) * 0.5 + i / 8) % 1;
      h.visible = T > K.live; h.position.set(cx + Math.sin(ph * 6 + i) * 1.6, 1.4 + ph * 3.6, cz - 0.4); setOp(h, Math.sin(ph * PI));
    });
    return { arch };
  };
}

export function reg1() {
  /* ───── P1a（0–3.30s）：参照《童话镇》I1 质感——暖色烛光书桌铺满画底，立体童话书自己翻开，本鲸小跑跃入发光书页 ───── */
  shot('P1a', 0, K.whaleLand, 'stage', k => {
    // 整张胡桃木书桌铺满地面，再也不会在桌边露出一块丑陋绿草皮
    k.add(disc(85, 0x5d3b27));
    for (let i = -5; i <= 5; i++) k.add(box(44, 0.015, 0.08, 0x45291a, 0), 0, 0.01, i * 2.2);
    k.add(box(13.5, 0.03, 9.6, 0x742434, 0.02), 0, 0.02, 0);
    const bk = book(); k.add(bk.g, 0, 0.04, 0);
    // 左：铜烛台与摇曳暖焰；右：钴蓝墨水瓶与白羽鹅毛笔
    k.add(cyl(0.5, 0.62, 0.14, PAL.goldD, 12), -5.6, 0, -2.8);
    k.add(cyl(0.22, 0.26, 1.35, 0xfff2dc, 10), -5.6, 0.14, -2.8);
    const flame = k.add(sprite3D('glow', 2.0, 0xffb347, true, 0.92), -5.6, 1.82, -2.8);
    k.add(sprite3D('drop', 0.42, 0xffe9a0), -5.6, 1.72, -2.8);
    k.add(cyl(0.46, 0.58, 0.9, 0x2f4f8f, 10), 5.6, 0, -2.9);
    const ql = quill3D(0xfffaf0); ql.scale.setScalar(0.75); ql.rotation.z = -0.4; k.add(ql, 5.6, 1.0, -2.9);

    // 浮在暗色舞台背景高处的烫金书名（与书体完全分离，跃入前淡出）
    const title = txt('逃离童话镇', 0.84, { font: FONT.brush, color: '#fff4d2', stroke: '#3a0e18', sw: 0.05 });
    k.add(title, 0, 3.25, -1.6);
    const subT = txt('ESCAPE FROM FAIRYTALE TOWN', 0.2, { font: FONT.hei, color: '#ffd166', sp: 0.2, stroke: '#1a060c', sw: 0.04 });
    k.add(subT, 0, 2.48, -1.55);

    const whale = k.actor('whale', 1.0);
    const sparks = many(28, i => k.add(sprite3D('star', 0.46, i % 3 ? 0xfff2a8 : 0xffffff, true)));

    const A = cam([-2.2, 5.2, 13.8], [-0.2, 1.25, 0.6], 40);
    const B = cam([0, 6.1, 7.6], [0, 1.0, 0], 35);

    return ({ t, u, T, hud }) => {
      const open = eio(seg(t, K.bookOpen, 1.85));
      bk.cover.rotation.z = open * 2.85;
      (bk.glow.material as THREE.MeshBasicMaterial).opacity = open * 0.92 + hit(t, K.bookGlow, 0.5) * 0.2;
      const tOp = seg(t, 0.25, 0.72) * (1 - seg(t, 1.35, 1.72));
      (title.material as THREE.Material).opacity = tOp;
      (subT.material as THREE.Material).opacity = tOp * 0.92;
      title.visible = subT.visible = tOp > 0.01;
      title.position.y = 3.25 + Math.sin(T * 2.2) * 0.04;
      flame.scale.setScalar(1.85 + 0.2 * Math.sin(T * 9));

      // 本鲸沿桌沿跑到书前，在 1.90s（whaleJump）起跳，划出高弧跃入发光书页
      const run = seg(t, 0, K.whaleJump), jump = seg(t, K.whaleJump, 3.05);
      if (jump <= 0) {
        whale.walkBy(run * 4.6).at(lerp(-5.6, -2.5, run), 0.02, 2.8);
      } else {
        const j = ease(jump);
        whale.act('wave', T).at(lerp(-2.5, 0, j), lerp(0.02, 0.92, j), lerp(2.8, 0, j))
          .lift(Math.sin(j * PI) * 1.65).size(lerp(1, 0.44, j)).alpha(jump > 0.94 ? 0 : 1);
      }
      sparks.forEach((s, i) => {
        const ph = (T * 0.55 + rnd(i)) % 1;
        s.position.set((rnd(i + 9) - 0.5) * 5.4, 0.9 + ph * 4.6, (rnd(i + 5) - 0.5) * 6.8);
        s.scale.setScalar(0.24 + 0.48 * Math.sin(ph * PI));
        setOp(s, open * Math.sin(ph * PI));
      });
      hud.fade = 1 - seg(t, 0, 0.45);
      // 跃入书页时暖金白光充满镜头，无缝切进书中的森林世界
      hud.flash = ei(seg(t, 2.82, K.whaleLand));
      hud.flashCol = '#fff6dc';
      return glide(A, B, u);
    };
  });

  /* ───── P1b（3.30–8.15s）：真正进入书中世界——完整比例童话森林、七彩小溪纸船、小红帽迷路与双子路牌 ───── */
  shot('P1b', K.whaleLand, 8.15, 'day', k => {
    k.add(disc(260, 0x7ac960)); backdropHills(k, 0x74b885, 0x6ca8cc);
    const rv = straightRiver(90, 3.4, 1, -4.8, 0.05); k.add(rv.mesh);
    k.add(box(70, 0.05, 2.1, 0xf4e3ba, 0), 0, 0.01, 0.5);
    // 两侧童话森林（完全站在真实地面上，绝不穿书、绝不挡住主体人物）
    for (let i = 0; i < 24; i++) {
      const tr = i % 3 ? pine(3.2 + rnd(i) * 2.2, i % 2 ? 0x246b50 : 0x2f825b) : tree(2.8 + rnd(i) * 1.2, 0x52bd60, i);
      const x = -18 + i * 1.65 + (rnd(i * 3) - 0.5) * 0.6;
      const z = i % 3 === 0 ? -8.2 - rnd(i * 5) * 5.0 : -1.7 - rnd(i * 7) * 1.3;
      k.add(tr, x, 0, z);
    }
    many(8, i => k.add(mushroom(0.4 + rnd(i) * 0.22, 0xe63946), -6.5 + i * 1.9, 0, -1.0 - (i % 2) * 0.4));
    many(14, i => k.add(flower([0xff7aa8, 0xffd166, 0xffffff, 0xb388ff][i % 4], 0.36 + rnd(i) * 0.16), -7 + i * 1.15, 0, 1.9 + rnd(i + 4) * 1.2));

    const sign = k.add(signpost3D(), 1.4, 0, -0.65);
    const boat = k.add(paperBoat(), -3.5, 0.1, -4.8, 0, 0.78);
    const whale = k.actor('whale', 0.98);
    const doubao = k.actor('doubao', 1.05).wear('hood');
    const gem = k.actor('gemini', 0.96).wear('bow');
    const basket = k.thing('prop_basket', 0.95);
    const sparks = many(16, i => k.add(sprite3D('star', 0.42, i % 2 ? 0xfff2a8 : 0xffffff, true)));

    const A = cam([-0.8, 3.0, 9.6], [-0.4, 1.3, -1.8], 38);
    const B = cam([0.4, 1.85, 7.6], [0.25, 1.25, 0.2], 35);
    const C = cam([0.3, 1.65, 6.4], [0.15, 1.2, 0.25], 34);

    return ({ t, T, bt: b, hud }) => {
      // 从白光中淡入童话森林
      hud.flash = (1 - seg(t, K.whaleLand, K.whaleLand + 0.42)) * 0.95;
      hud.flashCol = '#fff6dc';

      const bx = lerp(-3.6, 1.8, seg(t, K.whaleLand, 8.15));
      boat.position.set(bx, 0.1 + Math.sin(T * 2.4) * 0.04, -4.8);
      boat.rotation.z = Math.sin(T * 1.8) * 0.04;
      whale.act(t > K.whaleSees ? 'point' : 'wave', T, K.whaleSees)
        .at(bx, 0.42 + Math.sin(T * 2.4) * 0.04, -4.8).noShadow().sq(beatSq(b, 0.04));
      if (t > K.whaleSees) whale.emote('fx_exclaim', T);

      const walk = seg(t, K.little, K.getsLost), dx = lerp(-3.3, -0.55, walk);
      if (t < K.little) {
        doubao.hide(); basket.hide();
        gem.act('lookaround', T).at(2.35, 0, -0.25).flip();
      } else {
        const dIn = seg(t, K.little, K.little + 0.16);
        if (walk < 1) doubao.walkBy((dx + 3.3) * 1.45).at(dx, 0, 0.55).alpha(dIn);
        else {
          doubao.act('tilt', T, K.lost).at(dx, 0, 0.55).flip(t > 6.95 && t < 7.45);
          if (t > K.lost) doubao.emote('fx_question', T);
        }
        basket.at(dx + 0.42, 0.34 + (walk < 1 ? Math.abs(Math.sin(T * 9)) * 0.05 : 0), 0.65);
        gem.act(t > K.signSpin ? 'choose' : 'lookaround', T, K.signSpin).at(2.35, 0, -0.25).flip();
      }
      sign.userData.a1.rotation.y = t > K.signSpin ? (t - K.signSpin) * 9.5 : 0.22;
      sign.userData.a2.rotation.y = t > K.signSpin ? -(t - K.signSpin) * 12 : -0.28;

      sparks.forEach((s, i) => {
        const ph = (T * 0.42 + rnd(i)) % 1;
        s.position.set(-5 + rnd(i + 3) * 10, 0.8 + ph * 3.4, -3 + rnd(i + 7) * 4);
        setOp(s, Math.sin(ph * PI) * (t < K.tales + 1.5 ? 0.85 : 0.45));
      });
      if (t < K.little) return glide(A, B, seg(t, K.whaleLand, K.little));
      return glide(B, C, seg(t, K.little, 7.8));
    };
  });

  /* ───── P2（8.15–12.05s）：Meets the Big Bad Wolf... and is eaten（月夜森林，真正的立体狼逼近、张口咬合，绝无丑陋黑绿条） ───── */
  shot('P2', 8.15, K.pageA, 'wolfMoon', k => {
    k.add(disc(220, 0x1b2448));
    k.add(new THREE.Mesh(new THREE.CircleGeometry(4.0, 44), basic(0xfff1c8)), 3.0, 5.4, -20);
    k.add(sprite3D('glow', 18, 0xffe9b0, true, 0.48), 3.0, 5.4, -19.8);
    k.add(box(64, 0.06, 2.2, 0x35485c, 0), 0, 0, 0.8);
    many(26, i => k.add(pine(4.8 + rnd(i) * 3.6, i % 2 ? 0x18224a : 0x111938), -16 + i * 1.3 + rnd(i + 1), 0, -3.5 - rnd(i + 5) * 8));
    many(6, i => k.add(mushroom(0.45 + rnd(i) * 0.25, 0xe63946), -5.5 + i * 2.2, 0, -1.2 - rnd(i) * 0.6));
    const bush = k.add(mesh(new THREE.IcosahedronGeometry(1.3, 1), toon(0x1f2d4f), 0.05), 3.8, 0.45, -2.0);
    const flies = many(14, () => k.add(sprite3D('glow', 0.3, 0xd8ff8a, true)));
    const howlRings = many(3, () => k.add(mesh(new THREE.TorusGeometry(0.9, 0.04, 6, 28), basic(0xdbe8ff), 0)));

    const doubao = k.actor('doubao', 1.05).wear('hood');
    const basket = k.thing('prop_basket');
    const whale = k.actor('whale');
    // 远景月雾里的狼神龙娘剪影（与灌木完全分离，z = -5.6）
    const gptShadow = k.actor('gpt', 1.75).wear('ears');
    const wf = k.add(wolf3D(0x7c86ad, 0xff2d4a, 0xdce2f8));
    const crunch = many(12, i => k.add(sprite3D(i % 2 ? 'star' : 'ring', 0.45, i % 2 ? 0xffe484 : 0xff5c8a, true)));

    const A = cam([-1.6, 1.7, 8.6], [-0.1, 1.3, -0.2], 36);
    const B = cam([0.4, 1.75, 7.2], [0.4, 1.45, -0.8], 38);

    return ({ t, T, hud }) => {
      // Big(8.79) / Bad(9.11) / Wolf(9.30) 三拍步步逼近
      const step1 = eo(seg(t, K.big, K.big + 0.24));
      const step2 = eo(seg(t, K.bad, K.bad + 0.22));
      const step3 = eo(seg(t, K.wolf, K.wolf + 0.28));
      const walkOut = (step1 + step2 + step3) / 3;
      const lunge = ei(seg(t, K.is, K.eaten + 0.12));
      const chomp = eo(seg(t, K.eaten, K.chomp));

      const preBite = 1 - seg(t, K.eaten + 0.15, K.chomp);
      doubao.act(t > K.big ? 'surprise' : 'idle', T, K.big)
        .at(lerp(-0.9, -1.25, lunge) + (t > K.big ? Math.sin(T * 42) * 0.015 : 0), 0, 0.95).alpha(preBite).flip(t < K.meets);
      if (t > K.big && preBite > 0.2) doubao.emote(t < K.is ? 'fx_exclaim' : 'fx_sweat', T);
      if (preBite < 0.1) basket.hide(); else basket.at(lerp(-0.55, -0.9, lunge), 0.28, 1.05);

      bush.scale.set(1 + hit(t, K.big, 0.28) * 0.08, 1 + hit(t, K.bad, 0.28) * 0.1, 1);
      gptShadow.set('gpt_boss_rage').at(3.4, 0, -5.6)
        .lift(lerp(-2.5, 0.2, eo(seg(t, K.bad, K.wolf)))).sil(1, 0x0d122a).alpha(seg(t, K.bad, K.bad + 0.25) * 0.72).noShadow();

      wf.visible = t > K.meets;
      wf.position.set(lerp(4.4, 1.25, walkOut) - lunge * 0.55, hit(t, K.wolf, 0.3) * 0.22, lerp(-2.4, -0.8, walkOut) + lunge * 1.25);
      wf.scale.setScalar(1.0 + walkOut * 0.28 + lunge * 0.48);
      // Wolf 时昂头嚎叫，is 时血盆大口张大，chomp（10.97）猛然合口
      wf.userData.head.rotation.z = hit(t, K.wolf, 0.45) * -0.22 - lunge * 0.1;
      wf.userData.jaw.rotation.z = -0.2 - Math.sin(T * 5) * 0.05 - (t > K.is && chomp < 0.8 ? 0.62 : 0) + chomp * 0.58;

      howlRings.forEach((r, i) => {
        const kk = seg(t, K.wolf + i * 0.12, K.wolf + 0.8 + i * 0.12);
        r.visible = kk > 0 && kk < 1;
        r.position.set(wf.position.x - 1.4, 2.5, wf.position.z + 0.3);
        r.scale.setScalar(0.4 + eo(kk) * 3.2);
        (r.material as THREE.Material).opacity = 1 - kk;
      });

      const wShow = t >= 9.5 && t < K.chomp;
      if (!wShow) whale.hide();
      else {
        const wx = lerp(-3.2, -2.35, eo(seg(t, 9.5, 10.1)));
        if (t < 10.1) whale.walkBy((wx + 3.2) * 2).at(wx, 0, 1.15).alpha(preBite);
        else whale.act('point', T, 10.1).at(wx, 0, 1.15).alpha(preBite).emote('fx_anger', T);
      }

      flies.forEach((s, i) => {
        s.position.set(-6 + rnd(i) * 12 + Math.sin(T * 0.7 + i) * 0.5, 0.6 + rnd(i + 4) * 2.2, -2 + rnd(i + 8) * 3);
        setOp(s, 0.35 + 0.4 * Math.sin(T * 2.3 + i));
      });
      crunch.forEach((s, i) => {
        const kk = seg(t, K.chomp, K.chomp + 0.55), a = (i / 12) * TAU;
        s.visible = kk > 0 && kk < 1;
        s.position.set(wf.position.x - 0.6 + Math.cos(a) * kk * 2.6, 1.6 + Math.sin(a) * kk * 1.9, 0.6);
        setOp(s, 1 - kk);
      });

      const cs = glide(A, B, ease(seg(t, 8.3, 10.45)) * 0.85 + seg(t, 8.15, K.pageA) * 0.15);
      hud.fade = eo(seg(t, K.eatenText, K.eatenText + 0.65)) * 0.94;
      hud.shake = hit(t, K.big, 0.25) * 0.14 + hit(t, K.bad, 0.25) * 0.16 + hit(t, K.wolf, 0.35) * 0.22 + hit(t, K.chomp, 0.35) * 0.48;
      hud.flash = hit(t, K.chomp, 0.14) * 0.42; hud.flashCol = '#ff2a4a';
      const dive = ei(seg(t, K.eaten, K.chomp + 0.22));
      return {
        ...cs,
        p: [lerp(cs.p[0], wf.position.x - 0.8, dive), lerp(cs.p[1], 1.75, dive), lerp(cs.p[2], wf.position.z + 3.4, dive)],
      };
    };
  });

  /* ───── P3a（12.05–13.80s）：And in the end? —— 月夜森林，带滑轮的舞台猎人剖开大灰狼，小红帽蹦出 ───── */
  shot('P3a', K.pageA, K.pageB, 'wolfMoon', k => {
    k.add(disc(220, 0x1b2448));
    k.add(new THREE.Mesh(new THREE.CircleGeometry(3.4, 44), basic(0xfff1c8)), -5.5, 5.4, -20);
    k.add(sprite3D('glow', 16, 0xffe9b0, true, 0.45), -5.5, 5.4, -19.8);
    many(22, i => k.add(pine(5.5 + rnd(i) * 4, i % 2 ? 0x18224a : 0x111938), -16 + i * 1.5 + rnd(i + 2), 0, -4.8 - rnd(i + 4) * 8));
    k.add(box(32, 0.05, 2.4, 0x3a4a58, 0), 0, 0, 1.1);

    // 狼仰卧在左侧月光草坡上（z = -1.6，与前景人物彻底错开）
    const wf = k.add(wolf3D(0x7c86ad, 0xff2d4a, 0xdce2f8), -1.1, 0.45, -1.6);
    wf.scale.setScalar(1.22); wf.rotation.z = 1.12; wf.rotation.y = 0.25;
    const zz = many(3, () => k.add(sprite3D('zzz', 0.48)));

    // 舞台木偶猎人踩着带轮木板从右侧滑进来（暗示“套路剧本道具”）
    const hu = k.add(new THREE.Group(), 2.6, 0, 0.45);
    put(hu, box(1.9, 0.16, 0.9, PAL.wood), 0, 0.28, 0);
    for (const x of [-0.65, 0.65]) put(hu, wheel(0.28, PAL.woodD, 6), x, 0.28, 0.48);
    const hFig = hunter3D(0x2e243a); hFig.position.y = 0.36; hu.add(hFig);
    const bl = blade3D(1.1, 0xf2f6ff); bl.position.set(-0.75, 2.1, 0.22); hu.add(bl);

    const slashFx = k.add(bar3D(-2.0, -0.65, 2.0, 0.65, 0.1, 0xffffff, true), -0.4, 1.65, 0.2);
    const db = k.actor('doubao', 1.05).wear('hood');
    const whale = k.actor('whale');
    const stars = many(14, () => k.add(sprite3D('star', 0.5, 0xfff2a8, true)));

    const A = cam([0.2, 2.0, 9.6], [0.0, 1.45, 0], 36);
    const B = cam([0.0, 1.8, 8.2], [-0.1, 1.4, 0.2], 35);

    return ({ t, T, hud }) => {
      const cut = t >= K.end, out = seg(t, K.popOut, K.popOut + 0.55);
      hu.position.x = lerp(6.4, 2.35, eo(seg(t, K.andEnd, K.andEnd + 0.32)));
      bl.rotation.z = t < K.inThe ? 0.35 : t < K.end ? lerp(0.35, -1.0, eo(seg(t, K.inThe, K.inThe + 0.2))) : lerp(-1.0, 1.5, eo(seg(t, K.end, K.end + 0.12)));
      slashFx.visible = t > K.end && t < K.end + 0.2;
      slashFx.scale.x = eo(seg(t, K.end, K.end + 0.1));
      wf.userData.jaw.rotation.z = cut ? -0.05 : -0.22 - Math.sin(T * 2) * 0.04;
      zz.forEach((z, i) => { const ph = (T * 0.45 + i / 3) % 1; z.position.set(-1.3 + ph * 0.7, 2.1 + ph * 1.1, -1.4); setOp(z, cut ? 0 : Math.sin(ph * PI)); });

      // 小红帽从狼身后高高蹦出，落在前景正中（z = 1.4），本鲸在左侧皱眉看着这出老套戏
      if (t < K.popOut) db.hide();
      else db.act(out < 1 ? 'surprise' : 'hop', T, K.popOut)
        .at(lerp(-0.9, -0.25, out), lerp(0.8, 0.05, out), lerp(-0.3, 1.4, out))
        .lift(Math.sin(out * PI) * 1.5).emote(out >= 1 ? 'fx_heart' : null, T);
      whale.act(t > K.popOut ? 'shake' : 'surprise', T, K.end).at(-3.3, 0, 1.1).emote(t > K.popOut ? 'fx_sweat' : null, T);
      stars.forEach((s, i) => {
        const r = eo(seg(t, K.popOut, K.popOut + 0.6)) * 2.4, a = (i / 14) * TAU;
        s.position.set(-0.6 + Math.cos(a) * r, 1.5 + Math.sin(a) * r * 0.8, 0.4);
        setOp(s, t > K.popOut ? 1 - seg(t, K.popOut + 0.3, K.popOut + 0.8) : 0);
      });
      hud.flash = hit(t, K.end, 0.14) * 0.7; hud.shake = hit(t, K.end, 0.25) * 0.3;
      return glide(A, B, seg(t, K.pageA, K.pageB) * 0.55);
    };
  });

  /* ───── P3b（13.80–17.25s）：The princess and the prince always get married —— 睡美人花床与纸板王子（严格零穿模） ───── */
  shot('P3b', K.pageB, K.pageC, 'golden', k => {
    k.add(disc(320, 0x86d36b)); backdropHills(k, 0x9ac27a, 0xc9a27a);
    k.add(castle(), 0, 0, -19, 0, 0.92);
    many(20, i => k.add(flower([0xff7aa8, 0xffd166, 0xffffff, 0xb388ff][i % 4], 0.35 + rnd(i) * 0.3), -6 + rnd(i) * 12, 0, 2.2 + rnd(i + 5) * 2.2));

    // 石台中心 (-0.5, 0, 0)，宽 4.2（x: -2.6..1.6），高 0.62，深 1.8（z: -0.9..0.9）
    k.add(box(4.2, 0.62, 1.8, 0xe9d6f5), -0.5, 0, 0);
    const pl = k.add(mesh(new THREE.SphereGeometry(0.42, 14, 10), toon(0xffffff), 0.03), -1.85, 0.72, -0.15);
    pl.scale.set(1.15, 0.48, 0.9);
    const roses = many(12, i => k.add(rose3D(0.2, i % 3 ? 0xe63946 : 0xffffff), -2.2 + (i % 6) * 0.62, 0.62, i < 6 ? -0.82 : 0.82));
    const dome = k.add(dome3D(1.95), -0.5, 0.62, 0);

    const claude = k.actor('claude', 1.0).wear('crown');
    // 纸板王子停在石台右前方（x = 2.45, z = 1.35），与石台边缘保持 0.85+ 间距，绝不穿床穿人
    const pr = k.add(prince3D()); pr.scale.setScalar(0.88);
    const lp = k.add(lips3D(0xff2d55, 0.22));
    const hearts = many(10, () => k.add(sprite3D('heart', 0.44)));
    const kimi = k.actor('kimi', 0.96).wear('tiara');
    const scr = k.thing('prop_book', 1.1);

    const A = cam([-0.8, 3.3, 10.2], [0.2, 1.2, 0], 38);
    const B = cam([0.8, 2.1, 7.2], [0.6, 1.35, 0.3], 34);

    return ({ t, T, hud }) => {
      roses.forEach((r, i) => r.scale.setScalar(Math.max(0.001, pop(t, K.princess + i * 0.05, 0.3))));
      const lift = eo(seg(t, K.always, K.always + 0.35));
      dome.position.y = 0.62 + lift * 3.6; setOp(dome, 0.22 * (1 - lift));

      const awake = t > K.married;
      // 躺姿精确贴合床面（y = 1.18 使旋转后下沿贴着 0.62 台面，头部落在枕头上）
      if (!awake) claude.set('claude_front_1').at(0.45, 1.18 + Math.sin(T * 1.6) * 0.012, 0.14).tilt(PI / 2).noShadow();
      else claude.act(t < K.married + 0.45 ? 'petri' : 'idle', T, K.married).at(-0.4, 0.64, 0.22).emote(t > 16.3 ? 'fx_sweat' : 'fx_exclaim', T);

      const lean = eo(seg(t, K.always, K.kiss)) * (1 - eo(seg(t, K.married, K.married + 0.3)));
      pr.position.set(lerp(6.4, 2.45, back(seg(t, K.prince, K.prince + 0.35))), 0.04, 1.35);
      pr.rotation.z = lean * 0.22; pr.rotation.y = -0.35;

      lp.visible = t > K.kiss && t < K.married + 0.42;
      lp.position.set(1.25, 2.15 + seg(t, K.kiss, K.married + 0.42) * 0.45, 1.3);
      lp.scale.setScalar(Math.max(0.01, pop(t, K.kiss, 0.2) * (1 + hit(t, K.kiss, 0.3) * 0.25)));
      hearts.forEach((h, i) => {
        const r = eo(seg(t, K.married, K.married + 0.7)) * 2.2, a = (i / 10) * TAU;
        h.position.set(0.2 + Math.cos(a) * r, 1.9 + Math.sin(a) * r * 0.7, 1.0);
        h.visible = t > K.married; setOp(h, 1 - seg(t, K.married + 0.5, K.married + 1.1));
      });

      const kOp = 1 - seg(t, 15.2, 15.6);
      kimi.act('think', T).at(-3.8, 0, 1.2).alpha(kOp);
      if (kOp < 0.1) scr.hide(); else scr.at(-3.35, 0.64, 1.32);

      hud.flash = hit(t, K.married, 0.15) * 0.38; hud.flashCol = '#ffe0f0';
      return glide(A, B, seg(t, K.pageB, K.pageC) * 0.72);
    };
  });

  /* ───── P3c（17.25–20.35s）：and live "happily ever after." —— 盛大童话镇婚礼与 THE END 落幕 ───── */
  shot('P3c', K.pageC, 20.35, 'day', k => {
    const town = k.shared('town', buildTown);
    const cx = 33, cz = 17;
    const set = weddingSet(k, cx, cz);
    return ({ t, hud }) => {
      useTown(k, town, 1, false);
      set(t);
      hud.shake = hit(t, K.theEnd + 0.32, 0.25) * 0.24;
      // 镜头起始拉到足够宽，所有宾客脚部与头顶都在安全框内
      const A = cam([cx - 0.2, 2.35, cz + 11.4], [cx, 2.35, cz - 1.5], 38);
      const B = cam([cx + 0.2, 2.95, cz + 13.8], [cx, 2.9, cz - 3.0], 40);
      return glide(A, B, seg(t, K.pageC, 20.35));
    };
  });

  /* ───── S0（20.35–21.50s）：Stop! —— 婚礼全场定格褪色，场记板高空合上，本鲸一指叫停，小克一脚踢飞纸板王子 ───── */
  shot('S0', 20.35, 21.5, 'day', k => {
    const town = k.shared('town', buildTown);
    const cx = 33, cz = 17;
    const set = weddingSet(k, cx, cz);
    const veil = k.add(new THREE.Mesh(new THREE.PlaneGeometry(46, 26), new THREE.MeshBasicMaterial({ color: 0x5c0636, transparent: true, opacity: 0, depthWrite: false })), cx, 3.5, cz + 3.1);
    const cl = clapper3D(); k.add(cl.g); cl.g.scale.setScalar(0.82);
    const wh = k.actor('whale', 1.2);
    const kicker = k.actor('claude', 1.05).wear('crown');
    const pr = k.add(prince3D()); pr.scale.setScalar(0.84);
    const stopBadge = txt('STOP!', 1.2, { font: FONT.hei, color: '#fff', stroke: '#0a0607', sw: 0.06, px: 200 });
    k.add(stopBadge, cx - 1.8, 4.15, cz + 4.8); stopBadge.rotation.z = 0.06;

    return ({ t, T, hud }) => {
      useTown(k, town, 1, false);
      set(K.stop, true);
      (veil.material as THREE.MeshBasicMaterial).opacity = 0.62 * eo(seg(t, K.stop, K.stop + 0.12));
      cl.hinge.rotation.z = t >= K.stop ? 0 : 0.6;
      // 场记板落在右上方天空，完全不挡任何宾客的脸
      cl.g.position.set(cx + 2.8, lerp(6.8, 3.05, eo(seg(t, 20.35, K.stop))) + hit(t, K.stop, 0.2) * -0.1, cz + 4.6);
      cl.g.rotation.z = -0.1;

      wh.set('whale_big_point').at(lerp(cx - 6.6, cx - 2.1, eo(seg(t, K.stop - 0.05, K.stop + 0.14))), 0.05, cz + 4.4).emote('fx_exclaim', T);
      kicker.act(t < K.kick ? 'idle' : 'hop', T, K.kick).at(cx - 0.45, 0.05, cz + 4.0);
      const kick = eo(seg(t, K.kick, K.kick + 0.55));
      pr.position.set(cx + 0.6 + kick * 7.8, 0.05 + Math.sin(kick * PI) * 3.4, cz + 3.8);
      pr.rotation.z = -kick * 3.2; pr.rotation.y = kick * 4;

      slam(stopBadge, t, K.stop, 1, 0.15, 2.5);
      hud.flash = hit(t, K.stop, 0.12) * 0.82;
      hud.shake = hit(t, K.stop, 0.3) * 0.4 + hit(t, K.kick, 0.2) * 0.22;
      hud.bars = 1.35;
      return cam([cx, 2.55, cz + 13.6 - eo(seg(t, K.stop, 21.5)) * 0.6], [cx, 2.4, cz + 2.2], 38, -0.025);
    };
  });

  /* ───── S1（21.50–23.25s）：I don't like that story. —— 哥特红丝绒剧场，三人逐拍质疑并划掉 THE END 讲台 ───── */
  shot('S1', 21.5, 23.25, 'stage', k => {
    k.add(disc(140, 0x2a1426));
    k.add(box(14, 0.35, 7, 0x5c3624), 0, -0.35, 0);
    // 两侧深红舞台帷幕与背后哥特彩窗
    for (const s of [-1, 1]) k.add(box(2.6, 10, 0.8, 0x8e1228), s * 6.8, 0, -2.5);
    k.add(stainedWindow3D(2.8, 5.4, 0x7a0e24), -2.2, 0.3, -4.2);
    k.add(stainedWindow3D(2.8, 5.4, 0x7a0e24), 2.2, 0.3, -4.2);
    k.add(spotCone(0.25, 3.0, 9.5, 0xffd0e0, 0.14), -1.6, 0, 0.2);
    k.add(spotCone(0.25, 2.4, 9.5, 0xfff0c8, 0.16), 2.8, 0, 0);

    // 讲台上的旧童话书《THE END》
    const lectern = k.add(new THREE.Group(), 2.8, 0, 0.1);
    put(lectern, cyl(0.28, 0.45, 1.35, PAL.woodD, 10), 0, 0, -0.2);
    const slab = scriptSlab3D('THE END', ['公主嫁给了王子', '从此以后', '幸福地生活在一起', '……全剧终'], 2);
    slab.scale.setScalar(0.86); slab.position.set(0, 2.35, 0); lectern.add(slab);
    const x1 = bar3D(-1.6, -1.6, 1.6, 1.6, 0.3, 0xe01b24, true); x1.position.set(0, 2.35, 0.25); lectern.add(x1);
    const x2 = bar3D(-1.6, 1.6, 1.6, -1.6, 0.3, 0xe01b24, true); x2.position.set(0, 2.35, 0.28); lectern.add(x2);

    const wh = k.actor('whale', 1.25);
    const cl = k.actor('claude', 1.15).wear('crown');
    const db = k.actor('doubao', 1.1).wear('hood');
    const km = k.actor('kimi', 1.0).wear('tiara');
    const scr = k.thing('prop_scroll', 1.0);
    const pages = many(10, i => k.add(box(0.55, 0.72, 0.02, i % 2 ? PAL.paper : PAL.white, 0.02)));

    return ({ t, T, hud }) => {
      const fall = ei(seg(t, 22.75, 23.18));
      lectern.position.set(2.8 + fall * 1.4, -fall * 2.2, 0.1 - fall * 2.5);
      lectern.rotation.z = -0.06 - fall * 0.85;
      lectern.rotation.x = -fall * 0.4;
      [x1, x2].forEach((x, i) => slam(x, t, K.story + 0.04 + i * 0.12, 1, 0.1, 1.9));

      // 五个词逐拍给动作反馈，不靠巨字压脸
      wh.act(t < K.like ? 'shake' : 'point', T, K.I).at(-1.8, 0, 0.85).lift(hit(t, K.I, 0.2) * 0.22 + hit(t, K.story, 0.2) * 0.28).emote('fx_anger', T);
      cl.act(t < K.dont ? 'idle' : 'shake', T, K.dont).at(-3.2, 0, 0.3).lift(hit(t, K.dont, 0.2) * 0.2);
      db.act(t < K.like ? 'tilt' : 'hop', T, K.like).at(-0.4, 0, 0.45).lift(hit(t, K.like, 0.2) * 0.22);
      km.act('nod', T, K.that).at(-4.5, 0, -0.8); scr.at(-4.1, 0.7, -0.65);

      pages.forEach((m, i) => {
        const kk = seg(t, 22.72 + rnd(i) * 0.1, 23.25);
        m.visible = kk > 0;
        m.position.set(2.8 + (rnd(i * 3) - 0.5) * 4.5 * kk, 2.2 + kk * 3.5 - kk * kk * 1.5, (rnd(i * 5) - 0.5) * 2.5);
        m.rotation.set(T * 4 + i, T * 3, i);
      });

      const zoom = eo(seg(t, K.I, K.story)) * 1.1;
      hud.bars = 1.3;
      hud.shake = hit(t, K.I, 0.15) * 0.12 + hit(t, K.dont, 0.15) * 0.14 + hit(t, K.like, 0.15) * 0.16 + hit(t, K.story, 0.25) * 0.38;
      hud.flash = hit(t, K.story, 0.12) * 0.4;
      return cam([0, 2.15, 10.6 - zoom], [0.1, 1.95, 0], 36, 0.015);
    };
  });

  /* ───── S2（23.25–24.50s）：We CAN CHANGE IT! —— 城堡前全员集结撕碎旧书页，纸雪漫天 ───── */
  shot('S2', 23.25, bt(47), 'magenta', k => {
    k.add(disc(160, 0x18041c));
    k.add(castle(), 0, 0, -28, 0, 1.15);
    const wh = k.actor('whale', 1.3);
    const db = k.actor('doubao', 1.2).wear('hood');
    const cl = k.actor('claude', 1.2).wear('crown');
    const gp = k.actor('gpt', 1.15);
    const pages = many(24, i => k.add(box(0.62, 0.82, 0.02, i % 3 ? PAL.paper : PAL.white, 0.02)));
    const ring1 = k.add(mesh(new THREE.TorusGeometry(2.6, 0.06, 6, 36), basic(0xffffff), 0), 0, 2.1, -0.8);
    const ring2 = k.add(mesh(new THREE.TorusGeometry(2.6, 0.05, 6, 36), basic(0xffd166), 0), 0, 2.1, -0.9);
    // 一行干净利落的鎏金高空标语，高居人物头顶之上
    const headline = txt('WE CAN CHANGE IT!', 0.92, { font: FONT.serif, weight: '900', color: '#fff4d2', stroke: '#2a0418', sw: 0.05, sp: 0.05 });
    k.add(headline, 0, 4.35, 0.4);

    return ({ t, T, hud }) => {
      const burst = t >= K.change;
      db.act('hop', T, K.we).at(-3.1, 0, 0.6).lift(hit(t, K.we, 0.25) * 0.35 + (burst ? 0.25 : 0));
      wh.act(burst ? 'point' : 'hop', T, K.can).at(-0.9, 0, 1.0).lift(hit(t, K.can, 0.25) * 0.42 + hit(t, K.change, 0.3) * 0.35).emote(burst ? 'fx_sparkle' : null, T);
      cl.act('hop', T, K.change).at(1.2, 0, 0.6).lift(hit(t, K.change, 0.3) * 0.38);
      gp.act('cast', T).at(3.4, 0.55 + Math.sin(T * 6) * 0.12, -0.4).flip().noShadow();

      slam(headline, t, K.change, 1, 0.14, 2.1);
      pages.forEach((m, i) => {
        const kk = seg(t, K.change - 0.05 + rnd(i) * 0.22, bt(47));
        m.visible = t > K.change - 0.05;
        m.position.set((rnd(i * 3) - 0.5) * 12, -0.2 + kk * (6.2 + rnd(i * 5) * 4), (rnd(i * 7) - 0.5) * 5);
        m.rotation.set(T * 3 + i, T * 4 + i, i);
      });
      ring1.visible = ring2.visible = burst;
      ring1.scale.setScalar(0.25 + eo(seg(t, K.change, bt(47))) * 2.2);
      ring2.scale.setScalar(0.2 + eo(seg(t, K.it, bt(47))) * 2.5);
      hud.bars = 1.3;
      hud.shake = hit(t, K.we, 0.15) * 0.16 + hit(t, K.can, 0.15) * 0.18 + hit(t, K.change, 0.3) * 0.42 + hit(t, K.it, 0.25) * 0.3;
      hud.flash = hit(t, K.change, 0.12) * 0.55;
      return cam([0, 2.5, 10.6 - seg(t, 23.25, bt(47)) * 0.8], [0, 2.45, 0], 36, -0.02);
    };
  });

  /* ───── IN（24.50–28.58s）：正式片头——四座哥特拱门真正逐拍独立点亮，片名高挂拱门上方夜空，第 54 拍烟花盛放 ───── */
  shot('IN', bt(47), bt(55), 'crimson', k => {
    k.add(disc(260, 0x260812));
    k.add(castle(), 0, 0, -28, 0, 1.35);
    const fwJ = [0, 1, 2, 3].map(j => burst3D(k.root, 20, [0xff6b8a, 0xffd166, 0x7fe3ff, 0xff7cc4][j]));
    const who = ['doubao', 'whale', 'claude', 'gpt'] as const;
    const litCols = [0xffe0e6, 0xd8f8ff, 0xfff2c8, 0xf2dcff];
    const arches = who.map((w, i) => {
      const g = new THREE.Group(); k.add(g);
      const x = -4.5 + i * 3.0, z = -Math.abs(i - 1.5) * 0.45 - 0.4;
      g.position.set(x, 0, z);
      const portal = archPortal3D(2.2, 3.85, 0x240c18, 0x22040a); g.add(portal);
      const a = k.actor(w, w === 'gpt' ? 1.05 : 1.18);
      if (w === 'doubao') a.wear('hood'); if (w === 'claude') a.wear('crown');
      return { g, portal, a, x, z, w, litCol: litCols[i] };
    });
    // 片名五字高悬在四座拱门之上的绯红夜空中（y = 5.45），完全不挡拱门与角色
    const chars = [...'逃离童话镇'].map((ch, i) => {
      const m = txt(ch, 1.45, { font: FONT.brush, color: '#ffffff', stroke: '#16090a', sw: 0.05, rough: true, px: 200 });
      k.add(m, -3.5 + i * 1.75, 5.45 + (i % 2 ? -0.1 : 0.1), 1.2);
      m.rotation.z = (rnd(i * 9) - 0.5) * 0.12;
      return m;
    });
    const en = txt('ESCAPE  FROM  FAIRY  TALE  TOWN', 0.24, { font: FONT.hei, color: '#ffe484', sp: 0.45 });
    k.add(en, 0, 4.45, 1.3);

    return ({ t, T, hud }) => {
      const burst = bt(54);
      fwJ.forEach((f, j) => f(t, burst + j * 0.12, -9 + j * 6, 11 + (j % 2) * 2, -22, 4.6));
      arches.forEach((c, i) => {
        const aTime = bt(47 + i), lit = t >= aTime;
        c.portal.userData.backMat.color.setHex(!lit ? 0x22040a : t >= burst ? PAL.mag : c.litCol);
        c.g.scale.setScalar(1 + hit(t, aTime, 0.28) * 0.09 + hit(t, burst, 0.3) * 0.06);
        if (!lit) c.a.hide();
        else {
          c.a.at(c.x, 0.14, c.z + 0.32).sil(t >= burst ? 0 : 1);
          if (c.w === 'gpt') c.a.act(t >= burst ? 'cast' : 'hover', T);
          else if (c.w === 'whale') c.a.act(t >= burst ? 'wave' : 'idle', T);
          else c.a.act(t >= burst ? 'hop' : 'idle', T);
        }
      });
      chars.forEach((m, i) => slam(m, t, bt(51) + i * BEAT * 0.5, 1 + hit(t, burst, 0.3) * 0.08, 0.15, 2.3));
      (en.material as THREE.Material).opacity = seg(t, bt(53.5), bt(54));
      let fl = hit(t, burst, 0.2) * 0.6;
      for (let i = 0; i < 4; i++) fl += hit(t, bt(47 + i), 0.12) * 0.22;
      hud.flash = fl; hud.flashCol = t >= burst ? '#fff' : '#ff2a4a';
      hud.shake = hit(t, burst, 0.3) * 0.32 + hit(t, bt(51), 0.2) * 0.14;
      return cam([Math.sin(T * 0.7) * 0.35, 3.45, lerp(15.2, 12.6, seg(t, bt(47), bt(55)))], [0, 3.15, 0], 36, Math.sin(T * 0.9) * 0.012);
    };
  });
}
export const _u1 = [bubble3D, heart3D, stick3D, TAU];
