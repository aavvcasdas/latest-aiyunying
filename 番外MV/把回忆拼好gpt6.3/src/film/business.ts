import * as THREE from 'three'
import { shadow } from './cast'
import { ball, type Candy } from './forms'
import { beacon, envelope, hand, pier, skiff, timepiece, tower } from './models'
import { arc, clamp, hash, mix, part, pulse, TAU } from './math'
import type { Stage } from './stage'

export type XYZ = [number, number, number]
export const fly = (a: XYZ, b: XYZ, f: number, hump = 0): XYZ => [
  mix(a[0], b[0], f),
  mix(a[1], b[1], f) + arc(f) * hump,
  mix(a[2], b[2], f),
]

export function spark(
  s: Stage,
  where: XYZ,
  scale: number,
  kind: 'spark' | 'star' | 'heart' | 'puzzle' = 'star',
  tint: Candy = 'gold',
  turn = 0
) {
  if (scale <= 0.002) return
  const p = s.pin(...where)
  const id = `light-${kind}`
  const age = s.age(id)
  const turnByHand = age < 0.78 ? Math.sin((age / 0.78) * Math.PI) : 0
  scale *= 1 + 0.43 * turnByHand
  turn += turnByHand * 0.86
  const size = scale / s.span
  if (size > 0.053) s.target(id, p, size * 0.58)
  const angle = Math.sin(3 * s.t + where[0]) * 0.37
  const color = tint === 'blue' ? '#75edff' : tint === 'rose' ? '#ff839d' : '#ffe686'
  s.gem(kind, tint, ...where, scale, 0.09, angle + turn, angle * 0.54)
  s.fx.halo(p, size * 1.12, color, 0.48 + s.kick * 0.21)
  s.fx.star({ x: p.x - (size * 0.15) / s.aspect, y: p.y - size * 0.23 }, size * 0.19, 0.84, 0.2)
}

export function pass(
  s: Stage,
  a: XYZ,
  b: XYZ,
  f: number,
  hump: number,
  size: number,
  kind: 'spark' | 'star' | 'heart' | 'puzzle' = 'star',
  tint: Candy = 'gold'
) {
  if (size <= 0.002) return
  const pos = fly(a, b, f, hump)
  for (let i = 1; i <= 9; i++) {
    const u = f - i * 0.023
    if (u <= 0 || f >= 1) continue
    const v = fly(a, b, u, hump)
    const p = s.pin(...v)
    const color = tint === 'blue' ? '#83dfff' : tint === 'rose' ? '#ff95b2' : '#ffeea3'
    s.fx.halo(p, (10 - i) * 0.004, color, 0.63 * arc(f))
    if (i % 2) s.fx.star(p, 0.019 * arc(f), 1, u * 5)
  }
  spark(s, pos, size, kind, tint, f * TAU)
}

export function flash(s: Stage, t: number, where: XYZ, radius = 0.156, color = '#ffecaa', delay = 1) {
  const age = (s.t - t) / delay
  if (age < -0.25 || age >= 1) return
  const p = s.pin(...where)
  s.fx.halo(p, radius * 1.72, color, pulse(age, 0.06, 0.178))
  s.fx.burst(p, age, radius, color, Math.floor(79 * t))
}

export function wake(s: Stage, x: number, y: number, z: number, width: number, speed = 0.64) {
  const t = s.t
  for (let i = 0; i < 4; i++) {
    const p = part(t * speed + i * 0.25)
    const direction = i % 2 ? -1 : 1
    const center = s.pin(x + direction * width * (0.57 + 0.22 * p), y - 0.1 * p, z + 0.61)
    s.fx.ripple(center, (0.39 * width) / s.span, p, '#e6fdff', 0.148)
    for (let j = 0; j < 3; j++) {
      const size = hash(96 * j + i)
      const dest = s.pin(
        x + direction * width * (0.59 + 0.28 * p + size * 0.15),
        y + arc(p) * (0.09 + 0.27 * size),
        z + size
      )
      s.fx.bubble(dest, (0.003 + 0.004 * size) * arc(p), 0.82)
    }
  }
}

export function boat(s: Stage, x: number, y: number, z = 0, size = 1, roll = 0, yaw = 0) {
  const obj = s.put('skiff', skiff, x, y, z, size, 0, yaw, roll)
  const mast = obj.children[obj.children.length - 1]
  mast.rotation.y = Math.sin(s.t * 3.17) * 0.47 - 0.125
  mast.rotation.z = 0.054 + Math.sin(s.t * 2.55) * 0.024
  shadow(s, x, y - 1.147 * size, z, 6.17 * size, 0.59)
  wake(s, x, y - 1.032 * size, z, 2.9 * size, 1)
}

export function island(
  s: Stage,
  x: number,
  y: number,
  z = 0,
  size = 2.45,
  color: Candy = 'blue',
  spin = 0,
  wet = true
) {
  s.gem('puzzle', color, x, y - 0.103 * size, z, size, -Math.PI / 2, 0, spin)
  if (wet) {
    shadow(s, x, y - 0.257 * size, z, 1.53 * size, 0.55)
    wake(s, x, y - 0.22 * size, z, size * 0.95)
  }
}

export function dock(s: Stage, x: number, y: number, z = 0, yaw = 0) {
  s.put('pier', pier, x, y, z, 1, 0, yaw)
  wake(s, x, y - 1.15, z, 2.98, 0.46)
}

export function lightHouse(s: Stage, x: number, y: number, z: number, size: number, power = 0, angle = 0) {
  s.put('light-house', tower, x, y, z, size)
  shadow(s, x, y - 1.04 * size, z, 6.4 * size, 0.55)
  const lamp: XYZ = [x, y + size * 3.96, z + size * 0.2]
  s.target('lamp', s.pin(...lamp), Math.max(0.038, (1.23 * size) / s.span))
  const age = s.age('lamp')
  if (age < 1.67) {
    const f = age / 1.67
    power = Math.max(power, 0.942 * arc(f))
    angle += Math.sin(f * TAU) * 1.31
    s.fx.ripple(s.pin(...lamp), 0.29, f, '#ffeb8a', 1)
  }
  if (power > 0) {
    const beam = s.put('beam', beacon, ...lamp, size, 0, Math.PI + angle, 0.095)
    beam.material.uniforms.intensity.value = power * 0.46
    const p = s.pin(...lamp)
    s.fx.halo(p, (size * 2) / s.span, '#ffe89c', power)
    s.fx.star(p, (size * 0.67) / s.span, power, 0.17)
    // the lamp warms the surrounding sky
    s.sky.glow(p.x, p.y, 0.26, power * 0.42, 0xffdf9c)
  }
}

export function letter(s: Stage, where: XYZ, size: number, spin = 0, lean = 0) {
  return s.put('letter', envelope, ...where, size, 0.06, spin, lean)
}

export function clock(s: Stage, x: number, y: number, z: number, r: number, a: number, b: number, tilt = 0) {
  s.target('clock', s.pin(x, y, z), (r * 0.73) / s.span)
  const age = s.age('clock')
  if (age < 1.48) {
    const f = age / 1.48
    b += TAU * f * f * (3 - 2 * f)
    a += Math.sin(f * TAU) * 0.26
    s.fx.ripple(s.pin(x, y, z), 0.3, f, '#fff1bf', 1)
  }
  const dial = s.put('dial', timepiece, x, y, z, r, tilt, 0, 0)
  const h = s.put(
    'hours',
    () => hand(true),
    x,
    y + 0.105 * r * Math.sin(-tilt),
    z + 0.105 * r * Math.cos(tilt),
    r,
    tilt,
    0,
    a
  )
  const m = s.put(
    'minutes',
    () => hand(false),
    x,
    y + 0.16 * r * Math.sin(-tilt),
    z + 0.16 * r * Math.cos(tilt),
    r,
    tilt,
    0,
    b
  )
  const point = (o: THREE.Group): XYZ => {
    const p = o.localToWorld(new THREE.Vector3(0, 0.822, 0.095))
    return [p.x, p.y, p.z]
  }
  dial.rotation.z = Math.sin(s.t * 0.91) * 0.017
  return [point(h), point(m)]
}

export function tears(s: Stage, face: XYZ, h: number, amount: number) {
  for (let i = 0; i < 6; i++) {
    const p = part(s.t * 0.91 + i / 6)
    const x = face[0] + h * (i % 2 ? 0.129 : -0.129) * (1 + p * 0.54)
    const pos = s.pin(x, face[1] - h * 0.406 * p * p, face[2] + 0.09)
    const radius = ((0.024 * h) / s.span) * amount * arc(p)
    if (radius > 0) {
      s.fx.bubble(pos, radius, 1)
      s.fx.halo(pos, radius * 1.7, '#7bcfff', 0.87)
    }
  }
}

export function fireworks(s: Stage, cues: number[][]) {
  const palette = ['#ffce76', '#ff849f', '#a3f7fe', '#d4b4ff', '#fff1b2']
  const glowTint = [0xffce76, 0xff849f, 0xa3f7fe, 0xd4b4ff, 0xfff1b2]
  for (const [when, x, y, r, color, heart, hold = 0] of cues) {
    const dt = s.t - when
    const pos = { x, y }
    if (dt < -0.9 || dt > 2.16 + hold) continue
    const age = (dt - clamp(dt - 0.34, 0, hold) * 0.92) / 2.16
    const tint = palette[color]
    if (dt < 0) s.fx.comet({ x: 0.5, y: 0.62 }, pos, (dt + 0.9) / 0.9, tint, 0.1)
    else {
      s.fx.burst(pos, age, r, tint, Math.floor(when * 10), true, !!heart)
      s.fx.wash(tint, 0.146 * pulse(dt, 0.09, 0.27))
      const fade = Math.max(0, 1 - age)
      s.sky.glow(x, y, 0.34, fade * fade * 0.5, glowTint[color])
      for (let i = 0; i < 19; i++) {
        const p = { x: x + (hash(i + 1) - 0.5) * 0.18, y: s.sky.horizon + hash(i) * 0.36 }
        s.fx.halo(p, 0.023 * hash(i + 6), tint, Math.sin(age * Math.PI) * 0.61)
      }
    }
  }
}

export function coal(s: Stage, where: XYZ, scale: number) {
  s.put('cinder', () => ball(0.202, 0x556291), ...where, scale)
}
