// r170-compatible spatial post stack. No temporal history, SSR or SSGI claims.
import * as THREE from 'three';
export interface PostSettings {
  /** Camera-space focus distance and sharp range, world units. */
  focus?: number; focusRange?: number; aperture?: number;
  /** Spatial single-scale glow, not physical lens flare. */
  bloom?: number; threshold?: number; radius?: number;
  saturation?: number; contrast?: number; exposure?: number; vignette?: number;
  outline?: number;
}
export function postValues(o: PostSettings = {}) {
  const v = { focus: o.focus ?? 8, focusRange: o.focusRange ?? 3, aperture: o.aperture ?? 0, bloom: o.bloom ?? 0, threshold: o.threshold ?? 0.8, radius: o.radius ?? 5, saturation: o.saturation ?? 1, contrast: o.contrast ?? 1, exposure: o.exposure ?? 1, vignette: o.vignette ?? 0, outline: o.outline ?? 0 };
  if (!Object.values(v).every(Number.isFinite) || v.focus <= 0 || v.focusRange <= 0 || v.aperture < 0 || v.aperture > 24 || v.radius < 0 || v.radius > 32 || v.bloom < 0 || v.threshold < 0 || v.saturation < 0 || v.contrast < 0 || v.exposure < 0 || v.vignette < 0 || v.vignette > 1 || v.outline < 0 || v.outline > 1) throw new Error('[post] invalid settings');
  return v;
}
/** Color and real fragment depth from the SAME pass: atlas alpha-discard is respected. */
export class SpatialPost {
  private target: THREE.WebGLRenderTarget;
  private scene = new THREE.Scene();
  private camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private material: THREE.ShaderMaterial;
  private quad: THREE.Mesh;
  constructor(w: number, h: number) {
    this.target = new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true });
    this.target.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    this.material = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: {
      colorMap: { value: this.target.texture }, depthMap: { value: this.target.depthTexture }, pixel: { value: new THREE.Vector2(1 / w, 1 / h) }, near: { value: 0.1 }, far: { value: 1500 },
      ...Object.fromEntries(Object.entries(postValues()).map(([k, value]) => [k, { value }])),
    }, vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `
      varying vec2 vUv; uniform sampler2D colorMap,depthMap; uniform vec2 pixel;
      uniform float near,far,focus,focusRange,aperture,bloom,threshold,radius,saturation,contrast,exposure,vignette,outline;
      float depthAt(vec2 uv){float z=texture2D(depthMap,clamp(uv,0.,1.)).x*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
      vec3 col(vec2 uv){return texture2D(colorMap,clamp(uv,0.,1.)).rgb;}
      void main(){
        float d=depthAt(vUv),coc=clamp((abs(d-focus)-focusRange)/max(d,0.001),0.,1.)*aperture;
        vec3 c=col(vUv),blur=c,glow=vec3(0.);float weight=1.;
        for(int i=0;i<16;i++){
          float angle=float(i)*2.39996323; vec2 dir=vec2(cos(angle),sin(angle))*sqrt((float(i)+.5)/16.);
          vec2 uv=vUv+dir*pixel*coc;
          // Reject near foreground bleeding into a focused subject.
          float w=step(d*.8,depthAt(uv));blur+=col(uv)*w;weight+=w;
          vec3 b=col(vUv+dir*pixel*radius);glow+=max(b-vec3(threshold),vec3(0.));
        }
        c=blur/weight+glow*(bloom/16.);
        float edge=abs(depthAt(vUv+vec2(pixel.x,0.))-d)+abs(depthAt(vUv+vec2(0.,pixel.y))-d);
        c*=1.-outline*smoothstep(.02,.2,edge/max(d,.001));
        c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,saturation);
        c=(c*exposure-.5)*contrast+.5;
        vec2 q=vUv*(1.-vUv);c*=1.-vignette*(1.-pow(clamp(q.x*q.y*16.,0.,1.),.3));
        gl_FragColor=vec4(max(c,vec3(0.)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material); this.scene.add(this.quad);
  }
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, settings: PostSettings) {
    const values = postValues(settings), u = this.material.uniforms;
    for (const [k, v] of Object.entries(values)) u[k].value = v;
    u.near.value = camera.near; u.far.value = camera.far;
    const old = renderer.getRenderTarget();
    try { renderer.setRenderTarget(this.target); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(old); renderer.render(this.scene, this.camera); }
    finally { renderer.setRenderTarget(old); }
  }
  dispose() { this.target.depthTexture?.dispose(); this.target.dispose(); this.quad.geometry.dispose(); this.material.dispose(); }
}
