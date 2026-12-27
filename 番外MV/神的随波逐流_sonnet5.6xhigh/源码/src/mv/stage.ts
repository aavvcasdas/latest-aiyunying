import * as THREE from "three";
import { Actor, type CharId, type ActorOpts, actionLength } from "./actors";
import { CaveInside, CaveOutside, Festival, GiantFlower, Mirror, SkyWhale, makeMasks, makeRoom, lowTable, riceBowl, dango, mikoshi, omikuji, ribbonKnot, steppingStone, taikoDrum } from "./sets";
import { Sky, Planet, crescentMoon, sunBall, makeCloud, cloudMat, bigKanji } from "./world";
import { Fireworks, Flutter, Motes, Notes, Rain, Rings, Seeds, Spirits, heartShape, type Burst } from "./fx";
import { C, RIM, glow, group, mesh, rbox, soft, textTex, textPlane, halo } from "./gfx";
import { bar, BEAT, pulse } from "./timing";
import { noise1, rng, TAU } from "./math";
import type { FX } from "./post";
import { Overlay } from "./overlay";

export type Ctx = {
  t: number;
  /** 镜头内时间 */
  lt: number;
  /** 镜头进度 0..1 */
  u: number;
  fx: FX;
  s: Stage;
  o: Overlay;
};

const FIREWORK_COLORS = ["#ff5a8a", "#ffcf4a", "#5ad1ff", "#b58aff", "#7dff9a", "#ff8a4a"];
function schedule(): Burst[] {
  const out: Burst[] = [];
  const r = rng(77);
  const add = (from: number, to: number, every: number, n: number) => {
    for (let b = from; b < to; b += every) {
      for (let k = 0; k < n; k++) {
        out.push({
          t: bar(b) + k * BEAT * 1.5,
          p: [(r() - 0.5) * 30, 7 + r() * 8, -18 - r() * 10],
          c: FIREWORK_COLORS[Math.floor(r() * FIREWORK_COLORS.length)],
          r: 3.2 + r() * 2.6,
        });
      }
    }
  };
  out.push({ t: bar(35), p: [-8, 11, -20], c: "#ffcf4a", r: 6 });
  out.push({ t: bar(35), p: [8, 12, -21], c: "#ff5a8a", r: 6 });
  add(36, 39, 1, 1);
  add(42, 43, 0.5, 1);
  add(78, 82, 1, 2);
  return out;
}
/** 终章烟花放在花顶周围（花顶 y≈47） */
function finaleSchedule(): Burst[] {
  const out: Burst[] = [];
  const r = rng(91);
  for (let b = 125.5; b < 138; b += 0.5) {
    const a = r() * TAU;
    const d = 16 + r() * 12;
    out.push({
      t: bar(b),
      p: [Math.cos(a) * d, 46 + r() * 14, -2 + Math.sin(a) * d * 0.6 - 10],
      c: FIREWORK_COLORS[Math.floor(r() * FIREWORK_COLORS.length)],
      r: 4 + r() * 3,
      heart: r() < 0.18,
    });
  }
  return out;
}

export class Stage {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(35, 16 / 9, 0.1, 900);
  fog = new THREE.FogExp2("#000000", 0.01);
  hemi = new THREE.HemisphereLight("#ffffff", "#444466", 1.4);
  sun = new THREE.DirectionalLight("#fff1dd", 2);
  lampA = new THREE.PointLight("#ffaa55", 0, 30, 1.6);
  lampB = new THREE.PointLight("#88aaff", 0, 30, 1.6);
  sky = new Sky();
  planet = new Planet();
  fest = new Festival();
  cave = new CaveOutside();
  inside = new CaveInside();
  rooms = new THREE.Group();
  roomList: THREE.Group[] = [];
  masks = new THREE.Group();
  maskList: THREE.Mesh[];
  mirror = new Mirror();
  flower = new GiantFlower();
  skyWhale = new SkyWhale();
  skyWhale2 = new SkyWhale();
  moon = crescentMoon();
  sunb = sunBall();
  clouds: THREE.Group = new THREE.Group();
  cloudList: THREE.Mesh[] = [];
  actors: Record<string, Actor> = {};
  petals = new Flutter(420, ["#ffb3cf", "#ffd6e6", "#ff8fb3", "#ffffff"], "petal", 2);
  confetti = new Flutter(520, ["#ff5a6a", "#ffd257", "#5ad1ff", "#9ef07a", "#c49aff", "#ffffff"], "confetti", 3);
  hearts = new Flutter(130, ["#ff5f8a", "#ff94b0", "#ffc0d0", "#ff3f6a"], "heart", 4);
  papers = new Flutter(70, ["#fff6e0", "#ffffff", "#f2e2c0"], "paper", 5);
  rain = new Rain();
  dust = new Flutter(90, ["#c9c4da", "#a7a2c0", "#e2ddea"], "confetti", 6);
  motes = new Motes(260, 3);
  motes2 = new Motes(500, 9);
  fireworks = new Fireworks(schedule());
  finaleWorks = new Fireworks(finaleSchedule());
  spirits = new Spirits(170);
  rings = new Rings(10);
  seeds = new Seeds(230);
  notes = new Notes(46);
  kanji: Record<string, THREE.Mesh> = {};
  stones = new THREE.Group();
  stoneList: THREE.Group[] = [];
  mikoshi = mikoshi();
  omikuji = omikuji();
  ribbons = new THREE.Group();
  knots = [ribbonKnot("#ff6a8a"), ribbonKnot("#ffcf4a"), ribbonKnot("#6ac8ff")];
  drumBig = taikoDrum(2.6, 1.6);
  spots = new THREE.Group();
  spotList: THREE.Mesh[] = [];
  hearts3d: THREE.Mesh;
  props: Record<string, THREE.Object3D> = {};
  /** 分屏：x 为分界比例；second 搭建右半场景 */
  split: { x: number; second: () => void } | null = null;
  private toggles: THREE.Object3D[] = [];

  constructor() {
    const sc = this.scene;
    sc.fog = this.fog;
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.04;
    this.sun.shadow.radius = 5;
    sc.add(this.hemi, this.sun, this.sun.target, this.lampA, this.lampB, this.sky.mesh);

    const add = <T extends THREE.Object3D>(o: T) => {
      this.toggles.push(o);
      sc.add(o);
      return o;
    };
    add(this.planet.root);
    add(this.fest.root);
    add(this.cave.root);
    add(this.inside.root);

    const walls = [
      ["#ffd9c2", "#d99a6c"],
      ["#cfe6ff", "#a7b8d8"],
      ["#e4f3d2", "#c3a57a"],
      ["#f3dcf5", "#b98fa8"],
    ];
    walls.forEach(([w, f], i) => {
      const room = makeRoom(w, f);
      room.position.x = i * 9;
      room.position.y = i % 2 ? 0.8 : 0;
      this.roomList.push(room);
      this.rooms.add(room);
    });
    // 每间小屋的地毯、画框与盆栽
    const rugs = ["#ff9a7a", "#8fb8ff", "#9ed68a", "#d89ae8"];
    this.roomList.forEach((room, i) => {
      room.add(mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.06, 40), soft(rugs[i]), 0.2, 0.03, 0.4));
      room.add(mesh(new THREE.TorusGeometry(1.45, 0.05, 8, 48).rotateX(Math.PI / 2), soft("#fff6e8"), 0.2, 0.08, 0.4));
      const frame = group(mesh(rbox(1.0, 0.82, 0.08, 0.04), soft("#a8704a")), mesh(rbox(0.82, 0.64, 0.06, 0.02), soft("#fff4dc"), 0, 0, 0.03));
      const pic = mesh(new THREE.ExtrudeGeometry(heartShape(0.42), { depth: 0.05, bevelEnabled: false }), soft(rugs[(i + 1) % 4]), 0, 0, 0.05);
      frame.add(pic);
      frame.position.set(-1.3, 2.75, -1.85);
      room.add(frame);
      room.add(mesh(new THREE.CylinderGeometry(0.26, 0.19, 0.45, 20), soft("#d9785a"), 2.35, 0.22, -1.3));
      for (let k = 0; k < 6; k++) {
        const leaf = mesh(new THREE.SphereGeometry(0.22, 14, 10).scale(0.6, 1.5, 0.3), soft("#5fae64"), 2.35 + Math.cos(k * 1.05) * 0.16, 0.75 + (k % 2) * 0.18, -1.3 + Math.sin(k * 1.05) * 0.16);
        leaf.rotation.z = Math.cos(k * 1.05) * -0.55;
        leaf.rotation.x = Math.sin(k * 1.05) * 0.5;
        room.add(leaf);
      }
    });
    // 小屋家具
    const r0 = this.roomList[0];
    r0.add(lowTable(0.9, 0.5));
    for (let i = 0; i < 3; i++) {
      const b = riceBowl();
      b.position.set(0.55 + i * 0.35, 0.61, 0.6 - (i % 2) * 0.35);
      b.scale.setScalar(0.85);
      r0.add(b);
    }
    const r1 = this.roomList[1];
    r1.add(mesh(rbox(2.6, 0.4, 1.6, 0.18), soft("#ff9fb6"), 0.2, 0.2, 0.2));
    r1.add(mesh(rbox(0.8, 0.3, 1.2, 0.14), soft("#fff4f8"), -0.8, 0.55, 0.2));
    const r2 = this.roomList[2];
    const bookM = ["#d8584a", "#4f6fc4", "#6a9f5a", "#e8a43a", "#8a5ab0"];
    for (let k = 0; k < 2; k++) {
      r2.add(mesh(rbox(2.2, 0.1, 0.5, 0.03), soft("#a8704a"), -1.2, 1.4 + k * 0.9, -1.7));
      for (let i = 0; i < 9; i++) r2.add(mesh(rbox(0.17, 0.55 + (i % 3) * 0.08, 0.36, 0.03), soft(bookM[(i + k) % 5]), -2.1 + i * 0.22, 1.73 + k * 0.9 + ((i % 3) * 0.04), -1.7));
    }
    r2.add(lowTable(1.5, -0.2));
    const d = dango();
    d.position.set(1.5, 0.75, -0.1);
    d.rotation.z = 1.4;
    r2.add(d);
    const r3 = this.roomList[3];
    for (let i = 0; i < 14; i++) {
      const b = mesh(new THREE.SphereGeometry(0.12 + (i % 4) * 0.06, 20, 14), new THREE.MeshStandardMaterial({ color: "#dff4ff", transparent: true, opacity: 0.45, roughness: 0.05, emissive: "#6a8acf", emissiveIntensity: 0.4 }), 0, 0, 0, false, false);
      b.name = "bubble";
      r3.add(b);
    }
    add(this.rooms);

    this.maskList = makeMasks(18);
    this.maskList.forEach((m) => this.masks.add(m));
    add(this.masks);
    add(this.mirror.root);
    add(this.flower.root);
    add(this.skyWhale.mesh);
    add(this.skyWhale2.mesh);
    add(this.moon);
    add(this.sunb);

    const cm = cloudMat("#ffffff", "#4a4a72");
    for (let i = 0; i < 26; i++) {
      const c = makeCloud(i + 1, cm, 1);
      this.cloudList.push(c);
      this.clouds.add(c);
    }
    add(this.clouds);

    const ids: [string, CharId][] = [
      ["claude", "claude"],
      ["whale", "whale"],
      ["gemini", "gemini"],
      ["gpt", "gpt"],
      ["bigfish", "bigfish"],
      ["grok", "grok"],
      ["claude2", "claude"],
      ["whale2", "whale"],
      ["claude3", "claude"],
      ["gemini2", "gemini"],
      ["gpt2", "gpt"],
    ];
    for (const [k, id] of ids) {
      this.actors[k] = new Actor(id);
      sc.add(this.actors[k].root);
    }

    add(this.petals.mesh);
    add(this.confetti.mesh);
    add(this.hearts.mesh);
    add(this.papers.mesh);
    add(this.rain.mesh);
    add(this.dust.mesh);
    add(this.motes.points);
    add(this.motes2.points);
    add(this.fireworks.points);
    add(this.finaleWorks.points);
    add(this.spirits.group);
    add(this.rings.group);
    add(this.seeds.mesh);
    add(this.notes.mesh);

    const kj: [string, string, string][] = [
      ["北", "#3f7fe0", "#fff8ee"],
      ["南", "#e8533f", "#fff8ee"],
      ["右", "#33a266", "#fff8ee"],
      ["左", "#e89a1f", "#fff8ee"],
      ["正", "#ffffff", "#394a7a"],
      ["奇", "#ffd257", "#6a3a00"],
      ["跡", "#ffd257", "#6a3a00"],
      ["意", "#c9d4ff", "#1a1c40"],
      ["味", "#c9d4ff", "#1a1c40"],
    ];
    for (const [ch, c, st] of kj) {
      this.kanji[ch] = bigKanji(ch, c, st);
      add(this.kanji[ch]);
    }
    for (let i = 0; i < 40; i++) {
      const s = steppingStone();
      this.stoneList.push(s);
      this.stones.add(s);
    }
    add(this.stones);
    add(this.mikoshi);
    add(this.omikuji);
    this.knots.forEach((k) => this.ribbons.add(k.mesh));
    add(this.ribbons);
    add(this.drumBig);

    // 舞台追光
    const coneG = new THREE.ConeGeometry(2.4, 14, 32, 1, true).translate(0, -7, 0);
    ["#ff5fa0", "#5ad1ff", "#ffd257", "#a37bff"].forEach((col) => {
      const m = new THREE.Mesh(
        coneG,
        new THREE.ShaderMaterial({
          uniforms: { uColor: { value: C(col) }, uA: { value: 0.3 } },
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          vertexShader: `varying vec2 vU; varying vec3 vN, vV; void main(){ vU=uv; vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalMatrix*normal; vV=-mv.xyz; gl_Position=projectionMatrix*mv; }`,
          fragmentShader: `uniform vec3 uColor; uniform float uA; varying vec2 vU; varying vec3 vN, vV; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.0); gl_FragColor = vec4(uColor, uA*f*pow(vU.y,1.2)); }`,
        }),
      );
      this.spotList.push(m);
      this.spots.add(m);
    });
    add(this.spots);

    const hg = new THREE.ExtrudeGeometry(heartShape(1), { depth: 0.22, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 5, curveSegments: 24 });
    hg.translate(0, 0, -0.11);
    this.hearts3d = mesh(hg, soft("#ff5f86", { emissive: "#8a1030", emissiveIntensity: 0.6, rough: 0.35 }));
    add(this.hearts3d);

    // 小道具
    const dg = dango();
    this.props.dango = add(dg);
    const table = group(lowTable(0, 0));
    for (let i = 0; i < 4; i++) {
      const b = riceBowl();
      b.position.set(Math.cos(i * 1.6) * 0.42, 0.61, Math.sin(i * 1.6) * 0.42);
      b.scale.setScalar(0.8);
      table.add(b);
    }
    const dg2 = dango();
    dg2.position.set(0, 0.72, 0);
    dg2.rotation.z = 1.5;
    table.add(dg2);
    this.props.table = add(table);
    const bowl = riceBowl();
    this.props.bowl = add(bowl);
    const lantern = group(
      mesh(new THREE.SphereGeometry(0.2, 24, 16).scale(1, 1.2, 1), glow("#ffc868", 1.6), 0, 0, 0, false, false),
      mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12), soft("#3a2430"), 0, 0.25, 0, false, false),
      mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12), soft("#3a2430"), 0, -0.25, 0, false, false),
      halo("#ffb050", 2.2, 0.55),
    );
    this.props.lantern = add(lantern);
    this.props.lantern2 = add(lantern.clone());
    this.props.lantern3 = add(lantern.clone());
    this.props.lantern4 = add(lantern.clone());
    const water = new THREE.Mesh(
      new THREE.CircleGeometry(60, 64).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: "#1a2650", transparent: true, opacity: 0.28, depthWrite: false }),
    );
    water.renderOrder = -3;
    this.props.water = add(water);
    const firefly = group(mesh(new THREE.SphereGeometry(0.05, 10, 8), glow("#fff6b0", 3), 0, 0, 0, false, false), halo("#ffe680", 0.9, 0.8));
    this.props.firefly = add(firefly);
    const bubble = textPlane(textTex("本人", { size: 150, color: "#c8362e", bg: "#fff6e4", w: 420, h: 220 }), 0.6);
    this.props.sign = add(group(bubble, mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), soft("#8a5a44"), 0, -0.7, -0.02)));
  }

  /* ---------- 每帧复位 ---------- */
  reset(t: number) {
    this.split = null;
    for (const o of this.toggles) o.visible = false;
    for (const k in this.actors) this.actors[k].hide();
    this.rings.reset();
    this.planet.spin(0);
    this.planet.root.position.set(0, 0, 0);
    this.planet.root.scale.setScalar(1);
    this.sky.mesh.visible = true;
    const su = this.sky.u;
    su.uTime.value = t;
    su.uStars.value = 0;
    su.uSunSize.value = 0;
    su.uAurora.value = 0;
    su.uRays.value = 0;
    su.uSunDir.value.set(0.3, 0.25, -1).normalize();
    su.uSunCol.value.set("#ffd28a");
    this.lampA.intensity = 0;
    this.lampB.intensity = 0;
    RIM.uRimColor.value.set("#ffd9b0");
    RIM.uRimPower.value = 0.28;
    this.cave.root.children.forEach((c) => {
      if (c.name === "torii") c.visible = true;
    });
    this.motes.u.uAlpha.value = 1;
    this.motes2.u.uAlpha.value = 1;
    this.motes.points.position.set(0, 0, 0);
    this.motes2.points.position.set(0, 0, 0);
  }

  show(...o: THREE.Object3D[]) {
    for (const x of o) x.visible = true;
  }

  cam(p: [number, number, number], at: [number, number, number], fov = 35, roll = 0, shake = 0.5, t = 0) {
    const c = this.camera;
    const sx = noise1(t * 0.7) * 0.035 * shake;
    const sy = noise1(t * 0.9 + 40) * 0.028 * shake;
    c.position.set(p[0] + sx, p[1] + sy, p[2]);
    c.up.set(Math.sin(roll), Math.cos(roll), 0);
    c.lookAt(at[0] + sx * 0.4, at[1] + sy * 0.4, at[2]);
    c.fov = fov;
    c.updateProjectionMatrix();
    return Math.hypot(p[0] - at[0], p[1] - at[1], p[2] - at[2]);
  }

  light(o: {
    sun?: string;
    sunI?: number;
    dir?: [number, number, number];
    sky?: string;
    ground?: string;
    hemiI?: number;
    fog?: string;
    fogD?: number;
    rim?: string;
    rimI?: number;
    center?: [number, number, number];
    area?: number;
  }) {
    this.sun.color.set(o.sun ?? "#fff1dd");
    this.sun.intensity = o.sunI ?? 2;
    const c = o.center ?? [0, 0, 0];
    const d = new THREE.Vector3(...(o.dir ?? [-0.5, 1, 0.6])).normalize().multiplyScalar(30);
    this.sun.target.position.set(...c);
    this.sun.position.set(c[0] + d.x, c[1] + d.y, c[2] + d.z);
    const a = o.area ?? 11;
    const sc = this.sun.shadow.camera;
    if (sc.right !== a) {
      sc.left = -a;
      sc.right = a;
      sc.top = a;
      sc.bottom = -a;
      sc.near = 5;
      sc.far = 70;
      sc.updateProjectionMatrix();
    }
    this.hemi.color.set(o.sky ?? "#dfe8ff");
    this.hemi.groundColor.set(o.ground ?? "#6a5a6a");
    this.hemi.intensity = o.hemiI ?? 1.3;
    this.fog.color.set(o.fog ?? "#8a9ac0");
    this.fog.density = o.fogD ?? 0.006;
    RIM.uRimColor.value.set(o.rim ?? "#ffd9b0");
    RIM.uRimPower.value = o.rimI ?? 0.28;
  }

  act(name: string, o: ActorOpts, t: number) {
    this.actors[name].set(o, t);
  }

  /** 云：数组 [x,y,z,scale] */
  cloudsAt(list: [number, number, number, number][], t: number, drift = 0.25) {
    this.clouds.visible = true;
    this.cloudList.forEach((c, i) => {
      const d = list[i];
      if (!d) {
        c.visible = false;
        return;
      }
      c.visible = true;
      c.position.set(d[0] + Math.sin(t * 0.07 + i) * 0.6 + drift * ((t % 40) - 20) * 0.08, d[1] + Math.sin(t * 0.5 + i * 1.7) * 0.12, d[2]);
      c.scale.setScalar(d[3]);
    });
  }

  lantern(name: string, x: number, y: number, z: number, s = 1) {
    const l = this.props[name];
    l.visible = true;
    l.position.set(x, y, z);
    l.scale.setScalar(s);
  }

  /** 节拍缩放（镜头打点） */
  punch(t: number, k = 1) {
    return 1 - pulse(t, 7) * 0.018 * k;
  }
}

export const frameOf = (c: CharId, a: string, x: number) => {
  const n = actionLength(c, a);
  return ((Math.floor(x) % n) + n) % n;
};
export const hold = (c: CharId, a: string, x: number) => Math.min(actionLength(c, a) - 1, Math.max(0, Math.floor(x)));
export const halfPulse = (t: number) => Math.abs(Math.sin((t - bar(0)) * (Math.PI / BEAT)));
export { TAU };
