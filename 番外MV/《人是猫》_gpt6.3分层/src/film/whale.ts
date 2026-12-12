import { at, clamp, dot, heart, line, navy, oval, rad, shape, star, TAU, beat, wash, type Pen } from './ink'
import binding from './rig.json'
import type { Stage } from './stage'

type Expression = 'bright' | 'wink' | 'sleep' | 'joy' | 'star' | 'love' | 'sly' | 'dizzy' | 'shock' | 'worry' | 'grump'
type Action = 'cover' | 'point' | 'paw' | 'groove' | 'wave' | 'proud' | 'hold' | 'walk' | 'sneak' | 'hop' | 'sleep' | 'stretch' | 'idle'
export type Girl = {
  action?: Action; mood?: Expression; cat?: boolean; gloves?: boolean; mouth?: number
  angle?: number; flip?: number; shadow?: number; outline?: boolean; phase?: number
  look?: number; alpha?: number; ears?: number
}
type Piece = keyof typeof binding.art
type Link = keyof typeof binding.chains
type Angles = [number, number, number]

function part(c: Pen, image: HTMLImageElement, piece: Piece) {
  const [x, y, w, h, l, t] = binding.art[piece]
  c.drawImage(image, x, y, w, h, l, t, w, h)
}

// Angles are absolute in screen space. Each pivot follows the previous tip,
// using the lengths in the project's bind file rather than stretching a limb.
function limb(c: Pen, image: HTMLImageElement, name: Link, pose: Angles) {
  const { root, joint, end: wrist, tip } = binding.chains[name]
  const nodes = [root, joint, wrist, tip]
  const parts = ['upper', 'lower', 'end']
  let [x, y] = root
  for (let i = 0; i < 3; i++) {
    const [u, v] = nodes[i]
    const dx = nodes[i + 1][0] - u, dy = nodes[i + 1][1] - v
    const length = Math.hypot(dx, dy)
    const a = rad(name.endsWith('R') ? 180 - pose[i] : pose[i])
    at(c, x, y, a - Math.atan2(dy, dx), 1, () => {
      c.translate(-u, -v)
      part(c, image, `${name}_${parts[i]}` as Piece)
    })
    x += length * Math.cos(a)
    y += length * Math.sin(a)
  }
  return { x, y }
}

function ear(c: Pen, px: number, py: number, mirror: number, tilt: number, size: number, outline: boolean) {
  at(c, px, py, tilt, size, () => {
    c.scale(mirror, 1)
    const edge = 'M-54 19 C-95 -22 -124 -119 -108 -193 Q-105 -206 -90 -201 C-42 -189 38 -139 68 -68 L30 36 Z'
    if (outline) shape(c, edge, '#fffdf7', '#fffdf7', 21)
    shape(c, edge, wash(c, '#233466', '#435dac', -180, -24), '#182244', 5)
    shape(c, 'M-65 -43 Q-98 -95 -92 -177 Q-24 -142 15 -77 Z', wash(c, '#ee94ae', '#ffd7ce', -170, -52), '#17234c', 4)
    shape(c, 'M-64 -31 Q-79 -67 -79 -109 L-55 -90 Q-63 -117 -55 -138 Q-25 -124 -14 -101 L-14 -121 Q16 -92 27 -69 L6 -30 Z', '#fff7f4', '#495486', 2.7)
    shape(c, 'M-103 -176 L-104 -141 L-97 -157 Z M-94 -189 Q-64 -183 -31 -152 Q-67 -178 -94 -180Z', '#647ccd')
  })
}

function mitten(c: Pen, x: number, y: number, a: number, size: number) {
  at(c, x, y, a, size, () => {
    const glove = 'M-65 18 C-91 -2 -88 -49 -61 -47 Q-52 -49 -45 -33 C-55 -66 -38 -87 -20 -80 Q-4 -76 -3 -52 C0 -89 29 -94 43 -73 Q52 -59 44 -34 C60 -62 85 -43 83 -18 Q83 2 67 19 Q76 49 49 67 C34 77 12 79 -6 76 Q-70 77 -65 18Z'
    shape(c, glove, '#dce0f7', '#20294e', 5)
    shape(c, 'M-63 16 C-84 2 -86 -46 -61 -44 Q-50 -44 -41 -22 C-50 -59 -39 -83 -19 -76 Q-6 -70 -2 -43 C2 -80 22 -87 38 -71 Q49 -59 40 -22 C60 -59 82 -39 80 -19 Q80 0 61 16 Q65 32 55 45 Q38 65 0 64 Q-58 64 -63 16Z', '#fffdf6')
    shape(c, 'M-33 17 Q-19 -8 0 -10 Q16 -11 32 15 C49 41 31 53 10 46 Q0 42 -10 46 C-32 52 -50 40 -33 17Z', wash(c, '#fc899e', '#ffb8bf', -4, 48), '#e88094', 2)
    for (const side of [1, -1]) {
      oval(c, side * 22, -44, 14, 20, '#ffa6b6', side * 0.17, '#f4899e', 1.8)
      oval(c, side * 55, -13, 12, 17, '#ffa6b6', side * 0.42, '#f4899e', 1.8)
      oval(c, side * 22 - 3, -52, 5, 3, '#ffe0dc', -0.5)
    }
    oval(c, -16, 13, 8, 4, '#ffd3d2', -0.8)
  })
}

function point(c: Pen, x: number, y: number, direction: number, angle: number) {
  at(c, x, y, 0, 1, () => {
    c.scale(direction, 1)
    c.rotate(rad(angle))
    shape(c, 'M-17 -34 Q-22 -48 -7 -43 L7 -46 Q20 -43 10 -27 Q23 -22 16 -11 Q23 3 14 9 Q22 20 10 30 Q20 47 1 43 L-18 40 Q-7 5 -17 -34Z', wash(c, '#fffefb', '#c9cae4', -35, 38), '#333458', 2.5)
    line(c, 'M-10 -28 L0 -27 M-7 13 L0 12 M-6 31 L1 27', '#aba4c2', 3)
    c.translate(20, 0)
    c.scale(1.08, 1.08)
    shape(c, 'M-10 -16 Q0 -25 19 -24 L76 -23 Q91 -18 79 -9 L45 -5 Q52 1 46 6 Q51 11 42 17 Q44 31 22 28 L-9 19Z', '#ffede5', '#8b6070', 2.7)
    line(c, 'M45 -5 Q26 -4 30 4 L46 6 M42 17 L30 14', '#d58f95', 2)
  })
}

// With elbows bent right back the source sleeves expose their flat cut edge.
// The costume has a continuous puff sleeve sewn between the same three joints.
function pawSleeve(c: Pen, side: number, hand: Angles) {
  const { root, joint, end } = side < 0 ? binding.chains.arm_R : binding.chains.arm_L
  const len = Math.hypot(joint[0] - root[0], joint[1] - root[1])
  const fore = Math.hypot(end[0] - joint[0], end[1] - joint[1])
  const a = rad(hand[0]), b = rad(hand[1])
  at(c, root[0], root[1], 0, 1, () => {
    c.scale(side, 1)
    at(c, 0, 0, a, 1, () => {
      shape(c, 'M-16 9 Q-26 -38 17 -43 Q42 -47 58 -31 Q90 -39 103 -9 C116 30 88 53 57 42 Q33 48 13 36 Q-8 31 -16 9Z', wash(c, '#414c8e', '#22274e', -45, 46), '#1b2041', 2)
      shape(c, 'M-14 -2 Q-10 -34 17 -33 L7 -29 Q20 -30 32 -21 Q11 -21 2 -5 L3 -17Z M40 -33 Q66 -36 79 -20 Q56 -29 40 -5 Q40 -20 57 -28Z', '#505fa3')
      shape(c, 'M-4 17 Q19 38 43 20 L36 31 Q57 23 69 6 Q83 -2 96 13 Q83 48 49 37 Q8 42 -4 17Z', '#262c57')
      star(c, 20, 19, 7, '#ffdb8b', -a)
      dot(c, 28, 23, 1.6, '#ffdb8b')
    })
    at(c, Math.cos(a) * len, Math.sin(a) * len, b, 1, () => {
      shape(c, 'M-22 -11 Q-5 -36 24 -34 L69 -40 L76 35 L19 32 Q-18 34 -24 12', wash(c, '#383f77', '#2a3059', -30, 29))
      line(c, 'M9 -20 Q27 -16 27 -31 M10 24 Q28 17 35 28', '#1f264e', 3)
      line(c, 'M34 -32 Q44 -4 36 32', '#c2a166', 1.8)
      star(c, 40, 2, 8, '#f3d38c')
    })
  })
  return { x: root[0] + side * (len * Math.cos(a) + fore * Math.cos(b)), y: root[1] + len * Math.sin(a) + fore * Math.sin(b) }
}

function face(c: Pen, image: HTMLImageElement, t: number, o: Girl) {
  const mood = o.mood ?? 'bright'
  const cat = o.cat !== false
  const blink = o.action === 'cover' ? 1 : clamp(Math.abs((t + 0.47) % 3.69 - 3.32) / 0.093)
  const eyeInk = '#352139'
  for (const side of [-1, 1]) {
    const l = side < 0, x = l ? 364 : 501, y = l ? 377 : 362
    const smile = mood === 'joy' || (mood === 'wink' && !l)
    const closed = mood === 'sleep' || mood === 'sly' || smile || blink < 0.18
    at(c, x, y, -0.12, 1, () => {
      if (closed) {
        c.scale(side, 1)
        const path = smile
          ? 'M-32 12 Q-6 -29 33 3 L42 -2 L38 6 L48 5 L37 14 Q-2 -6 -32 16Z'
          : 'M-32 1 Q8 18 36 -4 L42 -11 L42 -4 L50 -6 Q27 27 -32 7Z'
        shape(c, path, eyeInk, eyeInk, 2)
        if (smile) line(c, 'M32 9 L39 18', eyeInk, 4)
      } else if (mood === 'dizzy') {
        line(c, 'M-1 2 Q-12 -2 -6 -9 C7 -22 25 -4 13 11 C-9 36 -40 -2 -22 -20 C-4 -42 33 -31 33 8', eyeInk, 6)
      } else if (mood === 'love') {
        heart(c, 0, 3, 35, '#ff668c', side * 0.1, '#913b59')
      } else {
        const open = (mood === 'grump' ? 0.63 : 1) * blink
        c.save()
        c.rotate(0.12)
        c.translate(o.look || 0, 0)
        c.scale(mood === 'shock' ? 1.09 : 1, open)
        c.translate(-x, -y)
        part(c, image, l ? 'eye_R' : 'eye_L')
        const ix = l ? 374 : 498, iy = l ? 383 : 369
        if (mood === 'star') {
          star(c, ix, iy, 30 + Math.sin(t * 13) * 2, '#fff380', 0.08, '#ffca36', 2)
        } else if (mood !== 'grump') {
          star(c, ix + 9, iy - 5, 8, '#fffef8', 0.04)
          dot(c, ix - 10, iy + 13, 3, '#d2fbff')
        }
        c.restore()
        if (mood === 'grump' || mood === 'worry') {
          c.save()
          c.scale(side, 1)
          c.rotate(mood === 'grump' ? -0.24 : 0.27)
          line(c, 'M-29 -35 Q-5 -47 25 -41', '#563547', 5)
          c.restore()
        }
      }
    })
    at(c, l ? 369 : 507, l ? 423 : 408, -0.12, 1, () => {
      oval(c, 0, 0, 21, 10, '#ff82942c')
      line(c, 'M-10 -3 l-4 8 M0 -4 l-4 8 M10 -4 l-4 8', '#f7949d', 2.5)
      if (cat) {
        c.scale(side, 1)
        line(c, 'M20 -4 l27 -3 M20 4 l24 7', '#894c5e', 3)
      }
    })
  }
  const m = clamp(o.mouth ?? (mood === 'wink' || mood === 'joy' ? 0.88 : 0))
  at(c, 434, 427, -0.11, 1, () => {
    const serious = mood === 'grump' || mood === 'worry'
    if (m < 0.12) {
      const d = serious ? 'M-12 6 Q0 -4 12 6' : cat || mood === 'sly'
        ? 'M-16 0 Q-12 12 0 3 Q12 11 16 0' : 'M-12 1 Q0 11 12 1'
      line(c, d, '#643748', 3)
    } else if (mood === 'shock' || mood === 'sleep' || mood === 'dizzy' || m < 0.27) {
      oval(c, 0, 4, 7 + m * 5, 3 + m * 15, '#9f415b', 0, '#60293e', 2)
      oval(c, 0, 4 + 9 * m, 6, 2 + m * 2, '#fd92a1')
    } else {
      c.scale(0.75 + m * 0.32, 0.32 + m * 0.74)
      const lips = new Path2D('M-20 -4 Q-9 2 0 -5 Q10 1 20 -6 C21 30 -17 34 -20 -4Z')
      shape(c, lips, '#993952', '#56253a', 3.2)
      c.clip(lips)
      oval(c, 0, 24, 18, 14, '#ff92a6')
      if (cat) shape(c, 'M7 -5 L12 5 L17 -6Z', '#fff')
    }
  })
}

function arms(action: Action, side: number, s: number, b: number): Angles {
  switch (action) {
    case 'cover': return side < 0 ? [49, -44 + s * 4, -89] : [7, -81 + s * 4, -87]
    case 'point': return side < 0 ? [-24, -42 - s * 4, -24] : [59, 41, 22]
    case 'paw': return [29 + side * s * 27, -61 + side * s * 25, -90]
    case 'groove': return [54 + side * s * 14, -94 + side * s * 20, -90]
    case 'wave': return side < 0 ? [12, -105 + 25 * s, -81] : [56, 62, 45]
    case 'proud': return [32, 120, 155]
    case 'hold': return [85, 167, 161]
    case 'walk': return [65 + s * side * 21, 75 + s * side * 42, 66 + s * side * 42]
    case 'sneak': return [56 + s * side * 23, -35 + s * side * 38, 22]
    case 'hop': return [-13 - b * 38, -46 - b * 31, -48 - b * 28]
    case 'sleep': return [71, 154, 153]
    case 'stretch': return [-32 - b * 42, -62 - b * 27, -75 - b * 22]
    default: return [53 + s * 4, 59 + s * 5, 35]
  }
}

export function drawGirl(c: Pen, art: Stage['art'], t: number, o: Girl) {
  const action = o.action ?? 'idle'
  const phase = o.phase ?? t / beat
  const swing = Math.sin(phase * Math.PI)
  const jump = Math.sin(phase * Math.PI) ** 2
  const isCover = action === 'cover'
  const isWalk = action === 'walk' || action === 'sneak'
  const cat = o.cat !== false
  const glove = o.gloves ?? (['cover', 'groove', 'paw', 'hop', 'sneak'].includes(action) && cat)
  const earSize = o.ears ?? (cat ? 1 : 0)
  for (const side of [-1, 1]) {
    const walk = isWalk ? 31 * side * swing : 0
    const kick = action === 'hop' ? 22 * jump + 15 : action === 'groove' ? 12 + side * swing * 12 : 0
    limb(c, art.whale, side < 0 ? 'leg_R' : 'leg_L', [88 - walk - kick, 90 - walk + kick * 0.6, 90 - walk * 0.4])
  }
  if (o.outline) c.drawImage(art.edge, 89, 7)
  if (earSize) {
    const tw = 0.035 * Math.sin(t * 5.5) + Math.pow(Math.max(0, Math.sin(t * 3.8)), 18) * 0.11
    ear(c, 322, 209, 1, -0.07 - tw, earSize, !!o.outline)
    ear(c, 543, 185, -1, 0.1 + tw * 0.8, earSize, !!o.outline)
  }
  part(c, art.whale, 'body')
  face(c, art.whale, t, o)
  for (const side of [-1, 1]) {
    const l = side < 0, hand = arms(action, side, swing, jump)
    const points = action === 'point' && l
    const mittenOn = glove && !points
    const { x, y } = mittenOn || points ? pawSleeve(c, side, hand) : limb(c, art.whale, l ? 'arm_R' : 'arm_L', hand)
    if (points) point(c, x, y, side, hand[2])
    if (mittenOn) {
      const a = (l ? -0.3 : 0.29) + swing * (isCover ? 0.05 : 0.16)
      mitten(c, x + 41 * Math.sin(a), y - 43 * Math.cos(a), a, isCover ? 1.07 : 0.83)
    }
  }
  if (o.mood === 'worry') {
    at(c, 569, 349 + (t % 1) * 12, -0.2, 1, () =>
      shape(c, 'M0 -22 C-38 21 33 24 0 -22 Z', '#90d8ff', navy, 2))
  }
  if (action === 'sleep') {
    const r = 8 + 10 * (1 - Math.cos(t * TAU * 0.45))
    oval(c, 421 - r * 0.7, 408 - r * 0.7, r, r * 1.14, '#d3f6ffac', -0.8, '#f4fcff', 2)
    dot(c, 421 - r, 408 - r * 1.25, 3, '#fff')
  }
}

// The registration point sits between the eyes and mouth, not at the feet.
export function girl(stage: Stage, t: number, x: number, y: number, scale: number, o: Girl = {}) {
  stage.cel('whale', 968, 1220, {
    x, y, scale, pivotX: 464, pivotY: 467, angle: o.angle, flip: o.flip,
    shadow: o.shadow, alpha: o.alpha,
  }, c => {
    c.translate(24, 77)
    drawGirl(c, stage.art, t, o)
  })
}