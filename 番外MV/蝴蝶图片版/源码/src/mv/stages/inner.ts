import * as THREE from "three";
import { NOISE } from "../core/atmos";
import { Beam, Drift, Ribbon, Splash } from "../core/fx";
import { JCOL, Jars } from "../core/jar";
import { BigWhale, clouds, fishGeo, grassGeo, moonMesh, sunflowerGeo, treeGeo } from "../core/models";
import { Builder, C, TAU, V, clamp, eback, hash, instances, noise2, rng, ss } from "../core/util";
import { Stage } from "./outdoor";

/* ================================================================== lamp room: the hideout */
export const RIM_N = 30;
export class Lamp extends Stage {
  lens: THREE.Mesh;
  lu: any;
  core: THREE.Mesh;
  ribbons: Ribbon[] = [];
  dust: Drift;
  sparks: Drift;
  beam: Beam;
  bulbs: THREE.InstancedMesh;
  desk: THREE.MeshBasicMaterial;
  glowL: THREE.PointLight;
  deskL: THREE.PointLight;
  /** things they brought up here, each with a pop-in scale */
  things: THREE.Group[] = [];
  /** resting places on the sill */
  spots: { p: THREE.Vector3; type: number; s: number }[] = [];
  private cl: (t: number) => void;
  constructor() {
    super();
    const { atm, scene } = this;
    atm.addSea([], -15);
    this.jars = new Jars(atm, RIM_N + 6);
    const b = new Builder();
    const wood = "#c79a78";
    const R = 3.9;
    b.cyl(5.75, 5.9, 0.35, 0, -0.2, 0, "#dcc9b8", { seg: 56, ao: 0 });
    for (let i = 0; i < 17; i++) {
      const x = (i - 8) * 0.46;
      const l = 2 * Math.sqrt(Math.max(0.1, 3.85 * 3.85 - x * x));
      b.box(0.44, 0.06, l, x, 0.01, 0, "#b98a68", { vary: 0.22, r: 0.015, ao: 0 });
    }
    const N = 12;
    for (let i = 0; i < N; i++) {
      const a = ((i + 0.5) / N) * TAU;
      const a2 = ((i + 1) / N) * TAU;
      const w = 2 * R * Math.sin(Math.PI / N) + 0.06;
      b.box(w, 1.0, 0.16, Math.sin(a2) * R, 0.5, Math.cos(a2) * R, "#f1e0cb", { ry: a2, r: 0.03, ao: 0.3 });
      for (let k = 0; k < 4; k++) b.box(0.03, 0.86, 0.03, Math.sin(a2 + (k - 1.5) * 0.12) * (R - 0.09), 0.5, Math.cos(a2 + (k - 1.5) * 0.12) * (R - 0.09), "#dcc3a6", { ry: a2, r: 0.01, ao: 0 });
      b.box(w, 0.09, 0.62, Math.sin(a2) * (R - 0.12), 1.05, Math.cos(a2) * (R - 0.12), wood, { ry: a2, r: 0.03, ao: 0 });
      b.box(0.17, 2.5, 0.2, Math.sin(a) * R, 2.1, Math.cos(a) * R, "#e9d5bd", { ry: a, r: 0.04, ao: 0.1 });
      b.box(w, 0.05, 0.07, Math.sin(a2) * R, 2.62, Math.cos(a2) * R, "#e9d5bd", { ry: a2, r: 0.015, ao: 0 });
      b.box(w, 0.34, 0.24, Math.sin(a2) * R, 3.4, Math.cos(a2) * R, "#e9d5bd", { ry: a2, r: 0.05, ao: 0 });
      b.box(0.13, 3.9, 0.16, Math.sin(a) * 1.95, 4.35, Math.cos(a) * 1.95, wood, { ry: a, rx: 1.06, r: 0.03, ao: 0 });
    }
    b.lathe([[0.001, 5.55], [0.5, 5.4], [2.4, 4.45], [4.25, 3.52], [4.32, 3.6], [2.4, 4.6], [0.4, 5.62], [0.001, 5.7]], 0, 0, 0, "#5f8f98", { seg: 40, ao: 0 });
    // gallery rail
    for (let i = 0; i < 32; i++) b.cyl(0.03, 0.03, 0.95, Math.sin((i / 32) * TAU) * 5.5, 0.45, Math.cos((i / 32) * TAU) * 5.5, "#f4ebe0", { seg: 7 });
    b.tor(5.5, 0.05, 0, 0.94, 0, "#fff6ea", { rx: Math.PI / 2, seg: 72, ao: 0 }).tor(5.5, 0.03, 0, 0.5, 0, "#f4ebe0", { rx: Math.PI / 2, seg: 72, ao: 0 });
    // plinth
    b.cyl(0.74, 0.92, 0.18, 0, 0.12, 0, "#8a7468", { seg: 30 }).cyl(0.6, 0.66, 0.72, 0, 0.5, 0, "#d8a85a", { seg: 30 }).tor(0.66, 0.05, 0, 0.86, 0, "#f0c878", { rx: Math.PI / 2 }).tor(0.68, 0.035, 0, 0.24, 0, "#f0c878", { rx: Math.PI / 2 });
    b.tor(0.72, 0.045, 0, 2.62, 0, "#f0c878", { rx: Math.PI / 2 }).cyl(0.2, 0.7, 0.24, 0, 2.76, 0, "#d8a85a", { seg: 26 }).ball(0.12, 0, 2.95, 0, "#f0c878");
    for (let i = 0; i < 6; i++) b.cyl(0.03, 0.03, 1.8, Math.sin((i / 6) * TAU) * 0.74, 1.74, Math.cos((i / 6) * TAU) * 0.74, "#f0c878", { seg: 7 });
    scene.add(b.mesh(atm.soft({ rim: 0.5, side: THREE.DoubleSide })));
    // beehive lens
    const pr: [number, number][] = [];
    for (let i = 0; i <= 60; i++) {
      const y = i / 60;
      const e = Math.pow(Math.sin(Math.PI * (0.08 + 0.84 * y)), 0.55) * 0.64;
      pr.push([e - 0.045 * ((i % 5) / 5), 0.92 + y * 1.66]);
    }
    this.lu = { uGlow: { value: 0 }, uGC: { value: new THREE.Color("#ffe0a0") }, uRb: { value: 0 } };
    this.lens = new THREE.Mesh(
      new THREE.LatheGeometry(pr.map((p) => new THREE.Vector2(...p)), 44),
      new THREE.ShaderMaterial({
        uniforms: { ...atm.u, ...this.lu }, transparent: true, side: THREE.DoubleSide, depthWrite: false,
        vertexShader: `varying vec3 vN,vW,vP;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
        fragmentShader: `varying vec3 vN,vW,vP;uniform vec3 uAmbC,uKeyC,uKeyDir,uRim,uGC;uniform float uGlow,uRb,uTime;${NOISE}
void main(){vec3 v=normalize(cameraPosition-vW);vec3 n=normalize(vN);if(dot(n,v)<0.)n=-n;float f=pow(1.-max(dot(n,v),0.),2.2);float bd=.5+.5*cos(vP.y*46.);
 vec3 h=normalize(uKeyDir+v);float s=pow(max(dot(n,h),0.),60.);float a=atan(vP.z,vP.x);vec3 rb=.55+.45*cos(6.283*(vec3(0.,.33,.67)+a*.16+vP.y*.5-uTime*.12));
 vec3 g=mix(uGC,rb*1.4,uRb);vec3 c=(uAmbC*.55+uRim*.3)*(f*.9+bd*.10)+uKeyC*s*2.+g*uGlow*(.35+bd*.9+f*.7);float al=clamp(.10+f*.5+bd*.10+s+uGlow*.5,0.,1.);gl_FragColor=vec4(c/max(al,.1),al);}`,
      }),
    );
    this.lens.renderOrder = 4;
    scene.add(this.lens);
    this.core = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), new THREE.MeshBasicMaterial({ color: 0 }));
    this.core.position.y = 1.75;
    scene.add(this.core);
    this.glowL = new THREE.PointLight("#ffd9a0", 0, 14, 1.6);
    this.glowL.position.set(0, 1.9, 0);
    scene.add(this.glowL);
    // sill bottles
    const kinds = [0, 5, 3, 2, 6, 1, 4];
    for (let i = 0; i < RIM_N; i++) {
      const a = Math.PI + ((i % 2 ? 1 : -1) * Math.ceil(i / 2) * TAU) / (RIM_N + 3);
      const rr = R - 0.2 - hash(i) * 0.12;
      this.spots.push({ p: V(Math.sin(a) * rr, 1.1, Math.cos(a) * rr), type: kinds[(i * 3 + (i >> 2)) % 7], s: 0.62 + hash(i * 3) * 0.24 });
    }
    // ribbons from the sill into the lens
    for (let i = 0; i < 14; i++) {
      const s = this.spots[i * 2 + 1 > 27 ? i : i * 2];
      const a0 = Math.atan2(s.p.x, s.p.z);
      const dir = i % 2 ? 1 : -1;
      const pts = [s.p.clone().add(V(0, 0.5, 0)), s.p.clone().multiplyScalar(0.93).add(V(0, 1.2 + hash(i) * 0.6, 0))];
      const turns = 1.1 + hash(i * 3) * 0.7;
      for (let k = 1; k <= 9; k++) {
        const f = k / 9;
        const a = a0 + dir * f * turns * TAU * 0.72;
        const r = 2.9 * Math.pow(1 - f, 1.1) + 0.18;
        pts.push(V(Math.sin(a) * r, 2.5 + Math.sin(f * 5 + i) * 0.5 * (1 - f) - f * 0.75 + hash(i * 7) * 0.6 * (1 - f), Math.cos(a) * r));
      }
      this.ribbons.push(new Ribbon(scene, pts, JCOL[s.type], ["#ffe6c0", "#c0f0ff", "#ffd0f0"][i % 3], 0.05 + hash(i) * 0.03, i * 2.1));
    }
    // keepsakes
    const soft = atm.soft({ rim: 0.8 });
    const thing = (x: number, y: number, z: number, f: (q: Builder) => void, m: THREE.Material = soft) => {
      const q = new Builder();
      f(q);
      const g = new THREE.Group();
      g.add(q.mesh(m));
      g.position.set(x, y, z);
      scene.add(g);
      this.things.push(g);
      return g;
    };
    thing(0, 0.05, 0, (q) => {
      q.cyl(3.0, 3.0, 0.05, 0, 0, 0, "#e9b48c", { seg: 48, ao: 0 }).cyl(2.7, 2.7, 0.06, 0, 0, 0, "#fff0dc", { seg: 48, ao: 0 }).cyl(2.45, 2.45, 0.07, 0, 0, 0, "#7fb4c4", { seg: 48, ao: 0 }).cyl(1.6, 1.6, 0.08, 0, 0, 0, "#fff0dc", { seg: 48, ao: 0 });
    });
    thing(-2.35, 0.1, -1.5, (q) => q.ball(0.46, 0, 0.15, 0, "#ff9d52", { sy: 0.4 }).ball(0.4, -0.25, 0.42, -0.3, "#ffd28a", { sz: 0.4, rx: -0.4 }));
    thing(2.35, 0.1, -1.4, (q) => q.ball(0.46, 0, 0.15, 0, "#5a86d8", { sy: 0.4 }).ball(0.4, 0.25, 0.42, -0.3, "#a9c8f6", { sz: 0.4, rx: -0.4 }));
    thing(-2.55, 0, 0.75, (q) => {
      q.cyl(0.5, 0.5, 0.06, 0, 0.62, 0, "#d3a57e", { seg: 26 }).cyl(0.05, 0.05, 0.6, 0, 0.3, 0, "#96705a", { seg: 8 }).cyl(0.26, 0.3, 0.05, 0, 0.03, 0, "#96705a", { seg: 18 });
      q.box(0.4, 0.06, 0.3, -0.1, 0.69, 0.14, "#b85f74", { ry: 0.4 }).box(0.36, 0.05, 0.27, -0.08, 0.745, 0.14, "#4f7fa6", { ry: 0.1 }).cyl(0.03, 0.05, 0.3, 0.2, 0.8, -0.14, "#d8a85a", { seg: 10 }).cyl(0.09, 0.2, 0.18, 0.2, 1.0, -0.14, "#ffe6bc", { seg: 18 });
    });
    thing(1.5, 3.5, -1.6, (q) => {
      q.cyl(0.008, 0.008, 0.6, 0, 0.3, 0, "#8a7468", { seg: 4 }).box(1.1, 0.03, 0.03, 0, 0, 0, "#c79a78", { r: 0.01 });
      for (const [x, y, c] of [[-0.5, -0.5, "#6f96e0"], [0.02, -0.72, "#ffd28a"], [0.5, -0.42, "#f0a0b8"]] as const) {
        q.cyl(0.006, 0.006, -y, x, y / 2, 0, "#8a7468", { seg: 4 }).ball(0.16, x, y - 0.1, 0, c, { sx: 1.35, sy: 0.8, sz: 0.7, seg: 14 }).ball(0.09, x - 0.27, y - 0.04, 0, c, { sx: 0.8, sy: 0.4, sz: 1.3, seg: 8, rz: -0.5 });
      }
    });
    thing(2.75, 0, 0.6, (q) => {
      q.box(0.7, 0.5, 0.5, 0, 0.25, 0, "#c98f66", { r: 0.04, vary: 0.1 }).box(0.74, 0.06, 0.54, 0, 0.52, 0, "#e2b48a").cyl(0.16, 0.13, 0.26, -0.12, 0.68, 0, "#fff6e6", { seg: 16 });
      for (let k = 0; k < 3; k++) {
        const x = -0.12 + (k - 1) * 0.12;
        q.cyl(0.014, 0.014, 0.5, x, 1, 0.02 * k, "#6da04a", { seg: 5, rz: -(k - 1) * 0.25 });
        for (let i = 0; i < 9; i++) q.ball(0.055, x + (k - 1) * 0.06 + Math.cos((i / 9) * TAU) * 0.11, 1.27 + Math.sin((i / 9) * TAU) * 0.11, 0.05, "#ffc62a", { sx: 1.2, sy: 0.6, sz: 0.3, rz: (i / 9) * TAU, seg: 7, ao: 0 });
        q.ball(0.07, x + (k - 1) * 0.06, 1.27, 0.06, "#6a3a1c", { sz: 0.5, seg: 9 });
      }
    });
    // little lights under the eaves
    this.bulbs = instances(new THREE.SphereGeometry(0.055, 10, 8), new THREE.MeshBasicMaterial(), 46, (i, o) => {
      const a = (i / 46) * TAU;
      o.position.set(Math.sin(a) * 3.62, 3.12 - Math.abs(Math.sin((i / 46) * 12 * Math.PI)) * 0.2, Math.cos(a) * 3.62);
    }, false);
    scene.add(this.bulbs);
    this.desk = new THREE.MeshBasicMaterial({ color: 0 });
    const db = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), this.desk);
    db.position.set(-2.35, 0.94, 0.61);
    scene.add(db);
    this.deskL = new THREE.PointLight("#ffb566", 0, 7, 1.8);
    this.deskL.position.set(-2.2, 1.25, 0.6);
    scene.add(this.deskL);
    this.dust = new Drift(scene, { n: 260, box: [7, 4.4, 7], vel: [0.05, 0.03, 0.02], size: 0.03, colors: ["#fff0d0", "#ffe0b0"], k: 1.3, sway: 0.3 });
    this.sparks = new Drift(scene, { n: 420, box: [6.6, 4.6, 6.6], vel: [0.1, 0.4, 0], size: 0.09, colors: ["#ffb070", "#7fe8e0", "#ff9ac8", "#ffe48a", "#a8a0ff"], k: 2.4, mode: "spark", sway: 0.6 });
    this.beam = new Beam(scene, 120, 0.4, 9);
    this.beam.g.position.y = 1.8;
    const land = new Builder();
    for (let i = 0; i < 24; i++) land.ball(9 + hash(i) * 7, (i - 6) * 7 + 6, -17 + hash(i * 2) * 5, 46 + hash(i * 3) * 22, "#6f9a70", { sy: 0.6, seg: 14 });
    scene.add(land.mesh(atm.soft({}), false));
    this.cl = clouds(atm, scene, [
      { p: [-60, 4, -96], s: 5.4 }, { p: [-20, 10, -120], s: 5 }, { p: [34, 5, -110], s: 6 }, { p: [80, 9, -80], s: 5 }, { p: [-90, 8, -60], s: 6 }, { p: [10, -4, -150], s: 7 }, { p: [-70, 14, 20], s: 5 }, { p: [80, 12, 30], s: 5 },
    ], 0.2);
    this.actor("whale");
    this.actor("claude");
  }
  /** sill of bottles; n bottles filled, each brightness from f */
  sill(n: number, f: (i: number) => { glow?: number; open?: number; fill?: number; type?: number; vis?: boolean } = () => ({})) {
    for (let i = 0; i < RIM_N; i++) {
      if (i >= n) {
        this.jars!.set(i, { vis: false });
        continue;
      }
      const s = this.spots[i];
      this.jars!.set(i, { p: s.p, s: s.s, type: s.type, ry: hash(i * 9) * 6, glow: 0.8, ...f(i) });
    }
  }
  string(k: number, t: number) {
    const c = new THREE.Color();
    for (let i = 0; i < 46; i++) {
      c.set(["#ffc27a", "#ffe0a8", "#ffa88a"][i % 3]).multiplyScalar(0.12 + clamp(k * 46 - i) * (3.4 + Math.sin(t * 2 + i) * 0.7));
      this.bulbs.setColorAt(i, c);
    }
    this.bulbs.instanceColor!.needsUpdate = true;
  }
  fix(k: (i: number) => number) {
    this.things.forEach((g, i) => {
      const q = k(i);
      g.visible = q > 0.001;
      g.scale.setScalar(Math.max(0.001, eback(q)));
    });
  }
  glow(k: number, col = "#ffdf9c", rb = 0) {
    this.lu.uGlow.value = k;
    this.lu.uGC.value.set(col);
    this.lu.uRb.value = rb;
    (this.core.material as THREE.MeshBasicMaterial).color.set(col).multiplyScalar(0.10 + k * 4.6);
    this.glowL.color.set(col);
    this.glowL.intensity = k * 15;
  }
  lampOn(k: number) {
    this.desk.color.set("#ffc27a").multiplyScalar(0.2 + k * 6);
    this.deskL.intensity = k * 9;
  }
  reset() {
    super.reset();
    this.ribbons.forEach((r) => r.update(0, 0));
    this.lens.visible = true;
    this.string(0, 0);
    this.fix(() => 1);
    this.glow(0);
    this.lampOn(0);
    this.sparks.update(0, V(), 0);
    this.beam.update(0, 0, 0);
  }
  tick(t: number) {
    this.atm.u.uTime.value = t;
    this.cl(t);
    this.dust.update(t, V(0, 2, 0), 1);
    this.things[4].rotation.y = Math.sin(t * 0.4) * 0.7;
  }
}

/* ================================================================== sunflower field */
export class Field extends Stage {
  petals: Drift;
  moon: THREE.Mesh;
  mu: any;
  mill = new THREE.Group();
  private cl: (t: number) => void;
  static path = (z: number) => Math.sin(z * 0.16) * 2.2;
  static h = (x: number, z: number) => noise2(x * 0.05 + 3, z * 0.05) * 1.3 + ss(-20, -70, z) * 4;
  constructor() {
    super();
    const { atm, scene } = this;
    this.jars = new Jars(atm, 2);
    const g = new THREE.PlaneGeometry(220, 200, 110, 100).rotateX(-Math.PI / 2).translate(0, 0, -50);
    const p = g.attributes.position as THREE.BufferAttribute;
    const col = new Float32Array(p.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      p.setY(i, Field.h(x, z));
      c.set("#7fb255").lerp(C("#e8b83a"), ss(-14, -40, z) * (0.55 + noise2(x * 0.3, z * 0.3) * 0.4));
      c.lerp(C("#e6c795"), Math.max(ss(1.35, 0.7, Math.abs(x - Field.path(z))), ss(2.5, 1.9, Math.hypot(x - Field.path(-2.6), z + 2.4))));
      col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, atm.soft({ rim: 0.3, rough: 1 }));
    m.receiveShadow = true;
    scene.add(m);
    const r = rng(31);
    const pts: [number, number][] = [];
    for (let k = 0; k < 6000 && pts.length < 1250; k++) {
      const z = 9 - Math.pow(r(), 1.35) * 52;
      const x = (r() - 0.5) * (24 + (9 - z) * 0.95);
      if (Math.abs(x - Field.path(z)) < 1.15 || Math.hypot(x - Field.path(-2.6), z + 2.2) < 2.7) continue;
      if (z > 2 && pts.some((q) => Math.hypot(q[0] - x, q[1] - z) < 0.42)) continue;
      pts.push([x, z]);
    }
    const near = pts.filter((q) => q[1] > -6 && Math.abs(q[0]) < 9);
    const far = pts.filter((q) => !(q[1] > -6 && Math.abs(q[0]) < 9));
    const fm = atm.soft({ wind: 0.035, rim: 0.9 });
    for (const [list, d] of [[near, 1], [far, 0]] as const)
      scene.add(
        instances(sunflowerGeo(d), fm, list.length, (i, o, cc) => {
          const [x, z] = list[i];
          o.position.set(x, Field.h(x, z) - 0.05, z);
          o.scale.setScalar(0.72 + hash(i * 1.3 + d) * 0.38);
          o.rotation.y = (hash(i * 2.9) - 0.5) * 0.9;
          const k = 0.92 + hash(i * 7.7) * 0.14;
          cc.setRGB(k, k, k);
        }, d === 1),
      );
    scene.add(
      instances(grassGeo(), atm.soft({ wind: 0.5, rim: 0.6 }), 700, (i, o, cc) => {
        const z = 8 - hash(i) * 24;
        const x = Field.path(z) + (hash(i * 3) > 0.5 ? 1 : -1) * (0.95 + hash(i * 5) * 1.2);
        o.position.set(x, Field.h(x, z), z);
        o.scale.setScalar(0.8 + hash(i * 7) * 0.8);
        cc.setHSL(0.26 + hash(i) * 0.05, 0.5, 0.5);
      }, false),
    );
    scene.add(
      instances(treeGeo(7), atm.soft({ wind: 0.02, rim: 0.8 }), 40, (i, o, cc) => {
        const x = (hash(i) - 0.5) * 150, z = -58 - hash(i * 2) * 28;
        o.position.set(x, Field.h(x, z), z);
        o.scale.setScalar(2.6 + hash(i * 3) * 2);
        cc.setHSL(0.29, 0.4, 0.45 + hash(i) * 0.1);
      }),
    );
    const hero = new THREE.Mesh(sunflowerGeo(2), atm.soft({ wind: 0.02, rim: 0.9 }));
    hero.position.set(1.0, Field.h(1, 5), 5);
    hero.scale.setScalar(1.12);
    hero.castShadow = true;
    scene.add(hero);
    const b = new Builder();
    b.lathe([[1.5, 0], [1.1, 4.4], [1.15, 4.5]], 0, 0, 0, "#fff6ea", { seg: 26 }).lathe([[1.25, 0], [0.9, 0.6], [0.001, 1.25]], 0, 4.4, 0, "#d9694f", { seg: 26 }).box(0.7, 1.3, 0.2, 0, 0.7, 1.42, "#8a5a44").box(0.45, 0.6, 0.15, 0, 2.9, 1.22, "#5a86d8");
    const wm = b.mesh(atm.soft({ rim: 0.7 }));
    wm.position.set(-13, Field.h(-13, -34), -34);
    wm.scale.setScalar(1.6);
    scene.add(wm);
    const bl = new Builder();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * TAU;
      bl.box(0.1, 3.4, 0.08, -Math.sin(a) * 1.7, Math.cos(a) * 1.7, 0, "#a5795c", { rz: a }).box(0.62, 2.6, 0.03, -Math.sin(a) * 2 + Math.cos(a) * 0.28, Math.cos(a) * 2 + Math.sin(a) * 0.28, 0, "#fff0dc", { rz: a });
    }
    this.mill.add(bl.mesh(atm.soft({})));
    this.mill.position.set(-13, Field.h(-13, -34) + 7, -31.7);
    this.mill.scale.setScalar(1.5);
    scene.add(this.mill);
    const cu: { p: [number, number, number]; s: number }[] = [];
    for (let i = 0; i < 22; i++) cu.push({ p: [(hash(i * 3.3) - 0.5) * 230, 6 + hash(i * 7) * 30 * (0.4 + hash(i)), -120 - hash(i * 5) * 60], s: 6 + hash(i * 9) * 9 });
    this.cl = clouds(atm, scene, cu, 0.5);
    this.petals = new Drift(scene, { n: 260, box: [20, 7, 20], vel: [-1.4, 0.1, 0.4], size: 0.12, colors: ["#ffd23a", "#ffe88a", "#fff6d8"], mode: "petal", sway: 0.9 });
    const mo = moonMesh(atm);
    this.moon = mo.m;
    this.mu = mo.u;
    this.moon.visible = false;
    scene.add(this.moon);
    this.actor("whale");
    this.actor("claude");
  }
  reset() {
    super.reset();
    this.moon.visible = false;
  }
  tick(t: number, cam: THREE.PerspectiveCamera) {
    this.atm.u.uTime.value = t;
    this.cl(t);
    this.mill.rotation.z = -t * 0.7;
    this.petals.update(t, V(cam.position.x, 2.6, cam.position.z - 7), 1);
  }
}

/* ================================================================== under the sea */
export class Under extends Stage {
  whale: BigWhale;
  bub: Drift;
  plank: Drift;
  fish: THREE.InstancedMesh;
  jelly: THREE.InstancedMesh;
  splash: Splash;
  shafts: THREE.Group;
  private sm: THREE.ShaderMaterial;
  constructor() {
    super();
    const { atm, scene } = this;
    this.jars = new Jars(atm, 2);
    const g = new THREE.PlaneGeometry(160, 160, 90, 90).rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) p.setY(i, noise2(p.getX(i) * 0.09, p.getZ(i) * 0.09) * 1.8 + noise2(p.getX(i) * 0.4, p.getZ(i) * 0.4) * 0.25);
    g.computeVertexNormals();
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(p.count * 3).fill(1), 3));
    const fl = new THREE.Mesh(g, atm.soft({ color: "#e9dcb8", caustic: true, rim: 0.2 }));
    fl.position.y = -9;
    fl.receiveShadow = true;
    scene.add(fl);
    const b = new Builder();
    const r = rng(12);
    const pal = ["#ff8f7a", "#ffb7c4", "#ffd07a", "#b18cf0", "#7fd8c8", "#ff7aa8"];
    for (let i = 0; i < 80; i++) {
      const a = r() * TAU, d = 5 + Math.sqrt(r()) * 34;
      const x = Math.cos(a) * d, z = Math.sin(a) * d;
      const y = -9 + noise2(x * 0.09, z * 0.09) * 1.8;
      const s = 0.7 + r() * 1.7;
      const c = pal[Math.floor(r() * 6)];
      b.at(x, y, z, r() * 6, s);
      const k = i % 4;
      if (k === 0) for (let j = 0; j < 7; j++) b.cap(0.1, 0.7 + r() * 0.6, (r() - 0.5) * 0.8, 0.5, (r() - 0.5) * 0.8, c, { rz: (r() - 0.5) * 0.9, rx: (r() - 0.5) * 0.9, ao: 0.5 }).ball(0.13, (r() - 0.5) * 0.9, 1 + r() * 0.2, (r() - 0.5) * 0.8, "#fff0e0", { seg: 8 });
      else if (k === 1) b.ball(0.7, 0, 0.3, 0, c, { sy: 0.8, ao: 0.5 }).ball(0.45, 0.7, 0.15, 0.2, c, { sy: 0.8, ao: 0.5 }).ball(0.35, -0.5, 0.15, 0.4, "#ffe0d0", { ao: 0.5 });
      else if (k === 2) for (let j = 0; j < 4; j++) b.cyl(0.55 - j * 0.09, 0.12, 0.13, Math.sin(j * 2) * 0.12, 0.25 + j * 0.33, Math.cos(j * 2) * 0.12, c, { seg: 18, ao: 0.4 });
      else b.ball(0.9, 0, 0.1, 0, "#7f93b0", { sy: 0.7, seg: 10, ao: 0.5 }).ball(0.6, 0.8, 0, 0.3, "#8ea2be", { sy: 0.7, seg: 10, ao: 0.5 });
    }
    b.at(0, 0, 0);
    scene.add(b.mesh(atm.soft({ rim: 0.9, caustic: true })));
    const wg = new Builder();
    for (let j = 0; j < 8; j++) wg.ball(0.13, Math.sin(j * 1.4) * 0.06, 0.2 + j * 0.42, 0, "#ffffff", { sy: 2, sz: 0.35, seg: 7, ao: 0 });
    scene.add(
      instances(wg.geometry(), atm.soft({ wind: 0.028, rim: 0.8 }), 190, (i, o, c) => {
        const a = hash(i) * TAU, d = 4 + hash(i * 3) * 30;
        o.position.set(Math.cos(a) * d, -9 + noise2(Math.cos(a) * d * 0.09, Math.sin(a) * d * 0.09) * 1.8, Math.sin(a) * d);
        o.scale.set(1, 0.7 + hash(i * 5) * 0.9, 1);
        o.rotation.y = i;
        c.setHSL(0.36 + hash(i) * 0.1, 0.55, 0.42);
      }),
    );
    this.fish = instances(fishGeo(), atm.soft({ rim: 1 }), 260, (i, _o, c) => void c.set(["#ffb14a", "#ffe07a", "#7fd0ff", "#ff8f9a", "#f4f8ff"][i % 5]), false);
    scene.add(this.fish);
    const jg = new Builder().add(new THREE.SphereGeometry(0.5, 22, 12, 0, TAU, 0, Math.PI * 0.55), 0, 0, 0, "#ffffff", { ao: 0.3 });
    for (let i = 0; i < 9; i++) jg.cap(0.022, 0.9 + hash(i) * 0.7, Math.cos((i / 9) * TAU) * 0.28, -0.55 - hash(i) * 0.3, Math.sin((i / 9) * TAU) * 0.28, "#ffffff", { ao: 0 });
    this.jelly = instances(
      jg.geometry(),
      new THREE.ShaderMaterial({
        uniforms: atm.u, transparent: true, side: THREE.DoubleSide, depthWrite: false,
        vertexShader: `varying vec3 vN,vW,vC;uniform float uTime;void main(){vC=instanceColor;vec3 p=position;float k=sin(uTime*2.+instanceMatrix[3].x);p.xz*=1.+.13*k*smoothstep(-.1,.3,-p.y+.25);p.x+=sin(uTime*1.6+p.y*4.)*.1*max(-p.y,0.);vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
        fragmentShader: `varying vec3 vN,vW,vC;void main(){float f=1.-abs(dot(normalize(vN),normalize(cameraPosition-vW)));gl_FragColor=vec4(vC*(.45+f*f*2.6),.20+.6*f);}`,
      }),
      16,
      (i, _o, c) => void c.set(["#ffb0dc", "#a8d8ff", "#d0b0ff", "#ffe0b0"][i % 4]),
      false,
    );
    this.jelly.renderOrder = 4;
    scene.add(this.jelly);
    this.sm = new THREE.ShaderMaterial({
      uniforms: { ...atm.u, uK: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `varying vec2 vU;varying float vI;void main(){vU=uv;vI=instanceMatrix[3].x;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 vU;varying float vI;uniform float uTime,uK;void main(){float x=sin(vU.x*3.14159);float n=.55+.45*sin(uTime*.6+vI*3.+vU.x*5.);gl_FragColor=vec4(vec3(.42,.95,.92)*x*x*n*pow(vU.y,1.5)*.17*uK,1.);}`,
    });
    this.shafts = new THREE.Group();
    this.shafts.add(
      instances(new THREE.PlaneGeometry(1, 1), this.sm, 26, (i, o) => {
        o.position.set((hash(i) - 0.5) * 46, 3, -4 - hash(i * 3) * 26);
        o.scale.set(1.6 + hash(i * 5) * 3.4, 32, 1);
        o.rotation.z = 0.2 + (hash(i * 7) - 0.5) * 0.12;
      }, false),
    );
    scene.add(this.shafts);
    this.bub = new Drift(scene, { n: 460, box: [26, 18, 22], vel: [0, 1.5, 0], size: 0.13, colors: ["#e6ffff", "#b8f4ff"], mode: "bubble", k: 0.9, sway: 0.35 });
    this.plank = new Drift(scene, { n: 420, box: [26, 16, 22], vel: [0.1, -0.05, 0], size: 0.045, colors: ["#d8fff4", "#9fe8ff"], k: 0.9, sway: 0.7 });
    this.whale = new BigWhale(atm, scene, 1.5);
    this.splash = new Splash(scene, 500, "#eaffff");
    this.actor("whale");
    this.actor("claude");
  }
  /** a school that spirals round a centre */
  school(t: number, c: THREE.Vector3, rad: number, tight = 1) {
    const o = new THREE.Object3D();
    for (let i = 0; i < 260; i++) {
      const lane = Math.floor(hash(i * 3.1) * 5);
      const a = t * (0.55 + 0.1 * lane) + (i / 260) * TAU * 2 + hash(i) * 0.5;
      const q = rad * (0.75 + hash(i * 7) * 0.6) * tight;
      const y = Math.sin(a * 1.5 + lane) * 1.1 + (hash(i * 5) - 0.5) * 4.4;
      o.position.set(c.x + Math.cos(a) * q, c.y + y, c.z + Math.sin(a) * q);
      o.rotation.set(0, -a - Math.PI / 2, 0);
      o.rotateY(Math.sin(t * 9 + i) * 0.22);
      o.scale.setScalar(0.55 + hash(i * 9) * 0.6);
      o.updateMatrix();
      this.fish.setMatrixAt(i, o.matrix);
    }
    this.fish.instanceMatrix.needsUpdate = true;
  }
  reset() {
    super.reset();
    this.whale.g.visible = false;
    this.splash.update(-1, V());
    this.atm.keyFromSun = false;
    this.atm.keyDir.set(0.25, 1, 0.3);
    this.sm.uniforms.uK.value = 1;
  }
  tick(t: number, cam: THREE.PerspectiveCamera) {
    this.atm.u.uTime.value = t;
    const o = new THREE.Object3D();
    for (let i = 0; i < 16; i++) {
      o.position.set((hash(i) - 0.5) * 34, -4 + hash(i * 3) * 9 + Math.sin(t * 0.5 + i * 2) * 0.7, -7 - hash(i * 5) * 18);
      o.scale.setScalar(0.7 + hash(i * 7) * 0.9);
      o.rotation.z = Math.sin(t * 0.4 + i) * 0.2;
      o.updateMatrix();
      this.jelly.setMatrixAt(i, o.matrix);
    }
    this.jelly.instanceMatrix.needsUpdate = true;
    this.bub.update(t, cam.position, 1);
    this.plank.update(t, cam.position, 1);
  }
}

/* ================================================================== above the clouds */
export class Sky extends Stage {
  whale: BigWhale;
  letter: THREE.Mesh;
  kids: BigWhale[] = [];
  moon: THREE.Mesh;
  mu: any;
  dust: Drift;
  trail: Drift;
  private cl: (t: number) => void;
  private bank: (t: number) => void;
  constructor() {
    super();
    const { atm, scene } = this;
    this.jars = new Jars(atm, 2);
    const low: { p: [number, number, number]; s: number }[] = [];
    for (let i = 0; i < 150; i++) {
      const a = hash(i * 1.7) * TAU, d = 6 + Math.pow(hash(i * 3.9), 0.6) * 120;
      const s = 3 + hash(i * 5) * 3.4 + d * 0.03;
      low.push({ p: [Math.cos(a) * d, -4.6 - s * 1.9 - hash(i) * 1.4 + d * 0.02, Math.sin(a) * d], s });
    }
    this.bank = clouds(atm, scene, low, 0);
    this.cl = clouds(atm, scene, [
      { p: [-40, 9, -70], s: 3.4 }, { p: [36, 14, -84], s: 4 }, { p: [70, 6, -60], s: 4 }, { p: [-76, 12, -60], s: 4 }, { p: [10, 20, -90], s: 3 },
    ], 0.8);
    this.mu = { uK: { value: 1 } };
    this.moon = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      new THREE.ShaderMaterial({
        uniforms: { ...atm.u, ...this.mu }, transparent: true,
        vertexShader: `varying vec3 vN,vW,vP;void main(){vP=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
        fragmentShader: `varying vec3 vN,vW,vP;uniform float uK;${NOISE}void main(){float f=max(dot(normalize(vN),normalize(cameraPosition-vW)),0.);vec2 q=vP.xy*2.4;float n=fbm(q+4.)*.6+fbm(q*2.7)*.4;vec3 c=mix(vec3(1.0,.93,.80),vec3(.74,.72,.90),smoothstep(.45,.68,n));c*=1.02+.42*pow(f,.7);gl_FragColor=vec4(c*uK*.58,uK*smoothstep(.0,.12,f));}`,
      }),
    );
    scene.add(this.moon);
    this.whale = new BigWhale(atm, scene, 1);
    for (let i = 0; i < 2; i++) this.kids.push(new BigWhale(atm, scene, 0.3 + i * 0.12));
    this.dust = new Drift(scene, { n: 900, box: [54, 26, 44], vel: [-3.4, 0.1, 0], size: 0.1, colors: ["#bcd0ff", "#ffd0f0", "#fff0c8", "#a8a0ff"], k: 2.2, mode: "spark", sway: 0.8 });
    this.trail = new Drift(scene, { n: 700, box: [15, 4, 5], vel: [-5.5, 0, 0], size: 0.11, colors: ["#a8c8ff", "#ffc0f0", "#ffe8b0"], k: 2.6, mode: "spark", sway: 0.5 });
    const lb = new Builder();
    lb.box(0.54, 0.4, 0.014, 0, 0, 0, "#fff8ea", { r: 0.012, ao: 0.12 })
      .box(0.26, 0.2, 0.016, 0.14, 0.01, 0.009, "#ffe6c0", { r: 0.01, ao: 0.08 })
      .box(0.1, 0.07, 0.02, 0.02, -0.02, 0.012, "#c8a06a", { r: 0.01, ao: 0.08 });
    this.letter = lb.mesh(atm.soft({ rim: 0.9 }));
    this.letter.visible = false;
    scene.add(this.letter);
    this.actor("whale");
    this.actor("claude");
    this.actor("gpt");
  }
  reset() {
    super.reset();
    this.moon.visible = false;
    this.whale.g.visible = true;
    this.whale.g.rotation.set(0, 0, 0);
    this.whale.g.position.set(0, 0, 0);
    this.kids.forEach((k) => (k.g.visible = false));
    this.dust.update(0, V(), 0);
    this.trail.update(0, V(), 0);
    this.letter.visible = false;
  }
  tick(t: number) {
    this.atm.u.uTime.value = t;
    this.cl(t % 200);
    this.bank(0);
  }
}

/* ================================================================== one bottle, very close */
export class Table extends Stage {
  dust: Drift;
  drops: Splash;
  ring: THREE.Mesh;
  ru: any;
  constructor() {
    super();
    const { atm, scene } = this;
    this.jars = new Jars(atm, 8);
    const b = new Builder();
    for (let i = 0; i < 9; i++) b.box(9, 0.16, 0.5, 0, -0.08, 1.6 - i * 0.51, "#c08a63", { vary: 0.2, r: 0.03, ao: 0 });
    b.box(9.4, 0.3, 0.3, 0, -0.02, -2.95, "#f1e0cb", { r: 0.05 });
    for (const x of [-2.9, 0, 2.9]) b.box(0.2, 5, 0.22, x, 2.4, -2.95, "#f7e8d6", { r: 0.05 });
    b.box(9, 0.16, 0.2, 0, 2.9, -2.95, "#f7e8d6", { r: 0.04 });
    // small still life
    b.box(0.95, 0.16, 0.7, -1.75, 0.08, -0.7, "#b85f74", { ry: 0.35 }).box(0.88, 0.13, 0.64, -1.72, 0.22, -0.7, "#4f7fa6", { ry: 0.15 });
    b.ball(0.16, 1.45, 0.1, 0.25, "#ffd9c4", { sy: 0.6, sx: 1.2 }).ball(0.09, 1.72, 0.06, 0.42, "#ffeede", { sy: 0.6 });
    b.cyl(0.2, 0.15, 0.5, 1.75, 0.25, -1.1, "#7fb4c4", { seg: 20 });
    scene.add(b.mesh(atm.soft({ rim: 0.6 })));
    const sf = new THREE.Mesh(sunflowerGeo(2), atm.soft({ rim: 0.9, wind: 0.01 }));
    sf.position.set(1.75, 0.25, -1.1);
    sf.scale.setScalar(0.72);
    sf.rotation.set(0, -0.3, -0.12);
    sf.castShadow = true;
    scene.add(sf);
    this.dust = new Drift(scene, { n: 170, box: [7, 4, 5], vel: [0.06, 0.05, 0], size: 0.03, colors: ["#fff0d0", "#ffdca8"], k: 1.5, sway: 0.4 });
    this.drops = new Splash(scene, 90, "#dcecff");
    this.ru = { uP: { value: 0 }, uC: { value: new THREE.Color("#cfe4ff") } };
    this.ring = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 1.3).rotateX(-Math.PI / 2),
      new THREE.ShaderMaterial({
        uniforms: this.ru, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: `varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec2 vU;uniform float uP;uniform vec3 uC;void main(){float r=length(vU);float a=smoothstep(.06,0.,abs(r-uP))+.6*smoothstep(.05,0.,abs(r-uP*.62));gl_FragColor=vec4(uC*a*max(0.,1.-uP)*smoothstep(1.,.9,r),1.);}`,
      }),
    );
    this.ring.renderOrder = 6;
    scene.add(this.ring);
    this.actor("whale");
    this.actor("claude");
  }
  reset() {
    super.reset();
    this.ru.uP.value = 1;
    this.drops.update(-1, V());
    this.dust.update(0, V(), 0);
  }
  tick(t: number) {
    this.atm.u.uTime.value = t;
    this.dust.update(t, V(0, 1.6, 0), 1);
  }
}
