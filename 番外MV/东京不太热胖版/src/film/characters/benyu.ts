import {
  PI,
  TAU,
  bake,
  ball,
  cos,
  cushion,
  cylinder,
  fade,
  glowClay,
  grid,
  group,
  ink,
  mesh,
  mix,
  rad,
  ring,
  sheet,
  sin,
  type Parent,
} from '../clay'

export type BenyuMood = 'neutral' | 'smile' | 'soft' | 'happy' | 'sleep' | 'gasp'

export interface BenyuActing {
  time: number
  beat: number
  mood?: BenyuMood
  bowl?: boolean
  bowlGlow?: boolean
  tailSpeed?: number
  tilt?: number
  yaw?: number
}

function makeBenyuFace(body: Parent) {
  const tex = sheet(512, 320)
  const c = tex.ctx

  const patch = grid(22, 16, (u, v) => {
    const a = (u - 0.5) * 1.15
    const b = (v - 0.5) * 0.72
    const x = 108.5 * sin(a) * cos(b)
    const y = 8 + 78.5 * sin(b)
    const z = 90.5 * cos(a) * cos(b)
    return [x, y, z]
  })
  mesh(body, patch, '#ffffff', 0, ink(tex.map, true, true))

  let lastKey = ''
  return (mood: BenyuMood, blink: boolean) => {
    const key = `${mood}|${blink ? 1 : 0}`
    if (key === lastKey) return
    lastKey = key

    c.clearRect(0, 0, 512, 320)
    c.save()
    c.translate(256, 165)

    // Rosy soft cheeks matching benyu.png
    for (const s of [-1, 1]) {
      c.fillStyle = 'rgba(232, 134, 198, 0.78)'
      c.beginPath()
      c.ellipse(s * 96, 36, 26, 14, 0, 0, TAU)
      c.fill()
    }

    const eyeMood = blink && mood !== 'sleep' && mood !== 'smile' ? 'sleep' : mood
    c.strokeStyle = '#152052'
    c.fillStyle = '#152052'
    c.lineCap = 'round'
    c.lineJoin = 'round'

    for (const s of [-1, 1]) {
      c.save()
      c.translate(s * 74, -4)
      if (eyeMood === 'smile' || eyeMood === 'happy') {
        c.lineWidth = 10
        c.beginPath()
        c.arc(0, 6, 20, PI * 1.12, PI * 1.88)
        c.stroke()
      } else if (eyeMood === 'sleep') {
        c.lineWidth = 9
        c.beginPath()
        c.arc(0, -4, 18, PI * 0.12, PI * 0.88)
        c.stroke()
      } else {
        // Big expressive round whale eyes with lash tick matching benyu.png!
        c.beginPath()
        c.ellipse(0, 0, 21, eyeMood === 'gasp' ? 24 : 20, 0, 0, TAU)
        c.fill()
        // Outer cute eyelash flick
        c.lineWidth = 7
        c.beginPath()
        c.moveTo(s * 16, -12)
        c.lineTo(s * 30, -24)
        c.stroke()
        // Bright catchlight
        c.fillStyle = '#ffffff'
        c.beginPath()
        c.arc(-s * 6, -7, 7, 0, TAU)
        c.fill()
        c.beginPath()
        c.arc(s * 7, 7, 3.2, 0, TAU)
        c.fill()
        c.fillStyle = '#152052'
      }
      c.restore()
    }

    // Sweet small curved mouth
    c.lineWidth = 8.5
    c.beginPath()
    if (mood === 'gasp') {
      c.fillStyle = '#e56f90'
      c.ellipse(0, 36, 11, 13, 0, 0, TAU)
      c.fill()
      c.stroke()
    } else if (mood === 'soft') {
      c.moveTo(-14, 34)
      c.quadraticCurveTo(0, 42, 14, 34)
      c.stroke()
    } else {
      c.moveTo(-18, 30)
      c.quadraticCurveTo(0, 48, 18, 30)
      c.stroke()
    }

    c.restore()
    tex.map.needsUpdate = true
  }
}

export function makeBenyu(scene: Parent) {
  const root = group(scene)
  const body = group(root)

  // Plump rounded sky-blue whale body matching benyu.png & benyu.ts
  ball(body, fade('#3553e8', '#83a8ff', -66, 78), 0, 8, 0, 106, 76, 88, 0.34, 32)

  // Pale striped lavender-white belly
  ball(body, fade('#dfeaff', '#f7faff', -66, -12), 0, -40, 14, 88, 34, 72, 0.22, 24)
  for (let i = -1; i <= 1; i++) {
    ball(body, '#c3d5fa', i * 18, -50 + Math.abs(i) * 4, 68, 22, 2.8, 4, 0.1, 10)
  }
  bake(body)

  // Dynamic expressive Canvas2D face
  const setFace = makeBenyuFace(body)

  // Articulated side flippers
  const flippers = [-1, 1].map((s) => {
    const f = group(body, s * 84, -22, 28)
    ball(f, '#3758eb', s * 14, -4, 6, 30, 14, 18, 0.32, 16)
    f.rotation.z = -s * 0.35
    bake(f)
    return { s, f }
  })

  // Articulated wagging forked whale tail
  const tail = group(body, 0, 6, -82)
  ball(tail, '#3452df', 0, 12, -22, 24, 20, 34, 0.32, 16)
  for (const s of [-1, 1]) {
    const lobe = group(tail, s * 6, 34, -42)
    lobe.scale.x = s
    lobe.rotation.x = -0.28
    cushion(
      lobe,
      fade('#2d49d4', '#5678f6', 0, 44),
      [
        [0, 0],
        [4, 22],
        [24, 44],
        [44, 36],
        [34, 14],
        [14, 2],
      ],
      10,
      0,
      0,
      0,
      0.34
    )
  }
  bake(tail)

  // Iconic blue ceramic rice bowl + steaming fluffy white rice
  const bowlGroup = group(body, 0, -42, 82)
  const bowlGeo = grid(28, 10, (u, v) => {
    const a = u * TAU
    const r = mix(22, 46, Math.pow(v, 0.65))
    return [sin(a) * r, -24 + v * 32, cos(a) * r]
  })
  mesh(bowlGroup, bowlGeo, fade('#2f58e0', '#6997ff', -24, 8), 0.56)
  ring(bowlGroup, '#eef7ff', 0, 8, 0, 46, 3, 0.62, true)
  cylinder(bowlGroup, '#2d4fcf', 0, -27, 0, 22, 20, 6, 0.45, 20)
  ball(bowlGroup, '#fffef9', 0, 10, 0, 42, 20, 40, 0.14, 18)
  bake(bowlGroup)

  // Warm healing golden lantern aura inside bowl (for the Epilogue!)
  const bowlAura = ball(bowlGroup, '#ffd68a', 0, 18, 0, 48, 28, 46, 0.6, 16, glowClay)
  bowlAura.visible = false

  function pose(o: BenyuActing) {
    const {
      time: t,
      beat: b,
      mood = 'smile',
      bowl = true,
      bowlGlow = false,
      tailSpeed = 1,
      tilt = 0,
      yaw = 0,
    } = o

    const blink = (t + 0.7) % 3.9 > 3.77
    setFace(mood, blink)

    bowlGroup.visible = bowl
    bowlAura.visible = bowl && bowlGlow
    if (bowlAura.visible) {
      const pulse = 0.88 + 0.14 * sin(t * 3.2)
      bowlAura.scale.setScalar(pulse)
    }

    body.position.y = sin(t * 2.8 + b * 0.4) * 6
    body.rotation.set(0, rad(yaw), rad(tilt + sin(t * 2.2) * 3.5), 'ZXY')
    tail.rotation.y = sin(t * 5.2 * tailSpeed) * 0.28
    tail.rotation.x = 0.08 * cos(t * 4.0 * tailSpeed)

    for (const { s, f } of flippers) {
      f.rotation.z = -s * (bowl ? 0.18 : 0.35 + sin(t * 4.5) * 0.18)
      f.rotation.y = s * (bowl ? 0.45 : 0.05)
    }
  }

  return { root, pose }
}

export type BenyuRig = ReturnType<typeof makeBenyu>
