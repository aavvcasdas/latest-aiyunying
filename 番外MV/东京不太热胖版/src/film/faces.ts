import { SphereGeometry } from 'three'
import { TAU, grid, ink, mesh, sheet, type Parent } from './clay'

export type Expression =
  | 'shine'
  | 'happy'
  | 'smile'
  | 'soft'
  | 'wistful'
  | 'proud'
  | 'blush'
  | 'gasp'
  | 'sleep'
  | 'teary'

export type Mouth = 'tiny' | 'smile' | 'sing' | 'cat' | 'pout' | 'oh'

export interface FacePalette {
  irisOuter: string
  irisTop: string
  irisMid: string
  irisBot: string
  irisGlow: string
  pupil: string
  brow: string
  lash: string
  blush: string
  skinTop: string
  skinMid: string
  skinEdge: string
}

export const WHALE_FACE: FacePalette = {
  irisOuter: '#13163e',
  irisTop: '#17255e',
  irisMid: '#2456c7',
  irisBot: '#46a3ff',
  irisGlow: '#b2f7ff',
  pupil: '#121d52',
  brow: '#6f527d',
  lash: '#191638',
  blush: '#ff7d91',
  skinTop: '#fff2e5',
  skinMid: '#ffe4d4',
  skinEdge: '#f2a49c',
}

export const CLAUDE_FACE: FacePalette = {
  irisOuter: '#3c1910',
  irisTop: '#6b2814',
  irisMid: '#d66424',
  irisBot: '#ffa43b',
  irisGlow: '#ffefb0',
  pupil: '#4d1b0e',
  brow: '#9b4a26',
  lash: '#2d1815',
  blush: '#ff8a7e',
  skinTop: '#fff4e8',
  skinMid: '#ffe7d7',
  skinEdge: '#f4b09e',
}

export const DRAGON_FACE: FacePalette = {
  irisOuter: '#271b52',
  irisTop: '#49378a',
  irisMid: '#8069d4',
  irisBot: '#bca8ff',
  irisGlow: '#f2e8ff',
  pupil: '#2f2066',
  brow: '#8b83ab',
  lash: '#272048',
  blush: '#ff96b2',
  skinTop: '#fff6f0',
  skinMid: '#ffebe3',
  skinEdge: '#f1b9bc',
}

type Ctx = CanvasRenderingContext2D
type Fill = string | CanvasGradient

function oval(c: Ctx, x: number, y: number, rx: number, ry: number, fill: Fill, turn = 0) {
  c.fillStyle = fill
  c.beginPath()
  c.ellipse(x, y, rx, ry, turn, 0, TAU)
  c.fill()
}

function drawPath(c: Ctx, d: string, fill: Fill, stroke?: string, width = 1) {
  const path = new Path2D(d)
  c.fillStyle = fill
  c.fill(path)
  if (stroke) {
    c.strokeStyle = stroke
    c.lineWidth = width
    c.lineJoin = 'round'
    c.stroke(path)
  }
}

function strokePath(c: Ctx, d: string, stroke: string, width: number) {
  c.strokeStyle = stroke
  c.lineWidth = width
  c.lineJoin = 'round'
  c.lineCap = 'round'
  c.stroke(new Path2D(d))
}

function drawEye(
  c: Ctx,
  side: number,
  pal: FacePalette,
  mood: Expression,
  lookX: number,
  lookY: number
) {
  c.save()
  c.translate(side * 40, 15)
  c.scale(side, 1)

  if (mood === 'soft' || mood === 'wistful') c.scale(1, 0.9)

  // Eyebrows express subtext immediately
  if (mood === 'proud') {
    strokePath(c, 'M-15 -26 Q-1 -26 15 -34', pal.brow, 2.2)
  } else if (mood === 'wistful' || mood === 'teary') {
    strokePath(c, 'M-15 -34 Q-2 -27 14 -25', pal.brow, 2.1)
  } else if (mood === 'blush' || mood === 'gasp') {
    strokePath(c, 'M-14 -36 Q0 -44 15 -34', pal.brow, 2.1)
  } else {
    strokePath(c, 'M-14 -30 Q0 -40 15 -31', pal.brow, 2.0)
  }

  if (mood === 'smile') {
    strokePath(c, 'M-16 6 Q-1 -14 18 3', pal.lash, 5.0)
    strokePath(c, 'M13 -1 Q19 0 22 -5', pal.lash, 2.4)
  } else if (mood === 'sleep') {
    drawPath(c, 'M-18 1 Q-1 13 18 -1 L22 3 Q0 19 -18 1', pal.lash)
    strokePath(c, 'M15 2 Q21 3 24 -1 M12 6 L18 9', pal.lash, 2.3)
  } else if (mood === 'gasp') {
    oval(c, 0, 0, 17, 21.5, '#fffefb')
    oval(c, -1.5 + lookX * side * 3, lookY * 2, 8.5, 11, pal.irisMid)
    oval(c, -1.5 + lookX * side * 3, lookY * 2, 4.5, 6, pal.pupil)
    oval(c, -5, -5, 2.8, 3.2, '#ffffff')
    strokePath(c, 'M-18 -6 Q-10 -22 1 -21 Q14 -20 18 -4', pal.lash, 3.8)
  } else {
    const opening = 'M-23 3 C-23 -25 11 -29 21 -9 Q29 6 15 17 Q7 23 -9 22 Q-21 19 -23 3Z'
    const sclera = c.createLinearGradient(0, -21, 0, 16)
    sclera.addColorStop(0, '#c0b6d1')
    sclera.addColorStop(0.48, '#fffefd')
    sclera.addColorStop(1, '#fffdfb')
    drawPath(c, opening, sclera)

    c.save()
    c.clip(new Path2D(opening))
    c.translate(-1.5 + lookX * side * 5.2, 1 + lookY * 3.5)
    c.scale(side, 1)

    const iris = c.createLinearGradient(0, -22, 0, 22)
    iris.addColorStop(0, pal.irisOuter)
    iris.addColorStop(0.28, pal.irisTop)
    iris.addColorStop(0.58, pal.irisMid)
    iris.addColorStop(0.8, pal.irisBot)
    iris.addColorStop(1, pal.irisGlow)

    oval(c, 0, 0, 18.6, 23, pal.irisOuter)
    oval(c, 0, 0, 16.4, 22, iris)
    oval(c, 0, 13, 11, 9.5, `${pal.irisGlow}b0`)
    oval(c, 0, 14.5, 7.2, 6, '#ffffffb0')
    oval(c, 0, -2.5, 7.2, 12.2, pal.pupil)
    oval(c, 0, 2, 5.4, 6.4, pal.irisTop)

    // Radiant sparkle star for excited / heart-flutter moments
    if (mood === 'shine') {
      c.save()
      c.translate(0.5, 0)
      c.rotate(-0.15)
      const st = c.createLinearGradient(0, -14, 0, 14)
      st.addColorStop(0, '#ffbd4a')
      st.addColorStop(0.5, '#ffe778')
      st.addColorStop(1, '#ffffff')
      drawPath(
        c,
        'M0 -13 C2 -4 3 -2 10 0 C3 2 2 5 0 13 C-2 5 -4 2 -10 0 C-3 -2 -2 -5 0 -13',
        st,
        '#fff9df',
        0.8
      )
      c.restore()
    }

    // Specular anime catchlights
    oval(c, -8.2, -10.2, 5.5, 5.9, '#ffffff')
    oval(c, 8.8, -10.8, 2.7, 2.7, '#fafbff')
    oval(c, 12.1, 7.2, 3.3, 2.6, '#ffffff')
    oval(c, -11.5, 10.2, 2.0, 1.9, '#ffffffd8')

    // Soft glistening tear sheen along lower lid for bittersweet moment
    if (mood === 'teary' || mood === 'wistful') {
      const shimmer = mood === 'teary' ? 0.92 : 0.42
      c.globalAlpha = shimmer
      oval(c, 2, 17.5, 12, 4.2, '#e6f7ff')
      oval(c, -9, 15.5, 3.4, 2.4, '#ffffff')
      oval(c, 10, 15, 2.6, 2.0, '#ffffff')
      c.globalAlpha = 1
    }

    c.restore()

    if (mood === 'proud') {
      // Cool tsundere half-lidded cover
      drawPath(c, 'M-28 -1 L-28 -25 L28 -25 L28 -3Z', pal.skinMid)
      strokePath(c, 'M-22 -1 Q4 -3 22 -5 L26 -8', pal.lash, 5.2)
    } else {
      drawPath(
        c,
        'M-23 3 C-24 -25 9 -30 21 -15 Q25 -14 28 -18 Q28 -12 24 -10 L31 -11 Q27 -6 24 -5 Q26 1 21 10 Q22 -1 15 -9 C3 -21 -15 -16 -23 3Z',
        pal.lash
      )
      drawPath(c, 'M8 -19 Q14 -19 16 -26 Q17 -16 15 -15Z', pal.lash)
      strokePath(c, 'M-20 -11 Q-12 -23 -2 -23', '#be7f79', 1.1)
    }

    if (mood === 'teary') {
      oval(c, 14, 18, 3.2, 4.4, '#ddf4ff', 0.25)
      oval(c, 13.5, 17, 1.2, 1.5, '#ffffff')
    }
  }
  c.restore()
}

function paintFace(
  c: Ctx,
  pal: FacePalette,
  mood: Expression,
  lookX: number,
  lookY: number,
  blushBoost: number
) {
  c.setTransform(5, 0, 0, 5, 500, 450)
  const g = c.createRadialGradient(-10, 22, 12, 0, -2, 92)
  g.addColorStop(0, pal.skinTop)
  g.addColorStop(0.58, pal.skinMid)
  g.addColorStop(0.86, '#ffd2c2')
  g.addColorStop(1, pal.skinEdge)
  c.fillStyle = g
  c.fillRect(-100, -90, 200, 180)

  // Soft brow shadow under bangs
  const shade = c.createLinearGradient(0, -45, 0, 18)
  shade.addColorStop(0, '#9a5a8580')
  shade.addColorStop(1, '#ffb4b100')
  c.fillStyle = shade
  c.fillRect(-100, -90, 200, 130)

  const extraBlush = (mood === 'blush' ? 1.0 : 0.0) + blushBoost

  for (const s of [-1, 1]) {
    c.save()
    c.translate(s * 54, 38)
    c.rotate(-0.12 * s)
    c.scale(1 + extraBlush * 0.28, 0.62 + extraBlush * 0.14)
    const blush = c.createRadialGradient(0, 0, 1, 0, 0, 25)
    blush.addColorStop(0, extraBlush > 0.4 ? '#ff5972ee' : `${pal.blush}cc`)
    blush.addColorStop(0.55, `${pal.blush}88`)
    blush.addColorStop(1, `${pal.blush}00`)
    oval(c, 0, 0, 25, 25, blush)
    const lineCount = extraBlush > 0.35 ? 2 : 1
    for (let i = -lineCount; i <= lineCount; ++i) {
      strokePath(c, `M${4.5 * i + 2} -4 l-2.8 8`, extraBlush > 0.4 ? '#e83e58cc' : '#ea536688', 1.5)
    }
    c.restore()

    drawEye(c, s, pal, mood, lookX, lookY)
  }

  // Cute nose highlight dot
  oval(c, -0.5, 31, 1.7, 1.2, '#ffffffde', -0.25)
}

function paintMouth(c: Ctx, shape: Mouth, open: number) {
  c.setTransform(6, 0, 0, 6, 150, 102)
  c.clearRect(-25, -17, 50, 34)
  const lip = '#853850'

  if (shape === 'pout') {
    strokePath(c, 'M-7 2 Q0 -2.5 7 2', lip, 2.4)
  } else if (shape === 'tiny') {
    strokePath(c, 'M-5 1 Q0 3.8 5 1', lip, 2.2)
  } else if (shape === 'smile') {
    strokePath(c, 'M-8 -1 Q0 7.5 8 -1', lip, 2.5)
  } else if (shape === 'cat' || (shape === 'sing' && open < 0.12)) {
    strokePath(c, 'M-9 0 Q-5 5.5 0 0 Q5 5.5 9 0', lip, 2.2)
  } else if (shape === 'oh') {
    oval(c, 0, 2, 4.6 + open * 1.8, 5.2 + open * 4.5, lip)
    oval(c, -0.3, 4 + open * 2.2, 3.1, 3.2 + open, '#ff8d97')
  } else {
    c.translate(0, -2.5)
    c.scale(0.8 + open * 0.24, 0.35 + open * 0.68)
    const d = 'M-12 -2 Q-7 0 -2 -2.5 Q0 -4 2 -2.5 Q7 0 12 -2 C11 17 -11 17 -12 -2Z'
    drawPath(c, d, '#983254')
    c.save()
    c.clip(new Path2D(d))
    oval(c, 0, 11, 11, 8, '#ff8796')
    oval(c, -2, 8, 5.5, 2.8, '#ffaa9f')
    c.restore()
    strokePath(c, d, lip, 1.5)
  }
}

export function makeFace(head: Parent, palette: FacePalette) {
  const face = sheet(1000, 900)
  const lips = sheet(300, 204)

  const geo = new SphereGeometry(1, 56, 40)
  geo.scale(94, 81, 83).translate(0, 5, 12)
  const { position, uv } = geo.attributes
  for (let i = 0; i < uv.count; ++i) {
    uv.setXY(i, 0.5 + position.getX(i) / 200, 0.5 + position.getY(i) / 180)
  }
  mesh(head, geo, '#ffffff', 0, ink(face.map, true))

  const patch = grid(16, 14, (u, v) => {
    const x = 50 * u - 25
    const y = -64 + 34 * v
    return [x, y, 13.5 + 83 * Math.sqrt(Math.max(0.01, 1 - (x / 94) ** 2 - ((y - 5) / 81) ** 2))]
  })
  mesh(head, patch, '#ffffff', 0, ink(lips.map, true, true))

  let lastFaceKey = ''
  let lastMouthKey = ''

  return (
    mood: Expression,
    shape: Mouth,
    open = 0,
    lookX = 0,
    lookY = 0,
    blushBoost = 0
  ) => {
    const lx = Math.round(lookX * 10) / 10
    const ly = Math.round(lookY * 10) / 10
    const bb = Math.round(blushBoost * 10) / 10
    const fKey = `${mood}|${lx}|${ly}|${bb}`
    if (fKey !== lastFaceKey) {
      paintFace(face.ctx, palette, mood, lx, ly, bb)
      face.map.needsUpdate = true
      lastFaceKey = fKey
    }
    const amt = Math.round(open * 14) / 14
    const mKey = `${shape}|${amt}`
    if (mKey !== lastMouthKey) {
      paintMouth(lips.ctx, shape, amt)
      lips.map.needsUpdate = true
      lastMouthKey = mKey
    }
  }
}
