import { at, dot, halftone, line, mango, marks, navy, oval, paw, shape, star, white, type Pen } from './ink'
import { girl } from './whale'
import { fish } from './fish'
import { latin, logotype } from './title'
import type { Stage } from './stage'

export function coverLayout(w: number, h: number) {
  const vertical = w / h < 1.08
  if (vertical) {
    const unit = Math.min(w / 810, h / 1480)
    return {
      vertical, unit, tx: w * 0.49, ty: h * 0.215, gx: w * 0.545, gy: h * 0.704,
      fx: w * 0.186, fy: h * 0.449, gs: Math.min(w / 714, h / 1370),
      bx: w / 2, by: h * 0.897,
    }
  }
  const unit = Math.min(w / 1560, h / 834)
  const spread = Math.min(w, h * 2.04)
  return {
    vertical, unit, tx: w / 2 - spread * 0.226, ty: h * 0.415,
    gx: w / 2 + spread * 0.234, gy: h * 0.583, gs: Math.min(w / 1240, h / 837),
    fx: w / 2 - spread * 0.07, fy: h * 0.834,
    bx: w / 2 - spread * 0.225, by: h * 0.44 + unit * 285,
  }
}

function musicNote(c: Pen, x: number, y: number, s: number, a: number, color: string) {
  at(c, x, y, a, s, () => {
    shape(c, 'M1 11 V-36 Q27 -32 29 -8 Q20 -16 12 -15 V13 Z', color)
    oval(c, -3, 15, 16, 11, color, -0.42)
  })
}

function paper(c: Pen, w: number, h: number, l: ReturnType<typeof coverLayout>) {
  const { vertical, unit: u, tx, ty } = l
  c.fillStyle = mango
  c.fillRect(0, 0, w, h)
  halftone(c, w, 0, u * 600, u * 18, '#f78220ad')
  halftone(c, 0, h, u * 604, u * 18, '#f582208d')
  const print = '#ffdb63a6'
  if (!vertical) {
    paw(c, w * 0.03, h * 0.59, u * 126, print, -0.48)
    paw(c, w * 0.285, h * 0.094, u * 96, print, 0.34)
    paw(c, w * 0.954, h * 0.416, u * 129, print, 0.49)
    paw(c, w * 0.333, h * 0.963, u * 116, print, -0.23)
  } else {
    paw(c, w * 0.942, h * 0.822, u * 116, print, -0.44)
    paw(c, w * 0.944, h * 0.305, u * 88, print, 0.47)
    paw(c, w * 0.891, h * 0.59, u * 153, print, 0.17)
  }
  marks(c, tx - u * 307, ty - u * 44, 0.26, u * 1.05, white)
}

export function cover(s: Stage, w: number, h: number, t: number) {
  s.begin(w, h)
  const l = coverLayout(w, h)
  const { vertical, unit: u, tx, ty, gx, gy, fx, fy, gs } = l
  const key = `${w}:${h}`
  const sway = Math.sin(t * 2.3)
  const breathe = Math.sin(t * 1.76)
  s.page('poster', c => paper(c, w, h, l), key)
  s.cel('title', 740, 422, {
    x: tx, y: ty + 3 * u * Math.sin(t * 2.1), angle: -0.098 + 0.005 * sway,
    scale: u, pivotX: 370, pivotY: 184, cache: 'title', density: 2,
  }, c => {
    logotype(c, 370, 184, 1, 0)
    latin(c, 372, 364, 1, 0)
  })
  s.page('doodles', c => {
    const points = vertical ? [
      [0.083, 0.637, 28], [0.902, 0.412, 42], [0.15, 0.124, 19], [0.869, 0.565, 21],
    ] : [
      [0.111, 0.721, 31], [0.408, 0.16, 33], [0.504, 0.363, 25], [0.152, 0.236, 17],
      [0.942, 0.224, 21], [0.53, 0.141, 14], [0.192, 0.89, 18], [0.41, 0.659, 13],
    ]
    for (const [i, [x, y, r]] of points.entries()) {
      const size = (1 + 0.12 * Math.sin(i * 2.6 + t * 3)) * r * u
      star(c, w * x, h * y, size, i % 3 === 0 ? '#ffed77' : white,
        (i % 2 ? 0.14 : -0.14) + Math.sin(i + t) * 0.12, i % 3 === 0 ? navy : undefined, 4 * u)
      if (i === 0 || i === 1) star(c, w * x + size * 0.98, h * y + size * 0.86, size * 0.5)
    }
    if (!vertical) {
      musicNote(c, w * 0.487, h * 0.21 + sway * 8 * u, 0.83 * u, 0.25, navy)
      musicNote(c, w * 0.059, h * 0.796 - sway * 5 * u, 0.85 * u, -0.35, white)
      dot(c, w * 0.089, h * 0.294, u * 7, '#ffde66')
      dot(c, w * 0.364, h * 0.849, u * 7, white)
    } else {
      musicNote(c, w * 0.089, h * 0.56 + sway * 5 * u, 0.94 * u, -0.4, navy)
    }
    if (!vertical) at(c, fx, fy + 9 * sway * u, -0.14, u, () => {
      line(c, 'M104 15 Q138 19 157 8 M102 38 Q132 44 172 25', white, 6)
      dot(c, 177, 1, 4, white)
    })
  })
  girl(s, t, gx, gy + 5.2 * gs * breathe, gs, {
    action: 'cover', mood: 'wink', phase: t * 0.82, mouth: 0.83 + 0.075 * sway,
    angle: 0.024 + breathe * 0.012, outline: true, shadow: 10, ears: 0.915,
  })
  fish(s, t, fx, fy + 9 * sway * u, u * (vertical ? 0.827 : 0.94), {
    mood: 'neutral', accessory: 'splash', flip: vertical ? -1 : 1,
    angle: (vertical ? 0.21 : -0.12) + 0.05 * Math.sin(2.3 * t + 1),
    bowl: true, outline: true, shadow: 4,
  })
  s.cel('glints', 670, 600, {
    x: gx, y: gy + 5.2 * gs * breathe, scale: gs, angle: 0.024 + breathe * 0.012,
    pivotX: 330, pivotY: 320, density: Math.min(1.6, s.density * gs),
  }, c => {
    c.translate(330, 320)
    star(c, 253, 204, 32 + 3 * sway, '#ffe65f', 0.2, navy, 4)
    star(c, 278, 225, 13, white)
    if (!vertical) star(c, -256, -170, 18 + 2 * breathe, white, -0.21)
    marks(c, 241, -231, 2.17, 0.98, white)
  })
  s.finish()
}