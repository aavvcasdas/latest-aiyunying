// 第二幕：破茧 → 碎裂 → 风暴与巨鲸 → 崩塌 → 晚霞 → 手捧鲜花 → 接住破碎的雨点
import * as THREE from "three";
import { B, C, Env, Look, M, Motes, Rain, V, back, canvasTex, clamp, easeIO, easeIn, easeOut, hash, hr, lerp, pulse, sign, ss, wob, TAU } from "./core";
import { CYAN, Char, Fly, ORANGE, PAPER, PINK, Swarm, blob, wingTex } from "./chars";
import * as P from "./props";
import type { Shot } from "./film";
import { applyLook, beatPh, dust, fireworks, look, memo, mix3, petals, sn, sunUV } from "./util";
import { DAY, DUSK, GREY, NIGHT, RAINY, fh, fieldAt, hold, parkAt, planetAt, rideAt, splash, book, bookOpen, field, park, coaster } from "./shotsA";

const lin = (a: number, b: number, t: number) => clamp((t - a) / (b - a));
const STORM: Look = { sun: [0.3, 0.7, 0.5], lit: 0xd4e4ff, shade: 0x4c5cae, rim: 0xffd0a0, rimK: 0.9, fog: 0x4a62b0, near: 16, far: 70, top: 0x1c2a6e, mid: 0x3f5ab4, low: 0x9cc0ee, cloud: 0x8ea4dc, cloudDark: 0x34458e, cover: 0.7, sunSize: 0, sunCol: 0xd8e8ff, stars: 0, ink: 0x10163e };
const SPACE: Look = { sun: [-0.4, 0.55, 0.6], lit: 0xccd0ff, shade: 0x5450a8, rim: 0xffb088, rimK: 0.9, fog: 0x2c2c78, near: 14, far: 70, top: 0x0c0f38, mid: 0x2a2872, low: 0x7a4f9e, cloud: 0x5a4fa8, cloudDark: 0x2c2a70, cover: 0.3, sunSize: 0, sunCol: 0xffb8d0, stars: 1.2, ink: 0x0c0d30 };
const SUNSET: Look = { sun: [0, 0.09, -1], lit: 0xffd2b0, shade: 0x8a74c4, rim: 0xffd890, rimK: 1.1, fog: 0xffb49a, near: 16, far: 90, top: 0x5560c8, mid: 0xe08fc0, low: 0xffc27a, cloud: 0xffe0b8, cloudDark: 0xb884cc, cover: 0.55, sunSize: 0.12, sunCol: 0xffe6a0, stars: 0.25, ink: 0x3a2050 };
const MORN: Look = { ...DAY, sun: [-0.5, 0.42, -0.62], lit: 0xfff2dc, shade: 0x9aa0dc, rim: 0xfff0b8, rimK: 1, top: 0x4fb0e4, mid: 0x9fe0ea, low: 0xfff2c8, fog: 0xd8f2e4, sunSize: 0, cover: 0.48 };

/* ================= 茧 ================= */
const cocoon = memo(() => {
  const env = new Env({ ...GREY, near: 5, far: 24 });
  const br = new B(), cv = new THREE.CatmullRomCurve3([V(-6, 1.6, -0.6), V(-3, 2.3, -0.2), V(0, 2.2, 0), V(2.6, 2.7, -0.2), V(6, 2.4, -1)]); br.add(new THREE.TubeGeometry(cv, 40, 0.1, 8), 0x8d8f9c);
  for (let i = 0; i < 11; i++) { const p = cv.getPoint(0.08 + i * 0.085), s = i % 2 ? 1 : -1; br.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p, p.clone().add(V(0.35, s * 0.4, 0.1)), p.clone().add(V(0.8, s * 0.55, 0.2))]), 8, 0.03, 5), 0x8d8f9c); for (let k = 0; k < 5; k++) { const q = p.clone().add(V(0.8 + Math.cos(k * 1.256) * 0.11, s * 0.55 + Math.sin(k * 1.256) * 0.11, 0.2)); br.ball(0.085, 0xf0f1f4, M(q, [1, 1, 0.4]), 0xd4d7e0, 8); } br.ball(0.05, 0xc0c3d0, M(p.clone().add(V(0.8, s * 0.55, 0.24))), undefined, 6); }
  env.add(env.mesh(br.build(), 0.01, { sway: 0.004 }));
  const half = (s: number) => { const g = new THREE.LatheGeometry([[0.001, -0.62], [0.12, -0.56], [0.22, -0.36], [0.255, -0.05], [0.22, 0.25], [0.1, 0.48], [0.03, 0.58]].map((q) => new THREE.Vector2(q[0], q[1])), 14, s > 0 ? 0 : Math.PI, Math.PI); const b = new B().add(g, 0xb4b6c0, undefined, { col2: 0xe2e4ea }); for (let i = 0; i < 6; i++) b.add(new THREE.TorusGeometry(0.235 - Math.abs(i - 2.5) * 0.02, 0.012, 5, 14, Math.PI), 0x8e909e, M([0, -0.32 + i * 0.12, 0], 1, [Math.PI / 2, 0, s > 0 ? -Math.PI / 2 : Math.PI / 2])); return env.mesh(b.build(), 0.008, { side: THREE.DoubleSide }); };
  const pod = new THREE.Group(), L = half(1), R = half(-1); pod.add(L, R); pod.position.set(0, 1.5, 0.05); env.add(pod);
  const glow = new THREE.Mesh(new B().ball(0.17, 0xffa030, M([0, 0, 0], [0.8, 2.2, 0.8]), undefined, 14).build(), env.mat({ glow: 1.4, noFog: true })); pod.add(glow);
  env.add(P.clouds(env, 8, (i) => [V(hr(i, -10, 10), hr(i + 2, -2, 5), -9), 1.6], 9, [0xdcdfe6, 0xb0b5c4]));
  const f = new Fly(env, PAPER, true, false, 0.5); env.add(f.root); const mo = new Motes(200, "soft"), st = new Motes(140, "star"); env.add(mo.pts, st.pts); const rain = new Rain(260, V(9, 6, 7), 0.25); env.add(rain.lines);
  return { env, pod, L, R, glow, f, mo, st, rain };
});

/* ================= 碎镜 / 拼合 ================= */
const shatter = memo(() => {
  const env = new Env({ ...GREY, top: 0x14162a, mid: 0x25283e, low: 0x3e4260, cover: 0, stars: 0.25, fog: 0x25283e, near: 6, far: 30, lit: 0xe6eaf8, shade: 0x5a608a });
  const N = 150, geos = [0, 1, 2].map((k) => { const s = new THREE.Shape(); const n = 4 + k; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, r = 0.12 + 0.16 * hash(i * 3 + k * 9); i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return new B().add(new THREE.ExtrudeGeometry(s, { depth: 0.018, bevelEnabled: false }), 0xffffff).build(); });
  const ims = geos.map((g) => { const im = new THREE.InstancedMesh(g, env.mat({ glow: 0.35, side: THREE.DoubleSide }), N / 3), ik = new THREE.InstancedMesh(g, env.ink(0.006), N / 3); ik.instanceMatrix = im.instanceMatrix; for (let i = 0; i < N / 3; i++) im.setColorAt(i, C(0xffffff)); im.frustumCulled = ik.frustumCulled = false; env.add(im, ik); return im; });
  const W: { p: THREE.Vector3; c: THREE.Color }[] = [];
  for (let i = 0; W.length < N && i < 9000; i++) {
    const s = hash(i) > 0.5 ? 1 : -1, x = hash(i * 3 + 1) * 4.2, y = hash(i * 7 + 2) * 6 - 3;
    const a = { x: x - 2.1, y: y - 1.05 }, c = Math.cos(0.62), sn2 = Math.sin(0.62), ax = c * a.x + sn2 * a.y, ay = -sn2 * a.x + c * a.y;
    const up = (ax / 2.1) ** 2 + (ay / 1.12) ** 2 < 1, bx = x - 1.4, by = y + 1.25, dn = (0.8 * bx - 0.6 * by) ** 2 / 1.7 + (0.6 * bx + 0.8 * by) ** 2 / 0.85 < 1;
    if (!up && !dn) continue;
    if (W.some((w) => Math.hypot(w.p.x - s * (x + 0.25), w.p.y - y) < 0.27)) { if (i < 7000) continue; }
    const d = Math.hypot(x, y) / 4.4;
    W.push({ p: V(s * (x + 0.25), y, 0), c: new THREE.Color().setHSL((0.11 + 1 - d * (dn && !up ? 0.5 : 0.62)) % 1, 0.82, 0.66 + 0.08 * hash(i)) });
  }
  while (W.length < N) W.push({ p: V(0, 0, 0), c: C(0xffc060) });
  const man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(man.root, qing.root); const f = new Fly(env, PAPER, true); env.add(f.root);
  const mo = new Motes(220, "star"), so = new Motes(160); env.add(mo.pts, so.pts);
  const disc = env.mesh(new B().add(new THREE.CylinderGeometry(3.4, 3.2, 0.16, 48), 0x4c5278, M([0, -0.08, 0]), { col2: 0x8088b8 }).build(), 0.012); env.add(disc);
  const tapes = [...Array(7)].map(() => { const m = env.mesh(new B().box(0.5, 0.13, 0.012, 0xffc860).build(), 0.005, { glow: 0.5 }); env.add(m); return m; });
  const rays = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, a: { value: 0 } }, vertexShader: "varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;uniform float t,a;void main(){float g=atan(v.y,v.x),r=length(v);float s=smoothstep(.1,.9,sin(g*14.+t*.5)*.5+.5)*.6+smoothstep(.2,.9,sin(g*9.-t*.3)*.5+.5)*.4;vec3 c=.6+.4*cos(6.28*(vec3(0.,.33,.67)+g/6.28*2.+r*2.-t*.1));gl_FragColor=vec4(c,s*a*smoothstep(.5,.05,r));}" })); rays.position.set(0, 1.6, -3); env.add(rays);
  return { env, ims, W, N, man, qing, f, mo, so, tapes, rays, disc };
});
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = V(), _c = new THREE.Color(), WH = C(0xdfe8ff);
function shards(s: ReturnType<typeof shatter>, t: number, burst: number, gather: number, center: THREE.Vector3, sc: number, flap = 0) {
  for (let i = 0; i < s.N; i++) {
    const th = Math.acos(1 - 2 * hash(i + 0.5)), ph = i * 2.4, r = burst * hr(i + 3, 0.8, 4.6), w = s.W[i];
    const k = easeIO(clamp(gather * 1.6 - hash(i + 11) * 0.6));
    const a = V(Math.sin(th) * Math.cos(ph) * r * 1.35, 1.5 + Math.cos(th) * r * 0.8 + Math.sin(t * 0.8 + i) * 0.12, Math.sin(th) * Math.sin(ph) * r * 0.9 + 0.3);
    const fa = flap * Math.sign(w.p.x), b = V(w.p.x * sc * Math.cos(fa), w.p.y * sc, -Math.abs(w.p.x) * sc * Math.sin(Math.abs(fa))).add(center);
    if (a.z > 0.7) a.z = 0.7 - (a.z - 0.7) * 0.8; if (a.z > -0.9 && Math.abs(a.x) < 1.35 && a.y < 2.6) a.x = (a.x < 0 ? -1 : 1) * (1.35 + Math.abs(a.x) * 0.9);
    a.lerp(b, k); a.y += Math.sin(k * Math.PI) * 0.7;
    _e.set((t * hr(i, -1, 1) + i) * (1 - k), (t * hr(i + 5, -1.2, 1.2) + i) * (1 - k) - fa * k, i * 1.3); _q.setFromEuler(_e);
    const z = lerp(hr(i, 0.45, 1.3), 1.32 * sc * 1.35, k); _m.compose(a, _q, _s.set(z, z, z));
    const im = s.ims[i % 3], id = Math.floor(i / 3); im.setMatrixAt(id, _m); im.setColorAt(id, _c.copy(WH).lerp(w.c, k));
  }
  s.ims.forEach((m) => { m.instanceMatrix.needsUpdate = true; m.instanceColor!.needsUpdate = true; });
}

/* ================= 风暴里的纸船与图腾巨鲸 ================= */
const sea = (x: number, z: number, t: number, k = 1) => (Math.sin(x * 0.34 + t * 1.5) * 0.75 + Math.sin(z * 0.42 - t * 1.25 + x * 0.12) * 0.7 + Math.sin(x * 0.9 + z * 0.7 + t * 2.3) * 0.18) * k;
const ocean = memo(() => {
  const env = new Env(STORM); const g = new THREE.PlaneGeometry(90, 90, 100, 100).rotateX(-Math.PI / 2); g.translate(0, 0, -22); const geo = new B().add(g, 0x3f7fd8).build(); const mt = env.mat();
  mt.vertexShader = `attribute vec3 color;varying vec3 vC,vN,vW,vV;varying vec2 vU;uniform float uTime;float S(vec2 p){float t=uTime;return sin(p.x*.34+t*1.5)*.75+sin(p.y*.42-t*1.25+p.x*.12)*.7+sin(p.x*.9+p.y*.7+t*2.3)*.18;}
  void main(){vec4 w=modelMatrix*vec4(position,1.);float h=S(w.xz);float e=.15;vec3 n=normalize(vec3(h-S(w.xz+vec2(e,0.)),e,h-S(w.xz+vec2(0.,e))));w.y+=h;vU=uv;float f=smoothstep(1.32,1.62,h+.12*sin(w.x*4.+w.z*3.));vC=mix(mix(vec3(.13,.27,.66),vec3(.36,.68,.95),smoothstep(-1.2,1.2,h)),vec3(.95,.99,1.),f);vN=n;vW=w.xyz;vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const sm = new THREE.Mesh(geo, mt); sm.frustumCulled = false; env.add(sm);
  const bt = new THREE.Group(); const v = [V(-1.9, 1.0, 0), V(1.9, 1.0, 0), V(0, 0.75, 0.85), V(0, 0.75, -0.85), V(-1.0, -0.25, 0), V(1.0, -0.25, 0), V(0, 1.75, 0)]; const tri = [[0, 4, 2], [4, 5, 2], [5, 1, 2], [0, 3, 4], [4, 3, 5], [5, 3, 1]], ps: number[] = []; tri.forEach((q) => q.forEach((i) => ps.push(v[i].x, v[i].y, v[i].z))); const hg = new THREE.BufferGeometry(); hg.setAttribute("position", new THREE.Float32BufferAttribute(ps, 3)); hg.computeVertexNormals(); bt.add(env.mesh(new B().add(hg, 0xffd34d, undefined, { col2: 0xfff0b0 }).build(), 0.016, { side: THREE.DoubleSide }));
  const mast = env.mesh(new B().cyl(0.035, 0.035, 2.6, 0xc89058, M([-1.08, 1.55, -0.2]), 6).build(), 0.01); bt.add(mast); const sl = P.ticket(env, 1.7); sl.position.set(-1.08, 2.2, -0.16); sl.rotation.z = Math.PI / 2; bt.add(sl); env.add(bt);
  const man = new Char(env, "man"), qing = new Char(env, "qing"); bt.add(man.root, qing.root); const rain = new Rain(1300, V(16, 10, 14), 0.8); env.add(rain.lines);
  const fw = new P.Ferris(env, 6, 1); fw.root.position.set(-13, -3.2, -26); fw.root.rotation.z = 0.14; const ca = new P.Carousel(env); ca.root.position.set(12, -1.4, -19); ca.root.rotation.z = -0.13; env.add(fw.root, ca.root); const G = P.gate(env); G.g.position.set(1, -2.4, -31); G.g.rotation.z = 0.05; env.add(G.g);
  const f = new Fly(env); env.add(f.root); const sp = new Motes(260), bolt = new THREE.Mesh(new B().add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 18, 0), V(-1.2, 13, 0), V(0.6, 11.5, 0), V(-0.8, 6, 0), V(0.4, 4.5, 0), V(-0.6, -1, 0)], false, "catmullrom", 0), 40, 0.09, 4), 0xffffff).build(), env.mat({ glow: 2, noFog: true })); bolt.position.set(6, 0, -38); env.add(sp.pts, bolt);
  // 呼应本鲸本体的深海蓝大鲸鱼腾空跃浪
  const wb = new B(), wg = new THREE.SphereGeometry(1, 28, 18), wp = wg.attributes.position as THREE.BufferAttribute; for (let i = 0; i < wp.count; i++) { const x = wp.getX(i), k = x < 0 ? 1 - 0.86 * Math.pow(-x, 1.5) : 1 - 0.08 * x; wp.setXYZ(i, x * 5, wp.getY(i) * 1.7 * k + (x < 0 ? x * x * 0.9 : 0), wp.getZ(i) * 1.7 * k); } wg.computeVertexNormals(); wb.add(wg, 0xe4f4ff, undefined, { col2: 0x2d66d4 }); for (const s of [-1, 1]) { wb.ball(0.13, 0x1a2358, M([3.3, 0.1, s * 1.32]), undefined, 10).ball(0.05, 0xffffff, M([3.38, 0.17, s * 1.42]), undefined, 6); wb.ball(1, 0x2d66d4, M([1.2, -0.9, s * 1.9], [0.55, 0.13, 1.35], [s * 0.5, s * 0.4, 0]), undefined, 12); wb.ball(1, 0x2d66d4, M([-5.3, 1.15, s * 0.8], [0.6, 0.12, 1.0], [0, s * 0.6, 0]), undefined, 12); } const whale = env.mesh(wb.build(), 0.025); env.add(whale);
  return { env, bt, sl, man, qing, rain, fw, ca, f, sp, bolt, whale };
});

/* ================= 伞下飞行 ================= */
const umbrella = memo(() => {
  const env = new Env(STORM); const b = new B(), n = 12; for (let i = 0; i < n; i++) b.add(new THREE.SphereGeometry(1.35, 4, 7, (i / n) * TAU, TAU / n, 0, 1.15), i % 2 ? 0xff7a3a : 0x3b84dc, M([0, 0, 0], [1, 0.72, 1])); b.cyl(0.028, 0.028, 2.0, 0xfff4e0, M([0, -0.05, 0]), 6).add(new THREE.TorusGeometry(0.13, 0.03, 6, 12, Math.PI), 0xff7a3a, M([0.13, -1.05, 0], 1, [Math.PI, 0, 0])).ball(0.06, 0xffffff, M([0, 1.0, 0]), undefined, 8); const um = env.mesh(b.build(), 0.013, { side: THREE.DoubleSide }); env.add(um);
  const man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(man.root, qing.root); qing.wings.visible = true; const rain = new Rain(1300, V(16, 12, 14), 0.75), mo = new Motes(260); env.add(rain.lines, mo.pts);
  env.add(P.clouds(env, 60, (i) => [V(hr(i, -26, 26), hr(i + 7, -12, -5), hr(i + 3, -45, 6)), hr(i, 1.6, 3.6)], 6, [0x9cb4e8, 0x4a5ca8])); const cm = P.clouds(env, 26, (i) => [V((i % 2 ? 1 : -1) * hr(i, 6, 20), hr(i + 7, -5, 9), hr(i + 3, -30, -6)), hr(i, 0.8, 2)], 16, [0xa8c0f0, 0x5468b4]); env.add(cm);
  const f = new Fly(env); env.add(f.root); const others = [...Array(9)].map(() => { const g = new THREE.Group(), m = um.clone(); g.add(m); env.add(g); return g; }); const sw = new Swarm(env, 60, ORANGE, 1); env.add(sw.g);
  return { env, um, man, qing, rain, mo, cm, f, others, sw };
});

/* ================= 巨人 ================= */
const giants = memo(() => {
  const env = new Env({ ...RAINY, near: 22, far: 95 }); env.add(P.hills(env, (x, z) => ss(-22, -46, z) * (6 + Math.sin(x * 0.2) * 1.5) - 0.01, 120, 60, 0x6fc89a, 0xa8e8a8, -30));
  const hs: THREE.Matrix4[] = [], hc: THREE.Color[] = [], tm: THREE.Matrix4[] = []; for (let i = 0; i < 420; i++) { const x = hr(i, -26, 26), z = hr(i + 9, -34, 8); if (Math.abs(z) < 1.8 || (z > 1 && x > -3.4 && x < 5.6)) continue; (i % 3 ? hs : tm).push(M([x, 0, z], i % 3 ? hr(i, 0.2, 0.36) : hr(i, 0.2, 0.34), [0, Math.floor(hash(i) * 4) * 1.57, 0])); } for (let i = 0; i < 230; i++) { const x = hr(i + 400, -5, 8), z = hr(i + 500, 0.95, 7); (i % 4 === 0 ? hs : tm).push(M([x, 0, z], i % 4 === 0 ? hr(i, 0.075, 0.11) : hr(i, 0.07, 0.12), [0, Math.floor(hash(i) * 4) * 1.57, 0])); } hs.forEach((_, i) => hc.push(C([0xffffff, 0xffd8e0, 0xd8e8ff, 0xffe8c0][i % 4]))); env.add(env.inst(P.house(), hs, hc, 0.008), env.inst(P.treeGeo(0x3f9a78, 0x8adca0), tm, undefined, 0.008));
  const rd: THREE.Matrix4[] = []; for (let i = 0; i < 5; i++) rd.push(M([0, 0.05 + i * 0.002, [-1.55, 0.92, 2.6, 4.4, 6.2][i]], [60, 0.02, 0.13])); for (let i = 0; i < 11; i++) rd.push(M([i * 3 - 14, 0.045, -8], [0.13, 0.02, 34])); env.add(env.inst(new B().box(1, 1, 1, 0xfff0cc).build(), rd, undefined, 0));
  const fw = new P.Ferris(env, 5, 1); fw.root.scale.setScalar(0.36); fw.root.position.set(4, 0, -5); const ca = new P.Carousel(env); ca.root.scale.setScalar(0.3); ca.root.position.set(-4, 0, -3.6); env.add(fw.root, ca.root); const ts = [P.tent(env), P.tent(env, 0x6fb8e0)]; ts.forEach((m, i) => { m.scale.setScalar(0.35); m.position.set(i * 3.4 - 1.4, 0, -2.6 - i * 0.6); env.add(m); });
  const man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(man.root, qing.root); const rain = new Rain(1000, V(18, 11, 16), 0.45), sp = new Motes(200), foot = new Motes(120, "soft"); env.add(rain.lines, sp.pts, foot.pts); env.add(P.clouds(env, 22, (i) => [V(hr(i, -26, 26), hr(i + 5, 2.4, 6), hr(i + 8, -28, -7)), hr(i, 0.6, 1.4)], 8, [0xe8f0ff, 0x9ab4e4])); const f = new Fly(env); env.add(f.root);
  return { env, fw, ca, man, qing, rain, sp, foot, f };
});

/* ================= 宇宙电话亭 ================= */
const phone = memo(() => {
  const env = new Env(SPACE); const b = new B(); b.add(new THREE.IcosahedronGeometry(3, 3), 0x6a62b8, M([0, -3, 0]), { col2: 0xa89ae0 }); for (let i = 0; i < 12; i++) { const a = i * 2.4, r = 0.5 + 0.12 * i; b.add(new THREE.TorusGeometry(hr(i, 0.12, 0.3), 0.04, 6, 14), 0x574fa4, M([Math.sin(a) * r * 1.1, -0.02 - r * r * 0.19, Math.cos(a) * r * 1.1], 1, [Math.PI / 2 + Math.cos(a) * r * 0.33, Math.sin(a) * -r * 0.33, 0])); } env.add(env.mesh(b.build(), 0.016));
  const bx = new B(); for (const x of [-0.55, 0.55]) for (const z of [-0.55, 0.55]) bx.box(0.12, 2.5, 0.12, 0xff7a4a, M([x, 1.25, z])); bx.box(1.36, 0.32, 1.36, 0xff7a4a, M([0, 2.6, 0]), 0xffa060).box(1.3, 0.14, 1.3, 0xff7a4a, M([0, 0.07, 0])).box(0.5, 0.7, 0.2, 0x4a4890, M([0, 1.25, -0.48])).ball(0.12, 0xffd15a, M([0, 2.86, 0]), undefined, 8); for (const y of [0.7, 1.5]) bx.box(1.1, 0.05, 0.05, 0xff7a4a, M([0, y, -0.55])).box(0.05, 0.05, 1.1, 0xff7a4a, M([-0.55, y, 0])); const bo = env.mesh(bx.build(), 0.013); bo.position.set(-1.0, -0.2, -0.45); bo.rotation.y = 0.35; bo.rotation.z = 0.1; env.add(bo);
  const lt = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(1.0, 2.2), 0xffe0a0, M([0, 1.3, 0])).build(), env.mat({ alpha: 0.22, add: true, glow: 1, side: THREE.DoubleSide })); lt.position.copy(bo.position); lt.rotation.copy(bo.rotation); env.add(lt);
  const man = new Char(env, "man"); env.add(man.root); const plane = new B(); const pv = [[0, 0, 0.5], [0.28, 0.05, -0.4], [0, -0.12, -0.4], [-0.28, 0.05, -0.4]]; const pp: number[] = []; [[0, 1, 2], [0, 2, 3]].forEach((q) => q.forEach((i) => pp.push(...(pv[i] as [number, number, number])))); const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.Float32BufferAttribute(pp, 3)); pg.computeVertexNormals(); plane.add(pg, 0xffffff); const pgeo = plane.build(); const planes = [...Array(22)].map(() => { const m = env.mesh(pgeo, 0.008, { side: THREE.DoubleSide, glow: 0.4 }); env.add(m); return m; });
  const pl = [[-9, 5, -20, 2.4, 0xff9a8a], [10, 1, -24, 3.4, 0x7ab8f0], [5, 9, -30, 1.8, 0xffd884], [-15, -3, -30, 3.8, 0xb090e8]].map(([x, y, z, r, c], i) => { const q = new B().ball(r, c, undefined, 0xfff0e0, 24); if (i % 2) q.add(new THREE.TorusGeometry(r * 1.55, r * 0.09, 6, 50), 0xffe8c0, M([0, 0, 0], [1, 1, 0.3], [1.25, 0.3, 0])); const m = env.mesh(q.build(), 0.03, { noFog: true }); m.position.set(x, y, z); env.add(m); return m; });
  const mo = new Motes(200, "star"), f = new Fly(env); env.add(mo.pts, f.root); return { env, man, planes, pl, mo, f, bo };
});

/* ================= 蜡笔魔法 ================= */
const magic = memo(() => {
  const env = new Env(SPACE); const man = new Char(env, "man"); env.add(man.root); env.add(env.mesh(new B().add(new THREE.CylinderGeometry(2.4, 2.1, 0.2, 40), 0x6a62b8, M([0, -0.1, 0]), { col2: 0xa89ae0 }).build(), 0.014));
  const line = (pts: THREE.Vector3[], col: number, closed = false, r = 0.035) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed, "catmullrom", 0.5), 140, r, 5, closed); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { k: { value: 0 }, c: { value: C(col) }, t: { value: 0 } }, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;uniform float k,t;uniform vec3 c;void main(){if(v.x>k)discard;float h=smoothstep(k-.05,k,v.x)*step(k,.999);float g=.86+.14*sin(v.x*90.+t*3.);gl_FragColor=vec4(c*g+h,1.);}" })); m.frustumCulled = false; env.add(m); return m.material as THREE.ShaderMaterial; };
  const L: { m: THREE.ShaderMaterial; a: number; d: number }[] = []; const add = (pts: THREE.Vector3[], c: number, a: number, d: number, cl = false, r = 0.035) => L.push({ m: line(pts, c, cl, r), a, d }); const circ = (x: number, y: number, z: number, r: number, n = 24) => [...Array(n)].map((_, i) => V(x + Math.sin((i / n) * TAU) * r, y + Math.cos((i / n) * TAU) * r, z));
  add(circ(-4.2, 3.6, -5, 2.3), 0x7ad8ff, 0.6, 1.2, true); add(circ(-4.2, 3.6, -5, 1.2), 0xffd86a, 1.0, 1.0, true); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4; add([V(-4.2 + Math.cos(a) * 2.3, 3.6 + Math.sin(a) * 2.3, -5), V(-4.2, 3.6, -5), V(-4.2 - Math.cos(a) * 2.3, 3.6 - Math.sin(a) * 2.3, -5)], 0x7ad8ff, 1.3 + i * 0.12, 0.5); } add([V(-5.6, 0.3, -5), V(-4.2, 3.6, -5), V(-2.8, 0.3, -5)], 0xff9a50, 1.8, 0.6);
  add([V(1.6, 0.2, -4), V(1.6, 1.8, -4), V(1.2, 2.0, -4), V(3.2, 3.6, -4), V(5.2, 2.0, -4), V(4.8, 1.8, -4), V(4.8, 0.2, -4)], 0xff8ab8, 1.5, 1.0); add([V(1.2, 2.0, -4), V(2.2, 1.75, -4), V(3.2, 2.0, -4), V(4.2, 1.75, -4), V(5.2, 2.0, -4)], 0xffe07a, 2.1, 0.7);
  add([V(-8, 1, -8), V(-5, 6, -8.5), V(-1, 2.6, -8), V(3, 7, -8.5), V(7, 2.4, -8), V(10, 4, -8)], 0x9affc8, 1.0, 1.7, false, 0.05); add([V(-8, 0.6, -8), V(-5, 5.5, -8.5), V(-1, 2.1, -8), V(3, 6.5, -8.5), V(7, 1.9, -8), V(10, 3.5, -8)], 0x9affc8, 1.05, 1.7, false, 0.03); [[-1.2, 5.4], [1.4, 4.9], [6.6, 5.6], [-7, 6.4], [0.2, 6.9]].forEach(([x, y], i) => { const q: THREE.Vector3[] = []; for (let j = 0; j < 11; j++) { const r = j % 2 ? 0.18 : 0.45, a = (j / 10) * TAU; q.push(V(x + Math.sin(a) * r, y + Math.cos(a) * r, -5)); } add(q, 0xfff0a0, 1.9 + i * 0.25, 0.5); });
  for (const s of [-1, 1]) { add([V(s * 0.15, 1.05, -0.35), V(s * 0.7, 2.3, -0.5), V(s * 2.0, 2.9, -0.7), V(s * 2.3, 2.1, -0.7), V(s * 1.4, 1.3, -0.55), V(s * 0.15, 1.0, -0.35)], 0x5cc8ff, 3.2, 0.8, false, 0.045); add([V(s * 0.15, 0.95, -0.35), V(s * 1.2, 1.0, -0.5), V(s * 1.6, 0.4, -0.55), V(s * 1.0, -0.05, -0.5), V(s * 0.15, 0.85, -0.35)], 0xffc860, 3.6, 0.7, false, 0.045); for (let i = 0; i < 3; i++) add([V(s * 0.2, 1.1, -0.36), V(s * (0.9 + i * 0.2), 1.9 - i * 0.2, -0.5), V(s * (1.5 + i * 0.3), 2.6 - i * 0.42, -0.62)], 0xffe0a0, 3.7 + i * 0.12, 0.5, false, 0.02); }
  const wg = [1, -1].map((s) => { const o = new THREE.Group(), m = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(1, 1).translate(0.5, 0, 0), 0xffffff).build(), env.mat({ map: wingTex(CYAN), side: THREE.DoubleSide, glow: 0.95 })); m.scale.set(s * 2.35, 2.8, 1); o.add(m); o.position.set(0, 1.15, -0.25); env.add(o); return o; });
  const pen = env.mesh(new B().cyl(0.05, 0.05, 0.48, 0x3f9ae8, undefined, 8).add(new THREE.ConeGeometry(0.05, 0.14, 8), 0xffe07a, M([0, 0.31, 0])).build(), 0.007, { glow: 0.7 }); env.add(pen);
  const mo = new Motes(260, "star"), sw = new Swarm(env, 60, CYAN, 1); env.add(mo.pts, sw.g); return { env, man, L, wg, pen, mo, sw };
});

/* ================= 世界崩塌 ================= */
export const ruin = memo(() => {
  const env = new Env(STORM); const chunk = (r: number, s: number) => { const g = new THREE.ConeGeometry(r, r * 1.5, 9, 3); g.rotateX(Math.PI); const p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < r * 0.7) { const k = 1 + (hash(Math.round(p.getX(i) * 9) + Math.round(p.getZ(i) * 7) * 3 + s) - 0.5) * 0.5; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } } g.computeVertexNormals(); return new B().add(g, 0x7a6ab0, M([0, -r * 0.75, 0]), { flat: true, col2: 0xb49ad0 }).cyl(r * 1.02, r * 0.98, 0.18, 0x7fd08a, M([0, 0.0, 0]), 18, 0xa8ec9a); };
  const isl = env.mesh(chunk(2.6, 1).build(), 0.016); env.add(isl); const items: { o: THREE.Object3D; p: THREE.Vector3; r: number; d: number }[] = []; const mk = (o: THREE.Object3D, s: number, r: number, x: number, y: number, z: number, i: number) => { const g = new THREE.Group(); g.add(env.mesh(chunk(r, i).build(), 0.014)); o.scale.setScalar(s); g.add(o); env.add(g); items.push({ o: g, p: V(x, y, z), r: hr(i, -1, 1), d: hash(i) * 1.6 }); };
  const fw = new P.Ferris(env, 5, 1), ca = new P.Carousel(env); mk(fw.root, 0.75, 3, -9, 1, -13, 1); mk(ca.root, 0.7, 3, 9, 0, -10, 2); mk(P.tent(env), 0.9, 2.2, 3, 3.6, -19, 3); mk(P.gate(env).g, 0.55, 2.6, -2.4, -2, -17, 4); mk(P.tent(env, 0x6fb8e0), 0.7, 1.8, -7, -3, -6, 5); const tg = P.treeGeo(); for (let i = 0; i < 9; i++) mk(env.mesh(tg, 0.014), 0.8, 0.9, hr(i, -12, 12), hr(i + 3, -4, 6), hr(i + 6, -16, -4), i + 10); for (let i = 0; i < 6; i++) mk(env.mesh(P.house(), 0.014), 0.7, 1.3, hr(i + 30, -14, 14), hr(i + 33, -5, 5), hr(i + 36, -22, -6), i + 30);
  const deb = [...Array(60)].map((_, i) => M([hr(i, -13, 13), hr(i + 2, -6, 8), hr(i + 5, -16, 3)], hr(i, 0.08, 0.35), [i, i * 2, i * 3])); const dg = env.inst(new B().add(new THREE.DodecahedronGeometry(1, 0), 0x9a88c8, undefined, { flat: true }).build(), deb, undefined, 0.01); env.add(dg);
  env.add(env.inst(P.flowerGeo(0xffffff, 0xffb03a), P.scatter(60, (_, r) => { const a = r(1) * TAU, d = 0.8 + r(2) * 1.7; return Math.cos(a) * d > 0.55 && Math.abs(Math.sin(a) * d) < 1.5 ? null : [Math.sin(a) * d, 0.08, Math.cos(a) * d, 0.7 + r(3) * 0.4]; }), undefined, 0.006, { sway: 0.2 }));
  const man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(man.root, qing.root); const rain = new Rain(900, V(16, 11, 14), 0.7), mo = new Motes(300), sw = new Swarm(env, 260, ORANGE, 1, [0xffffff, 0xffe8b0, 0xffd0c0]); env.add(rain.lines, mo.pts, sw.g);
  const bolt = new THREE.Mesh(new B().add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 20, 0), V(-1.6, 13, 0), V(0.6, 11.5, 0), V(-1.2, 5, 0), V(0.4, 3.5, 0), V(-0.9, -8, 0)], false, "catmullrom", 0), 40, 0.1, 4), 0xffffff).build(), env.mat({ glow: 2, noFog: true })); env.add(bolt);
  return { env, isl, items, fw, ca, man, qing, rain, mo, sw, dg, bolt };
});

/* ================= 晚霞云海 ================= */
const sunset = memo(() => {
  const env = new Env(SUNSET); env.add(P.clouds(env, 130, (i) => [V(hr(i, -34, 34), hr(i + 7, -4.2, -2.4), hr(i + 3, -62, 5)), hr(i, 1.5, 3.4)], 6, [0xffd8b8, 0xc488c8])); const cn = P.clouds(env, 5, (i) => [V([-5.4, 5.6, -7, 7.6, 0][i], [-1.5, -1.6, -1, -0.9, -2.6][i], [2, 1.6, -3, -4, 3][i]), 1], 26, [0xffe0c4, 0xb880c4]); env.add(cn);
  const pad = env.mesh(P.cloudGeo(41, 0xfff0dc, 0xd49acc), 0); pad.position.set(0, -0.62, 0); pad.scale.set(1.15, 0.7, 1.3); env.add(pad);
  const man = new Char(env, "man"), qing = new Char(env, "qing"); env.add(man.root, qing.root); const sw = new Swarm(env, 220, ORANGE, 1, [0xffffff, 0xfff0c0, 0xffd0c0]), mo = new Motes(420), f = new Fly(env); env.add(sw.g, mo.pts, f.root); return { env, man, qing, sw, mo, f, cn };
});
const bouquet = (env: Env) => { const b = new B(); b.add(new THREE.ConeGeometry(0.2, 0.42, 12, 1, true), 0xfff4e0, M([0, -0.05, 0], 1, [Math.PI, 0, 0]), { col2: 0xffd8c0 }); for (let i = 0; i < 13; i++) { const a = i * 2.4, r = 0.05 * Math.sqrt(i) * 1.15, c = [0xffa03a, 0xffffff, 0xff8fa8, 0xffd84a][i % 4], x = Math.sin(a) * r, z = Math.cos(a) * r, y = 0.24 - r * 0.45; for (let k = 0; k < 5; k++) b.ball(0.042, c, M([x + Math.sin(k * 1.256) * 0.045, y, z + Math.cos(k * 1.256) * 0.045], [1, 0.6, 1]), undefined, 6); b.ball(0.026, 0xffc02a, M([x, y + 0.025, z]), undefined, 6); } b.box(0.2, 0.05, 0.05, 0xff7a4a, M([0, -0.12, 0.09])); return env.mesh(b.build(), 0.007, { side: THREE.DoubleSide }); };
const bqs = memo(() => { const p = field(); const a = bouquet(p.env), b = bouquet(p.env); p.env.add(a, b); const G = P.gate(p.env); G.g.position.set(0, fh(0, -15), -15); G.g.scale.setScalar(0.8); p.env.add(G.g); G.doors.forEach((d, i) => (d.rotation.y = (i ? -1 : 1) * 1.5)); const ar = new B(); [0xff7a6a, 0xffb04a, 0xffe05a, 0x8ae07a, 0x6fc8f0, 0xb08af0].forEach((c, i) => ar.add(new THREE.TorusGeometry(23 - i * 0.8, 0.42, 6, 60, Math.PI), c)); const rb = new THREE.Mesh(ar.build(), p.env.mat({ alpha: 0.5, glow: 0.7, noFog: true })); rb.position.set(4, -3, -48); p.env.add(rb); [a, b, G.g, rb].forEach((o) => (o.userData.extra = true)); return { a, b, G, rb }; });

/* ================= 掌心雨滴：本鲸深蓝蓬袖与白色荷叶蕾丝袖口 ================= */
const palm = memo(() => {
  const env = new Env(MORN); const sk = 0xffe5d4, h = new B();
  h.ball(1, sk, M([0, 0, 0], [1.0, 0.27, 0.95]), undefined, 24);
  for (let i = 0; i < 4; i++) h.add(new THREE.CapsuleGeometry(0.19 - Math.abs(i - 1.5) * 0.015, 0.95 - Math.abs(i - 1.4) * 0.12, 6, 12), sk, M([-0.6 + i * 0.4, 0.13, -1.22 + Math.abs(i - 1.4) * 0.14], 1, [-1.32, 0, (i - 1.5) * 0.1]));
  h.add(new THREE.CapsuleGeometry(0.22, 0.6, 6, 12), sk, M([1.02, 0.14, -0.1], 1, [-1.0, 0, -0.75]));
  // 本鲸女仆装袖口：白蕾丝荷叶褶边 + 深海蓝蓬袖 + 金色小星扣
  h.cyl(0.55, 0.62, 0.35, sk, M([0, -0.08, 0.72], 1, [Math.PI / 2, 0, 0]), 18);
  h.add(new THREE.TorusGeometry(0.74, 0.11, 8, 28), 0xfffdf8, M([0, -0.11, 0.78]));
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    h.ball(0.16, 0xffffff, M([Math.cos(a) * 0.76, -0.11 + Math.sin(a) * 0.72, 0.72], [1, 1, 0.55]), undefined, 8);
  }
  h.cyl(0.76, 1.05, 1.75, 0x1e3878, M([0, -0.13, 1.66], 1, [-Math.PI / 2, 0, 0]), 22, 0x3564b8);
  h.ball(0.095, 0xffd670, M([-0.48, 0.55, 1.08], [1, 0.5, 1]), undefined, 8);
  const hand = env.mesh(h.build(), 0.016, { flat: 0.35 }); env.add(hand);
  const pd = new THREE.Mesh(new B().ball(0.26, 0xbfeaff, M([0, 0, 0], [1.2, 0.5, 1.1]), 0xf4fcff, 18).build(), env.mat({ glow: 0.5, alpha: 0.85, spec: 0.6 })); pd.position.set(0, 0.3, -0.1); env.add(pd);
  const dr = [...Array(16)].map(() => { const m = new THREE.Mesh(new B().add(new THREE.LatheGeometry([[0.001, -0.12], [0.07, -0.09], [0.1, -0.02], [0.07, 0.07], [0.02, 0.17], [0.001, 0.22]].map((q) => new THREE.Vector2(q[0], q[1])), 14), 0xc8eeff, undefined, { col2: 0xffffff }).build(), env.mat({ glow: 0.6, spec: 0.8, alpha: 0.9 })); env.add(m); return m; });
  const cr = new Motes(120); env.add(cr.pts); const f = new Fly(env); env.add(f.root); const pt = new Motes(120, "petal", false), mo = new Motes(120); env.add(pt.pts, mo.pts);
  env.add(P.clouds(env, 14, (i) => [V(hr(i, -20, 20), hr(i + 2, -7, 4), hr(i + 5, -26, -12)), hr(i, 1.4, 3)], 12));
  return { env, hand, pd, dr, cr, f, pt, mo };
});

const swirl = (sw: Swarm, t: number, c: THREE.Vector3, r0: number, r1: number, h: number, size: number, k: number) => { for (let i = 0; i < sw.n; i++) { const a = i * 2.4 + t * hr(i, 0.5, 1.2), r = lerp(r0, r1, hash(i + 2)) * k; sw.set(i, V(c.x + Math.sin(a) * r, c.y + (hash(i + 5) - 0.5) * h + Math.sin(t * 1.7 + i) * 0.3, c.z + Math.cos(a) * r), size * hr(i, 0.6, 1.4), a + 1.57, t); } sw.flush(); };

export const shotsB: Shot[] = [
  { id: "茧", a: sn(103.45), tr: ["fade", 1.0], scene: () => cocoon().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = cocoon(); s.env.u.uTime.value = t; const b = pulse(t, 2, 4) * ss(3, 5, lt), k = ss(6.6, 7.0, lt); s.f.root.visible = k > 0; s.pod.rotation.z = Math.sin(t * 3) * 0.03 + Math.sin(t * 31) * 0.06 * b; const sq = 1 + b * 0.05; s.pod.scale.set(sq, 1, sq); const op = back(ss(6.0, 7.0, lt)) * 0.55; s.L.position.x = op * 0.35; s.R.position.x = -op * 0.35; s.L.rotation.z = -op * 0.5; s.R.rotation.z = op * 0.5; (s.glow.material as THREE.ShaderMaterial).uniforms.uGlow.value = 0.6 + b * 0.8; podGlow(s, (0.12 + 0.6 * b) * ss(1.8, 5, lt) * (1 - k * 0.8)); s.f.glow(0.12); s.glow.scale.setScalar(ss(1.5, 4.5, lt) * (0.8 + 0.25 * b) * (1 - k)); s.f.tex(PAPER, true, true); s.f.set(V(0, 1.5 + k * 0.18, 0.3), 0.75 * Math.max(0.01, k), t, { rest: 1, pitch: -0.12, yaw: 0 });
    const c = C(0xffb050); for (let i = 0; i < 140; i++) { const q = clamp((lt - 6.1 - hash(i) * 0.3) / 0.95), a = i * 2.4, r = easeOut(q) * hr(i, 0.6, 2.4); s.st.set(i, Math.cos(a) * r, 1.5 + Math.sin(a) * r, 0.3 + hr(i + 5, -0.4, 0.7) * q, 0.24 * Math.sin(q * Math.PI), c); } s.st.flush(); dust(s.mo, t, V(0, 1.6, 0), [7, 4, 4], 0.04, [0xffffff], 0.6, -0.1); s.rain.update(t, V(0, 1.5, 1), 0.3); look(cam, mix3([2.4, 2.3, 6.4], [0.25, 1.55, 2.7], easeIO(lin(0, 0.8, u))), mix3([0.6, 1.9, 0], [0, 1.6, 0], easeIO(lin(0, 0.8, u))), 38, 0, t, 0.012 + b * 0.02); p.sat = 0.2; p.sel = 1; p.vig = 0.6; p.bloom = 0.9;
  } },
  { id: "没有鳞片的翅膀", a: sn(110.55), scene: () => cocoon().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = cocoon(); s.env.u.uTime.value = t; s.L.position.x = 0.35 * 0.55; s.R.position.x = -0.35 * 0.55; s.L.rotation.z = -0.28; s.R.rotation.z = 0.28; s.glow.scale.setScalar(0.001); podGlow(s, 0); s.f.glow(0.12); s.f.root.visible = true; const go = ss(2.0, 2.75, lt); s.f.tex(PAPER, true, true); s.f.set(V(0.15 + go * 0.8, 1.72 + go * 1.4, 0.5 + go * 0.8), 0.95, t, { rest: 1 - go, pitch: lerp(-0.15, -1.0, go), yaw: lerp(0.15, -0.6, go) }); for (let i = 0; i < 140; i++) s.st.set(i, 0, -99, 0, 0); s.st.flush(); dust(s.mo, t, V(0, 1.6, 0), [7, 4, 4], 0.05, [0xffffff], 0.7, -0.1); s.rain.update(t, V(0, 1.5, 1), 0.3); look(cam, mix3([-1.3, 1.35, 2.7], [0.8, 1.75, 3.3], easeIO(u)), [0.1 + go * 0.4, 1.7 + go * 0.5, 0.3], 38, lerp(-0.08, 0.05, u), t, 0.02); p.sat = 0.2; p.sel = 1; p.vig = 0.6; p.bloom = 0.4;
  } },
  { id: "依然飞过田野", a: sn(113.35), tr: ["whip", 0.35], scene: () => field().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const col = ss(0.7, 3.2, lt); const s = fieldAt(t, GREY); const e = s.env.u, m = (k: "uTop" | "uMid" | "uLow" | "uFog" | "uLit" | "uShade" | "uCloud" | "uCloudD", c: number) => e[k].value.lerp(C(c), col); m("uTop", DAY.top!); m("uMid", DAY.mid!); m("uLow", DAY.low!); m("uFog", DAY.fog!); m("uLit", DAY.lit!); m("uShade", DAY.shade!); m("uCloud", DAY.cloud!); m("uCloudD", DAY.cloudDark!); e.uNF.value.set(18, 85); s.f.root.visible = s.wish.pts.visible = s.pt.pts.visible = true; const z = 3 - lt * 5.2, x = Math.sin(lt * 1.6) * 1.3, y = fh(x, z) + 1.55 + Math.sin(lt * 2.4) * 0.45; s.f.tex(col > 0.35 ? ORANGE : PAPER, true, col <= 0.35); s.f.glow(0.15 + 0.6 * col); s.f.set(V(x, y, z), 0.55, t, { yaw: -Math.cos(lt * 1.6) * 0.5, pitch: -1.15, roll: Math.cos(lt * 1.6) * -0.35 }); const g = C(0xffc860), w = C(0xfff4d0); for (let i = 0; i < 160; i++) { const q = i / 160, lb = Math.max(0, lt - q * 1.5), zz = 3 - lb * 5.2; s.wish.set(i, Math.sin(lb * 1.6) * 1.3 + hr(i, -0.3, 0.3) * (q + 0.2) * 2, fh(0, zz) + 1.5 + Math.sin(lb * 2.4) * 0.45 - q * q * 1.2 + hr(i + 5, -0.2, 0.2), zz + 0.25 + q * 0.4, 0.13 * (1 - q) + 0.05, i % 2 ? g : w, (0.3 + 0.35 * col) * (1 - q) * ss(0.02, 0.14, q)); } s.wish.flush(); petals(s.pt, t, V(0, 1.5, z - 3), [14, 5, 12], 0.12, [0xffe04a, 0xffffff, 0xffb0c0], -0.25, 1.6, col);
    look(cam, [x * 0.4 + lerp(0.9, -1.2, easeIO(u)), y + lerp(-0.45, 1.5, easeIO(u)), z + lerp(2.6, 4.8, u)], [x * 0.7, y - 0.1, z - 2.2], 52, -Math.cos(lt * 1.6) * 0.12, t, 0.03); p.sat = lerp(0.15, 1.1, col); p.sel = 1 - col; p.bloom = 0.42; p.vig = 0.4;
  } },
  { id: "碎成多少片", a: sn(117.7), tr: ["white", 0.3], scene: () => shatter().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = shatter(); s.env.u.uTime.value = t; const h2 = ss(2.1, 2.35, lt); s.rays.visible = false; s.f.root.visible = true; s.tapes.forEach((m) => (m.visible = false)); s.qing.root.visible = false; s.f.tex(ORANGE, true);
    s.man.crouch(t).dir("front").act("sad", lt, 1, 0).at(0, 0, 0, 0);
    const bu = 0.25 + 0.55 * easeOut(lt / 0.9) + 0.42 * h2 + lt * 0.02; shards(s, t * 0.55, bu, 0, V(), 1);
    s.f.set(V(0.75 - lt * 0.05, 2.5 - ss(0, 3.8, lt) * 2.3 + Math.sin(t * 2) * 0.08, 0.75), 0.3, t * 0.4, { roll: lt * 0.7, pitch: -0.6, yaw: 0.5 });
    dust(s.so, t, V(0, 1.6, 0), [9, 5, 6], 0.05, [0xffffff], 0.6, -0.15); for (let i = 0; i < 220; i++) s.mo.set(i, 0, -99, 0, 0); s.mo.flush();
    const a = lerp(-0.7, 0.5, easeIO(u)); look(cam, [Math.sin(a) * lerp(4.2, 6, u), lerp(3.2, 1.3, easeIO(u)), Math.cos(a) * lerp(4.2, 6, u)], [0, lerp(0.8, 1.2, u), 0], 42, lerp(0.14, -0.05, u), t, 0.02 + 0.12 * Math.exp(-lt * 4) + 0.1 * h2 * Math.exp(-(lt - 2.1) * 4));
    p.sat = 0.35; p.sel = 1; p.vig = 0.65; p.ca = 0.003 + 0.006 * Math.exp(-lt * 3); p.bloom = 0.9;
  } },
  { id: "有人爱你不圆满", a: sn(121.95), scene: () => shatter().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = shatter(); s.env.u.uTime.value = t; s.rays.visible = false; s.qing.root.visible = true; s.qing.wings.visible = false;
    s.man.stand(t).dir("front").flipTo(1).at(-0.78, 0, 0, 0.35);
    if (lt < 1.25) s.man.pose("cry", t); else s.man.pose("blink", t).emote("heart");
    s.qing.stand(t).dir("front").flipTo(-1).pose("offer", t).at(0.78, 0, 0, -0.35);
    shards(s, t * 0.4, 1.15, 0, V(), 1);
    const c = C(0xffd070); for (let i = 0; i < 220; i++) { const a = i * 2.4 + t * 1.2, r = 0.15 + hash(i) * 0.5; s.mo.set(i, 0.02 + Math.sin(a) * r, 0.78 + Math.sin(t * 2 + i) * 0.3 * hash(i + 4), 0.75 + Math.cos(a) * r * 0.6, 0.07 * (0.5 + 0.5 * Math.sin(t * 6 + i)) * ss(0.2, 1.0, lt), c); } s.mo.flush();
    s.tapes.forEach((m, i) => { m.visible = lt > 0.35 * i + 0.2; const k = back((lt - 0.35 * i - 0.2) / 0.3); m.position.set(0.0 + Math.cos(i * 2.2) * 0.14, 0.8 + Math.sin(i * 2.2) * 0.13, 0.84 + i * 0.006); m.rotation.z = i * 1.1; m.scale.setScalar(0.34 * Math.max(0.01, k)); });
    s.f.root.visible = true; s.f.set(V(0.0, 0.8, 0.78), 0.36, t, { rest: 1, pitch: -0.1, yaw: 0 });
    dust(s.so, t, V(0, 1.6, 0), [9, 5, 6], 0.05, [0xffe0b0], 0.8, 0.15);
    look(cam, mix3([-1.2, 1.25, 4.4], [0.45, 1.25, 3.4], easeIO(u)), [0.0, 0.95, 0.2], 40, 0, t, 0.015);
    const w = ss(0.3, 2.4, lt); p.sat = lerp(0.35, 1.05, w); p.sel = 1 - w; p.vig = 0.55; p.bloom = 0.9; p.warm = 0.25 * w;
  } },
  { id: "你有多少灿烂", a: sn(124.78), scene: () => shatter().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = shatter(); s.env.u.uTime.value = t; s.tapes.forEach((m) => (m.visible = false)); s.f.root.visible = false; s.rays.visible = true;
    const g = ss(0.15, 2.1, lt), fl = ss(2.4, 3.0, lt);
    const ru = s.rays.material as THREE.ShaderMaterial; ru.uniforms.t.value = t; ru.uniforms.a.value = 0.55 * fl * (0.85 + 0.25 * pulse(t, 2));
    s.qing.root.visible = true; s.qing.wings.visible = false;
    const up = easeIO(lin(1.6, 4.0, lt));
    s.man.stand(t).dir("front").at(0, up * 0.5, 0.22, 0); s.man.shadow.visible = up < 0.1;
    if (lt < 1.1) s.man.pose("bow", t);
    else if (lt < 2.3) s.man.act("surprise", lt, 1, 1.1);
    else s.man.act("hop", t).emote("sparkle");
    s.qing.stand(t).dir("front").flipTo(1).act("wave", t).at(-2.15, 0, 0.95, 0.75);
    shards(s, t * 0.5, 1.25, g, V(0, 1.55 + up * 0.5, -0.35), 0.72, 0.15 + 0.22 * Math.sin(t * 3.2) * fl);
    const cs = [C(0xffd070), C(0xff8ac0), C(0x7ae0ff), C(0xb0ff9a)];
    for (let i = 0; i < 220; i++) { const q = clamp((lt - 2.35 - hash(i) * 0.3) / 2.2), a = i * 2.4, r = easeOut(q) * hr(i, 1.5, 6); s.mo.set(i, Math.cos(a) * r, 1.8 + Math.sin(a) * r * 0.75 - q * q * 0.8, hr(i + 5, -1, 2) * q, 0.32 * Math.sin(Math.min(1, q * 1.05) * Math.PI), cs[i % 4]); } s.mo.flush();
    dust(s.so, t, V(0, 2, 0), [10, 6, 6], 0.09, [0xffe0b0, 0xffb0d8, 0xb0e8ff], 0.9 * g, 0.4);
    look(cam, mix3([0.9, 0.95, 3.8], [0, 1.6, 7.4], easeIO(lin(0, 0.7, u))), mix3([0, 1.1, 0], [0, 1.95, 0], easeIO(lin(0, 0.7, u))), 42, 0, t, 0.02);
    p.bloom = 0.75 + 0.35 * fl; p.vig = 0.45; p.flash = 0.55 * Math.exp(-Math.abs(lt - 2.4) * 6) + ss(5.1, 5.55, lt) * 0.9; p.sat = 1.12;
  } },
  { id: "纸船破浪", a: sn(130.35), tr: ["white", 0.4], scene: () => ocean().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = ocean(), fl = [0.1, 2.95].reduce((a, h) => a + (lt > h ? Math.exp(-(lt - h) * 7) * (Math.sin((lt - h) * 60) > -0.2 ? 1 : 0.3) : 0), 0);
    applyLook(s.env, STORM, t, 0.03); s.env.u.uLit.value.lerp(C(0xffffff), fl); s.bolt.visible = fl > 0.12; s.bolt.position.x = lt > 2 ? -7 : 7; s.fw.update(t, 0.1, 1); s.ca.update(t, 0.3);
    const x = 0, z = 0, y = sea(x, z, t); s.bt.position.set(x, y + 0.1, z);
    const nx = sea(x + 0.8, z, t) - sea(x - 0.8, z, t), nz = sea(x, z + 0.6, t) - sea(x, z - 0.6, t);
    s.bt.rotation.set(nz * 0.7, -0.5 + Math.sin(t * 0.6) * 0.15, nx * 0.55);
    s.man.stand(t).dir("front").act("wave", t).at(0.66, 0.3, 0.14, 0.5);
    s.qing.stand(t).dir("front").act("hop", t).at(-0.16, 0.3, 0.12, 0.5);
    s.man.root.scale.setScalar(0.8); s.qing.root.scale.setScalar(0.8); s.man.shadow.visible = s.qing.shadow.visible = false;
    const b = lin(1.0, 4.6, lt); s.whale.visible = true; s.whale.position.set(lerp(-15, 13, b), -4.5 + Math.sin(b * Math.PI) * 9.5, -14); s.whale.rotation.set(0.15, 0.1, lerp(0.75, -0.85, b));
    const c = C(0xf0faff); for (let i = 0; i < 260; i++) { const q = (t * 1.3 + hash(i)) % 1, a = hr(i, -1, 1); s.sp.set(i, (i % 2 ? 1.6 : -1.6) + a * 0.5 + (i % 2 ? 1 : -1) * q * 1.2, y + 0.2 + q * hr(i + 3, 1, 2.6) - 3 * q * q, hr(i + 6, -0.8, 0.9), 0.16 * (1 - q), c, 0.9); } s.sp.flush();
    s.f.set(V(1.6, y + 2.7 + Math.sin(t * 4) * 0.2, 0.4), 0.26, t, { yaw: -0.9 }); s.rain.update(t, V(0, 3, 3), 0.6); s.rain.mat.uniforms.uWind.value = 0.45;
    look(cam, [lerp(3.4, -2.6, easeIO(u)), lerp(1.0, 2.6, u) + y * 0.4, lerp(5.0, 7.6, easeIO(u))], [lerp(0.4, 0, u), 1.7 + y * 0.6, -1], 48, Math.sin(lt * 1.3) * 0.09, t, 0.07);
    p.flash = fl * 0.3; p.drops = 0.5; p.bloom = 0.7; p.vig = 0.45;
  } },
  { id: "撑伞飞行", a: sn(135.05), tr: ["whip", 0.4], scene: () => umbrella().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = umbrella(), cl = ss(2.6, 5.4, lt); applyLook(s.env, STORM, t, 0.06);
    const e = s.env.u; e.uTop.value.lerp(C(0x3a62c8), cl); e.uMid.value.lerp(C(0x7ab0ec), cl); e.uLow.value.lerp(C(0xffe4c0), cl); e.uCloud.value.lerp(C(0xf4f0ff), cl);
    s.cm.position.y = -((lt * 3.2) % 12) + 5;
    const sway = Math.sin(t * 1.4) * 0.35, y = Math.sin(t * 1.9) * 0.2;
    s.um.position.set(sway, 2.75 + y, 0); s.um.rotation.set(0.1, t * 0.8, Math.sin(t * 1.4 + 0.6) * 0.14);
    s.man.fly(t, 0).dir("front").at(sway - 0.44, y + 0.15, 0.06, 0);
    s.qing.wings.visible = true; s.qing.fly(t, 1.2).dir("front").pose("wave", t).emote("sparkle").at(sway + 0.46, y + 0.18, 0, 0);
    s.man.root.rotation.z = Math.sin(t * 1.4) * 0.08; s.qing.root.rotation.z = Math.sin(t * 1.4) * 0.08;
    s.others.forEach((g, i) => { g.position.set(hr(i, 4, 15) * (i % 2 ? 1 : -1), ((hash(i) * 14 + lt * 1.4) % 14) - 6, -5 - hash(i + 3) * 14); g.rotation.set(0.2, t + i, Math.sin(t + i) * 0.25); });
    s.f.root.visible = false; for (let i = 0; i < 60; i++) s.sw.set(i, V(hr(i, -9, 9) + Math.sin(t + i) * 0.5, ((hash(i + 4) * 12 + lt * 2.2) % 12) - 5, -2 - hash(i + 8) * 8), 0.22, i, t); s.sw.flush();
    dust(s.mo, t, V(0, 1, 0), [14, 10, 8], 0.08, [0xffffff, 0xffe0b0], 0.8 * cl, 2); s.rain.mat.uniforms.uWind.value = 0.2; s.rain.update(t, V(0, 2, 2), 0.6 - 0.25 * cl);
    const a = lerp(-0.75, 0.55, easeIO(u)), r = lerp(4.6, 7.2, easeIO(u)); look(cam, [Math.sin(a) * r, lerp(-1.1, 2.0, easeIO(u)), Math.cos(a) * r], [sway * 0.5, 1.5, 0], 46, Math.sin(lt) * 0.06, t, 0.05);
    p.drops = 0.35; p.bloom = 0.65; p.warm = 0.2 * cl;
  } },
  { id: "两个巨人", a: sn(140.75), tr: ["drop", 0.7], scene: () => giants().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = giants(); applyLook(s.env, { ...RAINY, top: 0x3f7fd4, mid: 0x86c0ee, low: 0xf0f2e4, lit: 0xf2f4ff, fog: 0xa4cdf0, cover: 0.55, near: 22, far: 95 }, t, 0.02);
    s.fw.update(t, 0.6); s.ca.update(t, 1);
    const x = -3.8 + lt * 1.4, ph = lt * 1.75;
    // 错开前后与左右间距，确保两位巨人走路姿态完全舒展且互不遮挡
    s.man.walk(t, ph).dir("side").flipTo(1).at(x + 0.75, 0, 0.42, Math.PI / 2);
    s.qing.walk(t, ph + 0.5).dir("side").flipTo(1).at(x - 0.85, 0, -0.48, Math.PI / 2);
    const c = C(0xffffff), b = ph, q = b - Math.floor(b);
    for (let i = 0; i < 120; i++) { const a = (i / 120) * TAU, r = 0.2 + q * hr(i, 0.5, 1); s.foot.set(i, x + (Math.floor(b) % 2 ? 0.75 : -0.85) + Math.cos(a) * r, 0.06 + Math.sin(q * 3) * 0.1 * hash(i), (Math.floor(b) % 2 ? 0.42 : -0.48) + Math.sin(a) * r * 0.8, 0.18 * (1 - q), c, 0.65 * (1 - q)); } s.foot.flush();
    s.rain.update(t, V(x, 3, 3), 0.4); splash(s.sp, t, V(x, 0, 2), 5, 0xffffff, 0.04);
    s.f.set(V(x + 1.8, 2.25 + Math.sin(t * 3) * 0.15, 0.4), 0.26, t, { yaw: -1.4, pitch: -1.1 });
    look(cam, mix3([x + 1.3, 0.52, 4.9], [x + 1.1, 1.85, 7.1], easeIO(u)), mix3([x, 1.25, 0], [x + 0.2, 1.0, -0.6], easeIO(u)), 48, lerp(0.05, -0.02, u), t, 0.02 + 0.04 * pulse(t, 2, 9));
    p.tilt = 0.7; p.bloom = 0.5; p.drops = 0.15;
  } },
  { id: "银河过山车", a: sn(146.9), tr: ["zoom", 0.5], scene: () => coaster().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = rideAt(lt, 0.42, 0.05 + 0.003 * lt, { ...NIGHT, top: 0x10154c, mid: 0x43409e, low: 0xf08fb0, stars: 1.2, near: 20, far: 90 }); s.env.u.uTime.value = t;
    const ah = lt < 2.55;
    if (ah) { s.man.dir("back"); s.qing.dir("back"); }
    else { s.man.dir("front").act("hop", t).emote("sparkle"); s.qing.dir("front").act("wave", t); }
    s.f.set(s.q.clone().addScaledVector(s.d, 1.6).add(V(-0.6, 1.9, 0)), 0.24, t, { pitch: -1.2 });
    for (let i = 0; i < 70; i++) s.sw.set(i, s.q.clone().addScaledVector(s.d, hr(i, -6, 22)).add(V(hr(i + 3, -8, 8), hr(i + 6, -1.5, 5) + Math.sin(t * 2 + i) * 0.4, 0)), 0.24, i, t); s.sw.flush();
    dust(s.mo, t, s.q, [18, 11, 26], 0.3, [0xffffff, 0xffe0a0, 0xffa0d0, 0x9ae8ff], 0.95);
    const side = V(0, 1, 0).cross(s.d).normalize();
    const c = ah ? s.q.clone().addScaledVector(s.d, lerp(-3.2, -2.6, lt / 2.5)).addScaledVector(side, lerp(1.8, -1.3, easeIO(lt / 2.5))).add(V(0, 2.4, 0)) : s.q.clone().addScaledVector(s.d, lerp(2.7, 3.9, (lt - 2.5) / 2.8)).addScaledVector(side, lerp(-1.8, 1.5, easeIO((lt - 2.5) / 2.8))).add(V(0, lerp(0.9, 1.7, u), 0));
    look(cam, c, ah ? s.q.clone().addScaledVector(s.d, 6) : s.q.clone().add(V(0, 1.15, 0)), ah ? 66 : 48, Math.sin(lt * 1.7) * 0.11, t, 0.05);
    p.bloom = 1.0; p.ca = ah ? 0.004 : 0.002; p.vig = 0.4;
  } },
  { id: "没有回答的电话", a: sn(152.3), tr: ["ink", 0.8], scene: () => phone().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = phone(); applyLook(s.env, SPACE, t, 0.004);
    s.man.stand(t).dir("front").flipTo(1).at(0.35, -0.02, 0.25, 0.5);
    if (lt < 1.5) s.man.act("idle", t);
    else if (lt < 2.9) s.man.act("point", lt, 1, 1.5);
    else if (lt < 3.9) s.man.pose("pout", t);
    else s.man.act("sad", lt, 1, 3.9);
    s.planes.forEach((m, i) => {
      const st = i === 0 ? 1.85 : -4 + i * 0.42, q = Math.max(0, lt - st); m.visible = q > 0;
      const a = hr(i, -0.45, 0.6), pos = V(0.75 + q * (1.6 + a), 1.15 + q * hr(i + 3, 0.35, 0.8) + Math.sin(q * 2 + i) * 0.2, 0.4 - q * hr(i + 6, 1.2, 2.6));
      m.position.copy(pos); m.lookAt(pos.clone().add(V(1.6 + a, 0.6 + Math.cos(q * 2 + i) * 0.4, -1.9))); m.rotateZ(Math.sin(t * 2 + i) * 0.4); m.scale.setScalar(0.62);
    });
    s.pl.forEach((m, i) => (m.rotation.y = t * 0.1 * (i + 1)));
    dust(s.mo, t, V(0, 2, -4), [18, 10, 12], 0.16, [0xffffff, 0xffd8f0, 0xb0d8ff], 0.9, 0.05);
    s.f.set(V(-0.35, 2.05 + Math.sin(t * 2) * 0.05, 0.5), 0.2, t, { rest: 0.7 });
    const k = easeIO(u); look(cam, mix3([-1.3, 0.75, 3.6], [-2.6, 2.6, 9.4], k), mix3([0.3, 1.15, 0], [1.0, 1.5, -2], k), 42, lerp(0.04, -0.06, k), t, 0.012);
    p.bloom = 0.95; p.vig = 0.5;
  } },
  { id: "自己的魔法", a: sn(157.95), scene: () => magic().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = magic(); applyLook(s.env, SPACE, t, 0.004);
    s.L.forEach((l) => { const k = easeIO(lin(l.a, l.a + l.d, lt)); l.m.uniforms.k.value = k >= 1 ? 1.01 : k; l.m.uniforms.t.value = t; l.m.visible = k > 0; });
    const w = ss(4.05, 4.9, lt), up = easeIO(lin(4.2, 6.4, lt));
    s.wg.forEach((o, i) => { o.visible = w > 0; o.scale.setScalar(Math.max(0.01, back(w))); o.rotation.y = (i ? -1 : 1) * (0.25 + 0.5 * Math.sin(t * 5) * w); o.position.y = 1.15 + up * 0.9; ((o.children[0] as THREE.Mesh).material as THREE.ShaderMaterial).uniforms.uAlpha.value = w; });
    s.L.slice(-10).forEach((l) => (l.m.visible = l.m.visible && w < 0.9));
    s.man.stand(t).dir("front").at(0, up * 0.9, 0, 0); s.man.shadow.visible = up < 0.05;
    if (lt < 2.2) s.man.act("sway", t);
    else if (lt < 4.0) s.man.act("spin", t);
    else s.man.act("hop", t).emote("sparkle");
    const dr = 1 - ss(3.6, 4.2, lt);
    s.pen.visible = dr > 0.05;
    s.pen.position.set(0.68 + Math.cos(t * 3.4) * 0.45 * dr, 1.35 + up * 0.9 + Math.sin(t * 4.4) * 0.35 * dr, 0.38);
    s.pen.rotation.set(0.4, t * 2, -0.7 + Math.sin(t * 3) * 0.3);
    const cs = [C(0xffd070), C(0xff9ad0), C(0x8ae8ff)];
    for (let i = 0; i < 260; i++) { const id = Math.floor(lt * 0.9 + hash(i)), q = (lt * 0.9 + hash(i)) % 1; const bx = 0.8 + Math.sin((lt - q) * 3.1 + id) * 0.4 * dr, a = i * 2.4; s.mo.set(i, w > 0.2 ? Math.sin(a) * hr(i, 0.5, 3.5) : bx + Math.sin(a) * q * 0.5, (w > 0.2 ? 1.2 + up + Math.cos(a) * hr(i + 3, 0.3, 2) : 1.55 + Math.cos(a) * q * 0.5) - q * 0.6, 0.5 + hr(i + 6, -0.8, 0.5) * q, (w > 0.2 ? 0.2 : 0.09) * Math.sin(q * Math.PI), cs[i % 3], ss(0, 0.5, lt) * (w > 0.2 || i % 3 === 0 ? 1 : 0)); } s.mo.flush();
    s.sw.g.visible = w > 0; for (let i = 0; i < 60; i++) { const q = Math.max(0, lt - 4.3 - hash(i) * 0.6), a = i * 2.4; s.sw.set(i, V(Math.sin(a) * q * hr(i, 1, 3.4), 1.5 + Math.cos(a) * q * 1.4 + q * 0.4, -0.6 + hr(i + 4, -1, 1.4) * q), 0.24 * Math.min(1, q * 2), a, t); } s.sw.flush();
    const k = easeIO(lin(0.05, 0.6, u)); look(cam, mix3([1.7, 1.25, 3.9], [0, 1.8, 8.8], k), mix3([0.2, 1.35, 0], [0, 2.5, -1], k), 46, lerp(-0.06, 0, k), t, 0.015);
    p.bloom = 0.8; p.vig = 0.45; p.flash = 0.4 * Math.exp(-Math.abs(lt - 4.35) * 7);
  } },
  { id: "全世界崩塌", a: sn(164.55), tr: ["tear", 0.6], scene: () => ruin().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = ruin(), fl = [0.15, 2.3, 4.1].reduce((a, h) => a + (lt > h ? Math.exp(-(lt - h) * 7) * (Math.sin((lt - h) * 55) > -0.2 ? 1 : 0.3) : 0), 0);
    applyLook(s.env, STORM, t, 0.05); s.env.u.uLit.value.lerp(C(0xffffff), fl); ruinPose(s, t, lt, 0);
    s.bolt.visible = fl > 0.1; s.bolt.position.set(lt < 2 ? 8 : lt < 4 ? -9 : 2, 0, -32); s.sw.g.visible = false;
    const run = ss(1.6, 3.6, lt);
    if (lt < 1.6) {
      s.man.stand(t).dir("front").act("shiver", t).at(-1.7, 0.08, 0.35, 0);
      s.qing.stand(t).dir("front").flipTo(-1).pose("offer", t).at(1.8, 0.08, 0.3, 0);
    } else if (run < 0.96) {
      s.man.run(t, run * 3.1, 0.85).dir("side").flipTo(1).at(lerp(-1.7, -0.45, run), 0.08, 0.35, Math.PI / 2);
      s.qing.run(t, run * 3.1 + 0.5, 0.85).dir("side").flipTo(-1).at(lerp(1.8, 0.45, run), 0.08, 0.3, -Math.PI / 2);
    } else {
      s.man.stand(t).dir("front").flipTo(1).pose("offer", t).at(-0.45, 0.08, 0.35, 0);
      s.qing.stand(t).dir("front").flipTo(-1).pose("offer", t).at(0.45, 0.08, 0.3, 0);
    }
    const c = C(0xffc080); for (let i = 0; i < 300; i++) { const q = (t * 0.35 + hash(i)) % 1; s.mo.set(i, hr(i, -11, 11), -5 + q * 12, hr(i + 4, -10, 2), 0.09, c, 0.6 * Math.sin(q * 3.14)); } s.mo.flush();
    s.rain.update(t, V(0, 3, 4), 0.55); look(cam, mix3([-3.4, 5.8, 13], [1.4, 1.5, 6.0], easeIO(u)), mix3([0, 0.2, -4], [0, 1.0, 0], easeIO(u)), 50, lerp(0.12, -0.04, u), t, 0.08 + 0.15 * fl);
    p.flash = fl * 0.3; p.sat = 0.85; p.vig = 0.55; p.bloom = 0.75; p.ca = 0.003;
  } },
  { id: "我爱你啊", a: sn(170.05), scene: () => ruin().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = ruin(), g = ss(1.0, 4.4, lt); applyLook(s.env, STORM, t, 0.03);
    const e = s.env.u, m = (k: "uTop" | "uMid" | "uLow" | "uFog" | "uLit" | "uShade" | "uCloud" | "uCloudD", c: number) => e[k].value.lerp(C(c), g);
    m("uTop", SUNSET.top!); m("uMid", SUNSET.mid!); m("uLow", SUNSET.low!); m("uFog", SUNSET.fog!); m("uLit", SUNSET.lit!); m("uShade", SUNSET.shade!); m("uCloud", SUNSET.cloud!); m("uCloudD", SUNSET.cloudDark!); e.uCover.value = lerp(0.7, 0.55, g);
    ruinPose(s, t, lt + 5.5, g); s.bolt.visible = false; s.sw.g.visible = true;
    hug(s.man, s.qing, t, 0.08, 0.3);
    swirl(s.sw, t, V(0, 1.6, 0), 1.8, 7.5, 7, 0.26, 0.3 + 0.7 * easeOut(lt / 2.2));
    dust(s.mo, t, V(0, 1.6, 0), [10, 6, 8], 0.1, [0xffd090, 0xffa0a0, 0xffffff], 0.9, 0.5); s.rain.update(t, V(0, 3, 4), 0.55 * (1 - g));
    const a = lerp(-0.32, 0.4, easeIO(u)), r = lerp(3.3, 7.4, easeIn(u) * 0.75 + u * 0.25); look(cam, [Math.sin(a) * r, lerp(1.25, 2.4, u), Math.cos(a) * r], [0, 1.15, 0.1], 42, 0, t, 0.02);
    p.bloom = 0.95; p.warm = 0.35 * g; p.sat = lerp(0.85, 1.12, g); p.vig = 0.45; p.flash = 0.35 * Math.exp(-lt * 5) + ss(5.2, 5.7, lt) * 0.5;
  } },
  { id: "做尘埃 做晚霞", a: sn(175.75), tr: ["fade", 0.9], scene: () => sunset().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = sunset(), d = ss(2.7, 5.7, lt); applyLook(s.env, SUNSET, t, 0.008); s.cn.position.x = lt * -0.12;
    const gone = ss(3.8, 5.6, lt);
    // 先并肩以背影望向滚滚晚霞（露出两条鲸尾），随后本鲸扮小克微笑回眸招手、化作漫天金尘与蝴蝶
    if (lt < 2.4) {
      s.man.stand(t).dir("back").at(-0.52, 0, 0, Math.PI);
      s.qing.stand(t).dir("back").at(0.55, 0, 0, Math.PI);
    } else {
      s.man.stand(t).dir("front").flipTo(1).act("wave", t).at(-0.52, 0, 0, 0);
      s.qing.stand(t).dir("front").flipTo(-1).act("wave", t).fade(1 - gone).at(0.55, d * 0.55, 0, 0);
    }
    s.qing.wings.visible = gone < 0.92;
    s.qing.wings.scale.setScalar(Math.max(0.001, 1 - gone));
    s.qing.fx(t, 1);
    s.qing.root.visible = gone < 0.98; s.qing.shadow.visible = lt < 2.6;
    for (let i = 0; i < 220; i++) { const st = 3.0 + hash(i) * 2.3, q = Math.max(0, lt - st), a = i * 2.4; s.sw.set(i, V(0.55 + Math.sin(a) * 0.3 + q * hr(i, 0.2, 2.6) + Math.sin(t * 1.5 + i) * 0.2 * q, 0.6 + hash(i + 3) * 1.4 + q * hr(i + 5, 0.4, 1.6), -q * hr(i + 7, 0.8, 4)), 0.26 * Math.min(1, q * 3), a, t); } s.sw.flush();
    const cs = [C(0xffe0a0), C(0xffa088), C(0xffffff)];
    for (let i = 0; i < 420; i++) { const q = Math.max(0, lt - 2.6 - hash(i) * 2.6), a = i * 2.4; s.mo.set(i, 0.55 + Math.sin(a) * 0.35 + q * hr(i, 0, 2.4), 0.3 + hash(i + 3) * 1.6 + q * hr(i + 5, 0.1, 1.3), Math.cos(a) * 0.3 - q * hr(i + 7, 0.2, 2), 0.13 * Math.min(1, q * 3) * clamp(1.6 - q * 0.4), cs[i % 3], 0.9); } s.mo.flush();
    s.f.root.visible = false;
    look(cam, mix3([0.6, 1.0, 5.4], [-1.1, 1.8, 7.6], easeIO(u)), mix3([0, 1.35, -1], [0.7, 2.0, -3], easeIO(u)), 44, 0, t, 0.012);
    p.god = 0.1; p.sun = sunUV(cam, s.env); p.bloom = 0.45; p.warm = 0.2; p.vig = 0.4;
  } },
  { id: "手捧鲜花", a: sn(181.85), tr: ["fly", 0.8], scene: () => { bqs(); return field().env.scene; }, draw: ({ t, lt, u, cam, p }) => {
    const s = fieldAt(t, { ...SUNSET, top: 0x5fa0e0, mid: 0xb8d0ee, low: 0xffe2a8, fog: 0xffe0c0, sun: [-0.55, 0.55, 0.45], lit: 0xfff0d8, shade: 0xa294d8, sunSize: 0, cloud: 0xfff0e0, cloudDark: 0xc8a8dc, stars: 0, near: 18, far: 85 }), q = bqs();
    q.G.g.visible = q.rb.visible = s.man.root.visible = s.qing.root.visible = s.pt.pts.visible = s.sw.g.visible = q.a.visible = q.b.visible = true;
    s.qing.wings.visible = false; s.qing.fade(1);
    const m = easeIO(lin(1.4, 4.6, lt)), y = (x: number) => fh(x, 1);
    const xa = lerp(-2.5, -0.72, m), xb = lerp(2.6, 0.72, m);
    if (m < 0.95 && lt > 1.45) {
      s.man.walk(t, m * 3.6).dir("side").flipTo(1).at(xa, y(xa), 1, Math.PI / 2);
      s.qing.walk(t, m * 3.6 + 0.5).dir("side").flipTo(-1).at(xb, y(xb), 1, -Math.PI / 2);
    } else {
      s.man.stand(t).dir("front").flipTo(1).pose("offer", t).emote("heart").at(xa, y(xa), 1, 0);
      s.qing.stand(t).dir("front").flipTo(-1).pose("offer", t).emote("sparkle").at(xb, y(xb), 1, 0);
    }
    q.a.position.set(xa + 0.36, y(xa) + 0.74, 1.18); q.a.rotation.set(0.35, 0, -0.25); q.a.scale.setScalar(1.2);
    q.b.position.set(xb - 0.36, y(xb) + 0.74, 1.18); q.b.rotation.set(0.35, 0, 0.25); q.b.scale.setScalar(1.2);
    petals(s.pt, t, V(0, 1.6, 0), [13, 6, 9], 0.13, [0xffffff, 0xffc0d0, 0xffe08a], -0.4, 1.0);
    for (let i = 0; i < 60; i++) s.sw.set(i, V(hr(i, -8, 8) + Math.sin(t * 0.8 + i) * 0.7, 0.6 + hash(i + 4) * 3.4 + Math.sin(t * 2 + i) * 0.2, -1 - hash(i + 8) * 10), 0.2, i + t * 0.5, t); s.sw.flush();
    const y0 = fh(0, 1); look(cam, mix3([-0.5, y0 + 1.0, 5.4], [0.4, y0 + 1.75, 6.6], easeIO(u)), mix3([-0.3, y0 + 1.2, 0], [0, y0 + 1.55, -1], easeIO(lin(0, 0.6, u))), 42, 0, t, 0.015);
    p.bloom = 0.5; p.warm = 0.15;
  } },
  { id: "快乐入场券", a: sn(190.0), tr: ["page", 0.9], scene: () => park().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = parkAt(t); applyLook(s.env, MORN, t, 0.012);
    s.kid.root.visible = s.man.root.visible = s.glow.pts.visible = s.conf.pts.visible = s.f.root.visible = true;
    const tk = gateTicket();
    s.G.doors.forEach((d, i) => (d.rotation.y = (i ? -1 : 1) * 1.55 * easeIO(lin(4.6, 6.4, lt))));
    // 长大的本鲸把金色「快乐入场券」递给刚来到这世界的小本鲸
    s.kid.stand(t).dir("front").flipTo(1).at(-0.62, 0, 15.2, 0.6);
    if (lt < 3.1) s.kid.act("surprise", lt, 1, 1.5); else s.kid.act("hop", t).emote("sparkle");
    s.man.stand(t).dir("front").flipTo(-1).pose("offer", t).at(0.64, 0, 15.2, -0.6);
    tk.visible = true; const kx = ss(2.8, 4.2, lt);
    tk.position.set(lerp(0.16, -0.14, kx), 0.84 + Math.sin(t * 2) * 0.02 + kx * 0.34, 15.52);
    tk.rotation.set(-0.12, 0.1 * Math.sin(t * 2), 0.06 * Math.sin(t * 1.7) - 0.05); tk.scale.setScalar(0.6 + kx * 0.26);
    s.f.set(V(0.0 + Math.sin(t * 1.4) * 0.6, 2.05 + Math.sin(t * 2.6) * 0.1, 15.1), 0.22, t, { yaw: Math.cos(t * 1.4) });
    dust(s.glow, t, V(0, 1.5, 15), [7, 4, 4], 0.06, [0xffe0a0, 0xffffff], 0.8); petals(s.conf, t, V(0, 4, 13), [13, 8, 9], 0.13, [0xffffff, 0xffd0dc, 0xffe890], -0.5, 0.5);
    look(cam, mix3([-0.6, 1.0, 18.3], [0.5, 1.8, 21.5], easeIO(u)), mix3([0, 0.95, 15], [0, 2.35, 12], easeIO(lin(0.35, 1, u))), 42, 0, t, 0.012);
    p.bloom = 0.6; p.warm = 0.25; p.god = 0.12; p.sun = sunUV(cam, s.env);
  } },
  { id: "吹吹风看看蓝天", a: sn(197.5), tr: ["ink", 1.0], scene: () => { bqs(); return field().env.scene; }, draw: ({ t, lt, u, cam, p }) => {
    const s = fieldAt(t, { ...DAY, cover: 0.5 }), q = bqs(); q.a.visible = q.b.visible = q.G.g.visible = false; q.rb.visible = true;
    s.man.root.visible = s.pt.pts.visible = s.seeds.pts.visible = s.f.root.visible = true;
    const y = fh(0, 1);
    s.man.stand(t).dir("front").at(0, y, 1, 0);
    if (lt < 3.6) s.man.pose("bow", t); else s.man.act("hop", t).emote("music");
    petals(s.pt, t, V(0, y + 1.6, 0), [14, 6, 9], 0.13, [0xffffff, 0xffc0d0, 0xffe08a], 0.1, 3.0);
    const w = C(0xffffff); for (let i = 0; i < 260; i++) s.seeds.set(i, ((hash(i) * 20 + t * hr(i, 1.2, 2.4)) % 20) - 10, y + 0.4 + hash(i + 3) * 4 + Math.sin(t * 1.4 + i) * 0.3, hr(i + 6, -9, 3), 0.1, w, 0.85); s.seeds.flush();
    s.f.set(V(0.8 + Math.sin(t) * 0.3, y + 2.1 + ss(3.7, 5.2, lt) * 0.35 + Math.sin(t * 2.7) * 0.12, 1.2), 0.24, t, { yaw: -0.6 });
    const k = easeIO(u); look(cam, mix3([2.6, y + 1.9, 6.4], [-0.9, y + 0.65, 4.3], k), mix3([0, y + 1.0, 0], [0.15, y + 1.55, 0], k), 44, 0, t, 0.02);
    p.bloom = 0.5; p.warm = 0.1;
  } },
  { id: "接住破碎的雨点", a: sn(204.75), scene: () => palm().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const s = palm(); applyLook(s.env, { ...MORN, sun: [-0.4, 0.5, 0.5], shade: 0xa8a4e0 }, t, 0.01);
    s.hand.position.y = Math.sin(t * 1.4) * 0.03;
    const cr = C(0xf4fcff);
    s.dr.forEach((m, i) => {
      const st = i < 3 ? 0.35 + i * 0.85 : -1 + hash(i) * 1.5, per = i < 3 ? 99 : 1.3 + hash(i + 3), q = i < 3 ? (lt - st) / 0.55 : ((lt - st) % per) / per;
      m.visible = i < 3 ? q > 0 && q < 1 : q > 0;
      if (i < 3) m.position.set((i - 1) * 0.12, lerp(3.4, 0.45, q), -0.1);
      else m.position.set(hr(i, -4.5, 4.5) + (Math.abs(hr(i, -4.5, 4.5)) < 1.5 ? 2.6 : 0), 4 - q * 8, hr(i + 5, -4, 0.5));
      m.scale.setScalar(i < 3 ? 1.15 : 0.7);
    });
    let n = 0; for (const h of [0.9, 1.75, 2.6]) for (let i = 0; i < 40; i++, n++) { const q = lt - h, a = i * 2.4; if (q < 0 || q > 0.8) s.cr.set(n, 0, -99, 0, 0); else s.cr.set(n, Math.sin(a) * q * hr(i, 0.5, 1.5), 0.4 + hr(i + 2, 1.2, 2.6) * q - 3.6 * q * q, -0.1 + Math.cos(a) * q * hr(i + 3, 0.4, 1.2), 0.11 * (1 - q), cr, 1); } s.cr.flush();
    const g = [0.9, 1.75, 2.6].reduce((a, h) => a + 0.3 * ss(h, h + 0.15, lt), 0.05);
    s.pd.scale.set(g, g * (1 + 0.12 * Math.sin(t * 14) * Math.exp(-((lt - 0.9) % 0.85) * 5)), g); s.pd.position.y = 0.3 + s.hand.position.y;
    const la = easeIO(lin(1.6, 3.5, lt)); s.f.set(V(lerp(3.2, 0.3, la), lerp(2.4, 0.62, la) + Math.sin(t * 4) * 0.12 * (1 - la), lerp(1, -0.35, la)), 0.6, t, { rest: ss(3.2, 3.6, lt), pitch: -0.7, yaw: lerp(1.2, 0.5, la) });
    petals(s.pt, t, V(0, 0.5, -3), [12, 7, 6], 0.13, [0xffffff, 0xffd0dc], -0.4, 0.6); dust(s.mo, t, V(0, 1, 0), [8, 5, 5], 0.09, [0xffe8b0, 0xffffff], 0.9, 0.2);
    look(cam, mix3([-1.5, 3.9, 3.7], [0.8, 3.3, 3.5], easeIO(u)), [0.05, 0.3, -0.35], 40, 0, t, 0.012);
    p.bloom = 0.65; p.warm = 0.2;
  } },
  { id: "合上书页", a: sn(209.5), tr: ["page", 1.0], scene: () => book().env.scene, draw: ({ t, lt, u, cam, p }) => {
    const b = book(), fold = 1 - ss(0.7, 2.6, lt), cl = 1 - easeIO(lin(2.3, 3.7, lt));
    bookOpen(cl, fold >= 1 ? 9 : lerp(0, 2.4, fold), t);
    b.pops.forEach(({ o }) => { if (fold <= 0.01) o.visible = false; });
    for (let i = 0; i < 60; i++) b.st.set(i, 0, -99, 0, 0); b.st.flush();
    const la = easeIO(lin(2.8, 4.3, lt)); b.f.set(V(lerp(-2.4, 1.4, la) + Math.sin(t * 2.4) * 0.2 * (1 - la), 0.26 + (1 - la) * 1.8, lerp(-1, 0.35, la)), 0.44, t, { rest: ss(4.1, 4.5, lt), pitch: -0.8, yaw: lerp(-1.3, -0.35, la) });
    look(cam, mix3([0.4, 3.2, 6.4], [1.35, 3.0, 4.4], easeIO(u)), mix3([0, 0.6, 0], [1.25, 0.1, 0.1], easeIO(u)), 38, 0, t, 0.01);
    p.bloom = 0.8; p.tilt = 0.5; p.vig = 0.55; p.dark = ss(4.7, 5.85, lt);
  } },
];

const gateTicket = memo(() => { const s = park(); const tk = P.ticket(s.env, 1); tk.userData.extra = true; s.env.add(tk); return tk; });
export function ruinPose(s: ReturnType<typeof ruin>, t: number, lt: number, g: number) {
  s.fw.update(t, 0.3, 1); s.ca.update(t, 0.5);
  s.items.forEach((it, i) => { const q = Math.max(0, lt - it.d); it.o.position.copy(it.p).add(V(Math.sin(t * 0.5 + i) * 0.3, -q * q * 0.05 * (1 + hash(i)) + Math.sin(t * 0.7 + i * 2) * 0.25 + g * 0.6, 0)); it.o.rotation.set(it.r * 0.06 * q, it.r * 0.1 * q, it.r * 0.09 * q + Math.sin(t * 9 + i) * 0.012 * (1 - g)); });
  s.isl.rotation.z = 0; s.dg.position.y = lt * 0.18; s.dg.rotation.y = lt * 0.03;
}
function hug(a: Char, b: Char, t: number, y: number, z: number) {
  const w = Math.sin(t * 1.3) * 0.025;
  a.stand(t).dir("front").flipTo(1).pose("blink", t).emote("heart").at(-0.34, y, z, 0);
  b.stand(t).dir("front").flipTo(-1).pose("offer", t).at(0.34, y, z - 0.02, 0);
  a.root.rotation.z = w - 0.06;
  b.root.rotation.z = w + 0.06;
}
function podGlow(s: ReturnType<typeof cocoon>, k: number) {
  for (const h of [s.L, s.R]) { const u = (h.material as THREE.ShaderMaterial).uniforms; u.uTint.value.set(0xffffff).lerp(C(0xffa238), Math.min(1, k * 1.5)); u.uGlow.value = k * 0.8; }
}
void CYAN; void PINK; void blob; void sign; void canvasTex; void wob; void fireworks; void planetAt; void DUSK; void hold;
