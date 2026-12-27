import * as THREE from "three";
import { C, dotTex, merge, paint, soft, glow } from "./gfx";
import { arc, backOut, clamp, fract, hash, mix, rng, smooth, TAU } from "./math";

const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const E = new THREE.Euler();
const P = new THREE.Vector3();
const S = new THREE.Vector3();
const compose = (x: number, y: number, z: number, rx: number, ry: number, rz: number, s: number, sy = s, sz = s) =>
  M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(s, sy, sz));

/* ---------- 飘落：花瓣 / 纸屑 / 心形 / 纸张 ---------- */
function petalShape() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.5);
  s.bezierCurveTo(0.55, -0.2, 0.45, 0.45, 0.12, 0.5);
  s.lineTo(0, 0.34);
  s.lineTo(-0.12, 0.5);
  s.bezierCurveTo(-0.45, 0.45, -0.55, -0.2, 0, -0.5);
  return new THREE.ShapeGeometry(s, 8);
}
export function heartShape(sz = 1) {
  const s = new THREE.Shape();
  s.moveTo(0, -0.5 * sz);
  s.bezierCurveTo(-0.7 * sz, -0.02 * sz, -0.55 * sz, 0.55 * sz, 0, 0.25 * sz);
  s.bezierCurveTo(0.55 * sz, 0.55 * sz, 0.7 * sz, -0.02 * sz, 0, -0.5 * sz);
  return s;
}

export class Flutter {
  mesh: THREE.InstancedMesh;
  private d: { x: number; y: number; z: number; sp: number; ph: number; s: number; r: number }[] = [];
  constructor(n: number, colors: string[], shape: "petal" | "confetti" | "heart" | "paper", seed = 1) {
    const g =
      shape === "petal" ? petalShape() : shape === "heart" ? new THREE.ShapeGeometry(heartShape(1), 10) : shape === "paper" ? new THREE.PlaneGeometry(0.8, 1, 2, 2) : new THREE.PlaneGeometry(0.62, 1);
    const m = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.InstancedMesh(g, m, n);
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      this.d.push({ x: r() - 0.5, y: r(), z: r() - 0.5, sp: 0.6 + r() * 0.8, ph: r() * TAU, s: 0.6 + r() * 0.7, r: r() });
      this.mesh.setColorAt(i, C(colors[i % colors.length]));
    }
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
  }
  /** 在 box 内循环飘落；amount 0..1 控制数量 */
  update(t: number, o: { center: [number, number, number]; box: [number, number, number]; speed?: number; size?: number; amount?: number; wind?: number }) {
    this.mesh.visible = true;
    const [cx, cy, cz] = o.center;
    const [bx, by, bz] = o.box;
    const sp = o.speed ?? 1;
    const sz = o.size ?? 0.16;
    const n = Math.floor(this.d.length * clamp(o.amount ?? 1));
    for (let i = 0; i < n; i++) {
      const d = this.d[i];
      const yy = fract(d.y - (t * sp * d.sp) / by);
      const x = cx + d.x * bx + Math.sin(t * 1.3 * d.sp + d.ph) * 0.45 + (o.wind ?? 0) * (1 - yy) * 2;
      const y = cy + (yy - 0.5) * by;
      const z = cz + d.z * bz + Math.cos(t * 0.9 + d.ph) * 0.3;
      const edge = smooth(clamp(yy * 8)) * smooth(clamp((1 - yy) * 8));
      compose(x, y, z, t * 2.3 * d.sp + d.ph, t * 1.7 + d.ph * 2, Math.sin(t + d.ph), sz * d.s * edge);
      this.mesh.setMatrixAt(i, M);
    }
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  /** 从一点喷发（t0 起） */
  burst(t: number, t0: number, o: { at: [number, number, number]; power?: number; size?: number; grav?: number; life?: number }) {
    const age = t - t0;
    const life = o.life ?? 3;
    if (age < 0 || age > life) return;
    this.mesh.visible = true;
    const pw = o.power ?? 7;
    const g = o.grav ?? 5;
    for (let i = 0; i < this.d.length; i++) {
      const d = this.d[i];
      const a = d.ph;
      const v = (0.3 + d.r * 0.7) * pw;
      const drag = (1 - Math.exp(-age * 2.2)) / 2.2;
      const x = o.at[0] + Math.cos(a) * (d.x + 0.5) * v * drag * 1.4;
      const z = o.at[2] + Math.sin(a) * (d.x + 0.5) * v * drag;
      const y = o.at[1] + (0.4 + d.y) * v * drag * 1.8 - g * age * age * 0.22 * d.sp;
      const fade = 1 - smooth(clamp((age - life * 0.6) / (life * 0.4)));
      compose(x, y, z, age * 5 * d.sp + d.ph, age * 3 + d.ph, d.ph, (o.size ?? 0.18) * d.s * fade);
      this.mesh.setMatrixAt(i, M);
    }
    this.mesh.count = this.d.length;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/* ---------- 雨 ---------- */
export class Rain {
  mesh: THREE.LineSegments;
  u = { uTime: { value: 0 }, uAlpha: { value: 0.5 }, uColor: { value: C("#cfe4ff") } };
  constructor(n = 1400) {
    const pos = new Float32Array(n * 6);
    const end = new Float32Array(n * 2);
    const r = rng(7);
    for (let i = 0; i < n; i++) {
      const x = (r() - 0.5) * 30;
      const y = r() * 18;
      const z = (r() - 0.5) * 22;
      pos.set([x, y, z, x, y, z], i * 6);
      end.set([0, 1], i * 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aEnd", new THREE.BufferAttribute(end, 1));
    const m = new THREE.ShaderMaterial({
      uniforms: this.u,
      transparent: true,
      depthWrite: false,
      vertexShader: `attribute float aEnd; uniform float uTime; varying float vE;
        void main(){ vec3 p=position; p.y = mod(p.y - uTime*17.0, 18.0); p.x += -p.y*0.12; p.y += aEnd*0.55; p.x -= aEnd*0.07; vE=aEnd;
          gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0); }`,
      fragmentShader: `uniform vec3 uColor; uniform float uAlpha; varying float vE; void main(){ gl_FragColor = vec4(uColor, uAlpha*(1.0-vE*0.8)); }`,
    });
    this.mesh = new THREE.LineSegments(g, m);
    this.mesh.frustumCulled = false;
  }
}

/* ---------- 光点（萤火/金粉/星屑） ---------- */
export class Motes {
  points: THREE.Points;
  u = {
    uTime: { value: 0 },
    uSize: { value: 0.16 },
    uColor: { value: C("#ffe2a0") },
    uRise: { value: 0.5 },
    uBox: { value: new THREE.Vector3(10, 6, 10) },
    uAlpha: { value: 1 },
    uScale: { value: 1000 },
  };
  constructor(n = 300, seed = 3) {
    const a = new Float32Array(n * 3);
    const b = new Float32Array(n * 3);
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      a.set([r() - 0.5, r(), r() - 0.5], i * 3);
      b.set([r() * TAU, 0.5 + r(), r()], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(a, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(b, 3));
    const m = new THREE.ShaderMaterial({
      uniforms: this.u,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 aSeed; uniform float uTime,uSize,uRise,uScale; uniform vec3 uBox; varying float vA;
        void main(){ float y = fract(position.y + uTime*uRise*aSeed.y/uBox.y);
          vec3 p = vec3(position.x*uBox.x + sin(uTime*aSeed.y+aSeed.x)*0.35, (y-0.5)*uBox.y, position.z*uBox.z + cos(uTime*0.7*aSeed.y+aSeed.x)*0.35);
          vA = smoothstep(0.0,0.12,y)*smoothstep(1.0,0.85,y)*(0.55+0.45*sin(uTime*3.0*aSeed.y+aSeed.x*3.0));
          vec4 mv = modelViewMatrix*vec4(p,1.0); gl_PointSize = uSize*(0.5+aSeed.z)*uScale/max(0.5,-mv.z); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform vec3 uColor; uniform float uAlpha; varying float vA;
        void main(){ float d = length(gl_PointCoord-0.5)*2.0; float a = smoothstep(1.0,0.0,d); a = a*a + smoothstep(0.35,0.0,d)*0.8;
          gl_FragColor = vec4(uColor*1.6, a*vA*uAlpha); }`,
    });
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
  }
}

/* ---------- 烟花 ---------- */
export type Burst = { t: number; p: [number, number, number]; c: string; r?: number; heart?: boolean };
export class Fireworks {
  points: THREE.Points;
  u = { uTime: { value: 0 }, uScale: { value: 1000 } };
  private per = 220;
  private max: number;
  constructor(bursts: Burst[]) {
    this.max = bursts.length;
    const n = bursts.length * this.per;
    const pos = new Float32Array(n * 3);
    const dir = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const t0 = new Float32Array(n * 2);
    const r = rng(11);
    bursts.forEach((b, bi) => {
      const c = C(b.c);
      for (let i = 0; i < this.per; i++) {
        const k = bi * this.per + i;
        pos.set(b.p, k * 3);
        let x: number, y: number, z: number;
        const R0 = b.r ?? 4;
        if (b.heart) {
          const a = (i / this.per) * TAU;
          x = (16 * Math.pow(Math.sin(a), 3)) / 16;
          y = (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16;
          z = (r() - 0.5) * 0.1;
          const s = i % 3 === 0 ? 0.55 : 1;
          x *= s;
          y *= s;
        } else {
          const u = r() * 2 - 1;
          const th = r() * TAU;
          const q = Math.sqrt(1 - u * u);
          const s = i < this.per * 0.72 ? 0.92 + r() * 0.08 : 0.3 + r() * 0.35;
          x = q * Math.cos(th) * s;
          y = u * s;
          z = q * Math.sin(th) * s;
        }
        dir.set([x * R0, y * R0, z * R0], k * 3);
        const cc = i < this.per * 0.72 ? c : C("#fff4d0");
        col.set([cc.r, cc.g, cc.b], k * 3);
        t0.set([b.t, r()], k * 2);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aDir", new THREE.BufferAttribute(dir, 3));
    g.setAttribute("aCol", new THREE.BufferAttribute(col, 3));
    g.setAttribute("aT", new THREE.BufferAttribute(t0, 2));
    const m = new THREE.ShaderMaterial({
      uniforms: this.u,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 aDir, aCol; attribute vec2 aT; uniform float uTime,uScale; varying vec3 vC; varying float vA;
        void main(){
          float age = uTime - aT.x;
          if(age<0.0 || age>2.4){ gl_Position = vec4(2.0,2.0,2.0,1.0); gl_PointSize=0.0; vA=0.0; vC=vec3(0.); return; }
          float e = 1.0 - exp(-age*3.2);
          vec3 p = position + aDir*e; p.y -= age*age*0.45;
          vA = (1.0 - smoothstep(0.7,2.4,age)) * (age>0.9 ? 0.55+0.45*sin(uTime*30.0+aT.y*50.0) : 1.0);
          vC = mix(vec3(1.0,0.96,0.85), aCol, smoothstep(0.0,0.35,age));
          vec4 mv = modelViewMatrix*vec4(p,1.0);
          gl_PointSize = (0.2 + 0.12*aT.y)*(1.0 - age*0.3)*uScale/max(1.0,-mv.z);
          gl_Position = projectionMatrix*mv;
        }`,
      fragmentShader: `varying vec3 vC; varying float vA;
        void main(){ float d=length(gl_PointCoord-0.5)*2.0; float a=smoothstep(1.0,0.1,d); gl_FragColor=vec4(vC*2.4, a*vA); }`,
    });
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
    void this.max;
  }
}

/* ---------- 团子精灵：悲伤的黑团子 ⇄ 八百万神 ---------- */
const PASTEL = ["#ffffff", "#ffd1dc", "#fff0b3", "#c8f0d8", "#cfe0ff", "#e8d4ff", "#ffcfb0"];
export class Spirits {
  group = new THREE.Group();
  private body: THREE.InstancedMesh;
  private eyes: THREE.InstancedMesh;
  private cheeks: THREE.InstancedMesh;
  private horns: THREE.InstancedMesh;
  private dark = C("#1d1830");
  private cols: THREE.Color[] = [];
  constructor(n = 160) {
    const bg = new THREE.SphereGeometry(0.34, 20, 16);
    const p = bg.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      if (y < 0) p.setY(i, y * 0.65);
      else p.setY(i, y * (1 + y * 0.6));
    }
    bg.computeVertexNormals();
    this.body = new THREE.InstancedMesh(bg, soft("#ffffff", { rough: 0.9 }), n);
    const eg = merge([
      paint(new THREE.SphereGeometry(0.055, 10, 8).translate(-0.11, 0.06, 0.3), "#ffffff"),
      paint(new THREE.SphereGeometry(0.055, 10, 8).translate(0.11, 0.06, 0.3), "#ffffff"),
    ]);
    this.eyes = new THREE.InstancedMesh(eg, new THREE.MeshBasicMaterial({ color: "#ffffff" }), n);
    const cg = merge([
      paint(new THREE.SphereGeometry(0.045, 8, 6).scale(1.4, 0.8, 0.5).translate(-0.19, -0.02, 0.28), "#ff8fa8"),
      paint(new THREE.SphereGeometry(0.045, 8, 6).scale(1.4, 0.8, 0.5).translate(0.19, -0.02, 0.28), "#ff8fa8"),
    ]);
    this.cheeks = new THREE.InstancedMesh(cg, new THREE.MeshBasicMaterial({ vertexColors: true }), n);
    this.horns = new THREE.InstancedMesh(new THREE.ConeGeometry(0.07, 0.22, 10).translate(0, 0.5, 0), soft("#ffd257", { emissive: "#6a4a00" }), n);
    for (let i = 0; i < n; i++) {
      this.cols.push(C(PASTEL[i % PASTEL.length]));
      this.body.setColorAt(i, this.dark);
    }
    this.body.castShadow = true;
    [this.body, this.eyes, this.cheeks, this.horns].forEach((m) => {
      m.frustumCulled = false;
      this.group.add(m);
    });
  }
  /**
   * place(i) 返回 {x,y,z,s,ry, joy(0黑→1彩), eyeDark}，返回 null 表示不显示
   */
  update(t: number, place: (i: number) => null | { x: number; y: number; z: number; s: number; ry?: number; joy?: number; hop?: number; up?: THREE.Vector3; angry?: boolean; color?: string }) {
    const n = this.body.count;
    const c = new THREE.Color();
    const up = new THREE.Vector3(0, 1, 0);
    const q = new THREE.Quaternion();
    const qy = new THREE.Quaternion();
    for (let i = 0; i < n; i++) {
      const o = place(i);
      if (!o || o.s <= 0.001) {
        M.makeScale(0, 0, 0);
        this.body.setMatrixAt(i, M);
        this.eyes.setMatrixAt(i, M);
        this.cheeks.setMatrixAt(i, M);
        this.horns.setMatrixAt(i, M);
        continue;
      }
      const joy = o.joy ?? 0;
      const ph = hash(i) * TAU;
      const hp = (o.hop ?? 0.18) * Math.abs(Math.sin(t * (Math.PI / 0.4444) + ph * (1 - joy)));
      const squish = 1 + Math.sin(t * 5 + ph) * 0.05;
      const uu = o.up ?? up;
      q.setFromUnitVectors(up, uu).multiply(qy.setFromAxisAngle(up, o.ry ?? 0));
      P.set(o.x, o.y, o.z).addScaledVector(uu, hp + 0.18 * o.s);
      M.compose(P, q, S.set(o.s / squish, o.s * squish, o.s / squish));
      this.body.setMatrixAt(i, M);
      this.eyes.setMatrixAt(i, M);
      if (o.color) c.set(o.color);
      else c.copy(this.dark).lerp(this.cols[i], joy);
      this.body.setColorAt(i, c);
      if (joy > 0.5) this.cheeks.setMatrixAt(i, M);
      else {
        S.set(0, 0, 0);
        M.scale(S);
        this.cheeks.setMatrixAt(i, M);
      }
      if (o.angry) {
        M.compose(P, q, S.set(o.s, o.s, o.s));
        this.horns.setMatrixAt(i, M);
      } else {
        M.makeScale(0, 0, 0);
        this.horns.setMatrixAt(i, M);
      }
    }
    this.eyes.instanceMatrix.needsUpdate = true;
    this.body.instanceMatrix.needsUpdate = true;
    this.cheeks.instanceMatrix.needsUpdate = true;
    this.horns.instanceMatrix.needsUpdate = true;
    this.body.instanceColor!.needsUpdate = true;
  }
  /** 眼睛颜色：黑团子用冷白，彩团子用深色 */
  eyeColor(c: string) {
    (this.eyes.material as THREE.MeshBasicMaterial).color.set(c);
  }
}

/* ---------- 冲击环 ---------- */
export class Rings {
  group = new THREE.Group();
  private list: THREE.Mesh[] = [];
  constructor(n = 8) {
    const g = new THREE.RingGeometry(0.92, 1, 64);
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
      m.visible = false;
      this.list.push(m);
      this.group.add(m);
    }
  }
  private used = 0;
  reset() {
    this.used = 0;
    this.list.forEach((m) => (m.visible = false));
  }
  add(t: number, t0: number, at: [number, number, number], o: { r?: number; life?: number; color?: string; flat?: boolean } = {}) {
    const age = t - t0;
    const life = o.life ?? 0.6;
    if (age < 0 || age > life || this.used >= this.list.length) return;
    const m = this.list[this.used++];
    const u = age / life;
    m.visible = true;
    m.position.set(...at);
    m.rotation.set(o.flat === false ? 0 : -Math.PI / 2, 0, 0);
    m.scale.setScalar((o.r ?? 3) * (0.1 + 0.9 * (1 - Math.pow(1 - u, 3))));
    const mat = m.material as THREE.MeshBasicMaterial;
    mat.color.set(o.color ?? "#ffffff");
    mat.opacity = (1 - u) * 0.9;
  }
}

/* ---------- 蒲公英种子 / 骰子（偶然） ---------- */
export class Seeds {
  mesh: THREE.InstancedMesh;
  private d: number[][] = [];
  constructor(n = 220) {
    const gs: THREE.BufferGeometry[] = [new THREE.CylinderGeometry(0.008, 0.008, 0.42, 4)];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU;
      const c = new THREE.CylinderGeometry(0.004, 0.004, 0.3, 3).translate(0, 0.15, 0).rotateZ(0.9).rotateY(a).translate(0, 0.2, 0);
      gs.push(c);
      gs.push(new THREE.SphereGeometry(0.018, 5, 4).translate(-0.235, 0.386, 0).rotateY(a));
    }
    gs.push(new THREE.SphereGeometry(0.035, 6, 5).translate(0, -0.22, 0));
    this.mesh = new THREE.InstancedMesh(merge(gs), glow("#e9f1ff", 0.95), n);
    const r = rng(21);
    for (let i = 0; i < n; i++) this.d.push([r() - 0.5, r() - 0.5, r() - 0.5, r() * TAU, 0.4 + r()]);
    this.mesh.frustumCulled = false;
  }
  update(t: number, spread: number, appear = 1) {
    for (let i = 0; i < this.d.length; i++) {
      const [x, y, z, ph, sp] = this.d[i];
      const xx = fract(x + 0.5 + t * 0.025 * sp) - 0.5;
      const yy = y + Math.sin(t * 0.6 * sp + ph) * 0.03;
      const s = smooth(clamp(appear * 2 - hash(i))) * (0.6 + sp * 0.5) * smooth(clamp((0.5 - Math.abs(xx)) * 8));
      compose(xx * spread, yy * spread * 0.6, z * spread * 0.7, Math.sin(t * sp + ph) * 0.3, ph, Math.cos(t * 0.8 + ph) * 0.3 - 0.2, s);
      this.mesh.setMatrixAt(i, M);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/* ---------- 弹出小物：Z 字 / 音符 ---------- */
export function noteGeo() {
  return merge([
    new THREE.SphereGeometry(0.16, 12, 10).scale(1.25, 0.9, 0.8).rotateZ(0.4),
    new THREE.CylinderGeometry(0.03, 0.03, 0.62, 6).translate(0.17, 0.3, 0),
    new THREE.TorusGeometry(0.17, 0.035, 6, 14, Math.PI * 0.55).translate(0.17, 0.43, 0),
  ]);
}
export class Notes {
  mesh: THREE.InstancedMesh;
  constructor(n = 40) {
    this.mesh = new THREE.InstancedMesh(noteGeo(), new THREE.MeshBasicMaterial({ color: "#ffffff" }), n);
    const cols = ["#ffd257", "#ff8fb1", "#8fd3ff", "#b69cff", "#a9ef9a"];
    for (let i = 0; i < n; i++) this.mesh.setColorAt(i, C(cols[i % cols.length]).multiplyScalar(1.3));
    this.mesh.frustumCulled = false;
  }
  update(t: number, origins: [number, number, number][], rate = 2) {
    const n = this.mesh.count;
    for (let i = 0; i < n; i++) {
      const o = origins[i % origins.length];
      const u = fract(t * 0.45 * (0.8 + hash(i) * 0.4) * (rate / 2) + hash(i + 5));
      const a = hash(i + 9) * TAU;
      const s = backOut(clamp(u * 5)) * (1 - smooth(clamp((u - 0.7) / 0.3))) * (0.45 + hash(i + 2) * 0.35);
      compose(o[0] + Math.cos(a) * u * 1.6, o[1] + u * 2.2 + arc(u) * 0.2, o[2] + Math.sin(a) * u * 0.6, 0, 0, Math.sin(t * 3 + i) * 0.35, mix(0, 1, s));
      this.mesh.setMatrixAt(i, M);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
export const petalBall = () => new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex(), transparent: true, depthWrite: false }));
