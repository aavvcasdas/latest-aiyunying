import * as T from 'three'
import { MeshoptSimplifier } from 'meshoptimizer/meshopt_simplifier.module.js'
import { rad, type Parent } from './clay'
import { makeWhale } from './whale'
import { makeBenyu } from './benyu'
import { makeFinish } from './finish'
import { propRoom } from './props'
import { makeRaster } from './raster'

export function place(obj: Parent, x: number, y: number, size = 1, tilt = 0, turn = 0, pitch = 0, depth = 0) {
  obj.visible = size > .001
  obj.position.set(x - 800, 450 - y, depth)
  obj.scale.setScalar(Math.max(.0001, size))
  obj.rotation.set(rad(pitch), rad(turn), rad(tilt), 'ZXY')
}

export function makeStage(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' })
  const renderer = gl && new T.WebGLRenderer({ canvas, context: gl, alpha: true })
  const finish = renderer && makeFinish(renderer)
  const info = gl?.getExtension('WEBGL_debug_renderer_info')
  const software = !gl || (!!info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)))
  const raster = makeRaster()
  const buffer = document.createElement('canvas')
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-800, 800, 450, -450, 1, 5600)
  camera.position.z = 2800
  const girl = makeWhale(scene)
  const fish = makeBenyu(scene)
  const props = propRoom(scene)
  function resize(w: number, h: number, worldW: number, worldH: number) {
    if (canvas.width !== w || canvas.height !== h) {
      if (renderer) renderer.setSize(w, h, false)
      else { canvas.width = w; canvas.height = h }
    }
    camera.top = worldH / 2
    camera.bottom = -worldH / 2
    camera.left = -worldW / 2
    camera.right = worldW / 2
    camera.updateProjectionMatrix()
  }
  const levels: { obj: T.Mesh; high: T.BufferGeometry; low: T.BufferGeometry }[] = []
  let fastMode = false
  let destroyed = false
  if (software && MeshoptSimplifier.supported) MeshoptSimplifier.ready.then(() => {
    if (destroyed) return
    scene.traverse(obj => {
      if (!(obj instanceof T.Mesh)) return
      const high: T.BufferGeometry = obj.geometry
      if (!high.index || high.index.count < 500) return
      const target = Math.max(180, Math.floor(high.index.count * .057) * 3)
      const [simple] = MeshoptSimplifier.simplify(new Uint32Array(high.index.array), high.attributes.position.array as Float32Array, 3, target, .015)
      const [remap, count] = MeshoptSimplifier.compactMesh(simple)
      const low = new T.BufferGeometry()
      low.setIndex(new T.BufferAttribute(simple, 1))
      for (const [name, attribute] of Object.entries(high.attributes)) {
        const size = attribute.itemSize
        const data = new Float32Array(count * size)
        for (let i = 0; i < attribute.count; i++) {
          if (remap[i] >= count) continue
          for (let j = 0; j < size; ++j) data[remap[i] * size + j] = attribute.array[i * size + j]
        }
        low.setAttribute(name, new T.BufferAttribute(data, size))
      }
      levels.push({ obj, high, low })
      if (fastMode) obj.geometry = low
    })
  })
  function dispose() {
    destroyed = true
    const materials = new Set<T.Material>()
    scene.traverse(obj => {
      if (obj instanceof T.Mesh) {
        obj.geometry.dispose()
        materials.add(obj.material)
      }
    })
    materials.forEach(m => {
      if (m instanceof T.ShaderMaterial) m.uniforms.decal.value?.dispose()
      m.dispose()
    })
    levels.forEach(({ high, low }) => (fastMode ? high : low).dispose())
    finish?.dispose()
    renderer?.resetState()
    renderer?.dispose()
  }
  function render(shadow = 1, fast = false, backdrop?: CanvasRenderingContext2D) {
    if (fastMode !== fast) {
      fastMode = fast
      levels.forEach(({ obj, high, low }) => { obj.geometry = fast ? low : high })
    }
    const alternate = fast && renderer && backdrop
    canvas.style.visibility = alternate ? 'hidden' : 'visible'
    if (!renderer || !finish) {
      raster(canvas, scene, camera, shadow, !fast)
    } else if (alternate) {
      if (buffer.width !== canvas.width || buffer.height !== canvas.height) {
        buffer.width = canvas.width
        buffer.height = canvas.height
      }
      raster(buffer, scene, camera, shadow, false)
      alternate.save()
      alternate.resetTransform()
      alternate.drawImage(buffer, 0, 0, alternate.canvas.width, alternate.canvas.height)
      alternate.restore()
    } else if (fast) {
      renderer.render(scene, camera)
    } else {
      finish.render(scene, camera, shadow)
    }
  }
  return { girl, fish, props, scene, resize, dispose, render, software }
}
export type Stage = ReturnType<typeof makeStage>