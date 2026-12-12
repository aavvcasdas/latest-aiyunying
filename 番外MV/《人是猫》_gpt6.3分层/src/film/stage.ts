import {
  CanvasTexture, Group, LinearFilter, Matrix4, Mesh, MeshBasicMaterial,
  OrthographicCamera, PlaneGeometry, Scene, SRGBColorSpace, WebGLRenderer,
} from 'three'

type Ink = (c: CanvasRenderingContext2D) => void
type Images = { whale: HTMLImageElement; edge: HTMLImageElement }
type Pose = {
  x?: number; y?: number; pivotX?: number; pivotY?: number
  scale?: number; flip?: number; angle?: number; alpha?: number
  shadow?: number; density?: number; cache?: string
}

export async function loadArt(): Promise<Images> {
  async function load(name: string) {
    const image = new Image()
    image.src = `/${name}.png`
    await image.decode()
    return image
  }
  const [whale, edge] = await Promise.all([
    load('whale'), load('edge'),
    document.fonts.load('24px Pop', 'HITO'),
    document.fonts.load('24px Song', '本鲸'),
    document.fonts.load('24px Block', '人は猫'),
  ])
  return { whale, edge }
}

// Keep the art and its registration point separate: the same drawing can be
// bounced, spun and photographed at different scales without repainting it.
class Cel {
  readonly root = new Group()
  readonly ctx = document.createElement('canvas').getContext('2d')!
  readonly map = new CanvasTexture(this.ctx.canvas)
  readonly paper: Mesh<PlaneGeometry, MeshBasicMaterial>
  readonly shadow: Mesh<PlaneGeometry, MeshBasicMaterial>
  idleFrames = 0
  private key?: string

  constructor(geometry: PlaneGeometry) {
    this.map.colorSpace = SRGBColorSpace
    this.map.generateMipmaps = false
    this.map.minFilter = LinearFilter
    const make = (color: number) => new Mesh(geometry, new MeshBasicMaterial({
      map: this.map, transparent: true, color, depthTest: false, depthWrite: false,
      toneMapped: false,
    }))
    this.paper = make(0xffffff)
    this.shadow = make(0x263363)
    this.root.add(this.shadow, this.paper)
  }

  expose(w: number, h: number, p: Pose, draw: Ink, order: number) {
    const { x = 0, y = 0, pivotX = 0, pivotY = 0, scale = 1, flip = 1, angle = 0,
      alpha = 1, density = 1, shadow = 0 } = p
    this.root.visible = true
    this.idleFrames = 0
    this.root.position.set(x, -y, 0)
    this.root.rotation.z = -angle
    this.root.scale.set(scale * flip, scale, 1)
    this.paper.position.set(w / 2 - pivotX, pivotY - h / 2, 0)
    this.paper.scale.set(w, h, 1)
    this.paper.material.opacity = alpha
    this.paper.renderOrder = order * 2 + 1
    this.shadow.visible = shadow !== 0
    if (shadow) {
      this.shadow.position.copy(this.paper.position)
      this.shadow.position.x -= shadow
      this.shadow.position.y -= Math.abs(shadow) * 0.85
      this.shadow.scale.copy(this.paper.scale)
      this.shadow.material.opacity = alpha * 0.94
      this.shadow.renderOrder = order * 2
    }

    const { canvas } = this.ctx
    const width = Math.max(1, Math.round(w * density))
    const height = Math.max(1, Math.round(h * density))
    if (canvas.width !== width || canvas.height !== height) {
      this.map.dispose()
      canvas.width = width
      canvas.height = height
      this.key = undefined
    }
    if (p.cache !== undefined && this.key === p.cache) return
    this.key = p.cache
    this.ctx.save()
    this.ctx.clearRect(0, 0, width, height)
    this.ctx.scale(width / w, height / h)
    this.ctx.lineJoin = 'round'
    this.ctx.lineCap = 'round'
    draw(this.ctx)
    this.ctx.restore()
    this.map.needsUpdate = true
  }

  dispose() {
    this.map.dispose()
    this.paper.material.dispose()
    this.shadow.material.dispose()
    this.ctx.canvas.width = 0
  }
}

export const W = 1600
export const H = 900

function hardwareGL() {
  // A software GL driver would upload every cel only to read it back on the CPU.
  const probe = document.createElement('canvas').getContext('webgl2')
  if (!probe) return false
  const ext = probe.getExtension('WEBGL_debug_renderer_info')
  const software = ext && /swiftshader|llvmpipe|software rasterizer/i.test(probe.getParameter(ext.UNMASKED_RENDERER_WEBGL))
  probe.getExtension('WEBGL_lose_context')?.loseContext()
  return !software
}

export class Stage {
  readonly scene = new Scene()
  readonly camera = new OrthographicCamera(0, W, 0, -H, 0.1, 100)
  private geometry = new PlaneGeometry()
  private cards = new Map<string, Cel>()
  private order: Cel[] = []
  private renderer?: WebGLRenderer
  private flat?: CanvasRenderingContext2D
  width = W
  height = H
  density = 1

  constructor(readonly canvas: HTMLCanvasElement, readonly art: Images) {
    this.camera.position.z = 10
    const gl = hardwareGL() && canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' })
    if (gl) {
      this.renderer = new WebGLRenderer({ context: gl, canvas, alpha: false })
      this.renderer.setClearColor(0x121a36)
    } else {
      this.flat = canvas.getContext('2d', { alpha: false })!
    }
  }

  begin(w = W, h = H) {
    this.width = w
    this.height = h
    const ratio = Math.min(window.devicePixelRatio || 1, 2.5, 2240 / this.canvas.clientWidth, 1920 / this.canvas.clientHeight)
    const pw = Math.max(1, Math.round(this.canvas.clientWidth * ratio))
    const ph = Math.max(1, Math.round(this.canvas.clientHeight * ratio))
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      if (this.renderer) this.renderer.setSize(pw, ph, false)
      else { this.canvas.width = pw; this.canvas.height = ph }
    }
    this.density = Math.max(0.75, pw / w)
    this.camera.left = -w / 2
    this.camera.right = w / 2
    this.camera.top = h / 2
    this.camera.bottom = -h / 2
    this.lookAt(w / 2, h / 2)
    for (const cel of this.order) cel.root.visible = false
    this.order.length = 0
  }

  lookAt(x: number, y: number, zoom = 1, tilt = 0) {
    this.camera.position.set(x, -y, 10)
    this.camera.rotation.z = tilt
    this.camera.zoom = zoom
    this.camera.updateProjectionMatrix()
  }

  cel(id: string, w: number, h: number, pose: Pose, draw: Ink) {
    let cel = this.cards.get(id)
    if (!cel) {
      cel = new Cel(this.geometry)
      cel.root.name = id
      this.scene.add(cel.root)
      this.cards.set(id, cel)
    }
    cel.expose(w, h, pose, draw, this.order.length)
    this.order.push(cel)
  }

  page(id: string, draw: Ink, cache?: string) {
    this.cel(id, this.width, this.height, { density: this.density, cache }, draw)
  }

  finish() {
    if (this.renderer) this.renderer.render(this.scene, this.camera)
    else if (this.flat) this.projectToCanvas(this.flat)
    // Retire full-resolution texture sheets after their scene, not on every cut.
    for (const [id, card] of this.cards) {
      if (card.root.visible || ++card.idleFrames < 90) continue
      this.scene.remove(card.root)
      card.dispose()
      this.cards.delete(id)
    }
  }

  // WebGL can be unavailable in embedded mobile browsers. Project the same
  // Three scene through the same camera, preserving shot and cue positions.
  private projectToCanvas(c: CanvasRenderingContext2D) {
    this.camera.updateMatrixWorld()
    this.scene.updateMatrixWorld()
    const hw = this.canvas.width / 2, hh = this.canvas.height / 2
    const vp = new Matrix4().multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse)
    const m = new Matrix4()
    for (const cel of this.order) {
      const e = m.multiplyMatrices(vp, cel.paper.matrixWorld).elements
      c.setTransform(hw * e[0], -hh * e[1], -hw * e[4], hh * e[5], hw * (e[12] + 1), hh * (1 - e[13]))
      c.globalAlpha = cel.paper.material.opacity
      if (cel.shadow.visible) {
        const px = e[12], py = e[13]
        const shadow = m.multiplyMatrices(vp, cel.shadow.matrixWorld).elements
        c.shadowOffsetX = hw * (shadow[12] - px)
        c.shadowOffsetY = hh * (py - shadow[13])
        c.shadowColor = '#172653ef'
      }
      c.drawImage(cel.ctx.canvas, -0.5, -0.5, 1, 1)
      if (cel.shadow.visible) c.shadowColor = 'transparent'
    }
  }

  dispose() {
    for (const card of this.cards.values()) card.dispose()
    this.scene.clear()
    this.geometry.dispose()
    this.renderer?.dispose()
  }
}