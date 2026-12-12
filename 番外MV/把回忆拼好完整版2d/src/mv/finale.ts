import { actor } from './actors'
import { cover } from './cover'
import { drops, fireworks, flash, path, ping, splash, trail } from './effects'
import { lettering } from './lettering'
import { fingertip, photo, table, tideGlow } from './memories'
import { alpha, arc, box, cos, ease, fade, hash, line, mist, mod, oval, prog, sin, sparkle, TAU, type Pen, type Point } from './paint'
import { bench, greenery, lamp, motes, pier } from './pier'
import { boat, garland, heart, jar, note, rice, suitcase, watch } from './props'
import { station, train } from './rail'
import { beat, energy } from './score'
import { coast, shallows } from './sea'
import { birds, cloudDeck } from './sky'
import type { Stage } from './stage'

function assemble(s: Stage) {
  const t = s.t, q = ease(125.93, 129.34, t)
  s.look(267 + 91 * q, 154 + 21 * q, 1.28 + .1 * q, -.08 + .12 * q)
  table(s, true)
  const pages: [0|1|2|3, number, number, number][] = [[0, 217, 116, -.139], [1, 422, 102, .085], [3, 214, 228, -.038], [2, 421, 213, -.17]]
  pages.forEach(([id, x, y, angle], i) => {
    const a = 125.92 + i * .743, d = i % 2 ? 1 : -1
    const k = ease(a, a + .61, t), p = ease(a + .58, a + .96, t)
    const [cx,cy] = path([x + d * 105, 419], [x, y], k)
    if (!k) return
    const w = 116 + 31 * (1 - k)
    const rotation = angle + d * (1 - k) * .34
    photo(s, id, cx, cy, w, rotation, d * .16 * (1 - k))
    if (p < 1) s.layer(26, g => {
      const u = w * .39 * d, v = w * .24
      fingertip(g, cx + u * cos(rotation) - v * sin(rotation) + d * 71 * p, cy + v * cos(rotation) + u * sin(rotation) + 236 * p, d, -.21 * d)
    })
  })
  motes(s, 34, .56)
}

function fallingTear(s: Stage, ink: Pen) {
  const t = s.t, close = ease(129.34, 131.31, t), drop = prog(131.69, 132.63, t)
  s.look(321 + drop * 15, 174 + 75 * drop ** 2, 2.13 + .82 * close, .026 * close)
  coast(s, 'rain', { ships: false })
  s.layer(0, g => {
    actor(g, t, 'w', 320, 276, 187, {
      pose: t < 131.58 ? 'big_idle' : 'big_blink', tear: close,
      blush: .84, shadow: 0,
    })
    const y = 196 + 54 * drop ** 2
    if (drop > 0) {
      oval(g, 335, y, 2 + drop, 5, '#8bd6ff')
      box(g, 333, y - 2, 1, 3, '#f4feff')
      mist(g, 335, y, 13, '#80cbff9a')
    }
  })
  photo(s, 2, 322, 279, 99, .09)
  drops(s, .36)
  flash(ink, s, ease(132.48, 132.74, t) * .84, '#e0f3ff')
}

function emptyPlaces(s: Stage, ink: Pen) {
  const t = s.t, first = t < 134.43, q = prog(first ? 132.73 : 134.43, first ? 134.43 : 136.14, t)
  s.look(301 + q * 31, 194, first ? 1.27 + q * .13 : 1.4 - q * .13)
  coast(s, first ? 'noon' : 'rain', { ships: false, flock: false })
  if (first) pier(s, 'noon')
  else station(s, 'rain')
  s.layer(0, g => {
    bench(g, 320, 278, 187)
    lamp(g, 175, 278, t, first ? .15 : 1)
    if (first) {
      const gone = 1 - ease(132.98, 134.21, t)
      actor(g, t, 'w', 280, 254, 89, { pose: 'wave', frame: 3, alpha: gone })
      actor(g, t, 'c', 362, 254, 92, { pose: 'tilt', frame: 3, alpha: gone })
      splash(g, 335, 294, q, 4)
    } else {
      note(g, 360, 248, 37, -.089)
      splash(g, 335, 294, q, 3.6)
    }
  })
  if (!first) drops(s, .98)
  flash(ink, s, (1 - ease(132.73, 132.97, t)) * .84, '#e0f3ff')
}

function rewindClock(s: Stage, ink: Pen) {
  const t = s.t, rewind = ease(136.14, 138.53, t), stop = ease(137.91, 138.49, t)
  s.look(325 - 27 * rewind, 186 + 32 * rewind, 1.14 + .84 * rewind, .053 * rewind)
  coast(s, 'rain')
  station(s, 'rain', false, 8.64 - 2.36 * rewind)
  if (t < 138.62) train(s, 980 - 1630 * rewind, 0)
  s.layer(0, g => {
    const x = 236 + 66 * rewind
    const a = actor(g, t, 'w', x, 277, 118, {
      dir: -1, arm: 1.36 - .98 * stop,
      head: .27 * stop, lean: -.24 + stop * .26, shut: stop > .88,
    })
    note(g, a.hand[0] - 11, a.hand[1], 28, -.23)
    for (let i = 0; i < 16; i++) {
      const x = 320 + sin(i * 61.23) * 297
      const y = mod(i * 73 - t * 154, 440) - 50
      sparkle(g, x, y, 1.1 + sin(i), '#aff4ff')
    }
  })
  drops(s, 1 - stop)
  flash(ink, s, .49 * ease(138.33, 139.49, t), '#191333')
}

function thanks(s: Stage, ink: Pen) {
  const t = s.t, q = ease(139.54, 142.39, t)
  s.look(324 - q * 28, 198 - 21 * q, 2.29 - 1.08 * q, -.054 * arc(q))
  coast(s, 'dawn')
  pier(s, 'dawn')
  s.layer(0, g => {
    lamp(g, 86, 271, t, .25)
    const a = actor(g, t, 'w', 323, 275, 138, {
      pose: t < 140.34 ? 'big_blink' : t < 140.85 ? 'big_idle' : 'side',
      head: -.09 + q * .39, lean: -.13 * q, arm: .64 + q * .43,
      blush: .67, aura: '#ffd863', 
    })
    const lift = ease(140.82, 141.42, t)
    const p = path([361, 259], a.hand, lift)
    const pour = ease(141.33, 142.35, t)
    jar(g, ...p, 15 - 15 * pour, t, 1.03 * pour)
    for (let i = 0; i < 36; i++) {
      const k = prog(141 + .025 * i, 142.16 + .03 * i, t)
      if (!k) continue
      const q = path(p, [hash(i + 83) * 637, 86 * hash(i) - 61], k, 42)
      mist(g, ...q, 19, '#ff9c3887')
      sparkle(g, ...q, 4.6 * arc(k) + 1)
    }
    ping(g, 369, 188, t - 141.27, 27)
    birds(g, t, 492 - 184 * q, 137 - 33 * q, 6, 1.37, '#fffddc')
  })
  motes(s, 86)
  flash(ink, s, .5 * (1 - prog(139.54, 139.87, t)))
}

function proof(s: Stage, ink: Pen) {
  const t = s.t, move = prog(142.95, 146.36, t)
  s.look(293 + move * 61, 170, 1.2 + .11 * sin(move * TAU), -.04 * sin(t * 2))
  coast(s, 'dawn', { move: 60 - 165 * move })
  s.layer(-120, g => shallows(g, t, 'dawn'))
  const moments = [0, 1, 4, 3, 2] as const
  moments.forEach((id, i) => {
    const m = (move * 3.53 - i * .61) * 1.22
    const k = Math.exp(-m * m * 1.28)
    if (k < .012) return
    const x = 434 - m * 318 - move * 141, y = 167 + sin(i + m * 2) * 29
    const w = 124 + k * 72
    photo(s, id, x, y, w, sin(i * 94) * .21 - .25 * m, .43 * m, k * .63 + .37, -80 + i * 29)
  })
  motes(s, 102, 1.36, -3)
  flash(ink, s, ease(146.09, 146.36, t) * .73)
}

function halves(s: Stage, ink: Pen, sync: boolean) {
  const t = s.t, dt = t - (sync ? 166.53 : 146.36), u = ease(.07, sync ? 2.23 : 3.36, dt)
  const lift = sync ? u : ease(3.44, 4.51, dt)
  s.look(320, 180, 1.06 + u * .17)
  const poses: Point[] = []
  for (const dir of [-1, 1] as const) {
    s.split = dir
    const left = dir < 0
    const mood = left ? (sync ? 'dawn' : 'dark') : (sync ? 'dark' : 'dawn')
    const offset = left ? -61 : 67
    coast(s, mood, { ships: false, move: offset, wind: offset })
    pier(s, mood, offset)
    const x = 320 + dir * (136 - u * 28)
    s.layer(0, g => {
      if (left) lamp(g, 89, 272, t)
      else suitcase(g, x + 64, 279)
      const p = actor(g, t, left ? 'w' : 'c', x, 276, 132, {
        arm: .49 + lift * .74, head: (left ? 1 : -1) * (.19 * u - .07 + lift * .12),
        lean: dir * .092 * lift, shut: sync && u > .67, blush: u * .83, aura: '#fff4dc',
      })
      poses.push([p.hand[0] - dir * 11, p.hand[1] - 9])
      if (!sync) tideGlow(g, p.eye[0], p.eye[1], t)
    })
    if (!sync && dt < 4.57) s.plane(...poses.at(-1)!, 33, left ? -.16 : Math.PI + .22, left ? 'blue' : 'coral')
  }
  s.split = 0
  s.layer(0, g => {
    line(g, 263, -40, 378, 400, '#fffbdc', 2)
    if (sync) {
      watch(g, 319, 175, 46 + energy(t) * 3, 8.3 - 2.48 * u, true)
      ping(g, 320, 178, dt - 2.16, 61)
    } else {
      sparkle(g, 306 + 27 * u, 125 + u * 104, 7)
    }
  })
  if (!sync && dt >= 4.57) {
    const fly = prog(4.57, 6.41, dt)
    for (let i = 0; i < 2; i++) {
      const f = (v: number): Point => path(poses[i], i ? [153, 0] : [489, 56], v, 52)
      s.layer(2, g => trail(g, f, fly, .41))
      s.plane(...f(fly), 33 + 9 * sin(fly * 3), i ? Math.PI + .43 : -.35, i ? 'coral' : 'blue', .62 * cos(t * 4))
    }
  }
  motes(s, 63)
  flash(ink, s, sync ? .47 * ease(2.76, 3.09, dt) : .73 * (1 - ease(0, .37, dt)))
}

function airMail(s: Stage, ink: Pen) {
  const t = s.t, q = prog(152.81, 155.91, t)
  s.look(300 + 60 * q, 112, 1.25, .12 * sin(q * 5))
  coast(s, 'dream', { shore: false, ships: false, flock: false, wind: -90 * q })
  cloudDeck(s, q)
  for (const dir of [-1, 1]) {
    const f = (u: number): Point => [320 + dir * cos(u * 5.12) * (227 - 173 * u), 119 + dir * 61 * sin(u * 5.12) - 26 * u]
    const [x,y] = f(q), grow = ((dir * sin(5 * q) + 1.4) * 22 + 23)
    s.layer(0, g => {
      trail(g, f, q, .37)
      mist(g, x, y, grow, dir === 1 ? '#ff976994' : '#87efff7d')
    })
    s.plane(x, y, grow, (dir === 1 ? Math.PI : 0) + .4 * sin(q * 7), dir === 1 ? 'coral' : 'blue', dir * .78 * sin(q * 13), 15)
  }
  motes(s, 106, 1, -8)
  flash(ink, s, ease(155.58, 155.93, t) * .64)
}

function newSky(s: Stage, ink: Pen) {
  const t = s.t, q = ease(155.91, 158.57, t)
  const close = ease(159.46, 161.19, t), dissolve = ease(161.42, 162.68, t)
  s.look(320, 137 + 37 * q + 29 * close, 1.49 - .42 * q + .93 * close, .038 - .071 * q)
  coast(s, 'dark', { ships: false, flock: false })
  fireworks(s, 158.21, true)
  pier(s, 'dark')
  s.layer(0, g => {
    lamp(g, 93, 276, t)
    lamp(g, 547, 276, t)
    if (q < .83) {
      const [x,y] = path([320, 206], [320, 92], q, 24)
      for (const i of [-1, 1]) {
        const f = (u: number): Point => [x + i * 72 * sin(u * 7), y + (q - u) * 114]
        sparkle(g, ...f(q), 7)
        trail(g, f, q, .36)
      }
    }
    const w = actor(g, t, 'w', 266, 279, 117, {
      arm: 1.16 - dissolve, head: .25 - .31 * close, lean: .117 * close,
      blush: close, aura: '#fff282', shut: t > 161.6,
    })
    const c = actor(g, t, 'c', 371, 279, 118, {
      arm: 1.06, head: -.29 + .36 * close, lean: -.13 * close, alpha: 1 - dissolve,
      aura: '#ffc77e', blush: close, shut: t > 161.07,
    })
    if (close < 1) {
      for (let j = 0; j < 11; j++) {
        const k = j / 11
        const p = path(w.hand, c.hand, k, 13)
        sparkle(g, ...p, 1 + hash(j) * 1.33, '#ffa056')
      }
    }
    heart(g, 320, 214 - close * 81, arc(close) * 11)
    if (dissolve) for (let i = 0; i < 89; i++) {
      const u = 370 + (hash(i * 38) - .5) * 81 + dissolve * 148 * sin(i * 31)
      const v = 171 + hash(i + 71) * 101 - dissolve * 166
      sparkle(g, u, v, arc(dissolve) * (1 + hash(i + 14) * 3))
    }
  })
  if (!close) s.layer(93, g => garland(g, t, -6, 1.53))
  greenery(s, 'dark', 28)
  motes(s, 129)
  flash(ink, s, (1 - ease(155.91, 156.31, t)) * .61 + arc(prog(158.16, 158.67, t)) * .22)
}

function catchFlight(s: Stage) {
  const t = s.t, u = prog(162.75, 166.53, t), grab = ease(164.72, 165.98, t)
  const x = 188 + 165 * ease(162.74, 165.73, t)
  s.look(283 + 76 * u, 199 - 24 * arc(u), 1.13 + .72 * grab, -.069 * arc(u))
  coast(s, 'dawn', { move: 147 - 289 * u, wind: 40 - 95 * u })
  const leap = arc(prog(164.42, 165.51, t))
  let paper: Point = [0,0]
  const f = (v: number): Point => [527 - 151 * v, 69 + 78 * v - 32 * sin(7 * v)]
  s.layer(0, g => {
    shallows(g, t, 'dawn', 251)
    const a = actor(g, t, 'w', x, 274 - leap * 53, 119, {
      pose: t < 164.42 ? 'walk' : 'side', head: .26 - grab * .33, shadow: 0, lean: .18 - grab * .15, arm: 1.26 - .49 * grab, blush: .68,
    })
    if (!leap) for (let i = 0; i < 3; i++) {
      const k = mod(t / beat + i * .32, 1)
      splash(g, x - k * 33 * (1 - grab), 277, k, .87)
    }
    trail(g, f, u)
    paper = path(f(u), [a.hand[0] + 8, a.hand[1] - 6], ease(164.58, 165.28, t))
    ping(g, ...paper, t - 165.27, 48)
    splash(g, x, 273, prog(165.48, 166.38, t), 1.91)
    mist(g, ...paper, 38, '#ffb45b9b')
  })
  s.plane(...paper, 39 - 11 * grab, Math.PI - .28 + sin(5.2 * u) * .41, 'coral', .54 * sin(11 * u))
  motes(s, 65, .77, -3)
}

function launchBoat(s: Stage, ink: Pen) {
  const t = s.t, down = ease(169.77, 171.64, t), sail = ease(171.44, 173.09, t)
  s.look(287 + sail * 124, 216 + 33 * down, 2.14 - 1.02 * sail, .064 * arc(down))
  coast(s, 'sunset', { shore: false })
  s.layer(0, g => {
    shallows(g, t, 'sunset', 236)
    const w = actor(g, t, 'w', 238, 257, 118, { arm: 1 - .42 * down, head: -.15, lean: .61 * down - .47 * sail, shadow: 0 })
    const [x, y] = path(w.hand, [355 + sail * 87, 243 - 8 * sail], ease(170.92, 173.01, t))
    if (t < 170.37) note(g, x + 12, y - 3, 44, .19)
    else boat(g, x + 17, y, 45, sin(t * 5) * .09)
    if (sail > 0) {
      oval(g, x + 17, y + 6, 26, 2, '#fff39c80')
      splash(g, x, y, sail, .83)
    }
    splash(g, 241, 253, mod(.66 * t, 1), 1.28)
  })
  flash(ink, s, (1 - ease(169.66, 169.99, t)) * .47)
  motes(s, 93)
}

function rememberSelf(s: Stage, ink: Pen) {
  const t = s.t, take = ease(173.19, 174.97, t), calm = ease(175.43, 177.62, t)
  s.look(361 - 40 * take, 195 - 11 * take, 1.23 + .84 * take - .14 * calm, -.023 + .023 * calm)
  coast(s, 'sunset', { move: -14 })
  pier(s, 'sunset')
  s.layer(0, g => {
    lamp(g, 147, 271, t)
    lamp(g, 534, 271, t)
    const yum = fade(175.48, 177.42, t, .45)
    const w = actor(g, t, 'w', 326, 269, 141, {
      pose: t < 174.88 ? 'side' : t < 176.85 ? 'eat' : t < 177.82 ? 'big_blink' : 'big_wave',
      arm: .24 + .67 * take, head: -.24, frame: t < 176.86 ? 1 + 4 * yum : 0,
      lean: sin(t * 6) * calm * .031, blush: .87, 
    })
    if (t < 174.88) {
      const p = path([389, 254], [w.hand[0] + 9, w.hand[1] - 5], take)
      rice(g, ...p, 1.73, 1, t)
    }
    if (t > 176.86) rice(g, 327, 224 + calm * 8, 1.68, 0, t)
    ping(g, 346, 181, t - 176.53, 43)
    heart(g, 371, 142 - calm * 25, calm * 8)
    tideGlow(g, 322, 167, t)
  })
  motes(s, 98)
  flash(ink, s, .52 * ease(178.34, 178.77, t))
}

function end(s: Stage, ink: Pen) {
  const t = s.t
  cover(s)
  alpha(ink, ease(178.77, 179.51, t), () => lettering(ink, s.width, s.height, t))
  flash(ink, s, .52 * (1 - ease(178.77, 179.34, t)))
}

export function finale(s: Stage, ink: Pen) {
  const t = s.t
  if (t < 129.34) assemble(s)
  else if (t < 132.73) fallingTear(s, ink)
  else if (t < 136.14) emptyPlaces(s, ink)
  else if (t < 139.54) rewindClock(s, ink)
  else if (t < 142.95) thanks(s, ink)
  else if (t < 146.36) proof(s, ink)
  else if (t < 152.81) halves(s, ink, false)
  else if (t < 155.91) airMail(s, ink)
  else if (t < 162.75) newSky(s, ink)
  else if (t < 166.53) catchFlight(s)
  else if (t < 169.66) halves(s, ink, true)
  else if (t < 173.07) launchBoat(s, ink)
  else if (t < 178.77) rememberSelf(s, ink)
  else end(s, ink)
}