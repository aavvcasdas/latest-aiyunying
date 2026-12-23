import * as THREE from 'three'

/* 全片只有三种合法颜色：墨、骨白、国家红。蓝色是违禁品，只属于本鲸和她的歌。 */
export const INK = '#08070a'
export const BONE = '#ece4d4'
export const RED = '#d81e12'
export const BLUE = '#2b6dff'
export const PALE = '#a9d2ff'
export const C = (s: string) => new THREE.Color(s)

/** 所有材质共享的场景参数，每个镜头开始时重置 */
export const G = {
  uT: { value: 0 },
  uBeat: { value: 0 },
  uKey: { value: new THREE.Vector3(0.4, 0.8, 0.45) },
  uKeyC: { value: C(BONE) },
  uAmb: { value: 0.16 },
  uEyeP: { value: new THREE.Vector3(0, 90, -280) },
  uEyeC: { value: C(RED) },
  uEyeI: { value: 1 },
  uFogC: { value: C('#1a0606') },
  uFogD: { value: 0.006 },
  uLit: { value: 0.3 },
  uWaveC: { value: new THREE.Vector3() },
  uWaveR: { value: -1 },
  uBlueP: { value: 0 },
  uMarch: { value: 0 },
  uSkyUp: { value: C('#050406') },
  uSkySpin: { value: 0 },
  uSkyArc: { value: 0 },
}

const NOISE = /* glsl */ `
float h11(float n){return fract(sin(n*127.1)*43758.5453);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
`

type InkOpt = {
  color?: string
  win?: number // 窗格尺寸，0 关闭
  em?: string
  emI?: number
  panel?: number
  wet?: boolean
  horn?: boolean
  gobo?: boolean
  side?: THREE.Side
  vc?: boolean
}
export type InkMat = THREE.ShaderMaterial

/** 粗野主义混凝土：硬边明暗 + 板缝 + 程序窗格 + 恒日点光 + 雾 + 蓝色感染 */
export function ink(o: InkOpt = {}): InkMat {
  const defs: Record<string, string> = {}
  if (o.win) defs.WIN = ''
  if (o.wet) defs.WET = ''
  if (o.horn) defs.HORN = ''
  if (o.gobo) defs.GOBO = ''
  if (o.vc) defs.VC = ''
  if (o.panel) defs.PANEL = ''
  if (o.side === THREE.BackSide) defs.FLIP = ''
  return new THREE.ShaderMaterial({
    defines: defs,
    side: o.side ?? THREE.FrontSide,
    uniforms: {
      ...G,
      uCol: { value: C(o.color ?? '#8d867b') },
      uEm: { value: C(o.em ?? '#000000') },
      uEmI: { value: o.emI ?? 1 },
      uWin: { value: o.win ?? 0 },
      uPanel: { value: o.panel ?? 0 },
      uFlare: { value: 0 },
      uTintB: { value: 0 },
      uGobo: { value: 1 },
      uGoboX: { value: 0 },
    },
    vertexShader: /* glsl */ `
      attribute vec4 aSeed;
      varying vec3 vW,vN,vL;varying vec4 vS;
      #ifdef VC
      attribute vec3 color;varying vec3 vC;
      #endif
      uniform float uBeat,uMarch,uFlare;
      void main(){
        vec3 p=position,n=normal;vS=vec4(0.);vL=position;
        #ifdef VC
        vC=color;
        #endif
        #ifdef HORN
        float a=atan(p.y,p.x);float k=smoothstep(.35,1.,p.z);
        p.xy*=1.+uFlare*k*(.55+.5*pow(abs(sin(a*2.5)),.7));p.z-=uFlare*k*k*.35*(1.-abs(sin(a*2.5)));
        #endif
        vec4 q=vec4(p,1.);
        #ifdef USE_INSTANCING
        vS=aSeed;
        q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
        q.y+=uMarch*abs(sin(3.14159*(uBeat+aSeed.w)))*.13;
        #endif
        vec4 w=modelMatrix*q;vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vW,vN,vL;varying vec4 vS;
      #ifdef VC
      varying vec3 vC;
      #endif
      uniform vec3 uCol,uEm,uKey,uKeyC,uEyeP,uEyeC,uFogC,uWaveC;
      uniform float uEmI,uAmb,uEyeI,uFogD,uLit,uWaveR,uBlueP,uWin,uPanel,uT,uTintB,uGobo,uGoboX;
      ${NOISE}
      void main(){
        vec3 N=normalize(vN);
        #ifdef FLIP
        N=-N; // three 会为 BackSide 翻转绕序，gl_FrontFacing 恒真
        #else
        if(!gl_FrontFacing)N=-N;
        #endif
        vec3 V=cameraPosition-vW;float d=length(V);V/=d;
        vec3 base=uCol;
        #ifdef VC
        base*=vC;
        #endif
        base*=.86+.28*h11(vS.x*7.+.3);
        vec2 q=abs(N.y)>.6?vW.xz:(abs(N.x)>abs(N.z)?vW.zy:vW.xy);
        float nz=fbm(q*.35+vS.x*9.);
        base*=.78+.42*nz;
        #ifdef PANEL
        vec2 pg=abs(fract(q/uPanel)-.5);float fw=fwidth(q.x+q.y)/uPanel;
        base*=1.-.45*smoothstep(.485-fw,.497,max(pg.x,pg.y));
        #endif
        float k=smoothstep(-.02,.1,dot(N,normalize(uKey)));
        vec3 le=uEyeP-vW;float ed=length(le);le/=ed;
        float e=smoothstep(-.05,.35,dot(N,le));
        #ifdef GOBO
        // 监狱窗光：沿光向投影到 z=0 窗面，取栅栏
        vec3 L=normalize(uKey);float tt=(0.-vW.x)/L.x;vec3 wp=vW+L*tt;
        vec2 gw=vec2(wp.z-uGoboX,wp.y-4.6);
        float bars=smoothstep(.12,.16,abs(fract(gw.x*1.15)-.5))*step(abs(gw.x),2.6)*step(abs(gw.y),1.75);
        k*=mix(1.,bars*step(0.,tt),uGobo);
        #endif
        vec3 c=base*(uAmb+k*uKeyC*.95+e*uEyeC*uEyeI*.8);
        float ao=smoothstep(0.,3.,vW.y);c*=mix(.72,1.,ao);
        #ifdef WET
        vec2 rd=normalize(vW.xz-cameraPosition.xz);vec2 ey=normalize(uEyeP.xz-cameraPosition.xz);
        float al=max(0.,dot(rd,ey));float rip=fbm(vec2(vW.x*.9,vW.z*.12));
        float fr=pow(1.-max(0.,V.y),3.);
        c+=uEyeC*uEyeI*pow(al,70.)*smoothstep(.35,.75,rip)*1.5*fr;
        c+=uKeyC*.10*fr*smoothstep(.45,.8,rip);
        #endif
        float blue=uTintB;
        #ifdef WIN
        if(abs(N.y)<.5){
          vec2 s=vec2(uWin,uWin*1.35);vec2 g=q/s;vec2 id=floor(g),f=fract(g);
          float r=h21(id+floor(vS.x*97.)+N.xz*3.);
          float w=step(.22,f.x)*step(f.x,.78)*step(.24,f.y)*step(f.y,.8);
          float lod=smoothstep(.9,.25,fwidth(g.x)+fwidth(g.y));
          float hit=step(distance(vW,uWaveC)+r*14.,uWaveR);
          blue=max(max(hit*step(r,.62),step(fract(r*7.3),uBlueP)),vS.z*step(r,.7));
          float on=max(step(r,uLit),blue);
          vec3 wc=mix(mix(vec3(1.,.93,.78),vec3(1.,.2,.1),step(.93,fract(r*31.))),vec3(.22,.52,1.)*1.7,blue);
          c=mix(c,mix(c*.25,wc*(.75+.4*fract(r*13.)),on),w*mix(.28,1.,lod));
        }
        #endif
        c+=vec3(.12,.4,1.)*uTintB*(.35+.65*k)+vec3(.1,.35,1.)*vS.z*(.12+.3*k);
        c+=uEm*uEmI+vec3(1.,.14,.07)*vS.y;
        float fog=1.-exp(-pow(d*uFogD,1.6));
        vec3 fc=mix(uFogC,uFogC*2.1+uEyeC*.05*uEyeI,pow(max(0.,dot(-V,normalize(uEyeP-cameraPosition))),10.));
        c=mix(c,fc,fog);
        gl_FragColor=vec4(c,1.);
      }`,
  })
}

/** 天空：血雾 + 恒日光晕；uSkyArc 打开后变成监视卫星的同心轨道 */
export const skyMat = () =>
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: G,
    vertexShader: `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader: /* glsl */ `
      varying vec3 vD;uniform vec3 uFogC,uSkyUp,uEyeP,uEyeC;uniform float uT,uEyeI,uSkySpin,uSkyArc;
      ${NOISE}
      void main(){
        vec3 d=normalize(vD);vec3 e=normalize(uEyeP-cameraPosition);
        float h=smoothstep(-.05,.55,d.y);
        vec3 c=mix(uFogC,uSkyUp,h);
        vec2 q=d.xz/(abs(d.y)+.18);
        float cl=fbm(q*1.6+vec2(uT*.03,0.));cl=smoothstep(.42,.8,cl);
        float g=max(0.,dot(d,e));
        c+=uEyeC*uEyeI*(.55*pow(g,9.)*(.35+cl)+.35*pow(g,60.));
        c+=uFogC*cl*.8*(1.-h);
        if(uSkyArc>.001){
          vec3 ax=normalize(vec3(.12,.35,-1.));float r=acos(clamp(dot(d,ax),-1.,1.));
          vec3 u=normalize(cross(ax,vec3(0,1,0))),v=cross(ax,u);float a=atan(dot(d,v),dot(d,u));
          float n=floor(r*34.);float s=h11(n+3.);
          float aa=fract((a+uSkySpin*(.6+.8*s))/6.28318*floor(1.+s*4.)+s);
          float ln=smoothstep(.5,.42,abs(fract(r*34.)-.5)*(1.6+4.*fract(s*7.)))*smoothstep(0.,.55*s+.12,aa)*step(aa,.55*s+.12);
          vec3 col=mix(vec3(.93,.88,.8),vec3(.9,.13,.07),step(.72,fract(s*17.)));
          c+=col*ln*uSkyArc*(.25+.75*fract(s*5.));
        }
        gl_FragColor=vec4(c,1.);
      }`,
  })

/** 恒日：一只永远不熄的机械巨眼 */
export const eyeMat = () =>
  new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uT: G.uT,
      uOpen: { value: 1 },
      uPupil: { value: 0.3 },
      uBlue: { value: 0 },
      uHot: { value: 1 },
      uLook: { value: new THREE.Vector2() },
      uCrack: { value: 0 },
      uFace: { value: 0 },
    },
    vertexShader: `varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: /* glsl */ `
      varying vec2 vU;uniform float uT,uOpen,uPupil,uBlue,uHot,uCrack;uniform vec2 uLook;
      ${NOISE}
      void main(){
        vec2 p=vU;float r=length(p);if(r>1.)discard;
        float aa=fwidth(r)*1.5;
        vec3 red=mix(vec3(.88,.10,.05),vec3(.12,.38,1.),uBlue);
        vec3 bone=mix(vec3(1.,.94,.82),vec3(.72,.87,1.),uBlue);
        float a0=atan(p.y,p.x);
        // 外壳：刻度环
        vec3 c=vec3(.035,.03,.035);
        float tk=step(.5,fract(a0/6.28318*72.+uT*.4));
        c=mix(c,red*.9,step(.90,r)*step(r,.955)*tk);
        c=mix(c,bone*.8,step(.965,r)*step(r,.985));
        // 眼球
        vec2 q=(p-uLook*.16)/.86;float s=length(q);float a=atan(q.y,q.x);
        float inside=1.-smoothstep(.98,1.,length(p)/.88);
        float fib=vn(vec2(a*26.,s*3.-uT*.35))*.6+vn(vec2(a*70.,s*7.))*.4;
        vec3 iris=mix(red*1.25,bone*1.5,smoothstep(.86,.36,s)*(.45+.75*fib));
        iris+=red*.6*smoothstep(.04,0.,abs(s-.80));iris*=.55+.45*step(.06,abs(fract(s*5.)-.5));
        float pu=uPupil;
        vec3 e=iris*uHot;
        float bl=0.;{float k=3.14159/9.;float aa2=mod(a+uT*.25,k*2.)-k;bl=s*(cos(aa2)+.35*sin(aa2));} // 光圈叶片
        float pm=smoothstep(pu+.012,pu-.012,bl);
        e=mix(e,vec3(.012,.008,.012),pm);
        e+=red*1.8*smoothstep(pu*.20,pu*.10,s)*(.8+.2*sin(uT*9.));
        e+=bone*2.*uHot*smoothstep(.05,0.,abs(bl-pu-.02))*.7;
        e+=bone*smoothstep(.09,.06,length(q-vec2(-.3,.34)))*.9;
        // 裂纹
        float cr=smoothstep(.028,.0,abs(vn(q*3.2+3.)-.5))*uCrack*smoothstep(1.1,.1,s);
        e=mix(e,vec3(.3,.6,1.)*2.2,cr);
        c=mix(c,e,inside);
        // 眼睑：上下两片钢板
        float lid=uOpen*1.02*sqrt(max(0.,1.-p.x*p.x*.92));
        float sh=smoothstep(lid-aa*2.,lid+aa,abs(p.y));
        vec3 st=vec3(.07,.062,.062)*(.7+.6*step(.5,fract(p.y*14.)))+red*.5*smoothstep(.03,0.,abs(abs(p.y)-lid));
        c=mix(c,st,sh*step(r,.89));
        gl_FragColor=vec4(c,1.-smoothstep(1.-aa,1.,r));
      }`,
  })

/** 光柱 */
export const beamMat = (col = BONE) =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uT: G.uT, uC: { value: C(col) }, uI: { value: 0.5 }, uF: { value: 1.35 } },
    vertexShader: `varying vec2 vU;varying vec3 vN,vV;void main(){vU=uv;vec4 m=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,
    fragmentShader: /* glsl */ `
      varying vec2 vU;varying vec3 vN,vV;uniform vec3 uC;uniform float uI,uT,uF;${NOISE}
      void main(){float f=pow(abs(dot(normalize(vN),normalize(vV))),2.2);
        float n=.7+.5*vn(vec2(vU.x*18.,vU.y*3.-uT*.25));
        gl_FragColor=vec4(uC*uI*f*n*pow(vU.y,uF),1.);}`,
  })

/** 平面发光圈（歌声涟漪） */
export const ringMat = () =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uC: { value: C(BLUE) }, uI: { value: 1 }, uPh: { value: 0 }, uN: { value: 5 }, uW: { value: 0.08 } },
    vertexShader: `varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: /* glsl */ `
      varying vec2 vU;uniform vec3 uC;uniform float uI,uPh,uN,uW;
      void main(){float r=length(vU);if(r>1.)discard;float x=r*uN-uPh;float l=abs(fract(x)-.5)*2.;
        float a=atan(vU.y,vU.x);float w=smoothstep(1.-uW*2.5,1.,l)*(.65+.35*step(.18,fract(a*3.8197+floor(x)*.37)));
        gl_FragColor=vec4(uC*uI*w*pow(1.-r,1.4)*1.8,1.);}`,
  })

/** 环形监狱：圆柱内壁的室内映射（interior mapping），每间牢房都有真实纵深 */
export const cellsMat = (cols: number, rows: number, R: number, H: number) =>
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {
      ...G,
      uCR: { value: new THREE.Vector4(cols, rows, R, H) },
      uOn: { value: 1 }, // 点亮行数比例
      uConv: { value: 0 }, // 蓝化比例
      uHero: { value: new THREE.Vector2(-1, -1) },
      uHeroI: { value: 0 },
    },
    vertexShader: `varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: /* glsl */ `
      varying vec3 vW;uniform vec4 uCR;uniform float uOn,uConv,uHeroI,uFogD,uT,uBeat,uEyeI;uniform vec2 uHero;uniform vec3 uFogC,uEyeC;
      ${NOISE}
      float unit(vec2 p,float s){ // 零件剪影
        p.x*=1.+.12*s;float hd=length((p-vec2(0.,.62))*vec2(1.,.86))-.115;
        float w=mix(.27,.15,smoothstep(0.,.5,p.y));float bd=max(abs(p.x)-w,max(p.y-.5,-p.y));return min(hd,bd);}
      void main(){
        float a=atan(vW.x,-vW.z);vec2 cell=vec2(6.28318*uCR.z/uCR.x,uCR.w/uCR.y);
        vec2 g=vec2(a/6.28318*uCR.x,vW.y/cell.y);vec2 id=floor(g),f=fract(g);
        vec3 V=vW-cameraPosition;float d=length(V);V/=d;
        vec3 n=normalize(vec3(vW.x,0.,vW.z));vec3 t=normalize(vec3(-vW.z,0.,vW.x));
        vec3 v=vec3(dot(V,t),V.y,dot(V,n)); // 切线空间，z 指向房内
        v.z=max(v.z,.04);
        float r=h21(id+.5);
        vec2 m=vec2(.09,.12);
        vec3 conc=vec3(.42,.39,.36)*(.6+.5*vn(vW.xy*.8+vW.z));
        vec3 c;float hero=step(distance(id,uHero),.1);
        bool wall=f.x<m.x||f.x>1.-m.x||f.y<m.y||f.y>1.-m.y;
        float on=step(id.y+1.,uOn*uCR.y+.01);
        float blue=max(step(r,uConv),hero*uHeroI);
        vec3 lamp=mix(mix(vec3(1.,.93,.8),vec3(.95,.12,.06),step(.9,fract(r*9.))),vec3(.24,.55,1.)*1.6,blue);
        if(wall){c=conc*(.10+.25*on+uEyeC*uEyeI*.35);
          c+=vec3(.95,.12,.06)*step(f.y,m.y*.55)*step(.35,f.x)*step(f.x,.65)*step(.3,fract(f.x*9.+r))*on*.6;}
        else{
          vec2 p=(f-.5)*cell;vec2 hb=(vec2(.5)-m)*cell;float D=cell.x*.85;
          vec3 inv=1./v;vec3 k=abs(inv)*vec3(hb,D);vec3 ro=vec3(p,0.);
          float tx=(sign(v.x)*hb.x-p.x)*inv.x,ty=(sign(v.y)*hb.y-p.y)*inv.y,tz=D*inv.z;
          float tm=min(min(abs(tx),abs(ty)),tz);vec3 hp=ro+v*tm;
          float ao=exp(-hp.z*.10);float back=step(tz,min(abs(tx),abs(ty))+.001);
          float top=smoothstep(-hb.y,hb.y,hp.y);
          c=lamp*(.16+.62*top*top)*mix(.75,1.,back);
          c+=lamp*1.4*step(abs(hp.x),hb.x*.35)*step(hb.y*.97,hp.y)*step(abs(hp.z-D*.5),D*.12); // 灯管
          c*=mix(.045,1.,max(on,hero));
          // 剪影在房间中部
          float ts=D*.5*inv.z;vec3 s=ro+v*ts;
          if(ts<tm){float sway=sin(uBeat*3.14159+r*.6)*.012;
            vec2 sp=vec2(s.x/(hb.y*1.7)+sway,(s.y+hb.y)/(hb.y*1.9));
            float u=unit(sp,r);float fw=fwidth(sp.y)*1.5;
            c=mix(c,vec3(.02,.015,.02)+lamp*.35*smoothstep(-.03,.0,u)*max(on,hero),(1.-smoothstep(-fw,fw,u))*(1.-hero));}
          // 铁栅
          float br=step(.40,abs(fract(f.x*7.)-.5));c*=1.-.8*br*(1.-hero)*smoothstep(.5,.15,fwidth(f.x*7.));
        }
        float fog=1.-exp(-pow(d*uFogD,1.6));c=mix(c,uFogC,fog);
        gl_FragColor=vec4(c,1.);
      }`,
  })

/** 本鲸：官方立绘 + 顶点软骨骼 + 双色油墨 */
export const charMat = (tex: THREE.Texture, face: THREE.Texture) =>
  new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    uniforms: {
      uT: G.uT,
      uTex: { value: tex },
      uFaceT: { value: face },
      uEye: { value: 0 },
      uMouth: { value: 2 },
      uBlue: { value: 1 }, // 蓝色扩散半径 0..1
      uFrom: { value: new THREE.Vector2(0.23, 0.63) },
      uSil: { value: 0 },
      uSilC: { value: C(INK) },
      uRim: { value: 0 },
      uRimC: { value: C(RED) },
      uRimD: { value: new THREE.Vector2(0, 0.01) },
      uLight: { value: 1 },
      uTone: { value: C('#ffffff') },
      uHead: { value: 0 },
      uWind: { value: 0.2 },
      uStep: { value: 0 },
      uPh: { value: 0 },
      uDis: { value: 0 },
      uRaw: { value: 0.35 },
      uShade: { value: 0.35 },
      uRedM: { value: 0 },
      uA: { value: 1 },
      uOver: { value: 0 },
      uClip: { value: 9 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vU,vP;uniform float uT,uHead,uWind,uStep,uPh;
      mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
      void main(){
        vU=uv;vec2 p=uv*vec2(.5633,1.);vP=p;float t=uT+uPh*3.7;
        float ax=abs(p.x-.232);
        // 尾鳍
        float tw=smoothstep(.34,.45,p.x)*smoothstep(.42,.5,p.y);
        p=mix(p,vec2(.34,.5)+rot(sin(t*2.1)*.10+sin(t*.9)*.05)*(p-vec2(.34,.5)),tw);
        // 长发
        float hw=smoothstep(.09,.21,ax)*smoothstep(.82,.50,p.y)*smoothstep(.40,.50,p.y)*(1.-tw*.8);
        p.x+=hw*(sin(t*1.9+p.y*13.)*.013+uWind*(.055+.022*sin(t*5.3+p.y*17.)));
        p.y+=hw*(uWind*.03+sin(t*2.3+p.x*9.)*.004);
        // 裙摆
        float sk=smoothstep(.45,.36,p.y)*smoothstep(.30,.34,p.y);
        p.x+=sk*(p.x-.232)*sin(t*2.+uStep*3.)*.02+sk*uWind*.012;
        // 头
        float hd=smoothstep(.775,.835,p.y)*smoothstep(.24,.12,ax);
        p=mix(p,vec2(.235,.79)+rot(uHead+sin(t*1.1)*.012)*(p-vec2(.235,.79)),hd);
        // 呆毛
        float ah=smoothstep(.955,1.,p.y);p.x+=ah*(sin(t*3.1)*.008+uWind*.02);
        // 呼吸
        p.y+=sin(t*1.7)*.0022*smoothstep(.5,.72,p.y);
        // 踏步
        float lg=smoothstep(.335,.22,uv.y);float sd=uv.x<.413?1.:-1.;
        p.y+=lg*max(0.,sin(uStep*3.14159)*sd)*.034;
        p.x+=sin(uStep*3.14159)*.006*smoothstep(.3,.7,p.y);
        vec3 q=vec3(p.x-.232,p.y,0.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vU,vP;uniform sampler2D uTex,uFaceT;uniform vec2 uFrom,uRimD;
      uniform float uEye,uMouth,uBlue,uSil,uRim,uLight,uDis,uRaw,uShade,uRedM,uA,uT,uOver,uClip;uniform vec3 uSilC,uRimC,uTone;
      ${NOISE}
      vec3 rampB(float l){vec3 c=mix(vec3(.028,.03,.06),vec3(.05,.13,.42),smoothstep(.06,.24,l));
        c=mix(c,vec3(.10,.33,.93),smoothstep(.22,.42,l));c=mix(c,vec3(.42,.70,1.),smoothstep(.45,.66,l));return mix(c,vec3(.93,.96,1.),smoothstep(.72,.95,l));}
      vec3 rampK(float l){vec3 c=mix(vec3(.03,.027,.03),vec3(.26,.24,.23),smoothstep(.05,.32,l));
        c=mix(c,vec3(.55,.52,.48),smoothstep(.34,.62,l));return mix(c,vec3(.9,.86,.79),smoothstep(.68,.95,l));}
      void main(){
        if(abs(vP.x-.232)>uClip)discard;
        vec4 s=texture2D(uTex,vU);vec3 c=s.rgb;
        vec2 e=(vU-vec2(.319,.84375))/vec2(.16644,.03906);
        if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){vec3 f=texture2D(uFaceT,vec2(e.x*360./684.,1.-(uEye+1.-e.y)/3.)).rgb;
          vec2 w=smoothstep(0.,.06,e)*smoothstep(1.,.94,e);c=mix(c,f,w.x*w.y);}
        e=(vU-vec2(.38558,.81797))/vec2(.04993,.02344);
        if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){float mx=mod(uMouth,3.),my=floor(uMouth/3.);
          vec3 f=texture2D(uFaceT,vec2((360.+(mx+clamp(e.x,.01,.99))*108.)/684.,1.-(my*90.+clamp(1.-e.y,.01,.99)*90.)/450.)).rgb;
          vec2 w=smoothstep(0.,.08,e)*smoothstep(1.,.92,e);c=mix(c,f,w.x*w.y);}
        float l=dot(c,vec3(.3,.55,.15));
        float bl=smoothstep(.02,.22,c.b-c.r);
        float sh=mix(1.,smoothstep(.0,.95,vP.y*.9+.25+(vP.x-.23)*.6),uShade);
        l=clamp((l-.03)*1.08,0.,1.);
        vec3 k=rampK(l*.92*sh);
        vec3 b=mix(rampK(l*1.05)*vec3(1.06,1.,.95),rampB(l*1.32+.02),bl);
        b=mix(b,c*1.04,uRaw)*mix(.62,1.,sh);
        float r=distance(vP,uFrom)+(vn(vP*34.)-.5)*.09;
        float m=smoothstep(uBlue*1.05+.012,uBlue*1.05-.012,r)*step(.001,uBlue);
        vec3 o=mix(k,b,m);
        float edge=smoothstep(.05,0.,abs(r-uBlue*1.05))*step(.001,uBlue)*step(uBlue,.985);
        o+=vec3(.25,.55,1.)*edge*1.3;
        vec3 rd=mix(vec3(.05,.01,.012),vec3(.86,.12,.07),smoothstep(.12,.5,l));rd=mix(rd,vec3(.95,.89,.78),smoothstep(.55,.85,l));
        o=mix(o,rd,uRedM);
        o*=uLight*uTone;
        o=mix(o,uSilC,uSil);
        float a2=texture2D(uTex,vU+uRimD).a;float a3=texture2D(uTex,vU+uRimD*.45).a;
        o+=uRimC*uRim*(1.-a2*.55-a3*.45)*step(.4,s.a);
        o=mix(o,vec3(1.25,1.16,1.),uOver*smoothstep(.25,.6,l+uOver*.6-.3));
        float a=s.a;
        if(uDis>.001){float n=vn(vP*vec2(20.,60.))*.6+vP.y*.4;float q=smoothstep(uDis*1.15-.04,uDis*1.15,n);a*=q;o+=vec3(.3,.6,1.)*(1.-smoothstep(0.,.1,n-uDis*1.15))*step(.01,uDis);}
        a*=uA;if(a<.03)discard;
        gl_FragColor=vec4(o,a);
      }`,
  })

/* ---------- 后期 ---------- */
const FS = `varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`
export const brightMat = () =>
  new THREE.ShaderMaterial({
    depthTest: false,
    uniforms: { t: { value: null }, uTh: { value: 0.78 } },
    vertexShader: FS,
    fragmentShader: `varying vec2 vU;uniform sampler2D t;uniform float uTh;void main(){vec3 c=min(texture2D(t,vU).rgb,vec3(4.));
      float l=max(c.r*.8,max(c.g,c.b*.86));gl_FragColor=vec4(c*smoothstep(uTh,uTh+.5,l),1.);}`,
  })
export const blurMat = () =>
  new THREE.ShaderMaterial({
    depthTest: false,
    uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } },
    vertexShader: FS,
    fragmentShader: `varying vec2 vU;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vU).rgb*.227;
      c+=(texture2D(t,vU+d*1.385).rgb+texture2D(t,vU-d*1.385).rgb)*.316;c+=(texture2D(t,vU+d*3.23).rgb+texture2D(t,vU-d*3.23).rgb)*.0702;gl_FragColor=vec4(c,1.);}`,
  })
export const postMat = () =>
  new THREE.ShaderMaterial({
    depthTest: false,
    uniforms: {
      t: { value: null },
      b1: { value: null },
      b2: { value: null },
      uT: G.uT,
      uRes: { value: new THREE.Vector2(1280, 720) },
      uZoom: { value: 0 },
      uWhip: { value: new THREE.Vector2() },
      uGl: { value: 0 },
      uInv: { value: 0 },
      uFlash: { value: 0 },
      uFlashC: { value: C(BONE) },
      uFade: { value: 1 },
      uBar: { value: 0.12 },
      uCctv: { value: 0 },
      uVig: { value: 1 },
      uTone: { value: 0.5 },
      uShift: { value: 1 },
      uBloom: { value: 1 },
      uGrain: { value: 1 },
      uExp: { value: 1 },
    },
    vertexShader: FS,
    fragmentShader: /* glsl */ `
      varying vec2 vU;uniform sampler2D t,b1,b2;uniform vec2 uRes,uWhip;uniform vec3 uFlashC;
      uniform float uT,uZoom,uGl,uInv,uFlash,uFade,uBar,uCctv,uVig,uTone,uShift,uBloom,uGrain,uExp;
      ${NOISE}
      vec3 S(vec2 u){float s=uShift*.0011;vec2 c=(u-.5)*2.;
        return vec3(texture2D(t,u+vec2(s,s*.4)+c*s*.7).r,texture2D(t,u).g,texture2D(t,u-vec2(s,0.)-c*s*.7).b);}
      void main(){
        vec2 u=vU;float asp=uRes.x/uRes.y;
        if(uCctv>0.){vec2 c=u-.5;u=.5+c*(1.+.10*uCctv*dot(c,c));}
        if(uGl>0.){float row=floor(u.y*26.);float k=floor(uT*24.);float r=h21(vec2(row,k));
          u.x+=step(1.-uGl*.55,r)*(h21(vec2(k,row))-.5)*.22*uGl;}
        vec3 c;
        if(abs(uZoom)>.002||dot(uWhip,uWhip)>1e-6){c=vec3(0.);float j=h21(vU*uRes+uT)*.12;
          for(int i=0;i<9;i++){float k=(float(i)/8.+j)-.5;c+=texture2D(t,u+(u-.5)*uZoom*(k-.5)+uWhip*k).rgb;}c/=9.;}
        else c=S(u);
        c+=(texture2D(b1,u).rgb*.42+texture2D(b2,u).rgb*.62)*uBloom;
        c*=uExp;
        // 油墨曲线
        c=c/(1.+max(vec3(0.),c-.82)*.55);
        c=mix(c,c*c*(3.-2.*c),.35);
        float l=dot(c,vec3(.32,.5,.18));
        // 半调网点：只咬在中暗部，像印坏的宣传画
        vec2 px=vU*uRes*(1080./uRes.y);mat2 m=mat2(.7071,.7071,-.7071,.7071);
        vec2 g=fract(m*px/6.5)-.5;float dt=length(g)*1.41;
        float w=smoothstep(.03,.20,l)*smoothstep(.62,.30,l);
        c*=1.-uTone*w*.42*smoothstep(l*1.6+.22,l*1.6+.62,dt);
        c=mix(c,1.-c,uInv);
        c=mix(c,uFlashC,uFlash);
        vec2 v=(vU-.5)*vec2(1.05,1.);c*=1.-uVig*smoothstep(.28,.80,length(v))*.72;
        if(uCctv>0.){float sl=.82+.18*sin(vU.y*uRes.y*1.6);c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.,.95,.88),uCctv*.25)*mix(1.,sl,uCctv);
          c+=.04*uCctv*step(.985,fract(vU.y-uT*.21));}
        float gr=h21(vU*uRes+fract(uT*13.)*91.)-.5;c+=gr*.085*uGrain*(.45+l);
        float dust=step(.9997,h21(floor(vU*uRes/3.)+floor(uT*10.)));c+=dust*.25*uGrain;
        c*=uFade;
        float bar=step(uBar,vU.y)*step(uBar,1.-vU.y);c*=bar;
        gl_FragColor=vec4(clamp(c,0.,1.),1.);
      }`,
  })
