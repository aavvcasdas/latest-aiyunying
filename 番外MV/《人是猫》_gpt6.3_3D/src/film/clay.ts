import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export type P3 = [number, number, number]
export type P2 = [number, number]
export type Knot = [number, number, number, number, number?]
export type Paint = string | ((x: number, y: number, z: number, u: number, v: number) => string | P3)
export type Parent = T.Object3D
export const PI = Math.PI
export const TAU = PI * 2
export const sin = Math.sin
export const cos = Math.cos
export const rad = (angle: number) => angle * PI / 180
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export function smooth(x: number, lo = 0, hi = 1) {
  const t = clamp((x - lo) / (hi - lo))
  return t * t * (3 - 2 * t)
}
export const frac = (t: number) => t - Math.floor(t)
export const jump = (t: number) => Math.sin(PI * clamp(t))
export function pop(t: number) {
  return t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3) * Math.cos(6 * t)
}
export const seed = (i: number) => frac(sin(i * 73.31 + .13) * 11631.24)

const palette = new Map<string, P3>()
export function rgb(hex: string): P3 {
  const old = palette.get(hex)
  if (old) return old
  const n = Number.parseInt(hex.replace('#', ''), 16)
  const c: P3 = [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
  palette.set(hex, c)
  return c
}
export function blend(a: P3 | string, b: P3 | string, ratio: number): P3 {
  const [r, g, v] = typeof a === 'string' ? rgb(a) : a
  const [r2, g2, v2] = typeof b === 'string' ? rgb(b) : b
  return [mix(r, r2, ratio), mix(g, g2, ratio), mix(v, v2, ratio)]
}
export const fade = (low: string, high: string, y0: number, y1: number): Paint =>
  (_, y) => blend(low, high, smooth(y, y0, y1))

// Work in the illustrator's sRGB palette. Broad wrap lighting keeps the dark blues
// legible, with a second cool bounce light on the edges of the vinyl figures.
function porcelain(map?: T.Texture, flat = false) {
  return new T.ShaderMaterial({
    defines: { ...(map && { DECAL: 1 }), ...(flat && { FLAT_INK: 1 }) },
    uniforms: { decal: { value: map } },
    side: T.DoubleSide,
    vertexShader: `
      attribute vec4 paint;
      varying vec4 pigment;
      varying vec3 nView;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        pigment = paint;
        nView = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D decal;
      varying vec4 pigment;
      varying vec3 nView;
      varying vec2 vUv;
      void main(){
        vec3 albedo = pigment.rgb;
        #ifdef DECAL
          vec4 stamp = texture2D(decal, vUv);
          if(stamp.a < 0.45) discard;
          albedo *= stamp.rgb;
        #endif
        #ifdef FLAT_INK
          gl_FragColor = vec4(albedo, 1.0);
        #else
          vec3 n = normalize(nView);
          if(n.z < 0.0) n = -n;
          vec3 key = normalize(vec3(-0.54, 0.83, 0.59));
          float light = smoothstep(-0.66, 0.95, dot(n, key));
          float rim = pow(max(0., 1.-n.z), 2.5);
          float gloss = pigment.w;
          float ndh = max(0., dot(n, normalize(key + vec3(0., 0., 1.))));
          float spec = pow(ndh, 22.) * 0.14 + pow(ndh, 92.) * 0.24;
          vec3 c = albedo * mix(vec3(0.63,0.61,0.77), vec3(1.06,1.056,1.04), light);
          c += vec3(.022,.023,.054) * (1.0-light);
          c += vec3(.9,.95,1.) * spec * gloss;
          c += vec3(.35,.6,1.) * rim * (0.14 + 0.21 * light) * (0.3 + gloss);
          c += vec3(1.,.83,.61) * smoothstep(0.86, 1.0, dot(n, normalize(vec3(0.86,0.62,.14)))) * 0.23;
          c -= 0.72 * max(c - 0.91, 0.0);
          gl_FragColor = vec4(c, 1.0);
        #endif
      }`,
  })
}

const vinyl = porcelain()
const matte = porcelain(undefined, true)
export const ink = (map: T.Texture, flat = true) => porcelain(map, flat)
export function sheet(w: number, h: number) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  const map = new T.CanvasTexture(canvas)
  map.generateMipmaps = false
  map.minFilter = T.LinearFilter
  return { canvas, ctx, map }
}

export function group(parent?: Parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent?.add(g)
  return g
}

export function mesh(parent: Parent, geo: T.BufferGeometry, tint: Paint, gloss = .23, material?: T.Material) {
  const { position: pos, uv } = geo.attributes
  const colors = new Float32Array(pos.count * 4)
  for (let i = 0; i < pos.count; ++i) {
    const p = typeof tint === 'function' ? tint(pos.getX(i), pos.getY(i), pos.getZ(i), uv.getX(i), uv.getY(i)) : tint
    colors.set(typeof p === 'string' ? rgb(p) : p, i * 4)
    colors[i * 4 + 3] = gloss
  }
  geo.setAttribute('paint', new T.BufferAttribute(colors, 4))
  const part = new T.Mesh(geo, material ?? (gloss < 0 ? matte : vinyl))
  parent.add(part)
  return part
}

// Fuse the immobile pieces of each joint, not the joints themselves. This makes
// the many individual stitches, ruffles and locks cost very few draw calls.
export function bake(root: Parent) {
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert()
  for (const material of [vinyl, matte]) {
    const bits: T.Mesh<T.BufferGeometry>[] = []
    root.traverse(o => {
      if (o instanceof T.Mesh && o.material === material) bits.push(o)
    })
    if (bits.length < 2) continue
    const geos = bits.map(m => {
      const geo = m.geometry
      if (!geo.index) geo.setIndex(Array.from({ length: geo.attributes.position.count }, (_, i) => i))
      geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, m.matrixWorld))
      m.removeFromParent()
      return geo
    })
    const merged = mergeGeometries(geos)
    root.add(new T.Mesh(merged, material))
    geos.forEach(g => g.dispose())
  }
}

export function ball(p: Parent, color: Paint, x: number, y: number, z: number, rx: number, ry = rx, rz = rx, gloss = .23, detail = Math.min(28, 9 + Math.ceil(Math.max(rx, ry, rz) * .41))) {
  const geo = new T.SphereGeometry(1, detail, Math.max(6, Math.floor(detail * .64)))
  geo.scale(rx, ry, rz)
  const m = mesh(p, geo, color, gloss)
  m.position.set(x, y, z)
  return m
}

export function box(p: Parent, color: Paint, x: number, y: number, z: number, w: number, h: number, d: number, radius = 0, gloss = .2) {
  const geo = radius ? new RoundedBoxGeometry(w, h, d, 2, radius) : new T.BoxGeometry(w, h, d)
  const m = mesh(p, geo, color, gloss)
  m.position.set(x, y, z)
  return m
}

export function cylinder(p: Parent, color: Paint, x: number, y: number, z: number, top: number, bottom: number, h: number, gloss = .25, seg = 48) {
  const m = mesh(p, new T.CylinderGeometry(top, bottom, h, seg), color, gloss)
  m.position.set(x, y, z)
  return m
}

export function ring(p: Parent, color: Paint, x: number, y: number, z: number, r: number, t: number, gloss = .4, horizontal = false) {
  const m = mesh(p, new T.TorusGeometry(r, t, 7, 32), color, gloss)
  m.position.set(x, y, z)
  if (horizontal) m.rotation.x = PI / 2
  return m
}

export function tube(p: Parent, color: Paint, points: P3[], r: number, gloss = .23, loop = false, seg = 24) {
  const curve = new T.CatmullRomCurve3(points.map(pt => new T.Vector3(...pt)), loop)
  return mesh(p, new T.TubeGeometry(curve, seg, r, 8, loop), color, gloss)
}

export function grid(cols: number, rows: number, f: (u: number, v: number) => P3) {
  const geo = new T.BufferGeometry()
  const pos: number[] = [], uv: number[] = [], idx: number[] = []
  for (let j = 0; j <= rows; ++j) {
    for (let i = 0; i <= cols; ++i) {
      const u = i / cols, v = j / rows
      pos.push(...f(u, v))
      uv.push(u, v)
      if (i === 0 || j === 0) continue
      const k = j * (cols + 1) + i
      idx.push(k - cols - 2, k - cols - 1, k, k, k - 1, k - cols - 2)
    }
  }
  geo.setIndex(idx)
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.computeVertexNormals()
  return geo
}

export function strand(p: Parent, color: Paint, path: Knot[], gloss = .26, sides = 12, rows = 22) {
  const spine = new T.CatmullRomCurve3(path.map(([x, y, z]) => new T.Vector3(x, y, z)), false, 'catmullrom')
  const widths = new T.CatmullRomCurve3(path.map(([, , , w, d]) => new T.Vector3(w, d ?? w)), false, 'catmullrom')
  const slices = Array.from({ length: rows + 1 }, (_, i) => {
    const v = i / rows
    const { x, y, z } = spine.getPoint(v)
    const t = spine.getTangent(v)
    const len = Math.hypot(t.x, t.y) || 1
    const w = widths.getPoint(v)
    return { x, y, z, dx: -t.y / len, dy: t.x / len, w: Math.max(.03, w.x), d: Math.max(.03, w.y) }
  })
  const geo = grid(sides, rows, (u, v) => {
    const { x, y, z, dx, dy, w, d } = slices[Math.round(v * rows)]
    const a = TAU * u - PI / 2
    return [x + w * cos(a) * dx, y + w * cos(a) * dy, z + d * sin(a)]
  })
  return mesh(p, geo, color, gloss)
}

// Inflate a drawn contour rather than extruding it with straight sides.
export function cushion(p: Parent, color: Paint, points: P2[], depth: number, x = 0, y = 0, z = 0, gloss = .26) {
  const line = new T.CatmullRomCurve3(points.map(([px, py]) => new T.Vector3(px, py)), true)
  const cx = points.reduce((a, b) => a + b[0], 0) / points.length
  const cy = points.reduce((a, b) => a + b[1], 0) / points.length
  const geo = grid(Math.max(20, points.length * (depth < 2 ? 2 : 4)), depth < 2 ? 5 : 12, (u, v) => {
    const a = PI * (v - .5)
    const pt = line.getPoint(u)
    return [mix(cx, pt.x, cos(a)), mix(cy, pt.y, cos(a)), depth * sin(a)]
  })
  const m = mesh(p, geo, color, gloss)
  m.position.set(x, y, z)
  return m
}

export function star(p: Parent, color: Paint, x: number, y: number, z: number, r: number, count = 5, round = .55) {
  const outline: P2[] = []
  for (let i = 0; i < count * 2; i++) {
    const a = PI * i / count, l = i % 2 ? r * round : r
    outline.push([l * sin(a), l * cos(a)])
  }
  return cushion(p, color, outline, r * .3, x, y, z, .6)
}

export function bindBetween(o: Parent, start: T.Vector3, end: T.Vector3, length: number) {
  const dir = end.clone().sub(start)
  o.position.copy(start)
  o.scale.y = dir.length() / length
  o.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), dir.normalize())
}

export const milk = '#fffafa'
export const indigo = '#22357b'
export const navy = '#1b2559'
export const gold = '#ffbe45'
export const skin = '#ffdfc9'
export const pearl = '#fffaff'