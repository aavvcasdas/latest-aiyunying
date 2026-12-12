import { actor } from './actors'
import { bubbles, drops, fireworks, flash, path, ping, splash, trail } from './effects'
import { photo, tideGlow, undertow } from './memories'
import { abs, alpha, arc, box, cos, ease, fade, hash, min, mist, mod, oval, prog, random, round, sin, sparkle, TAU, type Pen, type Point } from './paint'
import { heart, jar, note, parasol, suitcase, watch } from './props'
import { cabin, glass } from './rail'
import { coast } from './sea'
import type { Stage } from './stage'

const vibration = (t: number) => sin(t * 8.86) * 1.48 + sin(t * 26.36) * .38

function emptySeat(s: Stage, ink: Pen) {
  const t = s.t, slide = ease(84, 87.4, t), rain = ease(86.81, 87.62, t)
  const touch = ease(87.84, 89.46, t), back = ease(89.87, 90.66, t)
  const dream = fade(84.2, 86.77, t, .74)
  if (t < 87.45) s.look(301 + slide * 72, 184 + vibration(t), 1.02 + slide * .27)
  else s.look(305 - touch * 22, 197 + vibration(t), 1.39 + .47 * touch, -.028)
  if (rain < 1) coast(s, 'sunset', { move: -(t - 84) * 49 + 94 })
  coast(s, 'rain', { move: 48 - (t - 87) * 36, alpha: rain })
  cabin(s, true, .87)
  s.layer(0, g => {
    const x = 238 + 27 * touch
    if (dream > 0) {
      actor(g, t, 'c', 393, 286, 135, { pose: 'read', frame: 3, alpha: dream * .72, shadow: 0 })
      alpha(g, dream * .74, () => suitcase(g, 479, 286))
    }
    const w = actor(g, t, 'w', x, 285, 146, {
      pose: t < 84.74 || t > 90.46 ? 'sad' : 'side', frame: 4, arm: touch - back,
      head: -.23 * slide + touch * .43, lean: -.08 + .27 * touch - .08 * back,
    })
    if (t > 87.45) {
      const ghost = fade(87.53, 90.17, t, .61)
      const c = actor(g, t, 'c', 378 - touch * 41, 256, 127, {
        alpha: ghost * .51, arm: .82, lean: -.13, head: -.14, shadow: 0, tint: '#b5eaff',
      })
      alpha(g, ghost * .52, () => parasol(g, c.hand, 205, 1, -.16, t))
      ping(g, ...w.hand, t - 89.42, 27, '#aadeff')
    } else {
      note(g, 368, 285, 43, -.17)
    }
    suitcase(g, 156, 287, true)
  })
  glass(s, rain > .32)
  flash(ink, s, 1 - ease(84, 84.36, t), '#10152d')
}

function clearing(s: Stage) {
  const t = s.t, reach = ease(90.95, 91.94, t), sweep = ease(92.12, 93.13, t)
  const intro = ease(90.78, 91.86, t), catchLight = t > 93.77
  const night = ease(95.49, 96.61, t)
  if (catchLight) s.look(322, 197 + vibration(t), 1.78 + .06 * sin(t * 3))
  else s.look(326 - 43 * intro + 39 * sweep, 191 + vibration(t), 1.49 + .37 * intro - .78 * sweep)
  if (night < 1) coast(s, 'dawn', { move: 84 - (t - 91) * 27 })
  if (night) coast(s, 'dark', { alpha: night })
  cabin(s, true, .65)
  const x = 238 + 27 * reach + 82 * sweep
  s.layer(-25, g => {
    // Wipe through the condensation, following the sleeve rather than the camera.
    box(g, 72, 45, 495, 179, '#849ab7b8')
    const r = random(837)
    for (let i = 0; i < 240; i++) {
      box(g, 74 + r() * 490, 45 + r() * 172, 1, r() * 5, '#cfecff78')
    }
    g.globalCompositeOperation = 'destination-out'
    for (let i = 0; i < 26; i++) {
      const u = min(i / 25, sweep)
      oval(g, 281 + 92 * u, 187 - 20 * sin(u * Math.PI), (27 + 17 * u) * reach, (27 + 27 * u) * reach, '#000')
    }
  }, 1 - ease(92.92, 93.63, t), [68, 39, 507, 196])
  s.layer(0, g => {
    const a = actor(g, t, 'w', x, 283, 153, {
      arm: catchLight ? .78 : reach * (.85 + arc(sweep) * .45), head: .12,
      lean: .046 + .16 * reach - .07 * sweep, dir: catchLight ? -1 : 1,
      blush: sweep, aura: '#f9fcff',
    })
    if (!catchLight) {
      if (reach > .8) sparkle(g, ...a.hand, 4.2)
      ping(g, ...a.hand, t - 92.89, 44)
      suitcase(g, 156, 285, true)
    } else {
      const jarX = a.hand[0] - 4, jarY = a.hand[1] + 3
      jar(g, jarX, jarY, (t - 93.77) * 9, t, .13 * sin(t * 7))
      for (let i = 0; i < 11; i++) {
        const k = prog(93.48 + i * .137, 94.42 + i * .137, t)
        if (k < .01 || k >= 1) continue
        const p = path([140 + hash(i + 87) * 154, 98 + 79 * hash(i)], [jarX, jarY - 12], k, 38)
        mist(g, ...p, 14, '#f8e36e98')
        sparkle(g, ...p, 4 + 1.35 * sin(t * 11 + i))
      }
      const open = ease(95.25, 96, t)
      note(g, 252 - open * 74, 252 - open * 139, 35, -.3 - open * 2.23, false)
      tideGlow(g, jarX, jarY, t)
      ping(g, jarX, jarY, t - 95.76, 31)
    }
  })
  glass(s, false)
}

function reply(s: Stage) {
  const t = s.t, turn = ease(96.57, 99.53, t)
  s.look(340 - 56 * turn, 191 + vibration(t), 1.56 + .39 * turn, .033 * (1 - turn))
  coast(s, 'dark')
  cabin(s, false, -.8)
  let mark: Point = [320, 201]
  s.layer(0, g => {
    const c = actor(g, t, 'c', 369, 283, 164, {
      arm: .69 + turn * .34, lean: -.13, head: .27 - .12 * turn, shut: t > 98.9,
      aura: '#ffb986',
    })
    mark = [c.hand[0] - 14, c.hand[1] - 8]
    suitcase(g, 472, 282)
    mist(g, ...mark, 85, '#ffba6459')
    const u = prog(98.3, 99.72, t)
    const f = (v: number): Point => [mark[0] - v ** 2 * 206, mark[1] - v * 102]
    trail(g, f, u)
    const p = f(u)
    heart(g, p[0], p[1] - 32, 8 * arc(u))
  })
  const release = ease(98.6, 99.67, t)
  s.plane(mark[0] - release * 218, mark[1] - release * 102, 51, Math.PI + .26 + sin(t * 4) * .12, 'blue', .51)
  glass(s)
}

function familiarSky(s: Stage, ink: Pen) {
  const t = s.t, start = 102.08, glance = ease(99.87, 101.58, t)
  const reflection = t >= 103.29, tilt = ease(103.38, 106.12, t)
  if (!reflection) s.look(269 + 59 * glance, 185 - 32 * glance, 1.53 - .39 * glance, -.028 * glance)
  else s.look(327, 194 + 32 * tilt, 1.22 + 1.18 * tilt, -.082 * tilt)
  coast(s, 'dark', { ships: false, move: 69 - 33 * (t - 101) })
  fireworks(s, start)
  if (!reflection) {
    cabin(s, true, .77)
    s.layer(0, g => {
      actor(g, t, 'w', 213, 286, 154, { head: .03 + .28 * glance, arm: .34, lean: -.07, aura: '#fff1bf' })
      jar(g, 278, 269, 15, t)
      mist(g, 310, 132, 138, '#e7868e61')
    })
    glass(s)
  } else {
    s.layer(-102, g => {
      for (let i = 0; i < 180; i++) {
        const k = hash(38 + i)
        const x = 320 + (hash(345 + i) - .5) * 172, y = 210 + k * 80
        box(g, x + sin(t * 4 + i) * 3, y, 6 + 2 * cos(t * 3 + i), 1, '#ffe09588')
      }
      const a = fade(103.33, 105.95, t, .76)
      alpha(g, .82 * a, () => {
        for (const x of [241, 402]) {
          const isWhale = x < 300
          actor(g, t, isWhale ? 'w' : 'c', x, 204, 89, { arm: 1.13, head: .27, tint: '#e0c8ff' })
        }
      })
      const fall = prog(104.94, 105.86, t)
      if (fall > 0) {
        const y = 66 + 162 * fall ** 2
        if (fall < 1) oval(g, 319, y, 3, 5, '#beebff')
        splash(g, 319, 229, prog(105.86, 106.73, t), 2.9)
      }
    })
    drops(s, tilt * .63)
    flash(ink, s, ease(106.15, 106.51, t), '#39c2d5')
  }
}

function drowning(s: Stage, ink: Pen) {
  const t = s.t, u = prog(106.51, 110.29, t)
  s.look(310, 141 + u * 55, 1.14 + .27 * u, -.12 + u * .21)
  undertow(s)
  const x = 278 + 59 * sin(u * 4), y = 88 + 210 * u + 31 * sin(u * 5)
  const p: Point = [368 + sin(5 * u) * 53, 87 + 133 * u]
  photo(s, 2, ...p, 63 + 37 * u, -.56 + u * .89, .66 * sin(t * 2.4))
  s.layer(1, g => {
    actor(g, t, 'w', x, y, 132, {
      pose: t < 107.01 ? 'surprise' : 'side', lean: .29 + sin(u * 4) * .52,
      arm: 1, head: -.052, shadow: 0, aura: '#d2ffff',
    })
    mist(g, x, y, 90, '#5edcfa44')
  })
  bubbles(s, 94, 1.55)
  flash(ink, s, 1 - ease(106.51, 106.97, t), '#39c2d5')
}

function orbit(s: Stage) {
  const t = s.t, u = ease(110.36, 113.24, t)
  s.look(320, 182, 1.56 - .55 * u, .077 * sin(t * 2.58))
  undertow(s)
  s.layer(-166, g => {
    const h = 9.44 + 3.91 * u
    watch(g, 320, 177, 133, h, true)
    for (let j = 0; j < 48; j++) {
      const a = j * TAU / 48 + 3 * u
      sparkle(g, 320 + cos(a) * 148, 177 + sin(a) * 148, j % 4 ? 1.35 : 3.67, '#f9da8d')
    }
  }, .72)
  const separation = 53 + 108 * u
  s.layer(1, g => {
    const w = actor(g, t, 'w', 320 - separation, 222 + u * 54, 110, { arm: 1.13, lean: .26, head: .16, shadow: 0 })
    const c = actor(g, t, 'c', 320 + separation, 222 - u * 54, 110, { arm: .81, lean: -.23, head: .19, shadow: 0, alpha: 1 - u * .67 })
    for (let j = 0; j < 63; j++) {
      if (abs(j - 31) < 30 * u * u) continue
      const [x,y] = path(w.hand, c.hand, j / 62, -18 * arc(u))
      box(g, x, y + sin(t * 4 + j / 4) * u * 4, 3, 1, '#ff9070')
    }
    ping(g, 321, 196, t - 111.97, 32, '#ffbb80')
  })
  bubbles(s, 74)
}

function letGo(s: Stage) {
  const t = s.t, k = ease(113.43, 115.62, t), u = ease(115.34, 116.83, t)
  s.look(293 + u * 35, 188, 2.1 - .82 * u, -.027 - u * .2)
  undertow(s)
  let corner: Point = [300, 185]
  s.layer(0, g => {
    const a = actor(g, t, 'w', 255, 248 + 36 * u, 151, {
      lean: -.12 + .13 * k - .33 * u, head: -.34 + .32 * k,
      shadow: 0, arm: .5 + k * .52, shut: t > 115.84, tear: k,
    })
    corner = path([a.hand[0] + 36, a.hand[1] + 2], [403, 84], u, 25)
    mist(g, ...corner, 66, '#ffc38381')
  })
  photo(s, 0, ...corner, 61 - 23 * u, -.12 - .52 * u, u * 1.39)
  bubbles(s, 70)
}

function lightToKeep(s: Stage, ink: Pen) {
  const t = s.t, meet = ease(116.83, 119.01, t), vanish = ease(119.09, 119.96, t), wake = ease(119.9, 122.4, t)
  if (t < 119.19) s.look(336, 163 + sin(t * 1.4) * 11, 1.31 + meet * .65, -.09 * arc(meet))
  else s.look(278 + 57 * wake, 178, 1.58 + .77 * wake, .035 * sin(t))
  undertow(s, wake)
  let mark: Point = [348, 204]
  s.layer(0, g => {
    const x = 416 - 46 * meet, y = 194 + 34 * meet - 79 * vanish
    const c = actor(g, t, 'c', x, y, 152, { shadow: 0, arm: .92, lean: -.24, head: .27, shut: true, alpha: 1 - vanish, aura: '#fff0bb' })
    const a = actor(g, t, 'w', 226 + 45 * meet + 55 * wake, 263 - 20 * meet, 139, {
      shadow: 0, arm: 1.12, head: .16, lean: .26 - .36 * vanish,
      pose: t > 120.41 ? 'big_blink' : 'side', tear: vanish * (1 - wake), blush: wake,
    })
    mark = path([c.hand[0] - 8, c.hand[1]], [324, 219], vanish)
    const flare = 1 - vanish
    mist(g, ...mark, 128 * flare, '#ff96276d')
    if (t < 119.54) {
      for (let i = 0; i < 53; i++) {
        const v = i / 53, p = path(a.hand, c.hand, v)
        sparkle(g, p[0], p[1] + 7 * sin(v * 15 + t * 3), 1.6 * hash(i + 99), '#ffe283')
      }
    }
    tideGlow(g, 336, 217, t)
    ping(g, 325, 189, t - 119.16, 65)
  })
  if (vanish) photo(s, 5, ...mark, 65 * vanish, .14, .06, vanish)
  bubbles(s, 61 + round(99 * wake))
  flash(ink, s, arc(vanish) * .42)
}

function rewind(s: Stage, ink: Pen) {
  const t = s.t, q = prog(122.53, 125.93, t)
  s.look(320, 180, 1.24 + q * .36, -.1 - q * .15)
  undertow(s)
  const shift = 144 * t + 880 * q * q
  for (let i = -1; i <= 1; i++) {
    const y = 180 + 164 * i
    const start = shift * (i === 0 ? 1 : -1)
    s.layer(-29, g => {
      box(g, -143, y - 78, 926, 156, '#15142c')
      for (let x = -143 + mod(start, 17); x < 783; x += 17) {
        box(g, x, y - 73, 8, 6, '#f1d098')
        box(g, x, y + 67, 8, 6, '#f1d098')
      }
    }, 1, [-144, y - 79, 928, 158])
    const ids = [4, 0, 5, 1, 3, 2] as const
    for (let j = 0; j < 6; j++) {
      const x = mod(start + (j + i * .33) * 149, 894) - 120
      photo(s, ids[j], x, y, 134, 0, 0, i ? .53 : 1)
    }
  }
  flash(ink, s, fade(124.79, 125.92, t, .49) * .88, '#110d26')
}

export function passing(s: Stage, ink: Pen) {
  const t = s.t
  if (t < 90.78) emptySeat(s, ink)
  else if (t < 96.57) clearing(s)
  else if (t < 99.67) reply(s)
  else if (t < 106.51) familiarSky(s, ink)
  else if (t < 110.29) drowning(s, ink)
  else if (t < 113.42) orbit(s)
  else if (t < 116.83) letGo(s)
  else if (t < 122.53) lightToKeep(s, ink)
  else rewind(s, ink)
}