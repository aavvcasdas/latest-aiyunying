// 主歌：一句歌词一个场景，句子里的词再拆成场景内的切镜。画面里不放任何字。
import * as THREE from 'three';
import type { SceneDef } from './engine';
import {
  GEO, Swarm, back, ball, basic, bird, blob, box, clamp, cloud, cone, cyl, disc, eio, eout, flapBird, frac, glow, hop, house, lamp, lerp, mixC, mixV, put, ring, seg, setSky, ss, stars, toon, tree,
  type Actor, type V3,
} from './kit';

const TAU = Math.PI * 2;
const PASTEL = ['#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#a0c4ff', '#ffc6ff'];
/** 群像的默认站姿：龙娘悬浮，其余待机 */
export function pose(a: Actor, t: number, alt = false) {
  if (a.id === 'gpt') a.play('hover', t);
  else if (a.id === 'zai') a.play(alt ? 'doze' : 'idle', t, 6);
  else if (a.id === 'gemini') a.play(alt ? 'lookaround' : 'idle', t);
  else a.play('idle', t);
}

/* A · 看昨天的我们走远了（0.00 – 5.15）—— 吃着饭的本鲸，被「昨天的自己和小克」从身边路过 */
const sceneA: SceneDef = {
  id: 'A', t0: 0,
  build(k) {
    k.sky('#f3a683', '#ffd3a1', '#ffe8c7'); k.setFog('#ffd9ad', 32, 150);
    k.lights('#fff1dc', '#e0a67c', 1.15, '#ffc58f', 1.3, [6, 5, -9]);
    k.add(disc(170, '#f1c58d'));
    const D: V3 = [0.55, 0, -0.835], N: V3 = [0.835, 0, 0.55], S: V3 = [-2, 0, 6];
    const P = (s: number, n = 0, y = 0): V3 => [S[0] + D[0] * s + N[0] * n, y, S[2] + D[2] * s + N[2] * n];
    const road = k.add(box(2.6, 0.04, 130, '#ffe9c4'), ...P(50)); road.rotation.y = Math.atan2(D[0], D[2]);
    const cols = ['#f4a261', '#e9c46a', '#e76f51', '#f6bd60'];
    for (let i = 0; i < 17; i++) {
      const s = 1 + i * 5;
      for (const side of [-1, 1]) {
        if ((i + (side > 0 ? 1 : 0)) % 3 === 0) k.add(lamp(2.8, '#fff0b8', '#b98a6a'), ...P(s, side * 2.1));
        else { const tr = k.add(tree({ h: 2.6 + k.rnd() * 1.6, c: cols[(i + side + 4) % 4], c2: cols[(i + 1) % 4], round: true }), ...P(s + k.rnd() * 2, side * (3.4 + k.rnd() * 2.5))); tr.rotation.y = k.rnd() * 6; }
      }
    }
    for (let i = 0; i < 6; i++) { const h = k.add(blob(18, '#e8b27a'), ...P(60 + i * 14, (i % 2 ? 1 : -1) * (34 + i * 5), -2)); h.scale.set(1.7, 0.42, 1.1); }
    k.add(ball(26, basic('#fff6d6', { fog: false })), ...P(240, 0, 15));
    k.add(glow('#ffc47a', 190, 0.75), ...P(238, 0, 15));
    for (let i = 0; i < 5; i++) k.add(cloud('#fff3e2', 3 + k.rnd() * 3), ...P(50 + i * 20, (i % 2 ? 1 : -1) * (14 + i * 6), 12 + k.rnd() * 8));
    const petals = new Swarm(GEO.petal, toon('#ffb4a2'), 36, k.root);
    const pr = Array.from({ length: 36 }, () => [k.rnd(), k.rnd(), k.rnd(), k.rnd()]);

    const whale = k.actor('whale'), gw = k.actor('whale'), gc = k.actor('claude');
    const q = k.thing('fx_question', 1.5), sweat = k.thing('fx_sweat', 1.3);
    const sp = [0, 1, 2].map(() => k.thing('fx_sparkle_0', 1.6));
    const ghost = { tint: '#ffe6a8', glow: 0.16 };

    return ({ t, T }) => {
      petals.n && pr.forEach((r, i) => { const s = 6 + frac(r[0] + T * 0.03) * 50; petals.put(i, ...P(s, (r[1] - 0.5) * 12, 0.3 + r[2] * 3 + Math.sin(T * 1.3 + i) * 0.3) as V3, 0.25 + r[3] * 0.3, T + i, T * 0.7 + i, 0); });
      petals.flush();
      const by = hop(T, 0.3125, 0.07);
      if (t < 2.5) {
        // 看 · 昨天的我们：她还在干饭，昨天的两个人从旁边蹦过去
        const w: V3 = [1.35, 0, 6.8];
        if (t < 1.25) whale.play('eat', t, 10); else whale.play('surprise', t - 1.25, 12, false);
        whale.at(...w).look({ sy: 1 + (t > 1.25 ? 0.08 * Math.exp(-(t - 1.25) * 8) : 0) });
        if (t > 1.35) q.at(w[0] + 0.75, 1.55 + back(seg(1.35, 1.6, t)) * 0.2, w[2] + 0.02).look({ s: back(seg(1.35, 1.6, t)), rot: Math.sin(t * 9) * 0.15 });
        const s = lerp(-0.5, 5.5, t / 2.5);
        gw.play('walk', t, 12).at(...P(s + 1.0, 0.2, by)).look({ ...ghost, alpha: 0.86 });
        gc.play('walk', t + 0.2, 12).at(...P(s, 0.95, hop(T + 0.15, 0.3125, 0.07))).look({ ...ghost, alpha: 0.86 });
        sp.forEach((x, i) => x.set(`fx_sparkle_${(Math.floor(T * 8) + i) % 3}`).at(...P(s - 0.9 - i * 0.8, 0.6, 0.5 + 0.5 * Math.sin(T * 5 + i * 2))).look({ s: 1 - i * 0.2 }));
        const u = t / 2.5;
        return { p: [0.5 - 0.5 * u, 1.25, 12.8 - 0.8 * u], l: [0.1, 1.0, 5], fov: 33 };
      }
      // 走远了：两个人沿着路一直蹦向夕阳，她挥手挥到一半才想起碗还没放下
      const tt = t - 2.5, u = tt / 2.65;
      const s = 5 + tt * 8 + tt * tt * 2.2, a = lerp(0.85, 0.3, u);
      gw.play('walk', t, 12).at(...P(s + 1.0, 0.6, by)).look({ ...ghost, alpha: a });
      gc.play('walk', t + 0.2, 12).at(...P(s, 1.3, hop(T + 0.15, 0.3125, 0.07))).look({ ...ghost, alpha: a });
      sp.forEach((x, i) => x.set(`fx_sparkle_${(Math.floor(T * 8) + i) % 3}`).at(...P(s - 1.2 - i * 1.4, 1.0, 0.6 + 0.4 * Math.sin(T * 5 + i * 2))).look({ s: 1.6 - i * 0.3 }));
      const w = P(1.6, -0.5);
      if (tt < 1.7) whale.play('wave', tt, 10); else whale.play('sad', tt - 1.7, 8, false);
      whale.at(...w);
      if (tt > 1.7) sweat.at(w[0] + 0.6, 1.3 - (tt - 1.7) * 0.4, w[2] + 0.02).look({ alpha: 1 - seg(2.2, 2.65, tt) });
      const cp = P(-5.2, -2.3, 1.9 + u * 0.9), cl = P(16, 0.4, 1.4);
      return { p: cp, l: cl, fov: 37, bloom: 0.42 };
    };
  },
};

/* B · 在命运广场中央等待（5.15 – 10.55）—— 广场是一只命运转盘，指针最后停在饭盆上 */
const sceneB: SceneDef = {
  id: 'B', t0: 5.15,
  build(k) {
    const sky = k.sky('#9fd0f0', '#ffe9cf', '#ffdcb6'); const fog = k.setFog('#ffe6c8', 40, 160);
    const L = k.lights('#ffffff', '#e8c9a0', 1.15, '#fff1d0', 1.2, [5, 9, 6]);
    k.add(disc(120, '#ead3b2'));
    const wheel = k.add(new THREE.Group(), 0, 0.01, 0);
    for (let i = 0; i < 12; i++) wheel.add(new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 0.1, 5, 1, false, (i * TAU) / 12, TAU / 12).translate(0, 0.05, 0), toon(PASTEL[i % 6])));
    for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; put(blob(0.16, '#ffffff', 0), Math.sin(a) * 6.6, 0.2, Math.cos(a) * 6.6, wheel); }
    k.add(cyl(7.5, 7.7, 0.08, '#fff7ea', 48), 0, -0.02, 0);
    k.add(cyl(1.9, 2.0, 0.16, '#fff7ea', 32), 0, 0, 0);
    k.add(cyl(1.5, 1.5, 0.18, '#ffd166', 32), 0, 0, 0);
    // 指针：固定在靠镜头这一侧的大箭头
    const arrow = k.add(new THREE.Group(), 5.3, 0, 0);
    const head = put(cone(0.42, 0.7, '#ff6b6b', 6), 0, 0, 0, arrow); head.rotation.x = Math.PI;
    put(cyl(0.16, 0.16, 0.5, '#ff6b6b', 8), 0, 0, 0, arrow);
    put(ball(0.26, '#fff7ea', 10), 0, 0.6, 0, arrow);
    const lamps: THREE.Group[] = [];
    for (let i = 0; i < 10; i++) { const a = (i + 0.5) * (TAU / 10); lamps.push(k.add(lamp(3.2, '#ffe9a8', '#8d7b9a'), Math.sin(a) * 9.6, 0, Math.cos(a) * 9.6)); }
    const hc = ['#ffadad', '#ffd6a5', '#bde0fe', '#cdb4db', '#b9fbc0', '#fff1c1'];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU + 0.2, r = 15 + (i % 3) * 3.2;
      if (Math.cos(a) > 0.55) continue; // 镜头这一侧留空
      const h = k.add(house(hc[i % 6], hc[(i + 2) % 6] === hc[i % 6] ? '#e76f51' : '#e98a6b', 2.6 + (i % 2), 2 + (i % 3) * 0.7), Math.sin(a) * r, 0, Math.cos(a) * r); h.rotation.y = a + Math.PI;
    }
    for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU + 0.45, r = 12 + (i % 2) * 9; if (Math.cos(a) > 0.7) continue; k.add(tree({ h: 3 + (i % 3), c: '#95d5b2', c2: '#74c69d', round: i % 2 === 0 }), Math.sin(a) * r, 0, Math.cos(a) * r); }
    for (let i = 0; i < 4; i++) k.add(cloud('#ffffff', 3 + i), -30 + i * 20, 16 + (i % 2) * 5, -50 - i * 8);
    const keys = ['prop_bowl', 'prop_teacup', 'prop_book', 'prop_hourglass', 'prop_basket', 'prop_catclock', 'prop_scroll', 'prop_fan'];
    const props = keys.map((key) => k.thing(key, 2.6, true));
    const whale = k.actor('whale'), glass = k.thing('prop_hourglass', 1.7, true), zzz = k.thing('fx_zzz_0', 1.6);
    const birds = [0, 1, 2, 3, 4].map((i) => { const b = k.add(bird(i === 2 ? '#dfe7ff' : '#ffffff')); b.scale.setScalar(1.25); return b; });
    const targets: V3[] = [[0.02, 1.58, 0.06], [-1.0, 0.18, 0.7], [1.25, 0.18, 0.55], [-0.45, 0.18, 1.2], [0.75, 0.18, 1.15]];

    return ({ t, T }) => {
      // 转盘越转越慢，最后饭盆正好停在指针下面
      const th = -5.2 * Math.pow(1 - clamp(t / 4.7), 2.4);
      wheel.rotation.y = th;
      props.forEach((p, i) => { const a = th + (i * TAU) / 8 + Math.PI / 2; p.at(Math.sin(a) * 5.3, 0.12 + hop(T + i * 0.2, 0.625, 0.1), Math.cos(a) * 5.3, 0.12).look({ s: i === 0 && t > 4.7 ? 1 + 0.25 * Math.exp(-(t - 4.7) * 5) : 1 }); });
      arrow.position.y = 2.25 + Math.sin(T * 4) * 0.08 - (t > 4.7 ? 0.35 * Math.exp(-(t - 4.7) * 6) : 0);
      // 等着等着，天色从午后走到傍晚
      const dusk = ss(2.2, 5.2, t);
      setSky(sky, mixC('#9fd0f0', '#8f8fd0', dusk), mixC('#ffe9cf', '#ffc09a', dusk), mixC('#ffdcb6', '#ffb89a', dusk));
      fog.color.set(mixC('#ffe6c8', '#f6b9a0', dusk)); L.dir.color.set(mixC('#fff1d0', '#ff9f7a', dusk)); L.hemi.intensity = 1.15 - 0.3 * dusk;
      lamps.forEach((l) => { (l.userData.halo as THREE.Sprite).material.opacity = 0.1 + 0.6 * dusk; });
      if (t < 2.2) {
        // 在 · 命运广场
        const x = lerp(-6.2, 0, eout(t / 2.0));
        if (t < 2.0) whale.play('walk', t, 12).at(x, 0.18 + hop(T, 0.3125, 0.06), 0, 0.18); else whale.play('idle', t).at(0, 0.18, 0, 0.18);
        birds.forEach((b, i) => { const a = T * 0.8 + i * 1.3; b.position.set(Math.sin(a) * (9 + i), 6 + i * 0.6 + Math.sin(T * 2 + i), Math.cos(a) * (7 + i)); b.rotation.set(0, a + Math.PI / 2, 0); flapBird(b, Math.sin(T * 18 + i) * 0.8); });
        const ph = -0.55 + t * 0.2;
        return { p: [Math.sin(ph) * 20, 9.5 - t * 0.6, Math.cos(ph) * 20], l: [0, 0.6, 0], fov: 40 };
      }
      // 中央 · 等待：沙漏漏完了，她站着打瞌睡，鸽子把她当成了雕像
      const tt = t - 2.2;
      const doze = tt > 1.5;
      if (doze) whale.play('nod', tt - 1.5, 5); else whale.play('idle', tt);
      whale.at(0, 0.18, 0, 0.18).look({ rot: doze ? Math.sin(T * 1.6) * 0.05 : 0 });
      glass.at(1.15, 0.18, 0.25, 0.18).look({ rot: tt > 1.2 && tt < 1.5 ? (tt - 1.2) * (Math.PI / 0.3) : 0 });
      if (doze) zzz.set(`fx_zzz_${Math.floor(T * 3) % 3}`).at(0.75, 1.75 + Math.sin(T * 2) * 0.06, 0.03);
      birds.forEach((b, i) => {
        const land = 0.25 + i * 0.42, u = eio(seg(land, land + 0.9, tt)), tg = targets[i];
        const from: V3 = [(i % 2 ? 7 : -7) + i, 6.5, -3 + i];
        const p = mixV(from, tg, u); p[1] += Math.sin(u * Math.PI) * 1.2;
        b.position.set(p[0], p[1], p[2]); b.rotation.set(u >= 1 && i > 0 ? Math.max(0, Math.sin(T * 9 + i * 2)) * 0.7 : 0, u >= 1 ? (i === 0 ? 0 : Math.atan2(-tg[0], -tg[2] + 0.3)) : Math.atan2(tg[0] - from[0], tg[2] - from[2]), 0);
        flapBird(b, u < 1 ? Math.sin(T * 20 + i) * 0.8 : 0.05);
      });
      const u = eio(tt / 3.2);
      return { p: [lerp(-1.5, -0.6, u), lerp(7.2, 3.3, u), lerp(12, 8.4, u)], l: [lerp(0.6, 0.9, u), lerp(0.6, 0.9, u), 0.8 - u * 0.6], fov: 36 };
    };
  },
};

/* C · 那模糊的肩膀（10.55 – 13.15）—— 小克走进雾里，本鲸踮脚蹦着也看不清 */
const sceneC: SceneDef = {
  id: 'C', t0: 10.55,
  build(k) {
    k.sky('#cbc3d8', '#e9e1ea', '#e9e1ea'); k.setFog('#e4dce8', 4.5, 21);
    k.lights('#ffffff', '#cfc4d6', 1.3, '#fff0f0', 0.5, [2, 6, 4]);
    k.add(disc(60, '#cfc5d4'));
    const path = k.add(box(2.2, 0.03, 40, '#ddd3e0'), 2.2, 0, -6); path.rotation.y = Math.atan2(0.31, -1) + Math.PI;
    for (let i = 0; i < 6; i++) k.add(lamp(2.9, '#fff3c4', '#9a90a8'), -1.6 + i * 1.3 + (i % 2 ? 3.4 : 0), 0, -1.2 - i * 2.6);
    for (let i = 0; i < 10; i++) k.add(tree({ h: 3 + (i % 3), c: '#b9b2c6', c2: '#a9a2ba', trunk: '#8f879c', round: i % 2 === 0 }), -6 + i * 2.1 + (i % 2) * 5, 0, -2 - (i % 5) * 2.4);
    const mist = basic('#ffffff', { opacity: 0.06, fog: false });
    const banks = [0, 1, 2, 3, 4, 5, 6].map((i) => k.add(cloud('#fff', 1.5 + (i % 3) * 0.5, mist), -4 + i * 1.7, 0.2 + (i % 2) * 0.3, 1.5 - i * 1.6));
    const claude = k.actor('claude'); const echo = [0, 1, 2].map(() => k.actor('claude', 1, false));
    const whale = k.actor('whale'), q = k.thing('fx_question', 1.4), sw = k.thing('fx_sweat', 1.2);
    const A: V3 = [0.75, 0, 3.3], B: V3 = [4.2, 0, -7.5];

    return ({ t, u, T }) => {
      banks.forEach((b, i) => { b.position.x = -4 + i * 1.7 + Math.sin(T * 0.5 + i) * 0.8 + t * 0.25; });
      const at = (uu: number) => mixV(A, B, clamp(uu));
      const p = at(u * 0.9);
      claude.play('walk', t, 9).at(p[0], hop(T, 0.3125, 0.05), p[2]).look({ sil: 0.12 + 0.6 * u, silColor: '#e4dce8', alpha: 1 - 0.55 * ss(0.45, 1, u) });
      echo.forEach((e, i) => { const pe = at(u * 0.9 - (i + 1) * 0.035 * (0.4 + u)); e.play('walk', t - (i + 1) * 0.07, 9).at(pe[0] - 0.02 * (i + 1), 0, pe[2] + 0.01 * (i + 1)).look({ sil: 0.7, silColor: '#efe8f2', alpha: (0.32 - i * 0.08) * (0.5 + u) }); });
      // 前景：本鲸一下一下蹦起来想越过雾看清楚
      const jump = hop(t, 0.625, 0.55) * (t > 0.6 ? 1 : 0);
      whale.play(t < 0.6 ? 'point' : 'hop', t, 10).at(0.1, t < 0.6 ? 0 : jump * 0.4, 1.4);
      if (t > 1.0) q.at(0.65, 1.8 + jump * 0.4, 1.42).look({ s: back(seg(1.0, 1.25, t)), rot: 0.2 });
      if (t > 1.7) sw.at(-0.5, 1.5 - frac((t - 1.7) * 1.4) * 0.5, 1.42).look({ alpha: 1 - frac((t - 1.7) * 1.4) });
      const cu = eio(u);
      return { p: [lerp(-0.25, -1.2, cu), 1.42, lerp(5.5, 7.6, cu)], l: [lerp(0.95, 1.7, cu), lerp(1.3, 1.05, cu), lerp(3.0, 0, cu)], fov: lerp(27, 33, cu), bloom: 0.5 };
    };
  },
};

/* D · 越奔跑越渺小（13.15 – 20.20）—— 跑着跑着镜头拉远：脚下原来是一颗一直在转的小星球 */
const sceneD: SceneDef = {
  id: 'D', t0: 13.15,
  build(k) {
    k.sky('#7fb8f0', '#cfeaff', '#fff1d6'); k.bg.set('#cfeaff');
    k.lights('#ffffff', '#ffe2c0', 1.25, '#fff4d6', 1.25, [6, 10, 8]);
    const R = 9, UP = new THREE.Vector3(0, 1, 0);
    const PG = k.add(new THREE.Group(), 0, -R, 0);
    PG.add(ball(R, '#a9e3a4', 48));
    const pathRing = ring(R - 0.32, 0.4, '#f6dfae', 80); pathRing.scale.z = 3.2; PG.add(pathRing);
    const on = (o: THREE.Object3D, a: number, z: number, lift = 0) => {
      const r = Math.sqrt(R * R - z * z) + lift; o.position.set(Math.sin(a) * r, Math.cos(a) * r, z);
      o.quaternion.setFromUnitVectors(UP, o.position.clone().normalize()); PG.add(o);
    };
    const tc = ['#74c69d', '#95d5b2', '#ffb4a2', '#ffd166'];
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * TAU + k.rnd() * 0.1, far = i % 2 === 0, z = far ? -(1.9 + k.rnd() * 4.5) : 2.7 + k.rnd() * 1.4;
      if (i % 7 === 3) on(house(PASTEL[i % 6], '#e98a6b', 1.5, 1.2), a, far ? z - 0.5 : -3);
      else if (i % 5 === 1) on(lamp(2.2, '#fff0b8', '#8d7b9a'), a, far ? -1.6 : 1.6);
      else on(tree({ h: far ? 2.2 + k.rnd() * 1.2 : 0.8 + k.rnd() * 0.5, c: tc[i % 4], c2: tc[(i + 1) % 4], round: i % 3 !== 0 }), a, z);
    }
    for (let i = 0; i < 60; i++) { const f = blob(0.09 + k.rnd() * 0.06, ['#fff', '#ffc6ff', '#ffd166', '#ff8fab'][i % 4], 0); on(f, k.rnd() * TAU, (k.rnd() < 0.5 ? -1 : 1) * (1.5 + k.rnd() * 4), 0.05); }
    // 远处别的星球；其中一颗上面是越走越远的小克
    const planets: [number, number, number, number, string][] = [[-34, -6, -30, 5, '#ffc6d9'], [36, 17, -26, 3.6, '#ffd6a5'], [-24, 30, -46, 2.8, '#cdb4db'], [24, -30, -14, 4.2, '#bde0fe'], [-52, 22, -10, 3, '#fdffb6'], [58, -12, -40, 6, '#b9fbc0']];
    const others = planets.map(([x, y, z, r, c], i) => { const p = k.add(ball(r, c, 24), x, y, z); if (i % 2 === 0) { const rg = ring(r * 1.55, r * 0.07, '#ffffff', 48); rg.rotation.x = 1.25; p.add(rg); } return p; });
    put(tree({ h: 2.2, c: '#f4a261', round: true }), 1.2, 3.5, 0, others[1]).rotation.z = -0.3;
    const clouds = [0, 1, 2, 3, 4, 5, 6].map((i) => k.add(cloud('#ffffff', 2.5 + (i % 3) * 1.5), [-20, 22, -30, 34, -8, 14, -44][i], [6, 12, -14, -4, 22, -22, 10][i], [-12, -18, -6, -22, -30, -4, -24][i]));
    const twinkle = new Swarm(GEO.star, basic('#fff6c4'), 70, k.root);
    const tw = Array.from({ length: 70 }, () => [(k.rnd() - 0.5) * 170, (k.rnd() - 0.5) * 100, -20 - k.rnd() * 60, k.rnd() * 6]);
    const lines = new Swarm(new THREE.BoxGeometry(1.6, 0.02, 0.02), basic('#ffffff', { opacity: 0.7 }), 10, k.root);
    const rice = new Swarm(GEO.grain, basic('#ffffff'), 16, k.root);
    const whale = k.actor('whale'), claude = k.actor('claude', 2.2, false), sweat = [0, 1].map(() => k.thing('fx_sweat', 1.1)), ex = k.thing('fx_exclaim', 1.6);

    return ({ t, T }) => {
      PG.rotation.z = t * 0.85;
      others.forEach((o, i) => { o.rotation.y = T * 0.2 + i; o.position.y = planets[i][1] + Math.sin(T * 0.6 + i) * 0.8; });
      clouds.forEach((c, i) => { c.position.x += 0; c.rotation.y = Math.sin(T * 0.3 + i) * 0.2; });
      tw.forEach((s, i) => twinkle.put(i, s[0], s[1], s[2], (2.5 + 1.5 * Math.sin(T * 3 + s[3])) * (t > 2.5 ? 1 : 0), T + i, T * 0.7, 0));
      twinkle.flush();
      const run = hop(T, 0.15625, 0.1);
      whale.play('walk', t, 18).at(0, run, 0).look({ rot: -0.1 });
      for (let i = 0; i < 16; i++) { const a = frac(t * 1.6 + i / 16); rice.put(i, -0.3 - a * 2.6, 1.0 + Math.sin(a * 3.2) * 0.9 - a * a * 1.6 + (i % 3) * 0.1, 0.05 + (i % 4) * 0.05, 1.2 * (1 - a), a * 9, i, a * 7); }
      rice.flush();
      sweat.forEach((s, i) => { const a = frac(t * 2 + i * 0.5); s.at(-0.5 - a * 1.1, 1.5 + a * 0.5 - a * a * 0.6 + i * 0.1, 0.02).look({ alpha: 1 - a, rot: 1.2 }); });
      const far = t > 2.5;
      for (let i = 0; i < 10; i++) { const a = frac(t * 2.4 + i * 0.37); if (far) lines.hide(i); else lines.put(i, 6 - a * 13, 0.5 + ((i * 0.37) % 1) * 2.6, 1.6 - (i % 3) * 1.4, 1); }
      lines.flush();
      const cp = planets[1];
      claude.play('walk', t, 7).at(cp[0] + 0.2, others[1].position.y + cp[3] - 0.05, cp[2]).look({ alpha: far ? 1 - 0.55 * seg(4, 7, t) : 0, flip: false, sil: 0.2, silColor: '#ffe9d0' });
      if (!far) return { p: [1.5 + Math.sin(T * 17) * 0.015, 1.45 + Math.sin(T * 23) * 0.015, 7.2 - t * 0.3], l: [0.3, 1.0, 0], fov: 36 };
      // 越渺小：一路拉到她只剩一个点
      const tt = t - 2.5, kk = eio(tt / 4.3), dist = 6.5 * Math.exp(kk * 2.75);
      if (tt < 0.8) ex.at(0.7, 1.6 + run, 0.02).look({ s: back(seg(0, 0.2, tt)), alpha: 1 - seg(0.5, 0.8, tt) });
      return { p: [1.5 + kk * 14, 1.45 + kk * 20, dist], l: [kk * 4, lerp(1, -R * 0.7, kk), 0], fov: 36, bloom: 0.4 };
    };
  },
};

/* E · 曾经并肩往前的伙伴（20.20 – 25.20）—— 八个人排成一排往前走，睡着的狐狸被板车拖着 */
const sceneE: SceneDef = {
  id: 'E', t0: 20.2,
  build(k) {
    k.sky('#ffb37a', '#ffdca8', '#fff0cf'); k.setFog('#ffd9a6', 18, 90);
    k.lights('#fff3dc', '#e6b070', 1.2, '#ffc27a', 1.35, [-6, 5, -8]);
    k.add(disc(200, '#edc36a'));
    k.add(box(240, 0.04, 3.2, '#f8e6b8'), 0, 0, 0);
    for (let i = 0; i < 9; i++) { const h = k.add(blob(16, i % 2 ? '#e3ad58' : '#d99a50'), -70 + i * 20, -3, -34 - (i % 3) * 9); h.scale.set(1.6, 0.5, 1); }
    const ac = ['#f4a261', '#e76f51', '#f6bd60', '#e9c46a'];
    for (let i = 0; i < 26; i++) { const tr = k.add(tree({ h: 2.6 + (i % 4) * 0.8, c: ac[i % 4], c2: ac[(i + 1) % 4], round: i % 3 !== 0 }), -34 + i * 3.1 + k.rnd(), 0, -3.6 - (i % 4) * 2.6); tr.rotation.y = i; }
    for (let i = 0; i < 30; i++) { k.add(box(0.1, 0.42, 0.1, '#c98f6b'), -30 + i * 2.2, 0, 2.6); }
    k.add(box(70, 0.06, 0.06, '#c98f6b'), 2, 0.3, 2.6);
    const wheat = new Swarm(new THREE.ConeGeometry(0.07, 0.55, 4).translate(0, 0.27, 0), toon('#f6d98a'), 220, k.root);
    for (let i = 0; i < 220; i++) { const z = k.rnd() < 0.3 ? 3.2 + k.rnd() * 3 : -2.2 - k.rnd() * 12; wheat.put(i, -30 + k.rnd() * 66, 0, z, 0.8 + k.rnd() * 0.8, 0, k.rnd() * 6, (k.rnd() - 0.5) * 0.3); }
    wheat.flush();
    k.add(ball(22, basic('#fff5d2', { fog: false })), -40, 12, -190); k.add(glow('#ffbf73', 170, 0.7), -40, 12, -188);
    for (let i = 0; i < 5; i++) k.add(cloud('#fff1dc', 3 + (i % 3) * 1.5), -40 + i * 22, 13 + (i % 2) * 4, -60 - i * 6);
    const petals = new Swarm(GEO.petal, toon('#ffcf9f'), 40, k.root);
    const pr = Array.from({ length: 40 }, () => [k.rnd(), k.rnd(), k.rnd()]);
    const wagon = k.add(new THREE.Group());
    wagon.add(put(box(1.5, 0.3, 1.0, '#c98f6b'), 0, 0.28, 0)); wagon.add(put(box(1.6, 0.1, 1.1, '#e0aa80'), 0, 0.55, 0));
    for (const [x, z] of [[-0.5, 0.52], [0.5, 0.52], [-0.5, -0.52], [0.5, -0.52]]) { const w = put(cyl(0.24, 0.24, 0.1, '#7a5a48', 10), x, 0.24, z, wagon); w.rotation.x = Math.PI / 2; w.position.z -= 0.05; }
    const rope = put(box(1.3, 0.03, 0.03, '#f8f0e0'), 1.3, 0.62, 0, wagon); rope.rotation.z = 0.22;
    const ids = ['zai', 'whale', 'claude', 'gemini', 'kimi', 'qwen', 'doubao', 'gpt'];
    const xs = [-4.5, -2.7, -1.35, -0.1, 1.05, 2.0, 2.95, 4.25], zs = [0.1, 0.3, -0.2, 0.25, -0.3, 0.15, -0.15, 0.2];
    const cast = ids.map((id) => k.actor(id));
    const zzz = k.thing('fx_zzz_0', 1.5), heart = k.thing('fx_heart', 1.3), note = k.thing('fx_sparkle_0', 1.4);

    return ({ t, T }) => {
      const X = -5 + t * 1.5;
      pr.forEach((r, i) => petals.put(i, X + 9 - frac(r[0] + T * 0.07) * 20, 0.4 + r[1] * 3.4 + Math.sin(T + i) * 0.3, -1 - r[2] * 7, 0.45, T + i, T * 0.6 + i, 0)); petals.flush();
      wagon.position.set(X + xs[0], 0, zs[0]); wagon.rotation.z = Math.sin(T * 10) * 0.012;
      cast.forEach((a, i) => {
        const x = X + xs[i], z = zs[i], ph = T + i * 0.11, by = hop(ph, 0.3125, 0.1), tilt = Math.sin((ph / 0.3125) * Math.PI) * 0.06;
        if (a.id === 'whale') a.play('walk', t, 12).at(x, by * 0.7, z);
        else if (a.id === 'claude') a.play('walk', t + 0.3, 12).at(x, by * 0.7, z);
        else if (a.id === 'gpt') a.play('hover', t, 8).at(x, 0.45 + Math.sin(T * 2.2) * 0.12, z);
        else if (a.id === 'zai') a.play('doze', t, 5).at(x, 0.58, z).look({ rot: Math.sin(T * 10) * 0.02 });
        else { pose(a, t + i, true); a.at(x, by, z).look({ rot: tilt }); }
      });
      zzz.set(`fx_zzz_${Math.floor(T * 3) % 3}`).at(X + xs[0] + 0.7, 2.2 + Math.sin(T * 2) * 0.06, zs[0] + 0.02);
      heart.at(X + xs[2] - 0.65, 2.0 + frac(T * 0.8) * 0.5, 0.05).look({ alpha: 1 - frac(T * 0.8), s: 0.8 + frac(T * 0.8) * 0.4 });
      note.set(`fx_sparkle_${Math.floor(T * 6) % 3}`).at(X + xs[7] + 0.2, 2.6 + Math.sin(T * 3) * 0.1, 0.25);
      if (t < 2.6) return { p: [X + 6.8 - t * 0.5, 2.3 - t * 0.15, 11.5], l: [X + 0.2, 1.0, 0], fov: 37, bloom: 0.42 };
      // 伙伴：贴近了从队尾扫到队头
      const u = eio((t - 2.6) / 2.4), cx = X + lerp(-4.3, 3.6, u);
      return { p: [cx - 0.8, 1.05, 5.4], l: [cx + 0.5, 1.12, 0], fov: 33, bloom: 0.42 };
    };
  },
};

/* F · 在举杯祝福后都走散（25.20 – 30.50）—— 大家举茶杯，她举饭盆；然后灯一盏盏灭，人一个个走 */
const sceneF: SceneDef = {
  id: 'F', t0: 25.2,
  build(k) {
    const sky = k.sky('#6f6aa8', '#f7b7a3', '#ffd9b8'); k.setFog('#e2ad9f', 32, 110);
    const L = k.lights('#ffe9d6', '#8fae8a', 1.05, '#ffb98a', 1.0, [-5, 6, 4]);
    k.add(disc(90, '#b5d6a8'));
    k.add(cyl(4.6, 4.6, 0.03, '#b7d7a8', 40), 0, 0, 0);
    k.add(cyl(0.16, 0.3, 0.8, '#c98f6b', 8)); k.add(cyl(1.75, 1.95, 0.32, '#ffe5ec', 28), 0, 0.5, 0); k.add(cyl(1.7, 1.7, 0.08, '#fff7ea', 28), 0, 0.8, 0);
    k.add(cyl(0.5, 0.5, 0.3, '#fff7ea', 18), 0, 0.88, -0.1); k.add(cyl(0.34, 0.34, 0.26, '#ffc6d9', 18), 0, 1.18, -0.1); k.add(ball(0.09, '#ff5d73', 8), 0, 1.5, -0.1);
    const bulbs: { m: THREE.MeshBasicMaterial; h: THREE.Sprite }[] = [];
    const poles: V3[] = [[-5.6, 0, -4.2], [5.6, 0, 3.2], [5.6, 0, -4.2], [-5.6, 0, 3.2]];
    poles.forEach((p) => k.add(cyl(0.07, 0.1, 3.9, '#8d7b9a', 6), ...p));
    const bc = ['#ffd166', '#ff9f9f', '#9bf6ff', '#caffbf'];
    for (let s = 0; s < 2; s++) for (let i = 1; i < 10; i++) {
      const u = i / 10, a = poles[s * 2], b = poles[s * 2 + 1], m = basic(bc[(i + s) % 4]);
      const x = lerp(a[0], b[0], u), y = 3.85 - 4.4 * u * (1 - u), z = lerp(a[2], b[2], u);
      k.add(ball(0.13, m, 8), x, y, z); const h = k.add(glow(bc[(i + s) % 4], 1.5, 0.6), x, y, z); bulbs.push({ m, h });
    }
    const lantern = k.add(glow('#ffd9a0', 4.5, 0.5), 0, 1.6, -0.1);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, r = 9 + (i % 3) * 3; if (Math.cos(a) > 0.5) continue; k.add(tree({ h: 3 + (i % 3) * 0.8, c: '#7fb69a', c2: '#6aa58c', round: true }), Math.sin(a) * r, 0, Math.cos(a) * r); }
    for (let i = 0; i < 26; i++) { const a = k.rnd() * TAU, r = 5 + k.rnd() * 6; k.add(blob(0.12, ['#fff', '#ffc6ff', '#ffd166'][i % 3], 0), Math.sin(a) * r, 0.1, Math.cos(a) * r); }
    const ids = ['whale', 'claude', 'gpt', 'gemini', 'kimi', 'qwen', 'doubao', 'zai'];
    const deg = [-168, 168, -135, 135, -105, 105, -78, 78], rad = [2.6, 2.6, 2.9, 2.9, 3.1, 3.1, 3.3, 3.3];
    const seats: V3[] = deg.map((d, i) => [Math.sin((d * Math.PI) / 180) * rad[i], 0, Math.cos((d * Math.PI) / 180) * rad[i]]);
    const cast = ids.map((id) => k.actor(id));
    const cups = ids.map((id) => k.thing(id === 'whale' ? 'prop_bowl' : 'prop_teacup', id === 'whale' ? 2.0 : 1.5));
    const sparks = [0, 1, 2, 3].map(() => k.thing('fx_sparkle_0', 2.2)), hearts = [0, 1].map(() => k.thing('fx_heart', 1.6)), gloom = k.thing('fx_gloom', 1.4);
    const conf = new Swarm(GEO.chip, toon('#ffffff'), 60, k.root);
    const cv = Array.from({ length: 60 }, (_, i) => { conf.color(i, PASTEL[i % 6]); const a = k.rnd() * TAU, s = 1.5 + k.rnd() * 3; return [Math.cos(a) * s, 4 + k.rnd() * 4, Math.sin(a) * s, k.rnd() * 6]; });
    const order = [6, 7, 4, 5, 2, 3, 1]; // 谁先走：坐在外侧的先走，小克最后

    return ({ t, T }) => {
      const p2 = t >= 2.1, tt = t - 2.1, clink = 1.2;
      cast.forEach((a) => { a.tilt = p2 ? 1 : 0.7; }); cups.forEach((c) => { c.tilt = p2 ? 1 : 0.7; });
      const dark = p2 ? ss(0.2, 2.6, tt) : 0;
      setSky(sky, mixC('#6f6aa8', '#2a2c5e', dark), mixC('#f7b7a3', '#6d5b93', dark), mixC('#ffd9b8', '#8a6e9c', dark));
      L.hemi.intensity = 1.05 - 0.45 * dark; L.dir.intensity = 1.0 - 0.6 * dark;
      bulbs.forEach((b, i) => { const off = p2 && tt > 0.25 + i * 0.12; b.m.color.set(off ? '#6b6078' : bc[(i + 1) % 4]); b.h.visible = !off; b.h.material.opacity = 0.45 + 0.2 * Math.sin(T * 6 + i); });
      lantern.material.opacity = 0.5 + 0.1 * Math.sin(T * 5);
      // 纸屑从碰杯那一拍炸开
      cv.forEach((v, i) => { const s = t - clink; if (s < 0 || p2) conf.hide(i); else conf.put(i, v[0] * s, 2.3 + v[1] * s - 6.5 * s * s, -0.1 + v[2] * s, 1.3, s * 9 + v[3], v[3], s * 7); }); conf.flush();
      cast.forEach((a, i) => {
        const st = seats[i], raise = back(seg(0.3 + i * 0.03, 0.65 + i * 0.03, t)), hit = t > clink ? Math.exp(-(t - clink) * 6) : 0;
        const toC = 0.2 + 0.22 * (t > clink - 0.15 ? ss(clink - 0.15, clink, t) - 0.5 * ss(clink, clink + 0.4, t) : 0);
        if (!p2) {
          if (a.id === 'whale') a.play(t > clink ? 'hop' : 'idle', t, 12); else if (a.id === 'claude') a.play(t > clink ? 'hop' : 'idle', t, 12); else pose(a, t + i);
          a.at(st[0], (a.id === 'gpt' ? 0.3 : 0) + hit * 0.25, st[2]);
          cups[i].at(lerp(st[0], 0, toC), 1.0 + raise * 1.15 + hit * 0.2, lerp(st[2], -0.1, toC) + 0.05).look({ rot: (st[0] > 0 ? 1 : -1) * 0.35 * raise });
          return;
        }
        // 走散：杯子留在桌上，人沿着各自的方向走远
        cups[i].at(st[0] * 0.5, 0.9, st[2] * 0.5).look({ s: 0.9 });
        if (a.id === 'whale') { a.play(tt > 1.9 ? 'sad' : 'idle', tt > 1.9 ? tt - 1.9 : tt, 8, tt <= 1.9).at(st[0], 0, st[2]); return; }
        const dly = 0.15 + order.indexOf(i) * 0.24, g = clamp((tt - dly) / 2.2), d = rad[i] + eio(g) * 11, n: V3 = [st[0] / rad[i], 0, st[2] / rad[i]];
        if (a.id === 'claude') { if (g <= 0) a.play('curtsy', tt, 6, false); else a.play('walk', tt, 10); } else pose(a, t + i);
        a.at(n[0] * d, (a.id === 'gpt' ? 0.3 : 0) + (g > 0 ? hop(T + i * 0.1, 0.3125, 0.1) : 0), n[2] * d).look({ alpha: 1 - seg(0.45, 0.95, g), flip: a.id === 'claude' ? n[0] < 0 : false });
      });
      if (!p2) {
        const s = t - clink;
        if (s > 0) {
          sparks.forEach((x, i) => x.set(`fx_sparkle_${(Math.floor(T * 10) + i) % 3}`).at(Math.cos(i * 1.6 + 0.5) * (0.5 + s), 2.5 + Math.sin(i * 1.6) * 0.5 + s * 0.4, 0.3).look({ s: back(seg(0, 0.2, s)), alpha: 1 - seg(0.5, 0.9, s) }));
          hearts.forEach((x, i) => x.at((i ? 1 : -1) * (0.9 + s * 0.6), 2.7 + s * 0.9, 0.2).look({ s: back(seg(0.05, 0.3, s)), rot: (i ? -1 : 1) * 0.2 }));
        }
        const u = eout(t / 2.1);
        return { p: [0, lerp(5.6, 5.0, u), lerp(10.8, 9.4, u)], l: [0, 1.2, -0.6], fov: 38, white: s > 0 ? 0.35 * Math.exp(-s * 7) : 0, bloom: 0.45 };
      }
      if (tt > 2.0) gloom.at(seats[0][0], 1.75, seats[0][2] + 0.02).look({ s: back(seg(2.0, 2.3, tt)) });
      const u = eio(tt / 3.2);
      return { p: [0, lerp(11, 17, u), lerp(7.5, 5.2, u)], l: [0, 0, lerp(-0.4, -1.0, u)], fov: 40, bloom: 0.5 };
    };
  },
};

function nightHill(k: Parameters<SceneDef['build']>[0], top: string, mid: string, bot: string, fogC: string) {
  k.sky(top, mid, bot); k.setFog(fogC, 18, 95); k.bloom = 0.5;
  k.lights('#9aa4ff', '#3a4a7a', 1.0, '#cfd6ff', 0.7, [-5, 8, -3]);
  k.add(disc(160, '#2c456b'), 0, -1.5, 0);
  const hill = k.add(ball(14, '#3d6a8a', 40), 0, -1.5, 0); hill.scale.set(1, 0.25, 0.75);
  k.add(stars(520, 11, 1.7));
  k.add(ball(10, basic('#fff7dc', { fog: false }), 32), -34, 46, -160); k.add(glow('#ffe9b0', 80, 0.55), -34, 46, -158);
  for (let i = 0; i < 12; i++) { const h = k.add(blob(12, i % 2 ? '#2f5278' : '#294a70'), -80 + i * 15, -2.5, -40 - (i % 3) * 10); h.scale.set(1.5, 0.5, 1); }
  /** 小山包表面高度 */
  return (x: number, z: number) => -1.5 + 3.5 * Math.sqrt(Math.max(0, 1 - (x / 14) ** 2 - (z / 10.5) ** 2));
}

/* G · 只是那个夜晚（30.50 – 33.35）—— 那一晚大家挤在小山包上，她举着饭盆接萤火虫 */
const sceneG: SceneDef = {
  id: 'G', t0: 30.5,
  build(k) {
    const yAt = nightHill(k, '#1b2250', '#3b3f7d', '#6a5a9a', '#2c2f66');
    const tr = k.add(tree({ h: 5.2, c: '#3f8f8a', c2: '#4aa39a', trunk: '#5a4a6a', round: true }), 5.2, yAt(5.2, -1.2) - 0.1, -1.2);
    const lanternPos: V3[] = [[-0.9, 2.5, 0.6], [0.6, 2.3, 0.9], [1.3, 2.9, 0.2], [-0.2, 3.2, 1.0]];
    lanternPos.forEach((p, i) => { put(ball(0.13, basic(['#ffd166', '#ff9f9f', '#ffd166', '#9bf6ff'][i]), 8), ...p, tr); put(glow('#ffd9a0', 1.6, 0.6), ...p, tr); });
    const flies = new Swarm(GEO.dot, basic('#eaffa0'), 46, k.root);
    const fr = Array.from({ length: 46 }, () => [(k.rnd() - 0.5) * 12, 2.4 + k.rnd() * 3, (k.rnd() - 0.5) * 5 + 1, k.rnd() * 6, 0.4 + k.rnd()]);
    const halos = [0, 1, 2, 3, 4, 5].map(() => k.add(glow('#eaffa0', 0.9, 0.7)));
    const streak = [0, 1, 2].map(() => k.add(new THREE.Mesh(new THREE.BoxGeometry(9, 0.09, 0.09), basic('#ffffff', { fog: false }))));
    const ids = ['kimi', 'gpt', 'whale', 'claude', 'gemini', 'doubao', 'qwen', 'zai'], xs = [-4.4, -3.1, -1.5, -0.1, 1.3, 2.4, 3.3, 4.6], zs = [0.5, 0.1, 0.9, 0.7, 0.2, 0.6, 0.1, 0.5];
    const cast = ids.map((id) => k.actor(id)); const bowl = k.thing('prop_bowl', 1.9), zzz = k.thing('fx_zzz_0', 1.4), heart = k.thing('fx_heart', 1.2);
    const night = '#aeb6f2';

    return ({ t, u, T }) => {
      cast.forEach((a, i) => {
        const y = yAt(xs[i], zs[i]);
        if (a.id === 'whale') a.play(t > 1.4 ? 'hop' : 'idle', t, 10); else if (a.id === 'claude') a.play('tilt', t, 5); else pose(a, t + i, true);
        a.at(xs[i], y + (a.id === 'gpt' ? 0.25 + Math.sin(T * 2) * 0.08 : 0), zs[i], y).look({ tint: night });
      });
      const wy = yAt(xs[2], zs[2]), bx = xs[2] + Math.sin(T * 2.4) * 0.35, byy = wy + 2.0 + hop(t, 0.625, 0.25);
      bowl.at(bx, byy, zs[2] + 0.05).look({ rot: Math.PI + Math.sin(T * 5) * 0.12, tint: '#dfe4ff' });
      zzz.set(`fx_zzz_${Math.floor(T * 3) % 3}`).at(xs[7] + 0.65, yAt(xs[7], zs[7]) + 1.75, zs[7] + 0.02);
      heart.at(xs[3] + 0.55, yAt(xs[3], zs[3]) + 1.9 + frac(T * 0.7) * 0.4, zs[3] + 0.02).look({ alpha: 1 - frac(T * 0.7) });
      fr.forEach((f, i) => {
        const cap = i < 6 ? ss(0.6 + i * 0.3, 1.4 + i * 0.3, t) : 0; // 前几只被饭盆扣住
        const x = f[0] + Math.sin(T * f[4] + f[3]) * 1.2, y = f[1] + Math.sin(T * 1.3 * f[4] + f[3] * 2) * 0.6, z = f[2] + Math.cos(T * f[4] * 0.8 + f[3]) * 0.8;
        const px = lerp(x, bx + (i - 2.5) * 0.06, cap), py = lerp(y, byy - 0.12, cap), pz = lerp(z, zs[2] + 0.1, cap);
        flies.put(i, px, py, pz, 0.8 + 0.5 * Math.sin(T * 7 + i));
        if (i < 6) halos[i].position.set(px, py, pz);
      });
      flies.flush();
      streak.forEach((s, i) => { const a = frac((t - 0.3 - i * 0.9) / 1.1), on = t > 0.3 + i * 0.9 && t < 1.4 + i * 0.9; s.visible = on; s.position.set(-70 + i * 60 - a * 60, 78 - i * 10 - a * 34, -150); s.rotation.z = 0.52; s.scale.x = 0.4 + Math.sin(a * Math.PI) * 1.6; });
      return { p: [lerp(-2.6, -1.2, u), 2.3 + 0.4 * u, 11 - 1.2 * u], l: [0, 3.3 + 0.5 * u, 0], fov: 40 };
    };
  },
};

/* H · 我深深的都留藏在心坎（33.35 – 37.70）—— 一张张合影、一颗颗星，全被她收进饭盆抱在胸口 */
const sceneH: SceneDef = {
  id: 'H', t0: 33.35,
  build(k) {
    const yAt = nightHill(k, '#141a44', '#2e3270', '#4c4686', '#232659');
    const y0 = yAt(0, 0.8);
    const whale = k.actor('whale', 0.8); const bowl = k.thing('prop_bowl', 2.6), heart = k.thing('fx_heart', 2.4);
    const sparks = [0, 1, 2, 3, 4].map(() => k.thing('fx_sparkle_0', 1.6));
    const aura = k.add(glow('#ffd9a0', 1, 0.8), 0, y0 + 1.0, 1.2);
    const ids = ['claude', 'gpt', 'gemini', 'kimi', 'doubao', 'qwen', 'zai'];
    const cards = ids.map((id, i) => {
      const g = k.add(new THREE.Group());
      g.add(put(box(0.74, 0.86, 0.03, basic('#fffaf0')), 0, -0.43, 0));
      g.add(put(box(0.62, 0.6, 0.035, basic(PASTEL[i % 6])), 0, -0.25, 0.004));
      const who = k.thing(id === 'gpt' ? 'act_gpt_hover_0' : `act_${id}_idle_0`, 0.3); who.tilt = 0;
      return { g, who };
    });
    const dust = new Swarm(GEO.star, basic('#fff3b8'), 40, k.root);
    const dr = Array.from({ length: 40 }, () => [k.rnd() * TAU, 1.5 + k.rnd() * 3.5, 0.3 + k.rnd() * 3.2, k.rnd()]);

    return ({ t, u, T }) => {
      const c: V3 = [0, y0 + 0.78, 0.95]; // 饭盆口
      const full = ss(2.9, 3.4, t);
      whale.set(t > 3.3 || frac(T * 0.35) > 0.9 ? 'whale_big_blink' : 'whale_big_idle').at(0, y0, 0.8, y0).look({ tint: mixC('#b8bff5', '#fff0dc', full), sy: 1 + 0.03 * Math.sin(T * 3), rot: t > 3.3 ? Math.sin(T * 2.5) * 0.04 : 0 });
      bowl.at(c[0], c[1] - 0.25, c[2] + 0.12).look({ glow: 0.12 * full + 0.05 * Math.max(0, Math.sin(T * 9)) * (1 - full), s: 1 + 0.08 * full });
      aura.position.set(c[0], c[1] + 0.1, c[2] + 0.02); aura.scale.setScalar(0.5 + u * 1.0 + full * 1.0 + ss(3.7, 4.35, t) * 12); aura.material.opacity = 0.2 + 0.15 * u + 0.45 * ss(3.7, 4.35, t);
      cards.forEach((cd, i) => {
        const inT = 0.25 + i * 0.4, g = seg(inT, inT + 1.15, t), e = eio(g);
        const a = i * 0.9 + t * 1.5 + 0.6, r = lerp(3.4, 0.0, e);
        const x = c[0] + Math.sin(a) * r, y = lerp(y0 + 2.6 + Math.sin(i * 2) * 0.5, c[1] + 0.1, e * e) + Math.sin(T * 2 + i) * 0.08 * (1 - e), z = c[2] + 0.25 + Math.cos(a) * r * 0.55;
        const s = g >= 1 ? 0 : lerp(1, 0.18, e);
        cd.g.visible = s > 0; cd.g.position.set(x, y + 0.43 * s, z); cd.g.scale.setScalar(s); cd.g.rotation.set(0, Math.sin(a) * 0.4, Math.sin(T * 2 + i) * 0.15);
        if (s > 0) cd.who.at(x, y + 0.2 * s, z + 0.03).look({ s });
        const pop = t - (inT + 1.15);
        if (i < 5 && pop > 0 && pop < 0.35) sparks[i].set(`fx_sparkle_${Math.floor(pop * 9) % 3}`).at(c[0] + (i - 2) * 0.22, c[1] + 0.25 + pop * 1.2, c[2] + 0.3).look({ alpha: 1 - pop / 0.35 });
      });
      dr.forEach((d, i) => { const g = frac(d[3] + t * 0.22), r = d[2] * (1 - g), a = d[0] + t * 2 + g * 5; dust.put(i, c[0] + Math.sin(a) * r, lerp(y0 + d[1], c[1] + 0.1, g * g), c[2] + 0.2 + Math.cos(a) * r * 0.6, (1 - g) * (0.7 + 0.4 * Math.sin(T * 6 + i)), T + i, a, 0); });
      dust.flush();
      if (t > 3.3) heart.at(c[0], c[1] + 0.05 + eout(seg(3.3, 3.9, t)) * 0.3, c[2] + 0.35).look({ s: back(seg(3.3, 3.65, t)) * (1 + 0.12 * Math.sin(T * 10)), glow: 0.15 });
      const e = eio(u);
      return { p: [lerp(1.6, 0, e), lerp(y0 + 2.2, y0 + 1.5, e), lerp(9.2, 4.6, e) - ss(3.6, 4.35, t) * 2.2], l: [0, lerp(y0 + 1.5, y0 + 1.25, e), 0.9], fov: 34, white: ss(3.85, 4.35, t), bloom: 0.36 + ss(3.6, 4.35, t) * 0.7 };
    };
  },
};

export const SCENES_A: SceneDef[] = [sceneA, sceneB, sceneC, sceneD, sceneE, sceneF, sceneG, sceneH];
