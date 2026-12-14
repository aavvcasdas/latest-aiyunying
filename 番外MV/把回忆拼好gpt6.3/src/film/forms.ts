import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { TAU } from './math'

export function paint(color: number, shine = 24) {
  return new THREE.MeshPhongMaterial({ color, shininess: shine, specular: 0x35313c, side: THREE.DoubleSide })
}

export function solid(geometry: THREE.BufferGeometry, color: number | THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, typeof color === 'number' ? paint(color) : color)
  mesh.position.set(x, y, z)
  return mesh
}

export function roundBox(w: number, h: number, d: number, bevel: number, color: number, x = 0, y = 0, z = 0) {
  return solid(new RoundedBoxGeometry(w, h, d, 2, bevel), color, x, y, z)
}

export function ball(r: number, color: number, x = 0, y = 0, z = 0) {
  return solid(new THREE.SphereGeometry(r, 16, 10), color, x, y, z)
}

export function rod(rTop: number, rBase: number, length: number, color: number, x = 0, y = 0, z = 0) {
  return solid(new THREE.CylinderGeometry(rTop, rBase, length, 27), color, x, y, z)
}

export function ring(r: number, thick: number, color: number, x = 0, y = 0, z = 0) {
  return solid(new THREE.TorusGeometry(r, thick, 8, 58), color, x, y, z)
}

export function relief(shape: THREE.Shape, depth: number, bevel: number) {
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel * 1.16,
    bevelSegments: 4,
    curveSegments: 7,
  }).translate(0, 0, -depth * 0.5)
}

// Each side is drawn in its own local basis so a tab and its socket share
// exactly the same profile. Edges run anticlockwise from the bottom left.
export function tile(sides = [-1, 1, 1, -1]) {
  const s = new THREE.Shape()
  s.moveTo(-0.405, -0.47)
  sides.forEach((sign, i) => {
    const c = Math.cos((i * Math.PI) / 2),
      d = Math.sin((i * Math.PI) / 2)
    const x = (u: number, v: number) => c * u - d * v
    const y = (u: number, v: number) => d * u + c * v
    const line = (u: number) => s.lineTo(x(u, -0.47), y(u, -0.47))
    const bez = (u: number, v: number, a: number, b: number, m: number, n: number) => {
      const z = (r: number) => -0.47 - sign * r
      s.bezierCurveTo(x(u, z(v)), y(u, z(v)), x(a, z(b)), y(a, z(b)), x(m, z(n)), y(m, z(n)))
    }
    if (sign) {
      line(-0.15)
      bez(-0.031, 0, -0.132, 0.08, -0.132, 0.15)
      bez(-0.132, 0.322, 0.132, 0.322, 0.132, 0.15)
      bez(0.132, 0.08, 0.031, 0, 0.15, 0)
    }
    line(0.405)
    s.quadraticCurveTo(x(0.47, -0.47), y(0.47, -0.47), x(0.47, -0.405), y(0.47, -0.405))
  })
  return relief(s, 0.144, 0.028)
}

export function starShape(points = 5, sharpness = 0.56) {
  const s = new THREE.Shape()
  const p = (i: number) => {
    const a = Math.PI / 2 + (TAU * i) / (2 * points)
    const r = (i % 2 ? sharpness : 1) * 0.48
    return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r)
  }
  for (let i = 0; i <= points * 2; i++) {
    const a = p(i),
      b = p(i + 1)
    const m = a.clone().lerp(b, 0.15)
    if (i === 0) s.moveTo(m.x, m.y)
    else s.quadraticCurveTo(a.x, a.y, m.x, m.y)
    if (i < points * 2) {
      const n = a.clone().lerp(b, 0.85)
      s.lineTo(n.x, n.y)
    }
  }
  return relief(s, 0.072, 0.045)
}

export function heartShape() {
  const shape = new THREE.Shape()
  shape.moveTo(0, -0.4)
  shape.bezierCurveTo(-0.1, -0.34, -0.49, -0.06, -0.49, 0.16)
  shape.bezierCurveTo(-0.49, 0.42, -0.23, 0.57, 0, 0.3)
  shape.bezierCurveTo(0.23, 0.57, 0.49, 0.42, 0.49, 0.16)
  shape.bezierCurveTo(0.49, -0.06, 0.1, -0.34, 0, -0.4)
  return relief(shape, 0.07, 0.05)
}

export const colors = {
  blue: 0x319cfa,
  rose: 0xff86a9,
  gold: 0xffc344,
  pearl: 0xf9ffff,
  lilac: 0x9e8afb,
  mint: 0x4ae4c9,
  slate: 0x9aa4c2,
  peach: 0xffad87,
  sage: 0x7fd89b,
}
export type Candy = keyof typeof colors

// Soft reflected light across the face and a hard highlight along the bevel.
export function sugar(geo: THREE.BufferGeometry, color: number) {
  return new THREE.Mesh(
    geo,
    new THREE.ShaderMaterial({
      uniforms: { tint: { value: new THREE.Color(color).convertLinearToSRGB() } },
      vertexShader: `
      varying vec3 N, P, eye;
      void main(){
        P = position;
        N = normalize(normalMatrix * normal);
        vec4 pos = modelViewMatrix*vec4(position,1.);
        eye = normalize(-pos.xyz);
        gl_Position = projectionMatrix*pos;
      }`,
      fragmentShader: `
      varying vec3 N, P, eye;
      uniform vec3 tint;
      void main(){
        vec3 n = normalize(N);
        float fres = 1.-max(0.,dot(eye,n));
        float light = dot(n,normalize(vec3(-.4,.83,.49)));
        float face = smoothstep(.55,.99,abs(P.z)*9.6);
        vec3 base = mix(tint*vec3(.63,.56,.76),tint,clamp(light*.42+.23+face*.52,0.,1.));
        base = mix(base, vec3(1.,1.,.99),smoothstep(-.51,.71,P.y-P.x*.45)*.46*face);
        base += vec3(.10,.16,.19)*fres;
        base += vec3(.31,.28,.19)*pow(max(0.,light),5.);
        base += vec3(1.,.98,.9)*(.8*pow(max(0.,dot(n,normalize(eye+vec3(-.54,1.,.32)))),22.));
        base += vec3(.27,.31,.38)*pow(max(0.,dot(n,normalize(vec3(.78,-.18,.63)))),18.);
        gl_FragColor = vec4(base,1.);
      }`,
    })
  )
}
