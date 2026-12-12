import { SphereGeometry } from 'three'
import { TAU, type Parent, grid, ink, mesh, sheet } from './clay'

export type Expression = 'shine' | 'happy' | 'smile' | 'wink' | 'sleep' | 'proud' | 'gasp' | 'flat' | 'dizzy' | 'squint' | 'soft'
type Ctx = CanvasRenderingContext2D
type Fill = string | CanvasGradient
const black = '#191638'

export function oval(c: Ctx, x: number, y: number, rx: number, ry: number, fill: Fill, turn = 0) {
  c.fillStyle = fill
  c.beginPath()
  c.ellipse(x, y, rx, ry, turn, 0, TAU)
  c.fill()
}
export function draw(c: Ctx, d: string, fill: Fill, stroke?: string, width = 1) {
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
export function pen(c: Ctx, d: string, stroke: string, width: number) {
  c.strokeStyle = stroke
  c.lineWidth = width
  c.lineJoin = c.lineCap = 'round'
  c.stroke(new Path2D(d))
}

function eye(c: Ctx, side: number, expression: Expression, look: number) {
  c.save()
  c.translate(side * 40, 15)
  c.scale(side, 1)
  if (expression === 'soft') c.scale(1, .88)
  pen(c, expression === 'proud' ? 'M-13 -25 Q0 -26 14 -34' : 'M-14 -29 Q0 -40 15 -31', '#a15f69', 1.9)
  if (expression === 'smile' || (expression === 'wink' && side === 1)) {
    pen(c, 'M-15 6 Q-2 -14 18 2', black, 5)
    pen(c, 'M13 -1 Q19 0 21 -5', black, 2.5)
  } else if (expression === 'sleep') {
    draw(c, 'M-18 1 Q-1 12 18 -2 L22 2 Q0 19 -18 1', black)
    pen(c, 'M15 2 Q21 3 24 -1 M12 5 L18 8', black, 2.4)
  } else if (expression === 'squint') {
    pen(c, 'M13 -11 L-12 2 L13 8', black, 5)
  } else if (expression === 'flat') {
    pen(c, 'M-13 -1 L14 -1', black, 6)
  } else if (expression === 'dizzy') {
    c.beginPath()
    for (let i = 0; i < 112; i++) c.lineTo(.16 * i * Math.cos(i / 7), .16 * i * Math.sin(i / 7))
    c.strokeStyle = black
    c.lineWidth = 3.5
    c.stroke()
  } else if (expression === 'gasp') {
    oval(c, 0, 0, 17, 21.5, '#fffefb')
    oval(c, -2, 0, 7.5, 10, '#1a2454')
    oval(c, -5, -4, 2, 2.3, '#ffffff')
    pen(c, 'M-17 -7 Q-10 -22 1 -21 Q14 -20 17 -4', black, 3.4)
  } else {
    const opening = 'M-23 3 C-23 -25 11 -29 21 -9 Q29 6 15 17 Q7 23 -9 22 Q-21 19 -23 3Z'
    const white = c.createLinearGradient(0, -21, 0, 16)
    white.addColorStop(0, '#a194b8')
    white.addColorStop(.55, '#fffefd')
    white.addColorStop(1, '#fffdfb')
    draw(c, opening, white)
    c.save()
    c.clip(new Path2D(opening))
    c.translate(-1.65 + look * side * 4.8, 1)
    c.scale(side, 1)
    const iris = c.createLinearGradient(0, -22, 0, 22)
    iris.addColorStop(0, '#131332')
    iris.addColorStop(.31, '#192659')
    iris.addColorStop(.6, '#2350bc')
    iris.addColorStop(.8, '#3895fc')
    iris.addColorStop(1, '#a5f7ff')
    oval(c, 0, 0, 18.65, 23, '#14163e')
    oval(c, 0, 0, 16.4, 22, iris)
    oval(c, 0, 13, 10.7, 9.5, '#88d4ffb3')
    oval(c, 0, 14, 7.5, 6.5, '#c0ebffb3')
    oval(c, 0, -3, 7.2, 12.8, '#142059')
    oval(c, 0, 2, 5.6, 6.8, '#172f73')
    for (let i = 0; i < 5; ++i) {
      const a = (i - 2) * .7
      oval(c, Math.sin(a) * 14, Math.cos(a) * 15 + 2, .85, 1.9, '#e1f9ffb5', -a)
    }
    if (expression === 'shine') {
      c.save()
      c.translate(.3, 0)
      c.rotate(-.16)
      const star = c.createLinearGradient(0, -15, 0, 14)
      star.addColorStop(0, '#ffb33f')
      star.addColorStop(.48, '#ffe262')
      star.addColorStop(1, '#fffccf')
      draw(c, 'M0 -14 C2 -4 3 -2 11 0 C3 2 2 5 0 14 C-2 5 -4 2 -11 0 C-3 -2 -2 -5 0 -14', star, '#fff7d9', .8)
      c.restore()
    }
    oval(c, -8.1, -10.3, 5.3, 5.7, '#ffffff')
    oval(c, 8.9, -11, 2.6, 2.6, '#fafbff')
    oval(c, 12.2, 7, 3.25, 2.6, '#ffffff')
    oval(c, -12, 10, 1.85, 1.75, '#e3fcff')
    oval(c, -3, 15, 2.5, 1.3, '#efffffab', -.4)
    c.restore()
    if (expression === 'proud') {
      draw(c, 'M-29 2 L-28 -24 L28 -24 L28 0Z', '#ffe2d1')
      pen(c, 'M-21 0 Q6 -2 22 -4 L26 -7', black, 5)
    } else {
      draw(c, 'M-23 3 C-24 -25 9 -30 21 -15 Q25 -14 28 -18 Q28 -12 24 -10 L31 -11 Q27 -6 24 -5 Q26 1 21 10 Q22 -1 15 -9 C3 -21 -15 -16 -23 3Z', black)
      draw(c, 'M8 -19 Q14 -19 16 -26 Q17 -16 15 -15Z', black)
      pen(c, 'M-20 -11 Q-12 -23 -2 -23', '#bb7771', 1.1)
    }
    pen(c, 'M11 19 Q15 18 18 15', '#97565d', .8)
  }
  c.restore()
}

function paintFace(c: Ctx, mood: Expression, look: number) {
  c.setTransform(5, 0, 0, 5, 500, 450)
  const g = c.createRadialGradient(-12, 22, 12, 0, -3, 90)
  g.addColorStop(0, '#fff0df')
  g.addColorStop(.6, '#ffe3d2')
  g.addColorStop(.86, '#ffc9b8')
  g.addColorStop(1, '#ee918c')
  c.fillStyle = g
  c.fillRect(-100, -90, 200, 180)
  const shade = c.createLinearGradient(0, -40, 0, 20)
  shade.addColorStop(0, '#ac547dd1')
  shade.addColorStop(1, '#ffb4b100')
  c.fillStyle = shade
  c.fillRect(-100, -90, 200, 130)
  for (const s of [-1, 1]) {
    c.save()
    c.translate(s * 55, 38)
    c.rotate(-.14 * s)
    c.scale(1, .6)
    const blush = c.createRadialGradient(0, 0, 1, 0, 0, 23)
    blush.addColorStop(0, '#ff7888cb')
    blush.addColorStop(.52, '#ff8193a4')
    blush.addColorStop(1, '#ff99a000')
    oval(c, 0, 0, 24, 24, blush)
    for (let i = -1; i <= 1; ++i) pen(c, `M${5 * i + 2} -3 l-2.8 7`, '#ea5366ad', 1.5)
    c.restore()
    eye(c, s, mood, look)
  }
  oval(c, -.5, 31, 1.6, 1.15, '#ffffffdb', -.3)
}

export type Mouth = 'sing' | 'cat' | 'grin' | 'oh' | 'pout' | 'tiny'
function paintMouth(c: Ctx, shape: Mouth, open: number) {
  c.setTransform(6, 0, 0, 6, 150, 102)
  c.clearRect(-25, -17, 50, 34)
  const lip = '#7c334b'
  if (shape === 'pout') {
    pen(c, 'M-8 2 Q0 -3 8 2', lip, 2.5)
  } else if (shape === 'cat' || (shape === 'sing' && open < .12)) {
    pen(c, 'M-10 0 Q-6 6 0 0 Q6 6 10 0', lip, 2.3)
  } else if (shape === 'tiny') {
    pen(c, 'M-5 1 Q0 4 5 1', lip, 2.2)
  } else if (shape === 'oh') {
    oval(c, 0, 2, 5 + open * 1.5, 6 + open * 5, lip)
    oval(c, -.5, 4 + open * 3, 3.5, 3.6 + open, '#ff8891')
  } else {
    c.translate(0, -3)
    c.scale(.85 + open * .24, .39 + open * .7)
    const d = 'M-13 -2 Q-8 0 -2 -3 Q0 -5 2 -3 Q7 0 13 -2 C12 19 -12 19 -13 -2Z'
    draw(c, d, '#942f50')
    c.save()
    c.clip(new Path2D(d))
    oval(c, 0, 12, 12, 8.5, '#ff8391')
    oval(c, -3, 8, 6, 3, '#ffa39d')
    draw(c, 'M-10 -5 L-6 4 Q-4 3 -3 -5Z', '#fffdf2')
    c.restore()
    pen(c, d, lip, 1.5)
  }
}

export function makeFace(head: Parent) {
  const face = sheet(1000, 900), lips = sheet(300, 204)
  const geo = new SphereGeometry(1, 70, 48)
  geo.scale(94, 81, 83).translate(0, 5, 12)
  const { position, uv } = geo.attributes
  for (let i = 0; i < uv.count; ++i) {
    uv.setXY(i, .5 + position.getX(i) / 200, .5 + position.getY(i) / 180)
  }
  mesh(head, geo, '#ffffff', 0, ink(face.map))
  const patch = grid(18, 16, (u, v) => {
    const x = 50 * u - 25, y = -64 + 34 * v
    return [x, y, 13 + 83 * Math.sqrt(1 - (x / 94) ** 2 - ((y - 5) / 81) ** 2)]
  })
  mesh(head, patch, '#ffffff', 0, ink(lips.map))
  let key = '', mouthKey = ''
  return (mood: Expression, shape: Mouth, open: number, look: number) => {
    if (mood + look !== key) {
      paintFace(face.ctx, mood, look)
      face.map.needsUpdate = true
      key = mood + look
    }
    const amount = Math.round(open * 16) / 16
    if (shape + amount !== mouthKey) {
      paintMouth(lips.ctx, shape, amount)
      lips.map.needsUpdate = true
      mouthKey = shape + amount
    }
  }
}