import * as THREE from "three";
import audio from "../assets/audio.json";
import { Actor, Pose } from "./core/actor";
import { MOODS, Mood, mixMood } from "./core/atmos";
import { Burst } from "./core/fx";
import { J, JCOL, JarState } from "./core/jar";
import type { TrName } from "./core/post";
import { TAU, V, clamp, ei, eio, eo, esin, hash, lerp, path, ss } from "./core/util";
import { Coast, Fest, Island, Pier, Stage } from "./stages/outdoor";
import { Field, Lamp, RIM_N, Sky, Table, Under } from "./stages/inner";

/* ------------------------------------------------------------------ music */
export const BEATS: number[] = (audio as any).beats;
const dec = (s: string) => Float32Array.from(s, (c) => (c.charCodeAt(0) - 40) / 63);
const EN = { rms: dec((audio as any).rms), low: dec((audio as any).low), hi: dec((audio as any).hi), on: dec((audio as any).on) };
export const env = (k: keyof typeof EN, t: number) => {
  const a = EN[k];
  const x = clamp(t * (audio as any).f, 0, a.length - 2);
  const i = Math.floor(x);
  return lerp(a[i], a[i + 1], x - i);
};
/** nearest real beat */
export const q = (t: number) => {
  let lo = 0;
  let hi = BEATS.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (BEATS[m] < t) lo = m;
    else hi = m;
  }
  return Math.abs(BEATS[lo] - t) < Math.abs(BEATS[hi] - t) ? BEATS[lo] : BEATS[hi];
};
/** fractional position in the beat grid */
export const beatPos = (t: number) => {
  let lo = 0;
  let hi = BEATS.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (BEATS[m] <= t) lo = m;
    else hi = m;
  }
  return lo + (t - BEATS[lo]) / Math.max(0.1, BEATS[lo + 1] - BEATS[lo]);
};
/** Shots are staged on a working clock; this table pins each cut to the true downbeat of the recording. */
const WARP: [number, number][] = [
  [0, 0], [7.3, 7.3], [13.6, 13.63], [18.2, 18.2], [21.32, 21.61], [22.21, 22.67], [29, 29.91], [31.25, 31.71], [33.05, 33.52], [37.6, 37.6], [43.9, 44.38], [47.4, 47.9], [51.0, 51.48],
  [54.8, 55.23], [58.4, 58.84], [62, 62.47], [69.2, 69.7], [72.9, 73.31], [76.5, 76.92], [80.1, 80.54], [84.15, 84.15], [88.2, 87.74], [91.4, 91.34], [94.5, 94.95], [97.88, 98.54],
  [101.7, 102.14], [105.3, 105.74], [108.9, 109.34], [110.7, 111.14], [112.5, 112.94], [116.1, 116.53], [119.7, 120.14], [123.3, 123.72], [126.9, 127.3], [128.75, 129.1], [130.9, 130.9],
  [133.8, 134.48], [137.6, 138.08], [141.2, 141.64], [144.7, 145.22], [148.35, 148.83], [151.95, 152.36], [155.5, 155.95], [159.1, 159.57], [162.68, 163.13], [166.27, 166.68], [169.85, 170.3],
  [173.43, 173.87], [177.45, 177.45], [181.9, 181.03], [186.4, 184.62], [188.9, 188.2], [191.3, 191.77], [195.9, 195.34], [200.3, 198.91], [202.9, 202.48], [205.6, 206.05], [209.2, 209.62],
  [212.7, 213.17], [216.3, 216.75], [219.75, 219.76], [225.1, 224.3], [230.3, 230.77], [233.49, 234.82], [237.6, 238.35], [241.1, 241.94], [244.6, 245.52], [248.2, 249.08], [249.08, 249.98],
  [249.98, 250.87], [250.87, 251.75], [251.75, 252.64], [255.32, 256.21], [259, 259.76], [263.31, 263.31], [267.56, 267.56], [275.45, 275.45], [281.38, 281.38], [285.02, 285.02],
  [287.96, 287.96], [291.95, 291.95], [294.2, 294.3], [296.9, 296.95], [300.97, 300.52], [304.6, 304.11], [311.7, 311.26], [315.3, 314.85], [318.9, 318.44], [322.45, 322.01],
  [327.83, 327.39], [333.2, 332.77], [337.08, 336.76], [340.58, 340.35], [348.9, 348.9], [360, 360],
];
const remap = (x: number, i: 0 | 1, o: 0 | 1) => {
  let k = 0;
  while (k < WARP.length - 2 && WARP[k + 1][i] <= x) k++;
  const a = WARP[k];
  const b = WARP[k + 1];
  return a[o] + ((x - a[i]) / (b[i] - a[i])) * (b[o] - a[o]);
};
export const toReal = (d: number) => remap(d, 0, 1);
export const toStage = (r: number) => remap(r, 1, 0);
const HIT = 98.54;
const beatsIn = (a: number, b: number, every = 1) => BEATS.filter((x) => x >= a - 0.05 && x < b).filter((_, i) => i % every === 0);
export const END = 348.9;

/* ------------------------------------------------------------------ types */
export interface CamPose {
  p: THREE.Vector3;
  l: THREE.Vector3;
  fov?: number;
  roll?: number;
  /** focus distance; defaults to the look-at point */
  f?: number;
  ap?: number;
}
export interface LookPart {
  rays?: number;
  bloom?: number;
  exposure?: number;
  sat?: number;
  vignette?: number;
  shake?: number;
}
export interface Ctx {
  t: number;
  s: number;
  u: number;
  cam: THREE.PerspectiveCamera;
}
export interface Shot {
  a: number;
  b: number;
  st: Stage;
  cam: (u: number, s: number, t: number) => CamPose;
  act: (c: Ctx) => void;
  look?: LookPart | ((c: Ctx) => LookPart);
  tr?: { k: TrName; d: number; tint?: string; cen?: [number, number] };
  /** show another shot inside the portal bottle */
  portal?: "next" | "prev";
}
type P3 = [number, number, number];

/* ------------------------------------------------------------------ fireworks score */
const PAL = ["#ff8a5a", "#ffd36a", "#ff7ac0", "#7fd8ff", "#b49cff", "#ff6a6a", "#8ff0c8", "#fff0c0"];
function score(place: (i: number, r: number) => P3, size: number): Burst[] {
  const o: Burst[] = [];
  let i = 0;
  const put = (t: number, x: Partial<Burst> = {}) => {
    o.push({ t, p: place(i, hash(i * 3.7)), c: PAL[i % 8], c2: PAL[(i * 3 + 2) % 8], size: size * (0.75 + hash(i * 1.9) * 0.6), kind: (["peony", "double", "ring", "willow", "peony"] as const)[i % 5], ...x });
    i++;
  };
  put(HIT, { size: size * 1.55, kind: "double", c: "#ffcf7a", c2: "#ff8ac0" });
  // the whole sky answers the first shell
  for (let k = 0; k < 6; k++) put(HIT + 0.07 + k * 0.085, { quiet: true, size: size * (0.9 + hash(k * 7.3) * 0.5), kind: k % 3 === 2 ? "willow" : "double" });
  beatsIn(99.3, 126.9, 2).forEach((t, k) => {
    put(t);
    if (k % 4 === 0) put(t + 0.12);
    if (k % 4 === 2) put(t + 0.22, { kind: "willow", c: "#ffd27a", c2: "#fff2c8" });
  });
  // leave the middle of the sky free for the two drawings
  beatsIn(127.6, 130.8, 1).forEach((t, k) => {
    const p = place(i, hash(i * 3.7));
    put(t, { kind: k % 2 ? "peony" : "double", size: size * 0.62, p: [p[0] * 1.15, p[1] * 0.72, p[2] - 12] });
    if (k % 2) put(t + 0.2, { kind: "willow", size: size * 0.7, c: "#ffd27a", p: [k % 4 === 1 ? -40 : 42, p[1] * 0.9, p[2] - 8] });
  });
  put(q(130.9), { kind: "willow", size: size * 1.7, c: "#ffce72", c2: "#fff0c0" });
  put(q(131.8), { kind: "willow", size: size * 1.4, c: "#ffd88a", c2: "#ffb0c0" });
  // the finale over the sea when the light comes back
  beatsIn(304.1, 318.5, 2).forEach((t, k) => {
    put(t, { kind: (["double", "peony", "ring", "willow"] as const)[k % 4] });
    if (k % 3 === 0) put(t + 0.2);
  });
  return o;
}

/* ================================================================== the film */
export function buildFilm(progress: (k: number, s: string) => void) {
  const islandBursts = score((i, r) => [lerp(-34, 36, hash(i * 5.3 + 1)), 20 + r * 15, lerp(-26, 10, hash(i * 2.1))], 18);
  const aF = q(127.3);
  const aW = q(129.1);
  islandBursts.push({ t: aF, p: [-14, 29, 2], c: "#ffc42e", c2: "#c8641e", kind: "flower", size: 15 }, { t: aW, p: [17, 28, 4], c: "#6fa8ff", c2: "#e8f4ff", kind: "whale", size: 15 });
  islandBursts.push({ t: q(307.69), p: [-14, 33, -66], c: "#ffc42e", c2: "#c8641e", kind: "flower", size: 12 }, { t: q(309.05), p: [17, 32, -72], c: "#6fa8ff", c2: "#e8f4ff", kind: "whale", size: 12 });
  // the one lonely rocket before the chorus uses the first burst
  islandBursts[0].p = [13, 27, -2];
  islandBursts[0].size = 27;

  // a few shells over the town while the lamps come on (あぁ 花火が夜空)
  islandBursts.push(
    { t: 70.15, p: [-7, 25, -14], c: "#ffb46a", c2: "#ffe6bc", kind: "willow", size: 7 },
    { t: 71.55, p: [17, 27, -13], c: "#ff9ac8", c2: "#ffd8e8", kind: "peony", size: 6, quiet: true },
    { t: 72.35, p: [5, 29, -20], c: "#9ad8ff", c2: "#e8f4ff", kind: "willow", size: 6, quiet: true },
  );
  const isle = new Island(islandBursts);
  progress(0.3, "isle");
  const coast = new Coast(score((i, r) => [lerp(-30, 26, hash(i * 4.7)), 9 + r * 15, -44 - hash(i) * 12], 12));
  progress(0.42, "coast");
  const fest = new Fest(score((i, r) => [lerp(-17, 17, hash(i * 6.1)), 8 + r * 11, -46 - hash(i * 2) * 12], 10));
  progress(0.52, "fest");
  const pier = new Pier();
  progress(0.6, "pier");
  const lamp = new Lamp();
  progress(0.7, "lamp");
  const field = new Field();
  progress(0.78, "field");
  const under = new Under();
  progress(0.84, "under");
  const sky = new Sky();
  progress(0.88, "sky");
  const table = new Table();
  const stages: Stage[] = [isle, coast, fest, pier, lamp, field, under, sky, table];

  const W = (s: Stage) => s.actors[0];
  const K = (s: Stage) => s.actors[1];
  const shots: Shot[] = [];
  const add = (a: number, b: number, st: Stage, cam: Shot["cam"], act: Shot["act"], look?: Shot["look"], tr?: Shot["tr"], portal?: Shot["portal"]) =>
    shots.push({ a, b, st, cam, act, look, tr, portal });

  /** eased move between two set-ups */
  const mv =
    (p0: P3, p1: P3, l0: P3, l1: P3, o: { fov?: number | [number, number]; e?: (x: number) => number; ap?: number; f?: number | [number, number]; roll?: [number, number] } = {}): Shot["cam"] =>
    (u) => {
      const k = (o.e ?? ((x: number) => lerp(x, esin(x), 0.55)))(u);
      const g = (v: number | [number, number] | undefined, d: number) => (v === undefined ? d : typeof v === "number" ? v : lerp(v[0], v[1], k));
      return { p: V(...p0).lerp(V(...p1), k), l: V(...l0).lerp(V(...l1), k), fov: g(o.fov, 36), ap: o.ap ?? 0.5, f: o.f === undefined ? undefined : g(o.f, 5), roll: o.roll ? lerp(o.roll[0], o.roll[1], k) : 0 };
    };
  /** put a bottle in someone's hands and let it light the face */
  const hold = (st: Stage, i: number, a: Actor, j: JarState & { dx?: number; dy?: number; dz?: number; lk?: number } = {}) => {
    const s = j.s ?? 0.42;
    const p = V(j.dx ?? 0, j.dy ?? 0.44, j.dz ?? 0.42).applyMatrix4(a.g.matrixWorld);
    st.jars!.set(i, { ...j, s: s * a.g.scale.x, p });
    if (j.type !== J.empty && (j.lk ?? 1) > 0) a.light(0, p.clone().add(V(0, 0.2, 0)).lerp(a.g.position.clone().setY(p.y + 0.3), -0.25), JCOL[j.type ?? 0], 0.8 * (j.lk ?? 1) * (j.glow ?? 1), 1.25);
    return p;
  };
  const M = MOODS;
  /** in orbiting shots, let the figures turn only part of the way so their volume shows */
  const turn = (cam: THREE.Camera, x: number, z: number, k = 0.42) => -Math.atan2(cam.position.x - x, cam.position.z - z) * k;
  const fireAt = (st: Island | Coast | Fest, t: number, k = 1) => {
    st.fw.mesh.visible = true;
    st.fw.update(toReal(t), st.atm, k);
  };
  // hops leave and land on the beat; footsteps too
  const odd = Math.round(beatPos(HIT)) % 2;
  const back = (t: number, hz = 1.115) => Math.abs(Math.sin((Math.PI * (beatPos(toReal(t)) - odd)) / (hz > 1.7 ? 1 : 2)));
  Actor.stride = (t, w) => (TAU * beatPos(toReal(t))) / (w > 1.9 ? 1 : 2);

  /* ---------------------------------------------------------------- cold open */
  add(0, 7.3, isle, mv([37.5, 2.4, 46], [35.2, 4.6, 40.5], [40.5, 9.4, 14], [38.4, 10.4, 10], { fov: [40, 37], ap: 0.12 }), ({ t }) => {
    isle.atm.set(M.night, V(27, 6, 8), 24);
    isle.house.window(0.75 + 0.1 * Math.sin(t * 5));
    isle.windows(0.55);
    isle.lamps(9);
  }, { rays: 0.35, bloom: 1.1, vignette: 0.6 });

  const present = (t: number, warm = 1) => {
    lamp.atm.set(M.night, V(0, 1, 0), 8);
    lamp.sill(RIM_N, (i) => ({ glow: (0.62 + 0.2 * Math.sin(t * 1.1 + i * 2)) * warm }));
    lamp.string(0, t);
    lamp.lampOn(0.7 * warm);
    lamp.atm.aA = 0.9;
  };
  add(7.3, 13.6, lamp, mv([-3.02, 1.62, -1.75], [-2.2, 1.5, -1.35], [0.9, 1.15, -2.55], [1.0, 1.12, -2.35], { fov: [36, 32], ap: 0.85, f: [3.9, 3.2] }), ({ t, cam }) => {
    present(t);
    const c = K(lamp).show(t, cam, { x: 1.05, z: -2.05, ground: 0.09, y: 0.09, clip: "read", wind: 0.25, head: 0.04 });
    c.light(0, V(0.7, 1.3, -3.2), "#ffb070", 1.5, 1.7);
    c.light(1, V(1.9, 1.4, -2.9), "#8f9cff", 1.1, 1.7);
  }, { bloom: 1.2, vignette: 0.6 }, { k: "dissolve", d: 1.1 });

  add(13.6, 18.2, lamp, mv([0.5, 1.3, -3.2], [0.85, 1.2, -3.02], [1.32, 1.02, -0.95], [1.32, 0.97, -0.95], { fov: [36, 32], ap: 0.8 }), ({ t, cam }) => {
    present(t, 0.85);
    const c = K(lamp).show(t, cam, { x: 1.32, z: -0.95, y: 0.09, ground: 0.09, keys: [[13, "idle"], [15.9, "smile"]], wind: 0.25, head: -0.05 + 0.06 * ss(15.4, 16.6, t) });
    hold(lamp, RIM_N, c, { type: J.dusk, glow: 0.7 + 0.5 * ss(14.5, 17.5, t), lk: 0.75 });
  }, { bloom: 1.2, vignette: 0.6 }, { k: "dissolve", d: 0.8 });

  // the bottle holds that evening; the film falls into it
  add(18.2, 22.21, table, (u, _s, t) => {
    const d = ei(ss(20.7, 22.3, t) * 0.999);
    const k = esin(u * 1.2);
    return { p: V(lerp(lerp(1.5, 0.5, k), 0, d), lerp(lerp(1.75, 1.2, k), 0.76, d), lerp(lerp(4.6, 3.5, k), 0.79, d)), l: V(0, lerp(0.86, 0.76, d), -0.2), fov: lerp(32, 46, d), ap: 0.7 * (1 - d), f: lerp(3.6, 1.4, d) };
  }, ({ t }) => {
    table.atm.set(M.night, V(0, 0.5, 0), 6);
    const wob = Math.sin(t * 38) * 0.02 * ss(20.3, 21.25, t) * ss(21.6, 21.3, t);
    table.jars!.set(0, { s: 2.25, type: J.portal, glow: ss(21, 22.2, t), open: ss(21.32, 22.3, t), rz: wob, ry: -0.3 });
    for (let i = 1; i < 6; i++) table.jars!.set(i, { x: [-2.6, 2.4, -1.5, 3.3, -3.5][i - 1], z: -2.1 - hash(i) * 0.5, s: 1.2 + hash(i * 2) * 0.4, type: [5, 3, 2, 6, 1][i - 1], glow: 0.55, ry: i });
  }, { bloom: 1.25, vignette: 0.55, rays: 0 }, { k: "dissolve", d: 0.7 }, "next");

  /* ---------------------------------------------------------------- title: dusk */
  const fly = path([46, 1.5, 118], [40, 1.2, 96], [35, 1.3, 74], [31.5, 3.2, 58], [27, 9, 47], [20, 15.5, 41]);
  const flyL = path([30, 6, 0], [27, 5.5, 0], [24, 5, 0], [21, 5, -2], [15, 5.5, -4], [8, 5, -6]);
  add(22.21, 29.0, isle, (_u, _s, t) => {
    const k = ss(18, 30.5, t) * 0.55 + clamp((t - 18) / 12.5) * 0.45;
    return { p: fly(k), l: flyL(k), fov: 46, ap: 0.1, roll: Math.sin(k * 5) * 0.05 };
  }, () => {
    isle.atm.set(M.dusk, V(12, 4, 8), 34);
    isle.windows(0.35);
  }, { rays: 0.75, bloom: 1, vignette: 0.45 }, { k: "glow", d: 0.45, tint: "#ffb878" });

  add(29.0, 31.25, coast, mv([-9.5, 0.55, 1.9], [-6.6, 0.75, 1.5], [-3, 1.9, -5.5], [-0.5, 2.2, -5.5], { fov: 44, ap: 0.3, e: (x) => x }), ({ t, cam }) => {
    coast.atm.set(M.dusk, V(-4, 1, 0), 12);
    coast.petals.update(t, V(cam.position.x + 3, 2.2, -1), 1);
  }, { rays: 0.7 }, { k: "whip", d: 0.4 });

  add(31.25, 33.05, field, mv([2.35, 1.55, 8.9], [1.9, 1.7, 8.0], [0.75, 2.15, 1], [0.6, 2.2, 1], { fov: 42, ap: 0.5, f: 3.6, e: (x) => x }), () => {
    field.atm.set(M.dusk, V(0, 1, 2), 12);
  }, { rays: 0.75 }, { k: "whip", d: 0.4 });

  add(33.05, 37.6, isle, mv([37, 7.2, 60], [35.4, 8.6, 57], [19.4, 11.4, 0], [19, 12.5, 0], { fov: [38, 36], ap: 0.1 }), ({ t }) => {
    isle.atm.set(mixMood(M.dusk, M.duskLate, 0.3), V(18, 4, 8), 34);
    isle.windows(0.5);
    isle.house.window(0.2);
    isle.title.visible = true;
    isle.title.position.set(14.8, 25.2, -16);
    isle.title.rotation.y = 0.27;
    const m = (isle.title.material as THREE.ShaderMaterial).uniforms;
    m.uP.value = clamp((t - 33.2) / 1.5);
    m.uO.value = ss(37.1, 37.9, t);
  }, { rays: 0.6, bloom: 1.05 }, { k: "whip", d: 0.36 });

  /* ---------------------------------------------------------------- first bottle: dusk */
  const wallJar = (type: number, o: Partial<JarState> = {}) => {
    coast.jars!.set(0, { x: -0.2, y: 1.04, z: -3.72, s: 0.8, type, ry: 0.4, ...o });
  };
  add(37.6, 43.9, coast, (_u, s) => {
    const x = -9.4 + s * 0.66;
    return { p: V(x + 1.5 - s * 0.1, 1.12, 2.7), l: V(x + 0.55, 1.02, -3), fov: 33, ap: 0.55, f: 4.4 };
  }, ({ t, s, cam }) => {
    coast.atm.set(M.dusk, V(-7, 1, 0), 11);
    coast.petals.update(t, V(cam.position.x, 2, -1.5), 0.9);
    K(coast).show(t, cam, { x: -9.4 + s * 0.66, z: -1.75, y: 0.06, ground: 0.06, clip: "read", walk: 1.5, wind: 1.1, lean: 0.03 });
  }, { rays: 0.6 }, { k: "dissolve", d: 0.9 });

  // 「一緒に帰ろう」 — she calls out from the sea wall
  add(43.9, 47.4, coast, mv([-1.35, 1.62, 2.1], [-1.15, 1.32, 1.2], [-2.1, 1.42, -3.1], [-1.95, 1.5, -3.1], { fov: [40, 35], ap: 0.4 }), ({ t, s, cam }) => {
    coast.atm.set(M.dusk, V(-2, 1, -2), 10);
    const w = W(coast).show(t, cam, { x: -1.05, z: -3.72, y: 1.02, ground: 1.02, keys: [[43, "back"], [44.15, "thin"], [44.3, "wave"], [45.7, "right"], [46.9, "smile"]], wind: 1.3, roll: Math.sin(t * 0.9) * 0.02, lit: 0.9 });
    w.light(0, V(-1.0, 1.5, -3.3), "#ff9a4a", 0.8, 1.3);
    const x = lerp(-4.3, -2.6, eo(s / 2.7));
    K(coast).show(t, cam, { x, z: -2.35, y: 0.06, ground: 0.06, keys: [[43, "read"], [44.9, "idle"], [45.7, "lookR"], [46.7, "shy"]], walk: s < 2.6 ? 1.7 : 0, wind: 1.1 });
    wallJar(J.empty);
  }, { rays: 0.6 }, { k: "dissolve", d: 0.4 });

  // カバンで顔を隠しながら — she hides behind her school bag, then peeks out
  add(47.4, 51.0, coast, mv([-2.3, 1.55, 0.5], [-2.2, 1.28, 0.1], [-2.55, 1.15, -2.9], [-2.55, 1.06, -2.9], { fov: [34, 30], ap: 0.6 }), ({ t, cam }) => {
    coast.atm.set(M.dusk, V(-2.5, 1, -2.5), 8);
    const k = ss(48.9, 50.4, t);
    K(coast).show(t, cam, { x: -2.55, z: -2.9, y: 0.06, ground: 0.06, keys: [[47, "idle"], [49.3, "shy"], [50.2, "smile"]], wind: 1.1, head: -0.05 + 0.12 * k });
    coast.bag.visible = true;
    coast.bag.position.set(-2.55, 1.0 - k * 0.5, -2.56);
    coast.bag.rotation.set(0.1 - k * 0.3, Math.atan2(cam.position.x + 2.55, cam.position.z + 2.56), -k * 0.12);
    coast.bag.scale.setScalar(1.06 - k * 0.22);
    const w = W(coast).show(t, cam, { x: -1.15, z: -3.66, y: 1.02, ground: 1.02, keys: [[47, "thin"], [48.1, "right"], [49.6, "smile"]], wind: 1.2, lit: 0.88 });
    w.light(0, V(-2.1, 1.3, -2.6), "#ff9a4a", 0.65, 1.4);
  }, { rays: 0.5 }, { k: "dissolve", d: 0.35 });

  // she shows how it is done: line the bottle up with the sun, wait
  const align = (sun: P3, jp: THREE.Vector3, off: P3, dist: number, u: number, e = esin(u * 1.35)) => {
    const d = V(...sun).normalize();
    const a = jp.clone().addScaledVector(d, -dist);
    return a.add(V(...off).multiplyScalar(1 - e));
  };
  const jarC = V(-0.2, 1.3, -3.72);
  // the first lesson: line the bottle up with the sun and wait
  add(51.0, 54.8, coast, (u) => ({ p: align(M.dusk.sun, jarC, [1.5, 0.3, 0.85], 1.9, u), l: V(-0.78, 1.2, -3.55), fov: 46, ap: 0.5, f: 2.2 }), ({ t, cam }) => {
    coast.atm.set(M.dusk, V(-0.5, 1, -2.5), 7);
    W(coast).show(t, cam, { x: -1.05, z: -3.15, y: 0.06, ground: 0.06, clip: "side", wind: 1.1, head: -0.05 });
    const k = ss(52.4, 54.0, t);
    wallJar(k > 0 ? J.dusk : J.empty, { fill: k * 1.02, glow: 0.8 + k * 0.45 });
    W(coast).light(0, V(-0.35, 1.4, -3.1), "#ff9a4a", 1.1 * k, 1.1);
    K(coast).show(t, cam, { x: -1.72, z: -2.75, y: 0.06, ground: 0.06, keys: [[51, "lookR"], [53.2, "smile"]], wind: 1 });
  }, { rays: 0.9, bloom: 1.1 }, { k: "dissolve", d: 0.4 });

  // 本当はとても嬉しかったよ — and hands it over
  add(54.8, 58.4, coast, mv([0.95, 1.1, 0.2], [0.3, 1.02, -0.2], [-1.35, 1.0, -2.9], [-1.2, 1.03, -2.9], { fov: [34, 31], ap: 0.55 }), ({ t, cam }) => {
    coast.atm.set(M.dusk, V(-0.5, 1, -2.5), 7);
    coast.petals.update(t, V(-0.5, 1.8, -1.6), 1);
    const w = W(coast).show(t, cam, { x: -0.85, z: -3.05, y: 0.06, ground: 0.06, keys: [[54, "side"], [55.25, "thin"], [55.42, "smile"], [56.55, "offer"]], wind: 1.1 });
    hold(coast, 0, w, t > 56.55 ? { type: J.dusk, dx: 0.52, dy: 0.62, dz: 0.3, glow: 0.95 } : { type: J.dusk, glow: 0.9 });
    K(coast).show(t, cam, { x: -1.9, z: -2.6, y: 0.06, ground: 0.06, keys: [[54, "smile"], [56.3, "curtsy"], [57.3, "smile"]], wind: 1.1, head: 0.05 * ss(56, 57, t) });
  }, { rays: 0.5 }, { k: "cut", d: 0 });

  add(58.4, 62.0, coast, mv([-1.35, 1.2, -0.05], [-1.62, 1.16, -0.35], [-2.62, 1.06, -2.15], [-2.62, 1.08, -2.15], { fov: [31, 28], ap: 0.75 }), ({ t, cam }) => {
    coast.atm.set(M.dusk, V(-2.5, 1, -2), 7);
    coast.motes.update(t, V(-2.4, 1.4, -1.6), 1);
    const c = K(coast).show(t, cam, { x: -2.65, z: -2.15, y: 0.06, ground: 0.06, keys: [[58, "idle"], [59.35, "shy"]], wind: 1, head: 0.06 * ss(59.2, 60, t) });
    c.light(0, V(-1.75, 1.0, -1.5), "#ff9a4a", 1.5, 1.4);
  }, { rays: 0.4 });

  const walkMood = (t: number) => (t < 66 ? mixMood(M.dusk, M.duskLate, ss(62.6, 66, t)) : mixMood(M.duskLate, M.blue, ss(66, 70.5, t)));
  add(62.0, 69.2, coast, (_u, s) => {
    const x = -4.5 + s * 0.74;
    return { p: V(x + 4.3 + s * 0.05, 1.02 + s * 0.03, -0.55), l: V(x, 1.02, -1.05), fov: 34, ap: 0.5, f: 4.2 };
  }, ({ t, s, cam }) => {
    const x = -4.5 + s * 0.74;
    coast.atm.set(walkMood(t), V(x, 1, -1), 10);
    coast.lamps((i) => clamp((t - toStage(q(toReal(63.4 + (7.6 - i) * 0.45 + 1.2)))) * 5));
    const w = W(coast).show(t, cam, { x, z: -1.62, y: 0.02, clip: "smile", keys: [[61, "smile"], [64.6, "idle"], [66.9, "smile"]], walk: 1.55, wind: 0.9 });
    hold(coast, 0, w, { type: J.dusk, glow: 1.1 });
    const c = K(coast).show(t + 0.31, cam, { x: x + 0.12, z: -0.5, y: 0.02, clip: "idle", keys: [[61, "idle"], [66.4, "smile"]], walk: 1.55, wind: 0.9 });
    c.light(0, V(x + 0.6, 0.9, -1.2), "#ff9a4a", 1.0, 1.3);
    if (t > 64) coast.motes.update(t, V(x + 1, 1.2, -1), ss(64, 66, t));
  }, { rays: 0.3, bloom: 1.1 }, { k: "dissolve", d: 0.6 });

  add(69.2, 72.9, isle, mv([13, 8.5, 34], [22, 9.5, 28], [13, 2.6, 4], [27, 7.6, 6], { fov: 38, ap: 0.32 }), ({ t }) => {
    isle.atm.set(mixMood(M.duskLate, M.blue, ss(69.2, 72.6, t)), V(18, 4, 8), 26);
    isle.windows(0.65 + 0.35 * ss(69.4, 72, t));
    isle.lamps(6 + ((t - 69.2) / 3.3) * 18);
    fireAt(isle, t, 0.8);
    isle.petals.update(t * 1.3, V(22, 7, 10), 0.5);
  }, { bloom: 1.0 }, { k: "dissolve", d: 0.7 });

  add(72.9, 76.5, lamp, mv([0.35, 0.42, 3.55], [0.12, 0.62, 3.3], [0, 1.6, 0], [0, 2.25, 0], { fov: [50, 46], ap: 0.35 }), ({ t, cam }) => {
    lamp.atm.set(mixMood(M.blue, M.duskLate, 0.35), V(0, 1, 0), 7);
    lamp.fix(() => 0);
    lamp.sill(0);
    W(lamp).show(t, cam, { x: 0.82, z: 1.35, y: 0.04, ground: 0.04, clip: "back", wind: 0.4, s: 0.96 });
    K(lamp).show(t, cam, { x: -0.92, z: 1.5, y: 0.04, ground: 0.04, clip: "lookR", wind: 0.4, s: 0.96 });
  }, { rays: 0.5, vignette: 0.6 }, { k: "dissolve", d: 0.6 });

  const popB = beatsIn(76.92, 80.4).map(toStage);
  add(76.5, 80.1, lamp, mv([-1.6, 2.05, 3.6], [-0.7, 1.75, 3.35], [0.1, 1.15, -1.2], [0.1, 1.2, -1.2], { fov: [54, 49], ap: 0.25 }), ({ t, cam }) => {
    lamp.atm.set(mixMood(M.blue, M.duskLate, 0.25), V(0, 1, 0), 7);
    lamp.fix((i) => clamp((t - (popB[i] ?? 78)) / 0.42));
    lamp.string(ss(78.1, 79.4, t), t);
    lamp.lampOn(ss(78, 78.4, t));
    lamp.sill(0);
    const j = back(t, 2.2);
    const up = t > 79 ? j * 0.42 : 0;
    W(lamp).show(t, cam, { x: 1.55, z: -0.4, y: 0.09 + up, ground: 0.09, fill: 0.34, keys: [[76, "idle"], [77.3, "offer"], [78.9, "hop"]], wind: 0.4 });
    K(lamp).show(t, cam, { x: -1.35, z: -0.1, y: 0.09 + up * 0.8, ground: 0.09, fill: 0.34, keys: [[76, "idle"], [77.7, "smile"], [78.9, "hop"]], wind: 0.4 });
  }, { bloom: 1.2 });

  add(80.1, 84.15, lamp, mv([0.5, 1.72, -6.1], [0.16, 1.52, -5.35], [0, 1.36, -3.4], [0, 1.36, -3.4], { fov: [34, 30], ap: 0.75, f: [2.4, 1.65] }), ({ t, cam }) => {
    lamp.atm.set(M.blue, V(0, 1, -2.5), 6);
    lamp.string(1, t);
    lamp.lampOn(1);
    const set = eback0((t - 80.4) / 0.9);
    lamp.jars!.set(0, { x: 0, y: 1.1 + (1 - set) * 0.75, z: -3.72, s: 0.74, type: J.dusk, glow: 1.15 });
    const w = W(lamp).show(t, cam, { x: 0.62, z: -2.72, y: 0.12, ground: null, keys: [[80, "idle"], [82, "smile"]], wind: 0.3, head: 0.06 });
    const c = K(lamp).show(t, cam, { x: -0.62, z: -2.72, y: 0.12, ground: null, keys: [[80, "idle"], [82.5, "smile"]], wind: 0.3, head: -0.06 });
    w.light(0, V(0.05, 1.45, -3.6), "#ff9a4a", 2.0, 1.2);
    c.light(0, V(-0.05, 1.45, -3.6), "#ff9a4a", 2.0, 1.2);
  }, { bloom: 1.2, vignette: 0.55 }, { k: "dissolve", d: 0.5 });

  /* ---------------------------------------------------------------- waiting for the first light */
  add(84.15, 88.2, isle, mv([33.6, 13.2, 24], [32.4, 13.9, 20.5], [28, 13.2, 7], [28, 13.4, 7], { fov: [38, 34], ap: 0.2 }), ({ t }) => {
    isle.atm.set(mixMood(M.blue, M.night, 0.7), V(27, 8, 8), 20);
    isle.house.window(1);
    isle.house.lamp(0.09 + 0.01 * Math.sin(t * 3), "#ffb566");
    isle.windows(0.9);
    isle.lamps(22);
  }, { bloom: 1.2, vignette: 0.55 }, { k: "dissolve", d: 1 });

  const rail = (t: number, cam: THREE.PerspectiveCamera, m: Mood, w: Partial<Pose>, c: Partial<Pose>, gap = 0.6) => {
    lamp.atm.set(m, V(0, 1, -4.5), 7);
    lamp.string(1, t);
    lamp.lampOn(1);
    const ww = W(lamp).show(t, cam, { x: gap, z: -4.85, y: 0, clip: "idle", wind: 0.8, ...w });
    const cc = K(lamp).show(t, cam, { x: -gap, z: -4.85, y: 0, clip: "idle", wind: 0.8, ...c });
    for (const a of [ww, cc]) a.light(1, V(0, 2.4, -3.0), "#ffb070", 1.0, 2.2);
    return [ww, cc] as const;
  };
  add(88.2, 91.4, lamp, mv([-2.1, 1.25, -8.7], [-0.5, 1.1, -8.3], [0.1, 1.4, -4.6], [0.1, 1.32, -4.6], { fov: [44, 39], ap: 0.38, roll: [0.05, -0.02] }), ({ t, cam }) => {
    lamp.sill(2, (i) => ({ glow: 0.5 + 0.3 * Math.sin(t * 2 + i) }));
    // 冒険もいろいろしたね — the hideout fills up with play
    W(lamp).show(t, cam, { x: 0.78, z: -4.4, y: 0.09 + back(t, 2.2) * 0.5, ground: 0.09, keys: [[88, "hop"], [89.3, "spin"], [90.4, "hop"]], wind: 0.7, fill: 0.34 });
    K(lamp).show(t, cam, { x: -0.72, z: -4.75, y: 0.09 + back(t + 0.22, 2.2) * 0.45, ground: 0.09, keys: [[88, "hop"], [89.7, "hop"], [90.9, "heart"]], wind: 0.7, fill: 0.34 });
    for (const a of [W(lamp), K(lamp)]) a.light(1, V(0, 2.3, -3.6), "#ffb070", 0.9, 2.4);
    lamp.sparks.update(t, V(0, 1.7, -5.2), 0.7);
    lamp.lampOn(0.55);
  }, { bloom: 1.0, vignette: 0.55 }, { k: "dissolve", d: 0.5 });

  add(91.4, 94.5, lamp, mv([1.15, 1.12, -7.9], [0.85, 1.16, -7.5], [0.05, 1.42, -4.85], [0.03, 1.44, -4.85], { fov: [31, 28], ap: 0.45, roll: [0.02, -0.01] }), ({ t, cam }) => {
    lamp.sill(1);
    const [w] = rail(t, cam, M.night, { keys: [[91, "idle"], [92.3, "smile"]], roll: 0.05 * ss(92.2, 93.2, t), x: 0.5, y: 0.34, ground: null, wind: 1.1 }, { keys: [[91, "idle"], [93.2, "smile"]], head: 0.05 * ss(91.8, 92.6, t), roll: -0.04 * ss(92.6, 93.6, t), x: -0.5, y: 0.34, ground: null, wind: 1.1 }, 0.5);
    hold(lamp, RIM_N + 1, w, { type: J.empty });
  }, { bloom: 1.2, vignette: 0.52 }, { k: "dissolve", d: 0.5 });

  const F0 = 97.88;
  add(94.5, 97.88, isle, (_u, _s, t) => {
    const k = clamp((t - (F0 - 1.5)) / 1.5);
    const e = 1 - Math.pow(1 - k, 2.2);
    return { p: V(33, 2.4, 60), l: V(lerp(17, 15, ss(94.5, 97, t)), lerp(7, 24, e), -2), fov: 46, ap: 0.08 };
  }, ({ t }) => {
    isle.atm.set(M.night, V(18, 6, 8), 34);
    isle.house.lamp(0.06, "#ffb566");
    isle.windows(0.8);
    isle.lamps(22);
    fireAt(isle, t);
  }, { bloom: 1.1, vignette: 0.55 }, { k: "dissolve", d: 0.5 });

  /* ---------------------------------------------------------------- second bottle: fireworks */
  add(97.88, 101.7, isle, mv([33, 2.4, 60], [31.5, 5.0, 60], [15, 24, -2], [11, 19, -2], { fov: [50, 60], ap: 0.06, e: eo }), ({ t }) => {
    isle.atm.set(M.fest, V(12, 6, 8), 36);
    isle.windows(1);
    isle.lamps(22);
    fireAt(isle, t);
  }, ({ t }) => ({ bloom: 1.2 + 0.6 * Math.exp(-(t - F0) * 3), shake: Math.exp(-(t - F0) * 3) * 0.8 }));

  const run = (t: number, a: number, z0: number, v: number) => z0 + (t - a) * v;
  add(101.7, 105.3, fest, (_u, s) => ({ p: V(0.55 - s * 0.12, 1.12, -4.4 + s * 2.1), l: V(0, 1.18, -8.4 + s * 2.1), fov: 42, ap: 0.5, f: 3.9, roll: Math.sin(s * 1.5) * 0.025 }), ({ t, s, cam }) => {
    fest.atm.set(M.fest, V(0, 1, -6), 12);
    fireAt(fest, t, 0.62);
    const z = run(t, t - s, -8.4, 2.1);
    const w = W(fest).show(t, cam, { x: 0.62, z, y: back(t, 2.2) * 0.3, clip: "hop", walk: 2.2, wind: 1.7 });
    const c = K(fest).show(t + 0.23, cam, { x: -0.62, z: z - 0.25, y: back(t + 0.23, 2.2) * 0.24, clip: "hop", walk: 2.2, wind: 1.7 });
    for (const a of [w, c]) a.light(1, V(a.g.position.x * 0.4, 2.9, z + 1), "#ffb070", 1.5, 2.3);
  }, { bloom: 1.15, shake: 0.5 }, { k: "whip", d: 0.36 });

  add(105.3, 108.9, fest, mv([-1.5, 1.2, 6.6], [0.2, 1.12, 6.0], [0.3, 1.0, 1.8], [0.75, 1.0, 1.6], { fov: 36, ap: 0.55 }), ({ t, cam }) => {
    fest.atm.set(M.fest, V(0.5, 1, 2), 8);
    fireAt(fest, t, 0.62);
    const li: [Actor, Partial<Pose>][] = [
      [fest.actors[3], { x: 2.6, z: 1.0, keys: [[105, "smile"], [106.6, "thumb"]] }],
      [fest.actors[2], { x: 1.6, z: 1.7, keys: [[105, "idea"], [106.2, "hop"], [107.9, "wink"]], y: t > 106.2 && t < 107.9 ? back(t, 2.2) * 0.35 : 0 }],
      [W(fest), { x: 0.5, z: 2.1, keys: [[105, "eat"], [108, "smile"]] }],
      [K(fest), { x: -0.62, z: 2.0, keys: [[105, "idle"], [107, "smile"]], head: 0.05 }],
    ];
    li.forEach(([a, p]) => a.show(t, cam, { wind: 0.6, ground: 0.03, ...p }).light(1, V(1, 2.6, 2.8), "#ffb070", 1.5, 2.4));
  }, { bloom: 1.1 }, { k: "whip", d: 0.36 });

  add(108.9, 112.5, coast, mv([0.7, 0.4, 0.9], [-0.1, 0.5, 0.2], [0, 2.7, -3.6], [0, 3.0, -3.6], { fov: [52, 56], ap: 0.15 }), ({ t, cam }) => {
    coast.atm.set(M.fest, V(0, 1, -2.5), 7);
    coast.lamps(() => 0.35);
    fireAt(coast, t, 1.15);
    const j = back(t, 1.115);
    W(coast).show(t, cam, { x: 0.82, z: -3.0, y: 0.06 + j * 0.85, ground: 0.06, clip: "hop", wind: 1.6 });
    K(coast).show(t + 0.1, cam, { x: -0.82, z: -3.0, y: 0.06 + back(t + 0.18, 1.115) * 0.72, ground: 0.06, clip: "hop", wind: 1.6 });
  }, { bloom: 1.2, shake: 0.4 }, { k: "cut", d: 0 });

  add(110.7, 112.5, coast, mv([-0.9, 0.95, 3.4], [-0.4, 0.9, 2.9], [0.05, 1.85, -3.2], [0.05, 1.95, -3.2], { fov: [36, 33], ap: 0.3, roll: [0.08, 0.03] }), ({ t, cam }) => {
    coast.atm.set(M.fest, V(0, 1, -2.5), 7);
    coast.lamps(() => 0.35);
    fireAt(coast, t, 1.1);
    W(coast).show(t, cam, { x: 0.8, z: -3.0, y: 0.06 + back(t, 1.115) * 0.8, ground: 0.06, clip: "hop", wind: 1.6 });
    K(coast).show(t + 0.1, cam, { x: -0.7, z: -3.0, y: 0.06 + back(t + 0.18, 1.115) * 0.7, ground: 0.06, clip: "hop", wind: 1.6 });
  }, { bloom: 1.2, shake: 0.4 });

  add(112.5, 116.1, coast, (u) => ({ p: align([-0.12, 0.2, -1], jarC, [-0.9, 0.0, 0.35], 1.7, u), l: V(-0.2, 1.36, -3.72), fov: [36, 32][0] - u * 4, ap: 1.0, f: 1.62 }), ({ t, cam }) => {
    coast.atm.set(M.fest, V(0, 1, -2.5), 7);
    fireAt(coast, t, 1.1);
    const k = ss(112.9, 115.2, t);
    wallJar(k > 0.01 ? J.fire : J.empty, { fill: k * 1.02, glow: 0.9 + k * 0.5 });
    coast.motes.update(t * 2.4, V(-0.2, 1.9 + cam.position.y * 0, -3.6), 1.5);
  }, { bloom: 1.35 }, { k: "dissolve", d: 0.4 });

  const face = (st: Coast, a: Actor, t: number, cam: THREE.PerspectiveCamera, x: number, p: Partial<Pose>) => {
    st.atm.set(M.fest, V(x, 1, -2.5), 6);
    st.lamps(() => 0.5);
    fireAt(st, t, 0.95);
    return a.show(t, cam, { x, z: -2.6, y: 0.06, ground: 0.06, wind: 0.9, ...p });
  };
  add(116.1, 119.7, coast, mv([-0.9, 1.3, -0.55], [-0.62, 1.24, -0.75], [-0.42, 1.06, -2.6], [-0.4, 1.09, -2.6], { fov: [30, 27], ap: 0.95 }), ({ t, cam }) => {
    const c = face(coast, K(coast), t, cam, -0.35, { keys: [[116, "idle"], [118.0, "smile"]], head: -0.07 * ss(117.6, 118.3, t) });
    hold(coast, 0, c, { type: J.fire, glow: 1.2, dy: 0.55, s: 0.38 });
  }, { bloom: 1.2 }, { k: "dissolve", d: 0.35 });
  add(119.7, 123.3, coast, mv([1.0, 1.26, -0.55], [0.72, 1.2, -0.75], [0.45, 1.12, -2.6], [0.45, 1.14, -2.6], { fov: [29, 26], ap: 0.95 }), ({ t, cam }) => {
    face(coast, W(coast), t, cam, 0.42, { keys: [[119, "idle"], [120.55, "smile"], [121.5, "wave"]], head: 0.06 * ss(120.3, 121, t) });
  }, { bloom: 1.2 });

  const thru = path([-52, 20, 34], [-28, 25, 14], [-6, 29, 2], [16, 28, 2], [36, 25, 16], [50, 20, 34]);
  add(123.3, 126.9, isle, (u) => ({ p: thru(u * 0.86 + 0.05), l: V(lerp(-4, 14, u), lerp(20, 15, u), lerp(-26, -8, u)), fov: 54, ap: 0.06, roll: lerp(0.12, -0.16, u) }), ({ t }) => {
    isle.atm.set(M.fest, V(8, 6, 8), 36);
    isle.windows(1);
    isle.lamps(22);
    fireAt(isle, t, 1.1);
  }, { bloom: 1.25, shake: 0.3 }, { k: "zoom", d: 0.5, tint: "#ffb0d0" });

  add(126.9, 130.9, isle, mv([-6, 5, 66], [-7.5, 6.6, 60], [-9, 22, 2], [-11, 25, 2], { fov: [52, 46], ap: 0.06, e: eo }), ({ t }) => {
    isle.atm.set(M.fest, V(8, 6, 8), 36);
    isle.windows(1);
    isle.lamps(22);
    isle.house.window(1);
    fireAt(isle, t, 1.05);
  }, { bloom: 1.2 });

  add(128.75, 130.9, isle, mv([16, 9, 64], [16.4, 10.5, 58], [15.5, 25, 4], [16.6, 26.5, 4], { fov: [46, 42], ap: 0.05, e: eo }), ({ t }) => {
    isle.atm.set(M.fest, V(12, 6, 8), 36);
    isle.windows(1);
    isle.lamps(22);
    isle.house.window(1);
    fireAt(isle, t, 1.05);
  }, { bloom: 1.2, shake: 0.3 }, { k: "zoom", d: 0.36, tint: "#a8c8ff" });

  add(130.9, 133.8, lamp, mv([-0.9, 1.45, -8.9], [-0.4, 1.35, -8.2], [0, 1.1, -4.8], [0, 1.08, -4.8], { fov: [32, 29], ap: 0.55 }), ({ t, cam }) => {
    lamp.sill(1);
    const [w, c] = rail(t, cam, M.fest, { keys: [[130, "idle"], [132, "smile"]], roll: 0.05 * ss(131.4, 132.4, t), x: 0.5 }, { clip: "smile", roll: -0.05 * ss(131.4, 132.4, t), x: -0.5 });
    const gold = Math.exp(-Math.max(0, t - 131) * 0.8);
    lamp.atm.u.uFlash.value.setRGB(0.9 * gold, 0.62 * gold, 0.3 * gold);
    hold(lamp, RIM_N + 1, c, { type: J.fire, glow: 1.15 });
    w.light(0, V(0, 0.9, -5.6), JCOL[1], 1, 1.3);
    lamp.sparks.update(t, V(0, 1.6, -6.4), 0.8);
  }, { bloom: 1.25, vignette: 0.5 }, { k: "dissolve", d: 0.6 });

  /* ---------------------------------------------------------------- third bottle: noon */
  add(133.8, 137.6, field, (u) => {
    const k = eio(u * 1.02);
    return { p: V(lerp(1.0, -0.5, k), lerp(1.95, 4.1, k) + Field.h(1, 5), lerp(6.15, 11.2, k)), l: V(lerp(1.0, 0.2, k), lerp(1.92, 2.6, k) + Field.h(1, 5), lerp(5, -10, k)), fov: lerp(32, 46, k), ap: lerp(0.9, 0.14, k), f: lerp(1.1, 9, k) };
  }, ({ t, cam, u }) => {
    field.atm.set(mixMood(M.noon, M.dusk, 0.28 * u), V(0, 1, 0), 15);
    // 太陽と月 仲良くして
    field.moon.visible = true;
    field.moon.position.set(15, 14, -88);
    field.moon.scale.setScalar(6.5);
    field.mu.uK.value = 0.5;
    const z = -5;
    W(field).show(t, cam, { x: Field.path(z) + 0.5, z, y: Field.h(0, z), ground: Field.h(0, z), keys: [[133, "hop"], [135.6, "wave"]], walk: 2 });
    K(field).show(t, cam, { x: Field.path(z) - 0.5, z: z - 0.6, y: Field.h(0, z), ground: Field.h(0, z), keys: [[133, "smile"], [135.4, "hop"]], walk: 2 });
  }, { bloom: 0.8, vignette: 0.32 }, { k: "glow", d: 0.9, tint: "#fff0c0" });

  add(137.6, 141.2, field, (_u, s) => {
    const z = -9 + s * 2.3;
    return { p: V(Field.path(z + 4.1) + 0.35, 1.25 + Field.h(0, z + 4), z + 4.1), l: V(Field.path(z), 1.12 + Field.h(0, z), z), fov: 38, ap: 0.42, f: 4, roll: Math.sin(s * 2) * 0.02 };
  }, ({ t, s, cam }) => {
    field.atm.set(M.noon, V(0, 1, -4), 12);
    const z = -9 + s * 2.3;
    const y = Field.h(Field.path(z), z);
    W(field).show(t, cam, { x: Field.path(z) + 0.45, z, y: y + back(t, 2.2) * 0.26, ground: y, keys: [[137, "hop"], [139.5, "wave"]], walk: 2.2, wind: 1.7 });
    const z2 = z - 0.75;
    K(field).show(t + 0.2, cam, { x: Field.path(z2) - 0.5, z: z2, y: y + back(t + 0.2, 2.2) * 0.2, ground: y, keys: [[137, "smile"], [139, "hop"]], walk: 2.2, wind: 1.7 });
  }, { bloom: 0.8, vignette: 0.32, shake: 0.5 }, { k: "whip", d: 0.36 });

  add(141.2, 144.7, field, (u) => {
    const a = lerp(-0.5, 0.75, esin(u));
    return { p: V(Math.sin(a) * 4.8 - 0.6, lerp(5.6, 3.4, esin(u)), Math.cos(a) * 4.8 - 2.6), l: V(-0.7, 1.0, -2.6), fov: 40, ap: 0.4 };
  }, ({ t, cam }) => {
    field.atm.set(M.noon, V(0, 1, -2), 10);
    const x = Field.path(-2.6);
    const y = Field.h(x, -2.6);
    const sp = ["idle", "thin", "side", "backThin", "back", "backThin", "thin"][Math.floor(((t - 141) * 9) % 7)];
    W(field).show(t, cam, { x: x + 0.72, z: -2.6, y, ground: y, clip: t < 143 ? sp : "smile", yaw: turn(cam, -0.6, -2.6), wind: 2.2 });
    K(field).show(t, cam, { x: x - 0.72, z: -2.6, y, ground: y, keys: [[141, "curtsy"], [143, "smile"]], yaw: turn(cam, -0.6, -2.6), wind: 1.6 });
    const k = ss(142.6, 143.9, t);
    field.jars!.set(0, { x, y: y + 0.02 + 0.5 * k, z: -2.2, s: 0.72, type: k > 0.01 ? J.noon : J.empty, fill: k * 1.03, glow: 1.05, ry: t });
  }, { bloom: 0.9, vignette: 0.32 }, { k: "dissolve", d: 0.4 });

  add(144.7, 148.35, pier, mv([-3.9, 1.15, -21.2], [-2.9, 1.0, -20.9], [0.05, 0.85, -16.4], [0.05, 0.88, -16.4], { fov: [38, 34], ap: 0.35 }), ({ t, cam }) => {
    pier.atm.set(M.noon, V(0, 0, -15), 9);
    W(pier).show(t, cam, { x: 0.6, z: -16.3, clip: "smile", keys: [[144, "smile"], [146.5, "idle"], [147.4, "eat"]], wind: 0.9, roll: Math.sin(t * 1.4) * 0.03 });
    K(pier).show(t, cam, { x: -0.6, z: -16.3, keys: [[144, "read"], [147, "smile"]], wind: 0.9, roll: Math.sin(t * 1.4 + 1) * 0.03 });
    pier.jars!.set(0, { x: 0.35, y: 0, z: -16.95, s: 0.6, type: J.noon, glow: 1 });
  }, { bloom: 0.8, vignette: 0.34 }, { k: "dissolve", d: 0.6 });

  add(148.35, 151.95, pier, mv([1.55, 1.25, -13.3], [1.2, 1.2, -13.6], [0.0, 1.12, -16.4], [-0.1, 1.14, -16.4], { fov: [32, 29], ap: 0.4, f: [3.4, 3] }), ({ t, cam }) => {
    pier.atm.set(mixMood(M.noon, M.pale, ss(149.6, 152.6, t)), V(0, 0, -15), 7);
    W(pier).show(t, cam, { x: 0.32, z: -16.4, keys: [[148, "smile"], [149.7, "idle"], [150.9, "sad"]], wind: 1.1 });
    // something very large breathes, far out
    pier.whale.g.visible = true;
    pier.whale.g.position.set(-21, -2.3 + 0.5 * Math.sin(t * 0.8), -62);
    pier.whale.g.scale.setScalar(1.25);
    pier.whale.update(t, 0, 0.5);
    pier.splash.update(t - 149.3, V(-15.5, 0.2, -62), 2.1, "#ffffff");
  }, { bloom: 0.8, vignette: 0.38 }, { k: "dissolve", d: 0.5 });

  add(151.95, 155.5, pier, mv([0, 0.62, -10.6], [0, 0.74, -11.6], [0, 0.86, -16], [0, 0.86, -16], { fov: 38, ap: 0.35 }), ({ t, cam }) => {
    pier.atm.set(M.pale, V(0, 0, -15), 8);
    W(pier).show(t, cam, { x: 1.35, z: -16, clip: "away", flip: true, wind: 1.2 });
    K(pier).show(t, cam, { x: -1.35, z: -16, clip: "away", wind: 1.2 });
    pier.jars!.set(0, { x: 0, y: 0, z: -15.7, s: 0.72, type: J.empty });
  }, { sat: 0.85, vignette: 0.45 }, { k: "dissolve", d: 0.5 });

  add(155.5, 159.1, pier, mv([-1.2, 1.15, -11.9], [-0.6, 1.1, -12.5], [0, 0.95, -16], [0, 0.95, -16], { fov: [36, 33], ap: 0.45 }), ({ t, cam }) => {
    pier.atm.set(mixMood(M.pale, M.noon, ss(156.6, 158.6, t)), V(0, 0, -15), 8);
    const w = W(pier).show(t, cam, { x: lerp(1.35, 0.78, eo((t - 155.9) / 0.9)), z: -16, keys: [[155, "away"], [155.95, "idle"], [156.4, "offer"]], flip: t < 155.95 || t > 156.4, walk: t > 155.95 && t < 156.7 ? 2 : 0, wind: 1.1 });
    K(pier).show(t, cam, { x: -0.72, z: -16, keys: [[155, "away"], [156.9, "shy"], [158, "heart"]], wind: 1.1 });
    hold(pier, 0, w, t > 156.4 ? { type: J.empty, dx: -0.52, dy: 0.62, dz: 0.3 } : { type: J.empty });
  }, { vignette: 0.38 });

  const LEAP = 161.55;
  const DIP = 162.55;
  add(159.1, 162.68, pier, (_u, _s, t) => {
    const k = ss(161.2, 162.6, t);
    return { p: V(6.2, lerp(0.75, 0.35, k), lerp(-17.2, -20.4, ss(159.1, 162.3, t))), l: V(0, lerp(1.0, 0.75, k), lerp(-14.2, -21.0, ss(159.3, 162.2, t))), fov: 44, ap: 0.25 };
  }, ({ t, cam }) => {
    pier.atm.set(M.noon, V(0, 0, -17), 9);
    const go = (a: Actor, d: number, dx: number, clip: string) => {
      const tt = t - d;
      const k = clamp((tt - 159.2) / (LEAP - 159.2));
      let z = lerp(-9.6, -18.1, k);
      let y = 0;
      if (tt > LEAP) {
        const f = (tt - LEAP) / (DIP - LEAP);
        z = lerp(-18.1, -21.4, f);
        y = 4.2 * f * (1 - f) * 1.05 + lerp(0, -1.6, f * f);
      }
      const air = tt > LEAP;
      a.show(t, cam, { x: dx, z, y, clip: air ? "hop" : clip, walk: air ? 0 : 3, wind: 2, lean: air ? 0 : 0.08, ground: z < -18.4 ? null : 0 });
    };
    go(W(pier), 0, 0.35, "side");
    go(K(pier), 0.3, -0.4, "lookR");
    pier.splash.update(t - DIP, V(0, -0.9, -21.4), 0.9, "#ffffff");
  }, { bloom: 0.85, vignette: 0.34, shake: 0.4 }, { k: "dissolve", d: 0.3 });

  /* ---------------------------------------------------------------- fourth bottle: the light below */
  const S2 = 162.68;
  add(162.68, 166.27, under, mv([0.6, -3.7, 6.6], [0, -3.0, 5.6], [0, -0.2, 0], [0, -2.0, 0], { fov: [58, 48], ap: 0.2, e: eo }), ({ t, cam }) => {
    under.atm.set(M.deep, V(0, -4, 0), 12);
    const f = eo((t - S2 + 0.1) / 2.6);
    under.splash.update((t - S2) * 0.7 + 0.05, V(0, 3.2, 0), 1.5);
    W(under).show(t, cam, { x: 0.8 + Math.sin(t) * 0.1, y: lerp(4.5, -2.7, f), z: 0.3, ground: null, clip: "hop", wind: 2.4, roll: lerp(0.7, 0.05, f) });
    K(under).show(t, cam, { x: -0.9, y: lerp(5.2, -2.8, f), z: 0, ground: null, clip: "hop", wind: 2.4, roll: lerp(-0.6, -0.05, f) });
    under.school(t, V(2, -4.5, -9), 7);
  }, ({ t }) => ({ bloom: 1.1, rays: 0.4, shake: Math.exp(-(t - S2) * 2.5) }), { k: "glow", d: 0.34, tint: "#d8ffff" });

  add(166.27, 169.85, under, (u) => {
    const a = lerp(-0.7, 0.85, u);
    return { p: V(Math.sin(a) * 6.2, -3.5 + u * 0.8, Math.cos(a) * 6.2), l: V(0, -2.6, 0), fov: 44, ap: 0.3 };
  }, ({ t, cam }) => {
    under.atm.set(M.deep, V(0, -4, 0), 12);
    under.school(t * 1.25, V(0, -2.5, 0), 3.3);
    W(under).show(t, cam, { x: 0.72, y: -3.2 + Math.sin(t * 1.3) * 0.18, z: 0, yaw: turn(cam, 0, 0), ground: null, keys: [[166, "hop"], [168, "smile"]], wind: 2, roll: Math.sin(t * 1.1) * 0.12 });
    const c = K(under).show(t, cam, { x: -0.72, y: -3.25 + Math.sin(t * 1.3 + 1) * 0.18, z: 0, yaw: turn(cam, 0, 0), ground: null, keys: [[166, "smile"], [168.4, "hop"]], wind: 2, roll: Math.sin(t * 1.1 + 2) * 0.12 });
    hold(under, 0, c, { type: J.sea, glow: 1.3, dy: -0.05, fill: ss(166.4, 168.6, t) * 1.03 });
  }, { bloom: 1.05, rays: 0.3 }, { k: "dissolve", d: 0.4 });

  add(169.85, 173.43, under, mv([-0.7, -3.9, 7.4], [0.7, -3.4, 7.0], [0, -2.4, -1], [0.3, -2.0, -2], { fov: [48, 52], ap: 0.12, f: 7.5 }), ({ t, s, cam }) => {
    under.atm.set(M.deep, V(0, -4, 0), 14);
    under.whale.g.visible = true;
    under.whale.g.scale.setScalar(1.55);
    under.whale.g.position.set(-19 + eo(s / 4.2) * 19, -0.6 + Math.sin(t) * 0.2, -7.4);
    under.whale.g.rotation.set(0.12, 0.12, 0.05);
    under.whale.update(t, 0.0, 0.8);
    W(under).show(t, cam, { x: 0.95, y: -4.1 + Math.sin(t * 1.3) * 0.12, z: 1.4, ground: null, keys: [[169, "back"], [172.0, "backThin"], [172.14, "side"], [172.3, "thin"], [172.42, "hop"]], wind: 1.8 });
    K(under).show(t, cam, { x: -0.7, y: -4.1 + Math.sin(t * 1.3 + 1) * 0.12, z: 1.5, ground: null, keys: [[169, "lookR"], [172.4, "hop"]], wind: 1.8 });
    under.school(t, V(-3, -5, -12), 7);
  }, { bloom: 1.05, rays: 0.35 }, { k: "dissolve", d: 0.45 });

  const ride = (w: { seat: (x: number, z: number, t: number) => THREE.Vector3; g: THREE.Object3D }, st: Stage, t: number, cam: THREE.PerspectiveCamera, a: Partial<Pose>, b: Partial<Pose>, xs = [1.7, 0.35], z = 0.25) => {
    const p = w.seat(xs[0], z, t);
    const o = w.seat(xs[1], z, t);
    const s = Math.min(1.25, w.g.scale.x);
    return [
      W(st).show(t, cam, { x: p.x, y: p.y - 0.06, z: p.z, s, ground: null, wind: 2, ...a }),
      K(st).show(t, cam, { x: o.x, y: o.y - 0.06, z: o.z, s, ground: null, wind: 2, ...b }),
    ] as const;
  };
  add(173.43, 177.45, under, (u, s) => ({ p: V(-2.2 + s * 0.6, -4.2 + ei(u) * 3.6 + s * 0.7, 9.4), l: V(0.6 + s * 0.6, -1.7 + ei(u) * 6 + s * 0.7, 0), fov: 48, ap: 0.12 }), ({ t, s, u, cam }) => {
    under.atm.set(M.deep, V(0, -2, 0), 14);
    under.whale.g.visible = true;
    under.whale.g.scale.setScalar(1.12);
    under.whale.g.position.set(-1 + s * 0.6, -3.6 + ei(u) * 7 + s * 0.7, 0);
    under.whale.g.rotation.set(0, 0, 0.34 + u * 0.22);
    under.whale.update(t * 1.25, 0.12 * u, 1.1);
    ride(under.whale, under, t * 1.25, cam, { clip: "hop", roll: 0.2 }, { clip: "hop", roll: 0.2 });
    under.school(t * 1.5, V(-2, -5 + s, -5), 6);
  }, ({ u }) => ({ bloom: 1.1 + u * 0.8, rays: 0.4 + u * 0.5, exposure: 1 + ei(u) * 0.45 }), { k: "dissolve", d: 0.4 });

  /* ---------------------------------------------------------------- solo: up and up */
  const S3 = 177.45;
  add(177.45, 181.9, isle, mv([38.5, 1.3, 76], [36.6, 2.4, 74.5], [31, 3.6, 52], [27.6, 8.4, 52], { fov: [46, 52], ap: 0.1, e: eo }), ({ t, cam }) => {
    isle.atm.set(M.dusk, V(20, 4, 28), 30);
    isle.windows(0.6);
    const k = (t - S3 + 0.12) / 4.6;
    isle.whale.g.visible = true;
    isle.whale.g.scale.setScalar(1.28);
    isle.whale.g.position.set(lerp(37, 21, k), -8.5 + 20 * Math.sin(clamp(k * 0.86) * Math.PI * 0.62), 53);
    isle.whale.g.rotation.set(0.1, Math.PI, 0);
    isle.whale.g.rotateZ(lerp(1.12, 0.3, k));
    isle.whale.update(t * 1.3, 0, 1);
    ride(isle.whale, isle, t * 1.3, cam, { clip: "hop" }, { clip: "hop" }, [1.7, 0.2], -0.25);
    isle.splash.update((t - S3) * 0.6 + 0.05, V(35, 0, 53), 3.4, "#ffdcc0");
  }, ({ t }) => ({ rays: 0.65, bloom: 1.05, shake: Math.exp(-(t - S3) * 2) * 1.2 }), { k: "glow", d: 0.4, tint: "#ffe0b8" });

  add(181.9, 186.4, sky, mv([10.5, -4.6, 13], [7.4, 1.4, 12.2], [1, -3, 0], [0.4, 1.0, 0], { fov: [52, 44], ap: 0.12 }), ({ t, u, cam }) => {
    sky.atm.set(mixMood(M.dusk, M.duskLate, u), V(0, 0, 0), 13);
    sky.whale.g.position.set(lerp(-7, 0, eo(u)), lerp(-15, 0, eo(u)), 0);
    sky.whale.g.rotation.z = lerp(0.95, 0.06, esin(u));
    sky.whale.update(t, 0, 1);
    ride(sky.whale, sky, t, cam, { clip: "hop", wind: 2.4 }, { clip: "hop", wind: 2.4 });
    sky.trail.update(t, V(-4, 0, 0), 0.4);
  }, { rays: 0.6, bloom: 1.05 }, { k: "glow", d: 0.6, tint: "#ffd0a8" });

  add(186.4, 188.9, sky, mv([11.6, 0.9, 5.6], [9.7, 1.5, 5.0], [3.2, 1.0, 0.3], [2.6, 1.35, 0.2], { fov: [42, 38], ap: 0.16 }), ({ t, u, cam }) => {
    sky.atm.aA = 1.35;
    sky.atm.set(mixMood(M.dusk, M.duskLate, 0.4 + 0.5 * u), V(1, 1, 0), 10);
    sky.whale.g.position.set(0, Math.sin(t * 0.8) * 0.2, 0);
    sky.whale.update(t, 0, 1);
    ride(sky.whale, sky, t, cam, { clip: "hop", wind: 2.6 }, { clip: "smile", wind: 2.6 });
    sky.dust.update(t * 1.5, V(0, 2, -4), 0.3);
  }, { rays: 0.35, bloom: 1.05, shake: 0.3 }, { k: "dissolve", d: 0.5 });

  add(188.9, 191.3, sky, mv([3.6, 2.6, 7.2], [0.2, 3.0, 6.6], [1.2, 2.15, 0], [0.9, 2.2, 0], { fov: 36, ap: 0.32 }), ({ t, u, cam }) => {
    sky.atm.aA = 1.35;
    sky.atm.set(mixMood(M.duskLate, M.blue, esin(u)), V(0, 1, 0), 9);
    sky.whale.g.position.set(0, Math.sin(t * 0.8) * 0.2, 0);
    sky.whale.update(t, 0.25 * u, 1);
    ride(sky.whale, sky, t, cam, { keys: [[186, "hop"], [188.9, "smile"]], wind: 2.4 }, { keys: [[186, "smile"], [187.9, "hop"]], wind: 2.4 });
    sky.dust.update(t * 1.5, V(0, 2, -4), 0.7 * u);
  }, { rays: 0.3, bloom: 1.05 }, { k: "dissolve", d: 0.6 });

  add(191.3, 195.9, sky, mv([1.5, -0.6, 34], [-1.5, 1.4, 31], [0, 6.2, 0], [0, 6.6, 0], { fov: [42, 39], ap: 0.05 }), ({ t, s, cam }) => {
    // 手紙を書くよ — a letter sets off with the wind
    sky.letter.visible = true;
    const lk = (t - 191.3) / 4.6;
    sky.letter.position.set(lerp(5.5, -6.5, lk), 5.2 + Math.sin(t * 0.7) * 0.6, 15 - lk * 2.5 + Math.sin(lk * 3) * 1.4);
    sky.letter.scale.setScalar(1.35);
    sky.letter.rotation.set(0.25 + Math.sin(t * 0.5) * 0.2, -lk * 2.2, Math.sin(t * 0.8) * 0.5);
    sky.atm.set(M.star, V(0, 3, 0), 14);
    sky.atm.u.uMilky.value = 1;
    sky.moon.visible = true;
    sky.moon.position.set(1, 12, -90);
    sky.moon.scale.setScalar(25);
    sky.mu.uK.value = 1;
    sky.whale.g.position.set(-15 + s * 5.2, 6.4 + Math.sin(s * 0.8) * 0.8, 0);
    sky.whale.g.rotation.z = 0.13;
    sky.whale.update(t, ss(0.6, 2.8, s), 1);
    sky.kids.forEach((k, i) => {
      k.g.visible = true;
      k.g.scale.setScalar(0.3 + i * 0.12);
      k.g.position.set(-24 + s * 5.4 - i * 4.4, 3.4 - i * 1.1 + Math.sin(t + i) * 0.5, 2 + i * 1.5);
      k.g.rotation.z = 0.18;
      k.update(t * 1.4 + i, ss(1, 3, s), 1);
    });
    ride(sky.whale, sky, t, cam, { clip: "hop" }, { clip: "hop" });
    sky.actors[2].show(t, cam, { x: 15 - s * 5.6, y: 13 - s * 0.7 + Math.sin(t * 2) * 0.3, z: 5, s: 2.6, clip: "fly", ground: null, wind: 0 });
    sky.trail.update(t, V(sky.whale.g.position.x - 8, 6, 0), 1.2 * ss(1, 3, s));
    sky.dust.update(t, V(0, 6, -6), 0.7);
  }, { bloom: 1.25, vignette: 0.42 }, { k: "ink", d: 0.8, tint: "#a8b8ff" });

  add(195.9, 200.3, sky, mv([3.0, 3.35, 4.9], [2.2, 3.1, 4.2], [0.95, 2.55, 0.1], [0.8, 2.5, 0.1], { fov: [35, 31], ap: 0.5 }), ({ t, cam }) => {
    sky.atm.set(M.star, V(0, 2, 0), 8);
    sky.atm.u.uMilky.value = 1.1;
    sky.atm.aA = 1.5;
    sky.atm.set(M.star, V(0, 2, 0), 8);
    sky.whale.update(t, 1, 0.8);
    const [, c] = ride(sky.whale, sky, t, cam, { keys: [[195, "smile"], [198, "idle"]], wind: 1.5 }, { keys: [[195, "idle"], [197.6, "smile"]], wind: 1.5 });
    hold(sky, 0, c, { type: J.star, fill: ss(196.4, 199, t) * 1.03, glow: 1.4, dy: 0.5 });
    sky.trail.update(t * 0.7, V(1, 3.4, 0.5), 1.1);
    sky.dust.update(t, V(0, 4, -6), 1);
  }, { bloom: 1.25, vignette: 0.45 }, { k: "dissolve", d: 0.6 });

  add(200.3, 205.6, sky, (u) => {
    const a = lerp(0.55, -0.95, esin(u));
    return { p: V(1 + Math.sin(a) * 6.4, 3.2 - u * 0.4, Math.cos(a) * 6.4), l: V(1, 2.5, 0), fov: lerp(36, 32, u), ap: 0.35 };
  }, ({ t, u, cam }) => {
    sky.atm.aA = 1.5;
    sky.atm.set(mixMood(M.star, M.rain, ss(202.6, 205.8, t) * 0.85), V(0, 2, 0), 8);
    sky.atm.u.uMilky.value = 1 - ss(202.4, 204.6, t);
    sky.whale.update(t, 1 - 0.85 * ss(202.8, 205, t), 0.8);
    const [, c] = ride(sky.whale, sky, t, cam, { keys: [[200, "smile"], [202.7, "idle"], [203.9, "sad"]], wind: 1.6, yaw: turn(cam, 1, 0) }, { keys: [[200, "smile"], [204.4, "idle"]], wind: 1.6, yaw: turn(cam, 1, 0), head: 0.06 * ss(204, 205, t) });
    hold(sky, 0, c, { type: J.star, glow: 1.4 - u * 0.5, dy: 0.5 });
    sky.dust.update(t, V(0, 4, -6), 1 - ss(202, 204.5, t));
  }, ({ u }) => ({ bloom: 1.2, vignette: 0.45 + u * 0.15 }), { k: "dissolve", d: 0.6 });

  add(202.9, 205.6, sky, mv([3.25, 2.55, 3.5], [2.95, 2.45, 3.05], [1.62, 2.42, 0.2], [1.62, 2.4, 0.2], { fov: [34, 30], ap: 0.55 }), ({ t, cam }) => {
    sky.atm.aA = 1.5;
    sky.atm.set(mixMood(M.star, M.rain, ss(203.1, 205.8, t) * 0.85), V(0, 2, 0), 8);
    sky.atm.u.uMilky.value = 1 - ss(202.8, 204.8, t);
    sky.whale.update(t, 1 - 0.85 * ss(203, 205.2, t), 0.8);
    const [, c] = ride(sky.whale, sky, t, cam, { keys: [[202, "smile"], [203.4, "idle"], [204.25, "sad"]], wind: 1.6, head: 0.05 }, { keys: [[200, "smile"], [204.6, "idle"]], wind: 1.6 });
    hold(sky, 0, c, { type: J.star, glow: 1.2 - 0.5 * ss(203, 205, t), dy: 0.5 });
    sky.dust.update(t, V(0, 4, -6), 1 - ss(202.6, 204.4, t));
  }, { bloom: 1.15, vignette: 0.55 }, { k: "dissolve", d: 0.5 });

  /* ---------------------------------------------------------------- sixth bottle: rain */
  const wet = (t: number) => {
    // the last light through the rain, then the sky clears into stars
    const k = ss(216.7, 219.3, t);
    coast.atm.set(mixMood(mixMood(M.duskLate, M.rain, 0.52), M.star, k), V(0, 1, -2), 9);
    coast.atm.u.uMilky.value = k * 0.9;
    coast.atm.u.uWet.value = 1;
    coast.atm.u.uWave.value = 1.4;
    coast.lamps((i) => (i === 7 ? 0.85 + 0.15 * Math.sin(t * 13) * (hash(Math.floor(t * 9)) > 0.85 ? 1 : 0) : 0.3), "#dfe9ff");
  };
  add(205.6, 209.2, coast, mv([-0.5, 1.75, 3.55], [0.05, 1.55, 3.0], [0.5, 1.35, -2.4], [0.45, 1.3, -2.4], { fov: [50, 47], ap: 0.25 }), ({ t, cam }) => {
    wet(t);
    coast.rain.update(t, V(0, 3.5, -0.5), 1);
    const w = W(coast).show(t, cam, { x: 1.55, z: -2.1, y: 0.06, ground: 0.06, clip: "idle", keys: [[205, "idle"], [207.6, "sad"]], wind: 0.7 });
    const c = K(coast).show(t, cam, { x: -0.75, z: -2.1, y: 0.06, ground: 0.06, clip: "idle", wind: 0.7 });
    w.light(1, V(1.5, 3.0, -2.0), "#dfe9ff", 1.5, 2.4);
    c.light(1, V(1.5, 3.0, -2.0), "#dfe9ff", 0.8, 2.6);
  }, { vignette: 0.6, bloom: 1 }, { k: "ink", d: 0.9, tint: "#8fb0d8" });

  add(209.2, 212.7, coast, mv([2.5, 1.18, 0.1], [2.2, 1.12, -0.2], [1.62, 1.06, -2.1], [1.6, 1.08, -2.1], { fov: [30, 27], ap: 0.8 }), ({ t, cam }) => {
    wet(t);
    coast.rain.update(t, V(1.5, 2, -1.2), 0.9);
    const w = W(coast).show(t, cam, { x: 1.55, z: -2.1, y: 0.06, ground: 0.06, clip: "sad", wind: 0.6, head: 0.07 });
    w.light(1, V(1.5, 2.8, -1.9), "#dfe9ff", 1.4, 2.2);
  }, { vignette: 0.6 }, { k: "dissolve", d: 0.4 });

  add(212.7, 216.3, coast, mv([-1.75, 1.2, 0.1], [-1.4, 1.14, -0.25], [-0.82, 1.1, -2.1], [-0.8, 1.1, -2.1], { fov: [30, 27], ap: 0.8 }), ({ t, cam }) => {
    wet(t);
    coast.rain.update(t, V(-0.8, 2, -1.2), 0.9);
    const c = K(coast).show(t, cam, { x: -0.75, z: -2.1, y: 0.06, ground: 0.06, keys: [[212, "idle"], [214.45, "sad"]], wind: 0.6, head: -0.05 });
    c.light(1, V(0.3, 2.6, -1.7), "#dfe9ff", 1.2, 2.2);
  }, { vignette: 0.6 }, { k: "dissolve", d: 0.4 });

  add(216.3, 219.75, coast, (u) => ({ p: align([-0.25, 0.09, -1], jarC, [0.55, 0.12, 0.35], 1.62, u), l: V(-0.24, 1.4, -3.72), fov: 42, ap: 0.8, f: 1.6 }), ({ t }) => {
    wet(t);
    coast.rain.update(t, V(0, 2, -4.6), 0.85 * ss(219.4, 216.6, t));
    wallJar(J.rain, { fill: 0.16 + 0.3 * ss(216.5, 219.5, t), glow: 0.95 });
  }, { vignette: 0.68 }, { k: "dissolve", d: 0.6 });

  /* ---------------------------------------------------------------- the last night */
  add(219.75, 225.1, lamp, mv([0.55, 1.62, -0.95], [0.1, 1.6, -1.45], [0.02, 1.62, -5.2], [0, 1.66, -5.2], { fov: [50, 44], ap: 0.22, f: [3.9, 3.4] }), ({ t, cam }) => {
    lamp.sill(9, (i) => ({ vis: i > 2, glow: 0.55 }));
    rail(t, cam, M.star, { x: 0.42, z: -4.6, y: 0.5, clip: "back", wind: 0.7, roll: -0.04 * ss(222.5, 224, t) }, { x: -0.5, z: -4.55, y: 0.5, clip: "lookR", wind: 0.7, roll: -0.05 * ss(222, 223.5, t) });
    lamp.lens.visible = false;
    lamp.atm.u.uMilky.value = 1.25;
  }, { bloom: 1.2, vignette: 0.5 }, { k: "dissolve", d: 1.0 });

  // they trade: she keeps the evening, she keeps the sea
  add(225.1, 230.3, lamp, mv([0.5, 1.35, -8.6], [0, 1.18, -7.75], [0, 0.98, -4.9], [0, 0.95, -4.9], { fov: [31, 28], ap: 0.6 }), ({ t, cam }) => {
    lamp.sill(6);
    const [w, c] = rail(t, cam, M.star, { x: 0.56, keys: [[225, "idle"], [228.3, "smile"], [229.6, "sad"]] }, { x: -0.56, keys: [[225, "idle"], [228.0, "heart"]] });
    const k = eio((t - 226.1) / 1.7);
    const up = Math.sin(clamp(k) * Math.PI) * 0.34;
    const o = V(lerp(-0.5, 0.5, k), 0.44 + up, -5.3 - Math.sin(clamp(k) * Math.PI) * 0.18);
    const b = V(lerp(0.5, -0.5, k), 0.44 + up * 0.35, -5.3 + Math.sin(clamp(k) * Math.PI) * 0.12);
    lamp.jars!.set(RIM_N, { p: o, s: 0.44, type: J.dusk, glow: 1.25 });
    lamp.jars!.set(RIM_N + 1, { p: b, s: 0.44, type: J.sea, glow: 1.2 });
    const near = (a: Actor, p1: THREE.Vector3, c1: string, p2: THREE.Vector3, c2: string) => {
      a.light(0, p1.clone().add(V(0, 0.25, 0)), c1, 1.7, 0.85);
      a.light(1, p2.clone().add(V(0, 0.25, 0)), c2, 1.7, 0.85);
    };
    near(w, o, JCOL[0], b, JCOL[3]);
    near(c, o, JCOL[0], b, JCOL[3]);
  }, { bloom: 1.25, vignette: 0.52 }, { k: "dissolve", d: 0.8 });

  add(230.3, 233.49, isle, mv([33, 3.2, 60], [33, 4.4, 56], [24, 12, 0], [27, 9.5, 0], { fov: [50, 44], ap: 0.08, e: ei }), ({ t }) => {
    const k = ss(230.6, 233.6, t);
    isle.atm.set(k < 0.5 ? mixMood(M.star, M.blue, k * 2) : mixMood(M.blue, M.dawn, k * 2 - 1), V(18, 6, 8), 34);
    isle.atm.u.uStarRot.value = ei((t - 230.3) / 3.2) * 1.5;
    isle.atm.u.uMilky.value = 1 - k;
    isle.windows(1 - k);
    isle.house.window(1);
    isle.lamps(22 * (1 - k));
  }, { bloom: 1.1 }, { k: "dissolve", d: 0.7 });

  /* ---------------------------------------------------------------- seventh bottle: dawn, and goodbye */
  const S4 = 233.49;
  const waitWhale = (t: number, x: number, z: number, y = -1.75, ry = 0, s = 1) => {
    pier.whale.g.visible = true;
    pier.whale.g.scale.setScalar(s);
    pier.whale.g.position.set(x, y + Math.sin(t * 0.9) * 0.1, z);
    pier.whale.g.rotation.set(0, ry, 0);
    pier.whale.update(t, 0, 0.45);
  };
  const sunUp = (t: number) => mixMood(M.dawn, M.sunrise, ss(S4 + 1, S4 + 14, t));
  add(233.49, 237.6, pier, mv([0.15, 1.35, 3.2], [0, 1.75, -4.6], [0, 1.5, -20], [0, 1.35, -24], { fov: [40, 44], ap: 0.14, e: (x) => lerp(x, eo(x), 0.4) }), ({ t, cam }) => {
    pier.atm.set(sunUp(t), V(0, 0, -12), 15);
    waitWhale(t, -0.4, -25.5);
    const p = pier.whale.seat(0.9, 0.1, t);
    const w = W(pier).show(t, cam, { x: p.x, y: p.y - 0.05, z: p.z, ground: null, clip: "idle", wind: 1.5 });
    hold(pier, 1, w, { type: J.dusk, glow: 1.2 });
    pier.petals.update(t, V(0, 2.4, cam.position.z - 8), 0.8);
  }, ({ t }) => ({ rays: 0.8, bloom: 1.1 + Math.exp(-(t - S4) * 2) * 0.6 }), { k: "glow", d: 0.5, tint: "#ffd8a8" });

  add(237.6, 241.1, pier, (_u, s) => {
    const z = 7.5 - s * 2.9;
    return { p: V(0.35, 1.0, z - 3.5), l: V(-0.05, 1.12, z), fov: 38, ap: 0.4, f: 3.4, roll: Math.sin(s * 5) * 0.012 };
  }, ({ t, s, cam }) => {
    const z = 7.5 - s * 2.9;
    pier.atm.set(sunUp(t), V(0, 0, z), 9);
    const c = K(pier).show(t, cam, { x: 0, z, clip: "idle", walk: 3.1, wind: 2.3, lean: -0.05 });
    hold(pier, 0, c, { type: J.sea, glow: 1.2 });
    pier.petals.update(t, V(0, 2, z - 1.5), 1);
  }, { bloom: 1.0, shake: 0.9 }, { k: "whip", d: 0.36 });

  const wz = (t: number) => -25.5 - 0.55 * Math.max(0, t - 240) - 0.09 * Math.pow(Math.max(0, t - 240), 2);
  add(241.1, 244.6, pier, (_u, s, t) => ({ p: V(3.2 - s * 0.2, 0.95, wz(t) + 4.5), l: V(0.75, 1.12, wz(t)), fov: 37, ap: 0.3 }), ({ t, cam }) => {
    pier.atm.set(sunUp(t), V(0, 0, wz(t)), 10);
    waitWhale(t, 0, wz(t), -1.65, 0.55);
    const p = pier.whale.seat(1.0, 0.2, t);
    W(pier).show(t, cam, { x: p.x, y: p.y - 0.05, z: p.z, ground: null, keys: [[241, "idle"], [242.1, "wave"]], wind: 1.7 });
    pier.petals.update(t, V(0, 2, wz(t) + 2), 1);
  }, { rays: 0.55, bloom: 1.05 }, { k: "dissolve", d: 0.35 });

  add(244.6, 248.2, pier, (_u, s) => {
    const z = 0.5 - s * 3.2;
    return { p: V(4.6, 0.72, z + 0.7 - s * 0.35), l: V(0, 0.98, z), fov: 36, ap: 0.35, f: 4.5 };
  }, ({ t, s, cam }) => {
    const z = 0.5 - s * 3.2;
    pier.atm.set(sunUp(t), V(0, 0, z), 9);
    const c = K(pier).show(t, cam, { x: 0, z, clip: "lookL", walk: 3.2, wind: 2.5, lean: -0.1 });
    hold(pier, 0, c, { type: J.sea, glow: 1.15, dx: -0.12, dy: 0.42 });
    pier.petals.update(t, V(1.5, 2, z), 1);
  }, { rays: 0.4, shake: 0.8 }, { k: "whip", d: 0.36 });

  /* four things that will not stay behind, one per beat pair */
  const memT = [248.2, 249.08, 249.98, 250.87];
  const memTint = ["#ff9a4a", "#ff8ac8", "#ffe070", "#5fe6e0"];
  add(memT[0], 249.08, coast, mv([-0.3, 1.1, 0.8], [-0.4, 1.08, 0.2], [-1.5, 1.0, -2.9], [-1.5, 1.0, -2.9], { fov: 34, ap: 0.4, e: (x) => x }), ({ t, cam }) => {
    coast.atm.set(M.dusk, V(-1.5, 1, -2.5), 7);
    const w = W(coast).show(t, cam, { x: -0.85, z: -3.0, y: 0.06, ground: 0.06, clip: "offer", flip: true });
    hold(coast, 0, w, { type: J.dusk, dx: -0.52, dy: 0.62, dz: 0.3, glow: 1.2 });
    K(coast).show(t, cam, { x: -2.25, z: -2.9, y: 0.06, ground: 0.06, clip: "shy" });
  }, { rays: 0.6 }, { k: "jar", d: 0.5, tint: memTint[0] });
  add(memT[1], 249.98, fest, mv([0.3, 1.0, 5.0], [0.1, 1.05, 4.4], [0, 1.15, 0], [0, 1.2, 0], { fov: 42, ap: 0.4, e: (x) => x }), ({ t, cam }) => {
    fest.atm.set(M.fest, V(0, 1, 0), 9);
    const tt = t - 249.08 + 127.6;
    fireAt(fest, tt, 0.62);
    [W(fest), K(fest), fest.actors[2], fest.actors[3]].forEach((a, i) => a.show(t, cam, { x: [0.55, -0.55, 1.6, -1.6][i], z: [0, 0, -0.5, -0.5][i], y: back(t + i * 0.1, 2.2) * 0.4, ground: 0.03, clip: i === 3 ? "thumb" : "hop", wind: 1.6 }).light(1, V(0, 2.8, 1.5), "#ffb070", 1.5, 2.6));
  }, { bloom: 1.2 }, { k: "jar", d: 0.42, tint: memTint[1] });
  add(memT[2], 250.87, field, mv([-0.5, 1.5, 1.6], [-0.4, 1.5, 1.1], [-0.6, 1.2, -2.6], [-0.6, 1.2, -2.6], { fov: 40, ap: 0.4, e: (x) => x }), ({ t, cam }) => {
    field.atm.set(M.noon, V(0, 1, -2), 9);
    const x = Field.path(-2.6);
    const y = Field.h(x, -2.6);
    W(field).show(t, cam, { x: x + 0.62, z: -2.6, y: y + back(t, 2.2) * 0.4, ground: y, clip: "hop", wind: 1.8 });
    K(field).show(t, cam, { x: x - 0.62, z: -2.6, y: y + back(t + 0.2, 2.2) * 0.4, ground: y, clip: "hop", wind: 1.8 });
  }, { bloom: 0.8 }, { k: "jar", d: 0.42, tint: memTint[2] });
  add(memT[3], 251.75, under, mv([0.3, -2.9, 4.4], [0, -2.8, 4.0], [0, -2.45, 0], [0, -2.45, 0], { fov: 42, ap: 0.3, e: (x) => x }), ({ t, cam }) => {
    under.atm.set(M.deep, V(0, -4, 0), 10);
    under.school(t * 1.6, V(0, -2.5, -4.2), 4);
    W(under).show(t, cam, { x: 0.65, y: -3.2, z: 0, ground: null, clip: "hop", wind: 2, roll: 0.12 });
    K(under).show(t, cam, { x: -0.65, y: -3.25, z: 0, ground: null, clip: "hop", wind: 2, roll: -0.12 });
  }, { bloom: 1.05, rays: 0.3 }, { k: "jar", d: 0.42, tint: memTint[3] });

  add(251.75, 255.32, pier, (_u, s) => {
    const z = lerp(-13.6, -17.6, eo(s / 1.5));
    return { p: V(1.7 - s * 0.12, 0.92, lerp(z - 4.4, -22.1, ss(0, 1.6, s))), l: V(0, 1.12, z), fov: lerp(40, 35, ss(1, 3.6, s)), ap: 0.4 };
  }, ({ t, s, cam }) => {
    const z = lerp(-13.6, -17.6, eo(s / 1.5));
    pier.atm.set(sunUp(t), V(0, 0, z), 9);
    const j = s > 1.75 ? back(t, 1.115) * 0.55 : 0;
    K(pier).show(t, cam, { x: 0, z, y: j, keys: [[251, "idle"], [253.3, "hop"]], walk: s < 1.4 ? 3 : 0, wind: 2.2, lean: s < 1.4 ? -0.05 : 0 });
    pier.jars!.set(0, { x: 0.75, y: 0, z: -17.2, s: 0.46, type: J.sea, glow: s > 1.4 ? 1.2 : 0, vis: s > 1.2 });
    pier.petals.update(t, V(0, 2, z - 2), 1);
  }, { shake: 0.5 }, { k: "glow", d: 0.4, tint: "#ffe6c0" });

  add(255.32, 259.0, pier, (_u, s, t) => ({ p: V(-2.4 + s * 0.12, 1.55, wz(t) - 6.4), l: V(0.25, 1.35, wz(t)), fov: lerp(39, 43, s / 4), ap: 0.16 }), ({ t, cam }) => {
    pier.atm.set(sunUp(t), V(0, 0, wz(t)), 12);
    pier.atm.aK = 1.1;
    waitWhale(t, 0, wz(t), -1.6, 1.15);
    const p = pier.whale.seat(1.1, 0.1, t);
    W(pier).show(t, cam, { x: p.x, y: p.y - 0.05, z: p.z, ground: null, clip: "wave", wind: 1.9 });
    K(pier).show(t, cam, { x: 0, z: -18, y: back(t, 1.115) * 0.5, clip: "hop", wind: 2 });
    pier.petals.update(t, V(0, 2.4, wz(t) - 1), 1);
  }, { bloom: 1.0 }, { k: "dissolve", d: 0.35 });

  add(259.0, 263.31, isle, mv([38.5, 6.2, 62], [37.4, 10.2, 58], [35.5, 2.6, 24], [34.6, 2.4, 0], { fov: [40, 42], ap: 0.12 }), ({ t, s, cam }) => {
    isle.atm.set(M.sunrise, V(30, 4, 8), 26);
    isle.whale.g.visible = true;
    isle.whale.g.scale.setScalar(0.85);
    isle.whale.g.position.set(37.2 + s * 0.35, -0.8, 40 - s * 4.4);
    isle.whale.g.rotation.set(0, 1.42, 0);
    isle.whale.update(t * 1.3, 0, 0.8);
    const p = isle.whale.seat(0.9, 0, t * 1.3);
    W(isle).show(t, cam, { x: p.x, y: p.y, z: p.z, s: 0.85, ground: null, clip: "back", wind: 1.4 });
  }, { rays: 0.75, bloom: 1.05 }, { k: "dissolve", d: 0.5 });

  /* ---------------------------------------------------------------- after */
  add(263.31, 267.56, pier, mv([0.75, 1.24, -20.9], [0.42, 1.2, -20.4], [0.02, 1.12, -17.7], [0, 1.14, -17.7], { fov: [31, 27], ap: 0.75 }), ({ t, cam }) => {
    pier.atm.set(M.sunrise, V(0, 0, -17), 7);
    const c = K(pier).show(t, cam, { x: 0, z: -17.7, keys: [[263, "sad"], [265.7, "smile"]], wind: 1.2, head: 0.05 * ss(265.5, 266.4, t) });
    hold(pier, 0, c, { type: J.sea, glow: 1.25 });
    pier.petals.update(t, V(0, 2, -19), 0.6);
  }, { bloom: 1.05 }, { k: "dissolve", d: 0.9 });

  // the same frame, year after year
  const Y0 = 267.56;
  const YL = 1.98;
  add(267.56, 275.45, isle, mv([42, 5.6, 34], [40.8, 6.4, 31.4], [25.5, 9.2, 5], [25.8, 9.6, 5], { fov: [37, 35], ap: 0.16, e: (x) => x }), ({ t }) => {
    const y = (t - Y0) / YL;
    const i = clamp(Math.floor(y), 0, 3);
    const f = y - i;
    const day: Mood[] = [M.dusk, M.pale, M.sunrise, M.duskLate];
    const nt = [M.night, M.night, M.night, M.night];
    const k = ss(0.44, 0.62, f) * ss(1.0, 0.9, f);
    const prev = i > 0 ? nt[i - 1] : M.sunrise;
    const m = f < 0.1 ? mixMood(prev, day[i], ss(0, 0.1, f)) : mixMood(day[i], nt[i], k);
    isle.atm.set(f < 0.1 ? m : k > 0 && f > 0.9 ? nt[i] : m, V(26, 6, 8), 24);
    const se = isle.atm.u.uSeason.value as THREE.Color;
    [[1.45, 0.82, 0.42], [0.92, 0.95, 1.02], [1.12, 0.98, 1.02], [1, 1, 1]].forEach((c, n) => n === i && se.setRGB(c[0], c[1], c[2]));
    isle.atm.u.uSnow.value = i === 1 ? 1 : 0;
    isle.snow.update(t * 1.4, V(28, 10, 14), i === 1 ? 1 : 0);
    isle.petals.update(t * 1.6, V(28, 9, 14), i === 2 ? 1 : i === 0 ? 0.0 : 0);
    const n = f > 0.9 ? 1 : k;
    isle.house.window(0.15 + n);
    isle.windows(0.1 + n * 0.9);
    isle.lamps(22 * n);
  }, { bloom: 1.05, rays: 0.3 }, { k: "dissolve", d: 1.0 });

  /* ---------------------------------------------------------------- she opens them, one by one */
  const O1 = 275.85;
  const flow = (i: number, t0: number, t: number, d = 3.4, k = 1) => {
    const h = clamp((t - t0) / d);
    lamp.ribbons[i].update(t, eo(h) * 1.12, ss(0.55, 1.5, (t - t0) / d) * 1.05, k);
    return ss(0.7, 1.1, h);
  };
  const dim = (t: number, a: number) => (t > a ? Math.max(0, 1 - (t - a) / 1.7) : 1);
  const night2 = (t: number, w = 1) => {
    lamp.atm.set(mixMood(M.night, M.black, ss(284, 291, t)), V(0, 1, 0), 7);
    lamp.lampOn(0.55 * w * (1 - ss(284, 290, t)));
  };
  add(275.45, 281.38, lamp, mv([2.35, 1.5, -2.2], [1.85, 1.45, -2.65], [-0.45, 1.25, -1.0], [-0.4, 1.4, -0.8], { fov: [46, 43], ap: 0.25 }), ({ t, cam }) => {
    night2(t);
    lamp.sill(RIM_N, (i) => ({ glow: 0.62 + 0.16 * Math.sin(t * 1.1 + i * 2) }));
    const c = K(lamp).show(t, cam, { x: -0.95, z: -1.55, y: 0.09, ground: 0.09, keys: [[275, "idle"], [277.6, "smile"]], wind: 0.4 });
    const p = hold(lamp, RIM_N, c, { type: J.dusk, glow: 1.2 * dim(t, O1 + 0.2), open: ss(O1, O1 + 0.8, t), fill: 1.02 - 1.0 * ss(O1 + 0.2, O1 + 2.8, t) });
    lamp.ribbons[0].mesh.position.copy(p.clone().add(V(0, 0.35, 0)).sub(lamp.spots[0].p.clone().add(V(0, 0.5, 0)))).multiplyScalar(ss(1, 0, clamp((t - O1) / 4)) * 0.0 + 1);
    const g = flow(0, O1 + 0.05, t, 3.6);
    lamp.glow(0.10 * g, "#ffab62");
  }, { bloom: 1.3, vignette: 0.6 }, { k: "dissolve", d: 0.9 });

  add(281.38, 285.02, lamp, mv([-2.9, 2.75, 2.3], [-2.2, 2.45, 2.7], [0.1, 1.45, -1.4], [0.1, 1.5, -1.2], { fov: [50, 46], ap: 0.2 }), ({ t, cam }) => {
    night2(t);
    const o = [281.38, 282.3, 283.2, 284.12];
    lamp.sill(RIM_N, (i) => {
      const k = [1, 2, 4, 5].indexOf(i);
      const a = k >= 0 ? o[k] : 999;
      return { glow: (0.62 + 0.16 * Math.sin(t * 1.1 + i * 2)) * dim(t, a), open: ss(a, a + 0.7, t) };
    });
    lamp.ribbons[0].mesh.position.set(0, 0, 0);
    let g = 0.1;
    [1, 2, 3, 4].forEach((r, k) => (g += 0.05 * flow(r, o[k], t, 2.6, 0.7)));
    lamp.glow(g, "#ffc48a", 0.3);
    K(lamp).show(t, cam, { x: -0.95, z: -1.55, y: 0.09, ground: 0.09, clip: "lookR", wind: 0.6 }).light(0, V(0, 1.9, 0), "#ffc48a", g * 6, 2);
  }, { bloom: 1.3, vignette: 0.55 }, { k: "dissolve", d: 0.5 });

  const ALL = 285.02;
  add(285.02, 287.96, lamp, (u, s) => {
    const a = lerp(2.5, 4.9, lerp(u, esin(u), 0.5));
    return { p: V(Math.sin(a) * 3.45, 1.55 + s * 0.28, Math.cos(a) * 3.45), l: V(0, 1.75, 0), fov: 52, ap: 0.18 };
  }, ({ t, cam }) => {
    night2(t);
    lamp.sill(RIM_N, (i) => {
      const a = [1, 2, 4, 5].includes(i) ? 280 : ALL + hash(i) * 0.75;
      return { glow: 0.7 * dim(t, a), open: ss(a, a + 0.7, t) };
    });
    for (let r = 1; r < 14; r++) flow(r, r < 5 ? 281.6 + r * 0.6 : ALL + (r - 5) * 0.08, t, 2.6, 0.34);
    const g = 0.24 + 0.26 * ss(ALL + 0.6, ALL + 2.6, t);
    lamp.glow(g, "#ffd9a0", 0.8);
    lamp.sparks.update(t * 1.7, V(0, 2, 0), 1.2);
    K(lamp).show(t, cam, { x: -1.15, z: -1.35, y: 0.09, ground: 0.09, clip: "smile", wind: 2 }).light(0, V(0, 1.9, 0), "#ffd9a0", 1.8, 2);
  }, { bloom: 1.1, vignette: 0.5, shake: 0.4 }, { k: "glow", d: 0.3, tint: "#ffd8b0" });

  // the last one is hers
  add(287.96, 291.95, lamp, mv([0.35, 1.3, -3.2], [0.02, 1.22, -3.05], [-0.75, 1.02, -1.15], [-0.75, 1.02, -1.15], { fov: [35, 31], ap: 0.7 }), ({ t, cam }) => {
    night2(t);
    lamp.sill(0);
    const fade = 1 - ss(288.2, 291.2, t);
    lamp.glow(0.5 * fade, "#ffd9a0", 0.6 * fade);
    const c = K(lamp).show(t, cam, { x: -0.75, z: -1.15, y: 0.09, ground: 0.09, keys: [[287, "idle"], [289.3, "sad"], [290.4, "smile"]], wind: 0.35, head: 0.06 });
    hold(lamp, RIM_N, c, { type: J.sea, glow: 1.3 * dim(t, 291.05), open: ss(291.0, 291.7, t), lk: 0.7 });
    c.light(1, V(-0.2, 1.6, -0.4), "#ffd9a0", 1.0 * fade, 1.6);
  }, { bloom: 1.25, vignette: 0.68 }, { k: "dissolve", d: 0.6 });

  const ON = 294.2;
  add(291.95, 296.9, lamp, mv([0, 1.32, 5.6], [0, 1.55, 3.7], [0, 1.62, 0], [0, 1.75, 0], { fov: [42, 46], ap: 0.1, e: (x) => x }), ({ t, cam }) => {
    lamp.atm.set(M.black, V(0, 1, 0), 7);
    lamp.sill(RIM_N, () => ({ type: J.empty }));
    const sp = ss(293.55, 294.1, t) * 0.012;
    const k = sp + Math.pow(ss(ON, 296.9, t), 1.6) * 1.5;
    lamp.glow(k, "#ffe2ac", 0.35 * ss(295, 296.5, t));
    lamp.beam.update(t, -Math.PI / 2 + 0.25 + (t - ON) * 0.35, ss(ON + 0.3, 296.6, t) * 1.5);
    const c = K(lamp).show(t, cam, { x: -1.35, z: 0.5, y: 0.09, ground: 0.09, clip: "lookR", wind: 0.4 + 2 * ss(ON, 296, t), lit: 1 });
    c.light(0, V(0, 1.8, 0), "#ffe2ac", k * 2.2, 2.4);
    lamp.sparks.update(t, V(0, 2, 0), ss(ON + 0.5, 296, t) * 1.2);
  }, ({ t }) => ({ bloom: 1.15 + ss(ON, 296.8, t) * 0.7, vignette: 0.62 - 0.3 * ss(ON, 296, t), exposure: 1 + 0.3 * ss(295.6, 296.9, t) }), { k: "dissolve", d: 0.9 });

  /* ---------------------------------------------------------------- the light goes out to sea */
  const B0 = 296.9;
  const beamOn = (t: number, ang: number, k: number, rb: number) => {
    isle.house.lamp(1, "#ffe2ac");
    isle.house.window(1);
    isle.beam.update(t, ang, k, rb);
    const u = isle.atm.u;
    u.uBeamA.value = 0.55 * k;
    u.uBeamP.value.copy(isle.lampP);
    u.uBeamD.value.set(Math.cos(ang), 0, -Math.sin(ang));
    u.uBeamC.value.set("#ffd9a0");
  };
  add(296.9, 304.6, isle, mv([68, 5.2, 58], [57, 13.5, 63], [22, 12, 4], [10, 13, 0], { fov: [44, 52], ap: 0.06 }), ({ t }) => {
    isle.atm.set(mixMood(M.black, M.star, 0.25 + 0.65 * ss(B0, 302, t)), V(24, 6, 8), 26);
    isle.atm.u.uMilky.value = ss(298, 303, t);
    const wn = ss(299, 303.5, t);
    isle.windows(wn);
    isle.lamps(22 * wn);
    beamOn(t, 2.35 - (t - B0) * 0.34, 1.25, ss(300, 304, t) * 0.5);
  }, ({ t }) => ({ bloom: 1.4 - 0.3 * ss(B0, 299, t) + 0.9 * Math.exp(-Math.pow((t - 297.75) / 0.35, 2)), rays: 0.5, vignette: 0.45 }), { k: "glow", d: 0.7, tint: "#ffe6b8" });

  const T0 = 302.77;
  const fl2 = (t: number) => Math.exp(-Math.pow((t - T0) / 0.3, 2));
  add(300.97, 304.6, isle, mv([35.5, 0.9, 27], [34.2, 2.2, 24.5], [27.6, 10.5, 7], [27.4, 12.8, 7], { fov: [56, 60], ap: 0.05, roll: [-0.05, 0.03] }), ({ t }) => {
    isle.atm.set(M.star, V(27, 6, 8), 20);
    isle.atm.u.uMilky.value = 1.2;
    isle.windows(ss(300, 303, t));
    isle.lamps(22 * ss(300, 303, t));
    beamOn(t, Math.atan2(-(25.5 - 7), 34.8 - 27) - (t - T0) * 0.62, 1.35, 0.5);
    isle.petals.update(t * 1.3, V(30, 8, 16), 0.7);
  }, ({ t }) => ({ bloom: 1.15 + 0.9 * fl2(t), rays: 0.5 + 0.4 * fl2(t), exposure: 1 + 0.2 * fl2(t), vignette: 0.42 }), { k: "glow", d: 0.4, tint: "#ffe2b0" });

  const out = path([40, 17, 30], [30, 20, 8], [18, 24, -18], [2, 27, -44], [-16, 25, -78]);
  add(304.6, 311.7, isle, (u) => ({ p: out(u * 0.62), l: V(lerp(10, 6, u), lerp(17, 23, u), lerp(-24, -60, u)), fov: 56, ap: 0.05, roll: lerp(-0.07, 0.1, esin(u)) }), ({ t, s }) => {
    isle.atm.set(M.star, V(20, 6, 8), 30);
    isle.atm.u.uMilky.value = 1.1;
    isle.windows(1);
    isle.lamps(22);
    beamOn(t, 1.95 - s * 0.12, 1.2, 0.9);
    fireAt(isle, t, 1);
    isle.petals.update(t * 1.5, V(lerp(30, 0, s / 7), 22, lerp(0, -40, s / 7)), 0.8);
  }, { bloom: 1.3, shake: 0.25 }, { k: "zoom", d: 0.8, tint: "#ffd8b0" });

  // far out at sea, someone sees it
  const far = V(118, -0.75, 96);
  const farWhale = (t: number) => {
    isle.whale.g.visible = true;
    isle.whale.g.scale.setScalar(1);
    isle.whale.g.position.copy(far).add(V(0, Math.sin(t * 0.9) * 0.1 - 0.3, 0));
    isle.whale.g.rotation.set(0, Math.PI - 0.72, 0);
    isle.whale.update(t, 0.06, 0.5);
    return isle.whale.seat(0.9, 0, t);
  };
  add(311.7, 315.3, isle, (u) => ({ p: V(lerp(121.7, 120.9, u), lerp(1.35, 1.6, u), lerp(98.1, 97.3, u)), l: V(lerp(114.4, 113.7, u), 2.0, lerp(91.0, 90.2, u)), fov: lerp(39, 36, u), ap: 0.14, f: 4.2 }), ({ t, cam }) => {
    isle.atm.set(M.star, V(118, 1, 96), 9);
    isle.atm.u.uMilky.value = 1.1;
    isle.windows(1);
    const p = farWhale(t);
    W(isle).show(t, cam, { x: p.x, y: p.y - 0.05, z: p.z, ground: null, clip: "back", wind: 1.4 });
    fireAt(isle, t, 1);
    const toCam = Math.atan2(-(far.z - 7), far.x - 27);
    beamOn(t, toCam + Math.sin((t - 312) * 0.9) * 0.5, 2.6, 0.35);
  }, { bloom: 1.35, rays: 0.35 }, { k: "dissolve", d: 0.7 });

  const farB = V(20, -1.05, -150);
  add(315.3, 318.9, isle, (u) => ({ p: V(lerp(20.75, 20.35, u), 1.4, lerp(-146.0, -146.35, u)), l: V(20, lerp(1.34, 1.3, u), -149.1), fov: lerp(38, 33, u), ap: 0.4 }), ({ t, cam }) => {
    isle.atm.set(M.star, V(20, 1, -149), 9);
    isle.atm.u.uMilky.value = 1.3;
    isle.whale.g.visible = true;
    isle.whale.g.scale.setScalar(1);
    isle.whale.g.position.copy(farB).add(V(0, Math.sin(t * 0.9) * 0.1, 0));
    isle.whale.g.rotation.set(0, -Math.PI / 2, 0);
    isle.whale.update(t, 0.06, 0.5);
    const p = isle.whale.seat(0.9, 0, t);
    const w = W(isle).show(t, cam, { x: p.x, y: p.y - 0.05, z: p.z, ground: null, keys: [[315, "idle"], [316.2, "wow"], [317.1, "sad"], [317.95, "hop"]], wind: 1.6 });
    // the beam passes right over her
    const sw = Math.exp(-Math.pow((t - 316.35) / 0.5, 2)) + 0.45 * ss(316.6, 318, t);
    w.light(0, cam.position.clone().add(V(0, 1.2, 0)), "#ffe2b0", 0.2 + 1.25 * sw, 6);
    isle.atm.u.uFlash.value.setRGB(0.42 * sw, 0.32 * sw, 0.17 * sw);
    isle.beam.update(t, Math.PI / 2 + (316.35 - t) * 0.42, 1.5, 0.3);
    isle.petals.update(t * 1.1, V(20, 7, -156), 0.95);
  }, ({ t }) => ({ bloom: 1.2 + 0.7 * Math.exp(-Math.pow((t - 316.35) / 0.4, 2)) }), { k: "dissolve", d: 0.4 });

  add(318.9, 322.45, pier, (_u, s) => {
    const z = 4.5 - s * 3.3;
    return { p: V(0.6 - s * 0.06, 0.82, z - 3.7), l: V(0.35, 1.7, z), fov: 47, ap: 0.25, f: 3.7 };
  }, ({ t, s, cam }) => {
    const z = 4.5 - s * 3.3;
    pier.atm.set(mixMood(M.star, M.dawn, ss(319, 326, t) * 0.55), V(0, 0, z), 9);
    pier.atm.u.uMilky.value = 0.7;
    const c = K(pier).show(t, cam, { x: 0, z, keys: [[318, "idle"], [320.7, "hop"]], walk: 3.2, wind: 2.4, lean: -0.05 });
    c.light(1, V(0.8, 2.4, z - 1.5), "#ffe2b0", 1.2, 2.6);
    pier.far.lamp(1);
    pier.beam.update(t, Math.PI / 2 + 0.25 - s * 0.16, 1.3, 0.35);
    pier.lamp.color.set("#ffcf8c").multiplyScalar(5);
  }, { bloom: 1.25, shake: 0.7, rays: 0.25 }, { k: "whip", d: 0.4 });

  const MEET = 324.6;
  const dawn2 = (t: number) => mixMood(mixMood(M.star, M.dawn, 0.55), t < 326.5 ? M.dawn : mixMood(M.dawn, M.sunrise, ss(326.5, 332, t)), ss(322.4, 325.4, t));
  add(322.45, 327.83, pier, (u) => {
    const a = lerp(-0.42, 0.34, esin(u));
    return { p: V(Math.sin(a) * 6.4, lerp(1.5, 1.05, u), -16.6 + Math.cos(a) * 6.4), l: V(0.05, 1.05, -16.6), fov: lerp(38, 32, esin(u)), ap: 0.28 };
  }, ({ t, cam }) => {
    pier.atm.set(dawn2(t), V(0, 0, -16.5), 9);
    pier.atm.u.uMilky.value = 1 - ss(322, 325, t);
    waitWhale(t, lerp(-6.5, -2.5, eo((t - 322) / 2)), -23.4, -1.7, 0.2);
    pier.whale.update(t, 0.3 * (1 - ss(323, 326, t)), 0.5);
    // she jumps down onto the boards
    const j = clamp((t - 323.05) / 0.95);
    const s0 = pier.whale.seat(1.4, 0.4, t);
    const wx = lerp(s0.x, 0.6, j);
    const wzz = lerp(s0.z, -16.6, j);
    const wy = lerp(s0.y, 0, j) + 4 * j * (1 - j) * 1.2;
    const hop = t > MEET ? back(t, 1.115) * 0.5 * Math.exp(-(t - MEET) * 0.35) : 0;
    W(pier).show(t, cam, { x: wx, y: wy + hop, z: wzz, ground: j > 0.6 ? 0 : null, keys: [[322, "hop"], [324.0, "smile"], [MEET, "hop"], [326.9, "smile"]], wind: 1.8, yaw: turn(cam, 0, -16.6), sq: j >= 1 ? -0.16 * Math.exp(-(t - 324) * 6) : 0 });
    K(pier).show(t, cam, { x: lerp(-1.5, -0.55, eo((t - 322.6) / 1.2)), z: -16.6, y: hop * 0.9, ground: 0, keys: [[322, "idle"], [323.4, "sad"], [MEET, "hop"], [326.9, "smile"]], wind: 1.5, yaw: turn(cam, 0, -16.6), walk: t < 323.6 ? 2.6 : 0 });
    pier.petals.update(t, V(0, 2.2, -17), ss(MEET - 0.2, MEET + 0.6, t));
    pier.motes.update(t, V(0, 1.4, -16), 1);
    pier.lamp.color.set("#ffcf8c").multiplyScalar(5 * (1 - ss(325, 328, t)));
  }, { bloom: 1.15, rays: 0.35 }, { k: "dissolve", d: 0.5 });

  // the first trick again, both of them this time
  const j2 = V(0, 0.98, -18.0);
  add(327.83, 333.2, pier, (u) => ({ p: align(M.sunrise.sun, j2, [-1.7, 0.5, 0.6], 3.7, u, esin(u * 1.2)), l: V(0, 0.98, -18), fov: lerp(36, 32, u), ap: 0.35, f: 3.7 }), ({ t, cam }) => {
    pier.atm.set(mixMood(M.dawn, M.sunrise, ss(326.5, 331, t)), V(0, 0, -17.5), 6);
    const k = ss(329.4, 331.6, t);
    pier.post.visible = true;
    pier.jars!.set(0, { x: 0, y: 0.66, z: -18, s: 0.92, type: k > 0.01 ? J.dawn : J.empty, fill: k * 1.03, glow: 0.5 + k * 0.12, ry: 0.4 });
    const w = W(pier).show(t, cam, { x: 0.92, z: -18.1, keys: [[327, "smile"], [331.7, "hop"]], wind: 1.1, head: 0.06, y: t > 331.7 ? back(t) * 0.35 : 0 });
    const c = K(pier).show(t, cam, { x: -0.92, z: -18.1, keys: [[327, "smile"], [331.7, "hop"]], wind: 1.1, head: -0.06, y: t > 331.7 ? back(t + 0.06) * 0.35 : 0 });
    for (const a of [w, c]) a.light(0, V(0, 1.2, -17.6), "#ffc890", 0.9 * k, 1.2);
    pier.petals.update(t, V(0, 1.8, -17.5), 0.8);
  }, { rays: 0.95, bloom: 1.15 }, { k: "dissolve", d: 0.7 });

  // out of the bottle again, into this year's morning
  add(333.2, 337.08, table, (u) => {
    const k = eio(u * 1.02);
    return { p: V(lerp(0.3, 0.95, k), lerp(0.78, 1.08, k), lerp(0.9, 2.35, k)), l: V(lerp(0, 0.04, k), lerp(0.76, 0.8, k), -0.2), fov: lerp(44, 37, k), ap: 0.45 + 0.35 * k, f: lerp(1.05, 2.5, k) };
  }, () => {
    table.atm.set(M.sunrise, V(0, 0.5, 0), 6);
    table.jars!.set(0, { s: 2.25, type: J.portal, glow: 1, ry: -0.3 });
  }, () => ({ bloom: 1.0, vignette: 0.45, rays: 0.3 }), undefined, "prev");

  // the shelf, every bottle they ever filled
  add(337.08, 340.58, table, mv([1.75, 1.12, 3.7], [1.4, 2.0, 5.2], [0.1, 0.95, -0.6], [0.05, 1.12, -0.8], { fov: [38, 34], ap: 0.5, f: [2.6, 4.2] }), ({ t }) => {
    table.atm.set(M.sunrise, V(0, 0.5, 0), 6);
    const g = ss(337.4, 340.2, t);
    table.jars!.set(0, { s: 2.25, type: J.dawn, glow: 0.5 + 0.5 * g, fill: 1.02, ry: -0.3 });
    for (let i = 1; i < 6; i++) table.jars!.set(i, { x: [-2.6, 2.4, -1.5, 3.3, -3.5][i - 1], z: -2.1 - hash(i) * 0.5, s: 1.2 + hash(i * 2) * 0.4, type: [5, 3, 2, 6, 1][i - 1], glow: 0.35 + 0.5 * g, ry: i });
    table.dust.update(t, V(0, 1.6, 0), 0.5 + 0.5 * g);
  }, { bloom: 1.0, vignette: 0.42, rays: 0.3 }, { k: "dissolve", d: 0.6 });

  // and the light they kept
  add(340.58, 349.2, table, mv([1.0, 1.95, 4.5], [0.15, 2.6, 3.5], [-0.6, 1.5, -2.6], [-0.5, 1.62, -2.85], { fov: [36, 30], ap: 0.4, f: [4, 6] }), ({ t }) => {
    table.atm.set(mixMood(M.sunrise, M.dawn, ss(342.5, 346.5, t)), V(0, 1, -2), 6);
    const g = 0.85 + 0.45 * ss(341, 345, t);
    table.jars!.set(0, { s: 2.25, type: J.dawn, glow: g, fill: 1.02, ry: -0.3 });
    for (let i = 1; i < 6; i++) table.jars!.set(i, { x: [-2.6, 2.4, -1.5, 3.3, -3.5][i - 1], z: -2.1 - hash(i) * 0.5, s: 1.2 + hash(i * 2) * 0.4, type: [5, 3, 2, 6, 1][i - 1], glow: g, ry: i });
    table.dust.update(t, V(0, 1.8, -1), 1);
  }, ({ t }) => ({ bloom: 1.05, vignette: 0.4, rays: 0.35, exposure: 1 + 0.22 * ss(343, 348, t) }), { k: "dissolve", d: 0.8 });

  for (let i = 0; i < shots.length; i++) shots[i].b = i < shots.length - 1 ? shots[i + 1].a : END + 1;
  return { shots, stages, table, lamp };
}

function eback0(t: number) {
  t = clamp(t);
  const n = 7.5625;
  const d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
}
