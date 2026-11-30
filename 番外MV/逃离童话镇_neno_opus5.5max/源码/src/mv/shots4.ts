import * as THREE from 'three';
import {
  FONT, Kit, PI, TAU, back, ball, basic, box, bt, cam, cone, cyl, disc, eio, eo, ei, hit, lerp, many, mesh,
  pop, put, rnd, seg, setOp, shot, slam, sprite3D, txt,
} from './engine';
import {
  PAL, bar3D, bird3D, bottle3D, bubble3D, burst3D, crown3D, heart3D, hunter3D, key3D, lips3D, padlock3D, prince3D, quill3D,
  rifle3D, rose3D, shards3D, spotCone, stainedWindow3D, tag3D, tower3D, wing3D, wolf3D,
} from './props';
import {
  Fireworks, book, bridge, buildTown, castle, clock, cloud, house, lantern, mushroom, pine, useTown,
} from './sets3d';
import { beatSq } from './shots1';
import { FW_OUT, K } from './cues';

function damn3D(id: string, a: number, b: number, ts: number[], inv: boolean, extra: (k: Kit) => (t: number, T: number) => void) {
  shot(id, a, b, 'magenta', k => {
    k.add(disc(120, inv ? 0x0c0410 : 0x3a062a));
    const l1 = bar3D(-14, 0, 14, 0, 0.05, inv ? 0xff7cc4 : 0xffffff, true); k.add(l1, 0, 2.8, -1.2);
    const l2 = bar3D(-14, 0, 14, 0, 0.03, 0xffe484, true); k.add(l2, 0, 1.5, -1.4);
    const rings = ts.map(() => k.add(mesh(new THREE.TorusGeometry(1.1, 0.05, 6, 30), basic(inv ? 0xff7cc4 : 0xffffff), 0), 0, 2.0, -1.5));
    const fn = extra(k);
    return ({ t, T, hud }) => {
      l1.rotation.z = (inv ? 0.45 : -0.45) + T * 0.45;
      l2.rotation.z = (inv ? -0.35 : 0.35) - T * 0.3;
      rings.forEach((r, i) => {
        const kk = seg(t, ts[i], ts[i] + 0.42);
        r.visible = kk > 0 && kk < 1;
        r.scale.setScalar(0.6 + eo(kk) * 4.5);
        (r.material as THREE.Material).opacity = 1 - kk;
      });
      fn(t, T);
      hud.bars = 1.3;
      hud.shake = ts.reduce((s2, x) => s2 + hit(t, x, 0.18) * 0.36, 0);
      hud.flash = hit(t, ts[0], 0.1) * 0.38;
      return cam([0, 2.1, 9.6 - eo(seg(t, a, b)) * 0.6], [0, 2.0, 0], 36, inv ? -0.035 : 0.035);
    };
  });
}

export function reg4() {
  /* ───── C1a：去他的（踢飞碎锁与华丽雕花钥匙） ───── */
  damn3D('C1a', 76.7, 77.5, [76.76, 77.24, 77.42], false, k => {
    const wh = k.actor('whale', 1.25);
    const cl = k.actor('claude', 1.15).wear('crown');
    const ky = k.add(key3D(0xffffff)); ky.scale.setScalar(0.68);
    const lk = k.add(padlock3D()); lk.scale.setScalar(0.55);
    return (t, T) => {
      wh.act('shake', T).at(-0.85, 0.0, 0.7).lift(hit(t, 76.76, 0.3) * 0.4);
      cl.act('hop', T).at(-2.25, 0.0, 0.3).lift(hit(t, 77.24, 0.25) * 0.35);
      const dt = Math.max(0, t - 76.76);
      ky.position.set(1.0 + dt * 7.8, 1.5 + dt * 4.6, 0.7); ky.rotation.z = T * 18;
      lk.position.set(0.9 + dt * 5.8, 0.9 + dt * 3.8, 0.5); lk.rotation.set(T * 12, T * 9, 0);
    };
  });

  /* ───── C1b：乖巧 只会 饲养 恶狼（月盘衬出亮灰毛领恶狼 + 豆包甩飞「乖巧」「和善」木牌 + 投喂变大） ───── */
  shot('C1b', 77.5, 79.48, 'magenta', k => {
    k.add(disc(140, 0x1e0618));
    k.add(house(2.8, 2.0, 2.2, 0xf6e6c4, 0xb5473c, true), -4.5, 0, -4.5, 0.4);
    many(10, i => k.add(pine(4.5 + rnd(i) * 2, 0x240c24), -12 + i * 2.5, 0, -5.5 - rnd(i) * 3));
    k.add(new THREE.Mesh(new THREE.CircleGeometry(3.5, 44), basic(0xfff0d0)), 4.6, 5.4, -16);
    k.add(sprite3D('glow', 16, 0xffd6f0, true, 0.46), 4.6, 5.4, -15.8);

    const wf = k.add(wolf3D(0x7c86ad, 0xff2d4a, 0xdce2f8), 3.1, 0, -1.6);
    const db = k.actor('doubao', 1.2).wear('hood');
    const wh = k.actor('whale', 1.12);
    const t1 = k.add(tag3D('乖巧')), t2 = k.add(tag3D('和善'));
    const cakes = many(4, i => k.add(ball(0.18, i % 2 ? 0xffd166 : 0xffffff, true, 0.02)));

    return ({ t, T, hud }) => {
      const sc = 0.88 + 0.18 * back(seg(t, 78.12, 78.34)) + 0.22 * back(seg(t, 78.58, 78.8)) + 0.26 * back(seg(t, 79.14, 79.36));
      wf.scale.setScalar(sc); wf.position.set(3.1, 0, -1.6);
      wf.userData.jaw.rotation.z = -0.25 - hit(t, 79.14, 0.4) * 0.5 - Math.sin(T * 10) * 0.1;
      db.act(t < 78.58 ? 'sway' : 'surprise', T, 78.58).at(-2.95, 0, 0.65);
      wh.act('point', T).at(-1.55, 0, 0.95);
      // 甩飞的两块木牌在飞离时自然淡出，不卡在画框边
      [t1, t2].forEach((tg, i) => {
        const kk = Math.max(0, t - 77.52);
        const fade = 1 - seg(t, 78.05, 78.32);
        tg.visible = fade > 0.02;
        tg.scale.setScalar(0.68 * Math.max(0.01, fade));
        tg.position.set(-2.9 + i * 1.2 + kk * (i ? 4.2 : -3.2), 1.7 + kk * 5.8 - kk * kk * 3.5, 0.95);
        tg.rotation.z = kk * (i ? -9 : 9);
      });
      cakes.forEach((c, i) => {
        const kk = seg(t, 78.58 + i * 0.1, 78.95 + i * 0.1); c.visible = kk > 0 && kk < 1;
        c.position.set(lerp(-2.2, 0.85, kk), lerp(1.0, 2.45, kk) + Math.sin(kk * PI) * 1.2, lerp(0.4, -1.2, kk));
      });
      hud.bars = 1.3;
      hud.shake = (hit(t, 77.52, 0.2) + hit(t, 78.12, 0.18) + hit(t, 78.58, 0.18)) * 0.24 + hit(t, 79.14, 0.3) * 0.46;
      hud.flash = hit(t, 79.14, 0.12) * 0.42;
      return cam([0, 2.25, 11.0], [0, 2.2, 0], 36, 0.02);
    };
  });

  /* ───── C1c：我要 驯服 龙的 翅膀（俯瞰童话镇城堡云海，本鲸骑龙娘展翼 + 狐狸伴飞） ───── */
  shot('C1c', 79.48, 80.8, 'golden', k => {
    k.add(disc(260, 0x7fcf66, -16));
    k.add(castle(), 8, -16, -24, 0.2, 1.2);
    const cl = many(12, i => k.add(cloud(i * 5, 0.75 + rnd(i) * 0.75)));
    const G = k.add(new THREE.Group());
    const wb = wing3D(0xe6dcff); wb.position.set(-0.3, 1.2, -0.35); G.add(wb);
    const wa = wing3D(0xffffff); wa.position.set(-0.3, 1.2, -0.2); G.add(wa);
    const gp = k.actor('gpt', 1.3);
    const wh = k.actor('whale', 0.95);
    const zai = k.actor('zai', 0.95);
    const rein = bar3D(-0.4, 2.1, 0.7, 1.7, 0.045, 0xffe484, true); k.add(rein);
    const sparks = many(14, i => k.add(sprite3D('star', 0.48, i % 2 ? 0xfff2a8 : 0xffffff, true)));

    return ({ t, u, T, hud }) => {
      const spread = 1 + back(seg(t, 80.46, 80.7)) * 0.55, fl = Math.sin(T * 11) * 0.28;
      cl.forEach((c, i) => c.position.set(16 - ((T * (7 + rnd(i) * 6) + rnd(i * 3) * 32) % 32), -3 + rnd(i * 5) * 6.5, -10 - rnd(i * 7) * 8));
      const gx = lerp(-1.1, 0.3, u), gy = 0.35 + Math.sin(T * 5) * 0.15 + u * 0.5;
      G.position.set(gx, gy, 0); G.rotation.z = 0.14;
      wa.rotation.z = 1.9 + fl; wb.rotation.z = 1.2 + fl * 0.8; wa.scale.setScalar(spread * 0.68); wb.scale.setScalar(spread * 0.64);
      gp.set('gpt_fly_0').at(gx, gy, 0.05).noShadow();
      wh.act('hop', T).at(gx - 0.55, gy + 1.15, 0.18).noShadow().emote('fx_sparkle', T);
      zai.set('zai_side_0').at(gx + 2.55, gy - 0.25 + Math.sin(T * 4) * 0.2, -1.6).tilt(-0.4).noShadow();
      rein.position.set(gx, gy, 0.2);
      sparks.forEach((s, i) => {
        const kk = seg(t, 80.46, 80.8), a = (i / 14) * TAU;
        s.visible = kk > 0;
        s.position.set(gx + Math.cos(a) * kk * 4.5, gy + 1.4 + Math.sin(a) * kk * 2.8, 0.3);
        setOp(s, 1 - kk * 0.6);
      });
      hud.shake = hit(t, 79.76, 0.2) * 0.26 + hit(t, 80.46, 0.25) * 0.38;
      hud.flash = hit(t, 80.46, 0.14) * 0.52;
      return cam([0.4, 1.95, 9.4], [0, 2.05, 0], 36, -0.055);
    };
  });

  /* ───── C2a：去他的（豆包与猫联手一脚打翻假狼道具） ───── */
  damn3D('C2a', 80.8, 81.6, [80.84, 81.32, 81.48], true, k => {
    const db = k.actor('doubao', 1.2).wear('hood');
    const gem = k.actor('gemini', 1.1).wear('bow');
    const wf = k.add(wolf3D(0x7c2058, 0xff7cc4, 0xffc6e8)); wf.scale.setScalar(0.85);
    return (t, T) => {
      db.act('hop', T).at(-1.35, 0, 0.65);
      gem.act('hop', T + 0.15).at(-2.75, 0, 0.35);
      const kk = eo(seg(t, 81.32, 81.58));
      wf.position.set(1.8 + kk * 1.6, 0, 0.3); wf.rotation.z = -kk * 1.4;
    };
  });

  /* ───── C2b：沉默 只能 交换 假象（砸碎声音玻璃瓶夺回光球、音浪震碎假王子镜） ───── */
  shot('C2b', 81.6, 83.46, 'magic', k => {
    k.add(disc(140, 0x261248));
    many(6, i => k.add(mushroom(1.0 + rnd(i) * 1.5, [0x4fd0ff, 0xff7ad9, 0x8dffb0][i % 3], true), -7 + i * 2.8, 0, -5));
    const cups = many(4, i => k.add(cyl(0.26, 0.18, 0.26, 0xffffff, 10), -3 + i * 2.2, 3.2 + rnd(i), -2.4));

    const mir = k.add(new THREE.Group(), 0.9, 2.15, -1.2); mir.rotation.z = 0.04;
    put(mir, box(2.6, 3.4, 0.14, 0xffffff), 0, -1.7, -0.05);
    put(mir, box(2.3, 3.1, 0.16, 0xff9ad0, 0.02), 0, -1.55, 0);
    const pm = prince3D(); pm.scale.setScalar(0.55); pm.position.set(0, -1.35, 0.14); mir.add(pm);

    const bot = k.add(bottle3D(), 3.4, 0, 0.35); bot.scale.setScalar(1.4);
    const orb = k.add(new THREE.Group());
    put(orb, ball(0.24, 0xfff6c0, false, 0), 0, 0, 0);
    put(orb, sprite3D('star', 1.35, 0xffe27a, true), 0, 0, 0);

    const wh = k.actor('whale', 1.25);
    const qw = k.actor('qwen', 1.05).wear('tophat');
    const s1 = shards3D(14, [0xbfe8ff, 0xffffff], 0.26); s1.forEach(m => k.add(m));
    const s2 = shards3D(18, [0xffffff, 0xff9ad0, 0xd8b46a], 0.42); s2.forEach(m => k.add(m));
    const arcs = many(3, () => k.add(mesh(new THREE.TorusGeometry(1, 0.045, 6, 32), basic(0xffffff), 0)));

    return ({ t, u, T, bt, hud }) => {
      const fly = eio(seg(t, 82.64, 83.1));
      cups.forEach((c, i) => { c.rotation.z = PI + Math.sin(T * 1.5 + i) * 0.2; });
      bot.visible = t < 82.64; bot.rotation.z = Math.sin(T * 40) * 0.06 * seg(t, 82.1, 82.64);
      orb.position.set(lerp(3.4, -2.5, fly), lerp(0.95, 1.35, fly) + Math.sin(fly * PI) * 1.85, 0.65);
      orb.scale.setScalar(0.85 + bt.pulse * 0.25);
      wh.act(t < 82.64 ? 'shake' : t < 83.1 ? 'surprise' : 'wave', T, 82.64).at(-2.85, 0, 0.55);
      qw.act(t < 82.64 ? 'sway' : 'shake', T, 82.64).at(3.9, 0, 0.25).flip();

      s1.forEach((m, i) => {
        const kk = seg(t, 82.64, 83.3), a = rnd(i * 3) * TAU;
        m.visible = kk > 0 && kk < 1;
        m.position.set(3.4 + Math.cos(a) * kk * 3.4, 1.0 + Math.sin(a) * kk * 2.9 - kk * kk * 2, 0.55);
        m.rotation.set(kk * 10 + i, kk * 7, i);
      });
      mir.visible = t < 83.16;
      s2.forEach((m, i) => {
        const kk = seg(t, 83.16, 83.9), a = rnd(i * 5) * TAU;
        m.visible = kk > 0; m.position.set(0.9 + Math.cos(a) * (0.6 + kk * 6), 2.15 + Math.sin(a) * (0.6 + kk * 4.5), -1);
        m.rotation.set(kk * 8 + i, kk * 6, i); m.scale.setScalar(1.3);
      });
      arcs.forEach((r, i) => {
        const kk = ((T - 83.1) * 2 + i * 0.33) % 1;
        r.visible = t > 83.1; r.position.set(-2.6, 1.5, 0.35); r.scale.setScalar(0.4 + kk * 3.0);
        (r.material as THREE.Material).opacity = 1 - kk;
      });
      hud.shake = hit(t, 81.62, 0.2) * 0.24 + hit(t, 82.64, 0.25) * 0.36 + hit(t, 83.16, 0.25) * 0.42;
      hud.flash = hit(t, 82.64, 0.12) * 0.52 + hit(t, 83.16, 0.12) * 0.48;
      return cam([0, 1.95, 9.8 - u * 0.5], [0, 1.9, 0], 36, -0.02);
    };
  });

  /* ───── C2c：这次 不用 王子 登场（童话镇广场，五人联手打叉把纸板王子踢飞下台） ───── */
  shot('C2c', 83.46, 84.92, 'day', k => {
    const town = k.shared('town', buildTown);
    const pr = prince3D(); k.add(pr);
    const bub = k.add(bubble3D('我来拯救你——', 0.28));
    const x1 = k.add(bar3D(-1.4, -1.4, 1.4, 1.4, 0.34, 0x0b0a0c, true));
    const x2 = k.add(bar3D(-1.4, 1.4, 1.4, -1.4, 0.34, 0x0b0a0c, true));

    const db = k.actor('doubao', 1.1).wear('hood');
    const wh = k.actor('whale', 1.15);
    const cl = k.actor('claude', 1.1).wear('crown');
    const km = k.actor('kimi', 0.95).wear('tiara');
    const gem = k.actor('gemini', 0.95).wear('bow');

    return ({ t, u, T, hud }) => {
      useTown(k, town, 1, false);
      const cx = 33, cz = 17, yank = ei(seg(t, 84.56, 84.86));
      const px = lerp(cx + 6.5, cx + 2.0, eo(seg(t, 83.5, 83.78))) + yank * 8.5;
      pr.position.set(px, 0.05 + Math.abs(Math.sin(T * 9)) * 0.08 + yank * 1.8, cz);
      pr.rotation.z = -yank * 1.4;
      bub.position.set(px - 0.3, 3.2, cz + 0.3);
      bub.visible = t > 83.55 && t < 83.82;
      bub.scale.setScalar(Math.max(0.01, pop(t, 83.55, 0.15)));
      [x1, x2].forEach((x, i) => { slam(x, t, 83.82 + i * 0.07, 1, 0.1, 2.3); x.position.set(px, 1.45 + yank * 1.8, cz + 0.5); });

      db.act(t > 84.56 ? 'hop' : 'idle', T).at(cx - 3.6, 0.05, cz + 0.25);
      wh.act(t > 84.56 ? 'wave' : 'point', T).at(cx - 2.1, 0.05, cz + 0.4);
      cl.act(t > 84.56 ? 'hop' : 'shake', T).at(cx - 0.6, 0.05, cz + 0.25);
      km.act('hop', T).at(cx - 4.7, 0.05, cz - 1.2);
      gem.act('hop', T + 0.2).at(cx - 3.2, 0.05, cz - 1.5);

      hud.shake = hit(t, 83.82, 0.25) * 0.4 + hit(t, 84.56, 0.25) * 0.35; hud.flash = hit(t, 83.82, 0.1) * 0.48;
      return cam([cx, 2.15, cz + 10.8 - u * 0.6], [cx, 1.95, cz], 35);
    };
  });

  /* ───── C3：如果被爱才是终章——我要自己写答案（巨型童话书日历式上翻改写，零穿模） ───── */
  shot('C3', 84.92, 89.1, 'crimson', k => {
    k.add(disc(140, 0x1e0408));
    const bk = book(); bk.g.scale.setScalar(1.45); k.add(bk.g, 1.0, 0.0, 0.0);
    bk.cover.rotation.z = 3.0; (bk.glow.material as THREE.MeshBasicMaterial).opacity = 0.55;

    const PX = 1.6, PY = 3.45, W = 5.4, H = 3.6;
    const blank = k.add(box(W, H, 0.12, 0xfbf3e2, 0.03), PX, PY - H / 2, -0.06);
    void blank;
    const ans = [...'答案'].map((c, i) => {
      const m = txt(c, 1.95, { color: '#0b0a0c', rough: true, depth: false });
      k.add(m, PX - 1.1 + i * 2.2, PY, 0.32); m.rotation.z = i ? -0.07 : 0.06; return m;
    });
    const splat = many(12, i => k.add(ball(0.06 + rnd(i) * 0.11, 0x0b0a0c, true, 0), PX + (rnd(i * 3) - 0.5) * 4.5, PY + (rnd(i * 5) - 0.5) * 3.0, 0.05));

    // 日历式上翻页：轴心在书页上沿，翻页时朝镜头上方掀起飞出画框，绝不横扫角色
    const piv = k.add(new THREE.Group(), PX, PY + H / 2, 0.06);
    const pg = new THREE.Group(); pg.position.y = -H / 2; piv.add(pg);
    put(pg, box(W, H, 0.1, PAL.paper), 0, -H / 2, -0.05);
    pg.add(txt('THE END', 0.78, { font: FONT.serif, weight: '900', color: '#b30a14', sp: 0.08, depth: false }).translateY(1.05).translateZ(0.06));
    put(pg, box(3.2, 0.04, 0.04, 0xb30a14, 0), 0, 0.52, 0.05);
    const hr = heart3D(PAL.rose, 0.85); hr.position.set(-1.5, -0.45, 0.1); pg.add(hr);
    pg.add(txt('被爱', 0.66, { font: FONT.serif, weight: '900', color: '#16090a', depth: false }).translateX(0.35).translateY(-0.05).translateZ(0.06));
    pg.add(txt('从此幸福地生活在一起', 0.27, { font: FONT.serif, color: '#5a3a30', depth: false }).translateX(0.35).translateY(-0.72).translateZ(0.06));
    const seal = new THREE.Group(); seal.position.set(1.75, -0.95, 0.08); seal.rotation.z = -0.25; pg.add(seal);
    seal.add(mesh(new THREE.TorusGeometry(0.68, 0.07, 6, 22), basic(0xe01b24), 0));
    seal.add(txt('终章', 0.55, { font: FONT.serif, weight: '900', color: '#e01b24', depth: false }));

    const k1 = bar3D(-2.4, 0.75, 2.4, 1.4, 0.2, 0x0b0a0c, true);
    const k2 = bar3D(-2.2, -1.2, 2.3, -0.25, 0.2, 0x0b0a0c, true);
    pg.add(k1, k2); k1.position.set(0, 1.05, 0.09); k2.position.set(0, -0.75, 0.09);

    const cl = k.actor('claude', 1.25).wear('crown');
    const km = k.actor('kimi', 1.08).wear('tiara');
    const wh = k.actor('whale', 1.1);
    const q = k.add(quill3D(0xffffff)); q.scale.setScalar(0.75);

    return ({ t, u, T, hud }) => {
      const flip = eio(seg(t, 88.1, 88.48));
      piv.rotation.x = -flip * PI; piv.position.y = PY + H / 2 + flip * 2.4;
      hr.scale.setScalar(1 + hit(t, 85.52, 0.3) * 0.25 + hit(t, 85.98, 0.3) * 0.4);
      slam(seal, t, 86.46, 1, 0.12, 2.6);
      [k1, k2].forEach((kk, i) => { const a = 87.58 + i * 0.16; kk.visible = t > a; kk.scale.x = eo(seg(t, a, a + 0.13)); });

      cl.act(t < 86.94 ? 'sad' : t < 88.1 ? 'hop' : 'nod', T, 88.1).at(-2.6, 1.18, 1.15).noShadow();
      km.act('nod', T).at(-3.75, 1.18, 0.45).noShadow();
      wh.act('point', T).at(-1.35, 1.18, 2.0).noShadow();

      ans.forEach((m, i) => slam(m, t, 88.52 + i * 0.28, 1, 0.14, 2.2));
      splat.forEach((d, i) => { const a = 88.52 + (i % 2) * 0.28; d.visible = t > a; d.scale.setScalar(Math.max(0.01, pop(t, a))); });

      const qk = eo(seg(t, 86.94, 87.5)), sw = seg(t, 87.58, 87.9), wr = eo(seg(t, 88.4, 88.6));
      q.visible = t > 86.94;
      q.position.set(lerp(lerp(-3.2, -0.8, qk) + sw * 4.5, PX + 0.5 + Math.sin(T * 20) * 0.45, wr),
        lerp(lerp(1.4, 3.7, qk) + sw * 0.7 - (sw > 0.5 ? (sw - 0.5) * 2.5 : 0), PY - 0.2 + Math.cos(T * 17) * 0.35, wr), 1.4);
      q.rotation.z = -0.45 + Math.sin(T * 20) * 0.08;

      hud.shake = hit(t, 86.46, 0.2) * 0.28 + hit(t, 87.58, 0.25) * 0.36 + hit(t, 88.52, 0.25) * 0.36 + hit(t, 88.8, 0.2) * 0.22;
      hud.flash = hit(t, 87.58, 0.1) * 0.42 + hit(t, 88.52, 0.12) * 0.42; hud.flashCol = t > 88.4 ? '#f0128a' : '#fff';
      return cam([0, 2.95, 11.1 - eo(u) * 1.0], [0, 2.9, 0], 35, Math.sin(T * 0.9) * 0.01);
    };
  });

  /* ───── C4：我宁愿… 自己 拿起（暗林聚光灯下，豆包走近捧起荆棘玫瑰缠绕的 3D 猎枪） ───── */
  shot('C4', 89.1, 91.06, 'cave', k => {
    k.add(disc(140, 0x140408));
    many(12, i => k.add(pine(4.5 + rnd(i) * 3, 0x1a0a16), -12 + i * 2.2, 0, -4 - rnd(i) * 3));
    k.add(box(1.7, 0.9, 1.0, 0x3a2418), 1.4, 0, 0);
    k.add(spotCone(0.25, 3.2, 9.5, 0xff8fa0, 0.22), 1.1, 0, 0);
    // 荆棘玫瑰缠绕猎枪（致敬《开头参照》）
    const rf = k.add(rifle3D(0x5c341e, 0x2e3342, true), 1.4, 1.02, 0.22);
    const petals = many(12, () => k.add(sprite3D('petal', 0.34, 0xff5c8a)));
    const db = k.actor('doubao', 1.2).wear('hood');
    const cl = k.actor('claude', 1.0).wear('crown');
    const wh = k.actor('whale', 1.0);

    return ({ t, u, T, hud }) => {
      const kk = eio(seg(t, 90.3, 90.8));
      const x = lerp(-4.4, -0.25, seg(t, 89.1, 90.3));
      if (t < 90.3) db.walkBy(x + 4.4).at(x, 0, 0.25).sil(0.25, 0x0b0a0c);
      else db.act('idle', T).at(x, 0, 0.25).sil(0.25 - kk * 0.25, 0x0b0a0c);
      cl.act('nod', T).at(-3.3, 0, -1.2).sil(0.55);
      wh.act('point', T).at(-2.1, 0, -1.4).sil(0.55);

      rf.position.set(lerp(1.4, 0.25, kk), lerp(1.02, 1.45, kk), lerp(0.15, 0.42, kk));
      rf.rotation.z = lerp(0.1, 1.02, kk);
      petals.forEach((p, i) => {
        const ph = seg(t, 90.25 + rnd(i) * 0.2, 91.06);
        p.visible = ph > 0;
        p.position.set(0.6 + (rnd(i * 3) - 0.5) * 3.2 + Math.sin(T * 5 + i) * 0.3, 1.8 + ph * 1.4 - ph * ph * 2.4, 0.5 + rnd(i) * 0.4);
        setOp(p, Math.sin(ph * PI));
      });
      hud.shake = hit(t, 90.3, 0.2) * 0.26 + hit(t, 90.8, 0.2) * 0.32;
      hud.fade = 1 - seg(t, 89.1, 89.38);
      return cam([0.4, 1.85, 9.6 - eo(u) * 1.3], [0.4, 1.8, 0], 35);
    };
  });

  /* ───── C4b：猎枪！（绯红放射光束 + 豆包举起玫瑰猎枪 + 92.60 一枪轰飞旧剧本猎人 + 群鸦四散） ───── */
  shot('C4b', 91.06, 93.08, 'crimson', k => {
    k.add(disc(140, 0x240408));
    const rays = k.add(new THREE.Group(), 0, 2.2, -3.2);
    for (let i = 0; i < 18; i++) {
      const r = cone(0.75, 13.5, i % 2 ? 0x8a060e : 0x1c0204, 4, 0);
      r.rotation.z = (i / 18) * TAU; rays.add(r);
    }
    const hu = k.add(hunter3D(0x2a0104)); hu.scale.setScalar(0.85);
    const rf = k.add(rifle3D(0x4a2618, 0x222634, true), 0.7, 1.85, 0.38); rf.scale.setScalar(1.5); rf.rotation.z = 0.62;
    const muzzle = k.add(sprite3D('star', 2.4, 0xfff2a8, true), 2.55, 3.2, 0.55);
    const db = k.actor('doubao', 1.75).wear('hood');
    const wh = k.actor('whale', 1.15);
    const cl = k.actor('claude', 1.15).wear('crown');
    const roses = many(12, i => k.add(rose3D(0.22 + rnd(i) * 0.12, i % 3 ? 0xe63946 : 0xffffff)));
    const ravens = many(10, () => k.add(cone(0.2, 0.6, 0x0b0a0c, 4, 0)));

    return ({ t, u, T, bt, hud }) => {
      rays.rotation.z = T * 0.55; rays.scale.setScalar(1 + bt.pulse * 0.05);
      db.act('nod', T, 91.06).at(-0.2, 0.0, 0.85);
      wh.act('point', T).at(-2.5, 0.0, 0.25);
      cl.act('hop', T).at(2.35, 0.0, 0.25);
      const hf = eio(seg(t, 92.6, 92.95));
      hu.position.set(4.1 + hf * 2.8, 0.1 - hf * 0.8, -1.0); hu.rotation.z = -hf * 1.6;
      const fire = hit(t, 92.6, 0.16);
      muzzle.visible = fire > 0; muzzle.scale.setScalar(1.2 + fire * 2.4); muzzle.rotation.z = T * 12;
      roses.forEach((r, i) => {
        const kk = (T - 91.06) * (0.5 + rnd(i) * 0.6);
        r.position.set((rnd(i * 3) - 0.5) * 11 + Math.sin(T + i) * 0.3, 5.4 - ((kk * 3.6 + rnd(i * 7) * 7) % 7), 0.9);
        r.rotation.set(T * 2, T + i, i);
      });
      ravens.forEach((b, i) => {
        const kk = seg(t, 91.74, 93.08), ang = (rnd(i * 7) - 0.5) * 2.2;
        b.visible = kk > 0;
        b.position.set((i - 5) * 0.9 + Math.cos(ang) * kk * 7, 2.2 + kk * (3.2 + rnd(i) * 2.5), -1.5);
        b.rotation.z = PI / 2 + Math.sin(T * 16 + i) * 0.5;
      });
      hud.flash = hit(t, 91.08, 0.12) * 0.6 + hit(t, 91.74, 0.14) * 0.65 + hit(t, 92.6, 0.14) * 0.8;
      hud.shake = hit(t, 91.08, 0.3) * 0.42 + hit(t, 91.74, 0.35) * 0.5 + hit(t, 92.6, 0.3) * 0.5;
      return cam([0, 2.1, 10.0 - eo(u) * 1.0], [0, 2.15, 0], 36, 0.025);
    };
  });

  /* ───── C5：毙掉 这 循环的 回响！（两枪轰碎旋转的 18 张童话套路螺旋轮盘 + 绯红音波环） ───── */
  shot('C5', 93.08, 96.98, 'crimson', k => {
    k.add(disc(140, 0x160205));
    const ring = k.add(new THREE.Group(), 0, 2.8, -1.6);
    const mk = [
      () => { const w = wolf3D(0x6c7496); w.scale.setScalar(0.22); w.position.set(0, -0.32, 0.06); return w; },
      () => heart3D(PAL.red, 0.4),
      () => crown3D(0.5),
      () => { const tw = tower3D(5); tw.scale.setScalar(0.09); tw.position.y = -0.45; return tw; },
      () => lips3D(PAL.red, 0.22),
      () => { const c = clock(0.36); return c.g; },
    ];
    // 18 张套路牌排成螺旋轮盘（致敬《开头参照》的红黑循环螺旋）
    const cards = many(18, i => {
      const g = new THREE.Group();
      put(g, box(0.95, 1.25, 0.08, i % 2 ? PAL.paper : 0xffe9ee), 0, -0.62, -0.04);
      const ic = mk[i % 6](); ic.position.z = 0.06; g.add(ic); ring.add(g); return g;
    });
    const echo = many(4, i => k.add(mesh(new THREE.TorusGeometry(1, 0.055, 6, 36), basic(i % 2 ? 0xffffff : 0xe01b24), 0), 0, 2.8, -0.8));

    const db = k.actor('doubao', 1.05).wear('hood');
    const wh = k.actor('whale', 0.96);
    const gp = k.actor('gpt', 0.96);
    const rf = k.add(rifle3D(0x5c341e, 0x2e3342, true), 0.45, 1.15, 1.55); rf.scale.setScalar(0.55); rf.rotation.z = 1.25;
    const shotLine = bar3D(0.65, 1.9, 0.15, 3.5, 0.07, 0xffffff, true); k.add(shotLine, 0, 0, 1.45);
    const boom = k.add(sprite3D('star', 2.5, 0xffffff, true), 0.72, 2.05, 1.65);

    return ({ t, u, T, bt, hud }) => {
      const brk = eo(seg(t, 95.28, 96.3));
      ring.rotation.z = -T * 0.95 - Math.max(0, t - 93.88) * 1.75;
      cards.forEach((c, i) => {
        const a = (i / 18) * TAU, R = 2.4 + (i % 3) * 0.45 + brk * 11;
        c.position.set(Math.cos(a) * R, Math.sin(a) * R, (i % 3) * -0.25);
        c.rotation.z = a - PI / 2 + brk * (3 + i); c.scale.setScalar(0.75 + bt.pulse * 0.08);
      });
      [95.28, 95.82, 96.33, 96.84].forEach((a, i) => {
        const kk = seg(t, a, a + 0.9), r = echo[i]; r.visible = kk > 0 && kk < 1;
        r.scale.setScalar(0.5 + eo(kk) * 7.5); (r.material as THREE.Material).opacity = 1 - kk;
      });
      const fire = hit(t, 93.13, 0.15) + hit(t, 93.6, 0.15);
      shotLine.visible = boom.visible = fire > 0; boom.scale.setScalar(0.8 + fire * 1.9); boom.rotation.z = T * 9;
      db.act('idle', T).at(0, 0.0, 1.4).lift(-fire * 0.08);
      wh.act('point', T).at(-1.6, 0.0, 1.1);
      gp.act('rage', T).at(1.7, 0.25, 1.0).flip().noShadow();

      hud.flash = hit(t, 93.13, 0.14) * 0.85 + hit(t, 93.6, 0.14) * 0.7 + hit(t, 95.28, 0.16) * 0.62 + hit(t, 95.82, 0.14) * 0.38;
      hud.flashCol = t > 95 ? '#ff2a4a' : '#fff';
      hud.shake = hit(t, 93.13, 0.3) * 0.55 + hit(t, 93.6, 0.3) * 0.48 + hit(t, 95.28, 0.35) * 0.48 + hit(t, 95.82, 0.3) * 0.42;
      return cam([0, 2.2, 11.0 - u * 1.1], [0, 2.3, 0], 36, (t - 93.08) * 0.025);
    };
  });

  /* ───── C6a：我（97.05）对（97.51）此！（97.70）感——（三座高对比柱台逐拍跃起，97.98 三人齐转向镜头蓄力） ───── */
  shot('C6a', 96.98, K.hush, 'magenta', k => {
    k.add(disc(120, 0x0e040c));
    const who = ['whale', 'doubao', 'claude'] as const, cols = [PAL.mag, 0xffffff, 0xd61e2a], ts = [K.wo, K.dui, K.ci];
    const cells = who.map((w, i) => {
      const g = new THREE.Group(); k.add(g, -3.65 + i * 3.65, 0, 0);
      put(g, box(3.4, 6.2, 0.5, cols[i]), 0, 0, -0.35);
      const a = k.actor(w, 1.5); if (w === 'doubao') a.wear('hood'); if (w === 'claude') a.wear('crown');
      return { g, a, x: -3.65 + i * 3.65 };
    });
    return ({ t, T, hud }) => {
      cells.forEach((c, i) => {
        const show = t >= ts[i]; c.g.visible = show;
        c.g.position.y = -hit(t, ts[i], 0.2) * 1.1;
        if (!show) c.a.hide();
        else c.a.act(t >= K.gan ? 'idle' : i === 0 ? 'point' : i === 1 ? 'nod' : 'shake', T, ts[i])
          .at(c.x, 0.08 + c.g.position.y, 0.2).sil(seg(t, K.gan, K.gan + 0.35) * 0.55);
      });
      hud.fade = seg(t, K.gan, K.hush) * 0.38;
      hud.shake = ts.reduce((a, x) => a + hit(t, x, 0.2) * 0.42, 0) + hit(t, K.gan, 0.2) * 0.2;
      hud.flash = hit(t, K.wo, 0.1) * 0.48;
      return cam([0, 2.3, 10.6 - seg(t, K.gan, K.hush) * 0.85], [0, 2.2, 0], 35);
    };
  });

  /* ───── C6b：98.42–99.01 全曲唯一静音心跳（彩窗大教堂下被红链束缚的白色飞鸟）→ 99.01 断链展翅高飞 → 99.92 舞台轰塌 ───── */
  shot('C6b', K.hush, 100.9, 'crimson', k => {
    k.add(disc(200, 0x261020));
    k.add(castle(), 0, 0, -28, 0, 1.2);
    // 哥特绯红彩窗背景（致敬《开头参照》）
    for (const wx of [-4.6, 0, 4.6]) k.add(stainedWindow3D(3.0, 6.2, 0x8a0c22), wx, 0.2, -5.2);
    const archL = k.add(box(1.1, 6.2, 1.1, PAL.gold), -5.0, 0, 0.4);
    const archR = k.add(box(1.1, 6.2, 1.1, PAL.gold), 5.0, 0, 0.4);
    const beam = k.add(box(11.4, 1.1, 1.2, PAL.goldD), 0, 5.8, 0.4);
    const deb = many(28, i => k.add(box(0.35 + rnd(i) * 0.35, 0.22 + rnd(i * 3) * 0.25, 0.25, i % 2 ? PAL.gold : PAL.goldL)));
    const spot = k.add(spotCone(0.25, 1.9, 9.5, 0xfff2e0, 0.22), -0.1, 0, 0.6);

    // 挣脱红链展翅的白色飞鸟（核心象征！）
    const bird = k.add(bird3D(0xffffff), 0, 3.35, -0.4); bird.scale.setScalar(0.95);
    const chainL = k.add(bar3D(-3.2, 0.4, -0.2, 3.2, 0.08, 0xd61e2a, true), 0, 0, -0.45);
    const chainR = k.add(bar3D(3.2, 0.4, 0.2, 3.2, 0.08, 0xd61e2a, true), 0, 0, -0.45);
    const chainSparks = shards3D(14, [0xff2d4a, 0xffe484, 0xffffff], 0.2); chainSparks.forEach(m => k.add(m));

    const db = k.actor('doubao', 1.22).wear('hood');
    const wh = k.actor('whale', 1.18);
    const cl = k.actor('claude', 1.18).wear('crown');
    const gp = k.actor('gpt', 1.12);
    const rf = k.add(rifle3D(0x5c341e, 0x2e3342, true)); rf.scale.setScalar(0.5);
    const fwA = burst3D(k.root, 26, 0xffd166), fwB = burst3D(k.root, 22, 0xff7cc4);

    return ({ t, T, hud }) => {
      const quiet = t < K.dao, fall = ei(seg(t, K.fan, K.fan + 0.8)), blast = eo(seg(t, K.dao, K.dao + 0.5));
      const soar = eo(seg(t, K.dao, 100.7));
      spot.visible = quiet; (spot.material as THREE.Material).opacity = 0.22 * seg(t, K.hush, K.hush + 0.15);

      // 静音里：小红帽在追光下举枪抬头，上方白鸟被红链拉扯挣扎；99.01 断链冲天而起！
      const flap = quiet ? Math.sin(T * 10) * 0.22 : Math.sin(T * 18) * 0.62;
      bird.userData.wl.rotation.z = flap; bird.userData.wr.rotation.z = -flap;
      bird.position.set(soar * 1.4, 3.35 + (quiet ? Math.sin(T * 6) * 0.08 : soar * 5.2), -0.4 - soar * 1.5);
      bird.scale.setScalar(0.95 + soar * 0.45);
      chainL.visible = chainR.visible = quiet;
      chainSparks.forEach((m, i) => {
        const kk = seg(t, K.dao, K.dao + 0.65), a = rnd(i * 3) * TAU;
        m.visible = kk > 0 && kk < 1;
        m.position.set(Math.cos(a) * kk * 4.5, 3.2 + Math.sin(a) * kk * 3.0 - kk * kk * 2.2, -0.3);
        m.rotation.set(kk * 9, kk * 7, i);
      });

      db.act(quiet ? 'idle' : 'hop', T, K.dao).at(-0.2, 0, 0.65).sil(quiet ? 0.12 : 0);
      wh.act(quiet ? 'idle' : 'wave', T).at(-2.35, 0, 0.35).sil(quiet ? 1 : 0).alpha(quiet ? 0.52 : 1);
      cl.act(quiet ? 'idle' : 'hop', T + 0.1).at(2.0, 0, 0.35).sil(quiet ? 1 : 0).alpha(quiet ? 0.52 : 1);
      gp.act(quiet ? 'hover' : 'rage', T).at(3.75, 0.25, 0.25).sil(quiet ? 1 : 0).alpha(quiet ? 0.45 : 1).noShadow();
      rf.position.set(0.18, 1.0 + (quiet ? seg(t, K.hush, K.dao) * 0.35 : Math.abs(Math.sin(T * 12)) * 0.15), 0.8);
      rf.rotation.z = quiet ? lerp(0.6, 1.25, seg(t, K.hush, K.dao)) : 1.3;

      archL.position.set(-5.0 - blast * 0.6 - fall * 5, -fall * 3, 0.4); archL.rotation.z = blast * 0.12 + fall * 0.9;
      archR.position.set(5.0 + blast * 0.6 + fall * 5, -fall * 3, 0.4); archR.rotation.z = -blast * 0.12 - fall * 0.9;
      beam.position.y = 5.8 + blast * 0.4 + fall * 8; beam.rotation.z = fall * 0.35;
      deb.forEach((m, i) => {
        const kk = seg(t, K.fan, K.fan + 1.0); m.visible = kk > 0;
        m.position.set((rnd(i * 3) - 0.5) * 11, 5.5 - kk * (5 + rnd(i) * 7), 0.5 + rnd(i * 5));
        m.rotation.set(T * 5 + i, T * 3, i);
      });
      fwA(t, K.dao, -3.5, 7.5, -8, 4); fwB(t, 100.0, 3.5, 8.5, -9, 4);
      hud.fade = quiet ? 0.48 * seg(t, K.hush, K.hush + 0.1) * (1 - seg(t, K.dao - 0.04, K.dao)) : 0;
      hud.flash = hit(t, K.dao, 0.22) * 0.95 + hit(t, K.yan, 0.12) * 0.48 + hit(t, K.fan, 0.2) * 0.78;
      hud.shake = hit(t, K.dao, 0.45) * 0.65 + hit(t, K.yan, 0.3) * 0.42 + hit(t, K.fan, 0.5) * 0.75;
      if (quiet) return cam([-0.15, 2.35, lerp(9.4, 8.4, seg(t, K.hush, K.dao))], [-0.15, 2.3, 0.2], 35);
      return cam([0, 2.45, 11.0 + eo(seg(t, K.fan, 100.9)) * 0.9], [0, 2.45, 0], 36);
    };
  });

  /* ───── OUT：尾声——回到《童话镇》3D 晨光全景，全员 8 人紧密成列沿七彩河畔迎着日出前行 ───── */
  shot('OUT', 100.9, 130, 'afterRain', k => {
    const town = k.shared('town', buildTown);
    const fw = new Fireworks(k.root, FW_OUT.n, 22, 8);
    const lamps = many(16, () => k.add(lantern(0xffb05a, 0.22)));
    const bk = book(); bk.g.scale.setScalar(0.55); k.add(bk.g, 19, 0.05, 19, 0.4);
    k.add(box(0.5, 4.2, 0.5, PAL.goldD), 22, 0.25, 20.5, 0.2).rotation.z = 1.45;
    k.add(bridge(12, 2.4), 10, 0, town.zAt(10), PI / 2);

    // 7 位地面角色队距收紧到 1.25u，让队尾的狐狸也从第一帧就完整在 16:9 画幅内
    const lineDef: { id: 'zai' | 'qwen' | 'gemini' | 'kimi' | 'claude' | 'whale' | 'doubao'; wear?: 'hood' | 'bow' | 'crown' | 'tophat' | 'tiara'; x0: number }[] = [
      { id: 'zai', x0: 20.2 }, { id: 'qwen', wear: 'tophat', x0: 21.45 }, { id: 'gemini', wear: 'bow', x0: 22.7 },
      { id: 'kimi', wear: 'tiara', x0: 23.95 }, { id: 'claude', wear: 'crown', x0: 25.2 },
      { id: 'whale', x0: 26.45 }, { id: 'doubao', wear: 'hood', x0: 27.7 },
    ];
    const cast = lineDef.map(c => { const a = k.actor(c.id); if (c.wear) a.wear(c.wear); return { ...c, a }; });
    const gpt = k.actor('gpt', 1.12);
    const rf = k.add(rifle3D(0x5c341e, 0x2e3342, true), 0, 0, 0); rf.scale.setScalar(0.45); rf.rotation.z = 2.15;

    const L = [
      txt('故事的最后——', 0.5, { font: FONT.serif, sp: 0.22, color: '#fff', stroke: '#2a082c', sw: 0.06 }),
      txt('她没有等谁来拯救', 0.5, { font: FONT.serif, sp: 0.22, color: '#fff', stroke: '#2a082c', sw: 0.06 }),
      txt('她自己，写下结局。', 0.94, { rough: true, color: '#fff', stroke: '#2a082c', sw: 0.06 }),
      txt('逃离童话镇', 1.32, { rough: true, color: '#fff', stroke: '#2a082c', sw: 0.06 }),
    ];
    L.forEach(m => k.add(m));

    return ({ t, T, bt, hud }) => {
      useTown(k, town, 1, true, 0xffd6cc);
      const dt = t - 100.9, walkDist = dt * 1.15;
      cast.forEach((c, i) => {
        const x = c.x0 + walkDist, z = 16.4 + (i % 2) * 0.8;
        c.a.walkBy(walkDist + i * 0.25).at(x, 0.05, z).sq((bt.idx + i) % 2 ? 0 : beatSq(bt, 0.04));
      });
      const dx = 27.7 + walkDist;
      rf.position.set(dx - 0.15, 1.05, 16.35);
      gpt.walkBy(walkDist * 1.2).at(dx + 1.65, 0.95 + Math.sin(T * 2.2) * 0.22, 16.1).noShadow();

      fw.update(T, 40, 26, -64, 42, FW_OUT.period);
      lamps.forEach((l, i) => l.position.set(16 + rnd(i) * 36 + Math.sin(T * 0.5 + i) * 0.8, 1.5 + ((T * 0.9 + i * 1.7) % 16), -6 + rnd(i + 3) * 18));

      const cx = 24.4 + walkDist;
      const Ts = [[101.3, 103.2], [103.3, 105.2], [105.3, 107.6], [107.8, 130]];
      L.forEach((m, i) => {
        const [a, b] = Ts[i];
        (m.material as THREE.Material).opacity = seg(t, a, a + 0.5) * (1 - seg(t, b - 0.4, b));
        m.visible = t > a && t < b;
        m.position.set(cx + 0.2, (i < 2 ? 4.0 : 3.9) + seg(t, a, b) * 0.12, 17.4);
      });

      if (t < 101.5) hud.flash = 1 - seg(t, 100.9, 101.5);
      return cam([cx - 0.2, lerp(2.3, 3.1, eio(seg(t, 101, 110))), lerp(28.0, 30.8, eio(seg(t, 101, 110)))],
        [cx + 0.3, 2.35, 12], 36);
    };
  });
}
export const _u4 = [bt, house, setOp];
