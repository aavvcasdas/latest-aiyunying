import * as THREE from 'three'
import { Light } from './light'
import { Sky } from './sky'
import { clamp, type Point } from './math'
import { colors, heartShape, starShape, sugar, tile, type Candy } from './forms'
import { energy } from './score'

export type Cast = { whale: THREE.Texture; claude: THREE.Texture; motion: THREE.Texture }
type Target = { id: string; radius: number; pos: Point }
export type Tap = Point & { id: string; start: number; deep: boolean; dark: boolean }
type Jewel = 'puzzle' | 'star' | 'spark' | 'heart' | 'left' | 'right'
const shapes: Record<Jewel, () => THREE.BufferGeometry> = {
  puzzle: () => tile(),
  star: () => starShape(),
  spark: () => starShape(4, 0.34),
  heart: heartShape,
  left: () => tile([0, 1, 0, 0]),
  right: () => tile([0, 0, 0, -1]),
}

export class Stage {
  readonly sky = new Sky()
  readonly fx: Light
  readonly scene = new THREE.Scene()
  readonly stills: THREE.Texture[] = []
  readonly cam = new THREE.PerspectiveCamera(40, 1, 0.04, 200)
  readonly cast: Cast
  private readonly baseLight = new THREE.HemisphereLight(0xfff9f3, 0xa9bfff, 1.92)
  private readonly keyLight = new THREE.DirectionalLight(0xfffaf0, 2.17)
  private readonly pool = new Map<string, THREE.Object3D[]>()
  private readonly counts = new Map<string, number>()
  private readonly drawn: THREE.Object3D[] = []
  private readonly targets: Target[] = []
  readonly taps: Tap[] = []
  drag?: Point & { id: string; pointerId: number }
  readonly pointer: Point = { x: 0, y: 0 }
  t = 0
  now = 0
  kick = 0
  span = 10
  distance = 10
  poster = true
  get aspect() {
    return this.cam.aspect
  }
  get portrait() {
    return this.aspect < 0.94
  }

  constructor(fx: HTMLCanvasElement, cast: Cast) {
    this.cast = cast
    this.fx = new Light(fx)
    this.keyLight.position.set(-3.5, 8, 4.5)
    const edge = new THREE.DirectionalLight(0xbcefff, 1.53)
    edge.position.set(4, 1, -4)
    this.scene.add(this.sky.mesh, this.baseLight, this.keyLight, edge)
  }
  resize(w: number, h: number, dpr: number) {
    this.cam.aspect = w / h
    this.cam.updateProjectionMatrix()
    this.fx.resize(w, h, dpr)
  }
  start(time: number, now: number, poster: boolean) {
    this.t = time
    this.now = now
    this.poster = poster
    this.kick = poster ? 0 : energy(time)
    this.fx.clear()
    this.sky.update(time, this.aspect, poster)
    this.baseLight.intensity = 1.95 - this.sky.darkness * 0.64
    this.keyLight.intensity = 2.29 - this.sky.darkness * 0.77
    this.keyLight.color.set(this.sky.twilight > 0.45 ? 0xffddbc : 0xfffcf6)
    this.targets.length = 0
    this.counts.clear()
    for (const obj of this.drawn) obj.visible = false
    this.drawn.length = 0
    while (this.taps.length && now - this.taps[0].start > 2.4) this.taps.shift()
  }
  // The director specifies frame height rather than camera distance. The
  // minimum width keeps paired actors in frame on portrait displays.
  view(x: number, y: number, height: number, yaw = 0, pitch = 0, roll = 0, minWidth = 0, z = 0) {
    const cam = this.cam
    this.span = Math.max(height, minWidth / this.aspect)
    const d = (this.distance = (this.span * 0.5) / Math.tan((cam.fov * Math.PI) / 360))
    const tilt = yaw + this.pointer.x * (this.poster ? 0 : 0.038)
    cam.position.set(
      x + Math.sin(tilt) * Math.cos(pitch) * d,
      y + Math.sin(pitch) * d,
      z + Math.cos(tilt) * Math.cos(pitch) * d
    )
    cam.lookAt(x, y, z)
    cam.rotateZ(roll)
    cam.updateMatrixWorld(true)
    this.sky.shift = yaw * 0.11 + this.pointer.x * 0.008 + x * 0.009
    this.sky.roll = -roll * this.aspect
  }
  /** Point at normalized screen coordinates, z units in front of the focal plane. */
  at(x: number, y: number, z = 0) {
    const h = this.span * (1 - z / this.distance)
    return new THREE.Vector3((x - 0.5) * h * this.aspect, (0.5 - y) * h, z - this.distance).applyMatrix4(
      this.cam.matrixWorld
    )
  }
  pin(x: number, y: number, z = 0): Point {
    const screen = new THREE.Vector3(x, y, z).project(this.cam)
    return { x: screen.x * 0.5 + 0.5, y: 0.5 - screen.y * 0.5 }
  }
  // Frame-local display list. Seeking rebuilds the same pose without creating
  // WebGL resources per frame or replaying previous movements.
  put<T extends THREE.Object3D>(
    key: string,
    build: () => T,
    x = 0,
    y = 0,
    z = 0,
    scale = 1,
    rx = 0,
    ry = 0,
    rz = 0
  ): T {
    let objects = this.pool.get(key)
    if (!objects) {
      objects = []
      this.pool.set(key, objects)
    }
    const n = this.counts.get(key) ?? 0
    this.counts.set(key, n + 1)
    if (n === objects.length) {
      const item = build()
      this.scene.add(item)
      objects.push(item)
    }
    const o = objects[n] as T
    o.visible = scale > 0.0001
    o.position.set(x, y, z)
    o.rotation.set(rx, ry, rz)
    o.scale.setScalar(scale)
    this.drawn.push(o)
    return o
  }
  gem(kind: Jewel, color: Candy, x: number, y: number, z: number, scale: number, rx = 0, ry = 0, rz = 0) {
    return this.put(`${kind}-${color}`, () => sugar(shapes[kind](), colors[color]), x, y, z, scale, rx, ry, rz)
  }
  target(id: string, pos: Point, radius: number) {
    this.targets.push({ id, pos, radius })
  }
  center(id: string) {
    return this.targets.find(o => o.id === id)?.pos
  }
  hit(p: Point) {
    let best = '',
      closest = 1
    for (const { id, pos, radius } of this.targets) {
      const d = Math.hypot((pos.x - p.x) * this.aspect, pos.y - p.y) / radius
      if (d < closest) {
        best = id
        closest = d
      }
    }
    return best
  }
  tap(p: Point, hit = this.hit(p)) {
    if (this.taps.length >= 9) this.taps.shift()
    const id = hit || (p.y > this.sky.horizon ? 'water' : 'sky')
    this.taps.push({
      ...p,
      id,
      start: performance.now() / 1000,
      dark: this.sky.darkness > 0.34,
      deep: this.sky.depth > 0.1,
    })
    return id
  }
  last(id: string) {
    for (let i = this.taps.length - 1; i >= 0; i--) {
      if (this.taps[i].id === id) return this.taps[i]
    }
  }
  age(id: string) {
    const tap = this.last(id)
    return tap ? Math.max(0, this.now - tap.start) : Infinity
  }
  dispose() {
    const materials = new Set<THREE.Material>()
    this.scene.traverse(o => {
      if (!(o instanceof THREE.Mesh || o instanceof THREE.Line || o instanceof THREE.Points)) return
      o.geometry.dispose()
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) materials.add(m)
    })
    for (const m of materials) {
      if ('map' in m && m.map instanceof THREE.Texture) m.map.dispose()
      m.dispose()
    }
    Object.values(this.cast).forEach(t => t.dispose())
    this.stills.forEach(t => t.dispose())
    this.sky.dispose()
  }
}

export function touchLight(s: Stage) {
  for (const tap of s.taps) {
    const a = s.now - tap.start
    const p = { x: tap.x, y: tap.y }
    const color = tap.id === 'claude' || tap.id.startsWith('piece') ? '#ffca72' : '#a5edff'
    if (tap.deep) {
      for (let i = 0; i < 8; i++) {
        const t = a * (0.23 + i * 0.036)
        s.fx.bubble(
          { x: p.x + Math.sin(i * 5.14 + t * 8) * 0.051, y: p.y - t * 0.58 },
          0.01 + 0.013 * (i % 3),
          clamp(1 - t * 1.5)
        )
      }
    }
    if (tap.id === 'water' && !tap.deep) s.fx.ripple(p, 0.23, a / 1.24)
    const big = tap.dark && tap.id === 'sky' && !tap.deep
    s.fx.burst(
      p,
      a / (big ? 1.9 : 1.08),
      big ? 0.225 : 0.112,
      big ? '#ffbf92' : color,
      Math.floor(tap.start * 19),
      big,
      tap.id === 'claude'
    )
    if (!s.poster && (tap.id === 'whale' || tap.id === 'claude')) {
      const other = s.center(tap.id === 'whale' ? 'claude' : 'whale')
      if (other && a < 1.72) {
        if (a < 0.62) s.fx.comet(p, other, a / 0.62, color, 0.23)
        else s.fx.burst(other, (a - 0.62) / 1.1, 0.09, color, 54, false, true)
      }
    }
  }
}
