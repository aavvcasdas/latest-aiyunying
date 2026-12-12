import frames from './frames.json'
import pixels from './assets/players.png'
import { alpha, box, canvas, cos, floor, line, mod, oval, pen, poly, round, sin, sparkle, type Pen, type Point } from './paint'
import { beat } from './score'

type Name = 'w' | 'c'
type Action = 'side' | 'walk' | 'idle' | 'hop' | 'nod' | 'shake' | 'sad' | 'bow' | 'wave' | 'eat' | 'point' | 'shiver' | 'surprise' | 'spin' | 'sway' | 'curtsy' | 'lookaround' | 'read' | 'tilt' | 'big_idle' | 'big_point' | 'big_blink' | 'big_wave'
export type Acting = {
  pose?: Action
  dir?: 1 | -1
  frame?: number
  pace?: number
  lean?: number
  head?: number
  arm?: number
  shut?: boolean
  blush?: number
  tear?: number
  shadow?: number
  aura?: string
  tint?: string
  alpha?: number
}
export type Marks = { hand: Point; eye: Point; heart: Point; feet: Point }
type Cut = HTMLCanvasElement
const cels = new Map<string, Cut[]>()
const silhouettes = new Map<Cut, Cut>()
let prepared: Promise<void> | undefined

function snip(src: Cut, points: number[]) {
  const dst = canvas(src.width, src.height), g = pen(dst)
  poly(g, points, '#fff')
  g.globalCompositeOperation = 'source-in'
  g.drawImage(src, 0, 0)
  const from = pen(src)
  from.globalCompositeOperation = 'destination-out'
  poly(from, points, '#000')
  from.globalCompositeOperation = 'source-over'
  return dst
}

// Profile arms and the fluke are cut from the branch pixels. The small
// occluded area under each sleeve gets the adjacent dress colours.
function rig(name: Name, cel: Cut) {
  const body = canvas(cel.width, cel.height), g = pen(body)
  g.drawImage(cel, 0, 0)
  if (name === 'w') {
    cels.set('fluke', [snip(body, [43, 80, 50, 76, 52, 72, 56, 73, 55, 68, 55, 62, 61, 54, 80, 54, 80, 87, 45, 87])])
    cels.set('w_arm', [snip(body, [31, 49, 33, 44, 38, 44, 40, 50, 40, 65, 36, 68, 31, 65, 31, 57])])
    box(g, 31, 43, 8, 24, '#202346')
    box(g, 36, 55, 4, 11, '#28284b')
    box(g, 30, 56, 2, 7, '#323663')
    line(g, 31, 48, 32, 56, '#171b39')
    line(g, 31, 62, 29, 68, '#a49dbc')
    line(g, 30, 62, 28, 68, '#fef8fe')
  } else {
    cels.set('c_arm', [snip(body, [37, 45, 41, 42, 45, 44, 46, 51, 45, 56, 43, 59, 43, 65, 37, 66, 35, 61, 34, 54])])
    box(g, 36, 44, 8, 22, '#5d3323')
    box(g, 34, 50, 5, 13, '#932e0d')
    line(g, 36, 53, 34, 66, '#cb4c0d', 2)
    box(g, 39, 50, 6, 10, '#39201d')
    line(g, 45, 59, 39, 65, '#e6b083', 2)
  }
  cels.set(name + '_profile', [body])
}

export function loadActors() {
  if (!prepared) prepared = (async () => {
    const atlas = new Image()
    atlas.src = pixels
    await atlas.decode()
    for (const [action, slices] of Object.entries(frames)) {
      cels.set(action, slices.map(([x, y, w, h]) => {
        const dst = canvas(w, h)
        pen(dst).drawImage(atlas, x, y, w, h, 0, 0, w, h)
        return dst
      }))
    }
    rig('w', cels.get('w_spin')![2])
    rig('c', cels.get('c_walk')![4])
  })()
  return prepared
}

function edge(image: Cut) {
  if (!silhouettes.has(image)) {
    const dst = canvas(image.width, image.height), g = pen(dst)
    g.drawImage(image, 0, 0)
    g.globalCompositeOperation = 'source-in'
    box(g, 0, 0, image.width, image.height, '#ffe2a6')
    silhouettes.set(image, dst)
  }
  return silhouettes.get(image)!
}

function pivot(g: Pen, cx: number, cy: number, angle: number) {
  g.translate(cx, cy)
  g.rotate(angle)
  g.translate(-cx, -cy)
}

function turned(x: number, y: number, cx: number, cy: number, angle: number): Point {
  return [cx + (x - cx) * cos(angle) - (y - cy) * sin(angle), cy + (y - cy) * cos(angle) + (x - cx) * sin(angle)]
}

function expression(g: Pen, name: Name, k: Acting, blink: boolean) {
  const w = name === 'w'
  const x = w ? 26 : 53, y = w ? 32 : 27
  if (blink) {
    box(g, x - 2, y - 2, 5, 6, '#ffdfcf')
    box(g, x - 1, y - 1, 4, 6, '#ffedd9')
    box(g, x - 2, y + 1, 5, 1, w ? '#211e40' : '#4b2319')
    box(g, x + (w ? -3 : 3), y, 1, 1, '#392036')
  } else if (k.aura) {
    box(g, x, y, 1, 1, k.aura)
    box(g, x + 1, y + 1, 1, 1, '#fffcee')
  }
  if (k.blush) alpha(g, k.blush, () => {
    oval(g, x, y + 4, 3, 1, '#ff8984')
    box(g, x - 1, y + 3, 1, 2, '#f37773')
  })
  const mx = w ? 21 : 59, my = w ? 38 : 34
  // 关闭对口型：嘴型固定为闭嘴，不再随人声包络开合。
  box(g, mx - 1, my, 2, 1, '#9d474b')
  if (k.tear) {
    const drop = k.tear * 12
    line(g, x, y + 3, x, y + 3 + drop, '#8dd9fd')
    box(g, x, y + 3 + drop, 1, 2, '#fff')
  }
}

export function actor(g: Pen, t: number, name: Name, px: number, py: number, height: number, k: Acting = {}): Marks {
  const w = name === 'w', side = !k.pose || k.pose === 'side', walk = k.pose === 'walk'
  const dir = k.dir ?? (w ? 1 : -1)
  const front = !side && !walk
  const sign = dir * (front ? (w ? 1 : -1) : side && w ? -1 : 1)
  const time = t + (w ? .2 : 1.64)
  const blink = k.shut ?? (mod(time, 3.36) < .13 || mod(time, 6.72) > 6.63)
  const pose = side ? 'profile' : k.pose === 'big_idle' && blink ? 'big_blink' : k.pose
  const sequence = cels.get(`${name}_${pose}`) ?? cels.get(`${name}_idle`)!
  let frame = k.frame ?? floor(time * (k.pace ?? (walk ? 4 / beat : 1.35 / beat)))
  if (front && pose === 'idle' && k.frame == null) frame = blink ? 4 : 0
  const im = sequence[mod(floor(frame), sequence.length)]
  const big = im.height > 128
  const scale = height / (big ? 148 : w ? 90 : 92)
  const cx = side ? (w ? 30 : 45) : walk ? (w ? 47 : 45) : round(im.width / 2)
  const foot = side ? 89 : im.height
  const armX = w ? 35 : 41, armY = w ? 48 : 46
  const tilt = (k.lean ?? 0) + (!walk && side ? .012 * sin(time * 2.71) : 0)
  const head = k.head ?? .028 * sin(time * 2.08)
  const reach = (k.arm ?? 0) * (w ? 1.83 : -2.05) + .042 * sin(time * 3.24)
  const x = round(px), y = round(py)
  const world = (u: number, v: number): Point => turned(x + (u - cx) * scale * sign, y + (v - foot) * scale, x, y, tilt)
  let hand: Point, eye: Point
  g.save()
  g.globalAlpha *= k.alpha ?? 1
  alpha(g, k.shadow ?? 1, () => {
    oval(g, x, y, (front ? .32 : .27) * height, height * .047, '#080c2863')
    oval(g, x, y - height * .007, height * .16, height * .023, '#100f29a8')
  })
  g.translate(x, y)
  g.rotate(tilt)
  g.scale(sign * scale, scale)
  g.translate(-cx, -foot)
  if (side) {
    if (w) {
      g.save()
      pivot(g, 46, 79, -.135 + .17 * sin(t * 2.35) + .037 * sin(t * 6.6))
      g.drawImage(cels.get('fluke')![0], 0, 0)
      g.restore()
    }
    const split = w ? 43 : 40
    g.drawImage(im, 0, split - 2, im.width, im.height - split + 2, 0, split - 2, im.width, im.height - split + 2)
    g.save()
    pivot(g, cx, split, head)
    if (k.aura) alpha(g, .85, () => g.drawImage(edge(im), 0, 0, im.width, split, w ? -1 : 1, -1, im.width, split))
    g.drawImage(im, 0, 0, im.width, split + 1, 0, 0, im.width, split + 1)
    expression(g, name, k, blink)
    g.restore()
    g.save()
    pivot(g, armX, armY, reach)
    g.drawImage(cels.get(`${name}_arm`)![0], 0, 0)
    g.restore()
    hand = world(...turned(w ? 36 : 40, w ? 64 : 63, armX, armY, reach))
    eye = world(...turned(w ? 26 : 53, w ? 32 : 27, cx, split, head))
  } else {
    if (k.aura) alpha(g, .74, () => g.drawImage(edge(im), 0, -1))
    g.drawImage(im, 0, 0)
    const reachUp = pose?.includes('point') || pose?.includes('wave')
    hand = world(cx + (reachUp ? .26 : .217) * foot, (reachUp ? .41 : .69) * foot)
    eye = world(cx + .066 * foot, foot * (w ? .43 : .35))
    if (!walk && k.blush) alpha(g, k.blush, () => {
      for (const side of [-1, 1]) oval(g, cx + side * foot * .09, foot * (w ? .473 : .39), foot * .033, foot * .012, '#ff8f8f')
    })
    if (!walk && w) {
      // 关闭对口型：固定闭嘴，大小不随人声变化。
      oval(g, cx - (big ? 2 : 1), foot * .485, 1.6, 1.1, '#9f515f')
    }
    if (k.tear) {
      for (const a of [-1, 1]) {
        const u = cx - 2 + a * foot * .084, v = foot * .455
        const trail = k.tear * foot * (a < 0 ? .075 : .102)
        alpha(g, .8, () => {
          oval(g, u, v, 3.3, 1.45, '#98dcff')
          line(g, u, v + 1, u + a, v + trail, '#86dbff', 1)
          oval(g, u + a, v + trail, 1.32, 2.31, '#a4e7ff')
          sparkle(g, u + a, v + trail - 1, .77, '#fffeff')
        })
      }
    }
  }
  if (k.tint) {
    const mask = edge(im)
    alpha(g, .25, () => g.drawImage(mask, 0, 0))
  }
  g.restore()
  return { hand, eye, heart: world(cx, foot * .55), feet: [x, y] }
}