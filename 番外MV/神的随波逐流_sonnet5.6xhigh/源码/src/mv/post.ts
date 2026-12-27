import * as THREE from "three";

export type FX = {
  bloom: number;
  threshold: number;
  focus: number;
  aperture: number;
  tilt: number;
  vignette: number;
  grain: number;
  aberration: number;
  saturation: number;
  contrast: number;
  exposure: number;
  tint: [number, number, number];
  lift: [number, number, number];
  flash: number;
  flashColor: string;
  fade: number;
  letterbox: number;
  zoomBlur: number;
  whip: [number, number];
  shake: [number, number];
  wipeType: number;
  wipe: number;
  wipeColor: string;
};

export const defaultFX = (): FX => ({
  bloom: 0.65,
  threshold: 0.95,
  focus: 10,
  aperture: 1.1,
  tilt: 0.25,
  vignette: 0.42,
  grain: 0.035,
  aberration: 0.15,
  saturation: 1.06,
  contrast: 1.03,
  exposure: 1,
  tint: [1, 1, 1],
  lift: [0, 0, 0],
  flash: 0,
  flashColor: "#fff6e0",
  fade: 0,
  letterbox: 0,
  zoomBlur: 0,
  whip: [0, 0],
  shake: [0, 0],
  wipeType: 0,
  wipe: 1,
  wipeColor: "#fff3e0",
});

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

function pass(frag: string, uniforms: Record<string, THREE.IUniform>) {
  return new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
}

export class Post {
  scene: THREE.WebGLRenderTarget;
  private bright: THREE.WebGLRenderTarget[] = [];
  private blurA: THREE.WebGLRenderTarget;
  private blurB: THREE.WebGLRenderTarget;
  private half: THREE.WebGLRenderTarget;
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private quadScene = new THREE.Scene();
  private quad: THREE.Mesh;
  private down = pass(
    `uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThr; varying vec2 vUv;
     void main(){ vec3 c = (texture2D(tSrc,vUv+uTexel*vec2(-1,-1)).rgb + texture2D(tSrc,vUv+uTexel*vec2(1,-1)).rgb
        + texture2D(tSrc,vUv+uTexel*vec2(-1,1)).rgb + texture2D(tSrc,vUv+uTexel*vec2(1,1)).rgb)*0.25;
       if(uThr>0.0){ float br=max(c.r,max(c.g,c.b)); c *= smoothstep(uThr, uThr+0.45, br); c = min(c, vec3(4.0)); }
       gl_FragColor = vec4(c,1.0); }`,
    { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uThr: { value: 0 } },
  );
  private up = pass(
    `uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
     void main(){ vec3 c = vec3(0.0);
       for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ float w = (x==0?2.0:1.0)*(y==0?2.0:1.0); c += texture2D(tSrc, vUv+vec2(x,y)*uTexel).rgb*w; }
       gl_FragColor = vec4(c/16.0, 1.0); }`,
    { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } },
  );
  private blur = pass(
    `uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
     void main(){ vec3 c = texture2D(tSrc,vUv).rgb*0.227;
       c += (texture2D(tSrc,vUv+uDir*1.385).rgb + texture2D(tSrc,vUv-uDir*1.385).rgb)*0.316;
       c += (texture2D(tSrc,vUv+uDir*3.23).rgb + texture2D(tSrc,vUv-uDir*3.23).rgb)*0.07;
       gl_FragColor = vec4(c,1.0); }`,
    { tSrc: { value: null }, uDir: { value: new THREE.Vector2() } },
  );
  private comp: THREE.ShaderMaterial;

  constructor() {
    const rt = (w: number, h: number) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false });
    this.scene = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 4 });
    this.scene.depthTexture = new THREE.DepthTexture(16, 16);
    for (let i = 0; i < 5; i++) this.bright.push(rt(4, 4));
    this.half = rt(8, 8);
    this.blurA = rt(4, 4);
    this.blurB = rt(4, 4);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quadScene.add(this.quad);
    this.comp = pass(
      /* glsl */ `
      uniform sampler2D tScene, tBloom, tBlur, tDepth;
      uniform float uNear, uFar, uFocus, uAperture, uTilt, uBloom, uVig, uGrain, uAber, uSat, uCon, uExp, uFade, uLetter, uZoom, uTime, uFlash, uWipe;
      uniform vec2 uWhip, uShake, uRes; uniform vec3 uTint, uLift, uFlashCol, uWipeCol; uniform int uWipeType;
      varying vec2 vUv;
      float linZ(float d){ return uNear*uFar/(uFar - d*(uFar-uNear)); }
      float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
      vec3 take(vec2 uv){
        float d = linZ(texture2D(tDepth, uv).x);
        float coc = clamp((abs(d - uFocus)/max(d,0.1) - 0.08) * uAperture, 0.0, 1.0);
        coc = max(coc, smoothstep(0.27, 0.52, abs(uv.y-0.5)) * uTilt);
        vec3 s = texture2D(tScene, uv).rgb;
        if(coc < 0.01) return s;
        return mix(s, texture2D(tBlur, uv).rgb, smoothstep(0.0, 0.9, coc));
      }
      void main(){
        vec2 uv = (vUv - 0.5) * (1.0 - 2.0*max(abs(uShake.x),abs(uShake.y))) + 0.5 + uShake;
        vec3 col = vec3(0.0);
        if(abs(uWhip.x)+abs(uWhip.y)+abs(uZoom) > 0.001){
          float j = hh(vUv*uRes) - 0.5;
          for(int i=0;i<12;i++){ float k = (float(i)+j)/11.0 - 0.5; col += take(uv + uWhip*k + (uv-0.5)*uZoom*k); }
          col /= 12.0;
        } else col = take(uv);
        if(uAber>0.001){
          vec2 q = uv-0.5; vec2 dir = q*dot(q,q)*uAber*0.05;
          col.r = mix(col.r, texture2D(tScene, uv+dir).r, clamp(uAber,0.0,0.7));
          col.b = mix(col.b, texture2D(tScene, uv-dir).b, clamp(uAber,0.0,0.7));
        }
        col += texture2D(tBloom, uv).rgb * uBloom;
        col *= uExp;
        vec3 hi = 0.8 + 0.2*(1.0 - exp(-max(col-0.8, 0.0)/0.35));
        col = mix(col, hi, step(vec3(0.8), col));
        float l = dot(col, vec3(0.2126,0.7152,0.0722));
        col = max(mix(vec3(l), col, uSat), 0.0);
        col = col*uTint + uLift;
        col = mix(col*12.92, 1.055*pow(max(col,0.0), vec3(1.0/2.4))-0.055, step(vec3(0.0031308), col));
        col = (col-0.5)*uCon + 0.5;
        vec2 vq = vUv - 0.5; vq.x *= uRes.x/uRes.y;
        col *= 1.0 - uVig * smoothstep(0.35, 1.15, length(vq));
        col += (hh(vUv*uRes + fract(uTime*13.7)*91.0) - 0.5) * uGrain;
        col = mix(col, uFlashCol, clamp(uFlash,0.0,1.0));
        if(uWipeType > 0 && abs(uWipe) < 0.999){
          float cover = 0.0; vec3 wc = uWipeCol;
          float ph = uWipe; float aspect = uRes.x/uRes.y; float px = 2.0/uRes.y;
          if(uWipeType == 1){
            float edge = ph < 0.0 ? (1.0+ph)*1.6 - 0.3 : ph*1.6 - 0.3;
            float side = ph < 0.0 ? 1.0 : -1.0;
            vec2 q = vec2(vUv.x*aspect, vUv.y);
            // 层叠的软云球：从后到前
            vec3 cc = wc; float cv = 0.0;
            for(int L=0; L<3; L++){
              float fl = float(L);
              float lead = (0.11 - fl*0.085) * side;
              for(int i=0;i<9;i++){
                float fi = float(i);
                float r = 0.13 + 0.09*hh(vec2(fi, fl+1.0));
                vec2 cen = vec2((edge + lead*1.0 - side*0.03 + 0.06*hh(vec2(fl, fi)))*aspect, (fi + 0.5*hh(vec2(fi*3.0, fl)))/8.0 - 0.02);
                vec2 dv = q - cen;
                float d = length(dv);
                float m = smoothstep(r+px, r-px, d);
                if(m > 0.0){
                  vec3 nrm = vec3(dv/r, sqrt(max(0.0, 1.0 - d*d/(r*r))));
                  float lit = dot(normalize(nrm), normalize(vec3(-0.4, 0.7, 0.6)));
                  vec3 pc = wc * (0.8 + 0.1*fl + 0.16*lit);
                  cc = mix(cc, pc, m); cv = max(cv, m);
                }
              }
              float core = smoothstep(-px, px, side*((edge - side*0.03 - fl*0.03*side) - vUv.x));
              if(core > 0.0 && L == 0){ cv = max(cv, core); }
            }
            float body = smoothstep(-px, px, side*(edge - side*0.06 - vUv.x));
            float soft = vn(q*3.0 + vec2(uTime*0.3,0.0))*0.5 + vn(q*8.0)*0.25;
            vec3 bc = wc*(0.93 + 0.12*soft);
            float inner = smoothstep(0.04, 0.2, side*(edge - vUv.x));
            cc = mix(cc, bc, inner*body);
            cover = max(cv, body);
            wc = cc;
          } else if(uWipeType == 2){
            vec2 q = vUv-0.5; q.x*=aspect; float a = atan(q.y,q.x) + ph*1.2;
            float rr = abs(ph)*1.25*(1.0+0.09*abs(cos(a*4.0)));
            float dist = length(q) - rr;
            cover = smoothstep(-px, px, dist);
            wc = mix(vec3(1.0,0.82,0.42), wc, smoothstep(0.012, 0.02, dist));
          } else {
            float n = vn(vUv*vec2(aspect,1.0)*5.0)*0.45 + vn(vUv*vec2(aspect,1.0)*19.0)*0.12 + (ph<0.0 ? vUv.x : 1.0-vUv.x)*0.43;
            float th = 1.0 - abs(ph);
            cover = smoothstep(n-0.015, n+0.015, th*1.04-0.02);
            float rim = smoothstep(th-0.07, th, n);
            wc = mix(wc, vec3(1.0,0.72,0.5), rim*0.8);
          }
          col = mix(col, wc, cover);
        }
        float bar = uLetter * 0.115;
        col *= smoothstep(bar-0.001, bar+0.001, vUv.y) * smoothstep(bar-0.001, bar+0.001, 1.0-vUv.y);
        col *= 1.0 - uFade;
        gl_FragColor = vec4(col, 1.0);
      }`,
      {
        tScene: { value: null },
        tBloom: { value: null },
        tBlur: { value: null },
        tDepth: { value: null },
        uNear: { value: 0.1 },
        uFar: { value: 600 },
        uFocus: { value: 10 },
        uAperture: { value: 1 },
        uTilt: { value: 0 },
        uBloom: { value: 1 },
        uVig: { value: 0.4 },
        uGrain: { value: 0.03 },
        uAber: { value: 0 },
        uSat: { value: 1 },
        uCon: { value: 1 },
        uExp: { value: 1 },
        uFade: { value: 0 },
        uLetter: { value: 0 },
        uZoom: { value: 0 },
        uTime: { value: 0 },
        uFlash: { value: 0 },
        uWipe: { value: 1 },
        uWipeType: { value: 0 },
        uWhip: { value: new THREE.Vector2() },
        uShake: { value: new THREE.Vector2() },
        uRes: { value: new THREE.Vector2(16, 9) },
        uTint: { value: new THREE.Vector3(1, 1, 1) },
        uLift: { value: new THREE.Vector3() },
        uFlashCol: { value: new THREE.Color() },
        uWipeCol: { value: new THREE.Color() },
      },
    );
  }

  setSize(w: number, h: number) {
    this.scene.setSize(w, h);
    let bw = w,
      bh = h;
    for (const r of this.bright) {
      bw = Math.max(2, Math.round(bw / 2));
      bh = Math.max(2, Math.round(bh / 2));
      r.setSize(bw, bh);
    }
    this.half.setSize(Math.round(w / 2), Math.round(h / 2));
    this.blurA.setSize(Math.round(w / 4), Math.round(h / 4));
    this.blurB.setSize(Math.round(w / 4), Math.round(h / 4));
    this.comp.uniforms.uRes.value.set(w, h);
  }

  private run(r: THREE.WebGLRenderer, m: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) {
    this.quad.material = m;
    r.setRenderTarget(target);
    r.render(this.quadScene, this.cam);
  }

  render(r: THREE.WebGLRenderer, fx: FX, t: number, camera: THREE.PerspectiveCamera) {
    const w = this.scene.width,
      h = this.scene.height;
    // bloom
    let src: THREE.Texture = this.scene.texture;
    let sw = w,
      sh = h;
    for (let i = 0; i < this.bright.length; i++) {
      this.down.uniforms.tSrc.value = src;
      this.down.uniforms.uTexel.value.set(0.75 / sw, 0.75 / sh);
      this.down.uniforms.uThr.value = i === 0 ? fx.threshold : 0;
      this.run(r, this.down, this.bright[i]);
      src = this.bright[i].texture;
      sw = this.bright[i].width;
      sh = this.bright[i].height;
    }
    this.up.blending = THREE.AdditiveBlending;
    this.up.transparent = true;
    r.autoClear = false;
    for (let i = this.bright.length - 1; i > 0; i--) {
      const s = this.bright[i];
      this.up.uniforms.tSrc.value = s.texture;
      this.up.uniforms.uTexel.value.set(1 / s.width, 1 / s.height);
      this.run(r, this.up, this.bright[i - 1]);
    }
    r.autoClear = true;
    // dof blur
    this.down.uniforms.uThr.value = 0;
    this.down.uniforms.tSrc.value = this.scene.texture;
    this.down.uniforms.uTexel.value.set(0.75 / w, 0.75 / h);
    this.run(r, this.down, this.half);
    this.down.uniforms.tSrc.value = this.half.texture;
    this.down.uniforms.uTexel.value.set(1 / this.half.width, 1 / this.half.height);
    this.run(r, this.down, this.blurA);
    const scale = this.blurA.height / 270;
    for (let k = 0; k < 2; k++) {
      this.blur.uniforms.tSrc.value = this.blurA.texture;
      this.blur.uniforms.uDir.value.set(((k + 1) * 0.9 * scale) / this.blurA.width, 0);
      this.run(r, this.blur, this.blurB);
      this.blur.uniforms.tSrc.value = this.blurB.texture;
      this.blur.uniforms.uDir.value.set(0, ((k + 1) * 0.9 * scale) / this.blurA.height);
      this.run(r, this.blur, this.blurA);
    }

    const u = this.comp.uniforms;
    u.tScene.value = this.scene.texture;
    u.tBloom.value = this.bright[0].texture;
    u.tBlur.value = this.blurA.texture;
    u.tDepth.value = this.scene.depthTexture;
    u.uNear.value = camera.near;
    u.uFar.value = camera.far;
    u.uFocus.value = fx.focus;
    u.uAperture.value = fx.aperture;
    u.uTilt.value = fx.tilt;
    u.uBloom.value = fx.bloom * 0.42;
    u.uVig.value = fx.vignette;
    u.uGrain.value = fx.grain;
    u.uAber.value = fx.aberration;
    u.uSat.value = fx.saturation;
    u.uCon.value = fx.contrast;
    u.uExp.value = fx.exposure;
    u.uFade.value = fx.fade;
    u.uLetter.value = fx.letterbox;
    u.uZoom.value = fx.zoomBlur;
    u.uTime.value = t;
    u.uFlash.value = fx.flash;
    u.uFlashCol.value.set(fx.flashColor).convertLinearToSRGB();
    u.uWipeType.value = fx.wipeType;
    u.uWipe.value = fx.wipe;
    u.uWipeCol.value.set(fx.wipeColor).convertLinearToSRGB();
    u.uWhip.value.set(fx.whip[0], fx.whip[1]);
    u.uShake.value.set(fx.shake[0], fx.shake[1]);
    u.uTint.value.set(...fx.tint);
    u.uLift.value.set(...fx.lift);
    this.run(r, this.comp, null);
  }
}
