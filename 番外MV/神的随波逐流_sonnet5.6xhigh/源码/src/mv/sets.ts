import * as THREE from "three";
import { C, canvasTex, glow, group, halo, lumpy, merge, mesh, puff, rbox, soft, textTex, textPlane, FONT_BRUSH } from "./gfx";
import { backOut, clamp, hash, rng, smooth, TAU } from "./math";
import { whale as drawWhale, type WhaleOpts } from "./benyu";
import { chochinTex, lanternCaps, lanternGeo, toriiGeo } from "./world";

export function groundCap(color: string, radius = 70, angle = 0.5) {
  const g = new THREE.SphereGeometry(radius, 96, 24, 0, TAU, 0, angle);
  g.translate(0, -radius, 0);
  return mesh(g, soft(color, { rough: 1 }), 0, 0, 0, false, true);
}

/* ================= 祭典广场 ================= */
function curtainTex() {
  return canvasTex(512, 128, (g) => {
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? "#fff6ea" : "#e8433a";
      g.fillRect(i * 64, 0, 64, 128);
    }
    g.fillStyle = "#2a1a3a";
    g.fillRect(0, 0, 512, 16);
    g.fillStyle = "#f4c84c";
    for (let i = 0; i < 16; i++) {
      g.beginPath();
      g.arc(16 + i * 32, 8, 5, 0, TAU);
      g.fill();
    }
  });
}
export function taikoFaceTex() {
  return canvasTex(512, 512, (g) => {
    g.fillStyle = "#f3e4c6";
    g.fillRect(0, 0, 512, 512);
    g.strokeStyle = "#3a1a16";
    g.lineWidth = 18;
    g.beginPath();
    g.arc(256, 256, 226, 0, TAU);
    g.stroke();
    // 三巴纹
    for (let i = 0; i < 3; i++) {
      g.save();
      g.translate(256, 256);
      g.rotate((i / 3) * TAU);
      g.fillStyle = i === 0 ? "#b3261e" : i === 1 ? "#1f1a2e" : "#b3261e";
      g.beginPath();
      g.arc(0, -70, 58, Math.PI * 0.5, Math.PI * 1.5);
      g.bezierCurveTo(10, -200, 150, -120, 135, 30);
      g.bezierCurveTo(110, -60, 40, -90, 0, -12);
      g.arc(0, -70, 58, Math.PI * 0.5, Math.PI * 1.5, true);
      g.fill();
      g.beginPath();
      g.arc(0, -70, 58, 0, TAU);
      g.fill();
      g.restore();
    }
  });
}
export function taikoDrum(r = 1, depth = 1.3) {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 10; i++) {
    const v = i / 10;
    pts.push(new THREE.Vector2(r * (0.92 + Math.sin(v * Math.PI) * 0.16), (v - 0.5) * depth));
  }
  const body = mesh(new THREE.LatheGeometry(pts, 36).rotateX(Math.PI / 2), soft("#a8402c", { rough: 0.5 }));
  const face = new THREE.MeshStandardMaterial({ map: taikoFaceTex(), roughness: 0.8 });
  const f1 = mesh(new THREE.CircleGeometry(r * 0.93, 48), face, 0, 0, depth / 2 + 0.005);
  const f2 = mesh(new THREE.CircleGeometry(r * 0.93, 48), face, 0, 0, -depth / 2 - 0.005);
  f2.rotation.y = Math.PI;
  const studs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * TAU;
    for (const z of [depth * 0.43, -depth * 0.43]) studs.push(new THREE.SphereGeometry(r * 0.045, 8, 6).translate(Math.cos(a) * r * 0.99, Math.sin(a) * r * 0.99, z));
  }
  const st = mesh(merge(studs), soft("#f0c45a", { rough: 0.35, emissive: "#3a2600" }));
  return group(body, f1, f2, st);
}

export class Festival {
  root = new THREE.Group();
  drum: THREE.Group;
  lanterns: THREE.InstancedMesh;
  private lpos: { p: THREE.Vector3; d: number; k: number }[] = [];
  halos: THREE.Sprite[] = [];
  constructor() {
    this.root.add(groundCap("#c78f6a", 90, 0.55));
    // 圆形石板广场
    const tile = soft("#e6c9a2");
    const tile2 = soft("#d9b48a");
    for (let k = 0; k < 4; k++) {
      const n = 14 + k * 8;
      const rr = 2.4 + k * 1.55;
      const g = rbox((TAU * rr) / n - 0.12, 0.12, 1.4, 0.06);
      const im = new THREE.InstancedMesh(g, k % 2 ? tile : tile2, n);
      const M = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + k * 0.1;
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a + Math.PI / 2);
        M.compose(new THREE.Vector3(Math.cos(a) * rr, 0.02 - (rr * rr) / 180, Math.sin(a) * rr), q, new THREE.Vector3(1, 1, 1));
        im.setMatrixAt(i, M);
      }
      im.receiveShadow = true;
      this.root.add(im);
    }
    // 櫓
    const yagura = new THREE.Group();
    const wood = soft("#a5623f");
    for (const [x, z] of [[-1.5, -1.2], [1.5, -1.2], [-1.5, 1.2], [1.5, 1.2]]) yagura.add(mesh(new THREE.CylinderGeometry(0.14, 0.17, 3.2, 12), wood, x, 1.6, z));
    yagura.add(mesh(rbox(3.7, 0.3, 3.0, 0.1), wood, 0, 3.2, 0));
    const curtain = new THREE.MeshStandardMaterial({ map: curtainTex(), roughness: 0.9, side: THREE.DoubleSide });
    for (const [rx, rz, w, ry] of [[0, 1.52, 3.7, 0], [0, -1.52, 3.7, Math.PI], [1.86, 0, 3.0, Math.PI / 2], [-1.86, 0, 3.0, -Math.PI / 2]]) {
      const c = mesh(new THREE.PlaneGeometry(w, 0.8, 24, 2), curtain, rx, 2.72, rz);
      c.rotation.y = ry;
      const p = c.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 9) * 0.05 * (0.4 - p.getY(i)));
      c.geometry.computeVertexNormals();
      yagura.add(c);
    }
    for (const x of [-1.7, 1.7]) yagura.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 10), wood, x, 4.3, -1.3));
    const roof = mesh(new THREE.ConeGeometry(2.9, 1.1, 4, 1).rotateY(Math.PI / 4), soft("#44335c"), 0, 5.75, -0.6);
    roof.scale.z = 0.75;
    yagura.add(roof, mesh(new THREE.SphereGeometry(0.22, 16, 12), soft("#f4c84c", { emissive: "#6a4600" }), 0, 6.45, -0.6));
    this.drum = taikoDrum(0.75, 0.9);
    this.drum.position.set(0, 4.15, -1.1);
    yagura.add(this.drum);
    yagura.position.set(0, 0, -6.5);
    this.root.add(yagura);

    // 灯笼串：从櫓顶向四周放射
    const lm = new THREE.MeshBasicMaterial({ map: chochinTex("神"), fog: true });
    const strings = 10;
    const per = 11;
    this.lanterns = new THREE.InstancedMesh(lanternGeo(), lm, strings * per);
    const caps = new THREE.InstancedMesh(lanternCaps(), soft("#ffffff", { vc: true }), strings * per);
    const ropeMat = new THREE.MeshBasicMaterial({ color: "#2a1c2c" });
    const top = new THREE.Vector3(0, 6.6, -6.8);
    const M = new THREE.Matrix4();
    let idx = 0;
    for (let s = 0; s < strings; s++) {
      const h5 = strings / 2;
      const a = s < h5 ? -Math.PI * 0.1 + (s / (h5 - 1)) * Math.PI * 0.42 : Math.PI * 0.68 + ((s - h5) / (h5 - 1)) * Math.PI * 0.42;
      const end = new THREE.Vector3(Math.cos(a) * 15.5, 3.0, -6.5 + Math.sin(a) * 9);
      const mid = top.clone().lerp(end, 0.5);
      mid.y -= 1.7;
      const curve = new THREE.QuadraticBezierCurve3(top, mid, end);
      this.root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.02, 4), ropeMat));
      for (let i = 0; i < per; i++) {
        const u = (i + 1) / (per + 0.5);
        const p = curve.getPoint(u);
        p.y -= 0.38;
        M.compose(p, new THREE.Quaternion(), new THREE.Vector3(0.72, 0.72, 0.72));
        this.lanterns.setMatrixAt(idx, M);
        caps.setMatrixAt(idx, M);
        this.lanterns.setColorAt(idx, C("#333333"));
        this.lpos.push({ p, d: Math.hypot(p.x, p.z + 6.5), k: idx });
        idx++;
      }
      const post = mesh(new THREE.CylinderGeometry(0.1, 0.12, 3.1, 10), wood, end.x, 1.45, end.z);
      this.root.add(post);
    }
    this.lanterns.frustumCulled = false;
    this.root.add(this.lanterns, caps);

    // 屋台
    const stallColors = [["#e8433a", "#fff1dc", "たこ焼"], ["#3f7fd1", "#fff1dc", "かき氷"], ["#3f9a67", "#fff1dc", "団子"], ["#e88a2a", "#fff1dc", "りんご飴"]];
    const spots = [[-8.5, -3, 0.75], [8.5, -3, -0.75], [-10, 3, 1.2], [10, 3, -1.2]];
    stallColors.forEach(([a, b, label], i) => {
      const s = new THREE.Group();
      const roofT = canvasTex(256, 64, (g) => {
        for (let j = 0; j < 8; j++) {
          g.fillStyle = j % 2 ? b : a;
          g.fillRect(j * 32, 0, 32, 64);
        }
      });
      const awning = mesh(new THREE.CylinderGeometry(0.9, 0.9, 2.6, 24, 1, true, 0, Math.PI).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ map: roofT, side: THREE.DoubleSide, roughness: 0.9 }), 0, 2.3, 0);
      roofT.center.set(0.5, 0.5);
      roofT.rotation = Math.PI / 2;
      s.add(awning);
      s.add(mesh(rbox(2.4, 0.9, 1.1, 0.1), soft("#b57650"), 0, 0.45, 0));
      for (const x of [-1.15, 1.15]) s.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.3, 8), wood, x, 1.15, 0.5));
      const sign = textPlane(textTex(label, { size: 120, color: "#4a1a10", bg: "#ffe7b8" }), 0.42);
      sign.position.set(0, 0.5, 0.57);
      s.add(sign);
      for (let k = 0; k < 7; k++) s.add(mesh(new THREE.SphereGeometry(0.13, 14, 10), soft(["#ff5a4a", "#ffd257", "#8fd36a", "#fff"][k % 4]), -0.9 + k * 0.3, 1.04, 0.2));
      s.position.set(spots[i][0], 0, spots[i][1]);
      s.rotation.y = spots[i][2];
      this.root.add(s);
    });
    // 鸟居远景
    const tg = toriiGeo();
    const tm = soft("#ffffff", { vc: true });
    for (let i = 0; i < 3; i++) {
      const t = mesh(tg, tm, 0, -0.5, -14 - i * 5);
      t.scale.setScalar(2.0 - i * 0.2);
      this.root.add(t);
    }
    // 远山
    const hill = soft("#3d3a70");
    for (let i = 0; i < 9; i++) {
      const r = 6 + hash(i) * 6;
      const h = mesh(new THREE.SphereGeometry(r, 32, 16), hill, -40 + i * 10 + hash(i + 3) * 4, -r * 0.55, -34 - hash(i + 1) * 10, false, false);
      h.scale.y = 1.1;
      this.root.add(h);
    }
    // 灯笼光晕
    for (let i = 0; i < 6; i++) {
      const h = halo("#ffb060", 5, 0.28);
      h.position.set(-10 + i * 4, 3.6, -5 - (i % 2) * 2);
      this.halos.push(h);
      this.root.add(h);
    }
  }
  /** 灯笼点亮波：front = 已扩散半径 */
  light(front: number, flicker: (k: number) => number) {
    const c = new THREE.Color();
    for (const l of this.lpos) {
      const on = smooth(clamp((front - l.d) / 1.2));
      const v = on * flicker(l.k);
      c.setRGB(0.14 + 1.6 * v, 0.1 + 1.05 * v, 0.11 + 0.68 * v);
      this.lanterns.setColorAt(l.k, c);
    }
    this.lanterns.instanceColor!.needsUpdate = true;
    this.halos.forEach((h) => ((h.material as THREE.SpriteMaterial).opacity = 0.28 * clamp(front / 10)));
  }
}

/* ================= 天岩戸（外） ================= */
function rope(a: THREE.Vector3, b: THREE.Vector3, sag: number) {
  const mid = a.clone().lerp(b, 0.5);
  mid.y -= sag;
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const g = new THREE.Group();
  const straw = soft("#e8cf8a");
  for (let s = 0; s < 3; s++) {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 90; i++) {
      const u = i / 90;
      const p = curve.getPoint(u);
      const th = u * 60 + (s * TAU) / 3;
      const r = 0.1 + Math.sin(u * Math.PI) * 0.09;
      p.y += Math.cos(th) * r;
      p.z += Math.sin(th) * r;
      pts.push(p);
    }
    g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 180, 0.085, 7), straw));
  }
  // 纸垂
  const sh = new THREE.Shape();
  sh.moveTo(0, 0);
  sh.lineTo(0.2, 0);
  sh.lineTo(0.2, -0.3);
  sh.lineTo(0.36, -0.3);
  sh.lineTo(0.36, -0.62);
  sh.lineTo(0.5, -0.62);
  sh.lineTo(0.5, -0.98);
  sh.lineTo(0.28, -0.98);
  sh.lineTo(0.28, -0.66);
  sh.lineTo(0.14, -0.66);
  sh.lineTo(0.14, -0.34);
  sh.lineTo(0, -0.34);
  const sg = new THREE.ShapeGeometry(sh);
  const sm = new THREE.MeshStandardMaterial({ color: "#ffffff", side: THREE.DoubleSide, emissive: "#555566", roughness: 1 });
  const shide: THREE.Mesh[] = [];
  for (let i = 1; i < 5; i++) {
    const p = curve.getPoint(i / 5);
    const m = mesh(sg, sm, p.x - 0.2, p.y - 0.14, p.z + 0.16);
    shide.push(m);
    g.add(m);
  }
  g.userData.shide = shide;
  return g;
}

export class CaveOutside {
  root = new THREE.Group();
  boulder: THREE.Group;
  rope: THREE.Group;
  light: THREE.Mesh;
  beam: THREE.Mesh;
  inner: THREE.Mesh;
  constructor() {
    this.root.add(groundCap("#6f8f6a", 80, 0.5));
    const rock = soft("#8d8aa6");
    const rock2 = soft("#6e6c8c");
    const moss = soft("#6f9a5e");
    const r = rng(8);
    const add = (x: number, y: number, z: number, s: number, m: THREE.Material = rock, seed = 1) => {
      const g = lumpy(new THREE.IcosahedronGeometry(1, 4), 0.1, seed, 2.4);
      const o = mesh(g, m, x, y, z);
      o.scale.set(s * (0.9 + r() * 0.3), s * (0.8 + r() * 0.3), s * 0.85);
      o.rotation.set(r() * 3, r() * 3, r() * 3);
      this.root.add(o);
      return o;
    };
    // 洞口拱
    for (let i = 0; i <= 12; i++) {
      const a = Math.PI * (i / 12);
      add(Math.cos(a) * 3.0, Math.sin(a) * 3.2 + 0.1, -0.5 + r() * 0.3, 0.85 + r() * 0.3, i % 3 === 0 ? rock2 : rock, i);
    }
    // 山体
    for (let i = 0; i < 34; i++) {
      const a = Math.PI * r();
      const d = 4.2 + r() * 4;
      add(Math.cos(a) * d * 1.3, Math.sin(a) * d * 0.95, -2.4 - r() * 2.5, 1.4 + r() * 1.6, r() < 0.5 ? rock : rock2, i * 3);
    }
    for (let i = 0; i < 16; i++) add(-7 + r() * 14, 5.4 + r() * 2.0 - Math.abs(i - 8) * 0.2, -2 - r() * 1.5, 0.6 + r() * 0.6, moss, i);
    add(-4.8, 0.3, 1.2, 0.9, rock2, 4);
    add(4.6, 0.2, 1.4, 0.7, rock, 6);
    // 洞内黑暗与光
    this.inner = new THREE.Mesh(new THREE.CircleGeometry(3.2, 48), new THREE.MeshBasicMaterial({ color: "#06060f" }));
    this.inner.position.set(0, 0.2, -1.2);
    this.root.add(this.inner);
    this.light = new THREE.Mesh(new THREE.CircleGeometry(2.9, 48), new THREE.MeshBasicMaterial({ color: "#fff3cf", transparent: true, opacity: 0 }));
    this.light.position.set(0, 0.4, -1.1);
    this.root.add(this.light);
    const bm = new THREE.MeshBasicMaterial({ color: "#ffe9b0", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    this.beam = new THREE.Mesh(new THREE.ConeGeometry(2.6, 9, 32, 1, true).translate(0, -4.5, 0).rotateX(-Math.PI / 2), bm);
    this.beam.position.set(0, 1.6, -0.6);
    this.beam.scale.y = 0.6;
    this.root.add(this.beam);
    // 岩戸
    const bg = lumpy(new THREE.IcosahedronGeometry(2.55, 5), 0.05, 12, 1.6);
    bg.scale(1, 1.06, 0.45);
    bg.computeVertexNormals();
    const slab = mesh(bg, soft("#a19cb4"));
    const mossCap = mesh(puff(4, 10, 1.5, 0.3, 0.3, 0.45, 2), moss, 0, 2.45, 0.1);
    const mark = textPlane(textTex("天岩戸", { size: 150, color: "rgba(60,40,60,0.8)", vertical: true }), 2.6);
    mark.position.set(0, 0.1, 1.32);
    this.boulder = group(slab, mossCap, mark);
    this.boulder.position.set(0, 2.25, 0.3);
    this.root.add(this.boulder);
    this.rope = rope(new THREE.Vector3(-3.5, 4.1, 0.9), new THREE.Vector3(3.5, 4.1, 0.9), 0.7);
    this.root.add(this.rope);
    // 石灯笼
    const stone = soft("#b7b3c4");
    for (const x of [-4.4, 4.4]) {
      const l = group(
        mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.25, 8), stone, 0, 0.12, 0),
        mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.1, 8), stone, 0, 0.78, 0),
        mesh(rbox(0.66, 0.16, 0.66, 0.05), stone, 0, 1.38, 0),
        mesh(rbox(0.46, 0.42, 0.46, 0.06), glow("#ffcf7a", 1.2), 0, 1.66, 0, false, false),
        mesh(new THREE.ConeGeometry(0.58, 0.4, 4).rotateY(Math.PI / 4), stone, 0, 2.06, 0),
        mesh(new THREE.SphereGeometry(0.1, 10, 8), stone, 0, 2.3, 0),
      );
      l.position.set(x, 0, 2.2);
      l.name = "toro";
      this.root.add(l);
    }
    const tm = soft("#ffffff", { vc: true });
    const tg = toriiGeo();
    const t = mesh(tg, tm, 0, 0, 6.5);
    t.scale.setScalar(1.6);
    t.name = "torii";
    this.root.add(t);
    // 树
    const leaf = soft("#3e6e62");
    for (let i = 0; i < 14; i++) {
      const side = i % 2 ? 1 : -1;
      const x = side * (9 + r() * 7);
      const z = -5 + r() * 8;
      this.root.add(mesh(new THREE.CylinderGeometry(0.16, 0.24, 2, 8), soft("#6b4a44"), x, 1, z));
      this.root.add(mesh(puff(i, 6, 0.8, 1.0, 0.6, 0.95, 2), leaf, x, 2.8, z));
    }
  }
}

export function softBeam(color: string, a: number) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: C(color) }, uA: { value: a } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: `varying vec2 vU; varying vec3 vN, vV; void main(){ vU=uv; vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalMatrix*normal; vV=-mv.xyz; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uColor; uniform float uA; varying vec2 vU; varying vec3 vN, vV; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.4); gl_FragColor = vec4(uColor, uA*f*smoothstep(0.0,0.55,vU.y)); }`,
  });
}

/* ================= 岩洞内 ================= */
export class CaveInside {
  root = new THREE.Group();
  slit: THREE.Mesh;
  shaft: THREE.Mesh;
  sprout = new THREE.Group();
  constructor() {
    const g = lumpy(new THREE.IcosahedronGeometry(10, 6), 0.06, 5, 0.9);
    const wall = soft("#4a4466", { side: THREE.BackSide, flat: false });
    this.root.add(mesh(g, wall, 0, 3, 0, false, true));
    const fg = new THREE.CircleGeometry(10, 64).rotateX(-Math.PI / 2);
    this.root.add(mesh(fg, soft("#4d465f"), 0, 0, 0, false, true));
    const r = rng(4);
    const rock = soft("#5a5478");
    for (let i = 0; i < 46; i++) {
      const a = r() * TAU;
      const d = 4.6 + r() * 3.4;
      const s = 0.3 + r() * 1.2;
      const o = mesh(lumpy(new THREE.IcosahedronGeometry(1, 3), 0.12, i, 2.6), rock, Math.cos(a) * d, s * 0.3, Math.sin(a) * d * 0.9 - 0.5);
      o.scale.set(s, s * (0.6 + r()), s);
      if (o.position.z > 2.5 && Math.abs(o.position.x) < 4) o.position.z = -o.position.z;
      this.root.add(o);
    }
    for (let i = 0; i < 24; i++) {
      const a = r() * TAU;
      const d = r() * 6;
      const s = mesh(new THREE.ConeGeometry(0.2 + r() * 0.3, 0.8 + r() * 2, 9).rotateX(Math.PI), rock, Math.cos(a) * d, 8.4 - r(), Math.sin(a) * d - 2);
      this.root.add(s);
    }
    const crystal = soft("#8fd3ff", { emissive: "#2a5a9a", emissiveIntensity: 0.9, rough: 0.25 });
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI * 0.2 - r() * Math.PI * 0.6;
      const c = mesh(new THREE.OctahedronGeometry(0.22 + r() * 0.2), crystal, Math.cos(a) * 4.4, 0.35, Math.sin(a) * 4.4);
      c.scale.y = 2;
      c.rotation.z = (r() - 0.5) * 0.8;
      this.root.add(c);
    }
    this.slit = new THREE.Mesh(
      new THREE.PlaneGeometry(0.7, 5.2),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
        fragmentShader: `varying vec2 vU; void main(){ float x=abs(vU.x-0.5)*2.0; float a=(exp(-x*x*60.0)*1.3+exp(-x*x*6.0)*0.22)*smoothstep(0.0,0.3,vU.y)*smoothstep(1.0,0.6,vU.y); gl_FragColor=vec4(vec3(0.75,0.84,1.0)*1.4, a); }`,
      }),
    );
    this.slit.position.set(-4.6, 2.6, -2.4);
    this.slit.rotation.y = 1.0;
    this.slit.rotation.z = -0.12;
    this.root.add(this.slit);
    const sm = softBeam("#a8c0ff", 0.16);
    this.shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 1.5, 7, 24, 1, true).translate(0, -3.5, 0), sm);
    this.shaft.position.set(-4.3, 4.3, -2.2);
    this.shaft.rotation.z = 0.95;
    this.shaft.rotation.y = -0.4;
    this.root.add(this.shaft);
    // 嫩芽
    const stem = mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.62, 8).translate(0, 0.31, 0), soft("#8fe07a", { emissive: "#2a6a20" }));
    const lg = new THREE.SphereGeometry(0.22, 16, 10).scale(1.3, 0.25, 0.75).translate(0.27, 0, 0);
    const l1 = mesh(lg, soft("#a8f08a", { emissive: "#3a7a28" }), 0, 0.6, 0);
    l1.rotation.z = 0.45;
    const l2 = l1.clone();
    l2.rotation.y = Math.PI;
    const bud = mesh(new THREE.SphereGeometry(0.09, 12, 10), glow("#fff1a8", 2), 0, 0.72, 0);
    const h = halo("#fff0a0", 1.6, 0.6);
    h.position.y = 0.72;
    this.sprout.add(stem, l1, l2, bud, h);
    this.root.add(this.sprout);
  }
}

/* ================= 面具（人心的丑恶） ================= */
function maskTex(kind: number) {
  return canvasTex(384, 448, (g) => {
    const base = ["#f4efe6", "#c8362e", "#efe3c8", "#3d4f8f", "#e9d9d0", "#5a2a5e"][kind];
    const ink = kind === 1 || kind === 3 || kind === 5 ? "#fff3d8" : "#1a0e14";
    g.translate(192, 224);
    if (kind === 1 || kind === 5) {
      g.fillStyle = "#e9c66a";
      for (const s of [-1, 1]) {
        g.beginPath();
        g.moveTo(s * 60, -150);
        g.quadraticCurveTo(s * 130, -180, s * 140, -222);
        g.quadraticCurveTo(s * 160, -140, s * 110, -120);
        g.fill();
      }
    }
    g.fillStyle = base;
    g.beginPath();
    g.moveTo(0, -180);
    g.bezierCurveTo(130, -180, 165, -80, 150, 30);
    g.bezierCurveTo(135, 130, 70, 205, 0, 215);
    g.bezierCurveTo(-70, 205, -135, 130, -150, 30);
    g.bezierCurveTo(-165, -80, -130, -180, 0, -180);
    g.fill();
    const sh = g.createRadialGradient(-40, -60, 20, 0, 0, 240);
    sh.addColorStop(0, "rgba(255,255,255,0.25)");
    sh.addColorStop(1, "rgba(20,0,30,0.45)");
    g.fillStyle = sh;
    g.fill();
    g.strokeStyle = ink;
    g.fillStyle = ink;
    g.lineWidth = 11;
    g.lineCap = "round";
    const eye = (x: number, y: number, up: boolean) => {
      g.beginPath();
      g.arc(x, y + (up ? 14 : -14), 36, up ? Math.PI * 1.2 : Math.PI * 0.2, up ? Math.PI * 1.8 : Math.PI * 0.8);
      g.stroke();
    };
    if (kind === 0 || kind === 2) {
      eye(-62, -30, true);
      eye(62, -30, true);
      g.beginPath();
      g.arc(0, 40, 80, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
    } else if (kind === 1 || kind === 5) {
      for (const s of [-1, 1]) {
        g.beginPath();
        g.ellipse(s * 60, -35, 34, 24, s * 0.35, 0, TAU);
        g.fill();
        g.save();
        g.fillStyle = "#1a0e14";
        g.beginPath();
        g.arc(s * 56, -33, 11, 0, TAU);
        g.fill();
        g.restore();
        g.beginPath();
        g.moveTo(s * 20, -62);
        g.lineTo(s * 110, -105);
        g.stroke();
      }
      g.beginPath();
      g.moveTo(-90, 70);
      g.quadraticCurveTo(0, 30, 90, 70);
      g.quadraticCurveTo(0, 170, -90, 70);
      g.fill();
      g.fillStyle = "#c8362e";
      for (const x of [-45, -15, 15, 45]) g.fillRect(x - 8, 58, 14, 24);
    } else if (kind === 3) {
      eye(-62, -30, false);
      eye(62, -30, false);
      g.fillStyle = "#9fd0ff";
      for (const s of [-1, 1]) {
        g.beginPath();
        g.ellipse(s * 70, 20, 10, 34, 0, 0, TAU);
        g.fill();
      }
      g.beginPath();
      g.arc(0, 130, 55, 1.2 * Math.PI, 1.8 * Math.PI);
      g.stroke();
    } else {
      for (const s of [-1, 1]) {
        g.beginPath();
        g.moveTo(s * 30, -40);
        g.lineTo(s * 95, -40);
        g.stroke();
      }
      g.beginPath();
      g.moveTo(-40, 90);
      g.lineTo(40, 90);
      g.stroke();
    }
    g.fillStyle = "rgba(230,80,90,0.55)";
    for (const s of [-1, 1]) {
      g.beginPath();
      g.arc(s * 95, 35, 22, 0, TAU);
      g.fill();
    }
  });
}
export function makeMasks(n = 16) {
  const texs = [0, 1, 2, 3, 4, 5].map(maskTex);
  const g = new THREE.PlaneGeometry(2.4, 2.8, 16, 16);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) p.setZ(i, -(p.getX(i) ** 2) * 0.28 - (p.getY(i) ** 2) * 0.1);
  g.computeVertexNormals();
  const list: THREE.Mesh[] = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.MeshStandardMaterial({ map: texs[i % 6], transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.55, emissiveMap: texs[i % 6], emissive: "#ffffff", emissiveIntensity: 0.12 });
    list.push(mesh(g, m, 0, 0, 0, false, false));
  }
  return list;
}

/* ================= 立体小屋（记忆箱） ================= */
export function makeRoom(wall: string, floor: string) {
  const g = new THREE.Group();
  g.add(mesh(rbox(6, 0.4, 4.4, 0.18), soft(floor), 0, -0.2, 0));
  g.add(mesh(rbox(6, 4.2, 0.3, 0.14), soft(wall), 0, 2.1, -2.05));
  g.add(mesh(rbox(0.3, 4.2, 4.4, 0.14), soft(wall), -2.85, 2.1, 0));
  g.add(mesh(rbox(6.3, 0.22, 0.46, 0.1), soft("#fff4e4"), 0, 4.25, -2.05));
  // 窗
  g.add(mesh(rbox(1.5, 1.3, 0.1, 0.1), soft("#fff8ee"), 1.3, 2.55, -1.86));
  g.add(mesh(rbox(1.28, 1.08, 0.1, 0.06), glow("#bfe4ff", 1.05), 1.3, 2.55, -1.83, false, false));
  g.add(mesh(rbox(0.07, 1.1, 0.06, 0.02), soft("#fff8ee"), 1.3, 2.55, -1.76));
  g.add(mesh(rbox(1.3, 0.07, 0.06, 0.02), soft("#fff8ee"), 1.3, 2.55, -1.76));
  // 挂灯
  g.add(mesh(new THREE.CylinderGeometry(0.01, 0.01, 1, 5), soft("#553a3a"), -0.9, 3.8, -0.6));
  g.add(mesh(new THREE.ConeGeometry(0.42, 0.34, 24, 1, true), soft("#ff9a62", { side: THREE.DoubleSide, emissive: "#6a2a00" }), -0.9, 3.22, -0.6));
  const h = halo("#ffd9a0", 2.6, 0.45);
  h.position.set(-0.9, 3.0, -0.6);
  g.add(h);
  // 浮空底座云
  g.add(mesh(puff(7, 9, 2.6, 0.5, 1.4, 0.9, 2), soft("#ffffff", { emissive: "#8a7a9a", emissiveIntensity: 0.5 }), 0, -1.0, 0, false, false));
  return g;
}
export function lowTable(x: number, z: number) {
  const wood = soft("#b9754a");
  const g = group(mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 32), wood, 0, 0.55, 0));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.6;
    g.add(mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.55, 8), wood, Math.cos(a) * 0.5, 0.27, Math.sin(a) * 0.5));
  }
  g.position.set(x, 0, z);
  return g;
}
export function riceBowl() {
  const bowl = mesh(new THREE.SphereGeometry(0.24, 24, 12, 0, TAU, Math.PI / 2, Math.PI / 2), soft("#4d6bfe", { side: THREE.DoubleSide }), 0, 0.24, 0);
  const rice = mesh(new THREE.SphereGeometry(0.23, 24, 12, 0, TAU, 0, Math.PI / 2), soft("#fffdf4"), 0, 0.23, 0);
  rice.scale.y = 0.75;
  return group(bowl, rice);
}
export function dango() {
  const g = group(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.7, 6), soft("#c99a5a")));
  ["#ffb3c8", "#fff6e8", "#a8d86a"].forEach((c, i) => g.add(mesh(new THREE.SphereGeometry(0.11, 16, 12), soft(c), 0, 0.3 - i * 0.2, 0)));
  return g;
}

/* ================= 神輿 ================= */
export function mikoshi() {
  const gold = soft("#f4c04a", { rough: 0.35, emissive: "#4a2c00" });
  const red = soft("#c8362e");
  const black = soft("#2b2036");
  const g = new THREE.Group();
  for (const x of [-0.8, 0.8]) g.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 4.6, 10).rotateX(Math.PI / 2), black, x, 0, 0));
  g.add(mesh(rbox(1.8, 0.28, 1.8, 0.08), red, 0, 0.2, 0));
  g.add(mesh(rbox(2.0, 0.1, 2.0, 0.04), gold, 0, 0.38, 0));
  for (const [x, z] of [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]]) {
    g.add(mesh(new THREE.SphereGeometry(0.11, 12, 10), gold, x, 0.55, z));
    g.add(mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 20), gold, x, 0.14, z * 1.08));
  }
  for (let i = 0; i < 9; i++) {
    const x = -0.9 + i * 0.225;
    g.add(mesh(new THREE.CapsuleGeometry(0.045, 0.26, 4, 8), i % 2 ? soft("#fff") : red, x, -0.08, 0.93));
    g.add(mesh(new THREE.SphereGeometry(0.06, 8, 6), gold, x, 0.08, 0.93));
  }
  return g;
}

/* ================= 八咫镜 ================= */
export class Mirror {
  root = new THREE.Group();
  face: THREE.Mesh;
  u = { uTime: { value: 0 }, uWarm: { value: 0 } };
  constructor() {
    const gold = soft("#f2bf4e", { rough: 0.3, emissive: "#5a3800", emissiveIntensity: 0.7 });
    const s = new THREE.Shape();
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * TAU;
      const r = 2.05 + 0.32 * Math.pow(Math.abs(Math.cos(a * 4)), 0.5);
      if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    const hole = new THREE.Path();
    hole.absarc(0, 0, 1.72, 0, TAU, true);
    s.holes.push(hole);
    const fr = new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 4 });
    this.root.add(mesh(fr, gold, 0, 0, -0.12));
    this.root.add(mesh(new THREE.TorusGeometry(1.74, 0.11, 16, 96), gold, 0, 0, 0.08));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      this.root.add(mesh(new THREE.SphereGeometry(0.13, 16, 12), soft("#ff6a5a", { emissive: "#6a1000", rough: 0.2 }), Math.cos(a) * 2.02, Math.sin(a) * 2.02, 0.16));
    }
    const fm = new THREE.ShaderMaterial({
      uniforms: this.u,
      vertexShader: `varying vec2 vU; void main(){ vU=uv*2.0-1.0; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `varying vec2 vU; uniform float uTime,uWarm;
        void main(){ float r=length(vU);
          vec3 cold = mix(vec3(0.10,0.12,0.24), vec3(0.32,0.42,0.66), smoothstep(-1.0,1.0,vU.y));
          vec3 warm = mix(vec3(0.86,0.36,0.16), vec3(0.98,0.74,0.42), smoothstep(1.0,0.0,r));
          vec3 c = mix(cold, warm, uWarm);
          float a = atan(vU.y,vU.x);
          c += uWarm*vec3(1.0,0.8,0.4)*smoothstep(0.3,1.0,sin(a*12.0+uTime*1.3))*r*0.5;
          float sweep = smoothstep(0.12,0.0,abs(vU.x+vU.y-fract(uTime*0.28)*6.0+3.0));
          c += sweep*0.45;
          c += smoothstep(0.85,1.0,r)*0.25;
          gl_FragColor=vec4(c,1.0); }`,
    });
    this.face = new THREE.Mesh(new THREE.CircleGeometry(1.72, 64), fm);
    this.face.position.z = -0.02;
    this.root.add(this.face);
  }
}

/* ================= 直抵天际的巨花 ================= */
function petalGeo(len: number, wid: number, c0: string, c1: string) {
  const g = new THREE.PlaneGeometry(1, 1, 14, 18);
  const p = g.attributes.position as THREE.BufferAttribute;
  const col = new Float32Array(p.count * 3);
  const a = C(c0);
  const b = C(c1);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2;
    const v = p.getY(i) + 0.5;
    const w = Math.pow(Math.sin(Math.min(1, v * 0.93 + 0.05) * Math.PI), 0.62) * wid * 0.5;
    const notch = v > 0.9 ? Math.max(0, 1 - Math.abs(u) * 3) * (v - 0.9) * len * 0.8 : 0;
    p.setXYZ(i, v * len - notch, v * v * len * 0.09 + u * u * w * 0.24, u * w);
    c.copy(a).lerp(b, Math.pow(v, 1.3));
    if (Math.abs(u) < 0.08) c.lerp(b, 0.35);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}
export class GiantFlower {
  root = new THREE.Group();
  head = new THREE.Group();
  private stem: THREE.Mesh;
  private leaves: { m: THREE.Object3D; u: number }[] = [];
  private petals: { pivot: THREE.Group; layer: number; i: number; n: number }[] = [];
  curve: THREE.CatmullRomCurve3;
  height = 34;
  constructor(base = 13.4) {
    this.curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, base, -3.2),
      new THREE.Vector3(1.6, base + 8, -4.4),
      new THREE.Vector3(-1.4, base + 18, -3.6),
      new THREE.Vector3(0.6, base + 27, -2.5),
      new THREE.Vector3(0, base + this.height, -2),
    ]);
    this.stem = mesh(new THREE.TubeGeometry(this.curve, 200, 0.55, 16), soft("#5fae54"), 0, 0, 0, false, false);
    this.root.add(this.stem);
    const leafG = new THREE.SphereGeometry(1, 24, 14).scale(1.8, 0.16, 0.95).translate(1.7, 0, 0);
    const lp = leafG.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < lp.count; i++) lp.setY(i, lp.getY(i) + Math.pow(lp.getX(i) / 3.5, 2) * 0.9);
    leafG.computeVertexNormals();
    const leafM = soft("#76c45c");
    for (let i = 0; i < 9; i++) {
      const u = 0.08 + i * 0.095;
      const l = mesh(leafG, leafM, 0, 0, 0, false, false);
      l.position.copy(this.curve.getPoint(u));
      l.rotation.y = i * 2.4;
      l.rotation.z = 0.15;
      this.leaves.push({ m: l, u });
      this.root.add(l);
    }
    const mats = soft("#ffffff", { vc: true, side: THREE.DoubleSide, emissive: "#8a3a44", emissiveIntensity: 0.55 });
    const layers = [
      { n: 11, len: 10.5, wid: 5.4, c0: "#ff5f8a", c1: "#ffc2d6", y: 0 },
      { n: 9, len: 8.2, wid: 4.4, c0: "#ff8a5c", c1: "#ffe0a8", y: 0.35 },
      { n: 8, len: 5.6, wid: 3.0, c0: "#ffb03a", c1: "#fff2b8", y: 0.6 },
    ];
    layers.forEach((L, li) => {
      const g = petalGeo(L.len, L.wid, L.c0, L.c1);
      for (let i = 0; i < L.n; i++) {
        const yaw = new THREE.Group();
        yaw.rotation.y = (i / L.n) * TAU + li * 0.3;
        const pivot = new THREE.Group();
        pivot.position.set(1.0, L.y, 0);
        pivot.add(mesh(g, mats, 0, 0, 0, false, false));
        yaw.add(pivot);
        this.head.add(yaw);
        this.petals.push({ pivot, layer: li, i, n: L.n });
      }
    });
    const disc = mesh(new THREE.SphereGeometry(3.4, 48, 24, 0, TAU, 0, Math.PI / 2), soft("#ffcf4a", { emissive: "#5a3600" }), 0, 0.2, 0);
    disc.scale.y = 0.42;
    this.head.add(disc);
    const seeds: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 160; i++) {
      const rr = Math.sqrt(i / 160) * 3.1;
      const a = i * 2.39996;
      const y = 0.2 + Math.sqrt(Math.max(0, 1 - (rr / 3.4) ** 2)) * 1.42;
      seeds.push(new THREE.SphereGeometry(0.12, 8, 6).translate(Math.cos(a) * rr, y, Math.sin(a) * rr));
    }
    this.head.add(mesh(merge(seeds), soft("#ff9a2a", { emissive: "#5a2a00" })));
    const h = halo("#ffd0a0", 22, 0.22);
    h.position.y = 1;
    this.head.add(h);
    this.head.position.copy(this.curve.getPoint(1));
    this.root.add(this.head);
  }
  /** grow: 茎生长 0..1, open: 花瓣展开 0..1 */
  update(grow: number, open: number, t: number) {
    const idx = this.stem.geometry.index!;
    this.stem.geometry.setDrawRange(0, Math.floor((idx.count * clamp(grow)) / 96) * 96);
    for (const l of this.leaves) l.m.scale.setScalar(Math.max(0.001, backOut(clamp((grow - l.u) * 8))));
    const tip = this.curve.getPointAt(clamp(grow));
    this.head.position.copy(tip);
    const hs = (0.16 + 0.84 * smooth(clamp((grow - 0.75) * 4))) * 0.72;
    this.head.scale.setScalar(hs);
    for (const p of this.petals) {
      const o = backOut(clamp(open * 1.8 - p.layer * 0.22 - (p.i / p.n) * 0.35), 1.2);
      const openAng = [-0.24, -0.06, 0.14][p.layer];
      p.pivot.rotation.z = 1.5 + (openAng - 1.5) * o + Math.sin(t * 1.8 + p.i) * 0.025 * o;
    }
    this.head.rotation.y = t * 0.05;
  }
}

/* ================= 笨鱼（天空神鲸） ================= */
export class SkyWhale {
  mesh: THREE.Mesh;
  private cv = document.createElement("canvas");
  private tex: THREE.CanvasTexture;
  private lastKey = "";
  constructor() {
    this.cv.width = 640;
    this.cv.height = 440;
    this.tex = new THREE.CanvasTexture(this.cv);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.4), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, fog: true }));
    this.mesh.frustumCulled = false;
  }
  draw(t: number, o: Partial<WhaleOpts> = {}) {
    const tail = o.tail ?? t * 5;
    const blink = o.blink ?? (t % 3.1 < 0.12 ? 1 : 0);
    const key = `${Math.round(tail * 8)}|${blink}|${o.mood}|${o.bowl}`;
    if (key === this.lastKey) return;
    this.lastKey = key;
    const g = this.cv.getContext("2d")!;
    g.clearRect(0, 0, 640, 440);
    drawWhale(g, { x: 300, y: 260, s: 2.15, mood: o.mood ?? "smile", bowl: o.bowl ?? 0, ...o, tail, blink });
    this.tex.needsUpdate = true;
  }
}

/* ================= 道具集 ================= */
export function steppingStone() {
  const s = mesh(new THREE.CylinderGeometry(0.62, 0.5, 0.3, 24), soft("#c3b4e2"), 0, -0.15, 0);
  const u = mesh(puff(2, 5, 0.35, 0.2, 0.25, 0.32, 2), soft("#ffffff", { emissive: "#8a8aa8", emissiveIntensity: 0.4 }), 0, -0.5, 0, false, false);
  return group(s, u);
}
export function omikuji() {
  const t = canvasTex(160, 520, (g) => {
    g.fillStyle = "#fbf3df";
    g.fillRect(0, 0, 160, 520);
    g.strokeStyle = "#c8362e";
    g.lineWidth = 6;
    g.strokeRect(12, 12, 136, 496);
    g.fillStyle = "#c8362e";
    g.font = `30px ${FONT_BRUSH}`;
    g.textAlign = "center";
    g.fillText("御神籤", 80, 60);
    g.fillStyle = "#24161c";
    g.font = `100px ${FONT_BRUSH}`;
    g.fillText("偶", 80, 210);
    g.fillText("然", 80, 330);
    g.font = `26px ${FONT_BRUSH}`;
    g.fillText("意味　なし", 80, 440);
  });
  const geo = new THREE.PlaneGeometry(0.9, 2.9, 2, 24);
  const p = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getY(i) * 2.2) * 0.16);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, transparent: true }));
}
export function ribbonKnot(color: string) {
  const curve = (tight: number) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 120; i++) {
      const u = i / 120;
      const x = (u - 0.5) * 9;
      const k = Math.exp(-((u - 0.5) ** 2) * 60) * tight;
      pts.push(new THREE.Vector3(x + Math.sin(u * 40) * k * 0.7, Math.cos(u * 31) * k * 0.8 + Math.sin(u * 7) * 0.25 * (1 - tight), Math.sin(u * 23) * k * 0.5));
    }
    return new THREE.CatmullRomCurve3(pts);
  };
  const m = soft(color, { emissive: color, emissiveIntensity: 0.25 });
  const obj = new THREE.Mesh(new THREE.TubeGeometry(curve(1), 240, 0.07, 8), m);
  let last = -1;
  return {
    mesh: obj,
    set(tight: number) {
      const q = Math.round(tight * 40) / 40;
      if (q === last) return;
      last = q;
      obj.geometry.dispose();
      obj.geometry = new THREE.TubeGeometry(curve(q), 240, 0.07, 8);
    },
  };
}
