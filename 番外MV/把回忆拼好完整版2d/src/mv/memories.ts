import { actor } from './actors'
import { firework, rays } from './effects'
import { alpha, box, cos, line, max, min, mist, mod, oval, poly, ramp, random, round, sin, sparkle, turn, type Pen } from './paint'
import { heart, jar, note, parasol, rice } from './props'
import { light, type Light } from './sky'
import type { Stage } from './stage'

type Photo = 0 | 1 | 2 | 3 | 4 | 5
const moments: Light[] = ['sunset', 'rain', 'dark', 'noon', 'dawn', 'dream']

function expose(g: Pen, id: Photo) {
  const col = light[moments[id]], r = random(142)
  box(g, 2, 2, 186, 170, '#30204470')
  box(g, 0, 0, 186, 170, ramp(g, 0, 170, '#fffdf1', '#f3dbc1'))
  box(g, 8, 8, 170, 131, '#be9185')
  g.save()
  g.beginPath()
  g.rect(9, 9, 168, 129)
  g.clip()
  g.translate(9, 9)
  box(g, 0, 0, 168, 89, ramp(g, 0, 89, ...col.sky.slice(1)))
  oval(g, 83, 54, 21, 21, col.sun)
  mist(g, 83, 54, 50, col.aura + 'a2')
  box(g, 0, 78, 168, 61, ramp(g, 78, 64, ...col.sea))
  for (let i = 0; i < 346; i++) {
    const x = r() * 170, y = 78 + 44 * r()
    box(g, x, y, 8 * r(), 1, i % 4 ? '#ffffff47' : '#27043250')
  }
  if (id === 2) {
    firework(g, 29, 26, 40, .61, 0, false)
    firework(g, 141, 28, 29, .5, 1, false)
  }
  box(g, 0, 111, 170, 31, col.coast[4])
  box(g, 0, 87, 170, 3, col.coast[3])
  if (id === 1) {
    const p = actor(g, .8, 'c', 112, 118, 68, { arm: .66, lean: -.06 })
    actor(g, .8, 'w', 61, 118, 66, { lean: .14 })
    parasol(g, p.hand, 144, 1, .17, 2)
    for (let i = 0; i < 69; i++) {
      const x = r() * 175, y = r() * 129
      if (x < 30 || x > 144 || y < 23) line(g, x, y, x - 1, y + 5, '#d9eaffac')
    }
  } else if (id === 0) {
    actor(g, 1, 'w', 49, 121, 73, { arm: 1, blush: 1 })
    actor(g, 1, 'c', 116, 121, 77, { arm: .88 })
    poly(g, [72, 66, 93, 61, 77, 75, 78, 70], '#fffbea')
    poly(g, [72, 66, 93, 61, 78, 70], '#debca9')
  } else if (id === 5) {
    actor(g, 1, 'w', 84, 143, 126, { pose: 'big_wave', blush: 1 })
    for (let i = 0; i < 38; i++) sparkle(g, r() * 166, r() * 42, r() * 3)
  } else {
    actor(g, 1, 'w', 55, 140, 117, { pose: id === 4 ? 'big_blink' : 'big_wave', lean: .11, blush: 1 })
    actor(g, 1, 'c', 117, 140, 116, { pose: 'tilt', lean: -.1, frame: id === 2 ? 3 : 1 })
    if (id === 4) rice(g, 81, 105, 1.45)
    heart(g, 81, 24, 7)
  }
  box(g, 0, 0, 168, 129, '#f6a46118')
  for (let i = 0; i < 480; i++) box(g, r() * 168, r() * 129, 1, 1, '#fffdeb26')
  g.restore()
  heart(g, 93, 154, 5, '#dc766b')
  box(g, 24, 153, 53, 1, '#e5b5a4')
  box(g, 108, 153, 53, 1, '#e5b5a4')
}

export function photo(s: Stage, id: Photo, x: number, y: number, width: number, roll = 0, yaw = 0, opacity = 1, depth = 6) {
  if (opacity < .01 || width < 1) return
  const im = s.asset('photo' + id, 188, 172, g => expose(g, id))
  const h = width * 172 / 188
  s.put(im, x - width * .5, y - h * .5, depth, opacity, width, h, roll, .09 * sin(yaw * 4), yaw)
}

function wood(g: Pen) {
  const r = random(115)
  box(g, 0, 0, 928, 520, ramp(g, 0, 520, '#2a1a42','#a04e54','#662f47','#211632'))
  for (let i = 0; i < 1800; i++) {
    box(g, r() * 930, r() * 520, 4 + r() * 99, 1, i % 3 ? '#5719365b' : '#ffcf7335')
  }
  for (let i = 0; i < 10; i++) {
    box(g, 0, 37 + i * 64, 928, 3, '#3914329a')
    box(g, 0, 40 + i * 64, 928, 1, '#ffa677aa')
  }
  mist(g, 408, 224, 365, '#ffc15dad')
  for (let i = 0; i < 99; i++) {
    const x = r() * 928, y = 20 + r() * 414
    sparkle(g, x, y, r() * 4, '#ffc167ac')
  }
  note(g, 152, 184, 182, -.35)
  note(g, 720, 405, 167, .32)
  turn(g, 682, 96, .38, () => {
    box(g, -6, -68, 12, 136, '#571c31')
    box(g, -4, -72, 9, 142, '#263864')
    box(g, -4, -31, 9, 5, '#ffba57')
    box(g, -4, -29, 9, 2, '#ffeb94')
    poly(g, [-4, 70, 5, 70, 0, 86], '#ffd892')
    poly(g, [-2, 78, 3, 78, 0, 86], '#42263a')
  })
}

export function table(s: Stage, album = false) {
  s.put(s.asset('wood', 928, 520, wood), -144, -80, -230)
  s.layer(-40, g => {
    jar(g, 113, 272, 13, s.t, .45)
    if (!album) return
    turn(g, 320, 165, -.043, () => {
      box(g, -222, -130, 449, 273, '#422541')
      box(g, -222, -133, 445, 269, '#793445')
      for (const d of [-1, 1]) {
        const x = d < 0 ? -213 : 0
        box(g, x, -120, 214, 249, '#c0816a')
        box(g, x, -123, 214, 244, '#ffe3b5')
        for (let i = 0; i < 22; i++) box(g, x + 13, -104 + i * 10, 185, 1, '#eabb9a9e')
      }
      box(g, -5, -123, 11, 251, '#bd7b64')
      for (let i = 0; i < 10; i++) {
        box(g, -9, -116 + i * 25, 18, 6, '#72344c')
        box(g, -9, -116 + i * 25, 18, 3, '#e5cba8')
      }
    })
  })
}

// First-person inserts. Wrist movements are tied to the same XY mark as
// the corner of the paper, even on a paused frame or a backwards seek.
export function fingertip(g: Pen, x: number, y: number, d: number, roll: number) {
  turn(g, x, y, roll, () => {
    const color = '#ffe1c3'
    poly(g, [0, 0, 15, 4, 22, 23, 51, 38, 60, 94, 7, 83, 2, 56, -6, 31, -4, 5], '#d78574')
    oval(g, 5, 7, 10, 10, '#be6960')
    oval(g, 5, 8, 8, 10, color)
    poly(g, [-3, 6, 12, 5, 21, 25, 42, 29, 42, 60, 14, 68, -4, 31], color)
    oval(g, 6, 8, 5, 5, '#ffbeb2')
    poly(g, [-2, 60, 57, 36, 93, 244, 1, 225], '#242753')
    poly(g, [0, 69, 59, 45, 68, 67, 4, 94], '#39457f')
    line(g, 3, 79, 63, 55, '#b8d6ff', 3)
    for (let j = 0; j < 9; j++) oval(g, j * 7, 57 - j * 2.4, 7, 9, j % 2 ? '#dbe0ff' : '#fff4f0')
  }, d * .84, .84)
}

export function undertow(s: Stage, lift = 0) {
  const t = s.t
  s.put(s.asset('abyss', 1032, 640, g => {
    box(g, 0, 0, 1032, 640, ramp(g, 82, 422, '#8affe2','#2cbec8','#176aaf','#25438a','#181e5c','#070c32'))
    mist(g, 461, 124, 358, '#a6fff890', 239)
    const r = random(912)
    for (let j = 0; j < 2800; j++) {
      const x = r() * 1032, y = r() * 620
      box(g, x, y, 1, 1, '#bcf8ffe3')
    }
    for (let j = 0; j < 980; j++) {
      box(g, r() * 1032, 68 + r() * 79, r() * 72, r() * 4, '#d7fff43d')
    }
  }), -196, -162 + lift * 86, -1240)
  s.layer(-721, g => {
    rays(g, t, .92)
    const r = random(74)
    for (let i = 0; i < 670; i++) {
      const y = mod(r() * 500 - t * 6, 500) - 80
      const x = r() * 920 - 144 + 5 * sin(t + i)
      box(g, x, y, 1, 1, '#95fdfe80')
    }
    for (let i = 0; i < 2; i++) {
      const v = 212 * i + 62, d = i ? -1 : 1
      for (let j = 0; j < 8; j++) {
        const x = mod(55 * d * t + r() * 194 + i * 393, 910) - 130
        const y = round(v + 46 * r() + 6 * sin(t * 2 + j))
        const k = 3 + r() * 6
        const col = i ? '#090e3c87' : '#085a9488'
        oval(g, x, y, k, k * .39, col)
        const tail = x - k * d * (1.56 + sin(t * 9 + i) * .24)
        poly(g, [x - k * d * .8, y, tail, y - k * .53, tail, y + k * .53], col)
      }
    }
  })
  for (const dir of [-1, 1]) {
    const weeds = s.asset('kelp' + dir, 280, 287, g => {
      const r = random(dir * 5281)
      for (let i = 0; i < 68; i++) {
        const x = r() * 285, h = 32 + r() * (237 - x * .78)
        const c = i % 3 ? '#0d1b48' : '#12275d'
        for (let j = 0; j < h; j++) {
          const u = x + sin(j * .064 + i) * 8
          box(g, u, 286 - j, max(1, 6 * sin(j * .048)), 1, c)
          if (j % 12 === 0) oval(g, u + (r() - .5) * 11, 286 - j, min(9, h / 12), 9, c)
        }
      }
    })
    s.put(weeds, dir < 0 ? -119 : 759, 146 + lift * 107, 61, 1, -dir * 280, 287)
  }
}

export function tideGlow(g: Pen, x: number, y: number, t: number) {
  for (let i = 0; i < 25; i++) {
    const k = mod(i / 25 + t * .17, 1)
    alpha(g, .75 * (1 - k), () => {
      sparkle(g, x + cos(i * 81 + t) * k * 144, y - k * 140, sin(i) + 2, '#fff7b0')
    })
  }
}