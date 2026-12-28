import * as THREE from "three";
import { Atmos, NOISE } from "./atmos";
import { TAU, V, hash, rng } from "./util";

/** pixel height of the current render target, shared by every point sprite */
export const PX: THREE.IUniform = { value: 1080 };

/* ------------------------------------------------------------------ fireworks */
export interface Burst {
  t: number;
  p: [number, number, number];
  c: string;
  c2?: string;
  kind?: "peony" | "ring" | "willow" | "flower" | "whale" | "double";
  size?: number;
  from?: number;
  k?: number;
  /** no rising comet */
  quiet?: boolean;
}

function shapePoint(kind: string, r: () => number, out: THREE.Vector3): number {
  // returns colour mix (0 main, 1 secondary)
  if (kind === "flower") {
    const q = r();
    if (q < 0.3) {
      const a = r() * TAU;
      const d = Math.sqrt(r()) * 0.36;
      out.set(Math.cos(a) * d, Math.sin(a) * d, (r() - 0.5) * 0.12);
      return 1;
    }
    const a = r() * TAU;
    const pet = Math.pow(Math.abs(Math.cos(a * 6)), 0.7);
    const d = 0.44 + pet * (q < 0.75 ? 0.62 : 0.62 * r());
    out.set(Math.cos(a) * d, Math.sin(a) * d, (r() - 0.5) * 0.12);
    return 0;
  }
  if (kind === "whale") {
    const pts: [number, number][] = [
      [-1.12, 0.02], [-1.16, 0.26], [-1.0, 0.46], [-0.7, 0.57], [-0.3, 0.55], [0.12, 0.4], [0.5, 0.2], [0.78, 0.16], [0.95, 0.32], [1.02, 0.6], [0.8, 0.72],
      [1.06, 0.68], [1.36, 0.74], [1.2, 0.56], [1.12, 0.3], [0.98, 0.02], [0.66, -0.16], [0.2, -0.3], [-0.3, -0.36], [-0.8, -0.28], [-1.12, 0.02],
    ];
    const q = r();
    if (q < 0.05) {
      out.set(-0.84 + (r() - 0.5) * 0.05, 0.16 + (r() - 0.5) * 0.05, 0);
      return 1;
    }
    if (q < 0.17) {
      const s = r();
      const sd = r() < 0.5 ? -1 : 1;
      out.set(-0.62 + sd * s * 0.26, 0.62 + Math.sin(s * 2.6) * 0.42, 0);
      return 1;
    }
    if (q < 0.3) {
      const s = r();
      out.set(-1.05 + s * 1.5, -0.02 - Math.sin(s * 3) * 0.12, 0);
      return 1;
    }
    const k = r() * (pts.length - 1);
    const i = Math.floor(k);
    const f = k - i;
    out.set(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, (r() - 0.5) * 0.03);
    return 0;
  }
  const a = r() * TAU;
  const z = r() * 2 - 1;
  const s = Math.sqrt(1 - z * z);
  if (kind === "ring") {
    out.set(Math.cos(a), Math.sin(a) * 0.45, Math.sin(a) * 0.9);
    return r() < 0.3 ? 1 : 0;
  }
  const k = kind === "double" && r() < 0.35 ? 0.5 : 0.9 + r() * 0.14;
  out.set(s * Math.cos(a) * k, z * k, s * Math.sin(a) * k);
  return k < 0.8 ? 1 : 0;
}

export class Fireworks {
  mesh: THREE.Mesh;
  u = { uT: { value: 0 }, uPx: PX, uK: { value: 1 } };
  constructor(
    public list: Burst[],
    parent: THREE.Object3D,
    per = 190,
  ) {
    // every spark is one tapered ribbon stretched between where it is and where it was
    const o: number[] = [], d: number[] = [], c: number[] = [], m: number[] = [], q: number[] = [], idx: number[] = [];
    const v = V();
    let n0 = 0;
    const quad = (p: number[], dir: number[], col: number[], t: number, tail: number, life: number, rnd: number, kind: number) => {
      for (const [e, w] of [[0, -1], [0, 1], [1, -1], [1, 1]]) {
        o.push(...p);
        d.push(...dir);
        c.push(...col);
        m.push(t, tail, life, rnd);
        q.push(kind, e, w);
      }
      idx.push(n0, n0 + 1, n0 + 2, n0 + 1, n0 + 3, n0 + 2);
      n0 += 4;
    };
    list.forEach((b, bi) => {
      const r = rng(bi * 991 + 7);
      const kind = b.kind ?? "peony";
      const c1 = new THREE.Color(b.c);
      const c2 = new THREE.Color(b.c2 ?? "#ffffff");
      const flat = kind === "whale" || kind === "flower";
      const n = Math.round(per * (b.k ?? 1) * (flat ? 2.2 : 1.25));
      const size = b.size ?? 9;
      for (let i = 0; i < n; i++) {
        const mix = shapePoint(kind, r, v);
        const cc = c1.clone().lerp(c2, mix);
        const life = kind === "willow" ? 3.6 + r() * 1.2 : flat ? 3.0 + r() * 0.5 : 1.9 + r() * 0.9;
        quad([...b.p], [v.x * size, v.y * size, v.z * size], [cc.r, cc.g, cc.b], b.t, kind === "willow" ? 0.85 : flat ? 0.06 : 0.3, life, r(), kind === "willow" ? 1 : flat ? 2 : 0);
      }
      const y0 = b.from ?? 0;
      if (!b.quiet) for (let i = 0; i < 5; i++) quad([b.p[0] + (r() - 0.5) * 0.12, y0, b.p[2]], [0, b.p[1] - y0, 0], [1, 0.76, 0.46], b.t, 0.16 + i * 0.09, 1.5, r(), 3);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(o, 3));
    g.setAttribute("aD", new THREE.Float32BufferAttribute(d, 3));
    g.setAttribute("aC", new THREE.Float32BufferAttribute(c, 3));
    g.setAttribute("aM", new THREE.Float32BufferAttribute(m, 4));
    g.setAttribute("aQ", new THREE.Float32BufferAttribute(q, 3));
    g.setIndex(idx);
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `attribute vec3 aD,aC,aQ;attribute vec4 aM;uniform float uT,uPx,uK;varying vec3 vC;varying vec3 vU;
vec3 at(float a){float w=aQ.x;if(w>2.5){float k=clamp((a+aM.z)/aM.z,0.,1.);return position+aD*(1.-pow(1.-k,2.2))+vec3(sin(a*21.+aM.w*6.)*.07,0.,0.);}
 a=max(a,0.);float dr=w>1.5?2.6:w>.5?1.5:1.9;float gv=w>1.5?.10:w>.5?1.15:.55;return position+aD*(1.-exp(-a*dr))-vec3(0.,gv*a*a,0.);}
void main(){float a=uT-aM.x;float w=aQ.x;float on=w>2.5?step(-aM.z,a)*(1.-step(.10,a)):step(0.,a)*step(a,aM.z);
 float f,hot=0.,sz;
 if(w>2.5){f=(1.-smoothstep(-.14,.08,a))*1.3;sz=.20;vC=aC*f*2.6;}
 else{f=1.-smoothstep(aM.z*.35,aM.z,a);hot=exp(-a*4.5);float tw=w>1.5?1.:.5+.5*sin(uT*26.+aM.w*60.);vC=mix(aC,vec3(1.,.95,.85),hot*.7)*f*mix(1.,tw,smoothstep(.6,1.5,a))*(1.2+2.3*hot);sz=(w>1.5?.34:w>.5?.17:.20)*(.55+.45*f);}
 vC*=uK;vec4 h=projectionMatrix*viewMatrix*modelMatrix*vec4(at(a),1.);vec4 e=projectionMatrix*viewMatrix*modelMatrix*vec4(at(a-aM.y*(w<.5?mix(.5,1.,f):1.)),1.);
 float asp=projectionMatrix[1][1]/projectionMatrix[0][0];vec2 hs=h.xy/h.w*vec2(asp,1.),es=e.xy/e.w*vec2(asp,1.);vec2 dir=hs-es;float L=length(dir);dir=L>1e-5?dir/L:vec2(0.,1.);vec2 nr=vec2(-dir.y,dir.x);
 float wd=max(sz*projectionMatrix[1][1]/max(h.w,.1),2.2/uPx);vec4 p=mix(h,e,aQ.y);vec2 off=nr*aQ.z*wd+dir*(aQ.y<.5?wd:-wd);p.xy+=off/vec2(asp,1.)*p.w;
 vU=vec3(aQ.y,aQ.z,L/wd);gl_Position=(on<.5||h.w<.3||e.w<.3)?vec4(2.,2.,2.,1.):p;}`,
      fragmentShader: `varying vec3 vC,vU;void main(){float x=vU.x*(vU.z+2.)-1.;float along=x<0.?1.-x*x:pow(max(1.-x/(vU.z+1.),0.),1.7);float ac=exp(-vU.y*vU.y*4.2);float hd=exp(-(x*x+vU.y*vU.y)*2.6);gl_FragColor=vec4(vC*(along*ac*.62+hd*.95),1.);}`,
    });
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
    parent.add(this.mesh);
  }
  /** animate and spill light into the stage */
  update(t: number, atm: Atmos, k = 1) {
    this.u.uT.value = t;
    this.u.uK.value = k;
    const f = atm.u.uFlash.value as THREE.Color;
    const col = new THREE.Color();
    f.setRGB(0, 0, 0);
    const act: { w: number; b: Burst }[] = [];
    for (const b of this.list) {
      const a = t - b.t;
      if (a < 0 || a > 4) continue;
      const w = (Math.exp(-a * 1.9) * 1.1 + Math.exp(-a * 9) * 1.4) * ((b.size ?? 9) / 9) * (b.k ?? 1) * k;
      act.push({ w, b });
      f.add(col.set(b.c).multiplyScalar(w * 0.25));
    }
    const m = Math.max(f.r, f.g, f.b);
    if (m > 1.5) f.multiplyScalar(1.5 / m);
    act.sort((x, y) => y.w - x.w);
    for (let i = 0; i < 4; i++) {
      const c = atm.u.uFC.value[i] as THREE.Color;
      if (act[i]) {
        c.set(act[i].b.c).multiplyScalar(Math.min(1.6, act[i].w * 0.95));
        atm.u.uFP.value[i].set(...act[i].b.p);
      } else c.setRGB(0, 0, 0);
    }
  }
}

/* ------------------------------------------------------------------ drifting motes */
export interface DriftOpts {
  n: number;
  box: [number, number, number];
  vel?: [number, number, number];
  size?: number;
  colors: string[];
  k?: number;
  mode?: "mote" | "petal" | "snow" | "bubble" | "spark";
  sway?: number;
  seed?: number;
}
export class Drift {
  mesh: THREE.Points;
  u: any;
  constructor(parent: THREE.Object3D, public o: DriftOpts) {
    const r = rng(o.seed ?? 5);
    const p: number[] = [], c: number[] = [], s: number[] = [];
    const q = new THREE.Color();
    for (let i = 0; i < o.n; i++) {
      p.push(r() * o.box[0], r() * o.box[1], r() * o.box[2]);
      q.set(o.colors[Math.floor(r() * o.colors.length)]);
      c.push(q.r, q.g, q.b);
      s.push(r(), r(), r(), 0.5 + r());
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute("aC", new THREE.Float32BufferAttribute(c, 3));
    g.setAttribute("aS", new THREE.Float32BufferAttribute(s, 4));
    const mode = o.mode ?? "mote";
    const add = mode === "mote" || mode === "spark" || mode === "bubble";
    this.u = {
      uT: { value: 0 }, uPx: PX, uBox: { value: V(...o.box) }, uC: { value: V() }, uV: { value: V(...(o.vel ?? [0, 0, 0])) }, uSz: { value: o.size ?? 0.06 },
      uK: { value: o.k ?? 1 }, uA: { value: 1 }, uSw: { value: o.sway ?? 0.4 },
    };
    const frag = {
      mote: `float a=exp(-r*r*4.)*smoothstep(1.,.6,r);float tw=.35+.65*pow(.5+.5*sin(uT*(.8+vS.x*1.6)+vS.y*40.),2.);gl_FragColor=vec4(vC*a*tw*uK*uA,a);`,
      spark: `float a=exp(-r*r*7.);float cx=exp(-abs(q.x)*14.)*exp(-abs(q.y)*2.6)+exp(-abs(q.y)*14.)*exp(-abs(q.x)*2.6);float tw=pow(.5+.5*sin(uT*(1.+vS.x*3.)+vS.y*40.),3.);gl_FragColor=vec4(vC*(a+cx*.6)*tw*uK*uA*smoothstep(1.,.6,r),1.);`,
      bubble: `float a=smoothstep(1.,.86,r)*smoothstep(.55,.95,r)*.7+smoothstep(.24,.0,length(q-vec2(-.35,.35)))*.9;gl_FragColor=vec4(vC*a*uK*uA,a);`,
      snow: `float a=smoothstep(1.,.35,r)*.9*uA;if(a<.02)discard;gl_FragColor=vec4(vC*uK,a);`,
      petal: `float an=uT*(1.+vS.x*2.)+vS.y*9.;float cs=cos(an),sn=sin(an);vec2 e=mat2(cs,-sn,sn,cs)*q;e.y/=.30+.7*abs(sin(uT*(1.3+vS.z*2.)+vS.x*7.));e.x+=.25*e.y*e.y;float d=length(e*vec2(1.9,1.05));float a=smoothstep(1.,.86,d)*uA;if(a<.05)discard;gl_FragColor=vec4(vC*uK*(.72+.4*e.y+.2*(1.-d)),a);`,
    }[mode];
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: `attribute vec3 aC;attribute vec4 aS;uniform float uT,uPx,uSz,uSw;uniform vec3 uBox,uC,uV;varying vec3 vC;varying vec4 vS;
void main(){vC=aC;vS=aS;vec3 p=position+uV*uT*(.6+.8*aS.x);p+=uSw*vec3(sin(uT*.7+aS.y*30.),.5*sin(uT*.9+aS.z*30.),cos(uT*.6+aS.x*30.));
 p=mod(p-uC+.5*uBox,uBox)-.5*uBox+uC;vec4 mv=viewMatrix*modelMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(uSz*aS.w*uPx*projectionMatrix[1][1]*.5/max(-mv.z,.05),0.,uPx*.075);if(-mv.z<.25)gl_Position=vec4(2.,2.,2.,1.);}`,
      fragmentShader: `varying vec3 vC;varying vec4 vS;uniform float uT,uK,uA;void main(){vec2 q=gl_PointCoord*2.-1.;q.y=-q.y;float r=length(q);${frag}}`,
    });
    this.mesh = new THREE.Points(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 7;
    parent.add(this.mesh);
  }
  update(t: number, c: THREE.Vector3, a = 1) {
    this.u.uT.value = t;
    this.u.uC.value.copy(c);
    this.u.uA.value = a;
    this.mesh.visible = a > 0.01;
  }
}

/* ------------------------------------------------------------------ rain */
export class Rain {
  mesh: THREE.InstancedMesh;
  u: any;
  constructor(parent: THREE.Object3D, n = 1500, box: [number, number, number] = [18, 11, 16]) {
    this.u = { uT: { value: 0 }, uC: { value: V() }, uBox: { value: V(...box) }, uA: { value: 1 }, uCol: { value: new THREE.Color("#b8d2ee") } };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: `uniform float uT;uniform vec3 uC,uBox;varying vec2 vU;varying float vF;void main(){vU=uv;vec3 b=instanceMatrix[3].xyz;float sp=13.+b.x*.3;
 b.y-=uT*sp;b.x+=uT*1.4;b=mod(b-uC+.5*uBox,uBox)-.5*uBox+uC;vec3 cr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
 vec3 p=b+cr*position.x*.016+vec3(-.06,1.,0.)*position.y*.62;vec4 mv=viewMatrix*vec4(p,1.);vF=smoothstep(.4,1.6,-mv.z);gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `varying vec2 vU;varying float vF;uniform float uA;uniform vec3 uCol;void main(){float a=(1.-abs(vU.x*2.-1.))*smoothstep(0.,.8,vU.y)*.42*uA*vF;gl_FragColor=vec4(uCol,a);}`,
    });
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, n);
    const m = new THREE.Matrix4();
    for (let i = 0; i < n; i++) this.mesh.setMatrixAt(i, m.makeTranslation(hash(i * 3.1) * box[0], hash(i * 7.7) * box[1], hash(i * 1.9) * box[2]));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 8;
    parent.add(this.mesh);
  }
  update(t: number, c: THREE.Vector3, a = 1) {
    this.u.uT.value = t;
    this.u.uC.value.copy(c);
    this.u.uA.value = a;
    this.mesh.visible = a > 0.01;
  }
}

/* ------------------------------------------------------------------ ribbons of light */
export class Ribbon {
  mesh: THREE.Mesh;
  u: any;
  constructor(parent: THREE.Object3D, pts: THREE.Vector3[], col: string, col2: string, r = 0.05, seed = 0) {
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "centripetal"), 150, r, 7);
    this.u = { uT: { value: 0 }, uH: { value: 0 }, uTail: { value: 0 }, uC: { value: new THREE.Color(col) }, uC2: { value: new THREE.Color(col2) }, uK: { value: 1 }, uSeed: { value: seed } };
    this.mesh = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
        vertexShader: `varying vec2 vU;varying vec3 vN,vW;uniform float uT,uSeed;void main(){vU=uv;vec3 p=position;p+=normal*.03*sin(uv.x*26.-uT*5.+uSeed);p.y+=.05*sin(uv.x*13.+uT*2.+uSeed);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}`,
        fragmentShader: `varying vec2 vU;varying vec3 vN,vW;uniform float uT,uH,uTail,uK,uSeed;uniform vec3 uC,uC2;${NOISE}
void main(){float x=vU.x;float v=smoothstep(uH,uH-.10,x)*smoothstep(uTail-.02,uTail+.22,x);float hd=exp(-abs(x-uH+.03)*34.);
 float f=abs(dot(normalize(vN),normalize(cameraPosition-vW)));float n=.45+.9*vn(vec2(x*24.-uT*3.2,vU.y*6.+uSeed));vec3 c=mix(uC,uC2,.5+.5*sin(x*9.+uSeed-uT));
 gl_FragColor=vec4((c*v*n*pow(f,1.5)*.74+(c*.6+.5)*hd*v*1.5)*uK,1.);}`,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
    parent.add(this.mesh);
  }
  update(t: number, head: number, tail = 0, k = 1) {
    this.u.uT.value = t;
    this.u.uH.value = head;
    this.u.uTail.value = tail;
    this.u.uK.value = k;
    this.mesh.visible = head > 0.001 && tail < 0.99 && k > 0.01;
  }
}

/* ------------------------------------------------------------------ lighthouse beam */
export class Beam {
  g = new THREE.Group();
  u: any;
  constructor(parent: THREE.Object3D, len = 260, r0 = 0.5, r1 = 20) {
    const geo = new THREE.CylinderGeometry(r1, r0, len, 40, 1, true).translate(0, len / 2, 0).rotateZ(-Math.PI / 2);
    this.u = { uT: { value: 0 }, uK: { value: 1 }, uL: { value: len }, uC: { value: new THREE.Color("#ffe2a6") }, uC2: { value: new THREE.Color("#ffb0a0") }, uMix: { value: 0 } };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `varying vec3 vP,vN,vW;void main(){vP=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying vec3 vP,vN,vW;uniform float uT,uK,uL,uMix;uniform vec3 uC,uC2;${NOISE}
void main(){vec3 v=normalize(cameraPosition-vW);float f=pow(abs(dot(normalize(vN),v)),1.7);float x=vP.x/uL;float a=atan(vP.z,vP.y);
 float n=.6+.55*vn(vec2(x*22.-uT*.7,a*2.5+uT*.1));vec3 rb=.6+.4*cos(6.2831*(vec3(.02,.36,.68)+a*.32+x*1.1-uT*.05));
 vec3 c=mix(uC,rb*vec3(1.2,1.,1.15),uMix*smoothstep(.02,.35,x));float fall=exp(-x*2.6)*smoothstep(1.,.55,x)+.55*exp(-x*26.);
 gl_FragColor=vec4(c*f*n*fall*uK*.42*smoothstep(.0,3.,length(cameraPosition-vW)*.35),1.);}`,
    });
    const m = new THREE.Mesh(geo, mat);
    const m2 = new THREE.Mesh(geo, mat);
    m2.rotation.y = Math.PI;
    for (const q of [m, m2]) {
      q.frustumCulled = false;
      q.renderOrder = 9;
      this.g.add(q);
    }
    parent.add(this.g);
  }
  update(t: number, ang: number, k: number, rainbow = 0) {
    this.u.uT.value = t;
    this.u.uK.value = k;
    this.u.uMix.value = rainbow;
    this.g.rotation.y = ang;
    this.g.visible = k > 0.003;
  }
}

/* ------------------------------------------------------------------ splash crown */
export class Splash {
  mesh: THREE.Points;
  u: any;
  constructor(parent: THREE.Object3D, n = 700, col = "#dff6ff") {
    const p: number[] = [], s: number[] = [];
    const r = rng(77);
    for (let i = 0; i < n; i++) {
      const a = r() * TAU;
      const q = Math.pow(r(), 1.6);
      p.push(Math.cos(a) * (0.25 + 0.75 * (1 - q)), 0.35 + q * 1.5, Math.sin(a) * (0.25 + 0.75 * (1 - q)));
      s.push(r(), r(), r());
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute("aS", new THREE.Float32BufferAttribute(s, 3));
    this.u = { uA: { value: 0 }, uPx: PX, uO: { value: V() }, uP: { value: 1 }, uC: { value: new THREE.Color(col) }, uSz: { value: 0.12 }, uLife: { value: 2 } };
    this.mesh = new THREE.Points(
      g,
      new THREE.ShaderMaterial({
        uniforms: this.u, transparent: true, depthWrite: false,
        vertexShader: `attribute vec3 aS;uniform float uA,uPx,uP,uSz,uLife;uniform vec3 uO;varying float vA;void main(){vec3 p=uO+position*uP*(uA*(3.2+aS.x*1.6))*vec3(1.,1.75,1.);p.y-=4.4*uA*uA*sqrt(uP);
 vA=smoothstep(uLife,uLife*.3,uA)*step(uO.y-.3,p.y);vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(uSz*pow(uP,.55)*(.35+aS.y*aS.y*1.7)*(1.+uA*.7)*uPx*projectionMatrix[1][1]*.5/max(-mv.z,.1),0.,90.);}`,
        fragmentShader: `varying float vA;uniform vec3 uC;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,r)*vA*.72;if(a<.01)discard;gl_FragColor=vec4(uC*(1.1+.5*(.5-gl_PointCoord.y)),a);}`,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 7;
    parent.add(this.mesh);
  }
  update(age: number, o: THREE.Vector3, power = 1, col?: THREE.ColorRepresentation) {
    this.mesh.visible = age > 0 && age < this.u.uLife.value;
    this.u.uA.value = Math.max(0, age);
    this.u.uO.value.copy(o);
    this.u.uP.value = power;
    if (col) this.u.uC.value.set(col);
  }
}
