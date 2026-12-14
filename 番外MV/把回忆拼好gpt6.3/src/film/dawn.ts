import { actor, portrait } from './cast'
import { benyu } from './cameo'
import { boat, clock, dock, fireworks, flash, fly, island, letter, lightHouse, pass, spark, type XYZ } from './business'
import { photograph } from './dream'
import { cover, gulls } from './cover'
import {
  balloon,
  driftingClouds,
  ferrisWheel,
  flower,
  gear,
  paperPlane,
  rainbow,
  risingLanterns,
  rooftop,
  sunAndMoon,
  tree,
  windmill,
} from './sets'
import { word } from './words'
import { arc, ease, hash, mix, part, pulse, ramp, TAU } from './math'
import { note } from './models'
import type { Stage } from './stage'

function fit(s: Stage, center: XYZ, size: number, join: number, spin: number) {
  const [x, y, z] = center
  const gap = (1.323 - 0.816 * join) * size
  for (const side of [-1, 1]) {
    const u = (1 - join) * side
    const px = x + side * gap,
      py = y + u * 0.442
    s.gem(side === 1 ? 'right' : 'left', side === 1 ? 'rose' : 'blue', px, py, z, size, u * 0.27, u * spin, -u * 0.23)
    s.fx.halo(s.pin(px, py, z), (size * 0.81) / s.span, side === 1 ? '#ffabae' : '#8feaff', 0.36)
  }
}

export function rise(s: Stage) {
  const t = s.t
  if (t < 142.95) {
    // 「但我仍愿意感谢你给过我爱情」 — Two puzzle halves snap together; soaring out of the sea into dawn!
    const join = ease(139.7, 141.75, t)
    const surface = ease(141.7, 142.95, t)
    s.view(
      -0.25 + 0.5 * join,
      0.85 + 0.9 * surface,
      4.3 - 0.5 * join + 2.4 * surface,
      0.45 - 0.9 * join,
      -0.1 - 0.18 * surface,
      0.06 - 0.06 * join,
      5.0
    )
    s.sky.horizon = 0.62
    const lift = -0.25 + surface * 1.9 + Math.sin(t * 3) * 0.1
    actor(s, 'whale', t < 140.4 ? 'sad' : t < 141.65 ? 'point' : 'hop', 0, lift, -0.18, {
      h: 1.95,
      lean: 0.16 - 0.3 * join,
      shade: false,
      bounce: 1.4,
    })
    const p: XYZ = [0, 0.72 + lift, 0.56]
    fit(s, p, 1.08 - 0.42 * join + 0.24 * surface, join, 1.2)
    flash(s, 141.75, p, 0.34, '#ffe1a5')
    s.fx.sunbeams({ x: 0.5, y: 0.0 }, surface * 0.85, 0.3)
    s.fx.wash('#e3faff', surface * 0.78)
    word(s, '感谢', 0.5, 0.18, 0.092, 140.82, 142.5, 'gold')
  } else if (t < 146.36) {
    // 「每一场风景都是我们爱的证明」 — Rainbow sky archipelago with orbiting photos & hot-air balloons!
    const f = ease(142.95, 146.36, t)
    s.view(0, 1.35, 5.8 + f * 1.4, 0.75 - 1.5 * f, -0.18 + 0.34 * f, 0.08 - 0.16 * f, 6.5)
    s.sky.horizon = 0.66
    s.sky.scroll = (t - 142.95) * 0.1
    driftingClouds(s, 7, 2.8, -7.5, 1.3, false, 24)
    rainbow(s, 0, -0.3, -6.2, 2.15)
    balloon(s, -4.8, 2.5, -7.2, 1.1, 0xff94b4, 0.4)
    balloon(s, 4.9, 3.1, -8.0, 1.0, 0xffe066, 1.9)
    balloon(s, 0.2, 4.0, -9.5, 0.85, 0x72d4ff, 3.2)
    const y = 0.28 * Math.sin(f * Math.PI)
    island(s, 0, y, 0, 2.6, 'blue', f * 2.4, false)
    for (let i = 0; i < 4; i++) {
      const a = (i * TAU) / 4 + f * 2.4
      flower(s, [0xff9ec2, 0xffe066, 0xffffff, 0x9be2ff][i], Math.cos(a) * 0.9, y + 0.02, Math.sin(a) * 0.9, 0.85, i)
    }
    actor(s, 'whale', t < 144.6 ? 'spin' : 'wave', 0, y, 0.02, {
      lean: 0.18 - 0.3 * f,
      glow: 0.12,
      bounce: 1.4,
    })
    for (let i = 0; i < 5; i++) {
      const a = (i * TAU) / 5 + f * 2.8
      const h = ease(144.3 + i * 0.2, 145.8 + i * 0.16, t)
      const x = (3.4 + s.aspect * 0.3) * Math.cos(a)
      const z = Math.sin(a) * 1.9 - 1.9
      photograph(s, i, [x, 1.7 + 0.85 * Math.cos(a * 2 + t) + h * 4.2, z], 1.32 - 0.28 * h, 0.05, -0.32 * Math.cos(a), -0.28 * Math.sin(a + t))
    }
    s.fx.petals(t, 22, '#ffc4db', 1.2)
    s.fx.wash('#e3faff', 0.78 * ease(143.38, 142.95, t))
    word(s, '爱的证明', 0.5, 0.17, 0.088, 144.66, 146.2, 'pink')
  } else {
    // 「就算如今天各一方 / 祝你余生动听啊」 — Twin floating flower-islands with windmill, lighthouse, paper planes & note duet!
    const pull = ease(146.36, 149.77, t)
    const play = ease(149.77, 152.81, t)
    const space = 2.0 + 2.1 * pull - 1.1 * play
    const y = 0.12 * Math.sin(t * 2.4)
    s.view(0, 1.35, 5.4 + 1.8 * pull - 0.6 * play, -0.38 + 0.72 * pull - 0.82 * play, 0.18 - 0.12 * play, 0, space * 2 + 2.6)
    s.sky.horizon = 0.66
    s.sky.tint.set(1.06, 0.98, 1.02)
    driftingClouds(s, 7, 3.6, -8, 1.0, false, 26)
    rainbow(s, 0, -0.6, -8.5, 2.5)
    balloon(s, -3.5, 3.8, -8.2, 0.95, 0x72d4ff, 1.2)
    balloon(s, 3.8, 4.1, -8.8, 1.0, 0xff94b4, 2.8)
    // Left island: 本鲸 + lighthouse + 笨鱼 cheering!
    island(s, -space, y, 0.05, 2.95, 'blue', 0.18, false)
    lightHouse(s, -space - 0.95, y - 0.25, -0.95, 0.55, 0.7, t)
    tree(s, 'mint', -space + 0.95, y, -0.75, 0.75, 0.6)
    benyu(s, -space - 0.85, y + 0.35 + Math.abs(Math.sin(t * 5)) * 0.12, 0.65, 1.05, { mood: 'smile', flip: true })
    // Right island: 小克 + spinning windmill + sakura tree!
    island(s, space, -y, 0, 2.95, 'rose', -0.18, false)
    windmill(s, space + 0.95, -y, -0.95, 0.68, 1.5)
    tree(s, 'sakura', space - 0.95, -y, -0.75, 0.78, 2.1)
    actor(s, 'whale', t < 147.8 ? 'hop' : play === 0 ? 'wave' : 'point', -space + 0.1, y, 0.12, {
      lean: -0.14 - 0.1 * arc(play),
      bounce: 1.4,
    })
    actor(s, 'claude', t < 148.7 ? 'lookaround' : t < 150.3 ? 'curtsy' : 'hop', space - 0.1, -y, 0.12, {
      lean: 0.14,
      bounce: 1.35,
    })
    // Musical notes & paper planes soaring both ways across the sky!
    for (let i = 0; i < 6; i++) {
      const f = ramp(149.65 + i * 0.32, 151.1 + i * 0.32, t)
      if (f <= 0 || f >= 1) continue
      const pos = fly([-space + 0.65, 1.1, 0.45], [space - 0.7, 1.15, 0.32], f, 1.7 + hash(i))
      s.put('note', note, ...pos, 0.68 * arc(f), 0.06, TAU * f, 0.22 * Math.cos(t * 2.4))
      s.fx.halo(s.pin(...pos), 0.095, '#ffe890', arc(f) * 0.76)
    }
    for (let i = 0; i < 3; i++) {
      const q = ramp(150.2 + i * 0.58, 151.45 + i * 0.58, t)
      if (q <= 0 || q >= 1) continue
      const pos = fly([space - 0.7, 1.15, 0.32], [-space + 0.65, 1.1, 0.45], q, 1.5 + hash(i + 9))
      s.put('note', note, ...pos, 0.62 * arc(q), 0.06, TAU * q, 0.22 * Math.cos(t * 2.4))
      s.fx.halo(s.pin(...pos), 0.095, '#ffc9dc', arc(q) * 0.76)
    }
    // Gliding paper plane carrying her blessing
    const pp = part((t - 146.36) / 3.2)
    const pPos = fly([-space + 0.5, 1.8, 0.8], [space - 0.5, 2.1, 0.8], pp, 1.3)
    paperPlane(s, pPos[0], pPos[1], pPos[2], 0.95, 0, -0.2, (0.5 - pp) * 0.5)
    const release = ease(151.0, 152.78, t)
    fit(s, [0, 0.55 + release * 3.8, 1], 0.56 * release, 1, 0)
    s.fx.petals(t, 18, '#ffe0a8', 1.0)
    word(s, '天各一方', 0.5, 0.17, 0.084, 148.1, 149.65, 'lilac')
    word(s, '余生动听', 0.5, 0.17, 0.09, 150.37, 152.5, 'gold')
  }
}

// Final Chorus (2:32.8–3:01.2): Grown-up portraits take center stage with lush moving 3D worlds behind them.
function duet(s: Stage, f: number, late = false) {
  const mobile = s.aspect < 1.15
  const pan = mobile ? ease(0.18, 0.8, f) : 0
  const left = mobile ? 0.38 - 0.72 * pan : 0.26 + 0.045 * f
  const right = mobile ? 1.22 - 0.72 * pan : 0.72 - 0.04 * f
  const height = mobile ? Math.min(1.28, s.aspect * 2.08) : Math.min(1.54, s.aspect * 1.02)
  const top = mobile ? 0.15 : 0.085
  const a = s.at(left, top)
  const b = s.at(right, top - 0.05)
  portrait(s, 'claude', a.x, a.y, 0, height * 10, {
    tilt: -0.07 + 0.14 * f,
    close: late ? ease(0.38, 0.92, f) : pulse(f, 0.14, 0.11),
    lean: 0.035,
    look: [1.6, -0.2],
  })
  portrait(s, 'whale', b.x, b.y, 0, height * 10, {
    tilt: 0.1 - 0.13 * f,
    lift: f,
    close: late ? ease(0.62, 0.94, f) : 0,
    lean: -0.025,
    look: [-1.6, -0.2],
  })
  const book: XYZ = [a.x + 0.36, a.y - height * 2.59, 1.14]
  const bowl: XYZ = [b.x, b.y - height * 3.15, 1.14]
  if (late) return
  const move = ease(0.12, 0.86, f)
  pass(s, book, bowl, move, 2.0, 0.72 - 0.3 * move, 'heart', 'rose')
  // Return sparkle from 本鲸's bowl back to 小克
  const ret = ease(0.35, 0.95, f)
  if (ret > 0 && ret < 1) pass(s, bowl, book, ret, 1.4, 0.42, 'spark', 'gold')
  flash(s, 155.39, bowl, 0.18, '#ffe4a4')
}

export function lastChorus(s: Stage) {
  const t = s.t,
    mobile = s.portrait
  if (t < 155.91) {
    // Glowing twilight balcony duet with rising lanterns & drifting petals
    const f = ramp(152.81, 155.91, t)
    s.view(0, 0, 10, -0.06 + 0.12 * f, 0, 0)
    s.sky.horizon = 0.66
    s.sky.tint.set(1.06, 0.95, 1.04)
    rooftop(s, -3.6, -3.2)
    risingLanterns(s, 12, -5.5, 18, 0.55)
    duet(s, f)
    s.fx.petals(t, 22, '#ffc2d6', 0.9)
    word(s, '情话', 0.5, 0.15, 0.082, 154.4, 155.75, 'pink')
  } else if (t < 159.53) {
    // 「像转瞬即逝的烟花」 — Both grown-up leads watching the grand fireworks over the turning Ferris wheel!
    const f = ease(155.91, 159.53, t)
    s.view(0, 0, 10, 0.05 - 0.1 * f, 0, 0)
    s.sky.sun(0.1, 0.15)
    s.sky.horizon = 0.62
    ferrisWheel(s, mobile ? -1.8 : -3.8, -4.2, -9.5, 1.65, 1.0)
    risingLanterns(s, 14, -6, 20, 0.65)
    if (!mobile) {
      const pc = s.at(0.18, 0.14 + 0.06 * f)
      portrait(s, 'claude', pc.x, pc.y, -0.6, 13.8 - 2.2 * f, { tilt: 0.08, look: [1.8, -0.8], opacity: 0.96 })
    }
    const p = s.at(mobile ? 0.62 : 0.76, 0.06 + 0.1 * f)
    const h = mobile ? 10.8 : 16.5 - 3.6 * f
    portrait(s, 'whale', p.x, p.y, 0, h, { tilt: -0.14, close: pulse(t, 156.3, 0.38), lift: 1 - f, look: [-1.8, -0.8] })
    const lift = ease(155.99, 157.15, t)
    const b = s.at(0.45, 0.28, 1.16)
    pass(s, [p.x, p.y - h * 0.31, 0.84], [b.x, b.y, b.z], lift, 0.7, 0.56 * (1 - lift), 'spark', 'gold')
    fireworks(s, [
      [157.15, 0.45, 0.26, 0.29, 0, 1],
      [157.75, 0.22, 0.2, 0.18, 1, 0],
      [158.25, 0.58, 0.22, 0.24, 2, 0],
      [158.65, 0.36, 0.36, 0.2, 3, 0],
    ])
    word(s, '烟花', 0.48, 0.15, 0.095, 157.3, 159.3, 'orange')
  } else if (t < 162.75) {
    // 「只停在绽放一刹那」 — Orbiting ring of all 5 memory frames transforming into a glowing puzzle heart
    const f = ease(159.53, 162.75, t)
    s.view(0, 1.0, 6.4 - 1.5 * f, -0.35 + 0.7 * f, 0.06, -0.05 + 0.1 * f, 5.6)
    s.sky.horizon = 0.68
    risingLanterns(s, 10, -4.5, 16, 0.5)
    fireworks(s, [
      [159.77, 0.75, 0.32, 0.22, 1, 0],
      [160.21, 0.16, 0.32, 0.22, 0, 0],
      [160.83, 0.52, 0.18, 0.26, 2, 1, 0.6],
      [161.27, 0.84, 0.3, 0.18, 0, 0],
      [161.61, 0.26, 0.23, 0.22, 3, 0],
    ])
    const leave = ease(161.75, 162.72, t)
    for (let i = 0; i < 4; i++) {
      const a = (i * TAU) / 4 + f * 2.2
      const r = (2.6 - 1.8 * leave)
      photograph(s, i, [Math.cos(a) * r, 1.05 + Math.sin(a) * 0.9, -0.8], 0.92 * (1 - leave), 0, -a * 0.3, Math.sin(a) * 0.2)
    }
    const point: XYZ = [0, 1.05, 0.64]
    photograph(s, 4, point, (1.55 + 0.5 * f) * (1 - leave), 0.06, 0.24 - 0.5 * f + TAU * leave, -0.12 + 0.24 * f)
    spark(s, point, leave * 1.15, 'puzzle', 'rose', -0.3)
    flash(s, 162.1, point, 0.2, '#ffbb9d')
  } else if (t < 166.53) {
    // 「我早已无法自拔」 — 小克 portrait with drifting golden puzzle pieces & lanterns
    const f = ease(162.75, 166.53, t)
    s.view(0, 0, 10, -0.05 + 0.1 * f, 0, 0)
    s.sky.horizon = 0.66
    risingLanterns(s, 10, -5.5, 18, 0.45)
    for (let i = 0; i < 5; i++) {
      const a = t * 0.55 + (i * TAU) / 5
      s.gem('puzzle', i % 2 ? 'gold' : 'lilac', 3.4 + Math.cos(a) * 1.6, Math.sin(a) * 2.2, -2.5, 0.65, t, a, 0.3)
    }
    const p = s.at(mobile ? 0.38 : 0.34 + 0.05 * f, 0.04 - 0.12 * f)
    const h = mobile ? 11.8 + 2.8 * f : 15.0 + 3.6 * f
    portrait(s, 'claude', p.x, p.y, p.z, h, { lean: -0.04, close: pulse(t, 165.7, 0.72), tilt: 0.1 - 0.18 * f, look: [1.5, 0] })
    const a = s.at(0.76, 0.42, 0.92)
    const book: XYZ = [p.x + 0.41, p.y - h * 0.255, 1.02]
    const land = ease(163.5, 165.5, t)
    pass(s, [a.x, a.y, a.z], book, land, 1.0, 1.15 - land * 0.9, 'puzzle', 'rose')
    flash(s, 165.4, book, 0.2, '#ffb683')
    s.fx.petals(t, 18, '#ffd4e5', 0.8)
  } else if (t < 169.66) {
    // 「我们的爱总有时差」 — Grown-up twin portraits before split dawn/night sky & rotating clockwork!
    const f = ease(166.53, 169.66, t)
    s.view(0, 0, 10)
    s.sky.horizon = 0.7
    s.sky.split = ease(166.53, 167.0, t) * (1 - ease(169.2, 169.65, t))
    const p = s.at(0.5, 0.4, -5.8)
    const r = (mobile ? 2.7 : 3.5) + 0.45 * f
    gear(s, p.x - 4.2, p.y + 1.8, p.z - 1.5, 1.8, 0.55, 0xffd07a)
    gear(s, p.x + 4.2, p.y - 1.2, p.z - 1.5, 1.9, -0.5, 0x9ec8ff)
    sunAndMoon(s, 5.6, f * 0.5, p.z - 2)
    clock(s, p.x, p.y, p.z, r, -2.1 + f * TAU, 2.2 - f * TAU)
    duet(s, f, true)
    flash(s, 167.94, [0.04, 1.83, 1.48], 0.16)
  } else if (t < 173.07) {
    // 「也为你骗自己放下」 — Sunrise pier: 本鲸 & 笨鱼 wave off the little letter-boat beneath balloons & gulls
    const f = ease(169.66, 173.07, t)
    s.view(0.55, 1.0, 4.6 + 2.8 * f, 0.48 - 0.65 * f, 0.24 - 0.16 * f, 0, 4.6 + 3.4 * f)
    s.sky.horizon = 0.58
    s.sky.scroll = f * 0.1
    driftingClouds(s, 6, 4.2, -8.5, 0.85, false, 24)
    balloon(s, 2.2 + f * 1.5, 3.6, -8.5, 1.0, 0xff94b4, 0.7)
    balloon(s, -3.5 - f * 0.8, 4.0, -9.2, 0.9, 0xffe066, 2.2)
    const p: XYZ = [1.2 + f * 2.8, -0.5 - 0.12 * f, -0.36 - f * 4.9]
    dock(s, -3.2, 0)
    actor(s, 'whale', t < 170.35 ? 'point' : t < 172.3 ? 'wave' : 'nod', -1.35, 0, 0.1, {
      lean: -0.16 + f * 0.16,
      bounce: 1.25,
    })
    benyu(s, -2.55, 0.36 + Math.abs(Math.sin(t * 5)) * 0.1, 0.45, 1.25, { mood: 'smile', flip: true })
    const scale = 0.58 - 0.22 * f
    boat(s, ...p, scale, 0.05, 0.06)
    const pos = fly([-0.85, 0.92, 0.18], [p[0], p[1] + 0.2, p[2]], ease(169.66, 170.7, t), 0.78)
    letter(s, pos, scale * 0.95, 0.22, 0.18 - f * 0.24)
    lightHouse(s, 7.6, -1.4, -5.5, 0.88, 0.65, 1.5 * f)
    gulls(s, 0.42 + f * 0.28, 0.3, 5)
  } else {
    // 「爱炙热的你却忘了爱自己」 — Radiant morning finale: golden star returns to 本鲸's own bowl!
    const back = ease(173.07, 178.77, t)
    const close = ease(175.15, 175.55, t) * ease(177.9, 177.15, t)
    s.view(0, 0, 10)
    s.sky.horizon = 0.66
    driftingClouds(s, 5, 2.8, -8, 0.7, false, 24)
    // Orbiting pastel 3D puzzle pieces frame her softly
    for (let i = 0; i < 6; i++) {
      const a = t * 0.45 + (i * TAU) / 6
      s.gem(
        'puzzle',
        (['blue', 'rose', 'gold', 'mint', 'lilac', 'peach'] as const)[i],
        Math.cos(a) * (mobile ? 2.6 : 5.6),
        Math.sin(a * 1.3) * 2.4,
        -2.8,
        0.72 * (1 - back * 0.4),
        t * 0.6,
        a,
        0.3
      )
    }
    const x = mobile ? 0.482 : mix(0.517, 0.695, back)
    const y = mobile ? mix(0.073, 0.338, back) : mix(-0.111, 0.088, back)
    const h = mobile
      ? mix(11.84, Math.min(10.4, s.aspect * 19.2), back)
      : mix(21.58, Math.min(17.4, s.aspect * 11.35), back)
    const p = s.at(x, y)
    portrait(s, 'whale', p.x, p.y, 0, h, { close, tilt: -0.02 + 0.09 * close, lift: back + close })
    const keep = ease(175.35, 177.45, t)
    const a = s.at(0.2, 0.42, 1.7)
    const bowl: XYZ = [p.x, p.y - h * 0.319, 1.08]
    pass(s, [a.x, a.y, a.z], bowl, keep, 1.3, (1 - keep) * 1.05, 'spark', 'gold')
    flash(s, 177.3, bowl, 0.16, '#ffda72')
    spark(s, [bowl[0], bowl[1] + 0.18, bowl[2]], 0.5 * pulse(t, 177.95, 0.78), 'heart', 'blue')
    // Tiny cheerful 笨鱼 peeking from the bottom-left with a glowing bowl!
    const peek = ease(174.5, 175.3, t) * (1 - ease(178.0, 178.7, t))
    if (peek > 0 && !mobile) {
      const bp = s.at(0.14, 0.78 + (1 - peek) * 0.25, 0.6)
      benyu(s, bp.x, bp.y, bp.z, 2.2, { mood: 'smile', flip: true, glow: 0.8 })
    }
    for (let i = 0; i < 14; i++) {
      const u = part(t * 0.18 + hash(i))
      s.fx.bubble({ x: hash(i + 0.1), y: 1 - u }, 0.013 + hash(i + 64) * 0.048, 0.62 * arc(u))
    }
    s.fx.petals(t, 16, '#ffe8b3', 0.7)
    word(s, '爱自己', 0.26, 0.22, 0.092, 176.2, 178.3, 'gold')
  }
}

export function outro(s: Stage) {
  cover(s)
  s.fx.wash('#fffbe9', ease(179.34, 178.77, s.t) * 0.62)
}
