import { actor } from './actors'
import { drops, flash, path, ping, splash, trail } from './effects'
import { arc, box, cos, ease, fade, line, mist, mix, mod, oval, prog, sin, sparkle, type Pen, type Point } from './paint'
import { greenery, lamp, motes, pier } from './pier'
import { jar, parasol } from './props'
import { beat, energy } from './score'
import { coast, shallows } from './sea'
import { birds } from './sky'
import type { Stage } from './stage'

function alone(s: Stage) {
  const t = s.t, q = ease(0, 3.52, t), start = prog(1.74, 3.48, t)
  const x = 189 + 71 * prog(0, 1.39, t)
  s.look(250 + 55 * q, 163 + 23 * q, 1 + .19 * q, .008 * sin(t))
  coast(s, 'dark', { ships: false })
  pier(s, 'dark')
  let p: Point = [0, 0]
  s.layer(0, g => {
    lamp(g, 126, 269, t)
    lamp(g, 537, 269, t)
    const k = ease(1.36, 1.7, t)
    const a = actor(g, t, 'w', x, 277, 66, {
      pose: t < 1.39 ? 'walk' : 'side', arm: .63 + k * .61, head: k * .25,
      lean: -.11 * k + .22 * ease(1.74, 1.9, t) - .13 * start, aura: '#fffad4',
    })
    p = path([a.hand[0] + 5, a.hand[1] - 5], [390, 171], start, 54)
    trail(g, u => path([278, 237], [390, 171], u, 54), start)
    mist(g, p[0], p[1], 26, '#fac28180')
    ping(g, 276, 239, t - 1.74, 16)
  })
  s.plane(...p, 22, -.66 + start ** 2 * 1.17)
  greenery(s, 'dark')
  motes(s, 35, .68)
}

function headwind(s: Stage) {
  const t = s.t, q = ease(3.48, 6.79, t), fly = prog(3.48, 6.68, t)
  const x = 260 + 129 * prog(3.54, 5.27, t)
  s.look(341 + 62 * q, 205 + 24 * q, 1.66 + q * .42, -.03 + .042 * q)
  coast(s, 'dark', { ships: false })
  pier(s, 'dark')
  const flight = (u: number): Point => [390 + u * 73 - 27 * sin(u * 9), 171 + 105 * u ** 2 - 32 * sin(u * 10)]
  const p = flight(fly)
  const hop = arc(prog(4.44, 5.23, t))
  s.layer(0, g => {
    lamp(g, 537, 269, t)
    const stumble = ease(5.17, 5.6, t)
    if (t < 5.29) {
      oval(g, x, 279, 24, 3, '#21102d99')
      actor(g, t, 'w', x, 277 - hop * 33, 83, {
        pose: hop > .13 ? 'side' : 'walk', arm: 1.23, lean: .16 * hop, head: .18, shadow: 0,
      })
    } else {
      actor(g, t, 'w', x, 277, 83, { pose: t < 5.88 ? 'surprise' : 'sad', frame: t < 5.88 ? prog(5.29, 5.88, t) * 5 : 1 + 3 * q, lean: .055 * stumble })
    }
    ping(g, x + 22, 214, t - 5.3)
    trail(g, flight, fly, .146)
    if (t > 6.42) splash(g, p[0], 270, (t - 6.42) * 2, .66)
  })
  s.plane(...p, 27, .48 - cos(9.4 * fly) * .76, 'pearl', sin(fly * 15))
  s.layer(142, g => {
    for (let i = 0; i < 16; i++) {
      const u = mod(t * (273 + 105 * cos(i)) + 483 * i, 814) - 123
      line(g, u, 144 + i * 9, u + 33, 139 + i * 9, '#b6deff71')
    }
  }, fade(3.58, 6.45, t, .82))
}

function rescue(s: Stage, ink: Pen) {
  const t = s.t
  const lunge = ease(6.79, 7.45, t), returnToHer = ease(7.44, 8.82, t), day = ease(8.53, 9.52, t)
  const q = ease(6.78, 9.94, t)
  s.look(mix(460, 410, q), 236 - 31 * q, 2.12 - q * .49, .025 * (1 - q))
  if (day < 1) coast(s, 'dark', { ships: false })
  coast(s, 'dawn', { alpha: day })
  pier(s, day > .4 ? 'dawn' : 'dark')
  let hold: Point = [430, 262]
  s.layer(0, g => {
    lamp(g, 537, 269, t, 1 - day)
    const w = actor(g, t, 'w', 368, 277, 96, {
      head: -.22 + .24 * lunge, arm: .84 * returnToHer, lean: .146 * returnToHer,
      blush: day * .72, aura: '#fffbc0', shut: t < 7.24,
    })
    const c = actor(g, t, 'c', 559 - 99 * lunge - 21 * returnToHer, 277, 98, {
      pose: t < 7.18 ? 'walk' : 'side', head: .21 * (1 - returnToHer), arm: .56 + .38 * returnToHer,
      lean: -.68 * lunge * (1 - returnToHer) - .146 * returnToHer, aura: '#ffe296',
    })
    const caught = path([431, 266], c.hand, ease(7.06, 7.44, t))
    hold = path(caught, [w.hand[0] + 11, w.hand[1]], ease(8.42, 9.34, t), 7)
    hold[1] -= 4
    ping(g, 432, 249, t - 7.39, 26)
    mist(g, ...hold, 16 + 73 * day, '#ffd26087')
    ping(g, ...hold, t - 8.79, 53)
    if (day) for (let i = 0; i < 26; i++) {
      sparkle(g, 403 + day * sin(i * 186) * 133, 219 - day * (24 + 84 * sin(i * 82)), 1.6 + cos(i + t * 7) * 1.6)
    }
  })
  s.plane(...hold, 26, -1.24 * lunge + .21 + .84 * returnToHer)
  flash(ink, s, fade(8.7, 9.86, t, .5) * .4)
  motes(s, 41)
}

function eyes(s: Stage, ink: Pen) {
  const t = s.t, push = ease(10.2, 11.94, t)
  s.look(319, 167 - push * 2, 2.38 + push * 1.56)
  coast(s, 'noon')
  s.layer(0, g => {
    actor(g, t, 'w', 320, 303, 244, { pose: t < 10.43 ? 'big_blink' : 'big_idle', shut: t < 10.43, blush: .63, shadow: 0 })
    if (t < 10.44) return
    for (const x of [296, 339]) {
      const y = 161
      mist(g, x, y, 18, '#47eaff7e')
      for (let i = 0; i < 9; i++) box(g, x + sin(i + t * 5) * 6, y - 2 + i, 4, 1, '#8bdfffbc')
      birds(g, t, x + 3 + push * 4, y - 5, 1, .53, '#f9ffee')
      sparkle(g, x - 4, y - 3, 1.8 + .87 * sin(t * 7))
    }
  })
  flash(ink, s, prog(11.55, 11.97, t), '#ccfaff')
}

function openWater(s: Stage, ink: Pen) {
  const t = s.t, q = ease(11.97, 14, t)
  s.look(315 - q * 14, mix(215, 153, q), mix(2.15, 1.02, q), .056 - q * .056)
  coast(s, 'noon', { shore: false, wind: -q * 47 })
  s.layer(0, g => {
    shallows(g, t, 'noon')
    const reach = ease(12, 12.7, t)
    actor(g, t, 'w', 285, 275, 88, { arm: 1 + reach * .36, head: .14, lean: .136 })
    actor(g, t, 'c', 355, 275, 89, { arm: 1.18, head: -.143, lean: -.12 })
    splash(g, 303, 271, mod(t, .85) / .85, .66)
  })
  const fly = prog(12.28, 14.1, t)
  const flight = (u: number): Point => [315 + u * u * 265, 226 - u * 156 - 67 * arc(u)]
  s.layer(21, g => { trail(g, flight, fly); birds(g, t, 450 - 336 * fly, 91, 6, 1.58, '#ffffff') })
  s.plane(...flight(fly), 22 + 28 * arc(fly), -.96 + fly * 1.22, 'blue', .38 * sin(t * 4))
  flash(ink, s, 1 - ease(11.97, 12.33, t), '#ccfaff')
}

function barefoot(s: Stage, ink: Pen) {
  const t = s.t, q = prog(14.1, 17.55, t)
  const chase = ease(15.28, 16.3, t)
  s.look(271 + q * 90, 196 + 12 * sin(q * 5), 1.34 + .17 * sin(q * 3.14), -.025 + .063 * chase)
  coast(s, 'noon', { move: 76 - 156 * q, wind: -52 - q * 15 })
  s.layer(0, g => {
    shallows(g, t, 'noon', 244)
    const jump = arc(prog(14.76, 15.53, t)) * 39, hop = arc(prog(15.91, 16.86, t)) * 61
    const x = 210 + q * 204, y = 293 - jump, cx = 331 + q * 20
    actor(g, t, 'c', cx, 263 - hop, 90, { dir: 1, pose: hop ? 'hop' : 'walk', frame: hop ? prog(15.91, 16.86, t) * 7 : undefined, lean: .105, shadow: 0 })
    actor(g, t, 'w', x, y, 117, { pose: jump ? 'hop' : 'walk', frame: jump ? prog(14.76, 15.53, t) * 7 : undefined, lean: .13, shadow: 0 })
    for (let i = 0; i < 5; i++) {
      const step = mod(t / beat + i * .24, 1)
      if (!hop) splash(g, cx - 47 * step, 262, step, .74)
      if (!jump) splash(g, x - 55 * step, 290, step, 1)
    }
    splash(g, 335, 260, prog(15.42, 16.12, t), 2.71)
    splash(g, 354, 282, prog(16.8, 17.46, t), 2.16)
  })
  flash(ink, s, .35 * ease(17.09, 17.55, t), '#3b3b6d')
}

function shelter(s: Stage) {
  const t = s.t, close = ease(17.95, 19.63, t), accept = ease(20.78, 21.97, t)
  const clear = ease(22.36, 23.33, t)
  const opening = ease(18.77, 19.22, t), flip = ease(22.26, 23.14, t)
  const second = t >= 20.88
  if (second) s.look(311 - 16 * flip, 205 - 31 * flip, 1.96 - flip * .69, -.042 * arc(flip))
  else s.look(263 + 41 * close, 194, 1.1 + .41 * close)
  if (clear < 1) coast(s, 'rain', { ships: false })
  coast(s, 'noon', { alpha: clear, wind: clear * 68 })
  const weather = clear > .58 ? 'noon' : 'rain'
  pier(s, weather)
  let pivot: Point = [520, 247]
  s.layer(0, g => {
    lamp(g, 157, 269, t, 1 - clear)
    const x = mix(254, 286, ease(19.31, 20.12, t)), cx = 529 - 174 * close
    if (t < 18.96) oval(g, x, 276, 26, 6, '#b4d2ff55')
    const w = actor(g, t, 'w', x, 276, 103, {
      pose: t < 19.26 ? 'shiver' : 'side', pace: 8, shut: t > 19.9 && t < 20.7,
      lean: .135 * close - .09 * flip, head: -.27 * (1 - close) + .2 * flip,
      arm: .12 + .92 * accept + flip * .24, blush: .65 * close,
    })
    const c = actor(g, t, 'c', cx, 276, 106, {
      pose: t < 18.71 ? 'walk' : 'side', arm: .93 - .9 * accept,
      head: -.17 * flip, lean: -.12, shut: t > 20 && t < 20.83,
    })
    pivot = path(c.hand, w.hand, ease(20.92, 21.51, t))
    parasol(g, [pivot[0], pivot[1] + 9 * flip], 210, opening * (1 - flip), -.28 * close + .67 * accept - 2.37 * flip - .49 * (1 - opening), t)
    ping(g, ...pivot, t - 21.45)
    ping(g, 278, 121, t - 22.46, 83)
  })
  drops(s, 1 - clear, [pivot[0] - 5, pivot[1] - 109], 102 * opening * (1 - flip))
  greenery(s, weather, 28)
  if (clear > 0) motes(s, 126, clear)
}

function gather(s: Stage) {
  const t = s.t, u = prog(23.87, 26.67, t)
  const knock = ease(25.66, 25.98, t)
  const x = mix(272, 304, ease(23.93, 25.18, t))
  s.look(298 + u * 39, 201, 1.71 + energy(t) * .026, -.035 * cos(t * 3))
  coast(s, 'noon')
  pier(s, 'noon')
  s.layer(0, g => {
    actor(g, t, 'c', 406, 270, 108, { pose: 'tilt', frame: 1 + 3 * knock, lean: -.05 })
    const a = actor(g, t, 'w', x, 276, 113, { pose: t > 25.78 ? 'point' : 'side', arm: .88, frame: t > 25.78 ? 3 : 0, head: .26 })
    const b = a.hand
    if (t < 25.78) jar(g, b[0] + 4, b[1] - 6, (t - 23.87) * 8, t)
    else jar(g, 314, 258, 15, t, .1)
    for (let i = 0; i < 10; i++) {
      const k = prog(23.52 + i * .113, 24.32 + i * .12, t)
      if (k === 0 || k === 1) continue
      const [x, y] = path([245 + 122 * sin(63 * i), 54], [b[0] + 4, b[1] - 18], k)
      mist(g, x, y, 17, '#ffb235a5')
      sparkle(g, x, y, 5 + sin(t * 8 + i) * 2)
    }
    const fly = ease(25.35, 25.98, t), kick = prog(25.98, 26.61, t)
    const [u, v] = kick ? path(b, [492, 42], kick, 53) : path([468, 38], b, fly)
    for (let i = 0; i < 6; i++) oval(g, u + sin(i * 31) * 13, v + 6 * cos(i * 13), 10, 8, '#48486f')
    line(g, u - 5, v + 4, u + 4, v + 4, '#b9c7ed')
    ping(g, ...b, t - 25.97)
  })
  motes(s, 110, 1.14)
}

export function arrival(s: Stage, ink: Pen) {
  const t = s.t
  if (t < 3.48) alone(s)
  else if (t < 6.79) headwind(s)
  else if (t < 10.19) rescue(s, ink)
  else if (t < 11.97) eyes(s, ink)
  else if (t < 14.1) openWater(s, ink)
  else if (t < 17.55) barefoot(s, ink)
  else if (t < 23.87) shelter(s)
  else gather(s)
}