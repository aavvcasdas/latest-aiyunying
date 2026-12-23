import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import glyphs from '../assets/glyphs.json'
import whaleUrl from '../assets/whale.webp'
import faceUrl from '../assets/face.webp'
import { TAU, beatAt, clamp, hash, mid } from './time'
import {
  BLUE, BONE, C, G, INK, RED, beamMat, blurMat, brightMat, charMat, eyeMat, ink, postMat, ringMat, skyMat,
} from './shaders'
import type { Sets } from './sets'

THREE.ColorManagement.enabled = false

export const SLOGAN = '"MV Slogan","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif'
export const HEAVY = '"MV Heavy","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif'
export const HAND = '"MV Hand","Kaiti SC","KaiTi",cursive'

/* ---------- 小工具 ---------- */
const M = new THREE.Matrix4()
const Q = new THREE.Quaternion()
const E = new THREE.Euler()
const P3 = new THREE.Vector3()
const S3 = new THREE.Vector3()

export class Inst {
  mesh: THREE.InstancedMesh
  seed: THREE.InstancedBufferAttribute
  constructor(geo: THREE.BufferGeometry, mat: THREE.Material, public n: number) {
    const g = geo.clone()
    this.seed = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4)
    g.setAttribute('aSeed', this.seed)
    this.mesh = new THREE.InstancedMesh(g, mat, n)
    this.mesh.frustumCulled = false
  }
  /** 位置、缩放、欧拉角、种子 / 红光 / 蓝光 / 步伐相位 */
  put(i: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    M.compose(P3.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S3.set(sx, sy, sz))
    this.mesh.setMatrixAt(i, M)
  }
  tag(i: number, s: number, red = 0, blue = 0, ph = 0) {
    this.seed.setXYZW(i, s, red, blue, ph)
  }
  done(n = this.n) {
    this.mesh.count = n
    this.mesh.instanceMatrix.needsUpdate = true
    this.seed.needsUpdate = true
  }
}

export const boxG = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
export const cubeG = new THREE.BoxGeometry(1, 1, 1)

function paint(g: THREE.BufferGeometry, v: number, r = v) {
  const n = g.attributes.position.count
  const a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) a.set([r, v, v], i * 3)
  g.setAttribute('color', new THREE.BufferAttribute(a, 3))
  return g
}
/** 标准件市民：大衣、圆筒头、没有五官的白面板 */
export function citizenG() {
  const pts = [[0.36, 0], [0.33, 0.25], [0.25, 0.8], [0.27, 1.18], [0.22, 1.34], [0.1, 1.4], [0.085, 1.48]].map(p => new THREE.Vector2(p[0], p[1]))
  const coat = paint(new THREE.LatheGeometry(pts, 12), 0.5)
  coat.scale(1, 1, 0.78)
  const head = paint(new THREE.CylinderGeometry(0.17, 0.15, 0.4, 14).translate(0, 1.66, 0), 0.4)
  const plate = paint(new THREE.CircleGeometry(0.13, 16).scale(1, 1.3, 1).translate(0, 1.67, 0.178), 2.2)
  const slit = paint(new THREE.BoxGeometry(0.18, 0.035, 0.01).translate(0, 1.7, 0.185), 0.02)
  const band = paint(new THREE.BoxGeometry(0.16, 0.13, 0.02).translate(-0.24, 1.0, 0.13).rotateY(-0.25), 0.18, 2)
  return mergeGeometries([coat, head, plate, slit, band])!
}
export function hornG() {
  const p = [[0.1, 0], [0.12, 0.18], [0.09, 0.2], [0.12, 0.4], [0.24, 0.7], [0.5, 1], [0.52, 1.02], [0.46, 1], [0.2, 0.68], [0.02, 0.4]]
  return new THREE.LatheGeometry(p.map(a => new THREE.Vector2(a[0], a[1])), 40).rotateX(Math.PI / 2)
}
export function gearG(teeth = 14, r = 1, th = 0.22) {
  const s = new THREE.Shape()
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * TAU
    const k = TAU / teeth
    for (const [f, rr] of [[0, 0.84], [0.14, 0.84], [0.24, 1], [0.5, 1], [0.6, 0.84]] as const) {
      const x = Math.cos(a + f * k) * rr * r
      const y = Math.sin(a + f * k) * rr * r
      if (i === 0 && f === 0) s.moveTo(x, y)
      else s.lineTo(x, y)
    }
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU
    const h = new THREE.Path()
    h.absellipse(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, r * 0.17, r * 0.17, 0, TAU)
    s.holes.push(h)
  }
  const c = new THREE.Path()
  c.absellipse(0, 0, r * 0.14, r * 0.14, 0, TAU)
  s.holes.push(c)
  return new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -th / 2)
}
/** 真实字形挤出的立体大字，1 单位高，居中 */
const gcache = new Map<string, THREE.BufferGeometry>()
export function glyphG(ch: string, depth = 0.25) {
  const key = ch + depth
  let g = gcache.get(key)
  if (g) return g
  const sp = new THREE.ShapePath()
  for (const c of (glyphs as unknown as Record<string, (string | number)[][]>)[ch]) {
    const a = c.slice(1) as number[]
    if (c[0] === 'M') sp.moveTo(a[0], a[1])
    else if (c[0] === 'L') sp.lineTo(a[0], a[1])
    else if (c[0] === 'Q') {
      // TrueType 连续控制点
      const n = a.length / 2
      for (let i = 0; i < n - 1; i++) {
        const [x, y] = [a[i * 2], a[i * 2 + 1]]
        const last = i === n - 2
        const [nx, ny] = [a[i * 2 + 2], a[i * 2 + 3]]
        sp.quadraticCurveTo(x, y, last ? nx : (x + nx) / 2, last ? ny : (y + ny) / 2)
      }
    } else if (c[0] === 'C') sp.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5])
  }
  // 可变字体的笔画轮廓互相重叠，逐条轮廓判断孔洞
  const shapes: THREE.Shape[] = []
  const holes: THREE.Path[] = []
  for (const s of sp.subPaths) {
    const pts = s.getPoints(6)
    if (THREE.ShapeUtils.isClockWise(pts)) shapes.push(new THREE.Shape(pts))
    else holes.push(new THREE.Path(pts))
  }
  const inside = (p: THREE.Vector2, poly: THREE.Vector2[]) => {
    let r = false
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
      if (poly[i].y > p.y !== poly[j].y > p.y && p.x < ((poly[j].x - poly[i].x) * (p.y - poly[i].y)) / (poly[j].y - poly[i].y) + poly[i].x) r = !r
    return r
  }
  for (const h of holes) {
    const p = h.getPoints()[0]
    shapes.find(s => inside(p, s.getPoints()))?.holes.push(h)
  }
  g = mergeGeometries(shapes.map(s => new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 5 })))!
  g.translate(-0.5, -0.38, -depth / 2)
  gcache.set(key, g)
  return g
}

/* ---------- 角色 ---------- */
export type CharOpt = {
  x?: number; y?: number; z?: number; h?: number; ry?: number; rz?: number; flip?: boolean; face?: boolean
  eye?: 0 | 1 | 2; mouth?: 0 | 1 | 2 | 3 | 4
  blue?: number; from?: [number, number]; sil?: number; silC?: string; rim?: number; rimC?: string; rimD?: [number, number]
  light?: number; tone?: string; head?: number; wind?: number; step?: number; ph?: number; dis?: number; raw?: number
  shade?: number; red?: number; a?: number; over?: number; top?: boolean; clip?: number
}
export type Post = {
  zoom: number; whip: [number, number]; gl: number; inv: number; flash: number; flashC: string; fade: number; bar: number
  cctv: number; vig: number; tone: number; shift: number; bloom: number; grain: number; exp: number
}
const POST0: Post = {
  zoom: 0, whip: [0, 0], gl: 0, inv: 0, flash: 0, flashC: BONE, fade: 1, bar: 0.118, cctv: 0, vig: 1, tone: 0.55, shift: 1, bloom: 1, grain: 1, exp: 1,
}
export type TextOpt = { font?: string; fg?: string; bg?: string; vertical?: boolean; pad?: number; border?: string }
export type Art = (g: CanvasRenderingContext2D, w: number, h: number) => void

export class Stage {
  r: THREE.WebGLRenderer
  scene = new THREE.Scene()
  cam = new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 1200)
  post: Post = { ...POST0 }
  art: Art | null = null
  /** 字幕样式：浅底时反相 */
  lightBg = false
  hideLyric = false
  t = 0
  sets!: Sets
  sky: THREE.Mesh
  eyeG = new THREE.Group()
  eyeM = eyeMat()
  private eyeRing: THREE.Mesh
  private chars: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[] = []
  private charN = 0
  private beams: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>[] = []
  private beamN = 0
  private rings: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>[] = []
  private ringN = 0
  private glyphsPool = new Map<string, { list: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>[]; n: number }>()
  private texts = new Map<string, { list: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[]; n: number }>()
  private charGeo = new THREE.PlaneGeometry(1, 1, 40, 72)
  private whaleT!: THREE.Texture
  private faceT!: THREE.Texture
  private rt: THREE.WebGLRenderTarget
  private b: THREE.WebGLRenderTarget[] = []
  private pm = postMat()
  private bm = brightMat()
  private lm = blurMat()
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.pm)
  private qs = new THREE.Scene()
  private qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  w = 1
  h = 1

  constructor(canvas: HTMLCanvasElement, preserve = false, samples = 4) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: preserve })
    this.r.outputColorSpace = THREE.LinearSRGBColorSpace
    this.r.autoClear = false
    this.quad.frustumCulled = false
    this.qs.add(this.quad)
    const o = { type: THREE.HalfFloatType, depthBuffer: false }
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples })
    for (let i = 0; i < 4; i++) this.b.push(new THREE.WebGLRenderTarget(4, 4, o))
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), skyMat())
    this.sky.frustumCulled = false
    this.sky.renderOrder = -10
    this.scene.add(this.sky)
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 96), this.eyeM)
    const uv = disc.geometry.attributes.uv
    const ps = disc.geometry.attributes.position
    for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) * 0.5 + 0.5, ps.getY(i) * 0.5 + 0.5)
    this.eyeRing = new THREE.Mesh(new THREE.TorusGeometry(1.07, 0.09, 10, 72), ink({ color: '#3a3330', panel: 0 }))
    const back = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 0.6, 0.7, 48).rotateX(-Math.PI / 2).translate(0, 0, -0.38), ink({ color: '#2a2524' }))
    this.eyeG.add(disc, this.eyeRing, back)
    this.scene.add(this.eyeG)
  }

  async load() {
    const L = new THREE.TextureLoader()
    const one = async (u: string) => {
      const t = await L.loadAsync(u)
      t.colorSpace = THREE.NoColorSpace
      t.anisotropy = 4
      return t
    }
    ;[this.whaleT, this.faceT] = await Promise.all([one(whaleUrl), one(faceUrl)])
    this.whaleT.minFilter = THREE.LinearMipmapLinearFilter
  }

  resize(w: number, h: number) {
    if (w === this.w && h === this.h) return
    this.w = w
    this.h = h
    this.r.setPixelRatio(1)
    this.r.setSize(w, h, false)
    this.rt.setSize(w, h)
    this.b[0].setSize(w >> 2, h >> 2)
    this.b[1].setSize(w >> 2, h >> 2)
    this.b[2].setSize(w >> 4, h >> 4)
    this.b[3].setSize(w >> 4, h >> 4)
    this.pm.uniforms.uRes.value.set(w, h)
    this.cam.aspect = w / h
  }

  reset(t: number) {
    this.t = t
    this.post = { ...POST0, whip: [0, 0] }
    this.art = null
    this.lightBg = false
    this.hideLyric = false
    this.charN = this.beamN = this.ringN = 0
    this.chars.forEach(c => (c.visible = false))
    this.beams.forEach(c => (c.visible = false))
    this.rings.forEach(c => (c.visible = false))
    this.texts.forEach(p => {
      p.n = 0
      p.list.forEach(m => (m.visible = false))
    })
    this.glyphsPool.forEach(p => {
      p.n = 0
      p.list.forEach(m => (m.visible = false))
    })
    this.sets?.hideAll()
    this.sky.visible = true
    this.eyeG.visible = false
    G.uT.value = t
    G.uBeat.value = beatAt(t)
    G.uKey.value.set(0.4, 0.8, 0.45)
    G.uKeyC.value.set(BONE)
    G.uAmb.value = 0.16
    G.uEyeP.value.set(0, 90, -280)
    G.uEyeC.value.set(RED)
    G.uEyeI.value = 1
    G.uFogC.value.set('#1a0606')
    G.uFogD.value = 0.006
    G.uLit.value = 0.3
    G.uWaveR.value = -1
    G.uBlueP.value = 0
    G.uMarch.value = 0
    G.uSkyUp.value.set('#050406')
    G.uSkySpin.value = 0
    G.uSkyArc.value = 0
    const e = this.eyeM.uniforms
    e.uOpen.value = 1
    e.uPupil.value = 0.3
    e.uBlue.value = 0
    e.uHot.value = 1
    e.uCrack.value = 0
    e.uLook.value.set(0, 0)
  }

  look(px: number, py: number, pz: number, tx: number, ty: number, tz: number, fov = 40, roll = 0) {
    const c = this.cam
    c.fov = fov
    c.up.set(0, 1, 0)
    c.position.set(px, py, pz)
    c.lookAt(tx, ty, tz)
    if (roll) c.rotateZ(roll)
    c.updateProjectionMatrix()
    c.updateMatrixWorld()
  }

  /** 画幅外黑场，隐藏天空 */
  void(col = INK) {
    this.sky.visible = false
    this.scene.background = C(col)
  }

  eye(x: number, y: number, z: number, r: number, o: { open?: number; pupil?: number; blue?: number; hot?: number; look?: [number, number]; crack?: number; toCam?: boolean; ry?: number } = {}) {
    const g = this.eyeG
    g.visible = true
    g.position.set(x, y, z)
    g.scale.setScalar(r)
    if (o.toCam ?? true) g.lookAt(this.cam.position)
    else g.rotation.set(0, o.ry ?? 0, 0)
    const e = this.eyeM.uniforms
    e.uOpen.value = o.open ?? 1
    e.uPupil.value = o.pupil ?? 0.3
    e.uBlue.value = o.blue ?? 0
    e.uHot.value = o.hot ?? 1
    e.uCrack.value = o.crack ?? 0
    e.uLook.value.set(...(o.look ?? [0, 0]))
    G.uEyeP.value.set(x, y, z)
    G.uEyeC.value.copy(C(RED).lerp(C(BLUE), o.blue ?? 0))
    G.uEyeI.value = clamp(o.open ?? 1) * (o.hot ?? 1)
  }

  char(o: CharOpt = {}) {
    let m = this.chars[this.charN]
    if (!m) {
      m = new THREE.Mesh(this.charGeo, charMat(this.whaleT, this.faceT))
      m.frustumCulled = false
      this.chars.push(m)
      this.scene.add(m)
    }
    this.charN++
    m.visible = true
    m.renderOrder = o.top ? 8 : 2
    m.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0)
    const h = o.h ?? 2
    m.scale.set(h * (o.flip ? -1 : 1), h, h)
    const yaw = o.face ? Math.atan2(this.cam.position.x - m.position.x, this.cam.position.z - m.position.z) : (o.ry ?? 0)
    m.rotation.set(0, yaw, o.rz ?? 0)
    const u = m.material.uniforms
    u.uEye.value = o.eye ?? 0
    u.uMouth.value = o.mouth ?? 2
    u.uBlue.value = o.blue ?? 1
    u.uFrom.value.set(...(o.from ?? [0.23, 0.63]))
    u.uSil.value = o.sil ?? 0
    u.uSilC.value.set(o.silC ?? INK)
    u.uRim.value = o.rim ?? 0
    u.uRimC.value.set(o.rimC ?? RED)
    u.uRimD.value.set(...(o.rimD ?? [0.004, 0.006]))
    u.uLight.value = o.light ?? 1
    u.uTone.value.set(o.tone ?? '#ffffff')
    u.uHead.value = o.head ?? 0
    u.uWind.value = o.wind ?? 0.2
    u.uStep.value = o.step ?? 0
    u.uPh.value = o.ph ?? 0
    u.uDis.value = o.dis ?? 0
    u.uRaw.value = o.raw ?? 0.35
    u.uShade.value = o.shade ?? 0.35
    u.uRedM.value = o.red ?? 0
    u.uA.value = o.a ?? 1
    u.uOver.value = o.over ?? 0
    u.uClip.value = o.clip ?? 9
    return m
  }

  /** 口型：跟随人声频段能量；闭眼时更投入 */
  sing(t = this.t): 0 | 1 | 2 | 3 {
    const e = mid(t)
    const k = Math.floor(t * 9) % 3
    return e < 0.3 ? 1 : e < 0.5 ? (k ? 2 : 1) : k === 1 ? 2 : 3
  }

  beam(x: number, y: number, z: number, tx: number, ty: number, tz: number, r: number, I = 0.5, col = BONE, fall = 1.35) {
    let m = this.beams[this.beamN]
    if (!m) {
      m = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 1, 1, 40, 1, true).translate(0, -0.5, 0).rotateX(-Math.PI / 2), beamMat())
      m.frustumCulled = false
      m.renderOrder = 5
      this.beams.push(m)
      this.scene.add(m)
    }
    this.beamN++
    m.visible = true
    m.position.set(x, y, z)
    m.lookAt(tx, ty, tz)
    const L = Math.hypot(tx - x, ty - y, tz - z)
    m.scale.set(r, r, L)
    m.material.uniforms.uI.value = I
    m.material.uniforms.uF.value = fall
    m.material.uniforms.uC.value.set(col)
    return m
  }

  ring(x: number, y: number, z: number, r: number, ph: number, o: { I?: number; n?: number; w?: number; col?: string; flat?: boolean; rx?: number } = {}) {
    let m = this.rings[this.ringN]
    if (!m) {
      m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ringMat())
      m.frustumCulled = false
      this.rings.push(m)
      this.scene.add(m)
    }
    this.ringN++
    m.visible = true
    m.renderOrder = 1
    m.position.set(x, y, z)
    m.scale.setScalar(r)
    m.rotation.set(o.flat ? -Math.PI / 2 : (o.rx ?? 0), 0, 0)
    const u = m.material.uniforms
    u.uI.value = o.I ?? 1
    u.uPh.value = ph
    u.uN.value = o.n ?? 5
    u.uW.value = o.w ?? 0.08
    u.uC.value.set(o.col ?? BLUE)
    return m
  }

  /** 立体大字。win 为真时字就是一栋带窗的楼 */
  glyph(ch: string, o: { x?: number; y?: number; z?: number; s?: number; d?: number; rx?: number; ry?: number; rz?: number; col?: string; em?: string; emI?: number; win?: number; tint?: number } = {}) {
    const key = ch + (o.d ?? 0.25) + (o.win ? 'w' + o.win : '')
    let p = this.glyphsPool.get(key)
    if (!p) this.glyphsPool.set(key, (p = { list: [], n: 0 }))
    let m = p.list[p.n]
    if (!m) {
      m = new THREE.Mesh(glyphG(ch, o.d ?? 0.25), ink({ win: o.win }))
      m.frustumCulled = false
      p.list.push(m)
      this.scene.add(m)
    }
    p.n++
    m.visible = true
    m.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0)
    m.scale.setScalar(o.s ?? 1)
    m.rotation.set(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0)
    const u = m.material.uniforms
    u.uCol.value.set(o.col ?? '#cfc6b6')
    u.uEm.value.set(o.em ?? '#000000')
    u.uEmI.value = o.emI ?? 1
    u.uTintB.value = o.tint ?? 0
    return m
  }

  /** 印刷文字平面，缓存为贴图；返回的 mesh 高为 1 */
  text(s: string, o: TextOpt = {}) {
    const key = s + JSON.stringify(o)
    let p = this.texts.get(key)
    if (!p) this.texts.set(key, (p = { list: [], n: 0 }))
    let m = p.list[p.n]
    if (!m && p.list[0]) {
      // 同一句话的多个实例共用贴图
      m = new THREE.Mesh(p.list[0].geometry, flatMat(p.list[0].material.uniforms.map.value))
      m.userData.asp = p.list[0].userData.asp
      p.list.push(m)
      this.scene.add(m)
    } else if (!m) {
      const c = document.createElement('canvas')
      const f = 128
      const pad = (o.pad ?? 0.25) * f
      const g = c.getContext('2d')!
      const chars = Array.from(s)
      g.font = `${f}px ${o.font ?? SLOGAN}`
      const w = o.vertical ? f : g.measureText(s).width
      const h = o.vertical ? f * 1.06 * chars.length : f
      c.width = Math.ceil(w + pad * 2)
      c.height = Math.ceil(h + pad * 2)
      if (o.bg) {
        g.fillStyle = o.bg
        g.fillRect(0, 0, c.width, c.height)
      }
      if (o.border) {
        g.strokeStyle = o.border
        g.lineWidth = f * 0.05
        g.strokeRect(f * 0.08, f * 0.08, c.width - f * 0.16, c.height - f * 0.16)
      }
      g.font = `${f}px ${o.font ?? SLOGAN}`
      g.fillStyle = o.fg ?? BONE
      g.textBaseline = 'middle'
      if (o.vertical) {
        g.textAlign = 'center'
        chars.forEach((ch, i) => g.fillText(ch, c.width / 2, pad + f * 1.06 * (i + 0.5)))
      } else g.fillText(s, pad, c.height / 2 + f * 0.03)
      const tx = new THREE.CanvasTexture(c)
      tx.anisotropy = 8
      m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flatMat(tx))
      m.userData.asp = c.width / c.height
      p.list.push(m)
      this.scene.add(m)
    }
    p.n++
    m.visible = true
    m.renderOrder = 3
    m.rotation.set(0, 0, 0)
    m.material.uniforms.uA.value = 1
    m.material.uniforms.uI.value = 1
    return m
  }
  /** 放置文字：h 为高度 */
  say(s: string, x: number, y: number, z: number, h: number, o: TextOpt & { ry?: number; rx?: number; rz?: number; a?: number; I?: number; sx?: number } = {}) {
    const { ry, rx, rz, a, I, sx, ...rest } = o
    const m = this.text(s, rest)
    m.position.set(x, y, z)
    m.scale.set(h * m.userData.asp * (sx ?? 1), h, 1)
    m.rotation.set(rx ?? 0, ry ?? 0, rz ?? 0)
    m.material.uniforms.uA.value = a ?? 1
    m.material.uniforms.uI.value = I ?? 1
    return m
  }

  render() {
    const { r, pm, post } = this
    this.sky.position.copy(this.cam.position)
    r.setRenderTarget(this.rt)
    r.setClearColor(INK, 1)
    r.clear()
    r.render(this.scene, this.cam)
    this.scene.background = null
    const pass = (mat: THREE.ShaderMaterial, src: THREE.Texture, dst: THREE.WebGLRenderTarget | null, dx = 0, dy = 0) => {
      mat.uniforms.t.value = src
      if (mat.uniforms.d) mat.uniforms.d.value.set(dx, dy)
      this.quad.material = mat
      r.setRenderTarget(dst)
      r.render(this.qs, this.qc)
    }
    const [a, b, c, d] = this.b
    const px = [1 / a.width, 1 / a.height, 1 / c.width, 1 / c.height]
    pass(this.bm, this.rt.texture, a)
    pass(this.lm, a.texture, b, px[0], 0)
    pass(this.lm, b.texture, a, 0, px[1])
    pass(this.lm, a.texture, c, px[2], 0)
    pass(this.lm, c.texture, d, 0, px[3])
    pass(this.lm, d.texture, c, px[2] * 2, 0)
    pass(this.lm, c.texture, d, 0, px[3] * 2)
    const u = pm.uniforms
    u.b1.value = a.texture
    u.b2.value = d.texture
    u.uZoom.value = post.zoom
    u.uWhip.value.set(...post.whip)
    u.uGl.value = post.gl
    u.uInv.value = post.inv
    u.uFlash.value = clamp(post.flash)
    u.uFlashC.value.set(post.flashC)
    u.uFade.value = post.fade
    u.uBar.value = post.bar
    u.uCctv.value = post.cctv
    u.uVig.value = post.vig
    u.uTone.value = post.tone
    u.uShift.value = post.shift
    u.uBloom.value = post.bloom
    u.uGrain.value = post.grain
    u.uExp.value = post.exp
    pass(pm, this.rt.texture, null)
  }

  dispose() {
    this.r.dispose()
    this.r.forceContextLoss()
  }
}

export const flatMat = (map: THREE.Texture | null) =>
  new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    uniforms: { map: { value: map }, uA: { value: 1 }, uI: { value: 1 }, uFogC: G.uFogC, uFogD: G.uFogD },
    vertexShader: `varying vec2 vU;varying float vD;void main(){vU=uv;vec4 m=modelViewMatrix*vec4(position,1.);vD=length(m.xyz);gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec2 vU;varying float vD;uniform sampler2D map;uniform float uA,uI,uFogD;uniform vec3 uFogC;
      void main(){vec4 c=texture2D(map,vU);c.a*=uA;if(c.a<.02)discard;float f=1.-exp(-pow(vD*uFogD,1.6));gl_FragColor=vec4(mix(c.rgb*uI,uFogC,f),c.a);}`,
  })

export const rnd = hash
