// 道具库：游乐园、田野、云、票券……全部代码建模
import * as THREE from "three";
import { B, C, Env, M, TAU, V, canvasTex, hash, hr, sign } from "./core";

export const PASTEL = [0xff7f6e, 0xffc34d, 0x6fd0c8, 0x7aa8f0, 0xf79ac0, 0x9ad87a];

export function cloudGeo(seed: number, col = 0xffffff, col2 = 0xcfe0f8) {
  const b = new B();
  for (let i = 0; i < 9; i++) {
    const x = (i / 8 - 0.5) * 3.4, k = 1 - Math.abs(x) / 2.2;
    b.ball(0.45 + 0.5 * k + 0.22 * hash(seed + i), col2, M([x, 0.28 * k * (hash(seed * 3 + i) + 0.6), hr(seed + i * 9, -0.35, 0.35)], [1, 0.82, 0.8]), col, 12);
  }
  return b.build();
}
export function clouds(env: Env, n: number, place: (i: number) => [THREE.Vector3, number], seed = 1, cols: [number, number] = [0xffffff, 0xcfe0f8], ink = 0) {
  return env.inst(cloudGeo(seed, cols[0], cols[1]), [...Array(n)].map((_, i) => { const [p, s] = place(i); return M(p, [s * hr(i + seed, 0.9, 1.3), s, s], [0, hr(i * 3 + seed, -0.5, 0.5), 0]); }), undefined, ink);
}
export function treeGeo(col = 0x4fb46a, col2 = 0x9be07c) {
  const b = new B().cyl(0.09, 0.15, 1.1, 0x9a6a4a, M([0, 0.55, 0]), 8);
  for (let i = 0; i < 6; i++) b.ball(hr(i + 4, 0.42, 0.62), col, M([Math.sin(i * 1.9) * 0.42, 1.45 + hr(i, -0.1, 0.55), Math.cos(i * 1.9) * 0.4]), col2, 12);
  return b.build();
}
export function flowerGeo(petal: number, core: number, n = 6, h = 0.55) {
  const b = new B().cyl(0.012, 0.018, h, 0x4f9a4a, M([0, h / 2, 0]), 5);
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU; b.ball(0.07, petal, M([Math.sin(a) * 0.075, h + 0.02, Math.cos(a) * 0.075], [0.85, 0.35, 0.85], [0, a, 0]), undefined, 7); }
  b.ball(0.045, core, M([0, h + 0.035, 0], [1, 0.6, 1]), undefined, 7);
  b.ball(0.08, 0x5fb552, M([0.06, h * 0.4, 0], [1.2, 0.25, 0.5], [0, 0, 0.5]), undefined, 6);
  return b.build();
}
/** 油菜花簇 */
export function rapeGeo(c1 = 0xffd628, c2 = 0xfff08a, far = false) {
  const b = new B().cyl(0.014, 0.02, 0.8, 0x5aa04a, M([0, 0.4, 0]), 5);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.05 + 0.09 * hash(i); const m = M([Math.sin(a) * r, 0.62 + i * 0.035, Math.cos(a) * r], [1, 0.75, 1]); if (far) b.add(new THREE.OctahedronGeometry(0.066, 0), c1, m, { col2: c2 }); else b.ball(0.055, c1, m, c2, 6); }
  for (const s of [-1, 1]) b.ball(0.12, 0x6fb84e, M([s * 0.09, 0.3 + s * 0.06, 0], [1, 0.22, 0.4], [0, s, s * 0.7]), undefined, 6);
  return b.build();
}
export function grassGeo(c1 = 0x4fa858, c2 = 0xa8e070) {
  const b = new B();
  for (let i = 0; i < 5; i++) b.add(new THREE.ConeGeometry(0.03, hr(i, 0.26, 0.5), 4), c1, M([hr(i + 2, -0.12, 0.12), 0.18, hr(i + 7, -0.12, 0.12)], 1, [hr(i, -0.3, 0.3), 0, hr(i + 5, -0.4, 0.4)]), { col2: c2 });
  return b.build();
}
export const scatter = (n: number, f: (i: number, r: (k: number) => number) => [number, number, number, number] | null) => {
  const o: THREE.Matrix4[] = [];
  for (let i = 0; i < n; i++) { const q = f(i, (k) => hash(i * 17.3 + k * 5.71)); if (q) o.push(M([q[0], q[1], q[2]], q[3], [0, hash(i) * TAU, 0])); }
  return o;
};
export function hills(env: Env, h: (x: number, z: number) => number, size: number, seg: number, c1: number, c2: number, z0 = 0) {
  const g = new THREE.PlaneGeometry(size, size, seg, seg).rotateX(-Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { p.setZ(i, p.getZ(i) + z0); p.setY(i, h(p.getX(i), p.getZ(i))); }
  g.computeVertexNormals();
  return env.mesh(new B().add(g, c1, undefined, { col2: c2 }).build(), 0);
}

export class Ferris {
  root = new THREE.Group(); wheel = new THREE.Group(); cabs: THREE.Object3D[] = []; bulbs: THREE.InstancedMesh; n = 12;
  constructor(env: Env, public R = 5, glow = 0.6) {
    const b = new B();
    for (const z of [-0.45, 0.45]) {
      b.add(new THREE.TorusGeometry(R, 0.09, 6, 60), 0xffffff, M([0, 0, z]));
      b.add(new THREE.TorusGeometry(R * 0.62, 0.05, 6, 48), 0xff9a8a, M([0, 0, z]));
      for (let i = 0; i < this.n; i++) { const a = (i / this.n) * TAU; b.box(0.08, R, 0.06, i % 2 ? 0xffffff : 0x7fc8f0, M([Math.cos(a) * R / 2, Math.sin(a) * R / 2, z], 1, [0, 0, a - Math.PI / 2])); }
    }
    for (let i = 0; i < this.n; i++) { const a = (i / this.n) * TAU; b.cyl(0.05, 0.05, 1.0, 0xffffff, M([Math.cos(a) * R, Math.sin(a) * R, 0], 1, [Math.PI / 2, 0, 0]), 6); for (const z of [-0.45, 0.45]) b.cyl(0.045, 0.045, 0.7, 0xffffff, M([Math.cos(a) * (R + 0.35), Math.sin(a) * (R + 0.35), z * 0.75], 1, [0, 0, a - Math.PI / 2]), 6); b.cyl(0.04, 0.04, 0.75, 0xffd15a, M([Math.cos(a) * (R + 1.35), Math.sin(a) * (R + 1.35), 0], 1, [Math.PI / 2, 0, 0]), 6); }
    b.cyl(0.42, 0.42, 1.15, 0xff7f6e, M([0, 0, 0], 1, [Math.PI / 2, 0, 0]), 16);
    this.wheel.add(env.mesh(b.build(), 0.016));
    this.wheel.position.y = R + 2.7;
    const s = new B();
    for (const z of [-0.8, 0.8]) for (const x of [-1, 1]) { const L = Math.hypot(R + 2.7, 2.4); s.box(0.24, L, 0.16, 0x5f8fd8, M([x * 1.2, (R + 2.7) / 2, z], 1, [0, 0, x * Math.atan(2.4 / (R + 2.7))])); }
    s.cyl(3.2, 3.5, 0.35, 0xf3e4c8, M([0, 0.17, 0]), 20);
    this.root.add(env.mesh(s.build(), 0.016), this.wheel);
    for (let i = 0; i < this.n; i++) {
      const c = PASTEL[i % 6], g = new B();
      g.cyl(0.5, 0.42, 0.42, c, M([0, -0.78, 0]), 12, 0xfff0d8).add(new THREE.ConeGeometry(0.6, 0.34, 12), c, M([0, 0.12, 0])).cyl(0.52, 0.52, 0.05, 0xffffff, M([0, -0.55, 0]), 12);
      for (let k = 0; k < 4; k++) g.cyl(0.02, 0.02, 0.7, 0xffffff, M([Math.sin(k * 1.57 + 0.78) * 0.44, -0.27, Math.cos(k * 1.57 + 0.78) * 0.44]), 5);
      const m = env.mesh(g.build(), 0.013);
      this.cabs.push(m); this.root.add(m);
    }
    const N = 72;
    this.bulbs = new THREE.InstancedMesh(new B().ball(0.075, 0xffffff, undefined, undefined, 6).build(), env.mat({ glow }), N);
    for (let i = 0; i < N; i++) { const a = (i / N) * TAU; this.bulbs.setMatrixAt(i, M([Math.cos(a) * (R + 0.06), Math.sin(a) * (R + 0.06), 0.53])); this.bulbs.setColorAt(i, C(0xffffff)); }
    this.bulbs.frustumCulled = false;
    this.wheel.add(this.bulbs);
  }
  /** 把第 i0 号座舱摆到角度 a，其余随动 */
  place(a: number, i0: number, t: number) {
    this.wheel.rotation.z = a - (i0 / this.n) * TAU;
    const r = this.R + 1.35;
    this.cabs.forEach((m, i) => { const q = a + ((i - i0) / this.n) * TAU; m.position.set(Math.cos(q) * r, this.R + 2.7 + Math.sin(q) * r, 0); m.rotation.z = Math.sin(t * 1.4 + i) * 0.06; });
  }
  private c = new THREE.Color();
  update(t: number, sp = 0.16, night = 0) {
    this.place(-t * sp, 0, t);
    for (let i = 0; i < 72; i++) { const on = 0.55 + 0.45 * Math.sin(t * 8.85 - i * 0.52); this.c.setHSL((i / 72 + t * 0.05) % 1, night ? 0.85 : 0.5, night ? 0.35 + 0.35 * on : 0.72 + 0.2 * on); this.bulbs.setColorAt(i, this.c); }
    this.bulbs.instanceColor!.needsUpdate = true;
  }
}

export class Carousel {
  root = new THREE.Group(); spin = new THREE.Group(); horses: THREE.Group[] = []; R = 2.6;
  constructor(env: Env) {
    const st = new B();
    st.cyl(3.5, 3.7, 0.3, 0xffe6bc, M([0, 0.15, 0]), 28).cyl(3.3, 3.4, 0.14, 0xff9a8a, M([0, 0.36, 0]), 28);
    st.cyl(0.62, 0.7, 3.4, 0xfff3dc, M([0, 2.1, 0]), 12, 0xffd9a8);
    this.root.add(env.mesh(st.build(), 0.014));
    const r = new B(), n = 16;
    for (let i = 0; i < n; i++) {
      const g = new THREE.CylinderGeometry(0.15, 3.75, 1.25, 1, 1, true, (i / n) * TAU, TAU / n);
      r.add(g, i % 2 ? 0xffffff : 0xff6f6a, M([0, 4.55, 0]));
      const a = ((i + 0.5) / n) * TAU;
      r.add(new THREE.CylinderGeometry(3.75, 3.75, 0.42, 1, 1, true, (i / n) * TAU, TAU / n), i % 2 ? 0xffd15a : 0x6fc8d8, M([0, 3.75, 0]));
      r.ball(0.33, i % 2 ? 0xffd15a : 0x6fc8d8, M([Math.sin(a) * 3.68, 3.54, Math.cos(a) * 3.68], [1.05, 0.7, 0.3], [0, a, 0]), undefined, 8);
    }
    r.ball(0.22, 0xffd15a, M([0, 5.35, 0]), undefined, 10);
    this.spin.add(env.mesh(r.build(), 0.014, { side: THREE.DoubleSide }));
    const lm: THREE.Matrix4[] = [];
    for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU; lm.push(M([Math.sin(a) * 3.82, 3.93, Math.cos(a) * 3.82])); }
    this.spin.add(env.inst(new B().ball(0.075, 0xfff0b0, undefined, undefined, 6).build(), lm, undefined, 0, { glow: 1 }));
    for (let i = 0; i < 8; i++) {
      const g = new THREE.Group(), a = (i / 8) * TAU, c = [0xffffff, 0xffe2e8, 0xdff0ff, 0xfff1d0][i % 4], m = PASTEL[i % 6], h = new B();
      h.add(new THREE.CapsuleGeometry(0.25, 0.55, 5, 12), c, M([0, 0, 0], 1, [Math.PI / 2, 0, 0]));
      h.add(new THREE.CapsuleGeometry(0.135, 0.4, 4, 10), c, M([0, 0.32, 0.48], 1, [0.6, 0, 0]));
      h.add(new THREE.CapsuleGeometry(0.115, 0.22, 4, 10), c, M([0, 0.58, 0.72], 1, [1.9, 0, 0]));
      for (const s of [-1, 1]) { h.add(new THREE.ConeGeometry(0.05, 0.14, 6), c, M([s * 0.07, 0.76, 0.58])); h.ball(0.025, 0x3a3350, M([s * 0.105, 0.62, 0.72]), undefined, 6); }
      for (let k = 0; k < 5; k++) h.ball(0.1, m, M([0, 0.68 - k * 0.115, 0.46 - k * 0.055], [0.6, 1, 1]), undefined, 8);
      for (let k = 0; k < 4; k++) h.ball(0.09, m, M([0, 0.12 - k * 0.1, -0.52 - k * 0.07], [0.8, 1, 1]), undefined, 8);
      h.box(0.4, 0.09, 0.36, m, M([0, 0.23, 0]));
      const leg = [[0.13, 0.32, -0.7], [-0.13, 0.32, -1.2], [0.13, -0.32, 0.7], [-0.13, -0.32, 0.3]];
      for (const l of leg) { h.add(new THREE.CapsuleGeometry(0.06, 0.32, 3, 8), c, M([l[0], -0.32, l[1] + (l[2] < 0 ? 0.1 : -0.08)], 1, [l[2], 0, 0])); }
      g.add(env.mesh(h.build(), 0.012));
      g.add(env.mesh(new B().cyl(0.035, 0.035, 3.6, 0xffd97a, M([0, 0.3, 0]), 8).build(), 0.008));
      g.position.set(Math.sin(a) * this.R, 1.35, Math.cos(a) * this.R);
      g.rotation.y = a + Math.PI / 2;
      this.horses.push(g); this.spin.add(g);
    }
    this.root.add(this.spin);
  }
  update(t: number, sp = 0.5) {
    this.spin.rotation.y = t * sp;
    this.horses.forEach((h, i) => { h.position.y = 1.35 + Math.sin(t * 2.95 + i * 1.6) * 0.24; h.rotation.x = Math.cos(t * 2.95 + i * 1.6) * -0.07; });
  }
}
export function tent(env: Env, c1 = 0xff7a6a, c2 = 0xfff6e6, r = 2) {
  const b = new B(), n = 14;
  for (let i = 0; i < n; i++) { const c = i % 2 ? c1 : c2; b.add(new THREE.CylinderGeometry(r, r * 0.94, 1.5, 1, 1, true, (i / n) * TAU, TAU / n), c, M([0, 0.75, 0])); b.add(new THREE.CylinderGeometry(0.06, r * 1.12, 1.5, 1, 1, true, (i / n) * TAU, TAU / n), c, M([0, 2.2, 0])); }
  b.cyl(0.03, 0.03, 0.7, 0xffffff, M([0, 3.2, 0]), 5).box(0.5, 0.26, 0.03, 0xffc83a, M([0.26, 3.4, 0]));
  return env.mesh(b.build(), 0.014, { side: THREE.DoubleSide });
}
export function track(env: Env, cv: THREE.Curve<THREE.Vector3>, n = 160, col = 0xff7a6a, ground = 0, sup = true) {
  const b = new B(), up = V(0, 1, 0);
  const off = (s: number, y: number) => new THREE.CatmullRomCurve3([...Array(n + 1)].map((_, i) => { const p = cv.getPoint(i / n), t = cv.getTangent(i / n), sd = t.clone().cross(up).normalize(); return p.addScaledVector(sd, s).add(V(0, y, 0)); }));
  for (const s of [-0.32, 0.32]) b.add(new THREE.TubeGeometry(off(s, 0), n, 0.05, 6), col);
  b.add(new THREE.TubeGeometry(off(0, -0.28), n, 0.08, 6), 0xffffff);
  for (let i = 0; i < n; i++) {
    const p = cv.getPoint(i / n), t = cv.getTangent(i / n);
    b.box(0.72, 0.05, 0.1, 0xffe9b8, M(p, 1, [0, Math.atan2(t.x, t.z), 0]));
    if (sup && i % 8 === 0 && p.y - ground > 1) b.cyl(0.06, 0.09, p.y - ground - 0.3, 0xdfe9ff, M([p.x, (p.y + ground) / 2 - 0.15, p.z]), 6);
  }
  return env.mesh(b.build(), 0.012);
}
export function cart(env: Env) {
  const b = new B();
  b.box(1.15, 0.45, 1.5, 0xff6a5a, M([0, 0.32, 0]), 0xff9a6a).box(1.2, 0.08, 1.55, 0xffffff, M([0, 0.55, 0])).box(1.0, 0.5, 0.14, 0x5a7fd8, M([0, 0.72, -0.62], 1, [-0.15, 0, 0]));
  b.ball(0.5, 0xffd15a, M([0, 0.36, 0.78], [1.1, 0.55, 0.6]), undefined, 12);
  for (const s of [-1, 1]) { b.ball(0.12, 0xfff6c8, M([s * 0.32, 0.42, 1.03], [1, 1, 0.5]), undefined, 8); for (const z of [-0.45, 0.45]) b.cyl(0.14, 0.14, 0.1, 0x4a4f7a, M([s * 0.45, 0.08, z], 1, [0, 0, Math.PI / 2]), 10); }
  return env.mesh(b.build(), 0.013);
}
export function balloon(env: Env, c1 = 0xff7f6e, c2 = 0xfff4dc) {
  const b = new B(), n = 14, pr = [[0.02, 2.15], [0.85, 1.95], [1.4, 1.35], [1.5, 0.7], [1.2, -0.1], [0.65, -0.95], [0.4, -1.3]].map((p) => new THREE.Vector2(p[0], p[1]));
  const sp = new THREE.SplineCurve(pr).getPoints(14);
  for (let i = 0; i < n; i++) b.add(new THREE.LatheGeometry(sp, 2, (i / n) * TAU, TAU / n), i % 2 ? c1 : c2);
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.78; b.cyl(0.015, 0.015, 1.1, 0xb08050, M([Math.sin(a) * 0.4, -1.75, Math.cos(a) * 0.4]), 4); }
  b.cyl(0.52, 0.42, 0.55, 0xc98a50, M([0, -2.5, 0]), 14, 0xe8b070).add(new THREE.TorusGeometry(0.52, 0.06, 6, 20), 0xffe2b0, M([0, -2.22, 0], 1, [Math.PI / 2, 0, 0]));
  return env.mesh(b.build(), 0.014, { side: THREE.DoubleSide });
}
export function ticketTex() {
  return canvasTex(1024, 512, (g) => {
    g.fillStyle = "#ffd34d"; g.beginPath(); g.roundRect(16, 16, 992, 480, 34); g.fill();
    g.globalCompositeOperation = "destination-out"; for (const y of [0, 512]) { g.beginPath(); g.arc(730, y, 42, 0, TAU); g.fill(); } g.globalCompositeOperation = "source-over";
    g.strokeStyle = "#e8503a"; g.lineWidth = 9; g.strokeRect(52, 52, 620, 408); g.setLineDash([18, 16]); g.beginPath(); g.moveTo(730, 60); g.lineTo(730, 452); g.stroke(); g.setLineDash([]);
    g.fillStyle = "#c93a2e"; g.textAlign = "center"; g.font = "94px MVKuai"; g.fillText("人生游乐园", 362, 178);
    g.font = "66px MVKuai"; g.fillText("快乐入场券", 362, 290); g.font = "40px MVKuai"; g.fillStyle = "#7a4a28"; g.fillText("一人一张 · 永久有效", 362, 400);
    g.save(); g.translate(868, 256); g.rotate(-Math.PI / 2); g.fillStyle = "#c93a2e"; g.font = "62px MVKuai"; g.fillText("No.0001", 0, 20); g.restore();
  });
}
export function ticket(env: Env, w = 1) {
  const m = new THREE.Mesh(new B().add(new THREE.PlaneGeometry(w, w / 2, 1, 1), 0xffffff).build(), env.mat({ map: ticketTex(), side: THREE.DoubleSide, glow: 0.35 }));
  return m;
}
export function gate(env: Env) {
  const g = new THREE.Group(), b = new B();
  for (const s of [-1, 1]) {
    b.box(1.1, 4.6, 1.1, 0xfff0d2, M([s * 3.3, 2.3, 0]), 0xffdfae).box(1.35, 0.3, 1.35, 0xff7f6e, M([s * 3.3, 4.7, 0])).box(1.35, 0.35, 1.35, 0x6fb8e0, M([s * 3.3, 0.17, 0]));
    b.add(new THREE.ConeGeometry(0.95, 1.5, 4), 0xff7f6e, M([s * 3.3, 5.6, 0], 1, [0, Math.PI / 4, 0])).ball(0.17, 0xffd15a, M([s * 3.3, 6.4, 0]), undefined, 8);
    for (let k = 0; k < 3; k++) b.ball(0.2, [0xffd15a, 0x7fd0c8, 0xf79ac0][k], M([s * 3.3, 1.4 + k * 1.05, 0.56], [1, 1, 0.35]), undefined, 10);
  }
  b.add(new THREE.TorusGeometry(3.3, 0.32, 8, 40, Math.PI), 0x6fb8e0, M([0, 4.6, 0], [1, 0.72, 1]));
  g.add(env.mesh(b.build(), 0.016));
  const s = sign(env, 5.4, 1.35, (c, W, H) => { c.fillStyle = "#ff6f5e"; c.beginPath(); c.roundRect(8, 8, W - 16, H - 16, 90); c.fill(); c.lineWidth = 14; c.strokeStyle = "#fff4d8"; c.stroke(); c.fillStyle = "#fffbe8"; c.font = "150px MVKuai"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("人生游乐园", W / 2, H / 2 + 6); }, { glow: 0.7 });
  s.position.set(0, 5.6, 0.45); g.add(s);
  const ms: THREE.Matrix4[] = [], cs: THREE.Color[] = [];
  for (let i = 0; i < 27; i++) { const a = (i / 26) * Math.PI; ms.push(M([Math.cos(a) * 3.75, 4.6 + Math.sin(a) * 2.7, 0.2])); cs.push(C([0xfff0a0, 0xffb0a0, 0xa0f0e8][i % 3])); }
  g.add(env.inst(new B().ball(0.11, 0xffffff, undefined, undefined, 7).build(), ms, cs, 0, { glow: 1 }));
  const doors: THREE.Group[] = [];
  for (const sd of [-1, 1]) {
    const d = new THREE.Group(), f = new B();
    for (let i = 0; i < 6; i++) f.cyl(0.05, 0.05, 2.6 + i * 0.16, 0xffffff, M([-sd * (0.25 + i * 0.45), 1.4 + i * 0.08, 0]), 6);
    f.box(2.7, 0.1, 0.1, 0xffd15a, M([-sd * 1.38, 0.5, 0])).box(2.7, 0.1, 0.1, 0xffd15a, M([-sd * 1.38, 2.2, 0]));
    d.add(env.mesh(f.build(), 0.012)); d.position.set(sd * 2.76, 0, 0); g.add(d); doors.push(d);
  }
  return { g, doors };
}
export function house(c = 0xffe0b8, r = 0xff7f6e, w = 1.6, h = 1.8) {
  const b = new B().box(w, h, w, c, M([0, h / 2, 0])).add(new THREE.ConeGeometry(w * 0.95, w * 0.8, 4), r, M([0, h + w * 0.4, 0], 1, [0, Math.PI / 4, 0]));
  b.box(0.36, 0.7, 0.05, 0x9a5a40, M([0, 0.35, w / 2])); for (const s of [-1, 1]) b.box(0.34, 0.36, 0.05, 0xffe89a, M([s * w * 0.27, h * 0.68, w / 2])).box(0.05, 0.36, 0.34, 0xffe89a, M([w / 2, h * 0.68, s * w * 0.27]));
  return b.build();
}
export function lamp(env: Env, glow = 0.6) {
  const g = new THREE.Group();
  g.add(env.mesh(new B().cyl(0.05, 0.08, 2.6, 0x4a5a98, M([0, 1.3, 0]), 8).cyl(0.16, 0.2, 0.2, 0x4a5a98, M([0, 0.1, 0]), 8).add(new THREE.ConeGeometry(0.26, 0.2, 8), 0x4a5a98, M([0, 3.05, 0])).build(), 0.01));
  g.add(env.mesh(new B().ball(0.19, 0xffe9a0, M([0, 2.82, 0]), undefined, 10).build(), 0.008, { glow }));
  return g;
}

/** 本鲸标志道具：蓝白瓷碗 + 饱满白米饭 + 筷子 */
export function riceBowl(env: Env, sticks = true) {
  const b = new B();
  const prof = [[0.001, 0], [0.16, 0], [0.18, 0.04], [0.3, 0.16], [0.34, 0.28], [0.31, 0.28], [0.24, 0.12], [0.001, 0.08]].map((p) => new THREE.Vector2(p[0], p[1]));
  b.add(new THREE.LatheGeometry(prof, 20), 0x2d66c4, undefined, { col2: 0xf4f8ff });
  b.add(new THREE.TorusGeometry(0.325, 0.018, 6, 22), 0x2d66c4, M([0, 0.26, 0], 1, [Math.PI / 2, 0, 0]));
  b.ball(0.285, 0xfffdf6, M([0, 0.25, 0], [1, 0.68, 1]), 0xfff5e0, 14);
  if (sticks) {
    for (const s of [-1, 1]) {
      b.cyl(0.011, 0.015, 0.62, 0xc98b52, M([0.08, 0.36, s * 0.035], 1, [0.08 * s, 0.2, -1.18]), 6);
    }
  }
  return env.mesh(b.build(), 0.009, { glow: 0.22, side: THREE.DoubleSide });
}

/** 本鲸专武：银蓝卷边铁盆（饭盆 / 接雨盆两用） */
export function ironBasin(env: Env, water = false) {
  const b = new B();
  const prof = [[0.001, 0], [0.28, 0], [0.38, 0.22], [0.42, 0.24], [0.39, 0.24], [0.27, 0.04], [0.001, 0.04]].map((p) => new THREE.Vector2(p[0], p[1]));
  b.add(new THREE.LatheGeometry(prof, 24), 0x8ea4cc, undefined, { col2: 0xe6f0ff });
  b.add(new THREE.TorusGeometry(0.405, 0.024, 7, 26), 0xdce8ff, M([0, 0.235, 0], 1, [Math.PI / 2, 0, 0]));
  if (water) b.cyl(0.34, 0.34, 0.02, 0x7fd4ff, M([0, 0.16, 0]), 20, 0xdff8ff);
  return env.mesh(b.build(), 0.009, { spec: 0.45, glow: 0.18, side: THREE.DoubleSide });
}

/** 本鲸喜好物：金黄小鱼干 */
export function driedFish(env: Env) {
  const b = new B();
  b.ball(0.2, 0xf29b30, M([0, 0.08, 0], [1.45, 0.45, 0.65]), 0xffcf68, 12);
  b.add(new THREE.ConeGeometry(0.14, 0.2, 4), 0xe68422, M([-0.32, 0.08, 0], [1, 1, 0.3], [0, 0, -Math.PI / 2]));
  b.ball(0.026, 0x3a241c, M([0.17, 0.11, 0.09]), undefined, 6);
  return env.mesh(b.build(), 0.008, { glow: 0.3 });
}

/** 本鲸扮小克彩蛋：Claude 挂绳工牌 */
export function claudeBadge(env: Env, w = 0.65) {
  const g = new THREE.Group();
  const card = sign(env, w, w * 0.68, (c, W, H) => {
    c.fillStyle = "#e07a2e";
    c.beginPath(); c.roundRect(12, 12, W - 24, H - 24, 56); c.fill();
    c.fillStyle = "#fffaf2";
    c.beginPath(); c.roundRect(42, 42, W - 84, H - 84, 34); c.fill();
    c.fillStyle = "#4a2c18";
    c.font = "bold 190px sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("Claude", W / 2, H / 2 + 12);
  }, { glow: 0.35 });
  const strap = env.mesh(
    new B()
      .box(w * 0.18, w * 0.14, 0.04, 0x8d95a8, M([0, w * 0.36, 0]))
      .add(new THREE.TorusGeometry(w * 0.42, 0.022, 6, 20, Math.PI), 0xe07a2e, M([0, w * 0.42, 0], [0.75, 1.25, 1]))
      .build(),
    0.007,
  );
  g.add(card, strap);
  return g;
}
