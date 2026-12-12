import { actor } from './actors'
import { blink, flash, path, ping } from './effects'
import { photo, table } from './memories'
import { arc, box, cos, ease, fade, hash, line, mist, mix, mod, oval, prog, ramp, sin, sparkle, TAU, type Pen, type Point } from './paint'
import { bench, lamp, motes } from './pier'
import { garland, heart, note, rice, suitcase } from './props'
import { station, train } from './rail'
import { beat } from './score'
import { coast } from './sea'
import { heavens } from './sky'
import type { Stage } from './stage'

function wakePhotos(s: Stage, ink: Pen) {
  const t = s.t, z = ease(57.51, 58.31, t)
  s.look(295 + (t - 55) * 13, 179 - 18 * z, 1.14 + .62 * z, -.055 * sin(t * 2.3))
  table(s)
  for (const id of [0, 1, 2, 4] as const) {
    const i = id === 4 ? 3 : id, k = ease(54.91 + .61 * i, 55.52 + .61 * i, t)
    const x = [148, 488, 248, 333][i], y = [132, 147, 204, 173][i]
    const r = [-.23, .21, -.08, .11][i]
    photo(s, id, x, y - (1 - k) * 371, 161 + (1 - k) * 122 + (id === 4 ? 287 * z : 0), r + 1 - k, .7 * (1 - k))
    flash(ink, s, fade(55.31 + i * .61, 55.61 + i * .61, t, .14) * .23)
  }
  flash(ink, s, .38 * (1 - ease(54.94, 55.28, t)))
}

function stall(g: Pen) {
  const edge = '#462035'
  for (const u of [137, 503]) {
    box(g, u - 8, 10, 16, 323, edge)
    box(g, u - 5, 10, 7, 333, '#ad4e3b')
    box(g, u - 4, 10, 2, 333, '#ed7147')
    box(g, u - 7, 99, 13, 48, '#fee09e')
    box(g, u - 6, 111, 10, 16, '#d24539')
  }
  for (let i = -1; i < 15; i++) {
    const x = 125 + i * 30, color = i % 2 ? '#ef6752' : '#fff1b9'
    box(g, x, 0, 31, 47, color)
    oval(g, x + 15, 44, 15, 13, color)
    box(g, x, 41, 31, 2, '#88353c6e')
  }
  box(g, 26, 60, 70, 218, '#6a2d43')
  box(g, 544, 60, 70, 218, '#6a2d43')
  box(g, 270, 49, 100, 37, edge)
  box(g, 272, 51, 96, 33, '#ffc877')
  box(g, 274, 53, 92, 29, '#963340')
  g.fillStyle = '#fff0be'
  g.textAlign = 'center'
  g.font = '18px Song'
  g.fillText('饭 团', 320, 74)
}

function grain(s: Stage) {
  const t = s.t, eat = ease(59.41, 60.13, t), lean = ease(60.28, 60.95, t), chew = sin((t - 60) * 16)
  const handout = ease(58.33, 59.49, t)
  s.look(333 - eat * 37, 174 - eat * 5, 1.29 + eat * .86 - .19 * lean, .017 * sin(t * 4))
  coast(s, 'sunset')
  s.put(s.asset('stall', 640, 350, stall), 0, 0, -123)
  s.layer(-80, g => garland(g, t, 7, 1.4))
  s.layer(0, g => {
    const a = actor(g, t, 'w', 252, 267 + chew * eat * 2, 145, {
      pose: t < 59.41 ? 'side' : eat < .79 ? 'eat' : 'big_blink',
      arm: .85, lean: .13 * handout - .06 * eat, head: -.1, 
      frame: 2 + eat * 3, blush: .74,
    })
    const girl = actor(g, t, 'c', 384 - 26 * handout - 37 * lean, 263, 144, {
      arm: .73 + .19 * handout + .23 * lean, lean: -.24 * handout - .096 * lean,
      head: .04, shut: t > 61.06,
    })
    const [bx,by] = path(girl.hand, a.hand, handout, 17)
    if (t < 59.46) rice(g, bx - 4, by - 6, 1.23, 1, t)
    const scoop = ease(59.98, 60.32, t)
    if (scoop) {
      const [u,v] = path([273,192], girl.hand, ease(60.91, 61.22, t))
      oval(g, u, v, 3, 1.6, '#ffffff')
      mist(g, u, v, 7, '#ffe75363')
    }
    box(g, 102, 235, 435, 38, ramp(g, 234, 30, '#ffe4ac','#dc8c52','#8d4a40'))
    box(g, 101, 258, 437, 72, ramp(g, 258, 59, '#56263b', '#38162e'))
    box(g, 102, 265, 435, 4, '#ed8644')
    for (let i = -1; i < 3; i++) {
      rice(g, 441 + i * 23, 244, .83, 1, t)
      rice(g, 154 + i * 24, 244, .83, 1, t)
    }
    if (eat >= .79) rice(g, 251, 244, 1.24, 0, t)
    heart(g, 283, 124, 8 * arc(prog(60.38, 61.72, t)))
    ping(g, 273, 189, t - 60.99, 28)
  })
  motes(s, 34)
}

function cloudbank(g: Pen, time: number, near: boolean) {
  const y = near ? 344 : 284
  box(g, -144, y, 928, 142, near ? '#332761' : '#b571c4')
  for (let i = 0; i < 59; i++) {
    const x = mod(i * 23 - time * (near ? 128 : 53), 1188) - 274
    const u = (near ? 56 : 49) * hash(i + 34)
    const col = near ? ['#433572', '#59478a', '#382964'] : ['#cd98e5', '#ecb7ed', '#b473cf']
    oval(g, x, y, u * 1.45, u, col[1])
    oval(g, x - 5, y + 3, u * 1.4, u, col[0])
    oval(g, x - 8, y + 14, u * 1.56, u, col[2])
  }
}

function fly(s: Stage, ink: Pen) {
  const t = s.t, lift = ease(61.74, 63.42, t), tease = ease(65.14, 66.27, t)
  const fall = prog(67.19, 67.96, t), f = ease(65.15, 65.82, t)
  s.look(298 + 56 * lift - f * 45, 177 - f * 29, 1.28 - .24 * lift + .31 * f, -.067 * sin(t * 1.9) - fall ** 2 * .43)
  heavens(s, 'dream', 1, -50 * lift)
  s.layer(-643, g => {
    cloudbank(g, t, false)
    let last: Point = [0, 0]
    for (let i = 0; i < 9; i++) {
      const p: Point = [448 + 17 * i - 84 * lift, 64 + 27 * sin(i * 1.58)]
      if (i) line(g, ...last, ...p, '#fff1bc96')
      sparkle(g, ...p, 2 + hash(i + 5) * 3.4)
      last = p
    }
    for (let i = 0; i < 27; i++) {
      const v = hash(i) * 250, u = mod(234 * i - t * 122, 912) - 149
      sparkle(g, u, v, 1 + 2 * hash(i + 1))
      line(g, u + 1, v, u + 32, v - 6, '#ffe3a372')
    }
  })
  const x = 287 + 55 * lift + 13 * sin(t * 2.5)
  const y = 271 - 77 * lift + 11 * sin(t * 3.08) + fall ** 2 * 261
  const angle = -.124 + .07 * sin(t * 4) + fall * 1.14
  const jump = 1 - fall
  s.plane(x, y, 295, angle, 'pearl', 1.04, -4)
  s.layer(0, g => {
    const step = arc(prog(65.3, 66.03, t))
    const step2 = arc(prog(65.94, 66.78, t))
    const w = actor(g, t, 'w', x - 61 + 20 * tease, y + 4 - step * 39, 99, {
      pose: t < 65.16 ? 'point' : step > .03 ? 'hop' : 'side',
      frame: t < 65.16 ? 3 : 6 * prog(65.31, 66.03, t), arm: 1.16,
      shadow: 0, head: .12, lean: angle + tease * .28, aura: '#fff9ca',
    })
    const c = actor(g, t, 'c', x + 50 - 18 * tease, y - 12 - step2 * 46, 97, {
      pose: t < 65.25 ? 'tilt' : step2 > .03 ? 'hop' : 'side',
      shadow: 0, frame: t < 65.25 ? 3 : prog(65.94, 66.78, t) * 7, arm: 1.06, lean: angle - .08,
    })
    if (t >= 65.15) {
      const ball = path(w.hand, c.hand, (1 - cos((t - 65.15) * TAU / (4 * beat))) / 2, 72)
      sparkle(g, ...ball, 8 * jump)
      mist(g, ...ball, 27, '#ffbc58cd')
    }
    ping(g, ...c.hand, t - 66.04)
    ping(g, ...w.hand, t - 66.83)
  })
  s.layer(117, g => cloudbank(g, t, true))
  motes(s, 138, 1.28, -6)
  if (t > 67.53) blink(ink, s, 1 - prog(67.53, 67.94, t))
}

function awake(s: Stage, ink: Pen) {
  const t = s.t, reveal = ease(68.53, 69.24, t), bow = prog(69.27, 70.49, t)
  s.look(mix(278, 319, reveal), mix(196, 191, reveal), mix(3.99, 1.23, reveal))
  coast(s, 'dawn')
  station(s, 'dawn')
  s.layer(0, g => {
    bench(g, 126, 270, 121)
    suitcase(g, 452, 279)
    actor(g, t, 'w', 268, 277, 112, {
      pose: !reveal ? 'big_idle' : t < 69.28 ? 'side' : t < 70.49 ? 'bow' : 'wave',
      lean: .06 * arc(bow), frame: t < 70.49 ? bow * 7 : 2.8 + sin(t * 9),
      blush: .64,
    })
    actor(g, t, 'c', 384, 277, 114, {
      pose: t < 69.65 ? 'side' : 'curtsy', frame: prog(69.65, 71.24, t) * 7, lean: -.06 * arc(bow),
    })
    sparkle(g, 287, 178, 5 * arc(prog(70.32, 71.95, t)))
  })
  if (t < 68.54) blink(ink, s, prog(68.02, 68.45, t))
  motes(s, 46)
}

function turnAway(s: Stage) {
  const t = s.t, a = ease(72.28, 73.45, t), b = ease(72.76, 73.88, t)
  s.look(322, 202, 1.85 - .48 * b, -.02 * sin(a * 4))
  coast(s, 'dawn')
  station(s, 'dawn')
  const wx = 286 - 87 * a, cx = 363 + 84 * b
  s.layer(0, g => {
    suitcase(g, cx + 46, 279)
    const wLook = t > 73.73 && t < 74.51, cLook = t > 74.58
    actor(g, t, 'w', wx, 278, 116, { dir: wLook || t < 72.3 ? 1 : -1, pose: a > 0 && a < 1 ? 'walk' : 'side', head: .16 })
    actor(g, t, 'c', cx, 278, 119, { dir: cLook || t < 72.79 ? -1 : 1, pose: b > 0 && b < 1 ? 'walk' : 'side', head: -.08 })
    ping(g, wx + 12, 163, t - 73.76, 21)
    ping(g, cx - 16, 163, t - 74.61, 20)
  })
}

function confession(s: Stage) {
  const t = s.t, turn = ease(75.43, 76.85, t), reach = ease(76.92, 77.82, t)
  const deliver = ease(77.69, 78.59, t), x = 202 + 139 * turn, cx = 447 - 24 * reach
  s.look(318 + 59 * turn, 194 + 16 * reach, 1.34 + 1.33 * reach, -.02 + .04 * turn)
  coast(s, 'sunset')
  station(s, 'sunset')
  let letter: Point = [340, 217]
  s.layer(0, g => {
    suitcase(g, 479, 279)
    const w = actor(g, t, 'w', x, 278, 114, {
      pose: turn < 1 ? 'walk' : 'side', arm: .91 * reach, head: -.16 + .14 * reach,
      lean: .14 + .04 * reach, blush: reach,
    })
    const c = actor(g, t, 'c', cx, 278, 117, { lean: -.13 * reach, arm: .88 * reach, head: .09, shut: t > 78.41 })
    letter = path(w.hand, c.hand, deliver, 9)
    if (!deliver) note(g, letter[0], letter[1] - 5, 27, -.24)
    ping(g, ...letter, t - 77.75)
    heart(g, letter[0], letter[1] - 37, 5 * arc(prog(77.27, 78.77, t)))
    mist(g, ...letter, reach * 56, '#ff8b3a7a')
  })
  if (deliver) s.plane(letter[0], letter[1] - 6, 29, -.25, 'blue', .13 + deliver * .65)
  motes(s, 67)
}

function goodbye(s: Stage, ink: Pen) {
  const t = s.t, close = ease(81.87, 82.65, t), go = prog(82.55, 84, t)
  const x = 394 + 672 * go ** 2
  if (t < 81.06) s.look(359, 187, 1.69 - .38 * ease(78.81, 80.94, t))
  else s.look(291 + 32 * close, 198 - 19 * go, 2.13 - 1.08 * ease(81.68, 83.81, t), -.024 * go)
  coast(s, 'sunset')
  station(s, 'sunset')
  train(s, x, 1 - close, g => {
    suitcase(g, x + 39, 235)
    const a = actor(g, t, 'c', x, 233, 105, {
      pose: t < 80.13 ? 'side' : 'curtsy', arm: .8, frame: prog(80.16, 81.38, t) * 7, lean: -.076,
    })
    note(g, a.heart[0] - 5, a.heart[1] + 8, 23, -.16)
  })
  s.layer(0, g => {
    const wave = ease(80.66, 81.46, t)
    const w = actor(g, t, 'w', 265, 277, 117, {
      pose: t < 80.99 || t > 82.56 ? 'side' : 'wave', arm: .67 * (1 - close), head: .12 - .22 * go,
      frame: 3.4 + (wave ? sin((t - 81.51) / beat * TAU) * 1.9 : 0),
      lean: .06 * sin(t * 9.2) * (1 - close), blush: .76,
    })
    ping(g, ...w.hand, t - 81.64, 16)
    ping(g, ...w.hand, t - 82.04, 14)
  })
  s.layer(134, g => lamp(g, 109, 294, t))
  s.layer(150, g => {
    const u = ease(83.4, 84, t)
    const x = -900 + 842 * u
    box(g, x, -80, 900, 510, '#10152d')
    box(g, x + 884, -80, 12, 510, '#22213f')
  }, fade(83.37, 84.66, t, .21))
  flash(ink, s, ease(83.82, 84, t), '#10152d')
}

export function summer(s: Stage, ink: Pen) {
  const t = s.t
  if (t < 58.33) wakePhotos(s, ink)
  else if (t < 61.74) grain(s)
  else if (t < 68) fly(s, ink)
  else if (t < 71.99) awake(s, ink)
  else if (t < 75.38) turnAway(s)
  else if (t < 78.82) confession(s)
  else goodbye(s, ink)
}