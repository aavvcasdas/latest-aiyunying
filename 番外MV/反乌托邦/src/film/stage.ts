import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import atlasUrl from '../assets/cast.png'
import atlas from './frames.json'
import { TAU, clamp, hash } from './base'

export type C = string | number
export type MOpt = { rx?: number; ry?: number; rz?: number; e?: number; ec?: C; o?: number; basic?: boolean; add?: boolean; ds?: boolean }
export type AOpt = {
  s?: number
  flip?: boolean
  gray?: number
  tint?: C
  a?: number
  rot?: number
  flash?: number
  reveal?: [number, number, number]
  sq?: number
  shadow?: number
}
export type POpt = { rx?: number; ry?: number; rz?: number; o?: number; c?: C; t?: boolean; bb?: boolean; add?: boolean }
export type Env = { top: C; mid: C; bot: C; fog: C; fd: number; hs: C; hg: C; hi: number; key: C; ki: number; stars?: number }

/* ---------- 颜色 ---------- */
const colorCache = new Map<string, THREE.Color>()
const tmpC = new THREE.Color()
export function col(c: C): THREE.Color {
  if (typeof c === 'number') return tmpC.setHex(c)
  let v = colorCache.get(c)
  if (!v) colorCache.set(c, (v = new THREE.Color(c)))
  return v
}
const tA = new THREE.Color()
const tB = new THREE.Color()
export function lerpC(a: C, b: C, t: number): number {
  tA.copy(col(a))
  tB.copy(col(b))
  return tA.lerp(tB, clamp(t)).getHex()
}
const tS = new THREE.Color()
function setSRGB(v: THREE.Vector3, c: C) {
  tS.copy(col(c)).convertLinearToSRGB()
  v.set(tS.r, tS.g, tS.b)
}
export function mixEnv(a: Env, b: Env, t: number): Env {
  if (t <= 0) return a
  if (t >= 1) return b
  const k = (x: number, y: number) => x + (y - x) * t
  return {
    top: lerpC(a.top, b.top, t),
    mid: lerpC(a.mid, b.mid, t),
    bot: lerpC(a.bot, b.bot, t),
    fog: lerpC(a.fog, b.fog, t),
    fd: k(a.fd, b.fd),
    hs: lerpC(a.hs, b.hs, t),
    hg: lerpC(a.hg, b.hg, t),
    hi: k(a.hi, b.hi),
    key: lerpC(a.key, b.key, t),
    ki: k(a.ki, b.ki),
    stars: k(a.stars ?? 0, b.stars ?? 0),
  }
}

/* ---------- 几何体 ---------- */
function dartGeo() {
  const N = [0, 0, 0.6]
  const Lw = [-0.36, 0.05, -0.4]
  const Rw = [0.36, 0.05, -0.4]
  const Cc = [0, 0.03, -0.4]
  const K = [0, -0.16, -0.36]
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute([N, Lw, Cc, N, Cc, Rw, N, Cc, K].flat(), 3))
  g.computeVertexNormals()
  return g
}
function gearGeo(teeth = 10) {
  const sh = new THREE.Shape()
  const n = teeth * 4
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * TAU
    const r = i % 4 < 2 ? 0.5 : 0.41
    const x = Math.cos(a) * r
    const y = Math.sin(a) * r
    if (i === 0) sh.moveTo(x, y)
    else sh.lineTo(x, y)
  }
  const hole = new THREE.Path()
  hole.absarc(0, 0, 0.15, 0, TAU, true)
  sh.holes.push(hole)
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false, curveSegments: 16 })
  g.translate(0, 0, -0.06)
  return g
}
const G: Record<string, THREE.BufferGeometry> = {
  box: new THREE.BoxGeometry(1, 1, 1),
  rbox: new RoundedBoxGeometry(1, 1, 1, 3, 0.14),
  sph: new THREE.SphereGeometry(0.5, 24, 16),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 24),
  cone: new THREE.ConeGeometry(0.5, 1, 24),
  plane: new THREE.PlaneGeometry(1, 1),
  disc: new THREE.CircleGeometry(0.5, 36).rotateX(-Math.PI / 2),
  sector: new THREE.CircleGeometry(0.5, 24, 0, TAU / 3).rotateX(-Math.PI / 2),
  ring: new THREE.RingGeometry(0.42, 0.5, 48).rotateX(-Math.PI / 2),
  torus: new THREE.TorusGeometry(0.5, 0.07, 10, 40),
  ico: new THREE.IcosahedronGeometry(0.5, 0),
  dome: new THREE.SphereGeometry(0.5, 24, 10, 0, TAU, 0, Math.PI / 2),
  dart: dartGeo(),
  gear: gearGeo(),
  spr: new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0),
  beam: new THREE.ConeGeometry(0.5, 1, 28, 1, true).translate(0, -0.5, 0),
}

/* ---------- 着色器 ---------- */
const ACTOR_VS = `varying vec2 vUv; varying float vD;
void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }`
const ACTOR_FS = `uniform sampler2D map; uniform vec4 rect; uniform float flip, gray, alpha, flash, fogD; uniform vec3 tint, fogC, reveal;
varying vec2 vUv; varying float vD;
void main(){
  vec2 q = vUv; if (flip > 0.5) q.x = 1.0 - q.x;
  vec4 c = texture2D(map, vec2(rect.x + q.x*rect.z, rect.y + (1.0 - q.y)*rect.w));
  if (c.a < 0.5) discard;
  float l = dot(c.rgb, vec3(0.299,0.587,0.114));
  float g = gray * smoothstep(reveal.z - 0.14, reveal.z + 0.14, distance(vUv, reveal.xy));
  vec3 washed = mix(vec3(l), vec3(0.80,0.84,0.93), 0.22) * vec3(0.94,0.97,1.05);
  vec3 k = mix(c.rgb, washed, g) * tint;
  k = mix(k, vec3(1.0), flash);
  float f = 1.0 - exp(-fogD*fogD*vD*vD);
  k = mix(k, fogC, f*0.85);
  gl_FragColor = vec4(k, alpha);
}`
const SKY_VS = `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`
const SKY_FS = `uniform vec3 top, mid, bot; uniform float stars, time; varying vec3 vDir;
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
void main(){
  vec3 d = normalize(vDir); float h = d.y;
  vec3 c = mix(bot, mid, smoothstep(-0.08, 0.2, h));
  c = mix(c, top, smoothstep(0.16, 0.78, h));
  if (stars > 0.001 && h > 0.0) {
    vec2 g = vec2(atan(d.z, d.x)*30.0, h*48.0); vec2 id = floor(g); vec2 f = fract(g) - 0.5;
    float r = h21(id);
    vec2 o = (vec2(h21(id+3.1), h21(id+7.7)) - 0.5) * 0.6;
    float s = step(0.86, r) * smoothstep(0.13, 0.0, length(f + o));
    c += s * stars * (0.55 + 0.45*sin(time*1.7 + r*60.0)) * smoothstep(0.02, 0.3, h);
  }
  gl_FragColor = vec4(c, 1.0);
}`
const CITY_VS = `varying vec3 vW; varying vec3 vN; varying float vSeed;
void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
  vSeed = fract(sin(dot(modelMatrix[3].xz, vec2(12.9898,78.233)))*43758.5453);
  gl_Position = projectionMatrix * viewMatrix * w; }`
const CITY_FS = `uniform vec3 base, cold, warmC, fogC; uniform float fogD, lit, warm; uniform vec4 wave;
varying vec3 vW; varying vec3 vN; varying float vSeed;
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
void main(){
  vec3 n = normalize(vN);
  vec3 c = base * (0.82 + 0.3*n.y + 0.1*n.x);
  if (abs(n.y) < 0.5) {
    float u = abs(n.x) > 0.5 ? vW.z : vW.x;
    vec2 g = vec2(u*0.43, vW.y*0.34) + vSeed*9.0;
    vec2 id = floor(g); vec2 f = fract(g);
    float mask = smoothstep(0.16,0.22,f.x)*smoothstep(0.84,0.78,f.x)*smoothstep(0.2,0.26,f.y)*smoothstep(0.82,0.76,f.y);
    float r = h21(id);
    float r2 = h21(id*1.7 + 3.1);
    float wv = wave.w > 0.0 ? smoothstep(wave.w, wave.w - 8.0, distance(vW, wave.xyz)) : 0.0;
    float isWarm = step(r2, max(warm, wv*0.62));
    float on = max(step(1.0 - lit, r), isWarm);
    vec3 wc = mix(cold, warmC, isWarm);
    c = mix(c, wc, mask*on*0.9);
  }
  c *= 0.5 + 0.5*smoothstep(-34.0, 8.0, vW.y);
  float d = distance(vW, cameraPosition);
  float fg = 1.0 - exp(-fogD*fogD*d*d);
  c = mix(c, fogC, fg);
  gl_FragColor = vec4(c, 1.0);
}`

const FR = (atlas as unknown as { frames: Record<string, number[][]>; size: number[] }).frames
const [AW, AH] = (atlas as unknown as { size: number[] }).size
const PX = 1 / 90
const WHO_SCALE: Record<string, number> = { gpt: 0.66, doubao: 1.02, kimi: 1.0, qwen: 1.0, gemini: 1.0, zai: 1.0 }

function radialTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const x = c.getContext('2d')!
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.62)')
  g.addColorStop(0.55, 'rgba(255,255,255,0.2)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = g
  x.fillRect(0, 0, 128, 128)
  const t = new THREE.CanvasTexture(c)
  return t
}
function beamTexture() {
  const c = document.createElement('canvas')
  c.width = 8
  c.height = 128
  const x = c.getContext('2d')!
  const g = x.createLinearGradient(0, 0, 0, 128)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.5, 'rgba(255,255,255,0.4)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = g
  x.fillRect(0, 0, 8, 128)
  return new THREE.CanvasTexture(c)
}

const UP = new THREE.Vector3(0, 1, 0)
const DOWN = new THREE.Vector3(0, -1, 0)
const v1 = new THREE.Vector3()

export class Stage {
  readonly renderer: THREE.WebGLRenderer
  readonly scene = new THREE.Scene()
  readonly camera = new THREE.PerspectiveCamera(35, 16 / 9, 0.1, 600)
  /** 交给 DOM 叠加层的效果量 */
  readonly fx = { flash: 0, flashC: '#ffffff', fade: 0, fadeC: '#070a18', title: 0, end: 0 }
  t = 0
  private pool = new Map<string, THREE.Object3D[]>()
  private used = new Map<string, number>()
  private hemi = new THREE.HemisphereLight(0xffffff, 0x444466, 1)
  private key = new THREE.DirectionalLight(0xffffff, 1)
  private points: THREE.PointLight[] = []
  private pointN = 0
  private fog = new THREE.FogExp2(0x000000, 0.02)
  private sky: THREE.Mesh
  private skyMat: THREE.ShaderMaterial
  private cityMat: THREE.ShaderMaterial
  private cityGroup: THREE.Group
  private glowTex = radialTexture()
  private beamTex = beamTexture()
  private texes = new Map<string, THREE.Texture>()
  private dyns = new Map<string, { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture }>()
  private fogC = new THREE.Vector3()
  private fogD = 0.02
  private atlas: THREE.Texture

  static async create(canvas: HTMLCanvasElement) {
    const tex = await new THREE.TextureLoader().loadAsync(atlasUrl)
    tex.flipY = false
    tex.generateMipmaps = false
    tex.magFilter = THREE.NearestFilter
    tex.minFilter = THREE.LinearFilter
    tex.colorSpace = THREE.NoColorSpace
    tex.needsUpdate = true
    return new Stage(canvas, tex)
  }

  private constructor(canvas: HTMLCanvasElement, tex: THREE.Texture) {
    this.atlas = tex
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' })
    this.renderer.toneMapping = THREE.NoToneMapping
    this.renderer.setClearColor(0x0a0e22)
    this.scene.fog = this.fog
    this.key.position.set(-4, 9, 6)
    this.scene.add(this.hemi, this.key)
    for (let i = 0; i < 3; i++) {
      const p = new THREE.PointLight(0xffffff, 0, 10, 1.5)
      this.points.push(p)
      this.scene.add(p)
    }
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { top: { value: new THREE.Vector3() }, mid: { value: new THREE.Vector3() }, bot: { value: new THREE.Vector3() }, stars: { value: 0 }, time: { value: 0 } },
      vertexShader: SKY_VS,
      fragmentShader: SKY_FS,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    })
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), this.skyMat)
    this.sky.frustumCulled = false
    this.sky.renderOrder = -10
    this.scene.add(this.sky)
    this.cityMat = new THREE.ShaderMaterial({
      uniforms: {
        base: { value: new THREE.Vector3() },
        cold: { value: new THREE.Vector3() },
        warmC: { value: new THREE.Vector3() },
        fogC: { value: this.fogC },
        fogD: { value: 0.02 },
        lit: { value: 0.5 },
        warm: { value: 0 },
        wave: { value: new THREE.Vector4(0, 0, 0, 0) },
      },
      vertexShader: CITY_VS,
      fragmentShader: CITY_FS,
    })
    this.cityGroup = new THREE.Group()
    for (let i = 0; i < 170; i++) {
      const a = hash(i * 3.1) * TAU
      const dx = Math.sin(a)
      const dz = Math.cos(a)
      if (dz > 0.42) continue
      const r = 19 + hash(i * 7.7) * 75
      const w = 4 + hash(i * 1.3) * 5
      const d = 4 + hash(i * 2.9) * 5
      const top = -9 + hash(i * 5.3) * 24 + r * 0.24
      const mesh = new THREE.Mesh(G.box, this.cityMat)
      mesh.scale.set(w, top + 70, d)
      mesh.position.set(dx * r, (top - 70) / 2, dz * r)
      this.cityGroup.add(mesh)
    }
    this.cityGroup.visible = false
    this.scene.add(this.cityGroup)
  }

  resize(w: number, h: number, dpr: number) {
    this.renderer.setPixelRatio(dpr)
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  begin(t: number) {
    this.t = t
    for (const [key, n] of this.used) {
      const list = this.pool.get(key)!
      for (let i = 0; i < n; i++) list[i].visible = false
    }
    this.used.clear()
    this.cityGroup.visible = false
    for (const p of this.points) p.intensity = 0
    this.pointN = 0
    this.fx.flash = 0
    this.fx.fade = 0
    this.fx.flashC = '#ffffff'
    this.fx.fadeC = '#070a18'
    this.fx.title = 0
    this.fx.end = 0
    this.skyMat.uniforms.time.value = t
  }

  render() {
    this.sky.position.copy(this.camera.position)
    this.renderer.render(this.scene, this.camera)
  }

  private take<T extends THREE.Object3D>(key: string, build: () => T): T {
    let list = this.pool.get(key)
    if (!list) this.pool.set(key, (list = []))
    const n = this.used.get(key) ?? 0
    this.used.set(key, n + 1)
    if (n === list.length) {
      const o = build()
      this.scene.add(o)
      list.push(o)
    }
    const o = list[n] as T
    o.visible = true
    return o
  }

  /* ---------- 环境与镜头 ---------- */
  env(e: Env) {
    const u = this.skyMat.uniforms
    setSRGB(u.top.value, e.top)
    setSRGB(u.mid.value, e.mid)
    setSRGB(u.bot.value, e.bot)
    u.stars.value = e.stars ?? 0
    this.fog.color.copy(col(e.fog))
    this.fog.density = e.fd
    setSRGB(this.fogC, e.fog)
    this.fogD = e.fd
    this.hemi.color.copy(col(e.hs))
    this.hemi.groundColor.copy(col(e.hg))
    this.hemi.intensity = e.hi
    this.key.color.copy(col(e.key))
    this.key.intensity = e.ki
  }

  cam(tx: number, ty: number, tz: number, dist: number, yaw = 0, pitch = 0, fov = 35, roll = 0) {
    const c = this.camera
    if (c.fov !== fov) {
      c.fov = fov
      c.updateProjectionMatrix()
    }
    c.position.set(tx + Math.sin(yaw) * Math.cos(pitch) * dist, ty + Math.sin(pitch) * dist, tz + Math.cos(yaw) * Math.cos(pitch) * dist)
    c.up.set(0, 1, 0)
    c.lookAt(tx, ty, tz)
    if (roll) c.rotateZ(roll)
    c.updateMatrixWorld(true)
  }

  /* ---------- 基础图元 ---------- */
  m(geo: string, color: C, x: number, y: number, z: number, sx = 1, sy = sx, sz = sx, opt?: MOpt) {
    const kind = opt?.add ? 'A' : opt?.basic ? 'B' : 'L'
    const ds = !!opt?.ds
    const o = this.take(geo + kind + (ds ? 'D' : ''), () => {
      const g = G[geo]
      if (!g) throw new Error('unknown geometry ' + geo)
      const side = ds ? THREE.DoubleSide : THREE.FrontSide
      const mat =
        kind === 'L'
          ? new THREE.MeshLambertMaterial({ side })
          : new THREE.MeshBasicMaterial({ side, blending: kind === 'A' ? THREE.AdditiveBlending : THREE.NormalBlending, fog: kind !== 'A' })
      const mesh = new THREE.Mesh(g, mat)
      mesh.rotation.order = 'YXZ'
      return mesh
    })
    o.position.set(x, y, z)
    o.scale.set(sx, sy, sz)
    o.rotation.set(opt?.rx ?? 0, opt?.ry ?? 0, opt?.rz ?? 0)
    const mat = o.material as THREE.MeshLambertMaterial
    mat.color.copy(col(color))
    if (kind === 'L') mat.emissive.copy(col(opt?.ec ?? color)).multiplyScalar(opt?.e ?? 0)
    const op = opt?.o ?? 1
    mat.opacity = op
    mat.transparent = kind === 'A' || op < 0.995
    mat.depthWrite = kind !== 'A' && op > 0.6
    return o
  }

  /** 两点之间的细杆 */
  rod(color: C, ax: number, ay: number, az: number, bx: number, by: number, bz: number, r = 0.02, opt?: MOpt) {
    v1.set(bx - ax, by - ay, bz - az)
    const len = v1.length()
    if (len < 1e-5) return
    const o = this.m('cyl', color, (ax + bx) / 2, (ay + by) / 2, (az + bz) / 2, r * 2, len, r * 2, opt)
    o.quaternion.setFromUnitVectors(UP, v1.divideScalar(len))
  }

  glow(x: number, y: number, z: number, size: number, color: C, a = 1) {
    if (a <= 0.002 || size <= 0) return
    const o = this.take('glow', () => new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })))
    o.position.set(x, y, z)
    o.scale.set(size, size, 1)
    o.material.color.copy(col(color))
    o.material.opacity = a
  }

  /** 地面上的光斑 */
  spot(x: number, y: number, z: number, size: number, color: C, a = 1) {
    if (a <= 0.002) return
    const o = this.take('spot', () => new THREE.Mesh(G.disc, new THREE.MeshBasicMaterial({ map: this.glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })))
    o.position.set(x, y + 0.02, z)
    o.scale.set(size, 1, size)
    const m = o.material as THREE.MeshBasicMaterial
    m.color.copy(col(color))
    m.opacity = a
  }

  /** 柔和的接地阴影 */
  blob(x: number, y: number, z: number, size: number, a = 0.35) {
    if (a <= 0.002) return
    const o = this.take('blob', () => new THREE.Mesh(G.disc, new THREE.MeshBasicMaterial({ map: this.glowTex, color: 0x060a22, depthWrite: false, transparent: true })))
    o.position.set(x, y + 0.015, z)
    o.scale.set(size, 1, size * 0.62)
    ;(o.material as THREE.MeshBasicMaterial).opacity = a
  }

  /** 探照灯光束 */
  beam(sx: number, sy: number, sz: number, tx: number, ty: number, tz: number, r: number, color: C, a: number) {
    if (a <= 0.002) return
    const o = this.take('beam', () => new THREE.Mesh(G.beam, new THREE.MeshBasicMaterial({ map: this.beamTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, side: THREE.DoubleSide, fog: false })))
    v1.set(tx - sx, ty - sy, tz - sz)
    const len = v1.length()
    o.position.set(sx, sy, sz)
    o.quaternion.setFromUnitVectors(DOWN, v1.divideScalar(len))
    o.scale.set(r * 2, len, r * 2)
    const m = o.material as THREE.MeshBasicMaterial
    m.color.copy(col(color))
    m.opacity = a
  }

  /** 点光源（最多 3 盏） */
  lamp(x: number, y: number, z: number, color: C, intensity: number, dist = 8) {
    if (this.pointN >= this.points.length || intensity <= 0) return
    const p = this.points[this.pointN++]
    p.position.set(x, y, z)
    p.color.copy(col(color))
    p.intensity = intensity
    p.distance = dist
  }

  /* ---------- Q 版人物 ---------- */
  actor(who: string, pose: string, f: number, x: number, y: number, z: number, opt: AOpt = {}) {
    const list = FR[who + '_' + pose] ?? FR[who + '_idle']
    const n = list.length
    const r = list[((Math.floor(f) % n) + n) % n]
    const o = this.take('actor', () => {
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          map: { value: this.atlas },
          rect: { value: new THREE.Vector4() },
          flip: { value: 0 },
          gray: { value: 0 },
          alpha: { value: 1 },
          flash: { value: 0 },
          fogD: { value: 0 },
          tint: { value: new THREE.Vector3(1, 1, 1) },
          fogC: { value: new THREE.Vector3() },
          reveal: { value: new THREE.Vector3(0.5, 0.5, -1) },
        },
        vertexShader: ACTOR_VS,
        fragmentShader: ACTOR_FS,
        side: THREE.DoubleSide,
      })
      return new THREE.Mesh(G.spr, mat)
    })
    const s = (opt.s ?? 1) * (WHO_SCALE[who] ?? 1)
    const sq = opt.sq ?? 1
    const w = r[2] * PX * s * (2 - sq)
    const h = r[3] * PX * s * sq
    o.position.set(x, y, z)
    o.quaternion.copy(this.camera.quaternion)
    if (opt.rot) o.rotateZ(opt.rot)
    o.scale.set(w, h, 1)
    const mat = o.material as THREE.ShaderMaterial
    const u = mat.uniforms
    u.rect.value.set(r[0] / AW, r[1] / AH, r[2] / AW, r[3] / AH)
    u.flip.value = opt.flip ? 1 : 0
    u.gray.value = opt.gray ?? 0
    const a = opt.a ?? 1
    u.alpha.value = a
    u.flash.value = opt.flash ?? 0
    if (opt.tint !== undefined) setSRGB(u.tint.value, opt.tint)
    else u.tint.value.set(1, 1, 1)
    u.fogC.value.copy(this.fogC)
    u.fogD.value = this.fogD
    if (opt.reveal) u.reveal.value.set(opt.reveal[0], opt.reveal[1], opt.reveal[2])
    else u.reveal.value.set(0.5, 0.5, -1)
    mat.transparent = a < 0.995
    mat.depthWrite = a > 0.5
    const sh = opt.shadow ?? 0.34
    if (sh > 0) this.blob(x, y, z, w * 0.95, sh * a)
    return h
  }

  /* ---------- 画布贴图 ---------- */
  tex(key: string, w: number, h: number, draw: (x: CanvasRenderingContext2D, w: number, h: number) => void) {
    let t = this.texes.get(key)
    if (!t) {
      const c = document.createElement('canvas')
      c.width = w
      c.height = h
      draw(c.getContext('2d')!, w, h)
      t = new THREE.CanvasTexture(c)
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 4
      this.texes.set(key, t)
    }
    return t
  }
  /** 每帧可重画的画布贴图 */
  dyn(key: string, w: number, h: number) {
    let d = this.dyns.get(key)
    if (!d) {
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const tex = new THREE.CanvasTexture(canvas)
      tex.colorSpace = THREE.SRGBColorSpace
      d = { canvas, ctx: canvas.getContext('2d')!, tex }
      this.dyns.set(key, d)
    }
    return d
  }

  /** 贴图平面：默认不透明裁切；t=半透明；add=加色；bb=朝向镜头 */
  pic(tex: THREE.Texture, x: number, y: number, z: number, w: number, h: number, opt?: POpt) {
    const kind = opt?.add ? 'A' : opt?.t ? 'T' : 'O'
    const o = this.take('pic' + kind, () => {
      const mat = new THREE.MeshBasicMaterial({
        side: THREE.DoubleSide,
        transparent: kind !== 'O',
        alphaTest: kind === 'O' ? 0.5 : 0,
        depthWrite: kind === 'O',
        blending: kind === 'A' ? THREE.AdditiveBlending : THREE.NormalBlending,
        fog: kind !== 'A',
      })
      const mesh = new THREE.Mesh(G.plane, mat)
      mesh.rotation.order = 'YXZ'
      return mesh
    })
    o.position.set(x, y, z)
    o.scale.set(w, h, 1)
    if (opt?.bb) {
      o.quaternion.copy(this.camera.quaternion)
      if (opt.rz) o.rotateZ(opt.rz)
    } else o.rotation.set(opt?.rx ?? 0, opt?.ry ?? 0, opt?.rz ?? 0)
    const mat = o.material as THREE.MeshBasicMaterial
    if (mat.map !== tex) {
      mat.map = tex
      mat.needsUpdate = true
    }
    mat.color.copy(col(opt?.c ?? '#ffffff'))
    mat.opacity = opt?.o ?? 1
    return o
  }

  /* ---------- 远景：格子城市 ---------- */
  city(o: { warm?: number; lit?: number; wave?: [number, number, number, number]; y?: number; base?: C; cold?: C; warmC?: C }) {
    const u = this.cityMat.uniforms
    this.cityGroup.visible = true
    this.cityGroup.position.y = o.y ?? 0
    setSRGB(u.base.value, o.base ?? '#28325e')
    setSRGB(u.cold.value, o.cold ?? '#b4c4f4')
    setSRGB(u.warmC.value, o.warmC ?? '#ffc56e')
    u.fogD.value = this.fogD
    u.lit.value = o.lit ?? 0.55
    u.warm.value = o.warm ?? 0
    const w = o.wave
    if (w) u.wave.value.set(w[0], w[1], w[2], w[3])
    else u.wave.value.set(0, 0, 0, 0)
  }

  dispose(dropContext = false) {
    this.atlas.dispose()
    this.glowTex.dispose()
    this.beamTex.dispose()
    for (const t of this.texes.values()) t.dispose()
    this.texes.clear()
    for (const d of this.dyns.values()) d.tex.dispose()
    this.dyns.clear()
    this.sky.geometry.dispose()
    this.skyMat.dispose()
    this.cityMat.dispose()
    for (const list of this.pool.values()) {
      for (const o of list) {
        if ('material' in o && o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material]
          for (const m of mats) (m as THREE.Material).dispose()
        }
      }
    }
    this.pool.clear()
    this.used.clear()
    this.renderer.dispose()
    if (dropContext) this.renderer.forceContextLoss()
  }
}
