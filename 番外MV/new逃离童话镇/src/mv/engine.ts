import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import atlasUrl from "../assets/cast_atlas.png";
import { R } from "./actor";
import { clamp, hit, PT_SCALE } from "./kit";
import { Lyrics } from "./text3d";
import { DUR } from "./timeline";

export interface Env { bg: number; fog: number; fogD: number; amb: number; ambI: number; sky?: number; gnd?: number; hemiI?: number; key: number; keyI: number; keyPos: [number, number, number]; bloom: number; sat: number; grain?: number; vig?: number }
export interface FxO { sat?: number; bloom?: number; dim?: number; ca?: number; tint?: number; tintK?: number }
export interface Ctx { T: number; u: number; d: number; s: number; p: any; cam: THREE.PerspectiveCamera; mv: MV }
export interface MvSet { group: THREE.Group; env: Env; update(x: Ctx): void }
export type CamSet = (px: number, py: number, pz: number, lx: number, ly: number, lz: number, fov?: number, roll?: number) => void;
export interface Shot { s: number; e: number; set: string; cam: (c: CamSet, u: number, d: number, x: Ctx) => void; p?: any; fx?: (T: number) => FxO; flash?: [number, number, number?, number?][]; shake?: [number, number, number?][] }

const FX = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, ca: { value: 0 }, sat: { value: 1 }, vig: { value: 0.8 }, grain: { value: 0.06 }, flash: { value: 0 }, flashC: { value: new THREE.Color(1, 1, 1) }, dim: { value: 1 }, tint: { value: new THREE.Color(1, 1, 1) }, tintK: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time,ca,sat,vig,grain,flash,dim,tintK; uniform vec3 flashC,tint; varying vec2 vUv;
  float h(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
  void main(){ vec2 uv=vUv; vec2 c=uv-.5; float k=.0012+ca*.014;
    vec3 col; col.r=texture2D(tDiffuse,uv+c*k).r; col.g=texture2D(tDiffuse,uv).g; col.b=texture2D(tDiffuse,uv-c*k).b;
    float l=dot(col,vec3(.299,.587,.114)); col=mix(vec3(l),col,sat); col=mix(col,col*tint*1.6,tintK);
    float v=smoothstep(1.05,.22,length(c*vec2(1.25,1.))); col*=mix(1.,v,vig);
    col+=(h(gl_FragCoord.xy+floor(time*24.)*17.)-.5)*grain; col+=flashC*flash; col*=dim;
    gl_FragColor=vec4(col,1.); }`,
};

export class MV {
  renderer: THREE.WebGLRenderer; composer: EffectComposer; world = new THREE.Scene(); cam = new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 600);
  tScene = new THREE.Scene(); tCam = new THREE.PerspectiveCamera(35, 16 / 9, 0.1, 100);
  sets: Record<string, MvSet> = {}; shots: Shot[] = []; curName = ""; lyrics: Lyrics; bloom: UnrealBloomPass; fx: ShaderPass;
  amb = new THREE.AmbientLight(0xffffff, 0.5); hemi = new THREE.HemisphereLight(0xffffff, 0x222222, 0.4); key = new THREE.DirectionalLight(0xffffff, 1.2);
  flashes: [number, number, number, number][] = []; shakes: [number, number, number][] = []; env!: Env; w = 1280; h = 720;
  constructor(public canvas: HTMLCanvasElement, w: number, h: number) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); this.renderer.toneMapping = THREE.NoToneMapping;
    this.world.add(this.amb, this.hemi, this.key, this.key.target);
    const ta = new THREE.AmbientLight(0xffffff, 0.45), td = new THREE.DirectionalLight(0xffffff, 0.9), tr = new THREE.DirectionalLight(0x9fb8ff, 0.35);
    td.position.set(-3, 5, 8); tr.position.set(4, -3, 5); this.tScene.add(ta, td, tr); this.tCam.position.set(0, 0, 10); this.tCam.lookAt(0, 0, 0);
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.world, this.cam));
    const tp = new RenderPass(this.tScene, this.tCam); tp.clear = false; tp.clearDepth = true; this.composer.addPass(tp);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.6, 0.5, 0.9); this.composer.addPass(this.bloom);
    this.fx = new ShaderPass(FX as any); this.composer.addPass(this.fx); this.composer.addPass(new OutputPass());
    this.lyrics = new Lyrics(this.tScene); this.resize(w, h);
  }
  static async loadAtlas() {
    const t = await new THREE.TextureLoader().loadAsync(atlasUrl);
    t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; R.atlas = t;
  }
  addSet(name: string, s: MvSet) { s.group.visible = false; this.world.add(s.group); this.sets[name] = s; }
  setShots(sh: Shot[]) {
    this.shots = sh.sort((a, b) => a.s - b.s);
    for (const s of sh) { for (const f of s.flash ?? []) this.flashes.push([f[0], f[1], f[2] ?? 0.18, f[3] ?? 0xffffff]); for (const k of s.shake ?? []) this.shakes.push([k[0], k[1], k[2] ?? 0.2]); }
  }
  resize(w: number, h: number) {
    this.w = w; this.h = h; this.renderer.setSize(w, h, false); this.composer.setSize(w, h);
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.tCam.aspect = w / h; this.tCam.updateProjectionMatrix();
    // 字幕区随画幅缩放，竖屏时整体缩小
    const s = Math.min(1, (w / h) / (16 / 9)); this.lyrics.root.scale.setScalar(s);
  }
  private applyEnv(e: Env) {
    this.env = e; this.world.background = new THREE.Color(e.bg); this.world.fog = new THREE.FogExp2(e.fog, e.fogD);
    this.amb.color.set(e.amb); this.amb.intensity = e.ambI; this.hemi.color.set(e.sky ?? e.amb); this.hemi.groundColor.set(e.gnd ?? 0x111111); this.hemi.intensity = e.hemiI ?? 0.35;
    this.key.color.set(e.key); this.key.intensity = e.keyI; this.key.position.set(...e.keyPos);
  }
  shotAt(T: number) { let s = this.shots[0]; for (const x of this.shots) if (T >= x.s) s = x; return s; }
  render(T: number) {
    T = clamp(T, 0, DUR); const shot = this.shotAt(T);
    if (shot.set !== this.curName) { if (this.sets[this.curName]) this.sets[this.curName].group.visible = false; this.curName = shot.set; const s = this.sets[shot.set]; s.group.visible = true; this.applyEnv(s.env); }
    const set = this.sets[shot.set]; const x: Ctx = { T, u: T - shot.s, d: shot.e - shot.s, s: shot.s, p: shot.p ?? {}, cam: this.cam, mv: this };
    let roll = 0; const cam = this.cam;
    shot.cam((px, py, pz, lx, ly, lz, fov = 40, r = 0) => { cam.position.set(px, py, pz); cam.lookAt(lx, ly, lz); cam.fov = fov; roll = r; }, x.u, x.d, x);
    let sh = 0; for (const [t, k, d] of this.shakes) sh += k * hit(T, t, d);
    const hand = 0.012; cam.position.x += Math.sin(T * 1.3) * hand + Math.sin(T * 47) * sh * 0.5; cam.position.y += Math.sin(T * 1.7 + 1) * hand + Math.cos(T * 53) * sh * 0.5;
    cam.rotateZ(roll + Math.sin(T * 61) * sh * 0.08); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    PT_SCALE.value = (this.renderer.domElement.height || this.h) / (2 * Math.tan((cam.fov * Math.PI) / 360));
    set.update(x); this.lyrics.update(T);
    let fl = 0; const fc = new THREE.Color(0, 0, 0);
    for (const [t, k, d, c] of this.flashes) { const v = k * 0.6 * hit(T, t, d * 0.5); if (v > 0.002) { fl += v; fc.add(new THREE.Color(c).multiplyScalar(v)); } }
    const o = shot.fx?.(T) ?? {}; const e = this.env; const u = this.fx.uniforms as any;
    u.time.value = T; u.flash.value = Math.min(1.4, fl); if (fl > 0) u.flashC.value.copy(fc.multiplyScalar(1 / fl));
    u.sat.value = o.sat ?? e.sat; u.vig.value = e.vig ?? 0.85; u.grain.value = e.grain ?? 0.06; u.ca.value = (o.ca ?? 0) + Math.min(1, sh * 4);
    u.tint.value.set(o.tint ?? 0xffffff); u.tintK.value = o.tintK ?? 0;
    const fade = clamp(T / 0.8) * (1 - clamp((T - (DUR - 2.4)) / 2.1)); u.dim.value = (o.dim ?? 1) * fade;
    this.bloom.strength = (o.bloom ?? e.bloom) * 0.8;
    this.composer.render();
  }
}
