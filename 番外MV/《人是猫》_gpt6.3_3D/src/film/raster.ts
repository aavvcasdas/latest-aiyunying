import * as T from 'three'
import { clamp } from './clay'

// A small orthographic fallback for browsers with no GPU. It consumes the very
// same posed Three geometries, normals, vertex colours and face/prop textures.
interface Stamp {
  pixels: ImageData
  version: number
}
const stamps = new WeakMap<T.Texture, Stamp>()
function readStamp(map: T.Texture) {
  const old = stamps.get(map)
  if (old && old.version === map.version) return old.pixels
  const image = map.image
  if (!(image instanceof HTMLImageElement || image instanceof HTMLCanvasElement) || !image.width) return null
  const canvas = image instanceof HTMLCanvasElement ? image : document.createElement('canvas')
  if (canvas !== image) {
    canvas.width = image.width
    canvas.height = image.height
    canvas.getContext('2d', { willReadFrequently: true })!.drawImage(image, 0, 0)
  }
  const pixels = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height)
  stamps.set(map, { pixels, version: map.version })
  return pixels
}

const empty = -4096
const stride = 6
export function makeRaster() {
  let w = 1, h = 1, scale = 1
  let vertices = new Float32Array(0)
  let depth = new Float32Array(1)
  let frame = new ImageData(1, 1)
  const normal = new T.Matrix3()

  function rasterize(geometry: T.BufferGeometry, map: ImageData | null) {
    const index = geometry.index?.array
    const count = index?.length ?? geometry.attributes.position.count
    const v = vertices, pixels = frame.data
    for (let i = 0; i < count; i += 3) {
      const p = (index ? index[i] : i) * stride
      const q = (index ? index[i + 1] : i + 1) * stride
      const r = (index ? index[i + 2] : i + 2) * stride
      const px = v[p], py = v[p + 1], qx = v[q], qy = v[q + 1], rx = v[r], ry = v[r + 1]
      const x1 = Math.max(0, Math.ceil(Math.min(px, qx, rx)))
      const x2 = Math.min(w - 1, Math.floor(Math.max(px, qx, rx)))
      if (x1 > x2) continue
      const y1 = Math.max(0, Math.ceil(Math.min(py, qy, ry)))
      const y2 = Math.min(h - 1, Math.floor(Math.max(py, qy, ry)))
      if (y1 > y2) continue
      const det = (qx - px) * (ry - py) - (rx - px) * (qy - py)
      if (Math.abs(det) < .0001) continue
      const dx1 = (ry - py) / det, dx2 = (py - qy) / det
      const dy1 = (px - rx) / det, dy2 = (qx - px) / det
      const pz = v[p + 2], qz = v[q + 2], rz = v[r + 2]
      for (let y = y1; y <= y2; y++) {
        let u = dx1 * (x1 - px) + dy1 * (y - py)
        let a = dx2 * (x1 - px) + dy2 * (y - py)
        let offset = y * w + x1
        for (let x = x1; x <= x2; x++, u += dx1, a += dx2, offset++) {
          const b = 1 - u - a
          if (u < -.00001 || a < -.00001 || b < -.00001) continue
          const z = pz * b + qz * u + rz * a
          if (z <= depth[offset]) continue
          const dst = offset * 4
          const red = v[p + 3] * b + v[q + 3] * u + v[r + 3] * a
          const green = v[p + 4] * b + v[q + 4] * u + v[r + 4] * a
          if (map) {
            const src = ((red | 0) + (green | 0) * map.width) * 4
            if (map.data[src + 3] < 114) continue
            pixels[dst] = map.data[src]
            pixels[dst + 1] = map.data[src + 1]
            pixels[dst + 2] = map.data[src + 2]
          } else {
            pixels[dst] = red
            pixels[dst + 1] = green
            pixels[dst + 2] = v[p + 5] * b + v[q + 5] * u + v[r + 5] * a
          }
          pixels[dst + 3] = 255
          depth[offset] = z
        }
      }
    }
  }

  function paint(obj: T.Object3D) {
    if (!(obj instanceof T.Mesh)) return
    const geo: T.BufferGeometry = obj.geometry
    const material: T.ShaderMaterial = obj.material
    const decal = material.uniforms.decal?.value
    const map = decal ? readStamp(decal) : null
    if (decal && !map) return
    const flat = material.defines.FLAT_INK
    const { position, uv, paint, normal: normals } = geo.attributes
    const xyz = position.array, ns = normals.array, rgb = paint.array
    const m = obj.matrixWorld.elements
    const n = normal.getNormalMatrix(obj.matrixWorld).elements
    if (vertices.length < position.count * stride) vertices = new Float32Array(position.count * stride)
    const v = vertices
    for (let i = 0, p = 0; i < position.count; i++, p += stride) {
      const x = xyz[i * 3], y = xyz[i * 3 + 1], z = xyz[i * 3 + 2]
      v[p] = w * .5 - .5 + scale * (m[0] * x + m[4] * y + m[8] * z + m[12])
      v[p + 1] = h * .5 - .5 - scale * (m[1] * x + m[5] * y + m[9] * z + m[13])
      v[p + 2] = m[2] * x + m[6] * y + m[10] * z + m[14]
      if (map) {
        v[p + 3] = uv.array[i * 2] * (map.width - 1) + .5
        v[p + 4] = (1 - uv.array[i * 2 + 1]) * (map.height - 1) + .5
        continue
      }
      const j = i * 4
      if (flat) {
        v[p + 3] = 255 * rgb[j]
        v[p + 4] = 255 * rgb[j + 1]
        v[p + 5] = 255 * rgb[j + 2]
        continue
      }
      const ax = ns[i * 3], ay = ns[i * 3 + 1], az = ns[i * 3 + 2]
      const nx = n[0] * ax + n[3] * ay + n[6] * az
      const ny = n[1] * ax + n[4] * ay + n[7] * az
      const nz = n[2] * ax + n[5] * ay + n[8] * az
      const inv = (nz < 0 ? -1 : 1) / Math.sqrt(nx * nx + ny * ny + nz * nz + 1e-9)
      const light = clamp((((-.47 * nx + .72 * ny + .51 * nz) * inv) + .66) / 1.61)
      const diffuse = light * light * (3 - 2 * light)
      const spec = clamp(((-.27 * nx + .42 * ny + .87 * nz) * inv - .86) * 7)
      const falloff = 1 - Math.abs(nz * inv)
      const shine = rgb[j + 3] * spec * spec * spec * 58 + 13 * falloff * falloff
      v[p + 3] = Math.min(254, rgb[j] * (161 + 109 * diffuse) + shine + 4)
      v[p + 4] = Math.min(253, rgb[j + 1] * (156 + 114 * diffuse) + shine + 5)
      v[p + 5] = Math.min(255, rgb[j + 2] * (194 + 69 * diffuse) + shine + 12)
    }
    rasterize(geo, map)
  }

  function shade(shadow: number, high: boolean) {
    const px = frame.data
    const off = Math.round(17 * scale) * w - Math.round(14 * scale)
    const radius = Math.max(1, Math.round(4.5 * scale)), row = radius * w
    for (let i = 0; i < depth.length; i++) {
      const z = depth[i], dst = i * 4
      if (z === empty) {
        if (depth[i - off] > empty && i % w < w - scale * 14) {
          px[dst] = 30
          px[dst + 1] = 34
          px[dst + 2] = 76
          px[dst + 3] = 198 * shadow
        }
      } else if (high && i > row * 2 && i < w * h - row * 2) {
        const bias = z + 6
        const shade = clamp((depth[i - radius] - bias) / 14) + clamp((depth[i + radius] - bias) / 14)
          + clamp((depth[i - row] - bias) / 14) + clamp((depth[i + row] - bias) / 14)
          + clamp((depth[i - row * 2 + radius] - bias) / 36) + clamp((depth[i - row - 2 * radius] - bias) / 36)
        px[dst] *= 1 - shade * .058
        px[dst + 1] *= 1 - shade * .064
        px[dst + 2] *= 1 - shade * .043
      }
    }
  }

  return (canvas: HTMLCanvasElement, scene: T.Scene, camera: T.OrthographicCamera, shadow: number, high: boolean) => {
    if (canvas.width !== w || canvas.height !== h) {
      w = canvas.width
      h = canvas.height
      depth = new Float32Array(w * h)
      frame = new ImageData(w, h)
    }
    scale = w / (camera.right - camera.left)
    frame.data.fill(0)
    depth.fill(empty)
    scene.updateMatrixWorld()
    scene.traverseVisible(paint)
    shade(shadow, high)
    canvas.getContext('2d', { willReadFrequently: true })!.putImageData(frame, 0, 0)
  }
}