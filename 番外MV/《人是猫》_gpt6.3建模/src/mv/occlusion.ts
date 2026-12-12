import * as T from 'three';
import { PI } from './clay';

// Bake the soft contact shadows of each articulated assembly in its bind pose.
// An orthographic depth sweep from a Fibonacci sphere measures how much of
// the sky a vertex can see. The animation itself needs no shadow maps.
export function bake(root: T.Object3D, size = 192, samples = 32) {
  root.updateWorldMatrix(true, true);
  const shapes: T.BufferGeometry[] = [];
  const xyz: number[] = [],
    normal: number[] = [],
    tris: number[] = [];
  const bounds = new T.Box3();
  const v = new T.Vector3();
  const nm = new T.Matrix3();
  root.traverseVisible((node) => {
    if (!(node instanceof T.Mesh)) return;
    const g = node.geometry as T.BufferGeometry;
    const position = g.getAttribute('position'),
      n = g.getAttribute('normal');
    if (!n || !g.getAttribute('cavity')) return;
    const offset = xyz.length / 3;
    nm.getNormalMatrix(node.matrixWorld);
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(node.matrixWorld);
      bounds.expandByPoint(v);
      xyz.push(v.x, v.y, v.z);
      v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize();
      normal.push(v.x, v.y, v.z);
    }
    const order = g.index?.array;
    const length = order ? order.length : position.count;
    for (let i = 0; i < length; i++) tris.push(offset + (order ? order[i] : i));
    shapes.push(g);
  });
  const count = xyz.length / 3;
  const weight = new Float32Array(count),
    ao = new Float32Array(count);
  const depth = new Float32Array(size * size);
  const px = new Float32Array(count),
    py = new Float32Array(count),
    pz = new Float32Array(count);
  const center = bounds.getCenter(new T.Vector3());
  const scale = (size - 4) / bounds.getSize(v).length();
  for (let i = 0; i < xyz.length; i += 3) {
    xyz[i] = (xyz[i] - center.x) * scale;
    xyz[i + 1] = (xyz[i + 1] - center.y) * scale;
    xyz[i + 2] = (xyz[i + 2] - center.z) * scale;
  }
  for (let k = 0; k < samples; ++k) {
    const t = PI * (3 - Math.sqrt(5)) * k;
    const cs = Math.cos(t),
      sn = Math.sin(t);
    const up = 1 - (2 * k + 1) / samples,
      flat = Math.sqrt(1 - up * up);
    const dx = cs * flat,
      dz = sn * flat;
    depth.fill(-1000);
    for (let i = 0; i < count; i++) {
      const x = xyz[3 * i],
        y = xyz[3 * i + 1],
        z = xyz[3 * i + 2];
      px[i] = size / 2 + x * sn - z * cs;
      py[i] = size / 2 + y * flat - (x * cs + z * sn) * up;
      pz[i] = x * dx + y * up + z * dz;
    }
    for (let i = 0; i < tris.length; i += 3) {
      const a = tris[i],
        b = tris[i + 1],
        c = tris[i + 2];
      const ax = px[a],
        ay = py[a],
        bx = px[b],
        by = py[b],
        cx = px[c],
        cy = py[c];
      const x1 = Math.ceil(Math.min(ax, bx, cx)),
        x2 = Math.max(ax, bx, cx);
      const y1 = Math.ceil(Math.min(ay, by, cy)),
        y2 = Math.max(ay, by, cy);
      if (x1 > x2 || y1 > y2) continue;
      const det = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay);
      if (Math.abs(det) < 0.00001) continue;
      for (let y = y1; y <= y2; ++y) {
        for (let x = x1; x <= x2; ++x) {
          const u = ((x - ax) * (cy - ay) - (y - ay) * (cx - ax)) / det;
          const w = ((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / det;
          if (u < 0 || w < 0 || u + w > 1) continue;
          const index = x + y * size;
          const d = pz[a] * (1 - u - w) + pz[b] * u + pz[c] * w;
          if (d > depth[index]) depth[index] = d;
        }
      }
    }
    for (let i = 0; i < count; ++i) {
      const dot = normal[3 * i] * dx + normal[3 * i + 1] * up + normal[3 * i + 2] * dz;
      if (dot <= 0) continue;
      const w = dot * (1 + 0.57 * up - 0.24 * dx);
      weight[i] += w;
      const diff = depth[Math.round(px[i]) + Math.round(py[i]) * size] - pz[i];
      if (diff * dot > 0.72) ao[i] += w / (1 + (diff * diff * 34) / (size * size));
    }
  }
  for (let i = 0; i < count; ++i) ao[i] = Math.min(1.2, (ao[i] * 1.37) / (weight[i] + 0.01));
  const blurred = new Float32Array(count);
  for (let step = 0; step < 3; step++) {
    blurred.fill(0);
    weight.fill(0);
    for (let j = 0; j < tris.length; j += 3) {
      const a = tris[j],
        b = tris[j + 1],
        c = tris[j + 2];
      const d = ao[a] + ao[b] + ao[c];
      blurred[a] += d;
      blurred[b] += d;
      blurred[c] += d;
      weight[a] += 3;
      weight[b] += 3;
      weight[c] += 3;
    }
    for (let i = 0; i < count; i++) ao[i] = 0.37 * ao[i] + (0.63 * blurred[i]) / (weight[i] || 1);
  }
  let offset = 0;
  for (const geometry of shapes) {
    const attr = geometry.getAttribute('cavity');
    attr.array.set(ao.subarray(offset, offset + attr.count));
    attr.needsUpdate = true;
    offset += attr.count;
  }
}
