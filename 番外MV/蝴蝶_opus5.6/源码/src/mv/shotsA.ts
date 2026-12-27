// 第一幕：入园 → 褪色 → 雨里奔跑 → 间奏（主角：本鲸 × 陪伴者：本鲸扮小克）
import * as THREE from "three";
import { B, C, Env, Look, M, Motes, Rain, V, back, clamp, easeIO, easeIn, easeOut, hash, hr, lerp, pulse, sign, ss, canvasTex, TAU } from "./core";
import { CYAN, Char, Fly, ORANGE, PINK, Swarm } from "./chars";
import * as P from "./props";
import type { Shot } from "./film";
import { applyLook, beatPh, circle, dust, fireworks, look, memo, mix3, petals, sn, sunUV } from "./util";

export const DAY: Look = { sun: [0.45, 0.62, 0.5], lit: 0xfffaf0, shade: 0x93a4dc, rim: 0xfff4d0, rimK: 0.5, fog: 0xbfeaf2, near: 18, far: 85, top: 0x2f9fd8, mid: 0x74d4e4, low: 0xe9fbe8, cloud: 0xfffdf6, cloudDark: 0x9fc6ec, cover: 0.52, sunSize: 0.0, sunCol: 0xfff3c0, stars: 0, ink: 0x2a2450 };
export const NIGHT: Look = { sun: [-0.4, 0.6, 0.55], lit: 0xb9c4ff, shade: 0x4a4f9e, rim: 0xffc890, rimK: 0.75, fog: 0x3b3f8c, near: 12, far: 70, top: 0x141a4e, mid: 0x3a3f94, low: 0xd07fae, cloud: 0x7f78c8, cloudDark: 0x3c3f8a, cover: 0.42, sunSize: 0, sunCol: 0xffc8a0, stars: 1, ink: 0x10123c };
export const GREY: Look = { sun: [0.2, 0.8, 0.4], lit: 0xf0f1f4, shade: 0x8f94ac, rim: 0xffffff, rimK: 0.3, fog: 0xc3c8d2, near: 9, far: 48, top: 0x8a93a6, mid: 0xb3bac6, low: 0xe2e4e6, cloud: 0xdfe2e6, cloudDark: 0x9aa1b0, cover: 0.62, sunSize: 0, sunCol: 0xffffff, stars: 0, ink: 0x23242f };
export const DUSK: Look = { sun: [0.1, 0.16, -1], lit: 0xffd9c0, shade: 0x7a74c0, rim: 0xffd08a, rimK: 1, fog: 0xe9a7b8, near: 14, far: 80, top: 0x3f5fc0, mid: 0xb58fd6, low: 0xffc08a, cloud: 0xffd9c0, cloudDark: 0x9a82cc, cover: 0.5, sunSize: 0.05, sunCol: 0xffdf9a, stars: 0.15, ink: 0x2c2150 };
export const RAINY: Look = { sun: [-0.3, 0.75, 0.55], lit: 0xdfeaff, shade: 0x6a7cc4, rim: 0xd8f4ff, rimK: 0.9, fog: 0x86a8dc, near: 9, far: 46, top: 0x3a5cae, mid: 0x6f95d6, low: 0xc4d8f2, cloud: 0xb8c8ec, cloudDark: 0x5f7ec2, cover: 0.68, sunSize: 0, sunCol: 0xe0f0ff, stars: 0, ink: 0x1c2458 };
const EAVE_GREY: Look = { sun: [-0.3, 0.75, 0.55], lit: 0xe2e5ec, shade: 0x767c90, rim: 0xf0f3f8, rimK: 0.55, fog: 0x9aa2b4, near: 6, far: 30, top: 0x535b6e, mid: 0x798296, low: 0xb8beca, cloud: 0xc8cdd8, cloudDark: 0x7a8296, cover: 0.7, sunSize: 0, sunCol: 0xe8ecf4, stars: 0, ink: 0x222638 };

const lin = (a: number, b: number, t: number) => clamp((t - a) / (b - a));

/* ================= 立体书 ================= */
export const book = memo(() => {
  const env = new Env({ sun: [-0.5, 0.7, 0.45], lit: 0xffe2b0, shade: 0x5d4f94, rim: 0xffc070, rimK: 0.8, fog: 0x1c1a48, near: 7, far: 26, top: 0x0e1036, mid: 0x1c1d52, low: 0x3a2f72, cover: 0, stars: 0.7, ink: 0x1a1236 });
  const desk = canvasTex(1024, 1024, (g) => {
    g.fillStyle = "#8a5a48"; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 9; i++) {
      g.fillStyle = `rgba(60,25,40,${0.1 + 0.1 * hash(i)})`; g.fillRect(0, i * 114, 1024, 6);
      for (let k = 0; k < 14; k++) { g.strokeStyle = "rgba(70,30,40,.18)"; g.lineWidth = 2; g.beginPath(); const y = i * 114 + hash(i * 9 + k) * 110; g.moveTo(0, y); g.bezierCurveTo(300, y + 14 * hash(k), 700, y - 14 * hash(k + 5), 1024, y); g.stroke(); }
    }
  });
  const d = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(22, 22).rotateX(-Math.PI / 2), 0xffffff).build(), env.mat({ map: desk }));
  d.position.y = -0.32; env.add(d);
  const pg = (s: number) => {
    const g = new THREE.BoxGeometry(2.6, 0.12, 3.6, 14, 1, 1).translate(1.3, 0, 0);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, p.getY(i) + 0.1 * Math.sin((x / 2.6) * Math.PI) - 0.02 * x); }
    g.computeVertexNormals();
    if (s < 0) { g.scale(-1, 1, 1); g.index!.array.reverse(); g.computeVertexNormals(); }
    return g;
  };
  const base = env.mesh(new B().box(2.75, 0.08, 3.85, 0x26488c, M([1.4, -0.2, 0])).add(pg(1), 0xfff3da, M([0.02, -0.06, 0])).build(), 0.012);
  const spine = env.mesh(new B().cyl(0.095, 0.095, 3.86, 0x1e3875, M([0, -0.17, 0], 1, [Math.PI / 2, 0, 0]), 12, 0x355db2).cyl(0.105, 0.105, 0.16, 0xffd270, M([0, -0.17, 1.5], 1, [Math.PI / 2, 0, 0]), 12).cyl(0.105, 0.105, 0.16, 0xffd270, M([0, -0.17, -1.5], 1, [Math.PI / 2, 0, 0]), 12).build(), 0.01);
  const cover = new THREE.Group();
  const cg = env.mesh(new B().box(2.75, 0.08, 3.85, 0x26488c, M([-1.4, -0.2, 0])).add(pg(-1), 0xfff3da, M([-0.02, -0.06, 0])).build(), 0.012, { side: THREE.DoubleSide });
  const title = sign(env, 2.3, 3.2, (g, W, H) => {
    g.strokeStyle = "#ffd98a"; g.lineWidth = 16; g.strokeRect(50, 50, W - 100, H - 100);
    g.strokeStyle = "rgba(130,205,255,.55)"; g.lineWidth = 6; g.strokeRect(74, 74, W - 148, H - 148);
    g.fillStyle = "#ffe6a8"; g.font = "300px MVLong"; g.textAlign = "center";
    g.fillText("蝴", W / 2 - 40, H * 0.42);
    g.fillText("蝶", W / 2 + 60, H * 0.66);
    g.font = "56px MVKuai"; g.fillStyle = "#bfe6ff"; g.fillText("人生游乐园", W / 2, H * 0.84);
  }, { glow: 0.32 });
  title.rotation.x = Math.PI / 2; title.rotation.z = Math.PI; title.position.set(-1.4, -0.246, 0);
  cover.add(cg, title); env.add(base, spine, cover);
  // 翻开书页时的柔金色光柱（上下边缘平滑羽化进星空，无硬边截断）
  const bookGlow = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 1.45, 2.9, 28, 1, true),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uAlpha: { value: 0.16 }, uCol: { value: C(0xffe4a0) } },
      vertexShader: "varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "varying vec2 vU;uniform float uAlpha;uniform vec3 uCol;void main(){float f=smoothstep(0.,.18,vU.y)*pow(1.-vU.y,1.8);gl_FragColor=vec4(uCol,uAlpha*f);}",
    }),
  );
  bookGlow.position.set(0, 1.38, 0); bookGlow.visible = false; env.add(bookGlow);

  const pops: { o: THREE.Object3D; d: number }[] = [];
  const pop = (o: THREE.Object3D, x: number, z: number, s: number, d: number) => { const h = new THREE.Group(); h.position.set(x, 0.07, z); o.scale.setScalar(s); h.add(o); env.add(h); pops.push({ o: h, d }); return h; };
  const fw = new P.Ferris(env, 5, 1); pop(fw.root, -1.25, -0.95, 0.19, 0.0);
  const ca = new P.Carousel(env); pop(ca.root, 1.35, 0.1, 0.2, 0.28);
  pop(P.tent(env), 2.05, -1.1, 0.33, 0.56); pop(P.tent(env, 0x6fb8e0), 0.35, -1.25, 0.28, 0.44);
  const gt = P.gate(env); pop(gt.g, 0, 1.25, 0.13, 0.72);
  const cv = new THREE.CatmullRomCurve3([V(-6, 1, 0), V(-4, 5, -1), V(-1, 1.6, -2), V(2, 6, -1.4), V(5, 2, 0), V(3, 3.6, 2), V(-2, 1.3, 2)], true);
  const tr = P.track(env, cv, 90, 0xffb03a); pop(tr, 0.1, -0.75, 0.23, 0.88);
  const tg = P.treeGeo(); [[-2.2, 0.4], [-2, 1.1], [-0.9, 0.7], [2.2, 1.1], [2.3, 0.55], [-2.3, -0.2]].forEach(([x, z], i) => pop(env.mesh(tg, 0.02), x, z, 0.27, 0.96 + i * 0.07));
  const cl = P.cloudGeo(3); [[-1.9, 1.8, -1.3], [0.45, 2.1, -1.55], [2.25, 1.5, -0.6]].forEach(([x, y, z], i) => { const m = env.mesh(cl, 0.02); m.position.y = y / 0.2 - 2; const h = new THREE.Group(); h.add(m); pop(h, x, z, 0.18, 1.12 + i * 0.09); });
  // 纸面弹起的迷你热气球（衔接到下一镜热气球降落）
  const miniBalloon = P.balloon(env, 0x3f8ae0, 0xfff6e6); miniBalloon.position.set(0.25, 1.7, -0.35); miniBalloon.scale.setScalar(0.18); miniBalloon.visible = false; env.add(miniBalloon);
  // 书页广场上清晰可辨的本鲸与本鲸扮小克立体纸偶
  const miniWhale = new Char(env, "whale");
  pop(miniWhale.root, -0.36, 1.52, 0.36, 1.05);
  const miniBigfish = new Char(env, "bigfish");
  pop(miniBigfish.root, 0.46, 1.38, 0.34, 1.2);
  // 序章书桌主角：在书桌上小跑并起跳跃入书页的本鲸！
  const heroWhale = new Char(env, "whale");
  heroWhale.root.scale.setScalar(0.64);
  heroWhale.root.visible = false;
  env.add(heroWhale.root);

  const f = new Fly(env, ORANGE, true, false, 1); env.add(f.root);
  const mo = new Motes(220, "soft"), st = new Motes(60, "star"); env.add(mo.pts, st.pts);
  // 暖光书桌布景：黄铜烛台 + 跳动烛火、墨水瓶羽毛笔、本鲸蓝白瓷碗白米饭、蜡笔、快乐入场券、Claude 工牌
  const candle = env.mesh(new B().cyl(0.32, 0.38, 0.09, 0xd8a64e, M([0, 0.045, 0]), 16).cyl(0.16, 0.19, 0.92, 0xfff3de, M([0, 0.54, 0]), 14, 0xffe4bd).build(), 0.012);
  candle.position.set(-3.75, -0.32, -1.35); env.add(candle);
  const flame = env.mesh(new B().ball(0.11, 0xffcc55, M([0, 0, 0], [0.7, 1.5, 0.7]), 0xfff8d0, 12).build(), 0, { glow: 1.8, noFog: true });
  flame.position.set(-3.75, 0.82, -1.35); env.add(flame);
  const halo = new THREE.Mesh(new B().ball(0.55, 0xffb84d, undefined, undefined, 12).build(), env.mat({ alpha: 0.18, add: true, glow: 1.5, noFog: true }));
  halo.position.copy(flame.position); env.add(halo);
  const inkwell = env.mesh(new B().cyl(0.24, 0.3, 0.45, 0x263f7a, M([0, 0.22, 0]), 12, 0x456cb8).cyl(0.14, 0.16, 0.16, 0xffd270, M([0, 0.5, 0]), 10).add(new THREE.ConeGeometry(0.09, 1.35, 5), 0xfffaf0, M([0.28, 0.96, 0], [0.8, 1, 0.35], [0, 0, -0.46])).build(), 0.012);
  inkwell.position.set(3.65, -0.32, -1.45); env.add(inkwell);

  const bowl = P.riceBowl(env); bowl.position.set(-3.45, -0.31, 0.55); bowl.scale.setScalar(1.32); env.add(bowl);
  const badge = P.claudeBadge(env, 0.68); badge.position.set(3.45, -0.285, -0.65); badge.rotation.set(-Math.PI / 2, 0, -0.28); env.add(badge);
  const cr = new B(); [[0xff6a5a, -3.55, 1.35, 0.5], [0x4fb0dc, -3.3, 1.75, 0.9], [0xffc83a, 3.5, 1.3, -0.5]].forEach(([c, x, z, r]) => cr.cyl(0.09, 0.09, 1.0, c, M([x, -0.22, z], 1, [Math.PI / 2, 0, r]), 8).add(new THREE.ConeGeometry(0.085, 0.2, 8), c, M([x + Math.sin(-r) * -0.6 * -1, -0.22, z + Math.cos(r) * 0.6], 1, [Math.PI / 2, 0, r])));
  env.add(env.mesh(cr.build(), 0.012));
  const tk = P.ticket(env, 1.0); tk.rotation.set(-Math.PI / 2, 0, 0.35); tk.position.set(3.45, -0.29, 0.3); env.add(tk);
  return { env, cover, base, pops, fw, ca, f, mo, st, tk, gt, miniWhale, miniBigfish, heroWhale, bookGlow, flame, halo, miniBalloon };
});

export function bookAt(open: number, popT: number, t: number) {
  const b = book(); b.env.u.uTime.value = t;
  b.cover.rotation.z = -Math.PI * (1 - open); b.cover.position.y = (1 - open) * 0.025;
  b.bookGlow.visible = open > 0.15;
  (b.bookGlow.material as THREE.ShaderMaterial).uniforms.uAlpha.value = 0.13 * ss(0.15, 0.95, open) * (0.85 + 0.15 * Math.sin(t * 4));
  b.flame.scale.set(1 + Math.sin(t * 11) * 0.08, 1 + Math.cos(t * 14) * 0.12, 1);
  b.halo.scale.setScalar(1 + Math.sin(t * 9) * 0.1);
  b.heroWhale.root.visible = false;
  b.miniBalloon.visible = false;
  for (const { o, d } of b.pops) { const k = popT - d; const e = back(k / 0.75); o.visible = k > 0; o.rotation.x = -(1 - e) * 1.45; o.scale.setScalar(Math.max(0.001, 0.4 + 0.6 * e)); }
  b.miniWhale.stand(t).dir("front").act("wave", t); b.miniWhale.shadow.visible = false;
  b.miniBigfish.stand(t).dir("front").act("hop", t + 0.3); b.miniBigfish.shadow.visible = false;
  b.fw.update(t, 0.4, 1); b.ca.update(t, 0.8); b.gt.doors.forEach((d, i) => (d.rotation.y = (i ? -1 : 1) * 1.2 * ss(1.4, 2.8, popT)));
  dust(b.mo, t, V(0, 1.3, 0), [7, 3.4, 5], 0.075, [0xffd890, 0xffb060, 0xbfe0ff], 0.3 + 0.6 * open, 0.12, 0.03);
}

/* ================= 天空降落 ================= */
const descent = memo(() => {
  const env = new Env(DAY);
  const bl = P.balloon(env, 0x3f8ae0, 0xfff6e6); env.add(bl);
  const k = new Char(env, "kid"); bl.add(k.root);
  const b2 = P.balloon(env, 0xff7f6e), b3 = P.balloon(env, 0xffc34d), b4 = P.balloon(env, 0xf79ac0); env.add(b2, b3, b4);
  env.add(P.clouds(env, 26, (i) => [V(hr(i, -16, 16), hr(i + 40, -7, -3.2), hr(i + 90, -26, 1)), hr(i + 5, 1.2, 2.8)], 7));
  const far = P.clouds(env, 9, (i) => [V(hr(i, -20, 20), hr(i + 3, 2, 9), hr(i + 9, -34, -22)), 2.6], 17); env.add(far);
  const near = P.clouds(env, 4, (i) => [V([-5, 5.4, -4, 6][i], [-2.4, -3.1, 3.4, 2.8][i], [3.4, 3, 2, 2.4][i]), 0.95], 33); env.add(near);
  const f = new Fly(env); env.add(f.root);
  const tk = P.ticket(env, 0.46); env.add(tk);
  const mo = new Motes(120, "star"); env.add(mo.pts);
  return { env, bl, k, b2, b3, b4, near, f, tk, mo };
});

/* ================= 乐园 ================= */
export const park = memo(() => {
  const env = new Env(DAY);
  const gtex = canvasTex(1024, 1024, (g) => {
    g.fillStyle = "#8fd67a"; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${hash(i) > 0.5 ? "255,255,190" : "60,150,90"},.13)`; g.beginPath(); g.ellipse(hash(i * 3) * 1024, hash(i * 7) * 1024, 12 + hash(i) * 34, 6 + hash(i) * 12, 0, 0, TAU); g.fill(); }
    g.strokeStyle = "#ffe9c4"; g.lineCap = "round"; g.lineWidth = 78; g.beginPath(); g.moveTo(512, 1024); g.lineTo(512, 560); g.stroke();
    g.lineWidth = 56; g.beginPath(); g.moveTo(512, 600); g.bezierCurveTo(430, 500, 370, 480, 320, 400); g.moveTo(512, 600); g.bezierCurveTo(600, 520, 640, 500, 690, 470); g.stroke();
    g.fillStyle = "#ffe9c4"; g.beginPath(); g.arc(512, 580, 82, 0, TAU); g.fill();
    g.fillStyle = "#ffcf9a"; g.beginPath(); g.arc(512, 580, 50, 0, TAU); g.fill();
    g.fillStyle = "#fff6e0"; g.beginPath(); g.arc(512, 580, 34, 0, TAU); g.fill();
  });
  const gd = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(70, 70).rotateX(-Math.PI / 2), 0xffffff).build(), env.mat({ map: gtex })); gd.renderOrder = -10; env.add(gd);
  const fw = new P.Ferris(env, 6.4); fw.root.position.set(-9, 0, -9); env.add(fw.root);
  const ca = new P.Carousel(env); ca.root.position.set(9, 0, -3); env.add(ca.root);
  const t1 = P.tent(env); t1.position.set(3.4, 0, -13); t1.scale.setScalar(1.6); const t2 = P.tent(env, 0x6fb8e0); t2.position.set(-2.6, 0, -15); t2.scale.setScalar(1.25); const t3 = P.tent(env, 0xffc34d); t3.position.set(-9, 0, 5.5); env.add(t1, t2, t3);
  const cv = new THREE.CatmullRomCurve3([V(14, 2, -14), V(9, 8, -18), V(3, 3, -20), V(-4, 11, -21), V(-11, 4, -20), V(-17, 9, -16), V(-18, 3, -6), V(-14, 2, -14), V(0, 5, -24), V(12, 4, -22)], true);
  env.add(P.track(env, cv, 200));
  const carts = [0, 1, 2].map(() => { const c = P.cart(env); env.add(c); return c; });
  const G = P.gate(env); G.g.position.z = 12; env.add(G.g);
  // 严格避开旋转木马 (9, -3) 周边半径 8.8 的运镜通道，杜绝任何镜头穿树黑屏
  const clearCarousel = (x: number, z: number) => Math.hypot(x - 9, z + 3) > 8.8;
  const tm = P.scatter(46, (_i, r) => { const a = r(1) * TAU, d = 17 + r(2) * 13; const x = Math.sin(a) * d, z = Math.cos(a) * d; return (Math.abs(x) < 5 && z > 5) || !clearCarousel(x, z) ? null : [x, 0, z, 1.1 + r(3) * 1.2]; });
  [[-5, 8], [5.4, 8.8], [-4.6, 3], [-6, 13], [6, 13], [-5.2, -3.5]].forEach(([x, z]) => tm.push(M([x, 0, z], 1.15)));
  env.add(env.inst(P.treeGeo(), tm, tm.map((_, i) => C([0xffffff, 0xffe8f0, 0xf0ffd8, 0xffd8c0][i % 4])), 0.015));
  const hg = P.house(); const hm = [...Array(12)].map((_, i) => { const a = 2.2 + i * 0.32; return M([Math.sin(a) * 27, 0, Math.cos(a) * 27], 1.8, [0, a + Math.PI, 0]); }); env.add(env.inst(hg, hm, undefined, 0.015));
  for (const [c, k] of [[0xffffff, 1], [0xff9ab8, 2], [0xffd84a, 3]] as const) env.add(env.inst(P.flowerGeo(c, 0xffb03a, 6, 0.42), P.scatter(80, (_i, r) => { const s = r(1) > 0.5 ? 1 : -1; const x = s * (2.9 + r(2 + k) * 5), z = r(5 + k) * 17 - 3; return clearCarousel(x, z) ? [x, 0, z, 1 + r(7)] : null; }), undefined, 0.006, { sway: 0.08 }));
  const lamps: THREE.Object3D[] = [];
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
    const lx = s * 3.1, lz = 9 - i * 3.6;
    if (s > 0 && i === 3) continue; // 避开旋转木马左侧近景相机轨道
    const l = P.lamp(env, 0.9); l.position.set(lx, 0, lz); env.add(l); lamps.push(l);
  }
  const fl: THREE.Matrix4[] = [], fc: THREE.Color[] = [];
  for (let k = 0; k < 3; k++) for (let i = 0; i < 17; i++) { const u = i / 16; fl.push(M([lerp(-3.1, 3.1, u), 3.05 - Math.sin(u * Math.PI) * 0.6, 9 - k * 3.6], 1, [0, 0, Math.PI])); fc.push(C(P.PASTEL[i % 6])); }
  env.add(env.inst(new B().add(new THREE.ConeGeometry(0.13, 0.3, 3), 0xffffff, M([0, 0, 0], [1, 1, 0.12])).build(), fl, fc, 0.006, { sway: 0.4 }));
  const bms: THREE.Matrix4[] = [], bcs: THREE.Color[] = [];
  for (let i = 0; i < 26; i++) { const x = hr(i, -11, 7), y = hr(i + 4, 4.4, 9.2), z = hr(i + 8, -9, 9); if (!clearCarousel(x, z)) continue; bms.push(M([x, y, z], hr(i, 0.8, 1.3))); bcs.push(C(P.PASTEL[i % 6])); }
  const bs = env.inst(new B().ball(0.3, 0xffffff, M([0, 0, 0], [0.9, 1.1, 0.9]), undefined, 12).cyl(0.006, 0.006, 1.6, 0xffffff, M([0, -1.1, 0]), 4).build(), bms, bcs, 0.01); env.add(bs);
  env.add(P.clouds(env, 12, (i) => [V(Math.sin(i * 0.55 + 2) * 44, hr(i, 10, 20), Math.cos(i * 0.55 + 2) * 44), hr(i, 2, 4)], 5));
  const kid = new Char(env, "kid"), man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(kid.root, man.root, qing.root);
  const f = new Fly(env); env.add(f.root);
  const conf = new Motes(260, "petal", false), fwk = new Motes(1800, "soft"), glow = new Motes(160, "soft"); env.add(conf.pts, fwk.pts, glow.pts);
  const sw = new Swarm(env, 90, ORANGE, 1, [0xffffff, 0xffe0b0, 0xa8e6ff]); env.add(sw.g);
  return { env, fw, ca, G, carts, cv, kid, man, qing, f, conf, fwk, glow, bs, sw, tm };
});

export function parkAt(t: number, night = 0) {
  const p = park(); p.env.scene.children.forEach((o) => o.userData.extra && (o.visible = false));
  applyLook(p.env, night ? NIGHT : DAY, t, 0.012);
  p.fw.update(t, 0.14, night); p.ca.update(t, 0.55);
  p.carts.forEach((c, i) => { const u = (t * 0.045 + i * 0.0115) % 1; const q = p.cv.getPointAt(u), d = p.cv.getTangentAt(u); c.position.copy(q); c.lookAt(q.clone().add(d)); });
  p.kid.root.visible = p.man.root.visible = p.qing.root.visible = p.f.root.visible = p.fwk.pts.visible = p.sw.g.visible = p.glow.pts.visible = p.conf.pts.visible = false;
  p.kid.root.scale.setScalar(0.74); p.man.root.scale.setScalar(1); p.qing.root.scale.setScalar(1);
  p.bs.visible = !night; p.bs.position.y = Math.sin(t * 0.8) * 0.2;
  p.G.doors.forEach((d, i) => (d.rotation.y = (i ? -1 : 1) * 1.5));
  p.ca.root.position.set(9, 0, -3);
  p.kid.root.removeFromParent(); p.man.root.removeFromParent(); p.qing.root.removeFromParent(); p.env.add(p.kid.root, p.man.root, p.qing.root);
  return p;
}

/* ================= 田野 ================= */
const fh = (x: number, z: number) => Math.sin(x * 0.12 + 1) * 0.7 + Math.cos(z * 0.13) * 0.8 + ss(-18, -50, z) * 7 * (0.6 + 0.4 * Math.sin(x * 0.09 + 2)) - 0.8;
export const field = memo(() => {
  const env = new Env(DAY);
  env.add(P.hills(env, fh, 110, 80, 0x7fcf62, 0xb8e87a, -30));
  const put = (n: number, w: number, z0: number, z1: number, k: number, lane = 1.25) => P.scatter(n, (_, r) => { const x = (r(1) - 0.5) * w, z = lerp(z0, z1, r(2)); return Math.abs(x - Math.sin(z * 0.2) * 0.8) < lane ? null : [x, fh(x, z), z, k * (0.75 + r(3) * 0.6)]; });
  env.add(env.inst(P.rapeGeo(), put(420, 24, 7, -5, 1.15), undefined, 0.005, { sway: 0.13 }));
  env.add(env.inst(P.rapeGeo(0xffcf28, 0xffec80, true), put(1150, 40, -5, -27, 1.15), undefined, 0, { sway: 0.13 }));
  env.add(env.inst(P.grassGeo(), put(900, 24, 7, -14, 1.2, 0.8), undefined, 0, { sway: 0.2 }));
  env.add(env.inst(P.flowerGeo(0xffffff, 0xffb03a), put(160, 16, 6, -10, 1.2), undefined, 0.006, { sway: 0.12 }));
  env.add(env.inst(P.flowerGeo(0xff8fa8, 0xfff0a0), put(130, 16, 6, -10, 1.1), undefined, 0.006, { sway: 0.12 }));
  const tm = P.scatter(34, (_, r) => { const x = (r(1) - 0.5) * 70, z = -22 - r(2) * 26; return [x, fh(x, z) - 0.1, z, 1.2 + r(3) * 1.6]; }); env.add(env.inst(P.treeGeo(), tm, undefined, 0.014));
  const wm = new THREE.Group(); wm.add(env.mesh(new B().cyl(0.75, 1.25, 4.6, 0xfff2dc, M([0, 2.3, 0]), 12).add(new THREE.ConeGeometry(0.95, 1.1, 12), 0xff7f6e, M([0, 5.1, 0])).build(), 0.016));
  const bl = new B().ball(0.2, 0xffd15a, undefined, undefined, 8); for (let i = 0; i < 4; i++) { const m = M([0, 0, 0], 1, [0, 0, (i * Math.PI) / 2]); bl.box(0.1, 3, 0.08, 0xb07850, M([0, 1.5, 0]).premultiply(m)).box(0.72, 2.2, 0.04, 0xffffff, M([0.36, 1.85, 0]).premultiply(m)); }
  const bd = env.mesh(bl.build(), 0.012); bd.position.set(0, 4.5, 1.05); wm.add(bd); wm.position.set(-9, fh(-9, -19), -19); wm.scale.setScalar(1.3); env.add(wm);
  const kid = new Char(env, "kid"), man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(kid.root, man.root, qing.root);
  const f = new Fly(env); env.add(f.root);
  const dn = new B().cyl(0.012, 0.014, 0.6, 0x7fb85a, M([0, -0.3, 0]), 5).ball(0.05, 0xc8b08a, undefined, undefined, 8); const dand = env.mesh(dn.build(), 0.004); env.add(dand);
  const seeds = new Motes(260, "star", false), wish = new Motes(160, "star"), pt = new Motes(200, "petal", false); env.add(seeds.pts, wish.pts, pt.pts);
  const sw = new Swarm(env, 60, ORANGE, 0.6, [0xffffff, 0xfff0c0]); env.add(sw.g);
  const rain = new Rain(500, V(12, 8, 10), 0.4); env.add(rain.lines);
  return { env, bd, kid, man, qing, f, dand, seeds, wish, pt, sw, rain };
});
export function fieldAt(t: number, l: Look = DAY) {
  const p = field(); p.env.scene.children.forEach((o) => o.userData.extra && (o.visible = false)); applyLook(p.env, l, t, 0.02); p.bd.rotation.z = -t * 0.8;
  p.kid.root.visible = p.man.root.visible = p.qing.root.visible = p.f.root.visible = p.dand.visible = p.seeds.pts.visible = p.wish.pts.visible = p.pt.pts.visible = p.sw.g.visible = p.rain.lines.visible = false;
  p.kid.root.scale.setScalar(0.74); p.man.root.scale.setScalar(1); p.qing.root.scale.setScalar(1);
  p.man.wings.visible = p.qing.wings.visible = false;
  return p;
}
export { fh };

/* ================= 考场 ================= */
const exam = memo(() => {
  const env = new Env(GREY);
  const pap = canvasTex(512, 720, (g) => {
    g.fillStyle = "#f7f6f1"; g.fillRect(0, 0, 512, 720);
    g.strokeStyle = "#c9ccd6"; g.lineWidth = 3;
    for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(40, 150 + i * 35); g.lineTo(472, 150 + i * 35); g.stroke(); }
    g.fillStyle = "#4a4c58"; g.font = "54px MVKuai"; g.fillText("世界考试卷", 48, 90);
    g.font = "28px MVKuai";
    ["1. 你够好看吗", "2. 你够勇敢吗", "3. 鳞片够漂亮吗", "4. 入场券带了吗"].forEach((s, i) => g.fillText(s, 48, 178 + i * 140));
    g.strokeStyle = "#ff4a2a"; g.lineWidth = 11; g.lineCap = "round";
    g.beginPath(); g.moveTo(330, 210); g.lineTo(420, 300); g.moveTo(420, 210); g.lineTo(330, 300);
    g.moveTo(300, 480); g.lineTo(400, 590); g.moveTo(400, 480); g.lineTo(300, 590); g.stroke();
    g.fillStyle = "#ff4a2a"; g.font = "120px MVLong"; g.fillText("59", 350, 130);
  });
  const fl = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(90, 90).rotateX(-Math.PI / 2), 0xd4d7de).build(), env.mat()); env.add(fl);
  const st = new B().box(1.1, 0.055, 1.5, 0xf4f3ee, undefined, 0xc4c8d4).build();
  const ms: THREE.Matrix4[] = [];
  for (let k = 0; k < 34; k++) { const s = k % 2 ? 1 : -1, z = 3 - Math.floor(k / 2) * 2.5, x = s * hr(k, 2.7, 4.6), H = 18 + Math.floor(hash(k + 3) * 60) + k * 1.4; for (let i = 0; i < H; i++) ms.push(M([x + Math.sin(i * 0.14 + k) * 0.18, 0.03 + i * 0.075, z + hr(i + k * 50, -0.07, 0.07)], 1, [0, hr(i * 7 + k, -0.22, 0.22), 0])); }
  env.add(env.inst(st, ms, undefined, 0.006));
  const fp: THREE.Object3D[] = []; for (let i = 0; i < 34; i++) { const m = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(0.72, 1.0, 4, 6), 0xffffff).build(), env.mat({ map: pap, side: THREE.DoubleSide })); env.add(m); fp.push(m); }
  const big = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(6.4, 9), 0xffffff).build(), env.mat({ map: pap, side: THREE.DoubleSide })); big.position.set(0, 5.2, -17); env.add(big);
  const gh = new B().cyl(0.17, 0.42, 1.0, 0x6c7188, M([0, 0.72, 0]), 14, 0x8d92a6).ball(0.44, 0x7b8094, M([0, 1.5, 0], [1, 0.95, 0.95]), 0x9a9fb2, 14).box(0.16, 0.3, 0.2, 0x4c5066, M([-0.13, 0.12, 0])).box(0.16, 0.3, 0.2, 0x4c5066, M([0.13, 0.12, 0])).build();
  const gm = [...Array(30)].map((_, i) => M([((i % 3) - 1) * 1.25 + hr(i, -0.15, 0.15), 0, -3.2 - Math.floor(i / 3) * 1.35], hr(i, 0.92, 1.15)));
  const ghosts = env.inst(gh, gm, undefined, 0.012); env.add(ghosts);
  const man = new Char(env, "man"); env.add(man.root); const f = new Fly(env); env.add(f.root);
  return { env, fp, big, man, f, ghosts };
});

/* ================= 闸机 ================= */
const turn = memo(() => {
  const env = new Env({ ...GREY, top: 0x2a2d3c, mid: 0x4a4e60, low: 0x7c8194, cover: 0, fog: 0x4b4f62, near: 8, far: 34, lit: 0xdfe2ec, shade: 0x5c6078 });
  env.add(new THREE.Mesh(new B().add(new THREE.PlaneGeometry(80, 80).rotateX(-Math.PI / 2), 0x8d92a4).build(), env.mat()));
  const b = new B(); for (let i = -4; i <= 4; i++) { b.box(0.5, 1.5, 1.4, 0xb6bac8, M([i * 1.75, 0.75, 0]), 0xd8dbe4).box(0.56, 0.1, 1.5, 0x70758a, M([i * 1.75, 1.52, 0])); } env.add(env.mesh(b.build(), 0.013));
  const arms: THREE.Object3D[] = []; for (let i = -4; i < 4; i++) { const a = new B(); for (let k = 0; k < 3; k++) a.cyl(0.05, 0.05, 1.15, 0xeef0f6, M([0.55 * Math.cos((k / 3) * TAU), 0.55 * Math.sin((k / 3) * TAU), 0], 1, [0, 0, (k / 3) * TAU - Math.PI / 2]), 8); const m = env.mesh(a.build(), 0.01); m.position.set(i * 1.75 + 0.3, 1.0, 0.2); m.rotation.y = 0.35; env.add(m); arms.push(m); }
  const s = sign(env, 6.2, 1.3, (g, W, H) => { g.fillStyle = "#2b2e3c"; g.fillRect(0, 0, W, H); g.strokeStyle = "#ff5a2e"; g.lineWidth = 12; g.strokeRect(14, 14, W - 28, H - 28); g.fillStyle = "#ff6a38"; g.font = "118px MVKuai"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("入 场 券 ？", W / 2, H / 2 + 5); }, { glow: 1 }); s.position.set(0, 3.6, 0); env.add(s);
  const sp = new B(); sp.cyl(2.6, 3, 0.7, 0xe6e8f0, M([0, 0.35, 0]), 24); for (let i = 0; i < 3; i++) sp.cyl(2.2 - i * 0.6, 2.3 - i * 0.6, 0.35, 0xffffff, M([0, 0.85 + i * 0.35, 0]), 24); const stg = env.mesh(sp.build(), 0.014); stg.position.z = -11; env.add(stg);
  for (const [x, r] of [[-5, 0.42], [0, 0], [5, -0.42]]) { const c = new THREE.Mesh(new B().add(new THREE.CylinderGeometry(0.25, 2.2, 10, 24, 1, true), 0xffffff).build(), env.mat({ alpha: 0.13, side: THREE.DoubleSide, glow: 1, add: true })); c.position.set(x * 0.52, 5.4, -11); c.rotation.z = -r * 0.62; env.add(c); }
  const x1 = sign(env, 1.5, 1.5, (g, W) => { g.strokeStyle = "#ff3f1e"; g.lineWidth = 120; g.lineCap = "round"; g.beginPath(); g.moveTo(190, 190); g.lineTo(W - 190, W - 190); g.moveTo(W - 190, 190); g.lineTo(190, W - 190); g.stroke(); }, { glow: 1 }); env.add(x1);
  const man = new Char(env, "man"); env.add(man.root); const f = new Fly(env); env.add(f.root); const mo = new Motes(120); env.add(mo.pts);
  return { env, arms, man, x1, f, mo };
});

/* ================= 天平：用什么去交换 ================= */
const scale = memo(() => {
  const env = new Env({ ...GREY, top: 0x5b6070, mid: 0x9298a8, low: 0xd2d5dc, cover: 0.55, near: 16, far: 60 });
  const fl = new THREE.Mesh(new B().add(new THREE.CylinderGeometry(14, 14, 0.4, 40), 0xc9ccd6, M([0, -0.2, 0])).build(), env.mat()); env.add(fl);
  env.add(env.mesh(new B().cyl(1.1, 1.5, 0.5, 0x8f94a8, M([0, 0.25, 0]), 20).cyl(0.16, 0.24, 6.2, 0xa8adbe, M([0, 3.3, 0]), 12).ball(0.32, 0xc8ccd8, M([0, 6.45, 0]), undefined, 12).build(), 0.016));
  const beam = env.mesh(new B().box(8.4, 0.2, 0.24, 0xb4b8c8).build(), 0.014); beam.position.y = 6.1; env.add(beam);
  const pans = [0, 1].map(() => { const b = new B().cyl(1.55, 1.2, 0.26, 0xc4c8d6, M([0, 0, 0]), 28, 0xe4e6ee); for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.5; b.cyl(0.018, 0.018, 3.3, 0x9a9fb2, M([Math.sin(a) * 0.72, 1.62, Math.cos(a) * 0.72], 1, [-Math.cos(a) * 0.44, 0, Math.sin(a) * 0.44]), 4); } const m = env.mesh(b.build(), 0.013); env.add(m); return m; });
  const w = new B(); w.cyl(0.55, 0.62, 0.9, 0x5c6076, M([-0.45, 0.6, 0.1]), 16).cyl(0.2, 0.2, 0.25, 0x5c6076, M([-0.45, 1.15, 0.1]), 10).cyl(0.4, 0.46, 0.7, 0x6f748c, M([0.55, 0.5, 0.35]), 16).cyl(0.42, 0.42, 1.3, 0x4c5066, M([0.4, 0.75, -0.5]), 16).box(0.9, 0.35, 0.7, 0x7d829a, M([-0.35, 1.45, 0.05], 1, [0, 0.3, 0.05])); pans[1].add(env.mesh(w.build(), 0.013));
  // 本鲸拿出来交换的三样宝贝：蓝白瓷碗白米饭、金黄小鱼干、专武铁盆
  const things = [P.riceBowl(env), P.driedFish(env), P.ironBasin(env)].map((m) => { env.add(m); return m; });
  const man = new Char(env, "man"); pans[0].add(man.root); const f = new Fly(env); env.add(f.root); const pp = new Motes(60, "star"); env.add(pp.pts);
  env.add(P.clouds(env, 16, (i) => [V(Math.sin(i * 0.4) * 19, hr(i, -2.5, 0), Math.cos(i * 0.4) * 19), 2.2], 4, [0xe8eaee, 0xb0b6c4]));
  return { env, beam, pans, things, man, f, pp };
});

/* ================= 哈哈镜屋：套皮与标准 ================= */
const mirrors = memo(() => {
  const env = new Env({ ...GREY, top: 0x1c1e2c, mid: 0x34374a, low: 0x5a5e74, cover: 0, fog: 0x34374a, near: 5, far: 22, lit: 0xe8ebf6, shade: 0x5f6480 });
  env.add(new THREE.Mesh(new B().add(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), 0x6c7088).build(), env.mat()));
  const N = 9, fr: { g: THREE.Group; c: Char }[] = [];
  for (let i = 0; i < N; i++) {
    const a = ((i - (N - 1) / 2) / N) * Math.PI * 1.5, g = new THREE.Group(), b = new B();
    b.add(new THREE.TorusGeometry(1, 0.09, 6, 30), i % 2 ? 0xc8ccda : 0x9a9fb4, M([0, 1.45, 0], [0.86, 1.42, 1]));
    b.box(1.1, 0.14, 0.5, 0x8a8fa4, M([0, 0.05, 0]));
    g.add(env.mesh(b.build(), 0.012));
    const gl = new THREE.Mesh(new B().add(new THREE.CircleGeometry(1, 30), 0xa9b4cc, M([0, 1.45, -0.32], [0.82, 1.36, 1]), { col2: 0xe4ecf8 }).build(), env.mat({ glow: 0.65 })); g.add(gl);
    g.position.set(Math.sin(a) * 4.4, 0, -Math.cos(a) * 4.4); g.rotation.y = -a;
    // 中央三面镜映出「本鲸扮小克」(挂 Claude 工牌伪装形态)，两侧映出拉长压扁的本鲸
    const isDisguise = i >= 3 && i <= 5;
    const c = new Char(env, isDisguise ? "qing" : "man");
    c.root.position.set(0, 0.28, -0.18);
    c.root.scale.set([1.15, 0.78, 0.95, 0.92, 1.0, 0.92, 0.95, 0.8, 1.15][i], [0.76, 1.16, 0.95, 0.95, 1.02, 0.95, 0.9, 1.14, 0.78][i], 1);
    c.shadow.visible = false;
    g.add(c.root);
    env.add(g); fr.push({ g, c });
  }
  const man = new Char(env, "man"); env.add(man.root);
  const cone = new THREE.Mesh(new B().add(new THREE.CylinderGeometry(0.15, 1.5, 7, 28, 1, true), 0xffffff).build(), env.mat({ alpha: 0.13, side: THREE.DoubleSide, glow: 1, add: true })); cone.position.y = 3.5; env.add(cone);
  const f = new Fly(env); env.add(f.root); const mo = new Motes(80); env.add(mo.pts);
  return { env, fr, man, f, mo };
});

/* ================= 小小屋檐 ================= */
const eave = memo(() => {
  const env = new Env(EAVE_GREY);
  env.add(new THREE.Mesh(new B().add(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), 0x7f889e).build(), env.mat({ spec: 0.15 })));
  const b = new B(); b.box(3.2, 3, 2, 0xdad5d2, M([0, 1.5, -1.6]), 0xb6b2be).box(1.7, 1.1, 0.1, 0x3d4258, M([0, 2.0, -0.58])).box(2, 0.12, 0.35, 0xf2ede4, M([0, 1.4, -0.48]));
  for (let i = 0; i < 9; i++) b.box(0.44, 0.07, 1.6, i % 2 ? 0xf6f6f8 : 0x9aa0b0, M([(i - 4) * 0.44, 2.92, 0.02], 1, [0.3, 0, 0])).ball(0.22, i % 2 ? 0xf6f6f8 : 0x9aa0b0, M([(i - 4) * 0.44, 2.66, 0.78], [1, 0.8, 0.2]), undefined, 8);
  b.box(0.12, 2.5, 0.12, 0xb2b4c0, M([-1.7, 1.25, 0.6])).box(0.12, 2.5, 0.12, 0xb2b4c0, M([1.7, 1.25, 0.6])).box(1.0, 0.75, 0.7, 0x9e958e, M([2.5, 0.37, -0.2], 1, [0, 0.3, 0]));
  env.add(env.mesh(b.build(), 0.013));
  const s = sign(env, 1.5, 0.42, (g, W, H) => { g.fillStyle = "#f4f2ec"; g.fillRect(0, 0, W, H); g.fillStyle = "#484c5e"; g.font = "170px MVKuai"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("暂停入场", W / 2, H / 2 + 8); }); s.position.set(0, 2.28, -0.5); s.rotation.z = -0.05; env.add(s);
  const fw = new P.Ferris(env, 6); fw.root.position.set(-10, 0, -17); env.add(fw.root); const l = P.lamp(env, 1); l.position.set(3.1, 0, 0.9); env.add(l); const l2 = P.lamp(env, 1); l2.position.set(-4.6, 0, -3); env.add(l2);
  env.add(env.inst(P.house(0xb4b8c8, 0x7c8296), [...Array(12)].map((_, i) => M([i * 3.4 - 14, 0, -11 - 3 * hash(i)], hr(i, 1.3, 2))), undefined, 0.014));
  // 屋檐脚边放着接雨水的铁盆（本鲸人设细节）
  const basin = P.ironBasin(env, true); basin.position.set(0.32, 0.01, 0.58); basin.scale.setScalar(0.82); env.add(basin);
  const man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(man.root, qing.root);
  const f = new Fly(env); env.add(f.root); const rain = new Rain(1100, V(14, 8, 12), 0.5); env.add(rain.lines);
  const drip = new Motes(60, "drop"), sp = new Motes(200, "soft"); env.add(drip.pts, sp.pts);
  return { env, man, qing, f, rain, drip, sp, fw, basin };
});
export function splash(m: Motes, t: number, c: THREE.Vector3, r: number, col = 0xe8f6ff, size = 0.07) {
  const cc = C(col); for (let i = 0; i < m.n; i++) { const p = (t * (1.8 + hash(i)) + hash(i * 3)) % 1, id = Math.floor(t * (1.8 + hash(i)) + hash(i * 3)); const x = c.x + hr(i * 7 + id * 3.3, -r, r), z = c.z + hr(i * 11 + id * 5.1, -r, r); m.set(i, x + Math.sin(i) * p * 0.12, c.y + Math.sin(p * Math.PI) * 0.13 + 0.02, z, size * (1 - p), cc, 0.8); } m.flush();
}

/* ================= 雨街 ================= */
const street = memo(() => {
  const env = new Env(RAINY);
  const tx = canvasTex(1024, 512, (g) => { g.fillStyle = "#6f8fd0"; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 90; i++) { const x = hash(i) * 1024, y = hash(i * 3) * 512; g.fillStyle = hash(i * 5) > 0.5 ? "rgba(190,225,255,.35)" : "rgba(50,70,150,.2)"; g.beginPath(); g.ellipse(x, y, 30 + 70 * hash(i * 7), 5 + 13 * hash(i * 9), 0, 0, TAU); g.fill(); } for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(255,250,230,.75)"; g.fillRect(i * 128 + 20, 250, 70, 12); } }); tx.wrapS = THREE.RepeatWrapping; tx.repeat.x = 1;
  const seg = 24, road = new THREE.Group(); const rm = env.mat({ map: tx, spec: 0.1 }); for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(seg, 9).rotateX(-Math.PI / 2), 0xffffff).build(), rm); m.position.x = i * seg; m.renderOrder = -5; road.add(m); } env.add(road);
  const g2 = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(200, 60).rotateX(-Math.PI / 2), 0x7fc08a).build(), env.mat()); g2.position.set(60, -0.05, -34); env.add(g2);
  const g3 = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(200, 12).rotateX(-Math.PI / 2), 0x7fc08a).build(), env.mat()); g3.position.set(60, -0.05, 10.4); env.add(g3);
  env.add(env.inst(new B().box(0.9, 0.18, 0.3, 0xe4ecff).build(), [...Array(150)].flatMap((_, i) => [M([i * 1.0 - 8, 0.09, -4.6]), M([i * 1.0 - 8, 0.09, 4.6])]), undefined, 0.008));
  const hs: THREE.Matrix4[] = [], hc: THREE.Color[] = []; for (let i = 0; i < 40; i++) { hs.push(M([i * 3.6 - 10, 0, -8.6 - hash(i) * 3], hr(i, 1.2, 2.1))); hc.push(C([0xffffff, 0xffd8e0, 0xd8e8ff, 0xffeecc][i % 4])); } env.add(env.inst(P.house(0xfff0dc, 0xff8a7a), hs, hc, 0.014));
  env.add(env.inst(P.treeGeo(0x3f9a78, 0x8adca0), [...Array(34)].map((_, i) => M([i * 4.3 - 8, 0, -6 + hr(i, -0.4, 0.4)], hr(i, 0.9, 1.4))), undefined, 0.012));
  env.add(env.inst(P.flowerGeo(0xffd84a, 0xff9a3a), P.scatter(240, (_, r) => [r(1) * 130 - 8, 0, r(2) > 0.5 ? 4.9 + r(3) * 1.4 : -5.2, 1.1 + r(4) * 0.8]), undefined, 0.006, { sway: 0.12 }));
  for (let i = 0; i < 12; i++) { const l = P.lamp(env, 0.95); l.position.set(i * 11 - 3, 0, -4.95); env.add(l); }
  const fw = new P.Ferris(env, 7); fw.root.position.set(48, 0, -24); env.add(fw.root);
  const man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(man.root, qing.root); const f = new Fly(env); env.add(f.root);
  const rain = new Rain(1300, V(16, 9, 14), 0.6), sp = new Motes(260), foot = new Motes(160); env.add(rain.lines, sp.pts, foot.pts);
  const cr = new THREE.Group(); cr.add(new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false }))); cr.rotation.x = -Math.PI / 2; cr.position.y = 0.02; env.add(cr);
  return { env, man, qing, f, rain, sp, foot, cr, fw };
});
export function hold(_a: Char, _b: Char, _k = 1) { /* 2.5D 立牌通过朝向与并肩站位呼应 */ }
function footSplash(m: Motes, t: number, x: number, z: number, k = 1) { const c = C(0xf2fbff), n = m.n; for (let i = 0; i < n; i++) { const b = beatPh(t), id = Math.floor(b), p = b - id, a = hr(i, 0, Math.PI), v = hr(i + 5, 0.5, 1.6) * k; m.set(i, x + Math.cos(a) * v * p * 0.7 - 0.4 * p, Math.max(0.01, Math.sin(a) * v * p * 1.1 - 1.7 * p * p * k + 0.02), z + hr(i * 3, -0.5, 0.5) * (0.4 + p), 0.09 * (1 - p), c, 0.9 * (1 - p)); } m.flush(); }

/* ================= 小星球 ================= */
export const planet = memo(() => {
  const env = new Env(RAINY); const g = new THREE.Group(), R = 5.2; g.position.y = -R; env.add(g);
  g.add(env.mesh(new B().add(new THREE.IcosahedronGeometry(R, 5), 0x7fd488, undefined, { col2: 0xa8ec90 }).build(), 0.02));
  // 跑道沿 XY 赤道环绕，方便两位主角从左向右在星球之巅侧面奔跑
  const on = (la: number, a: number, s: number, h = 0) => { const n = V(Math.cos(la) * Math.sin(a), Math.cos(la) * Math.cos(a), Math.sin(la)); const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), n); return new THREE.Matrix4().compose(n.multiplyScalar(R + h), q, V(s, s, s)); };
  g.add(env.mesh(new B().add(new THREE.CylinderGeometry(R + 0.03, R + 0.03, 1.9, 90, 1, true), 0xffe6bc, M([0, 0, 0], 1, [Math.PI / 2, 0, 0])).build(), 0));
  const sd = (i: number) => (i % 2 ? 1 : -1);
  g.add(env.inst(P.treeGeo(), [...Array(34)].map((_, i) => on(sd(i) * hr(i, 0.44, 1.08), hash(i * 3) * TAU, hr(i, 0.52, 0.85))), [...Array(34)].map((_, i) => C([0xffffff, 0xffd8e4, 0xfff0c0][i % 3])), 0.012));
  g.add(env.inst(P.house(), [...Array(13)].map((_, i) => on(sd(i) * hr(i + 9, 0.42, 0.68), (i / 13) * TAU + 0.2, hr(i, 0.5, 0.75), -0.05)), [...Array(13)].map((_, i) => C([0xffffff, 0xd8ecff, 0xffe0e8][i % 3])), 0.012));
  for (const [c, k] of [[0xffffff, 1], [0xffd84a, 2], [0xff8fb0, 3]] as const) g.add(env.inst(P.flowerGeo(c, 0xffa030), [...Array(110)].map((_, i) => on(sd(i) * hr(i * k + 4, 0.23, 0.9), hash(i * 7 + k) * TAU, hr(i, 0.7, 1.2))), undefined, 0.006));
  const fw = new P.Ferris(env, 3); fw.root.scale.setScalar(0.5); const hld = new THREE.Group(); hld.applyMatrix4(on(-0.42, 0.35, 1)); hld.add(fw.root); g.add(hld);
  const cl = new THREE.Group(); cl.position.y = -R; cl.add(P.clouds(env, 16, (i) => { const a = (i / 16) * TAU, r = R + hr(i, 3.2, 5); return [V(Math.sin(a) * r, Math.cos(a) * r, sd(i) * hr(i + 2, 1.8, 4.4)), hr(i, 0.35, 0.65)]; }, 2)); env.add(cl);
  const man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(man.root, qing.root); const f = new Fly(env); env.add(f.root);
  const rain = new Rain(700, V(16, 14, 14), 0.5), mo = new Motes(200, "star"), foot = new Motes(90); env.add(rain.lines, mo.pts, foot.pts);
  const moon = env.mesh(new B().ball(1.2, 0xfff0b8, undefined, 0xffe08a, 24).build(), 0.02, { glow: 0.8, noFog: true }); moon.position.set(-9, 5, -18); env.add(moon);
  return { env, g, cl, fw, man, qing, f, rain, mo, foot, moon };
});

/* ================= 过山车 ================= */
export const coaster = memo(() => {
  const env = new Env(DAY); const pts = [...Array(26)].map((_, i) => V(Math.sin(i * 0.72) * 5, Math.sin(i * 0.95 + 0.6) * 4.2 + Math.sin(i * 0.41) * 2, -i * 9)); const cv = new THREE.CatmullRomCurve3(pts);
  env.add(P.track(env, cv, 520, 0xff8a4a, -30, false)); const ct = P.cart(env); env.add(ct); const man = new Char(env, "man"), qing = new Char(env, "qing"); ct.add(man.root, qing.root);
  env.add(P.clouds(env, 110, (i) => [V(hr(i, -20, 20), hr(i + 7, -11, -4.5), -hash(i + 3) * 235 + 5), hr(i, 1.4, 3.4)], 6)); env.add(P.clouds(env, 40, (i) => [V((i % 2 ? 1 : -1) * hr(i, 8, 22), hr(i + 7, -2, 12), -hash(i + 3) * 235), hr(i, 1, 2.6)], 16));
  for (let k = 0; k < 7; k++) { const b = new B(); [0xff7a6a, 0xffb04a, 0xffe05a, 0x8ae07a, 0x6fc8f0, 0xb08af0].forEach((c, i) => b.add(new THREE.TorusGeometry(5.2 - i * 0.28, 0.15, 6, 40), c)); const m = env.mesh(b.build(), 0); const p = cv.getPoint((k + 1.4) / 9), d = cv.getTangent((k + 1.4) / 9); m.position.copy(p); m.lookAt(p.clone().add(d)); env.add(m); }
  const f = new Fly(env); env.add(f.root); const mo = new Motes(260, "star"), sw = new Swarm(env, 70, ORANGE, 0.9, [0xffffff, 0xffe8c0, 0xd8f4ff]); env.add(mo.pts, sw.g);
  return { env, cv, ct, man, qing, f, mo, sw };
});
export function rideAt(t: number, s0: number, sp: number, l: Look) {
  const p = coaster(); applyLook(p.env, l, t, 0.01);
  const u = s0 + sp * t, q = p.cv.getPointAt(clamp(u, 0, 0.97)), d = p.cv.getTangentAt(clamp(u, 0, 0.97));
  p.ct.position.copy(q); p.ct.lookAt(q.clone().add(d)); p.ct.position.y += 0.05;
  p.man.sit(t).at(-0.38, -0.02, 0.02, 0);
  p.qing.sit(t).at(0.38, -0.02, 0.02, 0);
  p.man.root.scale.setScalar(0.68);
  p.qing.root.scale.setScalar(0.68);
  p.man.shadow.visible = p.qing.shadow.visible = false;
  return { ...p, q, d };
}

/* ================= 天台光束 ================= */
const beamS = memo(() => {
  const env = new Env(DUSK);
  const b = new B(); b.box(9, 1.2, 3, 0x7a86c8, M([0, -0.6, 0]), 0x98a4dc).box(9.2, 0.16, 3.2, 0xb8c0ec, M([0, 0.02, 0])); for (let i = -4; i <= 4; i++) b.cyl(0.035, 0.035, 0.75, 0xe8ecff, M([i * 1.05, 0.45, -1.3]), 6); b.box(9, 0.07, 0.09, 0xe8ecff, M([0, 0.82, -1.3])); env.add(env.mesh(b.build(), 0.013));
  const city: THREE.Matrix4[] = [], cc: THREE.Color[] = []; for (let i = 0; i < 90; i++) { const z = -9 - hash(i) * 34; city.push(M([hr(i + 3, -30, 30), -7 - hash(i * 3) * 3, z], [hr(i, 1.2, 2.2), hr(i + 8, 1.6, 4), hr(i, 1.2, 2.2)])); cc.push(C([0x9a92d8, 0xc8a0d0, 0x8088cc][i % 3])); } env.add(env.inst(P.house(0xffffff, 0xff9a9a), city, cc, 0.014));
  const fw = new P.Ferris(env, 6, 1); fw.root.position.set(9, -7, -18); env.add(fw.root);
  const man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(man.root, qing.root); const f = new Fly(env); env.add(f.root); const mo = new Motes(240), rain = new Rain(600, V(14, 9, 10), 0.4, 0xffe8c8), sw = new Swarm(env, 46, ORANGE, 1); env.add(mo.pts, rain.lines, sw.g);
  const rays: THREE.Mesh[] = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new B().add(new THREE.CylinderGeometry(0.4, 2.4 + i * 0.3, 40, 20, 1, true), 0xffd9a0).build(), env.mat({ alpha: 0.06, add: true, glow: 1, side: THREE.DoubleSide, noFog: true })); m.position.set(-3 + i * 2.2, 8, -22); m.rotation.z = 0.35 - i * 0.12; env.add(m); rays.push(m); }
  return { env, man, qing, f, mo, rain, sw, rays, fw };
});

/* ================= 第一幕镜头表 ================= */
export const shotsA: Shot[] = [
  { id: "本鲸跃入立体书", a: 0, scene: () => book().env.scene, draw: ({ t, cam, p }) => {
    // 0.0-0.6s 柔和淡入；0.85s 橙蝶落地引路；1.0-3.2s 本鲸踩着步点在书桌上欢快跑向立体书；3.2-4.6s 立体书翻开迸发金光；4.6-5.8s 本鲸起跳跃进书页！
    const b = book(), op = easeIO(lin(3.2, 4.75, t));
    bookAt(op, Math.max(-1, t - 5.55), t);
    const f = b.f; f.root.visible = true;
    const fk = easeIO(lin(0.15, 2.35, t)), up = ss(3.0, 4.5, t);
    f.set(
      V(lerp(-3.2, 1.25, fk) + Math.sin(t * 2.6) * 0.25 * (1 - fk) - up * 1.0, 0.26 + (1 - fk) * 1.3 + up * 1.55 + Math.sin(t * 3.6) * 0.14 * (1 - fk), lerp(2.2, 0.45, fk)),
      0.42,
      t,
      { yaw: lerp(-1.4, -0.45, fk), pitch: -0.75, rest: ss(2.2, 2.5, t) * (1 - ss(2.9, 3.2, t)) },
    );
    // 书桌上的本鲸：0.6-3.1s 欢快小跑到书前，3.1-4.6s 吃惊仰望翻开的发光书页，4.6-5.75s 起跳一道弧线跃进发光书页！
    const hw = b.heroWhale; hw.root.visible = t < 5.78;
    const runU = easeIO(lin(0.65, 3.15, t));
    const jumpU = lin(4.62, 5.75, t);
    if (jumpU <= 0) {
      const x = lerp(-4.35, -1.68, runU), z = lerp(2.15, 2.35, runU);
      if (t < 3.15) hw.run(t, runU * 5.2, 0.85).dir("side").flipTo(1).at(x, -0.31, z, Math.PI / 2);
      else if (t < 4.0) hw.stand(t).dir("front").act("surprise", t, 1, 3.15).at(x, -0.31, z, 0.35);
      else hw.stand(t).dir("front").act("hop", t).emote("sparkle").at(x, -0.31, z, 0.35);
      hw.root.scale.setScalar(0.64); hw.fade(1);
    } else {
      const j = easeIO(jumpU);
      hw.jump(t, j).dir("front").emote("sparkle").at(lerp(-1.68, 0.0, j), lerp(-0.31, 0.12, j) + Math.sin(j * Math.PI) * 1.15, lerp(2.35, 0.15, j), 0);
      hw.root.scale.setScalar(lerp(0.64, 0.32, j));
      hw.shadow.visible = false;
      hw.fade(1 - ss(0.84, 1.0, jumpU));
    }
    const m = easeIO(lin(0, 5.85, t));
    look(cam, mix3([-2.1, 1.35, 4.75], [0.25, 3.15, 6.2], m), mix3([-0.9, 0.25, 1.0], [0, 0.45, 0.15], m), 39, 0.03 * (1 - m), t, 0.015);
    p.dark = 1 - ss(0.0, 0.55, t); p.vig = 0.5; p.bloom = 0.82; p.tilt = 0.42; p.warm = 0.14;
    for (let i = 0; i < 60; i++) { const q = clamp((t - 3.35 - hash(i) * 1.3) / 1.3); b.st.set(i, hr(i, -2.1, 2.1) * q * 1.25, 0.1 + q * hr(i + 3, 0.8, 2.5), hr(i + 8, -1.5, 1.5), 0.32 * Math.sin(q * Math.PI), C(0xffe0a0), 1); } b.st.flush();
  } },
  { id: "乐园从纸上立起", a: sn(5.85), scene: () => book().env.scene, draw: ({ t, lt, cam, p, u }) => {
    const b = book(); bookAt(1, t - 5.7, t);
    b.miniBalloon.visible = lt > 1.8;
    const bu = easeOut(lin(1.8, 5.4, lt));
    b.miniBalloon.position.set(0.28 + Math.sin(t * 1.3) * 0.14, lerp(0.55, 2.35, bu), -0.3);
    b.miniBalloon.scale.setScalar(0.19 * ss(1.8, 2.35, lt));
    // 先低机位环绕欣赏立体游乐园逐一弹起，尾段（9.5-11.55s）稳步推进穿入游乐园大门，自然过渡到空中热气球
    const push = easeIO(lin(0.66, 1.0, u));
    const a = lerp(-0.78, 0.24, easeIO(lin(0, 0.72, u))) * (1 - push * 0.85);
    const r = lerp(lerp(5.2, 6.4, easeOut(lin(0, 0.65, u))), 2.35, push);
    look(cam, [Math.sin(a) * r, lerp(1.05, 2.35, easeIO(lin(0, 0.65, u))) * (1 - push * 0.38) + 0.55 * push, Math.cos(a) * r], [0, lerp(0.55, 1.25, u), lerp(0, 0.9, push)], lerp(38, 44, push), 0, t, 0.014);
    b.f.set(V(Math.sin(t * 1.35) * 2.2, 1.85 + Math.sin(t * 2.2) * 0.32, Math.cos(t * 1.35) * 1.65), 0.38, t, { yaw: t * 1.35 + 1.6 });
    for (let i = 0; i < 60; i++) { const q = clamp((lt - hash(i) * 1.7) / 1.15); b.st.set(i, hr(i, -2.4, 2.4), 0.2 + q * hr(i + 3, 0.6, 2.6), hr(i + 8, -1.6, 1.6), 0.28 * Math.sin(q * Math.PI), C(0xffe6b0), 1); } b.st.flush();
    p.bloom = 0.82; p.tilt = 0.52 * (1 - push); p.vig = 0.48; p.warm = 0.1;
  } },
  { id: "天空降落", a: sn(11.55), tr: ["page", 0.75], scene: () => descent().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = descent(); applyLook(s.env, { ...DAY, cover: 0.42 }, t, 0.02);
    s.bl.position.set(Math.sin(t * 0.7) * 0.25, lerp(2.9, 1.7, easeOut(u)), 0); s.bl.rotation.z = Math.sin(t * 0.9) * 0.04;
    s.k.stand(t).dir("front").at(0, -2.72, 0.14, 0); s.k.shadow.visible = false;
    if (lt < 1.25) s.k.act("surprise", lt, 1, 0); else s.k.act("wave", t).emote("sparkle");
    [s.b2, s.b3, s.b4].forEach((b, i) => { b.position.set([-8, 8.5, 4.5][i], [2.4, 4.2, -0.8][i] - lt * 0.25, [-12, -15, -22][i]); b.rotation.z = Math.sin(t + i) * 0.04; }); s.near.position.y = lt * 0.9 - 0.9; s.near.position.x = -lt * 0.12;
    s.f.set(V(0.95 + Math.sin(t * 2) * 0.12, -0.05 + Math.sin(t * 3) * 0.1, 0.9), 0.2, t, { yaw: 0.5 }); s.tk.position.set(0.1, -4, 0); dust(s.mo, t, V(0, 0, 0), [10, 6, 6], 0.22, [0xffffff, 0xfff0c0], 0.8, 0.5);
    look(cam, [lerp(1.6, -0.5, easeIO(u)), lerp(-0.6, 0.15, u), lerp(4.6, 6.2, easeIO(u))], [0, lerp(-0.15, 0.55, u), 0], 42, 0.03, t, 0.03); p.bloom = 0.5;
  } },
  { id: "欢迎光临", a: sn(14.72), tr: ["whip", 0.4], scene: () => park().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = parkAt(t); s.G.doors.forEach((d, i) => (d.rotation.y = (i ? -1 : 1) * 1.55 * easeIO(lin(0.35, 1.6, lt))));
    s.conf.pts.visible = s.kid.root.visible = s.f.root.visible = true;
    const z = lerp(16.2, 7.4, easeIO(u));
    s.kid.run(t, (16.2 - z) / 0.82).dir("back").at(0.1, 0, z, Math.PI);
    s.f.set(V(0.9 + Math.sin(t * 3) * 0.2, 1.8 + Math.sin(t * 4) * 0.15, z - 0.6), 0.24, t, { yaw: 0.2, pitch: -1.2 });
    petals(s.conf, t, V(0, 5, z - 4), [13, 10, 12], 0.17, P.PASTEL, -1.2, 0.3); look(cam, [lerp(-1.5, 0.7, easeIO(u)), lerp(0.75, 2.1, easeIO(u)), z + lerp(4.6, 5.2, u)], [0, lerp(3.4, 2.7, u), z - 6], 50, lerp(-0.05, 0.02, u), t, 0.03); p.bloom = 0.5;
  } },
  { id: "旋转木马", a: sn(18.1), scene: () => park().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = parkAt(t); s.kid.root.visible = s.conf.pts.visible = s.f.root.visible = true;
    const h = s.ca.horses[0]; s.kid.root.removeFromParent(); h.add(s.kid.root);
    s.kid.sit(t).dir("front").at(-0.16, -0.14, 0.04); s.kid.shadow.visible = false;
    // 本鲸特色：骑着木马先挥手，随后开心地捧起白米饭干饭！
    if (lt < 2.2) s.kid.act("wave", t).emote("music"); else s.kid.act("eat", t);
    const a = t * 0.55 + lerp(0.42, 0.05, easeIO(u)), r = lerp(5.4, 6.4, u), c = s.ca.root.position;
    look(cam, [c.x + Math.sin(a) * r, lerp(1.7, 2.35, u), c.z + Math.cos(a) * r], [c.x + Math.sin(t * 0.55 + 0.06) * 2.6, 2.15, c.z + Math.cos(t * 0.55 + 0.06) * 2.6], 40, Math.sin(t * 0.9) * 0.03, t, 0.02);
    petals(s.conf, t, V(c.x, 3, c.z), [16, 8, 16], 0.13, [0xffd0dc, 0xffffff, 0xfff0a0], -0.5, 0.7);
    const fp = h.getWorldPosition(V()); s.f.set(fp.add(V(0.5 + Math.sin(t * 2.2) * 0.2, 1.55, 0.2)), 0.22, t, { yaw: a }); p.bloom = 0.55; p.tilt = 0.35;
  } },
  { id: "许愿", a: sn(23.0), tr: ["fly", 0.7], scene: () => field().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = fieldAt(t, { ...DAY, sun: [-0.6, 0.45, -0.55], rimK: 0.9 }); s.kid.root.visible = s.dand.visible = s.seeds.pts.visible = s.wish.pts.visible = true;
    const y0 = fh(0, 2), bw = ss(0.95, 1.4, lt);
    s.kid.stand(t).dir("front").flipTo(1).at(0, y0, 2, 0.4);
    if (lt < 0.65) s.kid.act("idle", t);
    else if (lt < 1.85) s.kid.pose("bow", t);
    else s.kid.act("hop", t).emote("sparkle");
    const dp = V(0.42, y0 + 0.92, 2.32); s.dand.position.copy(dp); s.dand.rotation.z = -0.1;
    const w = C(0xffffff), g = C(0xffe28a);
    for (let i = 0; i < 260; i++) {
      const th = Math.acos(1 - 2 * ((i + 0.5) / 260)), ph = i * 2.4, d0 = hash(i) * 0.8, q = Math.max(0, lt - 1.05 - d0) * bw, e = q * q * 0.7 + q * 0.5;
      s.seeds.set(i, dp.x + Math.sin(th) * Math.cos(ph) * 0.13 + e * hr(i, 0.6, 1.5), dp.y + Math.cos(th) * 0.13 + e * hr(i + 5, 0.1, 0.8) + Math.sin(t * 3 + i) * 0.05 * q, dp.z + Math.sin(th) * Math.sin(ph) * 0.13 + e * hr(i + 9, -0.7, 0.5), 0.075 + 0.05 * Math.min(1, q), w, 0.95);
      if (i < 160) s.wish.set(i, s.seeds.p[i * 3], s.seeds.p[i * 3 + 1], s.seeds.p[i * 3 + 2], 0.26 * ss(0.4, 1.4, q), g, 0.8 * (0.5 + 0.5 * Math.sin(t * 9 + i)));
    }
    s.seeds.flush(); s.wish.flush();
    look(cam, mix3([1.6, y0 + 0.75, 4.3], [0.35, y0 + 0.95, 5.2], easeIO(u)), mix3([0.25, y0 + 0.95, 2.1], [0.6, y0 + 1.25, 2], easeIO(u)), 38, 0, t, 0.02); p.god = 0.3; p.sun = sunUV(cam, s.env); p.bloom = 0.6; p.warm = 0.25;
  } },
  { id: "烂漫田野", a: sn(26.15), scene: () => field().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = fieldAt(t); s.kid.root.visible = s.f.root.visible = s.pt.pts.visible = s.sw.g.visible = true;
    const z = 1 - lt * 3.1, x = Math.sin(z * 0.2) * 0.8;
    s.kid.run(t, lt * 3.4).dir("back").at(x, fh(x, z), z, Math.PI + 0.2);
    s.f.set(V(x + 0.3 + Math.sin(t * 3) * 0.3, fh(x, z) + 1.95 + Math.sin(t * 4) * 0.2, z - 1.3), 0.3, t, { yaw: 0.1, pitch: -1.15 });
    for (let i = 0; i < 60; i++) s.sw.set(i, V(hr(i, -11, 11) + Math.sin(t + i) * 0.6, 0.7 + hash(i + 4) * 2.2 + Math.sin(t * 2 + i) * 0.25, z - 3 - hash(i + 8) * 16), 0.16, i + t * 0.5, t); s.sw.flush();
    petals(s.pt, t, V(x, 1.5, z - 3), [14, 5, 12], 0.12, [0xffe04a, 0xffffff, 0xffb0c0], -0.25, 1.6);
    look(cam, [x + lerp(-0.9, 1.0, easeIO(u)), fh(x, z) + lerp(0.7, 4.2, easeIn(u) * 0.9 + 0.1 * u), z + lerp(3.4, 6.8, easeIO(u))], [x, fh(x, z) + lerp(1.1, 1.0, u), z - lerp(1, 5, u)], 46, lerp(0.05, -0.03, u), t, 0.02); p.bloom = 0.5;
  } },
  { id: "升上高空", a: sn(29.15), tr: ["zoom", 0.5], scene: () => park().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = parkAt(t); const g = ss(2.4, 4.4, lt);
    if (g > 0) {
      const e = s.env.u; const m = (k: "uTop" | "uMid" | "uLow" | "uFog" | "uLit" | "uShade" | "uCloud" | "uCloudD", c: number) => e[k].value.lerp(C(c), g);
      m("uTop", 0x6b7488); m("uMid", 0x99a1b0); m("uLow", 0xcfd3d8); m("uFog", 0xaab0bd); m("uLit", 0xd4d8e2); m("uShade", 0x7d84a0); m("uCloud", 0xc4c8d0); m("uCloudD", 0x7d8598); e.uCover.value = lerp(0.52, 0.78, g);
    }
    s.kid.root.visible = s.f.root.visible = true;
    const w = s.fw, i0 = 5, want = Math.PI * lerp(0.8, 0.5, easeOut(u)); w.place(want, i0, t);
    const cb = w.cabs[i0]; s.kid.root.removeFromParent(); cb.add(s.kid.root);
    s.kid.stand(t).dir("front").at(0, -0.95, 0.14, 0); s.kid.root.scale.setScalar(0.56); s.kid.shadow.visible = false;
    if (lt < 2.4) s.kid.act("wave", t); else s.kid.act("surprise", lt, 1, 2.4);
    const q = cb.position.clone().add(w.root.position); s.f.root.visible = lt < 4.4;
    s.f.set(q.clone().add(V(-0.7 - g * 2.2, 0.25 + g * 1.6 + Math.sin(t * 3) * 0.1, 0.9)), 0.2, t, { yaw: 0.9 });
    look(cam, [q.x + lerp(2.6, -1.1, easeIO(u)), q.y + lerp(-1.8, 0.35, easeIO(u)), q.z + lerp(3.6, 3.0, u)], [q.x + 0.05, q.y - 0.3, q.z], 44, lerp(0.08, 0, u), t, 0.03);
    p.sat = 1.06 - 0.75 * g; p.sel = g; p.vig = 0.32 + g * 0.25;
  } },
  { id: "世界是场考验", a: sn(34.0), tr: ["tear", 0.75], scene: () => exam().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = exam(); applyLook(s.env, GREY, t, 0.01);
    const z = 2.2 - lt * 0.78;
    s.man.walk(t, lt * 1.45).dir("back").at(0, 0, z, Math.PI);
    s.fp.forEach((m, i) => { const q = (t * 0.17 * hr(i, 0.7, 1.3) + hash(i)) % 1; m.position.set(hr(i, -5, 5) + Math.sin(t * 1.4 + i) * 0.7, 8.5 - q * 9, z - hr(i + 6, -2, 13)); m.rotation.set(Math.sin(t * 1.2 + i) * 0.9 - 0.4, i + t * 0.4, Math.cos(t + i) * 0.5); });
    s.big.position.y = 5.2 + Math.sin(t) * 0.1; s.big.rotation.x = 0.14; s.f.set(V(0.8, 1.6 + Math.sin(t * 4) * 0.12, z - 0.3), 0.2, t, { yaw: 0.2 });
    look(cam, mix3([-0.9, 0.5, z + 3.4], [0.5, 1.5, z + 4.6], easeIO(u)), mix3([0, 2.4, z - 4], [0, 2.7, z - 6], u), 52, lerp(-0.09, 0.03, easeIO(u)), t, 0.03); p.sat = 0.25; p.sel = 1; p.vig = 0.6; p.contrast = 1.05;
  } },
  { id: "入场券", a: sn(37.6), scene: () => turn().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = turn(); s.env.u.uTime.value = t; const st = Math.min(1, lt / 1.0), hit = ss(1.35, 1.5, lt);
    const z = lerp(2.4, 1.0, easeOut(st)) + hit * 0.45 * Math.exp(-(lt - 1.4) * 1.2);
    // 本鲸走到闸机前，被红叉弹回后转身抱臂「嘴硬傲娇」(pout)！
    if (lt < 1.0) s.man.walk(t, easeOut(st) * 2.2).dir("back").at(0.87, 0, z, Math.PI);
    else if (lt < 1.38) s.man.stand(t).dir("back").at(0.87, 0, z, Math.PI);
    else if (lt < 1.95) s.man.stand(t).dir("front").act("surprise", lt, 1, 1.38).at(0.87, 0, z, 0);
    else s.man.stand(t).dir("front").pose("pout", t).emote("pout").at(0.87, 0, z, 0);
    s.arms.forEach((a, i) => (a.rotation.z = i === 4 ? 0.35 * Math.sin(Math.max(0, lt - 1.3) * 26) * Math.exp(-Math.max(0, lt - 1.3) * 5) : 0.5));
    s.x1.position.set(0.87, 2.45, 0.4); s.x1.scale.setScalar(lt > 1.4 ? back((lt - 1.4) / 0.3) * (1 + 0.1 * pulse(t, 1)) : 0.001);
    s.f.set(V(1.9, 1.75 + Math.sin(t * 4) * 0.1, 1.5), 0.2, t); dust(s.mo, t, V(0, 2, -4), [12, 6, 10], 0.07, [0xffffff], 0.5);
    look(cam, mix3([-1.4, 0.9, 5.6], [0.2, 1.7, 4.7], easeIO(u)), [0.45, lerp(1.9, 2.0, u), -2], 44, 0, t, 0.02 + 0.12 * hit * Math.exp(-(lt - 1.4) * 5)); p.sat = 0.25; p.sel = 1; p.vig = 0.65; p.bloom = 0.8;
  } },
  { id: "用什么交换", a: sn(40.45), scene: () => scale().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = scale(); applyLook(s.env, { ...GREY, top: 0x5b6070, mid: 0x9298a8, low: 0xd2d5dc, cover: 0.55, near: 16, far: 60 }, t);
    let tilt = -0.34; [0.9, 1.8, 2.7].forEach((h) => (tilt += 0.028 * ss(h, h + 0.2, lt) + 0.03 * Math.sin((lt - h) * 9) * Math.exp(-(lt - h) * 3) * (lt > h ? 1 : 0))); tilt += Math.sin(t * 1.2) * 0.012;
    s.beam.rotation.z = tilt; s.pans.forEach((m, i) => { const x = i ? 4.05 : -4.05; m.position.set(Math.cos(tilt) * x, 6.1 + Math.sin(tilt) * x - 3.35, 0); });
    const pn = s.pans[0].position;
    s.man.stand(t).dir("front").flipTo(1).at(-0.36, 0.13, 0.05, 0.4);
    if (lt < 2.8) s.man.act("point", lt % 0.9, 1, 0);
    else if (lt < 3.65) s.man.pose("pout", t).emote("pout");
    else s.man.act("sad", lt, 1, 3.65);
    s.things.forEach((m, i) => {
      const h = [0.9, 1.8, 2.7][i], q = clamp((lt - h + 0.5) / 0.5), y = 0.22 + (1 - q) * 1.4 + Math.abs(Math.sin(q * 6)) * 0.1 * (1 - q);
      m.visible = lt > h - 0.5;
      m.position.set(pn.x + 0.36 + i * 0.38, pn.y + y, 0.52 - i * 0.32);
      m.rotation.set(0.1 * (1 - q), t * 0.7 * (1 - q) + i * 0.6, 0);
      m.scale.setScalar([0.85, 0.95, 0.78][i]);
    });
    for (let i = 0; i < 60; i++) { const h = [0.9, 1.8, 2.7][i % 3], q = clamp((lt - h) / 0.9); s.pp.set(i, pn.x + 0.6 + hr(i, -1, 1) * q, pn.y + 0.4 + q * hr(i + 2, 0, 1.2), 0.4 + hr(i + 5, -0.6, 0.6) * q, 0.24 * Math.sin(q * Math.PI), C(0xffa850)); } s.pp.flush();
    s.f.set(V(pn.x - 0.9, pn.y + 2.3 + Math.sin(t * 3) * 0.1, 0.5), 0.24, t, { yaw: -0.4 });
    const k = easeIO(lin(0.3, 0.95, u)); look(cam, mix3([-5.6, pn.y + 1.0, 4.8], [1.8, 3.2, 12.6], k), mix3([-3.6, pn.y + 1.15, 0], [0.2, 3.4, 0], k), 40, lerp(0.05, 0, k), t, 0.02); p.sat = 0.25; p.sel = 1; p.vig = 0.55;
  } },
  { id: "哈哈镜", a: sn(45.55), tr: ["whip", 0.35], scene: () => mirrors().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = mirrors(); s.env.u.uTime.value = t;
    const acts = ["wave", "hop", "point", "sway", "pout"] as const;
    s.fr.forEach(({ c }, i) => {
      c.stand(t + i).dir("front"); c.shadow.visible = false;
      const pick = acts[(i + Math.floor(beatPh(t) / 2)) % acts.length];
      if (pick === "pout") c.pose("pout", t); else c.act(pick, t + i * 0.3);
    });
    s.man.stand(t).dir("front").at(0, 0, 0, 0);
    if (lt < 1.8) s.man.act("shiver", t); else s.man.act("sad", lt, 1, 1.8);
    const a = lerp(-0.55, 0.6, easeIO(u)); look(cam, [Math.sin(a) * 4.6, lerp(0.9, 1.7, u), Math.cos(a) * 4.6], [0, 1.25, -0.8], 50, Math.sin(lt * 1.1) * 0.06, t, 0.02);
    s.f.set(V(0.6, 2.3 + Math.sin(t * 3) * 0.12, 0.2), 0.19, t); dust(s.mo, t, V(0, 2.5, 0), [6, 5, 6], 0.05, [0xffffff], 0.7); p.sat = 0.25; p.sel = 1; p.vig = 0.7; p.ca = 0.004; p.bloom = 0.7;
  } },
  { id: "小小屋檐", a: sn(49.2), tr: ["ink", 0.8], scene: () => eave().env.scene, draw: ({ t, u, cam, p }) => {
    const s = eave(); applyLook(s.env, EAVE_GREY, t, 0.01); s.fw.update(t, 0.03);
    s.qing.root.visible = false; s.f.root.visible = true;
    s.man.crouch(t).dir("front").at(-0.42, 0, 0.12, 0.2);
    s.f.set(V(-1.12, 0.75, 0.38), 0.2, t, { rest: 1, pitch: -0.7, yaw: 0.5 });
    look(cam, mix3([2.6, 2.1, 8.4], [0.7, 1.25, 5.2], easeIO(u)), mix3([0.3, 1.9, 0], [-0.2, 1.3, 0], easeIO(u)), 40, 0, t, 0.015);
    s.rain.update(t, V(0, 3, 4.6), 0.6); splash(s.sp, t, V(0, 0, 3.4), 4.5); drips(s, t);
    p.sat = 0.35; p.sel = 0.92; p.drops = 0.5; p.vig = 0.55; p.bloom = 0.75;
  } },
  { id: "伸来的手", a: sn(52.0), scene: () => eave().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = eave(); const come = ss(1.6, 3.2, lt), rise = ss(3.75, 4.5, lt);
    applyLook(s.env, EAVE_GREY, t, 0.012);
    if (come > 0) {
      const e = s.env.u, m = (k: "uTop" | "uMid" | "uLow" | "uFog" | "uLit" | "uShade" | "uCloud" | "uCloudD", c: number) => e[k].value.lerp(C(c), come);
      m("uTop", RAINY.top!); m("uMid", RAINY.mid!); m("uLow", RAINY.low!); m("uFog", RAINY.fog!); m("uLit", RAINY.lit!); m("uShade", RAINY.shade!); m("uCloud", RAINY.cloud!); m("uCloudD", RAINY.cloudDark!);
    }
    s.fw.update(t, 0.03 + 0.1 * come);
    // 本鲸：发抖躲雨 → 震惊抬头 → 嘴硬半秒 → 伸手回应！
    if (lt < 1.75) s.man.crouch(t).dir("front").at(-0.42, 0, 0.12, 0.3);
    else if (lt < 2.65) s.man.stand(t).dir("front").act("surprise", lt, 1, 1.75).at(-0.42, 0, 0.12, 0.3);
    else if (lt < 3.35) s.man.stand(t).dir("front").pose("pout", t).at(-0.42, 0, 0.12, 0.3);
    else s.man.stand(t).dir("front").flipTo(1).pose("offer", t).emote("sparkle").at(-0.36, 0, 0.18, 0.3);
    // 缺角橙蝶飞进雨幕，化作挂着 Claude 工牌却没藏好深蓝鲸尾的「本鲸扮小克」伸出双手
    s.f.root.visible = lt < 1.75; const fk = ss(0.3, 1.7, lt);
    s.f.set(V(lerp(-1.12, 1.05, fk), 0.75 + Math.sin(fk * Math.PI) * 1.1 + fk * 0.4, lerp(0.38, 1.25, fk)), 0.22, t, { yaw: -1 });
    s.qing.root.visible = lt > 1.6; s.qing.wings.visible = lt < 3.1;
    s.qing.stand(t).dir("front").flipTo(-1).at(1.05, 0, 1.25, -1.2);
    if (lt < 2.35) s.qing.act("wave", t); else s.qing.pose("offer", t).emote("heart");
    const gr = back(ss(1.6, 2.2, lt)); s.qing.root.scale.setScalar(Math.max(0.01, gr)); s.qing.wings.scale.setScalar(Math.max(0.01, 1 - ss(2.4, 3.1, lt))); s.qing.fx(t, 1.2);
    for (let i = 0; i < 60; i++) s.drip.set(i, 0, -99, 0, 0); s.drip.flush();
    s.rain.update(t, V(0, 3, 4), 0.55 * (1 - rise * 0.4));
    const cc = C(0xffc060); for (let i = 0; i < 200; i++) { const q = clamp((lt - 1.5 - hash(i) * 0.6) / 1.3), a = i * 2.4, r = q * hr(i, 0.6, 1.9); s.sp.set(i, 1.05 + Math.cos(a) * r, 1.0 + Math.sin(a) * r * 0.9, 1.25 + hr(i + 3, -0.5, 0.5), 0.13 * Math.sin(q * Math.PI), cc, 1); } s.sp.flush();
    const k = easeIO(lin(0.05, 0.75, u)); look(cam, mix3([-1.9, 0.75, 3.3], [-1.35, 1.22, 4.5], k), mix3([-0.3, 0.8, 0], [0.3, 1.02, 0.55], k), 40, 0.03 * (1 - k), t, 0.012);
    p.sat = lerp(0.35, 1.06, come); p.sel = 0.92 * (1 - come); p.vig = 0.5; p.bloom = 0.72 + come * 0.35; p.flash = ss(5.2, 5.58, lt) * 0.85; p.drops = 0.3;
  } },
  { id: "走吧", a: sn(57.62), tr: ["white", 0.5], scene: () => street().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const x = 4 + lt * 3.1; const s = streetAt(t, x, lt * 3.15);
    s.man.dir("side").flipTo(1).at(x - 0.56, 0, 0.42, Math.PI / 2);
    s.qing.dir("side").flipTo(1).at(x + 0.58, 0, -0.22, Math.PI / 2);
    footSplash(s.foot, t, x, 0.1);
    s.f.set(V(x + 1.9, 2.0 + Math.sin(t * 4) * 0.2, 0.2), 0.24, t, { yaw: -1.6, pitch: -1.2 });
    look(cam, [x + lerp(3.4, -1.0, easeIO(u)), lerp(0.55, 1.65, easeIO(u)), lerp(4.0, 6.2, easeIO(u))], [x + lerp(0.1, 0.8, u), 1.15, 0], 44, lerp(-0.06, 0.03, u), t, 0.045);
    s.rain.update(t, V(x, 3, 1.5)); p.drops = 0.35; p.bloom = 0.65;
  } },
  { id: "放肆奔跑", a: sn(62.2), scene: () => street().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const x = 22 + lt * 3.35, s = streetAt(t, x, lt * 3.45), jt = lt - 3.55, j = clamp(jt / 1.05), air = jt > 0 && jt < 1.05;
    if (air) { s.man.jump(t, j).dir("front").emote("sparkle"); s.qing.jump(t, j).dir("front").emote("sparkle"); }
    else { s.man.dir("side").flipTo(1); s.qing.dir("side").flipTo(1); }
    s.man.at(x - 0.38, 0, 0.58, Math.PI / 2);
    s.qing.at(x + 0.52, 0, -0.45, Math.PI / 2);
    const land = jt > 1.0 ? jt - 1.0 : -1;
    footSplash(s.foot, t, x + 0.1, 0.08, land > 0 ? 1.4 : 0.9);
    const lx = 22 + 4.55 * 3.35;
    if (land > 0 && land < 1) {
      const c = C(0xffffff);
      for (let i = 0; i < 160; i++) { const a = (i / 160) * TAU, v = hr(i, 1.4, 3.4), q = land * 1.1; s.foot.set(i, lx + Math.cos(a) * v * q, Math.max(0, hr(i + 4, 2.4, 5) * q - 5.6 * q * q), Math.sin(a) * v * q, 0.17 * (1 - land * 0.7), c, 1 - land); }
      s.foot.flush();
    }
    s.cr.visible = land > 0; s.cr.position.set(lx, 0.03, 0); s.cr.scale.setScalar(0.3 + Math.max(0, land) * 3.4);
    s.f.set(V(x + 0.9, 2.4 + Math.sin(t * 4) * 0.15, 0.1), 0.24, t, { yaw: -1.6, pitch: -1.2 });
    const k = easeIO(u); look(cam, [x + lerp(4.2, 2.2, k), lerp(0.55, 1.05, k), lerp(4.1, 3.3, k)], [x + 0.15, 1.1 + (air ? Math.sin(j * Math.PI) * 0.45 : 0), 0.05], 45, lerp(0.06, -0.04, k), t, 0.045 + (land > 0 ? 0.12 * Math.exp(-land * 5) : 0));
    s.rain.update(t, V(x + 1.5, 3, 0)); p.drops = 0.35 + (land > 0 ? 0.55 * Math.exp(-land * 1.5) : 0); p.bloom = 0.65;
  } },
  { id: "小小地球", a: sn(68.05), tr: ["drop", 0.8], scene: () => planet().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = planetAt(t, { ...RAINY, top: 0x3f7fd4, mid: 0x7fc4ec, low: 0xe8f4f0, lit: 0xf6f8ff, fog: 0xa8d4f0, near: 26, far: 80, cover: 0.55 });
    s.rain.lines.visible = true; s.rain.update(t, V(0, 0, 3), 0.4); s.moon.visible = false;
    const k = easeIO(u); look(cam, mix3([1.8, 1.2, 6.2], [4.2, -1.6, 15.2], k), mix3([0.1, 0.85, 0], [0, -3.9, 0], k), 44, lerp(0, -0.35, k) + Math.sin(lt) * 0.025, t, 0.028);
    p.drops = 0.2; p.bloom = 0.5;
  } },
  { id: "天真而伟大", a: sn(74.0), tr: ["zoom", 0.5], scene: () => coaster().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = rideAt(lt, 0.03, 0.042 + 0.0025 * lt, { ...DAY, cover: 0.45 }); s.env.u.uTime.value = t;
    const fr = lt < 2.9;
    if (fr) { s.man.dir("front").act("hop", t); s.qing.dir("front").act("wave", t); }
    else { s.man.dir("back"); s.qing.dir("back"); }
    s.f.set(s.q.clone().addScaledVector(s.d, 1.7).add(V(0.5, 1.5 + Math.sin(t * 5) * 0.15, 0)), 0.24, t, { yaw: 0, pitch: -1.2 });
    for (let i = 0; i < 70; i++) s.sw.set(i, s.q.clone().addScaledVector(s.d, hr(i, -6, 22)).add(V(hr(i + 3, -8, 8), hr(i + 6, -1, 5) + Math.sin(t * 2 + i) * 0.4, 0)), 0.2, i, t); s.sw.flush();
    dust(s.mo, t, s.q, [18, 10, 24], 0.2, [0xffffff, 0xfff0b0], 0.7);
    const side = V(0, 1, 0).cross(s.d).normalize(), k = easeIO(u);
    const c = fr ? s.q.clone().addScaledVector(s.d, lerp(3.4, 2.7, lt / 2.9)).addScaledVector(side, lerp(1.6, -1.0, easeIO(lt / 2.9))).add(V(0, 1.15, 0)) : s.q.clone().addScaledVector(s.d, -3.4).addScaledVector(side, lerp(-2.4, 1.4, k)).add(V(0, 2.5, 0));
    look(cam, c, fr ? s.q.clone().add(V(0, 1.15, 0)) : s.q.clone().addScaledVector(s.d, 6), fr ? 46 : 62, Math.sin(lt * 1.6) * 0.09, t, 0.05); p.bloom = 0.55; p.ca = fr ? 0.0015 : 0.004;
  } },
  { id: "一束日光", a: sn(79.5), tr: ["fade", 0.6], scene: () => beamS().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = beamS(), sun = ss(0.6, 3.2, lt);
    applyLook(s.env, { ...DUSK, cover: lerp(0.8, 0.5, sun), sunSize: 0.05 * sun, rimK: 0.3 + sun, low: 0xffc89a }, t, 0.015);
    s.fw.update(t, 0.1, 1);
    // 天台放晴日光里，本鲸和本鲸扮小克并肩捧着热腾腾的白米饭干饭 → 对视招手欢笑
    s.man.stand(t).dir("front").at(-0.58, 0.1, 0.78, 0.1);
    s.qing.stand(t).dir("front").at(0.58, 0.1, 0.78, -0.1);
    if (lt < 3.1) { s.man.act("eat", t); s.qing.act("eat", t + 0.25); }
    else { s.man.act("wave", t).emote("heart"); s.qing.act("wave", t + 0.2).emote("sparkle"); }
    s.rain.update(t, V(0, 2, 1), 0.4 * (1 - sun)); s.rays.forEach((m, i) => ((m.material as THREE.ShaderMaterial).uniforms.uAlpha.value = 0.13 * sun * (0.6 + 0.4 * Math.sin(t * 0.8 + i * 1.4))));
    dust(s.mo, t, V(0, 1.2, 1), [7, 4, 4], 0.06, [0xffe0a0, 0xffffff], 0.9 * sun, 0.15);
    for (let i = 0; i < 46; i++) s.sw.set(i, V(hr(i, -9, 9) + Math.sin(t * 0.7 + i), -1 + ((hash(i) * 8 + t * 0.6) % 8), -4 - hash(i + 3) * 8), 0.2 * sun, i + t, t); s.sw.flush();
    s.f.root.visible = false;
    const k = easeIO(u); look(cam, mix3([-1.6, 1.15, 3.8], [0.5, 1.55, 6.9], k), mix3([-0.15, 1.05, 0.8], [0, 1.45, 0], k), 40, 0, t, 0.015); p.god = 0.26 * sun; p.sun = sunUV(cam, s.env); p.bloom = 0.5; p.warm = 0.25 * sun;
  } },
  { id: "夜场开灯", a: sn(85.25), tr: ["fly", 0.8], scene: () => park().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = parkAt(t, 1); s.fwk.pts.visible = s.glow.pts.visible = s.man.root.visible = s.qing.root.visible = true;
    // 夜游背影：蓝鲸尾与橘藏青渐变鲸尾一左一右迈向烟花盛开的乐园
    s.man.walk(t, lt * 1.65).dir("back").at(-0.54, 0, 6.6 - lt * 0.82, Math.PI);
    s.qing.walk(t, lt * 1.65 + 0.5).dir("back").at(0.58, 0, 6.4 - lt * 0.82, Math.PI);
    const b = 85.28; fireworks(s.fwk, t, [[b + 1.42, -6, 15, -26, 6, 0xff9a5a], [b + 2.13, 7, 13, -26, 5, 0x7ad8ff], [b + 2.84, 0, 17, -30, 7.5, 0xffd86a], [b + 4.26, -11, 13, -28, 5.5, 0xff8ac0], [b + 4.97, 10, 16, -28, 6.5, 0xb0a0ff], [b + 5.68, -2, 14, -26, 6.5, 0xff7a4a]]);
    dust(s.glow, t, V(0, 2.5, 2), [16, 6, 16], 0.12, [0xffd890, 0xff9ac0, 0x9ad8ff], 0.7);
    look(cam, mix3([1.4, 1.0, 10.6], [-1.0, 4.4, 10.9], easeIO(u)), mix3([0, 3.6, -4], [0, 5.6, -10], easeIO(u)), 50, 0, t, 0.02); p.bloom = 1.0; p.bar = 0.09 * ss(0.3, 1.4, lt); p.vig = 0.45;
  } },
  { id: "夜色木马", a: sn(92.35), scene: () => park().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = parkAt(t, 1); s.glow.pts.visible = s.man.root.visible = s.qing.root.visible = true;
    const hs = s.ca.horses;
    [[s.man, hs[0]], [s.qing, hs[1]]].forEach(([c, h], i) => {
      const q = c as Char; q.root.removeFromParent(); (h as THREE.Group).add(q.root);
      q.sit(t).dir("front").at(-0.16, -0.14, 0.04); q.root.scale.setScalar(0.82); q.shadow.visible = false;
      q.act(i ? "wave" : "sway", t).emote(i ? "sparkle" : "music");
    });
    const w = t * 0.55, c = s.ca.root.position, a = w + 0.4 + lerp(0.4, 0.12, easeIO(u)), r = lerp(6.8, 5.2, easeIO(u));
    look(cam, [c.x + Math.sin(a) * r, lerp(1.2, 2.3, u), c.z + Math.cos(a) * r], [c.x + Math.sin(w + 0.4) * 2.4, 2.25, c.z + Math.cos(w + 0.4) * 2.4], 42, 0.04 * Math.sin(lt), t, 0.02);
    dust(s.glow, t, V(c.x, 2.5, c.z), [14, 6, 14], 0.11, [0xffd890, 0xff9ac0, 0x9ad8ff], 0.8); p.bloom = 1.0; p.bar = 0.09; p.vig = 0.45; p.tilt = 0.4;
  } },
  { id: "蝶群过境", a: sn(98.0), tr: ["ink", 0.8], scene: () => park().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = parkAt(t, 1); s.sw.g.visible = s.glow.pts.visible = s.man.root.visible = s.qing.root.visible = true;
    const w = s.fw, i0 = 3, want = lerp(1.2, 1.62, u); w.place(want, i0, t);
    const cb = w.cabs[i0];
    [[s.man, -0.24], [s.qing, 0.24]].forEach(([q, x], i) => {
      const c = q as Char; c.root.removeFromParent(); cb.add(c.root);
      c.stand(t).dir("front").at(x as number, -0.95, 0.12, 0); c.root.scale.setScalar(0.5); c.shadow.visible = false;
      if (i === 0) c.act(lt < 1.8 ? "surprise" : "wave", lt); else c.act("wave", t);
    });
    const q = cb.position.clone().add(w.root.position);
    for (let i = 0; i < 90; i++) { const k = (hash(i) + lt * 0.14) % 1; s.sw.set(i, V(q.x + lerp(-13, 12, k) + Math.sin(i) * 1.2, q.y - 3.4 + hash(i + 7) * 5 + Math.sin(k * 5 + i) * 0.8 + k * 1.6, q.z - 4 + hash(i + 2) * 7.4 * (i % 4 ? 0.45 : 1)), 0.22 + 0.16 * hash(i + 1), -1.4, t); } s.sw.flush();
    dust(s.glow, t, q, [14, 7, 9], 0.1, [0xffc070, 0xffe0a0], 0.8);
    look(cam, [q.x + lerp(-2.2, 1.9, easeIO(u)), q.y + lerp(-0.6, 0.6, u), q.z + lerp(3.4, 5.6, easeIO(u))], [q.x, q.y - 0.25, q.z - 1], 46, 0, t, 0.02);
    p.bloom = 1.0; p.bar = 0.09; p.vig = 0.5; const fd = ss(4.6, 5.6, lt); p.sat = 1.06 - 0.85 * fd; p.sel = fd;
  } },
];

function drips(s: { drip: Motes }, t: number) { const c = C(0xf0faff); for (let i = 0; i < 60; i++) { const q = (t * 0.8 + hash(i)) % 1; s.drip.set(i, -1.8 + (i % 13) * 0.3, 2.55 - 2.6 * q * q, 0.82, 0.24, c, 0.8); } s.drip.flush(); }
function streetAt(t: number, x: number, ph = beatPh(t)) { const s = street(); applyLook(s.env, RAINY, t, 0.02); s.fw.update(t, 0.2); s.man.run(t, ph); s.qing.run(t, ph + 0.5); splash(s.sp, t, V(x, 0, 0), 7); s.cr.visible = false; return s; }
export function planetAt(t: number, l: Look) {
  const s = planet(); applyLook(s.env, l, t, 0.02);
  // 星球逆时针绕 Z 轴转动，顶部地面向左滚动，两人踩着步点并肩向右奔跑！
  s.g.rotation.z = t * 0.48; s.cl.rotation.z = t * 0.22; s.fw.update(t, 0.8);
  s.man.run(t, t * 2.85).dir("side").flipTo(1).at(-0.48, 0.02, 0.3, Math.PI / 2);
  s.qing.run(t, t * 2.85 + 0.5).dir("side").flipTo(1).at(0.56, 0.02, -0.25, Math.PI / 2);
  s.f.set(V(0.1, 2.35 + Math.sin(t * 4) * 0.12, 0.7), 0.24, t, { yaw: -1.5, pitch: -1.2 });
  dust(s.mo, t, V(0, -2, 0), [18, 16, 14], 0.2, [0xffffff, 0xfff0b0], 0.6); footSplash(s.foot, t, 0, 0);
  return s;
}
void CYAN; void PINK; void circle;
export const bookOpen = bookAt;
