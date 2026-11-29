import * as THREE from 'three';
import {
  FONT, PI, TAU, basic, box, bt, cam, cone, cyl, disc, eio, eo, ei, hit, lerp, many, mesh,
  pop, put, rnd, seg, setOp, shot, slam, sprite3D, txt,
} from './engine';
import {
  PAL, archPortal3D, bar3D, confetti3D, crown3D, dragon3D, dragonProp3D, heart3D, key3D, lips3D, padlock3D, prince3D, rose3D,
  shards3D, spindle3D, spotCone, stainedWindow3D, tag3D, tower3D,
} from './props';
import { book, castle, rock } from './sets3d';
import { popUp } from './shots1';

export function reg3() {
  /* ───── PC1a：高塔（哥特高塔仰拍 + 群鸦掠过 + 窗前小克与仰望的 Kimi） ───── */
  shot('PC1a', 60.92, 62.2, 'crimson', k => {
    k.add(disc(140, 0x160308));
    k.add(new THREE.Mesh(new THREE.CircleGeometry(4.2, 44), basic(0xffe0d0)), 4.6, 8.6, -24);
    k.add(sprite3D('glow', 20, 0xff8098, true, 0.4), 4.6, 8.6, -23.8);
    many(16, i => k.add(rock(1.0 + rnd(i) * 1.4, 0x1f0a14, i), -10 + i * 1.35, 0.2, -3.5 - (i % 3) * 1.2));
    k.add(tower3D(9.0, 0x36244c, 0x1a0e28), 0, -0.5, 0);
    const cl = k.actor('claude', 0.82).wear('crown');
    const km = k.actor('kimi', 0.95).wear('tiara');
    const birds = many(9, () => k.add(cone(0.18, 0.56, 0x0b0a0c, 4, 0)));

    return ({ t, T, hud }) => {
      const y = lerp(1.5, 5.45, eo(seg(t, 60.92, 62.05)));
      cl.act('sad', T).at(0, 5.85, 1.42).noShadow().sil(0.6, 0x0b0a0c).alpha(seg(t, 61.15, 61.45));
      km.act('lookaround', T).at(-2.45, 0, 1.5).alpha(1 - seg(t, 60.95, 61.06)).emote('fx_gloom', T);
      birds.forEach((b, i) => {
        b.position.set(2.0 + i * 0.65 + (t - 61) * 1.8, 5.6 + rnd(i) * 2.4 + Math.sin(T * 8 + i) * 0.14, -1 - (i % 2) * 0.6);
        b.rotation.z = PI / 2 + Math.sin(T * 14 + i) * 0.55;
      });
      hud.flash = hit(t, bt(119), 0.2) * 0.42; hud.flashCol = '#ff2a4a';
      hud.shake = hit(t, bt(119), 0.3) * 0.28;
      return cam([-0.4, y, 11.2 - seg(t, 60.92, 62.2) * 1.1], [-0.2, y + 0.65, 0], 36);
    };
  });

  /* ───── PC1a2：是 棺椁（横卧高塔化作玫瑰石棺，小克精准贴合棺面沉睡，豆包与本鲸两侧守望） ───── */
  shot('PC1a2', 62.2, 63.02, 'crimson', k => {
    k.add(disc(140, 0x1c0308));
    k.add(stainedWindow3D(3.0, 5.8, 0x700c20), -4.4, 0.2, -5.2);
    k.add(stainedWindow3D(3.0, 5.8, 0x700c20), 4.4, 0.2, -5.2);
    k.add(box(1.3, 0.24, 1.6, 0x1e0e1c), -2.2, 0, 0);
    k.add(box(1.3, 0.24, 1.6, 0x1e0e1c), 1.4, 0, 0);
    const tw = tower3D(4.4, 0x36244c, 0x1a0e28); tw.rotation.z = -PI / 2; k.add(tw, -3.9, 1.64, 0);
    const cl = k.actor('claude', 1.05).wear('crown');
    const db = k.actor('doubao', 1.0).wear('hood');
    const wh = k.actor('whale', 1.0);
    const roses = many(12, i => k.add(rose3D(0.24 + rnd(i) * 0.12, i % 3 ? 0xe63946 : 0xffffff), -3.3 + i * 0.6, 0.26 + rnd(i * 3) * 0.18, 1.95));

    return ({ t, T, bt, hud }) => {
      // 横卧石塔顶部约 y = 3.02；躺姿小克在 y = 3.55 精确贴合棺面，零嵌入
      cl.set('claude_front_1').at(0.1, 3.55, 0.18).tilt(PI / 2).noShadow();
      db.act('surprise', T, 62.2).at(-3.55, 0, 2.55).emote('fx_exclaim', T);
      wh.act('sad', T, 62.2).at(3.55, 0, 2.55).flip();
      roses.forEach((r, i) => r.scale.setScalar(Math.max(0.01, pop(t, 62.24 + i * 0.025) * (1 + bt.pulse * 0.1))));
      hud.flash = hit(t, 62.2, 0.15) * 0.7; hud.shake = hit(t, 62.2, 0.3) * 0.32;
      return cam([0, 2.5, 11.4 - seg(t, 62.2, 63.02) * 0.5], [0, 2.25, 0], 35, 0.015);
    };
  });

  /* ───── PC1b：纺锤 是 预设的 网（千问摇纺车吐出丝线，立体几何命运蛛网缠住小克与猫） ───── */
  shot('PC1b', 63.02, 64.88, 'crimson', k => {
    k.add(disc(140, 0x1a0308));
    const sp = spindle3D(); sp.scale.setScalar(1.0); k.add(sp, -4.5, 0, -0.3);
    const web = k.add(new THREE.Group(), 1.65, 2.4, -0.25);
    const N = 14;
    for (let i = 0; i < N; i++) { const a = (i / N) * TAU; web.add(bar3D(0, 0, Math.cos(a) * 5.0, Math.sin(a) * 5.0, 0.04, 0xffffff, true)); }
    for (let r = 1; r <= 5; r++) web.add(new THREE.Mesh(new THREE.TorusGeometry(r * 0.86, 0.025, 5, 24), basic(0xffffff)));
    const thr = bar3D(-2.1, 2.8, 1.65, 2.4, 0.04, 0xffffff, true); k.add(thr, 0, 0, -0.22);
    const qw = k.actor('qwen', 1.05).wear('tophat');
    const cl = k.actor('claude', 1.1).wear('crown');
    const gem = k.actor('gemini', 1.0).wear('bow');
    const sparks = many(10, () => k.add(sprite3D('star', 0.4, 0xffe484, true)));

    return ({ t, T, hud }) => {
      const kk = eo(seg(t, 63.72, 64.4));
      sp.userData.wheel.rotation.z = -T * 7.5;
      qw.act('sway', T).at(-3.1, 0, 0.55);
      web.scale.setScalar(Math.max(0.001, kk));
      web.rotation.z = (1 - kk) * 1.2 + Math.sin(T * 2) * 0.01;
      thr.visible = t > 63.5; thr.scale.x = eo(seg(t, 63.5, 63.8));
      cl.act('shake', T).at(1.5 + Math.sin(T * 40) * 0.025, 1.45, 0.15).noShadow().sil(0.75, 0x0b0a0c).alpha(t > 64.2 ? 1 : 0);
      gem.act('surprise', T, 64.3).at(2.75, 0.95, 0.25).noShadow().sil(0.75, 0x0b0a0c).alpha(t > 64.3 ? 1 : 0);
      sparks.forEach((s, i) => {
        const a = (i / 10) * TAU + T * 1.2;
        s.visible = t > 64.5;
        s.position.set(1.65 + Math.cos(a) * 3.1, 2.4 + Math.sin(a) * 2.6, 0.1);
        setOp(s, hit(t, 64.54, 0.35));
      });
      hud.flash = hit(t, 64.54, 0.14) * 0.65;
      hud.shake = hit(t, 64.54, 0.3) * 0.32 + hit(t, 63.08, 0.2) * 0.16;
      return cam([0, 2.25, 10.4 - seg(t, 63.02, 64.88) * 0.65], [0, 2.2, 0], 36);
    };
  });

  /* ───── PC2a：恶龙 是 借口（烈日紫翼巨龙展翅咆哮 → 灯光一转揭穿：龙娘挂着「借口」牌，本鲸戳破剧本） ───── */
  shot('PC2a', 64.88, 67.02, 'savanna', k => {
    k.add(disc(160, 0x260808));
    k.add(new THREE.Mesh(new THREE.SphereGeometry(6, 20, 14), basic(0xffd27a)), 0, 5.5, -36);
    many(18, i => k.add(cone(0.6 + rnd(i) * 0.4, 1.6 + rnd(i * 3) * 1.8, i % 2 ? 0xff7a1e : 0xffb830, 5), -11 + i * 1.3, 0, -2.5 - (i % 2) * 1.2));
    const dr = dragon3D(0x5a3a72, 0x8a4a8e); dr.scale.setScalar(1.3); k.add(dr, 0, -0.4, -2.5);
    const gp = k.actor('gpt', 1.22);
    const wh = k.actor('whale', 1.1);
    const sp = k.add(spotCone(0.25, 2.6, 8, 0xfff0d0, 0.2), 0, 0, 1.0);
    const tg = tag3D('借口'); k.add(tg, 0.2, 3.15, -0.4);

    return ({ t, T, bt: btInfo, hud }) => {
      const B = t >= 66.32;
      const fp = Math.sin(T * 5.5) * 0.28;
      dr.userData.wl.rotation.z = -fp; dr.userData.wr.rotation.z = fp;
      dr.scale.setScalar((B ? 1.12 : 1.35) + btInfo.pulse * 0.04);
      sp.visible = B;
      if (B) {
        gp.act('tilt', T, 66.32).at(0.6, 0.0, 1.2).emote('fx_question', T);
        wh.act('point', T).at(-1.3, 0.0, 1.3);
      } else { gp.hide(); wh.hide(); }
      slam(tg, t, 66.32, 1.18, 0.14, 2.2); tg.rotation.z = -0.1;
      hud.shake = hit(t, 64.92, 0.3) * 0.32 + hit(t, bt(127), 0.3) * 0.22 + hit(t, 66.32, 0.25) * 0.24;
      hud.flash = hit(t, 66.32, 0.14) * 0.6;
      if (!B) return cam([0, 2.1, 11.8 - seg(t, 64.88, 66.32) * 0.8], [0, 3.8, -1.5], 40);
      return cam([0.2, 1.55, 7.8 - seg(t, 66.32, 67.02) * 0.45], [0, 1.75, 0.8], 35);
    };
  });

  /* ───── PC2b：印证 王子 多 勇敢（白台领奖纸板王子 + 龙娘推走带轮假龙 + 狐狸算账与千问讽刺鼓掌） ───── */
  shot('PC2b', 67.02, 69.15, 'crimson', k => {
    k.add(disc(140, 0x220408));
    k.add(castle(), 2, 0, -28, -0.2);
    k.add(box(3.2, 0.5, 1.8, 0xffffff), 1.5, 0, 0);
    k.add(box(2.4, 0.5, 1.4, 0xfff0f6), 1.5, 0.5, 0);
    k.add(box(1.6, 0.5, 1.0, 0xffffff), 1.5, 1.0, 0);
    const pr = prince3D(); k.add(pr, 1.5, 1.5, 0);
    const sp1 = k.add(spotCone(0.2, 2.4, 9, 0xffffff, 0.16), 1.5, 0, 0.2);
    const sp2 = k.add(spotCone(0.2, 2.4, 9, 0xffffff, 0.16), 1.5, 0, 0.2);

    const seal = k.add(new THREE.Group(), -3.9, 3.55, 0.5);
    put(seal, mesh(new THREE.TorusGeometry(0.8, 0.08, 6, 24), basic(0xffffff), 0), 0, 0, 0);
    seal.add(txt('印证', 0.62, { font: FONT.serif, weight: '900', depth: false })); seal.rotation.z = 0.18;
    const medals = [[-0.45, 2.6], [0, 2.35], [0.45, 2.6]].map(p => k.add(sprite3D('star', 0.55, 0xffe484, true), 1.5 + p[0], p[1], 0.45));
    const ban = k.add(new THREE.Group(), 1.5, 0.95, 1.5);
    put(ban, box(4.4, 1.08, 0.12, 0xffffff), 0, -0.54, -0.05);
    const banTxt = txt('勇 敢', 0.82, { color: '#b30a14', depth: false }); banTxt.position.z = 0.08; ban.add(banTxt);
    ban.rotation.z = -0.04;
    const conf = confetti3D(34, [0xffffff, PAL.goldL], k.root, 12, 8, 0.8);

    const propDr = dragonProp3D(); propDr.scale.setScalar(0.8); k.add(propDr);
    const gp = k.actor('gpt', 1.15);
    const zai = k.actor('zai', 0.95);
    const abacus = k.thing('prop_abacus', 0.9);
    const qw = k.actor('qwen', 0.95).wear('tophat');

    return ({ t, T, bt, hud }) => {
      pr.rotation.z = Math.sin(T * 6) * 0.04; pr.position.y = 1.5 + bt.pulse * 0.07;
      sp1.rotation.z = 0.3 + Math.sin(T * 3) * 0.08; sp2.rotation.z = -0.3 - Math.sin(T * 3) * 0.08;
      slam(seal, t, 67.08, 1, 0.13, 2.4);
      [67.38, 67.62, 67.84].forEach((tt, i) => {
        medals[i].scale.setScalar(Math.max(0.01, pop(t, tt) * (0.55 + bt.pulse * 0.18)));
        medals[i].visible = t > tt;
      });
      ban.visible = t > 68.14;
      ban.scale.set(eo(seg(t, 68.14, 68.4)), 1 + hit(t, 68.14, 0.2) * 0.2, 1);
      conf(T, t > 68.14);

      const bx = lerp(-2.6, -6.8, eio(seg(t, 67.3, 69.1)));
      propDr.position.set(bx, 0, -0.4);
      gp.act('shake', T).at(bx + 2.2, 0, 0.35);
      zai.act('nod', T).at(3.9, 0, 0.7).flip();
      abacus.at(3.55, 0.55, 0.85);
      qw.act('bow', T).at(4.85, 0, 0.5).flip();

      hud.shake = hit(t, 67.08, 0.2) * 0.26 + hit(t, 68.14, 0.3) * 0.28; hud.flash = hit(t, 68.14, 0.14) * 0.48;
      return cam([0, 2.05, 10.8 - seg(t, 67.02, 69.15) * 0.7], [0.2, 2.0, 0], 36, -0.015);
    };
  });

  /* ───── PC3：童话造的梦 何时才能想明白（立体书 + 旋转童话符号风铃 + 灯泡点亮惊醒众人） ───── */
  shot('PC3', 69.15, 72.6, 'magic', k => {
    k.add(disc(140, 0x220c38));
    const bk = book(); bk.g.scale.setScalar(1.3); k.add(bk.g, 0, 0, 0);
    bk.cover.rotation.z = 3.0; (bk.glow.material as THREE.MeshBasicMaterial).opacity = 0.75;
    const pops = [[-2.7, 2.8], [-1.5, 1.9], [1.7, 2.2], [2.8, 3.1]].map((p, i) => {
      const g = new THREE.Group(); k.add(g, p[0], 1.05, -1.2 - (i % 2) * 0.4);
      put(g, box(0.8, p[1], 0.8, 0x28143c), 0, 0, 0);
      put(g, cone(0.75, 1.1, 0x461f5e, 4), 0, p[1], 0);
      return g;
    });

    const mob = k.add(new THREE.Group(), 0, 5.4, 0);
    const hoop = mesh(new THREE.TorusGeometry(2.8, 0.05, 6, 36).rotateX(PI / 2), basic(0xffe484), 0); mob.add(hoop);
    const icons = [crown3D(0.55), heart3D(0xffffff, 0.5), (() => { const kk = key3D(0xffffff); kk.scale.setScalar(0.26); kk.position.y = 0.35; const g = new THREE.Group(); g.add(kk); return g; })(),
      lips3D(0xff5c8a, 0.32), crown3D(0.55), heart3D(0xffffff, 0.5), sprite3D('star', 0.9, 0xfff2a8, true), sprite3D('star', 0.9, 0xffffff, true)].map((ic, i) => {
      const g = new THREE.Group(), a = (i / 8) * TAU, L = 1.1 + (i % 3) * 0.35;
      put(g, cyl(0.015, 0.015, L, 0xffffff, 4, 0), 0, -L, 0);
      const h = new THREE.Group(); h.add(ic); h.position.y = -L - 0.35; g.add(h);
      g.position.set(Math.cos(a) * 2.8, 0, Math.sin(a) * 2.8); mob.add(g); return g;
    });

    const db = k.actor('doubao', 0.95).wear('hood');
    const wh = k.actor('whale', 1.0);
    const cl = k.actor('claude', 0.95).wear('crown');
    const km = k.actor('kimi', 0.9).wear('tiara');

    return ({ t, T, hud }) => {
      const wake = seg(t, 71.92, 72.2), fall = ei(seg(t, 72.18, 72.7));
      pops.forEach((g, i) => popUp(g, t, 69.2 + i * 0.1, 0.45));
      mob.position.y = lerp(9.2, 5.4, eo(seg(t, 70.06, 70.6))); mob.rotation.y = T * 0.9;
      icons.forEach((g, i) => { g.rotation.y = -T * 0.9; g.rotation.z = Math.sin(T * 2 + i) * 0.1; g.position.y = -fall * (4.5 + i); });

      db.act(wake > 0.6 ? 'surprise' : 'idle', T, 72.0).at(-1.8, 1.05, 0.6).sil(0.75 * (1 - wake)).emote(wake < 0.6 ? 'fx_zzz' : 'fx_exclaim', T);
      wh.act(wake > 0 ? 'surprise' : 'idle', T, 71.92).at(0, 1.05, 0.7).sil(0.75 * (1 - wake)).emote(wake > 0 ? 'fx_bulb' : 'fx_zzz', T);
      cl.act(wake > 0.7 ? 'hop' : 'sad', T, 72.05).at(1.8, 1.05, 0.6).sil(0.75 * (1 - wake)).emote(wake < 0.7 ? 'fx_zzz' : null, T);
      km.act('think', T).at(-3.4, 0, 1.8).alpha(1 - seg(t, 71.15, 71.45));

      hud.flash = hit(t, 72.18, 0.2) * 0.7; hud.shake = hit(t, 72.18, 0.25) * 0.28;
      const push = eio(seg(t, 71.1, 72.2)), a = lerp(-0.3, 0.12, seg(t, 69.15, 72.6)), R = lerp(10.8, 6.2, push);
      return cam([Math.sin(a) * R, lerp(3.2, 2.0, push), Math.cos(a) * R], [0, lerp(2.2, 1.7, push), 0], 36);
    };
  });

  /* ───── PC4：吻 如果是 钥匙 为何 我 打 不 开（红唇化作华丽哥特雕花钥匙，三次撞向铁门金锁最终碎裂） ───── */
  shot('PC4', 72.6, 76.7, 'crimson', k => {
    k.add(disc(140, 0x1c0308));
    k.add(stainedWindow3D(2.8, 5.6, 0x6c0a1e), -3.8, 0.2, -4.6);
    const lp = k.add(lips3D(0xff2d55, 1.0), -1.8, 2.35, 0);
    const key = k.add(key3D(0xffffff), 0, 2.2, 0.55);

    const door = k.add(new THREE.Group(), 3.4, 0, 0);
    door.add(archPortal3D(4.6, 6.4, 0x1a0810, 0x3a060e));
    for (let i = -3; i <= 3; i++) put(door, cyl(0.08, 0.08, 6.0, 0x18141e, 8), i * 0.56, 0.2, 0.1);
    const lock = padlock3D(PAL.gold, PAL.goldD); lock.scale.setScalar(0.75); door.add(lock); lock.position.set(-0.4, 2.8, 0.38);

    const db = k.actor('doubao', 1.05).wear('hood');
    const cl = k.actor('claude', 1.05).wear('crown');
    const wh = k.actor('whale', 1.1);
    const sh = shards3D(16, [0xffffff, 0xffe484, 0xff9ad0], 0.28); sh.forEach(m => k.add(m));
    const impactRings = many(3, () => k.add(mesh(new THREE.TorusGeometry(0.65, 0.04, 6, 24), basic(0xffe484), 0), 3.0, 2.8, 0.65));

    return ({ t, T, bt, hud }) => {
      const lk = t < 73.86 ? pop(t, 72.64, 0.28) * (1 + bt.pulse * 0.08 + hit(t, 73.12, 0.25) * 0.14) : 1 - eo(seg(t, 73.86, 74.0));
      lp.scale.set(1.15 * lk, 1.15 * lk * (1 - seg(t, 73.5, 73.86) * 0.32), 1.0 * lk);
      lp.visible = lk > 0.01 && t >= 72.64;

      const mv = eio(seg(t, 74.2, 74.8));
      const jab = hit(t, 75.02, 0.18) + hit(t, 75.28, 0.18) + hit(t, 75.52, 0.14);
      const gone = Math.max(0, t - 75.62);
      key.visible = t > 73.86;
      key.scale.setScalar(Math.max(0.01, pop(t, 73.86) * lerp(1.0, 0.72, mv)));
      key.rotation.z = lerp((1 - eo(seg(t, 73.86, 74.2))) * 3, PI / 2, mv) + gone * 15;
      key.position.set(lerp(-1.5, 0.85, mv) + jab * 0.48 - gone * 8, lerp(3.3, 2.1, mv) + gone * 4.5 - gone * gone * 5.5, 0.65);

      lock.rotation.z = Math.sin(T * 70) * 0.08 * Math.min(1, jab);
      db.act('sway', T).at(2.6, 0.3, -0.35).sil(0.55);
      cl.act('shake', T + 0.2).at(3.9, 0.3, -0.35).sil(0.55);
      wh.act('point', T).at(-0.7, 0.0, 0.9).alpha(seg(t, 74.1, 74.4));

      [75.02, 75.28, 75.52].forEach((tt, i) => {
        const kk = seg(t, tt, tt + 0.35), r = impactRings[i];
        r.visible = kk > 0 && kk < 1; r.scale.setScalar(0.5 + eo(kk) * 3.2);
        (r.material as THREE.Material).opacity = 1 - kk;
      });
      sh.forEach((m, i) => {
        const kk = seg(t, 75.62, 76.35), a = rnd(i * 3) * TAU;
        m.visible = kk > 0 && kk < 1;
        m.position.set(2.8 + Math.cos(a) * kk * 4.8, 2.2 + Math.sin(a) * kk * 3.6 - kk * kk * 2, 0.85);
        m.rotation.set(kk * 8 + i, kk * 6, i);
      });
      hud.shake = hit(t, 72.64, 0.25) * 0.22 + jab * 0.28 + hit(t, 75.62, 0.3) * 0.38;
      hud.flash = hit(t, 73.86, 0.14) * 0.5 + hit(t, 75.62, 0.12) * 0.55;
      hud.fade = seg(t, 76.1, 76.5);
      const pan = eio(seg(t, 74.2, 74.9));
      return cam([lerp(-0.5, 1.25, pan), 2.15, 9.8 - seg(t, 72.6, 76.7) * 0.65], [lerp(-0.5, 1.25, pan), 2.1, 0], 36, Math.sin(T * 0.8) * 0.01);
    };
  });
}
export const _u3 = [bt];
