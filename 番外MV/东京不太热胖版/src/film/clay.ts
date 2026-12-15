import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export type P3 = [number, number, number]
export type P2 = [number, number]
export type Knot = [number, number, number, number, number?]
export type Paint =
  | string
  | ((x: number, y: number, z: number, u: number, v: number) => string | P3)
export type Parent = T.Object3D

export const PI = Math.PI
export const TAU = PI * 2
export const sin = Math.sin
export const cos = Math.cos
export const rad = (angle: number) => (angle * PI) / 180
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t

export function smooth(x: number, lo = 0, hi = 1) {
  const t = clamp((x - lo) / (hi - lo))
  return t * t * (3 - 2 * t)
}

export function easeOutCubic(t: number) {
  const c = clamp(t)
  return 1 - Math.pow(1 - c, 3)
}

export function easeInOutSine(t: number) {
  return 0.5 - 0.5 * Math.cos(PI * clamp(t))
}

export const frac = (t: number) => t - Math.floor(t)
export const seed = (i: number) => frac(sin(i * 73.31 + 0.13) * 11631.24)

const colorCache = new Map<string, P3>()

export function rgb(hex: string): P3 {
  const old = colorCache.get(hex)
  if (old) return old
  const clean = hex.replace('#', '')
  const n = Number.parseInt(clean, 16)
  const c: P3 = [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
  colorCache.set(hex, c)
  return c
}

export function blend(a: P3 | string, b: P3 | string, ratio: number): P3 {
  const [r1, g1, b1] = typeof a === 'string' ? rgb(a) : a
  const [r2, g2, b2] = typeof b === 'string' ? rgb(b) : b
  return [mix(r1, r2, ratio), mix(g1, g2, ratio), mix(b1, b2, ratio)]
}

export const fade =
  (low: string, high: string, y0: number, y1: number): Paint =>
  (_, y) =>
    blend(low, high, smooth(y, y0, y1))

/**
 * Shared dynamic atmospheric light uniforms updated every frame by the director.
 * Gives every soft-3D figurine cohesive warm streetlamp bounce & cool twilight shadows.
 */
export const sceneLight = {
  uKeyDir: { value: new T.Vector3(0.45, 0.72, 0.52).normalize() },
  uKeyColor: { value: new T.Color('#ffe8c8') },
  uFillColor: { value: new T.Color('#6a76b8') },
  uRimColor: { value: new T.Color('#ffd08a') },
  uRimStrength: { value: 0.42 },
  uExposure: { value: 1.04 },
}

export function setSceneLighting(opts: {
  keyDir?: P3
  keyColor: string
  fillColor: string
  rimColor: string
  rimStrength?: number
  exposure?: number
}) {
  if (opts.keyDir) {
    sceneLight.uKeyDir.value.set(...opts.keyDir).normalize()
  }
  sceneLight.uKeyColor.value.set(opts.keyColor)
  sceneLight.uFillColor.value.set(opts.fillColor)
  sceneLight.uRimColor.value.set(opts.rimColor)
  sceneLight.uRimStrength.value = opts.rimStrength ?? 0.42
  sceneLight.uExposure.value = opts.exposure ?? 1.04
}

const VERT_CLAY = /* glsl */ `
  attribute vec4 paint;
  varying vec4 vPaint;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vPaint = paint;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`

const FRAG_CLAY = /* glsl */ `
  uniform sampler2D decal;
  uniform vec3 uKeyDir;
  uniform vec3 uKeyColor;
  uniform vec3 uFillColor;
  uniform vec3 uRimColor;
  uniform float uRimStrength;
  uniform float uExposure;
  uniform float uEmissive;
  uniform float uOpacity;

  varying vec4 vPaint;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec2 vUv;

  void main() {
    vec3 albedo = vPaint.rgb;
    float alpha = uOpacity;

    #ifdef DECAL
      vec4 stamp = texture2D(decal, vUv);
      #ifdef DECAL_CUTOUT
        if (stamp.a < 0.04) discard;
        albedo = stamp.rgb;
        alpha *= stamp.a;
      #else
        albedo = mix(albedo, stamp.rgb, stamp.a);
      #endif
    #endif

    vec3 N = normalize(vNormalView);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(vViewPos);

    #ifdef FLAT_INK
      // Gentle face shading so anime eyes/blush stay clean & luminous
      float faceShade = clamp(dot(N, normalize(uKeyDir)) * 0.14 + 0.94, 0.84, 1.06);
      vec3 faceTint = mix(vec3(1.0), uKeyColor, 0.16);
      float faceRim = pow(1.0 - max(0.0, dot(N, V)), 3.2) * uRimStrength * 0.25;
      vec3 col = albedo * faceShade * faceTint + uRimColor * faceRim;
      gl_FragColor = vec4(col * uExposure, alpha);
      return;
    #endif

    vec3 L = normalize(uKeyDir);
    // Broad soft wrap diffuse — collectible soft-vinyl/clay look
    float wrap = clamp((dot(N, L) + 0.62) / 1.62, 0.0, 1.0);
    float softWrap = smoothstep(0.0, 1.0, wrap);

    // Subtle upward hemisphere lift + cozy shadow fill
    float hemi = N.y * 0.5 + 0.5;
    vec3 ambient = mix(uFillColor * 0.72, uKeyColor * 0.96, hemi * 0.52 + 0.28);
    vec3 diffuse = mix(ambient * 0.82, uKeyColor * 1.06, softWrap * 0.72 + 0.2);

    // Soft vinyl specular highlight driven by vertex gloss (vPaint.a)
    vec3 H = normalize(L + V);
    float gloss = clamp(vPaint.a, 0.02, 0.98);
    float specPower = mix(10.0, 56.0, gloss);
    float spec = pow(max(0.0, dot(N, H)), specPower) * (0.14 + gloss * 0.42);

    // Subsurface Fresnel rim light (warm streetlamp halo or cool moon edge)
    float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.55);
    vec3 rim = uRimColor * fresnel * uRimStrength * (0.55 + 0.45 * hemi);

    // Secondary soft cool bounce from bottom-opposite side so dark navy never muddies
    float bounce = max(0.0, dot(N, normalize(vec3(-0.6, -0.35, 0.5)))) * 0.16;
    vec3 bounceCol = uFillColor * bounce;

    vec3 color = albedo * diffuse + uKeyColor * spec + rim + bounceCol;
    color = mix(color, albedo * 1.15, clamp(uEmissive, 0.0, 1.0));
    gl_FragColor = vec4(color * uExposure, alpha);
  }
`

export function makeClayMaterial(opts?: {
  map?: T.Texture
  flat?: boolean
  cutout?: boolean
  emissive?: number
  opacity?: number
  transparent?: boolean
  depthWrite?: boolean
}) {
  const transparent = opts?.transparent ?? ((opts?.opacity ?? 1) < 0.99 || !!opts?.cutout)
  return new T.ShaderMaterial({
    defines: {
      ...(opts?.map ? { DECAL: 1 } : {}),
      ...(opts?.flat ? { FLAT_INK: 1 } : {}),
      ...(opts?.cutout ? { DECAL_CUTOUT: 1 } : {}),
    },
    uniforms: {
      decal: { value: opts?.map ?? null },
      uKeyDir: sceneLight.uKeyDir,
      uKeyColor: sceneLight.uKeyColor,
      uFillColor: sceneLight.uFillColor,
      uRimColor: sceneLight.uRimColor,
      uRimStrength: sceneLight.uRimStrength,
      uExposure: sceneLight.uExposure,
      uEmissive: { value: opts?.emissive ?? 0 },
      uOpacity: { value: opts?.opacity ?? 1 },
    },
    transparent,
    depthWrite: opts?.depthWrite ?? !transparent,
    side: T.DoubleSide,
    vertexShader: VERT_CLAY,
    fragmentShader: FRAG_CLAY,
  })
}

export const defaultClay = makeClayMaterial()
export const glowClay = makeClayMaterial({ emissive: 0.88 })

export function ink(map: T.Texture, flat = true, cutout = false) {
  return makeClayMaterial({ map, flat, cutout })
}

/**
 * Shimmering frosted-glass shader for Scene 8 ("高冷的玻璃墙"):
 * catches golden bokeh sheen, subtle diagonal frost bands, and luminous edge rim.
 */
export function makeFrostedGlassMaterial() {
  return new T.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.42 },
      uTint: { value: new T.Color('#c8e4ff') },
      uWarmGlow: { value: new T.Color('#ffd394') },
    },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uTint;
      uniform vec3 uWarmGlow;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      void main() {
        vec3 N = normalize(vNormalView);
        vec3 V = normalize(vViewPos);
        float edge = max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)) * 2.0;
        float frame = smoothstep(0.86, 0.99, edge);
        float sheen = exp(-pow((vUv.x * 1.15 - vUv.y * 0.75 + sin(uTime * 0.45) * 0.12 - 0.15) * 4.5, 2.0));
        float mist = 0.08 * sin(vUv.y * 22.0 + uTime * 0.5) * cos(vUv.x * 18.0 - uTime * 0.3);

        // Soft dew/bokeh dots along the frosted glass
        vec2 cell = floor(vUv * vec2(14.0, 20.0));
        vec2 f = fract(vUv * vec2(14.0, 20.0)) - 0.5;
        float rnd = hash(cell);
        float drop = smoothstep(0.24, 0.04, length(f)) * step(0.82, rnd);

        float fres = pow(1.0 - abs(dot(N, V)), 2.2);
        vec3 col = mix(uTint, uWarmGlow, 0.34 + 0.42 * sheen + 0.25 * (1.0 - vUv.y));
        col += vec3(1.0, 0.96, 0.88) * (sheen * 0.48 + frame * 0.55 + drop * 0.45 + fres * 0.3);

        float alpha = clamp(uOpacity * (0.52 + 0.35 * sheen + frame * 0.65 + drop * 0.32 + mist), 0.0, 0.92);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  })
}

export function sheet(w: number, h: number) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  const map = new T.CanvasTexture(canvas)
  map.generateMipmaps = false
  map.minFilter = T.LinearFilter
  map.magFilter = T.LinearFilter
  map.colorSpace = T.SRGBColorSpace
  return { canvas, ctx, map }
}

export function group(parent?: Parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent?.add(g)
  return g
}

export function mesh(
  parent: Parent,
  geo: T.BufferGeometry,
  tint: Paint,
  gloss = 0.25,
  material: T.Material = defaultClay
) {
  const { position: pos, uv } = geo.attributes
  const colors = new Float32Array(pos.count * 4)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    const u = uv ? uv.getX(i) : 0
    const v = uv ? uv.getY(i) : 0
    const c = typeof tint === 'function' ? tint(x, y, z, u, v) : tint
    const [r, g, b] = typeof c === 'string' ? rgb(c) : c
    colors[i * 4] = r
    colors[i * 4 + 1] = g
    colors[i * 4 + 2] = b
    colors[i * 4 + 3] = gloss
  }
  geo.setAttribute('paint', new T.BufferAttribute(colors, 4))
  const m = new T.Mesh(geo, material)
  parent.add(m)
  return m
}

export function bake(root: Parent, material: T.Material = defaultClay) {
  root.updateMatrixWorld(true)
  const bits: T.Mesh[] = []
  root.traverse((o) => {
    if (o instanceof T.Mesh && o.material === material) bits.push(o)
  })
  if (bits.length < 2) return
  const inv = new T.Matrix4().copy(root.matrixWorld).invert()
  const geos: T.BufferGeometry[] = bits.map((m) => {
    const geo = m.geometry.clone()
    if (!geo.index) {
      geo.setIndex(Array.from({ length: geo.attributes.position.count }, (_, i) => i))
    }
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, m.matrixWorld))
    m.geometry.dispose()
    m.removeFromParent()
    return geo
  })
  const merged = mergeGeometries(geos, false)
  if (merged) {
    root.add(new T.Mesh(merged, material))
  }
  geos.forEach((g) => g.dispose())
}

export function ball(
  p: Parent,
  color: Paint,
  x: number,
  y: number,
  z: number,
  rx: number,
  ry = rx,
  rz = rx,
  gloss = 0.24,
  detail = Math.min(28, 10 + Math.ceil(Math.max(rx, ry, rz) * 0.38)),
  material: T.Material = defaultClay
) {
  const geo = new T.SphereGeometry(1, detail, Math.max(8, Math.floor(detail * 0.68)))
  geo.scale(rx, ry, rz)
  const m = mesh(p, geo, color, gloss, material)
  m.position.set(x, y, z)
  return m
}

export function box(
  p: Parent,
  color: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  radius = 0,
  gloss = 0.22,
  material: T.Material = defaultClay
) {
  const geo = radius
    ? new RoundedBoxGeometry(w, h, d, 3, radius)
    : new T.BoxGeometry(w, h, d)
  const m = mesh(p, geo, color, gloss, material)
  m.position.set(x, y, z)
  return m
}

export function cylinder(
  p: Parent,
  color: Paint,
  x: number,
  y: number,
  z: number,
  top: number,
  bottom: number,
  h: number,
  gloss = 0.25,
  seg = 36,
  material: T.Material = defaultClay
) {
  const m = mesh(p, new T.CylinderGeometry(top, bottom, h, seg), color, gloss, material)
  m.position.set(x, y, z)
  return m
}

export function ring(
  p: Parent,
  color: Paint,
  x: number,
  y: number,
  z: number,
  r: number,
  t: number,
  gloss = 0.36,
  horizontal = false,
  material: T.Material = defaultClay
) {
  const m = mesh(p, new T.TorusGeometry(r, t, 8, 32), color, gloss, material)
  m.position.set(x, y, z)
  if (horizontal) m.rotation.x = PI / 2
  return m
}

export function tube(
  p: Parent,
  color: Paint,
  points: P3[],
  r: number,
  gloss = 0.24,
  loop = false,
  seg = 24,
  material: T.Material = defaultClay
) {
  const curve = new T.CatmullRomCurve3(
    points.map((pt) => new T.Vector3(...pt)),
    loop
  )
  return mesh(p, new T.TubeGeometry(curve, seg, r, 8, loop), color, gloss, material)
}

export function grid(cols: number, rows: number, f: (u: number, v: number) => P3) {
  const geo = new T.BufferGeometry()
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []

  for (let j = 0; j <= rows; j++) {
    const v = j / rows
    for (let i = 0; i <= cols; i++) {
      const u = i / cols
      const [x, y, z] = f(u, v)
      pos.push(x, y, z)
      uv.push(u, v)
    }
  }

  const stride = cols + 1
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = j * stride + i
      const b = a + 1
      const c = a + stride
      const d = c + 1
      idx.push(a, c, b, b, c, d)
    }
  }

  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
}

export function strand(
  p: Parent,
  color: Paint,
  path: Knot[],
  gloss = 0.26,
  sides = 14,
  rows = 24,
  material: T.Material = defaultClay
) {
  const spine = new T.CatmullRomCurve3(
    path.map(([x, y, z]) => new T.Vector3(x, y, z)),
    false,
    'catmullrom'
  )
  const widths = new T.CatmullRomCurve3(
    path.map(([, , , w, d]) => new T.Vector3(w, d ?? w, 0)),
    false,
    'catmullrom'
  )
  const slices = Array.from({ length: rows + 1 }, (_, i) => {
    const v = i / rows
    const pt = spine.getPoint(v)
    const tan = spine.getTangent(v)
    const len = Math.hypot(tan.x, tan.y) || 1
    const w = widths.getPoint(v)
    return {
      x: pt.x,
      y: pt.y,
      z: pt.z,
      dx: -tan.y / len,
      dy: tan.x / len,
      w: Math.max(0.04, w.x),
      d: Math.max(0.04, w.y),
    }
  })
  const geo = grid(sides, rows, (u, v) => {
    const s = slices[Math.round(v * rows)]
    const a = TAU * u - PI / 2
    return [s.x + s.w * cos(a) * s.dx, s.y + s.w * cos(a) * s.dy, s.z + s.d * sin(a)]
  })
  return mesh(p, geo, color, gloss, material)
}

export function cushion(
  p: Parent,
  color: Paint,
  points: P2[],
  depth: number,
  x = 0,
  y = 0,
  z = 0,
  gloss = 0.26,
  material: T.Material = defaultClay
) {
  const line = new T.CatmullRomCurve3(
    points.map(([px, py]) => new T.Vector3(px, py, 0)),
    true
  )
  const cx = points.reduce((acc, pt) => acc + pt[0], 0) / points.length
  const cy = points.reduce((acc, pt) => acc + pt[1], 0) / points.length
  const cols = Math.max(20, points.length * 4)
  const geo = grid(cols, 12, (u, v) => {
    const a = PI * (v - 0.5)
    const pt = line.getPoint(u)
    return [mix(cx, pt.x, cos(a)), mix(cy, pt.y, cos(a)), depth * sin(a)]
  })
  const m = mesh(p, geo, color, gloss, material)
  m.position.set(x, y, z)
  return m
}

export function star(
  p: Parent,
  color: Paint,
  x: number,
  y: number,
  z: number,
  r: number,
  count = 5,
  round = 0.52,
  material: T.Material = defaultClay
) {
  const outline: P2[] = []
  for (let i = 0; i < count * 2; i++) {
    const a = (PI * i) / count
    const l = i % 2 ? r * round : r
    outline.push([l * sin(a), l * cos(a)])
  }
  return cushion(p, color, outline, r * 0.32, x, y, z, 0.55, material)
}

export function heart(
  p: Parent,
  color: Paint,
  x: number,
  y: number,
  z: number,
  r: number,
  material: T.Material = glowClay
) {
  const pts: P2[] = []
  const steps = 18
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * TAU
    const hx = 16 * Math.pow(sin(t), 3)
    const hy = 13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)
    pts.push([(hx / 16) * r, (hy / 16) * r])
  }
  return cushion(p, color, pts, r * 0.34, x, y, z, 0.5, material)
}

export function bindBetween(o: Parent, start: T.Vector3, end: T.Vector3, length: number) {
  const dir = end.clone().sub(start)
  const dist = Math.max(0.01, dir.length())
  o.position.copy(start)
  o.scale.set(1, dist / length, 1)
  o.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), dir.normalize())
}

// Shared soft-3D color palette constants
export const MILK = '#fffaf6'
export const PEARL = '#fffcff'
export const SKIN = '#ffe2ce'
export const INDIGO = '#233882'
export const NAVY = '#1a2559'
export const GOLD = '#ffc458'
