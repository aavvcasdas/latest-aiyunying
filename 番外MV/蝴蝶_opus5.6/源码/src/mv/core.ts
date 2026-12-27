// 渲染核心：手绘质感的赛璐璐材质、彩色墨线描边、几何拼装工具、天空穹顶
import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

THREE.ColorManagement.enabled = false;

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const C = (h: number | string) => new THREE.Color(h);
export const TAU = Math.PI * 2;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ss = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const easeIn = (t: number) => Math.pow(clamp(t), 3);
export const easeIO = (t: number) => {
  t = clamp(t);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
export const back = (t: number) => {
  t = clamp(t);
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};
export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export const hr = (n: number, a: number, b: number) => a + (b - a) * hash(n);
export const wob = (t: number, s = 0) =>
  Math.sin(t * 1.1 + s) * 0.5 + Math.sin(t * 2.3 + s * 1.7) * 0.3 + Math.sin(t * 0.53 + s * 2.1) * 0.2;

/** 音乐之前的无音乐冷开场时长（秒）。镜头 / 歌词都用歌曲时间，冷开场为负数 */
export const PRE = 5.4;
export const BEAT = 0.3553;
export const BEAT0 = 0.85;
/** 距离上一拍的衰减脉冲 */
export const pulse = (t: number, div = 2, k = 6) => {
  const b = (t - BEAT0) / (BEAT * div);
  return Math.exp(-(b - Math.floor(b)) * k);
};

const NOISE = /* glsl */ `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
`;

export type Look = {
  sun?: [number, number, number];
  lit?: number;
  shade?: number;
  rim?: number;
  rimK?: number;
  fog?: number;
  near?: number;
  far?: number;
  top?: number;
  mid?: number;
  low?: number;
  cloud?: number;
  cloudDark?: number;
  cover?: number;
  sunSize?: number;
  sunCol?: number;
  stars?: number;
  ink?: number;
};

type MatOpt = {
  side?: THREE.Side;
  glow?: number;
  sway?: number;
  map?: THREE.Texture;
  alpha?: number;
  spec?: number;
  noFog?: boolean;
  add?: boolean;
  flat?: number;
};

export class Env {
  scene = new THREE.Scene();
  sky?: THREE.Mesh;
  u = {
    uSun: { value: V(0.4, 0.8, 0.5).normalize() },
    uLit: { value: C(0xffffff) },
    uShade: { value: C(0x9a9fd6) },
    uRim: { value: C(0xfff0d0) },
    uRimK: { value: 0.5 },
    uFog: { value: C(0xbfe6f5) },
    uNF: { value: new THREE.Vector2(20, 90) },
    uTime: { value: 0 },
    uInk: { value: C(0x1b1c40) },
    uTop: { value: C(0x2f8fd8) },
    uMid: { value: C(0x7fd0ea) },
    uLow: { value: C(0xe8f7ee) },
    uCloud: { value: C(0xffffff) },
    uCloudD: { value: C(0xa9c4ea) },
    uCover: { value: 0.5 },
    uSunS: { value: 0.03 },
    uSunC: { value: C(0xfff3c8) },
    uStars: { value: 0 },
    uDrift: { value: 0 },
  };
  constructor(l: Look, sky = true) {
    this.look(l);
    if (sky) this.addSky();
  }
  look(l: Look) {
    const u = this.u;
    if (l.sun) u.uSun.value.set(...l.sun).normalize();
    const c = (k: keyof typeof u, h?: number) => h !== undefined && (u[k].value as THREE.Color).set(h);
    c("uLit", l.lit); c("uShade", l.shade); c("uRim", l.rim); c("uFog", l.fog); c("uInk", l.ink);
    c("uTop", l.top); c("uMid", l.mid); c("uLow", l.low); c("uCloud", l.cloud); c("uCloudD", l.cloudDark); c("uSunC", l.sunCol);
    if (l.rimK !== undefined) u.uRimK.value = l.rimK;
    if (l.near !== undefined) u.uNF.value.x = l.near;
    if (l.far !== undefined) u.uNF.value.y = l.far;
    if (l.cover !== undefined) u.uCover.value = l.cover;
    if (l.sunSize !== undefined) u.uSunS.value = l.sunSize;
    if (l.stars !== undefined) u.uStars.value = l.stars;
  }
  addSky() {
    const m = new THREE.ShaderMaterial({
      uniforms: this.u as any,
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
      fragmentShader: `varying vec3 vD;uniform vec3 uSun,uTop,uMid,uLow,uCloud,uCloudD,uSunC;uniform float uCover,uSunS,uStars,uTime,uDrift;${NOISE}
      void main(){vec3 d=normalize(vD);float y=d.y;
      vec3 c=mix(uLow,uMid,smoothstep(-.05,.22,y));c=mix(c,uTop,smoothstep(.15,.75,y));c=mix(c,mix(uMid,uTop,.35),.75*smoothstep(-.03,-.45,y));
      float sd=max(dot(d,uSun),0.);
      // 水彩晕染
      float wash=fbm(d.xy*3.+d.z*2.);c*=.95+.1*wash;
      if(uStars>0.01){vec2 sp=vec2(atan(d.z,d.x)*30.,y*42.);vec2 id=floor(sp);float r=h21(id);vec2 q=fract(sp)-.5-(vec2(h21(id+3.),h21(id+7.))-.5)*.6;
       float s=smoothstep(.10*r,.0,length(q))*step(.72,r)*(0.6+.4*sin(uTime*2.+r*60.));c+=uStars*s*vec3(1.,.95,.8)*smoothstep(-.02,.2,y);
       float mw=fbm(vec2(d.x*2.+y*3.,d.z*2.-y*2.));c+=uStars*.22*smoothstep(.45,.8,mw)*vec3(.5,.45,1.);}
      c=mix(c,uSunC,pow(sd,9.)*.18);c+=uSunC*pow(sd,60.)*.12;
      c=mix(c,min(uSunC*1.08,vec3(1.12)),smoothstep(1.-uSunS*.1-.0006,1.-uSunS*.1+.0002,sd)*step(.0001,uSunS));
      // 厚涂云
      if(uCover>.01){float A=atan(d.z,d.x);vec2 so=vec2(uSun.x,-.9)*.13;vec2 q=vec2(A*2.4+uDrift,y*5.2/(.75+abs(y)))*1.5+vec2(0.,uTime*.012);
       float n=fbm(q),n2=fbm(q+so);float sw=.5*smoothstep(2.55,3.1416,abs(A));
       if(sw>0.){vec2 r=q-vec2(sign(A)*22.6195,0.);n=mix(n,fbm(r),sw);n2=mix(n2,fbm(r+so),sw);}
       float band=smoothstep(-.12,.08,y)*(1.-.55*smoothstep(.3,.9,y));
       float k=1.-uCover;float a=smoothstep(k,k+.055,n*band+.02);float sh=smoothstep(-.045,.06,n-n2);
       vec3 cc=mix(uCloudD,uCloud,sh);cc=mix(cc,uCloudD,.35*smoothstep(k+.05,k+.3,n));cc+=uSunC*pow(sd,6.)*.18;c=mix(c,cc,a*.94);}
      gl_FragColor=vec4(c,1.);}`,
    });
    const s = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), m);
    s.frustumCulled = false;
    s.renderOrder = 50;
    this.sky = s;
    this.scene.add(s);
  }
  mat(o: MatOpt = {}) {
    const trans = !!o.map || (o.alpha !== undefined && o.alpha < 1) || !!o.add;
    return new THREE.ShaderMaterial({
      uniforms: {
        ...(this.u as any),
        uGlow: { value: o.glow ?? 0 },
        uSway: { value: o.sway ?? 0 },
        uAlpha: { value: o.alpha ?? 1 },
        uSpec: { value: o.spec ?? 0 },
        uMap: { value: o.map ?? null },
        uTint: { value: C(0xffffff) },
        uFlat: { value: o.flat ?? 0 },
      },
      defines: { ...(o.map ? { MAP: 1 } : {}), ...(o.noFog ? { NOFOG: 1 } : {}) },
      side: o.side ?? THREE.FrontSide,
      transparent: trans,
      depthWrite: !trans || (!!o.map && !o.add),
      blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: `attribute vec3 color;varying vec3 vC,vN,vW,vV;varying vec2 vU;uniform float uTime,uSway;
      void main(){vec4 p=vec4(position,1.);vec3 n=normal;vC=color;vU=uv;
      #ifdef USE_INSTANCING
      p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
      #ifdef USE_INSTANCING_COLOR
      vC*=instanceColor;
      #endif
      #endif
      vec4 w=modelMatrix*p;
      if(uSway>0.){float k=uSway*max(position.y,0.);w.x+=k*(sin(uTime*2.1+w.x*.35+w.z*.3)*.5+.35+.25*sin(uTime*5.+w.x*1.3));w.z+=k*.3*cos(uTime*1.7+w.x*.5);}
      vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying vec3 vC,vN,vW,vV;varying vec2 vU;uniform vec3 uSun,uLit,uShade,uRim,uFog,uTint;uniform vec2 uNF;uniform float uFlat,uRimK,uGlow,uAlpha,uSpec,uTime;uniform sampler2D uMap;${NOISE}
      void main(){vec3 n=normalize(vN),v=normalize(vV);if(!gl_FrontFacing)n=-n;
      vec3 b=vC*uTint;float a=uAlpha;
      #ifdef MAP
      vec4 tx=texture2D(uMap,vU);b*=tx.rgb;a*=tx.a;if(a<.02)discard;
      #endif
      float g=vn(vW.xy*2.3+vW.z*1.9)*.6+vn(vW.zy*7.+vW.x*6.)*.4;
      float l=dot(n,uSun)+(g-.5)*.12;
      float s=smoothstep(-.02,.05,l);s=mix(s,1.,uFlat);
      vec3 c=b*mix(uShade,uLit,s);
      c+=b*uLit*.06*smoothstep(.62,.7,l);
      c*=.95+.1*g;
      c*=mix(.9,1.04,n.y*.5+.5);
      float f=1.-max(dot(n,v),0.);
      c+=uRim*uRimK*(1.-smoothstep(.75,.93,n.y))*smoothstep(.62,.74,f)*smoothstep(-.25,.35,dot(n,uSun))*.34;
      if(uSpec>0.){vec3 h=normalize(uSun+v);c+=uSpec*vec3(1.)*smoothstep(.93,.96,dot(n,h)+.02*sin(vW.x*60.));}
      c=mix(c,b*(1.+min(uGlow,1.5)*.32),min(uGlow,1.));
      #ifndef NOFOG
      float d=length(vV);c=mix(c,uFog,smoothstep(uNF.x,uNF.y,d)*.95);
      #endif
      gl_FragColor=vec4(c,a);}`,
    });
  }
  ink(w = 0.012, sway = 0) {
    return new THREE.ShaderMaterial({
      uniforms: { ...(this.u as any), uW: { value: w }, uSway: { value: sway } },
      side: THREE.BackSide,
      vertexShader: `attribute vec3 color,sn;varying vec3 vC;varying float vD;uniform float uW,uTime,uSway;
      void main(){vec4 p=vec4(position,1.);vec3 n=sn;vC=color;
      #ifdef USE_INSTANCING
      p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
      #ifdef USE_INSTANCING_COLOR
      vC*=instanceColor;
      #endif
      #endif
      vec4 w=modelMatrix*p;
      if(uSway>0.){float k=uSway*max(position.y,0.);w.x+=k*(sin(uTime*2.1+w.x*.35+w.z*.3)*.5+.35+.25*sin(uTime*5.+w.x*1.3));w.z+=k*.3*cos(uTime*1.7+w.x*.5);}
      vec3 wn=normalize(mat3(modelMatrix)*n+1e-5);vec4 q=viewMatrix*w;vD=-q.z;
      float k=uW*clamp(vD*.22,.35,3.);w.xyz+=wn*k;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying vec3 vC;varying float vD;uniform vec3 uInk,uFog;uniform vec2 uNF;void main(){vec3 c=mix(uInk,vC*.35,.4);c=mix(c,uFog,smoothstep(uNF.x,uNF.y,vD)*.95);gl_FragColor=vec4(c,1.);}`,
    });
  }
  /** 主体 + 墨线 */
  mesh(g: THREE.BufferGeometry, w = 0.012, o: MatOpt = {}) {
    const m = new THREE.Mesh(g, this.mat(o));
    if (w > 0) {
      const k = new THREE.Mesh(g, this.ink(w, o.sway));
      m.add(k);
    }
    return m;
  }
  inst(g: THREE.BufferGeometry, ms: THREE.Matrix4[], cols?: THREE.Color[], w = 0.012, o: MatOpt = {}) {
    const grp = new THREE.Group();
    const mk = (mat: THREE.Material) => {
      const im = new THREE.InstancedMesh(g, mat, ms.length);
      ms.forEach((m, i) => im.setMatrixAt(i, m));
      if (cols) cols.forEach((c, i) => im.setColorAt(i, c));
      im.frustumCulled = false;
      grp.add(im);
      return im;
    };
    mk(this.mat(o));
    if (w > 0) mk(this.ink(w, o.sway));
    return grp;
  }
  add(...o: THREE.Object3D[]) {
    this.scene.add(...o);
    return o[0];
  }
}

export const M = (p: THREE.Vector3 | [number, number, number], s: number | [number, number, number] = 1, r: [number, number, number] = [0, 0, 0]) => {
  const pp = Array.isArray(p) ? V(...p) : p;
  const sv = typeof s === "number" ? V(s, s, s) : V(...s);
  return new THREE.Matrix4().compose(pp, new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), sv);
};

/** 把许多小零件拼成一个带顶点色 / 平滑描边法线的几何体 */
export class B {
  parts: THREE.BufferGeometry[] = [];
  add(g0: THREE.BufferGeometry, col: number, m?: THREE.Matrix4, o: { col2?: number; flat?: boolean; axis?: "x" | "y" | "z" } = {}) {
    let g = g0.index ? g0.toNonIndexed() : g0.clone();
    if (o.flat) g.computeVertexNormals();
    const pos = g.attributes.position as THREE.BufferAttribute;
    const n = pos.count;
    const c = new Float32Array(n * 3);
    const a = C(col), b = C(o.col2 ?? col), t = new THREE.Color();
    g.computeBoundingBox();
    const bb = g.boundingBox!, ax = o.axis ?? "y";
    for (let i = 0; i < n; i++) {
      const v = ax === "x" ? pos.getX(i) : ax === "z" ? pos.getZ(i) : pos.getY(i);
      const k = o.col2 === undefined ? 0 : (v - bb.min[ax]) / Math.max(1e-5, bb.max[ax] - bb.min[ax]);
      t.copy(a).lerp(b, k);
      c.set([t.r, t.g, t.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    // 平滑法线
    const nor = g.attributes.normal as THREE.BufferAttribute;
    const map = new Map<string, number[]>();
    const keys: string[] = [];
    for (let i = 0; i < n; i++) {
      const k = `${Math.round(pos.getX(i) * 500)},${Math.round(pos.getY(i) * 500)},${Math.round(pos.getZ(i) * 500)}`;
      keys.push(k);
      const e = map.get(k) ?? [0, 0, 0];
      e[0] += nor.getX(i); e[1] += nor.getY(i); e[2] += nor.getZ(i);
      map.set(k, e);
    }
    const sn = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const e = map.get(keys[i])!;
      const l = Math.hypot(e[0], e[1], e[2]) || 1;
      sn.set([e[0] / l, e[1] / l, e[2] / l], i * 3);
    }
    g.setAttribute("sn", new THREE.BufferAttribute(sn, 3));
    if (!g.attributes.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv", "color", "sn"].includes(k)) g.deleteAttribute(k);
    if (m) {
      g.applyMatrix4(m);
      const s = g.attributes.sn as THREE.BufferAttribute;
      const nm = new THREE.Matrix3().getNormalMatrix(m), v = V();
      for (let i = 0; i < n; i++) {
        v.fromBufferAttribute(s, i).applyMatrix3(nm).normalize();
        s.setXYZ(i, v.x, v.y, v.z);
      }
    }
    this.parts.push(g);
    return this;
  }
  box(w: number, h: number, d: number, col: number, m?: THREE.Matrix4, col2?: number) {
    return this.add(new THREE.BoxGeometry(w, h, d), col, m, { col2 });
  }
  cyl(r1: number, r2: number, h: number, col: number, m?: THREE.Matrix4, seg = 10, col2?: number) {
    return this.add(new THREE.CylinderGeometry(r1, r2, h, seg), col, m, { col2 });
  }
  ball(r: number, col: number, m?: THREE.Matrix4, col2?: number, d = 16) {
    return this.add(new THREE.SphereGeometry(r, d, Math.round(d * 0.7)), col, m, { col2 });
  }
  build() {
    return mergeVertices(mergeGeometries(this.parts, false)!, 1e-4);
  }
}

export function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}
/** 带文字的面板 */
export function sign(env: Env, w: number, h: number, draw: (g: CanvasRenderingContext2D, W: number, H: number) => void, o: MatOpt = {}) {
  const W = 1024, H = Math.round((1024 * h) / w);
  const g = new B().add(new THREE.PlaneGeometry(w, h), 0xffffff).build();
  return new THREE.Mesh(g, env.mat({ map: canvasTex(W, H, (c) => draw(c, W, H)), side: THREE.DoubleSide, ...o }));
}

/** 点精灵粒子：位置由闭式函数每帧写入，任意时间可寻址 */
export class Motes {
  static H = { value: 720 };
  pts: THREE.Points;
  p: Float32Array;
  c: Float32Array;
  s: Float32Array;
  constructor(public n: number, shape: "soft" | "star" | "petal" | "drop" = "soft", add = true) {
    const g = new THREE.BufferGeometry();
    this.p = new Float32Array(n * 3);
    this.c = new Float32Array(n * 4).fill(1);
    this.s = new Float32Array(n * 2);
    g.setAttribute("position", new THREE.BufferAttribute(this.p, 3));
    g.setAttribute("aC", new THREE.BufferAttribute(this.c, 4));
    g.setAttribute("aS", new THREE.BufferAttribute(this.s, 2));
    const f = {
      soft: "float a=pow(max(0.,1.-length(q)*2.),1.8);",
      star: "float r=length(q)*2.;float a=max(0.,1.-r)*.35+smoothstep(.09,.0,abs(q.x)*abs(q.y)*26.+r*.09-.0)*(1.-r);a=clamp(a,0.,1.);",
      petal: "q.x*=1.7;float a=smoothstep(.5,.44,length(q+vec2(0.,.0)));",
      drop: "float a=smoothstep(.06,.0,abs(q.x))*smoothstep(.5,.1,abs(q.y));",
    }[shape];
    this.pts = new THREE.Points(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
        uniforms: { uH: Motes.H, uIntensity: { value: add ? 0.78 : 1 } },
        vertexShader: `attribute vec4 aC;attribute vec2 aS;varying vec4 vC;varying float vR;uniform float uH;void main(){vC=aC;vR=aS.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(aS.x*uH*projectionMatrix[1][1]*.5/max(.1,-p.z),uH*.5);gl_Position=projectionMatrix*p;}`,
        fragmentShader: `varying vec4 vC;varying float vR;uniform float uIntensity;void main(){vec2 q=gl_PointCoord-.5;float cs=cos(vR),sn=sin(vR);q=mat2(cs,-sn,sn,cs)*q;${f}gl_FragColor=vec4(vC.rgb,vC.a*a*uIntensity);}`,
      }),
    );
    this.pts.frustumCulled = false;
    this.pts.renderOrder = 20;
  }
  set(i: number, x: number, y: number, z: number, size: number, col?: THREE.Color, a = 1, rot = 0) {
    this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z;
    this.s[i * 2] = size; this.s[i * 2 + 1] = rot;
    if (col) { this.c[i * 4] = col.r; this.c[i * 4 + 1] = col.g; this.c[i * 4 + 2] = col.b; }
    this.c[i * 4 + 3] = a;
  }
  flush() {
    const a = this.pts.geometry.attributes;
    a.position.needsUpdate = a.aC.needsUpdate = a.aS.needsUpdate = true;
  }
}

/** 雨：线段实例，在相机附近的体积里循环 */
export class Rain {
  lines: THREE.LineSegments;
  mat: THREE.ShaderMaterial;
  constructor(n = 900, box = V(16, 10, 16), len = 0.55, col = 0xdff1ff) {
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(n * 6), e = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const a = [hash(i * 3.1), hash(i * 5.7), hash(i * 7.3)];
      p.set([...a, ...a], i * 6);
      e.set([0, 1], i * 2);
    }
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    g.setAttribute("e", new THREE.BufferAttribute(e, 1));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uT: { value: 0 }, uB: { value: box }, uC: { value: V() }, uL: { value: len }, uCol: { value: C(col) }, uA: { value: 0.55 }, uWind: { value: 0.12 } },
      vertexShader: `attribute float e;uniform float uT,uL,uWind;uniform vec3 uB,uC;varying float vA;void main(){vec3 q=position;q.y=q.y-uT*(1.15+.5*fract(position.x*37.));vec3 b=uB;vec3 o=fract(q-uC/b)*b+uC-b*.5;o.y+=e*uL;o.x+=(e*uL)*uWind;vA=e;gl_Position=projectionMatrix*viewMatrix*vec4(o,1.);}`,
      fragmentShader: `uniform vec3 uCol;uniform float uA;varying float vA;void main(){gl_FragColor=vec4(uCol,uA*(1.-vA*.85));}`,
    });
    this.lines = new THREE.LineSegments(g, this.mat);
    this.lines.frustumCulled = false;
    this.lines.renderOrder = 15;
  }
  update(t: number, c: THREE.Vector3, a = 0.55) {
    this.mat.uniforms.uT.value = t * 1.3;
    this.mat.uniforms.uC.value.copy(c);
    this.mat.uniforms.uA.value = a;
  }
}
