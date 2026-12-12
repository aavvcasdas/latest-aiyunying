import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type Point = [number, number, number];
export type Stop = [...Point, number, number?, number?];
export type Paint = string | ((x: number, y: number, z: number, u: number, v: number) => T.Color);
export type Part = T.Mesh<T.BufferGeometry, T.ShaderMaterial>;

export const { PI, sin, cos, abs, sqrt, pow } = Math;
export const TAU = PI * 2;
export const clamp = (t: number, a = 0, b = 1) => Math.min(b, Math.max(a, t));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (a: number, b: number, t: number) => {
  const p = clamp((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};
export const rgb = (value: string) => new T.Color(value).convertLinearToSRGB();

export function ombre(top: number, bottom: number, ...stops: string[]): Paint {
  const colors = stops.map(rgb);
  return (_x, y) => {
    const ix = clamp((y - top) / (bottom - top)) * (stops.length - 1);
    const i = Math.min(colors.length - 2, Math.floor(ix));
    return colors[i].clone().lerp(colors[i + 1], ix - i);
  };
}

// Work in display RGB like a painted model sheet. Broad softboxes, a warm rim
// and a cool bounce give the clay its shape without a photographic environment.
const vertexShader = `
  attribute vec3 pigment;
  attribute float cavity;
  varying vec3 shade, n;
  varying float ao;
  varying vec2 st;
  void main() {
    st = uv;
    n = normalMatrix * normal;
    shade = pigment;
    ao = cavity;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`;
const fragmentShader = `
  varying vec3 shade, n;
  varying float ao;
  varying vec2 st;
  uniform float polish, strength;
  #ifdef INK
    uniform sampler2D ink;
  #endif
  void main() {
    vec3 N = normalize(n);
    if (!gl_FrontFacing) N = -N;
    vec3 base = shade;
    #ifdef INK
      vec4 mark = texture2D(ink,st);
      base = mix(base,mark.rgb,mark.a);
    #endif
    float light = dot(N,vec3(-.49,.69,.54));
    float diffuse = smoothstep(-.94,.84,light);
    float edge = 1.-max(N.z,0.);
    float rim = smoothstep(.42,1.,edge);
    float hi = max(0.,dot(N,vec3(-.345,.498,.795)));
    float sheen = pow(hi,13.)*.145 + pow(hi,72.)*.117;
    float bounce = max(0.,dot(N,vec3(.59,-.72,.34)));
    vec3 lightColor = mix(vec3(.625,.64,.795),vec3(1.14,1.10,1.085),diffuse);
    vec3 color = base*lightColor + vec3(.048,.046,.1)*bounce*bounce;
    color += (1.-base*.48) * (sheen*polish + .027*diffuse);
    color += (vec3(.23,.31,.43)*smoothstep(-.2,1.,N.x)+vec3(.49,.38,.25)*smoothstep(-.2,.96,light+.35))*rim;
    #ifdef SKIN
      color = base*mix(vec3(.98,.77,.74),vec3(1.06,1.051,1.055),diffuse);
      color += base*rim*.18;
      color *= 1.-vec3(.165,.422,.486)*ao;
    #else
      color *= 1.-vec3(.483,.488,.4)*ao;
    #endif
    gl_FragColor = vec4(mix(base,color,strength),1.);
  }
`;

export function group(parent?: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent?.add(g);
  return g;
}

export function piece(
  parent: T.Object3D,
  geometry: T.BufferGeometry,
  paint: Paint,
  polish = 0.6,
  ink?: T.Texture,
  skin = false,
): Part {
  const pos = geometry.getAttribute('position');
  const tex = geometry.getAttribute('uv');
  const tint = new Float32Array(pos.count * 3);
  const fixed = typeof paint === 'string' ? rgb(paint) : null;
  for (let i = 0; i < pos.count; ++i) {
    const col =
      fixed || (paint as Exclude<Paint, string>)(pos.getX(i), pos.getY(i), pos.getZ(i), tex.getX(i), tex.getY(i));
    col.toArray(tint, i * 3);
  }
  geometry.setAttribute('pigment', new T.BufferAttribute(tint, 3));
  geometry.setAttribute('cavity', new T.BufferAttribute(new Float32Array(pos.count), 1));
  const mat = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    defines: { ...(ink && { INK: 1 }), ...(skin && { SKIN: 1 }) },
    uniforms: { polish: { value: polish }, strength: { value: polish < 0 ? 0 : 1 }, ink: { value: ink || null } },
    side: T.DoubleSide,
  });
  const part = new T.Mesh(geometry, mat);
  parent.add(part);
  return part;
}

export function ball(
  parent: T.Object3D,
  paint: Paint,
  x: number,
  y: number,
  z: number,
  rx: number,
  ry = rx,
  rz = rx,
  polish = 0.65,
  seg = 24,
) {
  const mesh = piece(parent, new T.SphereGeometry(1, seg, Math.round(seg * 0.67)), paint, polish);
  mesh.position.set(x, y, z);
  mesh.scale.set(rx, ry, rz);
  return mesh;
}

export function block(
  parent: T.Object3D,
  paint: Paint,
  w: number,
  h: number,
  d: number,
  r: number,
  x = 0,
  y = 0,
  z = 0,
) {
  const mesh = piece(parent, new RoundedBoxGeometry(w, h, d, 3, r), paint);
  mesh.position.set(x, y, z);
  return mesh;
}

export function hoop(
  parent: T.Object3D,
  paint: Paint,
  x: number,
  y: number,
  z: number,
  r: number,
  thick: number,
  polish = 1,
) {
  const mesh = piece(parent, new T.TorusGeometry(r, thick, 10, 48), paint, polish);
  mesh.position.set(x, y, z);
  return mesh;
}

export function surface(w: number, h: number, point: (u: number, v: number) => Point, loop = false) {
  const g = new T.BufferGeometry();
  const xyz = [],
    uv = [],
    tri = [];
  for (let iy = 0; iy <= h; ++iy) {
    const v = iy / h;
    for (let ix = 0; ix <= w; ++ix) {
      const u = ix / w;
      xyz.push(...point(u, v));
      uv.push(u, v);
      const i = iy * (w + 1) + ix;
      if (iy && ix) tri.push(i - w - 2, i - w - 1, i, i - w - 2, i, i - 1);
    }
  }
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(tri);
  g.computeVertexNormals();
  if (loop) {
    const n = g.getAttribute('normal');
    for (let iy = 0; iy <= h; iy++) {
      const i = iy * (w + 1);
      const v = new T.Vector3()
        .fromBufferAttribute(n, i)
        .add(new T.Vector3().fromBufferAttribute(n, i + w))
        .normalize();
      n.setXYZ(i, v.x, v.y, v.z);
      n.setXYZ(i + w, v.x, v.y, v.z);
    }
  }
  return g;
}

export function spline(data: number[][], t: number) {
  const p = clamp(t) * (data.length - 1);
  const i = Math.floor(p),
    a = p - i;
  return data[i].map((c, j) => {
    const b = data[Math.max(0, i - 1)][j],
      d = data[Math.min(i + 1, data.length - 1)][j],
      e = data[Math.min(i + 2, data.length - 1)][j];
    return c + 0.5 * a * (d - b + a * (2 * b - 5 * c + 4 * d - e + a * (3 * (c - d) + e - b)));
  });
}

// Sweep a varying, twistable elliptical cross section along a hand-drawn curve.
export function lock(parent: T.Object3D, paint: Paint, path: Stop[], polish = 0.65, samples = 5, edges = 14) {
  const nodes = path.map(([x, y, z, w, h = w, twist = 0]) => [x, y, z, w, h, twist]);
  const side = new T.Vector3(),
    front = new T.Vector3(),
    tangent = new T.Vector3();
  let frame: number[] = [];
  const geometry = surface(
    edges,
    (nodes.length - 1) * samples,
    (u, v) => {
      if (!u) {
        frame = spline(nodes, v);
        const a = spline(nodes, v - 0.001),
          b = spline(nodes, v + 0.001);
        tangent.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
        side.set(-tangent.y, tangent.x, 0);
        if (side.lengthSq() < 0.00001) side.set(1, 0, 0);
        side.normalize().applyAxisAngle(tangent, frame[5]);
        front.crossVectors(tangent, side);
      }
      const a = cos(u * TAU) * Math.max(0.015, frame[3]),
        b = sin(u * TAU) * Math.max(0.015, frame[4]);
      return [
        frame[0] + a * side.x + b * front.x,
        frame[1] + a * side.y + b * front.y,
        frame[2] + a * side.z + b * front.z,
      ];
    },
    true,
  );
  return piece(parent, geometry, paint, polish);
}

export function line(parent: T.Object3D, paint: Paint, path: Point[], r: number, polish = 0.4) {
  const curve = new T.CatmullRomCurve3(path.map((p) => new T.Vector3(...p)));
  return piece(parent, new T.TubeGeometry(curve, path.length * 4, r, 8), paint, polish);
}

export function star(parent: T.Object3D, paint: Paint, x: number, y: number, z: number, r: number, points = 5) {
  const s = new T.Shape();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? 0.48 : 1,
      a = (PI * i) / points;
    if (!i) s.moveTo(0, 1);
    else s.lineTo(-sin(a) * rad, cos(a) * rad);
  }
  s.closePath();
  const geom = new T.ExtrudeGeometry(s, { depth: 0.16, bevelThickness: 0.19, bevelSize: 0.135, bevelSegments: 4 });
  const mesh = piece(parent, geom, paint, 1.3);
  mesh.position.set(x, y, z);
  mesh.scale.setScalar(r);
  return mesh;
}

export function canvas(w: number, h = w) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  return el.getContext('2d')!;
}

export function decal(c: CanvasRenderingContext2D) {
  const texture = new T.CanvasTexture(c.canvas);
  texture.anisotropy = 2;
  return texture;
}

export function disposeModel(root: T.Object3D) {
  root.traverse((node) => {
    if (node instanceof T.Mesh) {
      node.geometry.dispose();
      node.material.uniforms?.ink?.value?.dispose();
      node.material.dispose();
    }
  });
}
