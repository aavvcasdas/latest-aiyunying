// 序章 + 主歌：下的不是雨，是鱼。
import type { Shot } from './types';
import type { World } from './world';
import { smooth, clamp01, lerp, easeOutBack } from './props';

const PI = Math.PI;
const sn = Math.sin;

/** 本鲸抱着饭盆的标准姿势 */
export function whaleBowl(w: World, _t: number, x: number, z: number, ry = 0, fillFish = 3) {
  const W = w.cast.W.put(x, 0, z, ry);
  const b = w.bowls[0];
  w.holdAt(W, b.g, [0.02, 0.4, 0.52], 0.9);
  b.setFill(fillFish);
  w.catchAt(b.g, [0, 0.12, 0], 0.4);
  return W;
}

export const SHOTS_A: Shot[] = [
  // ───────── 序章 I1：天气预报 ─────────
  {
    id: 'I1',
    t0: 0,
    st: [
      { k: 'ui', html: ' 天气预报 · 今日有雨 · 降水概率 100%', a: 0.2, b: 5.2, xy: [50, 8] },
      { k: 'title', html: '<b>雨爱</b><i>思鱼版</i>', a: 0.7, b: 5.1, xy: [50, 42] },
      { k: 'stamp', html: '更正<br>下的不是雨<br>是鱼', a: 5.6, b: 9.7, xy: [50, 24], rot: -5 },
      { k: 'bubble', html: '本台刚收到消息……', a: 6.2, b: 9.7, on: 'K' },
    ],
    run(w, lt, dur, t) {
      w.setName('street');
      w.light('rain');
      w.sky('#9fb1cf', '#d6dfee');
      w.cloudsOn(1, 0, 9, -5);
      w.dropRain({ density: 1 - smooth((lt - 4.6) / 0.9), x0: -14, x1: 14, z0: -6, z1: 7 });
      w.fishRain({ density: smooth((lt - 5.1) / 2.5), x0: -12, x1: 12, z0: -5, z1: 6, top: 10, period: 2.6, size: 0.6 });
      w.cm(lt / dur, [0, 3.4, 13.5], [0, 1.7, 0], [0, 1.9, 7.4], [0, 1.4, 0]);
      const K = w.cast.K.put(-0.8, 0, 1.4, 0.3);
      K.mood(lt > 5.4 ? 'joy' : 'neutral');
      w.holdAt(K, w.mic, [0.32, 0.56, 0.4], 1.15);
      const D = w.cast.D.put(3.0, 0, 1.0, -0.3);
      w.umbrellaOver(D, w.umbrellas[0], 1, D.height + 0.12);
      D.mood('neutral');
      const Q = w.cast.Q.put(-3.6, 0, 0.6, 0.3);
      w.umbrellaOver(Q, w.umbrellas[3], -1, Q.height + 0.12);
      if (lt > 6) {
        K.hop(t, 1.4, 0.05);
      }
    },
  },
  // ───────── 序章 I2：接鱼上岗 ─────────
  {
    id: 'I2',
    t0: 9.86,
    st: [
      { k: 'tag', html: '本肥鱼 · 全职接鱼', a: 0.9, b: 3.6, on: 'W' },
      { k: 'bubble', html: '干饭鲸，上线！', a: 3.7, b: 6.9, on: 'W' },
      { k: 'ui', html: (lt) => `接住 <b>${Math.floor(Math.max(0, lt - 2.5) * 6)}</b> 条 <span>目标：全部</span>`, a: 2.6, b: 6.95, xy: [80, 12] },
    ],
    run(w, lt, dur, t) {
      w.setName('street');
      w.light('rain');
      w.sky('#b3c3de', '#dce5f3');
      w.cloudsOn(0.8, 0, 9, -5);
      w.fishRain({ density: 1, x0: -9, x1: 9, z0: -3, z1: 3, top: 9, period: 2.4, size: 0.6, aim: lt > 2.5 ? 0.45 : 0.05 });
      const k = lt / dur;
      w.cm(k, [-6, 2, 8], [-3, 1.2, 0], [0.5, 2.2, 6.8], [0, 1.4, 0]);
      const run = smooth(lt / 3.2);
      const W = w.cast.W;
      const x = lerp(-9, 0, run);
      whaleBowl(w, t, x, 1.2, 0.5 * (1 - run), 5);
      if (lt < 3.2) W.walk(t, 12);
      else {
        W.root.rotation.y = 0;
        W.mood('joy');
        W.hop(t, 2.7, 0.06);
      }
      const D = w.cast.D.put(4.0, 0, 0.4, -0.3);
      w.umbrellaOver(D, w.umbrellas[0], 1, D.height + 0.12);
      const Q = w.cast.Q.put(-4.6, 0, -0.6, 0.3);
      w.umbrellaOver(Q, w.umbrellas[3], -1, Q.height + 0.12);
    },
  },
  // ───────── L01 窗外的天气 ─────────
  {
    id: 'L01',
    t0: 16.82,
    st: [
      { k: 'ui', html: '窗外 · <b>鱼</b> 24℃ <span>湿度 100% · 风力 摆尾 2 级</span>', a: 0.3, b: 4.3, xy: [50, 9] },
      { k: 'bubble', html: '……今天的天气，不太像雨。', a: 1.4, b: 4.3, on: 'C' },
    ],
    run(w, lt, dur) {
      w.setName('room');
      w.light('cozy');
      w.sky('#aebbd2', '#d9e1ee');
      w.cm(lt / dur, [0, 2.7, 10], [0, 2.0, -3], [0.4, 2.5, 6.8], [0, 2.0, -3]);
      w.fishRain({ density: 1, x0: -3.5, x1: 3.5, z0: -9, z1: -4.6, top: 9, period: 2.2, size: 0.6 });
      const C = w.cast.C.put(-1.0, 0, 0.6, -0.55);
      C.mood('neutral');
      const Z = w.cast.Z.put(3.4, 0.1, 1.6, -0.6);
      w.cushions[0].position.set(3.4, 0.09, 1.6);
      w.on(w.cushions[0]);
      w.rest(Z, 0.1);
      w.emit('zzz', { life: 2.6, origin: [3.4, 1.6, 1.6], spread: [0.2, 0, 0.1], vel: [0.3, 0.6, 0], size: 0.9, density: 0.6, spin: 0.3 });
      const K = w.cast.K.put(-3.6, 0, 1.0, 0.4);
      K.mood('neutral');
    },
  },
  // ───────── L02 多变的表情 ─────────
  {
    id: 'L02',
    t0: 21.27,
    st: [
      { k: 'big', html: '晴', a: 0, b: 1.3, on: 'C', dy: -6 },
      { k: 'big', html: '阴', a: 1.3, b: 2.6, on: 'C', dy: -6 },
      { k: 'big', html: '雨', a: 2.6, b: 3.9, on: 'C', dy: -6 },
      { k: 'big', html: '鱼', a: 3.9, b: 5.6, on: 'C', dy: -6 },
      { k: 'bubble', html: '第四种我没见过！', a: 4.0, b: 5.5, on: 'W' },
      { k: 'tag', html: '小克 · 表情鉴定中', a: 0.2, b: 3.8, xy: [20, 14] },
    ],
    run(w, lt, dur, t) {
      w.setName('room');
      w.light('cozy');
      w.sky('#b8c4dc', '#e1e7f2');
      w.cm(lt / dur, [0, 2.3, 8.2], [0, 1.4, 1.5], [0, 1.9, 4.8], [0, 1.45, 1.5]);
      w.fishRain({ density: 0.7, x0: -3.5, x1: 3.5, z0: -9, z1: -4.6, top: 9, period: 2.2, size: 0.6 });
      const C = w.cast.C.put(0, 0, 1.5, 0);
      const ph = Math.floor(lt / 1.3);
      if (ph === 0) {
        C.mood('joy');
      } else if (ph === 1) {
        C.mood('neutral');
      } else if (ph === 2) {
        C.mood('sad');
        w.emit('tears', { life: 0.9, origin: [-0.0, 1.05, 1.95], spread: [0.4, 0, 0], vel: [0, -0.1, 0.1], gravity: 3, size: 1, density: 0.7 });
      } else {
        C.mood('surprised');
        C.hop(t, 3, 0.05);
      }
      // 头上掉下一条鱼
      const fk = clamp01((lt - 3.7) / 0.35);
      if (lt > 3.4) {
        const f = w.on(w.hat);
        const y = lt < 3.7 ? lerp(5, 1.9, clamp01((lt - 3.4) / 0.3)) : 1.9 + sn(t * 9) * 0.02 * (1 - fk * 0.5);
        f.position.set(0, y, 1.72);
        f.rotation.set(0, 0.4, sn(t * 8) * 0.15 + 1.2);
        f.scale.setScalar(0.5);
      }
      const W = w.cast.W.put(2.4, 0, 1.6, -0.5);
      W.mood('surprised');
      const cb = w.on(w.phones[0]);
      w.holdAt(W, cb, [-0.22, 0.66, 0.44], 1.35);
    },
  },
  // ───────── L03 雨陪我哭泣 ─────────
  {
    id: 'L03',
    t0: 26.82,
    st: [
      { k: 'bubble', html: '呜呜呜……（嚼嚼）', a: 0.3, b: 3.3, on: 'W' },
      { k: 'bubble', html: '你哭得好有道理！', a: 1.4, b: 3.2, on: 'D' },
      { k: 'bubble', html: '对不起，我再解释一遍……', a: 3.3, b: 6.2, on: 'D' },
      { k: 'tag', html: '嘴硬：没哭，是雨', a: 3.6, b: 6.2, on: 'W' },
    ],
    run(w, lt, dur, t) {
      w.setName('street');
      w.light('rain');
      w.sky('#9eb0cf', '#d2dcee');
      w.cloudsOn(1, 0, 8.5, -5);
      w.fishRain({ density: 1, x0: -5, x1: 5, z0: -2, z1: 1.6, top: 8, period: 2.2, size: 0.6, aim: 0.5 });
      w.cm(lt / dur, [-1.8, 1.3, 6.4], [0.2, 1.3, 0], [0.9, 1.3, 5.0], [0.1, 1.3, 0]);
      w.shake = 0.15;
      const W = whaleBowl(w, t, 0, 1.2, 0, 4);
      W.act('eat', lt);
      W.root.rotation.z = sn(t * 14) * 0.015;
      w.emit('tears', { life: 0.8, origin: [0, 1.02, 1.67], spread: [0.42, 0, 0], vel: [0, -0.2, 0.15], gravity: 4, size: 1.4, density: 0.9 });
      const D = w.cast.D.put(2.1, 0, 1.0, -0.45);
      w.umbrellaOver(D, w.umbrellas[0], 1, D.height + 0.12);
      D.mood(lt < 3.3 ? 'joy' : 'surprised');
    },
  },
  // ───────── L04 看不清 ─────────
  {
    id: 'L04',
    t0: 33.12,
    st: [
      { k: 'big', html: '看不清', a: 0.3, b: 2.4, xy: [50, 24] },
      { k: 'tag', html: '（其实是不想看清）', a: 2.6, b: 5.4, xy: [50, 22] },
      { k: 'bubble', html: '我也没看清，但我有三个想法', a: 1.0, b: 3.6, on: 'M' },
    ],
    run(w, lt, dur, t) {
      w.setName('street');
      w.light('rain');
      w.sky('#b6bfd2', '#e3e7f1');
      w.cloudsOn(0.9, 0, 8.5, -5);
      w.fishRain({ density: 0.6, x0: -6, x1: 6, z0: -2, z1: 4, top: 8, period: 2.4, size: 0.6 });
      w.cm(lt / dur, [0, 1.9, 7.4], [0, 1.2, 0], [0, 1.6, 5.8], [0, 1.2, 0]);
      w.shake = 0.5;
      w.fx.blur = 3.5 + sn(t * 2) * 1 - smooth((lt - 4.6) / 0.9) * 3.5;
      // 原角色步态配合饭盆遮挡，不改绘人物。
      const W = w.cast.W.put(sn(t * 1.3) * 1.3 - 0.6, 0, 1.4, sn(t * 1.3 + 1.5) * 0.7);
      w.headAt(W, w.bowls[0].g, [0, 0.6, 0.09], 1.5, [PI, 0, 0]);
      W.walk(t, 7);
      // 猫娘左看右看
      const M = w.cast.M.put(2.6, 0, 1.0, -0.6);
      M.act('lookaround', lt);
      w.emit('qmark', { life: 1.6, origin: [2.6, 2.0, 1.0], spread: [0.5, 0.2, 0], vel: [0, 0.5, 0], size: 1.0, density: 0.7 });
      const K = w.cast.K.put(-3.4, 0, 0.6, 0.5);
      K.mood('neutral');
    },
  },
  // ───────── L05 安静的抽离 ─────────
  {
    id: 'L05',
    t0: 38.67,
    st: [
      { k: 'ui', html: (lt) => `抽纸 <b>×${1 + Math.floor(lt * 3)}</b> · 抽离 <b>×1</b>`, a: 0.2, b: 3.6, xy: [50, 9] },
      { k: 'bubble', html: '再会。（礼貌）', a: 1.5, b: 3.5, on: 'C' },
      { k: 'stamp', html: '已读不回', a: 2.5, b: 3.6, xy: [72, 30], rot: 8 },
    ],
    run(w, lt, dur, t) {
      w.setName('street');
      w.light('rain');
      w.sky('#a7b6d2', '#d9e1ef');
      w.cloudsOn(0.9, 0, 8.5, -5);
      w.fishRain({ density: 0.5, x0: -6, x1: 6, z0: -2, z1: 4, top: 8, period: 2.6, size: 0.6 });
      w.cm(lt / dur, [-2, 1.7, 6.6], [1, 1.2, 0], [2.4, 1.7, 6], [2.4, 1.2, -0.5]);
      const k = lt / dur;
      const C = w.cast.C;
      C.put(lerp(0.2, 4.6, smooth(k)), 0, lerp(1.2, -2.5, smooth(k)), PI / 2 - 0.3);
      C.walk(t, 5);
      C.ghost(1 - smooth((k - 0.35) / 0.6) * 0.85);
      const W = w.cast.W.put(-1.4, 0, 1.2, 0.8);
      W.mood('sad');
      w.tissue.g.position.set(-2.8, 0, 1.8);
      w.on(w.tissue.g);
      w.emit('tissues', { life: 1.6, origin: [-2.8, 0.4, 1.8], spread: [0.2, 0, 0.2], vel: [0.9, 1.3, 0.1], gravity: 0.3, size: 1, spin: 4 });
      w.emit('tears', { life: 0.8, origin: [-1.2, 1.02, 1.64], spread: [0.4, 0, 0], vel: [0, -0.2, 0.1], gravity: 4, size: 1.3 });
      const D = w.cast.D.put(-3.5, 0, 0.4, 0.5);
      D.mood('surprised');
    },
  },
  // ───────── L06 不忍揭晓 ─────────
  {
    id: 'L06',
    t0: 42.37,
    st: [
      { k: 'toast', html: '不忍揭晓……', a: 0.1, b: 2.0, xy: [50, 18] },
      { k: 'big', html: '是鱼。', a: 2.1, b: 3.0, xy: [50, 26] },
      { k: 'tag', html: '盲盒开箱 · 内含：？', a: 0.2, b: 2.0, xy: [50, 88] },
    ],
    run(w, lt, dur, t) {
      w.setName('room');
      w.light('cozy');
      w.sky('#b9c5dc', '#e3e8f3');
      w.cm(lt / dur, [0, 2.4, 8], [0, 1, 1.4], [0, 1.9, 6.4], [0, 1.0, 1.4]);
      w.fishRain({ density: 0.5, x0: -3.5, x1: 3.5, z0: -9, z1: -4.6, top: 9, period: 2.4, size: 0.6 });
      const P = w.present;
      P.g.position.set(0, 0, 1.4);
      P.g.scale.setScalar(1.5);
      w.on(P.g);
      const open = easeOutBack((lt - 2.0) / 0.35);
      P.lid.position.y = 0.9 + open * 0.9;
      P.lid.rotation.z = open * 0.9;
      P.inner.position.y = lt < 2.0 ? 0.4 : 0.6 + clamp01((lt - 2.0) / 0.5) * 1.5;
      P.inner.rotation.z = lt < 2.0 ? 0 : (lt - 2.0) * 8;
      P.inner.visible = lt >= 2.0;
      if (lt >= 2.0) w.emit('sparkles', { life: 1.0, origin: [0, 1.6, 1.4], spread: [1.2, 0.4, 0.4], vel: [0, 1.2, 0], gravity: 1, size: 1, since: t - lt + 2.0 });
      const W = w.cast.W.put(-2.4, 0, 1.6, PI - 0.5);
      W.mood('surprised');
      const D = w.cast.D.put(2.4, 0, 1.6, -0.5);
      D.mood(lt < 2 ? 'neutral' : 'surprised');
      const G = w.cast.G.put(0, 0, 0.4, 0);
      G.mood('neutral');
      if (lt >= 2.0) {
        G.hop(t, 4, 0.12);
        D.hop(t, 4, 0.12);
      }
      const Q = w.cast.Q.put(-4.4, 0, 0.2, 0.4);
      Q.mood('neutral');
    },
  },
  // ───────── L07 泪流在心里（通透） ─────────
  {
    id: 'L07',
    t0: 45.34,
    st: [
      { k: 'tag', html: '泪流在心里 · 内部循环', a: 0.1, b: 2.6, xy: [50, 12] },
      { k: 'stamp', html: '通透认证 ✓', a: 1.2, b: 2.6, xy: [76, 38], rot: 7 },
    ],
    run(w, lt, dur) {
      w.setName('room');
      w.light('cozy');
      w.sky('#c6d1e6', '#e9eef7');
      w.cm(lt / dur, [0, 1.3, 5.6], [0, 0.95, 0], [0, 0.95, 3.3], [0, 0.8, 0]);
      const W = w.cast.W.put(0, 0, 1.0, 0);
      W.mood('joy');
      W.ghost(0.35);
      w.on(w.belly);
      const lv = 0.25 + smooth(lt / dur) * 0.75;
      w.water.scale.set(0.2, 0.22 * lv, 0.14);
      w.water.position.y = -0.22 + 0.22 * lv;
      w.emit('bubbles', { life: 1.4, origin: [0, 1.3, 1.1], spread: [0.5, 0.1, 0.2], vel: [0, 0.4, 0], size: 0.7, density: 0.7 });
      w.emit('hearts', { life: 1.8, origin: [0, 0.9, 1.5], spread: [1.6, 0.1, 0.1], vel: [0, 0.3, 0], size: 0.35, density: 0.25 });
    },
  },
  // ───────── L08 学会放弃 ─────────
  {
    id: 'L08',
    t0: 48.3,
    st: [
      { k: 'tag', html: '已放弃 ✓', a: 0.8, b: 1.4, xy: [50, 20] },
      { k: 'stamp', html: '放弃失败', a: 1.5, b: 2.3, xy: [50, 26], rot: -6 },
    ],
    run(w, lt, dur, t) {
      w.setName('street');
      w.light('rain');
      w.sky('#b4c3de', '#dde6f3');
      w.cloudsOn(0.7, 0, 8.5, -5);
      w.fishRain({ density: 0.5, x0: -6, x1: 6, z0: -2, z1: 4, top: 8, period: 2.6, size: 0.6 });
      w.cm(lt / dur, [-0.4, 1.6, 6.4], [0, 1.1, 0.6], [0.6, 1.6, 6.0], [0, 1.1, 0.6]);
      const W = w.cast.W;
      if (lt < 0.7) {
        whaleBowl(w, t, 0, 1.2, 0, 3);
        W.mood('sad');
      } else if (lt < 1.2) {
        // 松手 → 往左酷酷走开
        const k = (lt - 0.7) / 0.5;
        W.put(-k * 1.4, 0, 1.2, -PI / 2 + 0.9 * (1 - k));
        W.walk(t, 9);
        w.free(w.bowls[0].g, 0, 0.08 + (1 - smooth(k * 2)) * 0.5, 1.7, 0);
        w.bowls[0].setFill(3);
      } else {
        const k = smooth((lt - 1.2) / 0.5);
        const x = lerp(-1.4, 0.2, k);
        W.put(x, 0, 1.2, lerp(PI / 2, 0, k));
        W.walk(t, 18);
        if (k < 1) w.free(w.bowls[0].g, 0, 0.08, 1.7, 0);
        else {
          whaleBowl(w, t, 0.2, 1.2, 0, 3);
          W.mood('joy');
        }
        w.bowls[0].setFill(3);
      }
      const M = w.cast.M.put(3, 0, 0.6, -0.6);
      M.mood('neutral');
    },
  },
  // ───────── L09 听雨的声音 ─────────
  {
    id: 'L09',
    t0: 51.26,
    st: [
      { k: 'tag', html: 'Kimi · 录音中 ●', a: 0.1, b: 2.5, on: 'K' },
      { k: 'big', html: '咚', a: 0.5, b: 1.3, at: [-0.6, 0.6, 2.4], s: 0.9 },
      { k: 'big', html: '啪', a: 1.2, b: 2.0, at: [0.6, 0.6, 2.2], s: 0.9, rot: 8 },
      { k: 'big', html: '噗通', a: 1.8, b: 2.5, at: [0.0, 0.6, 2.6], s: 1.1, rot: -6 },
    ],
    run(w, lt, dur) {
      w.setName('room');
      w.light('cozy');
      w.sky('#b6c3db', '#e0e7f2');
      w.cm(lt / dur, [2.2, 1.7, 7], [0.4, 0.9, 1.2], [1.0, 1.4, 5.0], [0.2, 0.8, 1.4]);
      const K = w.cast.K.put(-1.6, 0, 1.3, 0.5);
      K.act('think', lt);
      const Z = w.cast.Z.put(2.0, 0.1, 1.2, -0.6);
      w.cushions[1].position.set(2.0, 0.09, 1.2);
      w.on(w.cushions[1]);
      w.rest(Z, 0.1);
      // 三条鱼依次落地：咚 · 啪 · 噗通
      const times = [0.45, 1.2, 1.85];
      const xs = [-0.6, 0.6, 0];
      const zs = [2.4, 2.2, 2.6];
      times.forEach((T, i) => {
        const f = w.on(w.flop[i]);
        const k = (lt - (T - 0.5)) / 0.5;
        if (lt < T - 0.5) {
          f.visible = false;
          return;
        }
        const y = lt < T ? lerp(6, 0.16, Math.pow(clamp01(k), 1.7)) : 0.16 + Math.abs(sn((lt - T) * 14)) * 0.18 * Math.exp(-(lt - T) * 4);
        f.position.set(xs[i], y, zs[i]);
        f.rotation.set(0, i * 1.3, lt < T ? 0.6 + k * 2 : 0.2);
        f.scale.setScalar(0.55);
      });
      w.emit('bubbles', { life: 1.2, origin: [0, 0.2, 2.4], spread: [1.6, 0, 0.5], vel: [0, 0.6, 0], size: 0.4, density: 0.5 });
    },
  },
  // ───────── L10 呼吸像雨滴渗入 ─────────
  {
    id: 'L10',
    t0: 53.85,
    st: [
      { k: 'bubble', html: '稳稳接住你。', a: 0.6, b: 2.9, on: 'G' },
      { k: 'bubble', html: '快抱我，再给小鱼干！', a: 3.0, b: 5.5, on: 'W' },
      { k: 'ui', html: (lt) => `渗透率 <b>${Math.min(100, Math.round((lt / 5.2) * 100))}%</b>`, a: 0.4, b: 5.5, xy: [82, 12] },
    ],
    run(w, lt, dur) {
      w.setName('meadow');
      w.light('rain');
      w.sky('#c5d3ea', '#e7eef8');
      w.orbit(lt / dur, [0, 1.3, 1.2], 5.4, 1.8, -0.5, 0.55);
      w.cloudsOn(0.2, 0, 9.5, -8);
      w.fishRain({ x0: 0.4, x1: 1.4, z0: 0.7, z1: 1.7, top: 3.2, period: 3.2, size: 0.3, aim: 0.9, density: 0.3 });
      const G = w.cast.G.put(-1.5, 0, 1.2, 0.9);
      G.mood('joy');
      const W = w.cast.W.put(0.9, 0, 1.2, -0.8);
      W.mood('joy');
      w.holdAt(W, w.bowls[0].g, [0.02, 0.4, 0.52], 0.9);
      w.bowls[0].setFill(4);
      w.catchAt(w.bowls[0].g, [0, 0.1, 0], 0.35);
      w.emit('steam', { life: 1.8, origin: [-0.95, 1.65, 1.5], spread: [0.1, 0.05, 0.1], vel: [0.55, -0.05, 0], size: 1.0, swirl: 0.12 });
      w.emit('hearts', { life: 2.4, origin: [-0.1, 1.9, 1.3], spread: [1.0, 0.2, 0.2], vel: [0, 0.6, 0], size: 0.7, density: 0.7 });
      // 头顶的小云
      const c = w.clouds[0];
      c.g.visible = true;
      c.tone(0.1);
      c.g.position.set(0.9, 3.4, 1.2);
      c.g.scale.setScalar(0.35);
    },
  },
  // ───────── L11 真希望雨能下不停 ─────────
  {
    id: 'L11',
    t0: 59.41,
    st: [
      { k: 'big', html: '下不停！', a: 0.1, b: 1.6, xy: [50, 20] },
      { k: 'bubble', html: '已记录：这条鱼想续碗', a: 1.2, b: 3.6, on: 'K' },
      { k: 'toast', html: '再来一碗 <b>（不许停）</b>', a: 1.7, b: 3.6, xy: [50, 18] },
    ],
    run(w, lt, dur, t) {
      w.setName('street');
      w.light('rain');
      w.sky('#9fb1cf', '#d3ddee');
      w.cloudsOn(1, 0, 8.6, -4);
      w.fishRain({ density: 1, x0: -5, x1: 5, z0: -1, z1: 6.5, top: 9, period: 1.5, size: 0.75, aim: 0.5 });
      w.cm(lt / dur, [0, 0.45, 6.2], [0, 2.4, 0], [0, 0.7, 5.0], [0, 2.1, 0]);
      w.shake = 0.35;
      const W = w.cast.W.put(0, 0, 1.4, 0);
      w.holdAt(W, w.bowls[0].g, [0.58, 1.08, 0.38], 1.05);
      W.mood('joy');
      W.hop(t, 2.7, 0.14);
      w.bowls[0].setFill(7);
      w.catchAt(w.bowls[0].g, [0, 0.12, 0], 0.4);
      const K = w.cast.K.put(2.6, 0, 1.4, -0.4);
      K.mood('joy');
      w.holdAt(K, w.phones[0], [-0.28, 0.82, 0.18], 1.6);
      K.hop(t, 2, 0.05);
      const Q = w.cast.Q.put(-2.7, 0, 1.1, 0.4);
      Q.mood('joy');
      Q.hop(t, 2.7, 0.1);
    },
  },
];
