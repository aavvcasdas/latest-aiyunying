import * as THREE from "three";
import { V, lerp } from "./util";

/** Everything that defines the light of a moment. Moods are blended field by field. */
export interface Mood {
  top: string;
  mid: string;
  hor: string;
  low: string;
  sun: [number, number, number];
  sunCol: string;
  sunI: number;
  disc: number;
  discSize: number;
  glow: number;
  key: number;
  keyCol: string;
  sky: string;
  gnd: string;
  hemi: number;
  fog: string;
  fogSun: string;
  fogD: number;
  rim: string;
  rimI: number;
  stars: number;
  cloud: number;
  cloudLit: string;
  cloudDark: string;
  sea: string;
  seaShallow: string;
  aAmb: string;
  aKey: string;
  exp: number;
  sat: number;
  shadow: number;
}

const base: Mood = {
  top: "#2c3f8f", mid: "#e88a7a", hor: "#ffc27a", low: "#c97a78",
  sun: [-0.25, 0.09, -1], sunCol: "#ffb060", sunI: 1, disc: 9, discSize: 0.9988, glow: 1,
  key: 3.2, keyCol: "#ffb27a", sky: "#c9a0d8", gnd: "#b5705c", hemi: 1.5,
  fog: "#d98f8c", fogSun: "#ffc88a", fogD: 0.009, rim: "#ffb070", rimI: 1.0,
  stars: 0, cloud: 0.7, cloudLit: "#ffd0a0", cloudDark: "#a0628a",
  sea: "#34406f", seaShallow: "#c98a86", aAmb: "#c9a3b8", aKey: "#ffc79a", exp: 1, sat: 1.05, shadow: 0.85,
};
const M = (m: Partial<Mood>, b: Mood = base): Mood => ({ ...b, ...m });

export const MOODS = {
  dusk: base,
  duskLate: M({
    top: "#1b2358", mid: "#7a4d9a", hor: "#ff9c7c", low: "#584480", sun: [-0.25, 0.012, -1], sunCol: "#ff8a55", disc: 6, glow: 0.8,
    key: 1.5, keyCol: "#ff9a78", sky: "#7f7ad0", gnd: "#6a4a78", hemi: 1.35, fog: "#6b558f", fogSun: "#f08f80", fogD: 0.011,
    rim: "#ff9a80", stars: 0.35, cloud: 0.6, cloudLit: "#ff9f8c", cloudDark: "#5a4386", sea: "#252d63", seaShallow: "#7a629c",
    aAmb: "#8f86c4", aKey: "#ffa98c",
  }),
  blue: M({
    top: "#0f1745", mid: "#2f3f93", hor: "#7c7cc8", low: "#2a3070", sun: [0.45, 0.42, -1], sunCol: "#b8c8ff", disc: 3, discSize: 0.9985,
    glow: 0.35, key: 1.0, keyCol: "#a9b8ff", sky: "#5f74cc", gnd: "#30345f", hemi: 1.15, fog: "#3d4a94", fogSun: "#7f8bd8", fogD: 0.011,
    rim: "#a8baff", rimI: 0.9, stars: 0.8, cloud: 0.4, cloudLit: "#8b95e0", cloudDark: "#2c3778", sea: "#141d52", seaShallow: "#4356a8",
    aAmb: "#7280c4", aKey: "#c3ccff",
  }),
  night: M({
    top: "#050a26", mid: "#101c56", hor: "#2d4288", low: "#0c1540", sun: [0.42, 0.42, -1], sunCol: "#cfdcff", disc: 4.5, discSize: 0.9982,
    glow: 0.42, key: 1.1, keyCol: "#a7baff", sky: "#3b52a6", gnd: "#161c40", hemi: 0.95, fog: "#1c2a66", fogSun: "#5269b8", fogD: 0.009,
    rim: "#9db4ff", rimI: 1.0, stars: 1, cloud: 0.35, cloudLit: "#5c70c0", cloudDark: "#141d50", sea: "#081036", seaShallow: "#28408a",
    aAmb: "#5a69ac", aKey: "#aebdff",
  }),
  fest: M({
    top: "#070a2a", mid: "#191a58", hor: "#5a3f86", low: "#140f3a", sun: [0.6, 0.6, -1], sunCol: "#cfd4ff", disc: 0, discSize: 0.9985,
    glow: 0.15, key: 0.55, keyCol: "#a9a8ff", sky: "#4a4aa6", gnd: "#5a3448", hemi: 0.85, fog: "#2b2262", fogSun: "#51408c", fogD: 0.010,
    rim: "#ffb88a", rimI: 0.7, stars: 0.75, cloud: 0.25, cloudLit: "#6a5ab0", cloudDark: "#1a1648", sea: "#0a0e34", seaShallow: "#33357e",
    aAmb: "#8076b6", aKey: "#ffc9a4",
  }),
  noon: M({
    top: "#1e6fd9", mid: "#58b2f2", hor: "#c9eefa", low: "#8fd8ea", sun: [0.45, 0.95, 0.35], sunCol: "#fff3cf", disc: 14, discSize: 0.9992,
    glow: 0.55, key: 4.0, keyCol: "#fff0cc", sky: "#a8dcff", gnd: "#cfe08a", hemi: 1.75, fog: "#bfe6f5", fogSun: "#fff6d8", fogD: 0.0045,
    rim: "#ffffff", rimI: 0.55, stars: 0, cloud: 0.28, cloudLit: "#ffffff", cloudDark: "#a8cfee", sea: "#1583b8", seaShallow: "#62d9d2",
    aAmb: "#d8e4f2", aKey: "#fff2d6", sat: 1.08, shadow: 0.9,
  }),
  pale: M({
    top: "#5f7fa8", mid: "#93a9bf", hor: "#cfd3cf", low: "#8fa3b2", sun: [-0.4, 0.5, -1], sunCol: "#f0ead8", disc: 0, glow: 0.35,
    key: 1.6, keyCol: "#e8e6dc", sky: "#a8bccf", gnd: "#8d8f8a", hemi: 1.5, fog: "#aebcc6", fogSun: "#d8d8cc", fogD: 0.011,
    rim: "#e0e8f0", rimI: 0.5, stars: 0, cloud: 0.8, cloudLit: "#dcdfe0", cloudDark: "#8497aa", sea: "#3d6782", seaShallow: "#8fb2ba",
    aAmb: "#b4c0cc", aKey: "#ece6da", sat: 0.8,
  }),
  rain: M({
    top: "#1b2438", mid: "#33425c", hor: "#5b6d84", low: "#2a374d", sun: [-0.3, 0.6, -1], sunCol: "#9fb4cc", disc: 0, glow: 0.1,
    key: 0.7, keyCol: "#9fb6d0", sky: "#5f7796", gnd: "#2d3546", hemi: 1.05, fog: "#435469", fogSun: "#5e7188", fogD: 0.026,
    rim: "#bcd4f0", rimI: 0.85, stars: 0, cloud: 0.95, cloudLit: "#5f7188", cloudDark: "#263246", sea: "#1c2b40", seaShallow: "#4a6078",
    aAmb: "#8398b8", aKey: "#bccfe8", sat: 0.95,
  }),
  star: M({
    top: "#040620", mid: "#141e63", hor: "#4a4fa8", low: "#0d1242", sun: [-0.7, 0.5, -1], sunCol: "#d8e0ff", disc: 0, glow: 0.1,
    key: 0.8, keyCol: "#b4beff", sky: "#4c5cc0", gnd: "#231f52", hemi: 1.05, fog: "#232c78", fogSun: "#4a55ae", fogD: 0.008,
    rim: "#b9c4ff", rimI: 1.1, stars: 1.7, cloud: 0.15, cloudLit: "#6a74cc", cloudDark: "#141b56", sea: "#080d34", seaShallow: "#2f3f94",
    aAmb: "#6f78c0", aKey: "#bcc6ff",
  }),
  dawn: M({
    top: "#2f479c", mid: "#b184c2", hor: "#ffbd90", low: "#a284b6", sun: [0.06, 0.028, -1], sunCol: "#ffb878", disc: 5.5, discSize: 0.999,
    glow: 0.8, key: 2.1, keyCol: "#ffc299", sky: "#aaa6e2", gnd: "#9c7590", hemi: 1.3, fog: "#b592b4", fogSun: "#ffc99c", fogD: 0.009,
    rim: "#ffca98", rimI: 1.1, stars: 0.12, cloud: 0.75, cloudLit: "#ffcfae", cloudDark: "#7a70ac", sea: "#2f4280", seaShallow: "#a98cae",
    aAmb: "#c4b4d6", aKey: "#ffd2ac", exp: 0.95,
  }),
  sunrise: M({
    top: "#336cc4", mid: "#8fb0e6", hor: "#ffd094", low: "#c4a4b0", sun: [0.06, 0.12, -1], sunCol: "#ffcb80", disc: 7, discSize: 0.999,
    glow: 0.72, key: 2.9, keyCol: "#ffd09a", sky: "#b4c6f2", gnd: "#b88a78", hemi: 1.35, fog: "#d4b4b6", fogSun: "#ffd8a0", fogD: 0.007,
    rim: "#ffdca8", rimI: 1.2, stars: 0, cloud: 0.6, cloudLit: "#ffe2c0", cloudDark: "#918fc8", sea: "#2f5c9c", seaShallow: "#cf9f92",
    aAmb: "#d8cfe0", aKey: "#ffe2b8", exp: 0.93,
  }),
  black: M({
    top: "#010208", mid: "#030614", hor: "#070c20", low: "#02040c", sun: [0.42, 0.42, -1], sunCol: "#8fa0d0", disc: 0, glow: 0.03,
    key: 0.12, keyCol: "#7f90c0", sky: "#101836", gnd: "#05070f", hemi: 0.35, fog: "#040814", fogSun: "#070c1c", fogD: 0.014,
    rim: "#6f84c0", rimI: 0.35, stars: 0.25, cloud: 0.1, cloudLit: "#141c3c", cloudDark: "#03060f", sea: "#02040c", seaShallow: "#070d22",
    aAmb: "#1c2444", aKey: "#3c4876",
  }),
  deep: M({
    top: "#7fe6e8", mid: "#1f9cc4", hor: "#0f5f9e", low: "#07245e", sun: [0.15, 1, 0.2], sunCol: "#d4fff4", disc: 0, glow: 0.7,
    key: 2.4, keyCol: "#b8fff0", sky: "#6fd8e8", gnd: "#1c4f9a", hemi: 1.5, fog: "#1478b0", fogSun: "#5fd8dc", fogD: 0.026,
    rim: "#b4fff0", rimI: 1.0, stars: 0, cloud: 0, sea: "#0f4f8f", seaShallow: "#5fd8d0", aAmb: "#8fc8e4", aKey: "#d8fff2", sat: 1.05,
  }),
} satisfies Record<string, Mood>;
export type MoodName = keyof typeof MOODS;

const ca = new THREE.Color();
const cb = new THREE.Color();
export function mixMood(a: Mood, b: Mood, t: number): Mood {
  if (t <= 0) return a;
  if (t >= 1) return b;
  const o: any = {};
  for (const k in a) {
    const x = (a as any)[k];
    const y = (b as any)[k];
    if (typeof x === "number") o[k] = lerp(x, y, t);
    else if (typeof x === "string") o[k] = "#" + ca.set(x).lerp(cb.set(y), t).getHexString();
    else o[k] = x.map((q: number, i: number) => lerp(q, y[i], t));
  }
  return o;
}

export const NOISE = /* glsl */ `
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}
`;

export const SKY = /* glsl */ `
uniform vec3 uTop,uMid,uHor,uLow,uSunDir,uSunCol;uniform float uGlow,uDisc,uDiscSize;
vec3 skyBase(vec3 rd){
 float y=rd.y;
 vec3 c=mix(uHor,uMid,smoothstep(-.01,.24,y));
 c=mix(c,uTop,smoothstep(.12,.72,y));
 c=mix(c,uLow,smoothstep(.0,-.16,y));
 float s=max(dot(rd,uSunDir),0.);
 c+=uSunCol*(pow(s,5.)*.10+pow(s,38.)*.22+pow(s,420.)*.36)*uGlow;
 return c;}
`;

export const FOG = /* glsl */ `
uniform vec3 uFogCol,uFogSun;uniform float uFogD;
vec3 applyFog(vec3 c,vec3 wp,vec3 cam,vec3 sd){
 vec3 d=wp-cam;float L=length(d);vec3 rd=d/max(L,1e-4);
 float f=1.-exp(-pow(L*uFogD,1.25)*mix(1.,exp(-max(wp.y,0.)*.05),.7));
 float s=pow(max(dot(rd,sd),0.),5.);
 return mix(c,mix(uFogCol,uFogSun,s),clamp(f,0.,1.));}
`;

export interface SoftOpts {
  color?: THREE.ColorRepresentation;
  rough?: number;
  rim?: number;
  emissive?: THREE.ColorRepresentation;
  emI?: number;
  side?: THREE.Side;
  vc?: boolean;
  wind?: number;
  season?: boolean;
  caustic?: boolean;
  wet?: boolean;
  flat?: boolean;
}

/** Sky, sea, sun, fog and the shared soft-clay material of one stage. */
export class Atmos {
  u: Record<string, THREE.IUniform>;
  hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1);
  key = new THREE.DirectionalLight(0xffffff, 2);
  fill = new THREE.DirectionalLight(0xffffff, 0.3);
  sky: THREE.Mesh;
  sea?: THREE.Mesh;
  mood: Mood = MOODS.dusk;
  focus = V();
  span = 14;
  keyFromSun = true;
  keyDir = V(0.4, 1, 0.5);
  /** extra tint on character light, set per shot */
  aK = 1;
  aA = 1;

  constructor(public scene: THREE.Scene) {
    const c = () => ({ value: new THREE.Color() });
    const f = (v = 0) => ({ value: v });
    this.u = {
      uTime: f(), uTop: c(), uMid: c(), uHor: c(), uLow: c(), uSunDir: { value: V(0, 1, 0) }, uSunCol: c(), uGlow: f(1), uDisc: f(1),
      uDiscSize: f(0.999), uFogCol: c(), uFogSun: c(), uFogD: f(0.01), uRim: c(), uStars: f(), uCloud: f(), uCloudLit: c(), uCloudDark: c(),
      uSea: c(), uShallow: c(), uFlash: c(), uSeason: { value: new THREE.Color(1, 1, 1) }, uSnow: f(), uWind: f(1), uMilky: f(0),
      uFP: { value: [V(0, 60, -60), V(0, 60, -60), V(0, 60, -60), V(0, 60, -60)] }, uFC: { value: [c().value, c().value, c().value, c().value] },
      uAmbC: c(), uKeyC: c(), uKeyDir: { value: V(0, 1, 0) }, uWave: f(1), uGlit: f(1), uBeamA: f(0), uBeamP: { value: V() }, uBeamD: { value: V(1, 0, 0) },
      uBeamC: c(), uStarRot: f(0), uWet: f(0),
    };
    scene.add(this.hemi, this.key, this.key.target, this.fill);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(2048, 2048);
    this.key.shadow.radius = 5;
    this.key.shadow.bias = -0.0006;
    this.key.shadow.normalBias = 0.04;
    this.sky = new THREE.Mesh(
      new THREE.SphereGeometry(900, 40, 24),
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, uniforms: this.u,
        vertexShader: `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
        fragmentShader: `varying vec3 vD;uniform float uTime,uStars,uCloud,uMilky,uStarRot;uniform vec3 uCloudLit,uCloudDark,uFlash;${NOISE}${SKY}
void main(){vec3 rd=normalize(vD);vec3 c=skyBase(rd);
 if(uStars>.01){float sr=sin(uStarRot),cr=cos(uStarRot);vec3 q=vec3(rd.x*cr-rd.y*sr,rd.x*sr+rd.y*cr,rd.z);
  vec2 g=vec2(atan(q.x,-q.z)*1.4,asin(clamp(q.y,-1.,1.))*1.6);float st=0.;vec3 sc=vec3(0);
  for(int k=0;k<3;k++){float s=22.+float(k)*21.;vec2 p=g*s;vec2 id=floor(p);vec2 r=h22(id+float(k)*31.);vec2 d=fract(p)-.15-.7*r;
   float m=step(.70-uStars*.10,h21(id+7.7));float tw=.6+.4*sin(uTime*(1.+3.*r.x)+r.y*40.);float sz=.020+.055*pow(r.y,7.);
   float v=m*tw*smoothstep(sz*2.2,0.,length(d));sc+=v*mix(vec3(1.,.86,.72),vec3(.72,.84,1.),r.x)*(1.8-float(k)*.4);}
  float band=exp(-pow((g.y*.8-g.x*.55-.35)*2.1,2.));float n=fbm(g*3.4+3.);
  vec3 mw=mix(vec3(.20,.24,.62),vec3(.92,.58,.78),n)*band*pow(n,1.6)*uMilky*1.6;mw+=band*uMilky*.10*vec3(.3,.45,1.);
  c+=(sc*uStars+mw)*smoothstep(-.02,.22,rd.y);}
 float s=dot(rd,uSunDir);float dc=smoothstep(uDiscSize,mix(uDiscSize,1.,.16),s);c+=uSunCol*dc*uDisc;
 if(uCloud>.01&&rd.y>-.02){vec2 p=vec2(atan(rd.x,-rd.z)*2.6,rd.y*9.)+vec2(uTime*.006,0.);
  float w=fbm(p*vec2(1.,1.35));float d=smoothstep(.50,.86,w+.10*fbm(p*3.));d*=smoothstep(-.01,.05,rd.y)*smoothstep(.85,.25,rd.y);
  float lit=pow(max(s,0.),3.);vec3 cc=mix(uCloudDark,uCloudLit,clamp(lit*.8+.35*w,0.,1.));c=mix(c,cc,d*uCloud*.8);}
 c+=uFlash*.028*smoothstep(-.1,.5,rd.y);
 gl_FragColor=vec4(c,1.);}`,
      }),
    );
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -10;
    scene.add(this.sky);
  }

  set(m: Mood, focus?: THREE.Vector3, span?: number) {
    this.mood = m;
    const u = this.u;
    if (focus) this.focus.copy(focus);
    if (span) this.span = span;
    u.uTop.value.set(m.top);
    u.uMid.value.set(m.mid);
    u.uHor.value.set(m.hor);
    u.uLow.value.set(m.low);
    u.uSunDir.value.set(...m.sun).normalize();
    u.uSunCol.value.set(m.sunCol).multiplyScalar(m.sunI);
    u.uGlow.value = m.glow * 0.72;
    u.uDisc.value = m.disc * 0.6;
    u.uDiscSize.value = m.discSize;
    u.uFogCol.value.set(m.fog);
    u.uFogSun.value.set(m.fogSun);
    u.uFogD.value = m.fogD;
    u.uRim.value.set(m.rim).multiplyScalar(m.rimI);
    u.uStars.value = m.stars;
    u.uCloud.value = m.cloud;
    u.uCloudLit.value.set(m.cloudLit);
    u.uCloudDark.value.set(m.cloudDark);
    u.uSea.value.set(m.sea);
    u.uShallow.value.set(m.seaShallow);
    this.hemi.color.set(m.sky);
    this.hemi.groundColor.set(m.gnd);
    this.hemi.intensity = m.hemi;
    const kd = u.uKeyDir.value as THREE.Vector3;
    if (this.keyFromSun) {
      kd.set(...m.sun);
      kd.y = Math.max(kd.y, 0.2 * Math.hypot(kd.x, kd.z));
      kd.normalize();
    } else kd.copy(this.keyDir).normalize();
    this.key.color.set(m.keyCol);
    this.key.intensity = m.key;
    this.key.position.copy(this.focus).addScaledVector(kd, 60);
    this.key.target.position.copy(this.focus);
    this.key.shadow.intensity = m.shadow;
    const sc = this.key.shadow.camera;
    if (sc.right !== this.span) {
      sc.left = -this.span;
      sc.right = this.span;
      sc.top = this.span;
      sc.bottom = -this.span;
      sc.near = 1;
      sc.far = 140;
      sc.updateProjectionMatrix();
    }
    this.fill.color.set(m.sky);
    this.fill.intensity = m.hemi * 0.35;
    this.fill.position.copy(this.focus).add(V(-kd.x * 20, 14, -kd.z * 20 + 6));
    this.fill.target = this.key.target;
    u.uAmbC.value.set(m.aAmb).multiplyScalar(0.86 * this.aA);
    u.uKeyC.value.set(m.aKey).multiplyScalar(0.62 * this.aK);
  }

  soft(o: SoftOpts = {}) {
    const m = new THREE.MeshStandardMaterial({
      color: o.color ?? 0xffffff, roughness: o.rough ?? 0.82, metalness: 0, vertexColors: o.vc ?? true, side: o.side ?? THREE.FrontSide,
      emissive: o.emissive ?? 0x000000, emissiveIntensity: o.emI ?? 1, flatShading: !!o.flat,
    });
    const rim = (o.rim ?? 0.6).toFixed(3);
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader
        .replace("#include <common>", `#include <common>\nvarying vec3 vWP;varying vec3 vWN;uniform float uTime,uWind;`)
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
          ${o.wind ? `{vec3 ip=vec3(0.);
          #ifdef USE_INSTANCING
          ip=instanceMatrix[3].xyz;
          #endif
          float wv=sin(uTime*1.7+ip.x*.55+ip.z*.38)+.5*sin(uTime*3.1+ip.x*1.7+ip.z);
          float wk=max(transformed.y,0.);wk*=wk;transformed.x+=wv*wk*${o.wind.toFixed(4)}*uWind;transformed.z+=wv*.4*wk*${o.wind.toFixed(4)}*uWind;}` : ""}`,
        )
        .replace(
          "#include <project_vertex>",
          `#include <project_vertex>
          vec4 wp_=vec4(transformed,1.);vec3 wn_=objectNormal;
          #ifdef USE_INSTANCING
          wp_=instanceMatrix*wp_;wn_=mat3(instanceMatrix)*wn_;
          #endif
          vWP=(modelMatrix*wp_).xyz;vWN=normalize(mat3(modelMatrix)*wn_);`,
        );
      s.fragmentShader = s.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
          varying vec3 vWP;varying vec3 vWN;uniform vec3 uRim,uFlash,uSeason,uSunDir;uniform float uTime,uSnow,uWet;${FOG}${o.caustic || o.wet ? NOISE : ""}`,
        )
        .replace(
          "#include <lights_physical_pars_fragment>",
          THREE.ShaderChunk.lights_physical_pars_fragment.replace(
            "float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",
            "float rawNL = saturate( dot( geometryNormal, directLight.direction ) );float dotNL = saturate( ( dot( geometryNormal, directLight.direction ) + 0.22 ) / 1.22 );",
          ).replace(
            "reflectedLight.directSpecular += irradiance * specularBRDF",
            "reflectedLight.directSpecular += rawNL * directLight.color * specularBRDF",
          ),
        )
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          ${o.season ? `diffuseColor.rgb*=uSeason;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),uSnow*smoothstep(.15,.7,vWN.y));` : ""}`,
        )
        .replace(
          "#include <opaque_fragment>",
          `{vec3 vv=normalize(vViewPosition);float fr=pow(1.-saturate(dot(normal,vv)),3.);
          outgoingLight+=(diffuseColor.rgb*.75+.08)*uRim*fr*${rim}*(.55+.45*vWN.y);
          outgoingLight+=diffuseColor.rgb*uFlash*(.55+.45*vWN.y);
          ${o.caustic ? `vec2 cp=vWP.xz*.55;float ct=uTime*.5;float ca_=0.;for(int i=0;i<3;i++){cp+=vec2(sin(cp.y*1.3+ct+float(i)*1.7),cos(cp.x*1.3-ct*.8+float(i)));ca_+=1./(.18+abs(sin(cp.x+ct)+cos(cp.y)));}
          outgoingLight+=diffuseColor.rgb*vec3(.55,1.,.95)*pow(ca_*.16,2.2)*.8*max(vWN.y,0.);` : ""}
          ${o.wet ? `float pd=smoothstep(.45,.62,fbm(vWP.xz*.55));float rp=0.;for(int i=0;i<3;i++){vec2 rc=vWP.xz*1.7+float(i)*3.7;vec2 ri=floor(rc);float rt=fract(uTime*.9+h21(ri)*7.);float rd_=length(fract(rc)-.3-.4*h22(ri));rp+=smoothstep(.05,.0,abs(rd_-rt*.42))*(1.-rt);}
          outgoingLight*=mix(1.,.72,uWet);outgoingLight+=uWet*uFogCol*(pd*.5+rp*pd*.8+rp*.14)*(.25+fr*1.6);` : ""}
          }
          #include <opaque_fragment>`,
        )
        .replace("#include <fog_fragment>", `gl_FragColor.rgb=applyFog(gl_FragColor.rgb,vWP,cameraPosition,uSunDir);`);
    };
    m.customProgramCacheKey = () => JSON.stringify([o.wind ?? 0, o.season ?? 0, o.caustic ?? 0, o.wet ?? 0, rim]);
    return m;
  }

  /** self-lit surfaces: windows, lanterns, bulbs */
  glow(color: THREE.ColorRepresentation, k = 3) {
    return new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });
  }

  addSea(shores: [number, number, number][] = [], y = 0) {
    const R = 760;
    const g = new THREE.PlaneGeometry(2, 2, 150, 150);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const z = p.getY(i);
      const f = (a: number) => Math.sign(a) * (Math.abs(a) * 0.1 + Math.pow(Math.abs(a), 3) * 0.9) * R;
      p.setXYZ(i, f(x), 0, -f(z));
    }
    const sh = Array.from({ length: 5 }, (_, i) => new THREE.Vector3(...(shores[i] ?? [0, 0, -1])));
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...this.u, uShore: { value: sh }, uOrg: { value: V() } },
      vertexShader: `uniform float uTime,uWave;uniform vec3 uOrg;varying vec3 vW;
void main(){vec3 p=position+vec3(uOrg.x,0.,uOrg.z);float d=length(position.xz);float k=uWave*smoothstep(260.,20.,d);
 p.y+=k*(.10*sin(p.x*.42+uTime*.9)+.08*sin(p.z*.55-uTime*1.1+p.x*.2)+.05*sin((p.x+p.z)*1.1+uTime*1.7));
 vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying vec3 vW;uniform float uTime,uWave,uGlit,uStars,uBeamA;uniform vec3 uSea,uShallow,uFlash,uShore[5],uFP[4],uFC[4],uBeamP,uBeamD,uBeamC;
${NOISE}${SKY}${FOG}
float hgt(vec2 p){float t=uTime;return vn(p*.55+vec2(t*.25,t*.13))*.55+vn(p*1.4-vec2(t*.34,-t*.2))*.28+vn(p*3.6+vec2(-t*.5,t*.6))*.12;}
void main(){vec3 vd=vW-cameraPosition;float L=length(vd);vec3 rd=vd/L;
 float lod=exp(-L*.011);vec2 e=vec2(.12+L*.004,0.);float h=hgt(vW.xz);
 vec3 n=normalize(vec3(-(hgt(vW.xz+e.xy)-h)/e.x*.42*lod*uWave,1.,-(hgt(vW.xz+e.yx)-h)/e.x*.42*lod*uWave));
 float fr=.03+.97*pow(1.-max(dot(n,-rd),0.),4.2);fr=min(fr,.92);
 vec3 r=reflect(rd,n);r.y=abs(r.y)+.012;r=normalize(r);
 vec3 rc=skyBase(r);
 vec3 body=mix(uSea,uShallow,.18+.32*h*lod);
 float shore=0.,foam=0.;for(int i=0;i<5;i++){if(uShore[i].z>0.){float d=length(vW.xz-uShore[i].xy)-uShore[i].z;d+=1.6*(vn(vW.xz*.35)-.5);
  shore=max(shore,exp(-max(d,0.)*.16));float w=sin(d*1.05-uTime*.85+vn(vW.xz*.4)*4.);foam=max(foam,smoothstep(.72,.98,w)*exp(-max(d,0.)*.22)*step(-2.,d)+smoothstep(1.4,.2,d)*.7);}}
 body=mix(body,uShallow,shore*.75);
 vec3 c=mix(body,rc,fr);
 float s=max(dot(r,uSunDir),0.);float gl=pow(s,70.)*.55+pow(s,700.)*3.5;
 vec2 gp=vW.xz*2.6;float spk=step(.93,h21(floor(gp+uTime*vec2(.7,.4))))*smoothstep(.5,.1,length(fract(gp+uTime*vec2(.7,.4))-.5));
 c+=uSunCol*(gl*.55+pow(s,26.)*spk*2.6*lod)*uGlit;
 for(int i=0;i<4;i++){vec3 dl=normalize(uFP[i]-vW);float a=max(dot(r,dl),0.);c+=uFC[i]*(pow(a,34.)*.26+pow(a,260.)*.8);}
 if(uBeamA>.001){vec3 bp=vW-uBeamP;vec2 bd=normalize(uBeamD.xz);float al=dot(bp.xz,bd);float ac=abs(dot(bp.xz,vec2(-bd.y,bd.x)));
  float w=2.5+max(al,0.)*.085;float b=smoothstep(w,0.,ac)*smoothstep(4.,26.,al)*exp(-al*.0032);c+=uBeamC*b*uBeamA*(.30+.9*fr+.8*spk);}
 c=mix(c,mix(uShallow,vec3(1.),.55)*(.35+.65*clamp(dot(uHor,vec3(.33)),0.,1.)),foam*.7);
 c+=uFlash*.06;
 c=applyFog(c,vec3(vW.x,0.,vW.z),cameraPosition,uSunDir);
 float hz=smoothstep(180.,640.,L);c=mix(c,skyBase(normalize(vec3(rd.x,.004,rd.z))),hz);
 gl_FragColor=vec4(c,1.);}`,
    });
    this.sea = new THREE.Mesh(g, mat);
    this.sea.position.y = y;
    this.sea.frustumCulled = false;
    this.sea.onBeforeRender = (_r, _s, cam) => {
      mat.uniforms.uOrg.value.set(cam.position.x, 0, cam.position.z);
      mat.uniformsNeedUpdate = true;
    };
    this.scene.add(this.sea);
    return this.sea;
  }
}
