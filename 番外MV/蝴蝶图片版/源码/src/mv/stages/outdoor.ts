import * as THREE from "three";
import { Actor } from "../core/actor";
import { Atmos } from "../core/atmos";
import { Beam, Burst, Drift, Fireworks, Rain, Splash } from "../core/fx";
import { Jars } from "../core/jar";
import { BigWhale, ISLE, clouds, flowerGeo, grassGeo, houseGeo, isleH, lighthouse, sunflowerGeo, treeGeo } from "../core/models";
import { Builder, C, TAU, V, clamp, hash, instances, lerp, noise2, rng, ss } from "../core/util";
import { titleMesh } from "../text";

export abstract class Stage {
  scene = new THREE.Scene();
  atm = new Atmos(this.scene);
  actors: Actor[] = [];
  jars?: Jars;
  actor(w: any) {
    const a = new Actor(w, this.atm);
    this.actors.push(a);
    return a;
  }
  /** back to a neutral stage before each shot paints it */
  reset() {
    for (const a of this.actors) {
      a.hide();
      a.light(0, null);
      a.light(1, null);
    }
    if (this.jars) for (let i = 0; i < this.jars.n; i++) this.jars.set(i, { vis: false });
    const u = this.atm.u;
    u.uFlash.value.setRGB(0, 0, 0);
    for (let i = 0; i < 4; i++) u.uFC.value[i].setRGB(0, 0, 0);
    u.uSeason.value.setRGB(1, 1, 1);
    u.uSnow.value = 0;
    u.uWet.value = 0;
    u.uWind.value = 1;
    u.uMilky.value = 0;
    u.uBeamA.value = 0;
    u.uWave.value = 1;
    u.uGlit.value = 1;
    u.uStarRot.value = 0;
    this.atm.keyFromSun = true;
    this.atm.aK = 1;
    this.atm.aA = 1;
  }
  tick(_t: number, _cam: THREE.PerspectiveCamera) {}
}

const birds = (atm: Atmos, parent: THREE.Object3D, n: number, col = "#fffaf2") => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0.16, 0, 0, -0.16, 0.75, 0.06, -0.12, 0, 0, 0.16, -0.75, 0.06, -0.12, 0, 0, -0.16], 3));
  g.setAttribute("aW", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 0], 1));
  const u = { uT: { value: 0 }, uC: { value: new THREE.Color(col) } };
  const m = new THREE.InstancedMesh(
    g,
    new THREE.ShaderMaterial({
      uniforms: { ...atm.u, ...u }, side: THREE.DoubleSide,
      vertexShader: `attribute float aW;uniform float uT;void main(){vec3 p=position;vec4 o=instanceMatrix[3];p.y+=aW*sin(uT*7.+o.x*3.)*.34*(.5+.5*sin(uT*.7+o.z));gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(p,1.);}`,
      fragmentShader: `uniform vec3 uC,uAmbC,uKeyC;void main(){gl_FragColor=vec4(uC*(uAmbC*.6+uKeyC*.7),1.);}`,
    }),
    n,
  );
  m.frustumCulled = false;
  parent.add(m);
  const o = new THREE.Object3D();
  return (t: number, c: THREE.Vector3, r = 9, s = 1) => {
    u.uT.value = t;
    for (let i = 0; i < n; i++) {
      const a = t * (0.16 + hash(i) * 0.08) + i * 1.9;
      const q = r * (0.45 + 0.75 * hash(i * 3.3));
      o.position.set(c.x + Math.cos(a) * q, c.y + Math.sin(t * 0.5 + i) * 0.8 + hash(i * 5.1) * 4, c.z + Math.sin(a) * q);
      o.rotation.set(0, -a, 0.25, "YXZ");
      o.scale.setScalar(s);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  };
};

/* ================================================================== island miniature */
export class Island extends Stage {
  house: ReturnType<typeof lighthouse>;
  beam: Beam;
  fw: Fireworks;
  whale: BigWhale;
  splash: Splash;
  lampP = V();
  title: THREE.Mesh;
  roadLamps: THREE.InstancedMesh;
  snow: Drift;
  petals: Drift;
  private cl: (t: number) => void;
  private bd: (t: number, c: THREE.Vector3, r?: number, s?: number) => void;
  private win: THREE.MeshBasicMaterial;
  constructor(bursts: Burst[]) {
    super();
    const { atm, scene } = this;
    atm.addSea([[-13, 0, 22.5], [10, -1, 22], [0, 0, 25], [ISLE.lx, ISLE.lz, 5.4], [-24, -4, 13]]);
    const N = 170;
    const S = 88;
    const g = new THREE.PlaneGeometry(S, S, N, N).rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute;
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) p.setY(i, isleH(p.getX(i), p.getZ(i)));
    g.computeVertexNormals();
    const n = g.attributes.normal as THREE.BufferAttribute;
    const cc = new THREE.Color();
    const sand = C("#f6dfb2"), grass = C("#9ccf74"), deep = C("#5f9f63"), rock = C("#c2a694"), road = C("#f2e2c6"), wet = C("#c9a98c");
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      cc.copy(wet).lerp(sand, ss(-0.1, 0.25, y)).lerp(grass, ss(0.4, 0.95, y)).lerp(deep, ss(3.5, 8, y + noise2(x * 0.3, z * 0.3) * 2));
      cc.lerp(rock, ss(0.8, 0.6, n.getY(i)));
      const rz = lerp(1, ISLE.lz, clamp((x - 12) / 15));
      if (x > -9 && x < 26 && y > 0.4) cc.lerp(road, ss(0.85, 0.45, Math.abs(z - rz - Math.sin(x * 0.3) * 0.7)));
      col.set([cc.r, cc.g, cc.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const land = new THREE.Mesh(g, atm.soft({ season: true, rim: 0.4, rough: 0.95 }));
    land.receiveShadow = land.castShadow = true;
    scene.add(land);
    // town
    const r = rng(21);
    const spots: [number, number, number][] = [];
    for (let k = 0; k < 900 && spots.length < 58; k++) {
      const x = lerp(-24, 15, r());
      const z = lerp(-3, 19, r());
      const y = isleH(x, z);
      const rz = lerp(1, ISLE.lz, clamp((x - 12) / 15));
      if (y < 0.75 || y > 5.6 || Math.abs(z - rz) < 1.5 || (x > -1 && x < 8 && z > 8)) continue;
      if (spots.some((s) => Math.hypot(s[0] - x, s[2] - z) < 2)) continue;
      spots.push([x, y - 0.12, z]);
    }
    const hs = [1, 2, 3, 4, 5, 6].map((k) => houseGeo(k * 13));
    const hm = atm.soft({ season: true, rim: 0.7 });
    const wm: THREE.Matrix4[] = [];
    hs.forEach((h, k) => {
      const li = spots.filter((_, i) => i % hs.length === k);
      scene.add(
        instances(h.geo, hm, li.length, (i, o) => {
          o.position.set(...li[i]);
          o.rotation.y = (hash(i * 3 + k) - 0.5) * 0.9 + (li[i][0] < -14 ? -0.5 : 0);
          o.scale.setScalar(0.85 + hash(i + k * 7) * 0.3);
          o.updateMatrix();
          const w = new THREE.Object3D();
          w.position.copy(h.win).applyMatrix4(o.matrix);
          w.quaternion.copy(o.quaternion);
          w.updateMatrix();
          wm.push(w.matrix.clone());
        }),
      );
    });
    this.win = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const wi = new THREE.InstancedMesh(new THREE.BoxGeometry(0.26, 0.28, 0.05), this.win, wm.length);
    wm.forEach((m, i) => wi.setMatrixAt(i, m));
    scene.add(wi);
    // woods
    const wood: [number, number, number][] = [];
    for (let k = 0; k < 4000 && wood.length < 520; k++) {
      const x = lerp(-32, 24, r());
      const z = lerp(-24, 20, r());
      const y = isleH(x, z);
      const dens = y > 3.2 ? 0.9 : 0.12;
      const rz = lerp(1, ISLE.lz, clamp((x - 12) / 15));
      if (y < 0.7 || r() > dens || Math.abs(z - rz) < 1.2 || (x > -1.5 && x < 8.5 && z > 7)) continue;
      if (spots.some((s) => Math.hypot(s[0] - x, s[2] - z) < 1.25)) continue;
      wood.push([x, y - 0.08, z]);
    }
    const tm = atm.soft({ season: true, rim: 0.9, wind: 0.008 });
    [treeGeo(3, 0, 1), treeGeo(8, 0, 1), treeGeo(5, 1, 1)].forEach((tg, k) => {
      const li = wood.filter((_, i) => i % 3 === k);
      scene.add(
        instances(tg, tm, li.length, (i, o, c) => {
          o.position.set(...li[i]);
          o.scale.setScalar(0.72 + hash(i * 1.7 + k) * 0.6);
          o.rotation.y = i;
          c.setHSL(0.27 + hash(i + k) * 0.09, 0.42, 0.5 + hash(i * 2.2) * 0.14);
        }),
      );
    });
    const sf = sunflowerGeo(0);
    const fm = atm.soft({ season: true, rim: 0.6, wind: 0.03 });
    scene.add(
      instances(sf, fm, 150, (i, o) => {
        const x = -0.6 + (i % 15) * 0.58 + hash(i) * 0.2;
        const z = 8.2 + Math.floor(i / 15) * 0.55 + hash(i * 2) * 0.2;
        const y = isleH(x, z);
        if (y < 0.35) return false;
        o.position.set(x, y - 0.05, z);
        o.scale.setScalar(0.42);
        o.rotation.y = (hash(i * 3) - 0.5) * 0.6;
      }),
    );
    // jetty, boats
    const b = new Builder();
    b.box(1, 0.14, 8, 11, 0.42, 21, "#b98d6a", { r: 0.04 });
    for (let i = 0; i < 5; i++) b.cyl(0.08, 0.08, 1.4, 10.6, 0, 17.6 + i * 1.7, "#8a6650", { seg: 7 }).cyl(0.08, 0.08, 1.4, 11.4, 0, 17.6 + i * 1.7, "#8a6650", { seg: 7 });
    for (const [x, z, c, a] of [[13.4, 20.5, "#e2735a", 0.2], [8.6, 23, "#f6e4c0", -0.4], [15.2, 23.6, "#6fb0b8", 0.7]] as const) {
      b.at(x, 0.1, z, a).ball(0.55, 0, 0.1, 0, c, { sx: 0.75, sy: 0.55, sz: 1.7, seg: 14 }).box(0.5, 0.42, 0.7, 0, 0.5, -0.2, "#fff6e6", { r: 0.08 }).cyl(0.03, 0.03, 1.3, 0, 0.9, 0.3, "#8a6650", { seg: 5 });
      b.at(0, 0, 0);
    }
    scene.add(b.mesh(atm.soft({ season: true })));
    // lamps along the road to the cape
    this.roadLamps = instances(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshBasicMaterial(), 22, (i, o) => {
      const x = lerp(-8, 24.5, i / 21);
      const z = lerp(1, ISLE.lz, clamp((x - 12) / 15)) + Math.sin(x * 0.3) * 0.7 - 0.75;
      o.position.set(x, isleH(x, z) + 0.85, z);
    }, false);
    scene.add(this.roadLamps);
    // lighthouse on its cape
    const ly = isleH(ISLE.lx, ISLE.lz) - 0.15;
    this.house = lighthouse(atm, scene);
    this.house.g.position.set(ISLE.lx, ly, ISLE.lz);
    this.house.g.scale.setScalar(0.78);
    this.house.g.rotation.y = -0.4;
    this.lampP.set(ISLE.lx, ly + 10.4 * 0.78, ISLE.lz);
    this.beam = new Beam(scene, 300, 0.55, 17);
    this.beam.g.position.copy(this.lampP);
    this.cl = clouds(atm, scene, [
      { p: [-52, 19, -60], s: 3.6 }, { p: [-20, 25, -84], s: 4.6 }, { p: [34, 22, -74], s: 4.2 }, { p: [66, 17, -50], s: 3.2 }, { p: [6, 15, -110], s: 6 }, { p: [-90, 14, -90], s: 6.5 },
      { p: [92, 12, -100], s: 7 }, { p: [-34, 13, -40], s: 2 }, { p: [48, 13, -28], s: 1.7 }, { p: [-62, 24, 14], s: 3 }, { p: [70, 26, 20], s: 3.4 }, { p: [16, 30, -52], s: 2.8 },
    ], 0.16);
    this.bd = birds(atm, scene, 14);
    this.fw = new Fireworks(bursts, scene);
    this.whale = new BigWhale(atm, scene, 1);
    this.splash = new Splash(scene, 1400);
    this.snow = new Drift(scene, { n: 1500, box: [70, 34, 60], vel: [-0.8, -2.2, 0.3], size: 0.22, colors: ["#ffffff", "#e6f0ff"], mode: "snow", k: 0.95 });
    this.petals = new Drift(scene, { n: 700, box: [60, 26, 50], vel: [-2.4, -0.9, 0.6], size: 0.34, colors: ["#ffc6d6", "#ffe2ea", "#ffb2c8"], mode: "petal", sway: 1.2 });
    this.title = titleMesh();
    scene.add(this.title);
    this.actor("whale");
    this.actor("claude");
  }
  windows(k: number) {
    this.win.color.set("#5a4a58").lerp(new THREE.Color("#ffbe6e").multiplyScalar(2.6), clamp(k));
  }
  /** lamps switch on one after another, n = how many are lit */
  lamps(n: number) {
    const c = new THREE.Color();
    for (let i = 0; i < 22; i++) {
      const k = clamp(n - i);
      c.set("#6a5a66").lerp(new THREE.Color("#ffcf86").multiplyScalar(4.5), k);
      this.roadLamps.setColorAt(i, c);
    }
    this.roadLamps.instanceColor!.needsUpdate = true;
  }
  reset() {
    super.reset();
    this.whale.g.visible = false;
    this.title.visible = false;
    this.splash.update(-1, V());
    this.beam.update(0, 0, 0);
    this.house.lamp(0);
    this.house.window(0);
    this.windows(0);
    this.lamps(0);
    this.snow.update(0, V(), 0);
    this.petals.update(0, V(), 0);
    this.fw.mesh.visible = false;
  }
  tick(t: number) {
    this.atm.u.uTime.value = t;
    this.cl(t);
    this.bd(t, V(8, 11, 14), 16, 0.8);
  }
}

/* shared street furniture */
function wires(b: Builder, a: THREE.Vector3, z: THREE.Vector3, sag: number, r = 0.014) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 8; i++) {
    const k = i / 8;
    pts.push(a.clone().lerp(z, k).add(V(0, -sag * 4 * k * (1 - k), 0)));
  }
  b.tube(pts, r, "#3c3448", { ao: 0 });
}

/* ================================================================== coast road */
export class Coast extends Stage {
  bulbs: THREE.InstancedMesh;
  pools: THREE.InstancedMesh;
  bag: THREE.Mesh;
  rain: Rain;
  petals: Drift;
  motes: Drift;
  fw: Fireworks;
  far: ReturnType<typeof lighthouse>;
  private cl: (t: number) => void;
  private bd: (t: number, c: THREE.Vector3, r?: number, s?: number) => void;
  constructor(bursts: Burst[]) {
    super();
    const { atm, scene } = this;
    this.jars = new Jars(atm, 3);
    atm.addSea([], -3);
    const b = new Builder();
    // road, kerb, pavement, sea wall
    const w = new Builder();
    w.box(130, 0.4, 6.2, 0, -0.2, 0.9, "#8d8494", { ao: 0, r: 0.02 });
    w.box(130, 0.52, 1.5, 0, -0.2, -2.8, "#d9c6b6", { ao: 0, r: 0.05 });
    for (let i = -26; i < 26; i++) w.box(1.2, 0.02, 0.12, i * 2.4, 0.012, 0.6, "#f4e8d6", { ao: 0, r: 0.005 });
    scene.add(w.mesh(atm.soft({ wet: true, rim: 0.35, rough: 0.9 }), false));
    for (let i = -22; i < 22; i++) {
      b.box(2.9, 1.02, 0.5, i * 3, 0.42, -3.72, "#ecdccb", { r: 0.09, vary: 0.07 });
      b.box(3.0, 0.16, 0.66, i * 3, 0.96, -3.72, "#fbeedd", { r: 0.06, vary: 0.05 });
      b.box(2.95, 1.7, 0.6, i * 3, 0.7, 4.3, "#cdb4a8", { r: 0.1, vary: 0.12, ao: 0.35 });
    }
    b.box(140, 6, 1.2, 0, -3.1, -4.1, "#a88e8a", { ao: 0.6, r: 0.1 });
    const r = rng(4);
    for (let i = 0; i < 90; i++) b.ball(0.5 + r() * 0.8, (i - 45) * 1.35, -2.9 + r() * 0.5, -5 - r() * 1.6, "#96808a", { sy: 0.7, seg: 8, vary: 0.2 });
    // poles + wires
    const tops: THREE.Vector3[][] = [];
    for (let i = -4; i <= 4; i++) {
      const x = i * 11 + 4;
      b.cyl(0.09, 0.13, 7, x, 3.5, 3.5, "#8b7466", { seg: 9 }).box(0.1, 0.12, 1.7, x, 6.4, 3.5, "#7a6558").box(0.1, 0.12, 1.3, x, 5.9, 3.5, "#7a6558").cyl(0.16, 0.16, 0.5, x + 0.24, 5.3, 3.5, "#a5a0a8", { seg: 10 });
      tops.push([V(x, 6.5, 2.75), V(x, 6.5, 4.2), V(x, 6, 3), V(x, 6, 4)]);
    }
    for (let i = 0; i < tops.length - 1; i++) for (let k = 0; k < 4; k++) wires(b, tops[i][k], tops[i + 1][k], 0.45);
    // street lamps on the sea side
    const lx: number[] = [];
    for (let i = -7; i <= 7; i++) lx.push(i * 5.5 + 1.5);
    for (const x of lx) b.cyl(0.045, 0.07, 3.5, x, 1.75, -3.15, "#5a6b7c", { seg: 8 }).tor(0.35, 0.035, x, 3.5, -2.8, "#5a6b7c", { ry: Math.PI / 2, arc: Math.PI, seg: 14 }).cyl(0.07, 0.24, 0.18, x, 3.48, -2.45, "#5a6b7c", { seg: 14 });
    this.bulbs = instances(new THREE.SphereGeometry(0.13, 12, 10), new THREE.MeshBasicMaterial(), lx.length, (i, o) => void o.position.set(lx[i], 3.36, -2.45), false);
    this.pools = instances(
      new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2),
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: `varying vec2 vU;varying vec3 vC;void main(){vU=uv*2.-1.;vC=instanceColor;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec2 vU;varying vec3 vC;void main(){float r=length(vU);gl_FragColor=vec4(vC*pow(max(1.-r,0.),1.7)*.16,1.);}`,
      }),
      lx.length,
      (i, o) => {
        o.position.set(lx[i], 0.09, -1.9);
        o.scale.set(2.6, 1, 2.2);
      },
      false,
    );
    scene.add(this.bulbs, this.pools);
    // small things people leave by a road
    b.at(5.4, 0, 3.4).cyl(0.06, 0.06, 0.9, 0, 0.45, 0, "#9a4038", { seg: 8 }).box(0.56, 0.74, 0.46, 0, 1.2, 0, "#e2574a", { r: 0.14 }).box(0.34, 0.05, 0.05, 0, 1.36, -0.24, "#5a2420", { r: 0.02 });
    b.at(-3.4, 0, -3.1).box(1.7, 0.09, 0.46, 0, 0.5, 0, "#c98f66").box(0.1, 0.5, 0.4, -0.65, 0.25, 0, "#5a6b7c").box(0.1, 0.5, 0.4, 0.65, 0.25, 0, "#5a6b7c");
    b.at(-9.5, 0, 3.5).cyl(0.04, 0.04, 2.3, 0, 1.15, 0, "#dfe4e8", { seg: 7 }).cyl(0.34, 0.34, 0.05, 0, 2.3, -0.03, "#ff9d42", { rx: Math.PI / 2, seg: 24 }).cyl(0.4, 0.4, 0.04, 0, 2.3, 0, "#fff6e6", { rx: Math.PI / 2, seg: 24 });
    b.at(0, 0, 0);
    // houses behind the retaining wall
    scene.add(b.mesh(atm.soft({ rim: 0.7 })));
    [3, 7, 11, 15].forEach((k, j) => {
      const h = houseGeo(k * 13);
      scene.add(
        instances(h.geo, atm.soft({}), 4, (i, o) => {
          o.position.set((i * 4 + j - 7.5) * 6.4, 1.4, 9 + hash(i * 4 + j) * 4);
          o.scale.setScalar(2.4);
          o.rotation.y = Math.PI + (hash(i + j) - 0.5) * 0.4;
        }),
      );
    });
    const gm = atm.soft({ wind: 0.5, rim: 0.8 });
    scene.add(
      instances(grassGeo(), gm, 420, (i, o, c) => {
        const top = i % 3 !== 0;
        o.position.set((hash(i) - 0.5) * 70, top ? 1.5 : 0.02, top ? 4.05 + hash(i * 3) * 1.2 : 3.86);
        o.scale.setScalar(0.8 + hash(i * 7) * 0.9);
        o.rotation.y = i;
        c.setHSL(0.25 + hash(i) * 0.06, 0.45, 0.48);
      }, false),
    );
    scene.add(
      instances(flowerGeo(), atm.soft({ wind: 0.4, rim: 0.8 }), 240, (i, o, c) => {
        const top = i % 2;
        o.position.set((hash(i * 9.1) - 0.5) * 66, top ? 1.52 : 0.06, top ? 4 + hash(i * 3.7) * 1.0 : 3.82);
        o.scale.setScalar(0.9 + hash(i * 5) * 0.7);
        c.set(["#ffd9e2", "#fff3d0", "#cfe0ff", "#ffc48a"][i % 4]);
      }, false),
    );
    scene.add(
      instances(treeGeo(4), atm.soft({ wind: 0.02, rim: 0.9 }), 26, (i, o, c) => {
        o.position.set((i - 13) * 4.7 + hash(i) * 2, 1.3, 6 + hash(i * 3) * 1.8);
        o.scale.setScalar(1.7 + hash(i * 4) * 0.8);
        c.setHSL(0.28, 0.36, 0.45 + hash(i) * 0.12);
      }),
    );
    // the lighthouse on the far cape
    this.far = lighthouse(atm, scene);
    this.far.g.position.set(30, -1.6, -62);
    this.far.g.scale.setScalar(1.05);
    const cape = new Builder();
    for (let i = 0; i < 16; i++) cape.ball(5 + hash(i) * 5, 30 + (i - 3) * 4.6, -5.4 + hash(i * 2) * 1.2, -64 - hash(i * 3) * 9, "#7d9a70", { sy: 0.62, seg: 14 });
    scene.add(cape.mesh(atm.soft({}), false));
    this.cl = clouds(atm, scene, [
      { p: [-46, 13, -92], s: 5 }, { p: [-8, 19, -120], s: 5.6 }, { p: [44, 21, -104], s: 5 }, { p: [84, 11, -92], s: 5 }, { p: [-94, 9, -100], s: 6 }, { p: [18, 9, -150], s: 6.5 }, { p: [-30, 26, -80], s: 2.6 }, { p: [62, 28, -80], s: 2.6 },
    ], 0.25);
    this.bd = birds(atm, scene, 9);
    this.rain = new Rain(scene, 1700);
    this.petals = new Drift(scene, { n: 170, box: [22, 7, 14], vel: [-1.5, -0.35, 0.3], size: 0.13, colors: ["#ffc65a", "#ffe09a", "#ff9f5a"], mode: "petal", sway: 0.6 });
    this.motes = new Drift(scene, { n: 260, box: [18, 5, 12], vel: [-0.15, 0.1, 0], size: 0.075, colors: ["#ffd79a", "#ffb27a"], k: 1.6, sway: 0.7 });
    const bg = new Builder();
    bg.box(0.5, 0.58, 0.17, 0, 0.29, 0, "#8a5f9c", { r: 0.06, vary: 0.04 })
      .box(0.52, 0.28, 0.19, 0, 0.5, 0, "#5f3f78", { r: 0.06, vary: 0.04 })
      .box(0.15, 0.11, 0.05, 0, 0.46, 0.11, "#e9d3a4", { r: 0.02 })
      .tor(0.2, 0.028, 0, 0.6, 0, "#4a2f5e", { rx: Math.PI / 2, arc: Math.PI, seg: 18 })
      .cyl(0.016, 0.016, 0.5, 0.21, 0.3, 0, "#4a2f5e", { seg: 6, rz: 0.5 });
    this.bag = bg.mesh(atm.soft({ rim: 0.7 }));
    this.bag.visible = false;
    scene.add(this.bag);
    this.fw = new Fireworks(bursts, scene, 150);
    this.actor("whale");
    this.actor("claude");
  }
  lamps(f: (i: number) => number, tint = "#ffcf8c") {
    const c = new THREE.Color();
    for (let i = 0; i < 15; i++) {
      const k = clamp(f(i));
      c.set("#5c5868").lerp(new THREE.Color(tint).multiplyScalar(6), k);
      this.bulbs.setColorAt(i, c);
      c.set(tint).multiplyScalar(k * 2.2);
      this.pools.setColorAt(i, c);
    }
    this.bulbs.instanceColor!.needsUpdate = true;
    this.pools.instanceColor!.needsUpdate = true;
  }
  reset() {
    super.reset();
    this.bag.visible = false;
    this.lamps(() => 0);
    this.rain.update(0, V(), 0);
    this.petals.update(0, V(), 0);
    this.motes.update(0, V(), 0);
    this.fw.mesh.visible = false;
    this.far.lamp(0);
  }
  tick(t: number) {
    this.atm.u.uTime.value = t;
    this.cl(t);
    this.bd(t, V(-6, 5, -22), 14, 0.7);
  }
}

/* ================================================================== summer festival quay */
export class Fest extends Stage {
  fw: Fireworks;
  lant: THREE.InstancedMesh;
  folk: THREE.InstancedMesh;
  heads: THREE.InstancedMesh;
  sparks: Drift;
  fishLamps: Actor[] = [];
  private folkP: [number, number, number, number][] = [];
  constructor(bursts: Burst[]) {
    super();
    const { atm, scene } = this;
    this.jars = new Jars(atm, 2);
    atm.addSea([], -1.6);
    const b = new Builder();
    b.box(12, 0.5, 46, 0, -0.25, -8, "#b9a3a6", { ao: 0, r: 0.04 });
    for (let i = 0; i < 40; i++) for (let k = -2; k <= 2; k++) b.box(1.5, 0.05, 1.04, k * 1.56 + (i % 2) * 0.4, 0.012, 14 - i * 1.1, "#cbb6b2", { ao: 0, vary: 0.22, r: 0.02 });
    const stripes = ["#e2574a", "#3f8fa8", "#f0a83c", "#d86a92", "#5f9f6a", "#7a6ac0"];
    const glowB = new Builder();
    for (let s = 0; s < 12; s++) {
      const side = s % 2 ? 1 : -1;
      const z = 9 - Math.floor(s / 2) * 4.6;
      b.at(side * 4.55, 0, z, -side * Math.PI * 0.5);
      glowB.at(side * 4.55, 0, z, -side * Math.PI * 0.5);
      const c = stripes[s % 6];
      b.box(3.5, 0.95, 0.9, 0, 0.48, 0.55, "#c98f66", { r: 0.05 }).box(3.7, 0.08, 1.1, 0, 0.98, 0.6, "#f3dcba", { r: 0.03 });
      for (const x of [-1.75, 1.75]) b.cyl(0.05, 0.05, 2.7, x, 1.35, 1.05, "#8a6650", { seg: 7 }).cyl(0.05, 0.05, 2.9, x, 1.45, -0.7, "#8a6650", { seg: 7 });
      for (let k = 0; k < 8; k++) b.box(0.47, 0.06, 2.4, (k - 3.5) * 0.47, 2.78, 0.25, k % 2 ? "#fff3e0" : c, { rx: 0.16, r: 0.02, ao: 0 }).ball(0.235, (k - 3.5) * 0.47, 2.52, 1.42, k % 2 ? "#fff3e0" : c, { sy: 0.75, sz: 0.25, seg: 10, ao: 0 });
      b.box(3.5, 2.3, 0.1, 0, 1.4, -0.75, "#7a4a4a", { r: 0.03 });
      glowB.box(3.1, 0.1, 0.1, 0, 2.5, -0.2, "#ffd59a", { ao: 0 });
      for (let k = 0; k < 9; k++) {
        const x = (k - 4) * 0.37;
        if (s % 3 === 0) b.cyl(0.012, 0.012, 0.3, x, 1.17, 0.75, "#f3dcba", { seg: 5 }).ball(0.12, x, 1.38, 0.75, "#e8413c", { seg: 12 });
        else if (s % 3 === 1) b.cyl(0.15, 0.1, 0.16, x, 1.1, 0.7, "#fff6e6", { seg: 14 }).ball(0.15, x, 1.24, 0.7, ["#ffd0dc", "#c9f0e2", "#fff0b0"][k % 3], { sy: 0.8, seg: 10 });
        else b.ball(0.16, x, 1.16, 0.7, stripes[(k * 2) % 6], { seg: 12 }).ball(0.07, x, 1.32, 0.7, "#fff6e6", { seg: 8 });
      }
    }
    b.at(0, 0, 0);
    glowB.at(0, 0, 0);
    // strings overhead
    const lp: { p: THREE.Vector3; c: string }[] = [];
    const cols = ["#ff8a4a", "#ffc861", "#ff6f6f", "#ffe3b0", "#ff9ec0"];
    for (let i = 0; i < 12; i++) {
      const z = 11 - i * 2.6;
      const y = 4.3 + (i % 2) * 0.3;
      const a = V(-4.6, y, z);
      const q = V(4.6, y, z - 0.8);
      wires(b, a, q, 0.75, 0.016);
      for (let k = 1; k < 8; k++) {
        const f = k / 8;
        lp.push({ p: a.clone().lerp(q, f).add(V(0, -3 * f * (1 - f) - 0.24, 0)), c: cols[(i * 3 + k) % 5] });
      }
      b.cyl(0.06, 0.08, 4.7, -4.65, 2.3, z, "#8a5a4a", { seg: 7 }).cyl(0.06, 0.08, 4.7, 4.65, 2.3, z - 0.8, "#8a5a4a", { seg: 7 });
    }
    for (let i = 0; i < 9; i++) b.cyl(0.06, 0.06, 1, -5.6 + i * 1.4, 0.5, -28.6, "#f4e6d2", { seg: 8 });
    b.box(11.6, 0.09, 0.1, 0, 1, -28.6, "#fbeedd").box(11.6, 0.07, 0.08, 0, 0.6, -28.6, "#fbeedd");
    scene.add(b.mesh(atm.soft({ rim: 0.6 })));
    scene.add(glowB.mesh(new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffc27a").multiplyScalar(3) }), false, false));
    const lg = new Builder().ball(0.2, 0, 0, 0, "#ffffff", { sy: 1.15, seg: 16, ao: 0.25 }).cyl(0.09, 0.09, 0.05, 0, 0.23, 0, "#40282c", { seg: 12 }).cyl(0.09, 0.09, 0.05, 0, -0.23, 0, "#40282c", { seg: 12 }).geometry();
    this.lant = instances(lg, new THREE.MeshBasicMaterial({ vertexColors: true }), lp.length, (i, o, c) => {
      o.position.copy(lp[i].p);
      c.set(lp[i].c).multiplyScalar(2.1);
    }, false);
    scene.add(this.lant);
    for (const [x, z, i] of [[0, 4, 0], [-4.4, -6, 1], [4.4, 0, 2], [0, -17, 3]] as const) {
      const pl = new THREE.PointLight(["#ffb066", "#ff9a5a", "#ffc070", "#ffa86a"][i], 34, 15, 1.7);
      pl.position.set(x, 3.3, z);
      scene.add(pl);
    }
    // peg-doll townsfolk
    const pg = new Builder().cap(0.24, 0.5, 0, 0.5, 0, "#ffffff", { ao: 0.35 }).tor(0.235, 0.03, 0, 0.55, 0, "#d8c8c8", { rx: Math.PI / 2, seg: 18, ao: 0 }).geometry();
    const hd = new Builder().ball(0.25, 0, 1.12, 0, "#ffe2cc", { seg: 18, ao: 0.1 }).ball(0.268, 0, 1.2, -0.055, "#6a4650", { sy: 0.86, seg: 18, ao: 0 });
    for (const x of [-0.085, 0.085]) hd.ball(0.026, x, 1.1, 0.236, "#3a2430", { sy: 1.3, sz: 0.5, seg: 8, ao: 0 }).ball(0.04, x * 1.75, 1.04, 0.2, "#ff9c94", { sy: 0.6, sz: 0.4, seg: 8, ao: 0 });
    const hg = hd.geometry();
    const r = rng(8);
    for (let i = 0; i < 30; i++) this.folkP.push([(r() < 0.5 ? -1 : 1) * (2.1 + r() * 1.1), 0, 11 - r() * 36, r() * TAU]);
    this.folk = instances(pg, atm.soft({ rim: 0.7 }), 30, (i, _o, c) => void c.set(["#7f9fd0", "#e89a9a", "#f2cf8a", "#8fc0a8", "#b59ad0", "#f0e2d2"][i % 6]));
    this.heads = new THREE.InstancedMesh(hg, atm.soft({ rim: 0.7 }), 30);
    this.heads.frustumCulled = false;
    this.heads.castShadow = true;
    scene.add(this.folk, this.heads);
    this.sparks = new Drift(scene, { n: 320, box: [12, 6, 26], vel: [0.2, 0.35, 0.2], size: 0.06, colors: ["#ffce84", "#ff9a5a"], k: 2.2, sway: 0.6 });
    this.fw = new Fireworks(bursts, scene, 170);
    this.actor("whale");
    this.actor("claude");
    this.actor("gemini");
    this.actor("gpt");
    for (let i = 0; i < 5; i++) this.fishLamps.push(this.actor("benyu"));
  }
  tick(t: number, cam: THREE.PerspectiveCamera) {
    this.atm.u.uTime.value = t;
    const o = new THREE.Object3D();
    this.folkP.forEach((f, i) => {
      const s = Math.sin(t * (2 + hash(i)) + i * 3);
      o.position.set(f[0] + Math.sin(t * 0.3 + i) * 0.2, Math.abs(s) * 0.06, f[2]);
      o.rotation.set(0, f[3] + Math.sin(t * 0.4 + i * 2) * 0.6, s * 0.04);
      o.scale.setScalar(0.9 + hash(i * 2) * 0.35);
      o.updateMatrix();
      this.folk.setMatrixAt(i, o.matrix);
      this.heads.setMatrixAt(i, o.matrix);
    });
    this.folk.instanceMatrix.needsUpdate = true;
    this.heads.instanceMatrix.needsUpdate = true;
    this.fishLamps.forEach((f, i) => {
      f.show(t, cam, { x: [-2.4, 2.5, -2.2, 2.3, 0][i], y: 2.75 + Math.sin(t * 0.9 + i * 2) * 0.12, z: 6.5 - i * 5.4, s: 0.8, ground: null, roll: Math.sin(t * 1.1 + i) * 0.07, lit: 1.9, flip: i % 2 === 0, wind: 0 });
    });
    this.sparks.update(t, V(0, 2.6, cam.position.z - 9), 1);
  }
}

/* ================================================================== the jetty */
export class Pier extends Stage {
  whale: BigWhale;
  splash: Splash;
  petals: Drift;
  motes: Drift;
  far: ReturnType<typeof lighthouse>;
  beam: Beam;
  lamp: THREE.MeshBasicMaterial;
  post: THREE.Mesh;
  private cl: (t: number) => void;
  private bd: (t: number, c: THREE.Vector3, r?: number, s?: number) => void;
  constructor() {
    super();
    const { atm, scene } = this;
    this.jars = new Jars(atm, 4);
    atm.addSea([[0, 38, 25], [-22, 40, 25], [24, 42, 25]], -0.95);
    const b = new Builder();
    for (let i = 0; i < 62; i++) b.box(1.9 + (hash(i) - 0.5) * 0.12, 0.09, 0.4, (hash(i * 3) - 0.5) * 0.06, -0.05, 12.8 - i * 0.44, "#d3a57e", { vary: 0.24, r: 0.03, ry: (hash(i * 2) - 0.5) * 0.02 });
    for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) b.box(0.94, 0.09, 0.42, -1.45 + k * 0.97, -0.05, -14.4 - i * 0.45, "#d3a57e", { vary: 0.24, r: 0.03 });
    for (const x of [-0.72, 0.72]) b.box(0.16, 0.16, 27, x, -0.2, -0.8, "#a87c5e", { ao: 0 });
    for (let i = 0; i < 12; i++) for (const x of [-0.98, 0.98]) b.cyl(0.1, 0.12, 2.6, x, -0.72, 11 - i * 2.35, "#96705a", { seg: 9 }).ball(0.12, x, 0.58, 11 - i * 2.35, "#f4e6d2", { sy: 0.4, seg: 10 });
    for (const [x, z] of [[-1.95, -14.4], [1.95, -14.4], [-1.95, -18.1], [1.95, -18.1]]) b.cyl(0.12, 0.13, 2.8, x, -0.7, z, "#96705a", { seg: 9 }).ball(0.14, x, 0.7, z, "#f4e6d2", { sy: 0.4, seg: 10 });
    for (let i = 0; i < 11; i++) for (const x of [-0.98, 0.98]) wires(b, V(x, 0.46, 11 - i * 2.35), V(x, 0.46, 8.65 - i * 2.35), 0.14, 0.02);
    b.cyl(0.05, 0.07, 2.9, 1.6, 1.4, -17.7, "#5a6b7c", { seg: 9 }).cyl(0.06, 0.26, 0.2, 1.6, 2.98, -17.7, "#5a6b7c", { seg: 14 });
    this.lamp = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), this.lamp);
    bulb.position.set(1.6, 2.84, -17.7);
    scene.add(bulb);
    this.post = new Builder().cyl(0.27, 0.3, 0.62, 0, 0.31, 0, "#96705a", { seg: 20 }).cyl(0.3, 0.3, 0.05, 0, 0.63, 0, "#f4e6d2", { seg: 24 }).mesh(atm.soft({ rim: 0.8 }));
    this.post.position.set(0, 0, -18);
    scene.add(this.post);
    // rowing boat
    b.at(3.6, -0.85, -4.5, 0.5).ball(0.9, 0, 0.18, 0, "#6fb0b8", { sx: 0.62, sy: 0.42, sz: 1.5, seg: 18 }).ball(0.8, 0, 0.36, 0, "#c98f66", { sx: 0.56, sy: 0.24, sz: 1.42, seg: 18 }).box(0.9, 0.06, 0.3, 0, 0.5, 0.2, "#f3dcba").at(0, 0, 0);
    // shore, dunes and the lighthouse hill behind
    const shore = new Builder();
    for (let i = 0; i < 30; i++) shore.ball(5 + hash(i) * 6, (i - 15) * 4.4, -3.4 + hash(i * 3) * 0.8, 25 + hash(i * 2) * 12, i % 3 ? "#f4dcae" : "#a9c986", { sy: 0.55, seg: 14 });
    for (let i = 0; i < 12; i++) shore.ball(9 + hash(i * 4) * 6, (i - 6) * 12, -1 + hash(i) * 2, 52 + hash(i * 2) * 10, "#7fae72", { sy: 0.7, seg: 14 });
    scene.add(shore.mesh(atm.soft({ rim: 0.5 }), false));
    scene.add(
      instances(treeGeo(3), atm.soft({ wind: 0.02, rim: 0.9 }), 60, (i, o, c) => {
        o.position.set((hash(i) - 0.5) * 120, 3.2 + hash(i * 2) * 2, 44 + hash(i * 3) * 9);
        o.scale.setScalar(2 + hash(i * 4) * 1.6);
        c.setHSL(0.29, 0.38, 0.46 + hash(i) * 0.1);
      }),
    );
    this.far = lighthouse(atm, scene);
    this.far.g.position.set(19, 0.4, 33);
    this.far.g.scale.setScalar(1.15);
    this.beam = new Beam(scene, 260, 0.7, 15);
    this.beam.g.position.set(19, 0.4 + 10.4 * 1.15, 33);
    scene.add(b.mesh(atm.soft({ rim: 0.7 })));
    this.cl = clouds(atm, scene, [
      { p: [-50, 13, -96], s: 5 }, { p: [-16, 19, -124], s: 5.4 }, { p: [38, 16, -110], s: 5.4 }, { p: [84, 11, -96], s: 5 }, { p: [-94, 10, -96], s: 6 }, { p: [22, 8, -160], s: 6 }, { p: [-34, 27, -84], s: 2.8 }, { p: [50, 27, -80], s: 2.8 }, { p: [-40, 26, 60], s: 5 }, { p: [46, 30, 80], s: 6 },
    ], 0.25);
    this.bd = birds(atm, scene, 10);
    this.whale = new BigWhale(atm, scene, 1);
    this.splash = new Splash(scene, 800);
    this.petals = new Drift(scene, { n: 320, box: [24, 9, 26], vel: [0.7, -0.25, -2.1], size: 0.15, colors: ["#ffc65a", "#ffe09a", "#ffae4a"], mode: "petal", sway: 0.8 });
    this.motes = new Drift(scene, { n: 260, box: [18, 6, 20], vel: [0, 0.12, 0], size: 0.07, colors: ["#ffe0a6", "#ffc0a0"], k: 1.5, sway: 0.7 });
    this.actor("whale");
    this.actor("claude");
    this.actor("gemini");
    this.actor("gpt");
  }
  reset() {
    super.reset();
    this.whale.g.visible = false;
    this.whale.g.rotation.set(0, 0, 0);
    this.splash.update(-1, V());
    this.petals.update(0, V(), 0);
    this.motes.update(0, V(), 0);
    this.beam.update(0, 0, 0);
    this.far.lamp(0);
    this.lamp.color.set("#77707c");
    this.post.visible = false;
  }
  tick(t: number) {
    this.atm.u.uTime.value = t;
    this.cl(t);
    this.bd(t, V(-8, 5, -26), 15, 0.7);
  }
}
