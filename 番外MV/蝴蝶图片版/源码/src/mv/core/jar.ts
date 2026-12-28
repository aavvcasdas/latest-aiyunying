import * as THREE from "three";
import { Atmos, NOISE } from "./atmos";
import { Builder, V } from "./util";

/** What each bottle keeps. */
export const J = { dusk: 0, fire: 1, noon: 2, sea: 3, rain: 4, star: 5, dawn: 6, portal: 7, empty: 8 } as const;
export const JCOL = ["#ff9a4a", "#ff7ab8", "#ffe070", "#4fe6e0", "#9fc0e0", "#9a8cff", "#ffc4a0", "#ffffff", "#c8dcff"];

export const PIC = /* glsl */ `
vec3 jarPic(float ty,vec2 p,float t,float sd){
 vec3 c=vec3(0.);
 if(ty<.5){ // dusk over a tiny sea
  c=mix(vec3(1.35,.50,.14),vec3(.60,.18,.50),smoothstep(-.2,.95,p.y));
  float cl=smoothstep(.52,.72,fbm(vec2(p.x*1.6+t*.05,p.y*5.+sd)));c=mix(c,vec3(1.7,.72,.52),cl*.6*smoothstep(-.1,.3,p.y));
  float d=length(p-vec2(0.,-.02));c+=vec3(1.7,.86,.22)*smoothstep(.29,.26,d)+vec3(.70,.24,.05)*exp(-d*3.2);
  if(p.y<-.22){float y=-.22-p.y;vec3 s=mix(vec3(.62,.26,.30),vec3(.16,.10,.34),smoothstep(0.,.7,y));
   float g=vn(vec2(p.x*7.,y*34.-t*1.4));s+=vec3(2.2,.92,.26)*smoothstep(.44,.85,g)*exp(-abs(p.x)*(3.6-y*2.2))*1.1;c=s;}
 }else if(ty<1.5){ // fireworks
  c=mix(vec3(.10,.07,.26),vec3(.03,.03,.14),p.y*.5+.5);
  for(int i=0;i<5;i++){float f=float(i);float q=t*.42+f*.37+sd;float k=fract(q);vec2 o=(h22(vec2(floor(q)+f*9.1,f+sd))-.5)*vec2(1.2,1.1);
   vec2 d=p-o;float r=length(d),a=atan(d.y,d.x);float R=.62*(1.-exp(-k*3.6));float n=10.+floor(f*3.);
   float sp=pow(abs(cos(a*n*.5)),14.);vec3 cc=.55+.45*cos(vec3(0.,2.1,4.2)+f*1.9+floor(q)*1.3);
   c+=cc*sp*smoothstep(.10,0.,abs(r-R))*(1.-k)*(1.-k)*5.;c+=cc*exp(-r*7.)*exp(-k*9.)*3.;}
 }else if(ty<2.5){ // noon field
  c=mix(vec3(.62,1.05,1.35),vec3(.16,.48,1.1),smoothstep(-.2,1.,p.y));
  float cl=smoothstep(.45,.62,fbm(p*vec2(1.7,2.6)+vec2(t*.05+sd,0.)));c=mix(c,vec3(1.35),cl*smoothstep(-.3,.1,p.y));
  float h=-.18+.06*sin(p.x*4.+sd);if(p.y<h){float y=h-p.y;vec2 g=vec2(p.x*(9.-y*5.),y*16.);vec2 id=floor(g);float r=length(fract(g)-.5);
   c=mix(vec3(.24,.46,.10),mix(vec3(1.9,1.15,.12),vec3(.35,.16,.05),smoothstep(.2,.1,r)),smoothstep(.5,.38,r));c*=.8+.4*h21(id);}
  c+=vec3(1.6,1.4,.8)*exp(-length(p-vec2(.45,.6))*4.);
 }else if(ty<3.5){ // sea light
  c=mix(vec3(.02,.24,.52),vec3(.20,1.05,1.05),smoothstep(-1.,1.,p.y));
  vec2 q=p*3.2;float k=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.4+t+float(i)),cos(q.x*1.3-t*.7));k+=1./(.25+abs(sin(q.x)+cos(q.y)));}
  c+=vec3(.35,1.1,.95)*pow(k*.17,2.4)*smoothstep(-1.,.9,p.y);
  float ry=pow(max(0.,sin(p.x*7.-p.y*1.6+t*.5)),6.);c+=vec3(.5,1.,.9)*ry*.35*smoothstep(-.8,1.,p.y);
  vec2 b=vec2(p.x*4.,p.y*4.-t*.8);vec2 id=floor(b);float r=length(fract(b)-.3-.4*h22(id));c+=smoothstep(.13,.10,r)*smoothstep(.05,.11,r)*step(.55,h21(id));
 }else if(ty<4.5){ // rain
  c=mix(vec3(.12,.17,.26),vec3(.36,.46,.60),smoothstep(-1.,1.,p.y));
  vec2 b=vec2(p.x*11.+p.y*1.2,p.y*1.5+t*2.4+h11(floor(p.x*11.+p.y*1.2)+sd)*9.);float s=smoothstep(.16,.0,abs(fract(b.x)-.5))*smoothstep(.55,.95,fract(b.y));c+=vec3(.75,.95,1.25)*s*.9;
  float rp=length((p-vec2(0.,-.72))*vec2(1.,3.4));c+=vec3(.6,.8,1.1)*smoothstep(.05,0.,abs(rp-fract(t*.8)*.8))*(1.-fract(t*.8));
 }else if(ty<5.5){ // stars
  c=mix(vec3(.05,.05,.24),vec3(.16,.09,.42),p.y*.5+.5);float r=length(p*vec2(1.,1.5)),a=atan(p.y*1.5,p.x);
  float g=pow(.5+.5*sin(a*2.+log(r+.04)*4.2-t*.5),2.2)*exp(-r*1.9);c+=mix(vec3(.55,.40,1.5),vec3(1.3,.7,1.1),r)*g*1.5;c+=vec3(1.6,1.4,1.7)*exp(-r*7.);
  for(int i=0;i<2;i++){vec2 q=p*(5.+float(i)*4.)+sd;vec2 id=floor(q);float d=length(fract(q)-.2-.6*h22(id));c+=vec3(1.3,1.4,1.9)*smoothstep(.15,0.,d)*step(.5,h21(id))*(.5+.5*sin(t*2.+h21(id)*30.))*1.6;}
 }else{ // dawn
  c=mix(vec3(1.55,.98,.66),vec3(.42,.52,1.05),smoothstep(-.45,.95,p.y));float d=length(p-vec2(0.,-.42));
  c+=vec3(2.,1.35,.75)*smoothstep(.34,.30,d)+vec3(1.1,.62,.35)*exp(-d*2.4);float cl=smoothstep(.5,.7,fbm(vec2(p.x*1.7-t*.04+sd,p.y*4.)));c=mix(c,vec3(1.6,1.12,1.05),cl*.55);
  if(p.y<-.5)c=mix(vec3(.60,.44,.66),vec3(1.9,1.1,.65),exp(-abs(p.x)*4.)*(.4+.6*vn(vec2(p.x*9.,p.y*34.+t))));
 }
 return c;}
`;

const prof = (pts: [number, number][], n = 40) => {
  const c = new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(...p)));
  return new THREE.LatheGeometry(c.getPoints(n), 40);
};
let G: { inner: THREE.BufferGeometry; glass: THREE.BufferGeometry; cork: THREE.BufferGeometry; tag: THREE.BufferGeometry } | null = null;
function geos() {
  if (G) return G;
  const inner = prof([[0.001, 0.045], [0.2, 0.045], [0.275, 0.075], [0.292, 0.16], [0.292, 0.46], [0.27, 0.57], [0.2, 0.635], [0.12, 0.65], [0.001, 0.65]]);
  const glass = prof([[0.001, 0], [0.24, 0], [0.31, 0.03], [0.33, 0.13], [0.33, 0.48], [0.305, 0.6], [0.225, 0.68], [0.2, 0.73], [0.2, 0.79], [0.228, 0.81], [0.228, 0.845], [0.19, 0.85]], 56);
  const cork = new Builder().cyl(0.195, 0.17, 0.2, 0, 0.86, 0, "#c08a56", { seg: 22 }).cyl(0.2, 0.2, 0.012, 0, 0.955, 0, "#d9a671", { seg: 22 }).geometry();
  const tag = new Builder()
    .tor(0.212, 0.014, 0, 0.72, 0, "#e9d3a4", { rx: Math.PI / 2, ao: 0 })
    .box(0.2, 0.13, 0.012, 0.05, 0.6, 0.31, "#fff4dc", { r: 0.02, rz: 0.12, rx: -0.12, ao: 0 })
    .geometry();
  return (G = { inner, glass, cork, tag });
}

export interface JarState {
  p?: THREE.Vector3;
  x?: number; y?: number; z?: number;
  s?: number; ry?: number; rx?: number; rz?: number;
  type?: number;
  glow?: number;
  /** 0 closed .. 1 cork gone */
  open?: number;
  vis?: boolean;
  /** 0..1 how full */
  fill?: number;
}

/** A shelf-load of bottles: glass, light inside, cork and paper tag, all instanced. */
export class Jars {
  inner: THREE.InstancedMesh;
  glass: THREE.InstancedMesh;
  cork: THREE.InstancedMesh;
  tag: THREE.InstancedMesh;
  g = new THREE.Group();
  a: THREE.InstancedBufferAttribute;
  portal: THREE.IUniform = { value: null };
  res: THREE.IUniform = { value: new THREE.Vector2(1, 1) };
  private o = new THREE.Object3D();

  constructor(
    public atm: Atmos,
    public n: number,
    parent: THREE.Object3D = atm.scene,
  ) {
    const q = geos();
    const ig = q.inner.clone();
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4);
    this.a.setUsage(THREE.DynamicDrawUsage);
    ig.setAttribute("aJ", this.a);
    const mi = new THREE.ShaderMaterial({
      uniforms: { ...atm.u, tPortal: this.portal, uRes: this.res },
      vertexShader: `attribute vec4 aJ;varying vec4 vJ;varying vec3 vL,vW,vC,vN;varying float vS;
void main(){vJ=aJ;vL=position;mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);vW=w.xyz;vC=(m*vec4(0.,.34,0.,1.)).xyz;vS=length(m[0].xyz);vN=normalize(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying vec4 vJ;varying vec3 vL,vW,vC,vN;varying float vS;uniform float uTime;uniform sampler2D tPortal;uniform vec2 uRes;${NOISE}${PIC}
void main(){if(vJ.x>7.5)discard;vec3 cr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 vec3 d=(vW-vC)/vS;vec2 p=vec2(dot(d,cr)/.292,dot(d,cu)/.31);if((vL.y-.045)/.6>vJ.w)discard;
 float ed=pow(1.-max(dot(vN,normalize(cameraPosition-vW)),0.),2.);vec3 c;
 if(vJ.x>6.5){vec2 q=gl_FragCoord.xy/uRes;c=texture2D(tPortal,q-(p*.02*(1.-vJ.z))).rgb;c*=1.-.35*ed*(1.-vJ.z);}
 else{p*=1.+.22*dot(p,p)*.5;c=jarPic(vJ.x,p,uTime+vJ.y*7.,vJ.y*3.1)*vJ.z*.84;c*=1.-.55*ed;}
 gl_FragColor=vec4(c,1.);}`,
    });
    this.inner = new THREE.InstancedMesh(ig, mi, n);
    const mg = new THREE.ShaderMaterial({
      uniforms: atm.u, transparent: true, depthWrite: false,
      vertexShader: `varying vec3 vN,vW,vL;void main(){mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);vW=w.xyz;vL=position;vN=normalize(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying vec3 vN,vW,vL;uniform vec3 uKeyDir,uKeyC,uAmbC,uRim;void main(){vec3 v=normalize(cameraPosition-vW);vec3 n=normalize(vN);float f=pow(1.-abs(dot(n,v)),2.6);
 vec3 h=normalize(uKeyDir+v);float s=pow(max(dot(n,h),0.),90.);vec3 vn_=mat3(viewMatrix)*n;
 float win=smoothstep(.10,.0,abs(vn_.x+.58))*smoothstep(-.55,-.1,vn_.y)*smoothstep(.55,.2,vn_.y);float w2=smoothstep(.05,.0,abs(vn_.x-.72))*smoothstep(.4,.0,abs(vn_.y));
 vec3 c=(uAmbC*.9+uRim*.35)*f+uKeyC*(s*2.0+win*.50+w2*.22)+vec3(.04)*win;float dk=smoothstep(.10,.42,f)*smoothstep(.95,.5,f);float a=clamp(f*.62+win*.5+s+w2*.25+.06+dk*.30,0.,.96);gl_FragColor=vec4(mix(c/max(a,.05),uAmbC*.34,dk*.55),a);}`,
    });
    this.glass = new THREE.InstancedMesh(q.glass, mg, n);
    this.glass.renderOrder = 5;
    this.cork = new THREE.InstancedMesh(q.cork, atm.soft({ rough: 0.95 }), n);
    this.tag = new THREE.InstancedMesh(q.tag, atm.soft({ rough: 0.95 }), n);
    for (const m of [this.inner, this.glass, this.cork, this.tag]) {
      m.frustumCulled = false;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.g.add(m);
    }
    for (let i = 0; i < n; i++) this.set(i, { vis: false });
    parent.add(this.g);
  }
  set(i: number, j: JarState) {
    const o = this.o;
    const s = j.vis === false ? 0 : (j.s ?? 1);
    if (j.p) o.position.copy(j.p);
    else o.position.set(j.x ?? 0, j.y ?? 0, j.z ?? 0);
    o.rotation.set(j.rx ?? 0, j.ry ?? 0, j.rz ?? 0);
    o.scale.setScalar(s);
    o.updateMatrix();
    this.inner.setMatrixAt(i, o.matrix);
    this.glass.setMatrixAt(i, o.matrix);
    this.tag.setMatrixAt(i, o.matrix);
    const k = j.open ?? 0;
    if (k > 0) {
      const up = V(0, 1, 0).applyEuler(o.rotation);
      o.position.addScaledVector(up, s * (k * 2.2 - k * k * 1.6));
      o.position.x += s * k * 0.7;
      o.rotation.z += k * 5;
      o.scale.setScalar(k >= 1 ? 0 : s);
      o.updateMatrix();
    }
    this.cork.setMatrixAt(i, o.matrix);
    this.a.setXYZW(i, j.type ?? 8, i * 0.731 + 0.2, j.glow ?? 1, j.fill ?? 1.01);
    this.a.needsUpdate = true;
    for (const m of [this.inner, this.glass, this.cork, this.tag]) m.instanceMatrix.needsUpdate = true;
  }
}
