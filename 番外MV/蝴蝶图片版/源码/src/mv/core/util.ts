import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const TAU = Math.PI * 2;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** smoothstep; also accepts a > b for falling edges */
export const ss = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const eio = (t: number) => ((t = clamp(t)), t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const eo = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const ei = (t: number) => Math.pow(clamp(t), 3);
export const esin = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(t));
export const eback = (t: number) => {
  t = clamp(t);
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};
export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export const noise1 = (x: number) => {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return lerp(hash(i), hash(i + 1), u) * 2 - 1;
};
export const noise2 = (x: number, y: number) => {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const u = x - i;
  const v = y - j;
  const a = u * u * (3 - 2 * u);
  const b = v * v * (3 - 2 * v);
  const h = (p: number, q: number) => hash(p * 1.37 + q * 57.31);
  return lerp(lerp(h(i, j), h(i + 1, j), a), lerp(h(i, j + 1), h(i + 1, j + 1), a), b) * 2 - 1;
};

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const C = (c: THREE.ColorRepresentation, k = 1) => new THREE.Color(c).multiplyScalar(k);

/** smooth path through points, u in 0..1 */
export function path(...pts: [number, number, number][]) {
  const c = new THREE.CatmullRomCurve3(
    pts.map((p) => V(...p)),
    false,
    "centripetal",
  );
  return (u: number) => c.getPoint(clamp(u));
}
export const mix3 = (a: [number, number, number], b: [number, number, number], t: number) =>
  V(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t));

type Col = THREE.ColorRepresentation | ((p: THREE.Vector3, n: THREE.Vector3) => THREE.Color);
interface Tf {
  rx?: number;
  ry?: number;
  rz?: number;
  sx?: number;
  sy?: number;
  sz?: number;
  ao?: number;
  r?: number;
  seg?: number;
  vary?: number;
}

/** Collects soft rounded primitives and bakes them into one vertex-coloured mesh. */
export class Builder {
  private pos: number[] = [];
  private nor: number[] = [];
  private col: number[] = [];
  root = new THREE.Matrix4();
  get empty() {
    return this.pos.length === 0;
  }
  at(x: number, y: number, z: number, ry = 0, s = 1) {
    this.root.compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), V(s, s, s));
    return this;
  }
  add(g0: THREE.BufferGeometry, x: number, y: number, z: number, col: Col, o: Tf = {}) {
    const g = g0.index ? g0.toNonIndexed() : g0.clone();
    const m = new THREE.Matrix4().compose(
      V(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0)),
      V(o.sx ?? 1, o.sy ?? 1, o.sz ?? 1),
    );
    m.premultiply(this.root);
    g.computeBoundingBox();
    const y0 = g.boundingBox!.min.y;
    const yh = Math.max(1e-4, g.boundingBox!.max.y - y0);
    const p = g.attributes.position as THREE.BufferAttribute;
    const n = g.attributes.normal as THREE.BufferAttribute;
    const nm = new THREE.Matrix3().getNormalMatrix(m);
    const v = V();
    const w = V();
    const ao = o.ao ?? 0.22;
    const base = typeof col === "function" ? null : new THREE.Color(col);
    const vary = o.vary ?? 0;
    const k0 = 1 + (hash(this.pos.length * 0.137 + x * 3.1 + z * 7.7) - 0.5) * vary;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const a = 1 - ao * (1 - (v.y - y0) / yh);
      v.applyMatrix4(m);
      w.fromBufferAttribute(n, i).applyMatrix3(nm).normalize();
      const c = base ?? (col as any)(v, w);
      this.pos.push(v.x, v.y, v.z);
      this.nor.push(w.x, w.y, w.z);
      this.col.push(c.r * a * k0, c.g * a * k0, c.b * a * k0);
    }
    return this;
  }
  box(w: number, h: number, d: number, x: number, y: number, z: number, col: Col, o: Tf = {}) {
    const r = Math.min(o.r ?? 0.06, w / 2.02, h / 2.02, d / 2.02);
    return this.add(new RoundedBoxGeometry(w, h, d, o.seg ?? 2, r), x, y, z, col, o);
  }
  ball(r: number, x: number, y: number, z: number, col: Col, o: Tf = {}) {
    return this.add(new THREE.SphereGeometry(r, o.seg ?? 16, Math.round((o.seg ?? 16) * 0.7)), x, y, z, col, o);
  }
  cyl(rt: number, rb: number, h: number, x: number, y: number, z: number, col: Col, o: Tf = {}) {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, o.seg ?? 16, 1), x, y, z, col, o);
  }
  cap(r: number, len: number, x: number, y: number, z: number, col: Col, o: Tf = {}) {
    return this.add(new THREE.CapsuleGeometry(r, len, 5, o.seg ?? 10), x, y, z, col, o);
  }
  tor(r: number, t: number, x: number, y: number, z: number, col: Col, o: Tf & { arc?: number } = {}) {
    return this.add(new THREE.TorusGeometry(r, t, 8, o.seg ?? 28, o.arc ?? TAU), x, y, z, col, o);
  }
  lathe(pts: [number, number][], x: number, y: number, z: number, col: Col, o: Tf = {}) {
    return this.add(
      new THREE.LatheGeometry(
        pts.map((p) => new THREE.Vector2(p[0], p[1])),
        o.seg ?? 36,
      ),
      x,
      y,
      z,
      col,
      o,
    );
  }
  tube(pts: THREE.Vector3[], r: number, col: Col, o: Tf = {}) {
    return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), o.seg ?? 24, r, 6), 0, 0, 0, col, o);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.computeBoundingSphere();
    return g;
  }
  mesh(mat: THREE.Material, cast = true, receive = true) {
    const m = new THREE.Mesh(this.geometry(), mat);
    m.castShadow = cast;
    m.receiveShadow = receive;
    return m;
  }
}

/** Fill an InstancedMesh from a placement callback. */
export function instances(
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  n: number,
  f: (i: number, o: THREE.Object3D, c: THREE.Color) => void | false,
  cast = true,
) {
  const m = new THREE.InstancedMesh(geo, mat, n);
  const o = new THREE.Object3D();
  const c = new THREE.Color();
  let k = 0;
  for (let i = 0; i < n; i++) {
    o.position.set(0, 0, 0);
    o.rotation.set(0, 0, 0);
    o.scale.set(1, 1, 1);
    c.set(1, 1, 1);
    if (f(i, o, c) === false) continue;
    o.updateMatrix();
    m.setMatrixAt(k, o.matrix);
    m.setColorAt(k, c);
    k++;
  }
  m.count = k;
  m.castShadow = cast;
  m.receiveShadow = true;
  m.frustumCulled = false;
  return m;
}
