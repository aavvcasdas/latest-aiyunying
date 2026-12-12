import { Vector3 } from 'three'
import { bindBetween, cos, group, mix, rad, sin, type Parent } from './clay'
import { makeArm, makeFrock, makeHat, makeLeg, makeShades, whaleTail } from './costume'
import { makeFace, type Expression, type Mouth } from './face'
import { makeCatEar, makeCurl, makeHeadband, makeLocks, makeLongHair, sprout } from './hair'

export type Hand = [number, number, number, number]
export type Gesture = 'paws' | 'dance' | 'walk' | 'reach' | 'sleep' | 'point' | 'taDa' | 'bowl' | 'wonder' | 'hug' | 'salute' | 'run' | 'rest'
export interface Acting {
  time: number
  beat: number
  pose?: Gesture
  eyes?: Expression
  lips?: Mouth
  voice?: number
  cat?: number
  headTilt?: number
  yaw?: number
  pitch?: number
  gaze?: number
  shades?: boolean
  hat?: boolean
  left?: Hand
  right?: Hand
  mitts?: boolean
  jump?: number
}

function handAt(motion: Gesture, s: number, a: number, b: number): Hand {
  switch (motion) {
    case 'paws': return s === 1 ? [111 + a * 6, -59 + b * 4, 106, -22 - b * 7] : [-75 - b * 5, -95 + a * 6, 118, 20 - a * 6]
    case 'point': return s === -1 ? [-176, -62 + 13 * b, 48, 75 - 6 * b] : [73, -141, 45, -136]
    case 'taDa': return [s * (130 + a * 6), -57 + 21 * b, 78, -s * (35 + a * 10)]
    case 'dance': return [s * (64 - 28 * a * s), -83 + b * 17 * s, 113, -s * 19 + 21 * a]
    case 'sleep': return [s * 38, -68 + 6 * a, 105, -s * 10]
    case 'walk': return [s * (77 + a * 12), -182 + 7 * b, 20 + s * 68 * a, s * -156]
    case 'run': return [s * (71 + a * 11), -110 - 40 * a * s, 50 + a * s * 56, s * (62 - a * 50)]
    case 'reach': return s === 1 ? [147, -111 + 3 * b, 56, -70] : [-60, -137, 64, 40]
    case 'bowl': return [s * 36, -126 + 3 * a, 119, s * 52]
    case 'hug': return [s * 58, -146, 149, s * 64]
    case 'wonder': return s === -1 ? [-27, -73, 105, -32] : [52, -136, 63, 90]
    case 'salute': return s === 1 ? [82, 9, 102, 72] : [-82, -170, 4, 155]
    default: return [s * 98, -164, 47, -s * 112]
  }
}

export function makeWhale(scene: Parent) {
  const root = group(scene)
  const gown = makeFrock(root)
  const tail = whaleTail(root)
  const head = group(root)
  const face = makeFace(head)
  makeLocks(head)
  makeHeadband(head)
  const tuft = sprout(head)
  const hat = makeHat(head, .93)
  hat.position.set(-38, 111, 42)
  hat.rotation.z = .29
  const glasses = makeShades(head)
  glasses.position.set(0, -16, 104)
  const sides = [-1, 1].map(s => ({
    s, arm: makeArm(root, s), leg: makeLeg(root, s),
    hair: makeLongHair(root, s), curl: makeCurl(head, s), ear: makeCatEar(head, s),
  }))

  function pose(o: Acting) {
    const { time: t, beat: b, pose: act = 'rest', eyes = 'happy', lips = 'cat', headTilt = 0, cat = 0 } = o
    const a = sin(b * Math.PI), c = cos(b * Math.PI), step = sin(b * Math.PI * 2)
    hat.visible = !!o.hat
    glasses.visible = !!o.shades
    const blinking = (t + .15) % 3.64 > 3.51 || (t + .84) % 7.28 > 7.17
    const blink = blinking && ['shine', 'happy', 'soft', 'proud'].includes(eyes)
    face(blink ? 'sleep' : eyes, lips, o.voice ?? .85, o.gaze ?? 0)
    head.rotation.set(rad(o.pitch ?? 0), rad(o.yaw ?? 0), rad(headTilt), 'ZXY')
    head.position.y = -4 + sin(t * 3) * 1.2 + (act === 'dance' ? 2.6 * step : 0)
    gown.rotation.z = rad(2 * a)
    tuft.rotation.z = -.11 * sin(t * 3.5) - head.rotation.z * .6
    tail.rotation.z = -.025 + .17 * sin(t * 3) + .09 * c
    for (const { s, arm, leg, hair, ear, curl } of sides) {
      hair.rotation.z = (.043 + .018 * s) * sin(3.5 * t + s) + .26 * head.rotation.z
      curl.rotation.z = .055 * sin(3.8 * t + s) - head.rotation.z * .29
      leg.visible = act !== 'sleep' || cat !== 0
      ear.visible = cat > .01
      ear.scale.setScalar(cat)
      ear.rotation.z = -s * (.018 + .044 * c + .16 * Math.pow(Math.max(0, sin(5.4 * t + s)), 16))
      const running = act === 'walk' || act === 'run'
      const stride = running ? (act === 'run' ? .63 : .35) * a * s : .12 * a
      leg.rotation.z = .08 * s + stride + (o.jump ?? 0) * s * (s > 0 ? .67 : .19)
      leg.rotation.x = running ? -.28 * s * c : .07 * s
      leg.position.y = -221 + (running ? 17 * Math.max(0, s * c) : 0)
      const custom = s < 0 ? o.left : o.right
      const [x, y, z, angle] = custom ?? handAt(act, s, a, c)
      const elbow = new Vector3(mix(57 * s, x, .55) + s * (Math.abs(x) > 127 ? 0 : 19), mix(-99, y, .44) - (y < -143 || Math.abs(x) > 128 ? 5 : 42), 12 + z * .46)
      const start = new Vector3(s * 48, -96, 5)
      const end = new Vector3(x, y, z)
      arm.hand.position.copy(end)
      arm.hand.rotation.set(-.04 + .055 * a * s, .12 * s + .05 * a, rad(angle))
      const paw = o.mitts ?? (act === 'paws' || act === 'dance' || act === 'taDa')
      arm.paw.visible = paw
      arm.plain.visible = !paw
      arm.pointer.visible = act === 'point' && s === -1
      bindBetween(arm.upper, start, elbow, 47)
      bindBetween(arm.lower, elbow, end, paw ? 63 : 56)
    }
  }
  return { root, pose }
}

export type Whale = ReturnType<typeof makeWhale>