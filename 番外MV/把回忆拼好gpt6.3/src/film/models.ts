import * as THREE from 'three'
import { ball, heartShape, paint, relief, ring, rod, roundBox, solid, starShape, sugar } from './forms'
import { hash, TAU } from './math'

const milk = 0xfff6dc,
  navy = 0x214781,
  coral = 0xf1535e,
  gold = 0xffba59,
  mint = 0x45bacd

function string(points: number[][], radius = 0.014, color = milk) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)))
  return solid(new THREE.TubeGeometry(curve, 24, radius, 6, false), color)
}

// A detached sleeve and hand for head pats; the arm itself is not part of the art.
export function mitt() {
  const g = new THREE.Group()
  g.add(
    rod(0.105, 0.13, 0.52, 0x4a342e, 0, -0.38, 0),
    rod(0.15, 0.15, 0.07, milk, 0, -0.1, 0),
    ball(0.135, 0xffe3d3, 0, 0.03, 0)
  )
  return g
}

export function lifebuoy() {
  const group = new THREE.Group()
  group.add(ring(0.242, 0.071, milk))
  for (let i = 0; i < 4; i++) {
    const strap = solid(new THREE.TorusGeometry(0.242, 0.078, 12, 10, 0.58), coral)
    strap.rotation.z = (i * TAU) / 4 + 0.55
    group.add(strap)
  }
  return group
}

export function skiff() {
  const boat = new THREE.Group()
  const hull = new THREE.Shape()
  hull.moveTo(-2.6, 0.15)
  hull.bezierCurveTo(-2.28, -0.62, -1.84, -0.94, -1.33, -0.94)
  hull.lineTo(1.33, -0.94)
  hull.bezierCurveTo(1.84, -0.94, 2.24, -0.64, 2.72, 0.29)
  hull.bezierCurveTo(1.51, -0.08, -1.61, -0.08, -2.6, 0.15)
  const under = solid(relief(hull, 1.4, 0.052), 0x337fb9, 0, -0.184)
  const over = solid(relief(hull, 1.49, 0.042), milk, 0, -0.105)
  over.scale.y = 0.87
  boat.add(under, over)
  boat.add(
    string(
      [
        [-2.59, 0.09, 0.809],
        [-1.58, -0.11, 0.815],
        [0, -0.15, 0.815],
        [1.59, -0.07, 0.816],
        [2.71, 0.22, 0.81],
      ],
      0.06,
      mint
    )
  )
  boat.add(roundBox(4.924, 0.109, 1.58, 0.036, 0xf7b568, 0, -0.079))
  for (const x of [-1.78, -1.26, 1.26, 1.78]) {
    const mark = x === 1.78 ? 0.04 : 0
    boat.add(ring(0.105, 0.033, 0xffbf46, x, -0.415 + mark, 0.802), ball(0.105, navy, x, -0.411 + mark, 0.795))
  }
  for (const x of [-2.32, 2.32]) {
    boat.add(rod(0.078, 0.07, 0.34, navy, x, 0.19, 0.57), ball(0.092, gold, x, 0.38, 0.57))
    boat.add(
      string(
        [
          [x, 0.31, 0.58],
          [x * 0.75, 0.18, 0.96],
          [x * 0.42, -0.15, 0.96],
          [0.12 * Math.sign(x), -0.31, 0.92],
        ],
        0.027,
        gold
      )
    )
  }
  const buoy = lifebuoy()
  buoy.position.set(0, -0.37, 0.944)
  buoy.rotation.z = -0.17
  boat.add(buoy)
  const mast = new THREE.Group()
  mast.position.set(-2.05, 0, -0.58)
  mast.add(rod(0.03, 0.053, 2.23, 0x97755d, 0, 1.12), ball(0.08, gold, 0, 2.29))
  const pennant = new THREE.Shape()
  pennant.moveTo(0, 0)
  pennant.quadraticCurveTo(-0.38, 0.106, -0.87, -0.048)
  pennant.lineTo(-0.64, -0.2)
  pennant.lineTo(-0.84, -0.4)
  pennant.quadraticCurveTo(-0.32, -0.266, 0, -0.38)
  const flag = solid(relief(pennant, 0.025, 0.015), coral, 0, 2.17)
  const m = sugar(starShape(), milk)
  m.scale.setScalar(0.24)
  m.position.set(-0.29, 2.025, 0.051)
  mast.add(flag, m)
  boat.add(mast)
  return boat
}

export function outcrop() {
  const g = new THREE.Group()
  for (let i = 0; i < 19; i++) {
    const a = (i / 19) * TAU,
      b = hash(i + 9)
    const rock = ball(
      0.42 + b * 0.43,
      [0x657ea2, 0x627c9e, 0x92a3b5][i % 3],
      1.62 * Math.cos(a),
      -0.34,
      0.97 * Math.sin(a)
    )
    rock.scale.y = 0.51 + 0.38 * hash(i)
    g.add(rock)
    if (i % 2 === 0)
      g.add(ball(0.225 + b * 0.19, i % 3 ? 0x6ac3ad : 0x4d93a1, 1.13 * Math.cos(a), 0.057, 0.72 * Math.sin(a)))
  }
  return g
}

export function tower() {
  const g = new THREE.Group()
  g.add(outcrop())
  g.add(rod(0.8, 0.97, 0.4, navy, 0, 0.104), rod(0.432, 0.754, 3.37, milk, 0, 1.78))
  for (let i = 0; i < 3; i++) {
    const r = 0.721 - i * 0.0955
    g.add(rod(r - 0.048, r, 0.48, coral, 0, 0.88 + i))
    g.add(roundBox(0.192, 0.313, 0.1, 0.044, navy, 0, 0.541 + i, 0.713 - i * 0.098))
  }
  g.add(rod(0.735, 0.539, 0.236, navy, 0, 3.353), rod(0.768, 0.768, 0.09, milk, 0, 3.489))
  g.add(
    rod(0.49, 0.49, 0.888, 0xffe69d, 0, 3.95),
    rod(0.104, 0.714, 0.533, coral, 0, 4.638),
    ball(0.136, gold, 0, 4.96)
  )
  for (let i = 0; i < 10; i++) {
    const a = (i * TAU) / 10
    g.add(rod(0.018, 0.018, 0.29, navy, Math.sin(a) * 0.741, 3.69, Math.cos(a) * 0.741))
    if (i % 2 === 0) g.add(rod(0.032, 0.032, 0.85, navy, Math.sin(a) * 0.502, 3.969, Math.cos(a) * 0.502))
  }
  for (const [r, h] of [
    [0.74, 3.83],
    [0.687, 4.371],
  ]) {
    const balcony = ring(r, 0.034, navy, 0, h)
    balcony.rotation.x = Math.PI / 2
    g.add(balcony)
  }
  return g
}

export function beacon() {
  const beam = new THREE.CylinderGeometry(2.15, 0.13, 13, 36, 1, true)
  beam.translate(0, 6.5, 0).rotateZ(-Math.PI / 2)
  return new THREE.Mesh(
    beam,
    new THREE.ShaderMaterial({
      vertexShader:
        'varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v; uniform float intensity; void main(){gl_FragColor=vec4(1.,.865,.54, intensity*pow(v.y,1.85));}`,
      uniforms: { intensity: { value: 0.36 } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  )
}

export function pier() {
  const dock = new THREE.Group()
  dock.add(roundBox(5.46, 0.26, 2.69, 0.055, 0x764c55, 0, -0.29))
  for (let i = 0; i < 10; i++) {
    dock.add(
      roundBox(
        0.545,
        0.19,
        2.96 + hash(i) * 0.13,
        0.055,
        [0xffd7a4, 0xfcc28a, 0xebac83][i % 3],
        (i - 4.5) * 0.56,
        -0.095
      )
    )
  }
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 2.46
    for (const z of [1.41, -1.38]) {
      const h = z < 0 ? 0.89 : 0.075
      dock.add(rod(0.164, 0.158, 1.91 + h, 0x785367, x, -0.955 + h * 0.5, z), rod(0.17, 0.17, 0.037, 0xffd796, x, h, z))
      for (let j = 0; j < 3; j++) {
        const tie = ring(0.169, 0.034, milk, x, h - 0.1 - 0.059 * j, z)
        tie.rotation.x = Math.PI / 2
        dock.add(tie)
      }
    }
    if (i !== 2)
      dock.add(
        string(
          [
            [x, 0.744, -1.38],
            [x + 1.23, 0.414, -1.38],
            [x + 2.46, 0.744, -1.38],
          ],
          0.045
        )
      )
  }
  const buoy = lifebuoy()
  buoy.position.set(-1.19, -0.31, 1.58)
  buoy.scale.setScalar(1.24)
  dock.add(buoy)
  return dock
}

export function parasol() {
  const group = new THREE.Group()
  group.add(rod(0.034, 0.034, 2.35, gold, 0, 1.17), ball(0.108, gold, 0, 2.45))
  group.add(
    string(
      [
        [0, 0.17, 0],
        [0, -0.041, 0],
        [-0.156, -0.163, 0],
        [-0.336, -0.103, 0],
        [-0.363, 0.04, 0],
      ],
      0.063,
      coral
    )
  )
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12
    const panel = solid(
      new THREE.SphereGeometry(2.51, 8, 9, a, TAU / 12, 0, 1.36),
      i % 2 === 0 ? milk : 0x62c3ea,
      0,
      1.457
    )
    panel.scale.y = 0.369
    group.add(panel)
    const px = -Math.cos(a),
      pz = Math.sin(a)
    group.add(
      string(
        [
          [0, 2.375, 0],
          [px * 1.37, 2.235, pz * 1.37],
          [px * 2.16, 1.949, pz * 2.16],
          [px * 2.458, 1.654, pz * 2.458],
        ],
        0.019,
        0xffdfaa
      )
    )
    group.add(ball(0.06, gold, px * 2.46, 1.633, pz * 2.46))
  }
  return group
}

export function timepiece() {
  const clock = new THREE.Group()
  const dial = rod(0.987, 0.987, 0.071, 0x28487b)
  dial.rotation.x = Math.PI / 2
  clock.add(
    dial,
    ring(1, 0.046, gold),
    ring(0.948, 0.012, 0xffefd3, 0, 0, 0.036),
    ring(0.69, 0.008, 0x62a8bc, 0, 0, 0.044)
  )
  const marks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), paint(0xfbd28b), 60)
  const tag = new THREE.Object3D()
  for (let i = 0; i < 60; i++) {
    const a = (i * TAU) / 60,
      main = i % 5 === 0
    const r = main ? 0.835 : 0.887
    tag.scale.set(main ? 0.028 : 0.011, main ? 0.138 : 0.048, 0.022)
    tag.rotation.z = -a
    tag.position.set(r * Math.sin(a), r * Math.cos(a), 0.048)
    tag.updateMatrix()
    marks.setMatrixAt(i, tag.matrix)
    if (main) clock.add(ball(0.021, milk, 0.728 * Math.sin(a), 0.728 * Math.cos(a), 0.057))
  }
  clock.add(marks)
  for (let i = 0; i < 4; i++) {
    const a = ((0.5 + i) * TAU) / 4
    const star = sugar(starShape(4, 0.34), milk)
    star.scale.setScalar(0.093)
    star.position.set(0.56 * Math.sin(a), 0.56 * Math.cos(a), 0.062)
    clock.add(star)
  }
  return clock
}

export function hand(hour: boolean) {
  const g = new THREE.Group()
  const c = hour ? 0x72dcff : 0xffbf5b
  g.add(roundBox(0.047, 1.015, 0.04, 0.017, c, 0, 0.34), ring(0.055, 0.022, c, 0, 0.826), ball(0.082, milk))
  return g
}

export function note() {
  const g = new THREE.Group()
  const foot = ball(0.22, gold, -0.12, -0.275)
  foot.scale.y = 0.71
  foot.rotation.z = 0.51
  g.add(foot, rod(0.045, 0.045, 0.78, gold, 0.043, 0.116))
  g.add(
    string(
      [
        [0.042, 0.48, 0],
        [0.169, 0.394, 0],
        [0.301, 0.322, 0],
        [0.343, 0.165, 0],
      ],
      0.062,
      gold
    )
  )
  return g
}

export function key() {
  const g = new THREE.Group()
  g.add(roundBox(1.01, 0.42, 3.11, 0.093, milk, 0, -0.21), roundBox(0.993, 0.1, 3.12, 0.034, gold, 0, -0.359))
  g.add(roundBox(0.57, 0.39, 1.44, 0.06, 0x423b7b, 0.45, 0.065, -0.872))
  return g
}

export function envelope() {
  const g = new THREE.Group()
  g.add(roundBox(1.34, 0.938, 0.112, 0.05, 0xffdcb9))
  const flap = new THREE.Shape()
  flap.moveTo(-0.604, 0.42)
  flap.lineTo(0.604, 0.42)
  flap.lineTo(0.014, -0.1)
  flap.lineTo(-0.014, -0.1)
  flap.closePath()
  g.add(solid(relief(flap, 0.048, 0.028), milk, 0, 0, 0.09))
  const seal = sugar(heartShape(), coral)
  seal.scale.setScalar(0.329)
  seal.position.set(0, -0.08, 0.18)
  g.add(seal)
  return g
}

export function frame(map: THREE.Texture) {
  const g = new THREE.Group()
  g.add(roundBox(1.57, 1.261, 0.038, 0.016, milk))
  g.add(solid(new THREE.PlaneGeometry(1.43, 0.961), new THREE.MeshBasicMaterial({ map }), 0, 0.064, 0.023))
  const heart = sugar(heartShape(), coral)
  heart.scale.setScalar(0.11)
  heart.rotation.z = -0.21
  heart.position.set(0.61, -0.523, 0.04)
  g.add(heart)
  return g
}
