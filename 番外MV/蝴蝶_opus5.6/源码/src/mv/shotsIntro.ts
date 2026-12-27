// 开场：① 无音乐冷开场——本鲸从屏幕里砸你的屏幕 ② 屏幕碎裂、坠落 ③ 全片高能快闪 ④ 冲破云海 + 片名
import * as THREE from "three";
import { B, C, Env, Look, Motes, PRE, V, clamp, easeIO, easeIn, easeOut, hash, hr, lerp, ss, BEAT } from "./core";
import { Char, Fly, ORANGE, Swarm } from "./chars";
import * as P from "./props";
import type { Ctx, Shot } from "./film";
import { applyLook, dust, look, memo, mix3, sn, sunUV } from "./util";
import { BREAK, KNOCKS, knockPulse } from "./openingOverlay";
import { shotsA } from "./shotsA";
import { ruin, ruinPose, shotsB } from "./shotsB";

const lin = (a: number, b: number, t: number) => clamp((t - a) / (b - a));

const DOOM: Look = { sun: [0.25, 0.7, 0.6], lit: 0xccd4f8, shade: 0x46539c, rim: 0xffc89a, rimK: 0.9, fog: 0x4a5cae, near: 14, far: 60, top: 0x151f5c, mid: 0x3a4fa8, low: 0x9c5c8e, cloud: 0x8c9cd8, cloudDark: 0x2c3a80, cover: 0.72, sunSize: 0, sunCol: 0xffc8b0, stars: 0, ink: 0x10163e };
const FALL: Look = { sun: [0.15, 0.32, -1], lit: 0xfff2e4, shade: 0x8a9ae0, rim: 0xffe2b0, rimK: 0.9, fog: 0xc4dcf6, near: 16, far: 70, top: 0x2b62c8, mid: 0x7db4ee, low: 0xffdcb8, cloud: 0xfffaf2, cloudDark: 0xa2b8ea, cover: 0.4, sunSize: 0, sunCol: 0xffe6b8, stars: 0, ink: 0x24306e };
const GOLD: Look = { ...FALL, sun: [0, 0.16, -1], lit: 0xffeed8, shade: 0x8c8ad8, fog: 0xffd9bc, top: 0x3568cc, mid: 0x9cbcf0, low: 0xffd09a, cloud: 0xfff4e2, cloudDark: 0xb6a6e0, sunSize: 0.06 };

/* ================= 高空 ================= */
const SEA = 40;
const sky = memo(() => {
  const env = new Env(FALL);
  // 坠落通道：中间留空，云从身边掠过
  env.add(P.clouds(env, 110, (i) => [V((i % 2 ? 1 : -1) * hr(i, 4.5, 17), hr(i + 7, -66, 8), hr(i + 3, -24, 1)), hr(i, 0.7, 2.2)], 6, [0xffffff, 0xb4c8f4]));
  // 云海：角色从中间的缺口冲出来
  env.add(P.clouds(env, 150, (i) => { let x = hr(i, -36, 36); const z = hr(i + 3, -70, 6); if (z > -7 && Math.abs(x) < 6) x += x < 0 ? -6 : 6; return [V(x, SEA + hr(i + 7, -2.4, -0.4), z), hr(i, 1.6, 3.6)]; }, 9, [0xfff6ea, 0xc0b0e6]));
  const man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(man.root, qing.root);
  const fly = new Fly(env, ORANGE, true, false, 0.7); env.add(fly.root);
  const N = 110, g = new B().add(new THREE.CircleGeometry(0.3, 3), 0xffffff).build();
  const glass = new THREE.InstancedMesh(g, env.mat({ glow: 0.75, side: THREE.DoubleSide, spec: 0.5 }), N);
  for (let i = 0; i < N; i++) glass.setColorAt(i, C([0xdff0ff, 0xffe2c4, 0xc8dcff, 0xffffff, 0xf6d0e4][i % 5]));
  glass.frustumCulled = false; env.add(glass);
  const st = new Motes(240, "star"), mo = new Motes(180); env.add(st.pts, mo.pts);
  const sw = new Swarm(env, 200, ORANGE, 0.7, [0xffffff, 0xffe8b8, 0xb8ecff]); env.add(sw.g);
  return { env, man, qing, fly, glass, N, st, mo, sw };
});
/** 以身体中心定位，翻滚时不会甩出画面 */
const body = (c: Char, x: number, y: number, z: number, rot: number, s = 1) => {
  c.at(x + Math.sin(rot) * 0.9 * s, y - Math.cos(rot) * 0.9 * s, z, 0); c.spin = rot; c.root.scale.setScalar(s); c.shadow.visible = false;
};
const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e4 = new THREE.Euler();

/* ================= 全片高能快闪：借用正片镜头，不剧透结局 ================= */
const all = [...shotsA, ...shotsB];
const clip = (name: string, from: number, beat: number): Shot => {
  const i = all.findIndex((s) => s.id === name), s = all[i], end = all[i + 1].a;
  return {
    id: `快闪·${name}`, a: sn(4.75) + beat * BEAT, scene: s.scene,
    draw: (c: Ctx) => { const t = from + c.lt; s.draw({ ...c, t, lt: t - s.a, u: (t - s.a) / (end - s.a), dur: end - s.a }); c.p.bar = 0; c.p.flash = Math.max(c.p.flash * 0.5, 0.5 * Math.exp(-c.lt * 16)); },
  };
};

export const INTRO_SHOTS: Shot[] = [
  { id: "砸你的屏幕", a: -PRE, scene: () => ruin().env.scene, draw: ({ t, cam, p }) => {
    const s = ruin(), e = t + PRE, hit = knockPulse(t), away = ss(-3.45, -2.75, t) * (1 - ss(-2.4, -2.0, t));
    const fl = [-3.5, -1.22].reduce((a, h) => a + (t > h ? Math.exp(-(t - h) * 6) : 0), 0);
    applyLook(s.env, DOOM, t + 20, 0.05); s.env.u.uLit.value.lerp(C(0xffffff), fl * 0.7);
    ruinPose(s, t + 20, e * 0.9 + 6.5 * ss(-3.6, -1.4, t), 0);
    s.bolt.visible = fl > 0.1; s.bolt.position.set(t < -2 ? -8 : 7, 0, -30);
    s.sw.g.visible = false; s.qing.root.visible = false; s.man.root.visible = true; s.man.root.scale.setScalar(1);
    // 0 帧起手就贴在屏幕前；中段回头看见世界塌下来；再扑回来连砸三下
    const n = KNOCKS.filter((h) => t >= h).length, z = 1.75 - away * 1.1;
    if (away > 0.35) s.man.stand(t).dir("back");
    else if (t > -2.5) s.man.stand(t).dir("front").pose("shock", t);
    else s.man.stand(t).dir("front").pose(n % 2 ? "wave" : "wave2", t);
    s.man.at(0, 0.08 + hit * 0.03, z + hit * 0.16, 0); s.man.root.rotation.z = hit * (n % 2 ? 0.05 : -0.05);
    const c = C(0xffb890); for (let i = 0; i < 300; i++) { const q = (e * 0.4 + hash(i)) % 1; s.mo.set(i, hr(i, -9, 9), -4 + q * 10, hr(i + 4, -9, 1.2), 0.08, c, 0.6 * Math.sin(q * 3.14)); } s.mo.flush();
    s.rain.update(t + 20, V(0, 3, 3), 0.5);
    const d = lerp(1.62, 4.4, away) - 0.12 * ss(-1.9, BREAK, t) - 0.06 * hit;
    look(cam, [0.12 * Math.sin(e * 1.3), lerp(1.12, 1.75, away), 1.75 + d], [lerp(0.3, 0, away), lerp(1.16, 1.0, away), 0], lerp(42, 50, away), 0.02 * Math.sin(e * 2) + hit * 0.02 * (n % 2 ? 1 : -1), e, 0.012 + 0.09 * hit);
    p.bloom = 0.5; p.vig = 0.5; p.drops = 0.3; p.ca = 0.0015 + 0.008 * hit; p.flash = fl * 0.3; p.sat = 1.08;
  } },
  { id: "坠落", a: BREAK, tr: ["shatter", 1.05], scene: () => sky().env.scene, draw: ({ t, lt, cam, p }) => {
    // 屏幕碎掉的一瞬间全世界静音、慢动作；0.85s 第一声钢琴响起才开始真正下坠
    const s = sky(), f = Math.max(0, t - 0.85), y = -0.35 * lt - 4.2 * Math.pow(f, 1.55), catchK = ss(3.2, 3.5, t);
    applyLook(s.env, FALL, t + 20, 0.02); s.sw.g.visible = false; s.glass.visible = true;
    const rot = lerp(2.75, 0.28, easeIO(lin(-0.4, 3.2, t))) * (1 - catchK) + Math.sin(t * 2) * 0.05;
    s.man.stand(t).dir("front").flipTo(1).pose(t < 0.9 ? "shock" : t < 2.2 ? "blink" : t < 3.3 ? "wave" : "offer", t);
    body(s.man, lerp(0, -0.62, catchK), y, 0, rot);
    s.qing.root.visible = t > 3.3; s.qing.stand(t).dir("front").flipTo(-1).pose("offer", t); s.qing.wings.visible = true; s.qing.wings.scale.setScalar(1); s.qing.fx(t, 1.3);
    if (t > 4.0) { s.man.emote("sparkle"); s.qing.emote("heart"); }
    const g = Math.max(0.01, easeOut(lin(3.3, 3.6, t))); body(s.qing, 0.68, y + 0.12, 0, 0.06, g);
    s.fly.root.visible = t > 0.8 && t < 3.42; const k = easeIO(lin(0.8, 3.3, t)), a = t * 2.6;
    s.fly.set(V(lerp(2.4, 0.62, k) + Math.sin(a) * 0.7 * (1 - k), y + lerp(2.8, 0.35, k), 0.5 + Math.cos(a) * 0.9 * (1 - k)), 0.42, t, { yaw: Math.sin(a) * 0.6, pitch: -0.7 });
    for (let i = 0; i < s.N; i++) {
      const r = hr(i, 1.3, 6.5), th = i * 2.4, sp = hr(i + 2, 0.5, 1.4), yy = ((hash(i + 5) * 9 + lt * 0.12 * sp + f * 1.5 * sp) % 9) - 4.5;
      e4.set(t * hr(i, -1, 1) + i, t * hr(i + 3, -1.3, 1.3) + i * 2, i); q4.setFromEuler(e4); const z = hr(i + 9, 0.35, 1.25);
      s.glass.setMatrixAt(i, m4.compose(V(Math.sin(th) * r, y + yy, Math.cos(th) * r * 0.75 - 1.2), q4, V(z, z * 1.4, z)));
    }
    s.glass.instanceMatrix.needsUpdate = true;
    const cs = [C(0xffd070), C(0xffffff), C(0xff9a50)]; for (let i = 0; i < 240; i++) { const q = clamp((t - 3.3 - hash(i) * 0.12) / 1.2), b = i * 2.4, r = easeOut(q) * hr(i, 0.5, 3.4); s.st.set(i, 0.65 + Math.cos(b) * r, y + 0.2 + Math.sin(b) * r, 0.2 + hr(i + 5, -1, 1) * q, 0.24 * Math.sin(q * Math.PI), cs[i % 3]); } s.st.flush();
    dust(s.mo, t, V(0, y, 0), [9, 6, 5], 0.06, [0xffffff, 0xffe8c0], 0.7, f > 0 ? 3 : 0.2);
    const o = easeIO(lin(0.7, 3.0, t)), push = easeOut(lin(3.25, 4.4, t));
    look(cam, [lerp(lerp(0.2, 1.1, o), 0.05, push), y + lerp(lerp(0.1, 1.0, o), 0.15, push), lerp(lerp(2.7, 3.9, o), 3.3, push)], [0, y + 0.05, 0], 44, lerp(-0.22, 0.12, o) * (1 - push), t, f > 0 ? 0.035 : 0.004);
    p.bloom = 0.5; p.sat = lerp(0.75, 1.1, ss(0.7, 1.6, t)); p.vig = 0.36; p.flash = 0.35 * Math.exp(-Math.abs(t - 3.35) * 9);
  } },
  clip("纸船破浪", 133.0, 0),
  clip("两个巨人", 142.3, 2),
  clip("银河过山车", 150.0, 3),
  clip("全世界崩塌", 168.6, 4),
  clip("自己的魔法", 162.6, 5),
  clip("你有多少灿烂", 127.9, 6),
  { id: "冲破云海", a: sn(4.75) + 7 * BEAT, scene: () => sky().env.scene, draw: ({ t, lt, cam, p }) => {
    const s = sky(); applyLook(s.env, GOLD, t + 20, 0.012); s.glass.visible = false; s.fly.root.visible = false; s.sw.g.visible = true;
    const up = easeOut(lin(-0.15, 1.5, lt)), y = lerp(SEA - 1.2, SEA + 2.6, up) + Math.sin(t * 1.7) * 0.1;
    for (const [c, x, r] of [[s.man, -0.95, 0.12], [s.qing, 0.95, -0.12]] as const) {
      c.root.visible = true; c.stand(t).dir("front").flipTo(1); if (lt < 1.7) c.pose("jump", t); else c.act("wave", t + x);
      c.wings.visible = true; c.wings.scale.setScalar(1); c.fx(t, 1.4); body(c, x, y + Math.sin(t * 2 + x) * 0.08, 0, r * (1 - 0.6 * up) + Math.sin(t * 1.5 + x) * 0.04);
    }
    for (let i = 0; i < s.sw.n; i++) { const b = i * 2.4, q = easeOut(lin(-0.1, 2.2, lt - hash(i) * 0.3)), r = q * hr(i, 2.4, 15) + lt * 0.25; s.sw.set(i, V(Math.cos(b) * r, y - 0.4 + Math.sin(b) * r * 0.5 + Math.sin(t * 2 + i) * 0.2, -1.5 - hr(i + 4, 0, 9)), 0.3 * Math.min(1, q * 3) * hr(i + 1, 0.6, 1.3), b, t); } s.sw.flush();
    const cs = [C(0xffffff), C(0xffe2a0)]; for (let i = 0; i < 240; i++) { const q = clamp((lt - hash(i) * 0.25) / 1.6), b = i * 2.4, r = easeOut(q) * hr(i, 1, 5); s.st.set(i, Math.cos(b) * r, SEA - 0.4 + easeOut(q) * hr(i + 6, 0.4, 3.4) - q * q * 1.8, Math.sin(b) * r * 0.6, 0.26 * Math.sin(q * Math.PI), cs[i % 2]); } s.st.flush();
    dust(s.mo, t, V(0, y, 0), [12, 7, 6], 0.07, [0xfff0c8, 0xffffff], 0.8, 0.3);
    const k = easeOut(lin(0, 3.6, lt));
    look(cam, mix3([0.9, SEA + 0.6, 4.2], [-0.3, SEA + 2.9, 5.9], k), mix3([0, SEA + 1.8, 0], [0, SEA + 3.8, 0], k), 46, lerp(0.07, 0, k), t, 0.03 * Math.exp(-lt * 1.5) + 0.01);
    p.bloom = 0.5; p.god = 0.2; p.sun = sunUV(cam, s.env); p.warm = 0.1; p.sat = 1.1; p.vig = 0.34; p.flash = 0.7 * Math.exp(-lt * 7); void easeIn;
  } },
];
