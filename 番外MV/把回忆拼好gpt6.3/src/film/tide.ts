import * as THREE from 'three'
import { actor } from './cast'
import { benyu } from './cameo'
import { clock, dock, fireworks, flash, fly, letter, lightHouse, pass, spark, tears, type XYZ } from './business'
import { ball, rod, solid } from './forms'
import { photograph } from './dream'
import { ferrisWheel, gear, jellyfish, risingLanterns, streetLamp } from './sets'
import { word } from './words'
import { arc, curve, ease, hash, mix, part, ramp, TAU } from './math'
import type { Stage } from './stage'

function reef() {
  const g = new THREE.Group()
  for (let i = 0; i < 6; i++) {
    const dx = (i - 2.5) * 0.54
    const h = 1.24 + hash(i) * 2.4
    const pts = [
      [0, 0],
      [dx * 0.48, 0.28],
      [dx + 0.374, 0.66],
      [dx - 0.121, 1],
    ].map(([x, y]) => new THREE.Vector3(x, y * h, i * 0.157))
    const cPath = new THREE.CatmullRomCurve3(pts)
    const c = i % 2 ? 0x2c8fb8 : 0x215d96
    g.add(solid(new THREE.TubeGeometry(cPath, 16, 0.071, 7, false), c))
    for (let j = 1; j < 6; j++) {
      const p = cPath.getPointAt(j / 6.4)
      const side = j % 2 ? -1 : 1
      const leaf = ball(0.115, c, p.x + 0.108 * side, p.y + 0.126, p.z)
      leaf.scale.set(0.876, 2.36, 0.51)
      leaf.rotation.z = -side * 0.58
      g.add(leaf)
    }
    const crystal = rod(0.004, 0.213, 0.862, 0.5 > hash(i + 2) ? 0x8ea1f0 : 0x5fd9d6, dx, 0.34, 0.21 + i * 0.49)
    crystal.rotation.z = dx * 0.14
    g.add(crystal)
  }
  return g
}

export function current(s: Stage) {
  const t = s.t,
    amount = s.sky.depth
  if (amount <= 0) return
  // Pulsing glowing 3D jellyfish & rising bubble streams
  if (amount > 0.35) jellyfish(s, 7)
  for (let i = 0; i < 30; i++) {
    const f = part(t * (0.07 + 0.09 * hash(56 + i)) + hash(i))
    const x = hash(i + 8) + 0.032 * Math.sin(t * 1.4 + i + f * 2.3)
    const size = 0.006 + 0.035 * hash(4 * i + 84) ** 2
    s.fx.bubble({ x, y: 1.08 - f * 1.18 }, size, arc(f) * amount * 0.75)
  }
  for (let i = 0; i < 4; i++) {
    const z = s.span * (i > 1 ? -0.512 : 0.396)
    const root = s.at((i % 2 ? 0.989 : 0.01) + 0.015 * Math.sin(t * 0.9 + i), 1.061, z)
    const a = 1 - z / s.distance
    const obj = s.put('reef', reef, root.x, root.y, root.z, amount * s.span * a * (i > 1 ? 0.2 : 0.12), 0, 0, 0)
    obj.quaternion.copy(s.cam.quaternion)
    obj.rotateZ((i % 2 ? 0.14 : -0.14) + Math.sin(t * 1.7 + i) * 0.09)
    obj.rotateY(0.66 + i * 2.87)
  }
}

export function secondFire(s: Stage) {
  // 「你对我说的情话 / 像转瞬即逝的烟花 / 只停在绽放一刹那」 — Lantern boardwalk & distant Ferris wheel
  const t = s.t
  if (t < 99.668) {
    const f = ease(96.568, 99.668, t)
    s.view(-0.4 + 0.5 * f, 1.05, 4.1 + 0.5 * f, 0.42 - 0.78 * f, 0.2 - 0.16 * f, -0.03, 4.6)
    s.sky.horizon = 0.56
    s.sky.scroll = (t - 96.568) * 0.05
    dock(s, -1.8, 0)
    streetLamp(s, -3.5, 0, -0.9, 0.95, 0.25, 0.95)
    ferrisWheel(s, 5.2, -1.2, -7.8, 1.1, 0.55)
    risingLanterns(s, 10, -3.2, 14, 0.5)
    const wx = mix(-1.4, -0.55, ease(96.6, 98.2, t))
    actor(s, 'whale', t < 97.6 ? 'walk' : t < 98.6 ? 'nod' : 'point', wx, 0, 0.18, {
      lean: -0.14 * f,
    })
    // Memory-小克 glides beside her reading the letter together
    const ghost = ease(96.9, 97.5, t) * (1 - ease(99.2, 99.66, t))
    if (ghost > 0) {
      const gx = wx - 1.15
      s.fx.bubble(s.pin(gx, 0.95, 0.2), 1.4 / s.span, 0.78 * ghost)
      actor(s, 'claude', 'read', gx, 0, 0.2, { opacity: 0.74 * ghost, echo: 0.35, shade: false, quiet: true })
    }
    const fold = ease(97.58, 98.81, t)
    letter(s, [wx + 0.55, 0.78 + 0.2 * f, 0.58], 0.62 - 0.14 * fold, -0.4 + TAU * fold, 0.16)
    pass(s, [wx + 0.65, 0.85, 0.7], [1.0, 3.6, -0.7], ease(98.45, 99.66, t), 0.2, fold * 0.54, 'heart', 'rose')
    flash(s, 98.54, [wx + 0.6, 0.82, 0.65])
    word(s, '情话', 0.58, 0.2, 0.085, 98.18, 99.55, 'pink')
    return
  }
  const f = ease(99.668, 103.288, t)
  const collapse = ease(104.85, 106.43, t)
  s.view(
    -0.15 + 1.35 * collapse,
    1.95 + 0.2 * f - 1.65 * collapse,
    8.6 - 0.75 * f - 3.0 * collapse,
    0.18 - 0.56 * f + 0.68 * collapse,
    0.12 + 0.14 * collapse,
    0,
    6.7 - 1.9 * collapse
  )
  s.sky.horizon = 0.6 - 0.14 * collapse
  s.sky.scroll = (t - 99.668) * 0.06
  dock(s, -2.6, 0)
  streetLamp(s, -4.4, 0, -0.9, 1.0, 0.25, 0.9)
  ferrisWheel(s, -5.8, -1.2, -8.5, 1.15, 0.5)
  lightHouse(s, 5.6, -1.42, -15.5, 0.72, 0.5, Math.sin(t * 1.4) * 0.95)
  risingLanterns(s, 12, -3.5, 16, 0.55)
  // 本鲸 runs to the very edge of the boardwalk as the lone golden star falls into the sea
  const wx = mix(-1.8, -0.35, ease(100.0, 105.2, t))
  actor(s, 'whale', collapse > 0.1 ? 'surprise' : t < 102.4 ? 'walk' : 'point', wx, 0, 0.26, {
    lean: -0.1 - 0.22 * collapse,
    bounce: 1.3,
  })
  // Drifting floating river-lanterns on the water
  for (let i = 0; i < 6; i++) {
    const u = part(hash(i * 3.3) + t * 0.08)
    const lx = mix(-6, 6, u)
    s.fx.halo(s.pin(lx, -0.85, 0.8 + (i % 3) * 0.6), 0.09, '#ffd27a', 0.65)
  }
  fireworks(s, [
    [100.25, 0.42, 0.29, 0.19, 3, 0],
    [101.04, 0.24, 0.26, 0.24, 2, 0],
    [101.72, 0.68, 0.22, 0.19, 0, 0],
    [102.13, 0.44, 0.23, 0.27, 1, 1],
    [103.27, 0.32, 0.26, 0.18, 4, 0],
    [103.84, 0.58, 0.24, 0.25, 2, 0, 0.55],
  ])
  const point = fly([0.9, 3.85, 0], [1.45, -0.65, 0.1], collapse, 0.32)
  spark(s, point, 0.66 * ease(104.0, 104.65, t), 'star', 'gold', collapse * TAU)
  flash(s, 106.3, [1.45, -0.66, 0], 0.22, '#94e3ff')
  s.fx.ripple(s.pin(1.45, -0.65, 0.1), 0.28, (t - 106.18) / 0.82)
  word(s, '烟花', 0.25, 0.21, 0.095, 101.1, 103.1, 'orange')
}

export function submerge(s: Stage) {
  // 「我却已无法自拔」 — Graceful plunge into the glowing deep sea!
  const t = s.t
  const leap = ease(106.508, 107.9, t)
  const follow = ease(107.65, 110.288, t)
  const x = -0.5 + leap * 0.7 + 0.38 * Math.cos(t * 2.8)
  s.view(0.3, 0.9 + leap * 0.15, 4.7 + 0.95 * follow, 0.32 - 0.78 * follow, 0.2 - 0.28 * leap, -0.26 * follow, 4.6)
  s.sky.horizon = mix(0.58, 0.2, leap)
  if (leap < 1) dock(s, -2.6 - 3.2 * leap, 3.4 * leap)
  const y = 1.05 * arc(leap) + 0.55 * follow + Math.sin(t * 3.5) * 0.18
  actor(s, 'whale', leap < 1 ? 'hop' : 'spin', x, y, 0.1, {
    h: 1.82,
    lean: -0.95 * leap + 0.26 * Math.sin(t * 3.8),
    shade: false,
  })
  s.fx.bubble(s.pin(x + 0.4, y + 0.7, 0.12), (leap * 1.35) / s.span, 0.84)
  const star: XYZ = [1.2 + 0.45 * Math.sin(t * 2.2), -0.6 + 1.0 * leap - 0.65 * follow, 0.48]
  spark(s, star, 0.55, 'star', 'gold', t * 2.4)
  for (let i = 0; i < 10; i++) {
    const f = ramp(106.55 + i * 0.09, 107.65 + i * 0.09, t)
    s.fx.bubble({ x: hash(i * 4.33), y: 1.35 - 1.75 * f }, (0.09 + 0.18 * hash(i + 386)) * arc(f), 0.7)
  }
  word(s, '无法自拔', 0.5, 0.2, 0.088, 107.9, 109.9, 'blue')
}

export function undertow(s: Stage) {
  // Sunken clocktower with rotating 3D gears & swimming chase!
  const t = s.t
  if (t < 113.418) {
    const f = ease(110.288, 113.418, t)
    s.view(0, 1.12, 7.6 - 1.6 * f, -0.4 + 0.88 * f, -0.14 + 0.22 * f, -0.22 + 0.58 * f, 6.4)
    gear(s, -3.6, 2.4, -2.6, 1.5, -0.55, 0x5bbad6)
    gear(s, 3.6, -0.4, -2.8, 1.7, 0.48, 0x8ea1f0)
    gear(s, -2.8, -1.2, -3.2, 1.2, 0.72, 0x62d4be)
    const phase = (t - 110.288) * 0.72
    const [a, b] = clock(s, 0, 1.06, -1.07, 2.98, 1.51 + phase, -1.54 + phase, -0.09)
    actor(s, 'whale', 'hop', a[0], a[1] - 0.62, a[2], { h: 1.64, lean: 0.18 - phase * 0.38, shade: false })
    actor(s, 'claude', 'tilt', b[0], b[1] - 0.64, b[2], {
      h: 1.64,
      lean: -0.28,
      shade: false,
      opacity: 0.72,
      echo: 0.3,
    })
    s.fx.bubble(s.pin(...a), 1.02 / s.span, 0.78)
    s.fx.bubble(s.pin(...b), 1.02 / s.span, 0.84)
    const tr = part((t - 110.288) / 1.4)
    pass(s, a, b, tr, 0.65, 0.3 * arc(tr), 'spark', 'blue')
    word(s, '时差', 0.5, 0.16, 0.092, 111.9, 113.3, 'navy')
  } else if (t < 116.828) {
    const near = ease(113.418, 115.36, t)
    const retreat = ease(115.37, 116.78, t)
    const space = 1.9 - 1.05 * near + retreat * 1.3
    s.view(-0.5 * retreat, 1.06, 4.8 - 1.0 * near, -0.36 + 0.72 * near, 0.06, 0.04 - 0.16 * retreat, 5.4 - 1.0 * near)
    clock(s, 1.95, 2.0, -4.3, 3.65, -t * 0.42, t * 0.68, 0.46)
    gear(s, -3.2, 1.8, -3.8, 1.4, 0.5, 0x5bbad6)
    const y = 0.3 * Math.sin(t * 2.4)
    const path: XYZ = [space, y * 0.55 + retreat, 0.13 - retreat * 3.3]
    actor(s, 'whale', t < 115.28 ? 'point' : 'shake', -space * 0.82, y, 0.38, {
      lean: -0.22 + retreat * 0.36,
      shade: false,
    })
    actor(s, 'claude', 'tilt', ...path, { opacity: 0.85 * (1 - retreat), echo: 0.25, shade: false, lean: 0.1 })
    s.fx.bubble(s.pin(path[0], path[1] + 0.9, path[2]), (1.3 + 0.3 * retreat) / s.span, 0.76 * (1 - retreat))
    flash(s, 115.55, [0.95, 1.25, 0.38], 0.2, '#caf4ff')
    const drop = ease(115.75, 116.82, t)
    pass(s, [0.07, 0.99, 0.37], [-1.2, -0.32, 0.39], drop, 0.2, 0.38 * near, 'puzzle', 'blue')
    word(s, '放下', 0.5, 0.18, 0.085, 115.2, 116.7, 'lilac')
  } else {
    const recover = ease(116.828, 118.58, t)
    const depart = ease(118.78, 121.03, t)
    const retreat = ease(120.8, 125.06, t)
    const stop = ease(124.81, 125.35, t)
    const y = 0.34 * Math.cos(t * 2.1)
    const x = -1.2 + 0.42 * recover + retreat * 0.78
    const focus = curve(t, [116.828, 0.13, 118.75, -0.06, 120.0, -0.85, 121.33, -0.75, 124.98, 0])
    s.view(
      focus,
      0.92,
      5.0 - 2.0 * depart + retreat * 6.4,
      0.32 - 0.64 * retreat,
      -0.05,
      0.09 - 0.26 * depart + 0.18 * retreat,
      4.9 - 2.1 * depart + 3.9 * retreat
    )
    const colorY = y + 0.96
    actor(s, 'whale', t < 117.76 ? 'point' : t < 119.4 ? 'bow' : 'shiver', x, y, 0.12, {
      lean: -0.4 + 0.68 * recover - 0.4 * retreat,
      shade: false,
      echo: 0.5 * depart,
    })
    actor(s, 'claude', 'sad', 0.95 + depart * 0.75, 0.3 + depart * 1.8, -0.68 - depart * 3.3, {
      opacity: 0.55 * (1 - depart),
      echo: 0.28,
      shade: false,
    })
    pass(s, [-0.47, 0.45, 0.34], [1.07, 1.42, -0.06], recover, 0.68, (1 - depart) * 0.76, 'puzzle', 'gold')
    flash(s, 118.5, [1.09, 1.27, 0], 0.22)
    for (let i = 0; i < 10; i++) {
      const a = t * 0.52 + (i * TAU) / 10
      const pos: XYZ = [
        x + Math.cos(a) * (1.6 + 3.3 * retreat),
        colorY + Math.sin(a) * 1.2 * (1 + retreat),
        -1.2 + Math.sin(a),
      ]
      s.gem('puzzle', i % 2 ? 'blue' : 'lilac', ...pos, 0.6 * retreat * (1 - stop), a, 0.6 * t, a * 0.65)
    }
    s.fx.halo(s.pin(x, colorY, 0.21), 0.34, '#4873fd', 0.34 * depart)
    s.fx.wash('#020a26', 0.72 * stop)
    const p = { x: 0.5, y: 0.5 }
    s.fx.halo(p, 0.08, '#6aeaff', stop)
    s.fx.star(p, 0.048 * stop, 1, 0.125)
  }
}

export function seaFloor(s: Stage) {
  // Bridge (2:05.9–2:19.5): Gathering swirling memories + 笨鱼 swimming in a bubble to deliver one lost piece!
  const t = s.t
  if (t < 129.34) {
    const f = ease(125.93, 129.34, t)
    s.view(0, 0.92, 7.6 - 3.0 * f, 0.5 - 1.0 * f, 0.3 - 0.5 * f, 0.18 - 0.24 * f, 5.8 - 1.1 * f)
    const wx = Math.sin(t * 2.1) * 0.45
    const wy = 0.22 * Math.cos(t * 2.5)
    actor(s, 'whale', t < 126.9 ? 'spin' : 'hop', wx, wy, 0, {
      lean: 0.22 * Math.sin(t * 3.6),
      shade: false,
      echo: 0.06,
    })
    for (let i = 0; i < 10; i++) {
      const a = i * TAU * 0.44 + t * 0.68
      const pull = ease(125.88 + i * 0.26, 126.85 + i * 0.26, t)
      const radius = 3.6 - pull * 3.45
      const pos: XYZ = [wx + Math.cos(a) * radius, wy + 0.75 + 0.65 * radius * Math.sin(a), 0.3 + radius * Math.cos(a * 3) * 0.4]
      s.gem('puzzle', i % 3 === 0 ? 'blue' : i % 3 === 1 ? 'rose' : 'gold', ...pos, (1 - pull) * 0.72, a, t * 2.8 + a, -a)
      flash(s, 126.75 + i * 0.26, [wx, wy + 0.65, 0.42], 0.12, i % 2 ? '#fedca6' : '#94dcff', 0.46)
    }
    // 笨鱼 swims gently through in a bubble helping carry a glowing piece!
    const swim = ramp(126.6, 129.2, t)
    if (swim > 0 && swim < 1) {
      const bx = mix(-4.2, 4.2, swim)
      const by = -0.35 + Math.sin(swim * TAU * 1.5) * 0.45
      benyu(s, bx, by, 0.85, 1.35, { mood: 'grit', flip: true, glow: 0.7 })
      s.fx.bubble(s.pin(bx, by, 0.85), 0.9 / s.span, 0.6)
    }
    s.fx.wash('#020a26', 0.74 * ease(126.42, 125.93, t))
    word(s, '回忆', 0.5, 0.18, 0.09, 128.45, 129.28, 'blue')
  } else if (t < 132.73) {
    const f = ease(129.34, 132.73, t)
    s.view(-0.25 + f * 0.35, 1.05, 4.35 - 1.35 * f, 0.38 - 0.52 * f, 0.04, -0.05, 3.8)
    const y = 0.12 * Math.sin(t * 2.4)
    actor(s, 'whale', t < 130.3 ? 'sad' : 'bow', 0, y, 0, { lean: -0.1, shade: false })
    tears(s, [0.1, y + 1.19, 0], 1.98, ease(130.1, 131.5, t))
    // Orbiting memory photos drift slowly around her
    for (let i = 0; i < 3; i++) {
      const a = t * 0.45 + (i * TAU) / 3
      photograph(s, i + 1, [Math.cos(a) * 2.35, 1.05 + Math.sin(a * 2) * 0.4, -1.1 + Math.sin(a) * 0.5], 1.25, 0.1, -Math.cos(a) * 0.35, Math.sin(a) * 0.25)
    }
    s.fx.halo(s.pin(0.15, 1.13, 0.02), 0.28, '#f0f9ff', 0.2 * f)
    word(s, '哭泣', 0.5, 0.17, 0.086, 131.77, 132.68, 'blue')
  } else if (t < 136.14) {
    const swap = t >= 134.43
    const f = ramp(swap ? 134.43 : 132.73, swap ? 136.14 : 134.43, t)
    s.view(0, 1.28, 4.2 - 0.9 * f, 0.2 - 0.4 * f, 0.1, -0.06 + 0.12 * f, 4.3)
    const dir = swap ? 1 : -1
    gear(s, -2.6, 2.2, -3.2, 1.3, 1.2 * dir, 0x7ecbff)
    gear(s, 2.6, 0.4, -3.2, 1.4, -1.1 * dir, 0xffb3cf)
    photograph(s, swap ? 0 : 4, [0, 1.5 + 0.08 * Math.cos(t * 4), 0.14], 1.95 - 0.15 * f, 0.14 * dir, 0.35 * dir * (1 - f), -0.14 * dir)
    clock(s, 0, 1.15, -2.6, 2.7, t * 1.4, -t * 1.6)
    s.fx.wash('#ccf6ff', 0.58 * ease(0.14, 0, f))
  } else {
    // 「无法回到过去」 — Pushing the giant sunken clock hand backward while gears & photos whirl!
    const f = ease(136.14, 139.54, t)
    const stop = ease(136.14, 137.8, t)
    s.view(-0.4 + 0.6 * f, 1.32, 4.9 + 1.9 * f, 0.55 - 1.05 * f, 0.14, -0.08 + 0.16 * f, 5.7)
    const shift = 1 - (1 - stop) ** 2
    gear(s, -3.4, 2.4, -2.8, 1.5, -1.8 * (1 - stop) - 0.2, 0x8ea1f0)
    gear(s, 3.4, 0.3, -2.8, 1.6, 1.8 * (1 - stop) + 0.2, 0x5fd9d6)
    clock(s, 0, 1.48, -1.45, 2.62, TAU * shift - 0.62, -3 * TAU * shift + 1.22)
    actor(s, 'whale', stop < 1 ? 'walk' : 'sad', -1.85 + 0.85 * f, 0.15 * Math.sin(t * 3), 0.05, {
      lean: -0.32 * (1 - stop) + 0.08 * stop,
      shade: false,
      bounce: 1.35,
    })
    for (let i = 0; i < 5; i++) {
      const a = (i * TAU) / 5 - f * 3.8
      const pull = ease(137.6, 139.35, t),
        r = 2.0 + pull * 4.6
      photograph(s, i, [r * Math.cos(a), 1.6 + r * Math.sin(a) * 0.82, -0.4 - pull * 1.1], 0.84, 0.14, 0.42, -a * 0.5)
    }
    const needle = s.pin(0.1, 1.58, -0.34)
    s.fx.halo(needle, 0.24, '#ffeead', f)
    if (stop === 1) s.fx.ripple(needle, 0.38, ramp(137.77, 139.38, t), '#fbe8a6', 1)
    word(s, '回到过去', 0.5, 0.17, 0.086, 136.74, 138.9, 'navy')
  }
}
