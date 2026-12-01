import * as THREE from "three";
import type { Ctx } from "./engine";
import type { HorseRig, Puff, PointsRig } from "./world";
import { HERO_NAME } from "./world";
import {
  BEAT,
  LEAD,
  PHASE,
  backOut,
  barAt,
  beatAt,
  bounceOut,
  charTimes,
  clamp01,
  easeIn,
  easeInOut,
  easeOut,
  lerp,
  lyricByIndex,
  noise1,
  pulse,
  seg,
  smooth,
  wrongWordTimes,
} from "./timeline";

type Fn = (c: Ctx, u: number, lt: number, t: number) => void;

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const LY = (i: number) => lyricByIndex(i);
const HERO_CT = (i: number) => charTimes(LY(i));
/** 相对参考时刻的第几拍 */
const BI = (t: number, ref: number) => Math.max(0, Math.floor((t - ref + 0.04) / BEAT));
/** 最近一拍的时刻 */
const lastBeat = (t: number) => PHASE + Math.floor((t - PHASE) / BEAT + 0.001) * BEAT;

/** 每拍一次推镜（FOV 收缩） */
function kickBeats(c: Ctx, t: number, amp = 2) {
  c.kick(amp * Math.exp(-Math.max(0, t - lastBeat(t)) / 0.1));
}
/** 以目标点为中心布置机位（yaw 0 = 相机在 +z 方向） */
function frameOn(c: Ctx, tx: number, ty: number, tz: number, dist: number, yawDeg: number, dy: number, fov: number) {
  const a = (yawDeg * Math.PI) / 180;
  c.cam(tx + Math.sin(a) * dist, ty + dy, tz + Math.cos(a) * dist, tx, ty, tz);
  c.fov(fov);
}

function puffAt(p: Puff, x: number, y: number, z: number, k: number, size = 1) {
  if (k <= 0 || k >= 1) {
    p.group.visible = false;
    return;
  }
  p.group.visible = true;
  p.group.position.set(x, y + k * 0.8 * size, z);
  p.group.scale.setScalar((0.25 + k * 1.3) * size);
  p.material.opacity = (1 - k) * 0.9;
}

interface HorseOpts {
  gallop?: number;
  phase?: number;
  rear?: number;
  lean?: number;
  scale?: number;
  yaw?: number;
  partsK?: number[];
}
/** 摆马，返回鞍座顶面中心的世界坐标 */
function horseAt(h: HorseRig, x: number, y: number, z: number, o: HorseOpts = {}) {
  const g = h.group;
  g.visible = true;
  const sc = o.scale ?? 1;
  g.scale.setScalar(sc);
  const rear = o.rear ?? 0;
  g.position.set(x, y + rear * 0.9 * sc + (o.gallop ? Math.abs(Math.sin((o.phase ?? 0) * 0.5)) * 0.12 * o.gallop : 0), z);
  g.rotation.set(0, o.yaw ?? 0, rear * 0.6 + (o.lean ?? 0));
  const ph = o.phase ?? 0;
  const amp = 0.75 * (o.gallop ?? 0);
  h.legs[0].rotation.z = Math.sin(ph) * amp - rear * 1.2;
  h.legs[1].rotation.z = Math.sin(ph + 0.4) * amp - rear * 1.0;
  h.legs[2].rotation.z = Math.sin(ph + Math.PI) * amp;
  h.legs[3].rotation.z = Math.sin(ph + Math.PI + 0.4) * amp;
  h.parts.head.rotation.z = Math.sin(ph * 0.5) * 0.08 * (o.gallop ?? 0);
  const order: THREE.Object3D[][] = [
    [h.legs[0], h.legs[1]],
    [h.legs[2], h.legs[3]],
    [h.parts.body],
    [h.parts.neck],
    [h.parts.head, h.parts.ear1, h.parts.ear2, h.parts.eye1, h.parts.eye2],
    [h.parts.mane],
    [h.parts.tail],
    [h.parts.saddle],
  ];
  order.forEach((list, i) => {
    const k = o.partsK ? clamp01(o.partsK[i] ?? 1) : 1;
    for (const p of list) {
      p.visible = k > 0;
      p.scale.setScalar(Math.max(0.001, o.partsK ? backOut(k) : 1));
    }
  });
  g.updateMatrixWorld(true);
  return g.localToWorld(V(-0.22, 2.02, 0));
}
/** 骑手：脚放在鞍面下 0.42，靠近相机的马身/马鞍会自然挡住双腿（像真的坐在马上） */
function ride(c: Ctx, saddle: THREE.Vector3, o: { anim?: string; key?: string; fps?: number; rot?: number; scale?: number } = {}) {
  const s = o.scale ?? 1;
  return c.put("whale", saddle.x, saddle.y - 0.42 * s, saddle.z, { anim: o.anim ?? "idle", key: o.key, fps: o.fps ?? 7, h: 1.55 * s, blob: false, pull: 0.1, rot: o.rot });
}

function slashAt(c: Ctx, idx: number, x: number, y: number, z: number, k: number, tiltZ = -0.4, scale = 1.2) {
  if (k <= 0 || k >= 1) return;
  const sl = c.world.props.slashes[idx % c.world.props.slashes.length];
  sl.visible = true;
  sl.position.set(x, y, z);
  sl.rotation.set(0.35, k * 1.8, tiltZ + k * 2.2);
  sl.scale.setScalar(scale * (0.65 + 0.55 * Math.sin(k * Math.PI)));
}

function fallPoints(r: PointsRig, t: number, box: [number, number, number], speedY: number, windX = 0, offset: [number, number, number] = [0, 0, 0]) {
  const n = r.pos.count;
  for (let i = 0; i < n; i++) {
    const y = (((r.base[i * 3 + 1] - t * speedY) % box[1]) + box[1]) % box[1];
    const x = ((((r.base[i * 3] + windX * t + box[0] / 2) % box[0]) + box[0]) % box[0]) - box[0] / 2;
    r.pos.setXYZ(i, x + offset[0], y + offset[1], r.base[i * 3 + 2] + offset[2]);
  }
  r.pos.needsUpdate = true;
}
function driftPoints(r: PointsRig, t: number, amp = 0.4) {
  const n = r.pos.count;
  for (let i = 0; i < n; i++) {
    r.pos.setXYZ(i, r.base[i * 3] + Math.sin(t * 0.7 + i) * amp, r.base[i * 3 + 1] + Math.sin(t * 1.1 + i * 1.7) * amp, r.base[i * 3 + 2] + Math.cos(t * 0.5 + i * 0.3) * amp);
  }
  r.pos.needsUpdate = true;
}

function castleBase(c: Ctx, t: number) {
  const cs = c.world.castle;
  cs.group.scale.setScalar(1);
  cs.group.position.y = 0;
  cs.groundDisc.scale.setScalar(1);
  cs.windmillBlades.rotation.z = t * 1.35;
  cs.towers.forEach((tw) => {
    tw.visible = true;
    tw.position.y = 0;
  });
  cs.flags.forEach((f, i) => (f.rotation.y = Math.sin(t * 6 + i) * 0.25));
}
function fires(c: Ctx, t: number, n: number, smoke = true) {
  const cs = c.world.castle;
  cs.fires.forEach((f, i) => {
    if (i >= n) return;
    f.visible = true;
    f.scale.set(1 + 0.15 * Math.sin(t * 23 + i * 2), 1 + 0.3 * Math.abs(Math.sin(t * 17 + i)), 1);
  });
  if (smoke) cs.smoke.forEach((s, i) => puffAt(s, cs.fires[i].position.x, cs.fires[i].position.y + 1.2, cs.fires[i].position.z, (((t * 0.5 + i * 0.37) % 1) + 1) % 1, 1.6));
}
function balcony(c: Ctx, t: number, petals = true) {
  const cs = c.world.castle;
  cs.teaTable.visible = true;
  if (petals) {
    cs.petals.points.visible = true;
    fallPoints(cs.petals, t, [24, 14, 20], 1.3, 0.6, [0, 2, 6]);
  }
}

// 王座厅字砖几何
const tileRow = (i: number) => V(-7.2 + i * 1.2, 1.45, 2.4);
const tileCar = (i: number, t: number) => {
  const a = (i / 13) * Math.PI * 2 + t * 0.9;
  return { p: V(Math.sin(a) * 3.0, 1.95 + 0.35 * Math.sin(2 * a), -1 + Math.cos(a) * 3.0), a };
};
const tileStack = (i: number) => V(4.9, 0.5 + i * 1.0, -10.4);
const tabletPos = (i: number) => {
  const zs = [4.6, 2.0, -0.6, -3.2];
  if (i < 4) return { p: V(-5.5, 1.16, zs[i]), ry: 0.5 };
  if (i < 8) return { p: V(5.5, 1.16, zs[i - 4]), ry: -0.5 };
  return { p: V(-4.8 + (i - 8) * 2.4, 1.16, -6.9), ry: 0 };
};
function setTileGlow(c: Ctx, i: number, color: number, k: number) {
  const mats = c.world.throne.tileMats;
  for (let j = i * 6; j < i * 6 + 6; j++) {
    mats[j].emissive.setHex(color);
    mats[j].emissiveIntensity = k * 0.36;
  }
}
function setScaleGlow(c: Ctx, i: number, color: number, k: number) {
  const mats = c.world.cave.scaleMats;
  for (let j = i * 6; j < i * 6 + 6; j++) {
    mats[j].emissive.setHex(color);
    mats[j].emissiveIntensity = k * 0.34;
  }
}
const scaleArc = (i: number) => {
  const a = Math.PI * 1.05 - i * ((Math.PI * 1.1) / 12);
  return V(-1 + Math.cos(a) * 8.5, 2.2 + 0.8 * Math.sin(i * 0.9), -10.5 + Math.sin(a) * 5.5);
};
const scaleRing = (i: number, t: number) => {
  const a = (i / 13) * Math.PI * 2 + t * 0.8;
  return V(Math.cos(a) * 7, 9 + Math.sin(i * 1.3) * 1.2, -4 + Math.sin(a) * 7);
};

function throneCourt(c: Ctx, t: number, mood: "happy" | "petri" | "chant" | "wave") {
  const q = mood === "happy" || mood === "chant" ? "hop" : mood === "petri" ? "petri" : "nod";
  c.put("claude", 0, 1.12, -9.3, { anim: q, fps: mood === "petri" ? 3 : 9, pull: 0.4 });
  c.put("kimi", -5.2, 0.02, -6.6, { anim: mood === "petri" ? "shake" : mood === "wave" ? "think" : "hop", fps: 9 });
  c.put("zai", 5.4, 0.02, -6.6, { anim: mood === "chant" || mood === "happy" ? "hop" : "alert", fps: 8 });
  if (mood === "happy" || mood === "chant") {
    const cf = c.world.throne.confetti;
    cf.points.visible = true;
    fallPoints(cf, t, [20, 12, 24], 2.2, 0.4);
  }
}
function caveBase(c: Ctx, t: number, bossKey?: string, boss = true) {
  const cv = c.world.cave;
  driftPoints(cv.emberPts, t, 0.6);
  cv.goldLight.intensity = boss ? 26 + Math.sin(t * 9) * 4 : 0;
  c.put("doubao", 5.4, 2.58, -7.2, { key: `doubao_cage_${Math.floor(t * 2) % 2}`, h: 1.5, pull: 0.25, blob: false });
  if (boss) {
    cv.eyes.forEach((e) => (e.visible = false));
    c.put("gpt", -1, 3.22, -10.8, { key: bossKey ?? (t % 1.6 < 0.14 ? "gpt_boss_blink" : "gpt_boss_idle"), h: 6.2, pull: 0.5, blob: false });
  }
}

const CHARRED: [number, number, number] = [0.24, 0.24, 0.27];

// ─────────────────────────────────────────────────────────────────────────────
export const SHOT_FX: Record<string, Fn> = {
  // ══ 序章：9 个小节、每小节 4 拍、镜内按拍切 ══════════════════════════════════
  O1(c, _u, _lt, t) {
    c.pal("lamp");
    const tb = c.world.toybox;
    tb.walls.visible = false;
    tb.lid.visible = false;
    tb.deskBook.visible = true;
    tb.deskProps.visible = true;
    const bi = Math.min(3, BI(t, PHASE));
    const openK = easeInOut(seg(t, 1.0, 1.5));
    tb.bookCoverPivot.rotation.z = openK * 2.45;
    const portalK = easeOut(seg(t, 1.1, 1.7));
    tb.bookPortal.scale.setScalar(Math.max(0.001, portalK));
    tb.bookRings.forEach((r, i) => {
      r.visible = portalK > 0.02;
      r.scale.setScalar(Math.max(0.001, portalK * (1 + 0.06 * Math.sin(t * 10 + i))));
      r.rotation.z = t * (1.6 + i * 0.8) * (i % 2 ? -1 : 1);
    });
    if (openK > 0.02) c.point(2.2, -1.4, -1.5, 0xffc24a, 30 * openK, 16);
    tb.coinsPile.position.y = Math.exp(-Math.max(0, t - lastBeat(t)) / 0.12) * 0.35;
    let wx: number;
    let wy: number;
    let wz: number;
    let vis = true;
    let hh = 1.5;
    let anim = "walk";
    if (t < 1.04) {
      const k = easeOut(seg(t, 0.05, 1.04));
      wx = lerp(-10.8, -4.6, k);
      wy = -4.0;
      wz = 4.6;
    } else {
      const k = seg(t, 1.04, 1.62);
      wx = lerp(-4.6, 2.2, k);
      wz = lerp(4.6, -1.5, k);
      wy = lerp(-4.0, -2.9, k) + Math.sin(k * Math.PI) * 3.0;
      anim = "hop";
      hh = 1.5 * (1 - 0.55 * easeIn(k));
      vis = k < 0.96;
      if (vis) c.fxAt(`fx_sparkle_${Math.floor(t * 12) % 3}`, wx - 0.7, wy + 0.5, wz + 0.4, 0.55);
    }
    if (vis) c.put("whale", wx, wy, wz, { anim, fps: anim === "walk" ? 15 : 12, h: hh, blob: t < 1.04, move: [1, 0] });
    kickBeats(c, t, 1.8);
    if (bi === 0) {
      c.cam(2.5, 1.2, 4.6, 2.2, -2.7, -2.2);
      c.fov(34);
    } else if (bi === 1) {
      c.cam(wx + 0.5, -3.1, wz + 4.3, wx + 1.2, -3.3, wz);
      c.fov(40);
    } else if (bi === 2) {
      c.cam(6.5, -3.4, 9.6, wx, wy + 0.8, wz);
      c.fov(46);
    } else {
      c.cam(2.4, 4.6, 4.2, 2.2, -2.9, -1.5);
      c.fov(44);
    }
    c.flash(0.45 * pulse(t, 1.62, 0.14));
  },

  O2(c, u, lt, t) {
    const w = c.world;
    c.pal("day");
    w.toybox.lid.rotation.x = -1.98 * easeOut(seg(lt, 0, 0.45));
    w.castle.group.position.y = lerp(-5, 0, easeOut(seg(lt, 0, 0.8)));
    w.castle.group.scale.setScalar(lerp(0.55, 1, easeOut(seg(lt, 0, 0.95))));
    w.castle.windmillBlades.rotation.z = t * 1.6;
    w.castle.flags.forEach((f, i) => (f.rotation.y = Math.sin(t * 7 + i) * 0.28));
    w.castle.towers.forEach((tw, i) => {
      const tt = barAt(1) + i * (BEAT / 2);
      tw.visible = t >= tt;
      tw.position.y = (1 - bounceOut(seg(t, tt, tt + 0.32))) * 6;
    });
    kickBeats(c, t, 2.2);
    c.flash(0.35 * pulse(lt, 0, 0.16));
    c.card("达拉崩吧", "斑得贝迪卜多比鲁翁 · 软3D 童话剧场", seg(lt, 0.45, 0.62) * (1 - seg(lt, 1.85, 2.0)), "title");
    const a = lerp(-0.75, 0.38, smooth(u));
    const r = lerp(40, 27, smooth(u));
    c.cam(Math.sin(a) * r, lerp(22, 10.5, smooth(u)), Math.cos(a) * r, 0, 6, 3);
    c.fov(42);
  },

  O3(c, _u, _lt, t) {
    c.pal("studio");
    const st = c.world.studio;
    const t0 = barAt(2);
    const i = Math.min(3, BI(t, t0));
    const lu = clamp01((t - (t0 + i * BEAT)) / BEAT);
    const theme: [number, number, number, string, string, string][] = [
      [0x1f4fc4, 0x9fd0ff, 0x3a6fe0, "鲸鱼娘", "勇者 · HERO", "#9fd4ff"],
      [0xc23a73, 0xffc4dc, 0xe0709c, "豆包", "公主 · PRINCESS", "#ffb8da"],
      [0xd0661f, 0xffdcae, 0xf09a4a, "Claude 大小姐", "女王 · QUEEN", "#ffc8a0"],
      [0x5a3db8, 0xd8ccff, 0x8a6ee0, "Kimi · Gemini · 智谱 · 千问", "伙伴们 · PARTY", "#d8ccff"],
    ];
    const th = theme[i];
    c.sky(th[0], th[1]);
    st.floorMat.color.setHex(th[2]);
    st.shapes.forEach((m, k) => {
      m.rotation.set(t * (0.8 + k * 0.1), t * (1.1 + k * 0.07), 0);
      m.position.y = (m.userData.baseY as number) + Math.sin(t * 2 + k) * 0.15;
    });
    kickBeats(c, t, 3.2);
    if (i === 0) {
      c.put("whale", 0, 0.02, 0, { key: "whale_big_wave", h: 1.8 });
      c.sword("whale", -1, 0.3, 0.6);
    } else if (i === 1) c.put("doubao", 0, 0.02, 0, { anim: "hop", fps: 14, h: 1.75 });
    else if (i === 2) c.put("claude", 0, 0.02, 0, { anim: "hop", fps: 14, h: 1.75 });
    else {
      c.put("kimi", -2.1, 0.02, 0, { anim: "hop", fps: 13 });
      c.put("gemini", -0.7, 0.02, 0.15, { anim: "hop", fps: 13 });
      c.put("zai", 0.7, 0.02, 0.15, { anim: "hop", fps: 13 });
      c.put("qwen", 2.1, 0.02, 0, { anim: "hop", fps: 13 });
    }
    c.chip(th[3], th[4], th[5], 1);
    const dist = i === 3 ? lerp(6.4, 5.8, lu) : lerp(3.7, 3.1, lu);
    frameOn(c, 0, 1.0, 0, dist, i % 2 ? 10 : -10, 0.2, 36);
  },

  O4(c, _u, _lt, t) {
    castleBase(c, t);
    c.pal("dayWarm");
    const cs = c.world.castle;
    const t0 = barAt(3);
    const i = Math.min(3, BI(t, t0));
    cs.stalls.forEach((s, k) => {
      s.visible = true;
      s.scale.setScalar(Math.max(0.001, backOut(seg(t, t0 + k * 0.1, t0 + k * 0.1 + 0.3))));
    });
    cs.rationTable.visible = true;
    const bt = lastBeat(t);
    cs.tarts.forEach((tt, k) => {
      tt.visible = true;
      tt.position.y = 1.12 + Math.exp(-Math.max(0, t - bt - k * 0.06) / 0.12) * 0.3;
    });
    c.put("qwen", -8.2, 0.02, 19.4, { anim: "sway", fps: 9 });
    c.put("zai", 8.2, 0.02, 19.4, { anim: i === 2 ? "hop" : "alert", fps: 10 });
    kickBeats(c, t, 2.2);
    if (i === 0) {
      const wx = lerp(-6, -3.5, seg(t, t0, t0 + BEAT));
      c.put("whale", wx, 0.02, 23.0, { anim: "walk", fps: 14, move: [1, 0] });
      c.put("gemini", wx - 1.6, 0.02, 22.6, { anim: "walk", fps: 14, move: [1, 0] });
      c.cam(0, 2.9, 31.5, 0, 1.6, 19.5);
      c.fov(42);
    } else if (i === 1) {
      frameOn(c, -8.2, 1.05, 19.0, 3.6, 10, 0.25, 38);
    } else if (i === 2) {
      c.fxAt(`fx_sparkle_${Math.floor(t * 14) % 3}`, 7.6, 1.5, 18.8, 0.6);
      c.fxAt(`fx_sparkle_${(Math.floor(t * 14) + 1) % 3}`, 8.7, 1.2, 18.8, 0.5);
      c.point(8.2, 1.6, 18.6, 0xffa14a, 24, 7);
      frameOn(c, 8.2, 1.05, 19.0, 3.6, -10, 0.25, 38);
    } else {
      c.put("whale", 0.7, 0.02, 23.0, { anim: "eat", fps: 10, h: 1.6 });
      c.put("gemini", -0.8, 0.02, 22.8, { anim: "hop", fps: 12 });
      c.fxAt(`fx_steam_${Math.floor(t * 8) % 3}`, 1.0, 1.9, 23.1, 0.55);
      c.banner("王城集市 · 干饭中！", 1, "#ffd978", 0.15, 0.8);
      frameOn(c, 0, 0.95, 23.0, 3.9, 0, 0.35, 38);
    }
  },

  O5(c, _u, _lt, t) {
    castleBase(c, t);
    c.pal("day");
    const cs = c.world.castle;
    const t0 = barAt(4);
    const i = Math.min(3, BI(t, t0));
    cs.dummy.visible = true;
    c.put("claude", -8.5, 3.02, 14.0, { anim: "hop", fps: 10 });
    c.put("kimi", -6.2, 3.02, 14.0, { anim: "hop", fps: 10 });
    const hitT = t0 + i * BEAT + 0.08;
    const hk = seg(t, hitT - 0.06, hitT + 0.24);
    const slashing = hk > 0 && hk < 1;
    c.put("whale", 0.8, 0.02, 21.5, { anim: slashing ? "point" : "idle", fps: 12 });
    c.sword("whale", 1, lerp(0.85, -0.9, easeOut(hk)), 0.66);
    slashAt(c, i, 2.9, 1.2, 21.7, hk, i % 2 ? 0.6 : -0.7, 1.35);
    const popBeat = [0, 1, 3];
    cs.arenaSlimes.forEach((sl, k) => {
      const tk = t0 + popBeat[k] * BEAT + 0.08;
      const sq = seg(t, tk, tk + 0.16);
      sl.visible = sq < 1;
      sl.position.y = t < tk ? Math.abs(Math.sin(t * 9 + k)) * 0.4 : 0;
      sl.scale.set(1 + sq * 1.2, Math.max(0.01, 1 - sq), 1 + sq * 1.2);
      if (t >= tk) puffAt(c.world.props.puffs[k], sl.position.x, 0.4, sl.position.z, seg(t, tk, tk + 0.5), 0.8);
    });
    c.shake(0.1 * pulse(t, hitT, 0.14));
    c.flash(0.12 * pulse(t, hitT, 0.08));
    kickBeats(c, t, 2.4);
    if (i < 3) c.counter(`COMBO ×${i + 1}`, 0.7, 0.3, 1 - seg(t, hitT + 0.3, hitT + 0.45), "#ffd978");
    else c.counter("CRIT 999!!", 0.62, 0.3, seg(t, hitT, hitT + 0.08), "#ff9a9a");
    if (i === 0) frameOn(c, 2.4, 1.0, 21.6, 4.4, -38, 0.35, 40);
    else if (i === 1) frameOn(c, 2.4, 1.0, 21.6, 4.1, 40, 0.2, 40);
    else if (i === 2) frameOn(c, 2.0, 1.1, 21.6, 3.7, 4, -0.5, 42);
    else {
      frameOn(c, 1.6, 1.6, 20.6, 7.4, 10, 1.3, 42);
      c.shake(0.18 * pulse(t, hitT, 0.25));
    }
  },

  O6(c, u, _lt, t) {
    c.pal("map");
    const m = c.world.map;
    const t0 = barAt(5);
    const prog = seg(t, t0 + 0.05, t0 + 1.9);
    m.dots.forEach((d, j) => (d.visible = j / (m.dots.length - 1) <= prog));
    m.stamp.visible = true;
    m.stamp.scale.setScalar(lerp(2.6, 1, easeIn(seg(t, t0, t0 + 0.2))));
    m.pins.forEach((pin, k) => {
      const tp = t0 + k * BEAT + 0.05;
      if (t < tp - 0.2) return;
      pin.visible = true;
      pin.position.y = (1 - easeIn(seg(t, tp - 0.2, tp))) * 6;
      c.shake(0.08 * pulse(t, tp, 0.15));
    });
    c.put("whale", -15.0, 0.12, 10.2, { anim: "point", fps: 8, h: 1.6 });
    c.put("gemini", -13.2, 0.12, 10.6, { anim: "choose", fps: 10, h: 1.55 });
    kickBeats(c, t, 2.0);
    c.banner("▶ START QUEST · 远征路线开启！", seg(t, t0 + 0.08, t0 + 0.22) * (1 - seg(t, t0 + 1.82, t0 + 2.0)), "#ffd978", 0.13, 0.8);
    c.camLerp([-19.5, 3.6, 17.5, -11, 1.4, 4], [-14.5, 6.2, 18.8, -4, 0.6, 0], smooth(u));
    c.fov(46);
  },

  O7(c, _u, _lt, t) {
    const t0 = barAt(6);
    const i = Math.min(3, BI(t, t0));
    const reveal = i >= 2;
    c.pal("cave", "caveBoss", reveal ? 1 : 0.15);
    const cv = c.world.cave;
    cv.cageObj.visible = false;
    driftPoints(cv.emberPts, t, 0.7);
    cv.goldLight.intensity = reveal ? 28 : 6 + 14 * pulse(t, t0 + BEAT, 0.3);
    const eyeOpen = easeOut(seg(t, t0 + 0.04, t0 + 0.24));
    cv.eyes.forEach((e) => {
      e.visible = !reveal;
      e.scale.set(1.2, Math.max(0.001, 0.42 * eyeOpen), 1);
    });
    if (i === 1) {
      c.world.props.bats.forEach((b, k) => {
        b.group.visible = true;
        const bk = seg(t, t0 + BEAT + k * 0.06, t0 + 2 * BEAT);
        b.group.position.set(-1 + (k - 1.5) * 1.6 * bk, lerp(6, 3.2, bk) + Math.sin(t * 12 + k) * 0.2, lerp(-9.5, -2.0, bk));
        b.wl.rotation.z = Math.sin(t * 28 + k) * 0.7;
        b.wr.rotation.z = -b.wl.rotation.z;
      });
    }
    if (reveal) {
      c.put("gpt", -1, 3.22, -10.8, { key: i === 3 ? "gpt_boss_rage" : "gpt_boss_idle", h: 6.2, pull: 0.5, blob: false });
      c.banner("⚠ WARNING · LV.99 恶龙苏醒!!", 1, "#ff9a9a", 0.13, 0.85);
      c.shake(0.22 * pulse(t, t0 + 3 * BEAT, 0.3));
    }
    kickBeats(c, t, 2.4);
    c.vignette(0.5);
    if (i === 0) {
      c.cam(-1, 7.9, -4.6, -1, 8.0, -10.4);
      c.fov(32);
    } else if (i === 1) {
      c.cam(3.0, 2.6, -1.0, -1, 4.0, -10.8);
      c.fov(48);
    } else {
      c.cam(0, 4.2, 3.0, -1, 6.1, -10.8);
      c.fov(44);
    }
  },

  O8(c, _u, _lt, t) {
    const t0 = barAt(7);
    const i = Math.min(3, BI(t, t0));
    kickBeats(c, t, 2.2);
    if (i < 2) {
      c.pal("caveBoss", "doom", 0.3);
      const cv = c.world.cave;
      cv.cageObj.visible = false;
      driftPoints(cv.emberPts, t, 1.0);
      cv.goldLight.intensity = 26;
      const fu = easeIn(seg(t, t0, t0 + 2 * BEAT));
      c.put("gpt", -0.6 + Math.sin(t * 5) * 0.5, lerp(4.0, 14, fu), lerp(-9.5, -4.5, fu), { key: `gpt_fly_${Math.floor(t * 9) % 2}`, h: 4.2, pull: 0.5, blob: false });
      c.flash(0.3 * pulse(t, t0 + 0.02, 0.1) + 0.24 * pulse(t, t0 + BEAT, 0.1));
      c.shake(0.16);
      c.speed(0.35);
      c.cam(0, 2.4, 6.0, -0.6, lerp(5.5, 11.5, fu), -6.5);
      c.fov(50);
    } else {
      c.world.sets.cave.visible = false;
      c.world.sets.castle.visible = true;
      castleBase(c, t);
      const k = seg(t, t0 + 2 * BEAT, t0 + 4 * BEAT);
      c.pal("day", "doom", 0.3 + 0.4 * k);
      c.put("gpt", lerp(-15, 15, k), 12.5 - Math.sin(k * Math.PI) * 1.5, 20, { key: `gpt_fly_${Math.floor(t * 9) % 2}`, h: 4.2, pull: 0.5, blob: false, move: [1, 0] });
      c.cam(2, 3.6, 34, 0, 9.6, 8);
      c.fov(46);
    }
  },

  O9(c, u, _lt, t) {
    castleBase(c, t);
    c.pal("dayWarm");
    balcony(c, t);
    c.put("claude", -1.05, 5.85, 5.9, { anim: "curtsy", fps: 7 });
    c.put("doubao", 0.2, 5.85, 6.05, { anim: "sway", fps: 8 });
    c.put("kimi", 1.45, 5.85, 5.9, { anim: "nod", fps: 7 });
    c.fxAt("fx_heart", 0.65, 7.6 + 0.1 * Math.sin(t * 5), 6.2, 0.45);
    kickBeats(c, t, 1.2);
    c.camLerp([0.7, 7.35, 13.4, 0.2, 6.75, 5.9], [0.35, 6.95, 10.1, 0.2, 6.68, 5.95], smooth(u));
    c.fov(36);
  },

  // ══ 第一幕 ════════════════════════════════════════════════════════════════
  S03(c, _u, _lt, t) {
    castleBase(c, t);
    c.pal("dayWarm");
    const L = LY(1);
    const bi = BI(t, L.t0);
    balcony(c, t);
    c.sepia(0.5 * (1 - Math.min(4, bi) / 4));
    c.put("claude", -1.05, 5.85, 5.9, { anim: "idle", fps: 6 });
    c.put("doubao", 0.2, 5.85, 6.05, { anim: "sway", fps: 8 });
    c.put("kimi", 1.45, 5.85, 5.9, { anim: "idle", fps: 6 });
    if (bi < 2) {
      c.camLerp([0.35, 6.95, 10.1, 0.2, 6.68, 5.95], [0.3, 7.2, 12.2, 0.2, 6.75, 5.9], seg(t, L.t0, L.t0 + 2 * BEAT));
      c.fov(36);
    } else {
      c.fxAt("fx_heart", 0.75, 7.75 + 0.1 * Math.sin(t * 4), 6.2, 0.45 * backOut(seg(t, L.t0 + 2 * BEAT, L.t0 + 2 * BEAT + 0.25)));
      c.cam(0.5, 6.85, 9.1, 0.2, 6.62, 6.05);
      c.fov(36);
    }
  },

  S04(c, _u, _lt, t) {
    castleBase(c, t);
    const L = LY(2);
    const bi = BI(t, L.t0);
    c.pal("day", "doom", seg(t, L.t0 - 0.06, L.t0 + 0.16));
    c.flash(0.38 * pulse(t, L.t0, 0.11) + 0.22 * pulse(t, L.t0 + 3 * BEAT, 0.1));
    c.shake(0.28 * pulse(t, L.t0, 0.35));
    kickBeats(c, t, 2.4);
    if (bi < 2) {
      const k = seg(t, L.t0, L.t0 + 2 * BEAT);
      c.put("gpt", lerp(-17, 11, k), lerp(17, 10.8, easeOut(k)), 15, { key: `gpt_fly_${Math.floor(t * 8) % 2}`, h: 4.8, pull: 0.5, blob: false, move: [1, 0] });
      c.cam(4.5, 1.9, 30.5, lerp(-3, 3, k), 9.5, 8);
      c.fov(48);
    } else {
      balcony(c, t, false);
      c.put("doubao", 0.2, 5.85, 6.05, { anim: "surprise", fps: 8 });
      c.put("claude", -1.05, 5.85, 5.9, { anim: "shake", fps: 9 });
      c.fxAt("fx_exclaim", 0.55, 7.55 + 0.08 * Math.sin(t * 12), 6.25, 0.6);
      c.tint("#12061f", 0.45 * Math.sin(seg(t, L.t0 + 2 * BEAT, L.t0 + 4 * BEAT) * Math.PI));
      c.cam(0.45, 6.9, 9.4, 0.0, 6.65, 6.0);
      c.fov(38);
    }
  },

  S05(c, u, _lt, t) {
    castleBase(c, t);
    const L = LY(3);
    c.pal("doom", "ember", seg(t, L.t0, L.t0 + 0.9));
    const cs = c.world.castle;
    cs.impactFires.forEach((f, k) => {
      const th = L.t0 + k * BEAT;
      const fb = cs.fireballs[k];
      const fk = seg(t, th - 0.42, th);
      if (t >= th - 0.42 && t < th) {
        fb.visible = true;
        fb.position.set(lerp(f.position.x * 0.4 - 5, f.position.x, fk), lerp(24, 0.8, easeIn(fk)), lerp(f.position.z - 12, f.position.z, fk));
        fb.scale.setScalar(1.1 + 0.2 * Math.sin(t * 30));
      }
      if (t >= th) {
        f.visible = true;
        f.scale.set(1 + 0.18 * Math.sin(t * 23 + k), 1 + 0.35 * Math.abs(Math.sin(t * 17 + k)), 1);
        if (k < 3) puffAt(cs.smoke[k], f.position.x, 1.6, f.position.z, ((t - th) * 0.7) % 1, 1.7);
        c.point(f.position.x, 1.8, f.position.z + 1, 0xff7a2f, 22, 10);
        c.shake(0.24 * pulse(t, th, 0.3));
        c.flash(0.12 * pulse(t, th, 0.1));
      }
    });
    const gx = lerp(3.2, -5.5, easeInOut(u));
    const zx = lerp(-3.2, 5.5, easeInOut(u));
    c.put("gemini", gx, 0.02, 24.4, { anim: "walk", fps: 14, move: [-1, 0] });
    c.put("zai", zx, 0.02, 23.4, { anim: "walk", fps: 14, move: [1, 0] });
    c.fxAt("fx_exclaim", gx + 0.2, 1.95, 24.5, 0.55);
    c.fxAt("fx_sweat", zx + 0.45, 1.75, 23.5, 0.45);
    c.put("gpt", Math.sin(t * 1.2) * 16, 15.5, 6 + Math.cos(t * 1.2) * 6, { key: `gpt_fly_${Math.floor(t * 8) % 2}`, h: 3.8, pull: 0.5, blob: false, move: [Math.cos(t * 1.2), -Math.sin(t * 1.2)] });
    kickBeats(c, t, 2.0);
    c.cam(0, 1.85, 29.6, 0, 2.6, 17);
    c.fov(50);
    c.handheld(0.07);
  },

  S06(c, _u, _lt, t) {
    castleBase(c, t);
    c.pal("ember");
    fires(c, t, 4);
    const L = LY(4);
    const cs = c.world.castle;
    const ct = charTimes(L);
    const tLift = L.t0 + 2 * BEAT;
    const tPoof = ct[8] - 0.02;
    const arrive = easeOut(seg(t, L.t0 - 0.08, L.t0 + 0.3));
    const lift = easeIn(seg(t, tLift, tPoof));
    const gone = t >= tPoof;
    const gx = lerp(-12, 0.2, arrive) + lift * 2.5;
    const gy = lerp(14, 9.4, arrive) + lift * 9;
    if (!gone) {
      c.put("gpt", gx, gy, 6.6, { key: `act_gpt_hover_${Math.floor(t * 8) % 8}`, h: 3.1, pull: 0.5, blob: false });
      const drop = easeIn(seg(t, L.t0 + 0.18, L.t0 + 0.42));
      const caged = t >= L.t0 + 0.42;
      cs.cage.visible = t >= L.t0 + 0.18;
      cs.cage.position.set(0.2 + lift * 2.5, caged ? 5.85 + lift * 9 : lerp(9.0, 5.85, drop), 6.05);
      c.put("doubao", 0.2 + lift * 2.5, 5.88 + lift * 9, 6.05, {
        key: caged ? `doubao_cage_${Math.floor(t * 2) % 2}` : `act_doubao_surprise_${Math.floor(t * 6) % 6}`,
        h: 1.5,
        pull: 0.25,
        blob: !caged,
      });
      if (!caged) c.fxAt("fx_exclaim", 0.6, 7.55, 6.25, 0.6);
    } else {
      puffAt(cs.poof, 2.7, 15.0, 6.6, seg(t, tPoof, tPoof + 0.55), 2.2);
      const ck = seg(t, tPoof + 0.05, tPoof + 0.4);
      cs.crown.visible = true;
      cs.crown.position.set(0.2, lerp(8.4, 5.83, bounceOut(ck)), 6.1);
      cs.crown.rotation.set(0.3 * (1 - ck), t * 2 * (1 - ck), 0.4 * (1 - ck));
      c.fxAt(`fx_sparkle_${Math.floor(t * 10) % 3}`, 0.5, 6.4, 6.3, 0.4);
    }
    c.flash(0.28 * pulse(t, tPoof, 0.14));
    kickBeats(c, t, 2.0);
    if (!gone && t < tLift) {
      c.cam(0.45, 7.25, 11.8, 0.2, 7.3, 6.0);
      c.fov(40);
    } else if (!gone) {
      c.cam(0.9, 7.6, 13.5, 0.4 + lift * 1.5, 7.8 + lift * 6, 6.0);
      c.fov(44);
    } else {
      c.cam(0.55, 6.75, 8.9, 0.2, 6.15, 6.05);
      c.fov(36);
    }
  },

  S07(c, _u, _lt, t) {
    castleBase(c, t);
    c.pal("ember");
    fires(c, t, 6);
    const L = LY(5);
    const bi = BI(t, L.t0);
    c.alarm(0.25 + 0.6 * Math.exp(-Math.max(0, t - lastBeat(t)) / 0.22));
    kickBeats(c, t, 2.0);
    if (bi < 2) {
      c.put("claude", 0.2, 5.85, 6.0, { anim: "shake", fps: 11 });
      c.fxAt("fx_exclaim", 0.6, 7.75 + 0.1 * Math.sin(t * 10), 6.2, 0.7);
      c.cam(0.5, 6.95, 9.3, 0.2, 6.65, 6.0);
      c.fov(36);
      c.handheld(0.05);
    } else {
      c.cam(-9, 3.2, 31, 0, 7, 2);
      c.fov(46);
      c.handheld(0.06);
    }
  },

  S08(c, _u, _lt, t) {
    castleBase(c, t);
    c.pal("ember", "day", 0.4);
    fires(c, t, 3, false);
    const L = LY(6);
    const bi = Math.min(3, BI(t, L.t0));
    c.world.castle.sign.position.y = (1 - bounceOut(seg(t, L.t0 - 0.05, L.t0 + 0.32))) * 6;
    c.put("gemini", 3.0, 0.02, 21.8, { anim: "lookaround", fps: 9 });
    c.put("zai", 5.4, 0.02, 22.9, { anim: "lookaround", fps: 9 });
    c.put("kimi", -0.6, 0.02, 22.2, { anim: "think", fps: 8 });
    const q = (x: number, z: number, k: number) => {
      const tq = L.t0 + k * BEAT;
      if (t >= tq) c.fxAt("fx_question", x + 0.35, 1.95 + 0.06 * Math.sin(t * 8 + k), z + 0.1, 0.62 * backOut(seg(t, tq, tq + 0.2)));
    };
    q(3.0, 21.8, 1);
    q(5.4, 22.9, 2);
    q(-0.6, 22.2, 3);
    c.shake(0.16 * pulse(t, L.t0 + 0.3, 0.2));
    kickBeats(c, t, 2.4);
    if (bi === 0) {
      c.cam(9.9, 2.1, 26.3, 11.2, 2.0, 22.0);
      c.fov(40);
    } else if (bi === 1) frameOn(c, 3.0, 0.95, 21.8, 3.3, -12, 0.3, 36);
    else if (bi === 2) frameOn(c, 5.4, 0.95, 22.9, 3.3, 12, 0.3, 36);
    else frameOn(c, -0.6, 0.95, 22.2, 3.3, -8, 0.3, 36);
  },

  S09(c, _u, _lt, t) {
    castleBase(c, t);
    const L = LY(7);
    const bi = BI(t, L.t0);
    c.pal("ember", "day", seg(t, L.t0, L.t0 + 1.0));
    const cs = c.world.castle;
    cs.beam.visible = true;
    cs.beam.position.set(-1, 17, 24);
    (cs.beam.material as THREE.MeshBasicMaterial).opacity = 0.12 + 0.04 * Math.sin(t * 8);
    c.flash(0.3 * pulse(t, L.t0, 0.12));
    kickBeats(c, t, 2.0);
    c.put("gemini", 3.4, 0.02, 21.4, { anim: "surprise", fps: 8 });
    c.put("zai", 5.6, 0.02, 22.4, { anim: "alert", fps: 8 });
    c.put("kimi", 1.4, 0.02, 21.0, { anim: "nod", fps: 8 });
    if (bi < 2) {
      const k = easeOut(seg(t, L.t0, L.t0 + 2 * BEAT));
      const wx = lerp(-10, -1, k);
      c.put("whale", wx, 0.02, 24, { anim: "walk", fps: 15, move: [1, 0] });
      c.sword("whale", -1, 0.35, 0.55);
      c.world.props.puffs.forEach((p, i) => puffAt(p, wx - 1.1 - i * 0.8, 0.25, 24.1, (((t * 2.6 + i * 0.33) % 1) + 1) % 1, 0.7));
      c.cam(wx + 0.4, 1.25, 28.2, wx + 1.3, 0.95, 24);
      c.fov(40);
    } else {
      c.put("whale", -1, 0.02, 24, { key: "whale_big_point", h: 1.75 });
      c.sword("whale", -1, 0.25, 0.62);
      c.cam(-0.35, 0.5, 27.4, -1, 1.3, 24);
      c.fov(40);
    }
  },

  S10(c, _u, _lt, t) {
    castleBase(c, t);
    c.pal("dayWarm");
    const L = LY(8);
    const cs = c.world.castle;
    cs.beam.visible = true;
    cs.beam.position.set(-1, 17, 24);
    const bi = BI(t, L.t0);
    c.put("whale", -1, 0.02, 24, { key: bi % 2 ? "whale_big_wave" : "whale_big_point", h: 1.8 });
    c.sword("whale", -1, 0.25, 0.62);
    c.cam(-0.62, 1.45, 26.75, -1, 1.2, 24);
    c.fov(36);
    c.world.props.rings.forEach((ring, k) => {
      for (let n = 0; n < 4; n++) {
        if (n % 3 !== k) continue;
        const rk = seg(t, L.t0 + n * BEAT, L.t0 + n * BEAT + 0.45);
        if (rk > 0 && rk < 1) {
          ring.visible = true;
          ring.position.set(-1, 1.45, 24.3);
          ring.lookAt(c.camPos);
          ring.scale.setScalar(0.4 + rk * 2.6);
          (ring.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - rk);
        }
      }
    });
    const bp = Math.exp(-Math.max(0, t - lastBeat(t)) / 0.15);
    c.speed(0.28 + 0.3 * bp);
    c.shake(0.07 * bp);
    c.bubble("本鲸接单啦！", 0.72, 0.26, seg(t, L.t0 + 0.04, L.t0 + 0.16));
    kickBeats(c, t, 2.6);
  },

  S11(c, u, _lt, t) {
    const d = c.world.dream;
    d.altar.visible = true;
    c.pal("dream");
    const L = LY(9);
    const tJ = charTimes(L)[7] - 0.04;
    if (t < tJ) {
      d.altarSword.position.y = 1.55 + 0.7 * easeOut(seg(t, L.t0, tJ));
      d.altarSword.rotation.y = t * 3.2;
      c.point(0, 2.6, 0.4, 0xcfe0ff, 22, 10);
    } else {
      d.altarSword.visible = false;
      c.sword("whale", 1, 0.2, 0.72);
      c.flash(0.28 * pulse(t, tJ, 0.14));
      c.fxAt(`fx_sparkle_${Math.floor(t * 10) % 3}`, 2.5, 2.0, 2.5, 0.6);
    }
    c.put("whale", 1.7, 0.02, 2.3, { anim: "point", fps: 7 });
    kickBeats(c, t, 1.6);
    frameOn(c, 0.9, 1.25, 1.2, lerp(6.0, 5.0, u), lerp(-22, 6, u), 0.6, 38);
  },

  S12(c, u, lt, _t) {
    const d = c.world.dream;
    d.mountain.visible = true;
    d.spot.visible = false;
    c.pal("dream");
    const path = (p: number) => {
      const a = p * 4.2 + 0.4;
      const r = 7.2 * (1 - p * 0.85) + 1.05;
      return { x: Math.cos(a) * r, z: Math.sin(a) * r, y: p * 15.2 + 0.26, a, r };
    };
    const p = easeInOut(seg(u, 0, 0.9));
    const q = path(p);
    const q2 = path(Math.min(1, p + 0.01));
    c.put("whale", q.x, q.y, q.z, { anim: p < 0.999 ? "walk" : "point", fps: 13, h: 1.3, pull: 0.5, move: [q2.x - q.x, q2.z - q.z] });
    d.peakFlag.visible = lt >= 1.75;
    d.peakFlag.scale.setScalar(Math.max(0.001, backOut(seg(lt, 1.75, 1.95))));
    const camR = q.r + 6.0;
    const ca = q.a + 0.18;
    c.cam(Math.cos(ca) * camR, q.y + 1.7, Math.sin(ca) * camR, q.x, q.y + 0.75, q.z);
    c.fov(42);
  },

  S13(c, _u, lt, t) {
    const d = c.world.dream;
    d.forest.visible = true;
    d.spot.visible = false;
    c.pal("forest");
    driftPoints(d.fireflies, t, 0.5);
    const wz = 12 - lt * 5.5;
    c.put("whale", 0, 0.02, wz, { anim: "walk", fps: 15, move: [0, -1] });
    c.sword("whale", -1, 0.35, 0.5);
    c.point(0.6, 1.6, wz + 0.6, 0xffd9a0, 18, 9);
    kickBeats(c, t, 1.6);
    c.cam(4.3, 1.2, wz + 0.4, 0, 0.95, wz - 0.6);
    c.fov(44);
  },

  S14(c, u, _lt, t) {
    const d = c.world.dream;
    d.reunion.visible = true;
    c.pal("dream");
    const L = LY(12);
    const tM = charTimes(L)[6];
    const hk = backOut(seg(t, tM - 0.05, tM + 0.25));
    d.bigHeart.scale.setScalar(Math.max(0.001, 0.5 * hk * (1 + 0.07 * Math.sin(t * 8))));
    driftPoints(d.sparkles, t, 0.5);
    const k = easeInOut(seg(t, L.t0, L.t0 + 1.5));
    c.put("claude", 0, 0.02, -2.3, { anim: "hop", fps: 10 });
    c.put("doubao", lerp(-3.6, -1.0, k), 0.02, lerp(1.6, -1.0, k), { anim: k < 1 ? "walk" : "hop", fps: 12, move: [1, -0.5] });
    c.put("whale", lerp(3.6, 1.0, k), 0.02, lerp(1.6, -1.0, k), { anim: k < 1 ? "walk" : "hop", fps: 12, move: [-1, -0.5] });
    c.world.props.hearts.forEach((h, i) => {
      if (t < tM) return;
      h.visible = true;
      const yy = (((t - tM) * 1.2 + i * 0.37) % 2.6) + 0.8;
      h.position.set(-3.6 + i * 1.05, yy, -0.6 + Math.sin(i) * 1.2);
      h.scale.setScalar(0.45 * (1 - yy / 4));
    });
    c.flash(0.2 * pulse(t, tM, 0.12));
    kickBeats(c, t, 1.8);
    c.camLerp([0, 1.35, 4.9, 0, 1.2, -1.0], [0, 1.6, 5.9, 0, 1.6, -1.4], smooth(u));
    c.fov(40);
  },

  S15(c, _u, _lt, t) {
    c.pal("throne");
    throneCourt(c, t, "happy");
    const L = LY(13);
    const bi = BI(t, L.t0);
    c.put("gemini", -3.0, 0.02, -2.6, { anim: "hop", fps: 10 });
    c.put("whale", 0.2, 0.02, -1.0, { anim: "hop", fps: 10 });
    c.put("qwen", 3.0, 0.02, -2.6, { anim: "hop", fps: 10 });
    const bt = lastBeat(t);
    const side = Math.floor((t - PHASE) / BEAT) % 2 ? 1 : -1;
    for (let n = 0; n < 3; n++) c.fxAt(`fx_sparkle_${(n + Math.floor(t * 9)) % 3}`, side * (3 + n * 0.6), 2.6 + n * 0.4 + (t - bt) * 2, -5.5, 0.55 * (1 - seg(t, bt, bt + 0.45)));
    c.fxAt("fx_heart", 0.5, 3.1 + 0.15 * Math.sin(t * 6), -9.0, 0.5);
    kickBeats(c, t, 2.0);
    if (bi < 2) {
      c.cam(0, 3.2, 7.6, 0, 1.9, -6.5);
      c.fov(44);
    } else {
      c.cam(0.5, 2.4, -5.3, 0, 2.0, -9.3);
      c.fov(38);
    }
  },

  S16(c, _u, _lt, t) {
    c.pal("throne");
    const L = LY(14);
    const bi = BI(t, L.t0);
    c.put("claude", 0, 1.12, -9.3, { anim: bi < 3 ? "lookaround" : "nod", fps: 7, pull: 0.4 });
    c.put("kimi", -5.2, 0.02, -6.6, { anim: "think", fps: 7 });
    c.put("zai", 5.4, 0.02, -6.6, { anim: "idle" });
    c.put("whale", 0, 0.02, -1.0, { anim: "idle", bob: 0.04 });
    c.dialog({ who: "女王陛下", portrait: "p_claude_neutral", text: "勇士，快报上你的大名！", side: "right", pos: "top", t0: L.t0 - LEAD });
    if (bi >= 1) c.fxAt("fx_question", 0.75, 3.35 + 0.08 * Math.sin(t * 6), -9.0, 0.6);
    if (bi < 3) {
      c.camLerp([1.4, 2.5, -4.6, 0, 1.95, -9.3], [0.9, 2.35, -5.4, 0, 1.95, -9.3], smooth(seg(t, L.t0, L.t0 + 3 * BEAT)));
      c.fov(38);
    } else {
      c.fxAt("prop_book", -4.75, 1.15, -6.3, 0.42);
      frameOn(c, -5.2, 0.9, -6.6, 3.1, 18, 0.3, 36);
    }
  },

  S17(c, u, _lt, t) {
    c.pal("throne");
    c.put("whale", -0.6, 0.02, -1.0, { anim: t >= 48.58 ? "nod" : "idle", fps: 6 });
    c.brainstorm(t >= 48.55 ? 3 : t >= 47.6 ? 2 : t >= 46.72 ? 1 : 0);
    [46.64, 47.14, 47.64].forEach((tb, i) => {
      if (t >= tb && t < 48.58) c.fxAt("fx_question", -0.15 + i * 0.32, 1.95 + i * 0.26, -0.8, 0.42 * backOut(seg(t, tb, tb + 0.2)));
    });
    if (t >= 48.58) c.fxAt("fx_bulb", -0.2, 2.4 + 0.08 * Math.sin(t * 8), -0.8, 0.85 * backOut(seg(t, 48.58, 48.8)));
    c.put("claude", 0, 1.12, -9.3, { anim: "tilt", fps: 5, pull: 0.4 });
    c.camLerp([-2.0, 1.55, 2.5, -0.1, 1.15, -1.0], [-1.5, 1.45, 1.8, -0.1, 1.15, -1.0], smooth(u));
    c.fov(38);
  },

  S18(c, u, _lt, t) {
    const L = LY(16);
    c.pal("throne", "dream", 0.7 * seg(t, L.t0, L.t0 + 0.3));
    c.world.throne.spot.visible = true;
    c.put("whale", 0, 0.02, -1.0, { key: "whale_big_point", h: 1.8 });
    c.sword("whale", -1, 0.22, 0.62);
    c.put("claude", 0, 1.12, -9.3, { anim: "nod", fps: 6, pull: 0.4 });
    c.put("kimi", -5.2, 0.02, -6.6, { anim: "think", fps: 6 });
    c.put("zai", 5.4, 0.02, -6.6, { anim: "alert", fps: 6 });
    c.dialog({ who: "鲸鱼娘", portrait: "p_whale_shout", text: "咳咳，陛下听好！我叫——", side: "left", pos: "top", t0: L.t0 - LEAD });
    c.vignette(0.55);
    c.camLerp([0.95, 0.85, 2.9, 0, 1.3, -1.0], [0.6, 0.9, 2.3, 0, 1.35, -1.0], smooth(u));
    c.fov(40);
  },

  S19(c, _u, lt, t) {
    c.pal("throne");
    const ct = HERO_CT(17);
    const th = c.world.throne;
    th.tiles.forEach((tl, i) => {
      const t0 = ct[i] - LEAD;
      if (t < t0) return;
      const k = seg(t, t0, t0 + 0.34);
      tl.visible = true;
      tl.scale.setScalar(1.2);
      const p = tileRow(i);
      tl.position.set(p.x, p.y + (1 - bounceOut(k)) * 7.5, p.z);
      setTileGlow(c, i, 0xffd166, 0.9 * pulse(t, t0 + 0.17, 0.35));
      c.shake(0.08 * pulse(t, t0 + 0.17, 0.12));
      puffAt(c.world.props.puffs[i % 4], p.x, 0.2, p.z + 0.5, seg(t, t0 + 0.18, t0 + 0.65), 0.75);
    });
    c.dialog({ who: "鲸鱼娘", portrait: "p_whale_shout", text: HERO_NAME, side: "left", pos: "top", t0: LY(17).t0 - LEAD, overflow: true });
    c.put("whale", -8.7, 0.02, 2.9, { anim: "point", fps: 9 });
    c.put("claude", 0, 1.12, -9.3, { anim: lt > 1.0 ? "petri" : "nod", fps: 4, pull: 0.4 });
    c.put("kimi", -5.2, 0.02, -6.6, { anim: "shake", fps: 12 });
    c.put("zai", 5.4, 0.02, -6.6, { anim: "alert", fps: 8 });
    const lx = lerp(-7.2, 7.2, seg(t, ct[0], ct[12]));
    kickBeats(c, t, 1.8);
    c.cam(lx - 1.0, 2.0, 7.2, lx, 1.4, 2.4);
    c.fov(44);
  },

  S20(c, _u, _lt, t) {
    c.pal("throne");
    const L = LY(18);
    c.put("claude", 0, 1.12, -9.3, { anim: "petri", fps: 3, pull: 0.4 });
    c.put("kimi", -5.2, 0.02, -6.6, { anim: "sad", fps: 6 });
    c.put("zai", 5.4, 0.02, -6.6, { anim: "alert", fps: 4 });
    c.world.throne.quill.rotation.z = -0.3 - 1.4 * easeOut(seg(t, 54.75, 54.9));
    c.shake(0.05 * pulse(t, 54.75, 0.3));
    kickBeats(c, t, 1.5);
    if (t < L.t0 + 1.4 * BEAT) {
      c.fxAt("fx_exclaim", 0.75, 3.45 + 0.08 * Math.sin(t * 10), -9.0, 0.65);
      c.cam(0.85 + noise1(t * 3) * 0.04, 2.3, -5.8, 0, 1.95, -9.3);
      c.fov(36);
    } else {
      c.fxAt("fx_sweat", -4.85, 1.45, -6.5, 0.32);
      frameOn(c, -6.0, 1.0, -7.0, 3.4, 28, 0.35, 38);
    }
  },

  S21(c, u, lt, t) {
    c.pal("throne");
    const ct = HERO_CT(19);
    const th = c.world.throne;
    const rise = easeInOut(seg(lt, 0, 0.6));
    let filled = 0;
    th.tiles.forEach((tl, i) => {
      tl.visible = true;
      const { p, a } = tileCar(i, t);
      tl.position.lerpVectors(tileRow(i), p, rise);
      tl.scale.setScalar(lerp(1.2, 1.0, rise));
      tl.rotation.y = (a + Math.PI / 2) * rise;
      setTileGlow(c, i, 0xffd166, 1.4 * pulse(t, ct[i], 0.5));
      if (t >= ct[i] - LEAD) filled = i + 1;
    });
    c.nameGrid(HERO_NAME, filled);
    if (filled > 8) c.shake(0.05 * pulse(t, ct[8], 0.3));
    c.put("whale", 0, 0.02, -1.0, { anim: "spin", fps: 11 });
    c.put("claude", 0, 1.12, -9.3, { anim: "petri", fps: 3, pull: 0.4 });
    c.put("kimi", -5.2, 0.02, -6.6, { anim: "shake", fps: 10 });
    c.put("zai", 5.4, 0.02, -6.6, { anim: "alert", fps: 6 });
    kickBeats(c, t, 1.8);
    const a = lerp(-0.9, 0.9, u);
    c.cam(Math.sin(a) * 7.4, 2.5, -1.0 + Math.cos(a) * 7.4, 0, 1.4, -1.0);
    c.fov(42);
  },

  S22(c, _u, _lt, t) {
    c.pal("throne");
    c.put("claude", 0, 1.12, -9.3, { anim: "tilt", fps: 6, pull: 0.4 });
    c.fxAt(`fx_dizzy_${Math.floor(t * 8) % 4}`, 0, 3.0 + 0.05 * Math.sin(t * 7), -9.0, 0.55);
    c.put("kimi", -5.2, 0.02, -6.6, { anim: "shake", fps: 8 });
    c.roll = 0.035 * Math.sin(t * 5);
    c.cam(1.2, 2.4, -5.4, 0, 1.95, -9.3);
    c.fov(36);
  },

  S23(c, _u, _lt, t) {
    c.pal("throne");
    const ct = HERO_CT(21);
    const th = c.world.throne;
    th.chandelier.visible = false;
    th.tiles.forEach((tl, i) => {
      if (t < ct[i] - 0.25) return;
      tl.visible = true;
      tl.scale.setScalar(0.87);
      const sp = tileStack(i);
      tl.position.set(sp.x, sp.y + (1 - easeOut(seg(t, ct[i] - 0.25, ct[i]))) * 4, sp.z);
      setTileGlow(c, i, 0xffd166, 1.1 * pulse(t, ct[i], 0.4));
    });
    th.balloons.forEach((bl, i) => {
      if (t < ct[i] - 0.05) return;
      bl.visible = true;
      const br = easeOut(seg(t, ct[i] - 0.05, ct[i] + 1.3));
      bl.position.set(lerp(0, -5.6 + i * 0.93, br), lerp(2.4, 5.4 + (i % 3) * 1.15, br) + Math.sin(t * 3.5 + i) * 0.15, lerp(-8.6, -7.6 + (i % 2) * 1.1, br));
    });
    const prog = seg(t, ct[0], ct[12] + 0.5);
    c.put("claude", 0, 1.12, -9.3, { anim: "nod", fps: 8, pull: 0.4 });
    c.fxAt("fx_sweat", -0.75, 2.85, -9.0, 0.42);
    c.put("kimi", -5.2, 0.02, -6.6, { anim: "hop", fps: 10 });
    c.put("zai", 5.4, 0.02, -6.6, { anim: "alert", fps: 6 });
    kickBeats(c, t, 1.8);
    c.camLerp([0.4, 1.8, -1.8, 0.2, 2.6, -9], [0.4, 2.1, -1.8, 0.4, 5.6, -9], smooth(prog));
    c.fov(48);
  },

  S24(c, u, _lt, t) {
    c.pal("throne");
    const th = c.world.throne;
    th.tiles.forEach((tl, i) => {
      tl.visible = true;
      tl.scale.setScalar(0.87);
      tl.position.copy(tileStack(i));
      setTileGlow(c, i, 0x6fe08a, 0.7 + 0.3 * Math.sin(t * 10 + i));
    });
    c.put("whale", 0, 0.02, -1.0, { anim: "nod", fps: 10 });
    c.fxAt(`fx_sparkle_${Math.floor(t * 9) % 3}`, 0.85, 1.9 + 0.15 * Math.sin(t * 5), -0.8, 0.5);
    c.fxAt(`fx_sparkle_${(Math.floor(t * 9) + 1) % 3}`, -0.85, 1.7 + 0.15 * Math.sin(t * 6), -0.8, 0.45);
    c.counter("回答正确！", 0.72, 0.3, seg(t, LY(22).t0, LY(22).t0 + 0.12), "#8be38b");
    c.put("claude", 0, 1.12, -9.3, { anim: "nod", fps: 8, pull: 0.4 });
    kickBeats(c, t, 2.0);
    c.camLerp([-1.6, 1.45, 1.9, 0, 1.15, -1.0], [-1.25, 1.4, 1.4, 0, 1.15, -1.0], smooth(u));
    c.fov(38);
  },

  S25(c, u, _lt, t) {
    c.pal("throne");
    const slams = [63.8, 64.55, 65.3];
    const th = c.world.throne;
    const final = t >= 66.05;
    th.tiles.forEach((tl, i) => {
      const gi = i < 4 ? 0 : i < 8 ? 1 : 2;
      const ts = slams[gi];
      if (t < ts - 0.28) return;
      tl.visible = true;
      tl.scale.setScalar(2.0);
      const { p, ry } = tabletPos(i);
      tl.position.set(p.x, p.y + (1 - easeIn(seg(t, ts - 0.28, ts))) * 20, p.z);
      tl.rotation.set(0, ry, 0);
      setTileGlow(c, i, 0xffd166, final ? 0.75 + 0.25 * Math.sin(t * 6 + i) : 1.0 * pulse(t, ts, 0.45));
    });
    slams.forEach((ts, gi) => {
      const cx = gi === 0 ? -5.5 : gi === 1 ? 5.5 : 0;
      const cz = gi === 2 ? -6.9 : 0.7;
      puffAt(c.world.props.puffs[gi], cx, 0.3, cz + 1, seg(t, ts, ts + 0.6), 2.4);
      c.shake(0.32 * pulse(t, ts, 0.28));
      c.flash(0.14 * pulse(t, ts, 0.18));
    });
    c.shake(0.42 * pulse(t, 66.05, 0.35));
    c.flash(0.3 * pulse(t, 66.05, 0.2));
    c.put("claude", 0, 1.12, -9.3, { anim: "hop", fps: 9, pull: 0.4 });
    c.put("kimi", -7.2, 0.02, -5.0, { anim: "hop", fps: 9 });
    c.put("zai", 7.2, 0.02, -5.0, { anim: "hop", fps: 8 });
    c.put("whale", 0, 0.02, -1.0, { anim: "hop", fps: 10 });
    const cf = th.confetti;
    cf.points.visible = true;
    fallPoints(cf, t, [20, 12, 24], 2.2, 0.4);
    kickBeats(c, t, 2.2);
    const k = smooth(u);
    c.cam(0, 5.6 - k * 0.8, 14.0 - k * 2.0, 0, 2.2, -2.5);
    c.fov(50);
  },

  // ══ 间奏 ══════════════════════════════════════════════════════════════════
  B01(c, u, lt, t) {
    castleBase(c, t);
    c.pal("dayWarm");
    const cs = c.world.castle;
    cs.stalls[2].visible = true;
    cs.rationTable.visible = true;
    c.put("gemini", 8.2, 0.02, 19.4, { anim: "hop", fps: 12 });
    c.put("qwen", 3.0, 0.02, 19.6, { anim: "sway", fps: 9 });
    c.put("whale", 5.9, 0.02, 21.2, { anim: "point", fps: 9 });
    c.sword("whale", 1, 0.15 + 0.1 * Math.sin(t * 6), 0.7);
    c.fxAt(`fx_sparkle_${Math.floor(t * 14) % 3}`, 7.6, 1.5, 19.6, 0.55);
    c.fxAt(`fx_steam_${Math.floor(t * 7) % 3}`, 4.4, 2.2, 19.3, 0.55);
    c.point(7.6, 1.8, 19.6, 0xffa14a, 24 * (0.6 + 0.4 * Math.abs(Math.sin(t * 9))), 9);
    c.banner("行前整备 · 圣剑与白饭补给 MAX！", seg(lt, 0.08, 0.25) * (1 - seg(lt, 2.7, 3.0)), "#ffd978", 0.14, 0.78);
    kickBeats(c, t, 1.6);
    c.camLerp([3.6, 1.9, 26.0, 5.8, 1.2, 20.3], [7.6, 1.8, 25.4, 5.8, 1.2, 20.3], smooth(u));
    c.fov(40);
  },

  B02(c, u, _lt, t) {
    castleBase(c, t);
    c.pal("day");
    const b0 = 139.5;
    const partsK = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => seg(t, beatAt(b0 + i * 0.85), beatAt(b0 + i * 0.85) + 0.3));
    const saddle = horseAt(c.world.props.horse, 0, 0, 21.0, { partsK });
    for (let i = 0; i < 8; i++) {
      const tb = beatAt(b0 + i * 0.85);
      c.shake(0.04 * pulse(t, tb, 0.12));
      if (t >= tb && t < tb + 0.45) c.fxAt(`fx_sparkle_${Math.floor(t * 10) % 3}`, Math.sin(i * 2) * 1.0, 1 + i * 0.2, 21.6, 0.5 * (1 - seg(t, tb, tb + 0.45)));
    }
    const jump = seg(t, 73.0, 73.62);
    if (jump <= 0) c.put("whale", -3.0, 0.02, 21.9, { anim: "idle", bob: 0.06 });
    else if (jump < 1) {
      const jx = lerp(-3.0, saddle.x, easeInOut(jump));
      const jy = lerp(0.02, saddle.y - 0.42, jump) + Math.sin(jump * Math.PI) * 1.5;
      c.put("whale", jx, jy, lerp(21.9, saddle.z, jump), { anim: "hop", fps: 16, blob: false, pull: 0.3 });
    } else ride(c, saddle, { anim: "point" });
    c.put("zai", 4.6, 0.02, 19.4, { anim: "nod", fps: 7 });
    c.put("kimi", -4.8, 0.02, 19.2, { anim: "nod", fps: 7 });
    kickBeats(c, t, 1.4);
    const a = lerp(-0.5, 0.65, smooth(u));
    c.cam(Math.sin(a) * 6.8, 2.6, 21.0 + Math.cos(a) * 6.8, 0, 1.6, 21.0);
    c.fov(40);
  },

  B03(c, u, lt, t) {
    const d = c.world.dream;
    d.tarotGroup.visible = true;
    d.spot.visible = false;
    c.pal("dream");
    d.tarotCards.forEach((tc, i) => {
      const ft = 74.05 + i * 0.78;
      tc.rotation.y = Math.PI * (1 - easeInOut(seg(t, ft, ft + 0.42)));
      tc.position.y = 2.5 + Math.sin(t * 3 + i) * 0.1 + pulse(t, ft, 0.3) * 0.3;
      if (t >= ft && t < ft + 0.6) c.point(tc.position.x, 2.6, 1.6, 0xffe08a, 22 * pulse(t, ft, 0.45), 8);
      c.shake(0.05 * pulse(t, ft + 0.2, 0.15));
    });
    c.card("第二章 · 远征", "勇者 · 公主 · 恶龙 · 女王 —— 命运之牌已翻开", seg(lt, 0.05, 0.25) * (1 - seg(lt, 0.95, 1.2)), "chapter");
    kickBeats(c, t, 1.5);
    c.camLerp([0, 2.7, 11.6, 0, 2.5, 0], [0, 2.6, 9.4, 0, 2.5, 0], smooth(u));
    c.fov(42);
  },

  B04(c, u, lt, t) {
    castleBase(c, t);
    c.pal("dayWarm");
    const hx = lerp(-7, 7, u);
    const saddle = horseAt(c.world.props.horse, hx, 0, 23.0, { gallop: 0.7, phase: t * 11 });
    ride(c, saddle, { anim: "wave", fps: 8 });
    const line: [string, number, number][] = [
      ["qwen", -6.6, 19.6],
      ["gemini", -3.4, 19.4],
      ["zai", -0.4, 19.4],
      ["kimi", 2.6, 19.4],
      ["claude", 5.8, 19.6],
    ];
    line.forEach(([n, x, z], i) => {
      const hop = (Math.floor((t - PHASE) / BEAT) + i) % 2 === 0;
      c.put(n, x, 0.02, z, { anim: hop ? "hop" : "idle", fps: 10 });
    });
    c.world.props.hearts.forEach((h, i) => {
      h.visible = true;
      const yy = ((lt * 1.4 + i * 0.5) % 3) + 2.2;
      h.position.set(-6 + i * 1.7, yy, 19.8);
      h.scale.setScalar(0.42 * (1 - yy / 6));
    });
    kickBeats(c, t, 1.4);
    c.cam(hx * 0.8, 2.5, 30.0, hx * 0.85, 1.7, 21.0);
    c.fov(42);
  },

  B05(c, u, _lt, t) {
    c.pal("map");
    const m = c.world.map;
    const prog = seg(t, 81.2, 84.85);
    m.dots.forEach((d, j) => (d.visible = j / (m.dots.length - 1) <= prog));
    m.stamp.visible = t >= 80.95;
    m.stamp.scale.setScalar(lerp(2.8, 1, easeIn(seg(t, 80.95, 81.18))));
    c.shake(0.14 * pulse(t, 81.18, 0.22));
    [81.8, 82.75, 83.7, 84.65].forEach((tp, i) => {
      const pin = m.pins[i];
      if (t < tp - 0.25) return;
      pin.visible = true;
      pin.position.y = (1 - easeIn(seg(t, tp - 0.25, tp))) * 6.5;
      c.shake(0.1 * pulse(t, tp, 0.18));
    });
    const tk = seg(t, 81.2, 84.9);
    const p = m.curve.getPoint(tk);
    const tan = m.curve.getTangent(Math.min(0.999, tk));
    const saddle = horseAt(c.world.props.horse, p.x, 0.1, p.z, { gallop: 0.85, phase: t * 13, scale: 0.6, yaw: Math.atan2(-tan.z, tan.x) });
    ride(c, saddle, { anim: "idle", scale: 0.6 });
    kickBeats(c, t, 1.4);
    c.cam(p.x - 3.0, 7.6, p.z + 6.8, p.x + 0.6, 0.5, p.z - 0.4);
    c.fov(44);
    c.flash(seg(t, 84.96, 85.15));
    void u;
  },

  // ══ 第二幕 ════════════════════════════════════════════════════════════════
  S30(c, u, lt, t) {
    castleBase(c, t);
    c.pal("dayWarm");
    const rear = smooth(seg(lt, 0.1, 0.55)) * (1 - smooth(seg(lt, 1.45, 1.9)));
    const saddle = horseAt(c.world.props.horse, 0, 0, 21.5, { rear });
    ride(c, saddle, { key: "whale_big_point", rot: rear * 0.25 });
    c.sword("whale", 1, -0.1 - rear * 0.3, 0.68);
    puffAt(c.world.props.puffs[0], -1.2, 0.2, 22.0, seg(lt, 0.15, 0.9), 1.4);
    c.put("gemini", -5.5, 0.02, 18.4, { anim: "hop", fps: 9 });
    c.put("zai", -3.0, 0.02, 18.2, { anim: "hop", fps: 9 });
    c.put("kimi", 3.0, 0.02, 18.2, { anim: "hop", fps: 9 });
    c.put("claude", 5.6, 0.02, 18.4, { anim: "curtsy", fps: 7 });
    c.rpg(1, 5, 0, 0.05);
    c.banner("英雄 · 达拉崩吧", seg(lt, 0.1, 0.3) * (1 - seg(lt, 1.65, 1.95)), "#ffd978", 0.15, 0.9);
    c.flash(0.28 * pulse(lt, 0.0, 0.15));
    kickBeats(c, t, 2.2);
    c.camLerp([5.4, 1.0, 28.4, 0.2, 2.5, 21.5], [4.4, 1.2, 26.6, 0.2, 2.7, 21.5], smooth(u));
    c.fov(40);
  },

  S31(c, _u, lt, t) {
    c.pal("plains");
    const hx = lt * 11.5;
    const saddle = horseAt(c.world.props.horse, hx, 0, 0, { gallop: 1, phase: t * 15 });
    ride(c, saddle, { anim: "idle", rot: -0.12 });
    c.sword("whale", -1, 0.5, 0.55);
    c.world.plains.dust.forEach((p, i) => puffAt(p, hx - 1.6 - i * 1.4, 0.25, 0.3 + Math.sin(i) * 0.4, (((lt * 3 + i * 0.25) % 1) + 1) % 1, 1.1));
    c.rpg(1, 5, 0, 0.08);
    c.speed(0.45);
    kickBeats(c, t, 2.0);
    const whip = easeIn(seg(lt, 1.7, 2.0)) * 22;
    c.cam(hx + 0.8 + whip * 0.3, 2.15, 7.0, hx + 1.2 + whip, 1.9, 0);
    c.fov(46);
    c.handheld(0.05);
  },

  S32(c, u, _lt, t) {
    castleBase(c, t);
    c.pal("dayWarm");
    const L = LY(26);
    const friends: [string, number, number, number][] = [
      ["gemini", -8.8, 3.04, 14.0],
      ["zai", -6.4, 3.04, 14.0],
      ["kimi", 6.4, 3.04, 14.0],
      ["claude", 8.8, 3.04, 14.0],
    ];
    friends.forEach(([n, x, y, z]) => c.put(n, x, y, z, { anim: "hop", fps: 10 }));
    const saddle = horseAt(c.world.props.horse, lerp(-3.5, 3.5, u), 0, 23.6, { gallop: 0.5, phase: t * 9 });
    ride(c, saddle, { anim: "wave", fps: 8 });
    const chest = V(saddle.x, saddle.y + 0.15, saddle.z - 0.25);
    c.world.props.orbs.forEach((o, k) => {
      const t0 = L.t0 + k * BEAT;
      const ok = easeInOut(seg(t, t0, t0 + 0.55));
      if (ok <= 0) return;
      const [, fx, fy, fz] = friends[k];
      const m = o.material as THREE.MeshStandardMaterial;
      if (ok < 1) {
        o.visible = true;
        o.position.set(lerp(fx, chest.x, ok), lerp(fy + 1.6, chest.y, ok) + Math.sin(ok * Math.PI) * 2.0, lerp(fz, chest.z, ok));
      } else if (t < t0 + 0.9) {
        const e = seg(t, t0 + 0.55, t0 + 0.9);
        o.visible = true;
        o.position.copy(chest);
        o.scale.setScalar(1 + 1.3 * e);
        m.opacity = 1 - e;
      }
      if (t >= t0 + 0.55 && t < t0 + 0.75) c.fxAt(`fx_sparkle_${k % 3}`, chest.x + 0.3, chest.y + 0.4, chest.z + 0.3, 0.5);
    });
    kickBeats(c, t, 1.6);
    c.cam(1.5, 2.6, 33.2, 0, 3.4, 18.5);
    c.fov(46);
  },

  S33(c, u, lt, t) {
    castleBase(c, t);
    c.pal("dayWarm");
    const hz = lerp(6.0, 27.0, u);
    const saddle = horseAt(c.world.props.horse, 0, 0, hz, { gallop: 1, phase: t * 14, yaw: -Math.PI / 2 });
    ride(c, saddle, { anim: "idle" });
    c.sword("whale", 1, 0.35, 0.55);
    c.world.props.puffs.forEach((p, i) => puffAt(p, 0.3 * (i - 1.5), 0.25, hz - 1.6 - i * 1.2, (((lt * 3 + i * 0.25) % 1) + 1) % 1, 1.0));
    c.rpg(1, 5, 0, 0.12);
    c.speed(0.25);
    kickBeats(c, t, 2.0);
    c.cam(1.2, 1.5, 31.0, 0, 2.2, hz - 2);
    c.fov(44);
  },

  S34(c, _u, _lt, t) {
    c.pal("plains");
    const pl = c.world.plains;
    horseAt(c.world.props.horse, -5.4, 0, -2.6, {});
    const hits = [93.27, 93.77, 94.27];
    let swing = 0.7;
    let swinging = false;
    hits.forEach((h, idx) => {
      const hk = seg(t, h - 0.06, h + 0.24);
      if (hk > 0 && hk < 1) {
        swing = lerp(0.85, -0.9, easeOut(hk));
        swinging = true;
      }
      slashAt(c, idx, 1.8, 1.15, 0.35, hk, idx % 2 ? 0.5 : -0.6, 1.3);
      c.shake(0.12 * pulse(t, h, 0.2));
      c.flash(0.12 * pulse(t, h, 0.1));
    });
    c.put("whale", 0, 0.02, 0, { anim: swinging ? "point" : "idle", fps: 10 });
    c.sword("whale", 1, swing, 0.68);
    pl.slimes.forEach((s, i) => {
      const dead = t >= hits[i];
      const sx = lerp(8.5 + i * 2.4, 2.0, clamp01((t - 93.0) / Math.max(0.01, hits[i] - 93.0)));
      const k = seg(t, hits[i], hits[i] + 0.18);
      s.visible = !dead || k < 1;
      s.position.set(sx, dead ? 0 : Math.abs(Math.sin(t * 6 + i)) * 0.5, 0.2 + i * 0.3);
      s.scale.set(1 + k * 1.2, Math.max(0.001, 1 - k), 1 + k * 1.2);
      if (dead) {
        const coinM = c.world.props.coins[i];
        coinM.visible = true;
        coinM.position.set(sx, 0.4 + Math.sin(seg(t, hits[i], hits[i] + 0.6) * Math.PI) * 2.2, 0.2);
        coinM.rotation.y = t * 8;
        puffAt(pl.dust[i], sx, 0.5, 0.2, seg(t, hits[i], hits[i] + 0.5), 1.0);
      }
    });
    const batHits = [94.6, 94.95];
    pl.bats.forEach((b, i) => {
      const dead = t >= batHits[i];
      const k = clamp01((t - 93.3) / (batHits[i] - 93.3));
      b.group.visible = !dead;
      b.group.position.set(lerp(9.5, 1.8, k), lerp(4.8, 1.8, k) + Math.sin(t * 10) * 0.2, -0.5 + i * 0.6);
      b.wl.rotation.z = Math.sin(t * 25) * 0.6;
      b.wr.rotation.z = -Math.sin(t * 25) * 0.6;
      if (dead) puffAt(pl.dust[3], 1.8, 1.8, -0.5, seg(t, batHits[i], batHits[i] + 0.5), 1.0);
    });
    if (t >= 94.6 && t < 94.95) slashAt(c, 1, 1.8, 1.8, 0, seg(t, 94.55, 94.85), 0.4, 1.2);
    if (t >= 94.95) slashAt(c, 2, 1.8, 1.8, 0, seg(t, 94.9, 95.2), -0.5, 1.2);
    c.rpg(1, 5, 0, 0.25);
    kickBeats(c, t, 2.2);
    c.cam(2.4, 1.95, 7.0, 2.6, 1.1, 0);
    c.fov(42);
  },

  S35(c, _u, _lt, t) {
    c.pal("plains");
    horseAt(c.world.props.horse, -5.4, 0, -2.6, {});
    const L = LY(29);
    let n = 0;
    c.world.props.coins.forEach((coinM, i) => {
      const tc = L.t0 + i * (1.9 / 12);
      if (t < tc) return;
      n++;
      coinM.visible = true;
      const k = easeOut(seg(t, tc, tc + 0.45));
      const a = (i / 12) * Math.PI * 2 + t * 1.2;
      coinM.position.set(lerp(0, Math.cos(a) * 1.9, k), lerp(0.6, 2.0 + i * 0.1, k), lerp(0, Math.sin(a) * 1.9, k));
      coinM.rotation.y = t * 5 + i;
      coinM.scale.setScalar(1.15);
    });
    c.put("whale", 0, 0.02, 0, { anim: "hop", fps: 11 });
    c.rpg(1, 5, n, 0.3 + n * 0.02);
    if (n >= 12) c.counter("+12 GOLD!", 0.5, 0.3, seg(t, L.t0 + 1.9, L.t0 + 2.0), "#ffd978");
    kickBeats(c, t, 1.8);
    const a = t * 0.6;
    c.cam(Math.sin(a) * 7.2, 2.9, Math.cos(a) * 7.2, 0, 1.6, 0);
    c.fov(42);
  },

  S36(c, u, _lt, t) {
    c.pal("dusk");
    const L = LY(30);
    horseAt(c.world.props.horse, -4.4, 0, -1.9, {});
    c.put("whale", 0, 0.02, 0, { anim: "shiver", fps: 7 });
    c.sword("whale", 1, 0.9, 0.62);
    const bi = BI(t, L.t0);
    const dmg = ["-23", "-41", "-56", "-77"];
    for (let k = 0; k < 4; k++) {
      const tk = L.t0 + k * BEAT;
      if (t >= tk && t < tk + 0.5) c.counter(dmg[k], 0.58 + (k % 2) * 0.07, 0.36 - seg(t, tk, tk + 0.5) * 0.08, 1 - seg(t, tk + 0.3, tk + 0.5), "#ff8f8f");
      c.shake(0.06 * pulse(t, tk, 0.15));
    }
    c.fxAt("fx_sweat", -0.5, 1.5, 0.1, 0.34);
    c.rpg(1, Math.max(1, 4 - Math.min(3, bi)), 12, 0.5 + 0.4 * u);
    c.alarm(0.22 * Math.exp(-Math.max(0, t - lastBeat(t)) / 0.2));
    c.camLerp([3.0, 1.5, 5.6, 0, 1.15, 0], [2.3, 1.45, 4.4, 0, 1.15, 0], smooth(u));
    c.fov(40);
  },

  S37(c, _u, _lt, t) {
    c.pal("dusk");
    const pl = c.world.plains;
    const L = LY(31);
    const bi = Math.min(3, BI(t, L.t0));
    const lv = [3, 8, 13, 18][bi];
    horseAt(c.world.props.horse, -4.4, 0, -1.9, {});
    c.put("whale", 0, 0.02, 0, { anim: "hop", fps: 12 });
    c.sword("whale", 1, -0.25, 0.7);
    pl.beam.visible = true;
    (pl.beam.material as THREE.MeshBasicMaterial).opacity = 0.08;
    (pl.sparkles.points.material as THREE.PointsMaterial).size = 0.12;
    pl.beam.position.set(0, 15, 0);
    pl.beam.scale.set(0.6 + bi * 0.25, easeOut(seg(t, L.t0, L.t0 + 0.4)), 0.6 + bi * 0.25);
    pl.sparkles.points.visible = true;
    fallPoints(pl.sparkles, -(t - L.t0), [8, 10, 8], 3, 0);
    pl.sparkles.points.rotation.y = t;
    c.point(0, 3, 0, 0xffd166, 30 + bi * 12, 18);
    const tb = L.t0 + bi * BEAT;
    c.counter(`LV.${lv}`, 0.66, 0.36, 1 - seg(t, tb + 0.35, tb + 0.48), "#ffd978");
    c.flash(0.12 * pulse(t, tb, 0.12));
    c.rpg(lv, 5, 12, 1);
    if (bi === 3) c.banner("★ LEVEL UP!  LV.1 → 18", 1, "#ffd978", 0.15, 0.85);
    kickBeats(c, t, 2.4);
    c.camLerp([4.0, 1.3, 6.4, 0, 1.25, 0], [4.0, 1.9, 6.4, 0, 2.1, 0], smooth(seg(t, L.t0, L.t1)));
    c.fov(44);
  },

  S38(c, u, _lt, t) {
    c.pal("village");
    const vg = c.world.village;
    vg.blades.rotation.z = t * 1.25;
    const L = LY(32);
    const grow = Math.min(4, BI(t, L.t0) + 1) / 4;
    vg.flowers.scale.set(1, Math.max(0.05, lerp(0.1, 1, grow) * (1 + 0.12 * Math.exp(-Math.max(0, t - lastBeat(t)) / 0.12))), 1);
    const saddle = horseAt(c.world.props.horse, -16 + 14 * easeOut(u), 0, 0, { gallop: 0.7 * (1 - u), phase: t * 10 });
    ride(c, saddle, { anim: "wave", fps: 8 });
    c.put("qwen", -5.8, 0.02, -3.6, { anim: "sway", fps: 9 });
    c.fxAt("fx_heart", -5.25, 1.9 + 0.1 * Math.sin(t * 5), -3.4, 0.45);
    c.rpg(18, 5, 12, 0.3);
    kickBeats(c, t, 1.4);
    c.camLerp([-6.5, 8.5, 17.5, -3, 1.6, -2.5], [-4.6, 2.9, 10.6, -2.6, 1.4, -1.5], smooth(u));
    c.fov(44);
  },

  S39(c, u, _lt, t) {
    c.pal("village");
    const vg = c.world.village;
    vg.blades.rotation.z = t * 1.25;
    const opens = [103.27, 103.77, 104.27];
    const xs = [-4, 0, 4];
    opens.forEach((to, i) => {
      const ch = vg.chests[i];
      ch.lid.rotation.x = -2.1 * easeOut(seg(t, to, to + 0.3));
      ch.inner.visible = t >= to;
      const lk = easeOut(seg(t, to + 0.08, to + 0.6));
      if (t >= to + 0.08) {
        vg.loot[i].visible = true;
        vg.loot[i].position.set(xs[i], 0.6 + lk * 1.7 + 0.1 * Math.sin(t * 4), 2.6);
        vg.loot[i].rotation.y = t * 2.5;
        c.fxAt(`fx_sparkle_${Math.floor(t * 9 + i) % 3}`, xs[i] + Math.sin(t * 5 + i), 2.6 + Math.cos(t * 4 + i) * 0.4, 2.9, 0.5);
      }
      if (t >= to) c.point(xs[i], 1.6, 3.2, 0xffe08a, 18 * (1 - 0.5 * lk), 8);
      c.shake(0.05 * pulse(t, to, 0.15));
      c.flash(0.12 * pulse(t, to, 0.12));
    });
    c.put("whale", lerp(-5.2, 2.6, easeInOut(seg(t, 103.3, 104.3))), 0.02, 4.9, { anim: "hop", fps: 12 });
    c.put("qwen", 6.8, 0.02, 4.6, { anim: "spin", fps: 10 });
    c.rpg(Math.round(lerp(18, 50, u)), 5, 12, 0.5 + 0.5 * u);
    kickBeats(c, t, 1.8);
    const lx = lerp(-4, 4, seg(t, 103.27, 104.6));
    c.cam(lx * 0.6, 2.8, 10.6, lx * 0.8, 1.15, 2.8);
    c.fov(40);
  },

  S40(c, _u, lt, t) {
    c.pal("snow");
    const sn = c.world.snow;
    const hx = lt * 1.8;
    const gust = 1 + 0.8 * Math.exp(-Math.max(0, t - lastBeat(t)) / 0.2);
    fallPoints(sn.snow, t, [80, 26, 80], 3.5, -9 * gust, [hx, 0, 0]);
    sn.streaks.forEach((s, i) => (s.position.x = ((((i * 7.3 - t * 30) % 60) + 60) % 60) - 30 + hx));
    const saddle = horseAt(c.world.props.horse, hx, 0, 0, { gallop: 0.4, phase: t * 6.5, lean: -0.1 });
    ride(c, saddle, { anim: "shiver", fps: 7, rot: -0.14 });
    c.fxAt("fx_sweat", saddle.x - 0.5, saddle.y + 1.3, saddle.z + 0.2, 0.42);
    c.rpg(50, 5, 12, 1);
    c.cam(hx + 5.8, 2.2, 7.0, hx, 2.1, 0);
    c.fov(42);
    c.handheld(0.12);
  },

  S41(c, _u, lt, t) {
    c.pal("moon");
    const m = c.world.moon;
    const L = LY(35);
    const tMoon = charTimes(L)[5] - 0.05;
    const k = easeOut(seg(t, tMoon, tMoon + 0.45));
    m.moon.scale.setScalar(Math.max(0.001, k));
    m.crescent.visible = k < 0.5;
    m.light.intensity = 600 * k;
    m.beam.visible = k > 0.05;
    const dir = V(9, 15, -22).sub(m.mouth).normalize();
    m.beam.position.copy(m.mouth).addScaledVector(dir, 15);
    m.beam.quaternion.setFromUnitVectors(V(0, 1, 0), dir);
    (m.beam.material as THREE.MeshBasicMaterial).opacity = 0.04 * k + 0.01 * Math.sin(t * 4);
    (m.path.material as THREE.MeshBasicMaterial).opacity = 0.28 * k;
    c.put("kimi", 9, 14.2, -17.6, { anim: k > 0.5 ? "nod" : "think", fps: 6, h: 2.6, pull: 0.6, blob: false });
    const wz = Math.max(-15.5, 10 - lt * 8.5);
    c.put("whale", 0, 0.02, wz, { anim: wz > -15.4 ? "walk" : "idle", fps: 11, move: [0, -1] });
    c.sword("whale", -1, 0.4, 0.5);
    c.point(0.4, 1.4, wz + 0.5, 0xffd9a0, 8, 8);
    c.flash(0.26 * pulse(t, tMoon, 0.3));
    kickBeats(c, t, 1.4);
    if (t < L.t0 + 2 * BEAT) {
      c.cam(9.6, 15.4, -12.4, 9, 15.3, -17.8);
      c.fov(38);
    } else if (t < L.t0 + 5 * BEAT) {
      c.cam(5.5, 2.0, wz + 3.0, 0, 2.4, wz - 6);
      c.fov(48);
    } else {
      c.cam(0.8, 2.4, wz + 5.5, 0, 2.4, -22);
      c.fov(44);
      c.letterbox(seg(t, L.t0 + 5 * BEAT, L.t1));
    }
  },

  S42(c, _u, lt, t) {
    c.pal("cave");
    caveBase(c, t, undefined, false);
    const L = LY(36);
    const wz = 12 - lt * 3.0;
    c.put("whale", 0, 0.02, wz, { anim: "walk", fps: 10, move: [0, -1] });
    c.sword("whale", 1, 0.3, 0.55);
    c.point(0.7, 2.0, wz + 0.3, 0xffc080, 30, 15);
    c.world.props.bats.forEach((b, k) => {
      const tb = L.t0 + k * BEAT;
      const bk = seg(t, tb, tb + 0.7);
      if (bk <= 0 || bk >= 1) return;
      b.group.visible = true;
      b.group.position.set((k - 1.5) * 1.4 + Math.sin(t * 8 + k) * 0.3, lerp(4.5, 2.2, bk), lerp(wz - 8, wz + 4, bk));
      b.wl.rotation.z = Math.sin(t * 28 + k) * 0.7;
      b.wr.rotation.z = -b.wl.rotation.z;
    });
    kickBeats(c, t, 1.6);
    c.cam(3.6, 1.8, wz + 3.2, 0, 1.3, wz - 5);
    c.fov(48);
    c.handheld(0.04);
    c.letterbox(1);
  },

  S43(c, _u, _lt, t) {
    const L = LY(37);
    const tEyes = L.t0 + 1.55 * BEAT;
    const tReveal = L.t0 + 2.6 * BEAT;
    const reveal = t >= tReveal;
    c.pal("cave", "caveBoss", reveal ? 1 : 0);
    const cv = c.world.cave;
    caveBase(c, t, "gpt_boss_idle", reveal);
    cv.goldLight.intensity = reveal ? 28 : 3;
    if (!reveal) {
      const eye = easeOut(seg(t, tEyes, tEyes + 0.15));
      cv.eyes.forEach((e) => {
        e.visible = true;
        e.scale.set(1.2, Math.max(0.001, 0.42 * eye), 1);
      });
    }
    c.put("whale", 0, 0.02, 3.2, { anim: t > tEyes ? "surprise" : "idle", fps: 7 });
    c.sword("whale", 1, 0.3, 0.55);
    kickBeats(c, t, 2.0);
    if (t < tEyes) {
      c.point(5.4, 4.4, -5.0, 0xffd080, 20, 9);
      c.fxAt("fx_exclaim", 5.85, 4.45 + 0.08 * Math.sin(t * 10), -6.9, 0.6);
      c.cam(4.6, 3.6, -3.0, 5.4, 3.4, -7.2);
      c.fov(38);
    } else if (!reveal) {
      c.cam(-1, 7.6, -4.4, -1, 7.95, -10.4);
      c.fov(34);
      c.shake(0.08);
    } else {
      c.shake(0.18 * pulse(t, tReveal, 0.35));
      c.flash(0.2 * pulse(t, tReveal, 0.15));
      c.cam(0, 4.6, 6.2, -0.5, 5.4, -9.5);
      c.fov(48);
    }
    c.letterbox(1);
  },

  S44(c, u, _lt, t) {
    c.pal("caveBoss");
    caveBase(c, t);
    const L = LY(38);
    const draw = easeOut(seg(t, L.t0 + 0.05, L.t0 + 0.45));
    c.put("whale", 0, 0.02, 3.2, { anim: "point", fps: 8 });
    c.sword("whale", 1, lerp(1.4, -0.12, draw), lerp(0.5, 0.82, draw));
    slashAt(c, 0, 0.9, 1.6, 3.7, seg(t, L.t0 + 0.2, L.t0 + 0.65), -0.6, 1.5);
    const glint = pulse(t, L.t0 + 0.45, 0.3);
    c.point(0.9, 2.2, 3.7, 0xffffff, 40 * glint, 12);
    c.flash(0.26 * glint);
    c.card("鲸鱼娘 LV.50", "GPT 龙娘 LV.99", seg(t, 115.05, 115.25) * (1 - seg(t, 116.0, 116.2)), "vs");
    kickBeats(c, t, 2.0);
    c.camLerp([-2.4, 0.95, 7.2, 0.2, 1.6, 2.6], [-1.9, 1.05, 6.3, 0.2, 1.8, 2.6], smooth(u));
    c.fov(38);
    c.letterbox(1);
  },

  S45(c, u, _lt, t) {
    c.pal("caveBoss");
    caveBase(c, t, `act_gpt_tilt_${Math.floor(t * 5) % 6}`);
    c.dialog({ who: "GPT 龙娘", portrait: "p_gpt_haughty", text: "听好了，凡人，我是——", side: "right", pos: "top", t0: 116.3 });
    c.camLerp([-1, 5.2, -0.4, -1, 6.4, -10.8], [-1, 5.0, -1.4, -1, 6.4, -10.8], smooth(u));
    c.fov(38);
    c.letterbox(1);
  },

  // ══ 终幕 ══════════════════════════════════════════════════════════════════
  S46(c, _u, _lt, t) {
    c.pal("caveBoss");
    caveBase(c, t, `gpt_boss_cast${Math.floor(t * 4) % 2}`);
    const ct = HERO_CT(40);
    const cv = c.world.cave;
    let lastLit = -1;
    cv.scales.forEach((s, i) => {
      const t0 = ct[i] - 0.2;
      if (t < t0) return;
      s.visible = true;
      const p = scaleArc(i);
      const k = backOut(seg(t, t0, t0 + 0.3));
      s.position.set(p.x, p.y + (1 - k) * 2, p.z);
      s.scale.setScalar(Math.max(0.001, k));
      s.rotation.set(0, (i - 6) * -0.12, 0);
      setScaleGlow(c, i, 0xffd166, 0.3 + 1.2 * pulse(t, ct[i], 0.7));
      if (t >= ct[i]) lastLit = i;
    });
    if (lastLit >= 0) {
      const p = scaleArc(lastLit);
      c.point(p.x, p.y + 0.5, p.z + 1, 0xffd166, 30 * pulse(t, ct[lastLit], 0.6), 8);
    }
    c.put("whale", 0, 0.02, 3.2, { anim: "idle", fps: 6 });
    kickBeats(c, t, 1.8);
    const lx = lerp(-9.5, 7.5, seg(t, ct[0], ct[12]));
    c.cam(lx * 0.55, 4.3, 5.2, lx, 3.9, -8.2);
    c.fov(42);
    c.letterbox(1);
  },

  S47(c, _u, _lt, t) {
    c.pal("caveBoss");
    caveBase(c, t);
    c.world.cave.scales.forEach((s, i) => {
      s.visible = true;
      s.position.copy(scaleArc(i));
      s.rotation.set(0, (i - 6) * -0.12, 0);
      setScaleGlow(c, i, 0xffd166, 0.3);
    });
    c.put("whale", 0, 0.02, 3.2, { anim: "surprise", fps: 6 });
    c.fxAt("fx_sweat", -0.45, 1.55, 3.3, 0.32);
    c.fxAt("fx_exclaim", 0.6, 2.4 + 0.1 * Math.sin(t * 10), 3.4, 0.6);
    c.speed(0.35);
    kickBeats(c, t, 2.0);
    c.cam(-1.7, 1.75, 6.0, 0, 1.3, 3.2);
    c.fov(36);
    c.letterbox(1);
  },

  S48(c, _u, lt, t) {
    c.pal("caveBoss", "rage", 0.3);
    caveBase(c, t, `gpt_boss_cast${Math.floor(t * 4) % 2}`);
    const ct = HERO_CT(42);
    const k = easeInOut(seg(lt, 0, 0.75));
    c.world.cave.scales.forEach((s, i) => {
      s.visible = true;
      s.position.lerpVectors(scaleArc(i), scaleRing(i, t), k);
      s.lookAt(c.camPos);
      setScaleGlow(c, i, 0xff7a2f, 0.5 + 1.5 * pulse(t, ct[i], 0.5));
      s.scale.setScalar(1 + 0.28 * pulse(t, ct[i], 0.3));
    });
    c.point(0, 9, -4, 0xff7a2f, 40 + 12 * Math.sin(t * 12), 24);
    c.put("whale", 0, 0.02, 3.2, { anim: "idle", fps: 5 });
    kickBeats(c, t, 2.0);
    const tilt = smooth(seg(lt, 0, 1.3));
    c.camLerp([0, 2.6, 9.2, 0, 3, -6], [0, 2.1, 6.8, 0, 9.2, -3], tilt);
    c.fov(lerp(42, 52, tilt));
    c.letterbox(1);
  },

  S49(c, _u, _lt, t) {
    c.pal("caveBoss");
    caveBase(c, t);
    c.world.cave.scales.forEach((s, i) => {
      s.visible = true;
      s.position.copy(scaleRing(i, t));
      s.lookAt(c.camPos);
      setScaleGlow(c, i, 0xff7a2f, 0.4);
    });
    c.put("whale", 0, 0.02, 3.2, { anim: "nod", fps: 4 });
    c.fxAt(`fx_dizzy_${Math.floor(t * 8) % 4}`, 0, 2.35 + 0.05 * Math.sin(t * 7), 3.4, 0.55);
    c.roll = 0.03 * Math.sin(t * 5);
    c.cam(-1.7, 1.75, 6.0, 0, 1.3, 3.2);
    c.fov(36);
    c.letterbox(1);
  },

  S50(c, _u, _lt, t) {
    c.pal("caveBoss");
    caveBase(c, t, t > 127.8 ? `act_gpt_shake_${Math.floor(t * 10) % 8}` : undefined);
    const wt = wrongWordTimes();
    const cv = c.world.cave;
    let shown = 0;
    wt.forEach((tw, i) => {
      const t0 = tw - LEAD;
      if (t < t0) return;
      shown++;
      const p = cv.props[i];
      p.visible = true;
      const k = backOut(seg(t, t0, t0 + 0.3));
      p.scale.setScalar(Math.max(0.001, k));
      p.position.y = 1.1 + (1 - k) * 2.5;
      p.rotation.y = Math.sin(t * 1.5 + i) * 0.3;
      c.shake(0.06 * pulse(t, t0 + 0.1, 0.15));
      c.point(p.position.x, 2.4, 3.6, 0xfff1b8, 14 * pulse(t, t0, 0.6), 6);
    });
    c.items(["昆特牌", "提琴", "烤蛋挞", "苏打", "马拉松"], shown, 0);
    c.put("whale", -8.6, 0.02, 4.6, { anim: "point", fps: 6 });
    kickBeats(c, t, 1.8);
    const lx = lerp(-6.4, 6.4, seg(t, wt[0], wt[4]));
    c.cam(lx * 0.7, 2.4, 7.6, lx * 0.9, 1.6, 2.5);
    c.fov(40);
    c.letterbox(1);
  },

  S51(c, _u, lt, t) {
    c.pal("caveBoss", "rage", seg(lt, 0, 0.25));
    caveBase(c, t, "gpt_boss_rage");
    const cv = c.world.cave;
    c.flash(0.4 * pulse(t, 128.33, 0.25));
    let burnt = 0;
    if (t >= 128.4) {
      cv.flame.points.visible = true;
      const ft = t - 128.4;
      const origin = V(-0.7, 7.0, -9.8);
      for (let i = 0; i < cv.flame.pos.count; i++) {
        const s = ((cv.flame.base[i * 3] + 0.5) % 1 + ft * 1.7) % 1;
        const tx = Math.sin(ft * 5.5) * 7;
        cv.flame.pos.setXYZ(
          i,
          lerp(origin.x, tx, s) + (cv.flame.base[i * 3 + 1] - 0.5) * 3 * s,
          lerp(origin.y, 1.6, s) + Math.sin(i) * 0.8 * s,
          lerp(origin.z, 2.5, s) + cv.flame.base[i * 3 + 2] * 3 * s,
        );
      }
      cv.flame.pos.needsUpdate = true;
      c.point(0, 4, -2, 0xff7a2f, 70 + 20 * Math.sin(t * 30), 30);
    }
    cv.props.forEach((p, i) => {
      const tb = 128.5 + i * 0.13;
      p.visible = true;
      p.position.y = 1.1;
      p.scale.setScalar(Math.max(0.001, 1 - seg(t, tb, tb + 0.3)));
      if (t >= tb) burnt++;
      puffAt(cv.burn[i], p.position.x, 1.5, 2.5, seg(t, tb, tb + 1.2), 1.3);
    });
    c.items(["昆特牌", "提琴", "烤蛋挞", "苏打", "马拉松"], 5, burnt);
    const charred = t >= 128.85;
    c.put("whale", -8.6, 0.02, 4.6, { anim: "shiver", fps: 8, tint: charred ? CHARRED : undefined });
    if (charred) c.fxAt(`fx_steam_${Math.floor(t * 6) % 3}`, -8.3, 2.3 + ((t * 0.8) % 0.6), 4.7, 0.6);
    c.speed(0.3);
    c.alarm(0.35);
    kickBeats(c, t, 2.4);
    if (lt < 0.2) {
      c.cam(-1, 6.5, -1.8, -1, 7, -10.8);
      c.fov(34);
    } else {
      c.cam(0, 3.3, 12.8, 0, 3.2, -3);
      c.fov(50);
      c.shake(0.22);
    }
    c.letterbox(1);
  },

  S52(c, u, _lt, t) {
    c.pal("rage", "caveBoss", seg(t, 132.0, 132.5));
    const cv = c.world.cave;
    caveBase(c, t, "gpt_boss_rage");
    const slams = [129.75, 130.5, 131.25, 132.0];
    const groups = [[0, 1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]];
    groups.forEach((gr, gi) => {
      const ts = slams[gi];
      gr.forEach((i) => {
        const tb = cv.tablets[i];
        if (t < ts - 0.3) return;
        tb.visible = true;
        const front = i < 7;
        const x = front ? -9.6 + i * 3.2 : -8 + (i - 7) * 3.2;
        const z = front ? 6 : 2.8;
        tb.position.set(x, 1.55 + (1 - easeIn(seg(t, ts - 0.3, ts))) * 20, z);
      });
      puffAt(c.world.props.puffs[gi], gi % 2 ? 3 : -3, 0.3, gi < 2 ? 7.2 : 4.0, seg(t, ts, ts + 0.7), 2.6);
      c.shake(0.4 * pulse(t, ts, 0.3));
      c.flash(0.2 * pulse(t, ts, 0.2));
    });
    cv.burn.forEach((b, i) => puffAt(b, -6.4 + i * 3.2, 1.6, 2.5, (((t * 0.4 + i * 0.2) % 1) + 1) % 1, 1.0));
    c.put("whale", -3.5, 0.02, 9.2, { anim: "shiver", fps: 6, tint: CHARRED });
    c.fxAt(`fx_steam_${Math.floor(t * 6) % 3}`, -3.2, 2.3 + ((t * 0.8) % 0.6), 9.4, 0.6);
    kickBeats(c, t, 2.4);
    const k = smooth(u);
    c.cam(0, 4.6 - k * 0.6, 17.8 - k * 1.5, 0, 3.6, -2);
    c.fov(52);
    c.letterbox(1);
    const endA = seg(t, 132.25, 132.6);
    c.card("达拉崩吧", "曲 / 词：ilem　　AI娘图鉴 · 软3D 童话剧场\n勇者 鲸鱼娘 · 巨龙 GPT 龙娘 · 公主 豆包 · 女王 Claude\nKimi · Gemini · 智谱 · 千问", endA, "end");
    c.fade(0.4 * endA);
  },
};
