import * as THREE from "three";
import { NOISE } from "./atmos";
import { PX } from "./fx";
import { V, clamp } from "./util";

export interface Look {
  focus: number;
  aperture: number;
  rays: number;
  bloom: number;
  exposure: number;
  sat: number;
  vignette: number;
  shutter: number;
}

const QUAD_V = `varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const mk = (frag: string, uniforms: any) =>
  new THREE.ShaderMaterial({ vertexShader: QUAD_V, fragmentShader: `varying vec2 vU;\n${frag}`, uniforms, depthTest: false, depthWrite: false });
const u = (v: any = null) => ({ value: v });

export const TR = { cut: 0, dissolve: 1, glow: 2, jar: 3, whip: 4, zoom: 5, ink: 6, black: 7 } as const;
export type TrName = keyof typeof TR;

export class Post {
  w = 1280;
  h = 720;
  main: THREE.WebGLRenderTarget[] = [];
  lens: THREE.WebGLRenderTarget[] = [];
  half: THREE.WebGLRenderTarget[] = [];
  mixT!: THREE.WebGLRenderTarget;
  ray!: THREE.WebGLRenderTarget;
  down: THREE.WebGLRenderTarget[] = [];
  up: THREE.WebGLRenderTarget[] = [];
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private scene = new THREE.Scene();
  private quad: THREE.Mesh;
  overlay = new THREE.Scene();
  overlayCam = new THREE.OrthographicCamera(-16 / 9, 16 / 9, 1, -1, -1, 1);

  private pre = mk(
    `uniform sampler2D tC,tD;uniform vec2 uPx;uniform float uN,uF,uFocus,uAp;
float lz(float d){float z=d*2.-1.;return 2.*uN*uF/(uF+uN-z*(uF-uN));}
void main(){float z=lz(texture2D(tD,vU).x);float c=clamp((z-uFocus)/max(z,.05)*uAp,-1.,1.);
 vec3 s=texture2D(tC,vU+uPx*vec2(.5,.5)).rgb+texture2D(tC,vU+uPx*vec2(-.5,.5)).rgb+texture2D(tC,vU+uPx*vec2(.5,-.5)).rgb+texture2D(tC,vU+uPx*vec2(-.5,-.5)).rgb;
 gl_FragColor=vec4(min(s*.25,vec3(24.)),c*.5+.5);}`,
    { tC: u(), tD: u(), uPx: u(new THREE.Vector2()), uN: u(0.1), uF: u(1000), uFocus: u(5), uAp: u(0.5) },
  );
  private bok = mk(
    `uniform sampler2D tH;uniform vec2 uPx;uniform float uR;void main(){vec4 c=texture2D(tH,vU);float cc=c.a*2.-1.;vec3 s=c.rgb;float w=1.,nr=0.;
 for(int i=1;i<30;i++){float f=sqrt(float(i)/29.);float a=float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*f*uR;vec4 q=texture2D(tH,vU+o*uPx);float qc=q.a*2.-1.;
  float e=qc>cc?min(abs(qc),abs(cc)+max(0.,-qc)):abs(qc);if(qc<0.)e=abs(qc);float k=smoothstep(f-.12,f+.12,e);float b=1.+min(dot(q.rgb,vec3(.33)),6.)*.35;s+=q.rgb*k*b;w+=k*b;nr+=smoothstep(f-.12,f+.12,max(0.,-qc));}
 gl_FragColor=vec4(s/w,clamp(nr/12.,0.,1.));}`,
    { tH: u(), uPx: u(new THREE.Vector2()), uR: u(16) },
  );
  /** closes the gaps between bokeh samples so highlights read as smooth discs */
  private pol = mk(
    `uniform sampler2D tH;uniform vec2 uPx;void main(){vec4 s=texture2D(tH,vU)*2.;for(int i=0;i<8;i++){float a=float(i)*.7854+.3;float r=i%2==0?3.1:1.7;s+=texture2D(tH,vU+vec2(cos(a),sin(a))*r*uPx);}gl_FragColor=s/10.;}`,
    { tH: u(), uPx: u(new THREE.Vector2()) },
  );
  private lensM = mk(
    `uniform sampler2D tC,tD,tB;uniform float uN,uF,uFocus,uAp,uSh;uniform mat4 uInv,uPrev;
float lz(float d){float z=d*2.-1.;return 2.*uN*uF/(uF+uN-z*(uF-uN));}
vec3 at(vec2 p){float z=lz(texture2D(tD,p).x);float c=abs(clamp((z-uFocus)/max(z,.05)*uAp,-1.,1.));vec4 b=texture2D(tB,p);return mix(min(texture2D(tC,p).rgb,vec3(40.)),b.rgb,max(smoothstep(.05,.30,c),b.a));}
void main(){float d=texture2D(tD,vU).x;vec4 w=uInv*vec4(vU*2.-1.,d*2.-1.,1.);w/=w.w;vec4 q=uPrev*w;vec2 v=(vU-(q.xy/q.w*.5+.5))*uSh;
 float l=length(v);if(l>.07)v*=.07/l;vec3 s=at(vU);if(l>.0009){for(int i=1;i<8;i++){float k=float(i)/7.-.5;s+=at(vU+v*k);}s/=8.;}
 gl_FragColor=vec4(s,1.);}`,
    { tC: u(), tD: u(), tB: u(), uN: u(0.1), uF: u(1000), uFocus: u(5), uAp: u(0.5), uSh: u(1), uInv: u(new THREE.Matrix4()), uPrev: u(new THREE.Matrix4()) },
  );
  private mixM = mk(
    `uniform sampler2D tA,tB;uniform float uK,uT,uAsp;uniform int uMode;uniform vec3 uTint;uniform vec2 uCen;${NOISE}
float jar(vec2 p){p.y+=.06;float b=length(max(abs(p)-vec2(.22,.27),0.))-.10;float n=length(max(abs(p-vec2(0.,.42))-vec2(.17,.08),0.))-.03;return min(b,n);}
vec3 zb(sampler2D t,vec2 p,float a){vec3 s=vec3(0.);for(int i=0;i<10;i++){float k=float(i)/9.;s+=texture2D(t,uCen+(p-uCen)*(1.-a*k)).rgb;}return s*.1;}
vec3 hb(sampler2D t,vec2 p,float a){vec3 s=vec3(0.);for(int i=0;i<12;i++){float k=float(i)/11.-.5;vec2 q=p+vec2(a*k,0.);q.x=1.-abs(mod(q.x,2.)-1.);s+=texture2D(t,q).rgb;}return s/12.;}
void main(){vec2 p=vU;vec3 c;float k=uK;float e=k*k*(3.-2.*k);
 if(uMode==0)c=texture2D(tA,p).rgb;
 else if(uMode==1)c=mix(texture2D(tA,p).rgb,texture2D(tB,p).rgb,e);
 else if(uMode==2){float s=sin(3.14159*k);float lk=exp(-pow((p.x+p.y*.35-1.5+k*1.6)*2.2,2.));c=mix(texture2D(tA,p).rgb,texture2D(tB,p).rgb,smoothstep(.25,.75,k+(lk-.4)*.25));c+=uTint*(s*s*s*.20+lk*s*.52);}
 else if(uMode==3){vec2 q=(p-uCen)*vec2(uAsp,1.);float z=pow(k,2.4)*7.+.02;float d=jar(q/z)*z;float m=smoothstep(.004,-.004,d);vec3 b=texture2D(tB,p).rgb;vec3 a=texture2D(tA,p).rgb;
  c=mix(a,b,m);c+=uTint*(exp(-abs(d)*60.)*1.6+exp(-abs(d)*11.)*.35)*smoothstep(1.,.75,k)*smoothstep(0.,.06,k);}
 else if(uMode==4){float s=sin(3.14159*k);float o=e*1.0;c=k<.5?hb(tA,p+vec2(o*.9,0.),s*.75):hb(tB,p-vec2((1.-o)*.9,0.),s*.75);}
 else if(uMode==5){float s=sin(3.14159*k);c=mix(zb(tA,p,.55*k),zb(tB,p,-.35*(1.-k)),smoothstep(.3,.7,k));c+=uTint*s*s*.5;}
 else if(uMode==6){float n=fbm(p*vec2(uAsp,1.)*2.6+3.)+.45*fbm(p*vec2(uAsp,1.)*7.);n=n/1.35+.22*length((p-uCen)*vec2(uAsp,1.));float th=k*1.35-.08;float m=smoothstep(th-.06,th-.10,n)+0.;float ed=exp(-abs(n-th+.08)*26.);c=mix(texture2D(tA,p).rgb,texture2D(tB,p).rgb,m);c+=uTint*ed*.75*smoothstep(0.,.08,k)*smoothstep(1.,.85,k);}
 else{c=k<.5?texture2D(tA,p).rgb*(1.-smoothstep(0.,.5,k)):texture2D(tB,p).rgb*smoothstep(.5,1.,k);}
 gl_FragColor=vec4(c,1.);}`,
    { tA: u(), tB: u(), uK: u(0), uT: u(0), uAsp: u(16 / 9), uMode: u(0), uTint: u(new THREE.Color("#ffc890")), uCen: u(new THREE.Vector2(0.5, 0.5)) },
  );
  private rayM = mk(
    `uniform sampler2D tC;uniform vec2 uS;uniform float uK;void main(){vec2 d=(uS-vU);float L=length(d*vec2(1.78,1.));vec2 st=d/34.*min(1.,1.1);vec2 p=vU;vec3 s=vec3(0.);float w=1.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5);p+=st*j;
 for(int i=0;i<34;i++){vec3 q=texture2D(tC,clamp(p,.002,.998)).rgb;float l=dot(q,vec3(.3,.5,.2));s+=q*smoothstep(.75,2.2,l)*w;w*=.955;p+=st;}
 gl_FragColor=vec4(min(s/22.,vec3(6.))*uK*exp(-L*.9),1.);}`,
    { tC: u(), uS: u(new THREE.Vector2(0.5, 0.5)), uK: u(0) },
  );
  private dn = mk(
    `uniform sampler2D tC;uniform vec2 uPx;uniform float uTh;void main(){vec3 s=texture2D(tC,vU).rgb*4.;s+=texture2D(tC,vU+uPx).rgb+texture2D(tC,vU-uPx).rgb+texture2D(tC,vU+vec2(uPx.x,-uPx.y)).rgb+texture2D(tC,vU-vec2(uPx.x,-uPx.y)).rgb;s/=8.;
 if(uTh>0.){float l=max(s.r,max(s.g,s.b));s*=smoothstep(uTh*.55,uTh*1.5,l);s=min(s,vec3(14.));}gl_FragColor=vec4(s,1.);}`,
    { tC: u(), uPx: u(new THREE.Vector2()), uTh: u(0) },
  );
  private upM = mk(
    `uniform sampler2D tC,tP;uniform vec2 uPx;uniform float uK;void main(){vec2 h=uPx*.5;vec3 s=texture2D(tC,vU+vec2(-h.x*2.,0.)).rgb+texture2D(tC,vU+vec2(h.x*2.,0.)).rgb+texture2D(tC,vU+vec2(0.,h.y*2.)).rgb+texture2D(tC,vU-vec2(0.,h.y*2.)).rgb;
 s+=2.*(texture2D(tC,vU+h).rgb+texture2D(tC,vU-h).rgb+texture2D(tC,vU+vec2(h.x,-h.y)).rgb+texture2D(tC,vU+vec2(-h.x,h.y)).rgb);gl_FragColor=vec4(s/12.*uK+texture2D(tP,vU).rgb,1.);}`,
    { tC: u(), tP: u(), uPx: u(new THREE.Vector2()), uK: u(1) },
  );
  private fin = mk(
    `uniform sampler2D tC,tB,tR;uniform float uT,uBloom,uExp,uSat,uVig,uFade,uWhite,uAsp,uBar,uCa;uniform vec3 uWCol;${NOISE}
vec3 curve(vec3 x){const float t=.58;vec3 hi=t+(1.-t)*(1.-exp(-(x-t)/(1.-t)));return mix(x,hi,step(t,x));}
void main(){vec2 p=vU;vec2 d=p-.5;float r2=dot(d*vec2(uAsp*.62,1.),d*vec2(uAsp*.62,1.));vec2 o=d*r2*uCa;
 vec3 c=vec3(texture2D(tC,p+o).r,texture2D(tC,p).g,texture2D(tC,p-o).b);vec3 b=texture2D(tB,p).rgb;vec3 r=texture2D(tR,p).rgb;
 c+=b*uBloom*.80+r*.58;c+=uWCol*uWhite;c*=uExp;c*=1.-uVig*smoothstep(.10,.85,r2*1.5);
 c=curve(max(c,0.));float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);
 c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.16);
 c+=vec3(.020,.014,.034)*(1.-l)*(1.-l);c*=mix(vec3(1.),vec3(1.012,1.,.985),l);
 c=mix(c,vec3(.012,.012,.03),uFade);
 c+=(h21(gl_FragCoord.xy+fract(uT*7.13)*991.)-.5)*(.010+.010*l);
 float bar=step(uBar,p.y)*step(p.y,1.-uBar);gl_FragColor=vec4(c*bar,1.);}`,
    {
      tC: u(), tB: u(), tR: u(), uT: u(0), uBloom: u(0.7), uExp: u(1), uSat: u(1), uVig: u(0.45), uFade: u(0), uWhite: u(0), uWCol: u(new THREE.Color("#fff0d8")), uAsp: u(16 / 9), uBar: u(0), uCa: u(0.012),
    },
  );

  constructor(public r: THREE.WebGLRenderer) {
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.fin);
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
  }
  private rt(w: number, h: number, o: any = {}) {
    return new THREE.WebGLRenderTarget(Math.max(2, Math.round(w)), Math.max(2, Math.round(h)), {
      type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, generateMipmaps: false, ...o,
    });
  }
  setSize(w: number, h: number, samples = 4) {
    if (w === this.w && h === this.h && this.main.length) return;
    this.w = w;
    this.h = h;
    [...this.main, ...this.lens, ...this.half, ...this.down, ...this.up, this.mixT, this.ray].forEach((t) => {
      t?.depthTexture?.dispose();
      t?.dispose();
    });
    this.main = [0, 1].map(() => {
      const d = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
      return this.rt(w, h, { depthBuffer: true, depthTexture: d, samples });
    });
    this.lens = [0, 1].map(() => this.rt(w, h));
    this.half = [0, 1, 2].map(() => this.rt(w / 2, h / 2));
    this.mixT = this.rt(w, h);
    this.ray = this.rt(w / 4, h / 4);
    this.down = [];
    this.up = [];
    for (let i = 0; i < 6; i++) this.down.push(this.rt(w / 2 ** (i + 1), h / 2 ** (i + 1)));
    for (let i = 0; i < 5; i++) this.up.push(this.rt(w / 2 ** (i + 1), h / 2 ** (i + 1)));
  }
  private pass(m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget | null) {
    this.quad.material = m;
    this.r.setRenderTarget(t);
    this.r.render(this.scene, this.cam);
  }
  /** render one stage through its lens into slot 0 or 1 */
  shoot(i: 0 | 1, scene: THREE.Scene, cam: THREE.PerspectiveCamera, prev: THREE.PerspectiveCamera, k: Look) {
    PX.value = this.h;
    this.r.setRenderTarget(this.main[i]);
    this.r.clear();
    this.r.render(scene, cam);
    const m = this.main[i];
    const p = this.pre.uniforms;
    p.tC.value = m.texture;
    p.tD.value = m.depthTexture;
    p.uPx.value.set(1 / this.w, 1 / this.h);
    p.uN.value = cam.near;
    p.uF.value = cam.far;
    p.uFocus.value = k.focus;
    p.uAp.value = k.aperture;
    this.pass(this.pre, this.half[0]);
    const b = this.bok.uniforms;
    b.tH.value = this.half[0].texture;
    b.uPx.value.set(2 / this.w, 2 / this.h);
    b.uR.value = this.h * 0.016;
    this.pass(this.bok, this.half[1]);
    this.pol.uniforms.tH.value = this.half[1].texture;
    this.pol.uniforms.uPx.value.set((this.h / 1080) * (2 / this.w), (this.h / 1080) * (2 / this.h));
    this.pass(this.pol, this.half[2]);
    const l = this.lensM.uniforms;
    l.tC.value = m.texture;
    l.tD.value = m.depthTexture;
    l.tB.value = this.half[2].texture;
    l.uN.value = cam.near;
    l.uF.value = cam.far;
    l.uFocus.value = k.focus;
    l.uAp.value = k.aperture;
    l.uSh.value = k.shutter;
    l.uInv.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert();
    l.uPrev.value.multiplyMatrices(prev.projectionMatrix, prev.matrixWorldInverse);
    this.pass(this.lensM, this.lens[i]);
  }
  finish(o: {
    t: number; mode: number; k: number; tint: THREE.Color; cen: THREE.Vector2; look: Look; ray: THREE.Vector2 | null; fade: number; white: number; whiteCol?: THREE.Color; bar: number; out: THREE.WebGLRenderTarget | null;
  }) {
    const m = this.mixM.uniforms;
    m.tA.value = this.lens[0].texture;
    m.tB.value = this.lens[1].texture;
    m.uMode.value = o.mode;
    m.uK.value = o.k;
    m.uT.value = o.t;
    m.uTint.value.copy(o.tint);
    m.uCen.value.copy(o.cen);
    this.pass(this.mixM, this.mixT);
    // bloom pyramid
    const d = this.dn.uniforms;
    let src: THREE.WebGLRenderTarget = this.mixT;
    for (let i = 0; i < this.down.length; i++) {
      d.tC.value = src.texture;
      d.uPx.value.set(1 / src.width, 1 / src.height);
      d.uTh.value = i === 0 ? 1.30 : 0;
      this.pass(this.dn, this.down[i]);
      src = this.down[i];
    }
    const q = this.upM.uniforms;
    for (let i = this.up.length - 1; i >= 0; i--) {
      q.tC.value = src.texture;
      q.tP.value = this.down[i].texture;
      q.uPx.value.set(1 / src.width, 1 / src.height);
      q.uK.value = 0.92;
      this.pass(this.upM, this.up[i]);
      src = this.up[i];
    }
    const r = this.rayM.uniforms;
    r.tC.value = this.down[0].texture;
    r.uK.value = o.ray ? o.look.rays : 0;
    if (o.ray) r.uS.value.copy(o.ray);
    this.pass(this.rayM, this.ray);
    const f = this.fin.uniforms;
    f.tC.value = this.mixT.texture;
    f.tB.value = this.up[0].texture;
    f.tR.value = this.ray.texture;
    f.uT.value = o.t;
    f.uBloom.value = o.look.bloom * 0.20;
    f.uExp.value = o.look.exposure;
    f.uSat.value = o.look.sat;
    f.uVig.value = o.look.vignette;
    f.uFade.value = clamp(o.fade);
    f.uWhite.value = o.white;
    if (o.whiteCol) f.uWCol.value.copy(o.whiteCol);
    f.uBar.value = o.bar;
    this.pass(this.fin, o.out);
    const ac = this.r.autoClear;
    this.r.autoClear = false;
    this.r.render(this.overlay, this.overlayCam);
    this.r.autoClear = ac;
  }
}

/** sun position on screen, or null when behind the lens */
export function screenOf(dir: THREE.Vector3, cam: THREE.PerspectiveCamera, isPoint = false) {
  const p = isPoint ? dir.clone() : V().copy(cam.position).addScaledVector(dir, 500);
  const f = V(0, 0, -1).applyQuaternion(cam.quaternion);
  if (p.clone().sub(cam.position).dot(f) <= 0.01) return null;
  p.project(cam);
  if (Math.abs(p.x) > 1.6 || Math.abs(p.y) > 1.7) return null;
  return new THREE.Vector2(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5);
}
