import * as THREE from "three";
import type { Ctx } from "./stage";
import { appear, blinkIdle, bob, clipKeys, hop, sway, walk, type Shot } from "./shot-utils";
import { backOut, clamp, easeIn, easeInOut, easeOut, elasticOut, hash, mix, part, smooth, sp, TAU } from "./math";
import { bar, BEAT, beatPos, pulse, barPulse } from "./timing";
import { BRUSH, CN, POP, VBRUSH } from "./overlay";
import { caveScene, festNight, joyRing, nightLight, nightSky, onPlanet } from "./shots1";
import { R } from "./world";

const V3 = THREE.Vector3;

/* ---------- 梦境石径 ---------- */
function stonesScene(c: Ctx) {
  const { s, t } = c;
  s.sky.set("#7fa8e0", "#d4e6fa", "#f8e2d6");
  s.sky.u.uSunSize.value = 0.7;
  s.sky.u.uSunDir.value.set(-0.5, 0.35, -1).normalize();
  s.sky.u.uSunCol.value.set("#fff4d0");
  s.show(s.stones);
  s.light({ sun: "#fff6ea", sunI: 1.8, dir: [-0.5, 1, 0.6], sky: "#dce8ff", ground: "#b8a8c0", hemiI: 1.35, fog: "#d8e4f6", fogD: 0.018, rim: "#ffffff", rimI: 0.3 });
  s.cloudsAt(
    [
      [-12, -4, -6, 2.4], [2, -5, -10, 3.4], [14, -3.5, -4, 2.2], [-4, -6, 2, 2], [9, -5.5, 4, 1.8], [-20, 3, -22, 3.5], [18, 6, -26, 3], [0, 9, -34, 2.4],
    ],
    t,
  );
}
function voidMind(c: Ctx, top: string, mid: string, bot: string) {
  const { s } = c;
  s.sky.set(top, mid, bot);
}
function stars(c: Ctx, color: string, size: number, rise = 0.1, box: [number, number, number] = [16, 12, 10], at: [number, number, number] = [0, 2, 0]) {
  const { s, t } = c;
  s.motes.points.visible = true;
  s.motes.u.uColor.value.set(color);
  s.motes.u.uBox.value.set(...box);
  s.motes.u.uSize.value = size;
  s.motes.u.uRise.value = rise;
  s.motes.points.position.set(...at);
  s.motes.u.uTime.value = t;
}

function masksScene(c: Ctx, inward: number, intensity: number) {
  const { s, t } = c;
  s.show(s.masks);
  s.maskList.forEach((m, i) => {
    const t0 = 99.28 + i * BEAT * 0.55;
    const k = backOut(appear(t, t0, 0.4));
    if (k <= 0) {
      m.visible = false;
      return;
    }
    m.visible = true;
    const ring = i % 2;
    const a = (i / 18) * TAU * 2 + t * (ring ? 0.32 : -0.24);
    const beat = pulse(t, 8);
    const r = (ring ? 6.6 : 4.3) - inward * (ring ? 2.6 : 1.6) - beat * 0.35 * intensity;
    const y = 1.4 + (ring ? 1.3 : -0.1) + Math.sin(t * 1.4 + i) * 0.45 + (hash(i) - 0.5) * 1.4;
    m.position.set(Math.cos(a) * r, y, Math.sin(a) * r * 0.8 - 0.8);
    m.lookAt(s.camera.position.x * 0.4, 1.4, s.camera.position.z);
    if (m.position.z > 1.2 && Math.abs(m.position.x) < 2.1) m.position.x += m.position.x >= 0 ? 2.1 : -2.1;
    m.rotation.z += Math.sin(t * 2 + i * 2) * 0.16;
    m.scale.setScalar(k * (0.55 + hash(i + 4) * 0.45));
  });
}

export const SHOTS2: Shot[] = [
  /* ═══ 主歌 2：心象 ═══ */
  {
    t: bar(51),
    name: "笔直的石径",
    in: { type: "iris", dur: 1.0, color: "#fdf1e2" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      stonesScene(c);
      for (let i = 0; i < 40; i++) {
        const st = s.stoneList[i];
        st.visible = i < 20;
        st.position.set(-12 + i * 1.35, bob(t, i) * 0.6, 0);
      }
      const x = -3.6 + lt * 0.85;
      const d = s.cam([x + mix(3.6, 1.4, lt / 4.2), 2.4, mix(8.8, 7.4, lt / 4.2)], [x + 0.4, 1.15, 0], 34, -0.02, 0.4, t);
      fx.focus = d;
      const wob = Math.sin(beatPos(t) * Math.PI * 0.5) * 0.07;
      s.act("claude", { x, y: 0.02, a: "idle", f: blinkIdle(t), ...walk(t, 0, 1.0, 1), rz: wob, head: -wob * 0.6, wind: 0.95, windDir: -0.65, rim: 0.4 }, t);
      const m = s.kanji["正"];
      m.visible = true;
      m.position.set(x + 2.5, 2.5, -2.2);
      m.scale.setScalar(1.15 * backOut(appear(t, 93.08, 0.5)) + 0.001);
      m.rotation.set(0, 0, 0);
      (m.material as THREE.MeshBasicMaterial).opacity = 0.95;
      fx.saturation = 0.82;
      fx.tilt = 0.55;
      fx.vignette = 0.3;
      fx.bloom = 0.6;
      fx.threshold = 0.95;
    },
  },
  {
    t: 95.58,
    name: "众人各走各的直线",
    run: (c) => {
      const { s, t, lt, fx } = c;
      stonesScene(c);
      const rows = [-5.2, -2.6, 0, 2.6];
      let k = 0;
      const fall = easeIn(part(t, 98.3, 99.28));
      for (let r = 0; r < 4; r++) {
        for (let i = 0; i < 10; i++) {
          const st = s.stoneList[k++];
          st.visible = true;
          st.position.set(-7 + i * 1.55 + (r % 2) * 0.6, bob(t, k) * 0.6, rows[r]);
        }
      }
      const u = easeInOut(lt / 3.7);
      const d = s.cam([mix(3.5, -3, u), mix(3.4, 9.5, u), mix(12, 11.5, u)], [mix(0.8, 0, u), 0.6, -1], 36, mix(0, 0.08, u), 0.3, t);
      fx.focus = d;
      const walkers: [string, number, number][] = [["bigfish", -5.2, -2.6], ["gemini", -2.6, 1.6], ["gpt", 2.6, 1.0], ["whale", 0, -3.4]];
      walkers.forEach(([n, z, x0], i) => {
        s.act(n, { x: x0 + lt * 0.7, z, y: 0.02, a: n === "gpt" ? "float" : "idle", f: blinkIdle(t, i), ...walk(t, i * 0.5, 1.05, 1), lean: 0.04, wind: 1.05, windDir: -0.7, rim: 0.3 }, t);
      });
      s.act("claude", {
        x: 0.9 + Math.min(lt, 2.7) * 0.5,
        z: 0,
        y: 0.02 - fall * 7,
        ...clipKeys(t, [[95.58, "idle", () => blinkIdle(t)], [98.3, "tilt", () => 3]]),
        ...(fall < 0.05 ? walk(t, 0.25, 1.1, 1) : {}),
        rz: Math.sin(t * 14) * sp(t, 97.7, 98.3) * 0.15 + fall * 0.85,
        wind: 1.05 + fall * 0.9,
        windDir: -0.7,
        rim: 0.4,
        outline: 4,
        outlineA: 0.8,
        shadow: 1 - fall,
      }, t);
      if (fall > 0) {
        const st = s.stoneList[2 * 10 + 6];
        st.position.y -= fall * 9;
      }
      fx.saturation = 0.82 - fall * 0.3;
      fx.tilt = 0.6;
      fx.threshold = 0.95;
      fx.bloom = 0.6;
    },
  },
  {
    t: 99.28,
    name: "八百万张面具",
    in: { type: "ink", dur: 0.8, color: "#1c0616" },
    run: (c) => {
      const { s, t, u, fx } = c;
      voidMind(c, "#0e0312", "#3a0a2a", "#7a1a34");
      s.light({ sun: "#ff7a8a", sunI: 1.3, dir: [0.2, 0.8, 0.8], sky: "#a05080", ground: "#20040e", hemiI: 1.05, fog: "#2a061e", fogD: 0.035, rim: "#ff5a7a", rimI: 0.6 });
      const d = s.cam([mix(-1.2, 0.8, u), mix(2.6, 1.9, u), mix(11.5, 8.6, easeInOut(u))], [0, 1.45, 0], 38, mix(-0.06, 0.05, u), 0.7, t);
      fx.focus = d;
      masksScene(c, u * 0.4, 0.6);
      s.act("claude", { y: bob(t) * 2, a: "lookaround", f: t * 5, wind: 1.15 + pulse(t, 6) * 0.55, windDir: -0.4, tint: "#ffd8dc", rim: 0.8, rimColor: "#ff6a7a", shadow: 0 }, t);
      stars(c, "#ff5a6a", 0.08, 0.6);
      fx.aberration = 0.3 + pulse(t, 7) * 0.5;
      fx.vignette = 0.65;
      fx.saturation = 1.0;
    },
  },
  {
    t: 102.96,
    name: "每日的苦恼",
    in: { type: "zoom", dur: 0.35 },
    run: (c) => {
      const { s, t, u, fx } = c;
      voidMind(c, "#050208", "#24061e", "#5a0f28");
      s.light({ sun: "#ff6a7a", sunI: 1.1, dir: [0.4, 0.6, 0.8], sky: "#804070", ground: "#100208", hemiI: 1, fog: "#1a0414", fogD: 0.045, rim: "#ff3a5a", rimI: 0.7 });
      const tilt = (Math.floor(beatPos(t) / 2) % 2 ? 0.13 : -0.13) * (1 - u * 0.3);
      const d = s.cam([mix(1.0, 0.1, u), 1.75, mix(7.2, 5.2, easeIn(u))], [0, 1.3, 0], 36, tilt, 1.4, t);
      fx.focus = d;
      masksScene(c, 0.4 + easeIn(u) * 0.7, 1.4);
      s.act("claude", { a: "sad", f: 1 + ((t * 5) % 5), head: -0.08 + Math.sin(t * 9) * 0.025, wind: 1.3 + pulse(t, 6) * 0.8, windDir: Math.sin(t * 3) * 0.6, gray: u * 0.65, tint: "#ffd0d8", rim: 0.9, rimColor: "#ff4a6a", shadow: 0 }, t);
      s.papers.update(t * 2.4, { center: [0, 2, 0], box: [10, 7, 5], size: 0.36, amount: 0.7, speed: 1.6, wind: 1.4 });
      fx.aberration = 0.5 + pulse(t, 6) * 0.9;
      fx.shake = [Math.sin(t * 67) * 0.004 * pulse(t, 6), Math.cos(t * 59) * 0.004 * pulse(t, 6)];
      fx.vignette = 0.75;
      fx.grain = 0.08;
      c.o.word(t, 104.96, 106.4, "毎日　毎日　毎日", BRUSH(64, "#ffd0d8", "#30000c"), { x: 960, y: 900, anim: "fade", drift: 0.12 });
    },
  },
  {
    t: 106.46,
    name: "漂浮于星空",
    in: { type: "fade", dur: 1.0 },
    run: (c) => {
      const { s, t, u, fx } = c;
      voidMind(c, "#02030e", "#0c1238", "#1e1446");
      s.sky.u.uStars.value = 1.3;
      s.sky.u.uAurora.value = 0.35;
      s.light({ sun: "#a8b8ff", sunI: 1.3, dir: [-0.5, 0.8, 0.6], sky: "#7080d8", ground: "#14102c", hemiI: 1, fog: "#0a0c28", fogD: 0.004, rim: "#8ab0ff", rimI: 0.8 });
      const a = mix(-0.45, 0.25, easeInOut(u));
      const r = mix(5.6, 7.6, easeInOut(u));
      const d = s.cam([Math.sin(a) * r, mix(0.6, 1.8, u), Math.cos(a) * r], [0, mix(1.3, 1.55, u), 0], 36, mix(-0.1, 0.06, u), 0.3, t);
      fx.focus = d;
      s.act("claude", { y: 0.25 + Math.sin(t * 0.9) * 0.2, a: "idle", f: blinkIdle(t), rz: Math.sin(t * 0.55) * 0.2, head: Math.sin(t * 0.8) * 0.06, wind: 1.1, windDir: 0.2, gray: 0.25, tint: "#dfe4ff", rim: 1, rimColor: "#8ab0ff", shadow: 0 }, t);
      stars(c, "#ffe9b0", 0.11, 0.12);
      for (let i = 0; i < 3; i++) s.rings.add(t, 108.0 + i * 1.1, [(hash(i) - 0.5) * 10, 3 + hash(i + 2) * 2.5, -5], { r: 2.5, life: 1, color: "#bcd0ff", flat: false });
      fx.bloom = 1.05;
      fx.aperture = 0.65;
    },
  },
  {
    t: 110.04,
    name: "奇迹星环",
    in: { type: "flash", dur: 0.4, color: "#e8efff" },
    run: (c) => {
      const { s, t, u, fx } = c;
      voidMind(c, "#060b24", "#1b2868", "#423278");
      s.sky.u.uStars.value = 1.4;
      s.sky.u.uAurora.value = 0.65;
      s.light({ sun: "#ffe0a8", sunI: 1.55, dir: [-0.4, 0.8, 0.7], sky: "#a0b0ff", ground: "#221848", hemiI: 1.15, fog: "#161e4a", fogD: 0.004, rim: "#ffe49a", rimI: 0.95 });
      const a = mix(0.45, -0.35, easeInOut(u));
      const r = mix(9.2, 6.8, easeOut(u));
      const d = s.cam([Math.sin(a) * r, mix(2.2, 1.5, u), Math.cos(a) * r], [0, 1.65, 0], 36, mix(0.08, -0.04, u), 0.3, t);
      fx.focus = d;
      s.act("claude", {
        y: 0.3 + Math.sin(t * 1.1) * 0.16,
        ...clipKeys(t, [[110.04, "lookaround", (dt) => dt * 4], [112.1, "tilt", (dt) => Math.min(3, dt * 4)]]),
        rz: Math.sin(t * 0.65) * 0.14,
        wind: 1.3,
        windDir: -0.3,
        gray: 0.08,
        tint: "#fff4e8",
        rim: 1.0,
        rimColor: "#ffe49a",
        shadow: 0,
      }, t);
      stars(c, "#ffe9b0", 0.14, 0.25);
      s.rings.add(t, 110.04, [0, 1.6, -0.5], { r: 6.5, life: 1.3, color: "#ffe08a", flat: false });
      s.rings.add(t, 111.14, [0, 1.6, -0.5], { r: 8.5, life: 1.2, color: "#b8d0ff", flat: false });
      for (const [ch, x, i] of [["奇", -2.7, 0], ["跡", 2.7, 1]] as const) {
        const m = s.kanji[ch];
        const k = appear(t, 110.04 + i * 0.3, 0.55);
        if (k > 0) {
          m.visible = true;
          m.position.set(x, 2.55 + bob(t, i * 2) * 2, -1.4);
          m.rotation.set(0, Math.sin(t + i) * 0.35, 0);
          m.scale.setScalar(0.55 * elasticOut(k));
          (m.material as THREE.MeshBasicMaterial).opacity = 1;
        }
      }
      s.confetti.burst(t, 110.04, { at: [0, 2.6, -1], power: 6.5, size: 0.1, life: 2.8, grav: 1.1 });
      fx.bloom = 1.05;
      fx.aperture = 0.55;
    },
  },
  {
    t: 113.46,
    name: "偶然·蒲公英",
    run: (c) => {
      const { s, t, lt, fx } = c;
      voidMind(c, "#03040c", "#10182e", "#23203c");
      s.sky.u.uStars.value = 0.7;
      s.light({ sun: "#a8b8e8", sunI: 1.1, dir: [-0.5, 0.8, 0.6], sky: "#6a78b0", ground: "#10101c", hemiI: 1, fog: "#0e1226", fogD: 0.02, rim: "#a0b8ff", rimI: 0.55 });
      const far = easeInOut(part(t, 116.4, 119.9));
      const d = s.cam([mix(2.2 - lt * 0.4, 0, far), mix(1.8, 2.6, far), mix(7.2, 21, far)], [mix(0, 0, far), mix(1.3, 2.4, far), 0], 36, mix(0.06, 0, far), 0.3, t);
      fx.focus = d;
      s.act("claude", {
        y: 0.2 + Math.sin(t * 0.8) * 0.12,
        ...clipKeys(t, [[113.46, "tilt", (dt) => 1 + Math.min(2, dt * 2)], [117.14, "sad", () => 2], [118.62, "shake", (dt) => 1 + (dt * 3) % 2]]),
        rz: Math.sin(t * 0.5) * 0.08,
        wind: 1.4,
        windDir: -0.95,
        gray: 0.3 + far * 0.5,
        tint: "#d8def4",
        rim: 0.7,
        rimColor: "#a0b8ff",
        shadow: 0,
      }, t);
      s.seeds.mesh.visible = true;
      s.seeds.update(t, 26, appear(t, 113.46, 2));
      const om = part(t, 114.86, 115.6);
      const om2 = part(t, 117.3, 118.6);
      if (om > 0 && om2 < 1) {
        s.omikuji.visible = true;
        s.omikuji.position.set(mix(8, 2.0, backOut(om, 1.2)), 1.9 + bob(t) * 2 - easeIn(om2) * 6, 0.4);
        s.omikuji.rotation.set(0.1, (1 - om) * 12 + Math.sin(t * 1.6) * 0.3, 0.12 + om2 * 2);
      }
      for (const [ch, x, i] of [["意", -2.6, 0], ["味", 2.6, 1]] as const) {
        const m = s.kanji[ch];
        const k = appear(t, 118.62 + i * 0.2, 0.3);
        const gone = easeIn(part(t, 119.66 + i * 0.1, 120.4));
        if (k > 0 && gone < 1) {
          m.visible = true;
          m.position.set(x, 3.0 - gone * 3, 0);
          m.rotation.set(gone * 1.5, gone * (i ? 2 : -2), gone * (i ? -0.6 : 0.6));
          m.scale.setScalar(0.62 * backOut(k));
          (m.material as THREE.MeshBasicMaterial).opacity = 1 - gone;
        }
      }
      fx.saturation = 0.75;
      fx.vignette = 0.6;
      fx.aperture = 0.6;
    },
  },
  /* ═══ 导歌 2：有人欺负你 ═══ */
  {
    t: 120.4,
    name: "小鬼捣乱",
    in: { type: "cloud", dur: 0.7, color: "#ffc0a8" },
    run: (c) => {
      const { s, t, u, fx } = c;
      duskPlanet(c);
      const d = s.cam([mix(-1.6, -0.6, u), 15.8, mix(7.8, 6.6, u)], [0, 15.0, 0.6], 37, mix(-0.03, 0.02, u), 0.6, t);
      fx.focus = d;
      const poke = Math.pow(1 - (beatPos(t) % 1), 4);
      const dash = easeOut(part(t, 124.4, 125.0));
      onPlanet(c, "claude", 0.04, 0, { a: "sad", f: 1 + ((t * 4) % 5), rz: Math.sin(t * 9) * 0.02 + poke * 0.05, wind: 1.05, rim: 0.6, rimColor: "#ffb080" });
      if (dash > 0) {
        onPlanet(c, "whale", mix(-0.5, -0.085, dash), 0.012, { a: "wave", f: t * 8, ...walk(t, 0, 2.5, 1), lean: 0.11, wind: 2.0, windDir: -1.0, rim: 0.6, rimColor: "#ffc890", outline: 4, outlineA: dash });
        const q = s.planet.at(-0.085, 0.012, 0.1);
        s.rings.add(t, 124.9, [q.p.x, q.p.y, q.p.z], { r: 2, life: 0.6, color: "#ffe0c0" });
      }
      imps(c, 1 - sp(t, 125.2, 125.9) * 0.4, poke);
      c.o.word(t, 122.84, 124.5, "いじわる！", POP(84, ["#d8b0ff", "#7a4ae0"], "#24083c"), { x: 1500, y: 780, anim: "pop", rot: -0.14 });
      fx.vignette = 0.55;
    },
  },
  {
    t: 125.96,
    name: "护在身前·龙娘发怒",
    in: { type: "flash", dur: 0.3, color: "#ffd0c0" },
    run: (c) => {
      const { s, t, u, fx } = c;
      duskPlanet(c, true);
      const rage = backOut(part(t, 127.0, 127.6));
      const d = s.cam([mix(0.8, -0.4, u), mix(14.7, 15.1, u), mix(6.2, 8.4, easeOut(u))], [-0.1, mix(15.0, 15.7, sp(t, 127, 128)), 0.6], 40, mix(0.09, 0.03, u), 0.7, t);
      fx.focus = d;
      onPlanet(c, "claude", 0.09, -0.016, { a: "tilt", f: Math.min(3, (t - 125.96) * 3), wind: 1.25 + rage * 0.4, windDir: 0.8, rim: 0.5, rimColor: "#ffb080" });
      onPlanet(c, "whale", -0.02, 0.025, { a: "shake", f: 1 + ((beatPos(t) * 2) % 3), wind: 1.45 + rage * 0.45, windDir: 0.6, flip: false, rim: 0.7, rimColor: "#ffc890" });
      if (rage > 0) {
        const q = s.planet.at(-0.15, -0.12, 0.4 + bob(t) * 2);
        s.act("gpt", { x: q.p.x, y: q.p.y, z: q.p.z, a: "rage", f: t * 8, h: 4.1 * rage, wind: 1.85, rim: 1, rimColor: "#ff4060", outline: 8, outlineColor: "#ff5a7a", outlineA: 0.65, shadow: 0 }, t);
        s.lampA.color.set("#ff3050");
        s.lampA.intensity = 20 * rage;
        s.lampA.position.set(0, 16, 1.5);
      }
      imps(c, 0.75, 0, sp(t, 127.0, 127.8));
      fx.shake = [Math.sin(t * 70) * 0.006 * (t > 127 && t < 127.8 ? 1 : 0), 0];
      c.o.word(t, 127.0, 128.4, "！！", BRUSH(200, "#ff5a6a", "#ffffff", 20), { x: 1540, y: 760, anim: "slam", rot: -0.15 });
    },
  },
  {
    t: 130.36,
    name: "你是个超级大好人",
    in: { type: "flash", dur: 0.55, color: "#fff0d8" },
    run: (c) => {
      const { s, t, u, fx } = c;
      duskPlanet(c);
      s.planet.bloom((th) => 1 + 0.6 * sp(t, 130.4 + Math.abs(Math.sin(th / 2)) * 3, 131 + Math.abs(Math.sin(th / 2)) * 3));
      const a = mix(-0.55, 0.12, easeInOut(u));
      const r = mix(5.8, 7.2, easeInOut(u));
      const d = s.cam([Math.sin(a) * r, mix(15.2, 15.8, u), Math.cos(a) * r + 0.6], [0, 15.25, 0.6], 38, mix(0.03, -0.01, u), 0.4, t);
      fx.focus = d;
      onPlanet(c, "whale", -0.062, 0, { a: "point", f: 1 + Math.min(4, (t - 130.36) * 5), wind: 1.15, windDir: 0.5, rim: 0.7, rimColor: "#ffc890" });
      onPlanet(c, "claude", 0.064, 0, { ...clipKeys(t, [[130.36, "tilt", () => 3], [132.02, "curtsy", (dt) => Math.floor(dt * 3) % 2]]), wind: 1.15, windDir: 0.5, rim: 0.7, rimColor: "#ffc890" });
      // 小鬼化作花瓣
      for (let i = 0; i < 4; i++) {
        const q = s.planet.at([0.2, -0.2, 0.3, -0.27][i], (i - 1.5) * 0.03, 0.4);
        s.rings.add(t, 130.36 + i * 0.1, [q.p.x, q.p.y, q.p.z], { r: 1.6, life: 0.7, color: "#ffc0d8", flat: false });
      }
      s.hearts.burst(t, 132.02, { at: [0.9, 16.2, 1], power: 4, size: 0.18, life: 2, grav: 1 });
      const hk = backOut(part(t, 132.02, 132.5), 2.4);
      if (hk > 0) {
        s.hearts3d.visible = true;
        s.hearts3d.position.set(0.9, 16.7 + Math.sin(t * 2.4) * 0.07, 0.6);
        s.hearts3d.scale.setScalar(0.65 * hk * (1 + pulse(t, 6) * 0.18));
        s.hearts3d.rotation.y = Math.sin(t * 2) * 0.5;
      }
      s.petals.update(t, { center: [0, 17, 1], box: [12, 7, 6], size: 0.14, amount: sp(t, 130.3, 132) });
      fx.bloom = 0.85;
      fx.saturation = 1.14;
      fx.tilt = 0.48;
      c.o.word(t, 132.02, 133.25, "素敵！", POP(130, ["#fff8d0", "#ff9a4a"], "#7a2a20"), { x: 1500, y: 800, anim: "pop", rot: -0.1 });
    },
  },
  {
    t: 133.18,
    name: "伙伴奔来·笑颜绽放",
    in: { type: "flash", dur: 0.35, color: "#fff4e2" },
    run: (c) => {
      const { s, t, u, fx } = c;
      duskPlanet(c);
      s.planet.bloom(() => 1.5 + pulse(t, 5) * 0.18);
      const a = mix(0.45, -0.25, easeInOut(u));
      const r = mix(6.8, 8.6, easeInOut(u));
      const d = s.cam([Math.sin(a) * r, mix(15.5, 16.5, u), Math.cos(a) * r + 0.6], [0, 15.3, 0.6], 38, mix(-0.02, 0.02, u), 0.35, t);
      fx.focus = d;
      onPlanet(c, "whale", -0.062, 0, { a: "nod", f: t * 6, lift: Math.abs(Math.sin(beatPos(t) * Math.PI)) * 0.1, wind: 1.25, rim: 0.7, rimColor: "#ffc890" });
      onPlanet(c, "claude", 0.064, 0, { a: "nod", f: 1 + ((t * 6) % 5), wind: 1.25, rim: 0.7, rimColor: "#ffc890" });
      const k = easeOut(part(t, 133.18, 134.05));
      onPlanet(c, "gemini", mix(0.42, 0.18, k), -0.085, { ...(k < 0.96 ? { a: "idle", f: 0, ...walk(t, 0, 2.0, -1), lean: -0.07, wind: 1.5, windDir: 0.9 } : { ...sway(t), wind: 1.1 }), rim: 0.5 });
      onPlanet(c, "bigfish", mix(-0.48, -0.24, k), -0.085, { ...(k < 0.96 ? { a: "idle", f: 0, ...walk(t, 0.4, 2.0, 1), lean: 0.07, wind: 1.5, windDir: -0.9 } : { ...hop(t, 0.5, 0.35), wind: 1.1 }), rim: 0.5 });
      s.hearts3d.visible = true;
      s.hearts3d.position.set(0.9, 16.8 + Math.sin(t * 2.4) * 0.08, 0.6);
      s.hearts3d.scale.setScalar(0.7 * (1 + pulse(t, 6) * 0.18));
      s.hearts3d.rotation.y = Math.sin(t * 2) * 0.5;
      s.petals.update(t, { center: [0, 17, 1], box: [14, 8, 6], size: 0.16, amount: 0.85 });
      fx.bloom = 0.85;
      fx.saturation = 1.14;
      fx.tilt = 0.45;
      c.o.word(t, 133.3, 135.2, "素敵！", POP(110, ["#fff8d0", "#ff9a4a"], "#7a2a20"), { x: 420, y: 800, anim: "pop", rot: 0.08 });
    },
  },
  {
    t: 137.04,
    name: "洞中抬头",
    in: { type: "iris", dur: 0.6, color: "#120a1c" },
    run: (c) => {
      const { s, t, u, fx } = c;
      s.sky.set("#05060f", "#0b0c1c", "#0b0c1c");
      s.show(s.inside.root);
      s.inside.sprout.visible = true;
      s.inside.sprout.position.set(0.9, 0, 0.3);
      s.inside.sprout.scale.setScalar(1.25 + pulse(t, 5) * 0.1);
      s.light({ sun: "#ffd8a0", sunI: 1.5, dir: [-0.8, 0.6, 0.6], sky: "#8a70a0", ground: "#24142c", hemiI: 1, fog: "#1a1028", fogD: 0.04, rim: "#ffd890", rimI: 0.6 });
      s.lampA.color.set("#ffd070");
      s.lampA.intensity = 12;
      s.lampA.position.set(0.9, 1.2, 1.2);
      const d = s.cam([mix(-0.5, -0.1, u), 1.65, mix(4.4, 3.0, easeOut(u))], [0, 1.35, 0], 34, mix(-0.05, 0.02, u), 0.4, t);
      fx.focus = d;
      s.act("claude", { ...clipKeys(t, [[137.04, "tilt", () => 3], [138.2, "nod", (dt) => 1 + Math.min(4, dt * 6)]]), head: mix(-0.08, 0.06, sp(t, 137.6, 138.6)), wind: 0.95, rim: 0.9, rimColor: "#ffd890" }, t);
      c.o.word(t, 137.3, 139.3, "そうさ", BRUSH(150, ["#fffdf0", "#ffd870"], "#3a1a20"), { x: 1450, y: 700, anim: "brush" });
      fx.zoomBlur = sp(t, 138.9, 139.37) * 0.2;
      fx.vignette = 0.6;
    },
  },
  /* ═══ 副歌 2：夜祭 ═══ */
  {
    t: bar(78),
    name: "神舆游行",
    in: { type: "flash", dur: 0.6, color: "#fff4d8" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      festNight(c, { aurora: 0.8 });
      const x = mix(-4.2, 2.6, lt / 3.33);
      const bounce = Math.abs(Math.sin(beatPos(t) * Math.PI)) * 0.5;
      s.mikoshi.visible = true;
      s.mikoshi.position.set(x, 1.45 + bounce, 4.0);
      s.mikoshi.rotation.set(Math.sin(beatPos(t) * Math.PI) * 0.05, Math.PI / 2 - 0.22, 0);
      const k = easeOut(lt / 3.33);
      const d = s.cam([mix(3.5, -0.5, k), mix(0.8, 1.9, k), mix(11.5, 12.5, k)], [x * 0.6, 2.4, 2], 42, mix(0.1, -0.03, k), 0.8, t);
      fx.focus = d - 1;
      s.act("whale", { x, y: 1.95 + bounce, z: 4.0, a: "wave", f: t * 10, wind: 1.65, windDir: -0.9, rim: 0.7, rimColor: "#ffc060", outline: 3, outlineA: 0.7, shadow: 0 }, t);
      const others: [string, number][] = [["gemini", -5.4], ["bigfish", -2.9], ["gpt", 3.3], ["whale2", 5.6]];
      others.forEach(([n, dx], i) => {
        const h = hop(t, i * 0.25, 0.5);
        s.act(n, { x: x + dx, z: 2.6 + (i % 2) * 0.4, ...(n === "gpt" ? { a: "cast", f: (t * 8) % 4 } : h), ...walk(t, i * 0.3, 1.35, 1), wind: 1.45, windDir: -0.8, rim: 0.55 }, t);
      });
      s.spirits.group.visible = true;
      s.spirits.eyeColor("#2a1a30");
      s.spirits.update(t, (i) => {
        if (i < 8) {
          const px = x + (i % 4) * 0.72 - 1.08;
          return { x: px, y: 0.1 + bounce * 0.9, z: 4.0 + (i < 4 ? 0.85 : -0.85), s: 1.1, joy: 1, hop: 0.12 };
        }
        if (i > 80) return null;
        const a = (i / 72) * TAU + t * 0.2;
        return { x: Math.cos(a) * 8, y: -0.3, z: Math.sin(a) * 6 - 1, s: 0.6 + hash(i) * 0.5, joy: 1, hop: 0.35 };
      });
      s.confetti.update(t, { center: [x * 0.5, 4, 2], box: [18, 9, 9], size: 0.14, amount: 0.8, speed: 1.5 });
      s.notes.mesh.visible = true;
      s.notes.update(t, [[x - 3, 3, 2], [x + 3, 3, 2]], 3);
      fx.bloom = 1.15;
      fx.saturation = 1.14;
      c.o.word(t, 139.1, 142.6, "神のまにまに！", BRUSH(128, ["#fffdf0", "#ffc84a"], "#5a0a20", 14, "#fff"), { x: 960, y: 900, anim: "slam", rot: -0.04 });
    },
  },
  {
    t: 142.7,
    name: "花火与大家",
    in: { type: "whip", dur: 0.25 },
    run: (c) => {
      const { s, t, u, fx } = c;
      festNight(c, { aurora: 0.6 });
      const k = easeInOut(u);
      const d = s.cam([mix(-3, 2, k), mix(1.4, 2.6, k), mix(12.5, 17.5, k)], [0, mix(3.6, 5.6, k), -5], 48, mix(-0.06, 0.03, k), 0.4, t);
      fx.focus = d - 7;
      fx.aperture = 0.25;
      const row: [string, number, number][] = [["bigfish", -4.6, 2.2], ["gemini", -2.3, 3.0], ["whale", 0, 3.6], ["gpt", 2.3, 3.0], ["whale2", 4.6, 2.2]];
      row.forEach(([n, x, z], i) => s.act(n, { x, z, ...hop(t, i % 2 ? 0.5 : 0, 0.5), rim: 0.6 }, t));
      joyRing(c, 6.5, 72, { cz: 0 });
      s.fireworks.u.uTime.value = t;
      s.hearts.burst(t, 144.58, { at: [0, 8, -6], power: 16, size: 0.55, life: 2.2, grav: 2 });
      s.confetti.update(t, { center: [0, 4, 2], box: [20, 9, 9], size: 0.13, amount: 0.6 });
      fx.bloom = 1.25;
      fx.saturation = 1.15;
    },
  },
  {
    t: 145.82,
    name: "分屏·一起笑",
    in: { type: "flash", dur: 0.3, color: "#ffffff" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      // 左：洞外的本鲸
      const slide = easeOut(part(t, 145.82, 146.3));
      const merge = easeIn(part(t, 149.2, 149.64));
      s.split = {
        x: mix(1.0, 0.5, slide) - merge * 0.5,
        second: () => {
          s.sky.set("#05060f", "#0b0c1c", "#0b0c1c");
          s.show(s.inside.root);
          const g = sp(t, 147.7, 148.3);
          s.inside.sprout.visible = true;
          s.inside.sprout.position.set(1.25, 0, 0.1);
          s.inside.sprout.scale.setScalar(1.3);
          s.light({ sun: "#ffd8a0", sunI: 0.7 + g * 0.9, dir: [-0.8, 0.6, 0.6], sky: "#8a70a0", ground: "#24142c", hemiI: 0.8 + g * 0.4, fog: "#1a1028", fogD: 0.035, rim: "#ffd890", rimI: 0.6 });
          s.lampA.color.set("#ffd070");
          s.lampA.intensity = 3 + g * 16;
          s.lampA.position.set(0.9, 1.6, 1.6);
          const d2 = s.cam([0.2, 1.6, mix(4.2, 3.5, lt / 3.8)], [0, 1.3, 0], 34, 0.02, 0.4, t);
          fx.focus = d2;
          s.act("claude", { ...clipKeys(t, [[145.82, "tilt", () => 2], [147.9, "nod", (dt) => 1 + (dt * 7) % 5]]), lift: t >= 147.9 ? Math.abs(Math.sin(beatPos(t) * Math.PI)) * 0.1 : 0, wind: 0.9, gray: t < 147.9 ? 0.2 : 0, rim: 0.9, rimColor: "#ffd890" }, t);
          if (t > 147.9) s.hearts.burst(t, 147.9, { at: [0, 1.9, 0.5], power: 4, size: 0.13, life: 1.6, grav: 1 });
          stars(c, "#ffd66a", 0.07, 0.8, [5, 5, 3], [0, 2, 0]);
        },
      };
      festNight(c);
      const d = s.cam([-0.4, 1.7, mix(4.4, 3.7, lt / 3.8)], [0, 1.35, 1], 36, -0.02, 0.4, t);
      fx.focus = d;
      s.act("whale", { z: 1.2, ...clipKeys(t, [[145.82, "wave", (dt) => dt * 9], [146.78, "hop", () => hop(t).f]]), lift: t < 146.78 ? 0 : hop(t, 0, 0.3).lift, wind: 0.95, rim: 0.7, rimColor: "#ffb060" }, t);
      joyRing(c, 4.4, 36, { cz: -1 });
      s.confetti.update(t, { center: [0, 3, 1], box: [8, 6, 5], size: 0.09, amount: 0.6 });
      c.o.split(1920 * s.split.x, 0);
      c.o.word(t, 146.78, 149.3, "あはは", POP(100, ["#fff8c0", "#ffaa3a"]), { x: 390, y: 830, anim: "pop", rot: 0.14 });
      c.o.word(t, 148.3, 149.3, "ふふっ", POP(100, ["#ffffff", "#ff8ab0"], "#5a1a50"), { x: 1540, y: 830, anim: "pop", rot: -0.14 });
    },
  },
  {
    t: 149.64,
    name: "心结解开",
    in: { type: "flash", dur: 0.45, color: "#ffe8f0" },
    run: (c) => {
      const { s, t, u, fx } = c;
      voidMind(c, "#3a2a6a", "#e8789a", "#ffd0a8");
      s.sky.u.uSunSize.value = 0.8;
      s.sky.u.uSunCol.value.set("#ffc890");
      s.sky.u.uSunDir.value.set(0, -0.06, -1).normalize();
      s.sky.u.uRays.value = sp(t, 150.6, 152) * 0.6;
      s.light({ sun: "#ffe0c8", sunI: 1.7, dir: [0, 0.7, 1], sky: "#ffd0e8", ground: "#804060", hemiI: 1.3, fog: "#d87898", fogD: 0.012, rim: "#fff0c8", rimI: 0.55 });
      const d = s.cam([0, 1.9, mix(8.2, 6.4, easeOut(u))], [0, 1.4, 0], 36, mix(0.02, -0.02, u), 0.3, t);
      fx.focus = d;
      const untie = 1 - sp(t, 149.9, 151.9);
      s.ribbons.visible = true;
      s.knots.forEach((k, i) => {
        k.set(untie);
        k.mesh.visible = true;
        k.mesh.position.set(0, 0.55 + i * 0.95 + (1 - untie) * (i - 1) * 0.7, -0.8 - i * 0.2);
        k.mesh.rotation.z = (i - 1) * 0.12;
      });
      const h = hop(t, 0, 0.45);
      s.act("whale", { x: -1.7, z: 0.4, ...(t < 150.68 ? { a: "wave", f: t * 9 } : h), wind: 1.45, windDir: 0.4, rim: 0.6 }, t);
      s.act("claude", { x: 1.7, z: 0.4, ...(t < 150.68 ? { a: "nod", f: 1 + ((t * 6) % 5) } : h), wind: 1.45, windDir: -0.4, rim: 0.6 }, t);
      s.hearts.burst(t, 151.7, { at: [0, 1.8, 0], power: 7, size: 0.2, life: 1.6, grav: 2 });
      s.petals.update(t, { center: [0, 3, 0], box: [14, 8, 6], size: 0.15, amount: sp(t, 150, 151.5), speed: 1.4 });
      fx.bloom = 1;
      fx.threshold = 0.92;
    },
  },
  {
    t: 152.82,
    name: "恋之圆舞·俯瞰",
    in: { type: "whip", dur: 0.25 },
    run: (c) => {
      const { s, t, lt, u, fx } = c;
      festNight(c);
      const roll = -0.7 + lt * 0.34;
      const d = s.cam([Math.sin(u) * 1.5, mix(13.5, 10.5, u), mix(7.5, 9, u)], [0, 0.8, 0.4], 37, roll * 0.35, 0.2, t);
      fx.focus = d;
      const pairs: [string, string][] = [["whale", "bigfish"], ["gemini", "gpt"], ["whale2", "gemini2"]];
      pairs.forEach(([a, b], i) => {
        const ang = (i / 3) * TAU + lt * 0.55;
        const cx = Math.cos(ang) * 3.3;
        const cz = Math.sin(ang) * 3.3;
        const sp2 = t * 2.6 + i;
        const h = hop(t, i * 0.33, 0.4);
        const wa = walk(t, i * 0.33, 1.3, -Math.sin(sp2));
        const wb = walk(t, i * 0.33 + 0.5, 1.3, Math.sin(sp2));
        s.act(a, { x: cx + Math.cos(sp2) * 0.8, z: cz + Math.sin(sp2) * 0.8, ...h, walkP: wa.walkP, walkA: 0.06, wind: 1.35, windDir: Math.sin(sp2) * 0.8, rim: 0.5 }, t);
        s.act(b, { x: cx - Math.cos(sp2) * 0.8, z: cz - Math.sin(sp2) * 0.8, ...h, walkP: wb.walkP, walkA: 0.06, wind: 1.35, windDir: -Math.sin(sp2) * 0.8, flip: true, rim: 0.5 }, t);
        for (let k = 0; k < 2; k++) s.rings.add(t, 153.52 + i * BEAT + k * BEAT * 3, [cx, 0.1, cz], { r: 2.4, life: 0.8, color: i === 1 ? "#ffd870" : "#ff8ab0" });
      });
      s.hearts3d.visible = true;
      s.hearts3d.position.set(0, 1.6 + Math.sin(t * 3) * 0.12, 0.4);
      s.hearts3d.scale.setScalar(1.6 * backOut(part(t, 155.18, 155.7), 2.2) * (1 + pulse(t, 6) * 0.2) + 0.001);
      s.hearts3d.rotation.y = t * 2.2;
      s.hearts.update(t, { center: [0, 4, 0], box: [14, 8, 10], size: 0.22, amount: sp(t, 153, 155) });
      joyRing(c, 6.6, 72, { cz: 0.4, spin: 0.5 });
      fx.bloom = 1.1;
      fx.saturation = 1.16;
      fx.tilt = 0.55;
    },
  },
  {
    t: 157.04,
    name: "地球如此转动",
    in: { type: "zoom", dur: 0.4 },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#111650", "#4a388f", "#e07a90");
      s.sky.u.uStars.value = 1;
      s.sky.u.uAurora.value = 0.5;
      s.show(s.planet.root, s.moon, s.sunb);
      const rot = lt * 1.15 + Math.sin(beatPos(t) * Math.PI * 2) * 0.02;
      s.planet.spin(rot);
      s.planet.light(() => 0.9 + pulse(t, 5) * 0.5);
      s.planet.bloom(null);
      s.light({ sun: "#ffdcb0", sunI: 2, dir: [-0.5, 0.6, 0.8], sky: "#b8a8ff", ground: "#5a3060", hemiI: 1.25, fog: "#4a388f", fogD: 0.0015, rim: "#ffc090", rimI: 0.6, area: 20 });
      const k = easeInOut(lt / 2.82);
      const d = s.cam([mix(10, -6, k), mix(14, 6, k), mix(52, 56, k)], [0, -0.5, 0], 36, mix(0.18, -0.08, k), 0.3, t);
      fx.focus = d - R;
      fx.aperture = 0.2;
      const names = ["whale", "claude", "gemini", "gpt", "bigfish", "whale2", "gemini2"];
      names.forEach((n, i) => {
        if (n === "claude") return;
        const q = s.planet.at((i / 7) * TAU, 0.02, 0);
        s.act(n, { x: q.p.x, y: q.p.y, z: q.p.z, up: q.n, h: 3.6, ...hop(t, i * 0.14, 0.9), rim: 0.6, outline: 5, outlineA: 0.85, shadow: 0.5 }, t);
      });
      const a = t * 1.6;
      s.sunb.position.set(Math.cos(a) * 23, Math.sin(a) * 9 + 4, Math.sin(a) * 14);
      s.sunb.scale.setScalar(1.5);
      s.moon.position.set(-Math.cos(a) * 23, -Math.sin(a) * 9 + 4, -Math.sin(a) * 14);
      s.moon.scale.setScalar(1.4);
      s.moon.rotation.z = 0;
      s.hearts.burst(t, 158.74, { at: [0, R, 4], power: 18, size: 0.8, life: 1.3, grav: 2 });
      fx.bloom = 1.15;
      fx.tilt = 0.2;
    },
  },
  {
    t: 159.86,
    name: "夕阳脚步·逆风行路",
    in: { type: "cloud", dur: 0.7, color: "#ffcf9a" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#3a2a78", "#ff6a5a", "#ffc86a");
      s.sky.u.uSunSize.value = 1.75;
      s.sky.u.uSunDir.value.set(0, -0.02, -1).normalize();
      s.sky.u.uSunCol.value.set("#ffbe60");
      s.sky.u.uRays.value = 0.32;
      s.sky.u.uStars.value = 0.25;
      s.show(s.planet.root, s.skyWhale.mesh);
      const dist = lt * 0.13;
      s.planet.spin(dist);
      s.planet.light(() => 0.6);
      s.planet.bloom((th) => {
        const w = Math.atan2(Math.sin(th - dist), Math.cos(th - dist));
        return w < 0.2 ? 1.4 * backOut(clamp((0.2 - w) * 9)) : 0.001;
      });
      // 低机位侧跟：展现逆光飘发与四人交替脚步
      const k = easeInOut(part(lt, 0, 3.96));
      const d = s.cam([mix(2.2, -1.6, k), mix(15.05, 15.5, k), mix(8.6, 10.6, k)], [0, 15.2, 0], 32, mix(0.03, -0.02, k), 0.3, t);
      fx.focus = d;
      s.light({ sun: "#ff9a60", sunI: 1.6, dir: [0.1, 0.35, -1], sky: "#ff9a90", ground: "#4a2a50", hemiI: 1.05, fog: "#ff8a6a", fogD: 0.004, rim: "#ffd070", rimI: 1.15, center: [0, 14, 0], area: 9 });
      const line: [string, number][] = [["whale", 0.17], ["gemini", 0.055], ["gpt", -0.065], ["bigfish", -0.185]];
      line.forEach(([n, th], i) => {
        const w = walk(t, i * 0.5, 1.45, 1);
        onPlanet(c, n, th, 0, {
          a: n === "gpt" ? "float" : "idle",
          f: blinkIdle(t, i),
          ...w,
          lean: 0.065,
          wind: 1.7,
          windDir: -1.0,
          sil: 0.28,
          silColor: "#4a1638",
          rim: 1.25,
          rimColor: "#ffc060",
          rimDir: [0.4, 0.9],
        });
      });
      s.skyWhale.draw(t, { mood: "smile", bowl: 1 });
      s.skyWhale.mesh.position.set(mix(10, 2, k), 19.2 + Math.sin(t) * 0.4, -9);
      s.skyWhale.mesh.scale.setScalar(0.75);
      s.petals.update(t, { center: [0, 17, 1], box: [18, 8, 8], size: 0.15, amount: 0.55, wind: -1.6 });
      s.cloudsAt([[-20, 17, -26, 2.6], [19, 20, -30, 3], [-6, 25, -36, 2.2]], t);
      fx.bloom = 0.6;
      fx.tilt = 0.35;
      fx.saturation = 1.12;
    },
  },
  {
    t: 163.82,
    name: "漫长远路·霞光万里",
    in: { type: "whip", dur: 0.28 },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#3a2a78", "#ff6a5a", "#ffc86a");
      s.sky.u.uSunSize.value = 1.85;
      s.sky.u.uSunDir.value.set(0, 0.0, -1).normalize();
      s.sky.u.uSunCol.value.set("#ffbe60");
      s.sky.u.uRays.value = 0.32;
      s.sky.u.uStars.value = 0.32;
      s.show(s.planet.root, s.skyWhale.mesh);
      const dist = 0.515 + lt * 0.125;
      s.planet.spin(dist);
      s.planet.light(() => 0.65);
      s.planet.bloom((th) => {
        const w = Math.atan2(Math.sin(th - dist), Math.cos(th - dist));
        return w < 0.2 ? 1.4 * backOut(clamp((0.2 - w) * 9)) : 0.001;
      });
      const up = easeInOut(part(t, 163.82, 167.7));
      const d = s.cam([mix(-0.8, 0.4, up), mix(16.2, 24.5, up), mix(12.2, 41, up)], [0, mix(15.2, 10.6, up), 0], mix(32, 38, up), 0, 0.25, t);
      fx.focus = d;
      s.light({ sun: "#ff9a60", sunI: 1.6, dir: [0.1, 0.35, -1], sky: "#ff9a90", ground: "#4a2a50", hemiI: 1.05, fog: "#ff8a6a", fogD: 0.004, rim: "#ffd070", rimI: 1.15, center: [0, 14, 0], area: 18 });
      const line: [string, number][] = [["whale", 0.17], ["gemini", 0.055], ["gpt", -0.065], ["bigfish", -0.185]];
      line.forEach(([n, th], i) => {
        const w = walk(t, i * 0.5, 1.45, 1);
        onPlanet(c, n, th, 0, {
          a: n === "gpt" ? "float" : "idle",
          f: blinkIdle(t, i),
          ...w,
          lean: 0.06,
          wind: 1.55,
          windDir: -1.0,
          sil: 0.28,
          silColor: "#4a1638",
          rim: 1.25,
          rimColor: "#ffc060",
          rimDir: [0.4, 0.9],
        });
      });
      s.skyWhale.draw(t, { mood: "smile", bowl: 1 });
      s.skyWhale.mesh.position.set(mix(2, -9, up), 19.6 + Math.sin(t) * 0.4 + up * 6, -9);
      s.skyWhale.mesh.scale.setScalar(0.8);
      s.petals.update(t, { center: [0, 17, 1], box: [20, 9, 8], size: 0.16, amount: 0.6, wind: -1.5 });
      s.cloudsAt([[-20, 17, -26, 2.6], [19, 20, -30, 3], [-6, 25, -36, 2.2], [26, 9, -12, 2], [-28, 7, -8, 2.2]], t);
      fx.bloom = 0.6;
      fx.tilt = 0.35;
      fx.saturation = 1.12;
    },
  },
  /* ═══ 间奏：天钿女之舞 ═══ */
  {
    t: bar(94),
    name: "鼓上之舞",
    in: { type: "flash", dur: 0.5, color: "#ffffff" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      stage(c, lt);
      const a = -1.0 + lt * 0.55;
      const d = s.cam([Math.sin(a) * 8.2, 1.3 + lt * 0.35, Math.cos(a) * 8.2], [0, 1.95, 0], 38, Math.sin(lt * 1.8) * 0.08, 0.3, t);
      fx.focus = d;
      const spin = Math.floor(beatPos(t) / 2) % 2 === 0;
      s.act("gemini", { y: 0.82, ...(spin ? { a: "spin", f: beatPos(t) * 4, lift: Math.abs(Math.sin(beatPos(t) * Math.PI)) * 0.3 } : sway(t)), wind: 1.65, windDir: Math.sin(t * 2) * 0.6, h: 2.3, rim: 0.9, rimColor: "#ff8ad0" }, t);
      joyRing(c, 4.6, 72, { spin: 0.7 });
    },
  },
  {
    t: bar(96),
    name: "众神接力",
    in: { type: "flash", dur: 0.2, color: "#ffffff" },
    run: (c) => {
      const { s, t, fx } = c;
      const k = Math.floor((t - bar(96)) / (BEAT * 2)) % 4;
      const lk = ((t - bar(96)) % (BEAT * 2)) / (BEAT * 2);
      const colors: [string, string, string][] = [["#1a0a48", "#6a2ab0", "#c85aff"], ["#4a0a14", "#c8481a", "#ffb03a"], ["#04204a", "#1a6ab0", "#4ae0ff"], ["#3a0a3a", "#c02a70", "#ff8ab0"]];
      s.sky.set(...colors[k]);
      s.sky.u.uRays.value = 0.8;
      s.sky.u.uSunSize.value = 1.2;
      s.sky.u.uSunDir.value.set(0, 0.08, -1).normalize();
      s.sky.u.uSunCol.value.set(colors[k][2]);
      s.drumBig.visible = true;
      s.drumBig.position.set(0, 0, 0);
      s.drumBig.rotation.set(-Math.PI / 2, 0, 0);
      s.drumBig.scale.setScalar(1);
      s.light({ sun: "#fff0e8", sunI: 1.5, dir: [-0.4, 0.9, 0.8], sky: colors[k][2], ground: colors[k][0], hemiI: 1.3, fog: colors[k][1], fogD: 0.006, rim: colors[k][2], rimI: 0.8 });
      const z = mix(1.12, 1, easeOut(lk * 2));
      const cams: [number[], number[], number][] = [
        [[2.4, 1.4, 6.2], [0, 1.9, 0], -0.12],
        [[-2.2, 2.8, 5.6], [0, 1.8, 0], 0.12],
        [[0, 1.0, 5.2], [0, 2.0, 0], -0.05],
        [[-2.8, 1.8, 5.8], [0, 1.85, 0], 0.08],
      ];
      const [p, at, roll] = cams[k];
      const d = s.cam([p[0] * z, p[1], p[2] * z], at as [number, number, number], 38, roll, 0.3, t);
      fx.focus = d;
      const popSq = lk < 0.35 ? -0.075 * Math.exp(-lk * 10) * Math.cos(lk * 22) : 0;
      const whipWind = 1.75 + (1 - lk) * 0.5;
      if (k === 0) s.act("gpt", { y: 0.82, a: "cast", f: 4 + ((t * 9) % 4), sq: popSq, wind: whipWind, windDir: -0.6, h: 2.3, rim: 1, rimColor: "#c890ff" }, t);
      if (k === 1) s.act("bigfish", { y: 0.82, a: "wave", f: t * 12, sq: popSq, wind: whipWind, windDir: 0.6, h: 2.2, rim: 1, rimColor: "#ffd060" }, t);
      if (k === 2) s.act("whale", { y: 0.82, ...hop(t, 0, 0.8), sq: popSq, wind: whipWind, h: 2.2, rim: 1, rimColor: "#60e0ff" }, t);
      if (k === 3) s.act("gemini", { y: 0.82, ...sway(t), sq: popSq, wind: whipWind, h: 2.3, rim: 1, rimColor: "#ff90c0" }, t);
      s.rings.add(t, bar(96) + Math.floor((t - bar(96)) / (BEAT * 2)) * BEAT * 2, [0, 0.85, 0], { r: 6, life: 0.7, color: colors[k][2] });
      s.confetti.update(t, { center: [0, 3, 0], box: [9, 7, 5], size: 0.1, amount: 0.8, speed: 2.2 });
      fx.zoomBlur = Math.max(0, 0.16 - lk * 0.9);
      fx.bloom = 0.8;
      fx.saturation = 1.16;
      const words = ["舞え！", "歌え！", "跳ねろ！", "笑え！"];
      c.o.word(t, bar(96) + Math.floor((t - bar(96)) / (BEAT * 2)) * BEAT * 2, bar(96) + (Math.floor((t - bar(96)) / (BEAT * 2)) + 1) * BEAT * 2 - 0.01, words[k], BRUSH(190, "#ffffff", "#1a0a28", 18), { x: k % 2 ? 1520 : 420, y: 740, anim: "slam", rot: k % 2 ? -0.12 : 0.12, key: "dance" + k });
    },
  },
  {
    t: bar(98),
    name: "全员大舞",
    in: { type: "whip", dur: 0.25 },
    run: (c) => {
      const { s, t, lt, fx } = c;
      stage(c, lt + 3.56);
      const top = easeInOut(part(lt, 1.4, 3.4));
      const d = s.cam([Math.sin(lt * 0.6 - 0.6) * mix(9, 2, top), mix(1.6, 11.5, top), mix(9.5, 4.5, top)], [0, mix(1.9, 0.9, top), 0], 40, lt * lt * 0.09, 0.3, t);
      fx.focus = d;
      const list = ["gemini", "whale", "gpt", "bigfish"];
      list.forEach((n, i) => {
        const a = (i / 4) * TAU + lt * 0.9 + 0.8;
        const pose = Math.floor(beatPos(t) / 2) % 2 ? hop(t, i * 0.5, 0.6) : n === "gpt" ? { a: "nod", f: t * 8 } : sway(t, i);
        s.act(n, { x: Math.cos(a) * 1.75, z: Math.sin(a) * 1.75, y: 0.82, ...pose, wind: 1.65, windDir: Math.sin(a) * 0.7, rim: 0.8, rimColor: "#ffd0ff" }, t);
      });
      joyRing(c, 4.8, 108, { spin: -0.9 });
      s.confetti.update(t, { center: [0, 4, 0], box: [14, 9, 10], size: 0.13, amount: 1, speed: 1.6 });
      fx.zoomBlur = sp(t, 177.9, 178.45) * 0.3;
    },
  },
  {
    t: bar(100),
    name: "岩户震动",
    in: { type: "flash", dur: 0.35, color: "#ffffff" },
    run: (c) => {
      const { s, t, u, fx } = c;
      nightSky(c);
      s.sky.set("#0b0e34", "#38246a", "#b0506a");
      const bp = pulse(t, 8);
      const crack = sp(t, 178.6, 180.2);
      caveScene(c, { boulderX: Math.sin(t * 55) * 0.05 * bp + crack * 0.12, light: crack * 0.35 * (0.6 + bp * 0.4) });
      nightLight(c);
      s.lampA.color.set("#ffa050");
      s.lampA.intensity = 20 + bp * 16;
      s.lampA.position.set(0, 2, 6);
      const d = s.cam([mix(-1.8, -0.4, u), mix(3.4, 2.6, u), mix(15, 11.5, u)], [0, 2.3, 0], 38, mix(-0.05, 0, u), 0.5 + bp, t);
      fx.focus = d - 1;
      const friends: [string, number, number][] = [["bigfish", -5, 3.4], ["gemini", -2.7, 4.6], ["gpt", 2.7, 4.6], ["whale", 4.9, 3.4]];
      friends.forEach(([n, x, z], i) => s.act(n, { x, z, ...hop(t, i % 2 ? 0.5 : 0, 0.55), rim: 0.6 }, t));
      joyRing(c, 7.6, 54, { cz: 2, spin: 0.25 });
      s.rings.add(t, bar(100), [0, 0.1, 2], { r: 8, life: 0.8, color: "#ffc070" });
      s.rings.add(t, bar(100) + BEAT * 2, [0, 0.1, 2], { r: 8, life: 0.8, color: "#ff80b0" });
      s.confetti.update(t, { center: [0, 4, 4], box: [14, 8, 6], size: 0.11, amount: 0.7 });
      fx.shake = [Math.sin(t * 61) * 0.005 * bp, Math.cos(t * 73) * 0.006 * bp];
    },
  },
  {
    t: 180.26,
    name: "偷偷张望",
    in: { type: "iris", dur: 0.45, color: "#05040c" },
    run: (c) => {
      const { s, t, u, fx } = c;
      s.sky.set("#05060f", "#0b0c1c", "#0b0c1c");
      s.show(s.inside.root);
      s.inside.sprout.visible = false;
      s.light({ sun: "#ffc880", sunI: 0.9, dir: [1, 0.4, 0.5], sky: "#4a4478", ground: "#100a1c", hemiI: 0.7, fog: "#0c0818", fogD: 0.05, rim: "#ffc070", rimI: 0.8 });
      s.lampA.color.set("#ffb860");
      s.lampA.intensity = 10 + pulse(t, 6) * 10;
      s.lampA.position.set(2.2, 1.8, 0.8);
      const d = s.cam([mix(0.5, 0.25, u), 1.55, mix(2.9, 2.2, easeOut(u))], [0.05, 1.45, 0], 34, -0.06, 0.3, t);
      fx.focus = d;
      s.act("claude", { a: "tilt", f: 1 + Math.min(2, u * 4), head: 0.06, wind: 0.62, windDir: 0.5, tint: "#d8c8e0", rim: 1.3, rimColor: "#ffc070", rimDir: [0.9, 0.3] }, t);
      stars(c, "#ffc870", 0.05, 0.4, [4, 4, 2], [0.8, 1.6, 0.4]);
      fx.letterbox = sp(t, 180.3, 180.9);
      fx.vignette = 0.7;
      c.o.word(t, 180.7, 181.95, "……？", BRUSH(90, "#ffe4b8", "#20101a"), { x: 1400, y: 760, anim: "pop" });
    },
  },
  /* ═══ 桥段：琐碎里的珍贵 ═══ */
  {
    t: bar(102),
    name: "记忆小屋·一镜到底",
    in: { type: "flash", dur: 1.1, color: "#fff2dc" },
    run: (c) => {
      const { s, t, fx } = c;
      s.sky.set("#8ec4f0", "#ffe4c4", "#ffc4b4");
      s.show(s.rooms);
      s.light({ sun: "#ffe4bc", sunI: 1.9, dir: [0.35, 0.8, 0.8], sky: "#fff0e0", ground: "#b08890", hemiI: 1.15, fog: "#ffe0c8", fogD: 0.01, rim: "#ffd8a0", rimI: 0.4, area: 9, center: [0, 1, 0] });
      // 镜头在四间屋子前依次停留
      const keys: [number, number][] = [[182.04, -1.4], [182.9, -0.1], [183.9, 0.4], [184.9, 8.7], [185.8, 9.4], [186.6, 17.6], [187.5, 18.4], [188.3, 26.6], [189.2, 27.4]];
      let x = keys[0][1];
      for (let i = 0; i < keys.length - 1; i++) {
        if (t >= keys[i][0]) x = mix(keys[i][1], keys[i + 1][1], easeInOut(part(t, keys[i][0], keys[i + 1][0])));
      }
      const d = s.cam([x + 1.9, 3.1, 8.3], [x - 0.1, 1.45, 0], 36, Math.sin(t * 0.8) * 0.012, 0.25, t);
      fx.focus = d;
      s.sun.target.position.set(x, 0, 0);
      s.sun.position.set(x + 8, 18, 18);
      // 1 一起吃饭
      s.act("whale", { x: -0.45, z: 0.35, a: "eat", f: beatPos(t) * 2, head: Math.sin(beatPos(t) * Math.PI) * 0.04, wind: 0.5, rim: 0.3 }, t);
      s.act("claude2", { x: 2.15, z: 0.45, a: "nod", f: 1 + (beatPos(t) % 5), wind: 0.5, rim: 0.3 }, t);
      // 2 午睡
      s.act("gemini", { x: 9.3, y: 1.2, z: 0.25, a: "tilt", f: 3, rz: -0.2 + Math.sin(t * 1.6) * 0.035, breath: 1.45, wind: 0.45, rim: 0.3 }, t);
      // 3 读书
      s.act("claude", { x: 17.8, y: 0.8, z: 0.4, a: "read", f: t * 2.5, head: Math.sin(t * 0.9) * 0.04, wind: 0.55, windDir: 0.4, rim: 0.3 }, t);
      // 4 吹泡泡
      s.act("gpt", { x: 26.4, y: 0, z: 0.4, a: "nod", f: beatPos(t) * 2, head: 0.05, wind: 0.6, windDir: 0.6, rim: 0.3 }, t);
      const room = s.roomList[3];
      let k = 0;
      room.children.forEach((ch) => {
        if (ch.name !== "bubble") return;
        const q = (t * 0.28 + hash(k) * 1) % 1;
        ch.position.set(-0.4 + q * 2.6 + Math.sin(t * 2 + k) * 0.3, 1.4 + q * 2.6 + hash(k + 3) * 0.5, 0.6 + Math.sin(k * 2.2) * 0.8);
        ch.scale.setScalar(smooth(clamp(q * 6)) * (1 - smooth(clamp((q - 0.85) * 7))));
        k++;
      });
      if (x > 6 && x < 13) {
        c.o.word(t, 185.0, 186.3, "z z z", BRUSH(80, "#8a5ab0", "#ffffff", 14), { x: 1250, y: 800, anim: "rise" });
      }
      s.cloudsAt([[-6, -3, -5, 1.6], [5, -3.6, -3, 2], [13, -2.6, -6, 2.4], [22, -3.8, -4, 1.8], [32, -3, -5, 2.2], [4, 6.5, -14, 1.8], [20, 7.5, -16, 2.2]], t, 0.05);
      s.petals.update(t, { center: [x, 3, 2], box: [14, 8, 6], size: 0.1, amount: 0.3 });
      fx.tilt = 0.65;
      fx.saturation = 1.08;
      fx.threshold = 0.95;
      fx.bloom = 0.7;
      fx.vignette = 0.3;
    },
  },
  {
    t: bar(106),
    name: "大闹一场·伪装舞",
    in: { type: "cloud", dur: 0.7, color: "#ffe4c8" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      s.sky.set("#4a78c8", "#ffb0a0", "#ffe0a8");
      caveScene(c, { boulderX: 0 });
      s.light({ sun: "#ffe0b0", sunI: 2, dir: [-0.4, 0.8, 0.8], sky: "#d8d0ff", ground: "#7a5a50", hemiI: 1.2, fog: "#f0b8a0", fogD: 0.006, rim: "#ffd090", rimI: 0.4, center: [0, 0, 4] });
      const zoomK = Math.floor((t - 189.15) / (BEAT * 4)) % 2;
      const silly = t >= 191.66;
      const d = s.cam([mix(-1.4, 1.2, lt / 5.7), mix(2.6, 2.2, lt / 5.7), zoomK && silly ? 10.2 : 12.8], [0, 1.75, 3], 37, silly ? (zoomK ? 0.07 : -0.07) : 0, 0.4, t);
      fx.focus = d;
      // 大肥鱼：伪装成太阳，跳奇怪的舞
      const b = beatPos(t) * Math.PI;
      const bfDir = Math.cos(b * 0.5) >= 0 ? 1 : -1;
      s.act("bigfish", {
        z: 4.4,
        x: Math.sin(b * 0.5) * (silly ? 1.3 : 0.3),
        a: silly ? (Math.floor(beatPos(t) / 2) % 2 ? "sway" : "spin") : "wave",
        f: silly ? beatPos(t) * 4 : t * 9,
        ...(silly ? walk(t, 0, 1.9, bfDir) : {}),
        rz: silly ? Math.sin(b) * 0.24 : 0,
        lean: silly ? bfDir * 0.08 : 0,
        wind: silly ? 1.75 : 1.1,
        windDir: -bfDir * 0.8,
        lift: silly ? Math.abs(Math.sin(b)) * 0.45 : 0,
        h: 2.35,
        rim: 0.6,
        outline: 4,
        outlineA: 0.8,
      }, t);
      s.props.sign.visible = true;
      s.props.sign.position.set(2.0, 2.0 + Math.abs(Math.sin(b)) * 0.2, 4.2);
      s.props.sign.rotation.z = Math.sin(b) * 0.15;
      const laugh = t > 190.62;
      const aud: [string, number, number][] = [["whale", -4.4, 3.6], ["gemini", -2.7, 2.2], ["gpt", 4.2, 3.2]];
      aud.forEach(([n, x, z], i) => {
        s.act(n, { x, z, ...(laugh ? (n === "gpt" ? { a: "nod", f: Math.floor(t * 9), lift: Math.abs(Math.sin(b + i)) * 0.25 } : hop(t, i * 0.33, 0.35)) : { a: n === "gpt" ? "surprise" : "idle", f: n === "gpt" ? 2 : 0 }), rz: laugh ? Math.sin(b * 0.5 + i) * 0.14 : 0, rim: 0.4 }, t);
      });
      joyRing(c, 6.8, 54, { cz: 3, spin: 0.2 });
      s.confetti.update(t, { center: [0, 4, 4], box: [14, 8, 6], size: 0.12, amount: silly ? 0.8 : 0.2 });
      const laughs: [number, number, number, number][] = [[190.62, 330, 800, 0.2], [191.66, 1560, 760, -0.18], [192.5, 260, 480, -0.12], [193.16, 1640, 430, 0.14], [193.72, 620, 900, 0.08]];
      laughs.forEach(([t0, x, y, r], i) => c.o.word(t, t0, t0 + 1.3, i % 2 ? "ハハハ！" : "わははは！", POP(76, ["#fff8c0", "#ffaa2a"]), { x, y, anim: "pop", rot: r, key: "lg" + i }));
    },
  },
  {
    t: 194.86,
    name: "洞里也笑了",
    in: { type: "whip", dur: 0.3 },
    run: (c) => {
      const { s, t, u, fx } = c;
      s.sky.set("#05060f", "#0b0c1c", "#0b0c1c");
      s.show(s.inside.root);
      s.inside.sprout.visible = true;
      s.inside.sprout.position.set(1.3, 0, -0.1);
      s.inside.sprout.scale.setScalar(1.6 + pulse(t, 5) * 0.12);
      const g = sp(t, 195.0, 196.2);
      s.light({ sun: "#ffdca8", sunI: 0.9 + g * 1.1, dir: [0.6, 0.6, 0.8], sky: "#b090c0", ground: "#3a2038", hemiI: 1 + g * 0.3, fog: "#2a1630", fogD: 0.03, rim: "#ffd890", rimI: 0.6 });
      s.lampA.color.set("#ffc868");
      s.lampA.intensity = 10 + g * 14;
      s.lampA.position.set(1.8, 2.2, 1.8);
      const d = s.cam([mix(-0.8, 0.3, u), mix(1.2, 1.7, u), mix(5.2, 4.0, u)], [0, 1.45, 0], 36, mix(-0.06, 0.04, u), 0.5, t);
      fx.focus = d;
      s.act("claude", { ...hop(t, 0, 0.3), tint: "#fff0ec", rim: 0.9, rimColor: "#ffd890", rimDir: [0.8, 0.5] }, t);
      stars(c, "#ffd66a", 0.09, 1.2, [6, 5, 4], [0, 2.2, 0]);
      s.notes.mesh.visible = true;
      s.notes.update(t, [[-1, 1.6, 0.4], [1, 1.8, 0.4]], 2.4);
      c.o.word(t, 195.36, 196.7, "ぷっ、あははは！", POP(92, ["#fff8c0", "#ffaa2a"], "#6a2a20"), { x: 960, y: 880, anim: "pop", rot: -0.04 });
      fx.bloom = 1 + g * 0.3;
    },
  },
  {
    t: bar(110) + BEAT,
    name: "岩户开启",
    in: { type: "flash", dur: 0.3, color: "#fff0c0" },
    run: (c) => {
      const { s, t, u, fx } = c;
      s.sky.set("#1a1c58", "#8a4a90", "#ffa070");
      s.sky.u.uStars.value = 0.4;
      const open = easeIn(part(t, 196.7, 198.3));
      const flood = sp(t, 196.7, 198.5);
      caveScene(c, { boulderX: -open * 7.5 - 0.1, light: flood * 0.75 });
      s.light({ sun: "#ffdcae", sunI: 1.4 + flood, dir: [-0.4, 0.8, 0.8], sky: "#b8a0e0", ground: "#5a3a4a", hemiI: 1, fog: "#8a5070", fogD: 0.008, rim: "#ffe0a0", rimI: 0.5 + flood * 0.5 });
      s.lampA.color.set("#fff0c0");
      s.lampA.intensity = flood * 34;
      s.lampA.position.set(0, 2.4, 1.2);
      const d = s.cam([mix(3.2, 0.2, u), mix(2, 2.2, u), mix(13.5, 11, u)], [0, 2.2, 0], 38, mix(0.07, 0, u), 0.4 + (1 - flood), t);
      fx.focus = d - 1;
      const friends: [string, number, number][] = [["bigfish", -5.2, 4], ["gemini", -3, 5], ["gpt", 3, 5], ["whale", 4.8, 3.6]];
      friends.forEach(([n, x, z], i) => s.act(n, { x, z, a: n === "gpt" ? "surprise" : n === "gemini" ? "surprise" : n === "whale" ? "surprise" : "idle", f: n === "bigfish" ? 0 : 1 + Math.min(2, Math.floor((t - 197.2 - i * 0.1) * 6)), rim: 0.8 * flood, rimColor: "#fff0c0", rimDir: [x > 0 ? -0.9 : 0.9, 0.3] }, t));
      s.rings.add(t, 196.75, [0, 0.1, 1], { r: 9, life: 1.2, color: "#fff0c0" });
      s.motes2.points.visible = true;
      s.motes2.u.uColor.value.set("#ffe8b0");
      s.motes2.u.uBox.value.set(7, 6, 6);
      s.motes2.u.uSize.value = 0.13;
      s.motes2.u.uRise.value = 1.2;
      s.motes2.u.uAlpha.value = flood;
      s.motes2.points.position.set(0, 3, 2);
      s.motes2.u.uTime.value = t;
      fx.shake = [Math.sin(t * 67) * 0.004 * (open < 1 ? open : 0), 0];
      fx.bloom = 0.7 + flood * 0.35;
    },
  },
  {
    t: 198.42,
    name: "そうさ·踏出一步",
    run: (c) => {
      const { s, t, u, fx } = c;
      s.sky.set("#2a2c70", "#c06a90", "#ffc080");
      caveScene(c, { boulderX: -7.8, light: 0.55 });
      s.light({ sun: "#fff0d0", sunI: 1.2, dir: [0, 0.5, -0.6], sky: "#e0c0e0", ground: "#6a4a50", hemiI: 0.95, fog: "#c08090", fogD: 0.01, rim: "#fff4cc", rimI: 0.9 });
      s.lampA.color.set("#fff4d0");
      s.lampA.intensity = 10;
      s.lampA.position.set(0, 2.6, 0.4);
      const d = s.cam([0, mix(1.5, 1.7, u), mix(8.6, 7.4, u)], [0, 1.9, 0], 36, 0, 0.15, t);
      fx.focus = d - 0.5;
      const z = mix(-0.3, 1.7, easeInOut(part(t, 198.6, 199.82)));
      const reveal = sp(t, 199.1, 199.82);
      s.act("claude", { z, a: "idle", f: blinkIdle(t), ...walk(t, 0, 1.35, 0), lean: 0.04, wind: 1.75, windDir: 0.3, sil: 0.85 * (1 - reveal), silColor: "#3a1c34", rim: 1.6, rimColor: "#fff2c0", rimDir: [0, 1], outline: 9, outlineColor: "#fff2c0", outlineA: 0.6 }, t);
      stars(c, "#fff0c0", 0.11, 0.7, [8, 6, 5], [0, 2.5, 1]);
      fx.bloom = 0.8;
      fx.letterbox = 1 - sp(t, 199.5, 199.82);
      fx.zoomBlur = sp(t, 199.4, 199.82) * 0.2;
      c.o.word(t, 198.42, 199.75, "そうさ", BRUSH(170, ["#ffffff", "#ffe29a"], "#7a3a14", 16, "#fff"), { x: 960, y: 880, anim: "brush" });
    },
  },
  /* ═══ 副歌 3：天亮了 ═══ */
  {
    t: bar(112),
    name: "走向世界",
    in: { type: "flash", dur: 0.9, color: "#fff6dc" },
    run: (c) => {
      const { s, t, lt, u, fx } = c;
      dawn(c, sp(t, 199.8, 206) * 0.5);
      caveScene(c, { boulderX: -7.8, light: 0.55 });
      const walkZ = mix(1.8, 6.2, easeInOut(part(t, 199.82, 204.8)));
      const k = easeInOut(u);
      const d = s.cam([mix(2.2, -1.6, k), mix(1.6, 2.8, k), walkZ + mix(6.2, 7.8, k)], [mix(0, 0.3, k), 1.5, walkZ - 0.6], 39, mix(-0.04, 0.02, k), 0.3, t);
      fx.focus = d;
      const stopped = t > 204.8;
      s.act("claude", stopped
        ? { z: walkZ, ...clipKeys(t, [[199.82, "idle"], [204.8, "lookaround", (dt) => dt * 4]]), wind: 1.0, rim: 0.8, rimColor: "#ffe8b0" }
        : { z: walkZ, a: "idle", f: blinkIdle(t), ...walk(t, 0, 1.45, 0), lean: 0.035, wind: 1.35, windDir: -0.4, rim: 0.8, rimColor: "#ffe8b0" }, t);
      const aisle: [string, number, number][] = [["gemini", -3.0, 2.8], ["gpt", 3.0, 3.6], ["bigfish", -3.2, 5.2], ["whale", 3.3, 5.6]];
      aisle.forEach(([n, x, z], i) => {
        const near = sp(walkZ, z - 1.6, z - 0.4);
        const isWhaleMirror = n === "whale" && t > 204.2;
        s.act(n, { x, z, ...(isWhaleMirror ? { a: "point", f: 3, flip: true } : near > 0.5 ? (n === "gpt" ? { a: "bow", f: 3 } : hop(t, i * 0.25, 0.4)) : { a: n === "gpt" ? "float" : "idle", f: 0 }), rim: 0.5 }, t);
      });
      const mk = backOut(part(t, 204.3, 205.2), 1.4);
      if (mk > 0) {
        s.mirror.root.visible = true;
        s.mirror.root.position.set(-0.6, 2.2 + (1 - mk) * 4, walkZ - 2.2);
        s.mirror.root.scale.setScalar(0.75 * mk);
        s.mirror.root.rotation.set(0, 0.2, 0);
        s.mirror.u.uTime.value = t;
        s.mirror.u.uWarm.value = 0;
      }
      joyRing(c, 6.2, 90, { cz: 5, spin: 0.14 });
      s.petals.update(t, { center: [0, 4, walkZ], box: [13, 8, 9], size: 0.15, amount: sp(t, 200, 202) });
      s.notes.mesh.visible = t > 202;
      s.notes.update(t, [[-3, 2.6, 3], [3, 2.6, 4]], 2);
      fx.bloom = 1.15;
      c.o.word(t, 205.08, 206.4, "♡", POP(130, ["#fff0f4", "#ff6a9a"], "#8a2a40"), { x: 1450, y: 760, anim: "pop" });
      void lt;
    },
  },
  {
    t: 206.42,
    name: "八咫镜",
    in: { type: "iris", dur: 0.7, color: "#fff0d0" },
    run: (c) => {
      const { s, t, fx } = c;
      const warm = sp(t, 209.2, 211.2);
      s.sky.set("#1c1e58", "#584488", "#c87a90");
      if (warm > 0) {
        s.sky.set("#3a50a0", "#e88a80", "#ffd090");
      }
      s.sky.u.uStars.value = 0.6 * (1 - warm);
      s.sky.u.uSunSize.value = 1.4 * warm;
      s.sky.u.uSunDir.value.set(0, 0.02, -1).normalize();
      s.sky.u.uRays.value = warm * 0.6;
      s.light({ sun: "#ffe4c0", sunI: 1.6 + warm * 0.4, dir: [-0.5, 0.7, 0.8], sky: "#c0b0f0", ground: "#5a3a5a", hemiI: 1.1, fog: "#6a4a80", fogD: 0.004, rim: "#ffe0a0", rimI: 0.5 + warm * 0.4 });
      s.mirror.root.visible = true;
      s.mirror.root.position.set(0.8, 2.3, 0);
      s.mirror.root.scale.setScalar(1.15);
      s.mirror.root.rotation.set(0, -0.1, Math.sin(t * 0.7) * 0.015);
      s.mirror.u.uTime.value = t;
      s.mirror.u.uWarm.value = warm;
      s.lampA.color.set("#ffd070");
      s.lampA.intensity = 4 + warm * 12;
      s.lampA.position.set(0.8, 2.3, 1.4);
      const push = easeInOut(part(t, 209.6, 212.0));
      const k = easeOut(part(t, 206.42, 209.6));
      const d = s.cam([mix(mix(-2.6, -0.6, k), 0.7, push), mix(2.2, 2.4, push), mix(mix(11, 9, k), 5.4, push)], [mix(-0.3, 0.8, push), mix(1.95, 2.2, push), 0], 36, mix(0.03, 0, push), 0.25, t);
      fx.focus = d;
      // 镜中的自己
      const col = sp(t, 209.3, 210.8);
      s.act("claude3", {
        x: 0.85,
        y: 0.72,
        z: 0.28,
        h: 2.75,
        ...clipKeys(t, [[206.42, "petri", () => 0], [209.3, "idle", () => blinkIdle(t)], [210.72, "nod", (dt) => 1 + (dt * 5) % 5]]),
        wind: 0.65 + col * 0.45,
        gray: 1 - col,
        flip: true,
        shadow: 0,
        rim: 0.8 * col,
        outline: 6,
        outlineColor: "#fff4c8",
        outlineA: col * 0.7,
        noCast: true,
      }, t);
      if (push < 0.55) s.act("claude", { x: -2.7, y: 0.3, z: 1.0, a: "shake", f: 1, wind: 0.85, flip: true, h: 2.3, rim: 0.7, rimColor: "#ffd8a0", rimDir: [0.9, 0.3], shadow: 0, alpha: 1 - sp(push, 0.3, 0.55) }, t);
      s.cloudsAt([[-7, -0.9, -2, 1.5], [-1.5, -1.4, 0, 1.3], [5.5, -1, -1, 1.7], [10, 1.5, -10, 2], [-11, 4, -12, 2.2]], t, 0.05);
      stars(c, "#ffe4a0", 0.09, 0.4, [12, 8, 6], [0, 2.5, 0]);
      for (let i = 0; i < 4; i++) s.rings.add(t, 209.3 + i * BEAT, [0.8, 2.3, 0.4], { r: 4.5, life: 0.8, color: "#ffe8a0", flat: false });
      fx.bloom = 0.6 + warm * 0.15;
      fx.zoomBlur = sp(t, 211.5, 212.0) * 0.25;
    },
  },
  {
    t: 212.02,
    name: "照耀众生之光",
    in: { type: "flash", dur: 1.0, color: "#fff8e0" },
    run: (c) => {
      const { s, t, lt, u, fx } = c;
      const rise = easeOut(part(t, 212.02, 215.4));
      s.sky.set("#4a78d8", "#ffa880", "#ffe8a0");
      s.sky.u.uSunSize.value = 1.2 + rise * 1.3;
      s.sky.u.uSunDir.value.set(0, mix(-0.04, 0.17, rise), -1).normalize();
      s.sky.u.uSunCol.value.set("#ffcc70");
      s.sky.u.uRays.value = 0.75;
      s.show(s.planet.root);
      s.planet.spin(lt * 0.05);
      s.planet.light(() => 0.7);
      s.planet.bloom((th) => {
        const w = Math.abs(Math.atan2(Math.sin(th - s.planet.rot), Math.cos(th - s.planet.rot)));
        return 1.5 * backOut(clamp((lt * 0.7 - w) * 3));
      });
      s.light({ sun: "#ffe8b0", sunI: 2.4, dir: [0.2, 0.55, -0.6], sky: "#ffe0d0", ground: "#8a6a60", hemiI: 1.3, fog: "#ffc0a0", fogD: 0.004, rim: "#fff0b0", rimI: 1, center: [0, 14, 0], area: 9 });
      const k = easeOut(u);
      const d = s.cam([mix(0.4, -0.5, k), mix(14.9, 15.3, k), mix(5.2, 8.4, k)], [0, mix(15.35, 15.9, k), 0.6], 38, mix(-0.03, 0.02, k), 0.2, t);
      fx.focus = d;
      onPlanet(c, "claude", 0, 0, { a: t < 213.32 ? "idle" : "hop", f: t < 213.32 ? 0 : hop(t).f, lift: t < 213.32 ? 0 : hop(t, 0, 0.5).lift, wind: 1.45, outline: 8, outlineColor: "#fff4c0", outlineA: 0.75, rim: 0.8, rimColor: "#fff0a8", rimDir: [0.3, 0.9], bright: 0.93 });
      s.rings.add(t, 212.02, [0, 15, 0], { r: 14, life: 1.4, color: "#fff0b0", flat: false });
      s.rings.add(t, 213.32, [0, 15, 0], { r: 10, life: 1, color: "#ffd0a0", flat: false });
      s.petals.update(t, { center: [0, 17, 1], box: [14, 8, 8], size: 0.14, amount: rise });
      stars(c, "#fff0b0", 0.1, 1, [14, 9, 8], [0, 17, 0]);
      fx.bloom = 0.9 - rise * 0.3;
      fx.saturation = 1.16;
      c.o.word(t, 213.32, 215.55, "光", BRUSH(230, ["#ffffff", "#ffd85a"], "#8a4a10", 22, "#fff"), { x: 330, y: 660, anim: "slam" });
    },
  },
  {
    t: bar(121),
    name: "大家·谢谢",
    in: { type: "flash", dur: 0.5, color: "#fff4d0" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      dawn(c, 1);
      s.show(s.planet.root, s.skyWhale.mesh, s.skyWhale2.mesh);
      s.planet.spin(0.0);
      s.planet.light(() => 0.6);
      s.planet.bloom(() => 1.4 + pulse(t, 6) * 0.2);
      const out = easeInOut(part(t, 219.8, 222.3));
      const k = easeInOut(part(lt, 0, 4));
      const d = s.cam([mix(mix(-2.8, 1.6, k), 0, out), mix(mix(15.4, 16, k), 26, out), mix(mix(7.4, 8.6, k), 40, out)], [mix(mix(-1.2, 0.4, k), 0, out), mix(15.1, 9, out), 0.6], 38, mix(0.02, 0, out), 0.3, t);
      fx.focus = d;
      s.sun.shadow.camera.updateProjectionMatrix();
      const line: [string, number, string][] = [["gpt", -0.19, "bow"], ["bigfish", -0.095, "bow"], ["claude", 0, "curtsy"], ["whale", 0.095, "bow"], ["gemini", 0.19, "nod"]];
      line.forEach(([n, th, act], i) => {
        const t0 = 217.32 + Math.abs(i - 2) * 0.22;
        const bowK = t < t0 ? 0 : t < 220.6 ? Math.min(3, Math.floor((t - t0) * 9)) : -1;
        const pose = t < t0 ? hop(t, i * 0.2, 0.35) : bowK >= 0 ? { a: act, f: act === "nod" ? 1 + (Math.floor(t * 5) % 5) : bowK + (act === "bow" || act === "curtsy" ? 1 : 0) } : hop(t, i * 0.2, 0.5);
        onPlanet(c, n, th, 0, { ...pose, wind: 1.15, rim: 0.8, rimColor: "#ffe0a0" });
      });
      s.skyWhale.draw(t, { mood: "smile" });
      s.skyWhale.mesh.position.set(mix(-13, -6, lt / 6.5), 19 + Math.sin(t) * 0.5, -6);
      s.skyWhale.mesh.scale.set(-0.7, 0.7, 1);
      s.skyWhale2.draw(t + 1, { mood: "smile", bowl: 1 });
      s.skyWhale2.mesh.position.set(mix(14, 8, lt / 6.5), 21 + Math.cos(t) * 0.5, -10);
      s.skyWhale2.mesh.scale.setScalar(0.55);
      s.hearts.burst(t, 221.0, { at: [0, 16, 2], power: 16, size: 0.6, life: 1.4, grav: 1.5 });
      s.petals.update(t, { center: [0, 18, 1], box: [22, 10, 10], size: 0.17, amount: 0.8 });
      s.cloudsAt([[-20, 14, -18, 2.4], [20, 18, -22, 2.8], [-8, 26, -30, 2], [30, 6, -8, 2.2], [-30, 2, -4, 2]], t);
      fx.bloom = 0.95;
      fx.threshold = 0.95;
      fx.saturation = 1.14;
      fx.tilt = 0.45;
      c.o.word(t, 217.86, 220.2, "ありがとう！", POP(126, ["#fffde0", "#ffb43a"], "#8a3a18"), { x: 960, y: 880, anim: "pop" });
    },
  },
  /* ═══ 巨花 ═══ */
  {
    t: 222.3,
    name: "直达天际的花",
    in: { type: "zoom", dur: 0.4 },
    run: (c) => {
      const { s, t, fx } = c;
      const grow = clamp(0.05 + smooth(part(t, 222.3, 227.8)) * 0.95);
      const open = part(t, 226.2, 229.4);
      const high = sp(t, 224.5, 228);
      dawn(c, 1);
      s.sky.u.uStars.value = 0;
      if (high > 0) s.sky.set("#1c3aa8", "#7ab4ff", "#ffd8c0");
      s.show(s.planet.root, s.flower.root);
      s.planet.spin(0);
      s.planet.light(() => 0.8 + pulse(t, 5) * 0.4);
      s.planet.bloom(() => 1.5);
      s.flower.update(grow, open, t);
      const tip = s.flower.curve.getPointAt(grow);
      const k = easeInOut(part(t, 222.3, 224));
      const late = easeInOut(part(t, 226.0, 230));
      const orbit = mix(0.5, -0.15, part(t, 222.3, 230));
      const dist = mix(mix(16, 21, k), 24, late);
      const lookY = mix(mix(15.5, tip.y + 1, k), tip.y + 0.5, late);
      const d = s.cam([Math.sin(orbit) * dist, lookY + mix(mix(1.5, 1, k), 11, late), Math.cos(orbit) * dist + tip.z], [tip.x * 0.6, lookY, tip.z], mix(40, 44, late), mix(0.06, 0, late), 0.3, t);
      fx.focus = d;
      fx.aperture = 0.35;
      s.light({ sun: "#ffecc0", sunI: 2.3, dir: [-0.4, 0.9, 0.7], sky: "#d8e8ff", ground: "#8a6a70", hemiI: 1.3, fog: "#bcd0ff", fogD: 0.0015, rim: "#fff0c0", rimI: 0.5, center: [0, tip.y, 0], area: 14 });
      flowerCast(c, grow, t < 226.4 ? "hop" : "cheer");
      s.petals.update(t, { center: [0, tip.y + 2, -2], box: [30, 18, 12], size: 0.28, amount: 0.8 });
      s.confetti.burst(t, 226.46, { at: [tip.x, tip.y + 2, tip.z], power: 24, size: 0.45, life: 3.4, grav: 2.5 });
      s.rings.add(t, 226.46, [tip.x, tip.y + 0.6, tip.z], { r: 22, life: 1.4, color: "#fff0c0" });
      s.cloudsAt([[-22, 24, -16, 2.8], [20, 30, -20, 3.2], [-16, 38, -10, 2.4], [24, 42, -14, 2.6], [-26, 47, -26, 3.4], [14, 20, -12, 2]], t);
      fx.zoomBlur = sp(t, 222.6, 224) * (1 - sp(t, 227, 228)) * 0.05;
      fx.bloom = 0.65;
      fx.saturation = 1.16;
      c.o.word(t, 222.3, 224.0, "花を咲かそう", BRUSH(120, ["#ffffff", "#ffd0e0"], "#9a2a50", 14, "#fff"), { x: 1420, y: 820, anim: "rise", rot: -0.04 });
      c.o.word(t, 224.02, 226.4, "大きな花を", BRUSH(150, ["#ffffff", "#ffd0e0"], "#9a2a50", 16, "#fff"), { x: 470, y: 820, anim: "pop", rot: 0.06 });
      c.o.word(t, 226.46, 229.9, "天まで届け！", BRUSH(184, ["#fffdf0", "#ffc83a"], "#7a2a10", 19, "#fff"), { x: 960, y: 920, anim: "slam" });
    },
  },
  /* ═══ 啦啦啦 ═══ */
  {
    t: bar(129),
    name: "花上大合唱",
    in: { type: "flash", dur: 0.45, color: "#fff0f4" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      flowerWorld(c);
      const tip = s.flower.curve.getPointAt(1);
      const seg = Math.floor((t - bar(129)) / (BEAT * 8));
      const lk = ((t - bar(129)) % (BEAT * 8)) / (BEAT * 8);
      let d: number;
      if (seg === 0) {
        const a = -0.6 + lk * 1.1;
        d = s.cam([Math.sin(a) * 12, tip.y + mix(8.5, 6.2, lk), Math.cos(a) * 12 + tip.z], [0, tip.y + 2, tip.z], 40, mix(-0.08, 0.02, lk), 0.4, t);
      } else {
        d = s.cam([mix(-4.2, 4.2, easeInOut(lk)), tip.y + 5.6, tip.z + 9], [mix(-1.4, 1.4, easeInOut(lk)), tip.y + 2.1, tip.z], 36, mix(0.05, -0.05, lk), 0.4, t);
      }
      fx.focus = d;
      flowerCast(c, 1, "party");
      s.confetti.update(t, { center: [0, tip.y + 4, tip.z - 5], box: [28, 14, 12], size: 0.19, amount: 0.9, speed: 1.3 });
      s.notes.mesh.visible = true;
      s.notes.update(t, [[-4, tip.y + 2.6, tip.z], [4, tip.y + 2.6, tip.z], [0, tip.y + 3, tip.z - 3]], 3);
      fx.saturation = 1.18;
      void lt;
    },
  },
  {
    t: bar(133),
    name: "乘着神鲸",
    in: { type: "cloud", dur: 0.6, color: "#ffffff" },
    run: (c) => {
      const { s, t, lt, u, fx } = c;
      flowerWorld(c);
      const tip = s.flower.curve.getPointAt(1);
      const a = 0.9 - u * 1.5;
      const r = mix(13, 30, easeIn(u));
      const d = s.cam([Math.sin(a) * r, tip.y + mix(6.5, 17, easeInOut(u)), Math.cos(a) * r + tip.z], [0, tip.y + mix(3.2, 1, u), tip.z], 42, Math.sin(lt * 0.7) * 0.07, 0.3, t);
      fx.focus = d;
      flowerCast(c, 1, "party");
      for (const [i, w] of [s.skyWhale, s.skyWhale2].entries()) {
        const q = t * 0.75 + i * Math.PI;
        w.mesh.visible = true;
        w.draw(t + i, { mood: "smile", bowl: i });
        w.mesh.position.set(Math.cos(q) * 10, tip.y + 6 + Math.sin(q * 2) * 1.2, Math.sin(q) * 7 + tip.z);
        w.mesh.quaternion.copy(s.camera.quaternion);
        const dir = -Math.sin(q) * Math.cos(a) - Math.cos(q) * -Math.sin(a) * 0.5;
        w.mesh.scale.set(dir > 0 ? -1.15 : 1.15, 1.15, 1);
      }
      s.moon.visible = true;
      s.moon.position.set(-9.5, tip.y + 9, tip.z - 6);
      s.moon.scale.setScalar(1.3);
      s.act("grok", { x: -9.2, y: tip.y + 7.3 + bob(t) * 3, z: tip.z - 5, h: 3.9, wind: 1.35, windDir: -0.5, shadow: 0, rim: 0.6 }, t);
      s.confetti.update(t, { center: [0, tip.y + 4, tip.z - 3], box: [30, 16, 14], size: 0.22, amount: 1 });
      s.hearts.burst(t, bar(135), { at: [0, tip.y + 3, tip.z], power: 20, size: 0.5, life: 2.6, grav: 2 });
      fx.saturation = 1.18;
    },
  },
  /* ═══ 尾声 ═══ */
  {
    t: bar(137),
    name: "开花的小地球",
    in: { type: "flash", dur: 0.8, color: "#fff6e8" },
    run: (c) => {
      const { s, t, lt, fx } = c;
      const k = easeInOut(part(lt, 0, 6.5));
      s.sky.set("#060a28", "#1a2260", "#4a3a78");
      s.sky.u.uStars.value = 1.2;
      s.sky.u.uAurora.value = 0.7;
      s.show(s.planet.root, s.flower.root, s.moon, s.sunb, s.finaleWorks.points);
      s.finaleWorks.u.uTime.value = t;
      s.planet.spin(0);
      s.planet.light(() => 1 + pulse(t, 4) * 0.3);
      s.planet.bloom(() => 2);
      s.flower.update(1, 1, t);
      const d = s.cam([mix(10, 0, k), mix(62, 34, k), mix(40, 142, k)], [0, mix(45, 18, k), -2], 36, mix(0.12, 0, k), 0.15, t);
      fx.focus = d;
      fx.aperture = 0.1;
      fx.tilt = 0.15;
      s.light({ sun: "#ffd8b8", sunI: 2.1, dir: [-0.6, 0.6, 0.8], sky: "#a8b0ff", ground: "#3a2458", hemiI: 1.15, fog: "#1a2260", fogD: 0, rim: "#ffc0a0", rimI: 0.8, area: 30, center: [0, 24, 0] });
      flowerCast(c, 1, "wave");
      s.moon.position.set(-42, 42, -20);
      s.moon.scale.setScalar(3);
      s.moon.rotation.z = 0;
      s.act("grok", { x: -41.4, y: 37.6, z: -18, h: 8, wind: 1.0, windDir: 0.4, shadow: 0 }, t);
      s.sunb.position.set(44, 34, -34);
      s.sunb.scale.setScalar(3.2);
      (s.sunb.userData.rays as THREE.Group).rotation.z = t * 0.3;
      stars(c, "#ffe0b0", 0.6, 0.4, [80, 60, 40], [0, 24, 10]);
      fx.fade = sp(t, 250.2, 251.85);
      fx.bloom = 1.1;
      fx.letterbox = sp(t, 244.6, 246);
      c.o.word(t, 245.0, 247.7, "やっぱり、地球を愛してる。", BRUSH(84, ["#ffffff", "#ffe6b0"], "#1c1040"), { x: 960, y: 190, anim: "brush" });
      c.o.word(t, 245.6, 247.7, "果然我还是爱着地球的", CN(34), { x: 960, y: 88, anim: "fade" });
      c.o.word(t, 247.8, 252.5, "神のまにまに", BRUSH(150, ["#fffdf6", "#ffe0a8"], "#2a1238", 13, "rgba(255,120,90,0.85)"), { x: 470, y: 640, anim: "brush", drift: 0.03 });
      c.o.word(t, 248.4, 252.5, "神的随波逐流", CN(46), { x: 470, y: 505, anim: "rise" });
      c.o.word(t, 248.9, 252.5, "まだまだ、先は長いさ。", CN(30, "#ffd9b8"), { x: 470, y: 430, anim: "fade" });
      c.o.word(t, 249.3, 252.5, "完", BRUSH(90, "#ffffff", "#b3261e", 16), { x: 1640, y: 240, anim: "slam" });
    },
  },
];

/* ---------- 复用场景 ---------- */
function duskPlanet(c: Ctx, angry = false) {
  const { s, t } = c;
  if (angry) s.sky.set("#2a1250", "#c8406a", "#ff9a5a");
  else s.sky.set("#5a4aa8", "#ff9a80", "#ffd8a0");
  s.sky.u.uSunSize.value = 1.0;
  s.sky.u.uSunCol.value.set("#ffb46a");
  s.sky.u.uSunDir.value.set(-0.55, 0.02, -1).normalize();
  s.sky.u.uStars.value = 0.3;
  s.show(s.planet.root);
  s.planet.spin(0);
  s.planet.light(() => 0.75 + pulse(t, 5) * 0.2);
  s.planet.bloom(null);
  s.light({ sun: "#ffb080", sunI: 2, dir: [-0.6, 0.55, 0.6], sky: "#e0a8d0", ground: "#6a3a4a", hemiI: 1.15, fog: "#e08a88", fogD: 0.006, rim: "#ffc080", rimI: 0.55, center: [0, 14, 0], area: 9 });
  s.cloudsAt([[-19, 16, -22, 2.4], [17, 20, -26, 3], [-4, 24, -34, 2], [27, 9, -10, 1.8]], t);
}
function imps(c: Ctx, amount: number, poke: number, scared = 0) {
  const { s, t } = c;
  if (t >= 130.36) return;
  s.spirits.group.visible = true;
  s.spirits.eyeColor("#ffe24a");
  const th = [0.19, -0.17, 0.3, -0.29, 0.4, -0.4];
  s.spirits.update(t, (i) => {
    if (i >= 6) return null;
    const k = backOut(appear(t, 120.6 + i * BEAT, 0.3));
    const lunge = i < 2 ? poke * 0.06 * Math.sign(-th[i]) : 0;
    const away = scared * 0.14 * Math.sign(th[i]);
    const q = s.planet.at(th[i] * (i < 2 ? 0.85 : 1) + lunge + away + 0.02, (i % 3) * 0.05 - 0.02, 0);
    return {
      x: q.p.x + (scared > 0 ? Math.sin(t * 50 + i) * 0.05 * scared : 0),
      y: q.p.y,
      z: q.p.z,
      up: q.n,
      s: k * amount * (1.2 + (i % 2) * 0.35),
      color: i % 2 ? "#6a5ae0" : "#e0485a",
      angry: true,
      hop: 0.35 * (1 - scared),
      ry: th[i] > 0 ? -0.5 : 0.5,
    };
  });
}
function stage(c: Ctx, lt: number) {
  const { s, t, fx } = c;
  s.sky.set("#07061c", "#2a1458", "#6a1a60");
  s.sky.u.uStars.value = 0.9;
  s.sky.u.uAurora.value = 0.5;
  s.drumBig.visible = true;
  s.drumBig.position.set(0, 0, 0);
  s.drumBig.rotation.set(-Math.PI / 2, 0, lt * 0.2);
  s.drumBig.scale.setScalar(1 + pulse(t, 9) * 0.035);
  s.spots.visible = true;
  s.spotList.forEach((m, i) => {
    const a = (i / 4) * TAU + t * 0.8;
    m.position.set(Math.cos(a) * 4.5, 10.5, Math.sin(a) * 3 - 1.5);
    m.rotation.set(-Math.sin(a) * 0.3 + Math.sin(t * 3 + i) * 0.1, 0, Math.cos(a) * 0.42);
    (m.material as THREE.ShaderMaterial).uniforms.uA.value = 0.26 + pulse(t, 5) * 0.2;
  });
  const bi = Math.floor((t - bar(94)) / (BEAT * 4));
  const col = ["#ff5fa0", "#5ad1ff", "#ffd257", "#a37bff"][((bi % 4) + 4) % 4];
  s.light({ sun: "#ffe8f0", sunI: 1.4, dir: [-0.3, 0.9, 0.8], sky: col, ground: "#200a30", hemiI: 1.1, fog: "#1a0a38", fogD: 0.012, rim: col, rimI: 0.85 });
  s.lampA.color.set(col);
  s.lampA.intensity = 16 + pulse(t, 5) * 30;
  s.lampA.position.set(0, 2.5, 3);
  for (let i = 0; i < 16; i++) s.rings.add(t, bar(94) + i * BEAT * 2, [0, 0.86, 0], { r: 7, life: 0.8, color: col });
  s.notes.mesh.visible = true;
  s.notes.update(t, [[-2.6, 1.4, 0], [2.6, 1.4, 0]], 3);
  s.confetti.update(t, { center: [0, 4, 0], box: [14, 9, 9], size: 0.11, amount: 0.6, speed: 1.4 });
  fx.bloom = 0.85;
  fx.saturation = 1.16;
  fx.aberration = 0.15 + barPulse(t, 9) * 0.6;
}
function dawn(c: Ctx, k: number) {
  const { s } = c;
  s.sky.set("#4a6cc8", "#ffac94", "#ffe4a8");
  s.sky.u.uSunSize.value = 1.0;
  s.sky.u.uSunCol.value.set("#ffd488");
  s.sky.u.uSunDir.value.set(-0.6, 0.04 + k * 0.14, -1).normalize();
  s.sky.u.uRays.value = 0.3;
  s.sky.u.uStars.value = 0.4 * (1 - k);
  s.light({ sun: "#ffe4b8", sunI: 2.1, dir: [-0.5, 0.7, 0.75], sky: "#e8e0ff", ground: "#8a6a60", hemiI: 1.2, fog: "#ffc4ac", fogD: 0.005, rim: "#ffdc98", rimI: 0.55, center: [0, 14 * (k > 0.6 ? 1 : 0), 0], area: 11 });
}
function flowerWorld(c: Ctx) {
  const { s, t, fx } = c;
  s.sky.set("#2448b0", "#8abcff", "#ffd4c8");
  s.sky.u.uSunSize.value = 0.8;
  s.sky.u.uSunCol.value.set("#ffc890");
  s.sky.u.uSunDir.value.set(-0.7, -0.05, -1).normalize();
  s.sky.u.uRays.value = 0.2;
  s.show(s.planet.root, s.flower.root, s.finaleWorks.points);
  s.finaleWorks.u.uTime.value = t;
  s.planet.spin(0);
  s.planet.light(() => 1 + pulse(t, 5) * 0.3);
  s.planet.bloom(() => 1.8);
  s.flower.update(1, 1, t);
  const tip = s.flower.curve.getPointAt(1);
  s.light({ sun: "#fff0c8", sunI: 2.1, dir: [-0.4, 0.9, 0.7], sky: "#e0e8ff", ground: "#c07a80", hemiI: 1.25, fog: "#bcd0ff", fogD: 0.0015, rim: "#fff0c0", rimI: 0.55, center: [0, tip.y, tip.z], area: 12 });
  s.cloudsAt([[-24, 34, -18, 3], [22, 40, -22, 3.4], [-18, 50, -26, 2.8], [26, 52, -20, 2.6], [-28, 44, 4, 2], [30, 34, 2, 2.4], [8, 30, -26, 3], [-6, 28, -18, 2]], t);
  fx.aperture = 0.45;
  fx.bloom = 0.6;
  fx.threshold = 0.95;
}
/** 花盘上的演员们 */
function flowerCast(c: Ctx, grow: number, mode: "hop" | "cheer" | "party" | "wave") {
  const { s, t } = c;
  const tip = s.flower.curve.getPointAt(clamp(grow));
  const k = smooth(clamp((grow - 0.75) * 4));
  const vis = sp(grow, 0.02, 0.1);
  const spread = mix(0.35, 1, k);
  const cast: [string, number, number][] = [
    ["claude", 0, 1.3],
    ["whale", -1.85, 0.9],
    ["gemini", 1.85, 0.9],
    ["gpt", 3.0, -0.6],
    ["bigfish", -3.0, -0.6],
  ];
  cast.forEach(([n, bx, bz], i) => {
    const edge = Math.hypot(bx, bz) > 2.5;
    const y = tip.y + mix(0.3, edge ? 0.75 : 1.2, k);
    let pose: Parameters<typeof s.act>[1];
    if (mode === "hop") pose = hop(t, i * 0.2, 0.3);
    else if (mode === "cheer") pose = hop(t, i % 2 ? 0.5 : 0, 0.7);
    else if (mode === "wave") pose = n === "whale" || n === "bigfish" ? { a: "wave", f: Math.floor(t * 9) } : n === "gpt" ? { a: "nod", f: Math.floor(t * 9) } : hop(t, i * 0.2, 0.4);
    else {
      const phase = Math.floor(beatPos(t) / 4 + i) % 3;
      if (phase === 0) pose = hop(t, i * 0.5, 0.6);
      else if (n === "claude") pose = { a: "curtsy", f: 1 + (Math.floor(beatPos(t) * 2) % 3), lift: Math.abs(Math.sin(beatPos(t) * Math.PI)) * 0.2 };
      else if (n === "gemini") pose = sway(t);
      else if (n === "gpt") pose = { a: "nod", f: Math.floor(t * 8), lift: Math.abs(Math.sin(beatPos(t) * Math.PI)) * 0.3 };
      else pose = phase === 1 ? sway(t, i) : { a: "wave", f: Math.floor(t * 10) };
    }
    s.act(n, { x: tip.x + bx * spread, y, z: tip.z + bz * spread, ...pose, wind: mode === "cheer" ? 1.65 : mode === "party" ? 1.4 : 1.05, h: (n === "claude" ? 3.0 : 2.6) * mix(0.55, 1, k), alpha: vis, rim: 0.55, rimColor: "#ffe8a0", outline: 5, outlineA: 0.8 }, t);
  });
  void V3;
}
void VBRUSH;
