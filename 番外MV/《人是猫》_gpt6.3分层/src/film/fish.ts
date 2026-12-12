import { whale as benyu, type Mood } from './benyu'
import { at, dot, line, navy, oval, shape, white, type Pen } from './ink'
import type { Stage } from './stage'

type Fish = {
  mood?: Mood; flip?: number; angle?: number; bowl?: boolean; mouth?: number
  outline?: boolean; shadow?: number; alpha?: number
  accessory?: 'glasses' | 'cat' | 'hat' | 'splash' | 'bow'
}

export function drawFish(c: Pen, t: number, o: Fish = {}) {
  benyu(c, {
    x: 0, y: 0, tail: t * 5.4, mood: o.mood, open: o.mouth,
    blink: (t + 0.52) % 2.9 < 0.12 ? 1 : 0,
    bowl: o.bowl ? 1 : 0, bowlRot: Math.sin(t * 5) * 0.08,
    rim: o.outline ? white : undefined,
  })
  if (o.accessory === 'splash') {
    at(c, -33, -69, -0.06, 1 + 0.1 * Math.sin(t * 4), () => {
      shape(c, 'M0 0 C-3 -22 -26 -11 -25 -25 C-23 -41 2 -26 0 0Z M6 -2 C9 -39 32 -36 28 -24 Q27 -20 19 -18 Q11 -15 6 -2Z', '#fffdfa')
      dot(c, -8, -42, 5, white)
    })
  } else if (o.accessory === 'glasses') {
    line(c, 'M-97 -24 L17 -21', navy, 7)
    shape(c, 'M-91 -26 H-36 L-42 -10 Q-47 0 -65 -1 Q-86 0 -91 -26', navy)
    line(c, 'M-70 -22 L-77 -15 M-59 -22 L-69 -12', '#6a80bb', 3)
  } else if (o.accessory === 'cat') {
    for (const i of [-1, 1]) {
      c.save()
      c.translate(-24 + i * 33, -54)
      c.scale(i, 1)
      shape(c, 'M-23 -3 L17 -34 Q25 -16 15 6Z', '#304aa1', navy, 2.7)
      shape(c, 'M-12 -2 L14 -23 Q16 -15 11 3Z', '#ffb0ba')
      c.restore()
    }
  } else if (o.accessory === 'hat') {
    at(c, -19, -63, -0.1, 1, () => {
      shape(c, 'M-25 0 L-30 -41 Q0 -48 30 -41 L25 0Z', navy)
      line(c, 'M-24 -8 H24', '#fc6468', 9)
      oval(c, 0, 0, 41, 6, navy)
    })
  } else if (o.accessory === 'bow') {
    shape(c, 'M-19 35 Q-39 9 -42 41 Q-42 58 -20 43 Q3 60 3 37 Q3 17 -19 35Z', '#fa667d', navy, 2)
    dot(c, -19, 38, 6, '#fff098')
  }
}

export function fish(s: Stage, t: number, x: number, y: number, scale: number, o: Fish = {}) {
  s.cel('benyu', 314, 250, {
    x, y, scale, pivotX: 130, pivotY: 146, angle: o.angle,
    alpha: o.alpha, flip: o.flip, shadow: o.shadow, density: 2,
  }, c => {
    c.translate(130, 146)
    drawFish(c, t, o)
  })
}