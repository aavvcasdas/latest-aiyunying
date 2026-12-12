import { actor } from './actors'
import { drops, ember, fireworks, flash, path, ping, trail } from './effects'
import { photo } from './memories'
import { alpha, arc, box, ease, fade, line, max, mist, mix, mod, oval, prog, sin, sparkle, type Pen, type Point } from './paint'
import { lamp, motes, pier } from './pier'
import { garland, heart, lantern, note, watch } from './props'
import { station, train } from './rail'
import { beat, energy } from './score'
import { coast } from './sea'
import type { Stage } from './stage'

function whisper(s: Stage) {
  const t = s.t, q = ease(26.67, 29.65, t), close = ease(27.39, 28.53, t)
  const listen = ease(28.3, 28.83, t)
  s.look(320 + 27 * (1 - q), 197 - q * 7, 1.63 + q * .75, -.028 + q * .046)
  coast(s, 'dream')
  pier(s, 'dream')
  s.layer(-88, g => {
    garland(g, t, 62, 1)
    lamp(g, 112, 271, t)
    lamp(g, 512, 271, t)
  })
  s.layer(0, g => {
    const w = actor(g, t, 'w', 278, 275, 138, {
      arm: .52, lean: .034 + .03 * close, head: -.05 + listen * .17,
      blush: listen, shut: t > 28.85, aura: '#fffce2',
    })
    const c = actor(g, t, 'c', 390 - 21 * close, 275, 141, {
      arm: .14 + .73 * close, lean: -.05 - .19 * close, head: .19 * close,
      aura: '#fffad4',
    })
    for (let i = 0; i < 3; i++) {
      const u = prog(27.35 + i * .36, 28.9 + i * .36, t)
      const [x,y] = path([c.eye[0] - 12, c.eye[1] + 10], [w.eye[0] + 6, w.eye[1]], u, 34 - 10 * i)
      mist(g, x, y, arc(u) * 17, '#ffb76079')
      heart(g, x, y, arc(u) * (6.7 - i), '#ff7384')
    }
    ping(g, w.eye[0] - 11, w.eye[1] - 26, t - 28.81, 22)
    line(g, ...w.hand, w.hand[0] + 13, w.hand[1] - 36, '#ffd692')
    ember(g, t, w.hand[0] + 13, w.hand[1] - 36, ease(29.18, 29.75, t) * .65)
  })
  motes(s, 91)
}

function july(s: Stage, ink: Pen) {
  const t = s.t, up = ease(30.54, 32.63, t)
  const flight = ease(30.99, 32.17, t), shoot = t < 33.39
  const zoom = 2.64 - 1.56 * up + .025 * energy(t)
  if (shoot) s.look(321, 203 - 58 * up, zoom, -.037 * arc(up))
  else s.look(337 - 25 * ease(33.4, 36.3, t), 182, 1.19 + .42 * ease(33.4, 36.5, t), .024 * sin(t * 1.4))
  coast(s, 'dark', { ships: false })
  fireworks(s, 32.16)
  pier(s, 'dark')
  const raise = ease(29.8, 30.86, t), pose = ease(33.47, 34.76, t)
  s.layer(0, g => {
    const w = actor(g, t, 'w', 280 - 12 * pose, 274, 122, {
      arm: .54 + .6 * raise, lean: .08 - .14 * up + .21 * pose, head: .21 * raise,
      pose: t < 33.67 ? 'side' : 'wave', frame: 2 + 1.8 * sin(t * 7), aura: '#fff491', blush: pose,
    })
    const c = actor(g, t, 'c', 369 + 4 * pose, 274, 124, {
      arm: 1.02, head: -.26 * raise, lean: -.11 + .17 * up - .2 * pose,
      pose: t < 33.76 ? 'side' : 'tilt', frame: 1 + 2 * pose, aura: '#fffad3',
    })
    if (t < 33.49) {
      const tip: Point = [w.hand[0] + 18, w.hand[1] - 30]
      const tip2: Point = [c.hand[0] - 27, c.hand[1] - 25 - 16 * raise]
      line(g, ...c.hand, ...tip2, '#ffcdaa')
      line(g, ...w.hand, ...tip, '#ffe599')
      ember(g, t, ...tip, .82)
      ember(g, t + .2, ...tip2, raise * .78)
      if (flight > 0 && flight < 1) {
        const f = (u: number) => path(tip, [320, 92], u)
        trail(g, f, flight, .44)
        ember(g, t, ...f(flight), 1)
      }
    } else {
      heart(g, 320, 131 - 13 * pose, 9 * arc(prog(34, 36.5, t)))
      mist(g, 321, 163, 138, '#ff99952b')
    }
  })
  if (!shoot) s.layer(53, g => {
    for (const x of [133, 484]) {
      box(g, x - 1, -40, 2, 135, '#271535')
      lantern(g, x, 81, t, 1.9)
    }
  })
  motes(s, shoot ? 57 : 107)
  flash(ink, s, fade(32.07, 32.67, t, .16) * .31)
  flash(ink, s, ease(36.32, 36.56, t))
}

function snapshot(s: Stage, ink: Pen) {
  const t = s.t, u = ease(36.61, 37.69, t), wind = prog(37.69, 40.39, t)
  s.look(295 + 80 * wind, 193 - 28 * wind, 1.25 + .32 * wind, -.071 * wind)
  coast(s, 'dark')
  pier(s, 'dark')
  const p: Point = [293 + 153 * wind, 194 - 105 * arc(wind * .84)]
  s.layer(0, g => {
    lamp(g, 555, 272, t)
    const x = 253 + 127 * wind, jump = arc(prog(38.18, 39.28, t))
    actor(g, t, 'w', x, 277 - 36 * jump, 96, {
      pose: jump > .04 ? 'side' : t > 37.98 ? 'walk' : 'side', arm: 1.32,
      lean: .015 + jump * .16, head: .14, shadow: 1 - jump,
    })
    ping(g, x + 14, 201, t - 37.81, 22)
    for (let i = 0; i < 23; i++) {
      const a = wind * (1 + (i % 5) / 6)
      sparkle(g, p[0] - a * 185, p[1] + sin(i * 30) * a * 105, arc(a) * 2.3)
    }
  })
  photo(s, 2, ...p, 573 - 473 * u - 36 * wind, -.11 + wind * .68, sin(wind * 9) * 1.13)
  flash(ink, s, 1 - ease(36.61, 37.08, t))
  motes(s)
}

function missed(s: Stage, ink: Pen) {
  const t = s.t, q = ease(40.62, 42.18, t)
  const dusk = ease(41.66, 42.12, t)
  s.look(320 - q * 4, mix(163, 189, q), mix(2.41, 1.21, q), -.12 * (1 - q))
  if (dusk < 1) coast(s, 'noon', { move: -40 })
  if (dusk > 0) coast(s, 'dark', { alpha: dusk })
  station(s, dusk < .6 ? 'noon' : 'dark', false, null)
  s.layer(0, g => {
    const r = 92 - 55 * q
    box(g, 318, 2, 4, 112, '#151328')
    watch(g, 320, 163 - 70 * q, r, 4.1 + 14.25 * q, dusk > .69)
    const left = prog(40.47, 42.14, t), right = prog(41.77, 43.59, t)
    alpha(g, 1 - dusk, () => actor(g, t, 'c', 389 - left * 192, 282, 109, { pose: 'walk', dir: -1 }))
    alpha(g, dusk, () => actor(g, t, 'w', 554 - 230 * right, 282, 109, { pose: 'walk', dir: -1 }))
    for (let j = 0; j < 4; j++) {
      const x = 350 + j * 30
      alpha(g, .19 * fade(41.71, 42.38, t), () => actor(g, t, 'c', x, 282, 109, { pose: 'walk', dir: -1 }))
    }
  })
  flash(ink, s, .36 * arc(dusk), '#f59e93')
}

function glassDoor(s: Stage) {
  const t = s.t, close = ease(45.52, 46.25, t), press = ease(43.78, 45.33, t)
  const x = 356, y = 277
  s.look(324, 193 - press * 12, 1.38 + .79 * press - .44 * close, .015 * arc(close))
  coast(s, 'dark')
  station(s, 'dark')
  train(s, x, 1 - close, g => {
    actor(g, t, 'c', x - 5, 235, 111, { arm: .51 + .54 * press, lean: -.12, head: .06, aura: '#ffd38d' })
  })
  s.layer(0, g => {
    const a = actor(g, t, 'w', 252 + 41 * press - 14 * close, y, 142, {
      arm: .13 + .98 * press - close, lean: .04 + .13 * press - .18 * close,
      head: .19 * press - .35 * close, shut: close > .78,
    })
    note(g, a.hand[0] + 6, a.hand[1] - 6, 26, -.16 - close * .65)
    ping(g, 356, 183, t - 46.19)
  })
  drops(s, .23 + .33 * close)
}

function running(s: Stage, ink: Pen) {
  const t = s.t, speed = prog(46.93, 51.34, t), pull = ease(49.16, 51.28, t)
  const stop = ease(50.79, 51.8, t)
  const x = 302 - speed * 45 + 80 * pull
  s.look(335 - 22 * pull, 182 + 22 * pull, 1.29 + .45 * pull, -.026 * arc(speed))
  coast(s, 'rain')
  station(s, 'rain')
  const shift = 630 * speed * speed
  if (t < 51.64) train(s, 384 + shift, 0)
  s.layer(0, g => {
    if (t < 51.64) {
      for (let i = 0; i < 16; i++) {
        const u = mod((t * t * 5 + i * 77), 881) - 102
        line(g, u, 94 + i * 11, u + 49 * speed, 94 + i * 11, '#fff3e570')
      }
      alpha(g, 1 - ease(48.28, 49.83, t), () => {
        g.beginPath()
        g.rect(393 + shift, 73, 43, 84)
        g.clip()
        actor(g, t, 'c', 415 + shift, 182, 90, { head: .16, alpha: .83, arm: 1.18, shadow: 0 })
        line(g, 393 + shift, 94, 430 + shift, 155, '#fff2dd5b', 4)
      })
    }
    const a = actor(g, t, 'w', x, 279, 113, {
      pose: t < 47.44 ? 'side' : t < 50.95 ? 'walk' : 'sad', arm: 1.09,
      lean: .04 + .16 * arc(speed) - .07 * stop, pace: 12, frame: t > 51.01 ? 4 : undefined,
    })
    if (t > 47.39 && t < 51.05) for (let j = 0; j < 3; j++) {
      const k = mod(t / beat + j * .37, 1)
      oval(g, x - k * 68, 280, 15 * k, 2, '#eed8ff66')
    }
    const drop = ease(49.1, 50.67, t)
    const [u, v] = path(a.hand, [247, 279], drop, 34)
    note(g, u, v, 32, drop * 5.92)
    mist(g, 247, 276, stop * 52, '#ffbc6966')
  })
  drops(s, .4 + speed * .6)
  const pass = fade(51.34, 51.93, t)
  flash(ink, s, pass * .85, '#171930')
}

function pickup(s: Stage, ink: Pen) {
  const t = s.t, u = ease(52.67, 54.61, t)
  s.look(300 - 52 * u, 244 - 29 * u, 2.08 + u * .92, -.02 * u)
  coast(s, 'rain')
  station(s, 'rain')
  let p: Point = [247, 277]
  s.layer(0, g => {
    const a = actor(g, t, 'w', 321 - u * 43, 279, 119, {
      dir: -1, arm: u * .61, head: .52 - u * .15, lean: -.66 * arc(u) - .17 * u,
    })
    p = path(p, a.hand, ease(53.44, 54.18, t))
    mist(g, ...p, 41, '#f5a35988')
    note(g, ...p, 34, -.32 + .56 * u)
  })
  const rise = ease(54.07, 54.93, t)
  photo(s, 0, ...p, rise * 235, -.1 * (1 - u), .51 - rise * .41)
  drops(s, max(0, 1 - u))
  flash(ink, s, .38 * rise)
}

export function firstRefrain(s: Stage, ink: Pen) {
  const t = s.t
  if (t < 29.77) whisper(s)
  else if (t < 36.61) july(s, ink)
  else if (t < 40.39) snapshot(s, ink)
  else if (t < 43.52) missed(s, ink)
  else if (t < 46.93) glassDoor(s)
  else if (t < 52.63) running(s, ink)
  else pickup(s, ink)
}