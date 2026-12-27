// 成片引擎：镜头调度、转场、后期（辉光 / 体积光 / 移轴 / 调色 / 选择性褪色）、手写歌词
import * as THREE from "three";
import { PRE, TAU, back, clamp, hash, pulse, ss, Motes } from "./core";
import { loadCast, syncChars } from "./chars";
import { drawOpening } from "./openingOverlay";
import lyrics from "./lyrics.json";
import longUrl from "../assets/long.woff2?inline";
import zcoolUrl from "../assets/zcool.woff2?inline";

export type Post = {
  sat: number; sel: number; tint: [number, number, number]; flash: number; dark: number; vig: number; bar: number;
  bloom: number; god: number; sun: [number, number]; blur: number; tilt: number; ca: number; drops: number; warm: number; paper: number; lyric: number; contrast: number;
};
const P0: Post = { sat: 1.06, sel: 0, tint: [1, 1, 1], flash: 0, dark: 0, vig: 0.32, bar: 0, bloom: 0.55, god: 0, sun: [0.5, 0.8], blur: 0, tilt: 0, ca: 0.0012, drops: 0, warm: 0, paper: 0.5, lyric: 1, contrast: 1 };

export type Ctx = { t: number; lt: number; u: number; dur: number; cam: THREE.PerspectiveCamera; p: Post };
export type Shot = {
  id: string; a: number; b?: number;
  scene: () => THREE.Scene;
  draw: (c: Ctx) => void;
  tr?: [Trans, number];
};
export type Trans = "fade" | "fly" | "tear" | "ink" | "whip" | "white" | "page" | "zoom" | "drop" | "shatter";
const TR: Trans[] = ["fade", "fly", "tear", "ink", "whip", "white", "page", "zoom", "drop", "shatter"];

const QUAD = `varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const N = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`;

type LineStyle = { x: number; y: number; s?: number; col?: string; al?: "l" | "r" | "c"; hide?: boolean; ink?: boolean; row?: number };
// 每句歌词单独构图：避开主体，和镜头运动方向呼应
const LS: LineStyle[] = [
  { x: 0.07, y: 0.72 }, { x: 0.07, y: 0.17 }, { x: 0.93, y: 0.2, al: "r" }, { x: 0.07, y: 0.2 },
  { x: 0.07, y: 0.24 }, { x: 0.93, y: 0.72, al: "r" }, { x: 0.07, y: 0.76 }, { x: 0.93, y: 0.24, al: "r" }, { x: 0.93, y: 0.3, al: "r" }, { x: 0.07, y: 0.78 },
  { x: 0.07, y: 0.2 }, { x: 0.93, y: 0.76, al: "r" }, { x: 0.07, y: 0.16 }, { x: 0.94, y: 0.14, al: "r" }, { x: 0.07, y: 0.84 },
  { x: 0.93, y: 0.24, al: "r" }, { x: 0.07, y: 0.74 }, { x: 0.93, y: 0.22, al: "r" }, { x: 0.07, y: 0.2 }, { x: 0.93, y: 0.86, al: "r" }, { x: 0.07, y: 0.15 },
  { x: 0.07, y: 0.2 }, { x: 0.93, y: 0.2, al: "r" }, { x: 0.07, y: 0.18 }, { x: 0.94, y: 0.9, al: "r" },
  { x: 0.07, y: 0.24 }, { x: 0.93, y: 0.24, al: "r" }, { x: 0.07, y: 0.2 }, { x: 0.5, y: 0.87, al: "c" }, { x: 0.93, y: 0.22, al: "r" }, { x: 0.07, y: 0.78 }, { x: 0.93, y: 0.22, al: "r" },
  { x: 0.07, y: 0.2 }, { x: 0.93, y: 0.9, al: "r" }, { x: 0.07, y: 0.22 }, { x: 0.93, y: 0.86, al: "r" },
];

export class Film {
  r: THREE.WebGLRenderer;
  cam: THREE.PerspectiveCamera;
  camB: THREE.PerspectiveCamera;
  rA: THREE.WebGLRenderTarget; rB: THREE.WebGLRenderTarget; rM: THREE.WebGLRenderTarget;
  q1: THREE.WebGLRenderTarget; q2: THREE.WebGLRenderTarget; b1: THREE.WebGLRenderTarget; b2: THREE.WebGLRenderTarget;
  fs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  fsS = new THREE.Scene();
  fsC = new THREE.Camera();
  mMix: THREE.ShaderMaterial; mDown: THREE.ShaderMaterial; mBlur: THREE.ShaderMaterial; mFin: THREE.ShaderMaterial;
  lc: HTMLCanvasElement; lg: CanvasRenderingContext2D; lt: THREE.CanvasTexture; lyricLive = true;
  overlay?: (g: CanvasRenderingContext2D, t: number, W: number, H: number) => boolean;
  private lastRenderedTime: number | null = null;
  constructor(public canvas: HTMLCanvasElement, public W: number, public H: number, public shots: Shot[], public duration: number) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: true });
    this.r.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.r.setPixelRatio(1);
    this.r.setSize(W, H, false);
    this.r.autoClear = false;
    this.cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 400);
    this.camB = new THREE.PerspectiveCamera(40, W / H, 0.05, 400);
    const rt = (w: number, h: number, s = 0, d = false) => new THREE.WebGLRenderTarget(Math.round(w), Math.round(h), { samples: s, depthBuffer: d, type: s ? THREE.HalfFloatType : THREE.UnsignedByteType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.rA = rt(W, H, 4, true); this.rB = rt(W, H, 4, true); this.rM = rt(W, H);
    this.q1 = rt(W / 4, H / 4); this.q2 = rt(W / 4, H / 4); this.b1 = rt(W / 4, H / 4); this.b2 = rt(W / 4, H / 4);
    this.fs.frustumCulled = false;
    this.fsS.add(this.fs);
    Motes.H.value = H;
    this.lc = document.createElement("canvas"); this.lc.width = W; this.lc.height = H;
    this.lg = this.lc.getContext("2d")!;
    this.lt = new THREE.CanvasTexture(this.lc); this.lt.generateMipmaps = false; this.lt.minFilter = THREE.LinearFilter; this.lt.premultiplyAlpha = true;
    const sm = (f: string, u: any) => new THREE.ShaderMaterial({ vertexShader: QUAD, fragmentShader: `varying vec2 vU;` + N + f, uniforms: u, depthTest: false, depthWrite: false });
    const asp = W / H;
    this.mMix = sm(`uniform sampler2D A,B;uniform float k,asp;uniform int ty;
    float wing(vec2 p){p.x=abs(p.x);vec2 a=p-vec2(.27,.17);float c=cos(.62),s=sin(.62);a=mat2(c,-s,s,c)*a;float d=length(a*vec2(.78,1.45))-.235;vec2 b=p-vec2(.17,-.16);b=mat2(.8,.6,-.6,.8)*b;float e=length(b*vec2(1.,1.35))-.165;return min(d,e);}
    vec2 ctr(vec2 i){return i+.5+(vec2(h21(i+3.7),h21(i+9.1))-.5)*.8;}
    vec2 cell(vec2 p){vec2 b=floor(p),r=b;float m=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=b+vec2(x,y);vec2 e=ctr(i)-p;float d=dot(e,e);if(d<m){m=d;r=i;}}return r;}
    void main(){vec2 u=vU;vec2 c=(u-.5)*vec2(asp,1.);vec3 o;float n=fbm(u*vec2(asp,1.)*7.);
    if(ty==0){o=mix(texture2D(A,u).rgb,texture2D(B,u).rgb,smoothstep(0.,1.,k));}
    else if(ty==1){float e=k*k*k*6.+k*.35;float a=(1.-k)*.5;mat2 r=mat2(cos(a),-sin(a),sin(a),cos(a));float d=wing(r*c/max(e,.001))*e;d=k<.02?1.:d;d+=(n-.5)*.02;
      vec3 b=texture2D(B,u).rgb;vec3 aa=texture2D(A,u).rgb;aa*=1.-.5*smoothstep(.12,.0,d);o=mix(aa,b,smoothstep(.003,-.003,d));o=mix(o,vec3(1.,.55,.15),smoothstep(.022,.016,d)*smoothstep(-.004,.0,d));}
    else if(ty==2){float l=dot(c,vec2(.92,.39));float ed=mix(-1.25,1.25,k);float d=l-ed+(fbm(c*5.+3.)-.5)*.16+(vn(c*60.)-.5)*.014;
      vec3 a=texture2D(A,u+vec2(k*.03,0.)).rgb;vec3 b=texture2D(B,u).rgb;b*=1.;a*=1.;float rim=.035+.03*vn(c*9.);
      o=d<0.?b:(d<rim?vec3(.98,.965,.93)-.1*vn(c*90.):a);if(d<0.)o*=1.-.45*smoothstep(-.09,0.,d);}
    else if(ty==3){float d=length(c)*.75+(n-.5)*.9;float e=mix(-.55,1.5,k);float m=smoothstep(e+.03,e-.03,d);vec3 a=texture2D(A,u).rgb;float w=smoothstep(e+.16,e,d)*(1.-m);a=mix(a,a*vec3(.55,.62,.85),w);o=mix(a,texture2D(B,u).rgb,m);}
    else if(ty==4){float s=k<.5?4.*k*k*k:1.-pow(-2.*k+2.,3.)/2.;float bl=.16*sin(k*3.1416);o=vec3(0.);for(int i=0;i<12;i++){float x=u.x+s+((float(i)+h21(u*611.)-.5)/11.-.5)*bl;o+=x<1.?texture2D(A,vec2(x,u.y)).rgb:texture2D(B,vec2(x-1.,u.y)).rgb;}o/=12.;}
    else if(ty==5){vec3 a=texture2D(A,u).rgb,b=texture2D(B,u).rgb;float hit=sin(k*3.14159265);o=mix(a,b,smoothstep(0.,1.,k));o=mix(o,vec3(1.,.985,.95),hit*hit*.28);}
    else if(ty==6){float ed=mix(1.25,-.45,k*k*(3.-2.*k));float w=.42*sin(k*3.1416)+.02;float x=u.x+(u.y-.5)*.16*sin(k*3.1416);
      vec3 b=texture2D(B,u).rgb;if(x<ed)o=texture2D(A,u).rgb*(1.-.28*smoothstep(ed-.12,ed,x)*0.6);else if(x<ed+w){float f=(x-ed)/w;float cy=asin(clamp(f*2.-1.,-1.,1.))/3.1416+.5;o=mix(vec3(.99,.97,.92),texture2D(A,vec2(clamp(ed-cy*w,0.,1.),u.y)).rgb,.14);o*=.72+.34*sin(f*3.1416);}
      else o=b*(1.-.5*smoothstep(ed+w+.14,ed+w,x));}
    else if(ty==7){float s=k*k*(3.-2.*k);o=vec3(0.);for(int i=0;i<10;i++){float j=(float(i)+h21(u*611.)-.5)/9.*.16*sin(k*3.1416);vec3 a=texture2D(A,.5+(u-.5)*(1.-s*.75-j)).rgb;vec3 b=texture2D(B,.5+(u-.5)*(1.55-.55*s-j)).rgb;vec2 q=abs((u-.5)*(1.55-.55*s-j));o+=mix(a,b,smoothstep(.35,.65,k));}o/=10.;}
    else if(ty==9){
      // 屏幕碎裂：每块玻璃带着上一镜的画面旋转、缩小、向外飞散
      o=texture2D(B,u).rgb;vec2 p=u*vec2(asp,1.)*6.;vec2 b0=floor(p);
      for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 i=b0+vec2(x,y);vec2 g=ctr(i);vec2 dir=g-vec2(asp,1.)*3.;float r=h21(i+1.3);
        float q=clamp(k*1.25-length(dir)*.035-r*.05,0.,1.);float s=max(1.-q*q*.95-.02*step(.001,k),.02);float a=(r-.5)*5.*q*q;
        vec2 e=p-g-dir*q*.32-vec2(0.,-1.4)*q*q;e=mat2(cos(a),-sin(a),sin(a),cos(a))*e/s;vec2 w=g+e;vec2 id=cell(w);
        if(id==i&&q<.97){vec2 z=w/6./vec2(asp,1.);vec3 v=texture2D(A,clamp(z,0.,1.)).rgb;float ed=length(e);v=mix(v,vec3(.9,.96,1.),.12+.35*smoothstep(.3,.75,ed)*r);o=v*(1.-.25*q);}}
    }
    else {float d=length(c);float w=k*1.5;float g=(d-w);float rp=exp(-abs(g)*9.)*sin(g*42.)*.035*(1.-k);vec2 uu=u+normalize(c+1e-4)*rp/vec2(asp,1.);o=mix(texture2D(A,uu).rgb,texture2D(B,uu).rgb,smoothstep(.02,-.02,g+(n-.5)*.12));}
    gl_FragColor=vec4(o,1.);}`, { A: { value: null }, B: { value: null }, k: { value: 0 }, asp: { value: asp }, ty: { value: 0 } });
    this.mDown = sm(`uniform sampler2D A;uniform float th;uniform vec2 px;void main(){vec3 c=(texture2D(A,vU+px*vec2(-1,-1)).rgb+texture2D(A,vU+px*vec2(1,-1)).rgb+texture2D(A,vU+px*vec2(-1,1)).rgb+texture2D(A,vU+px).rgb)*.25;if(th>0.){float l=dot(max(c,vec3(0.)),vec3(.2126,.7152,.0722));float knee=.16;float soft=clamp(l-th+knee,0.,2.*knee);soft=soft*soft/(4.*knee);float energy=max(l-th,soft);c*=energy/max(l,.0001);}gl_FragColor=vec4(c,1.);}`, { A: { value: null }, th: { value: 0 }, px: { value: new THREE.Vector2(1 / W, 1 / H) } });
    this.mBlur = sm(`uniform sampler2D A;uniform vec2 d;void main(){vec3 c=texture2D(A,vU).rgb*.227;c+=(texture2D(A,vU+d*1.385).rgb+texture2D(A,vU-d*1.385).rgb)*.316;c+=(texture2D(A,vU+d*3.23).rgb+texture2D(A,vU-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}`, { A: { value: null }, d: { value: new THREE.Vector2() } });
    this.mFin = sm(`uniform sampler2D A,Bl,Go,L;uniform float sat,sel,flash,dark,vig,bar,bloom,god,blur,tilt,ca,drops,warm,paper,lyric,contrast,time,asp;uniform vec3 tint;uniform vec2 sun;
    void main(){vec2 u=vU;vec2 c=(u-.5)*vec2(asp,1.);
    float dm=0.;if(drops>0.){for(int i=0;i<2;i++){float sc=i==0?7.:13.;vec2 q=u*vec2(asp,1.)*sc;q.y+=time*(i==0?.22:.1);vec2 id=floor(q);vec2 f=fract(q)-.5;float r=h21(id+float(i)*9.);vec2 o=(vec2(h21(id+2.),h21(id+5.))-.5)*.5;float l=length(f-o)/(.12+.13*r);float on=step(.72,r)*smoothstep(1.,.85,l);u+=on*(f-o)*l*.22*drops;dm+=on*(.5-l*.5);}}
    vec2 e=(u-.5)*dot(c,c);vec3 a;a.r=texture2D(A,u-e*ca*6.).r;a.g=texture2D(A,u).g;a.b=texture2D(A,u+e*ca*6.).b;
    vec3 bl=texture2D(Bl,u).rgb;float td=clamp(blur+tilt*smoothstep(.2,.5,abs(u.y-.46)),0.,1.);a=mix(a,bl,td);
    vec3 g=texture2D(Go,u).rgb;vec3 room=1.-clamp(a,0.,1.)*.65;a+=min(g,vec3(1.25))*bloom*.3*room;
    if(god>0.){vec3 s=vec3(0.);vec2 dl=(sun-u)/14.;vec2 p=u+dl*h21(u*431.+time);float w=1.;for(int i=0;i<13;i++){s+=texture2D(Go,p).rgb*w;w*=.93;p+=dl;}a+=s/11.*god*.45*room;}
    a+=dm*.12*drops;
    float lu=dot(a,vec3(.3,.59,.11));float k=1.;
    if(sel>0.){
      float mx=max(a.r,max(a.g,a.b)),mn=min(a.r,min(a.g,a.b)),cs=(mx-mn)/max(mx,.001);
      float o=smoothstep(.20,.42,a.r-a.b)*smoothstep(-.04,.1,a.r-a.g+.06)*smoothstep(.25,.45,a.r);
      float bl=smoothstep(.17,.30,a.b-a.r)*smoothstep(.34,.52,cs)*smoothstep(.16,.30,a.b);
      k=max(o,bl);
    }
    vec3 gy=vec3(lu)*vec3(.97,.99,1.05);a=mix(gy,a,mix(sat,max(sat*.28,k*1.08),sel));
    a=(a-.5)*contrast+.5;a*=tint;a+=warm*vec3(.09,.03,-.06);
    float peak=max(a.r,max(a.g,a.b));float over=max(0.,peak-.85);float shoulder=.85+over/(1.+over/.15);a*=peak>.85?shoulder/peak:1.;
    a=clamp(a,0.,1.);a=mix(a,a*a*(3.-2.*a),.18);
    float gr=vn(vU*vec2(asp,1.)*420.)*.6+vn(vU*vec2(asp,1.)*150.+7.)*.4;a*=1.+(gr-.5)*.09*paper;a+=(h21(vU*917.+fract(time)*3.7)-.5)*.022;
    a*=1.-vig*smoothstep(.35,1.05,length(c*vec2(.85,1.)));
    a=mix(a,vec3(1.,.99,.965),clamp(flash,0.,1.)*.28);a*=1.-dark;
    float br=step(bar,vU.y)*step(vU.y,1.-bar);a*=br;
    vec4 l=texture2D(L,vU);a=mix(a,a*(1.-l.a)+l.rgb,lyric);
    gl_FragColor=vec4(a,1.);}`, {
      A: { value: null }, Bl: { value: null }, Go: { value: null }, L: { value: this.lt }, asp: { value: asp }, time: { value: 0 }, tint: { value: new THREE.Vector3(1, 1, 1) }, sun: { value: new THREE.Vector2() },
      ...Object.fromEntries(["sat", "sel", "flash", "dark", "vig", "bar", "bloom", "god", "blur", "tilt", "ca", "drops", "warm", "paper", "lyric", "contrast"].map((k) => [k, { value: 0 }])),
    });
  }
  readonly pre = PRE;
  /** 自适应分辨率 */
  setSize(W: number, H: number) {
    if (W === this.W && H === this.H) return;
    const redrawAt = this.lastRenderedTime;
    this.W = W; this.H = H;
    this.r.setSize(W, H, false);
    this.cam.aspect = this.camB.aspect = W / H;
    this.mMix.uniforms.asp.value = this.mFin.uniforms.asp.value = W / H;
    for (const t of [this.rA, this.rB, this.rM]) t.setSize(W, H);
    for (const t of [this.q1, this.q2, this.b1, this.b2]) t.setSize(Math.round(W / 4), Math.round(H / 4));
    this.mDown.uniforms.px.value.set(1 / W, 1 / H);
    this.lc.width = W; this.lc.height = H;
    this.lt.dispose();
    this.hadLyric = true;
    Motes.H.value = H;
    // Resizing clears the drawing buffer; present the same frame before returning.
    if (redrawAt !== null) this.render(redrawAt);
  }
  pass(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) {
    this.fs.material = m;
    this.r.setRenderTarget(to);
    this.r.render(this.fsS, this.fsC);
  }
  shotEnd(i: number) { return this.shots[i].b ?? this.shots[i + 1]?.a ?? this.duration - PRE; }
  indexAt(t: number) {
    let i = 0;
    while (i + 1 < this.shots.length && this.shots[i + 1].a <= t) i++;
    return i;
  }
  drawShot(i: number, t: number, cam: THREE.PerspectiveCamera, rt: THREE.WebGLRenderTarget) {
    const s = this.shots[i], e = this.shotEnd(i), p: Post = { ...P0 };
    cam.up.set(0, 1, 0); cam.fov = 40; cam.rotation.set(0, 0, 0); cam.near = 0.05;
    s.draw({ t, lt: t - s.a, u: (t - s.a) / (e - s.a), dur: e - s.a, cam, p });
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const sc = s.scene();
    syncChars(sc, cam);
    this.r.setRenderTarget(rt);
    this.r.setClearColor(0x000000, 1);
    this.r.clear();
    this.r.render(sc, cam);
    return p;
  }
  render(t: number) {
    // 对外是成片时间；内部统一换算成歌曲时间
    const at = clamp(t, 0, this.duration - 0.001);
    t = at - PRE;
    const i = this.indexAt(t), s = this.shots[i];
    let p: Post, src: THREE.WebGLRenderTarget;
    if (s.tr && t - s.a < s.tr[1] && i > 0) {
      const k = (t - s.a) / s.tr[1];
      const pa = this.drawShot(i - 1, t, this.camB, this.rA);
      const pb = this.drawShot(i, t, this.cam, this.rB);
      const u = this.mMix.uniforms;
      u.A.value = this.rA.texture; u.B.value = this.rB.texture; u.k.value = k; u.ty.value = TR.indexOf(s.tr[0]);
      this.pass(this.mMix, this.rM);
      src = this.rM;
      const m = ss(0.25, 0.75, k);
      p = { ...pb };
      for (const key of Object.keys(p) as (keyof Post)[]) {
        const x = pa[key], y = pb[key];
        (p as any)[key] = Array.isArray(x) ? x.map((q, j) => q + ((y as number[])[j] - q) * m) : (x as number) + ((y as number) - (x as number)) * m;
      }
    } else {
      p = this.drawShot(i, t, this.cam, this.rA);
      src = this.rA;
    }
    // 模糊链 + 高光链
    const d = this.mDown.uniforms, b = this.mBlur.uniforms, qw = 4 / this.W, qh = 4 / this.H;
    d.A.value = src.texture;
    if (p.blur > 0 || p.tilt > 0) {
      d.th.value = 0; this.pass(this.mDown, this.b1);
      for (let k = 0; k < 2; k++) { b.A.value = this.b1.texture; b.d.value.set(qw * (1 + k), 0); this.pass(this.mBlur, this.b2); b.A.value = this.b2.texture; b.d.value.set(0, qh * (1 + k)); this.pass(this.mBlur, this.b1); }
    }
    d.th.value = 1.02; this.pass(this.mDown, this.q1);
    for (let k = 0; k < 3; k++) { b.A.value = this.q1.texture; b.d.value.set(qw * (1 + k * 1.6), 0); this.pass(this.mBlur, this.q2); b.A.value = this.q2.texture; b.d.value.set(0, qh * (1 + k * 1.6)); this.pass(this.mBlur, this.q1); }
    this.drawLyrics(t, p);
    // 没有文字时彻底关掉文字层，避免上一帧的残影
    if (!this.hadLyric) p.lyric = 0;
    const f = this.mFin.uniforms;
    f.A.value = src.texture; f.Bl.value = this.b1.texture; f.Go.value = this.q1.texture; f.time.value = at % 40;
    for (const key of Object.keys(p) as (keyof Post)[]) {
      const v = p[key];
      if (Array.isArray(v)) f[key].value.set(...(v as [number, number]));
      else f[key].value = v;
    }
    this.pass(this.mFin, null);
    this.lastRenderedTime = at;
  }
  hadLyric = true;
  drawLyrics(t: number, p: Post) {
    const g = this.lg, W = this.W, H = this.H;
    const act = lyrics.map((l, i) => ({ l, i })).filter(({ l, i }) => t > l.a - 0.15 && t < Math.min(l.b, (lyrics[i + 1]?.a ?? 999) - 0.02) + 0.35);
    const ov = this.overlay ? this.overlay.length : 0;
    // clearRect 在不让出主线程的连续渲染（逐帧导出）里可能上传旧位图，重置尺寸最可靠
    if (this.hadLyric) this.lc.width = W;
    let used = false;
    for (const { l, i } of act) {
      const st = LS[i];
      if (!st || st.hide) continue;
      used = true;
      const end = Math.min(l.b, (lyrics[i + 1]?.a ?? 999) - 0.02);
      const out = ss(end, end + 0.35, t);
      const rows = l.s.split(" ");
      let n = 0;
      const S = H * 0.108 * (st.s ?? 1);
      rows.forEach((row, ri) => {
        const cs = [...row];
        const sizes = cs.map((_, k) => S * (rows.length === 1 ? (k < 2 ? 1.16 : 0.86) : ri === 0 ? 1.2 : 0.8) * (0.94 + 0.14 * hash(i * 13 + k * 3 + ri)));
        const w = sizes.reduce((a, b) => a + b * 0.95, 0);
        const ind = rows.length > 1 && ri > 0 ? S * 0.8 : 0;
        let x = st.x * W + (st.al === "c" ? -w / 2 : st.al === "r" ? -w - (rows.length > 1 && ri === 0 ? S * 0.8 : 0) : ind);
        const y0 = st.y * H + ri * S * 1.18 - (st.y > 0.6 && rows.length > 1 ? S * 0.7 : 0);
        cs.forEach((ch, k) => {
          const at = l.t[n++], q = (t - at + 0.06) / 0.34, sz = sizes[k];
          if (q > 0) {
            const e = back(q), a = clamp(q * 2) * (1 - out);
            const dy = Math.sin(t * 1.6 + k * 0.8 + i) * S * 0.028 + (hash(i + k * 7) - 0.5) * S * 0.2 + (1 - e) * S * 0.4 - out * S * 0.25;
            g.save();
            g.translate(x + sz * 0.47, y0 + dy);
            g.rotate((hash(k * 5 + i * 3) - 0.5) * 0.14 + (1 - e) * 0.3);
            g.scale(0.5 + 0.5 * e, 0.5 + 0.5 * e);
            g.globalAlpha = a;
            g.font = `${sz}px MVLong`;
            g.textAlign = "center"; g.textBaseline = "middle";
            const hot = 1 - clamp((t - at) / 0.5);
            g.shadowColor = "rgba(24,34,96,.75)"; g.shadowBlur = sz * 0.26; g.shadowOffsetY = sz * 0.03;
            g.lineWidth = sz * 0.085; g.strokeStyle = "rgba(38,58,132,.5)"; g.lineJoin = "round";
            g.strokeText(ch, 0, 0);
            g.fillStyle = hot > 0.05 ? `rgb(255,${255 - 60 * hot},${250 - 150 * hot})` : "#fffdf6";
            g.fillText(ch, 0, 0);
            g.shadowBlur = 0; g.lineWidth = sz * 0.034; g.strokeStyle = g.fillStyle as string; g.strokeText(ch, 0, 0);
            g.restore();
          }
          x += sz * 0.95;
        });
      });
    }
    if (t < 0) used = drawOpening(g, t, W, H) || used;
    if (t > 7.4 && t < 11.6) {
      used = true;
      const out = 1 - ss(11.0, 11.45, t), sz = H * 0.29;
      ([["蝴", 0.415, 0.185, 7.5], ["蝶", 0.585, 0.225, 7.86]] as const).forEach(([c, x, y, a], i) => {
        const q = (t - a) / 0.4; if (q <= 0) return;
        const e = 1 + (1 - back(q)) * 0.8;
        g.save(); g.translate(x * W, y * H + Math.sin(t * 1.6 + i) * H * 0.005); g.rotate(i ? 0.05 : -0.06); g.scale(e, e); g.globalAlpha = clamp(q * 2.5) * out;
        g.font = `${sz}px MVLong`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
        g.shadowColor = "rgba(20,30,96,.6)"; g.shadowBlur = sz * 0.1; g.lineWidth = sz * 0.075; g.strokeStyle = "rgba(24,40,112,.85)"; g.strokeText(c, 0, 0);
        g.shadowBlur = 0; g.lineWidth = sz * 0.026; g.strokeStyle = g.fillStyle = "#fffaf0"; g.strokeText(c, 0, 0); g.fillText(c, 0, 0);
        g.restore();
      });
    }
    if (ov) used = this.overlay!(g, t, W, H) || used;
    if (used || this.hadLyric) this.lt.needsUpdate = true;
    this.hadLyric = used;
    void p; void pulse; void TAU;
  }
  dispose() { this.r.dispose(); }
}

export async function loadFonts() {
  await Promise.all([
    (async () => {
      for (const [n, u] of [["MVLong", longUrl], ["MVKuai", zcoolUrl]]) {
        const f = new FontFace(n, `url(${u})`);
        await f.load();
        document.fonts.add(f);
      }
    })(),
    loadCast(),
  ]);
}
