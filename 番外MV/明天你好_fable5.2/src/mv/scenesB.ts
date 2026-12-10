// 副歌：还是一句一景、按词切镜。亮色、动作更大；搞笑的归本鲸，接住她的归小克和大家。
import * as THREE from 'three';
import type { Kit, SceneDef } from './engine';
import {
  GEO, Swarm, back, ball, basic, blob, box, clamp, cloud, cone, cyl, disc, eio, eout, frac, glow, hop, house, lamp, lerp, mixC, put, ring, seg, setSky, ss, toon, tree,
  type V3,
} from './kit';
import { pose } from './scenesA';

const TAU = Math.PI * 2;
const PASTEL = ['#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#a0c4ff', '#ffc6ff'];
const RAINBOW = ['#ff9aa2', '#ffc38a', '#fff3a0', '#b5ead7', '#a0c4ff', '#d5b8ff'];

function rainbow(r: number, tube: number, opacity = 0.9): THREE.Group {
  const g = new THREE.Group();
  RAINBOW.forEach((c, i) => g.add(new THREE.Mesh(new THREE.TorusGeometry(r - i * tube * 1.9, tube, 6, 48, Math.PI), basic(c, { opacity, fog: false }))));
  return g;
}
/** 从太阳方向散开的光柱 */
function rays(n: number, len: number, c: string, opacity: number): THREE.Group {
  const g = new THREE.Group(); const m = basic(c, { opacity, add: true, fog: false, side: THREE.DoubleSide });
  for (let i = 0; i < n; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(len * 0.08, len).translate(0, len / 2, 0), m); p.rotation.z = (i / n) * TAU; g.add(p); }
  return g;
}
function flowers(k: Kit, n: number, area: (i: number) => V3, mat?: THREE.Material) {
  const s = new Swarm(GEO.petal, mat ?? toon('#ffffff'), n, k.root); const pos: V3[] = [];
  const cols = ['#ffffff', '#ffc6ff', '#ffd166', '#ff8fab', '#9bf6ff'];
  for (let i = 0; i < n; i++) { const p = area(i); pos.push(p); s.color(i, cols[i % 5]); s.put(i, p[0], p[1] + 0.1, p[2], 1); }
  s.flush();
  return { s, pos };
}

/* I · 长大以后我只能奔跑（37.70 – 42.80）—— 每一拍长高一截；长大的第一件事是被闹钟追着跑 */
const sceneI: SceneDef = {
  id: 'I', t0: 37.7,
  build(k) {
    k.sky('#7cc6ff', '#d9f2ff', '#fff3d6'); k.setFog('#e8f7ff', 26, 120);
    k.lights('#ffffff', '#cfe8b0', 1.3, '#fff4d0', 1.3, [5, 9, 7]);
    k.add(disc(240, '#b7e4a0')); k.add(box(320, 0.04, 3.4, '#fbe9c0'));
    k.add(box(0.55, 3.5, 0.08, '#fff7ea'), -1.8, 0, -0.35);
    for (let i = 0; i < 12; i++) k.add(box(i % 3 === 0 ? 0.34 : 0.2, 0.045, 0.1, PASTEL[i % 6]), -1.8 + (i % 3 === 0 ? 0 : 0.07), 0.3 + i * 0.26, -0.33);
    const marker = k.add(cone(0.13, 0.26, '#ff6b6b', 4), -1.45, 1, -0.3); marker.rotation.z = Math.PI / 2;
    const sap = k.add(tree({ h: 4.2, c: '#74c69d', c2: '#95d5b2', round: true }), 2.6, 0, -1.2);
    k.add(house('#ffd6a5', '#e98a6b', 3, 2.2), -4.5, 0, -5.5);
    const tc = ['#74c69d', '#95d5b2', '#ffb4a2', '#b9fbc0'];
    for (let i = 0; i < 34; i++) {
      const x = -14 + i * 2.6 + k.rnd() * 1.2;
      if (Math.abs(x - 2.6) < 2.2 || Math.abs(x + 4.5) < 2.6) continue;
      if (i % 6 === 2) k.add(lamp(3, '#fff0b8', '#8d7b9a'), x, 0, -2.2);
      else if (i % 9 === 5) k.add(house(PASTEL[i % 6], '#e98a6b', 2.6, 2), x, 0, -7);
      else k.add(tree({ h: 2.8 + (i % 4) * 0.7, c: tc[i % 4], c2: tc[(i + 1) % 4], round: i % 3 !== 0 }), x, 0, -3.4 - (i % 4) * 2.2);
    }
    for (let i = 0; i < 40; i++) k.add(box(0.1, 0.36, 0.1, '#ffffff'), -12 + i * 1.6, 0, 2.5);
    k.add(box(64, 0.06, 0.06, '#ffffff'), 19, 0.26, 2.5);
    flowers(k, 120, () => [-12 + k.rnd() * 70, 0, k.rnd() < 0.4 ? 2.9 + k.rnd() * 2.5 : -2.2 - k.rnd() * 9]);
    for (let i = 0; i < 6; i++) k.add(cloud('#ffffff', 3 + (i % 3) * 1.4), -30 + i * 22, 13 + (i % 2) * 4, -55 - i * 5);
    const sun = k.add(ball(5, basic('#fff3b0', { fog: false }), 20)); const sunG = k.add(glow('#fff0a0', 34, 0.6));
    const pages = new Swarm(GEO.chip, basic('#ffffff'), 24, k.root);
    const lines = new Swarm(new THREE.BoxGeometry(1.8, 0.02, 0.02), basic('#ffffff', { opacity: 0.8 }), 10, k.root);
    const whale = k.actor('whale'), claude = k.actor('claude'), bowl = k.thing('prop_bowl', 1.6, true);
    const clocks = [0, 1, 2].map(() => k.thing('prop_catclock', 2.6, true)), scroll = k.thing('prop_scroll', 2.4), anger = k.thing('fx_anger', 1.5), sweat = k.thing('fx_sweat', 1.2), ex = k.thing('fx_exclaim', 1.6);
    const bt = [0.1, 0.725, 1.35, 1.975], sz = [0.46, 0.62, 0.8, 0.94, 1];

    return ({ t, T }) => {
      const p2 = t >= 2.55;
      let n = 0; for (const b of bt) if (t >= b) n++;
      const tau = n ? t - bt[n - 1] : 9, pop = Math.exp(-tau * 9), s = p2 ? 1 : sz[n] - (sz[n] - sz[Math.max(0, n - 1)]) * Math.exp(-tau * 14);
      // 太阳一拍划过一次天：一天又一天
      const day = p2 ? 0.35 : frac((t - 0.1) / 0.625) * 0.9 + 0.05, sa = Math.PI * day;
      sun.position.set(-Math.cos(sa) * 70 + (p2 ? (t - 2.55) * 7 : 0), 6 + Math.sin(sa) * 34, -130); sunG.position.copy(sun.position);
      sap.scale.setScalar(p2 ? 1 : 0.22 + 0.78 * (s - 0.46) / 0.54 + 0.08 * pop);
      marker.position.y = 1.72 * s;
      for (let i = 0; i < 24; i++) { const a = frac(t * 0.9 + i / 24); if (p2) pages.hide(i); else pages.put(i, -1.8 + a * 9 + (i % 5) * 0.2, 2.2 + Math.sin(a * 5 + i) * 0.6 + a * 1.5, -0.6 - (i % 4) * 0.5, 1.6 * (1 - a), a * 8 + i, i, a * 6); }
      pages.flush();
      if (!p2) {
        // 长大以后：和小克一起，一拍长一截
        whale.play(tau < 0.3 ? 'hop' : 'idle', tau < 0.3 ? tau : t, 14).at(-0.55, hop(tau, 0.3, 0.2 * (tau < 0.3 ? 1 : 0)), 0.2).look({ s, sy: 1 + 0.22 * pop, sx: 1 - 0.1 * pop });
        claude.play('read', t, 6).at(0.95, 0, -0.05).look({ s: s * 0.98, sy: 1 + 0.18 * Math.exp(-Math.max(0, tau - 0.08) * 9) });
        bowl.at(-1.25, 0, 0.75).look({ s: s * (1 + 0.2 * pop) });
        lines.n && [...Array(10).keys()].forEach((i) => lines.hide(i)); lines.flush();
        return { p: [0.5, 1.2, 7.8 - t * 0.3], l: [0.1, 0.55 + 0.4 * s, 0], fov: 34, white: 0.55 * Math.exp(-t * 6), bloom: 0.4 };
      }
      // 我只能奔跑：三只猫闹钟和一卷没写完的清单在后面追
      const tt = t - 2.55, X = tt * 7.2;
      whale.play('walk', tt, 20).at(X, hop(T, 0.15625, 0.12), 0.2).look({ rot: -0.12 });
      claude.play('curtsy', tt, 8, false).at(0.95, 0, -0.05);
      clocks.forEach((c, i) => c.at(X - 2.0 - i * 1.15, hop(T + i * 0.11, 0.3125, 0.55), 0.3 - i * 0.2).look({ rot: Math.sin(T * 14 + i * 2) * 0.3, s: 1 + 0.08 * Math.sin(T * 40 + i) }));
      anger.at(X - 1.6, 1.25 + hop(T, 0.3125, 0.55), 0.35).look({ s: 0.8 + 0.3 * Math.abs(Math.sin(T * 10)) });
      scroll.at(X - 5.6 + Math.sin(T * 3) * 0.3, 1.5 + Math.sin(T * 6) * 0.3, -0.3).look({ rot: Math.sin(T * 8) * 0.25 });
      const a = frac(tt * 2.2); sweat.at(X - 0.6 - a * 0.9, 1.5 + a * 0.4 - a * a * 0.5, 0.25).look({ alpha: 1 - a, rot: 1.2 });
      if (tt < 0.7) ex.at(X + 0.75, 1.7, 0.25).look({ s: back(seg(0, 0.2, tt)), alpha: 1 - seg(0.45, 0.7, tt) });
      for (let i = 0; i < 10; i++) { const q = frac(tt * 2.6 + i * 0.37); lines.put(i, X + 7 - q * 15, 0.4 + ((i * 0.37) % 1) * 2.4, 1.2 - (i % 3) * 1.3, 1); } lines.flush();
      return { p: [X + 3.9 - tt * 0.3, 1.2, 6.6], l: [X - 1.3, 1.0, 0], fov: 38, bloom: 0.4 };
    };
  },
};

/* J · 我多害怕黑暗中跌倒（42.80 – 47.70）—— 黑里一双双眼睛；摔了一跤才发现，那是大家提着的灯 */
const sceneJ: SceneDef = {
  id: 'J', t0: 42.8,
  build(k) {
    k.sky('#0b0e24', '#141837', '#1c1f44'); k.setFog('#0e1130', 5, 28); k.bloom = 0.45;
    const L = k.lights('#5a64b0', '#1a1f40', 0.55, '#8088d0', 0.3, [-3, 6, 4]);
    k.add(disc(90, '#232b52')); k.add(box(90, 0.03, 2.6, '#2f3866'));
    k.add(blob(0.24, '#59618f', 0), 1.3, 0.1, 0.25);
    for (let i = 0; i < 22; i++) { const x = -14 + i * 1.6 + k.rnd(), fg = i % 5 === 0 && (x < -5 || x > 10); k.add(tree({ h: 3 + (i % 4), c: '#161b3a', c2: '#1b2146', trunk: '#12162e', round: i % 2 === 0 }), x, 0, fg ? 2.8 + k.rnd() : -4.6 - (i % 4) * 1.8); }
    const pl = new THREE.PointLight('#ffd9a0', 16, 11, 1.5); k.add(pl); const halo = k.add(glow('#ffd9a0', 5, 0.3));
    const E: V3[] = [[-3.6, 1.15, -2.6], [-1.6, 1.0, -3.3], [0.6, 1.25, -3.6], [2.6, 1.1, -3.3], [5.0, 1.2, -2.7], [6.8, 1.05, -1.9]];
    const ids = ['gpt', 'gemini', 'kimi', 'doubao', 'qwen', 'zai'];
    const eyes = E.map((p) => { const g = k.add(new THREE.Group(), ...p); const m = basic('#fff3b0', { fog: false }); put(ball(0.075, m, 8), -0.15, 0, 0, g); put(ball(0.075, m, 8), 0.15, 0, 0, g); const gl = k.add(glow('#ffcf8a', 1, 0.4), p[0], p[1], p[2] - 0.7); return { g, gl }; });
    const appear = [0.55, 1.8, 1.15, 0.85, 1.45, 2.05];
    const friends = ids.map((id) => k.actor(id)); const claude = k.actor('claude'), cl = k.add(glow('#ffcf8a', 3.4, 0.4));
    const whale = k.actor('whale'), bowl = k.thing('prop_bowl', 1.9), gloom = k.thing('fx_gloom', 1.5), ex = k.thing('fx_exclaim', 1.6), sweat = k.thing('fx_sweat', 1.2);
    const sp = [0, 1, 2].map(() => k.thing('fx_sparkle_0', 1.5)), heart = k.thing('fx_heart', 1.4);
    const rice = new Swarm(GEO.grain, basic('#fffdf0'), 26, k.root);
    const rv = Array.from({ length: 26 }, () => [0.6 + k.rnd() * 3.2, 2 + k.rnd() * 3.5, (k.rnd() - 0.5) * 1.6, k.rnd() * 6]);

    return ({ t, T }) => {
      const p2 = t >= 2.45, tt = t - 2.45, warm = p2 ? ss(1.55, 2.3, tt) : 0;
      L.hemi.intensity = 0.55 + 0.5 * warm; L.hemi.color.set(mixC('#5a64b0', '#ffd9b0', warm * 0.7));
      eyes.forEach((e, i) => {
        const on = p2 ? 1 : back(seg(appear[i], appear[i] + 0.18, t));
        const blink = frac(T * 0.45 + i * 0.37) > 0.93 ? 0.1 : 1;
        e.g.scale.set(on, on * blink, on); e.g.position.y = E[i][1] - warm * 0.35;
        e.gl.scale.setScalar(0.01 + warm * 2.8); e.gl.position.y = E[i][1] - warm * 0.35;
        const a = friends[i];
        if (warm > 0.02) { pose(a, t + i, false); a.at(E[i][0], a.id === 'gpt' ? 0.25 : 0, E[i][2] - 0.25).look({ alpha: warm, tint: mixC('#59609c', '#ffe6c4', warm) }); }
      });
      let wx = 0, wy = 0;
      if (!p2) {
        // 我多害怕：抖成筛子，回头一看全是眼睛
        wx = Math.sin(T * 43) * 0.025;
        whale.play('surprise', t, 7).at(wx, 0, 0).look({ sy: 1 - 0.03 * Math.abs(Math.sin(T * 20)), tint: '#d8dcff' });
        gloom.at(0.05, 1.72, 0.02).look({ alpha: seg(0.1, 0.5, t) });
        const last = appear.filter((a) => a <= t).sort((a, b) => b - a)[0];
        if (last !== undefined && t - last < 0.35) ex.at(0.72, 1.55, 0.02).look({ s: back(seg(0, 0.15, t - last)) });
        const a = frac(t * 1.7); sweat.at(-0.65, 1.5 - a * 0.5, 0.02).look({ alpha: 1 - a });
        rice.n && rv.forEach((_, i) => rice.hide(i)); rice.flush(); cl.visible = false;
        pl.position.set(wx, 1.2, 0.9); halo.position.set(wx, 1.0, -0.4); halo.scale.setScalar(4.6 + Math.sin(T * 30) * 0.25);
        const u = eio(t / 2.45);
        return { p: [lerp(1.6, 0.7, u), 1.3, lerp(7.4, 5.6, u)], l: [0.1, 1.05, 0], fov: 36, roll: 0.05 + Math.sin(T * 1.3) * 0.025, black: 0.5 * Math.exp(-t * 3) };
      }
      // 黑暗中 · 跌倒：被小石头绊飞，饭盆在天上转两圈，扣回自己头上
      const g = seg(0.5, 1.25, tt), down = tt >= 1.25;
      if (tt < 0.5) { wx = lerp(0, 1.15, tt / 0.5); whale.play('walk', tt, 8).at(wx, 0, 0).look({ tint: '#d8dcff' }); }
      else {
        wx = lerp(1.15, 3.0, g); wy = Math.sin(g * Math.PI) * 1.25 - g * 0.32;
        whale.play(down ? 'sad' : 'surprise', down ? tt - 1.25 : tt, 8, !down).at(wx, wy, 0).look({ spin: -g * Math.PI * 2.5, tint: mixC('#d8dcff', '#fff0dc', warm), sx: down ? 1 + 0.12 * Math.exp(-(tt - 1.25) * 9) : 1 });
        const g2 = seg(0.5, 1.6, tt), land = tt >= 1.6;
        bowl.at(lerp(1.3, 4.3, g2), land ? 0.6 + 0.12 * Math.exp(-(tt - 1.6) * 8) * Math.abs(Math.sin((tt - 1.6) * 16)) : 0.9 + Math.sin(g2 * Math.PI) * 3.0, 0.06).look({ rot: land ? Math.PI / 2 : g2 * Math.PI * 4.5 });
        rv.forEach((v, i) => { const s = tt - 0.5, y = 1 + v[1] * s - 7 * s * s; rice.put(i, 1.3 + v[0] * Math.min(s, 0.9 + v[1] * 0.1), Math.max(0.03, y), v[2] * Math.min(s, 1), 1.2, y > 0.03 ? s * 9 : 0, v[3], y > 0.03 ? s * 7 : 0); });
        if (down && tt < 2.2) sp.forEach((x, i) => { const a = T * 6 + (i * TAU) / 3; x.set(`fx_sparkle_${(Math.floor(T * 8) + i) % 3}`).at(3.8 + Math.cos(a) * 0.6, 1.5 + Math.sin(a) * 0.14, 0.1 + Math.sin(a) * 0.1); });
      }
      rice.flush();
      // 小克提着灯走过来
      const cx = lerp(8.5, 4.75, eout(seg(1.3, 2.25, tt)));
      cl.visible = tt > 1.2; cl.position.set(cx - 0.3, 1.0, -0.4);
      if (tt > 1.2) { if (tt < 2.25) claude.play('walk', tt, 10); else claude.play('tilt', tt - 2.25, 8, false); claude.at(cx, hop(T, 0.3125, tt < 2.25 ? 0.06 : 0), 0.15).look({ tint: '#ffe9d0', flip: tt < 2.25 }); }
      if (tt > 2.25) heart.at(4.1, 1.85 + (tt - 2.25) * 0.5, 0.2).look({ s: back(seg(2.25, 2.4, tt)) });
      pl.position.set(wx + 0.3, 1.2, 0.9); pl.intensity = 16 + warm * 14; halo.position.set(wx, 0.9, -0.4); halo.scale.setScalar(5 + warm * 2);
      const shake = down ? Math.exp(-(tt - 1.25) * 7) * Math.sin(tt * 60) * 0.12 : 0, u = eio(tt / 2.45);
      return { p: [lerp(1.2, 3.4, u), 1.25 + shake, lerp(6.4, 7.4, u)], l: [lerp(0.6, 3.6, u), 0.9 + shake, 0], fov: 38, bloom: 0.45 + warm * 0.1 };
    };
  },
};

/* K · 明天你好含着泪微笑（47.70 – 53.05）—— 顶着饭盆爬起来和太阳打招呼；眼泪喷成两道小喷泉，喷出一弯彩虹 */
const sceneK: SceneDef = {
  id: 'K', t0: 47.7,
  build(k) {
    const sky = k.sky('#2a2c5e', '#6d5b93', '#8a6e9c'); const fog = k.setFog('#6d5b93', 24, 150); k.bloom = 0.5;
    const L = k.lights('#8088d0', '#2a3050', 0.6, '#ffb070', 0.4, [3, 4, -9]);
    k.add(disc(230, '#8fd3a0'));
    for (let i = 0; i < 12; i++) { const h = k.add(blob(15, i % 2 ? '#7cc79a' : '#8ad0a0'), -90 + i * 17, -4, -60 - (i % 3) * 22); h.scale.set(1.8, 0.5, 1); }
    const sun = k.add(ball(30, basic('#fff5cc', { fog: false }), 40), 12, -40, -205); const sunG = k.add(glow('#ffc98a', 230, 0.7), 12, -40, -203);
    const ry = k.add(rays(12, 150, '#fff0c0', 0.07), 12, -40, -204);
    const tc = ['#74c69d', '#95d5b2', '#ffb4a2'];
    for (let i = 0; i < 18; i++) k.add(tree({ h: 3 + (i % 3), c: tc[i % 3], c2: tc[(i + 1) % 3], round: i % 2 === 0 }), -24 + i * 2.9, 0, -9 - (i % 4) * 4);
    for (let i = 0; i < 6; i++) k.add(cloud('#ffe6d6', 3 + (i % 3) * 1.6), -44 + i * 18, 14 + (i % 2) * 5, -70 - i * 6);
    const fl = flowers(k, 170, () => [-12 + k.rnd() * 24, 0, 5.5 - k.rnd() * 16]);
    const W: V3 = [-2.6, 0, 3.5];
    const whale = k.actor('whale'), big = k.actor('whale', 0.8), bowl = k.thing('prop_bowl', 1.9), bowlB = k.thing('prop_bowl', 2.3);
    const ids = ['claude', 'gemini', 'kimi', 'doubao', 'qwen', 'zai', 'gpt'], fx = [0.4, 1.7, 2.7, 3.6, 4.5, 5.5, 6.6], fz = [0.6, -0.6, 0.2, -0.9, 0.4, -0.5, -1.4];
    const cast = ids.map((id) => k.actor(id));
    const tears = new Swarm(GEO.dot, basic('#aeeaff'), 28, k.root);
    const bow = k.add(rainbow(1.75, 0.045), W[0], 1.75, W[2] - 0.25);
    const sp = [0, 1, 2, 3].map(() => k.thing('fx_sparkle_0', 1.5)), heart = k.thing('fx_heart', 1.5);

    return ({ t, T }) => {
      const p2 = t >= 2.55, tt = t - 2.55, rise = eout(seg(0.1, 2.4, t));
      setSky(sky, mixC('#2a2c5e', '#79b8f5', rise), mixC('#6d5b93', '#ffd3a8', rise), mixC('#8a6e9c', '#fff1d0', rise));
      fog.color.set(mixC('#6d5b93', '#ffe1bd', rise)); L.hemi.intensity = 0.6 + 0.65 * rise; L.hemi.color.set(mixC('#8088d0', '#fff6e6', rise)); L.dir.intensity = 0.4 + 1.0 * rise;
      const sy = lerp(-40, 13, rise); sun.position.y = sy; sunG.position.y = sy; ry.position.y = sy; ry.rotation.z = T * 0.08; ry.scale.setScalar(0.3 + rise * 0.9);
      // 光照到哪里，花就开到哪里
      fl.pos.forEach((p, i) => { const arrive = 0.5 + (p[2] + 11) * 0.11; fl.s.put(i, p[0], 0.08, p[2], back(seg(arrive, arrive + 0.25, t)) * (0.55 + (i % 3) * 0.2), 0, i, 0); }); fl.s.flush();
      cast.forEach((a, i) => { const lit = ss(0.6 + i * 0.12, 1.4 + i * 0.12, t), tau = t - (1.2 + i * 0.14); pose(a, t + i, a.id === 'zai' && t < 1.6); if (a.id === 'claude') a.play('tilt', t, 5); a.at(fx[i], (a.id === 'gpt' ? 0.3 : 0) + (tau > 0 ? hop(tau, 0.3125, 0.22 * Math.exp(-tau * 1.2)) : 0), fz[i]).look({ tint: mixC('#6a70b0', '#ffffff', lit) }); });
      if (!p2) {
        // 明天你好：爬起来，饭盆还扣在头上，先挥手
        const up = back(seg(0.35, 0.8, t)), sp0 = (-Math.PI / 2) * (1 - up);
        whale.play(t > 0.85 ? 'wave' : 'sad', t > 0.85 ? t - 0.85 : t, 10).at(W[0], -0.3 * (1 - up), W[2]).look({ spin: sp0, tint: mixC('#9aa0d8', '#ffffff', rise) });
        bowl.at(W[0] + (1 - up) * 1.3, lerp(0.6, 1.97, up) + (t > 0.85 ? hop(t - 0.85, 0.3125, 0.05) : 0), W[2] + 0.06).look({ rot: lerp(Math.PI / 2, Math.PI, up), tint: mixC('#9aa0d8', '#ffffff', rise) });
        bow.visible = false; tears.n && [...Array(28).keys()].forEach((i) => tears.hide(i)); tears.flush();
        const u = eio(t / 2.55);
        return { p: [lerp(-1.2, 0.2, u), lerp(1.3, 1.9, u), lerp(10.5, 9.4, u)], l: [0.8, lerp(1.6, 2.7, u), -10], fov: 42, white: 0.4 * Math.exp(-t * 5), bloom: 0.38 + 0.14 * rise };
      }
      // 含着泪 · 微笑：两道喷泉泪，喷出一弯小彩虹，然后眯眼笑
      const smile = tt > 1.55, jump = tt > 2.1 ? hop(tt - 2.1, 0.35, 0.3) : 0;
      big.set(tt > 2.1 ? 'whale_big_wave' : smile || frac(tt * 1.4) > 0.8 ? 'whale_big_blink' : 'whale_big_idle').at(W[0], jump, W[2]).look({ sy: 1 + 0.025 * Math.sin(T * 12) * (smile ? 0 : 1) + (smile ? 0.06 * Math.exp(-(tt - 1.55) * 8) : 0) });
      bowlB.at(W[0] + 0.02 + (tt > 2.1 ? (tt - 2.1) * 1.6 : 0), 2.62 + jump + (tt > 2.1 ? Math.sin(seg(2.1, 2.8, tt) * Math.PI) * 1.5 : 0), W[2] + 0.06).look({ rot: Math.PI + (tt > 2.1 ? (tt - 2.1) * 9 : Math.sin(T * 12) * 0.03) });
      const flow = 1 - ss(1.5, 2.0, tt);
      for (let i = 0; i < 28; i++) {
        const side = i % 2 ? 1 : -1, a = frac(tt * 1.5 + i / 28), s = a * 0.95;
        tears.put(i, W[0] + side * (0.3 + 1.25 * s), 1.22 + jump + 2.3 * s - 3.4 * s * s, W[2] + 0.12, (0.8 + 0.5 * Math.sin(i * 3)) * flow * seg(0.1, 0.35, tt));
      }
      tears.flush();
      const rb = back(seg(0.9, 1.4, tt)); bow.visible = rb > 0.01; bow.scale.setScalar(Math.max(0.01, rb)); bow.position.y = 1.55 + jump * 0.5;
      sp.forEach((x, i) => x.set(`fx_sparkle_${(Math.floor(T * 8) + i) % 3}`).at(W[0] + [-1.6, 1.7, -1.1, 1.2][i], [2.3, 2.1, 0.9, 0.7][i] + Math.sin(T * 3 + i) * 0.1, W[2] + 0.2).look({ s: rb }));
      if (smile) heart.at(W[0] + 1.25, 2.35 + (tt - 1.55) * 0.35, W[2] + 0.2).look({ s: back(seg(1.55, 1.8, tt)), rot: -0.2 });
      const u = eout(tt / 2.8);
      return { p: [W[0] + 0.5 - 0.3 * u, 1.45, W[2] + lerp(6.2, 5.2, u)], l: [W[0], 1.3 + jump * 0.3, W[2]], fov: 32, bloom: 0.36 };
    };
  },
};

/* L · 越美好越害怕得到（53.05 – 57.80）—— 一只金光闪闪的豪华饭盆：伸手、缩回、躲进草丛，最后被小克轻轻推了一把 */
const sceneL: SceneDef = {
  id: 'L', t0: 53.05,
  build(k) {
    k.sky('#b8c0ff', '#ffd6e8', '#fff1d6'); k.setFog('#ffe0ec', 20, 90); k.bloom = 0.32;
    k.lights('#ffffff', '#ffd6e8', 1.25, '#fff0d0', 1.0, [-4, 8, 6]);
    k.add(disc(100, '#cdeac0'));
    const T0: V3 = [2.4, 0, 0];
    k.add(cyl(1.7, 1.8, 0.25, '#fff7ea', 28), ...T0); k.add(cyl(1.25, 1.3, 0.25, '#ffe5a8', 28), T0[0], 0.25, 0); k.add(cyl(0.85, 0.9, 0.25, '#fff7ea', 28), T0[0], 0.5, 0);
    const ry = k.add(rays(14, 6, '#fff3b8', 0.06), T0[0], 1.6, -0.6);
    const aura = k.add(glow('#ffe9a0', 4.5, 0.28), T0[0], 1.6, -0.3);
    const star = k.add(new THREE.Mesh(GEO.star, basic('#fff6c0')), T0[0], 2.9, 0); star.scale.set(2.2, 3, 2.2);
    const pc = ['#ffc8dd', '#ffafcc', '#cdb4db', '#bde0fe'];
    for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU + 0.3, r = 8 + (i % 3) * 3.5; if (Math.cos(a) > 0.45) continue; k.add(tree({ h: 3 + (i % 3) * 0.9, c: pc[i % 4], c2: pc[(i + 1) % 4], trunk: '#c9a0a0', round: true }), T0[0] + Math.sin(a) * r, 0, Math.cos(a) * r); }
    for (let i = 0; i < 7; i++) k.add(cloud('#ffffff', 1 + (i % 3) * 0.5), -8 + i * 3.4, 0.25, -3.5 - (i % 2) * 1.5);
    for (let i = 0; i < 5; i++) k.add(cloud('#fff5fa', 3 + (i % 2) * 2), -30 + i * 16, 12 + (i % 2) * 4, -40);
    const bush = k.add(new THREE.Group(), -3.25, 0, 0.75); put(blob(0.55, '#8fd3a0'), 0, 0.25, 0, bush); put(blob(0.45, '#a8e0b0'), 0.6, 0.2, 0.1, bush); put(blob(0.42, '#a8e0b0'), -0.6, 0.18, 0.1, bush);
    flowers(k, 110, () => { const a = k.rnd() * TAU, r = 2.4 + k.rnd() * 9; return [T0[0] + Math.sin(a) * r, 0, Math.cos(a) * r * 0.7 - 1]; });
    const petals = new Swarm(GEO.petal, toon('#ffc8dd'), 40, k.root); const pr = Array.from({ length: 40 }, () => [k.rnd(), k.rnd(), k.rnd()]);
    const prize = k.thing('prop_bowl', 5.4), sp = [0, 1, 2, 3, 4, 5].map(() => k.thing('fx_sparkle_0', 1.8));
    const whale = k.actor('whale'), claude = k.actor('claude'), shine = k.thing('fx_shine', 1.6), sweat = k.thing('fx_sweat', 1.3), heart = k.thing('fx_heart', 1.4), ex = k.thing('fx_exclaim', 1.5);

    return ({ t, T, beat }) => {
      pr.forEach((r, i) => petals.put(i, -8 + frac(r[0] + T * 0.04) * 20, 0.3 + r[1] * 4 + Math.sin(T + i) * 0.3, -4 + r[2] * 7, 0.7, T + i, T * 0.5 + i, 0)); petals.flush();
      ry.rotation.z = T * 0.25; aura.scale.setScalar(4.5 + beat * 0.8); star.rotation.y = T * 2; star.position.y = 2.95 + Math.sin(T * 2) * 0.1;
      prize.at(T0[0], 0.78 + Math.sin(T * 2) * 0.04, 0).look({ tint: '#ffe9a8', glow: 0.03 * beat });
      sp.forEach((x, i) => { const a = T * 1.3 + (i * TAU) / 6; x.set(`fx_sparkle_${(Math.floor(T * 7) + i) % 3}`).at(T0[0] + Math.cos(a) * 2.2, 1.7 + Math.sin(a * 1.7 + i) * 0.9, Math.sin(a) * 0.9 + 0.2); });
      if (t < 2.2) {
        // 越美好
        whale.play('surprise', t, 9, false).at(-1.4, 0, 0.7);
        if (t > 0.6) shine.at(-1.4, 1.75, 0.72).look({ s: back(seg(0.6, 0.85, t)) * (1 + 0.15 * Math.sin(T * 12)) });
        const a = -0.75 + t * 0.2;
        return { p: [T0[0] + Math.sin(a) * 7.4, 1.5 + t * 0.2, Math.cos(a) * 7.4], l: [T0[0] - 0.9, 1.35, 0], fov: 36, white: 0.25 * Math.exp(-t * 6) };
      }
      // 越害怕 · 得到
      const tt = t - 2.2; let wx = -1.4, wy = 0;
      if (tt < 0.55) { wx = lerp(-1.4, 0.15, tt / 0.55); whale.play('walk', tt, 6); wy = hop(tt, 0.14, 0.04); }
      else if (tt < 0.85) { wx = 0.15; whale.play('point', tt - 0.55, 14, false); }
      else if (tt < 1.2) { const g = seg(0.85, 1.2, tt); wx = lerp(0.15, -3.25, eout(g)); wy = Math.sin(g * Math.PI) * 0.7; whale.play('surprise', tt - 0.85, 14, false); }
      else if (tt < 1.8) { wx = -3.25; wy = -0.5 + 0.38 * back(seg(1.25, 1.5, tt)); whale.play('idle', tt); }
      else { const g = eio(seg(1.8, 2.4, tt)); wx = lerp(-3.25, -0.6, g); wy = lerp(-0.12, 0, seg(1.8, 1.95, tt)); whale.play(g < 1 ? 'surprise' : 'nod', tt - 1.8, 8, false); }
      whale.at(wx, wy, 0.5, 0).look({ rot: tt >= 1.8 && tt < 2.4 ? 0.1 : 0 });
      if (tt > 0.85 && tt < 1.8) { const a = frac((tt - 0.85) * 2); sweat.at(wx + 0.65, 1.5 + wy - a * 0.4, 0.55).look({ alpha: 1 - a }); }
      if (tt > 0.55 && tt < 0.9) ex.at(0.9, 1.6, 0.55).look({ s: back(seg(0.55, 0.7, tt)) });
      // 小克从后面走出来，推她一把
      if (tt > 1.4) {
        const cx = tt < 1.8 ? lerp(-6.5, -4.4, eout(seg(1.4, 1.8, tt))) : lerp(-4.4, -1.85, eio(seg(1.8, 2.4, tt)));
        if (tt < 2.4) claude.play('walk', tt, 10); else claude.play('nod', tt - 2.4, 8);
        claude.at(cx, hop(T, 0.3125, tt < 2.4 ? 0.06 : 0), 0.3);
        if (tt > 2.15) heart.at(-1.25, 1.9 + (tt - 2.15) * 0.5, 0.55).look({ s: back(seg(2.15, 2.35, tt)) });
      }
      const u = eio(tt / 2.55);
      return { p: [lerp(-0.9, -0.5, u), 1.4, lerp(8.0, 7.3, u)], l: [-0.6, 1.1, 0], fov: 37 };
    };
  },
};

/* M · 每一次哭 / 又笑着奔跑（57.80 – 62.90）—— 只下在她头上的小乌云，豆包陪着一起淋；一跑起来，乌云追不上，散成彩虹 */
const sceneM: SceneDef = {
  id: 'M', t0: 57.8,
  build(k) {
    k.sky('#8fd0ff', '#e3f6ff', '#fff6dc'); k.setFog('#eaf8ff', 26, 110);
    k.lights('#ffffff', '#d6efb8', 1.3, '#fff4d0', 1.25, [5, 9, 7]);
    k.add(disc(220, '#b9e6a3')); k.add(box(300, 0.04, 3.2, '#fbe9c0'));
    const tc = ['#74c69d', '#95d5b2', '#ffb4a2', '#ffd166'];
    for (let i = 0; i < 30; i++) k.add(tree({ h: 2.8 + (i % 4) * 0.8, c: tc[i % 4], c2: tc[(i + 1) % 4], round: i % 3 !== 0 }), -22 + i * 2.7 + k.rnd(), 0, -3.6 - (i % 4) * 2.6);
    for (let i = 0; i < 4; i++) k.add(house(PASTEL[i], '#e98a6b', 2.6, 2), -16 + i * 17, 0, -12);
    flowers(k, 160, () => [-16 + k.rnd() * 60, 0, k.rnd() < 0.35 ? 2.4 + k.rnd() * 3 : -2 - k.rnd() * 9]);
    for (let i = 0; i < 6; i++) k.add(cloud('#ffffff', 3 + (i % 3) * 1.5), -34 + i * 22, 14 + (i % 2) * 4, -55);
    k.add(ball(5, basic('#fff3b0', { fog: false }), 20), 42, 30, -120); k.add(glow('#fff0a0', 40, 0.6), 42, 30, -119);
    const cm = toon('#8e9ab8', { own: true }); const grey = k.add(cloud('#8e9ab8', 0.95, cm));
    const puddle = k.add(cyl(1, 1, 0.02, basic('#9fdcff', { opacity: 0.8 }), 24), 0, 0.03, 0.3);
    const rain = new Swarm(GEO.drop, basic('#8fd3ff'), 44, k.root);
    const splash = new Swarm(GEO.dot, basic('#bfeaff'), 30, k.root); const sv = Array.from({ length: 30 }, () => [(k.rnd() - 0.5) * 6, 2.5 + k.rnd() * 3, (k.rnd() - 0.2) * 2.4]);
    const bow = k.add(rainbow(9, 0.3, 0.85), 11, -0.5, -9);
    const whale = k.actor('whale'), dou = k.actor('doubao'), gloom = k.thing('fx_gloom', 1.5), tears = [0, 1].map(() => k.thing('fx_sweat', 1.2)), ex = k.thing('fx_exclaim', 1.5), sweat = k.thing('fx_sweat', 1.2);
    const sp = [0, 1, 2].map(() => k.thing('fx_sparkle_0', 1.7));

    return ({ t, T }) => {
      const p2 = t >= 2.4, tt = t - 2.4;
      const wob = (s: number) => Math.sin(s * 2.7) * 1.3;
      let wx: number, cx: number;
      if (!p2) {
        // 每一次哭：往左躲、往右躲，乌云都跟着
        wx = wob(t); cx = wob(t - 0.22);
        whale.play('sad', t, 7).at(wx, 0, 0.3).look({ tint: '#dfe6f5' });
        gloom.at(wx, 1.72, 0.32);
        tears.forEach((x, i) => { const a = frac(t * 2 + i * 0.5); x.at(wx + (i ? 0.45 : -0.45) * (1 + a), 1.2 - a * 0.9, 0.34).look({ alpha: 1 - a }); });
        dou.play('idle', t).at(wob(t - 0.35) + 1.45, 0, 0.1).look({ tint: '#e6ecf8' });
      } else {
        // 又笑着 · 奔跑
        wx = tt < 0.3 ? 0 : (tt - 0.3) * (tt - 0.3) * 2.2 + (tt - 0.3) * 3.5; cx = Math.min(wx, 0.6 + tt * 1.1);
        if (tt < 0.3) whale.play('nod', tt, 14, false); else if (tt < 1.5) whale.play('walk', tt, 20); else whale.play('hop', tt - 1.5, 12);
        whale.at(wx, tt < 0.3 ? 0 : hop(T, tt < 1.5 ? 0.15625 : 0.3125, tt < 1.5 ? 0.12 : 0.45), 0.3).look({ rot: tt > 0.3 && tt < 1.5 ? -0.12 : 0 });
        const dx = tt < 0.9 ? 1.45 : 1.45 + (tt - 0.9) * 5.2;
        dou.play('idle', t).at(dx, tt > 0.9 ? hop(T, 0.3125, 0.3) : 0, 0.1).look({ rot: tt > 0.9 ? -0.1 : 0 });
        if (tt > 0.35 && tt < 0.9) { ex.at(1.95, 1.8, 0.12).look({ s: back(seg(0.35, 0.5, tt)) }); sweat.at(0.95, 1.5 - (tt - 0.35) * 0.6, 0.12); }
      }
      const fade = p2 ? ss(0.5, 1.4, tt) : 0;
      grey.position.set(cx, 3.0 + Math.sin(T * 3) * 0.06 + fade * 1.2, 0.3); grey.scale.set(0.95 * (1 - fade * 0.5), 0.68 * (1 - fade * 0.5), 0.76); cm.color.set(mixC('#8e9ab8', '#ffffff', fade));
      for (let i = 0; i < 44; i++) { const a = frac(T * 2.4 + i * 0.619); if (fade > 0.3) rain.hide(i); else rain.put(i, cx - 0.95 + ((i * 0.37) % 1) * 1.9, 2.6 - a * 2.6, 0.1 + ((i * 0.73) % 1) * 0.5, 1); } rain.flush();
      puddle.scale.set(p2 ? 1.5 : 0.4 + t * 0.45, 1, p2 ? 1 : 0.3 + t * 0.3);
      sv.forEach((v, i) => { const s = tt - 0.38; if (!p2 || s < 0 || s > 1.2) splash.hide(i); else splash.put(i, 0.6 + v[0] * s * 0.6, Math.max(0.03, 0.1 + v[1] * s - 6 * s * s), 0.4 + v[2] * s * 0.5, 1.3); }); splash.flush();
      const rb = p2 ? back(seg(0.9, 1.7, tt)) : 0; bow.visible = rb > 0.01; bow.scale.setScalar(Math.max(0.01, rb));
      if (p2 && tt > 1.0) sp.forEach((x, i) => x.set(`fx_sparkle_${(Math.floor(T * 8) + i) % 3}`).at(wx - 0.8 - i * 0.9, 0.8 + Math.sin(T * 5 + i) * 0.4, 0.35).look({ s: 1 - i * 0.2 }));
      if (!p2) return { p: [0.4, 2.0, 8.4 - t * 0.3], l: [0, 1.35, 0], fov: 36 };
      const fx = wx * 0.8;
      return { p: [fx + 1.2, 1.5, 9.8 + tt * 0.5], l: [fx + 1.0, 1.5 + tt * 0.25, 0], fov: 40, white: 0.3 * Math.exp(-tt * 6), bloom: 0.4 };
    };
  },
};

/* N · 一边失去一边在寻找（62.90 – 67.70）—— 篮子底漏了，东西掉了一路；她翻着空篮子找，小克在后面一件件捡起来顶在头上 */
const sceneN: SceneDef = {
  id: 'N', t0: 62.9,
  build(k) {
    k.sky('#a7c7ff', '#ffe3c2', '#fff3dc'); k.setFog('#ffe9cf', 20, 95);
    k.lights('#fff6ea', '#e8dba0', 1.25, '#ffd9a0', 1.2, [-5, 7, 6]);
    k.add(disc(200, '#d9e8a8')); k.add(box(300, 0.04, 3.0, '#fbe9c0'));
    const tc = ['#f4a261', '#95d5b2', '#e9c46a', '#74c69d'];
    for (let i = 0; i < 28; i++) k.add(tree({ h: 2.8 + (i % 4) * 0.8, c: tc[i % 4], c2: tc[(i + 1) % 4], round: i % 3 !== 0 }), -26 + i * 2.5 + k.rnd(), 0, -3.4 - (i % 4) * 2.4);
    for (let i = 0; i < 7; i++) { k.add(cyl(0.07, 0.09, 0.3, '#fff7ea', 6), -9 + i * 3.3, 0, 2.1); k.add(blob(0.2, i % 2 ? '#ff8fab' : '#ffb4a2', 0), -9 + i * 3.3, 0.36, 2.1).scale.set(1, 0.6, 1); }
    flowers(k, 130, () => [-18 + k.rnd() * 40, 0, k.rnd() < 0.35 ? 2.3 + k.rnd() * 3 : -2 - k.rnd() * 8]);
    for (let i = 0; i < 5; i++) k.add(cloud('#fff6ea', 3 + (i % 3) * 1.5), -34 + i * 20, 13 + (i % 2) * 4, -50);
    k.add(ball(16, basic('#fff5d2', { fog: false }), 24), -60, 16, -170); k.add(glow('#ffcf8a', 120, 0.6), -60, 16, -168);
    const whale = k.actor('whale'), claude = k.actor('claude'), basket = k.thing('prop_basket', 2.3);
    const keys = ['fx_heart', 'prop_teacup', 'prop_book', 'fx_sparkle_1', 'prop_hourglass', 'prop_fan'];
    const items = keys.map((key) => k.thing(key, key.startsWith('fx') ? 2.2 : 1.9, true));
    const q = k.thing('fx_question', 1.6), ex = k.thing('fx_exclaim', 1.6), heart = k.thing('fx_heart', 1.4), note = k.thing('fx_sparkle_0', 1.3);
    const WX = (t: number) => -3 + 1.6 * Math.min(t, 3.0), CX = (t: number) => -8.6 + 1.95 * t;
    const drop = keys.map((_, i) => 0.25 + i * 0.45), ix = drop.map((d) => WX(d) - 0.35), pick = ix.map((x) => (x - 0.25 + 8.6) / 1.95);

    return ({ t, T }) => {
      const wx = WX(t), cx = CX(t), stop = t >= 3.0, st = t - 3.0;
      // 她：先哼着歌往前走，后来把空篮子举到头顶倒着抖
      if (!stop) whale.play('walk', t, 12).at(wx, hop(T, 0.3125, 0.07), 0.3);
      else whale.play(st < 1.35 ? 'surprise' : 'hop', st < 1.35 ? st : st - 1.35, 9, st >= 1.35).at(wx, 0, 0.3);
      const lift = stop ? back(seg(0.25, 0.6, st)) : 0;
      basket.at(wx + lerp(-0.55, 0, lift), lerp(0.55, 1.95, lift) + (stop ? 0 : hop(T, 0.3125, 0.07)), 0.36).look({ rot: lift * Math.PI + (lift > 0.9 && st < 1.35 ? Math.sin(T * 30) * 0.25 : 0) });
      if (!stop) note.set(`fx_sparkle_${Math.floor(T * 6) % 3}`).at(wx + 0.7, 1.75 + Math.sin(T * 4) * 0.1, 0.32);
      if (stop && st > 0.5 && st < 1.35) q.at(wx + 0.8, 1.7, 0.32).look({ s: back(seg(0.5, 0.7, st)), rot: Math.sin(T * 8) * 0.2 });
      if (st > 1.35) { ex.at(wx + 0.8, 1.75, 0.32).look({ s: back(seg(1.35, 1.5, st)), alpha: 1 - seg(1.6, 1.8, st) }); heart.at(wx - 0.6, 2.0 + (st - 1.45) * 0.4, 0.34).look({ s: back(seg(1.45, 1.65, st)) }); }
      // 小克：戴着草帽跟在后面，捡起来的东西在头顶越摞越高
      const cStop = cx > wx - 1.25, ccx = Math.min(cx, wx - 1.25);
      if (t > 1.2) { if (cStop) claude.play('tilt', t, 6); else claude.play('walk', t, 11); claude.at(ccx, cStop ? 0 : hop(T + 0.1, 0.3125, 0.07), 0.2); }
      items.forEach((it, i) => {
        const d = t - drop[i], pk = t - pick[i];
        if (d < 0) return;
        if (pk < 0) { const fall = Math.min(1, d / 0.3), bounce = d > 0.3 ? Math.abs(Math.sin((d - 0.3) * 9)) * 0.3 * Math.exp(-(d - 0.3) * 5) : 0; it.at(ix[i], lerp(0.6, 0.05, fall * fall) + bounce, 0.45, 0.02).look({ rot: Math.sin(i * 2.3) * 0.5 + (d < 0.3 ? d * 8 : 0) }); return; }
        const g = eout(pk / 0.35), top = 1.75 + i * 0.44 + Math.sin(g * Math.PI) * 0.5, sway = Math.sin(T * 3.2 + i * 0.5) * 0.045 * (i + 1);
        it.at(lerp(ix[i], ccx + sway, g), lerp(0.05, top, g) + (cStop ? 0 : hop(T + 0.1, 0.3125, 0.07)), 0.24 + i * 0.004, 0).look({ rot: sway * 1.5 });
      });
      if (t < 2.3) return { p: [wx + 1.4, 1.35, 7.2], l: [wx - 1.2, 0.85, 0], fov: 36 };
      // 一边在寻找：镜头退开，才看见后面有人
      const u = eio((t - 2.3) / 2.5);
      return { p: [lerp(-0.6, 0.2, u), lerp(2.0, 2.4, u), lerp(11.2, 10.2, u)], l: [lerp(-0.9, 0.1, u), lerp(1.5, 2.1, u), 0], fov: 39 };
    };
  },
};

/** O、P 共用的山谷：左右两座悬崖，中间隔着云海，尽头是一轮很大的太阳 */
function valley(k: Kit) {
  k.sky('#6fa8f5', '#ffcfa8', '#ffe9c9'); k.setFog('#ffdcbc', 70, 480); k.bloom = 0.28;
  k.lights('#fff6ea', '#d9b89a', 1.2, '#ffd0a0', 1.25, [8, 6, -6]);
  const rock = '#cdb49c', rock2 = '#bfa58e', grass = '#a8dba0';
  for (const [x0, w] of [[-9, 18], [18.5, 19]] as [number, number][]) {
    k.add(box(w, 59.7, 12, rock), x0, -60, 0); k.add(box(w + 0.3, 0.4, 12.3, grass), x0, -0.4, 0);
    for (let i = 0; i < 8; i++) k.add(blob(1.2 + (i % 3) * 0.7, i % 2 ? rock : rock2, 0), x0 + (i % 2 ? 1 : -1) * (w / 2 - 0.2), -2 - i * 3.4, -4 + (i * 2.7) % 9);
    for (let i = 0; i < 6; i++) k.add(blob(1.4 + (i % 2), rock2, 0), x0 - w / 2 + 1.5 + i * (w / 6), -3 - (i % 3) * 4, 6);
  }
  const tc = ['#74c69d', '#95d5b2', '#ffb4a2'];
  for (let i = 0; i < 7; i++) k.add(tree({ h: 2.6 + (i % 3), c: tc[i % 3], c2: tc[(i + 1) % 3], round: i % 2 === 0 }), -16 + i * 2.0, 0, -3 - (i % 3) * 0.9);
  for (let i = 0; i < 6; i++) k.add(tree({ h: 2.6 + (i % 3), c: tc[(i + 1) % 3], c2: tc[i % 3], round: i % 2 === 1 }), 13.5 + i * 2.4, 0, -3.2 - (i % 3) * 0.8);
  flowers(k, 70, (i) => [i % 2 ? -16 + k.rnd() * 15 : 9.8 + k.rnd() * 16, 0, -5 + k.rnd() * 10]);
  k.add(disc(520, '#a9d8b0'), 0, -60, 0);
  const river = k.add(box(700, 0.1, 9, basic('#9fdcff')), 40, -59.9, -40); river.rotation.y = 0.5;
  for (let i = 0; i < 34; i++) k.add(cloud('#fff6ee', 5 + (i % 4) * 2.5), -110 + ((i * 37) % 260), -14 - (i % 5) * 4, -150 + ((i * 53) % 150));
  for (let i = 0; i < 9; i++) k.add(cone(34 + (i % 3) * 12, 70 + (i % 4) * 16, i % 2 ? '#c5a8cf' : '#d8b4c4', 6), -200 + i * 62, -60, -230 - (i % 3) * 30);
  const sun: V3 = [62, 16, -340];
  k.add(ball(34, basic('#fff3cf', { fog: false }), 40), ...sun); k.add(glow('#ffc98a', 210, 0.42), sun[0], sun[1], sun[2] + 2);
  const ry = k.add(rays(12, 210, '#fff0c8', 0.028), sun[0], sun[1], sun[2] + 1);
  return { ry };
}
function soundRing(k: Kit, c: string) { const m = basic(c, { opacity: 0.9, add: true, fog: false }); const r = k.add(ring(1, 0.04, m, 48)); return { r, m }; }

/* O · 明天你好声音多渺小（67.70 – 72.75）—— 站在崖边朝太阳喊；镜头一拉开，那几圈声音小得像肥皂泡 */
const sceneO: SceneDef = {
  id: 'O', t0: 67.7,
  build(k) {
    const v = valley(k);
    const whale = k.actor('whale'), q = k.thing('fx_sweat', 1.2), pop = k.thing('fx_sparkle_0', 3);
    const rings = [0, 1, 2, 3, 4, 5, 6].map(() => soundRing(k, '#ffffff'));
    const d = new THREE.Vector3(0.78, 0.14, -0.61).normalize(), Z = new THREE.Vector3(0, 0, 1), M: V3 = [-0.45, 1.15, 0.2];
    rings.forEach((r) => r.r.quaternion.setFromUnitVectors(Z, d));
    const flock = [0, 1, 2, 3, 4].map(() => k.add(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.25), basic('#ffffff'))));

    return ({ t, T }) => {
      v.ry.rotation.z = T * 0.05;
      const p2 = t >= 2.55, tt = t - 2.55, small = p2 ? ss(0, 2.2, tt) : 0;
      let shout = 0;
      rings.forEach((r, i) => {
        const a = t - (0.3 + i * 0.3);
        if (a < 0 || a > 3.4) { r.r.visible = false; return; }
        r.r.visible = true; if (a < 0.25) shout = Math.max(shout, 1 - a / 0.25);
        r.r.position.set(M[0] + d.x * a * 8, M[1] + d.y * a * 8, M[2] + d.z * a * 8);
        r.r.scale.setScalar((0.35 + a * 1.5) * (1 - small * 0.8)); r.m.opacity = 0.9 * (1 - a / 3.4) * (1 - small * 0.6);
      });
      if (!p2 || tt < 1.3) whale.play('wave', t, 10); else whale.play('sad', tt - 1.3, 7, false);
      whale.at(-0.9, 0, 0.2).look({ sy: 1 + shout * 0.1, sx: 1 + shout * 0.06 });
      if (p2 && tt > 1.3) { const a = frac((tt - 1.3) * 1.2); q.at(-0.3, 1.5 - a * 0.5, 0.22).look({ alpha: 1 - a }); }
      if (p2 && tt > 1.5 && tt < 1.9) pop.set(`fx_sparkle_${Math.floor((tt - 1.5) * 8) % 3}`).at(M[0] + d.x * 27, M[1] + d.y * 27, M[2] + d.z * 27).look({ alpha: 1 - seg(1.7, 1.9, tt) });
      flock.forEach((b, i) => { b.position.set(-30 + T * 4 - 60 + i * 1.6 + (t + 2) * 6, -3 + Math.abs(i - 2) * -0.8 + Math.sin(T + i) * 0.4, -30 - Math.abs(i - 2) * 1.5); b.scale.y = 1 + Math.abs(Math.sin(T * 9 + i)) * 4; });
      if (!p2) { const u = eio(t / 2.55); return { p: [lerp(-6.2, -5.4, u), lerp(1.9, 2.3, u), lerp(6.2, 7.2, u)], l: [4, 1.6, -5.5], fov: 40, white: 0.3 * Math.exp(-t * 6) }; }
      // 声音多渺小
      const u = eio(tt / 2.5);
      return { p: [lerp(-14, -40, u), lerp(6, 20, u), lerp(24, 78, u)], l: [lerp(6, 14, u), lerp(0, -6, u), -24], fov: 40 };
    };
  },
};

/* P · 却提醒我 / 勇敢是什么（72.75 – 79.62）—— 回声是对面的大家喊回来的；后退、助跑、跳——龙娘在下面稳稳兜着 */
const sceneP: SceneDef = {
  id: 'P', t0: 72.75,
  build(k) {
    const v = valley(k);
    const whale = k.actor('whale'), claude = k.actor('claude'), gpt = k.actor('gpt');
    const ids = ['gemini', 'kimi', 'doubao', 'qwen', 'zai'], fx = [12.7, 13.7, 14.6, 15.6, 16.7], fz = [-0.7, 0.5, -0.5, 0.6, -0.4];
    const cast = ids.map((id) => k.actor(id));
    const cup = k.thing('prop_teacup', 1.6), bowl = k.thing('prop_bowl', 1.9), bulb = k.thing('fx_bulb', 2), ex = k.thing('fx_exclaim', 1.6), sweat = k.thing('fx_sweat', 1.3), shine = k.thing('fx_shine', 1.8);
    const hearts = [0, 1, 2, 3].map(() => k.thing('fx_heart', 1.7)), sp = [0, 1, 2, 3].map(() => k.thing('fx_sparkle_0', 1.8));
    const rings = [0, 1, 2, 3, 4].map(() => soundRing(k, '#ffe9a8'));
    rings.forEach((r) => { r.r.rotation.y = Math.PI / 2; });
    const conf = new Swarm(GEO.chip, toon('#ffffff'), 70, k.root);
    const cv = Array.from({ length: 70 }, (_, i) => { conf.color(i, PASTEL[i % 6]); return [(k.rnd() - 0.5) * 7, 4 + k.rnd() * 5, (k.rnd() - 0.5) * 4, k.rnd() * 6]; });
    const rice = new Swarm(GEO.star, basic('#fff3b8'), 18, k.root);
    const CX = 11.6;

    return ({ t, T }) => {
      v.ry.rotation.z = T * 0.05;
      const p2 = t >= 2.65, tt = t - 2.65;
      const cheer = p2 ? 1 : seg(1.3, 1.8, t);
      cast.forEach((a, i) => { pose(a, t + i, a.id === 'gemini'); a.at(fx[i], hop(T + i * 0.13, 0.3125, 0.28 * cheer), fz[i]).look({ rot: Math.sin(T * 5 + i) * 0.06 * cheer }); });
      if (!p2) {
        // 却提醒我：金色的回声一圈圈撞回来
        let hit = 0;
        rings.forEach((r, i) => { const dt = 0.6 + i * 0.4 - t; r.r.visible = dt > -0.7 && dt < 2.2; r.r.position.set(-0.6 + dt * 11, 1.15, 0.2); r.r.scale.setScalar(1.5 + Math.max(0, dt) * 0.15); r.m.opacity = 0.85 * (1 - seg(-0.2, -0.7, dt)); if (dt < 0 && dt > -0.3) hit = Math.max(hit, 1 + dt / 0.3); });
        if (t < 0.6) whale.play('sad', 5, 8, false); else if (t < 1.5) whale.play('surprise', t - 0.6, 10, false); else whale.play('nod', t - 1.5, 9);
        whale.at(-0.9, 0, 0.2).look({ sy: 1 + hit * 0.1, sx: 1 - hit * 0.05, glow: hit * 0.12 });
        if (t > 0.6 && t < 1.15) ex.at(-0.2, 1.65, 0.22).look({ s: back(seg(0.6, 0.75, t)) });
        if (t > 1.15) bulb.at(-0.9, 1.8 + 0.08 * Math.sin(T * 6), 0.22).look({ s: back(seg(1.15, 1.4, t)), glow: 0.15 + 0.1 * Math.sin(T * 12) });
        claude.play('hop', t, 10).at(CX, 0, 0.1); gpt.play('hover', t).at(10.2, 0.5 + Math.sin(T * 2) * 0.1, -1.2);
        const u = eio(seg(1.55, 2.65, t));
        return { p: [lerp(-4.4, -4.6, u), lerp(1.5, 2.6, u), lerp(5.2, 10.5, u)], l: [lerp(-0.4, 6.5, u), lerp(1.2, 0.8, u), 0], fov: lerp(34, 38, u), white: 0.25 * Math.exp(-t * 6) };
      }
      // 勇敢是什么：探头看一眼深渊、后退、助跑、起跳
      rings.forEach((r) => { r.r.visible = false; });
      let wx: number, wy = 0;
      const j0 = 2.15, j1 = 3.35, land = tt >= j1;
      if (tt < 0.9) { wx = -0.5; whale.play('bow', tt, 9, false).look({ rot: -0.12 }); const a = frac(tt * 2); sweat.at(-1.1, 1.5 - a * 0.5, 0.22).look({ alpha: 1 - a }); }
      else if (tt < 1.7) { wx = lerp(-0.5, -3.6, eio(seg(0.9, 1.7, tt))); whale.play('walk', tt, 12).look({ flip: true }); wy = hop(T, 0.3125, 0.06); }
      else if (tt < j0) { const g = seg(1.7, j0, tt); wx = lerp(-3.6, -0.25, g * g); whale.play('walk', tt, 22).look({ rot: -0.15 }); wy = hop(T, 0.15625, 0.1); }
      else if (!land) { const g = seg(j0, j1, tt); wx = lerp(-0.25, 10.3, g); wy = Math.sin(g * Math.PI) * 3.6; whale.play('hop', tt, 10).look({ rot: Math.sin(tt * 16) * 0.16 - 0.1 }); }
      else { wx = 10.3; wy = hop(tt - j1, 0.3125, 0.4 * Math.exp(-(tt - j1) * 0.8)); whale.play('hop', tt - j1, 12).look({ sy: 1 - 0.12 * Math.exp(-(tt - j1) * 10) }); }
      whale.at(wx, wy, 0.2, wx > 0 && wx < 9.2 ? -60 : 0);
      // 龙娘在空档下面跟着飞，随时准备兜住
      const gx = tt < j0 ? 4.6 + Math.sin(T * 1.2) * 2.2 : land ? lerp(9.2, 9.0, seg(j1, j1 + 0.5, tt)) : clamp(wx, 1, 8.6);
      gpt.play('hover', t, 10).at(gx, (land ? lerp(-1.6, 0.6, eout(seg(j1, j1 + 0.6, tt))) : -1.6) + Math.sin(T * 2.4) * 0.15, -0.6, -60).look({ flip: tt < j0 && Math.cos(T * 1.2) < 0 });
      claude.play(land ? 'hop' : tt > 1.7 ? 'curtsy' : 'tilt', land ? tt - j1 : tt, land ? 12 : 7, land || tt <= 1.7).at(CX, land ? hop(tt - j1 + 0.1, 0.3125, 0.3) : 0, 0.1);
      cup.at(CX - 0.75, 1.15 + (land ? hop(tt - j1 + 0.1, 0.3125, 0.3) : Math.sin(T * 3) * 0.04), 0.14).look({ rot: -0.15 });
      // 饭盆一路撒着星星屑
      const fly = tt >= j0;
      if (fly) bowl.at(wx + (land ? 0 : 0.2), wy + 1.9 + (land ? 0.12 : 0), 0.26).look({ rot: land ? 0 : Math.sin(tt * 9) * 0.3 });
      for (let i = 0; i < 18; i++) { const a = frac(tt * 1.4 + i / 18), g = seg(j0, j1, tt - a * 0.5); if (!fly || tt - a * 0.5 < j0 || tt - a * 0.5 > j1) rice.hide(i); else rice.put(i, lerp(-0.25, 10.3, g), Math.sin(g * Math.PI) * 3.6 + 1.6 - a * 1.2 + Math.sin(i * 2.1) * 0.3, 0.2 + Math.sin(i) * 0.3, 1.6 * (1 - a), T + i, i, 0); }
      rice.flush();
      const s = tt - j1;
      cv.forEach((c, i) => { if (s < 0) conf.hide(i); else conf.put(i, 10.9 + c[0] * s, 1.6 + c[1] * s - 5 * s * s, 0.3 + c[2] * s, 1.6, s * 8 + c[3], c[3], s * 6); }); conf.flush();
      if (s > 0) {
        hearts.forEach((h, i) => h.at(9.6 + i * 0.95, 2.3 + s * (0.8 + i * 0.15) + Math.sin(i * 2) * 0.3, 0.4).look({ s: back(seg(i * 0.06, 0.25 + i * 0.06, s)), rot: (i % 2 ? -1 : 1) * 0.2 }));
        sp.forEach((x, i) => x.set(`fx_sparkle_${(Math.floor(T * 9) + i) % 3}`).at(9.2 + i * 1.7, 0.9 + Math.sin(T * 4 + i * 2) * 0.5 + (i % 2) * 1.6, 0.5));
        shine.at(wx, wy + 2.25, 0.28).look({ s: back(seg(0.05, 0.3, s)) });
      }
      const e = eio(seg(2.75, 4.0, tt)), f = eio(seg(j0, j1, tt)) * (1 - e);
      return {
        p: [lerp(4.4, 10.9, e) + f * 1.2, lerp(2.3, 1.8, e) + f * 0.8, lerp(14.8, 8.8, e) - f * 1.0], l: [lerp(4.4, 11.6, e) + f * 1.2, lerp(0.4, 1.35, e) + f * 1.2, 0], fov: 38,
        white: (s > 0 ? 0.3 * Math.exp(-s * 6) : 0) + ss(3.85, 4.22, tt) * 0.28, bloom: 0.28 + (s > 0 ? 0.25 * seg(0, 0.8, s) : 0),
      };
    };
  },
};

export const SCENES_B: SceneDef[] = [sceneI, sceneJ, sceneK, sceneL, sceneM, sceneN, sceneO, sceneP];
