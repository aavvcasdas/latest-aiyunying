import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { C, canvasTex, glow, group, halo, lumpy, smoothed, merge, mesh, paint, puff, rbox, soft, textTex, textPlane, FONT_BRUSH } from "./gfx";
import { clamp, mix, rng, smooth, TAU } from "./math";

/* ---------------- 天空 ---------------- */
export class Sky {
  mesh: THREE.Mesh;
  u = {
    uTop: { value: C("#0a0f30") },
    uMid: { value: C("#26306e") },
    uBot: { value: C("#6b4f8f") },
    uSunDir: { value: new THREE.Vector3(0.4, 0.2, -1).normalize() },
    uSunCol: { value: C("#ffd28a") },
    uSunSize: { value: 0 },
    uStars: { value: 1 },
    uAurora: { value: 0 },
    uTime: { value: 0 },
    uRays: { value: 0 },
  };
  constructor() {
    const m = new THREE.ShaderMaterial({
      uniforms: this.u,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position = p.xyww; }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop,uMid,uBot,uSunDir,uSunCol; uniform float uSunSize,uStars,uAurora,uTime,uRays;
        varying vec3 vD;
        float h3(vec3 p){p=fract(p*0.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
        float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
          float a=h3(vec3(i,1.)),b=h3(vec3(i+vec2(1,0),1.)),c=h3(vec3(i+vec2(0,1),1.)),d=h3(vec3(i+vec2(1,1),1.));
          return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
        void main(){
          vec3 d = normalize(vD);
          float y = d.y;
          vec3 col = y>0.0 ? mix(uMid,uTop,smoothstep(0.02,0.55,y)) : mix(uMid,uBot,smoothstep(0.0,-0.35,y));
          col = mix(col, uBot, exp(-abs(y+0.08)*7.0)*0.55);
          // 柔和云带
          float nz = n2(vec2(atan(d.x,d.z)*4.0+uTime*0.02, y*16.0))*0.6 + n2(vec2(atan(d.x,d.z)*11.0, y*40.0))*0.4;
          col += uMid*0.14*smoothstep(0.55,0.9,nz)*(1.0-smoothstep(0.0,0.5,abs(y-0.1)));
          if(uStars>0.0){
            vec3 g = d*170.0; vec3 c = floor(g); float r = h3(c);
            if(r>0.985){ vec3 o = vec3(h3(c+1.),h3(c+2.),h3(c+3.))*0.6+0.2; float dd = length(fract(g)-o);
              float tw = 0.6+0.4*sin(uTime*(2.0+r*9.0)+r*80.0);
              col += vec3(1.0,0.95,0.85)*smoothstep(0.22,0.0,dd)*tw*uStars*(0.8+(r-0.985)*120.0); }
            vec3 g2 = d*420.0; vec3 c2=floor(g2); float r2=h3(c2);
            if(r2>0.992) col += vec3(0.7,0.8,1.0)*smoothstep(0.35,0.0,length(fract(g2)-0.5))*uStars*0.5;
          }
          if(uAurora>0.0){
            float a = atan(d.x,-d.z);
            float band = sin(a*3.0+uTime*0.35+sin(a*7.0-uTime*0.2))*0.08+0.28;
            float au = exp(-pow((y-band)*11.0,2.0)) * (0.5+0.5*n2(vec2(a*30.0, uTime*0.6)));
            col += mix(vec3(0.2,0.9,0.7), vec3(0.8,0.35,0.9), smoothstep(0.2,0.4,y))*au*uAurora*0.7;
          }
          float sd = max(dot(d,normalize(uSunDir)),0.0);
          if(uSunSize>0.0){
            float disc = smoothstep(cos(uSunSize*0.06), cos(uSunSize*0.052), sd);
            col = mix(col, uSunCol*1.15, disc);
            col += uSunCol * (pow(sd, 120.0/uSunSize)*0.32 + pow(sd,10.0)*0.12);
          }
          if(uRays>0.0){
            vec3 s = normalize(uSunDir);
            vec3 rx = normalize(cross(vec3(0,1,0),s)); vec3 ry = cross(s,rx);
            float ang = atan(dot(d,ry), dot(d,rx));
            float ray = smoothstep(0.35,1.0, sin(ang*14.0+uTime*0.5)*0.5+0.5) + 0.6*smoothstep(0.5,1.0,sin(ang*23.0-uTime*0.8)*0.5+0.5);
            col += uSunCol*ray*pow(sd,3.5)*uRays*0.24;
          }
          gl_FragColor = vec4(col,1.0);
        }`,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 32), m);
    this.mesh.renderOrder = -10;
    this.mesh.frustumCulled = false;
  }
  set(top: string, mid: string, bot: string) {
    this.u.uTop.value.set(top);
    this.u.uMid.value.set(mid);
    this.u.uBot.value.set(bot);
  }
}

/* ---------------- 云 ---------------- */
export function cloudMat(color = "#ffffff", emissive = "#3a3a5a") {
  return soft(color, { emissive, emissiveIntensity: 0.6, rough: 1 });
}
export function makeCloud(seed: number, mat: THREE.Material, scale = 1) {
  let g = puff(seed, 7, 2.4, 0.7, 0.5, 1.05, 4);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) if (p.getY(i) < -0.35) p.setY(i, -0.35 + (p.getY(i) + 0.35) * 0.2);
  g = smoothed(g);
  const m = mesh(g, mat, 0, 0, 0, false, false);
  m.scale.setScalar(scale);
  return m;
}

/* ---------------- 小道具 ---------------- */
export function toriiGeo() {
  const red: THREE.BufferGeometry[] = [];
  const pillar = (x: number) => {
    const g = new THREE.CylinderGeometry(0.13, 0.16, 3, 14).translate(x, 1.5, 0);
    red.push(paint(g, "#e2482f"));
    red.push(paint(new THREE.CylinderGeometry(0.22, 0.24, 0.28, 14).translate(x, 0.14, 0), "#2c2230"));
  };
  pillar(-1.15);
  pillar(1.15);
  const top = rbox(3.6, 0.24, 0.42, 0.1).translate(0, 3.12, 0);
  const p = top.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + Math.pow(p.getX(i) / 1.8, 4) * 0.28);
  top.computeVertexNormals();
  red.push(paint(top, "#2c2230"));
  const top2 = rbox(3.3, 0.2, 0.32, 0.08).translate(0, 2.9, 0);
  red.push(paint(top2, "#e2482f"));
  red.push(paint(rbox(2.7, 0.17, 0.22, 0.06).translate(0, 2.4, 0), "#e2482f"));
  red.push(paint(rbox(0.36, 0.42, 0.14, 0.05).translate(0, 2.65, 0.08), "#f2c14e"));
  return merge(red);
}

export function chochinTex(label: string, body = "#ff6a3d") {
  return canvasTex(256, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, body);
    gr.addColorStop(0.5, "#ffd39a");
    gr.addColorStop(1, body);
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = "rgba(120,30,10,0.28)";
    for (let y = 8; y < 256; y += 18) g.fillRect(0, y, 256, 3);
    g.font = `100px ${FONT_BRUSH}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = "#4a0f10";
    g.fillText(label, 64, 132);
    g.fillText(label, 192, 132);
  });
}
export function lanternGeo() {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 12; i++) {
    const v = i / 12;
    const r = 0.18 + Math.sin(v * Math.PI) * 0.2;
    pts.push(new THREE.Vector2(r, (v - 0.5) * 0.62));
  }
  return new THREE.LatheGeometry(pts, 20);
}
export function lanternCaps() {
  return merge([
    paint(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 16).translate(0, 0.34, 0), "#241a28"),
    paint(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 16).translate(0, -0.34, 0), "#241a28"),
  ]);
}

export function treeGeos() {
  const trunk = new THREE.CylinderGeometry(0.1, 0.18, 1, 8).translate(0, 0.5, 0);
  const round = puff(3, 6, 0.55, 0.6, 0.45, 0.62, 2).translate(0, 1.45, 0);
  const pine = merge([
    new THREE.ConeGeometry(0.85, 1.1, 14).translate(0, 1.1, 0),
    new THREE.ConeGeometry(0.68, 0.95, 14).translate(0, 1.65, 0),
    new THREE.ConeGeometry(0.48, 0.8, 14).translate(0, 2.15, 0),
  ]);
  return { trunk, round, pine };
}

export function flowerGeo() {
  const gs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    const p = new THREE.SphereGeometry(0.08, 6, 4).scale(1, 0.35, 0.7).translate(0.09, 0, 0).rotateY(a);
    gs.push(paint(p, "#ffffff"));
  }
  gs.push(paint(new THREE.SphereGeometry(0.055, 6, 4).translate(0, 0.03, 0), "#ffcc33"));
  gs.push(paint(new THREE.CylinderGeometry(0.012, 0.012, 0.18, 5).translate(0, -0.09, 0), "#4f9a4a"));
  return merge(gs).translate(0, 0.18, 0);
}

export function houseGeo(wall: string, roof: string) {
  const body = paint(rbox(1.3, 0.95, 1.1, 0.14).translate(0, 0.48, 0), wall);
  const r = new THREE.ConeGeometry(1.15, 0.75, 4).rotateY(Math.PI / 4).translate(0, 1.32, 0);
  const win = paint(rbox(0.28, 0.3, 0.06, 0.03).translate(-0.3, 0.55, 0.56), "#ffe59a");
  const win2 = paint(rbox(0.28, 0.3, 0.06, 0.03).translate(0.3, 0.55, 0.56), "#ffe59a");
  return merge([body, paint(r, roof), win, win2]);
}

/* ---------------- 小星球 ---------------- */
export const R = 14;
const wob = (th: number) => 0.09 * Math.sin(3 * th) + 0.045 * Math.sin(7 * th + 1.3);

function hills(d: THREE.Vector3) {
  return (
    Math.sin(d.x * 5.1 + 1.2) * Math.sin(d.y * 4.3) * 0.45 +
    Math.sin(d.z * 7.7 + d.x * 3.1) * 0.3 +
    Math.sin(d.y * 11.0 + d.z * 9.0) * 0.12
  );
}
function pathDist(d: THREE.Vector3) {
  const th = Math.atan2(d.x, d.y);
  const w = wob(th);
  const zn = w / Math.sqrt(1 + w * w);
  return Math.abs(d.z - zn);
}
export function planetRadius(d: THREE.Vector3) {
  const pm = smooth(clamp((pathDist(d) - 0.1) / 0.22));
  return R + hills(d) * pm * 0.95;
}

export class Planet {
  root = new THREE.Group();
  lanterns: THREE.InstancedMesh;
  lanternPos: { th: number; i: number }[] = [];
  flowers: THREE.InstancedMesh;
  flowerData: { p: THREE.Vector3; q: THREE.Quaternion; s: number; th: number; c: THREE.Color }[] = [];
  groundMat: THREE.MeshStandardMaterial;
  rot = 0;

  constructor() {
    let g: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, 52);
    g.deleteAttribute("uv");
    g.deleteAttribute("normal");
    g = mergeVertices(g);
    const p = g.attributes.position as THREE.BufferAttribute;
    const col = new Float32Array(p.count * 3);
    const v = new THREE.Vector3();
    const grass = C("#79b95a");
    const grass2 = C("#a8d26a");
    const grass3 = C("#4f9a62");
    const mud = C("#a5764d");
    const mud2 = C("#8a5c3c");
    const sand = C("#e3c38a");
    const c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).normalize();
      const r = planetRadius(v);
      const pd = pathDist(v);
      const n = Math.sin(v.x * 13 + v.z * 7) * Math.sin(v.y * 11 - v.x * 5) + Math.sin(v.z * 23 + v.y * 17) * 0.5;
      c.copy(grass);
      if (n > 0.35) c.lerp(grass2, clamp((n - 0.35) * 3));
      if (n < -0.35) c.lerp(grass3, clamp((-n - 0.35) * 3));
      if (pd < 0.09) {
        c.copy(sand).lerp(mud, smooth(clamp((0.09 - pd) / 0.035)));
        if (Math.sin(v.x * 61) * Math.sin(v.y * 53) > 0.6 && pd < 0.05) c.lerp(mud2, 0.8);
      }
      p.setXYZ(i, v.x * r, v.y * r, v.z * r);
      col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    this.groundMat = soft("#ffffff", { vc: true, rough: 0.95 });
    this.root.add(mesh(g, this.groundMat, 0, 0, 0, false, true));

    const rand = rng(99);
    const q = new THREE.Quaternion();
    const q2 = new THREE.Quaternion();
    const Y = new THREE.Vector3(0, 1, 0);
    const M = new THREE.Matrix4();
    const S = new THREE.Vector3();

    const place = (d: THREE.Vector3, s: number, spin: number, sink = 0) => {
      q.setFromUnitVectors(Y, d);
      q2.setFromAxisAngle(Y, spin);
      q.multiply(q2);
      const rr = planetRadius(d) - sink;
      M.compose(d.clone().multiplyScalar(rr), q, S.setScalar(s));
      return M;
    };
    const randDir = (minPath: number) => {
      const d = new THREE.Vector3();
      for (let k = 0; k < 60; k++) {
        d.set(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1);
        if (d.lengthSq() > 1 || d.lengthSq() < 0.05) continue;
        d.normalize();
        if (pathDist(d) > minPath) return d.clone();
      }
      return d.normalize().clone();
    };

    const { trunk, round, pine } = treeGeos();
    const trunkM = soft("#8a5a44");
    const nT = 190;
    const trunks = new THREE.InstancedMesh(trunk, trunkM, nT);
    const kinds = [
      { g: round, m: soft("#ffa8c5", { emissive: "#401020", emissiveIntensity: 0.4 }), n: 60 },
      { g: pine, m: soft("#3f8f66"), n: 60 },
      { g: round, m: soft("#f7c648"), n: 30 },
      { g: round, m: soft("#63b36b"), n: 40 },
    ];
    let ti = 0;
    for (const k of kinds) {
      const im = new THREE.InstancedMesh(k.g, k.m, k.n);
      for (let i = 0; i < k.n; i++) {
        const d = randDir(0.24);
        const s = 0.55 + rand() * 0.55;
        place(d, s, rand() * TAU, 0.08);
        im.setMatrixAt(i, M);
        trunks.setMatrixAt(ti++, M);
      }
      im.castShadow = true;
      im.receiveShadow = true;
      this.root.add(im);
    }
    trunks.castShadow = true;
    this.root.add(trunks);

    // 小屋
    const houses = [
      ["#f6e3c4", "#d8584a"],
      ["#e8f0ff", "#4f6fc4"],
      ["#fbe8d0", "#6a9f5a"],
    ];
    const hm = soft("#ffffff", { vc: true });
    for (let i = 0; i < 12; i++) {
      const h = houses[i % 3];
      const me = mesh(houseGeo(h[0], h[1]), hm);
      const d = randDir(0.34);
      place(d, 0.8 + rand() * 0.35, rand() * TAU, 0.06);
      M.decompose(me.position, me.quaternion, me.scale);
      this.root.add(me);
    }
    // 岩石
    const rockG = lumpy(new THREE.IcosahedronGeometry(0.4, 3), 0.12, 3, 4);
    const rocks = new THREE.InstancedMesh(rockG, soft("#9b98a8"), 60);
    for (let i = 0; i < 60; i++) {
      place(randDir(0.13), 0.4 + rand() * 0.9, rand() * TAU, 0.05);
      rocks.setMatrixAt(i, M);
    }
    rocks.castShadow = true;
    this.root.add(rocks);

    // 花
    const fg = flowerGeo();
    const fm = soft("#ffffff", { vc: true });
    const NF = 1100;
    this.flowers = new THREE.InstancedMesh(fg, fm, NF);
    const palette = ["#ffffff", "#ff8fb1", "#ffd257", "#b69cff", "#ff7a59", "#8fd3ff"];
    for (let i = 0; i < NF; i++) {
      const th = rand() * TAU;
      const side = rand() < 0.5 ? -1 : 1;
      const off = side * (0.085 + rand() * rand() * 0.45);
      const w = wob(th);
      const d = new THREE.Vector3(Math.sin(th), Math.cos(th), w + off).normalize();
      const pos = d.clone().multiplyScalar(planetRadius(d));
      const fq = new THREE.Quaternion().setFromUnitVectors(Y, d).multiply(new THREE.Quaternion().setFromAxisAngle(Y, rand() * TAU));
      const fc = C(palette[Math.floor(rand() * palette.length)]);
      this.flowerData.push({ p: pos, q: fq, s: 0.6 + rand() * 0.8, th, c: fc });
      M.compose(pos, fq, S.setScalar(this.flowerData[i].s));
      this.flowers.setMatrixAt(i, M);
      this.flowers.setColorAt(i, fc);
    }
    this.flowers.frustumCulled = false;
    this.root.add(this.flowers);

    // 鸟居
    const tg = toriiGeo();
    const tm = soft("#ffffff", { vc: true });
    for (const th of [0.62, 2.2, 3.7, 5.3]) {
      const { p: tp, n } = this.local(th, 0);
      const t = mesh(tg, tm);
      t.position.copy(tp).addScaledVector(n, -0.05);
      const fwd = new THREE.Vector3(Math.cos(th), -Math.sin(th), 0);
      const side = new THREE.Vector3().crossVectors(fwd, n).normalize();
      const mat = new THREE.Matrix4().makeBasis(side, n, fwd);
      t.quaternion.setFromRotationMatrix(mat);
      t.scale.setScalar(1.15);
      this.root.add(t);
    }

    // 灯笼
    const NL = 72;
    const lm = new THREE.MeshBasicMaterial({ map: chochinTex("祭"), fog: true });
    this.lanterns = new THREE.InstancedMesh(lanternGeo(), lm, NL);
    const posts = new THREE.InstancedMesh(
      merge([
        paint(new THREE.CylinderGeometry(0.05, 0.06, 1.7, 8).translate(0, 0.85, 0), "#3a2b34"),
        paint(rbox(0.5, 0.07, 0.07, 0.02).translate(0.2, 1.68, 0), "#3a2b34"),
        lanternCaps().translate(0.4, 1.28, 0),
      ]),
      soft("#ffffff", { vc: true }),
      NL,
    );
    for (let i = 0; i < NL; i++) {
      const th = (i / NL) * TAU + 0.04;
      const side = -1;
      const d = new THREE.Vector3(Math.sin(th), Math.cos(th), wob(th) - (i % 2 ? 0.13 : 0.19)).normalize();
      const rr = planetRadius(d);
      const fwd = new THREE.Vector3(0, 0, -side);
      fwd.addScaledVector(d, -fwd.dot(d)).normalize();
      const fz = new THREE.Vector3().crossVectors(fwd, d).normalize();
      const bm = new THREE.Matrix4().makeBasis(fwd, d, fz);
      q.setFromRotationMatrix(bm);
      M.compose(d.clone().multiplyScalar(rr), q, S.setScalar(1));
      posts.setMatrixAt(i, M);
      const lp = new THREE.Vector3(0.4, 1.28, 0).applyMatrix4(M);
      M.compose(lp, q, S.setScalar(1));
      this.lanterns.setMatrixAt(i, M);
      this.lanterns.setColorAt(i, C("#444444"));
      this.lanternPos.push({ th, i });
    }
    posts.castShadow = true;
    this.lanterns.frustumCulled = false;
    this.root.add(posts, this.lanterns);
  }

  /** 星球局部坐标 */
  local(th: number, off = 0) {
    const n = new THREE.Vector3(Math.sin(th), Math.cos(th), wob(th) + off).normalize();
    return { p: n.clone().multiplyScalar(planetRadius(n)), n };
  }
  /** 世界坐标（含自转） */
  at(th: number, off = 0, lift = 0) {
    const r = this.local(th, off);
    const Z = new THREE.Vector3(0, 0, 1);
    r.p.addScaledVector(r.n, lift).applyAxisAngle(Z, this.rot);
    r.n.applyAxisAngle(Z, this.rot);
    return r;
  }
  spin(rot: number) {
    this.rot = rot;
    this.root.rotation.z = rot;
  }
  /** 灯笼亮度：level(th) 返回 0..1+ */
  light(level: (th: number, i: number) => number) {
    const c = new THREE.Color();
    for (const { th, i } of this.lanternPos) {
      const v = level(th, i);
      c.setRGB(mix(0.16, 1.7, v), mix(0.11, 1.15, v), mix(0.12, 0.75, v));
      this.lanterns.setColorAt(i, c);
    }
    this.lanterns.instanceColor!.needsUpdate = true;
  }
  /** 花朵绽放：grow(th) 0..1 */
  bloom(grow: ((th: number) => number) | null) {
    const M = new THREE.Matrix4();
    const S = new THREE.Vector3();
    this.flowerData.forEach((f, i) => {
      const k = grow ? grow(f.th) : 1;
      M.compose(f.p, f.q, S.setScalar(Math.max(0.0001, f.s * k)));
      this.flowers.setMatrixAt(i, M);
    });
    this.flowers.instanceMatrix.needsUpdate = true;
  }
}

/* ---------------- 月亮与太阳 ---------------- */
export function crescentMoon() {
  const s = new THREE.Shape();
  s.absarc(0, 0, 2, Math.PI * 0.62, Math.PI * 2.02, false);
  s.absarc(0.75, 0.55, 1.62, Math.PI * 1.9, Math.PI * 0.73, true);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.35, bevelEnabled: true, bevelSize: 0.2, bevelThickness: 0.22, bevelSegments: 5, curveSegments: 48 });
  g.translate(0, 0, -0.17);
  const m = soft("#ffe39a", { emissive: "#c9902a", emissiveIntensity: 0.75, rough: 0.6 });
  const moon = mesh(g, m, 0, 0, 0, false, false);
  const h = halo("#ffd27a", 8, 0.35);
  h.position.z = -0.6;
  return group(h, moon);
}

export function sunBall() {
  const core = mesh(new THREE.SphereGeometry(1, 40, 28), glow("#ffc15a", 1.5), 0, 0, 0, false, false);
  const h = halo("#ffb04a", 5.5, 0.9);
  const rays = new THREE.Group();
  const rg = new THREE.CapsuleGeometry(0.09, 0.5, 4, 8).translate(0, 1.6, 0);
  const rm = glow("#ffd27a", 1.3);
  for (let i = 0; i < 12; i++) {
    const r = new THREE.Mesh(rg, rm);
    r.rotation.z = (i / 12) * TAU;
    rays.add(r);
  }
  const g = group(h, core, rays);
  g.userData = { core, halo: h, rays };
  return g;
}

/** 立体汉字招牌 */
export function bigKanji(ch: string, color: string, stroke = "#fff8ee") {
  const t = textTex(ch, { size: 360, w: 480, h: 480, color, stroke, sw: 34 });
  const p = textPlane(t, 3.2);
  (p.material as THREE.MeshBasicMaterial).color.setScalar(0.86);
  return p;
}
