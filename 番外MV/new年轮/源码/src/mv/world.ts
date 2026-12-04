// 软 3D 世界：全部程序化（不使用任何生成的背景图）。
// 包含：古树/长椅/老式路灯/白山茶/许愿丝带/雨夜水洼/树桩年轮舞台/琥珀晶/沙漏/剧场幕布与空座。
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { FLOWERS, hash } from './events';

export interface Env {
  skyTop: string; skyBot: string; sunGlow: string; sunGlowK: number;
  fog: string; fogDensity: number;
  ground: string; canopy: string; canopyGlow: number; trunk: string; grass: string;
  hemiSky: string; hemiGnd: string; hemiInt: number;
  sunColor: string; sunInt: number; sunAz: number; sunEl: number;
  starK: number; moonK: number; cloudK: number; cloudColor: string;
  petalK: number; leafK: number; snowK: number; rainK: number;
  fireflyK: number; fireflyColor: string; dustK: number; dustColor: string; bokehK: number; bokehColor: string;
  ringK: number; ringColor: string; godRayK: number;
  lampK: number;
  bloom: number; vignette: number; warmth: number; grain: number; exposure: number;
  charTint: string; rimColor: string; rimK: number; desat: number;
}

const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function groundH(x: number, z: number): number {
  const r = Math.hypot(x, z);
  const k = sstep(13, 42, r);
  if (k <= 0) return 0;
  const n = Math.sin(x * 0.075 + 1.3) * Math.cos(z * 0.068 - 0.4) * 2.6 + Math.sin(x * 0.16 + z * 0.12) * 0.9 + Math.cos(z * 0.21 - x * 0.05) * 0.6;
  return k * (n + 2.4) * 1.5;
}

function makeCanvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): { tex: THREE.CanvasTexture; cv: HTMLCanvasElement } {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d')!);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, cv };
}

function glowTex(core = 0.18): THREE.CanvasTexture {
  return makeCanvasTex(128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(core, 'rgba(255,255,255,0.85)');
    gr.addColorStop(0.45, 'rgba(255,255,255,0.22)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }).tex;
}

function barkTex() {
  const { tex, cv } = makeCanvasTex(256, 512, (g) => {
    g.fillStyle = '#d9d2cb'; g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 150; i++) {
      const x = hash(i) * 256, w = 2 + hash(i + 9) * 7, l = 120 + hash(i + 3) * 360, y = hash(i + 5) * 512;
      g.strokeStyle = `rgba(${90 + hash(i + 1) * 60},${80 + hash(i + 2) * 50},${70 + hash(i + 4) * 40},${0.25 + hash(i + 6) * 0.35})`;
      g.lineWidth = w;
      g.beginPath(); g.moveTo(x, y);
      for (let k = 1; k <= 8; k++) g.lineTo(x + Math.sin(k * 1.3 + i) * 5, y + (l * k) / 8);
      g.stroke();
    }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return { tex, cv };
}

function woodRings() {
  const radii: number[] = [];
  let r = 0.05;
  for (let k = 0; k < 32; k++) { r += 0.018 + hash(k + 300) * 0.02; radii.push(r); }
  const s = 0.965 / r;
  for (let k = 0; k < radii.length; k++) radii[k] *= s;
  const { tex, cv } = makeCanvasTex(1024, 1024, (g) => {
    const c = 512;
    const bg = g.createRadialGradient(c, c, 0, c, c, c);
    bg.addColorStop(0, '#f1dcb4'); bg.addColorStop(0.7, '#e2c290'); bg.addColorStop(1, '#b98e5e');
    g.fillStyle = bg; g.fillRect(0, 0, 1024, 1024);
    for (let k = 0; k < 90; k++) {
      const rr = (k / 90) * c * 0.96;
      g.strokeStyle = `rgba(150,105,62,${0.06 + hash(k + 500) * 0.08})`;
      g.lineWidth = 1;
      g.beginPath(); g.arc(c, c, rr, 0, Math.PI * 2); g.stroke();
    }
    radii.forEach((rn, k) => {
      g.strokeStyle = `rgba(118,74,40,${0.45 + hash(k + 400) * 0.3})`;
      g.lineWidth = 2 + hash(k + 410) * 4;
      g.beginPath();
      for (let a = 0; a <= 64; a++) {
        const th = (a / 64) * Math.PI * 2;
        const rr = rn * c * (1 + Math.sin(th * 3 + k) * 0.006 + Math.sin(th * 7 + k * 2) * 0.003);
        const x = c + Math.cos(th) * rr, y = c + Math.sin(th) * rr;
        if (a === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
    });
    for (let k = 0; k < 3; k++) {
      const th = hash(k + 600) * Math.PI * 2;
      g.strokeStyle = 'rgba(90,55,30,0.55)'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(c + Math.cos(th) * 30, c + Math.sin(th) * 30);
      g.lineTo(c + Math.cos(th + 0.05) * c * (0.4 + hash(k + 610) * 0.4), c + Math.sin(th + 0.05) * c * (0.4 + hash(k + 610) * 0.4));
      g.stroke();
    }
    g.fillStyle = 'rgba(110,70,40,0.8)'; g.beginPath(); g.arc(c, c, 10, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(80,50,30,0.9)'; g.lineWidth = 14; g.beginPath(); g.arc(c, c, c * 0.985, 0, Math.PI * 2); g.stroke();
  });
  return { tex, cv, radii };
}

function cloudTex(seed: number) {
  return makeCanvasTex(256, 128, (g) => {
    for (let i = 0; i < 16; i++) {
      const x = 40 + hash(seed + i) * 176, y = 50 + hash(seed + i + 40) * 40, r = 20 + hash(seed + i + 80) * 34;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
    }
  });
}

function paperTex() {
  return makeCanvasTex(128, 176, (g) => {
    g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, 128, 176);
    g.fillStyle = 'rgba(80,70,90,0.55)';
    for (let i = 0; i < 9; i++) g.fillRect(16, 22 + i * 16, 40 + hash(i + 700) * 64, 3);
    g.strokeStyle = 'rgba(150,130,110,0.6)'; g.strokeRect(5, 5, 118, 166);
  });
}

function taperTube(points: THREE.Vector3[], r0: number, r1: number, seg = 28, radial = 12): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, seg, 1, radial, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const c = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    curve.getPointAt(t, c);
    const r = r0 + (r1 - r0) * Math.pow(t, 0.75);
    for (let j = 0; j <= radial; j++) {
      const idx = i * (radial + 1) + j;
      v.fromBufferAttribute(pos, idx).sub(c).multiplyScalar(r).add(c);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uVignette: { value: 0.5 }, uWarmth: { value: 0.3 }, uFlash: { value: 0 },
    uFlashColor: { value: new THREE.Color('#ffffff') }, uTime: { value: 0 }, uGrain: { value: 0.5 },
  },
  vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float uVignette; uniform float uWarmth; uniform float uFlash;
    uniform vec3 uFlashColor; uniform float uTime; uniform float uGrain; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      c.rgb *= mix(vec3(1.0), vec3(1.06, 1.0, 0.91), uWarmth);
      vec2 d = vUv - 0.5; d.x *= 1.3;
      float v = smoothstep(0.92, 0.18, length(d));
      c.rgb *= mix(1.0, v, uVignette);
      c.rgb += uFlashColor * uFlash;
      float g = hash(vUv * vec2(1733.0, 977.0) + fract(uTime * 7.13)) - 0.5;
      c.rgb += g * uGrain * 0.045 * (0.4 + c.rgb);
      gl_FragColor = c;
    }`,
};

const P_VS = /* glsl */`
attribute vec4 aSeed;
uniform float uTime; uniform vec3 uMin; uniform vec3 uSize; uniform float uFall; uniform float uSway;
uniform float uPSize; uniform float uScale;
varying float vSeed; varying float vAlpha; varying float vRot;
void main(){
  float t = uTime * (0.6 + 0.8 * aSeed.x);
  vec3 q;
  q.x = uMin.x + mod(position.x * uSize.x + sin(t * 0.7 + aSeed.y * 6.283) * uSway, uSize.x);
  q.y = uMin.y + mod(position.y * uSize.y - t * uFall, uSize.y);
  q.z = uMin.z + mod(position.z * uSize.z + cos(t * 0.5 + aSeed.z * 6.283) * uSway * 0.6, uSize.z);
  vec4 mv = modelViewMatrix * vec4(q, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uPSize * (0.6 + 0.8 * aSeed.w) * uScale / max(0.2, -mv.z);
  vSeed = aSeed.y;
  vRot = t * (aSeed.z - 0.5) * 3.0 + aSeed.x * 6.283;
  float yy = (q.y - uMin.y) / uSize.y;
  vAlpha = smoothstep(0.0, 0.06, yy) * (1.0 - smoothstep(0.92, 1.0, yy)) * smoothstep(0.2, 1.2, -mv.z);
}`;
const P_FS = /* glsl */`
uniform vec3 uColor; uniform float uOpacity; uniform int uType; uniform float uTime;
varying float vSeed; varying float vAlpha; varying float vRot;
void main(){
  vec2 pc = gl_PointCoord - 0.5;
  float a;
  vec3 col = uColor;
  if (uType == 1) {
    float c = cos(vRot), s = sin(vRot);
    vec2 r = vec2(c * pc.x - s * pc.y, s * pc.x + c * pc.y);
    float d = length(r * vec2(1.0, 2.1));
    a = smoothstep(0.46, 0.34, d);
    col *= 0.85 + 0.3 * vSeed;
  } else if (uType == 2) {
    a = smoothstep(0.07, 0.0, abs(pc.x)) * smoothstep(0.5, 0.1, abs(pc.y));
  } else if (uType == 3) {
    float d = length(pc);
    a = smoothstep(0.5, 0.0, d);
    a *= 0.25 + 0.75 * pow(0.5 + 0.5 * sin(uTime * (1.4 + vSeed * 2.2) + vSeed * 40.0), 3.0);
  } else {
    a = smoothstep(0.5, 0.08, length(pc));
  }
  a *= uOpacity * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
}`;

class Particles {
  points: THREE.Points;
  mat: THREE.ShaderMaterial;
  constructor(count: number, min: [number, number, number], size: [number, number, number], o: { psize: number; color: string; fall: number; sway: number; type: number; additive?: boolean; seed: number }) {
    const pos = new Float32Array(count * 3), seed = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = hash(i + o.seed); pos[i * 3 + 1] = hash(i + o.seed + 1000); pos[i * 3 + 2] = hash(i + o.seed + 2000);
      for (let k = 0; k < 4; k++) seed[i * 4 + k] = hash(i * 4 + k + o.seed + 3000);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 }, uMin: { value: new THREE.Vector3(...min) }, uSize: { value: new THREE.Vector3(...size) },
        uFall: { value: o.fall }, uSway: { value: o.sway }, uPSize: { value: o.psize }, uScale: { value: 600 },
        uColor: { value: new THREE.Color(o.color) }, uOpacity: { value: 0 }, uType: { value: o.type },
      },
      vertexShader: P_VS, fragmentShader: P_FS, transparent: true, depthWrite: false,
      blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 6;
  }
  set(op: number, color?: string) {
    this.mat.uniforms.uOpacity.value = op;
    this.points.visible = op > 0.004;
    if (color) (this.mat.uniforms.uColor.value as THREE.Color).set(color);
  }
}

const BEAM_VS = /* glsl */`
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const BEAM_FS = /* glsl */`
uniform vec3 uColor; uniform float uK; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main(){
  float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
  float along = smoothstep(0.0, 0.3, vUv.y) * (0.3 + 0.7 * vUv.y);
  gl_FragColor = vec4(uColor * uK * edge * along, 1.0);
}`;
function beamMat(color: string): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uK: { value: 0 } },
    vertexShader: BEAM_VS, fragmentShader: BEAM_FS, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}

const RING_VS = /* glsl */`
#include <common>
#include <fog_pars_vertex>
varying vec2 vP;
void main(){
  vP = position.xy;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
const RING_FS = /* glsl */`
#include <common>
#include <fog_pars_fragment>
uniform vec3 uColor; uniform float uOpacity; uniform float uSweep; uniform float uStart;
varying vec2 vP;
void main(){
  float a = atan(vP.y, vP.x);
  float u = fract((a - uStart) / 6.28318530718 + 2.0);
  if (u > uSweep) discard;
  float head = uSweep < 0.999 ? exp(-pow((uSweep - u) * 16.0, 2.0)) : 0.0;
  gl_FragColor = vec4(uColor * (1.0 + head * 2.2), uOpacity);
  #include <fog_fragment>
}`;

/** 发光年轮：支持「勾勒」——按角度逐段描出（uSweep 0→1，笔锋处更亮） */
export class RingSet {
  group = new THREE.Group();
  meshes: THREE.Mesh[] = [];
  private mats: THREE.ShaderMaterial[] = [];
  constructor(public radii: number[], width: number, y: number) {
    radii.forEach((r, i) => {
      const mat = new THREE.ShaderMaterial({
        uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
          uColor: { value: new THREE.Color('#ffd9a0') }, uOpacity: { value: 0 }, uSweep: { value: 1 },
          uStart: { value: hash(i * 7 + radii.length * 3) * Math.PI * 2 },
        }]),
        vertexShader: RING_VS, fragmentShader: RING_FS, transparent: true, blending: THREE.AdditiveBlending,
        depthWrite: false, side: THREE.DoubleSide, fog: true,
      });
      const m = new THREE.Mesh(new THREE.RingGeometry(Math.max(0.01, r - width), r, 160, 1), mat);
      m.rotation.x = -Math.PI / 2;
      m.position.y = y;
      m.renderOrder = 3;
      this.group.add(m);
      this.meshes.push(m);
      this.mats.push(mat);
    });
  }
  set(i: number, op: number, scale = 1) {
    const m = this.meshes[i];
    if (!m) return;
    const v = Math.max(0, op);
    this.mats[i].uniforms.uOpacity.value = Math.min(1, v);
    m.visible = v > 0.004;
    m.scale.setScalar(scale);
  }
  sweep(i: number, s: number) {
    const m = this.mats[i];
    if (m) m.uniforms.uSweep.value = Math.max(0, Math.min(1, s));
  }
  color(c: THREE.Color) { for (const m of this.mats) (m.uniforms.uColor.value as THREE.Color).copy(c); }
}

export interface ProceduralTextureAsset { name: string; canvas: HTMLCanvasElement; desc: string }

export class MVWorld {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  composer: EffectComposer;
  bloom: UnrealBloomPass;
  grade: ShaderPass;
  W: number; H: number;

  skyMat!: THREE.ShaderMaterial;
  starMat!: THREE.ShaderMaterial;
  moon!: THREE.Sprite;
  clouds: { s: THREE.Sprite; a: number; r: number; y: number; sp: number }[] = [];
  fog: THREE.FogExp2;
  hemi!: THREE.HemisphereLight;
  sun!: THREE.DirectionalLight;
  sunDir = new THREE.Vector3(0, 1, 0);
  groundMat!: THREE.MeshStandardMaterial;
  farCanopyMat!: THREE.MeshStandardMaterial;
  farTrunkMat!: THREE.MeshStandardMaterial;

  tree = new THREE.Group();
  trunkMat!: THREE.MeshStandardMaterial;
  canopyMat!: THREE.MeshStandardMaterial;
  canopyMat2!: THREE.MeshStandardMaterial;
  treeMark = new THREE.Group();
  ribbons: { m: THREE.Mesh; ph: number; x0: number }[] = [];
  bench = new THREE.Group();
  lamp = new THREE.Group();
  lampGlassMat!: THREE.MeshBasicMaterial;
  lampHalo!: THREE.Sprite;
  lampLight!: THREE.PointLight;
  camellias = new THREE.Group();
  puddle!: THREE.Mesh;
  rays: { m: THREE.Mesh; p: THREE.Vector3 }[] = [];
  rootCurves: THREE.CatmullRomCurve3[] = [];
  rootGlows: THREE.Sprite[] = [];
  trunkGlows: THREE.Sprite[] = [];
  printRing!: THREE.Sprite;
  note!: THREE.Mesh;
  noteMat!: THREE.MeshStandardMaterial;
  private noteCv!: HTMLCanvasElement;
  private noteTex!: THREE.CanvasTexture;

  stump = new THREE.Group();
  stumpSideMat!: THREE.MeshStandardMaterial;
  groundRings!: RingSet;
  stumpRings!: RingSet;
  denseRings!: RingSet;
  hourglass = new THREE.Group();
  crystal!: THREE.Mesh;

  grassU = { uTime: { value: 0 }, uGrow: { value: 0 } };
  grass!: THREE.InstancedMesh;
  grassMat!: THREE.MeshStandardMaterial;
  flowers!: THREE.InstancedMesh;

  petals!: Particles; leaves!: Particles; snow!: Particles; rain!: Particles; fireflies!: Particles; dust!: Particles;
  bokeh!: THREE.Points;
  ripples: THREE.Mesh[] = [];

  lanterns!: THREE.InstancedMesh;
  lanternGlow!: THREE.Points;
  orbs: THREE.Sprite[] = [];
  threadBeads: THREE.Sprite[] = [];
  heart!: THREE.Sprite;
  heartLight!: THREE.PointLight;
  halo!: THREE.Group;
  pages: THREE.Mesh[] = [];

  seats = new THREE.Group();
  seatMat!: THREE.MeshStandardMaterial;
  seatFill!: THREE.PointLight;
  curtainL!: THREE.Mesh;
  curtainR!: THREE.Mesh;
  footlights: THREE.Mesh[] = [];
  spot!: THREE.SpotLight;
  spotBeam!: THREE.Mesh;
  mode: 'tree' | 'stump' = 'tree';
  private glow = glowTex();
  private procCanvases: ProceduralTextureAsset[] = [];

  constructor(canvas: HTMLCanvasElement, w: number, h: number) {
    this.W = w; this.H = h;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w, h, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 500);
    this.scene.add(this.camera);
    this.fog = new THREE.FogExp2('#f0dccb', 0.025);
    this.scene.fog = this.fog;

    const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(this.renderer, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.4, 0.55, 0.9);
    this.composer.addPass(this.bloom);
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.grade);
    this.composer.addPass(new OutputPass());

    this.buildSky();
    this.buildLights();
    this.buildGround();
    this.buildTree();
    this.buildBenchLampCamellia();
    this.buildStump();
    this.buildMeadow();
    this.buildParticles();
    this.buildFx();
    this.buildTheater();
    this.buildMemoryFx();
  }

  private buildSky() {
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        uTop: { value: new THREE.Color() }, uBot: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() },
        uGlowK: { value: 1 }, uSunDir: { value: new THREE.Vector3(0, 0.3, -1) },
      },
      vertexShader: /* glsl */`varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */`
        uniform vec3 uTop; uniform vec3 uBot; uniform vec3 uGlow; uniform float uGlowK; uniform vec3 uSunDir;
        varying vec3 vPos;
        void main(){
          vec3 d = normalize(vPos);
          float h = clamp(d.y, -0.3, 1.0);
          vec3 c = mix(uBot, uTop, pow(smoothstep(-0.04, 0.62, h), 0.85));
          float sd = max(dot(d, normalize(uSunDir)), 0.0);
          c += uGlow * (pow(sd, 6.0) * 0.45 + pow(sd, 48.0) * 0.8 + smoothstep(0.9993, 0.9997, sd) * 2.0) * uGlowK;
          c = mix(c, uBot * 1.05, exp(-abs(h) * 10.0) * 0.3);
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(220, 48, 24), this.skyMat);
    sky.renderOrder = -10;
    this.scene.add(sky);

    const N = 900, pos = new Float32Array(N * 3), seed = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = hash(i + 800) * Math.PI * 2, el = Math.asin(0.06 + hash(i + 900) * 0.94);
      pos[i * 3] = Math.cos(a) * Math.cos(el) * 200; pos[i * 3 + 1] = Math.sin(el) * 200; pos[i * 3 + 2] = Math.sin(a) * Math.cos(el) * 200;
      seed[i] = hash(i + 1000);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    this.starMat = new THREE.ShaderMaterial({
      uniforms: { uK: { value: 0 }, uTime: { value: 0 }, uRes: { value: 1 } },
      vertexShader: /* glsl */`attribute float aSeed; uniform float uTime; uniform float uRes; varying float vA;
        void main(){ vA = 0.55 + 0.45 * sin(uTime * (0.8 + aSeed * 2.5) + aSeed * 60.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = (1.0 + aSeed * aSeed * 2.6) * uRes; }`,
      fragmentShader: /* glsl */`uniform float uK; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * vA * uK; if (a < 0.01) discard; gl_FragColor = vec4(vec3(0.85, 0.9, 1.0) * 1.6, a); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    const stars = new THREE.Points(g, this.starMat);
    stars.frustumCulled = false;
    stars.renderOrder = -9;
    this.scene.add(stars);

    this.moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(0.07), color: '#dfe8ff', transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    this.moon.position.set(-62, 92, -150);
    this.moon.scale.setScalar(26);
    this.scene.add(this.moon);

    for (let i = 0; i < 14; i++) {
      const ct = cloudTex(i * 37);
      if (i === 0) this.procCanvases.push({ name: 'cloud_soft.png', canvas: ct.cv, desc: '程序化柔和云层贴图 (256x128)' });
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct.tex, transparent: true, depthWrite: false, fog: false, opacity: 0 }));
      const sc = 34 + hash(i + 1100) * 30;
      s.scale.set(sc, sc * 0.42, 1);
      s.renderOrder = -8;
      this.scene.add(s);
      this.clouds.push({ s, a: hash(i + 1200) * Math.PI * 2, r: 110 + hash(i + 1300) * 40, y: 22 + hash(i + 1400) * 30, sp: 0.4 + hash(i + 1500) * 0.8 });
    }
  }

  private buildLights() {
    this.hemi = new THREE.HemisphereLight('#ffe8d0', '#8a6a58', 1.1);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#fff0d8', 2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -18; sc.right = 18; sc.top = 18; sc.bottom = -18; sc.near = 1; sc.far = 110;
    this.sun.shadow.bias = -0.0005;
    this.sun.shadow.normalBias = 0.03;
    this.sun.shadow.radius = 3;
    this.sun.target.position.set(0, 0, 2);
    this.scene.add(this.sun, this.sun.target);
  }

  private buildGround() {
    const geo = new THREE.PlaneGeometry(300, 300, 190, 190);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, groundH(x, z));
      const v = 0.9 + 0.1 * Math.sin(x * 0.31) * Math.cos(z * 0.27) + 0.05 * Math.sin(x * 1.3 + z * 0.9);
      col[i * 3] = v; col[i * 3 + 1] = v; col[i * 3 + 2] = v;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    this.groundMat = new THREE.MeshStandardMaterial({ color: '#a8c79a', vertexColors: true, roughness: 1, metalness: 0 });
    const ground = new THREE.Mesh(geo, this.groundMat);
    ground.receiveShadow = true;
    this.scene.add(ground);

    this.farCanopyMat = new THREE.MeshStandardMaterial({ color: '#8fb27f', roughness: 1 });
    this.farTrunkMat = new THREE.MeshStandardMaterial({ color: '#6a5548', roughness: 1 });
    const blob = new THREE.IcosahedronGeometry(1, 2);
    const cyl = new THREE.CylinderGeometry(0.12, 0.2, 1, 6);
    for (let i = 0; i < 42; i++) {
      const a = hash(i + 1600) * Math.PI * 2, r = 24 + hash(i + 1700) * 52;
      const x = Math.cos(a) * r, z = Math.sin(a) * r, y = groundH(x, z), s = 1.4 + hash(i + 1800) * 1.6;
      const tr = new THREE.Mesh(cyl, this.farTrunkMat); tr.position.set(x, y + s * 0.5, z); tr.scale.set(s, s, s);
      const cn = new THREE.Mesh(blob, this.farCanopyMat); cn.position.set(x, y + s * 1.55, z); cn.scale.set(s * 0.95, s * 1.15, s * 0.95);
      this.scene.add(tr, cn);
    }
  }

  private buildTree() {
    const bark = barkTex();
    this.procCanvases.push({ name: 'tree_bark.png', canvas: bark.cv, desc: '程序化树皮纵向纹理 (256x512)' });
    bark.tex.repeat.set(3, 2);
    this.trunkMat = new THREE.MeshStandardMaterial({ color: '#8a6f60', map: bark.tex, roughness: 1 });
    const add = (g: THREE.BufferGeometry) => { const m = new THREE.Mesh(g, this.trunkMat); m.castShadow = true; m.receiveShadow = true; this.tree.add(m); };
    add(taperTube([new THREE.Vector3(0, -0.4, 0), new THREE.Vector3(0.12, 2.2, 0.05), new THREE.Vector3(-0.14, 4.6, -0.04), new THREE.Vector3(0.1, 7.0, 0.03), new THREE.Vector3(0, 8.8, 0)], 1.25, 0.5, 36, 16));
    const BR: number[][] = [
      [0.1, 6.0, 0, 3.3, 8.8, 0.7], [-0.1, 6.4, 0.1, -3.1, 9.2, 1.2], [0, 7.0, -0.1, 0.8, 9.7, -3.0],
      [0, 7.2, 0.1, -1.2, 9.9, 2.8], [0, 7.8, 0, 2.3, 10.7, 2.0], [0, 7.6, 0, -2.5, 10.4, -1.9],
      [-0.8, 7.6, 0.6, -3.8, 7.2, 1.6], [1.4, 7.2, 0.4, 4.1, 7.9, 1.8],
    ];
    for (const b of BR) {
      const s = new THREE.Vector3(b[0], b[1], b[2]), e = new THREE.Vector3(b[3], b[4], b[5]);
      const m = s.clone().lerp(e, 0.5); m.y += 0.6;
      add(taperTube([s, m, e], 0.36, 0.08, 16, 8));
    }
    for (const deg of [45, 95, 145, 195, 245, 295, 345]) {
      const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
      const pts = [new THREE.Vector3(c * 0.55, 0.72, s * 0.55), new THREE.Vector3(c * 1.55, 0.24, s * 1.55), new THREE.Vector3(c * 2.9, -0.25, s * 2.9)];
      add(taperTube(pts, 0.48, 0.06, 14, 8));
      this.rootCurves.push(new THREE.CatmullRomCurve3(pts));
    }

    // 树皮年轮刻痕（树根特写镜焦点）
    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.11 + i * 0.075, 0.011, 8, 40),
        new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending }),
      );
      ring.position.set(0, 0, i * 0.005);
      this.treeMark.add(ring);
    }
    this.treeMark.position.set(0.68, 1.45, 0.85);
    this.treeMark.rotation.y = 0.68;
    this.tree.add(this.treeMark);

    // 枝头悬垂的许愿丝带
    const ribMat = new THREE.MeshStandardMaterial({ color: '#f3a4b5', emissive: '#ff90aa', emissiveIntensity: 0.16, side: THREE.DoubleSide, roughness: 0.6 });
    for (let i = 0; i < 7; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.055, 0.95 + hash(i + 5100) * 0.55, 1, 6), ribMat);
      const bx = -3.4 + i * 1.15, by = 7.4 + (i % 3) * 0.45, bz = 1.4 + Math.sin(i * 1.7) * 0.8;
      m.position.set(bx, by, bz);
      this.tree.add(m);
      this.ribbons.push({ m, ph: i * 1.1, x0: bx });
    }

    this.canopyMat = new THREE.MeshStandardMaterial({ color: '#f2b8c6', roughness: 0.93, metalness: 0, emissive: '#f2b8c6', emissiveIntensity: 0.08 });
    this.canopyMat2 = new THREE.MeshStandardMaterial({ color: '#e6a8b8', roughness: 0.95, metalness: 0, emissive: '#e6a8b8', emissiveIntensity: 0.06 });
    const BL: number[][] = [];
    for (let i = 0; i < 28; i++) {
      const a = hash(i + 3100) * Math.PI * 2, el = hash(i + 3200) * 2 - 0.6;
      const rr = i < 4 ? 0.6 + hash(i + 3300) * 1.2 : 2.2 + hash(i + 3300) * 2.7;
      BL.push([Math.cos(a) * rr, 10.6 + el * 1.9 + (i < 4 ? 0.8 : 0), Math.sin(a) * rr, i < 4 ? 2.6 + hash(i + 3400) * 0.6 : 1.3 + hash(i + 3400) * 1.2]);
    }
    BL.forEach((b, i) => {
      const g = new THREE.IcosahedronGeometry(1, 4);
      const p = g.attributes.position as THREE.BufferAttribute;
      const v = new THREE.Vector3();
      for (let k = 0; k < p.count; k++) {
        v.fromBufferAttribute(p, k);
        const n = 1 + 0.09 * Math.sin(4.1 * v.x + i) * Math.sin(3.7 * v.y + i * 1.3) * Math.sin(4.3 * v.z + i * 0.7) + 0.04 * Math.sin(9 * v.x + 7 * v.z + i);
        v.multiplyScalar(n);
        p.setXYZ(k, v.x, v.y, v.z);
      }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, i % 3 === 1 ? this.canopyMat2 : this.canopyMat);
      m.position.set(b[0], b[1], b[2]);
      m.scale.set(b[3], b[3] * 0.94, b[3]);
      m.castShadow = true;
      this.tree.add(m);
    });
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(new THREE.ConeGeometry(1.1 + i * 0.25, 10, 32, 1, true), beamMat('#ffe7c2'));
      m.renderOrder = 7;
      this.tree.add(m);
      this.rays.push({ m, p: new THREE.Vector3(Math.cos(i * 1.9) * 2.4, 8.6, Math.sin(i * 1.9) * 2.0 + 0.6) });
    }
    const gr = woodRingsGround();
    this.groundRings = new RingSet(gr, 0.05, 0.035);
    this.tree.add(this.groundRings.group);
    this.scene.add(this.tree);
  }

  private buildBenchLampCamellia() {
    // 树下木长椅
    const wood = new THREE.MeshStandardMaterial({ color: '#6b4d3e', roughness: 0.85 });
    const iron = new THREE.MeshStandardMaterial({ color: '#2b2d3b', roughness: 0.5, metalness: 0.6 });
    for (const z of [-0.14, 0.02, 0.18]) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.04, 0.13), wood);
      slat.position.set(0, 0.44, z); slat.castShadow = true; slat.receiveShadow = true; this.bench.add(slat);
    }
    for (const y of [0.66, 0.82]) {
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.12, 0.04), wood);
      back.position.set(0, y, -0.25); back.rotation.x = -0.14; back.castShadow = true; this.bench.add(back);
    }
    for (const x of [-0.78, 0.78]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.48), iron);
      leg.position.set(x, 0.22, 0); leg.castShadow = true; this.bench.add(leg);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.48, 0.05), iron);
      post.position.set(x, 0.66, -0.24); this.bench.add(post);
    }
    this.bench.position.set(-2.35, 0, 2.95);
    this.bench.rotation.y = 0.48;
    this.tree.add(this.bench);

    // 复古暖灯（对应分支满月篇意象：长椅旁的一盏路灯）
    const pole = new THREE.Mesh(
      taperTube([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 2.5, 0), new THREE.Vector3(0.02, 3.65, 0), new THREE.Vector3(0.32, 3.92, 0), new THREE.Vector3(0.45, 3.74, 0)], 0.075, 0.032, 22, 10),
      iron,
    );
    pole.castShadow = true;
    this.lamp.add(pole);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.18, 6), iron);
    cap.position.set(0.45, 3.68, 0);
    this.lampGlassMat = new THREE.MeshBasicMaterial({ color: '#ffd994', toneMapped: false });
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.26, 6), this.lampGlassMat);
    glass.position.set(0.45, 3.48, 0);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.22, 12), iron);
    base.position.y = 0.11;
    this.lampHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color: '#ffc978', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.lampHalo.position.set(0.45, 3.48, 0);
    this.lampHalo.scale.setScalar(2.6);
    this.lampLight = new THREE.PointLight('#ffc378', 0, 14, 1.5);
    this.lampLight.position.set(0.45, 3.45, 0);
    this.lamp.add(cap, glass, base, this.lampHalo, this.lampLight);
    this.lamp.position.set(-3.45, 0, 2.15);
    this.lamp.rotation.y = 0.35;
    this.tree.add(this.lamp);

    // 白山茶花枝（程序化 3D 花瓣，在草地/树根/雨泊旁点缀）
    const petalMat = new THREE.MeshStandardMaterial({ color: '#fffaf5', roughness: 0.55, emissive: '#fff0ea', emissiveIntensity: 0.12 });
    const centerMat = new THREE.MeshStandardMaterial({ color: '#f5cf70', roughness: 0.6, emissive: '#ffd260', emissiveIntensity: 0.2 });
    const spots: [number, number, number, number][] = [
      [1.8, 0.07, 4.25, 1.0], [2.15, 0.06, 3.7, 0.78], [1.45, 0.08, 3.1, 0.86], [-1.75, 0.06, 3.45, 0.92], [3.35, 0.06, 4.45, 0.85],
    ];
    for (const [cx, cy, cz, sc] of spots) {
      const fl = new THREE.Group();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), petalMat);
        p.scale.set(1.15, 0.42, 0.95);
        p.position.set(Math.cos(a) * 0.06, 0.015, Math.sin(a) * 0.06);
        fl.add(p);
      }
      const st = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), centerMat);
      st.position.y = 0.035;
      fl.add(st);
      fl.position.set(cx, cy, cz);
      fl.scale.setScalar(sc);
      this.camellias.add(fl);
    }
    this.tree.add(this.camellias);

    // 雨夜水洼镜面（抱膝雨景用）
    this.puddle = new THREE.Mesh(
      new THREE.CircleGeometry(2.85, 64),
      new THREE.MeshStandardMaterial({ color: '#1b2436', roughness: 0.06, metalness: 0.82, transparent: true, opacity: 0.65 }),
    );
    this.puddle.rotation.x = -Math.PI / 2;
    this.puddle.position.set(2.7, 0.015, 3.4);
    this.puddle.visible = false;
    this.tree.add(this.puddle);
  }

  private buildStump() {
    const bark = barkTex();
    bark.tex.repeat.set(10, 1);
    this.stumpSideMat = new THREE.MeshStandardMaterial({ color: '#6e5848', map: bark.tex, roughness: 1 });
    const side = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 5.35, 0.9, 96, 1, true), this.stumpSideMat);
    side.position.y = 0.45;
    side.castShadow = true; side.receiveShadow = true;
    const { tex, cv, radii } = woodRings();
    this.procCanvases.push({ name: 'stump_wood_rings.png', canvas: cv, desc: '程序化树桩年轮截面纹理 (1024x1024)' });
    const top = new THREE.Mesh(new THREE.CircleGeometry(4.8, 128), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82, color: '#ffffff' }));
    top.rotation.x = -Math.PI / 2;
    top.position.y = 0.9;
    top.receiveShadow = true;
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(4.82, 0.06, 12, 96),
      new THREE.MeshStandardMaterial({ color: '#705846', roughness: 0.8 }),
    );
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.9;
    this.stump.add(side, top, rim);
    for (const deg of [20, 85, 150, 210, 270, 330]) {
      const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
      const m = new THREE.Mesh(taperTube([new THREE.Vector3(c * 4.7, 0.65, s * 4.7), new THREE.Vector3(c * 5.8, 0.2, s * 5.8), new THREE.Vector3(c * 7.0, -0.2, s * 7.0)], 0.55, 0.08, 14, 8), this.stumpSideMat);
      m.castShadow = true; m.receiveShadow = true;
      this.stump.add(m);
    }
    const major = radii.filter((_, i) => i % 2 === 1).slice(-16).map((r) => r * 4.8);
    this.stumpRings = new RingSet(major, 0.035, 0.915);
    const dense: number[] = [];
    for (let i = 0; i < 64; i++) dense.push(0.3 + (i / 63) * 4.4 + (hash(i + 1900) - 0.5) * 0.03);
    this.denseRings = new RingSet(dense, 0.012, 0.918);
    this.stump.add(this.stumpRings.group, this.denseRings.group);

    // 树桩边缘悬浮沙漏（我认真 / 自尊 / 改写时伴随）
    const goldMat = new THREE.MeshStandardMaterial({ color: '#e6bd78', metalness: 0.72, roughness: 0.25, emissive: '#cfa050', emissiveIntensity: 0.25 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: '#fff3de', roughness: 0.1, transmission: 0.4, transparent: true, opacity: 0.55 });
    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 16), goldMat); topCap.position.y = 0.42;
    const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 16), goldMat); botCap.position.y = 0.02;
    const bulb1 = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.2, 16), glassMat); bulb1.position.y = 0.12;
    const bulb2 = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.2, 16), glassMat); bulb2.position.y = 0.32; bulb2.rotation.x = Math.PI;
    this.hourglass.add(topCap, botCap, bulb1, bulb2);
    this.hourglass.position.set(1.45, 1.05, 1.35);
    this.hourglass.visible = false;
    this.stump.add(this.hourglass);

    // 封存心事的琥珀微晶（嵌在手心光团内部）
    this.crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.14, 0),
      new THREE.MeshBasicMaterial({ color: '#ffe5a8', transparent: true, opacity: 0.95, toneMapped: false }),
    );
    this.crystal.visible = false;
    this.scene.add(this.crystal);

    this.stump.visible = false;
    this.scene.add(this.stump);
  }

  private buildMeadow() {
    const blade = new THREE.PlaneGeometry(0.075, 0.62, 1, 4);
    blade.translate(0, 0.31, 0);
    const p = blade.attributes.position as THREE.BufferAttribute;
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      p.setX(i, p.getX(i) * ((1 - y / 0.62) * 0.9 + 0.1));
      const v = 0.5 + (y / 0.62) * 0.65;
      col[i * 3] = v; col[i * 3 + 1] = v; col[i * 3 + 2] = v;
    }
    blade.setAttribute('color', new THREE.BufferAttribute(col, 3));
    blade.computeVertexNormals();
    this.grassMat = new THREE.MeshStandardMaterial({ color: '#c9b46a', vertexColors: true, side: THREE.DoubleSide, roughness: 1 });
    this.grassMat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = this.grassU.uTime;
      sh.uniforms.uGrow = this.grassU.uGrow;
      sh.vertexShader = 'uniform float uTime;\nuniform float uGrow;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vec4 ip = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float hh = transformed.y;
        transformed.y *= uGrow;
        float sw = sin(uTime * 1.6 + ip.x * 0.45 + ip.z * 0.3) * 0.13 + sin(uTime * 0.7 + ip.x * 0.2 - ip.z * 0.15) * 0.07;
        transformed.x += sw * hh * hh * 2.2 * uGrow;`);
    };
    const N = 2800;
    this.grass = new THREE.InstancedMesh(blade, this.grassMat, N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      const a = hash(i + 2000) * Math.PI * 2, r = 1.7 + Math.pow(hash(i + 2100), 0.8) * 14;
      v.set(Math.cos(a) * r, 0, Math.sin(a) * r * 0.9 + 1.2);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), hash(i + 2200) * Math.PI);
      const h = 0.6 + hash(i + 2300) * 1.1;
      s.set(1, h, 1);
      m4.compose(v, q, s);
      this.grass.setMatrixAt(i, m4);
    }
    this.grass.receiveShadow = true;
    this.grass.frustumCulled = false;
    this.grass.visible = false;
    this.tree.add(this.grass);

    this.flowers = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.07, 1), new THREE.MeshStandardMaterial({ roughness: 0.7, emissive: '#ffffff', emissiveIntensity: 0.15 }), FLOWERS.length);
    const fc = [new THREE.Color('#fffaf0'), new THREE.Color('#ffe08a'), new THREE.Color('#ffb8cf')];
    FLOWERS.forEach((f, i) => this.flowers.setColorAt(i, fc[f.c]));
    this.flowers.frustumCulled = false;
    this.flowers.visible = false;
    this.tree.add(this.flowers);
  }

  private buildParticles() {
    this.petals = new Particles(340, [-18, 0, -14], [36, 14, 30], { psize: 0.17, color: '#ffc4d2', fall: 0.55, sway: 1.2, type: 1, seed: 1 });
    this.leaves = new Particles(260, [-18, 0, -14], [36, 14, 30], { psize: 0.22, color: '#eda14f', fall: 0.85, sway: 1.7, type: 1, seed: 2 });
    this.snow = new Particles(1300, [-18, 0, -14], [36, 15, 30], { psize: 0.1, color: '#f2f6ff', fall: 0.9, sway: 0.6, type: 0, seed: 3 });
    this.rain = new Particles(1700, [-16, 0, -12], [32, 14, 28], { psize: 0.55, color: '#b8c8e8', fall: 10, sway: 0.04, type: 2, seed: 4 });
    this.fireflies = new Particles(200, [-14, 0.2, -10], [28, 4.2, 24], { psize: 0.16, color: '#ffe9a8', fall: -0.12, sway: 0.9, type: 3, additive: true, seed: 5 });
    this.dust = new Particles(420, [-16, 0, -12], [32, 12, 28], { psize: 0.055, color: '#fff0d0', fall: -0.06, sway: 0.5, type: 0, additive: true, seed: 6 });
    for (const p of [this.petals, this.leaves, this.snow, this.rain, this.fireflies, this.dust]) this.scene.add(p.points);

    const N = 26, pos = new Float32Array(N * 3), sd = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const z = -1.8 - hash(i + 2400) * 2.6;
      pos[i * 3] = (hash(i + 2500) - 0.5) * 2.4 * -z; pos[i * 3 + 1] = (hash(i + 2600) - 0.5) * 1.3 * -z; pos[i * 3 + 2] = z;
      sd[i] = hash(i + 2700);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(sd, 1));
    this.bokeh = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uK: { value: 0 }, uColor: { value: new THREE.Color('#ffd9b0') }, uScale: { value: 600 } },
      vertexShader: /* glsl */`attribute float aSeed; uniform float uTime; uniform float uScale; varying float vS;
        void main(){ vS = aSeed; vec3 p = position; p.x += sin(uTime * 0.13 + aSeed * 20.0) * 0.25; p.y += cos(uTime * 0.11 + aSeed * 13.0) * 0.18;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = (0.1 + aSeed * 0.22) * uScale / -mv.z; }`,
      fragmentShader: /* glsl */`uniform float uK; uniform vec3 uColor; varying float vS;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = (smoothstep(1.0, 0.86, d) * 0.55 + smoothstep(1.0, 0.0, d) * 0.45) * uK * (0.4 + 0.6 * vS); if (a < 0.003) discard; gl_FragColor = vec4(uColor, a); }`,
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    }));
    this.bokeh.frustumCulled = false;
    this.bokeh.renderOrder = 50;
    this.camera.add(this.bokeh);

    const rg = new THREE.RingGeometry(0.9, 1, 48);
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ color: '#cfdcf5', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      m.rotation.x = -Math.PI / 2;
      m.visible = false;
      this.scene.add(m);
      this.ripples.push(m);
    }
  }

  private buildFx() {
    const prof = [[0.0, -0.17], [0.11, -0.16], [0.16, -0.07], [0.165, 0.05], [0.13, 0.15], [0.05, 0.18], [0.0, 0.18]].map(([x, y]) => new THREE.Vector2(x, y));
    this.lanterns = new THREE.InstancedMesh(new THREE.LatheGeometry(prof, 24), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), 36);
    for (let i = 0; i < 36; i++) this.lanterns.setColorAt(i, new THREE.Color(0, 0, 0));
    this.lanterns.frustumCulled = false;
    this.lanterns.visible = false;
    this.scene.add(this.lanterns);
    const lp = new Float32Array(36 * 3), la = new Float32Array(36);
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
    lg.setAttribute('aAlpha', new THREE.BufferAttribute(la, 1));
    this.lanternGlow = new THREE.Points(lg, new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 600 }, uMap: { value: this.glow } },
      vertexShader: /* glsl */`attribute float aAlpha; uniform float uScale; varying float vA;
        void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = 0.48 * uScale / -mv.z; }`,
      fragmentShader: /* glsl */`uniform sampler2D uMap; varying float vA; void main(){ vec4 t = texture2D(uMap, gl_PointCoord); float a = t.a * vA; if (a < 0.003) discard; gl_FragColor = vec4(vec3(1.0, 0.68, 0.36) * 1.4, a); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.lanternGlow.frustumCulled = false;
    this.lanternGlow.visible = false;
    this.scene.add(this.lanternGlow);

    for (const c of ['#ffcf8a', '#a9d4ff']) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      s.scale.setScalar(0.55);
      s.visible = false;
      this.scene.add(s);
      this.orbs.push(s);
    }
    for (let i = 0; i < 20; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color: '#ffe4a8', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      s.scale.setScalar(0.16);
      s.visible = false;
      this.scene.add(s);
      this.threadBeads.push(s);
    }

    this.heart = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(0.12), color: '#ffd59a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    this.heart.visible = false;
    this.heartLight = new THREE.PointLight('#ffc27a', 0, 7, 1.6);
    this.scene.add(this.heart, this.heartLight);

    this.halo = new THREE.Group();
    for (const [r, w] of [[1.3, 0.035], [1.05, 0.018], [1.55, 0.012]]) {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, w, 10, 160), new THREE.MeshBasicMaterial({ color: '#ffd98f', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      m.rotation.x = Math.PI / 2;
      this.halo.add(m);
    }
    this.halo.visible = false;
    this.scene.add(this.halo);

    const pt = paperTex();
    this.procCanvases.push({ name: 'script_page.png', canvas: pt.cv, desc: '程序化手稿剧本纸页贴图 (128x176)' });
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.3), new THREE.MeshBasicMaterial({ map: pt.tex, side: THREE.DoubleSide, transparent: true, opacity: 0, color: '#ffe9cc' }));
      m.visible = false;
      this.scene.add(m);
      this.pages.push(m);
    }
  }

  private buildTheater() {
    this.seatMat = new THREE.MeshStandardMaterial({ color: '#a87d68', roughness: 0.72 });
    const cushionMat = new THREE.MeshStandardMaterial({ color: '#6e2e3c', roughness: 0.8 });
    const seatG = new THREE.BoxGeometry(0.54, 0.07, 0.5), backG = new THREE.BoxGeometry(0.54, 0.56, 0.06), legG = new THREE.BoxGeometry(0.05, 0.46, 0.05);
    const rows: [number, number][] = [[7.1, 9], [8.9, 11], [10.7, 13]];
    cushionMat.color.set('#8f394c');
    cushionMat.emissive.set('#2c1018');
    cushionMat.emissiveIntensity = 0.35;
    for (const [r, n] of rows) {
      for (let i = 0; i < n; i++) {
        const a = ((i / (n - 1)) - 0.5) * 1.45;
        const x = Math.sin(a) * r, z = Math.cos(a) * r;
        if (Math.abs(x) < 0.45) continue; // 留出中央过道（推轨机位从这里穿过）
        const chair = new THREE.Group();
        const seat = new THREE.Mesh(seatG, cushionMat); seat.position.y = 0.52;
        const back = new THREE.Mesh(backG, cushionMat); back.position.set(0, 0.84, -0.22);
        chair.add(seat, back);
        for (const [lx, lz] of [[-0.23, -0.2], [0.23, -0.2], [-0.23, 0.2], [0.23, 0.2]]) {
          const l = new THREE.Mesh(legG, this.seatMat); l.position.set(lx, 0.23, lz); chair.add(l);
        }
        chair.position.set(x, 0, z);
        chair.rotation.y = Math.atan2(-x, -z) + Math.PI;
        this.seats.add(chair);
      }
    }
    this.seats.visible = false;
    this.scene.add(this.seats);

    this.seatFill = new THREE.PointLight('#8d96d0', 0, 26, 1.1);
    this.seatFill.position.set(0, 3.8, 10.2);
    this.scene.add(this.seatFill);

    // 舞台绒布幕布（两侧渐入）
    const buildCurtain = () => {
      const cg = new THREE.PlaneGeometry(3.4, 8.2, 24, 8);
      const pos = cg.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 5.2) * 0.18);
      cg.computeVertexNormals();
      return new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color: '#782839', emissive: '#2e0d16', emissiveIntensity: 0.25, roughness: 0.8, side: THREE.DoubleSide }));
    };
    this.curtainL = buildCurtain(); this.curtainL.position.set(-5.8, 4.1, 2.8); this.curtainL.rotation.y = 0.32;
    this.curtainR = buildCurtain(); this.curtainR.position.set(5.8, 4.1, 2.8); this.curtainR.rotation.y = -0.32;
    this.curtainL.visible = this.curtainR.visible = false;
    this.scene.add(this.curtainL, this.curtainR);

    // 舞台前弧暖金脚灯
    for (let i = 0; i < 11; i++) {
      const a = ((i / 10) - 0.5) * 1.65;
      const b = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 10, 8),
        new THREE.MeshBasicMaterial({ color: '#ffd994', toneMapped: false }),
      );
      b.position.set(Math.sin(a) * 4.55, 0.94, Math.cos(a) * 4.55);
      b.visible = false;
      this.scene.add(b);
      this.footlights.push(b);
    }

    this.spot = new THREE.SpotLight('#ffecd0', 0, 30, 0.3, 0.6, 1.0);
    this.spot.position.set(0, 10.5, 4.2);
    this.spot.target.position.set(0, 0.9, 1.2);
    this.spot.castShadow = true;
    this.spot.shadow.mapSize.set(1024, 1024);
    this.spot.shadow.bias = -0.0004;
    this.scene.add(this.spot, this.spot.target);
    const len = this.spot.position.distanceTo(this.spot.target.position);
    const cone = new THREE.ConeGeometry(2.3, len, 48, 1, true);
    cone.translate(0, -len / 2, 0);
    cone.rotateX(Math.PI);
    this.spotBeam = new THREE.Mesh(cone, beamMat('#fff0d8'));
    this.spotBeam.position.copy(this.spot.target.position);
    this.spotBeam.lookAt(this.spot.position);
    this.spotBeam.rotateX(Math.PI / 2);
    this.spotBeam.renderOrder = 8;
    this.spotBeam.visible = false;
    this.scene.add(this.spotBeam);
  }

  /** v3 歌词意象：根须流光（回忆…是树根）/ 唇边光圈（印在我的嘴唇）/ 笨鱼的纸条（我的笨） */
  private buildMemoryFx() {
    const mk = (color: string, size: number) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      s.scale.setScalar(size);
      s.visible = false;
      s.renderOrder = 9;
      this.scene.add(s);
      return s;
    };
    for (let i = 0; i < 14; i++) this.rootGlows.push(mk('#ffd59a', 0.3));
    for (let i = 0; i < 6; i++) this.trunkGlows.push(mk('#ffe2b0', 0.34));
    // 白天也要看得见：HDR 提亮让光点进入辉光
    for (const s of [...this.rootGlows, ...this.trunkGlows]) (s.material as THREE.SpriteMaterial).color.multiplyScalar(2.8);

    const ring = makeCanvasTex(128, 128, (g) => {
      g.strokeStyle = 'rgba(255,255,255,0.95)';
      g.shadowColor = 'rgba(255,255,255,0.9)';
      g.shadowBlur = 14;
      g.lineWidth = 7; g.beginPath(); g.arc(64, 64, 40, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 26, 0, Math.PI * 2); g.stroke();
    });
    this.procCanvases.push({ name: 'print_ring.png', canvas: ring.cv, desc: '唇边「指纹」光圈贴图 (128x128)' });
    this.printRing = new THREE.Sprite(new THREE.SpriteMaterial({ map: ring.tex, color: '#ffd3df', transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    this.printRing.visible = false;
    this.printRing.renderOrder = 20;
    this.scene.add(this.printRing);

    this.noteCv = document.createElement('canvas');
    this.noteCv.width = 512; this.noteCv.height = 640;
    this.noteTex = new THREE.CanvasTexture(this.noteCv);
    this.noteTex.colorSpace = THREE.SRGBColorSpace;
    this.noteTex.anisotropy = 8;
    this.drawNote([]);
    this.procCanvases.push({ name: 'benyu_note.png', canvas: this.noteCv, desc: '笨鱼的纸条（这个错，不是你的。）(512x640)' });
    this.noteMat = new THREE.MeshStandardMaterial({ map: this.noteTex, emissiveMap: this.noteTex, emissive: '#ffffff', emissiveIntensity: 0.3, roughness: 0.92, side: THREE.DoubleSide });
    this.note = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.45), this.noteMat);
    this.note.rotation.order = 'YXZ';
    this.note.visible = false;
    this.note.receiveShadow = true;
    this.note.renderOrder = 5;
    this.scene.add(this.note);
  }

  private drawNote(lines: string[]) {
    const g = this.noteCv.getContext('2d')!;
    g.clearRect(0, 0, 512, 640);
    g.fillStyle = '#f3ecdc'; g.fillRect(0, 0, 512, 640);
    for (let i = 0; i < 160; i++) {
      g.fillStyle = `rgba(150,128,100,${0.03 + hash(i + 7100) * 0.05})`;
      g.fillRect(hash(i + 7200) * 512, hash(i + 7300) * 640, 1 + hash(i + 7400) * 4, 1);
    }
    for (let i = 0; i < 10; i++) {
      const x = hash(i + 7500) * 512, y = hash(i + 7600) * 640, r = 18 + hash(i + 7700) * 60;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(110,125,150,0.13)'); gr.addColorStop(1, 'rgba(110,125,150,0)');
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    g.strokeStyle = 'rgba(120,100,80,0.2)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, 318); g.lineTo(512, 302); g.stroke();
    g.strokeStyle = 'rgba(120,100,80,0.35)'; g.lineWidth = 6; g.strokeRect(3, 3, 506, 634);
    if (lines.length) {
      g.fillStyle = '#2e2838';
      g.textBaseline = 'alphabetic';
      g.textAlign = 'left';
      g.font = '700 74px "Noto Serif SC", "Songti SC", serif';
      lines.forEach((ln, k) => g.fillText(ln, 64, 268 + k * 132));
    }
    this.noteTex.needsUpdate = true;
  }

  /** 字体载入后写上纸条（只用分支设定里的原句） */
  setNoteText(lines: string[]) { this.drawNote(lines); }

  getProceduralTextures(): ProceduralTextureAsset[] {
    return this.procCanvases;
  }

  setMode(mode: 'tree' | 'stump') {
    this.mode = mode;
    this.tree.visible = mode === 'tree';
    this.stump.visible = mode === 'stump';
  }

  private _c = new THREE.Color();
  applyEnv(e: Env) {
    (this.skyMat.uniforms.uTop.value as THREE.Color).set(e.skyTop);
    (this.skyMat.uniforms.uBot.value as THREE.Color).set(e.skyBot);
    (this.skyMat.uniforms.uGlow.value as THREE.Color).set(e.sunGlow);
    this.skyMat.uniforms.uGlowK.value = e.sunGlowK;
    const az = (e.sunAz * Math.PI) / 180, el = (e.sunEl * Math.PI) / 180;
    this.sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    (this.skyMat.uniforms.uSunDir.value as THREE.Vector3).copy(this.sunDir);
    this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir, 50);
    this.sun.color.set(e.sunColor);
    this.sun.intensity = e.sunInt;
    this.hemi.color.set(e.hemiSky); this.hemi.groundColor.set(e.hemiGnd); this.hemi.intensity = e.hemiInt;
    this.fog.color.set(e.fog); this.fog.density = e.fogDensity;
    this.groundMat.color.set(e.ground);
    this.canopyMat.color.set(e.canopy);
    this.canopyMat.emissive.set(e.canopy);
    this.canopyMat.emissiveIntensity = 0.07 + e.canopyGlow * 0.55;
    this.canopyMat2.color.set(e.canopy).multiplyScalar(0.84);
    this.canopyMat2.emissive.copy(this.canopyMat2.color);
    this.canopyMat2.emissiveIntensity = 0.05 + e.canopyGlow * 0.5;
    this.trunkMat.color.set(e.trunk);
    this.stumpSideMat.color.set(e.trunk);
    this.farCanopyMat.color.set(e.canopy).lerp(this._c.set(e.fog), 0.35);
    this.farTrunkMat.color.set(e.trunk);
    this.grassMat.color.set(e.grass);
    this.starMat.uniforms.uK.value = e.starK;
    (this.moon.material as THREE.SpriteMaterial).opacity = e.moonK;
    this.moon.visible = e.moonK > 0.01;
    for (const c of this.clouds) {
      const m = c.s.material as THREE.SpriteMaterial;
      m.opacity = e.cloudK; m.color.set(e.cloudColor); c.s.visible = e.cloudK > 0.01;
    }
    this.petals.set(e.petalK); this.leaves.set(e.leafK); this.snow.set(e.snowK); this.rain.set(e.rainK * 0.8);
    this.fireflies.set(e.fireflyK, e.fireflyColor); this.dust.set(e.dustK * 0.8, e.dustColor);
    const bm = this.bokeh.material as THREE.ShaderMaterial;
    bm.uniforms.uK.value = e.bokehK; (bm.uniforms.uColor.value as THREE.Color).set(e.bokehColor);
    this.bokeh.visible = e.bokehK > 0.004;
    for (const r of this.rays) {
      const u = (r.m.material as THREE.ShaderMaterial).uniforms;
      u.uK.value = e.godRayK * 0.16;
      r.m.visible = e.godRayK > 0.01 && this.sunDir.y > 0.05;
      (u.uColor.value as THREE.Color).set(e.sunColor);
    }
    // 路灯明暗
    const lk = e.lampK;
    this.lampLight.intensity = lk * 7.5;
    this.lampHalo.visible = lk > 0.05;
    (this.lampHalo.material as THREE.SpriteMaterial).opacity = lk * 0.72;
    this.lampGlassMat.color.set(lk > 0.15 ? '#ffdf9a' : '#7b808e');

    this.bloom.strength = e.bloom;
    this.grade.uniforms.uVignette.value = e.vignette;
    this.grade.uniforms.uWarmth.value = e.warmth;
    this.grade.uniforms.uGrain.value = e.grain;
    this.renderer.toneMappingExposure = e.exposure;
  }

  private _q = new THREE.Quaternion();
  private _up = new THREE.Vector3(0, 1, 0);
  update(T: number, Wt: number) {
    for (const p of [this.petals, this.leaves, this.snow, this.rain, this.fireflies, this.dust]) p.mat.uniforms.uTime.value = Wt;
    const scale = this.H / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
    for (const p of [this.petals, this.leaves, this.snow, this.rain, this.fireflies, this.dust]) p.mat.uniforms.uScale.value = scale;
    const bm = this.bokeh.material as THREE.ShaderMaterial;
    bm.uniforms.uTime.value = T; bm.uniforms.uScale.value = scale;
    (this.lanternGlow.material as THREE.ShaderMaterial).uniforms.uScale.value = scale;
    this.starMat.uniforms.uTime.value = T;
    this.starMat.uniforms.uRes.value = this.H / 720;
    this.grassU.uTime.value = Wt;
    for (const r of this.ribbons) {
      r.m.rotation.z = Math.sin(Wt * 1.4 + r.ph) * 0.14;
      r.m.rotation.x = Math.cos(Wt * 1.1 + r.ph) * 0.09;
    }
    for (const c of this.clouds) {
      const a = c.a + Wt * 0.004 * c.sp;
      c.s.position.set(Math.cos(a) * c.r, c.y, Math.sin(a) * c.r);
    }
    this._q.setFromUnitVectors(this._up, this.sunDir);
    this.rays.forEach((r, i) => {
      r.m.quaternion.copy(this._q);
      r.m.position.copy(r.p).addScaledVector(this.sunDir, -5);
      const u = (r.m.material as THREE.ShaderMaterial).uniforms;
      u.uK.value *= 0.75 + 0.25 * Math.sin(T * 0.4 + i * 1.7);
    });
    this.grade.uniforms.uTime.value = T;
  }

  resize(w: number, h: number) {
    this.W = w; this.H = h;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
  }

  render() { this.composer.render(); }
  dispose() { this.composer.dispose(); this.renderer.dispose(); }
}

function woodRingsGround(): number[] {
  const out: number[] = [];
  let r = 2.0;
  for (let i = 0; i < 14; i++) { out.push(r); r += 0.55 + hash(i + 2800) * 0.5; }
  return out;
}
