import * as THREE from 'three';
import {
  FONT, Kit, PI, TAU, back, ball, basic, box, cam, cone, cyl, disc, eio, eo, ei, glide, glowMat, hit, lerp, many, mesh,
  pop, put, rnd, seg, setOp, shot, slam, sprite3D, toon, txt,
} from './engine';
import {
  PAL, bar3D, blade3D, bottle3D, bubble3D, cauldron3D, heart3D, hunter3D, musicStage3D, prince3D, scriptSlab3D, shards3D,
  signpost3D, spotCone, tag3D, wolf3D,
} from './props';
import {
  backdropHills, flower, hourglass, house, mushroom, paperBoat, pine, riceBowl, rock, straightRiver, tree,
} from './sets3d';
import { beatSq } from './shots1';

function cake3D(c = 0xff9ad0) {
  const g = new THREE.Group();
  put(g, cyl(0.11, 0.08, 0.12, 0xe8b46a, 8), 0, 0, 0);
  put(g, ball(0.12, c, true, 0.02), 0, 0.14, 0);
  put(g, ball(0.045, 0xe63946, true, 0.015), 0, 0.27, 0);
  return g;
}

function ribs3D(k: { add: <T extends THREE.Object3D>(o: T, x?: number, y?: number, z?: number) => T }, n = 6, col = 0x5c1822) {
  return many(n, i => {
    const m = mesh(new THREE.TorusGeometry(2.9 + i * 0.12, 0.14, 6, 20, PI), toon(col), 0.04);
    return k.add(m, 0, 0.2, -1.0 - i * 1.15);
  });
}

function seaHorizon(k: { add: <T extends THREE.Object3D>(o: T, x?: number, y?: number, z?: number) => T }, sun = true) {
  k.add(disc(500, 0x2b6fe0, -0.05));
  const rv = straightRiver(120, 48, 0, -20, 0.02, 0x35a7e8, 0x1a4ea8); k.add(rv.mesh);
  if (sun) {
    k.add(new THREE.Mesh(new THREE.SphereGeometry(5.5, 22, 14), basic(0xffe08a)), 0, 5.2, -52);
    k.add(sprite3D('glow', 24, 0xffd07a, true, 0.55), 0, 5.2, -51);
  }
  const pal = new THREE.Group(); k.add(pal, 14, 0, -56);
  put(pal, cyl(5.5, 6.2, 2.8, 0xffc233, 14), 0, 0, 0);
  put(pal, ball(3.8, 0xffd166), 0, 4.4, 0);
  put(pal, cone(0.6, 3.8, 0xfff3b0, 8), 0, 7.6, 0);
  for (const x of [-5.2, 5.2]) {
    put(pal, cyl(0.9, 1.1, 6.2, 0xffc233, 10), x, 0, 0);
    put(pal, ball(1.2, 0xffd166), x, 6.6, 0);
  }
  k.add(sprite3D('glow', 32, 0xffd98a, true, 0.45), 14, 5, -54);
  return rv;
}

/** 吐槽镜头：八音盒小舞台上的「夸张 / 荒诞」——彩纸炸开或整座舞台倾斜倒转，字牌作为顶部舞台匾额绝不挡角色 */
function quip3D(id: string, a: number, b: number, tBig: number, small: string, big: string, mode: 'inflate' | 'flip', whaleFrame: string) {
  shot(id, a, b, 'stage', k => {
    k.add(disc(90, 0x2a1426));
    const stg = k.add(musicStage3D(), 0, 0, 0);
    for (const s of [-1, 1]) k.add(box(3.6, 9, 0.6, 0x9c2a3a), s * 6.3, 0, -2.6);
    k.add(box(18, 9, 0.4, 0x3a0e24), 0, 0, -4.4);
    k.add(spotCone(0.3, 3.0, 9, 0xfff0d0, 0.16), 0, 0.8, 0);
    const wh = k.actor('whale', 1.15);
    const co = mode === 'inflate' ? k.actor('doubao', 1.0).wear('hood') : k.actor('claude', 1.0).wear('crown');
    const prop = k.thing(mode === 'inflate' ? 'prop_basket' : 'prop_teacup', 1.4);
    // 顶部舞台匾额标语（固定在人物头顶上方 y = 3.95，绝不压脸）
    const sm = txt(small, 0.46, { font: FONT.hei, color: '#fff', sp: 0.22 }); k.add(sm, -2.55, 4.0, 0.8);
    const bg = [...big].map((ch, i) => {
      const m = txt(ch, 1.05, { font: FONT.hei, color: mode === 'inflate' ? '#ffd166' : '#ff7cc4', stroke: '#0b0a0c', sw: 0.05, px: 180 });
      k.add(m, -0.4 + i * 1.35, 3.95, 0.9); return m;
    });
    const bits = shards3D(16, [0xffd166, 0xffffff, 0xff7cc4], 0.16); bits.forEach(m => k.add(m));
    const popT = tBig + 0.25;
    return ({ t, T, hud }) => {
      stg.userData.top.rotation.y = T * (mode === 'flip' ? 0.6 + seg(t, tBig, tBig + 0.3) * 3.5 : 0.85);
      wh.set(whaleFrame).at(-1.35, 0.8, 0.3).emote('fx_sweat', T);
      co.act('tilt', T, a).at(1.35, 0.8, 0.3).flip();
      prop.at(mode === 'inflate' ? 1.75 : 1.0, mode === 'inflate' ? 1.05 : 1.75 + Math.sin(T * 6) * 0.08, 0.45);
      slam(sm, t, a + 0.05, 1, 0.12, 1.6);
      bg.forEach((m, i) => {
        const t0 = tBig + i * 0.06;
        if (mode === 'inflate') {
          m.visible = t >= t0;
          const inf = seg(t, t0, popT), after = t >= popT;
          const sc = after ? 1 + hit(t, popT, 0.35) * 0.25 * Math.sin((t - popT) * 55) : 0.25 + inf * 0.95 + Math.sin(T * 40) * 0.03 * inf;
          m.scale.set(sc * (after ? 1 : 1 + inf * 0.1), sc, 1);
          (m.material as THREE.Material).opacity = 1;
        } else {
          slam(m, t, t0, 1, 0.13, 1.9);
          m.rotation.z = (i ? 0.06 : -0.05) + eo(seg(t, t0, t0 + 0.3)) * PI;
          m.position.y = 3.95 + Math.sin((t - t0) * 9 + i) * 0.06 * seg(t, t0, t0 + 0.3);
        }
      });
      bits.forEach((m, i) => {
        const kk = seg(t, popT, popT + 0.6), ang = rnd(i * 3) * TAU;
        m.visible = mode === 'inflate' && kk > 0 && kk < 1;
        m.position.set(Math.cos(ang) * kk * 3.2, 3.6 + Math.sin(ang) * kk * 2.0 - kk * kk, 1.2); m.rotation.set(kk * 9, kk * 7, i);
      });
      hud.bars = 1.25;
      hud.shake = hit(t, tBig, 0.2) * 0.22 + (mode === 'inflate' ? hit(t, popT, 0.25) * 0.35 : 0);
      hud.flash = mode === 'inflate' ? hit(t, popT, 0.1) * 0.35 : 0;
      return cam([0, 2.7, 9.4], [0, 2.5, 0], 36, mode === 'flip' ? lerp(-0.02, 0.24, eo(seg(t, tBig, tBig + 0.35))) : -0.02);
    };
  });
}

export function reg2() {
  /* ───── V1a：小红帽迷失在森林 提着糕点篮（纯粹绘本 3D 森林景深，无遮挡巨字） ───── */
  shot('V1a', 28.58, 32.5, 'forest', k => {
    k.add(disc(220, 0x2f6b4f));
    k.add(box(70, 0.05, 1.9, 0xf6e2b3, 0), 0, 0.01, 0);
    const rv = straightRiver(80, 3.8, 1, -4.4, 0.05); k.add(rv.mesh);
    const trees: THREE.Object3D[] = [];
    for (let i = 0; i < 42; i++) {
      const tr = i % 3 ? pine(2.8 + rnd(i) * 2.8, i % 2 ? 0x1f6b55 : 0x17805f) : tree(2.3 + rnd(i) * 1.3, 0x3aa86a, i);
      k.add(tr, -22 + i * 1.05 + rnd(i * 3) * 0.6, 0, (i % 4 === 0 ? -7.4 : -1.5) - rnd(i * 7) * 8);
      trees.push(tr);
    }
    for (let i = 0; i < 8; i++) {
      const tr = pine(1.7 + rnd(i) * 0.7, 0x124739);
      k.add(tr, -9 + i * 2.8, 0, 2.4 + rnd(i) * 0.4); tr.userData.front = 1; trees.push(tr);
    }
    many(7, i => k.add(mushroom(0.45 + rnd(i) * 0.3, 0xe63946), -6 + i * 2.1, 0, -1.2 - rnd(i) * 0.6));
    const flies = many(14, () => k.add(sprite3D('glow', 0.32, 0xe0ff9a, true)));

    const sign = k.add(signpost3D(), 0.95, 0, -1.05);
    const boat = k.add(paperBoat(), 0, 0.1, -4.4, 0, 0.75);
    const wh = k.actor('whale');
    const db = k.actor('doubao').wear('hood');
    const gem = k.actor('gemini').wear('bow');
    const basket = k.thing('prop_basket');
    const cakes = [0xff9ad0, 0xffffff, 0xffd166].map(c => k.add(cake3D(c)));

    return ({ t, T, bt, hud }) => {
      const A = t < 30.0, B = t >= 30.0 && t < 30.54;
      let x: number;
      if (A) {
        x = lerp(-2.8, -0.5, seg(t, 28.58, 29.3));
        if (t < 29.3) db.walkBy(x + 2.8).at(x, 0, 0.15);
        else db.act('tilt', T, 29.3).at(x, 0, 0.15).flip(t > 29.62 && t < 29.85).emote('fx_question', T);
        gem.act(t > 29.3 ? 'choose' : 'lookaround', T, 29.3).at(lerp(0.8, 1.65, seg(t, 28.58, 29.3)), 0, -0.6).flip();
      } else {
        x = -0.5 + Math.max(0, t - 30.54) * 0.65;
        db.walkBy(x + 0.5).at(x, 0, 0.15);
        gem.act('idle', T).at(1.7 + eo(seg(t, 30.54, 31.3)) * 0.35, 0, -1.0).flip();
      }
      const bx = x + 0.42, by = 0.35 + Math.abs(Math.sin(T * 6)) * 0.06;
      basket.at(bx, by, 0.25);

      const wx = lerp(-4.5, 2.5, seg(t, 28.58, 32.5));
      boat.position.set(wx, 0.1 + Math.sin(T * 2.4) * 0.04, -4.4);
      wh.act('wave', T).at(wx, 0.4, -4.4).noShadow().sq(beatSq(bt, 0.04));

      sign.userData.a1.rotation.y = t > 29.3 ? (t - 29.3) * 11 : 0.2;
      sign.userData.a2.rotation.y = t > 29.3 ? -(t - 29.3) * 14 : -0.3;
      sign.visible = A;
      trees.forEach(tr => { tr.scale.y = B ? 1 + eo(seg(t, 30.0, 30.5)) * 0.55 : 1; tr.visible = !(tr.userData.front && !B); });
      flies.forEach((s, i) => { s.position.set(-7 + rnd(i) * 14 + Math.sin(T * 0.8 + i) * 0.5, 0.8 + rnd(i + 3) * 2.6, -3 + rnd(i + 6) * 4); setOp(s, 0.4 + 0.45 * Math.sin(T * 2.4 + i)); });

      [31.08, 31.34, 31.6].forEach((tt, i) => {
        const c = cakes[i]; c.visible = t > tt;
        const kk = back(seg(t, tt, tt + 0.22));
        c.position.set(bx - 0.1 + i * 0.14, by + 0.28 + kk * 0.22 + hit(t, tt, 0.3) * 0.12, 0.28 + i * 0.02);
        c.rotation.z = (i - 1) * 0.25;
      });

      if (A) return cam([x + 0.7, 1.45, 5.9], [x + 0.35, 1.15, 0], 35, t > 29.3 ? Math.sin((t - 29.3) * 9) * 0.05 : 0);
      if (B) { hud.shake = hit(t, 30.0, 0.25) * 0.25; return cam([0, 11.4 - seg(t, 30, 30.54) * 1.5, 10.2], [0, 1.4, -2.2], 42); }
      hud.shake = (hit(t, 31.08, 0.15) + hit(t, 31.6, 0.15)) * 0.06;
      return cam([x + 1.1, 1.25, 4.45 - seg(t, 30.54, 32.5) * 0.35], [bx - 0.1, 1.0, 0.2], 35);
    };
  });

  /* ───── V1b：外婆的叮咛是你要乖巧与和善 ───── */
  shot('V1b', 32.5, 36.45, 'day', k => {
    k.add(disc(240, 0x7fcf66)); backdropHills(k, 0x79b98a, 0x6aa9c9);
    k.add(house(3.2, 2.3, 2.6, 0xf6e6c4, 0xb5473c, true), 3.3, 0, -1.9, -0.35);
    many(14, i => k.add(i % 2 ? tree(3.0 + rnd(i), 0x4fb85a, i) : pine(3.5 + rnd(i) * 2, 0x2f7a55), -14 + i * 2.1, 0, -4.5 - rnd(i * 3) * 6));
    many(12, i => k.add(flower([0xff7aa8, 0xffd166, 0xffffff][i % 3], 0.4), -6 + i * 1.1, 0, 1.6 + rnd(i) * 1.2));
    k.add(riceBowl(0.18, 0x3d7fd9), 1.9, 0.65, -0.9);
    k.add(box(0.8, 0.65, 0.6, 0xb9824f), 1.9, 0, -0.9);

    const km = k.actor('kimi').wear('tiara');
    const scr = k.thing('prop_scroll');
    const db = k.actor('doubao').wear('hood');
    const wh = k.actor('whale');
    const bub = bubble3D('出门在外，要听话', 0.26); k.add(bub);
    const t1 = k.add(tag3D('乖巧')), t2 = k.add(tag3D('和善'));
    const s1 = k.add(cyl(0.02, 0.02, 6, 0xffffff, 5, 0)), s2 = k.add(cyl(0.02, 0.02, 6, 0xffffff, 5, 0));

    return ({ t, T, bt, hud }) => {
      const tug = eo(seg(t, 35.6, 35.9));
      const kmOp = 1 - seg(t, 35.4, 35.85);
      km.act(t < 33.14 ? 'idle' : t < 34.14 ? 'think' : 'nod', T, 34.14).at(1.3, 0, 0).flip().alpha(kmOp).sq(beatSq(bt, 0.03));
      if (kmOp < 0.1) scr.hide(); else scr.at(0.95, 0.55, 0.15);
      db.act(t < 34.14 ? 'idle' : t < 35.0 ? 'surprise' : 'bow', T, t < 35 ? 34.14 : 35.0).at(-1.25, 0, 0.1).lift(tug * 0.18);
      wh.act('shake', T).at(-4.1, 0, -2.1).emote('fx_gloom', T);

      bub.position.set(0.65, 2.32, 0.3);
      bub.visible = t > 33.14 && t < 34.14;
      bub.scale.setScalar(Math.max(0.01, pop(t, 33.14) * (1 - seg(t, 34.05, 34.14))));

      // 乖巧 / 和善两块提线木偶牌分挂豆包左右两侧（彻底避开脸部）
      const P = [[-2.35, 1.2, 34.14, -0.14], [-0.15, 0.98, 35.0, 0.14]];
      [t1, t2].forEach((tg, i) => {
        const p = P[i]; slam(tg, t, p[2], 0.62, 0.14, 2.2);
        tg.position.set(p[0], p[1] + tug * 0.18 + Math.sin(T * 3 + i) * 0.02, 0.25);
        tg.rotation.z = p[3] + Math.sin(T * 2.5 + i) * 0.04;
        const st = i ? s2 : s1; st.visible = t > p[2]; st.position.set(p[0], p[1] + 0.4 + tug * 0.18, 0.23);
      });

      hud.shake = (hit(t, 34.14, 0.25) + hit(t, 35.0, 0.25)) * 0.25;
      const z = eio(seg(t, 33.5, 34.14));
      return cam([lerp(0.2, -1.15, z), lerp(1.5, 1.3, z), lerp(7.6, 5.3, z) - seg(t, 34.14, 36.4) * 0.25],
        [lerp(0.1, -1.2, z), lerp(1.15, 1.1, z), 0], 35);
    };
  });

  /* ───── V1c：狼的肚腹里（月盘衬出亮灰毛领大灰狼 → 张嘴把小红帽吸进去 → 狼腹透视窗亮起 → 镜头冲进狼腹） ───── */
  shot('V1c', 36.45, 38.35, 'wolfMoon', k => {
    k.add(disc(160, 0x1c2448));
    k.add(new THREE.Mesh(new THREE.CircleGeometry(4.6, 48), basic(0xfff1c8)), 3.2, 5.0, -16);
    k.add(sprite3D('glow', 19, 0xffe9b0, true, 0.5), 3.2, 5.0, -15.8);
    many(18, i => k.add(pine(3.4 + rnd(i) * 2.8, i % 2 ? 0x18204a : 0x111838), -17 + i * 2.0 + rnd(i * 3) * 0.7, 0, -7.5 - rnd(i * 7) * 3.5));
    many(5, i => k.add(rock(0.45 + rnd(i) * 0.35, 0x2c345e, i), -7 + i * 3.4, 0.1, -3.4 - rnd(i) * 0.8));

    const S = 1.55, WX = 1.65, WZ = -1.7;
    const wf = wolf3D(0x7c86ad, 0xff2d4a, 0xdce2f8); k.add(wf, WX, 0, WZ); wf.scale.setScalar(S);
    // 肚腹透视窗：位于狼身前表面之外，咽下后弹出，展示缩在狼腹中的小红帽
    const belly = new THREE.Group(); wf.add(belly); belly.position.set(0.75, 1.15, 1.04);
    const win = new THREE.Mesh(new THREE.CircleGeometry(0.82, 40), basic(0x5e0812)); win.scale.set(1.3, 0.9, 1); belly.add(win);
    const inner = new THREE.Mesh(new THREE.CircleGeometry(0.68, 40), basic(0xb81c2a)); inner.scale.set(1.3, 0.9, 1); inner.position.z = 0.006; belly.add(inner);
    for (let i = 0; i < 3; i++) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 4, 20, PI), basic(0xffd2d8));
      r.position.set(-0.52 + i * 0.52, -0.42, 0.012); r.scale.set(0.42, 1.05, 1); belly.add(r);
    }

    const db = k.actor('doubao').wear('hood');
    const mini = k.actor('doubao', 0.42).wear('hood');
    const wh = k.actor('whale');
    const basket = k.thing('prop_basket');
    const swirl = many(10, i => k.add(sprite3D('star', 0.36, i % 2 ? 0xffd166 : 0xff7cc4, true)));

    return ({ t, T, bt, hud }) => {
      const s = S * (0.8 + 0.2 * back(seg(t, 36.54, 36.86)));
      wf.scale.setScalar(s);
      wf.position.set(WX, hit(t, 36.54, 0.35) * 0.3, WZ);
      const open = eo(seg(t, 37.42, 37.6)) * (1 - eo(seg(t, 37.84, 37.96)));
      wf.userData.jaw.rotation.z = -0.28 - open * 0.82 - Math.sin(T * 5) * 0.06 - bt.pulse * 0.08;
      wf.userData.head.rotation.z = open * 0.16 - hit(t, 36.54, 0.4) * 0.14;

      const suck = ei(seg(t, 37.42, 37.9));
      const mx = WX - s * 2.0, my = s * 1.72, mz = WZ + 0.6;
      if (t < 37.9) {
        db.act(t < 36.54 ? 'idle' : 'surprise', T, 36.54)
          .at(lerp(-2.7, mx, suck), lerp(0, my, suck), lerp(0.7, mz, suck))
          .size(1 - suck * 0.72).tilt(suck * 4.2).emote(suck < 0.15 ? 'fx_exclaim' : null, T);
        basket.at(lerp(-2.28, mx, suck), lerp(0.36, my, suck), lerp(0.8, mz, suck)).size(1 - suck * 0.72);
      } else { db.hide(); basket.hide(); }

      swirl.forEach((sp, i) => {
        const kk = seg(t, 37.42, 37.92), ang = i * 0.63 + T * 9;
        sp.visible = kk > 0 && kk < 1;
        sp.position.set(lerp(-2.5, mx, kk) + Math.cos(ang) * (1 - kk) * 1.1, lerp(0.9, my, kk) + Math.sin(ang) * (1 - kk) * 0.8, mz + 0.2);
        setOp(sp, Math.sin(kk * PI));
      });

      const bw = pop(t, 37.9, 0.22);
      belly.visible = t >= 37.9; belly.scale.setScalar(Math.max(0.001, bw));
      const bx = WX + s * 0.75, by = s * 1.15, bz = WZ + s * 1.04 + 0.06;
      if (t >= 37.96) mini.act('surprise', T, 37.96).at(bx, by - 0.4, bz).emote('fx_exclaim', T).noShadow();
      else mini.hide();

      const wOp = 1 - seg(t, 37.92, 38.05);
      wh.act(t < 37.42 ? 'surprise' : 'point', T, 36.54).at(-4.6, 0, -0.5).alpha(wOp).emote('fx_anger', T);

      hud.shake = hit(t, 36.54, 0.35) * 0.3 + hit(t, 37.9, 0.25) * 0.25;
      hud.flash = hit(t, 37.9, 0.12) * 0.35; hud.flashCol = '#ff2a4a';
      const push = eio(seg(t, 37.95, 38.35));
      const z0 = 9.8 - seg(t, 36.45, 37.9) * 0.8;
      return cam([lerp(0.35, bx, push), lerp(2.2, by + 0.05, push), lerp(z0, bz + 3.2, push)],
        [lerp(0.55, bx, push), lerp(2.1, by, push), lerp(-0.8, bz, push)], lerp(38, 34, push));
    };
  });

  /* ───── V1c2：哦 一片 黑暗（狼腹之内：深红穹顶 + 身后肋骨拱廊逐根点亮 + 远处狼心跳动 + 孤灯渐灭） ───── */
  shot('V1c2', 38.35, 40.05, 'belly', k => {
    k.add(disc(70, 0x33060e));
    const dome = new THREE.Mesh(new THREE.SphereGeometry(8, 30, 16, 0, TAU, 0, PI / 2), new THREE.MeshToonMaterial({ color: 0x5a0d1a, side: THREE.BackSide }));
    k.add(dome, 0, 0, -1.5);
    const ribs = many(5, i => k.add(mesh(new THREE.TorusGeometry(3.2 + i * 0.12, 0.15, 6, 24, PI), toon(0xe9cfc6), 0.035), 0, 0.02, -1.5 - i * 1.15));
    const heart = k.add(sprite3D('heart', 1.35, 0xffffff, false), 2.8, 3.2, -5.2);
    const sp = k.add(spotCone(0.2, 2.0, 7, 0xffa0aa, 0.17), 0, 0, 0.4);
    const db = k.actor('doubao').wear('hood');
    const lamp = k.add(sprite3D('glow', 1.45, 0xffb05a, true, 0.72), 0.52, 0.95, 0.78);

    return ({ t, T, hud }) => {
      const dark = eio(seg(t, 39.36, 39.92));
      const beat = hit(t, 38.62, 0.4) + hit(t, 39.36, 0.45);
      ribs.forEach((m, i) => { m.visible = t > 38.62 + i * 0.07; m.scale.setScalar(1 + beat * 0.035 + Math.sin(T * 2.4 + i) * 0.012); });
      dome.scale.setScalar(1 + beat * 0.02);
      heart.scale.setScalar(1.35 * (1 + beat * 0.45)); setOp(heart, 0.85 * (1 - dark * 0.55));
      db.act(t < 38.62 ? 'surprise' : 'bow', T, 38.4).at(0, 0, 0.4).sil(dark * 0.85, 0x090204).emote(dark < 0.4 ? 'fx_gloom' : null, T);
      setOp(lamp, (1 - dark * 0.78) * (0.65 + Math.sin(T * 9) * 0.08));
      sp.scale.set(1 - dark * 0.82, 1, 1 - dark * 0.82);
      (sp.material as THREE.Material).opacity = 0.17 * (1 - dark);
      hud.flash = (1 - seg(t, 38.35, 38.62)) * 0.82; hud.flashCol = '#7a0c18';
      hud.fade = dark * 0.4;
      return cam([0, 2.0, lerp(7.0, 8.2, seg(t, 38.35, 40.05))], [0, 1.85, 0], 36);
    };
  });

  quip3D('V1x', 40.05, 40.95, 40.6, '多么', '夸张', 'inflate', 'whale_big_point');

  /* ───── V1d：剧本说：要等待 猎人来 剖开 这 磨难（3D 剧本石板 + 翻转金沙漏 + 裂缝裂开见天光与狐狸审计） ───── */
  shot('V1d', 40.95, 44.75, 'cave', k => {
    k.add(disc(120, 0x100408));
    k.add(new THREE.Mesh(new THREE.PlaneGeometry(8, 11), basic(0xffe8f4)), 2.8, 2.8, -4.4);
    const hu = hunter3D(0x1e1424); hu.scale.setScalar(1.0); k.add(hu, 3.0, 0.0, -3.5);
    const dL = k.add(box(7, 10, 0.4, 0x0b0305), -0.8, 0, -3.0);
    const dR = k.add(box(7, 10, 0.4, 0x0b0305), 6.4, 0, -3.0);
    const rb = ribs3D(k, 3, 0x4a0c16); rb.forEach((m, i) => m.position.set(1.6, 0.2, -0.95 - i * 0.68));

    const hg = hourglass(1.05, 0xf2c14e, 0x8a5a3c); k.add(hg.g, -0.1, 0.02, 0.35);
    const db = k.actor('doubao').wear('hood');
    const wh = k.actor('whale');
    const zai = k.actor('zai');
    const slab = scriptSlab3D('剧 本', ['第一幕 · 森林', '小红帽：迷路。', '大灰狼：吞下她。', '小红帽：等待。', '猎人：剖开，救出。'], 3);
    k.add(slab);
    const slash = k.add(bar3D(-0.5, -2.5, 0.5, 2.5, 0.14, 0xffffff, true), 2.8, 2.5, -2.2);

    return ({ t, T, hud }) => {
      const open = eo(seg(t, 42.8, 43.25));
      dL.position.x = 2.8 - 3.6 - open * 1.45; dR.position.x = 2.8 + 3.6 + open * 1.45;
      hu.position.y = lerp(-3.5, 0.0, back(seg(t, 42.36, 42.8))); hu.visible = open > 0;
      zai.act('alert', T, 42.8).at(2.05, 0, -3.25).alpha(open);
      rb.forEach((m, i) => { m.position.set(1.6, 0.2, -0.95 - i * 0.68); m.scale.x = 1 + open * 0.18 * i; });

      slab.position.set(-3.75, 2.45 + Math.sin(T * 2) * 0.05, 0.55); slab.rotation.set(0, 0.28, 0.04);
      slam(slab, t, 41.0, 0.88, 0.18, 2.0);
      slash.visible = t > 42.78 && t < 43.05; slash.scale.y = eo(seg(t, 42.78, 42.9));

      db.act(t < 42.8 ? 'idle' : t < 43.58 ? 'surprise' : 'tilt', T, 42.8).at(1.25, 0, 0.25).sil(0.35 * (1 - open));
      wh.act('point', T).at(-1.35, 0, 0.35).emote('fx_anger', T);
      hg.g.visible = t > 41.2;
      if (t < 41.8) hg.set(seg(t, 41.0, 41.8) * 0.8, T, true);
      else if (t < 42.3) hg.flip(seg(t, 41.8, 42.3), 0.8, T);
      else hg.set(0.2 + seg(t, 42.3, 44.75) * 0.65, T, true);

      hud.flash = hit(t, 42.8, 0.2) * 0.72;
      hud.shake = hit(t, 42.8, 0.3) * 0.35 + hit(t, 43.58, 0.25) * 0.25;
      return cam([0, 2.2, 9.9 - seg(t, 41, 44.75) * 0.65], [0, 2.1, 0], 35);
    };
  });

  /* ───── V2a：小美人鱼（深海珍珠拱门上浮，Kimi 贝壳目送，视角留足边界不裁角色） ───── */
  shot('V2a', 44.75, 45.88, 'sea', k => {
    k.add(disc(120, 0x1e6088, -3));
    const surf = straightRiver(140, 14, 1, 0, 6.2); k.add(surf.mesh);
    many(6, i => {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 13), glowMat(0xbff4ff, 0.14, true));
      s.rotation.z = 0.28; k.add(s, -5 + i * 2.1, 2.5, -2 - (i % 3));
    });
    const weeds = many(14, i => k.add(cone(0.14, 1.4 + rnd(i) * 1.5, i % 2 ? 0x2f9f6a : 0x3fbf7a, 5), -7 + i * 1.05, -2.5, -2.4 - rnd(i + 2) * 2.5));
    many(5, i => k.add(rock(0.6 + rnd(i) * 0.5, 0x4a7f9a, i), -6 + i * 3.0, -2.3, -1.8));
    k.add(mesh(new THREE.TorusGeometry(2.3, 0.22, 8, 26, PI), toon(0xffe6f2), 0.04), 0.2, -1.8, -1.4);
    many(9, i => { const a = (i / 8) * PI; k.add(ball(0.2, 0xffffff, false, 0.02), 0.2 + Math.cos(a) * 2.3, -1.8 + Math.sin(a) * 2.3, -1.15); });
    const sh = k.add(ball(0.85, 0xffb3cf), 3.1, -2.2, -0.9); sh.scale.set(1.2, 0.45, 1);

    const wh = k.actor('whale', 1.2).wear('tail');
    const km = k.actor('kimi', 0.92).wear('tiara');
    const bub = many(24, () => k.add(sprite3D('bubble', 0.28)));

    const A = cam([0, 0.2, 8.6], [0.2, 0.4, 0], 38), B = cam([0, 2.1, 7.8], [0, 2.2, 0], 38);
    return ({ t, u, T, bt }) => {
      wh.set('whale_big_idle').at(Math.sin(T * 3) * 0.22, lerp(-1.3, 1.9, eio(seg(t, 44.75, 45.88))), 0)
        .tilt(Math.sin(T * 4) * 0.12).noShadow().sq(beatSq(bt, 0.04));
      km.act('nod', T).at(3.1, -1.85, -0.8).flip().alpha(1 - seg(t, 45.0, 45.28));
      weeds.forEach((w, i) => { w.rotation.z = Math.sin(T * 1.5 + i) * 0.14; });
      bub.forEach((b, i) => {
        const ph = (T * (0.28 + rnd(i) * 0.2) + rnd(i + 1)) % 1;
        b.position.set(-5 + rnd(i + 2) * 10 + Math.sin(ph * 8 + i) * 0.2, -2.5 + ph * 8, -2 + rnd(i + 3) * 3.5);
        setOp(b, Math.sin(ph * PI));
      });
      return glide(A, B, u);
    };
  });

  /* ───── V2a2：浮上海面 歌声多璀璨（落日金殿海面 + 音符与璀璨星海，去掉多余大字） ───── */
  shot('V2a2', 45.88, 48.85, 'dusk', k => {
    seaHorizon(k, true);
    many(4, i => k.add(rock(0.8 + rnd(i) * 0.6, 0x5a6082, i), -4.5 + i * 3.2, 0.05, -3.5 - rnd(i) * 2));
    const wh = k.actor('whale', 1.32).wear('tail');
    const boat = k.add(paperBoat(), 3.4, 0.08, 0.4, 0.2, 0.72);
    const cl = k.actor('claude', 0.9).wear('crown');
    const db = k.actor('doubao', 0.9).wear('hood');

    const spl = k.add(mesh(new THREE.RingGeometry(0.8, 1.0, 32).rotateX(-PI / 2), glowMat(0xffffff, 0.8)), -0.8, 0.12, 0);
    const drops = many(14, () => k.add(ball(0.08, 0xdff6ff, false, 0.015)));
    const notes = many(12, () => k.add(sprite3D('note', 0.5)));
    const stars = many(32, () => k.add(sprite3D('star', 0.48, 0xfff2a8, true)));

    return ({ t, u, T, bt, hud }) => {
      const up = back(seg(t, 45.88, 46.4));
      wh.set(t < 46.92 ? 'whale_big_idle' : 'whale_big_wave').at(-0.9, lerp(-2.2, -0.25, up) + Math.sin(T * 2.4) * 0.05, 0.2)
        .noShadow().sq(beatSq(bt, 0.04));

      const bx = lerp(4.0, 2.3, u);
      boat.position.set(bx, 0.08 + Math.sin(T * 2.2) * 0.04, 0.3); boat.rotation.z = Math.sin(T * 1.8) * 0.04;
      cl.act('hop', T).at(bx - 0.38, 0.36 + Math.sin(T * 2.2) * 0.04, 0.3).noShadow().flip();
      db.act('hop', T + 0.2).at(bx + 0.38, 0.36 + Math.sin(T * 2.2) * 0.04, 0.38).noShadow().flip();

      spl.scale.setScalar(0.5 + eo(seg(t, 46.0, 47.2)) * 3.8);
      (spl.material as THREE.Material).opacity = 1 - seg(t, 46.0, 47.2);
      drops.forEach((d, i) => {
        const kk = seg(t, 46.0, 46.9), a = i * 0.45;
        d.position.set(-0.9 + Math.cos(a) * kk * 2.2, 0.2 + Math.sin(kk * PI) * (1.5 + rnd(i)), Math.sin(a) * kk * 1.2);
        d.visible = kk > 0 && kk < 1;
      });
      notes.forEach((n, i) => {
        const ph = ((T - 46.92) * 0.6 + i / 12) % 1;
        n.visible = t > 46.92;
        n.position.set(-0.9 + Math.sin(ph * 6 + i) * 1.5, 1.4 + ph * 2.8, 0.2 + Math.cos(i) * 0.6);
        setOp(n, t > 46.92 ? Math.sin(ph * PI) : 0);
      });
      stars.forEach((st, i) => {
        const a = rnd(i * 3) * TAU, kk = eo(seg(t, 47.68 + rnd(i) * 0.15, 48.5)), R = 1.2 + rnd(i * 5) * 4.8;
        st.visible = t > 47.68;
        st.position.set(-0.4 + Math.cos(a) * R * kk, 1.9 + Math.sin(a) * R * kk * 0.62, -0.5 + rnd(i) * 0.6);
        setOp(st, t > 47.68 ? 0.5 + 0.5 * Math.sin(T * 9 + i * 2) : 0);
      });
      hud.flash = hit(t, 47.68, 0.25) * 0.55; hud.shake = hit(t, 46.0, 0.25) * 0.18;
      return cam([lerp(1.3, 0.5, u), 1.7, lerp(7.8, 9.2, eo(u))], [0.4, 1.6, 0], 36);
    };
  });

  /* ───── V2b：女巫的交易是割让歌喉的谈判（魔药工坊 + 金色歌声光球封瓶 + 契约盖上红印） ───── */
  shot('V2b', 48.85, 52.9, 'magic', k => {
    k.add(disc(140, 0x3b2a70));
    many(7, i => k.add(mushroom(1.0 + rnd(i) * 1.8, [0x4fd0ff, 0xff7ad9, 0x8dffb0][i % 3], true), -7.5 + i * 2.5, 0, -5.5 - rnd(i) * 2.5));
    many(12, i => k.add(pine(5 + rnd(i) * 4, 0x2e2162), -14 + i * 2.5, 0, -8 - rnd(i) * 5));
    const cups = many(4, i => k.add(cyl(0.28, 0.18, 0.28, 0xffffff, 10), -3 + i * 2.2, 3.0 + rnd(i) * 1.2, -2.5));
    const caul = k.add(cauldron3D(), 0.2, 0, -0.3);
    const bot = k.add(bottle3D(), 1.9, 0.45, 0.4);
    const qw = k.actor('qwen', 1.1).wear('tophat');
    const wh = k.actor('whale', 1.1);
    const km = k.actor('kimi', 0.95).wear('tiara');
    const scr = k.thing('prop_scroll', 1.55);

    const orb = k.add(new THREE.Group());
    put(orb, ball(0.22, 0xfff6c0, false, 0), 0, 0, 0);
    put(orb, sprite3D('star', 1.2, 0xffe27a, true), 0, 0, 0);
    const slash = bar3D(-7, -1.8, 7, 2.0, 0.08, 0xffffff, true); k.add(slash, 0, 1.8, 1.2);
    // 契约红印盖在浮空卷轴上方（y = 3.15），绝不压住 Kimi 的脸
    const seal = k.add(new THREE.Group());
    put(seal, mesh(new THREE.TorusGeometry(0.55, 0.06, 6, 24), basic(0xe01b24), 0), 0, 0, 0);
    seal.add(txt('成交', 0.42, { font: FONT.serif, color: '#e01b24', weight: '900', depth: false }));

    return ({ t, T, bt, hud }) => {
      const kk = eio(seg(t, 50.1, 51.3));
      cups.forEach((c, i) => { c.rotation.z = PI + Math.sin(T * 1.4 + i) * 0.2; c.position.y = 3.0 + rnd(i) * 1.0 + Math.sin(T * 1.6 + i) * 0.2; });
      caul.scale.setScalar(1 + bt.pulse * 0.04);
      qw.act(t < 49.48 ? 'idle' : t < 51.4 ? 'sway' : 'bow', T, 51.4).at(3.0, 0, 0.25).flip();
      wh.act(t < 50.02 ? 'idle' : t < 50.6 ? 'surprise' : 'sad', T, 50.02).at(-2.8, 0, 0.25).sil(kk * 0.35, 0x20104a);
      km.act('think', T).at(-0.6, 0, -2.4);

      scr.at(0.15, 2.6 + Math.sin(T * 3) * 0.05, 0.45).size(pop(t, 49.48));
      if (t <= 49.48) scr.hide();

      const ox = lerp(-2.5, 1.9, kk), oy = lerp(1.15, 1.05, kk) + Math.sin(kk * PI) * 1.9;
      orb.position.set(ox, oy, 0.65);
      orb.scale.setScalar((0.75 + bt.pulse * 0.25) * (t < 50.02 ? seg(t, 49.0, 49.4) : 1));
      orb.children[1].rotation.z = T * 3;
      bot.rotation.z = Math.sin(T * 12) * 0.06 * hit(t, 51.2, 0.4);

      slam(slash, t, 50.02, 1, 0.1, 1.4); slash.visible = t > 50.02 && t < 50.32;
      slam(seal, t, 51.4, 1.0 + hit(t, 52.04, 0.2) * 0.14, 0.12, 2.4);
      seal.position.set(0.2, 3.05, 0.7); seal.rotation.z = -0.2;

      hud.flash = hit(t, 50.02, 0.16) * 0.8; hud.flashCol = '#ff2a4a';
      hud.shake = hit(t, 50.02, 0.3) * 0.35 + hit(t, 51.4, 0.25) * 0.32 + hit(t, 52.04, 0.2) * 0.2;
      return cam([Math.sin(T * 0.6) * 0.3, 1.95, 9.0 - seg(t, 48.85, 52.9) * 0.75], [0, 1.85, 0], 36);
    };
  });

  /* ───── V2c & V2c2：刀尖上跳舞，等待王子的青睐（纯净刀尖星火舞步 + 皇家包厢冷漠王子，零浮空巨字） ───── */
  const bladeStage = (k: Kit) => {
    k.add(disc(140, 0x1e0408));
    for (let r = 0; r < 3; r++) for (let i = 0; i < 19; i++) {
      k.add(blade3D(1.1 + rnd(i + r * 30) * 0.4, r === 0 ? 0xe6ecf8 : 0x9aa3ba), -8.5 + i * 0.95 + r * 0.45, -0.2, -r * 0.65);
    }
    const wh = k.actor('whale', 1.15);
    const sparks = many(10, i => k.add(sprite3D('star', 0.46, i % 2 ? 0xffffff : 0xff5c8a, true)));
    const dance = (T: number, bt: { pulse: number }, cx: number) => {
      const wx = cx + Math.sin(T * 1.6) * 1.05;
      wh.act('spin', T).at(wx, 0.98 + bt.pulse * 0.42, -0.15).emote('fx_sweat', T);
      sparks.forEach((st, i) => {
        const a = (i / 10) * TAU;
        st.position.set(wx + Math.cos(a) * (1 - bt.pulse) * 1.2, 1.05 + Math.sin(a) * (1 - bt.pulse) * 0.42, 0.2);
        st.scale.setScalar(bt.pulse * 0.7);
      });
    };
    return { wh, dance };
  };

  shot('V2c', 52.9, 54.84, 'crimson', k => {
    const { wh: _wh, dance } = bladeStage(k); void _wh;
    const qw = k.actor('qwen', 0.95).wear('tophat');
    k.add(spotCone(0.25, 2.8, 9, 0xffd0dc, 0.14), 0.7, 0.8, -0.2);
    return ({ t, T, bt, hud }) => {
      dance(T, bt, 0.65);
      qw.act('idle', T).at(-3.1, 0, -2.2).sil(0.7, 0x16040a);
      hud.shake = bt.pulse * 0.08 + hit(t, 52.96, 0.25) * 0.26;
      return cam([1.2, 1.35, 6.6 - seg(t, 52.9, 54.84) * 0.55], [0.3, 1.85, 0], 38, 0.035);
    };
  });

  shot('V2c2', 54.84, 56.35, 'crimson', k => {
    const { wh, dance } = bladeStage(k);
    const boxG = k.add(new THREE.Group(), 3.4, 1.8, -1.4);
    put(boxG, box(3.2, 0.85, 0.8, PAL.gold), 0, 0, 0);
    put(boxG, box(3.5, 0.18, 0.95, PAL.goldL), 0, 0.85, 0);
    put(boxG, box(3.0, 2.8, 0.2, 0x2a040a), 0, 1.0, -0.35);
    const pr = prince3D(); pr.scale.setScalar(0.68); pr.position.set(0.55, 1.03, 0.02); boxG.add(pr);
    const cl = k.actor('claude', 0.95).wear('crown');
    k.add(spotCone(0.2, 2.8, 7, 0xfff0c0, 0.18), 3.4, 2.2, -1.0);

    return ({ t, T, bt }) => {
      dance(T, bt, -1.85);
      if (t > 55.86) wh.act('bow', T, 55.86);
      pr.rotation.z = Math.sin(T * 1.5) * 0.05 - 0.08;
      cl.act('shake', T).at(2.65, 2.82, -1.15).emote('fx_exclaim', T);
      return cam([0.4, 2.4, 9.8 - seg(t, 54.84, 56.35) * 0.55], [0.4, 2.2, -0.3], 36);
    };
  });

  quip3D('V2x', 56.35, 57.38, 56.96, '多么', '荒诞', 'flip', 'whale_big_blink');

  /* ───── V2d：剧本说：泡沫的升华是真爱的模样（深海暮色 + 剧本石板 + 泡沫聚心再碎裂） ───── */
  shot('V2d', 57.38, 60.92, 'dusk', k => {
    seaHorizon(k, false);
    const wh = k.actor('whale', 1.25).wear('tail');
    const boat = k.add(paperBoat(), -0.5, 0.08, 0.9, -0.2, 0.72);
    const cl = k.actor('claude', 0.9).wear('crown');
    const db = k.actor('doubao', 0.9).wear('hood');
    const slab = scriptSlab3D('剧 本', ['第二幕 · 深海', '人鱼：交出声音。', '人鱼：刀尖起舞。', '王子：另娶他人。', '人鱼：化作泡沫。'], 4);
    k.add(slab);
    const bub = many(44, i => {
      const b = k.add(ball(0.11 + rnd(i) * 0.12, i % 4 ? 0xdff6ff : 0xffffff, false, 0.015));
      const m = b.material as THREE.MeshToonMaterial; m.transparent = true; m.opacity = 0.85; return b;
    });
    const hl = k.add(heart3D(0xffffff, 0.9), 1.4, 3.2, -0.6);

    return ({ t, T, bt, hud }) => {
      const dis = seg(t, 58.14, 58.95), gather = eio(seg(t, 59.0, 59.9)), popK = seg(t, 60.45, 60.75);
      wh.act('sad', T, 57.5).at(1.4, -0.35, 0.2).alpha(1 - dis).noShadow();
      boat.position.set(-0.5, 0.08 + Math.sin(T * 2.2) * 0.04, 0.9);
      cl.act('sad', T).at(-0.85, 0.35 + Math.sin(T * 2.2) * 0.04, 0.9).noShadow();
      db.act('surprise', T, 58.6).at(-0.1, 0.35 + Math.sin(T * 2.2) * 0.04, 0.95).noShadow();
      slab.position.set(-3.95, 2.35 + Math.sin(T * 2) * 0.04, 0.45); slab.rotation.set(0, 0.3, 0.04);
      slam(slab, t, 57.42, 0.84, 0.18, 2.0);
      bub.forEach((b, i) => {
        const a = (i / 44) * TAU;
        const hx = 1.4 + (16 * Math.pow(Math.sin(a), 3)) * 0.11;
        const hy = 3.2 + (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.11;
        const rx = 1.4 + (rnd(i * 3) - 0.5) * 2.2, ry = 0.3 + seg(t, 58.14, 59.2) * (2.6 + rnd(i * 5) * 2.2);
        const burst = popK * (1.8 + rnd(i * 7) * 3.5);
        b.visible = t > 58.14 && popK < 0.98;
        b.position.set(lerp(rx, hx, gather) + Math.cos(a) * burst, lerp(ry, hy, gather) + Math.sin(a) * burst, -0.4 + Math.sin(i) * 0.3);
        b.scale.setScalar((1 - popK * 0.7) * (1 + bt.pulse * 0.08));
      });
      hl.visible = t > 59.8 && popK < 0.45;
      hl.scale.setScalar(Math.max(0.01, pop(t, 59.85, 0.25) * (1 - popK * 2)));
      hud.flash = hit(t, 60.45, 0.15) * 0.55; hud.shake = hit(t, 60.45, 0.25) * 0.22;
      return cam([-0.2, 2.15, 9.8 - seg(t, 57.38, 60.92) * 0.6], [0, 2.1, 0], 35);
    };
  });
}
