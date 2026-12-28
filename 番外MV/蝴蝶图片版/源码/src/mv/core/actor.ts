import * as THREE from "three";
import { Atmos, FOG } from "./atmos";
import { V, clamp, hash, ss, TAU } from "./util";
import atlas from "../../assets/atlas.json";

type Who = "whale" | "claude" | "gemini" | "gpt" | "benyu";
const sheetOf = (w: Who) => (w === "whale" || w === "claude" ? w : "friends");
export const tex: Record<string, { map: THREE.Texture; n: THREE.Texture }> = {};

/** clip name -> [frames, fps] */
const CLIPS: Record<Who, Record<string, [string[], number]>> = {
  whale: {
    idle: [["idle_0"], 1], smile: [["nod_2"], 1], bow: [["bow_3"], 1], eat: [["eat_1", "eat_2"], 3.4], crouch: [["hop_0"], 1],
    hop: [["hop_1", "hop_2", "hop_3", "hop_4"], 7], offer: [["point_1", "point_2", "point_4", "point_2"], 2.2], sad: [["sad_1", "sad_2", "sad_4", "sad_2"], 2.2],
    away: [["shake_2", "shake_4"], 0.9], thin: [["spin_1"], 1], side: [["spin_2"], 1], backThin: [["spin_3"], 1], back: [["spin_4"], 1],
    wow: [["surprise_1", "surprise_3"], 5], right: [["sway_1"], 1], left: [["sway_5"], 1], wave: [["wave_0", "wave_1", "wave_2", "wave_3", "wave_2", "wave_1"], 8],
  },
  claude: {
    idle: [["idle_0"], 1], smile: [["curtsy_1"], 1], curtsy: [["curtsy_2", "curtsy_4"], 1.3], crouch: [["hop_0"], 1],
    hop: [["hop_1", "hop_2", "hop_3", "hop_5"], 7], lookL: [["lookaround_0", "lookaround_1"], 1.1], lookR: [["lookaround_4", "lookaround_5"], 1.1],
    heart: [["nod_2", "nod_3"], 1.3], read: [["read_1", "read_3", "read_5"], 1.1], sad: [["sad_1", "sad_2", "sad_3", "sad_5"], 2], away: [["shake_2", "shake_4"], 0.9],
    shy: [["tilt_1", "tilt_2", "tilt_3"], 1.2],
  },
  gemini: {
    idle: [["gemini_idle_0"], 1], hop: [["gemini_hop_1", "gemini_hop_2", "gemini_hop_3", "gemini_hop_4"], 7], idea: [["gemini_choose_8"], 1],
    look: [["gemini_lookaround_4"], 1], wink: [["gemini_nod_1"], 1],
  },
  gpt: {
    idle: [["gpt_float_0"], 1], smile: [["gpt_float_5"], 1], thumb: [["gpt_nod_1", "gpt_nod_3"], 2], think: [["gpt_tilt_1"], 1],
    fly: [["gpt_hover_0", "gpt_hover_1", "gpt_hover_2", "gpt_hover_3"], 8],
  },
  benyu: { idle: [["benyu_x"], 1] },
};
const BLINK: Partial<Record<Who, string>> = { whale: "idle_5", claude: "idle_5", gemini: "gemini_idle_3" };

export interface Pose {
  x?: number; y?: number; z?: number;
  clip?: string;
  /** timed performance: [time, clip] */
  keys?: [number, string][];
  flip?: boolean; s?: number; yaw?: number; roll?: number; lean?: number; head?: number; sq?: number;
  /** steps per second; 0 = standing */
  walk?: number;
  wind?: number; ground?: number | null; lit?: number; fill?: number; gray?: number; seed?: number; free?: boolean; glowIn?: number;
}

const VERT = /* glsl */ `
attribute float side;uniform sampler2D uN;uniform vec4 uFr;uniform float uFlip,uThick,uTime,uH,uBreath,uHead,uLean,uSq,uGust,uStepP,uStepA;
varying vec2 vA;varying vec3 vWP;varying float vSide;varying float vY;
void main(){
 vec2 a=vec2(mix(uv.x,1.-uv.x,uFlip),uv.y);vA=a;vSide=side;
 vec4 nh=texture2D(uN,uFr.xy+a*uFr.zw);vec3 p=position;float yn=clamp(p.y/uH,0.,1.15);vY=yn;
 p.z=side*nh.b*uThick*(side<0.?.7:1.);
 float leg=smoothstep(.22,.05,yn),lr=smoothstep(-.02,.02,p.x),sp=sin(uStepP),cp=cos(uStepP);
 p.y+=leg*uStepA*mix(max(0.,sp),max(0.,-sp),lr);p.z+=leg*uStepA*1.3*mix(cp,-cp,lr);
 p.y+=uBreath*.012*smoothstep(.15,.9,yn);p.x*=1.+uBreath*.006*smoothstep(.3,.5,yn);
 // hair only: the head core stays rigid, strands bend by their distance from it
 float side=smoothstep(.225,.315,abs(p.x))*smoothstep(.40,.55,yn);
 float crown=smoothstep(.87,.95,yn);
 float tip=clamp(side+crown,0.,1.);
 float hdist=length(vec2(p.x*1.25,p.y-1.17));
 p.x+=uGust*tip*.024*(sin(uTime*2.1+hdist*6.)+.45);
 p.y+=uGust*tip*.013*sin(uTime*1.8+hdist*4.5);
 p.z+=uGust*tip*.018*sin(uTime*2.6+hdist*5.);
 float cloth=smoothstep(.20,.34,abs(p.x))*smoothstep(.08,.22,yn)*(1.-smoothstep(.34,.50,yn));
 p.x+=uGust*cloth*.010*sin(uTime*1.6+p.y*3.);
 float hd=smoothstep(.40,.60,yn);vec2 q=vec2(p.x,p.y-.50*uH);float an=uHead*hd;q=mat2(cos(an),sin(an),-sin(an),cos(an))*q;p.xy=vec2(q.x,q.y+.50*uH);
 p.x+=uLean*yn*yn*.55;
 float sqh=1.-.62*smoothstep(.58,.78,yn);
 p.y*=1.+uSq*sqh;p.x*=1.-uSq*.48*sqh;
 vec4 w=modelMatrix*vec4(p,1.);vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;

const FRAG = /* glsl */ `
uniform sampler2D uMap,uN;uniform vec4 uFr,uFr2;uniform float uMix,uFlip,uGray,uLit,uFade,uFill;uniform mat3 uRot;
uniform vec3 uAmbC,uKeyC,uKeyDir,uRim,uFlash,uSunDir;uniform vec4 uPL[2];uniform vec3 uPC[2];
varying vec2 vA;varying vec3 vWP;varying float vSide;varying float vY;${FOG}
void main(){
 vec4 c=texture2D(uMap,uFr.xy+vA*uFr.zw);vec4 m=texture2D(uN,uFr.xy+vA*uFr.zw);
 if(uMix>.001){vec4 c2=texture2D(uMap,uFr2.xy+vA*uFr2.zw);vec4 m2=texture2D(uN,uFr2.xy+vA*uFr2.zw);
  float al=mix(c.a,c2.a,uMix);c.rgb=mix(c.rgb*c.a,c2.rgb*c2.a,uMix)/max(al,1e-3);c.a=al;m=mix(m,m2,uMix);}
 float a=c.a;a=clamp((a-.42)/max(fwidth(a)*1.4,.04)+.5,0.,1.);if(a<.04)discard;
 vec2 nx=m.rg*2.-1.;nx.x*=mix(1.,-1.,uFlip);nx*=.86;vec3 n=vec3(nx,sqrt(max(.03,1.-dot(nx,nx)))*vSide);n=normalize(uRot*n);
 vec3 v=normalize(cameraPosition-vWP);vec3 alb=c.rgb;if(vSide<0.)alb*=.55;
 float l0=dot(alb,vec3(.3,.59,.11));alb=mix(alb,vec3(l0),uGray);
 float nl=dot(n,uKeyDir);float w=smoothstep(-.85,.9,nl);
 vec3 L=uAmbC*(.80+.20*n.y)+uKeyC*w*w+uFlash*(.17+.20*n.y+.14*n.z);
 L*=mix(.80,1.,smoothstep(-.02,.30,vY));
 vec3 o=alb*L*uLit;
 for(int i=0;i<2;i++){vec3 d=uPL[i].xyz-vWP;float r2=dot(d,d)/max(uPL[i].w*uPL[i].w,1e-4);float at=1./(1.+r2*3.5)*smoothstep(4.,0.,r2);o+=alb*uPC[i]*at*(.35+.65*smoothstep(-.5,.9,dot(n,normalize(d))));}
 float fr=pow(1.-max(dot(n,v),0.),2.6);float rl=smoothstep(-.55,.75,dot(n,uKeyDir));
 o+=uRim*fr*(.10+.62*rl)*(.30+alb);
 o+=alb*uFill*(uAmbC*.6+.4)*smoothstep(-.1,1.,dot(n,v));vec3 h=normalize(uKeyDir+v);o+=uKeyC*pow(max(dot(n,h),0.),18.)*.09;
 o=applyFog(o,vWP,cameraPosition,uSunDir);
 gl_FragColor=vec4(o,a*uFade);}`;

const DEPTH_FRAG = `uniform sampler2D uMap;uniform vec4 uFr;varying vec2 vA;void main(){if(texture2D(uMap,uFr.xy+vA*uFr.zw).a<.5)discard;gl_FragColor=vec4(1.);}`;

const geoCache: Record<string, THREE.BufferGeometry> = {};
function puffGeo(w: number, h: number, base: number) {
  const key = `${w}|${h}`;
  if (geoCache[key]) return geoCache[key];
  const NX = 46;
  const NY = 62;
  const pos: number[] = [];
  const uv: number[] = [];
  const sd: number[] = [];
  const idx: number[] = [];
  for (const s of [1, -1]) {
    const o = pos.length / 3;
    for (let j = 0; j <= NY; j++)
      for (let i = 0; i <= NX; i++) {
        pos.push((i / NX - 0.5) * w, (j / NY) * h - base, 0);
        uv.push(i / NX, j / NY);
        sd.push(s);
      }
    for (let j = 0; j < NY; j++)
      for (let i = 0; i < NX; i++) {
        const a = o + j * (NX + 1) + i;
        const b = a + 1;
        const c = a + NX + 1;
        const d = c + 1;
        if (s > 0) idx.push(a, b, d, a, d, c);
        else idx.push(a, d, b, a, c, d);
      }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("side", new THREE.Float32BufferAttribute(sd, 1));
  g.setIndex(idx);
  return (geoCache[key] = g);
}

let blobTex: THREE.Texture | null = null;
export function blob() {
  if (blobTex) return blobTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return (blobTex = new THREE.CanvasTexture(c));
}

export class Actor {
  /** walk phase from time and pace; the film ties it to the beat */
  static stride: (t: number, w: number) => number = (t, w) => t * w * TAU;
  g = new THREE.Group();
  mesh: THREE.Mesh;
  shadow: THREE.Mesh;
  /** local space for things held in the hands */
  hand = new THREE.Group();
  u: Record<string, THREE.IUniform>;
  private meta: any;
  height: number;

  constructor(
    public who: Who,
    public atm: Atmos,
  ) {
    const m = (this.meta = (atlas as any)[sheetOf(who)]);
    const k = 1.6 / m.ref;
    const t = tex[sheetOf(who)];
    this.height = 1.6;
    this.u = {
      ...atm.u, uMap: { value: t.map }, uN: { value: t.n }, uFr: { value: new THREE.Vector4() }, uFr2: { value: new THREE.Vector4() }, uMix: { value: 0 },
      uFlip: { value: 0 }, uThick: { value: 0.3 }, uH: { value: 1.6 }, uBreath: { value: 0 }, uHead: { value: 0 }, uLean: { value: 0 }, uSq: { value: 0 },
      uGust: { value: 1 }, uStepP: { value: 0 }, uStepA: { value: 0 }, uGray: { value: 0 }, uLit: { value: 1 }, uFade: { value: 1 }, uFill: { value: 0.17 }, uRot: { value: new THREE.Matrix3() },
      uPL: { value: [new THREE.Vector4(0, -99, 0, 1), new THREE.Vector4(0, -99, 0, 1)] }, uPC: { value: [new THREE.Color(0), new THREE.Color(0)] },
    };
    const geo = puffGeo(m.cw * k, m.ch * k, 8 * k);
    const mat = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide });
    mat.alphaToCoverage = true;
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: VERT, fragmentShader: DEPTH_FRAG, side: THREE.DoubleSide });
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: blob(), color: 0x0a0c22, transparent: true, opacity: 0.55, depthWrite: false, alphaMap: blob() }),
    );
    this.shadow.renderOrder = 2;
    this.g.add(this.mesh, this.hand);
    atm.scene.add(this.g, this.shadow);
    this.hide();
  }
  hide() {
    this.g.visible = false;
    this.shadow.visible = false;
  }
  private frame(name: string, out: THREE.Vector4) {
    const m = this.meta;
    const i = m.frames[name] ?? 0;
    const c = i % m.cols;
    const r = Math.floor(i / m.cols);
    out.set((c * m.cw) / m.w, 1 - ((r + 1) * m.ch) / m.h, m.cw / m.w, m.ch / m.h);
  }
  private clipFrames(clip: string, t: number, seed: number): [string, string, number] {
    const c = CLIPS[this.who][clip] ?? CLIPS[this.who].idle;
    if (c[0].length === 1) {
      if (clip === "idle" && BLINK[this.who]) {
        const p = 2.7 + hash(seed) * 1.6;
        const k = (t + seed * 1.7) % p;
        if (k < 0.14) return [BLINK[this.who]!, BLINK[this.who]!, 0];
      }
      return [c[0][0], c[0][0], 0];
    }
    const x = Math.max(0, t) * c[1];
    const i = Math.floor(x);
    return [c[0][i % c[0].length], c[0][(i + 1) % c[0].length], ss(0.62, 1, x - i)];
  }
  /** soft lights attached to jars, lanterns etc. */
  light(i: 0 | 1, p: THREE.Vector3 | null, col?: THREE.ColorRepresentation, k = 1, r = 2) {
    const c = this.u.uPC.value[i] as THREE.Color;
    if (!p) c.setRGB(0, 0, 0);
    else {
      c.set(col!).multiplyScalar(k);
      this.u.uPL.value[i].set(p.x, p.y, p.z, r);
    }
  }
  show(t: number, cam: THREE.Camera, p: Pose) {
    const u = this.u;
    const seed = p.seed ?? (this.who === "whale" ? 3 : 1);
    this.g.visible = true;
    let clip = p.clip ?? "idle";
    let since = 9;
    let prev = clip;
    let ct = t;
    if (p.keys) {
      for (let i = 0; i < p.keys.length; i++)
        if (t >= p.keys[i][0]) {
          prev = i ? p.keys[i - 1][1] : p.keys[i][1];
          clip = p.keys[i][1];
          since = i ? t - p.keys[i][0] : 9;
          ct = t - p.keys[i][0];
        }
    }
    const [a, b, k] = this.clipFrames(clip, ct, seed);
    if (since < 0.1 && prev !== clip) {
      this.frame(this.clipFrames(prev, t, seed)[0], u.uFr.value);
      this.frame(a, u.uFr2.value);
      u.uMix.value = ss(0, 0.1, since);
    } else {
      this.frame(a, u.uFr.value);
      this.frame(b, u.uFr2.value);
      u.uMix.value = k;
    }
    const pop = since < 0.9 ? -0.075 * Math.exp(-since * 7) * Math.cos(since * 19) : 0;
    const s = p.s ?? 1;
    const w = p.walk ?? 0;
    const ph = w ? Actor.stride(t, w) : 0;
    const bob = w ? Math.abs(Math.sin(ph)) * (w > 1.9 ? 0.05 : 0.026) * s : 0;
    this.g.position.set(p.x ?? 0, (p.y ?? 0) + bob, p.z ?? 0);
    this.g.scale.setScalar(s);
    const dx = cam.position.x - this.g.position.x;
    const dz = cam.position.z - this.g.position.z;
    const dy = cam.position.y - (this.g.position.y + 0.8 * s);
    const yaw = p.free ? 0 : Math.atan2(dx, dz);
    const pitch = clamp(Math.atan2(dy, Math.hypot(dx, dz)), -0.7, 0.9);
    this.g.rotation.set(p.free ? 0 : -pitch * 0.42, yaw + (p.yaw ?? 0), (p.roll ?? 0) + (w ? Math.sin(ph) * 0.045 : 0), "YXZ");
    this.g.updateMatrixWorld();
    u.uRot.value.setFromMatrix4(this.g.matrixWorld);
    const e = u.uRot.value.elements;
    for (let i = 0; i < 9; i++) e[i] /= s;
    u.uFlip.value = p.flip ? 1 : 0;
    u.uBreath.value = Math.sin(t * 2.1 + seed * 2.4);
    u.uHead.value = (p.head ?? 0) + Math.sin(t * 0.9 + seed * 5) * 0.018;
    u.uLean.value = p.lean ?? 0;
    u.uSq.value = (p.sq ?? 0) + pop;
    u.uGust.value = p.wind ?? 0.8;
    u.uStepP.value = ph;
    u.uStepA.value = w ? (w > 1.9 ? 0.1 : 0.07) : 0;
    u.uGray.value = p.gray ?? 0;
    u.uLit.value = p.lit ?? 1;
    u.uFill.value = p.fill ?? 0.17;
    const gr = p.ground === undefined ? 0 : p.ground;
    this.shadow.visible = gr !== null;
    if (gr !== null) {
      const h = Math.max(0, this.g.position.y - gr);
      const q = 1 / (1 + h * 1.4);
      this.shadow.position.set(this.g.position.x, gr + 0.015, this.g.position.z);
      this.shadow.scale.set(1.25 * s * (0.7 + 0.3 / q), 1, 0.72 * s * (0.7 + 0.3 / q));
      (this.shadow.material as THREE.MeshBasicMaterial).opacity = 0.62 * q * q;
    }
    return this;
  }
  headPos(o = V()) {
    return o.set(0, 1.12, 0.2).applyMatrix4(this.g.matrixWorld);
  }
}
