import {
  BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute,
  Mesh, MeshBasicMaterial, NearestFilter, PerspectiveCamera, Plane, PlaneGeometry,
  Scene, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three'
import { canvas, cos, max, min, pen, poly, sat, type Pen } from './paint'

export type Rect = [number, number, number, number]
type Surface = HTMLCanvasElement
type Flat = Mesh<BufferGeometry, MeshBasicMaterial>
const D = 720
const full: Rect = [-144, -80, 928, 520]
const paperFaces = [
  [-.52, .32, 0, -.26, .025, 0, .55, 0, 0],
  [-.26, .025, 0, -.32, -.22, -.14, .55, 0, 0],
  [-.32, -.22, -.14, -.16, -.045, .05, .55, 0, 0],
  [-.42, -.36, .12, -.16, -.045, .05, .55, 0, 0],
]
const paperColors = {
  pearl: ['#fffef2', '#9991c0', '#786ba2', '#ffe3c4'],
  blue: ['#efffff', '#507bbb', '#2e598b', '#8fd9ff'],
  coral: ['#fff7d5', '#cc6c89', '#a54b63', '#ffac83'],
}
type Paper = keyof typeof paperColors

function foldGeometry(palette: string[]) {
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(paperFaces.flat(), 3))
  const colors = palette.flatMap(c => Array(3).fill(new Color(c).toArray()).flat())
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  return geometry
}

// Emulating WebGL on a CPU is much slower than projecting these particular
// flats directly. Use the same Three camera and transforms on both paths.
function hardwareContext(view: Surface) {
  const options: WebGLContextAttributes = { alpha: false, antialias: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true }
  const probe = canvas(1, 1).getContext('webgl2', options)
  if (!probe) return null
  const info = probe.getExtension('WEBGL_debug_renderer_info')
  const device = info && probe.getParameter(info.UNMASKED_RENDERER_WEBGL)
  probe.getExtension('WEBGL_lose_context')?.loseContext()
  if (device && /swiftshader|llvmpipe|softpipe|software rasterizer|microsoft basic render/i.test(device)) return null
  return view.getContext('webgl2', options)
}

// Multiplane camera. Coordinates are registered to the same 640 x 360 gate at
// rest. Dolly and lateral camera moves then separate the actual planes in Z.
export class Stage {
  readonly view: Surface
  readonly scene = new Scene()
  readonly camera = new PerspectiveCamera(28, 16 / 9, 1, 9000)
  readonly art = new Map<string, Surface>()
  readonly renderer: WebGLRenderer | null
  private readonly software: Pen | null
  private readonly quad = new PlaneGeometry(1, 1)
  private readonly folds = {
    pearl: foldGeometry(paperColors.pearl), blue: foldGeometry(paperColors.blue),
    coral: foldGeometry(paperColors.coral),
  }
  private readonly planes: Flat[] = []
  private readonly halves = [
    [new Plane(new Vector3(-1, -.26, 0).normalize(), 0)],
    [new Plane(new Vector3(1, .26, 0).normalize(), 0)],
  ]
  split: -1 | 0 | 1 = 0
  private readonly paints: Surface[] = []
  private readonly textures = new Map<Surface, CanvasTexture>()
  private used = 0
  private dynamic = 0
  width = 640
  height = 360
  t = 0
  poster = false

  constructor(view: Surface) {
    this.view = view
    const gl = hardwareContext(view)
    this.renderer = gl ? new WebGLRenderer({ canvas: view, context: gl, antialias: false }) : null
    if (this.renderer) this.renderer.localClippingEnabled = true
    this.software = gl ? null : pen(view)
    this.scene.background = new Color('#181635')
  }

  asset(id: string, w: number, h: number, draw: (g: Pen) => void) {
    let surface = this.art.get(id)
    if (!surface) {
      surface = canvas(w, h)
      draw(pen(surface))
      this.art.set(id, surface)
    }
    return surface
  }

  resize(w: number, h: number, quality = 2) {
    this.width = w
    this.height = h
    const sw = Math.round(w * quality), sh = Math.round(h * quality)
    if (this.view.width !== sw || this.view.height !== sh) {
      if (this.renderer) this.renderer.setSize(sw, sh, false)
      else {
        this.view.width = sw
        this.view.height = sh
      }
    }
    this.camera.aspect = w / h
    this.camera.fov = 360 * Math.atan(h / (2 * D)) / Math.PI
  }

  begin(t: number, poster = false) {
    this.used = 0
    this.dynamic = 0
    this.t = t
    this.split = 0
    this.poster = poster
    this.look()
  }

  look(x = 320, y = 180, zoom = 1, roll = 0) {
    const dz = min(225, 0.41 * D * (1 - 1 / zoom))
    this.camera.position.set(x - 320, 180 - y, D - dz)
    this.camera.zoom = zoom * (D - dz) / D
    this.camera.rotation.z = roll
    this.camera.updateProjectionMatrix()
  }

  private mesh(geometry: BufferGeometry, x: number, y: number, z: number, w: number, h: number, opacity: number, turn: number, rx: number, ry: number) {
    let object = this.planes[this.used]
    if (!object) {
      const material = new MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, side: DoubleSide })
      material.forceSinglePass = true
      object = new Mesh(geometry, material)
      this.scene.add(object)
      this.planes.push(object)
    }
    object.visible = true
    object.renderOrder = ++this.used
    object.material.opacity = sat(opacity)
    const clip = this.split ? this.halves[this.split < 0 ? 0 : 1] : null
    if (object.material.clippingPlanes !== clip) {
      object.material.clippingPlanes = clip
      object.material.needsUpdate = true
    }
    object.userData.split = this.split
    if (object.geometry !== geometry) object.geometry = geometry
    const f = (D - z) / D
    object.position.set((x - 320) * f, (180 - y) * f, z)
    object.scale.set(w * f, h * f, w * f)
    object.rotation.set(rx, ry, -turn, 'ZYX')
    const colored = geometry !== this.quad
    if (object.material.vertexColors !== colored) {
      object.material.vertexColors = colored
      object.material.needsUpdate = true
    }
    return object
  }

  put(image: Surface, x: number, y: number, z = 0, opacity = 1, width = image.width, height = image.height, turn = 0, rx = 0, ry = 0) {
    if (opacity < 0.002 || !width || !height) return
    let tex = this.textures.get(image)
    if (!tex) {
      tex = new CanvasTexture(image)
      tex.colorSpace = SRGBColorSpace
      tex.generateMipmaps = false
      tex.magFilter = tex.minFilter = NearestFilter
      this.textures.set(image, tex)
    }
    const obj = this.mesh(this.quad, x + width / 2, y + height / 2, z, width, height, opacity, turn, rx, ry)
    obj.material.map = tex
  }

  layer(z: number, draw: (g: Pen) => void, opacity = 1, rect: Rect = full) {
    if (opacity < 0.002) return
    const [x, y, w, h] = rect
    let c = this.paints[this.dynamic]
    if (!c || c.width !== w || c.height !== h) {
      if (c) {
        this.textures.get(c)?.dispose()
        this.textures.delete(c)
      }
      c = this.paints[this.dynamic] = canvas(w, h)
    }
    this.dynamic++
    const g = pen(c)
    g.clearRect(0, 0, w, h)
    g.save()
    g.translate(-x, -y)
    draw(g)
    g.restore()
    this.put(c, x, y, z, opacity)
    this.textures.get(c)!.needsUpdate = true
  }

  plane(x: number, y: number, size: number, turn: number, tint: Paper = 'pearl', bank = 0.32, z = 0, opacity = 1) {
    if (size < .1 || opacity <= 0) return
    const obj = this.mesh(this.folds[tint], x, y, z, size, size, opacity, turn, bank, .14 * cos(turn))
    obj.material.map = null
    obj.userData.ink = paperColors[tint]
  }

  end() {
    for (let i = this.used; i < this.planes.length; i++) this.planes[i].visible = false
    if (this.renderer) this.renderer.render(this.scene, this.camera)
    else this.project(this.software!)
  }

  // The identical Three scene can still play in browsers without WebGL2.
  // Project the painted flats and paper triangles with the camera matrices.
  private project(g: Pen) {
    this.scene.updateMatrixWorld()
    this.camera.updateMatrixWorld()
    const w = g.canvas.width / 2, h = g.canvas.height / 2
    const point = new Vector3()
    g.setTransform(1, 0, 0, 1, 0, 0)
    g.fillStyle = '#181635'
    g.fillRect(0, 0, w * 2, h * 2)
    g.imageSmoothingEnabled = false
    for (let i = 0; i < this.used; i++) {
      const mesh = this.planes[i]
      const project = (x: number, y: number, z = 0) => {
        point.set(x, y, z).applyMatrix4(mesh.matrixWorld).project(this.camera)
        return [(point.x + 1) * w, (1 - point.y) * h]
      }
      g.globalAlpha = mesh.material.opacity
      if (mesh.userData.split) {
        g.save()
        g.setTransform(1, 0, 0, 1, 0, 0)
        const edge = mesh.userData.split < 0 ? 0 : w * 2
        g.beginPath()
        g.moveTo(edge, 0)
        g.lineTo(w - .26 * h, 0)
        g.lineTo(w + .26 * h, 2 * h)
        g.lineTo(edge, 2 * h)
        g.clip()
      }
      const image = mesh.material.map?.image as Surface | undefined
      if (image) {
        const [x, y] = project(-.5, .5)
        const [u, v] = project(.5, .5)
        const [l, m] = project(-.5, -.5)
        g.setTransform((u - x) / image.width, (v - y) / image.width, (l - x) / image.height, (m - y) / image.height, x, y)
        g.drawImage(image, 0, 0)
      } else {
        g.setTransform(1, 0, 0, 1, 0, 0)
        paperFaces.forEach((p, j) => poly(g, [0, 3, 6].flatMap(k => project(p[k], p[k+1], p[k+2])), mesh.userData.ink[j]))
      }
      if (mesh.userData.split) g.restore()
    }
    g.globalAlpha = 1
  }

  dispose() {
    this.planes.forEach(mesh => mesh.material.dispose())
    this.quad.dispose()
    Object.values(this.folds).forEach(item => item.dispose())
    this.textures.forEach(tex => tex.dispose())
    this.textures.clear()
    this.art.clear()
    this.renderer?.dispose()
  }
}

export function gate(width: number, height: number, poster: boolean) {
  const aspect = Math.max(.25, width / max(1, height))
  if (poster) {
    const h = min(820, max(360, 280 / aspect))
    return [Math.round(min(928, h * aspect)), Math.round(h)]
  }
  return [Math.round(max(450, min(778, 360 * aspect))), 360]
}