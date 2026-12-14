import { actor } from './cast'
import { benyu, wigSprite } from './cameo'
import { coal, flash, fly, letter, lightHouse, pass, spark, type XYZ } from './business'
import { parasol } from './models'
import {
  cottage,
  courtyard,
  driftingClouds,
  flower,
  hill,
  puffyCloud,
  riceBowl,
  risingLanterns,
  station,
  streetLamp,
  train,
  tree,
} from './sets'
import { word } from './words'
import { arc, ease, hash, mix, pulse, ramp, TAU } from './math'
import type { Stage } from './stage'

// Act II: Sunset coastal train station farewell + cozy lighthouse cottage courtyard reprise.

export function goodbye(s: Stage) {
  const t = s.t
  s.sky.sun(0.52, 0.4)
  s.sky.horizon = 0.58
  s.sky.tint.set(1.08, 0.95, 0.98)
  driftingClouds(s, 5, 4.5, -8.5, 0.65, false, 24)
  s.fx.petals(t, 24, '#ffc2d6', 1.1)

  if (t < 75.38) {
    // 「想和你说声谢谢至少笑着离开 / 不想闹的不愉快互相不理不睬」 — Sunset sakura train station!
    const bow = pulse(t, 69.73, 0.76)
    const reply = pulse(t, 70.51, 0.6)
    const split = ease(71.95, 73.2, t)
    const back = ease(74.6, 75.3, t)
    if (t < 71.99) {
      const f = ease(68.58, 71.99, t)
      s.view(-0.2 + 0.4 * f, 1.18, 4.3 + 0.4 * f, 0.36 - 0.72 * f, 0.14, 0, 5.0)
    } else {
      s.view(0, 1.25, 5.6 + 0.8 * split, 0.22 - 0.44 * split, 0.2 - 0.08 * split, -0.02, 5.8 + 1.8 * split)
    }
    station(s)
    tree(s, 'sakura', -5.6, 0, -0.8, 1.35, 0.9)
    tree(s, 'sakura', 5.6, 0, -0.8, 1.3, 2.5)
    streetLamp(s, -4.4, 0, -0.8, 0.95, 0.2, 0.85)
    streetLamp(s, 4.4, 0, -0.8, 0.95, Math.PI - 0.2, 0.85)
    // Gentle distant train arriving quietly on the far left at the end of this phrase
    if (t > 73.5) train(s, mix(-16, -6.5, ease(73.5, 75.38, t)), -0.35, -3.1, 1)
    const space = 0.95 + 1.55 * split - 0.3 * back
    const moved = t > 71.95 && t < 73.15
    const turned = t >= 73.15 && t < 74.95
    const peekW = pulse(t, 73.8, 0.26)
    const peekC = pulse(t, 74.08, 0.26)
    const caught = t >= 74.32 && t < 74.95
    actor(
      s,
      'whale',
      moved
        ? 'walk'
        : turned
          ? caught
            ? 'hop'
            : peekW > 0.3
              ? 'surprise'
              : 'shake'
          : t < 70.1
            ? 'bow'
            : t < 71.9
              ? 'wave'
              : 'point',
      -space,
      0.02,
      -0.35,
      {
        flip: moved || (turned && (caught || peekW < 0.3)),
        lean: -0.18 * bow - 0.14 * back,
        stretch: 1 - 0.13 * bow,
        blush: caught ? 0.8 : 0.3 * reply,
      }
    )
    actor(
      s,
      'claude',
      moved
        ? 'walk'
        : turned
          ? caught
            ? 'hop'
            : peekC > 0.3
              ? 'lookaround'
              : 'shake'
          : t < 70.05
            ? 'tilt'
            : t < 71.15
              ? 'curtsy'
              : 'nod',
      space,
      0.02,
      -0.35,
      {
        flip: !moved && !(turned && (caught || peekC < 0.3)),
        lean: 0.16 * reply + 0.12 * back,
        blush: caught ? 0.8 : 0.3 * reply,
      }
    )
    // Cute private storm cloud & tiny bolt when they catch each other peeking!
    s.fx.cloud(s.pin(0, 2.55, -0.2), 0.048, ease(73.2, 73.55, t) * (1 - ease(74.95, 75.3, t)), pulse(t, 74.36, 0.16))
    if (caught) {
      s.fx.emote(s.pin(-space, 2.2, -0.3), 'exclaim', 0.9, 0.04)
      s.fx.emote(s.pin(space, 2.2, -0.3), 'exclaim', 0.9, 0.04)
    }
    spark(s, [0, 1.85 + reply * 0.65, -0.2], 0.48 * arc(ease(69.34, 71.8, t)), 'heart', 'rose')
    if (back > 0.01) letter(s, [-space + 0.55, 0.82, 0.05], 0.56 * back, 0.38, -0.19)
    word(s, '谢谢', 0.5, 0.18, 0.088, 70.07, 71.8, 'pink')
    word(s, '不理不睬', 0.5, 0.16, 0.082, 73.95, 75.2, 'grey')
  } else if (t < 78.82) {
    // 「我想说爱这件事总要履行告白」 — 本鲸 sprints forward & sends the love letter across the platform!
    const send = ease(76.1, 77.9, t)
    const run = ease(75.38, 76.25, t)
    const wx = mix(-2.2, -1.15, run)
    const cx = 2.15
    const center = fly([wx + 0.45, 0.92, 0.05], [cx - 0.35, 0.92, 0.05], send, 1.25)
    s.view(mix(-1.1, 1.35, send), 1.15 + arc(send) * 0.3, 4.1 + 0.7 * arc(send), -0.35 + 0.7 * send, 0.1, -0.05 + 0.1 * send, 4.8)
    station(s)
    train(s, mix(-6.5, 1.2, ease(75.38, 78.2, t)), -0.35, -3.1, 1)
    tree(s, 'sakura', -5.6, 0, -0.8, 1.35, 0.9)
    tree(s, 'sakura', 5.6, 0, -0.8, 1.3, 2.5)
    actor(s, 'whale', run < 0.95 ? 'walk' : send < 0.5 ? 'point' : 'hop', wx, 0.02, -0.35, {
      lean: -0.16 * arc(send),
      blush: 0.75,
    })
    actor(s, 'claude', send < 0.75 ? 'lookaround' : 'tilt', cx, 0.02, -0.35, {
      lean: 0.16 * send,
      blush: ease(77.5, 78.1, t),
    })
    letter(s, center, 0.66 + 0.25 * arc(send), 0.18 + send * 2 * TAU, -0.1 + 0.35 * arc(send))
    flash(s, 77.9, [cx - 0.3, 0.95, 0.1], 0.22, '#ffb693')
    const f = ramp(77.69, 78.82, t)
    spark(s, [cx - 0.2, 1.0 + f * 1.6, 0.1], arc(f) * 0.62, 'heart', 'rose')
    word(s, '告白', 0.55, 0.18, 0.095, 77.54, 78.75, 'pink')
  } else {
    // 「最后就用朋友身份说拜拜」 — 小克 boards the pastel coastal train; 本鲸 runs along the platform waving!
    const depart = ease(79.6, 84.0, t)
    const trainX = 1.2 + depart * depart * 15.5
    const runX = mix(-1.4, 2.8, ease(79.4, 83.2, t))
    s.view(mix(-0.2, 2.6, depart), 1.25, 5.8 + 2.1 * depart, 0.32 - 0.68 * depart, 0.16 + 0.06 * depart, 0, 6.4 + 1.8 * depart)
    s.sky.scroll = depart * 0.12
    station(s)
    train(s, trainX, -0.35, -3.1, 1)
    tree(s, 'sakura', -5.6, 0, -0.8, 1.35, 0.9)
    tree(s, 'sakura', 5.6, 0, -0.8, 1.3, 2.5)
    // 小克 leans out from the open rear balcony of the departing train holding the letter!
    const cx = trainX - 0.6
    if (cx < 14) {
      actor(s, 'claude', 'tilt', cx, 0.72, -1.92, { h: 1.65, shade: false, lean: 0.14 })
      letter(s, [cx - 0.32, 1.38, -1.65], 0.44, 0.1, -0.1)
    }
    // 本鲸 chases along the platform waving, then slows down
    actor(s, 'whale', t < 79.4 ? 'nod' : t < 82.6 ? 'walk' : t < 83.3 ? 'wave' : 'sad', runX, 0.02, -0.45, {
      lean: t < 82.6 ? -0.18 : -0.05,
      bounce: 1.4,
    })
    // Tap train to send farewell hearts
    if (s.age('train') < 1.2) {
      s.fx.burst(s.pin(cx, 1.6, -2.1), s.age('train') / 1.2, 0.14, '#ffb8d4', 12, false, true)
    }
    word(s, '拜拜', 0.36, 0.2, 0.092, 80.33, 82.8, 'pink', -0.05)
    s.fx.wash('#2e285a', 0.38 * ease(82.6, 84, t))
  }
}

export function reprise(s: Stage) {
  // Reprise (1:24–1:36.6): Cozy circular lighthouse courtyard with cottage, bench, flowers & spiral puzzle climb!
  const t = s.t
  const x = -0.75
  const lamp: XYZ = [2.65, 3.35, -1.8]
  const ghost: XYZ = [-1.85, 0.04, 0.2]

  const drawCourtyard = (lit: number, angle = 0) => {
    hill(s, 0x314a6b, -6.2, -2.1, -7.2, 7.0, 2.4, 4.5)
    hill(s, 0x2d4363, 6.2, -2.1, -7.8, 7.2, 2.5, 4.5)
    courtyard(s, 0, 0, 0)
    cottage(s, -3.1, 0, -2.6, 0.92, 0x5c9ce6, 0.42)
    lightHouse(s, 2.65, -0.95, -2.0, 1.08, lit, angle)
    streetLamp(s, -2.9, 0, 0.9, 0.88, 0.35, 0.6 + 0.4 * lit)
    for (let i = 0; i < 5; i++) {
      flower(s, [0xff9ec2, 0xffe066, 0x9be2ff][i % 3], -2.8 + i * 1.35, 0, 2.35, 0.85, i)
    }
  }

  if (t < 87.45) {
    // 「有你在的日子不可能被取代」 — 笨鱼 hops in wearing 小克's orange wig to cheer her up!
    const step = ease(84, 85.15, t)
    s.view(-0.2 + step * 0.4, 1.25, 5.9 - step * 0.8, 0.38 - 0.56 * step, 0.16, -0.02, 5.8)
    s.sky.horizon = 0.72
    driftingClouds(s, 5, 4.2, -7.5, 0.6, true, 20)
    drawCourtyard(0.15)
    const up = ease(84.9, 85.45, t)
    const no = ease(85.85, 86.15, t) * ease(86.8, 86.45, t)
    actor(s, 'whale', t < 85.1 ? 'walk' : no > 0.3 ? 'shake' : t < 86.85 ? 'surprise' : 'nod', mix(-2.4, x, step), 0.04, 0.35, {
      lean: -0.1 * step,
    })
    if (up > 0) {
      const bx = mix(2.4, 0.55, up)
      benyu(s, bx, 0.38 + arc(up) * 1.15 + Math.abs(Math.sin(t * 7)) * 0.1, 0.45, 1.55, {
        rot: (1 - up) * 0.5,
        mood: no > 0.3 ? 'flat' : 'smile',
        wig: t < 86.35,
        glow: t < 86.35 ? 0.6 : 0,
      })
    }
    const tossed = ramp(86.35, 86.95, t)
    if (tossed > 0 && tossed < 1) {
      wigSprite(s, mix(0.45, 2.3, tossed), 0.85 + 1.45 * arc(tossed) - 1.5 * tossed, 0.6, 1.25, tossed * 6)
    }
    s.fx.emote(s.pin(x, 2.15, 0.35), 'sweat', pulse(t, 86.1, 0.45), 0.042)
    spark(s, [0.1, 1.35, 0.5], 0.38 * pulse(t, 87.1, 0.3), 'heart', 'rose')
    word(s, '不可取代', 0.42, 0.19, 0.082, 85.9, 87.35, 'mint')
  } else if (t < 90.78) {
    // 「在最灰暗的日子你陪着我发呆」 — Rainy courtyard; memory-小克 glides in with an umbrella!
    const f = ease(87.45, 90.78, t)
    s.view(-0.45 + 0.3 * f, 1.15, 4.7 + 0.4 * f, -0.18 + 0.36 * f, 0.12, 0, 5.1)
    s.sky.horizon = 0.7
    s.sky.desat = 0.28
    driftingClouds(s, 6, 3.9, -6.5, 0.8, true, 20)
    drawCourtyard(0)
    const daze = ease(88.3, 88.8, t)
    actor(s, 'whale', t < 88.3 ? 'shiver' : 'idle', x, 0.04, 0.35, {
      lean: 0.08 * daze * Math.sin(t * 2.2),
    })
    const bob = 0.04 * Math.sin(t * 4.2)
    benyu(s, 0.55, 0.36 + bob, 0.45, 1.5, { mood: 'sleep' })
    s.put('parasol', parasol, 0.22, 0.62 + bob, 0.5, 0.28, 0.05, 0.2 * t, 0.12)
    s.put('parasol', parasol, -1.25, 0.98, 0.32, 0.92, 0.08, 0.16 * t, 0.08)
    const echo = ease(88.5, 89.2, t)
    const gx = mix(-2.8, ghost[0], echo)
    s.fx.bubble(s.pin(gx, ghost[1] + 0.95, ghost[2]), 1.45 / s.span, 0.8 * echo)
    actor(s, 'claude', 'tilt', gx, ghost[1], ghost[2], { opacity: 0.75 * echo, echo: 0.35, shade: false, quiet: true })
    s.fx.dots(s.pin(x + 0.1, 2.1, 0.35), t - 88.6)
    s.fx.dots(s.pin(gx, 2.05, 0.25), t - 89.0)
    word(s, '发呆', 0.46, 0.17, 0.082, 89.88, 90.7, 'navy')
  } else if (t < 93.77) {
    // 「你让我学会如何拨开阴霾」 — 本鲸 leaps up floating 3D puzzle steps to ignite the lighthouse!
    const f = ease(90.78, 93.77, t)
    const climb = ease(91.7, 93.15, t)
    const lit = ease(93.1, 93.45, t)
    s.view(mix(-0.4, 1.15, climb), 1.3 + 0.85 * climb, 5.2 + 0.8 * climb, -0.35 + 0.7 * f, 0.14 - 0.12 * climb, 0.03 * arc(climb), 5.6)
    s.sky.horizon = 0.66
    s.sky.part = ease(92.3, 93.2, t)
    drawCourtyard(lit, Math.sin((t - 93.3) * 2.6) * 1.15)
    // 3D dark clouds physically pushed away by the lighthouse beam
    for (let i = 0; i < 4; i++) {
      const side = i % 2 ? 1 : -1
      puffyCloud(s, side * (1.2 + climb * 4.8), 3.2 + (i > 1 ? 0.9 : 0), -3.5, 1.1, lit < 0.7)
    }
    // Floating golden-blue puzzle stepping-stones spiraling toward the lantern
    for (let i = 0; i < 4; i++) {
      const u = (i + 1) / 4
      const appear = ease(91.3 + i * 0.2, 91.7 + i * 0.2, t)
      if (appear > 0) {
        s.gem('puzzle', i % 2 ? 'gold' : 'blue', mix(x, 1.35, u), u * 1.85, mix(0.3, -0.8, u), 0.95 * appear, -Math.PI / 2, 0, t * 0.4 + i)
      }
    }
    const wx = mix(x, 1.35, climb)
    const wy = climb * 1.85 + Math.abs(Math.sin(climb * Math.PI * 4)) * 0.28
    const wz = mix(0.35, -0.8, climb)
    actor(s, 'whale', climb > 0.05 && climb < 0.95 ? 'hop' : 'point', wx, wy, wz, {
      lean: -0.16 * climb,
      shade: false,
      bounce: 1.4,
    })
    benyu(s, 0.55, 0.36 + 0.35 * pulse(t, 93.1, 0.35), 0.45, 1.5, { mood: t < 92.3 ? 'sleep' : 'shock' })
    s.fx.bubble(s.pin(ghost[0], ghost[1] + 0.95, ghost[2]), 1.45 / s.span, 0.78)
    actor(s, 'claude', 'hop', ghost[0], ghost[1], ghost[2], { opacity: 0.72, echo: 0.35, shade: false, quiet: true })
    const gift = ease(91.0, 91.75, t)
    if (gift > 0 && gift < 1) pass(s, [ghost[0] + 0.5, 1.0, 0.3], [x + 0.1, 1.0, 0.4], gift, 0.65, 0.42, 'spark', 'gold')
    const throwIt = ease(92.6, 93.15, t)
    if (t > 91.75) pass(s, [wx + 0.2, wy + 1.05, wz], lamp, throwIt, 0.7, 0.58 * (1 - lit * 0.6), 'spark', 'gold')
    flash(s, 93.15, lamp, 0.36, '#ffe89c')
    s.fx.sunbeams({ x: 0.5, y: 0.02 }, lit * 0.75, 0.28)
    s.sky.flash = 0.48 * pulse(t, 93.3, 0.5)
    word(s, '拨开阴霾', 0.38, 0.19, 0.085, 92.36, 93.68, 'gold')
  } else {
    // 「将快乐全都收集将不开心全都淘汰」 — Courtyard celebration, lanterns rising, 笨鱼 tumbles!
    const f = ease(93.77, 96.568, t)
    s.view(0.1 + 0.6 * f, 1.45, 5.6, 0.25 - 0.5 * f, 0.14, 0.02, 6.0)
    s.sky.horizon = 0.7
    drawCourtyard(1, Math.sin((t - 93.3) * 2.6) * 1.15)
    risingLanterns(s, 8, -3.5, 14, 0.65)
    riceBowl(s, -0.1, 0.04, 0.9, 0.85)
    const toss = ramp(95.4, 96.2, t)
    const fall = ramp(95.78, 96.35, t)
    actor(s, 'whale', t < 95.3 ? 'hop' : t < 96.2 ? 'spin' : 'wave', x + Math.sin(t * 4) * 0.25, 0.04, 0.35, {
      phase: t >= 95.3 && t < 96.2 ? toss * 2 : undefined,
      bounce: 1.45,
    })
    benyu(s, mix(0.65, 3.1, fall), 0.38 + arc(fall) * 1.05 - 0.9 * fall, 0.5, 1.5, {
      mood: t < 95.75 ? 'smile' : 'shock',
      fill: t < 95.75 ? 1 : 0.2,
      rot: fall * 3.5,
    })
    for (let i = 0; i < 6; i++) {
      const q = ramp(93.85 + i * 0.26, 94.55 + i * 0.26, t)
      if (q <= 0 || q >= 1) continue
      const from: XYZ = [-2.8 + hash(i) * 6.5, 0.6 + 3.4 * hash(i + 368), -0.4]
      const to: XYZ = i % 2 ? [-0.1, 0.7, 0.9] : [0.55, 0.4, 0.55]
      pass(s, from, to, q, 0.7, 0.4, i % 2 ? 'star' : 'heart', i % 2 ? 'gold' : 'rose')
    }
    const lump = ramp(95.4, 95.75, t)
    if (lump > 0 && lump < 1) coal(s, fly([x, 0.95, 0.4], [0.55, 0.95, 0.5], lump, 1.25), arc(lump) * 0.95)
    s.fx.emote(s.pin(mix(0.65, 2.2, fall), 1.4, 0.5), 'dizzy', pulse(t, 95.95, 0.4), 0.045)
    const gone = ease(95.5, 96.4, t)
    s.fx.bubble(s.pin(ghost[0], ghost[1] + 0.95, ghost[2]), (1.45 + gone) / s.span, 0.8 * (1 - gone))
    actor(s, 'claude', 'tilt', ghost[0], ghost[1], ghost[2], { opacity: 0.72 * (1 - gone), echo: 0.35, shade: false, quiet: true })
    word(s, '快乐', 0.32, 0.19, 0.086, 94.01, 95.35, 'gold')
    word(s, '淘汰', 0.68, 0.2, 0.084, 96.0, 96.55, 'grey', 0.1)
  }
}
