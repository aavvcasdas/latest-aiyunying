import * as THREE from 'three'
import { arc, ease, hash, mix, part, pulse, TAU } from './math'
import { portrait } from './cast'
import type { Stage } from './stage'
import type { Candy } from './forms'

function wings() {
  const wing = new THREE.Shape()
  wing.moveTo(0, 0)
  wing.bezierCurveTo(0.155, 0.193, 0.269, 0.22, 0.54, 0.25)
  wing.bezierCurveTo(0.275, 0.135, 0.23, 0.146, 0, -0.056)
  const geo = new THREE.ShapeGeometry(wing)
  const mat = new THREE.MeshBasicMaterial({ color: 0xfffefd, side: THREE.DoubleSide })
  const obj = new THREE.Group()
  const l = new THREE.Mesh(geo, mat),
    r = l.clone()
  l.scale.x = -1
  obj.add(l, r)
  return obj
}

export function gulls(s: Stage, x: number, y: number, count: number, size = 0.044) {
  for (let i = 0; i < count; i++) {
    const t = s.t
    const off = i === 0 ? 0 : hash(i * 7 + 5) - 0.5
    const p = s.at(x + i * 0.026 + 0.017 * Math.sin(t * 0.33 - i), y + off * 0.137 + 0.013 * Math.cos(t * 0.64 + i), -8)
    const bird = s.put('gull', wings, p.x, p.y, p.z, s.span * size * (i === 0 ? 1.44 : 0.87), 0, 0, -0.22 + off)
    const flap = 0.26 * Math.sin(t * 2.5 + i * 7.4) - 0.036
    bird.children[0].rotation.z = flap
    bird.children[1].rotation.z = -flap
  }
}

// x, y, distance from focus, size, resting spin. A tap sends a piece into
// the character's actual bowl, instead of opening a separate minigame.
type Fragment = [Candy, number, number, number, number, number]
const wide: Fragment[] = [
  ['blue', 0.063, 0.601, 1.7, 0.092, -0.53],
  ['gold', 0.49, 0.21, -1.3, 0.072, -0.43],
  ['rose', 0.446, 0.736, 0.7, 0.083, 0.53],
  ['lilac', 0.903, 0.278, -1.4, 0.086, 0.51],
  ['blue', 0.948, 0.798, 2.9, 0.115, -0.54],
]
const tall: Fragment[] = [
  ['blue', 0.12, 0.46, 0.5, 0.059, -0.31],
  ['gold', 0.878, 0.163, -1, 0.04, -0.53],
  ['rose', 0.074, 0.736, 2, 0.067, 0.5],
  ['lilac', 0.874, 0.37, -0.8, 0.056, 0.32],
  ['blue', 0.9, 0.83, 2, 0.077, 0.36],
]

export function cover(s: Stage) {
  const t = s.t,
    mobile = s.portrait,
    ratio = s.aspect
  s.view(0, 0, 10)
  s.sky.setWorld('sea', 0x3dd5fc, 0x0548b3)
  s.sky.horizon = mobile ? 0.633 : 0.661
  const scale = (mobile ? Math.min(1.04, ratio * 1.92) : Math.min(1.74, ratio * 1.135)) * 10
  const x = (mobile ? 0.482 : 0.695) + s.pointer.x * 0.006,
    y = (mobile ? 0.338 : 0.088) + s.pointer.y * 0.004 + 0.0032 * Math.sin(t * 1.2)
  const root = s.at(x, y)
  const bowl = s.pin(root.x, root.y - scale * 0.339)
  gulls(s, mobile ? 0.061 : 0.405, mobile ? 0.396 : 0.555, 3, mobile ? 0.025 : 0.033)
  let lift = 0
  for (const [i, [color, ax, ay, z, base, angle]] of (mobile ? tall : wide).entries()) {
    const id = 'piece' + i
    const drag = s.drag?.id === id ? s.drag : null
    const age = drag ? 0 : s.age(id)
    const hold = drag || (age < 1.26 ? s.last(id) : undefined)
    const jump = ease(0, 0.89, age) * ease(1.75, 1.39, age)
    const pos = ease(0, 0.89, age) * ease(1.55, 1.3, age)
    lift += pulse(age, 0.86, 0.32)
    const a = i * 1.38
    const nx = hold?.x ?? ax + 0.006 * Math.sin(t * 0.59 + a) + s.pointer.x * z * 0.0041
    const ny = hold?.y ?? ay + 0.013 * Math.cos(t * 0.76 + a) + s.pointer.y * z * 0.0051
    const px = mix(nx, bowl.x, pos),
      py = mix(ny, bowl.y, pos) - arc(pos) * 0.163
    const objZ = hold ? 2.7 : mix(z, 2, jump)
    const p = s.at(px, py, objZ)
    const size = base * (10 - (objZ * 10) / s.distance) * (1 - jump) * (drag ? 1.14 : 1)
    s.gem(
      'puzzle',
      color,
      p.x,
      p.y,
      p.z,
      size,
      0.36 + Math.sin(t * 0.936 + a) * 0.16,
      Math.cos(t * 0.62 + i * 1.38) * 0.21 + [0.09, -0.32, -0.51, -0.12, 0.19][i],
      angle + 0.123 * Math.sin(t * 0.67 + a) + TAU * ease(0, 1, age)
    )
    if (drag) s.fx.ripple(bowl, 0.117, part(s.now * 0.95), '#fffcb3', 0.6)
    if (age > 0.9 && age < 1.96) s.fx.burst(bowl, (age - 0.9) / 1.06, 0.095, '#ffe393', i)
    if (size > 0.1) {
      s.target(id, { x: px, y: py }, base * 0.82)
      s.fx.halo({ x: px - 0.016, y: py - 0.013 }, base * 0.68, '#fffed6', 0.139)
    }
  }
  portrait(s, 'whale', root.x, root.y, root.z, scale, { lift })
  s.fx.halo(bowl, 0.109, '#ffedb3', 0.21 + 0.1 * Math.cos(2 * t))
  for (let i = 0; i < 9; i++) {
    const f = part(t * 0.32 + i * 0.21)
    s.fx.star(
      { x: bowl.x + (hash(i) - 0.5) * 0.096, y: bowl.y - 0.12 * f },
      0.008 * arc(f),
      arc(f) * 0.94,
      0.3,
      '#ffef99'
    )
  }
  for (const [i, [a, b, r]] of [
    [0.128, 0.333, 0.015],
    [0.351, 0.125, 0.009],
    [mobile ? 0.22 : 0.52, mobile ? 0.58 : 0.462, 0.017],
    [0.81, 0.21, 0.009],
    [0.878, 0.546, 0.019],
    [0.207, 0.768, 0.018],
    [0.976, 0.416, 0.044],
    [0.401, 0.838, 0.031],
    [0.039, 0.794, 0.067],
    [0.577, 0.824, 0.014],
  ].entries()) {
    s.fx.bubble(
      { x: a + 0.009 * Math.sin(t * 0.46 + i), y: b + 0.023 * Math.cos(t * 0.52 + i * 3.52) },
      r * (1 + 0.06 * Math.sin(t + 7 * i)),
      0.69
    )
  }
  for (const [i, [a, b, r]] of [
    [0.062, 0.362, 0.017],
    [0.429, 0.319, 0.017],
    [0.127, 0.659, 0.019],
    [0.531, 0.633, 0.022],
    [0.753, 0.125, 0.013],
    [0.855, 0.418, 0.022],
    [0.178, 0.169, 0.009],
  ].entries()) {
    const p = { x: a, y: b + 0.003 * Math.cos(i + t) }
    const v = 0.65 + 0.35 * Math.sin(t * 1.79 + i * 2.47)
    s.fx.halo(p, r * 1.44, '#fffbc7', 0.59 * v)
    s.fx.star(p, r * v, 0.97, 0.16)
  }
  s.fx.dust(t, s.sky.horizon, mobile ? 0.65 : 1.4)
}
