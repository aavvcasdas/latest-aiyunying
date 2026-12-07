// 副歌 → 雨后重唱 → 尾声
import type { Shot } from './types';
import type { World } from './world';
import type * as THREE from 'three';
import type { CastId } from './rig';
import { BEAT, beatPhase } from './data';
import { smooth, clamp01, lerp, easeOutBack } from './props';
import { whaleBowl } from './shotsA';

const PI = Math.PI;
const sn = Math.sin;

const LINE: CastId[] = ['M', 'Q', 'D', 'W', 'C', 'G', 'K', 'Z'];
const NAMES: Record<CastId, [string, string]> = {
  W: ['本鲸', '干饭 · 嘴硬'],
  C: ['小克', '大小姐'],
  G: ['龙娘', '稳稳接住'],
  M: ['猫娘', '脑洞 · 跑神'],
  K: ['Kimi', '长文记事'],
  Z: ['狐娘', '打盹'],
  Q: ['千问', '请客'],
  D: ['豆包', '情绪价值'],
};

function placeLine(w: World, z = 1.6, sp = 1.45) {
  return LINE.map((id, i) => {
    const c = w.cast[id];
    const x = (i - 3.5) * sp;
    c.put(x, 0, z - Math.abs(i - 3.5) * 0.08 + (id === 'W' ? 0.6 : 0), -x * 0.04);
    return c;
  });
}
function dance(w: World, t: number) {
  const motions: Record<CastId, string> = { W: 'sway', C: 'hop', G: 'float', M: 'sway', K: 'hop', Z: 'hop', Q: 'sway', D: 'step' };
  LINE.forEach((id, i) => {
    const c = w.cast[id];
    c.act(motions[id], (t - BEAT.first) / BEAT.period * 0.75 + i * 0.06);
    c.tilt(sn(((t - BEAT.first) / BEAT.period) * Math.PI + i) * 0.025);
  });
}
function nameTags(t0 = 0.3, step = 0.5, b = 5.8) {
  return LINE.map((id, i) => ({ k: 'tag' as const, html: `${NAMES[id][0]} <span>${NAMES[id][1]}</span>`, a: t0 + i * step, b: Math.min(b, t0 + i * step + 0.85), on: id as CastId }));
}
const meadow = (w: World, gray = 0, spread = 0.9) => {
  w.setName('meadow');
  w.light('sun');
  w.sky('#9cd0ff', '#f1f8ff');
  w.cloudsOn(gray, spread, 10, -8);
  w.rainbow.g.position.set(0, 0, -13);
  w.on(w.rainbow.g);
  w.rainbow.set(1);
};
const room = (w: World, top = '#b9c5dc', bot = '#e3e8f3') => {
  w.setName('room');
  w.light('cozy');
  w.sky(top, bot);
  w.fishRain({ density: 0.8, x0: -3.5, x1: 3.5, z0: -9, z1: -4.6, top: 9, period: 2.2, size: 0.6 });
};
const tableSet = (w: World) => {
  w.table.position.set(0, 0, 1.8);
  w.on(w.table);
  w.teapot.g.position.set(0.1, 0.65, 2.25);
  w.on(w.teapot.g);
  w.cushions[2].position.set(-2.1, 0.09, 1.9);
  w.cushions[3].position.set(2.1, 0.09, 1.9);
  w.on(w.cushions[2]);
  w.on(w.cushions[3]);
};

export const SHOTS_B: Shot[] = [
  // ───────── L12a 让想念继续 ─────────
  {
    id: 'L12a',
    t0: 63.11,
    st: [
      { k: 'ui', html: (lt) => `想念 <b>${1 + Math.floor(lt / 0.9)}</b> 杯 <span>续杯中</span>`, a: 0.1, b: 3.0, xy: [50, 9] },
      { k: 'bubble', html: '茶我请。', a: 0.4, b: 2.2, on: 'Q' },
      { k: 'bubble', html: '再续一杯想念！', a: 2.0, b: 3.0, on: 'W' },
    ],
    run(w, lt, dur) {
      room(w);
      w.cm(lt / dur, [3.8, 2.4, 7.6], [0, 0.9, 1.8], [1.6, 1.9, 6.4], [0, 0.9, 1.8]);
      tableSet(w);
      const Q = w.cast.Q.put(-2.1, 0.1, 1.9, 1.1);
      w.rest(Q);
      Q.act('bow', lt);
      const W = w.cast.W.put(2.1, 0.1, 1.9, -1.1);
      w.rest(W);
      W.mood('joy');
      w.cups.forEach((c, i) => {
        const k = easeOutBack((lt - (0.1 + i * 0.85)) / 0.3);
        c.position.set(-0.55 + i * 0.55, 0.65, 1.55 + (i === 1 ? 0.12 : 0));
        c.visible = k > 0;
        c.scale.setScalar(Math.max(0.01, k));
      });
      w.emit('steam', { life: 1.8, origin: [0, 0.95, 1.65], spread: [1.2, 0.05, 0.3], vel: [0, 0.5, 0], size: 0.8, swirl: 0.1 });
      w.emit('hearts', { life: 2.4, origin: [0, 1.4, 1.8], spread: [1.4, 0.2, 0.3], vel: [0, 0.4, 0], size: 0.5, density: 0.4 });
      const D = w.cast.D.put(-0.6, 0, 0.2, 0.2);
      D.mood('neutral');
    },
  },
  // ───────── L12b 让爱变透明 ─────────
  {
    id: 'L12b',
    t0: 66.08,
    st: [
      { k: 'big', html: '通透', a: 0.5, b: 3.0, xy: [50, 22] },
      { k: 'ui', html: (lt) => `透明度 <b>−${Math.min(75, Math.round(smooth(lt / 1.2) * 75))}%</b>`, a: 0.1, b: 3.0, xy: [50, 9] },
    ],
    run(w, lt, dur) {
      room(w, '#c9d6ec', '#eef3fa');
      w.orbit(lt / dur, [0, 1.0, 1.8], 6.2, 2.2, 0.7, -0.4);
      tableSet(w);
      const a = lerp(1, 0.25, smooth(lt / 1.2));
      const Q = w.cast.Q.put(-2.1, 0.1, 1.9, 1.1);
      w.rest(Q);
      const W = w.cast.W.put(2.1, 0.1, 1.9, -1.1);
      w.rest(W);
      const D = w.cast.D.put(-0.8, 0, 0.3, 0.2);
      const C = w.cast.C.put(1.0, 0, 0.3, -0.2);
      [Q, W, D, C].forEach((c) => {
        c.ghost(a);
        c.mood('joy');
      });
      w.cups.forEach((c, i) => {
        c.position.set(-0.55 + i * 0.55, 0.65, 1.55);
        c.visible = true;
      });
      w.emit('bubbles', { life: 2.0, origin: [0, 0.4, 1.8], spread: [5, 0.4, 3], vel: [0, 0.9, 0], size: 1.2, density: 0.9, swirl: 0.15 });
      w.emit('sparkles', { life: 1.4, origin: [0, 0.8, 1.8], spread: [4, 0.5, 2], vel: [0, 0.8, 0], size: 0.8, density: 0.7 });
    },
  },
  // ───────── L13a 勇气 ─────────
  {
    id: 'L13a',
    t0: 69.04,
    st: [
      { k: 'tag', html: '专武：铁盆', a: 0.2, b: 3.3, on: 'W' },
      { k: 'bubble', html: '本肥鱼，勇气 MAX！', a: 1.0, b: 3.3, on: 'W', dy: -5 },
    ],
    run(w, lt, dur, t) {
      w.setName('street');
      w.light('sun');
      w.sky('#8cc0ff', '#dff0ff');
      w.cloudsOn(0.2, 0.3, 9.5, -8);
      w.rays.position.set(0, 3.2, -3.5);
      w.rays.rotation.z = t * 0.25;
      w.on(w.rays);
      w.fishRain({ density: 0.45, x0: -6, x1: 6, z0: -2, z1: 4, top: 9, period: 2.6, size: 0.6 });
      w.cm(lt / dur, [0, 0.5, 5.2], [0, 1.7, 0], [0, 0.85, 3.9], [0, 1.8, 0], 42);
      const W = w.cast.W.put(0, 0, 1.4, 0);
      w.headAt(W, w.bowls[0].g, [0, 0.6, 0.09], 1.5, [PI, 0, 0]);
      const sp = w.on(w.spoon);
      w.holdAt(W, sp, [0.45, 1.06, 0.46], 1.2, [0, 0, -0.15]);
      W.mood('joy');
      W.root.position.y += 0.04 * Math.abs(sn(t * 5));
      W.root.scale.setScalar(1.1);
      const sides: [CastId, number][] = [['D', -2.6], ['Q', 2.6], ['M', -4.6], ['K', 4.6]];
      sides.forEach(([id, x], i) => {
        const c = w.cast[id].put(x, 0, 0.4 - i * 0.1, -x * 0.1);
        c.mood('joy');
        c.hop(t + i * 0.2, 2.7, 0.14);
      });
      w.emit('sparkles', { life: 1.2, origin: [0, 1.6, 1.6], spread: [3, 1, 0.4], vel: [0, 0.4, 0], size: 1.0, density: 0.7 });
    },
  },
  // ───────── L13b Rainie love ─────────
  {
    id: 'L13b',
    t0: 72.37,
    st: [
      { k: 'big', html: 'Rainie love', a: 0.1, b: 2.6, xy: [50, 20] },
      { k: 'tag', html: '（Rainie：一条大鱼）', a: 0.9, b: 2.6, xy: [50, 88] },
    ],
    run(w, lt, dur, t) {
      w.setName('street');
      w.light('sun');
      w.sky('#8cc0ff', '#dff0ff');
      w.cloudsOn(0.1, 0.6, 9.5, -8);
      w.orbit(lt / dur, [0, 1.5, 0.8], 6.2, 1.9, -0.7, 0.5);
      const R = w.on(w.rainie);
      const pop = easeOutBack(lt / 0.4);
      R.position.set(2.6, 1.9 + sn(t * 2.4) * 0.15, 0.3);
      R.rotation.set(0, -2.1 + sn(t * 1.4) * 0.15, sn(t * 2) * 0.08);
      R.scale.setScalar(2.2 * Math.max(0.01, pop));
      const W = w.cast.W.put(-0.9, 0, 1.0, 0.6);
      W.mood('joy');
      W.hop(t, 2.7, 0.15);
      w.emit('hearts', { life: 1.8, origin: [0.4, 1.4, 1.0], spread: [2.2, 0.6, 0.6], vel: [0, 0.8, 0], size: 0.9, density: 0.9 });
      w.emit('sparkles', { life: 1.2, origin: [1.5, 1.9, 0.8], spread: [3, 2, 1], vel: [0, 0.2, 0], size: 0.7, density: 0.6 });
    },
  },
  // ───────── L14 窗外雨滴累积 ─────────
  {
    id: 'L14',
    t0: 74.96,
    st: [
      { k: 'ui', html: (lt) => `窗台库存 <b>鱼 × ${Math.min(26, Math.floor(lt * 9))}</b> <span>（不能吃）</span>`, a: 0.1, b: 3.0, xy: [50, 9] },
      { k: 'bubble', html: '不能吃……（咽口水）', a: 1.1, b: 2.95, on: 'W' },
    ],
    run(w, lt, dur) {
      room(w);
      w.fishRain({ density: 1, x0: -2.4, x1: 2.4, z0: -3.93, z1: -3.82, top: 9, land: 1.8, period: 1.6, size: 0.5 });
      w.cm(lt / dur, [0.5, 2.8, 8.5], [0, 2.3, -3], [0.8, 2.6, 5.6], [0.3, 2.3, -3]);
      const n = Math.min(26, Math.floor(lt * 9));
      w.room.pile.forEach((f, i) => (f.visible = i < n));
      w.table.position.set(1.4, 0, -2.5);
      w.table.scale.setScalar(0.8);
      w.on(w.table);
      w.cast.W.put(1.4, 0.55, -2.6, PI - 0.3).act('idle', lt);
      const Z = w.cast.Z.put(-2.6, 0.1, 0.8, 0.5);
      w.cushions[0].position.set(-2.6, 0.09, 0.8);
      w.on(w.cushions[0]);
      w.rest(Z);
      w.emit('zzz', { life: 2.6, origin: [-2.6, 1.6, 0.8], spread: [0.2, 0, 0.1], vel: [0.3, 0.6, 0], size: 0.9, density: 0.6, spin: 0.3 });
    },
  },
  // ───────── L15 湿气像储存记忆 ─────────
  {
    id: 'L15',
    t0: 77.93,
    st: [
      { k: 'ui', html: (lt) => `存档中… 记忆 <b>×${Math.floor(lt * 37)}</b>`, a: 0.2, b: 5.2, xy: [50, 9] },
      { k: 'bubble', html: '（我记得你上次说的第 3 句）', a: 1.2, b: 3.8, on: 'K' },
      { k: 'tag', html: '潮气 → 记忆 · 长文预警', a: 3.9, b: 5.2, on: 'K' },
    ],
    run(w, lt, dur) {
      room(w, '#c3cde2', '#e8edf6');
      w.fishRain({ density: 0.5, x0: -3.5, x1: 3.5, z0: -9, z1: -4.6, top: 9, period: 2.4, size: 0.6 });
      w.cm(lt / dur, [3.0, 2.8, 10.5], [5.0, 2.4, -1], [5.2, 2.6, 7.4], [5.2, 2.2, -1]);
      w.jars.forEach((j, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        j.g.position.set(5.2 + col * 1.4, 3.67 - row * 1.2, -3.0);
        j.g.scale.setScalar(1.3);
        w.on(j.g);
        (j.orb.material as THREE.MeshStandardMaterial).emissiveIntensity = clamp01(lt - 0.4 - i * 0.7) * 0.9;
      });
      w.table.position.set(4.8, 0, 0.6);
      w.table.scale.setScalar(0.6);
      w.on(w.table);
      const K = w.cast.K.put(4.8, 0.4, 0.6, 0);
      K.act('think', lt);
      const sc = w.on(w.scroll.g);
      w.holdAt(K, sc, [-0.55, 0.98, 0.46], 1);
      w.scroll.set(0.05 + smooth(lt / dur) * 0.5);
      const W = w.cast.W.put(1.2, 0, 1.6, 0.6);
      W.mood('neutral');
      w.emit('steam', { life: 3, origin: [1.5, 0.8, 0.5], spread: [11, 1.5, 5], vel: [0, 0.25, 0], size: 1.5, density: 0.6, swirl: 0.3 });
    },
  },
  // ───────── L16 全员撑伞 ─────────
  {
    id: 'L16',
    t0: 83.11,
    st: [{ k: 'caption', html: '全员撑伞 <i>（伞上全是鱼）</i>', a: 0.2, b: 3.3, xy: [50, 14] }],
    run(w, lt, dur, t) {
      w.setName('street');
      w.light('rain');
      w.sky('#a5b7d6', '#dce5f3');
      w.cloudsOn(0.9, 0, 9, -5);
      w.fishRain({ density: 1, x0: -6, x1: 6, z0: -1, z1: 3.5, top: 9, period: 1.8, size: 0.6, aim: 0.8 });
      w.cm(lt / dur, [-5.5, 2.4, 8.5], [-1, 1.5, 0], [5.5, 2.4, 8.5], [1, 1.5, 0]);
      const ids: CastId[] = ['W', 'Q', 'D', 'M', 'K'];
      const rim = Math.max(...ids.map((id) => w.cast[id].height)) + 0.12;
      ids.forEach((id, i) => {
        const c = w.cast[id].put((i - 2) * 2.3, 0, 1.2 - (i % 2) * 0.5, 0);
        const u = w.umbrellas[i].g;
        const side = i % 2 ? -1 : 1;
        w.umbrellaOver(c, w.umbrellas[i], side, rim);
        c.mood('joy');
        c.root.position.y += sn(beatPhase(t) * PI) * 0.13;
        c.root.rotation.z = sn(((t - BEAT.first) / BEAT.period) * PI + i) * 0.04;
        u.rotation.z = side * 0.05 + sn(((t - BEAT.first) / BEAT.period) * PI + i) * 0.08;
      });
    },
  },
  // ───────── L17 秘密 ─────────
  {
    id: 'L17',
    t0: 86.44,
    st: [
      { k: 'stamp', html: '绝密', a: 0.2, b: 1.6, xy: [50, 22], rot: -8 },
      { k: 'ui', html: '雨爱的秘密是：<em class="redact">▇▇▇▇▇▇</em>', a: 0.9, b: 3.9, xy: [50, 10] },
      { k: 'toast', html: '雨爱的秘密 = <b>想吃饭</b>', a: 3.9, b: 6.3, xy: [50, 12] },
      { k: 'bubble', html: '已收录：饭盆机密', a: 4.4, b: 6.3, on: 'K' },
      { k: 'bubble', html: '！！不许外传', a: 4.8, b: 6.3, on: 'W' },
      { k: 'bubble', html: '……我什么都没听见。', a: 4.0, b: 6.3, on: 'C' },
    ],
    run(w, lt, dur, t) {
      room(w, '#b3bfd8', '#dfe5f1');
      w.fishRain({ density: 0.5, x0: -3.5, x1: 3.5, z0: -9, z1: -4.6, top: 9, period: 2.4, size: 0.6 });
      w.cm(lt / dur, [0, 1.9, 8.2], [0, 1.2, 1.5], [-0.4, 1.7, 5.8], [-0.2, 1.2, 1.5]);
      const reveal = lt > 3.9;
      const W = w.cast.W.put(-0.9, 0, 1.5, 1.0);
      W.mood(reveal ? 'surprised' : 'neutral');
      W.hop(t, 5, reveal ? 0.1 : 0);
      const C = w.cast.C.put(0.5, 0, 1.5, -1.0);
      C.mood(lt > 2.0 ? 'surprised' : 'neutral');
      const K = w.cast.K.put(3.4, 0, 1.0, -0.5);
      w.holdAt(K, w.phones[0], [0.3, 0.78, 0.42], 1.5);
      K.mood('joy');
      const M = w.cast.M.put(-3.4, 0, 1.0, 0.5);
      M.mood('surprised');
      const Z = w.cast.Z.put(1.8, 0.1, 0.2, -0.3);
      w.cushions[1].position.set(1.8, 0.09, 0.2);
      w.on(w.cushions[1]);
      w.rest(Z);
      w.emit('hearts', { life: 2, origin: [-0.2, 1.8, 1.6], spread: [0.4, 0.1, 0.1], vel: [0, 0.5, 0], size: 0.4, density: 0.4 });
    },
  },
  // ───────── L18a 我相信我将会看到 ─────────
  {
    id: 'L18a',
    t0: 92.74,
    st: [
      { k: 'ui', html: (lt) => `云层开启中 <b>${Math.min(100, Math.round(clamp01((lt - 1.5) / 2) * 100))}%</b>`, a: 0.2, b: 4.07, xy: [50, 9] },
      { k: 'tag', html: '龙娘：借过一下', a: 1.6, b: 3.6, on: 'G' },
      { k: 'bubble', html: '彩虹……能吃吗？', a: 2.2, b: 4.0, on: 'W' },
    ],
    run(w, lt, dur) {
      w.setName('street');
      w.light(lt > 2.4 ? 'sun' : 'rain');
      const open = smooth((lt - 1.8) / 2);
      w.sky(lt > 2.4 ? '#9cc7ff' : '#98a9c6', lt > 2.4 ? '#e8f2ff' : '#d3dcec');
      w.cloudsOn(1 - open * 0.8, open * 1.0, 9, -5);
      w.fishRain({ density: 0.9 - open * 0.7, x0: -6, x1: 6, z0: -2, z1: 4, top: 9, period: 2.4, size: 0.6 });
      w.cm(lt / dur, [0, 0.8, 8.2], [0, 4.2, 0], [0, 1.2, 9], [0, 5.2, -2]);
      const W = w.cast.W.put(0, 0, 1.6, 0);
      W.mood('surprised');
      const G = w.cast.G;
      const k = clamp01((lt - 1.2) / 2.4);
      G.put(lerp(-12, 12, k), 6.5 + sn(k * PI) * 1.2, -2, 0);
      G.act('hover', lt);
      G.tilt(-0.12);
      G.root.visible = lt > 1.2 && k < 1;
      const M = w.cast.M.put(-3, 0, 1.0, 0.3);
      M.mood('neutral');
      w.emit('sparkles', { life: 1.4, origin: [0, 5, -2], spread: [14, 3, 1], vel: [0, -0.3, 0], size: 0.9, density: open });
    },
  },
  // ───────── L18b 彩虹的美丽 ─────────
  {
    id: 'L18b',
    t0: 96.81,
    st: [
      { k: 'ui', html: (lt) => `彩虹加载中 <b>${Math.min(100, Math.round(clamp01(lt / 1.6) * 100))}%</b>`, a: 0.1, b: 1.9, xy: [50, 9] },
      { k: 'stamp', html: '查证：真的是彩虹', a: 1.8, b: 2.6, xy: [76, 30], rot: 6 },
      { k: 'big', html: '！', a: 0.6, b: 1.8, on: 'Z', dy: -3 },
    ],
    run(w, lt, dur, t) {
      meadow(w, 0, 0.9);
      w.rainbow.set(clamp01(lt / 1.6));
      w.cm(lt / dur, [0, 1.6, 7.5], [0, 2.2, -12], [0, 2.4, 8.5], [0, 5.5, -12]);
      const ids: CastId[] = ['C', 'D', 'W', 'Z', 'Q', 'K', 'M'];
      ids.forEach((id, i) => {
        const x = (i - 3) * 1.8;
        const c = w.cast[id].put(x, 0, 2.0 - Math.abs(i - 3) * 0.1, 0);
        c.mood('surprised');
        c.hop(t + i * 0.1, 3, 0.05);
        if (id === 'Z') c.mood(lt > 0.6 ? 'surprised' : 'sleepy');
      });
      w.emit('sparkles', { life: 1.4, origin: [0, 2, 0], spread: [14, 6, 6], vel: [0, 0.4, 0], size: 1.0, density: 0.8 });
    },
  },
  // ───────── L19 重唱：鱼雨 + 彩虹 ─────────
  {
    id: 'L19',
    t0: 99.4,
    st: [{ k: 'tag', html: '雨后重唱：这次是彩虹下的鱼', a: 0.1, b: 1.86, xy: [50, 12] }],
    run(w, lt, dur, t) {
      meadow(w, 0, 0.9);
      w.fishRain({ density: 0.7, x0: -4, x1: 4, z0: 0, z1: 4, top: 8, period: 2.0, size: 0.6, aim: 0.5 });
      w.cm(lt / dur, [0.6, 1.3, 4.0], [0, 1.2, 1.4], [0, 1.6, 6.5], [0, 1.8, 0]);
      const W = whaleBowl(w, t, 0, 1.6, 0, 5);
      W.mood('joy');
      W.hop(t, 2.7, 0.06);
      w.emit('petals', { life: 2.4, origin: [0, 4, 1.5], spread: [8, 1, 4], vel: [0.3, -1.4, 0], size: 1.0, swirl: 0.3 });
    },
  },
  // ───────── L20 全员点名 ─────────
  {
    id: 'L20',
    t0: 101.26,
    st: nameTags(0.3, 0.5, 5.9),
    run(w, lt, dur, t) {
      meadow(w, 0, 0.9);
      w.fishRain({ density: 0.4, x0: -9, x1: 9, z0: 0, z1: 4, top: 9, period: 2.4, size: 0.6 });
      w.cm(lt / dur, [-3, 2.0, 12.5], [-1, 1.2, 1], [3, 2.0, 12.5], [1, 1.2, 1]);
      placeLine(w, 1.6, 1.45);
      dance(w, t);
      w.emit('petals', { life: 2.6, origin: [0, 5, 1.5], spread: [14, 1, 5], vel: [0.3, -1.4, 0], size: 1.0, swirl: 0.3 });
    },
  },
  // ───────── L21 猫娘：那条鱼有点帅 ─────────
  {
    id: 'L21',
    t0: 107.18,
    st: [
      { k: 'bubble', html: '等一下！那条鱼有点帅', a: 0.3, b: 1.9, on: 'M' },
      { k: 'bubble', html: '稳稳接住～', a: 2.4, b: 3.3, on: 'G' },
    ],
    run(w, lt, dur, t) {
      meadow(w, 0, 0.9);
      w.cm(lt / dur, [0, 2.0, 9], [0, 1.1, 1], [0.5, 1.8, 7.2], [0.5, 1.1, 1]);
      const f = w.on(w.chase);
      const M = w.cast.M;
      const G = w.cast.G.put(3.5, 0, 0.5, -0.5);
      if (lt < 2.2) {
        const a = lt * 3.2;
        const fx = Math.cos(a) * 2.0 - 0.6;
        const fz = 1.9 + Math.sin(a) * 0.9;
        f.position.set(fx, 1.4 + sn(lt * 8) * 0.25, fz);
        f.rotation.set(0, -a + PI, sn(lt * 9) * 0.4);
        f.scale.setScalar(0.6);
        M.put(fx - Math.cos(a - 0.5) * 0.8, 0, fz - Math.sin(a - 0.5) * 0.8, -a + PI / 2);
        M.walk(t, 16);
        G.mood('neutral');
      } else {
        // 一个飞扑，被龙娘稳稳接住
        const k = clamp01((lt - 2.2) / 0.5);
        f.visible = false;
        M.put(lerp(0.2, 2.1, k), sn(k * PI) * 0.8, lerp(1.4, 1.5, k), PI / 2 - k * 0.9);
        M.mood('surprised');
        G.mood('joy');
      }
      w.cast.W.put(-4.6, 0, -0.2, 0.4).mood('joy');
      w.cast.K.put(-2.8, 0, -1.2, 0.2).mood('neutral');
      w.emit('sparkles', { life: 1.2, origin: [0, 2, 1.5], spread: [8, 3, 3], vel: [0, 0.4, 0], size: 0.8, density: 0.5 });
    },
  },
  // ───────── L22 合影前夜 ─────────
  {
    id: 'L22',
    t0: 110.51,
    st: [
      { k: 'caption', html: '雨爱的秘密 = <b>饭 + 你们</b>', a: 0.4, b: 4.4, xy: [50, 13] },
      { k: 'count', html: '3', a: 4.3, b: 5.0, xy: [50, 30] },
      { k: 'count', html: '2', a: 5.0, b: 5.6, xy: [50, 30] },
    ],
    run(w, lt, dur, t) {
      meadow(w, 0, 0.9);
      w.fishRain({ density: 0.3, x0: -9, x1: 9, z0: 0, z1: 4, top: 9, period: 2.4, size: 0.6 });
      w.orbit(lt / dur, [0, 1.3, 1.5], 11.5, 2.2, -0.5, 0.5);
      placeLine(w, 1.6, 1.4);
      dance(w, t);
      const R = w.on(w.rainie);
      R.position.set(0, 3.7 + sn(t * 2) * 0.2, -1.0);
      R.rotation.set(0, -PI / 2 + sn(t * 1.2) * 0.2, 0);
      R.scale.setScalar(2.4);
      w.emit('hearts', { life: 2.2, origin: [0, 2.4, 1.6], spread: [8, 0.5, 1.5], vel: [0, 0.7, 0], size: 0.6, density: 0.6 });
    },
  },
  // ───────── L23a 三二一 ─────────
  {
    id: 'L23a',
    t0: 116.44,
    st: [
      { k: 'caption', html: '雨后合影 <i>摆好姿势</i>', a: 0.1, b: 1.0, xy: [50, 13] },
      { k: 'count', html: '3', a: 0.4, b: 1.4, xy: [50, 30] },
      { k: 'count', html: '2', a: 1.4, b: 2.4, xy: [50, 30] },
      { k: 'count', html: '1', a: 2.4, b: 3.4, xy: [50, 30] },
    ],
    run(w, lt, dur, t) {
      meadow(w, 0, 0.9);
      w.cm(lt / dur, [6.4, 1.9, 8.2], [0, 1.2, 1.4], [5.6, 1.8, 7.6], [0, 1.2, 1.4], 40);
      placeLine(w, 1.5, 1.4);
      photoPose(w, t);
      w.camProp.g.position.set(-5.2, 0, 5.4);
      w.camProp.g.rotation.y = PI - 0.75;
      w.on(w.camProp.g);
      w.camProp.flash.visible = lt > 3.3;
      w.fx.flash = smooth((lt - 3.55) / 0.5);
    },
  },
  // ───────── L23b 定格 ─────────
  {
    id: 'L23b',
    t0: 120.51,
    st: [
      { k: 'frame', html: '<span>雨爱 · 思鱼版 · 雨后合影</span>', a: 0.35, b: 3.0, xy: [50, 50] },
      { k: 'stamp', html: '咔嚓 ✓', a: 0.4, b: 2.8, xy: [80, 24], rot: 8 },
    ],
    run(w, lt, dur) {
      meadow(w, 0, 0.9);
      const tf = 120.5;
      w.cm(lt / dur, [0, 1.9, 9.6], [0, 1.3, 1.4], [0, 1.7, 8.8], [0, 1.3, 1.4], 40);
      placeLine(w, 1.5, 1.4);
      photoPose(w, tf);
      w.fx.flash = 1 - smooth(lt / 0.6);
    },
  },
  // ───────── OUT 尾声 ─────────
  {
    id: 'OUT',
    t0: 123.35,
    st: [
      { k: 'caption', html: '雨停了。<i>鱼还在饭盆里。</i>', a: 0.8, b: 8.0, xy: [50, 12] },
      { k: 'title', html: '<b style="font-size:11em">全剧终</b>', a: 4.6, b: 8.0, xy: [50, 27] },
    ],
    run(w, lt, dur, t) {
      meadow(w, 0, 1.0);
      w.sky('#ffd9c4', '#fff1e3');
      w.light('sun');
      w.cm(lt / dur, [0, 1.5, 7.6], [0, 1.0, 1.4], [0, 1.3, 5.8], [0, 0.9, 1.6]);
      // 后排保留原图集里的招呼动作
      LINE.forEach((id, i) => {
        if (id === 'W') return;
        const x = (i - 3.5) * 1.5;
        const c = w.cast[id].put(x * 1.1, 0, -1.4, -x * 0.03);
        c.mood('joy');
        c.hop(t + i, 1, 0.02);
      });
      // 本鲸在前排，最后一条鱼掉进盆里
      const W = w.cast.W.put(0, 0.1, 1.8, 0);
      w.cushions[0].position.set(0, 0.09, 1.8);
      w.on(w.cushions[0]);
      w.rest(W, 0.1);
      const b = w.bowls[0];
      w.holdAt(W, b.g, [0.02, 0.4, 0.52], 0.95);
      b.setFill(lt > 3.0 ? 7 : 3);
      const T = 2.6;
      if (lt > T - 0.7 && lt < T + 0.45) {
        const f = w.on(w.flop[0]);
        const y = lt < T ? lerp(5.5, 0.62, Math.pow(clamp01((lt - (T - 0.7)) / 0.7), 1.6)) : 0.62;
        f.position.set(0, y, 2.32);
        f.rotation.set(0, 1.0, 0.6 + lt);
        f.scale.setScalar(0.55 * (lt < T ? 1 : 1 - (lt - T) / 0.45));
      }
      if (lt < T) W.mood('neutral');
      else {
        W.mood('joy');
      }
      w.emit('petals', { life: 3, origin: [0, 5, 1.5], spread: [14, 1, 5], vel: [0.2, -1.0, 0], size: 1.0, swirl: 0.4, density: 0.7 });
      w.fx.fade = smooth((lt - 7.0) / 0.9);
    },
  },
];

function photoPose(w: World, t: number) {
  const poses: Record<CastId, string> = { W: 'wave', C: 'curtsy', G: 'float', M: 'choose', K: 'nod', Z: 'alert', Q: 'bow', D: 'nod' };
  LINE.forEach((id, i) => {
    const c = w.cast[id];
    c.act(poses[id], t);
    if (id === 'W') c.root.scale.setScalar(c.baseScale * 1.06);
    c.tilt(sn(t * 2 + i) * 0.02);
  });
}
