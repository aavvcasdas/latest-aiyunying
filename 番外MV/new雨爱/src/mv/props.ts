import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mat, textPlane } from './rig';

export const hash = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOutBack = (x: number) => {
  const t = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

// ───────────────────────── 胖鱼 ─────────────────────────
export function makeFishGeo() {
  const parts: THREE.BufferGeometry[] = [];
  const add = (g: THREE.BufferGeometry, color: number, sx: number, sy: number, sz: number, x: number, y: number, z: number, rz = 0) => {
    g.scale(sx, sy, sz);
    g.rotateZ(rz);
    g.translate(x, y, z);
    const c = new THREE.Color(color);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    parts.push(g);
  };
  add(new THREE.SphereGeometry(1, 20, 14), 0xffffff, 0.55, 0.38, 0.3, 0, 0, 0);
  add(new THREE.ConeGeometry(0.3, 0.42, 12), 0xffffff, 1, 1, 0.25, -0.68, 0, 0, -Math.PI / 2);
  add(new THREE.ConeGeometry(0.16, 0.3, 10), 0xffffff, 1, 1, 0.22, -0.02, 0.4, 0);
  add(new THREE.ConeGeometry(0.1, 0.22, 8), 0xffffff, 1, 1, 0.3, 0.05, -0.36, 0.2, Math.PI);
  for (const s of [-1, 1]) {
    add(new THREE.SphereGeometry(0.07, 8, 6), 0x1c2340, 1, 1, 1, 0.36, 0.1, s * 0.255);
    add(new THREE.SphereGeometry(0.075, 8, 6), 0xffa7bd, 1, 0.7, 0.5, 0.22, -0.06, s * 0.27);
  }
  return mergeGeometries(parts)!;
}
export const FISH_GEO = makeFishGeo();
export const FISH_COLORS = [0xffa94d, 0x6fb6ff, 0xff8fb1, 0xffd84d, 0x8ee6b0, 0xb69cff, 0xff7a6b];

export function fishMesh(color: number, s = 0.5) {
  const m = new THREE.Mesh(FISH_GEO, new THREE.MeshStandardMaterial({ color, roughness: 0.5, vertexColors: true }));
  m.scale.setScalar(s);
  m.castShadow = true;
  return m;
}

// ───────────────────────── 雨（鱼 / 雨滴）：解析式，可拖动 ─────────────────────────
export interface Catcher {
  x: number;
  y: number;
  z: number;
  r: number;
}
/** A surface that falling fish land on. With `h` it is a dome: height rises to y + h at the centre. */
export interface Surface {
  x: number;
  y: number;
  z: number;
  r: number;
  h?: number;
}
/** A solid vertical column (character, tree, lamp post) that fish fall around, never through. */
export interface Deflector {
  x: number;
  z: number;
  r: number;
}
export interface RainCfg {
  density: number;
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  top: number;
  land: number;
  period: number;
  size: number;
  aim: number;
  catchers: Catcher[];
  surfaces: Surface[];
  deflectors: Deflector[];
}
export const rainDefault = (): RainCfg => ({ density: 0, x0: -8, x1: 8, z0: -4, z1: 4, top: 9, land: 0, period: 3, size: 0.55, aim: 0, catchers: [], surfaces: [], deflectors: [] });

export class Rain {
  mesh: THREE.InstancedMesh;
  N: number;
  private d = new THREE.Object3D();
  constructor(geo: THREE.BufferGeometry, material: THREE.Material, N: number, palette: number[], private tumble = true, private sizeMul = 1) {
    this.N = N;
    this.mesh = new THREE.InstancedMesh(geo, material, N);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = tumble;
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      c.set(palette[i % palette.length]);
      this.mesh.setColorAt(i, c);
    }
  }
  update(t: number, cfg: RainCfg) {
    const { d, N } = this;
    const fallFrac = 0.8;
    let any = false;
    for (let i = 0; i < N; i++) {
      const u = t / cfg.period + i / N;
      const cyc = Math.floor(u);
      const f = u - cyc;
      const h1 = hash(i, cyc);
      const h2 = hash(i + 91, cyc);
      const h3 = hash(i + 7, cyc * 3 + 1);
      if (h3 >= cfg.density) {
        d.scale.setScalar(0);
        d.position.set(0, -50, 0);
        d.updateMatrix();
        this.mesh.setMatrixAt(i, d.matrix);
        continue;
      }
      any = true;
      let x = lerp(cfg.x0, cfg.x1, h1);
      let z = lerp(cfg.z0, cfg.z1, h2);
      let land = cfg.land;
      let aimed = false;
      if (cfg.catchers.length && hash(i + 17, cyc) < cfg.aim * 0.18) {
        const c = cfg.catchers[Math.floor(h1 * cfg.catchers.length) % cfg.catchers.length];
        x = c.x + (h2 - 0.5) * c.r * 1.2;
        z = c.z + (h1 - 0.5) * c.r * 1.2;
        land = c.y;
        aimed = true;
      }
      // Solid columns: a fish that would land inside one is moved aside *before* it starts to
      // fall, so nothing pops sideways in mid-air and nothing passes through a body.
      if (!aimed) {
        for (const body of cfg.deflectors) {
          const dx = x - body.x;
          const dz = z - body.z;
          const dist = Math.hypot(dx, dz);
          if (dist < body.r) {
            const n = Math.max(dist, 0.0001);
            x = body.x + (dx / n) * (body.r + 0.05);
            z = body.z + (dz / n) * (body.r + 0.05);
          }
        }
      }
      // Umbrella canopies and bowl rims: the fish lands on the highest surface under it.
      for (const surface of cfg.surfaces) {
        const dist = Math.hypot(x - surface.x, z - surface.z);
        if (dist > surface.r) continue;
        const rise = surface.h ? surface.h * Math.sqrt(Math.max(0, 1 - (dist / surface.r) ** 2)) : 0;
        const top = surface.y + rise + 0.05;
        if (top > land && top < cfg.top) land = top;
      }
      let y: number;
      let s = cfg.size * this.sizeMul * (0.75 + h2 * 0.5);
      if (f < fallFrac) {
        const k = f / fallFrac;
        y = lerp(cfg.top, land, Math.pow(k, 1.35));
        if (this.tumble) {
          d.rotation.set(Math.sin(h1 * 9 + f * 5) * 0.5, h1 * 6.28 + f * 2, Math.sin(h2 * 9 + f * 6) * 0.9 + 0.4);
        } else d.rotation.set(0, 0, 0);
      } else {
        const k = (f - fallFrac) / (1 - fallFrac);
        y = land + Math.sin(k * Math.PI) * 0.06;
        s *= 1 - smooth((k - 0.4) / 0.6);
        d.rotation.set(0, h1 * 6.28, this.tumble ? 0.1 : 0);
        if (!this.tumble) s *= 0.0;
      }
      d.position.set(x, Math.max(-0.05, y), z);
      d.scale.setScalar(Math.max(0.0001, s));
      d.updateMatrix();
      this.mesh.setMatrixAt(i, d.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.visible = any;
  }
}

// ───────────────────────── 通用粒子（心 / 汽 / 泪 / 闪） ─────────────────────────
export interface EmCfg {
  life: number;
  origin: [number, number, number];
  spread?: [number, number, number];
  vel?: [number, number, number];
  gravity?: number;
  size: number;
  density?: number;
  spin?: number;
  swirl?: number;
  /** 开始后才出现的时间偏移（让粒子从 t0 起才出生） */
  since?: number;
  /** 世界时间 */
}
export class Emitter {
  mesh: THREE.InstancedMesh;
  private d = new THREE.Object3D();
  constructor(geo: THREE.BufferGeometry, material: THREE.Material, public N: number, private camera?: THREE.Camera, palette?: number[]) {
    this.mesh = new THREE.InstancedMesh(geo, material, N);
    this.mesh.frustumCulled = false;
    if (palette) {
      const c = new THREE.Color();
      for (let i = 0; i < N; i++) {
        c.set(palette[i % palette.length]);
        this.mesh.setColorAt(i, c);
      }
    }
  }
  update(t: number, cfg: EmCfg) {
    const { d, N } = this;
    const sp = cfg.spread ?? [0, 0, 0];
    const v = cfg.vel ?? [0, 1, 0];
    const dens = cfg.density ?? 1;
    for (let i = 0; i < N; i++) {
      const u = (t - (cfg.since ?? 0)) / cfg.life + i / N;
      const cyc = Math.floor(u);
      const f = u - cyc;
      const h1 = hash(i * 1.3, cyc);
      const h2 = hash(i + 5, cyc * 2 + 1);
      const h3 = hash(i + 11, cyc * 5 + 3);
      if (h3 >= dens || (cfg.since !== undefined && u < i / N)) {
        d.scale.setScalar(0);
        d.position.set(0, -50, 0);
        d.updateMatrix();
        this.mesh.setMatrixAt(i, d.matrix);
        continue;
      }
      const tt = f * cfg.life;
      const sw = cfg.swirl ?? 0;
      d.position.set(
        cfg.origin[0] + (h1 - 0.5) * sp[0] + v[0] * tt + Math.sin(tt * 3 + h2 * 6) * sw,
        cfg.origin[1] + (h2 - 0.5) * sp[1] + v[1] * tt - 0.5 * (cfg.gravity ?? 0) * tt * tt,
        cfg.origin[2] + (h3 - 0.5) * sp[2] + v[2] * tt + Math.cos(tt * 3 + h1 * 6) * sw,
      );
      if (this.camera) d.quaternion.copy(this.camera.quaternion);
      else d.rotation.set(0, 0, 0);
      if (cfg.spin) d.rotateZ(tt * cfg.spin * (h1 - 0.5) * 2);
      d.scale.setScalar(cfg.size * (0.6 + h2 * 0.8) * Math.pow(Math.sin(Math.PI * f), 0.55));
      d.updateMatrix();
      this.mesh.setMatrixAt(i, d.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export function heartGeo() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.5);
  s.bezierCurveTo(-0.9, 0.1, -0.5, 0.75, 0, 0.3);
  s.bezierCurveTo(0.5, 0.75, 0.9, 0.1, 0, -0.5);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.1, bevelSegments: 3, curveSegments: 14 });
  g.center();
  g.scale(0.35, 0.35, 0.35);
  return g;
}

// ───────────────────────── 饭盆 ─────────────────────────
export class Bowl {
  g = new THREE.Group();
  fish: THREE.Mesh[] = [];
  rice: THREE.Mesh;
  constructor() {
    const blue = new THREE.MeshStandardMaterial({ color: 0x3f86f0, roughness: 0.35, side: THREE.DoubleSide });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), blue);
    shell.scale.set(0.34, 0.25, 0.34);
    shell.castShadow = true;
    this.g.add(shell);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.025, 8, 28), mat(0xffffff, 0.3));
    rim.rotation.x = Math.PI / 2;
    this.g.add(rim);
    this.rice = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), mat(0xffffff, 0.9));
    this.rice.scale.set(0.3, 0.13, 0.3);
    this.rice.position.y = -0.03;
    this.g.add(this.rice);
    const label = textPlane('饭', 0.09, '#2a5cc0', '#ffffff');
    label.position.set(0, -0.12, 0.305);
    label.rotation.x = -0.35;
    this.g.add(label);
    for (let i = 0; i < 7; i++) {
      const f = fishMesh(FISH_COLORS[i % FISH_COLORS.length], 0.22);
      const a = (i / 7) * Math.PI * 2;
      f.position.set(Math.cos(a) * 0.12, 0.07 + (i % 3) * 0.04, Math.sin(a) * 0.12);
      f.rotation.set(0.2, a * 2, 0.3);
      f.visible = false;
      this.fish.push(f);
      this.g.add(f);
    }
  }
  setFill(n: number) {
    this.fish.forEach((f, i) => (f.visible = i < n));
  }
}

// ───────────────────────── 伞 ─────────────────────────
export class Umbrella {
  g = new THREE.Group();
  constructor(color: number) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.5, side: THREE.DoubleSide });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), m);
    dome.scale.set(0.85, 0.48, 0.85);
    dome.position.y = 0.85;
    dome.castShadow = true;
    this.g.add(dome);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), m);
      s.position.set(Math.cos(a) * 0.79, 0.85, Math.sin(a) * 0.79);
      s.scale.set(1, 0.6, 1);
      this.g.add(s);
    }
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1, 8), mat(0x6b5a8e, 0.4));
    pole.position.y = 0.45;
    this.g.add(pole);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), mat(0xffd24a, 0.3));
    tip.position.y = 1.32;
    this.g.add(tip);
  }
}

// ───────────────────────── 云 ─────────────────────────
export class Cloud {
  g = new THREE.Group();
  m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
  constructor(seed: number, size = 1) {
    const n = 6;
    for (let i = 0; i < n; i++) {
      const r = (0.9 + hash(seed, i) * 0.8) * size;
      const s = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), this.m);
      s.position.set((i - (n - 1) / 2) * 1.0 * size, (hash(seed, i + 9) - 0.3) * 0.6 * size, (hash(seed, i + 3) - 0.5) * 0.8 * size);
      this.g.add(s);
    }
    this.g.traverse((o) => ((o as THREE.Mesh).isMesh ? (o.castShadow = false) : 0));
  }
  tone(gray: number, base = 0xffffff, dark = 0x8a9bb8) {
    this.m.color.set(base).lerp(new THREE.Color(dark), gray);
  }
}

// ───────────────────────── 彩虹 ─────────────────────────
class Arc extends THREE.Curve<THREE.Vector3> {
  constructor(private R: number) {
    super();
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    const a = Math.PI * (1 - t);
    return target.set(Math.cos(a) * this.R, Math.sin(a) * this.R, 0);
  }
}
export class Rainbow {
  g = new THREE.Group();
  private bands: { geo: THREE.TubeGeometry; seg: number; rad: number }[] = [];
  constructor() {
    const cols = [0xf45b69, 0xff9f43, 0xffd93d, 0x6bd47a, 0x4cc9f0, 0x4f7cff, 0xa56bff];
    cols.forEach((c, i) => {
      const seg = 72;
      const rad = 10;
      const geo = new THREE.TubeGeometry(new Arc(11 - i * 0.5), seg, 0.27, rad, false);
      const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.4, emissive: c, emissiveIntensity: 0.28 });
      const me = new THREE.Mesh(geo, m);
      this.g.add(me);
      this.bands.push({ geo, seg, rad });
    });
  }
  set(p: number) {
    this.bands.forEach((b, i) => {
      const q = clamp01(p * 1.2 - i * 0.03);
      b.geo.setDrawRange(0, Math.floor(q * b.seg) * b.rad * 6);
    });
    this.g.visible = p > 0.001;
  }
}

// ───────────────────────── 小道具们 ─────────────────────────
const cyl = (rt: number, rb: number, h: number, c: number, rough = 0.5) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 24), mat(c, rough));

export class Teapot {
  g = new THREE.Group();
  lid: THREE.Object3D;
  constructor() {
    const m = mat(0xfff3e2, 0.3);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 16), m);
    body.scale.y = 0.85;
    body.position.y = 0.24;
    this.g.add(body);
    const spout = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 12), m);
    spout.position.set(0.32, 0.34, 0);
    spout.rotation.z = -1.0;
    this.g.add(spout);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 16), m);
    handle.position.set(-0.3, 0.26, 0);
    this.g.add(handle);
    this.lid = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 10), mat(0xff7a6b, 0.3));
    this.lid.position.y = 0.5;
    this.g.add(this.lid);
    const dec = textPlane('茶', 0.07, '#d9443f', null);
    dec.position.set(0, 0.26, 0.275);
    this.g.add(dec);
    this.g.traverse((o) => (o.castShadow = true));
  }
}
export function makeCup(color = 0xfff3e2) {
  const g = new THREE.Group();
  const c = cyl(0.11, 0.08, 0.17, color, 0.3);
  c.position.y = 0.085;
  c.castShadow = true;
  g.add(c);
  const tea = cyl(0.1, 0.1, 0.01, 0xd9a577, 0.3);
  tea.position.y = 0.16;
  g.add(tea);
  return g;
}

export class Present {
  g = new THREE.Group();
  lid = new THREE.Group();
  inner = new THREE.Group();
  constructor() {
    const box = new THREE.Mesh(new THREE.BoxGeometry(1, 0.8, 1), mat(0xff7a9a, 0.4));
    box.position.y = 0.4;
    box.castShadow = true;
    this.g.add(box);
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.82, 1.02), mat(0xffe27a, 0.4));
    rib.position.y = 0.4;
    this.g.add(rib);
    const lidBox = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.2, 1.1), mat(0xff5a82, 0.4));
    lidBox.castShadow = true;
    this.lid.add(lidBox);
    const lr = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.22, 1.12), mat(0xffe27a, 0.4));
    this.lid.add(lr);
    for (const s of [-1, 1]) {
      const b = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.05, 8, 16), mat(0xffe27a, 0.4));
      b.position.set(s * 0.15, 0.2, 0);
      b.rotation.y = Math.PI / 2;
      this.lid.add(b);
    }
    this.lid.position.y = 0.9;
    this.g.add(this.lid);
    const f = fishMesh(0xffa94d, 0.7);
    this.inner.add(f);
    this.inner.position.y = 0.6;
    this.g.add(this.inner);
    const q = textPlane('?', 0.28, '#ffffff', null, 'bold 100px sans-serif');
    q.position.set(0, 0.42, 0.51);
    this.g.add(q);
  }
}

export class Jar {
  g = new THREE.Group();
  orb: THREE.Mesh;
  constructor(color: number) {
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.2, 0.42, 20),
      new THREE.MeshStandardMaterial({ color: 0xdff1ff, transparent: true, opacity: 0.3, roughness: 0.1, depthWrite: false }),
    );
    glass.position.y = 0.21;
    this.g.add(glass);
    const lid = cyl(0.21, 0.21, 0.06, 0xc9a06a, 0.7);
    lid.position.y = 0.45;
    this.g.add(lid);
    this.orb = fishMesh(color, 0.3);
    this.orb.position.y = 0.2;
    (this.orb.material as THREE.MeshStandardMaterial).emissive = new THREE.Color(color);
    (this.orb.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.0;
    this.g.add(this.orb);
  }
}

export class CameraProp {
  g = new THREE.Group();
  flash: THREE.Mesh;
  constructor() {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.34, 0.3), mat(0x2b3350, 0.4));
    body.position.y = 1.3;
    this.g.add(body);
    const lens = cyl(0.12, 0.14, 0.2, 0xdfe6ff, 0.2);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 1.3, 0.22);
    this.g.add(lens);
    this.flash = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    this.flash.position.set(0.16, 1.5, 0.1);
    this.g.add(this.flash);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const leg = cyl(0.025, 0.025, 1.3, 0x555b73, 0.5);
      leg.position.set(Math.cos(a) * 0.22, 0.62, Math.sin(a) * 0.22);
      leg.rotation.set(Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3);
      this.g.add(leg);
    }
    this.g.traverse((o) => (o.castShadow = true));
  }
}

export class TissueBox {
  g = new THREE.Group();
  constructor() {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.35, 0.4), mat(0x8fc4ff, 0.5));
    b.position.y = 0.175;
    b.castShadow = true;
    this.g.add(b);
    const p = textPlane('抽', 0.13, '#ffffff', null);
    p.position.set(0, 0.18, 0.205);
    this.g.add(p);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.02, 0.16), mat(0xffffff, 0.9));
    slot.position.y = 0.355;
    this.g.add(slot);
  }
}

export class Scroll {
  g = new THREE.Group();
  strip: THREE.Mesh;
  constructor() {
    const cv = document.createElement('canvas');
    cv.width = 128;
    cv.height = 512;
    const c = cv.getContext('2d')!;
    c.fillStyle = '#fffaf0';
    c.fillRect(0, 0, 128, 512);
    c.fillStyle = '#7a62d6';
    for (let i = 0; i < 26; i++) {
      const w = 40 + hash(i, 4) * 70;
      c.fillRect(12, 12 + i * 19, w, 7);
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.strip = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 3), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 }));
    this.strip.geometry.translate(0, -1.5, 0);
    this.strip.castShadow = true;
    this.g.add(this.strip);
    const rod = cyl(0.05, 0.05, 0.8, 0xc9a06a, 0.6);
    rod.rotation.z = Math.PI / 2;
    this.g.add(rod);
  }
  set(len: number) {
    this.strip.scale.y = Math.max(0.001, len);
  }
}

export function makeRays() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 512;
  const c = cv.getContext('2d')!;
  c.translate(256, 256);
  const n = 16;
  for (let i = 0; i < n; i++) {
    if (i % 2) continue;
    c.fillStyle = 'rgba(255,255,255,0.55)';
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, 260, (i / n) * Math.PI * 2, ((i + 1) / n) * Math.PI * 2);
    c.fill();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.55 }));
  return m;
}

export function makeFan() {
  const g = new THREE.Group();
  const m = mat(0xffd24a, 0.5, { side: THREE.DoubleSide });
  for (let i = -3; i <= 3; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.01), i % 2 ? m : mat(0xff7a6b, 0.5));
    b.position.set(Math.sin(i * 0.28) * 0.3, Math.cos(i * 0.28) * 0.3 + 0.0, 0);
    b.rotation.z = -i * 0.28;
    g.add(b);
  }
  g.traverse((o) => (o.castShadow = true));
  return g;
}

export function makePhone(color = 0x2b3350) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.3, 0.02), mat(color, 0.3));
  g.add(b);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.26), new THREE.MeshBasicMaterial({ color: 0x9fd0ff }));
  s.position.z = 0.011;
  g.add(s);
  return g;
}

export function makeMic() {
  const g = new THREE.Group();
  const h = cyl(0.025, 0.025, 0.3, 0x44444f, 0.4);
  g.add(h);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), mat(0xff5a5a, 0.4));
  b.position.y = 0.18;
  g.add(b);
  return g;
}

export function makeSpoon() {
  const g = new THREE.Group();
  const h = cyl(0.018, 0.018, 0.9, 0xfff3e2, 0.4);
  h.position.y = 0.3;
  g.add(h);
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), mat(0xfff3e2, 0.4));
  s.scale.set(1, 1.3, 0.4);
  s.position.y = 0.8;
  g.add(s);
  return g;
}

export function makeCushion(color: number) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14), mat(color, 0.9));
  m.scale.set(0.7, 0.12, 0.7);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function makeBubbleSphere() {
  return new THREE.SphereGeometry(1, 14, 10);
}

export function zTexturePlane(text: string, color: string) {
  const m = textPlane(text, 0.5, color, null, 'bold 110px sans-serif');
  return m;
}
