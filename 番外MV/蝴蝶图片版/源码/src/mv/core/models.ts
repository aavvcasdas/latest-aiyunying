import * as THREE from "three";
import { Atmos, NOISE } from "./atmos";
import { Builder, C, TAU, V, clamp, hash, lerp, noise2, rng, ss } from "./util";

/* ---------- lighthouse, seen from outside. Lamp sits at y = 10.6 ---------- */
export function lighthouse(atm: Atmos, parent: THREE.Object3D) {
  const g = new THREE.Group();
  const b = new Builder();
  const cream = "#fbeedd";
  const teal = "#5fa7ad";
  const shell = (y0: number, y1: number, col: string) => {
    const r = (y: number) => 1.75 - 0.075 * y;
    const n = 6;
    const p: [number, number][] = [];
    for (let i = 0; i <= n; i++) p.push([r(lerp(y0, y1, i / n)), lerp(y0, y1, i / n)]);
    b.lathe(p, 0, 0, 0, col, { ao: 0.12, seg: 40 });
  };
  b.cyl(2.3, 2.6, 0.7, 0, 0.1, 0, "#cbb9ac", { seg: 32 });
  shell(0.3, 3.4, cream);
  shell(3.4, 5.4, teal);
  shell(5.4, 8.9, cream);
  b.box(0.95, 1.6, 0.3, 0, 1.15, 1.6, "#8a5a44", { r: 0.12 }).box(1.2, 0.18, 0.5, 0, 2.05, 1.66, teal, { r: 0.08 });
  for (const [a, y] of [[0.5, 4.4], [-0.7, 6.2], [0.15, 7.4]] as const)
    b.box(0.5, 0.75, 0.2, Math.sin(a) * (1.72 - 0.075 * y), y, Math.cos(a) * (1.72 - 0.075 * y), "#e6d5c2", { ry: a, r: 0.1 });
  b.cyl(1.75, 1.25, 0.45, 0, 9.0, 0, "#efe0d0", { seg: 36 }).cyl(1.8, 1.8, 0.14, 0, 9.28, 0, teal, { seg: 36 });
  b.tor(1.68, 0.035, 0, 9.95, 0, "#f4ebe0", { rx: Math.PI / 2 }).tor(1.68, 0.025, 0, 9.65, 0, "#f4ebe0", { rx: Math.PI / 2 });
  for (let i = 0; i < 14; i++) b.cyl(0.028, 0.028, 0.7, Math.cos((i / 14) * TAU) * 1.68, 9.62, Math.sin((i / 14) * TAU) * 1.68, "#f4ebe0", { seg: 6 });
  b.cyl(1.05, 1.05, 0.35, 0, 9.5, 0, cream, { seg: 28 });
  for (let i = 0; i < 8; i++) b.box(0.07, 1.55, 0.09, Math.cos((i / 8) * TAU) * 1.0, 10.4, Math.sin((i / 8) * TAU) * 1.0, "#e9dccd", { ry: -(i / 8) * TAU, r: 0.02 });
  b.lathe([[0.001, 1.0], [0.18, 0.95], [0.62, 0.72], [1.02, 0.34], [1.24, 0.06], [1.2, 0], [0.001, 0]], 0, 11.15, 0, teal, { seg: 36 });
  b.ball(0.16, 0, 12.25, 0, "#f2c46a").cyl(0.03, 0.03, 0.8, 0, 12.6, 0, "#f2e2c8", { seg: 6 });
  g.add(b.mesh(atm.soft({ rim: 0.8 })));
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.45, 28, 1, true), new THREE.MeshBasicMaterial({ color: 0x223044, transparent: true, opacity: 0.85 }));
  lamp.position.y = 10.4;
  g.add(lamp);
  const win = new THREE.Mesh(
    new Builder()
      .box(0.36, 0.55, 0.1, Math.sin(-0.7) * 1.32, 6.2, Math.cos(-0.7) * 1.32, "#ffffff", { ry: -0.7, r: 0.06, ao: 0 })
      .box(0.36, 0.55, 0.1, Math.sin(0.15) * 1.23, 7.4, Math.cos(0.15) * 1.23, "#ffffff", { ry: 0.15, r: 0.06, ao: 0 })
      .geometry(),
    new THREE.MeshBasicMaterial({ color: 0x3a2f44 }),
  );
  g.add(win);
  parent.add(g);
  return {
    g,
    lamp: (on: number, col = "#ffdf9c") => (lamp.material as any).color.set("#26344e").lerp(new THREE.Color(col).multiplyScalar(9), clamp(on)),
    window: (k: number) => (win.material as any).color.set("#4a3a50").lerp(new THREE.Color("#ffb45e").multiplyScalar(3.4), clamp(k)),
  };
}

/** the moon, dimmed by uK so it can sit in a daytime sky */
export function moonMesh(atm: Atmos) {
  const u = { uK: { value: 1 } };
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(1, 40, 28),
    new THREE.ShaderMaterial({
      uniforms: { ...atm.u, ...u },
      transparent: true,
      vertexShader: `varying vec3 vN,vW,vP;void main(){vP=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying vec3 vN,vW,vP;uniform float uK;${NOISE}void main(){float f=max(dot(normalize(vN),normalize(cameraPosition-vW)),0.);vec2 q=vP.xy*2.4;float n=fbm(q+4.)*.6+fbm(q*2.7)*.4;vec3 c=mix(vec3(1.0,.93,.80),vec3(.74,.72,.90),smoothstep(.45,.68,n));c*=1.02+.42*pow(f,.7);gl_FragColor=vec4(c*uK*1.05,uK*smoothstep(.0,.12,f));}`,
    }),
  );
  return { m, u };
}

/* ---------- soft clouds ---------- */
export function cloudGeo(seed: number) {
  const r = rng(seed);
  const b = new Builder();
  const n = 9 + Math.floor(r() * 5);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1) - 0.5) * 5.4;
    const s = 0.55 + (1 - Math.pow(Math.abs(x) / 2.9, 1.6)) * (0.75 + r() * 0.75);
    b.add(new THREE.IcosahedronGeometry(s, 3), x + (r() - 0.5) * 0.5, s * 0.55 + r() * 0.25, (r() - 0.5) * 1.5, "#ffffff", { ao: 0, sy: 0.86 });
  }
  const g = b.geometry();
  const p = g.attributes.position as THREE.BufferAttribute;
  const m = g.attributes.normal as THREE.BufferAttribute;
  const a = V();
  const e = V();
  for (let i = 0; i < p.count; i++) {
    // lean every normal toward the whole cloud so the puffs melt together
    e.set(p.getX(i) / 7, (p.getY(i) - 0.5) / 2.1, p.getZ(i) / 2.2).normalize();
    a.fromBufferAttribute(m, i).lerp(e, 0.58).normalize();
    m.setXYZ(i, a.x, a.y, a.z);
  }
  return g;
}
export function clouds(atm: Atmos, parent: THREE.Object3D, place: { p: [number, number, number]; s: number; k?: number }[], drift = 0.4) {
  const u = { uA: { value: 1 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...atm.u, ...u },
    vertexShader: `varying vec3 vN,vW,vL;varying float vK;void main(){mat4 m=modelMatrix*instanceMatrix;vL=position;vec4 w=m*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 vN,vW,vL;uniform vec3 uCloudLit,uCloudDark,uSunDir,uSunCol,uHor,uMid,uFlash,uKeyC;
#define cameraP cameraPosition
uniform vec3 uFogCol,uFogSun;uniform float uFogD;void main(){vec3 n=normalize(vN);vec3 v=normalize(cameraPosition-vW);float w=smoothstep(-.8,.9,dot(n,normalize(uSunDir+vec3(0.,.35,0.))));
 float h=smoothstep(-.2,2.1,vL.y);vec3 c=mix(mix(uCloudDark,uMid,.35),uCloudLit,w*.65+h*.35);float f=pow(1.-max(dot(n,v),0.),2.);
 float back=pow(max(dot(-v,uSunDir),0.),4.);c+=uSunCol*f*(.03+.9*back)*.5;c+=uFlash*.25*(.5+.5*n.y);
 vec3 d=vW-cameraPosition;float L=length(d);c=mix(c,mix(uFogCol,uFogSun,pow(max(dot(d/L,uSunDir),0.),5.)),(1.-exp(-L*uFogD*.42))*.8);gl_FragColor=vec4(c,1.);}`,
  });
  const kinds = [0, 1, 2, 3].map((k) => cloudGeo(k * 17 + 3));
  const ms = kinds.map((geo, k) => {
    const list = place.filter((_, i) => i % 4 === k);
    const m = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
    m.count = list.length;
    m.frustumCulled = false;
    parent.add(m);
    return { m, list };
  });
  const o = new THREE.Object3D();
  return (t: number) => {
    for (const { m, list } of ms) {
      list.forEach((c, i) => {
        o.position.set(c.p[0] + t * drift * (c.k ?? 1), c.p[1] + Math.sin(t * 0.3 + i * 2) * 0.12 * c.s, c.p[2]);
        o.scale.set(c.s, c.s * 0.82, c.s * 0.9);
        o.rotation.y = hash(i + c.s) * 1.2 - 0.6;
        o.updateMatrix();
        m.setMatrixAt(i, o.matrix);
      });
      m.instanceMatrix.needsUpdate = true;
    }
  };
}

/* ---------- plants ---------- */
export function sunflowerGeo(detail = 1) {
  const b = new Builder();
  b.cyl(0.03, 0.045, 1.6, 0, 0.8, 0, "#5f9a3a", { seg: 6, ao: 0.45 });
  for (const [y, a] of ([[0.55, 0.5], [0.85, 2.9], [1.12, 4.6]] as const).slice(0, detail ? 3 : 2))
    b.ball(0.24, Math.cos(a) * 0.22, y, Math.sin(a) * 0.22, "#6fae42", { sx: 1, sy: 0.18, sz: 0.55, ry: -a, rz: 0.35, seg: detail ? 7 : 5 });
  const hx = 0, hy = 1.68, hz = 0.06, tilt = 0.28;
  b.ball(0.22, hx, hy, hz + 0.05, "#5a2f16", { sz: 0.42, sy: 1, rx: -tilt, seg: detail > 1 ? 16 : detail ? 9 : 7, ao: 0.1 });
  if (detail) b.tor(0.185, 0.045, hx, hy, hz + 0.09, "#8a4d1c", { rx: -tilt, seg: detail > 1 ? 24 : 11 });
  const n = detail > 1 ? 15 : detail ? 13 : 9;
  const sg = detail > 1 ? 9 : detail ? 5 : 4;
  for (let k = 0; k < (detail ? 2 : 1); k++)
    for (let i = 0; i < n; i++) {
      const a = ((i + k * 0.5) / n) * TAU;
      const d = 0.33 + k * 0.02;
      b.ball(0.17, hx + Math.cos(a) * d, hy + Math.sin(a) * d * Math.cos(tilt), hz + (k ? -0.02 : 0.03) + Math.sin(a) * d * Math.sin(tilt) * 1, k ? "#f39a12" : "#ffc62a", { sx: 1.05, sy: detail ? 0.4 : 0.62, sz: 0.16, rz: a, seg: sg, ao: 0 });
    }
  return b.geometry();
}
export function treeGeo(seed: number, tall = 0, det = 2) {
  const r = rng(seed);
  const b = new Builder();
  b.cyl(0.07, 0.12, 0.9, 0, 0.45, 0, "#8a5f48", { seg: 7 });
  const n = tall ? 4 : 5;
  for (let i = 0; i < n; i++) {
    const a = r() * TAU;
    const s = tall ? 0.62 - i * 0.12 : 0.42 + r() * 0.24;
    const y = tall ? 0.8 + i * 0.5 : 1.05 + r() * 0.55;
    const d = tall ? 0 : 0.34;
    b.add(new THREE.IcosahedronGeometry(s, det), Math.cos(a) * d, y, Math.sin(a) * d, "#ffffff", { ao: 0.35 });
  }
  return b.geometry();
}
export function grassGeo() {
  const b = new Builder();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    b.cyl(0.002, 0.03, 0.34 + hash(i) * 0.2, Math.cos(a) * 0.06, 0.18, Math.sin(a) * 0.06, "#ffffff", { seg: 4, rz: -Math.cos(a) * 0.35, rx: Math.sin(a) * 0.35, ao: 0.5 });
  }
  return b.geometry();
}
export function flowerGeo() {
  const b = new Builder();
  b.cyl(0.012, 0.016, 0.42, 0, 0.21, 0, "#6da04a", { seg: 5 });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    b.ball(0.05, Math.cos(a) * 0.055, 0.43, Math.sin(a) * 0.055, "#ffffff", { sy: 0.45, seg: 7, ao: 0 });
  }
  b.ball(0.03, 0, 0.445, 0, "#ffd45e", { seg: 7 });
  return b.geometry();
}

/* ---------- houses for the miniature town ---------- */
export function houseGeo(seed: number) {
  const r = rng(seed);
  const b = new Builder();
  const w = 1.1 + r() * 0.6;
  const h = 0.9 + r() * 0.7;
  const d = 1 + r() * 0.4;
  const roof = ["#d9694f", "#4f7fa6", "#c98a4a", "#6d9a86", "#b85f74"][Math.floor(r() * 5)];
  b.box(w, h, d, 0, h / 2, 0, ["#fff1dd", "#f7dccb", "#e8ecf0", "#fbe6b8"][Math.floor(r() * 4)], { r: 0.07 });
  const s = new THREE.Shape();
  s.moveTo(-w * 0.62, 0);
  s.lineTo(w * 0.62, 0);
  s.lineTo(0, 0.62);
  s.closePath();
  const ex = new THREE.ExtrudeGeometry(s, { depth: d * 1.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 });
  ex.translate(0, 0, -d * 0.56);
  b.add(ex, 0, h, 0, roof, { ao: 0.1 });
  b.box(0.2, 0.45, 0.2, w * 0.25, h + 0.42, -d * 0.2, "#c98f78", { r: 0.03 });
  b.box(0.3, 0.52, 0.08, -w * 0.2, 0.27, d / 2, "#8a5a44", { r: 0.03 });
  return { geo: b.geometry(), win: V(w * 0.22, h * 0.58, d / 2 + 0.03) };
}

/* ---------- the great whale, about 11 units long, nose toward +x ---------- */
export class BigWhale {
  g = new THREE.Group();
  u = { uSwim: { value: 1 }, uStar: { value: 0 }, uWT: { value: 0 } };
  constructor(atm: Atmos, parent: THREE.Object3D, public size = 1) {
    const R = (s: number) => {
      const k: [number, number][] = [[0, 0.02], [0.02, 0.62], [0.07, 1.16], [0.15, 1.62], [0.27, 1.88], [0.4, 1.84], [0.54, 1.5], [0.68, 1.02], [0.82, 0.56], [0.94, 0.27], [1, 0.12]];
      for (let i = 0; i < k.length - 1; i++) if (s <= k[i + 1][0]) return lerp(k[i][1], k[i + 1][1], ss(0, 1, (s - k[i][0]) / (k[i + 1][0] - k[i][0])) * 0.5 + ((s - k[i][0]) / (k[i + 1][0] - k[i][0])) * 0.5);
      return 0.1;
    };
    const NS = 64;
    const NA = 84;
    const pos: number[] = [], idx: number[] = [], col: number[] = [];
    const top = C("#2f4fa6"), side = C("#3f6cc8"), bel = C("#fdf3e6"), gro = C("#cfc6d8");
    const c = new THREE.Color();
    for (let i = 0; i <= NS; i++) {
      const s = Math.pow(i / NS, 1.15);
      for (let j = 0; j <= NA; j++) {
        const a = (j / NA) * TAU;
        const r = R(s);
        const ca = Math.cos(a);
        const y = ca * r * (ca > 0 ? 0.86 : 0.95) + 0.5 * s * s * 0.9;
        pos.push(5.2 - s * 10.4, y, Math.sin(a) * r * 1.02);
        const edge = -0.22 - 0.25 * ss(0.5, 0.9, s) + 0.12 * ss(0.2, 0, s);
        const bl = ss(edge + 0.07, edge - 0.07, ca);
        c.copy(side).lerp(top, ss(0, 0.9, ca));
        const gv = bl > 0.5 && s > 0.03 && s < 0.52 ? Math.pow(Math.abs(Math.sin(a * 19)), 6) : 0;
        c.lerp(bel, bl).lerp(gro, gv * 0.7);
        col.push(c.r, c.g, c.b);
        if (i < NS && j < NA) {
          const p = i * (NA + 1) + j;
          idx.push(p, p + NA + 1, p + 1, p + 1, p + NA + 1, p + NA + 2);
        }
      }
    }
    const body = new THREE.BufferGeometry();
    body.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    body.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    body.setIndex(idx);
    body.computeVertexNormals();
    const flat = body.toNonIndexed();
    const b = new Builder();
    let vi = 0;
    const fc = flat.attributes.color as THREE.BufferAttribute;
    b.add(flat, 0, 0, 0, () => c.fromBufferAttribute(fc, vi++), { ao: 0 });
    const navy = "#2b489a";
    for (const z of [1, -1]) {
      b.ball(1.25, 1.35, -0.95, z * 2.35, navy, { sx: 0.42, sy: 0.1, sz: 1, ry: z * 0.62, rx: z * 0.32, seg: 20, ao: 0 });
      b.ball(1.2, -5.55, 0.62, z * 1.0, navy, { sx: 0.52, sy: 0.1, sz: 1, ry: -z * 0.5, seg: 20, ao: 0 });
      b.ball(0.19, 3.86, 0.08, z * 1.4, "#0d1330", { sx: 0.95, sy: 1.15, sz: 0.8, seg: 18, ao: 0 }).ball(0.066, 3.98, 0.18, z * 1.53, "#ffffff", { seg: 10, ao: 0 });
      b.ball(0.24, 3.5, -0.32, z * 1.6, "#f0a0b8", { sy: 0.55, sz: 0.25, seg: 12, ao: 0 });
    }
    b.ball(0.62, -1.75, 1.02, 0, navy, { sx: 1.15, sy: 0.72, sz: 0.2, rz: 0.35, seg: 16, ao: 0 });
    const m = atm.soft({ rim: 1.1, rough: 0.6 });
    const prev = m.onBeforeCompile;
    m.onBeforeCompile = (s, r) => {
      prev.call(m, s, r);
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader
        .replace("#include <common>", `#include <common>\nuniform float uSwim,uWT;varying vec3 vLP;`)
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
          vLP=position;float sx=clamp((5.2-position.x)/10.6,0.,1.05);transformed.y+=uSwim*(sin(uWT*1.7-sx*3.1)*sx*sx*1.25+.10*sin(uWT*1.7));
          float fz=max(0.,abs(position.z)-1.55)*step(position.x,3.)*step(-3.,position.x);transformed.y+=uSwim*sin(uWT*1.7+.8)*fz*.42;`,
        );
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", `#include <common>\nuniform float uStar,uWT;varying vec3 vLP;float hs(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}`)
        .replace(
          "#include <opaque_fragment>",
          `{float my=mix(-.16,-.52,smoothstep(3.2,5.0,vLP.x));float mo=smoothstep(.046,.020,abs(vLP.y-my))*smoothstep(3.15,3.4,vLP.x);outgoingLight*=1.-.72*mo;}
          if(uStar>.001){vec3 vv2=normalize(vViewPosition);float f2=pow(1.-saturate(dot(normal,vv2)),2.2);vec3 q=vLP*3.4;vec3 iq=floor(q);float d=length(fract(q)-.2-.6*vec3(hs(iq),hs(iq+3.),hs(iq+7.)));
          float st=smoothstep(.13,.0,d)*step(.62,hs(iq+11.))*(.45+.55*sin(uWT*2.5+hs(iq)*40.));vec3 q2=vLP*7.;vec3 i2=floor(q2);st+=.5*smoothstep(.16,.0,length(fract(q2)-.5))*step(.86,hs(i2));
          float nb=.5+.5*sin(vLP.x*1.1+sin(vLP.y*1.7+uWT*.3)*1.3+vLP.z*.8);vec3 neb=mix(vec3(.10,.13,.52),vec3(.52,.24,.72),nb)*.55;
          vec3 sc=neb+vec3(1.5,1.6,2.4)*st*2.2+mix(vec3(.45,.75,2.2),vec3(1.9,.8,1.6),nb)*f2*.62;sc+=diffuseColor.rgb*.16;outgoingLight=mix(outgoingLight,sc,uStar);}
          #include <opaque_fragment>`,
        );
    };
    m.customProgramCacheKey = () => "whale";
    const mesh = b.mesh(m, true, false);
    mesh.frustumCulled = false;
    this.g.add(mesh);
    this.g.scale.setScalar(size);
    parent.add(this.g);
  }
  /** height of the back at local x, following the swim wave */
  backY(x: number, t: number) {
    const sx = clamp((5.2 - x) / 10.6, 0, 1.05);
    const w = this.u.uSwim.value * (Math.sin(t * 1.7 - sx * 3.1) * sx * sx * 1.25 + 0.1 * Math.sin(t * 1.7));
    return 1.52 * (x > 2.6 ? 1 - Math.pow((x - 2.6) / 2.8, 2) * 0.6 : 1) + w - (x < 0 ? Math.pow(-x / 5, 1.4) * 0.8 : 0);
  }
  /** world position of a rider seat */
  seat(x: number, z: number, t: number, o = V()) {
    this.g.updateMatrixWorld();
    return o.set(x, this.backY(x, t), z).applyMatrix4(this.g.matrixWorld);
  }
  update(t: number, star = 0, swim = 1) {
    this.u.uWT.value = t;
    this.u.uStar.value = star;
    this.u.uSwim.value = swim;
  }
}

/* ---------- small fish school ---------- */
export function fishGeo() {
  return new Builder()
    .ball(0.2, 0, 0, 0, "#ffffff", { sx: 1.5, sy: 0.75, sz: 0.42, seg: 10, ao: 0.25 })
    .ball(0.13, -0.34, 0, 0, "#ffffff", { sx: 0.7, sy: 1.1, sz: 0.18, seg: 8, ao: 0.1 })
    .ball(0.03, 0.2, 0.04, 0.07, "#10183a", { seg: 6 })
    .ball(0.03, 0.2, 0.04, -0.07, "#10183a", { seg: 6 })
    .geometry();
}

/* ---------- island relief ---------- */
export const ISLE = { lx: 27, lz: 7 };
export function isleH(x: number, z: number) {
  const d = Math.hypot(x * 0.82, z * 1.08) + noise2(x * 0.09 + 5, z * 0.09) * 5;
  let h = ss(34, 21, d) * 2.4 - 0.9;
  h += 12.5 * Math.exp(-(Math.pow(x + 13, 2) + Math.pow(z + 9, 2)) / 190);
  h += 5.5 * Math.exp(-(Math.pow(x + 2, 2) + Math.pow(z + 13, 2)) / 130);
  const cx = x - ISLE.lx;
  const cz = z - ISLE.lz;
  const cape = Math.exp(-(cx * cx * 0.9 + cz * cz * 1.3) / 34);
  const neck = Math.exp(-(Math.pow(z - lerp(1, ISLE.lz, clamp((x - 12) / 15)), 2) / 14)) * ss(34, 24, x) * ss(4, 14, x);
  h = Math.max(h, lerp(-1, 5.4, ss(0.12, 0.72, cape)), lerp(-1, 3.4, neck));
  h += noise2(x * 0.35, z * 0.35) * 0.35 * ss(0.3, 2, h);
  return h;
}

