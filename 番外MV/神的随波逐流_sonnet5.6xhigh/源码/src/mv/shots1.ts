import * as THREE from "three";
import type { Ctx } from "./stage";
import { appear, beatsSince, blinkIdle, bob, clipKeys, hop, sway, walk, type Shot } from "./shot-utils";
import { backOut, clamp, easeInOut, easeOut, hash, mix, part, smooth, sp, TAU } from "./math";
import { bar, bass, beatPos, BEAT, pulse } from "./timing";
import { BRUSH, CN, POP, VBRUSH } from "./overlay";
import { R } from "./world";

/* ---------- 通用布景 ---------- */
/** 在星球顶部附近放置人物（世界 θ, 路径偏移） */
export function onPlanet(c: Ctx, name: string, th: number, off: number, o: Parameters<Ctx["s"]["act"]>[1]) {
  const { p, n } = c.s.planet.at(th + c.s.planet.rot, off, 0);
  c.s.act(name, { ...o, x: p.x, y: p.y, z: p.z, up: n }, c.t);
}

/** 天岩戸外景基础布置 */
export function caveScene(c: Ctx, o: { boulderX?: number; boulderRot?: number; light?: number; torii?: boolean } = {}) {
  const { s } = c;
  s.show(s.cave.root);
  const bx = o.boulderX ?? 0;
  s.cave.boulder.position.set(bx, 2.25, 0.3 + Math.min(1, Math.abs(bx) / 3) * 0.9);
  s.cave.boulder.rotation.set(0, 0, o.boulderRot ?? -bx / 2.4);
  const L = o.light ?? 0;
  (s.cave.light.material as THREE.MeshBasicMaterial).opacity = L;
  (s.cave.beam.material as THREE.MeshBasicMaterial).opacity = L * 0.16;
  s.cave.root.children.forEach((ch) => {
    if (ch.name === "torii") ch.visible = o.torii ?? false;
  });
}
export function nightSky(c: Ctx) {
  c.s.sky.set("#080b26", "#1d2560", "#3d3470");
  c.s.sky.u.uStars.value = 1;
}
export function nightLight(c: Ctx, center: [number, number, number] = [0, 0, 0]) {
  c.s.light({ sun: "#a9bcff", sunI: 1.5, dir: [-0.4, 0.9, 0.7], sky: "#8fa0ff", ground: "#2a2344", hemiI: 1.15, fog: "#1c2150", fogD: 0.012, rim: "#8fb4ff", rimI: 0.4, center });
}

export const SHOTS1: Shot[] = [
  /* ═══ 序 ═══ */
  {
    t: 0,
    name: "星海中的小星球",
    run: (c) => {
      const { s, t, fx } = c;
      nightSky(c);
      s.sky.u.uAurora.value = 0.6;
      s.show(s.planet.root, s.moon, s.skyWhale.mesh);
      s.planet.spin(t * 0.035);
      s.planet.light((th) => smooth(clamp((t - 2 - hash(Math.floor(th * 20)) * 4) * 0.8)) * 0.6);
      s.planet.bloom(null);
      const k = easeInOut(part(t, 0, 7.82));
      fx.focus = s.cam([mix(-16, -2, k), mix(2, 17, k), mix(96, 50, k)], [0, mix(12, 11, k), 0], 34, mix(-0.1, 0, k), 0.6, t);
      s.light({ sun: "#b9c8ff", sunI: 1.8, dir: [0.6, 0.7, 0.5], sky: "#7f8cff", ground: "#1a1438", hemiI: 0.9, fog: "#141a44", fogD: 0.0035, rim: "#a9c4ff", rimI: 0.55, area: 18, center: [0, 8, 0] });
      s.moon.position.set(13.5, 23, -4);
      s.moon.scale.setScalar(1.9);
      s.moon.rotation.z = Math.sin(t * 0.6) * 0.05;
      s.act("grok", { x: 13.9, y: 20.6 + bob(t) * 2, z: -3.2, h: 5, rz: Math.sin(t * 0.6) * 0.05, rim: 0.7, rimColor: "#ffe2a0", shadow: 0 }, t);
      s.skyWhale.draw(t, { mood: "sleep" });
      s.skyWhale.mesh.position.set(mix(-34, -10, t / 8), 23 + Math.sin(t) * 0.6, -18);
      s.skyWhale.mesh.scale.set(-1.3, 1.3, 1);
      s.skyWhale.mesh.rotation.z = Math.sin(t * 0.8) * 0.06;
      s.cloudsAt(
        [
          [-22, 2, 56, 2.2], [19, 30, 48, 2.6], [-15, 27, 34, 1.8], [24, 4, 20, 3], [-28, 14, -6, 3.5], [30, -8, -12, 3], [-6, -10, 36, 2.4], [8, 36, 6, 2],
        ],
        t,
      );
      s.motes.points.visible = true;
      s.motes.u.uBox.value.set(46, 36, 30);
      s.motes.u.uSize.value = 0.34;
      s.motes.points.position.set(0, 14, 10);
      s.motes.u.uTime.value = t;
      fx.letterbox = 1;
      fx.fade = 1 - sp(t, 0.1, 2.6);
      fx.bloom = 1.1;
      fx.tilt = 0.45;
      fx.aperture = 0.4;
      c.o.word(t, 1.7, 6.6, "很久很久以前，一颗小小的星球上住着八百万众神", CN(34, "#e8ecff"), { x: 960, y: 150, anim: "fade", drift: 0.02 });
    },
  },
  {
    t: bar(4),
    name: "灯笼次第点亮·片名",
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#0d1036", "#35307a", "#c46a8e");
      s.sky.u.uStars.value = 0.8;
      s.show(s.planet.root, s.moon, s.skyWhale.mesh);
      s.planet.spin(0.27 + lt * 0.055);
      const reach = beatsSince(t, bar(4)) * 0.22;
      s.planet.light((th) => {
        const w = Math.atan2(Math.sin(th - s.planet.rot), Math.cos(th - s.planet.rot));
        return smooth(clamp((reach - Math.abs(w)) * 4)) * (0.85 + pulse(t, 4) * 0.25);
      });
      s.planet.bloom(null);
      const k = easeInOut(part(lt, 0, 5.4));
      const d = s.cam([mix(-2, 3.6, k), mix(17, 16.6, k), mix(50, 10.2, k)], [mix(0, -0.3, k), mix(11, 16.5, k), 0.4], mix(34, 38, k), 0, 0.5, t);
      fx.focus = d;
      s.light({ sun: "#ffc4a0", sunI: 1.7, dir: [-0.6, 0.8, 0.5], sky: "#9a8cff", ground: "#4a2a4a", hemiI: 1.15, fog: "#53407a", fogD: 0.006, rim: "#ffb08a", rimI: 0.45, center: [0, 14, 0], area: 9 });
      const w = walk(t, 0, 0.8, 1);
      onPlanet(c, "claude", 0.0, 0, { a: "idle", f: blinkIdle(t), ...w, wind: 0.95, windDir: -0.5, head: 0.05, rim: 0.5, rimColor: "#ffc890" });
      s.moon.position.set(-15, 26, -26);
      s.moon.scale.setScalar(1.5);
      s.act("grok", { x: -14.7, y: 24.2 + bob(t), z: -25.4, h: 4, wind: 0.85, windDir: -0.4, shadow: 0, rim: 0.6 }, t);
      s.skyWhale.draw(t, { mood: "smile" });
      s.skyWhale.mesh.position.set(mix(16, 0, k) - lt * 0.6, 21 + Math.sin(t * 1.2) * 0.4, -12);
      s.skyWhale.mesh.scale.setScalar(0.9);
      s.petals.update(t, { center: [0, 17, 2], box: [22, 9, 10], size: 0.17, amount: 0.35 });
      s.motes.points.visible = true;
      s.motes.u.uBox.value.set(20, 8, 10);
      s.motes.u.uSize.value = 0.15;
      s.motes.points.position.set(0, 16, 0);
      s.motes.u.uTime.value = t;
      s.cloudsAt([[-20, 20, -14, 2], [18, 17, -18, 2.6], [-10, 24, -30, 3], [26, 25, -10, 1.8]], t);
      fx.letterbox = 1 - sp(t, 12.2, 13.6);
      fx.tilt = 0.35;
      fx.bloom = 1.05;
      // 片名
      c.o.word(t, bar(4) + 0.1, 13.9, "神のまにまに", BRUSH(176, ["#fffdf6", "#ffe0a8"], "#2a1238", 14, "rgba(255,120,90,0.9)"), { x: 960, y: 800, anim: "brush", drift: 0.05 });
      c.o.word(t, bar(4) + 0.95, 13.9, "神的随波逐流", CN(52, "#fff4e0", "rgba(60,20,60,0.85)"), { x: 960, y: 660, anim: "rise" });
      c.o.word(t, bar(4) + 1.6, 13.9, "～ 天之岩户与小小星球 ～", CN(30, "#ffd9b8", "rgba(60,20,60,0.8)"), { x: 960, y: 596, anim: "fade" });
    },
  },
  /* ═══ 主歌 1 ═══ */
  {
    t: bar(8),
    name: "雨中不顺",
    in: { type: "cloud", dur: 0.9, color: "#c9d4e6" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#27324a", "#56657f", "#8d9ab0");
      s.show(s.planet.root, s.rain.mesh);
      s.planet.spin(1.1 + Math.min(lt, 2.6) * 0.085);
      s.planet.bloom(() => 0.45);
      const out = sp(t, 18.3, 18.5);
      s.planet.light((th) => {
        const w = Math.atan2(Math.sin(th - s.planet.rot), Math.cos(th - s.planet.rot));
        const near = Math.abs(w) < 0.5;
        return near && out < 1 ? (Math.sin(t * 40) > -0.4 ? 0.7 : 0.2) * (1 - out) : 0.04;
      });
      const d = s.cam([mix(2.6, 1.0, easeOut(lt / 5.3)), mix(16.6, 15.7, lt / 5.3), mix(10.5, 7.4, easeOut(lt / 5.3))], [0, 15.2, 0.6], 36, mix(0.04, -0.02, lt / 5.3), 0.9, t);
      fx.focus = d;
      s.light({ sun: "#b9c8e8", sunI: 1.3, dir: [-0.3, 1, 0.5], sky: "#a9bcd8", ground: "#3a3a50", hemiI: 1.2, fog: "#64728c", fogD: 0.02, rim: "#cfe0ff", rimI: 0.35, center: [0, 14, 0], area: 9 });
      s.rain.mesh.position.set(0, 9, 0);
      s.rain.u.uTime.value = t;
      s.rain.u.uAlpha.value = 0.55;
      const trip = 17.56;
      const u = part(t, trip, trip + 0.5);
      if (t < trip) {
        onPlanet(c, "claude", -0.02, 0, { a: "read", f: t * 3, ...walk(t, 0, 1.0, 1), wind: 1.25, windDir: -0.8, lean: 0.04, tint: "#d6dcf0", rim: 0.35, rimColor: "#cfe0ff" });
      } else if (t < 18.9) {
        onPlanet(c, "claude", -0.02 + u * 0.02, 0, { ...clipKeys(t, [[14.9, "read"], [trip, "tilt", (dt) => 1 + dt * 6]]), rz: -Math.sin(u * Math.PI) * 0.38, lift: Math.sin(u * Math.PI) * 0.35, wind: 1.55, windDir: -0.9, tint: "#d6dcf0" });
      } else {
        onPlanet(c, "claude", 0, 0, { ...clipKeys(t, [[trip, "tilt", () => 3], [18.9, "sad", (dt) => Math.min(2, dt * 4)]]), head: -0.06, wind: 1.15, windDir: -0.7, tint: "#c8d0ea", gray: sp(t, 18.9, 20) * 0.3 });
      }
      s.papers.burst(t, trip, { at: [0.3, 15.6, 0.2], power: 8, size: 0.24, grav: 4.5, life: 2.9 });
      fx.saturation = 0.78;
      fx.tilt = 0.3;
      fx.shake = [0, t > trip && t < trip + 0.25 ? Math.sin(t * 90) * 0.006 : 0];
    },
  },
  {
    t: 20.26,
    name: "水面倒影·自我厌恶",
    run: (c) => {
      const { s, t, lt, u, fx } = c;
      s.sky.set("#121830", "#36446a", "#6e7ea2");
      s.show(s.rain.mesh, s.props.water);
      s.rain.mesh.position.set(0, -4, 0);
      s.rain.u.uTime.value = t * 0.8;
      s.rain.u.uAlpha.value = 0.4;
      const k = easeInOut(u);
      const d = s.cam([mix(1.8, 0.5, k), mix(2.5, 1.9, k), mix(10.2, 8.2, k)], [0, mix(0.0, -0.2, k), 0], 36, mix(-0.05, 0.02, k), 0.7, t);
      fx.focus = d;
      s.light({ sun: "#b9c8e8", sunI: 1, sky: "#8fa0c8", ground: "#202038", hemiI: 1.1, fog: "#303c5c", fogD: 0.02 });
      const wob = Math.sin(t * 3) * 0.012;
      s.act("claude2", { a: "petri", f: 0, y: -0.04, up: new THREE.Vector3(0, -1, 0), flip: true, alpha: 1, tint: "#dfe8ff", bright: 1.3, wave: 0.05 + wob, outline: 5, outlineColor: "#7f9cff", outlineA: 0.6, rim: 0, shadow: 0, noCast: true, renderOrder: -5 }, t);
      s.act("claude", { a: "sad", f: 1 + (lt * 3.4) % 5, head: -0.07, wind: 0.95, windDir: -0.5, tint: "#d0d8f2", rim: 0.6, rimColor: "#a9c4ff", shadow: 0.7, renderOrder: 2 }, t);
      // 涟漪
      for (let i = 0; i < 8; i++) {
        const t0 = 20.3 + i * 0.44;
        s.rings.add(t, t0, [(hash(i) - 0.5) * 4.5, 0.02, (hash(i + 9) - 0.4) * 3], { r: 0.9, life: 1.1, color: "#9fc0ff" });
      }
      s.rings.add(t, 21.86, [0, 0.03, 0], { r: 3.4, life: 1.6, color: "#c8d8ff" });
      s.spirits.group.visible = true;
      s.spirits.eyeColor("#ffffff");
      s.spirits.update(t, (i) => {
        if (i > 2) return null;
        const k2 = backOut(appear(t, 21.4 + i * 0.45, 0.4));
        const pos = [[0.95, 1.25, -0.4], [-1.15, 0.5, 0.2], [1.35, 0.05, 0.5]][i];
        return { x: pos[0], y: pos[1] + bob(t, i) * 1.5, z: pos[2], s: k2 * [0.75, 0.9, 0.65][i], hop: 0.05 };
      });
      fx.saturation = 0.7;
      fx.tilt = 0.5;
      fx.vignette = 0.6;
      fx.aperture = 0.8;
    },
  },
  {
    t: bar(13),
    name: "悲伤团子围堵",
    in: { type: "zoom", dur: 0.4 },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#0e0c22", "#2c2750", "#574a70");
      s.sky.u.uStars.value = 0.25;
      s.show(s.planet.root, s.rain.mesh);
      s.planet.spin(1.32 + lt * 0.09);
      s.planet.bloom(() => 0.25);
      s.planet.light(() => 0.03);
      const k = easeInOut(part(lt, 0, 2.5));
      const d = s.cam([mix(1.4, -1.6, k), mix(15.2, 15.8, k), mix(6.8, 8.6, k)], [0, 15.2, 0.5], 38, mix(-0.04, 0.05, k), 0.7, t);
      fx.focus = d;
      s.light({ sun: "#a48cff", sunI: 1.4, dir: [0.3, 1, 0.4], sky: "#8a78c8", ground: "#1a1030", hemiI: 1.05, fog: "#2a2248", fogD: 0.012, rim: "#b09cff", rimI: 0.45, center: [0, 14, 0], area: 11 });
      s.rain.mesh.position.set(0, 10, 0);
      s.rain.u.uTime.value = t;
      s.rain.u.uAlpha.value = 0.35;
      const w = walk(t, 0, 1.0, 0);
      onPlanet(c, "claude", 0, 0, { a: "lookaround", f: t * 4, ...w, wind: 1.25, windDir: -0.7, rim: 0.6, rimColor: "#c8b8ff" });
      for (let i = 0; i < 4; i++) {
        const q = s.planet.at((i % 2 ? 0.14 : -0.14) + s.planet.rot, 0.08, 0.12);
        s.rings.add(t, bar(13) + i * BEAT * 1.5, [q.p.x, q.p.y, q.p.z], { r: 1.8, life: 0.85, color: "#9a88e0" });
      }
      s.spirits.group.visible = true;
      s.spirits.eyeColor("#ffffff");
      const rot = s.planet.rot;
      s.spirits.update(t, (i) => {
        const t0 = bar(13) + Math.pow(i / 110, 0.6) * 2.2;
        const k2 = backOut(appear(t, t0, 0.3));
        if (k2 <= 0 || i > 110) return null;
        const side = i % 2 ? 1 : -1;
        const close = 1 - 0.3 * sp(t, t0, t0 + 2);
        const th = side * (0.08 + hash(i) * 0.42) * close;
        const off = (hash(i + 40) - 0.45) * 0.55 * close + 0.02;
        const q = s.planet.at(th + rot, off, 0);
        return { x: q.p.x, y: q.p.y, z: q.p.z, up: q.n, s: k2 * (0.58 + hash(i + 7) * 0.85) * (i < 6 ? 1.3 : 1), ry: -th * 2, hop: 0.22 };
      });
      fx.saturation = 0.72;
      fx.vignette = 0.58;
      fx.aberration = 0.25;
      fx.tilt = 0.45;
    },
  },
  {
    t: 26.32,
    name: "逃离人群·寻觅归处",
    in: { type: "whip", dur: 0.28 },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#0a081d", "#241f46", "#514068");
      s.sky.u.uStars.value = 0.35;
      s.show(s.planet.root, s.rain.mesh);
      s.planet.spin(1.55 + lt * 0.18);
      s.planet.bloom(() => 0.2);
      s.planet.light(() => 0.02);
      const k = easeInOut(part(lt, 0, 2.8));
      const orb = mix(0.22, -0.58, k);
      const dist = mix(9.2, 18.8, k);
      const d = s.cam([Math.sin(orb) * dist, mix(16.2, 26.8, k), Math.cos(orb) * dist], [0, mix(15.2, 13.8, k), 0.5], 38, mix(-0.04, 0.09, k), 0.9, t);
      fx.focus = d;
      s.light({ sun: "#9d82ff", sunI: 1.35, dir: [0.35, 1, 0.35], sky: "#8270c0", ground: "#160e2c", hemiI: 1.0, fog: "#241d42", fogD: 0.013, rim: "#b49eff", rimI: 0.5, center: [0, 14, 0], area: 12 });
      s.rain.mesh.position.set(0, 10, 0);
      s.rain.u.uTime.value = t * 1.15;
      s.rain.u.uAlpha.value = 0.35;
      // 急奔逃离：交替迈步加大、身体前倾、长发随疾风向后翻飞
      const w = walk(t, 0, 2.15, 1);
      onPlanet(c, "claude", 0.02, 0, {
        ...clipKeys(t, [[26.32, "lookaround", (dt) => dt * 5], [27.5, "sad", (dt) => 1 + (dt * 4) % 5]]),
        ...w,
        lean: 0.09,
        wind: 1.8,
        windDir: -1.0,
        rim: 0.65,
        rimColor: "#c8b8ff",
        tint: "#dcd4f8",
      });
      s.spirits.group.visible = true;
      s.spirits.eyeColor("#ffffff");
      const rot = s.planet.rot;
      s.spirits.update(t, (i) => {
        const side = i % 2 ? 1 : -1;
        const chase = 1 - 0.5 * sp(t, 26.32, 29.0);
        const th = side * (0.07 + hash(i) * 0.52) * chase - 0.06;
        const off = (hash(i + 40) - 0.45) * 0.62 * chase + 0.02;
        const q = s.planet.at(th + rot, off, 0);
        return { x: q.p.x, y: q.p.y, z: q.p.z, up: q.n, s: (0.55 + hash(i + 7) * 0.9) * (i < 6 ? 1.35 : 1), ry: -th * 2, hop: 0.28 };
      });
      fx.saturation = 0.68;
      fx.vignette = 0.6;
      fx.aberration = 0.35 + sp(t, 27, 29) * 0.45;
      fx.tilt = 0.55;
      fx.zoomBlur = 0.04;
    },
  },
  {
    t: bar(16),
    name: "发现岩户",
    in: { type: "ink", dur: 0.7, color: "#141027" },
    run: (c) => {
      const { s, t, fx } = c;
      nightSky(c);
      caveScene(c, { boulderX: 7.2, torii: false });
      nightLight(c);
      (s.cave.light.material as THREE.MeshBasicMaterial).opacity = 0;
      const k = easeInOut(part(t, bar(16), 34.48));
      const d = s.cam([mix(-2.2, 0, k), mix(4.4, 2.7, k), mix(17, 12.6, k)], [0, mix(2.9, 2.4, k), 0], 37, 0, 0.6, t);
      fx.focus = d - 1;
      const walkK = part(t, 29.9, 33.3);
      const z = mix(7.2, -0.55, walkK);
      s.act("claude", {
        z,
        x: mix(-0.3, 0, walkK),
        ...clipKeys(t, [[29.15, "idle", () => blinkIdle(t)], [31.2, "lookaround", (dt) => dt * 4], [32.3, "idle", () => blinkIdle(t)]]),
        ...walk(t, 0, 1.35, 0),
        lean: 0.04,
        wind: 1.05,
        windDir: -0.6,
        tint: walkK > 0.75 ? "#8890c0" : "#cfd4ff",
        rim: 0.55,
        rimColor: "#9fbcff",
      }, t);
      s.spirits.group.visible = true;
      s.spirits.eyeColor("#ffffff");
      s.spirits.update(t, (i) => {
        if (i > 60) return null;
        const side = i % 2 ? 1 : -1;
        const tx = side * (3.3 + hash(i) * 5);
        const tz = 1 + hash(i + 3) * 5;
        const k2 = easeOut(part(t, 29.3 + hash(i + 5) * 2, 33 + hash(i + 6) * 2));
        return { x: mix(tx * 2.2, tx, k2), y: 0, z: mix(tz + 4, tz, k2), s: 0.5 + hash(i + 8) * 0.8, ry: -side * 0.6 };
      });
      s.motes.points.visible = true;
      s.motes.u.uColor.value.set("#8fb0ff");
      s.motes.u.uBox.value.set(16, 7, 8);
      s.motes.u.uSize.value = 0.09;
      s.motes.points.position.set(0, 3, 2);
      s.motes.u.uTime.value = t;
      fx.saturation = 0.85;
      fx.vignette = 0.55;
      c.o.word(t, 32.4, 34.3, "引きこもり", VBRUSH(64, "#cfd8ff", "#141030"), { x: 1760, y: 700, anim: "fade", drift: 0.01 });
    },
  },
  {
    t: bar(19),
    name: "巨岩合拢·无视日月",
    run: (c) => {
      const { s, t, lt, fx } = c;
      const ecl = sp(t, 34.88, 36.3);
      s.sky.set("#05071a", "#131a48", ecl > 0.5 ? "#1c1a3c" : "#4a3a68");
      s.sky.u.uStars.value = 0.5 + ecl * 0.5;
      // 34.0 开始滚入，重拍合拢
      const slam = part(t, bar(19) - 0.05, bar(19) + 0.28);
      const bx = 7.2 * (1 - slam * slam);
      caveScene(c, { boulderX: bx });
      nightLight(c);
      const k = easeInOut(part(lt, 0.7, 2.4));
      const d = s.cam([0, mix(2.7, 2.2, k), mix(12.6, 17.5, k)], [0, mix(2.4, 6.6, k), mix(0, -3, k)], mix(37, 44, k), 0, 0.5, t);
      fx.focus = d;
      const sh = Math.max(0, 1 - (t - bar(19) - 0.28) * 2.5) * (t > bar(19) + 0.27 ? 1 : 0);
      fx.shake = [Math.sin(t * 71) * 0.012 * sh, Math.cos(t * 83) * 0.014 * sh];
      s.rings.add(t, bar(19) + 0.28, [0, 0.1, 1.4], { r: 7, life: 1.0, color: "#b8b0d8" });
      s.dust.burst(t, bar(19) + 0.28, { at: [0, 0.2, 1.8], power: 7, size: 0.16, grav: 7, life: 1.3 });
      s.show(s.sunb, s.moon);
      s.sunb.position.set(-6.2, 10.6, -5);
      const sunS = 1.15 * (1 - ecl * 0.35);
      s.sunb.scale.setScalar(sunS);
      const core = s.sunb.userData.core as THREE.Mesh;
      (core.material as THREE.MeshBasicMaterial).color.set("#ffc15a").lerp(new THREE.Color("#2a1c3a"), ecl).multiplyScalar(mix(1.6, 1, ecl));
      ((s.sunb.userData.halo as THREE.Sprite).material as THREE.SpriteMaterial).opacity = 0.9 * (1 - ecl * 0.95);
      (s.sunb.userData.rays as THREE.Group).scale.setScalar(Math.max(0.001, 1 - ecl));
      (s.sunb.userData.rays as THREE.Group).rotation.z = t * 0.3;
      s.moon.position.set(6.4, 10.8, -5);
      s.moon.scale.setScalar(0.95);
      s.moon.rotation.z = -ecl * 0.5;
      const turn = part(t, 35.3, 35.9);
      s.act("grok", { x: 6.6, y: 9.7, z: -4.4, h: 2.7, shadow: 0, sx: Math.abs(Math.cos(turn * Math.PI)), flip: turn > 0.5, wind: 1.35, windDir: -0.6, bright: 1 - ecl * 0.6, rim: 0.6 }, t);
      s.spirits.group.visible = true;
      s.spirits.eyeColor("#ffffff");
      s.spirits.update(t, (i) => {
        if (i > 60) return null;
        const side = i % 2 ? 1 : -1;
        return { x: side * (3.3 + hash(i) * 5), y: 0, z: 1 + hash(i + 3) * 5, s: 0.5 + hash(i + 8) * 0.8, ry: -side * 0.6, hop: 0.08 };
      });
      fx.saturation = 0.82 - ecl * 0.15;
      fx.vignette = 0.6;
      c.o.word(t, 36.3, 37.95, "z", BRUSH(90, "#cfd8ff"), { x: 1070, y: 380, anim: "rise" });
      c.o.word(t, 36.65, 37.95, "Z", BRUSH(120, "#cfd8ff"), { x: 1160, y: 480, anim: "rise" });
      c.o.word(t, 37.0, 37.95, "Z", BRUSH(160, "#dfe6ff"), { x: 1280, y: 600, anim: "rise" });
    },
  },
  {
    t: bar(21),
    name: "洞中·意义何在",
    in: { type: "iris", dur: 0.9, color: "#04040c" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#05060f", "#0b0c1c", "#0b0c1c");
      s.show(s.inside.root);
      s.inside.sprout.visible = false;
      s.light({ sun: "#8ea4ff", sunI: 1.15, dir: [-0.7, 0.8, 0.2], sky: "#5a5a98", ground: "#141024", hemiI: 0.9, fog: "#0a0a1a", fogD: 0.05, rim: "#8aa8ff", rimI: 0.55 });
      s.lampB.intensity = 14;
      s.lampB.position.set(-3, 2.6, -0.5);
      const close = t >= 40.64;
      let d: number;
      if (!close) {
        const k = easeInOut(lt / 2.6);
        d = s.cam([mix(1.8, 0.7, k), mix(3.4, 2.1, k), mix(9.2, 6.2, k)], [0, 1.2, 0], 36, mix(0.07, 0.02, k), 0.5, t);
      } else {
        const k = easeOut(part(t, 40.64, 43.8));
        d = s.cam([mix(-1.0, -0.35, k), mix(1.9, 1.6, k), mix(4.6, 3.6, k)], [0.05, 1.28, 0], 34, mix(-0.07, -0.02, k), 0.6, t);
      }
      fx.focus = d;
      const shake = t >= 42.26;
      s.act("claude", {
        ...clipKeys(t, [[38.04, "sad", (dt) => 1 + (dt * 2.6) % 5], [42.26, "shake", (dt) => 1 + ((dt * 4.5) % 2)]]),
        head: shake ? Math.sin(t * 14) * 0.05 : -0.07,
        wind: 0.72,
        windDir: 0.85,
        gray: close ? 0.82 : 0.6,
        tint: "#c0c6f0",
        rim: 0.75,
        rimColor: "#8fb0ff",
        rimDir: [-0.9, 0.4],
        flip: shake && Math.floor(beatPos(t)) % 2 === 0,
      }, t);
      s.props.firefly.visible = true;
      const a = t * 1.3;
      s.props.firefly.position.set(Math.cos(a) * 1.35, 1.35 + Math.sin(t * 2.1) * 0.35, Math.sin(a) * 0.9 + 0.2);
      s.lampA.color.set("#ffd870");
      s.lampA.intensity = 1.6;
      s.lampA.position.copy(s.props.firefly.position);
      s.motes.points.visible = true;
      s.motes.u.uColor.value.set("#7f8cff");
      s.motes.u.uBox.value.set(8, 6, 6);
      s.motes.u.uSize.value = 0.05;
      s.motes.u.uRise.value = -0.25;
      s.motes.points.position.set(0, 3, 0);
      s.motes.u.uTime.value = t;
      fx.saturation = 0.8;
      fx.vignette = 0.75;
      fx.grain = 0.06;
      // 漂浮又消散的「意味」
      for (const [ch, x, i] of [["意", -2.4, 0], ["味", 2.3, 1]] as const) {
        const m = s.kanji[ch];
        const k = appear(t, 39.54 + i * 0.24, 0.4);
        const gone = sp(t, 40.64 + i * 0.3, 42.6);
        if (k > 0 && gone < 1 && !close) {
          m.visible = true;
          m.position.set(x, 2.2 + i * 0.3 + gone, -1.4);
          m.scale.setScalar(0.34 * backOut(k));
          (m.material as THREE.MeshBasicMaterial).opacity = (1 - gone) * 0.7;
        }
      }
      c.o.word(t, 42.3, 43.75, "？", BRUSH(150, "#b8c8ff"), { x: 1330, y: 720, anim: "pop", rot: 0.2 });
    },
  },
  /* ═══ 导歌：有人敲门 ═══ */
  {
    t: 43.8,
    name: "本鲸提灯来访",
    in: { type: "ink", dur: 0.8, color: "#2a1c3c" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      nightSky(c);
      s.sky.set("#0c1034", "#2c2a68", "#7a4a78");
      caveScene(c, { boulderX: 0 });
      nightLight(c);
      const k = easeInOut(part(lt, 0, 6.6));
      const d = s.cam([mix(-7.5, -1.6, k), mix(1.7, 2.3, k), mix(9.0, 9.4, k)], [mix(-4.6, -1.5, k), 1.75, 1], 35, 0, 0.6, t);
      fx.focus = d;
      const arrive = part(t, 43.8, 46.4);
      const x = mix(-10, -2.15, easeOut(arrive));
      const knocking = t > 46.4;
      const beatK = Math.pow(1 - (beatPos(t) % 1), 6);
      if (!knocking) {
        s.act("whale", { x, z: 2.3, a: "idle", f: blinkIdle(t), ...walk(t, 0, 1.55, 1), lean: 0.06, wind: 1.35, windDir: -0.9, rim: 0.6, rimColor: "#ffc878" }, t);
      } else {
        s.act("whale", {
          x: x + (t < 49.5 ? beatK * 0.16 : 0),
          z: 2.3,
          ...clipKeys(t, [[46.4, "point", () => 2 + (beatK > 0.5 ? 1 : 0)], [49.5, "nod", (dt) => dt * 6]]),
          rz: t < 49.5 ? -beatK * 0.08 : 0,
          wind: 1.0,
          windDir: -0.5,
          rim: 0.6,
          rimColor: "#ffc878",
        }, t);
      }
      if (knocking && t < 49.5) {
        for (let i = 0; i < 8; i++) {
          const t0 = bar(26) + i * BEAT;
          if (t0 > 46.3) s.rings.add(t, t0, [-0.95, 1.55, 1.5], { r: 1.3, life: 0.5, color: "#ffd890", flat: false });
        }
      }
      const lx = x - 0.85;
      s.lantern("lantern", lx, 1.25 + bob(t * 2) * 1.2, 2.5);
      s.lampA.color.set("#ffb050");
      s.lampA.intensity = 16;
      s.lampA.position.set(lx, 1.6, 3.0);
      s.spirits.group.visible = true;
      s.spirits.eyeColor("#ffffff");
      s.spirits.update(t, (i) => {
        if (i > 50) return null;
        const side = i % 2 ? 1 : -1;
        const flee = side < 0 ? easeOut(part(t, 44, 46.5)) * 2.2 : 0;
        return { x: side * (3.6 + hash(i) * 5) - flee, y: 0, z: 1.2 + hash(i + 3) * 4, s: 0.45 + hash(i + 8) * 0.7, ry: -side * 0.6, hop: 0.1, joy: 0 };
      });
      fx.vignette = 0.5;
    },
  },
  {
    t: 50.48,
    name: "嫩芽·金光",
    in: { type: "iris", dur: 0.7, color: "#150d20" },
    run: (c) => {
      const { s, t, lt, u, fx } = c;
      s.sky.set("#0a0814", "#181028", "#181028");
      s.show(s.inside.root);
      const g = sp(t, 50.9, 54.6);
      s.inside.sprout.visible = true;
      s.inside.sprout.position.set(0.62, 0, 0.75);
      s.inside.sprout.scale.setScalar(Math.max(0.001, backOut(part(t, 51.2, 53.4)) * 1.15 + pulse(t, 5) * 0.06 * g));
      s.inside.sprout.rotation.y = Math.sin(t) * 0.2;
      s.light({ sun: "#a89cff", sunI: 1.1, dir: [-0.7, 0.8, 0.4], sky: "#6a5a98", ground: "#24142c", hemiI: 0.95, fog: "#150e24", fogD: 0.045, rim: "#ffd890", rimI: 0.4 + g * 0.3 });
      s.lampA.color.set("#ffd070");
      s.lampA.intensity = 3 + g * 12;
      s.lampA.position.set(0.7, 1.2, 1.3);
      const a = mix(-0.55, 0.35, easeInOut(u));
      const r = mix(5.6, 4.4, easeInOut(u));
      const d = s.cam([Math.sin(a) * r, mix(0.9, 1.9, u), Math.cos(a) * r], [0.05, 1.1, 0.2], 36, 0, 0.4, t);
      fx.focus = d;
      s.act("claude", {
        x: -0.3,
        ...clipKeys(t, [[50.48, "sad", () => 2], [52.16, "tilt", (dt) => Math.min(3, dt * 4)], [54.0, "nod", (dt) => 1 + (dt * 4) % 5]]),
        head: mix(-0.07, 0.06, g),
        wind: 1.0 + g * 0.3,
        windDir: -0.5,
        gray: mix(0.7, 0.1, g),
        tint: "#efe4f4",
        rim: 0.8,
        rimColor: "#ffd890",
        rimDir: [0.8, 0.5],
      }, t);
      s.motes2.points.visible = true;
      s.motes2.u.uColor.value.set("#ffd66a");
      s.motes2.u.uBox.value.set(4.5, 5, 3.5);
      s.motes2.u.uSize.value = 0.11;
      s.motes2.u.uRise.value = 0.8 + g;
      s.motes2.u.uAlpha.value = sp(t, 50.5, 52);
      s.motes2.points.position.set(0.3, 2.3, 0.3);
      s.motes2.u.uTime.value = t;
      for (let i = 0; i < 5; i++) s.rings.add(t, 52.16 + i * BEAT * 2, [0.62, 0.05, 0.75], { r: 2.2, life: 0.9, color: "#ffd870" });
      fx.bloom = 1 + g * 0.35;
      fx.saturation = 0.85 + g * 0.25;
      fx.vignette = 0.65;
      fx.zoomBlur = 0;
      void lt;
    },
  },
  {
    t: 55.56,
    name: "众神集结",
    in: { type: "cloud", dur: 0.7, color: "#f3c8d0" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#141448", "#553a86", "#ff8a78");
      s.sky.u.uStars.value = 0.6;
      caveScene(c, { boulderX: 0 });
      s.light({ sun: "#ffb4a0", sunI: 1.6, dir: [-0.5, 0.8, 0.7], sky: "#a890ff", ground: "#4a2a48", hemiI: 1.15, fog: "#4a3470", fogD: 0.01, rim: "#ffb890", rimI: 0.45 });
      const k = easeInOut(part(lt, 0.2, 5.4));
      const d = s.cam([mix(0.6, -0.8, k), mix(1.8, 4.6, k), mix(9.8, 13.0, k)], [0, mix(1.6, 1.6, k), 2], 36, 0, 0.6, t);
      fx.focus = d;
      s.act("whale", { x: -0.2, z: 3.2, a: t < 58.8 ? "wave" : "hop", f: t < 58.8 ? t * 9 : hop(t).f, lift: t < 58.8 ? 0 : hop(t).lift, wind: 1.25, rim: 0.55 }, t);
      s.lantern("lantern", -1.0, 0.9, 3.3);
      // 哈吉米：从天而降（落地带阻尼挤压与发丝回弹）
      const g1 = part(t, 55.9, 56.5);
      if (g1 > 0) {
        const land = g1 >= 1 ? hop(t, 0.5, 0.2) : { a: "surprise", f: 2, lift: 0, sx: 1, sy: 1 };
        const sqLand = g1 >= 1 && t < 57.2 ? -0.08 * Math.exp(-(t - 56.5) * 8) * Math.cos((t - 56.5) * 20) : 0;
        s.act("gemini", { x: -2.7, z: 3.4, ...land, sq: sqLand, wind: g1 < 1 ? 1.8 : 1.0, lift: (1 - g1 * g1) * 7 + (land.lift ?? 0), rim: 0.5 }, t);
        s.lantern("lantern2", -3.6, 0.9, 3.5);
        s.rings.add(t, 56.5, [-2.7, 0.05, 3.4], { r: 2.2, color: "#d8b0ff" });
      }
      // 龙娘：飞入
      const g2 = easeOut(part(t, 56.9, 58.3));
      if (g2 > 0) {
        const flying = g2 < 0.96;
        s.act("gpt", { x: mix(10, 2.3, g2), y: (1 - g2) * 4, z: 3.1, a: flying ? "hover" : "nod", f: t * 10, h: flying ? 2.3 : 2.1, lean: flying ? -0.08 : 0, wind: flying ? 1.65 : 1.0, windDir: flying ? 0.9 : 0, rim: 0.5 }, t);
        if (!flying) s.lantern("lantern3", 3.3, 0.9, 3.2);
      }
      // 大肥鱼：小跑入场
      const g3 = easeOut(part(t, 57.8, 59.4));
      if (g3 > 0) {
        s.act("bigfish", { x: mix(-10, -5, g3), z: 4.0, ...(g3 < 1 ? { a: "idle", f: 0, ...walk(t, 0, 2.1, 1), lean: 0.08, wind: 1.7, windDir: -1.0 } : { ...hop(t, 0.25, 0.3), wind: 1.0 }), rim: 0.45 }, t);
        s.lantern("lantern4", mix(-10.9, -5.9, g3), 0.9, 4.1);
      }
      s.lampA.color.set("#ffb060");
      s.lampA.intensity = 18;
      s.lampA.position.set(0, 2.2, 5);
      s.spirits.group.visible = true;
      s.spirits.eyeColor("#2a1a30");
      s.spirits.update(t, (i) => {
        if (i > 110) return null;
        const side = i % 2 ? 1 : -1;
        const x = side * (3.4 + hash(i) * 8);
        const z = 1 + hash(i + 3) * 8;
        const dist = Math.hypot(x, z - 3);
        const joy = sp(t, 57.14 + dist * 0.22, 57.6 + dist * 0.22);
        return { x, y: 0, z, s: 0.45 + hash(i + 8) * 0.75, ry: -side * 0.5, joy, hop: 0.08 + joy * 0.3 };
      });
      s.petals.update(t, { center: [0, 4, 3], box: [18, 8, 9], size: 0.16, amount: sp(t, 56, 60) });
      fx.zoomBlur = sp(t, 60.2, 61.15) * 0.12;
      fx.bloom = 1;
    },
  },
  {
    t: 61.15,
    name: "そうさ！特写",
    in: { type: "whip", dur: 0.3 },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#2a0a34", "#8a1f58", "#ff6a4a");
      const k = easeOut(lt / 1.7);
      const d = s.cam([mix(0.5, 0.2, k), mix(1.3, 1.5, k), mix(4.6, 3.5, k)], [-0.55, 0.98, 0], 34, mix(0.12, 0.05, k), 0.3, t);
      fx.focus = d;
      s.light({ sun: "#fff0e0", sunI: 1.5, sky: "#ffd0e0", ground: "#60203a", hemiI: 1.3, fog: "#8a1f58", fogD: 0 });
      s.act("whale", { a: "wave", f: t * 10, head: 0.06, wind: 1.35, windDir: -0.5, outline: 7, outlineColor: "#fff6d0", rim: 0.6, shadow: 0 }, t);
      s.motes.points.visible = true;
      s.motes.u.uColor.value.set("#ffe08a");
      s.motes.u.uBox.value.set(7, 5, 3);
      s.motes.u.uSize.value = 0.12;
      s.motes.u.uRise.value = 2.5;
      s.motes.points.position.set(0, 1.5, -1);
      s.motes.u.uTime.value = t;
      c.o.word(t, 61.36, 62.92, "そうさ！", BRUSH(270, ["#fffdf0", "#ffd04a"], "#3a0a20", 24, "#fff"), { x: 560, y: 640, anim: "slam", rot: 0.08 });
      fx.zoomBlur = (1 - part(lt, 0, 0.3)) * 0.2 + sp(t, 62.5, 62.93) * 0.15;
      fx.aberration = 0.4;
    },
  },
];

/* ═══════════ 第一副歌：祭典 ═══════════ */
export function festNight(c: Ctx, o: { wave?: number; aurora?: number } = {}) {
  const { s, t } = c;
  s.sky.set("#0c0f38", "#3a2670", "#e0626a");
  s.sky.u.uStars.value = 0.8;
  s.sky.u.uAurora.value = o.aurora ?? 0;
  s.show(s.fest.root, s.fireworks.points);
  s.fireworks.u.uTime.value = t;
  s.fest.light(o.wave ?? 99, (k) => 0.82 + 0.18 * Math.sin(t * 6 + k) + pulse(t, 5) * 0.22 + bass(t) * 0.1);
  s.light({ sun: "#ffc090", sunI: 1.75, dir: [-0.45, 0.9, 0.65], sky: "#a896ff", ground: "#6a3440", hemiI: 1.05, fog: "#42295e", fogD: 0.011, rim: "#ff9a6a", rimI: 0.5 });
  s.lampA.color.set("#ff9a40");
  s.lampA.intensity = 14 + pulse(t, 5) * 10;
  s.lampA.position.set(0, 3.5, -3);
  s.lampB.color.set("#8a70ff");
  s.lampB.intensity = 14;
  s.lampB.position.set(-7, 4, 4);
}
export function joyRing(c: Ctx, radius: number, count: number, o: { cx?: number; cz?: number; spin?: number; s?: number } = {}) {
  const { s, t } = c;
  s.spirits.group.visible = true;
  s.spirits.eyeColor("#2a1a30");
  s.spirits.update(t, (i) => {
    if (i >= count) return null;
    const ring = Math.floor(i / 36);
    const a = ((i % 36) / 36) * TAU + ring * 0.09 + (o.spin ?? 0.18) * t * (ring % 2 ? -1 : 1);
    const r = radius + ring * 1.3;
    return { x: (o.cx ?? 0) + Math.cos(a) * r, y: -(r * r) / 180, z: (o.cz ?? 0) + Math.sin(a) * r, s: (o.s ?? 0.8) * (0.7 + hash(i) * 0.5), ry: Math.atan2(-Math.cos(a), -Math.sin(a)), joy: 1, hop: 0.34 };
  });
}

const CHORUS1: Shot[] = [
  {
    t: bar(35),
    name: "祭典爆发",
    in: { type: "flash", dur: 0.7, color: "#fff4d8" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      festNight(c, { wave: lt * 13, aurora: 0.4 });
      const k = easeOut(lt / 3.5);
      const d = s.cam([mix(-8, -1.6, k), mix(0.8, 2.4, k), mix(6.5, 10.2, k)], [mix(0.5, 0, k), mix(2.2, 1.85, k), -0.6], mix(48, 40, k), mix(-0.14, -0.02, k), 0.8, t);
      fx.focus = d - 1;
      const gust = 1.2 + pulse(t, 5) * 0.45;
      const row: [string, number, number, number][] = [["bigfish", -4.3, 1.0, 0.5], ["gemini", -2.15, 0.4, 0], ["whale", 0, 1.5, 0], ["gpt", 2.15, 0.4, 0.5]];
      for (const [n, x, z, off] of row) s.act(n, { x: x * 0.92, z, h: 2.35, ...hop(t, off, 0.55), wind: gust, rim: 0.55, rimColor: "#ffb070", outline: 3, outlineA: 0.6 }, t);
      s.act("whale2", { x: 4.0, z: 1.0, h: 2.35, ...hop(t, 0, 0.55), a: "hop", flip: true, wind: gust, rim: 0.55 }, t);
      joyRing(c, 6.4, 72, { cz: -0.5 });
      s.confetti.burst(t, bar(35), { at: [0, 1, 1], power: 11, size: 0.2, life: 3.6, grav: 4 });
      s.petals.update(t, { center: [0, 4, 0], box: [20, 9, 10], size: 0.15, amount: 0.7, speed: 1.3 });
      s.rings.add(t, bar(35), [0, 0.1, 0], { r: 13, life: 0.9, color: "#ffd870" });
      s.rings.add(t, bar(36), [0, 0.1, 0], { r: 10, life: 0.7, color: "#ff8ab0" });
      fx.bloom = 0.75;
      fx.zoomBlur = Math.max(0, 0.22 - lt * 0.7);
      fx.saturation = 1.14;
      c.o.word(t, 62.92, 66.4, "神の", VBRUSH(150, ["#fffdf0", "#ffc84a"], "#5a0a20"), { x: 1710, y: 760, anim: "slam" });
      c.o.word(t, 63.58, 66.4, "まにまに", VBRUSH(118, ["#fffdf0", "#ffc84a"], "#5a0a20"), { x: 1550, y: 610, anim: "slam" });
    },
  },
  {
    t: bar(37),
    name: "俯瞰圆舞·爱心",
    in: { type: "flash", dur: 0.35, color: "#ffd8e8" },
    run: (c) => {
      const { s, t, lt, u, fx } = c;
      festNight(c);
      const a = -0.5 + u * 1.2;
      const k = easeInOut(u);
      const rr = mix(8.6, 6.8, k);
      const d = s.cam([Math.sin(a) * rr, mix(8.6, 5.2, k), Math.cos(a) * rr + 1], [0, mix(0.6, 1.4, k), 1], 40, mix(0.06, -0.05, k), 0.5, t);
      fx.focus = d;
      const names = ["whale", "gemini", "gpt", "bigfish", "whale2", "gemini2"];
      names.forEach((n, i) => {
        const ang = (i / 6) * TAU + t * 0.75;
        const moveDir = -Math.sin(ang);
        const w = i % 2 ? { ...sway(t, i * 0.5), ...walk(t, i * 0.5, 1.15, moveDir) } : { ...hop(t, 0, 0.45), walkP: (beatPos(t) + i * 0.5) * Math.PI, walkA: 0.05 };
        s.act(n, { x: Math.cos(ang) * 3.1, z: 1 + Math.sin(ang) * 3.1, ...w, wind: 1.25, windDir: -moveDir * 0.7, rim: 0.5 }, t);
      });
      joyRing(c, 6.2, 72, { cz: 1, spin: -0.3 });
      const hk = backOut(part(t, 68.14, 68.6), 2.5);
      if (hk > 0) {
        s.hearts3d.visible = true;
        s.hearts3d.position.set(0, 1.9 + lt * 0.1, 1);
        s.hearts3d.scale.setScalar(1.7 * hk * (1 + pulse(t, 6) * 0.16));
        s.hearts3d.rotation.y = Math.atan2(s.camera.position.x, s.camera.position.z) + Math.sin(t * 2) * 0.3;
      }
      s.hearts.burst(t, 68.14, { at: [0, 2, 1], power: 8, size: 0.28, life: 2.4, grav: 3 });
      s.confetti.update(t, { center: [0, 5, 0], box: [16, 9, 12], size: 0.13, amount: 0.5 });
      fx.bloom = 0.75;
      fx.saturation = 1.12;
      fx.tilt = 0.6;
    },
  },
  {
    t: bar(39),
    name: "飲めや歌えや",
    in: { type: "whip", dur: 0.3 },
    run: (c) => {
      const { s, t, u, fx } = c;
      festNight(c);
      const sing = t >= 70.72;
      const d = sing ? s.cam([mix(-2.4, -1.4, u), 2.2, 6.4], [0.2, 1.25, 0], 36, -0.05, 0.6, t) : s.cam([mix(1.6, 0.7, u), 1.8, mix(5.8, 5.0, u)], [0, 1.15, 0], 34, 0.04, 0.6, t);
      fx.focus = d;
      const table = s.props.table;
      table.visible = true;
      table.position.set(0, 0, 1.15);
      s.act("whale", { z: 0.2, a: "eat", f: beatPos(t) * 3, head: Math.sin(beatPos(t) * Math.PI) * 0.045, wind: 0.85, sy: 1 - pulse(t, 8) * 0.035, rim: 0.55, rimColor: "#ffc080" }, t);
      s.act("gemini", { x: -2.0, z: 0.4, ...sway(t), wind: 1.0, rim: 0.5 }, t);
      s.act("bigfish", { x: 2.0, z: 0.4, a: "eat", f: beatPos(t) * 3 + 2, head: -Math.sin(beatPos(t) * Math.PI) * 0.045, wind: 0.85, rim: 0.5 }, t);
      if (sing) s.notes.mesh.visible = true;
      s.notes.update(t, [[-2, 2.2, 0.6], [0.3, 2.4, 0.2], [2, 2.2, 0.6]], 3);
      joyRing(c, 5.5, 36, { cz: -0.5 });
      c.o.word(t, 69.9, 71.75, "飲めや！", POP(120, ["#fff8c0", "#ffaa2a"]), { x: 390, y: 830, anim: "slam", rot: 0.14 });
      c.o.word(t, 70.72, 71.75, "歌えや！", POP(120, ["#fff", "#ff8ab0"], "#5a1a70"), { x: 1540, y: 800, anim: "slam", rot: -0.12 });
      fx.bloom = 0.75;
    },
  },
  {
    t: bar(40),
    name: "どんちゃん太鼓",
    in: { type: "flash", dur: 0.3, color: "#fff0c0" },
    run: (c) => {
      const { s, t, u, fx } = c;
      festNight(c);
      const bp = pulse(t, 9);
      s.drumBig.visible = true;
      s.drumBig.position.set(0, 3.2, -0.8);
      s.drumBig.scale.setScalar(1 + bp * 0.075);
      s.drumBig.rotation.set(0, Math.sin(t * 2) * 0.12, Math.floor(beatPos(t)) * 0.35);
      const d = s.cam([mix(-1.5, 1.2, u), 1.7, mix(11, 9.6, u) - bp * 0.3], [0, 2.55, 0], 40, Math.floor(beatPos(t)) % 2 ? 0.07 : -0.07, 0.4, t);
      fx.focus = d;
      const drumGust = 1.2 + bp * 1.1;
      s.act("bigfish", { x: -3.0, z: 1.3, ...hop(t, 0, 0.9), wind: drumGust, windDir: -0.9, rim: 0.6 }, t);
      s.act("whale", { x: 3.0, z: 1.3, ...hop(t, 0.5, 0.9), flip: true, wind: drumGust, windDir: 0.9, rim: 0.6 }, t);
      joyRing(c, 6, 36, { s: 0.9 });
      for (let i = 0; i < 5; i++) s.rings.add(t, bar(40) + i * BEAT, [0, 3.2, 0.3], { r: 7, life: 0.55, color: i % 2 ? "#ff8a5a" : "#ffe070", flat: false });
      fx.shake = [Math.sin(t * 77) * 0.008 * bp, Math.cos(t * 91) * 0.01 * bp];
      fx.aberration = 0.2 + bp * 0.8;
      c.o.word(t, 71.78, 73.3, "どん", POP(190, ["#fff6a0", "#ff7a2a"]), { x: 350, y: 780, anim: "slam", rot: 0.18 });
      c.o.word(t, 72.1, 73.3, "ちゃん", POP(170, ["#fff6a0", "#ff7a2a"]), { x: 1560, y: 830, anim: "slam", rot: -0.14 });
      c.o.word(t, 72.64, 73.3, "騒ぎ！", POP(150, ["#ffffff", "#ff5a7a"], "#4a0a30"), { x: 1500, y: 360, anim: "slam", rot: 0.1 });
    },
  },
  {
    t: 73.4,
    name: "哈吉米独舞",
    in: { type: "whip", dur: 0.3 },
    run: (c) => {
      const { s, t, u, fx } = c;
      festNight(c);
      const a = mix(-0.7, 0.5, easeInOut(u));
      const d = s.cam([Math.sin(a) * 5.6, mix(0.7, 1.9, u), Math.cos(a) * 5.6], [0, 1.45, 0], 36, mix(-0.1, 0.06, u), 0.5, t);
      fx.focus = d;
      s.act("gemini", {
        ...clipKeys(t, [[73.4, "sway", () => beatPos(t) * 2], [74.3, "spin", (dt) => dt * 10], [75.28, "nod", (dt) => 1 + (dt * 8) % 5]]),
        lift: Math.abs(Math.sin(beatPos(t) * Math.PI)) * 0.18,
        wind: 1.5,
        windDir: Math.sin(t * 2) * 0.5,
        rim: 0.7,
        rimColor: "#ff9ae0",
      }, t);
      s.spots.visible = true;
      s.spotList.forEach((m, i) => {
        m.position.set([-5, 5, -2, 2][i], 9, -3);
        m.rotation.set(0.25, 0, Math.sin(t * 2.4 + i * 1.7) * 0.45);
        (m.material as THREE.ShaderMaterial).uniforms.uA.value = 0.24;
      });
      s.confetti.update(t, { center: [0, 3, 0], box: [9, 6, 6], size: 0.11, amount: 0.8, speed: 1.6 });
      c.o.word(t, 75.28, 76.2, "いいね！", POP(150, ["#fff8c0", "#ffb02a"]), { x: 1450, y: 720, anim: "pop", rot: -0.1 });
      fx.bloom = 0.8;
      fx.saturation = 1.15;
    },
  },
  {
    t: 76.26,
    name: "龙娘放花火",
    in: { type: "flash", dur: 0.3, color: "#e0d0ff" },
    run: (c) => {
      const { s, t, u, fx } = c;
      festNight(c);
      const d = s.cam([mix(2.4, 1.2, u), 0.7, 6.2], [-0.2, 2.0, -0.5], 42, -0.08, 0.4, t);
      fx.focus = d;
      s.act("gpt", { a: "cast", f: t < 76.7 ? (t * 8) % 4 : 4 + ((t * 8) % 4), wind: 1.45 + (t > 76.7 ? 0.5 : 0), windDir: -0.7, lean: t > 76.7 ? 0.05 : -0.04, rim: 0.8, rimColor: "#b890ff" }, t);
      s.lampB.color.set("#a070ff");
      s.lampB.intensity = 9;
      s.lampB.position.set(1.4, 2.2, 1.4);
      s.hearts.burst(t, 76.7, { at: [0.9, 1.35, 0.4], power: 5, size: 0.14, life: 1.4, grav: 1 });
      s.motes2.points.visible = true;
      s.motes2.u.uColor.value.set("#b890ff");
      s.motes2.u.uBox.value.set(3, 4, 2);
      s.motes2.u.uSize.value = 0.09;
      s.motes2.u.uRise.value = 2;
      s.motes2.points.position.set(0.8, 2, 0);
      s.motes2.u.uTime.value = t;
      fx.bloom = 0.8;
    },
  },
  {
    t: 77.12,
    name: "北南右左",
    in: { type: "whip", dur: 0.22 },
    run: (c) => {
      const { s, t, fx } = c;
      s.sky.set("#1a2468", "#5a4ab0", "#ff9a80");
      s.sky.u.uStars.value = 0.8;
      s.show(s.planet.root);
      s.planet.spin(0);
      s.planet.light(() => 0.8 + pulse(t, 5) * 0.4);
      s.planet.bloom(null);
      s.light({ sun: "#ffdcb0", sunI: 2, dir: [-0.4, 0.5, 0.9], sky: "#c0b0ff", ground: "#8a5060", hemiI: 1.35, fog: "#5a4ab0", fogD: 0.002, rim: "#ffc090", rimI: 0.55, area: 18 });
      // 依次聚焦 上(北) → 下(南) → 右 → 左
      const stops: [number, number][] = [[77.12, 0], [77.82, Math.PI], [78.66, Math.PI / 2], [79.58, -Math.PI / 2]];
      let th = 0;
      let moving = 0;
      for (let i = 1; i < stops.length; i++) {
        const k = easeInOut(part(t, stops[i][0] - 0.16, stops[i][0] + 0.08));
        let from = stops[i - 1][1];
        const to = stops[i][1];
        if (t >= stops[i][0] - 0.16) {
          if (i === 1) from = 0;
          th = mix(from, to, k);
          moving = Math.sin(k * Math.PI);
        }
      }
      const fpx = Math.sin(th) * (R + 3.0);
      const fpy = Math.cos(th) * (R + 3.0);
      const d = s.cam([fpx * 1.02, fpy * 1.02, 18.5], [fpx, fpy, 0], 36, th, 0.3, t);
      fx.focus = d;
      fx.zoomBlur = moving * 0.18;
      fx.aberration = 0.15 + moving * 0.9;
      const places: [string, string, number, string][] = [["gemini", "北", 0, "北も"], ["whale", "南", Math.PI, "南も"], ["gpt", "右", Math.PI / 2, "右も"], ["bigfish", "左", -Math.PI / 2, "左も"]];
      places.forEach(([n, k, a, arrow], i) => {
        const q = s.planet.at(a, 0.015, 0);
        s.act(n, { x: q.p.x, y: q.p.y, z: q.p.z, up: q.n, h: 3.6, ...hop(t, i * 0.5, 0.9), wind: 1.5, rim: 0.55, outline: 4, outlineA: 0.8 }, t);
        const m = s.kanji[k];
        const ak = backOut(appear(t, stops[i][0] - 0.05, 0.25), 2.6);
        if (ak > 0) {
          m.visible = true;
          const tx = Math.cos(a),
            ty = -Math.sin(a);
          m.position.set(Math.sin(a) * (R + 3.9) + tx * 3.6, Math.cos(a) * (R + 3.9) + ty * 3.6, 0.8);
          m.rotation.set(0, 0, -a - 0.1);
          m.scale.setScalar(ak * 1.05);
          (m.material as THREE.MeshBasicMaterial).opacity = 1;
        }
        c.o.word(t, stops[i][0], (stops[i + 1]?.[0] ?? 80.48) - 0.02, arrow, POP(110, ["#fffdf0", "#ffd04a"], "#5a1a30"), { x: 430, y: 720, anim: "slam", key: "arr" + i });
      });
      s.petals.update(t, { center: [fpx, fpy, 3], box: [18, 12, 6], size: 0.3, amount: 0.3 });
    },
  },
  {
    t: 80.48,
    name: "整颗星球都爱着",
    run: (c) => {
      const { s, t, lt, u, fx } = c;
      s.sky.set("#111650", "#3f388f", "#c96a90");
      s.sky.u.uStars.value = 1;
      s.sky.u.uAurora.value = 0.7;
      s.show(s.planet.root, s.moon);
      s.planet.spin(-easeInOut(u) * 0.9);
      s.planet.light(() => 0.9 + pulse(t, 5) * 0.5);
      s.planet.bloom(null);
      s.light({ sun: "#ffdcb0", sunI: 2, dir: [-0.5, 0.6, 0.8], sky: "#b0a0ff", ground: "#5a3060", hemiI: 1.2, fog: "#3f388f", fogD: 0.0015, rim: "#ffc090", rimI: 0.6, area: 20 });
      const k = easeOut(lt / 1.3);
      const d = s.cam([mix(-12, 0, k), mix(-2, 3, k) + lt * 0.3, mix(28, 60, k) - lt * 0.8], [mix(-14, 0, k), 0, 0], 36, mix(-1.57, 0.05, k), 0.4, t);
      fx.focus = d - R;
      const list: [string, number][] = [["gemini", 0], ["gpt", 1.256], ["whale", 2.512], ["bigfish", 3.768], ["whale2", 5.024]];
      list.forEach(([n, a], i) => {
        const q = s.planet.at(a, 0.02, 0);
        s.act(n, { x: q.p.x, y: q.p.y, z: q.p.z, up: q.n, h: 3.8, ...hop(t, i * 0.25, 1), wind: 1.45, rim: 0.6, outline: 5, outlineA: 0.9, shadow: 0.5 }, t);
      });
      // 灯笼星环
      s.spirits.group.visible = true;
      s.spirits.eyeColor("#2a1a30");
      s.spirits.update(t, (i) => {
        if (i > 90) return null;
        const a = (i / 90) * TAU + t * 0.45;
        const rr = R + 7.5;
        return { x: Math.cos(a) * rr, y: Math.sin(a) * rr * 0.26 - 1, z: Math.sin(a) * rr * 0.9, s: 1.1 + pulse(t, 6) * 0.25, joy: 1, hop: 0.1 };
      });
      s.moon.position.set(-24, 17, -14);
      s.moon.scale.setScalar(2);
      s.act("grok", { x: -23.6, y: 14.6 + bob(t) * 3, z: -13, h: 5, wind: 1.25, windDir: 0.5, shadow: 0 }, t);
      s.hearts.burst(t, 82.36, { at: [0, R + 3, 3], power: 17, size: 0.9, life: 2.4, grav: 2.4 });
      c.o.word(t, 82.36, 83.55, "愛してる！", POP(130, ["#fff0f4", "#ff5f8a"], "#6a1040"), { x: 1470, y: 800, anim: "pop", rot: -0.1 });
      fx.bloom = 0.85;
      fx.tilt = 0.3;
      fx.aperture = 0.3;
    },
  },
  {
    t: bar(47),
    name: "泥路脚步·脚下生花",
    in: { type: "cloud", dur: 0.6, color: "#ffd9b8" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#4a6ac0", "#ffa878", "#ffe0a0");
      s.sky.u.uSunSize.value = 1.15;
      s.sky.u.uSunDir.value.set(0.45, 0.02, -1).normalize();
      s.show(s.planet.root);
      const dist = lt * 0.17;
      s.planet.spin(dist);
      s.planet.light(() => 0.55);
      // 走过之处开花
      s.planet.bloom((th) => {
        const w = Math.atan2(Math.sin(th - dist), Math.cos(th - dist));
        return w < 0.2 ? 1.55 * backOut(clamp((0.2 - w) * 9)) : 0.001;
      });
      // 低角度贴地跟拍：凸显交替迈步、脚下生花与飘发
      const k = easeInOut(part(lt, 0, 3.18));
      const d = s.cam([mix(-2.5, 1.3, k), mix(15.2, 15.65, k), mix(7.2, 8.2, k)], [mix(0.3, 0.0, k), 14.95, 0.2], 35, mix(-0.04, 0.02, k), 0.45, t);
      fx.focus = d;
      s.light({ sun: "#ffc080", sunI: 2.3, dir: [0.7, 0.6, 0.5], sky: "#b8d0ff", ground: "#8a5a40", hemiI: 1.2, fog: "#ffc090", fogD: 0.004, rim: "#ffd090", rimI: 0.6, center: [0, 14, 0], area: 9 });
      const line: [string, number][] = [["whale", 0.17], ["gemini", 0.055], ["bigfish", -0.06], ["gpt", -0.175]];
      line.forEach(([n, th], i) => {
        const w = walk(t, i * 0.5, 1.5, 1);
        onPlanet(c, n, th, 0, {
          a: n === "gpt" ? "float" : "idle",
          f: blinkIdle(t, i, n === "gemini" || n === "bigfish" ? 1 : 2),
          ...w,
          lean: 0.06,
          wind: 1.5,
          windDir: -1.0,
          rim: 0.6,
          rimColor: "#ffd090",
        });
      });
      s.lantern("lantern", ...((): [number, number, number] => {
        const q = s.planet.at(0.225 + s.planet.rot, 0, 0.9);
        return [q.p.x, q.p.y + walk(t, 0, 1.5).lift, q.p.z + 0.2];
      })());
      for (let i = 0; i < 12; i++) {
        const t0 = bar(47) + i * BEAT * 0.75;
        const n = line[i % 4][1];
        const q = s.planet.at(n + s.planet.rot, 0, 0.08);
        s.rings.add(t, t0, [q.p.x, q.p.y, q.p.z], { r: 1.0, life: 0.48, color: "#ffe0b0" });
      }
      s.petals.update(t, { center: [0, 17, 1], box: [20, 9, 10], size: 0.16, amount: 0.65, wind: -1.2 });
      s.cloudsAt([[-24, 16, -20, 2.6], [20, 22, -24, 3], [2, 27, -34, 2.4]], t);
      fx.tilt = 0.4;
      fx.saturation = 1.12;
    },
  },
  {
    t: 87.44,
    name: "前方路漫长",
    in: { type: "whip", dur: 0.25 },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#4a6ac0", "#ffa878", "#ffe0a0");
      s.sky.u.uSunSize.value = 1.25;
      s.sky.u.uSunDir.value.set(0.45, 0.03, -1).normalize();
      s.show(s.planet.root);
      const dist = 0.54 + lt * 0.16;
      s.planet.spin(dist);
      s.planet.light(() => 0.55);
      s.planet.bloom((th) => {
        const w = Math.atan2(Math.sin(th - dist), Math.cos(th - dist));
        return w < 0.2 ? 1.55 * backOut(clamp((0.2 - w) * 9)) : 0.001;
      });
      const up = easeInOut(part(t, 87.44, 91.2));
      const d = s.cam([mix(1.0, -0.5, up), mix(16.2, 30, up), mix(11.5, 45, up)], [0, mix(15.0, 8, up), 0], mix(36, 38, up), mix(-0.02, 0.06, up), 0.4, t);
      fx.focus = mix(d, d - 6, up);
      s.light({ sun: "#ffc080", sunI: 2.3, dir: [0.7, 0.6, 0.5], sky: "#b8d0ff", ground: "#8a5a40", hemiI: 1.2, fog: "#ffc090", fogD: 0.004, rim: "#ffd090", rimI: 0.6, center: [0, 14, 0], area: 18 });
      const line: [string, number][] = [["whale", 0.17], ["gemini", 0.055], ["bigfish", -0.06], ["gpt", -0.175]];
      line.forEach(([n, th], i) => {
        const w = walk(t, i * 0.5, 1.5, 1);
        onPlanet(c, n, th, 0, {
          a: n === "gpt" ? "float" : "idle",
          f: blinkIdle(t, i, n === "gemini" || n === "bigfish" ? 1 : 2),
          ...w,
          lean: 0.06,
          wind: 1.45,
          windDir: -1.0,
          rim: 0.6,
          rimColor: "#ffd090",
        });
      });
      s.lantern("lantern", ...((): [number, number, number] => {
        const q = s.planet.at(0.225 + s.planet.rot, 0, 0.9);
        return [q.p.x, q.p.y + walk(t, 0, 1.5).lift, q.p.z + 0.2];
      })());
      s.petals.update(t, { center: [0, 17, 1], box: [22, 9, 10], size: 0.17, amount: 0.65, wind: -1.1 });
      s.cloudsAt([[-24, 16, -20, 2.6], [20, 22, -24, 3], [2, 27, -34, 2.4], [30, 8, -6, 2], [-30, 4, -2, 2.4]], t);
      fx.tilt = 0.45;
      fx.saturation = 1.12;
    },
  },
];

SHOTS1.push(...CHORUS1);
