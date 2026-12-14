import { actor, portrait } from './cast'
import { benyu } from './cameo'
import { boat, clock, coal, fireworks, flash, fly, island, letter, lightHouse, pass, spark, type XYZ } from './business'
import { gulls } from './cover'
import { lifebuoy, parasol } from './models'
import {
  balloon,
  bridge,
  bridgeY,
  busStop,
  cottage,
  cozyRoom,
  driftingClouds,
  ferrisWheel,
  flower,
  gear,
  ground,
  hill,
  openBook,
  picnic,
  puffyCloud,
  puzzleMeadow,
  rainbow,
  riceBowl,
  risingLanterns,
  rooftop,
  seesaw,
  starGlobe,
  streetLamp,
  sunAndMoon,
  teacup,
  tree,
  windmill,
} from './sets'
import { beat } from './score'
import { word } from './words'
import { arc, ease, hash, mix, part, pulse, ramp, TAU } from './math'
import type { Stage } from './stage'

// Act I (0:00–0:52.6): Every lyric line shifts to its own living, moving soft-3D set.
// No longer stuck on one boat! Characters walk, hop, chase, share props, and react.

export function meet(s: Stage) {
  const t = s.t
  if (t < 3.48) {
    // 「我们都是渺小真实存在」 — Cinematic anime-OP opening synced to the exact vocal & 0.5s/1.0s/1.78s kicks:
    //  0.00–0.90  「我们」: 本鲸 high-res portrait close-up in crisp azure morning; eyes open on the 0.5s first kick.
    //  0.90–1.74  「都是」: Match-cut to 小克 in warm rose-gold dawn, opposite framing, matching puzzle half.
    //  1.74–3.48  「渺小真实存在」: One smooth crane-dive into a lush, full-bleed 3D puzzle-meadow town blooming into color.
    const mobile = s.portrait
    if (t < 0.9) {
      const f = ease(0, 0.9, t)
      const kickPulse = pulse(t, 0.5, 0.22)
      s.view(0, 0, 10, -0.04 + 0.07 * f, 0, 0)
      s.sky.mood(0.12, 0.0, 0)
      s.sky.setWorld('sea', 0x3dd5fc, 0x064cb8)
      s.sky.horizon = 0.67
      s.sky.sun(0.28, 0.16)
      s.sky.scroll = t * 0.03
      gulls(s, 0.14 + f * 0.08, 0.28, 3, 0.032)
      const px = mobile ? 0.5 : 0.63 - 0.02 * f
      const py = mobile ? 0.11 - 0.02 * f : 0.03 - 0.015 * f
      const h = (mobile ? 12.2 : 16.2) + 1.4 * f + 0.25 * kickPulse
      const root = s.at(px, py)
      portrait(s, 'whale', root.x, root.y, 0, h, {
        close: 1 - ease(0.28, 0.52, t),
        tilt: -0.05 + 0.06 * f,
        lift: 0.35 * f + 0.25 * kickPulse,
        light: 0.08 * kickPulse,
        look: [-1.4, -0.15],
      })
      // Glowing left-half blue puzzle piece floating beside her in the rich blue sky
      const gemPt = s.at(mobile ? 0.16 : 0.28 + 0.04 * f, 0.36 + Math.sin(t * 3) * 0.015, 1.4)
      s.gem('left', 'blue', gemPt.x, gemPt.y, gemPt.z, (mobile ? 0.8 : 1.24) * (1 + 0.14 * kickPulse), 0.28, -0.25 + t * 0.85, -0.2)
      const gPin = s.pin(gemPt.x, gemPt.y, gemPt.z)
      s.fx.halo(gPin, 0.18 + 0.08 * kickPulse, '#8ee6ff', 0.6 + 0.25 * kickPulse)
      s.fx.star({ x: gPin.x - 0.03, y: gPin.y - 0.06 }, 0.026, 0.9, t)
      if (t > 0.46) s.fx.ripple(gPin, 0.28, (t - 0.46) / 0.55, '#d9f8ff', 1)
      // Soft foreground depth bubbles & drifting puzzle accents
      for (const [i, [bx, by, r]] of [
        [0.08, 0.72, 0.045],
        [0.42, 0.2, 0.018],
        [0.9, 0.34, 0.03],
        [0.18, 0.22, 0.014],
      ].entries()) {
        s.fx.bubble({ x: bx + f * 0.02, y: by - f * 0.05 + Math.sin(t * 2 + i) * 0.01 }, r, 0.65)
      }
      s.fx.sunbeams({ x: 0.24, y: -0.16 }, 0.38 + 0.18 * kickPulse, 0.24)
      s.fx.wash('#eef9ff', 0.55 * ease(0.24, 0, t))
    } else if (t < 1.74) {
      const f = ease(0.9, 1.74, t)
      const kickPulse = pulse(t, 1.02, 0.2) + pulse(t, 1.42, 0.2) * 0.7
      s.view(0, 0, 10, 0.04 - 0.07 * f, 0, 0)
      s.sky.mood(0.76, 0.0, 0)
      s.sky.setWorld('sea', 0xffb38a, 0x624d8f)
      s.sky.horizon = 0.67
      s.sky.sun(0.72, 0.26)
      s.sky.scroll = -t * 0.03
      gulls(s, 0.72 - f * 0.08, 0.26, 3, 0.03)
      const px = mobile ? 0.5 : 0.36 + 0.02 * f
      const py = mobile ? 0.11 - 0.02 * f : 0.04 - 0.015 * f
      const h = (mobile ? 12.0 : 15.8) + 1.4 * f + 0.22 * kickPulse
      const root = s.at(px, py)
      portrait(s, 'claude', root.x, root.y, 0, h, {
        close: 1 - ease(0.92, 1.14, t),
        tilt: 0.06 - 0.06 * f,
        lift: 0.3 * f + 0.2 * kickPulse,
        light: 0.08 * kickPulse,
        look: [1.5, -0.1],
      })
      // Matching right-half rose puzzle piece drifting inward to rhyme with 本鲸's blue piece
      const gemPt = s.at(mobile ? 0.84 : 0.72 - 0.04 * f, 0.36 + Math.cos(t * 3) * 0.015, 1.4)
      s.gem('right', 'rose', gemPt.x, gemPt.y, gemPt.z, (mobile ? 0.8 : 1.24) * (1 + 0.14 * kickPulse), 0.26, 0.25 - t * 0.85, 0.2)
      const gPin = s.pin(gemPt.x, gemPt.y, gemPt.z)
      s.fx.halo(gPin, 0.18 + 0.08 * kickPulse, '#ffb8cf', 0.6 + 0.25 * kickPulse)
      s.fx.star({ x: gPin.x + 0.03, y: gPin.y - 0.06 }, 0.026, 0.9, -t)
      if (t > 1.38) s.fx.ripple(gPin, 0.28, (t - 1.38) / 0.5, '#ffe6ef', 1)
      s.fx.petals(t, 20, '#ffc4da', 1.1)
      s.fx.sunbeams({ x: 0.76, y: -0.16 }, 0.4 + 0.16 * kickPulse, 0.24)
    } else {
      // One smooth, continuous crane-dive into the full-bleed puzzle-meadow town (no floating slab, no teleports!)
      const f = ease(1.74, 3.48, t)
      const dive = ease(1.74, 2.65, t)
      const bloom = ease(2.08, 3.22, t)
      s.view(
        0,
        mix(2.45, 1.28, dive),
        mix(9.8, 5.1, dive),
        mix(-0.32, 0.2, f),
        mix(0.3, 0.13, dive),
        0.02 * Math.sin(t * 2.2),
        mix(9.2, 5.4, dive)
      )
      s.sky.horizon = 0.72
      s.sky.desat = 0.68 * (1 - bloom)
      s.sky.bloomPos.set(0.5, 0.56)
      s.sky.bloomR = bloom * 2.3
      s.sky.tint.set(mix(0.95, 1.04, bloom), mix(0.97, 1.02, bloom), mix(1.06, 0.99, bloom))
      // Full-bleed rolling meadow & distant hills so there is never an awkward cut-off edge or z-clipping
      ground(s, 0x86d69a, -0.52, 52, 38, 2)
      hill(s, 0x6fc488, -6.8, -0.95, -8.2, 7.8, 2.4, 5.0)
      hill(s, 0x95e0a4, 6.6, -0.95, -8.6, 8.2, 2.6, 5.0)
      hill(s, 0x7bcfa0, 0, -1.05, -11.5, 9.8, 2.6, 5.5)
      // Rippling puzzle plaza nestled cleanly above the meadow
      puzzleMeadow(s, 7, 5, 1.5, bloom * 1.4, 0)
      // Cozy storybook town framing the horizon
      cottage(s, -3.9, -0.1, -4.1, 1.02, 0xff9eb8, 0.32)
      cottage(s, 3.9, -0.1, -4.2, 1.06, 0x7fb8ff, -0.34)
      windmill(s, 6.6, 0.7, -6.8, 0.9, 1.2)
      tree(s, 'sakura', -3.3, -0.05, -2.8, 1.05, 1.2)
      tree(s, 'mint', 3.4, -0.05, -2.9, 1.05, 2.7)
      tree(s, 'sakura', -6.2, 0.1, -4.2, 1.15, 4.1)
      tree(s, 'mint', 6.1, 0.1, -4.4, 1.1, 5.3)
      streetLamp(s, -2.6, 0, -1.7, 0.88, 0.22, 0.6 + 0.4 * bloom)
      streetLamp(s, 2.6, 0, -1.7, 0.88, Math.PI - 0.22, 0.6 + 0.4 * bloom)
      balloon(s, -3.8, 3.4, -8.2, 0.92, 0xff94b4, 0.8)
      balloon(s, 3.9, 3.9, -8.8, 0.98, 0xffe066, 2.2)
      gulls(s, 0.24 + f * 0.22, 0.24, 4, 0.032)
      // Blooming 3D flowers open as the color wave reaches them
      for (let i = 0; i < 8; i++) {
        const fx = -3.8 + i * 1.08
        const grow = ease(2.15 + Math.abs(fx) * 0.12, 2.65 + Math.abs(fx) * 0.12, t)
        if (grow > 0) flower(s, [0xff9ec2, 0xffe066, 0xffffff, 0x9be2ff][i % 4], fx, -0.08, 1.95, grow * 1.0, i)
      }
      // Two glowing signature puzzle tiles & both leads walking gently inward as the world comes alive
      const step = ease(2.05, 2.95, t)
      const wx = mix(-1.85, -1.18, step)
      const cx = mix(1.85, 1.18, step)
      const wy = Math.sin(t * 2.1 - Math.abs(wx) * 0.55) * 0.08
      const cy = Math.sin(t * 2.1 - Math.abs(cx) * 0.55) * 0.08
      s.gem('puzzle', 'blue', wx, -0.16 + wy, 0.15, 1.48, -Math.PI / 2)
      s.gem('puzzle', 'rose', cx, -0.16 + cy, 0.15, 1.48, -Math.PI / 2)
      const walking = t >= 2.05 && t < 2.88
      actor(s, 'whale', t < 2.05 ? 'idle' : walking ? 'walk' : 'wave', wx, wy, 0.18, {
        h: 1.85,
        echo: 0.36 * (1 - bloom),
        blush: 0.45 * ease(2.75, 3.2, t),
        bounce: 1.25,
      })
      actor(s, 'claude', t < 2.05 ? 'idle' : walking ? 'walk' : 'tilt', cx, cy, 0.18, {
        h: 1.85,
        flip: walking,
        echo: 0.36 * (1 - bloom),
        blush: 0.45 * ease(2.75, 3.2, t),
        bounce: 1.2,
      })
      // Warm golden spark & shockwave blooming at the center on「真实存在」(2.10s)
      const center: XYZ = [0, 1.15 + Math.sin(t * 3.2) * 0.12, 0.25]
      spark(s, center, 0.48 * ease(1.8, 2.25, t), 'spark', 'gold', t * 1.8)
      flash(s, 2.1, [0, 0.85, 0.2], 0.34, '#fff2bd', 0.85)
      s.fx.ripple(s.pin(0, 0.05, 0.2), 0.48, (t - 2.08) / 0.95, '#fff3c4', 0.32)
      s.fx.sunbeams({ x: 0.5, y: -0.16 }, bloom * 0.55, 0.28)
      s.fx.petals(t, 16, '#ffe4b5', 0.9)
      // Clean, airy, non-overlapping keywords placed high in the open sky
      word(s, '渺小', 0.5, 0.15, 0.072, 1.76, 2.12, 'blue')
      word(s, '真实存在', 0.5, 0.15, 0.084, 2.26, 3.32, 'pink')
    }
  } else if (t < 6.79) {
    // 「祈愿小世界里不只有挫败」 — Cozy sunlit attic room with real 3D parallax sky through the window.
    // 本鲸 wishes alone before meeting 小克; the golden piece slips into 笨鱼's bowl; sakura petals drift in to lead to 6.79s!
    const f = ease(3.48, 6.79, t)
    const slip = ease(5.12, 5.95, t)
    const breeze = ease(6.15, 6.79, t)
    s.view(
      -0.18 + 0.32 * f - 0.12 * breeze,
      1.26 + 0.18 * breeze,
      4.55 - 0.55 * breeze,
      -0.18 + 0.34 * f - 0.1 * breeze,
      0.11 - 0.05 * breeze,
      0.018 * Math.sin(t * 2.0),
      5.1 - 0.5 * breeze
    )
    s.sky.horizon = 0.72
    s.sky.mood(0.16 + 0.22 * breeze, 0, 0)
    s.sky.tint.set(1.04, 1.0, 0.97)
    s.sky.scroll = (t - 3.48) * 0.03
    // Outside the open window: drifting 3D balloon & gulls for genuine depth
    balloon(s, 0.65 - f * 0.9, 2.35, -7.2, 0.78, 0xff94b4, 1.1)
    gulls(s, 0.42 + f * 0.12, 0.28, 3, 0.025)
    cozyRoom(s)
    starGlobe(s, 1.12, 1.02, -1.9, 0.85)
    // Steaming blue rice bowl & 笨鱼 sitting clearly beside it on the right (unobstructed!)
    riceBowl(s, 1.1, 0.02, 0.38, 0.72, 0.05 * Math.sin(t * 3.2))
    const bHop = pulse(t, 5.92, 0.24)
    benyu(s, 2.38, 0.4 + bHop * 0.24 + Math.sin(t * 4.5) * 0.03, 0.62, 1.36, {
      mood: t < 5.15 ? 'smile' : t < 5.88 ? 'shock' : 'smile',
      glow: ease(5.85, 6.15, t),
    })
    // Hanging twinkling wish-stars in the sunlit window
    for (let i = 0; i < 4; i++) {
      const sx = -1.05 + i * 0.7
      const sy = 3.12 - (i % 2) * 0.32 + Math.sin(t * 2.4 + i) * 0.1
      s.gem('star', i % 2 ? 'gold' : 'lilac', sx, sy, -1.68, 0.24, 0, t * 1.4 + i, 0.18)
    }
    // 本鲸: wishes near the window → trots to center holding her golden piece → it boings away → perks up at sakura breeze!
    const wx = mix(-0.95, -0.15, ease(3.85, 4.75, t)) - 0.18 * slip + 0.12 * breeze
    const pose =
      t < 3.95
        ? 'bow'
        : t < 4.65
          ? 'walk'
          : t < 5.12
            ? 'point'
            : t < 5.55
              ? 'surprise'
              : t < 6.18
                ? 'sad'
                : 'point'
    actor(s, 'whale', pose, wx, 0.03, 0.22, {
      lean: -0.1 * slip + 0.12 * breeze,
      blush: 0.35 * breeze,
    })
    // Golden puzzle piece: rises during her wish, then playfully bounces into 笨鱼's bowl on 5.15s!
    const piecePos =
      t < 5.12
        ? fly([wx + 0.25, 1.05, 0.42], [0.42, 1.62, 0.25], ease(4.2, 5.05, t), 0.32)
        : fly([0.42, 1.62, 0.25], [2.15, 0.58, 0.62], slip, 0.78)
    spark(s, piecePos, 0.46 * (1 - ease(5.9, 6.18, t)), 'puzzle', 'gold', t * 3.2)
    flash(s, 5.12, [0.42, 1.62, 0.25], 0.16, '#ffe8b3')
    // Cute comic reaction: tiny grey cloud & sweat drop on 本鲸, happy music note on 笨鱼
    const gloom = ease(5.3, 5.55, t) * (1 - ease(6.15, 6.45, t))
    s.fx.cloud(s.pin(wx, 2.25, 0.22), 0.038, gloom)
    s.fx.emote(s.pin(wx + 0.38, 1.92, 0.28), 'sweat', gloom, 0.038)
    s.fx.emote(s.pin(2.38, 1.32, 0.62), 'music', ease(5.92, 6.15, t) * (1 - ease(6.6, 6.78, t)), 0.038)
    // Sakura petals & warm sunlight drift in through the window to foreshadow meeting 小克!
    if (breeze > 0) {
      s.fx.petals(t, Math.round(22 * breeze), '#ffb8d2', 1.5)
      s.fx.sunbeams({ x: 0.5, y: -0.14 }, breeze * 0.55, 0.3)
      s.fx.emote(s.pin(wx, 2.22, 0.25), 'spark', breeze, 0.042)
    }
    word(s, '祈愿', 0.28, 0.16, 0.08, 3.52, 4.9, 'gold', -0.03)
    word(s, '挫败', 0.72, 0.17, 0.078, 5.88, 6.58, 'grey', 0.06)
  } else if (t < 10.19) {
    // 「直到遇见你我以为就光明起来」 — Blooming sakura arch bridge with radial color-bloom wave!
    const run = ease(6.79, 8.65, t)
    const bloom = ease(7.4, 9.5, t)
    const bump = pulse(t, 8.68, 0.22)
    s.view(
      0,
      1.35 + 0.18 * bloom,
      6.4 - 1.9 * bloom,
      -0.36 + 0.72 * ease(6.79, 10.19, t),
      0.16 - 0.06 * bloom,
      0.04 * Math.sin(t * 1.8),
      6.2 - 1.5 * bloom
    )
    s.sky.horizon = 0.76
    s.sky.desat = 0.78 * (1 - ease(8.8, 9.8, t))
    s.sky.bloomPos.set(0.5, 0.48)
    s.sky.bloomR = bloom * 1.9
    s.sky.tint.set(1.06, 0.96, 1.02)
    driftingClouds(s, 6, 4.2, -7.5, 0.7, false, 20)
    // Rolling sakura hills & sparkling stream beneath the arched bridge
    hill(s, 0x8ad9a5, -5.2, -1.6, -5.5, 6.2, 2.2, 4)
    hill(s, 0x7bcfa0, 5.4, -1.6, -6.2, 6.8, 2.5, 4)
    ground(s, 0x62c5f7, -0.65, 28, 12, -1)
    bridge(s, 0, 0, 0, 1)
    tree(s, 'sakura', -3.8, 0.1, -2.2, 1.25, 1)
    tree(s, 'sakura', 3.9, 0.1, -2.4, 1.35, 2.4)
    tree(s, 'sakura', -1.8, 0.3, -4.8, 1.1, 3.8)
    tree(s, 'sakura', 2.1, 0.35, -5.2, 1.15, 5.1)
    streetLamp(s, -3.2, 0.15, 1.15, 0.85, 0.2, 0.8)
    streetLamp(s, 3.2, 0.15, 1.15, 0.85, Math.PI - 0.2, 0.8)
    // Both run toward each other up the curved bridge, bump happily, and bounce!
    const wx = mix(-3.1, -0.58, run) - bump * 0.28
    const cx = mix(3.1, 0.62, run) + bump * 0.28
    const wy = bridgeY(wx) + bump * 0.35
    const cy = bridgeY(cx) + bump * 0.35
    actor(s, 'whale', t < 8.45 ? 'walk' : t < 9.1 ? 'surprise' : 'hop', wx, wy, 0.1, {
      lean: t < 8.45 ? -0.12 : 0.14 * bump,
      blush: ease(8.6, 9.2, t),
    })
    actor(s, 'claude', t < 8.45 ? 'walk' : t < 9.1 ? 'tilt' : 'hop', cx, cy, 0.08, {
      flip: t < 8.45,
      lean: t < 8.45 ? 0.12 : -0.14 * bump,
      blush: ease(8.6, 9.2, t),
    })
    // Blooming flowers pop open along the banks when they meet
    for (let i = 0; i < 6; i++) {
      const grow = ease(8.1 + i * 0.12, 8.7 + i * 0.12, t)
      if (grow > 0) flower(s, i % 2 ? 0xff9ec2 : 0xffe066, -3.5 + i * 1.4, -0.15, 1.75, grow * 1.1, i)
    }
    const mid: XYZ = [0, 2.15, 0.3]
    spark(s, mid, 0.58 * ease(8.5, 9.0, t), 'heart', 'rose', t * 1.5)
    flash(s, 8.68, [0, 1.7, 0.3], 0.32, '#fff0b8')
    s.fx.sunbeams({ x: 0.5, y: -0.14 }, ease(8.5, 9.3, t) * 0.68, 0.26)
    s.fx.petals(t, 28, '#ffb7d0', 1.3)
    s.sky.flash = 0.42 * pulse(t, 8.87, 0.45)
    word(s, '遇见你', 0.5, 0.145, 0.08, 7.27, 8.6, 'pink')
    word(s, '光明', 0.5, 0.145, 0.09, 8.87, 10.05, 'gold')
  } else {
    // 「眼睛里看到的都是广袤无垠的大海」 — Dreamy iris aperture bursts open into fast-sailing 3D ocean!
    const rise = 0.11 * Math.sin(t * 3.1),
      roll = 0.05 * Math.cos(t * 2.6)
    const wide = ease(11.35, 13.95, t)
    if (t < 11.35) {
      const open = ease(10.19, 10.42, t)
      const zoom = ease(10.19, 11.35, t)
      s.view(0, 1.05, 3.4 - 0.35 * zoom, -0.12 + 0.24 * zoom, 0.08, 0, 3.9)
      s.sky.horizon = 0.54
      s.sky.scroll = (t - 10.19) * 0.08
      boat(s, 0, rise, 0, 1, roll)
      actor(s, 'whale', 'sway', -0.78, rise, 0, { lean: -0.08, blush: 0.7, quiet: true })
      actor(s, 'claude', 'tilt', 0.78, rise, 0.05, { lean: 0.08, blush: 0.6, quiet: true })
      spark(s, [0, 1.55 + Math.sin(t * 4) * 0.12, 0.35], 0.38, 'spark', 'gold', t * 2)
      s.fx.veil = 1
      s.fx.eye({ x: 0.5, y: 0.49 }, mix(0.42, 0.64, zoom), open * (1 - ease(11.08, 11.35, t)))
    } else {
      // Sweeping fast-moving ocean voyage with passing puzzle islands, windmills, balloons & leaping 笨鱼!
      s.view(
        -0.4 + wide * 1.4,
        1.1 + 1.15 * wide,
        3.6 + 8.4 * wide,
        -0.28 + 0.68 * wide,
        0.09 + 0.2 * wide,
        0.07 * arc(wide),
        4.6 + 5.6 * wide
      )
      s.sky.horizon = 0.5 - 0.08 * wide
      s.sky.scroll = (t - 11.45) * 0.22
      driftingClouds(s, 7, 4.6, -9, 2.2, false, 28)
      // Scrolling background landmarks rushing past for real speed!
      const rush = (t - 11.45) * 3.8
      lightHouse(s, 6.5 - rush, -1.35, -7.8, 1.25, 0.4, t)
      island(s, 12.5 - rush * 1.15, -0.55, -5.2, 2.6, 'mint', t * 0.4)
      windmill(s, 12.5 - rush * 1.15, -0.35, -5.2, 0.85, 2.2)
      island(s, -3.5 - rush * 0.7, -0.6, -9.5, 2.8, 'lilac', -t * 0.3)
      balloon(s, -5.5 + wide * 2.5, 3.6, -8.5, 1.1, 0xff94b4, 1)
      balloon(s, 6.2 - wide * 1.8, 4.2, -10.5, 0.95, 0xffd166, 2.7)
      gulls(s, 0.25 + wide * 0.38, 0.2, 5, 0.04)
      // Skiff surfing forward
      boat(s, 0, rise, 0, 1, roll + 0.07 * wide)
      // 笨鱼 leaping like a dolphin beside the boat!
      const leap = part((t - 11.45) * 0.72)
      benyu(s, mix(-2.8, 2.8, leap), -1.1 + arc(leap) * 2.2, 1.5, 1.45, {
        mood: 'smile',
        flip: true,
        bowl: 0,
        rot: (0.5 - leap) * 1.2,
      })
      actor(s, 'whale', 'wave', -0.78, rise, 0, { lean: -0.14 + 0.26 * wide, bounce: 1.4 })
      actor(s, 'claude', 'hop', 0.82, rise, 0.04, { lean: 0.1 + 0.1 * wide, bounce: 1.3 })
      pass(s, [0, 1.2, 0.46], [4.2, 2.8, -0.4], wide, 1.1, 0.56, 'spark')
      word(s, '大海', 0.5, 0.21, 0.09 + 0.09 * wide, 12.8, 14.02, 'blue')
      s.fx.wash('#e8fbff', 0.75 * (1 - ease(11.45, 11.9, t)))
    }
  }
}

export function rain(s: Stage) {
  const t = s.t
  if (t < 17.55) {
    // 「有你在的日子不可能被取代」 — Sunny windmill picnic hill!
    const f = ease(14.1, 17.55, t)
    s.view(0.25 - f * 0.45, 1.05, 4.75 - 0.35 * f, 0.34 - 0.68 * f, 0.18, -0.03 * Math.sin(f * TAU), 5.3)
    s.sky.horizon = 0.72
    s.sky.tint.set(1.03, 1.03, 0.96)
    driftingClouds(s, 6, 4.3, -8, 0.8, false, 22)
    // Rolling lush green hills + spinning windmill + swaying trees & flowers
    ground(s, 0x7fd48f, -0.18, 28, 16, -2)
    hill(s, 0x6ac482, -5.8, -0.3, -6.5, 6.5, 2.4, 4.5)
    hill(s, 0x92e09d, 5.2, -0.3, -7.2, 7.2, 2.8, 4.5)
    windmill(s, 2.35, 0.0, -3.1, 0.72, 1.4)
    cottage(s, -4.6, 0.9, -5.6, 0.85, 0xff8a7a, 0.35)
    tree(s, 'mint', -3.6, 0, -2.5, 1.1, 0.4)
    tree(s, 'sakura', 3.7, 0, -2.6, 1.05, 1.9)
    for (let i = 0; i < 8; i++) {
      const fx = -3.8 + i * 1.1 + (hash(i) - 0.5) * 0.4
      const fz = i % 2 ? 1.65 : -1.75
      flower(s, [0xff9ec2, 0xffe066, 0xffffff, 0xb8a4ff][i % 4], fx, 0, fz, 0.95 + 0.25 * s.kick, i)
    }
    picnic(s, 0, 0, 0.1)
    riceBowl(s, -0.15, 0.04, 0.65, 0.68)
    teacup(s, -0.95, 0.05, 0.72, 0x8ad4ff, 0.95)
    teacup(s, 0.55, 0.05, 0.72, 0xffb8cc, 0.95)
    // Both actively play & volley a golden star/heart over the picnic blanket
    const marks = [14.1, 14.95, 15.65, 16.3, 16.9]
    const leg = t < marks[1] ? 0 : t < marks[2] ? 1 : t < marks[3] ? 2 : 3
    const p = ramp(marks[leg], marks[leg + 1], t)
    const wx = -1.25 + Math.sin(t * 2.8) * 0.28
    const cx = 1.2 - Math.sin(t * 2.8) * 0.25
    const no = ease(16.1, 16.35, t) * ease(17.1, 16.75, t)
    actor(s, 'whale', no > 0.4 ? 'shake' : leg === 1 ? 'hop' : t > 16.8 ? 'eat' : 'point', wx, 0.04, 0.1, {
      lean: -0.12 * (1 - no),
      bounce: 1.3,
    })
    actor(s, 'claude', no > 0.4 ? 'shake' : leg === 0 || leg === 2 ? 'hop' : 'tilt', cx, 0.04, 0.1, {
      lean: 0.14 * (leg % 2 === 0 ? arc(p) : 0.3),
      bounce: 1.25,
    })
    const left: XYZ = [wx + 0.35, 1.15, 0.35],
      right: XYZ = [cx - 0.35, 1.15, 0.35],
      bowlPos: XYZ = [-0.15, 0.65, 0.75]
    const from: XYZ[] = [right, left, right, bowlPos]
    const to: XYZ[] = [left, right, bowlPos, [wx + 0.1, 0.85, 0.35]]
    if (t < 16.9) {
      pass(s, from[leg], to[leg], p, [0.95, 0.95, 0.75, 1.1][leg], 0.42, leg === 3 ? 'heart' : 'star', leg === 3 ? 'rose' : 'gold')
    }
    // 笨鱼 sneaks onto the blanket from the right to steal the rice bowl, gets caught!
    const sneak = ease(15.2, 16.15, t)
    const flee = ease(16.65, 17.45, t)
    if (sneak > 0) {
      const bx = mix(3.4, 0.35, sneak) + flee * 3.2
      benyu(s, bx, 0.36 + Math.abs(Math.sin(t * 9)) * 0.16, 1.05, 1.35, {
        mood: flee > 0.05 ? 'shock' : no > 0.3 ? 'flat' : 'smile',
        flip: flee > 0.05,
        glow: no > 0.3 ? 0 : 0.5,
      })
      if (flee > 0.05) s.fx.emote(s.pin(bx, 1.2, 1.05), 'exclaim', 1 - flee, 0.036)
    }
    s.fx.petals(t, 16, '#ffe49e', 0.85)
    word(s, '不可取代', 0.5, 0.19, 0.082, 16.0, 17.4, 'mint')
  } else if (t < 20.88) {
    // 「在最灰暗的日子你陪着我发呆」 — Cozy rainy bus-stop shelter with warm streetlamp & puddles
    const f = ease(17.55, 20.88, t)
    const slide = ease(18.5, 19.55, t)
    const daze = ease(19.6, 20.1, t)
    const startle = pulse(t, 20.55, 0.22)
    s.view(-0.35 + 0.4 * slide, 1.18, 4.45 + 0.55 * f, -0.22 + 0.38 * f, 0.1, 0, 5.1)
    s.sky.horizon = 0.66
    s.sky.desat = 0.32
    driftingClouds(s, 6, 3.8, -5.5, 0.9, true, 18)
    ground(s, 0x4e5c7a, -0.22, 28, 16, -2)
    hill(s, 0x3f4c69, -4.5, -0.3, -6.5, 6.5, 2.1, 4)
    hill(s, 0x475575, 4.8, -0.3, -7.2, 7.0, 2.3, 4)
    busStop(s, 0, 0, 0)
    streetLamp(s, -3.45, 0, 0.35, 1.05, 0.2, 1.0)
    tree(s, 'mint', 4.3, 0, -1.8, 1.05, 2.2)
    // Two steaming teacups on the bench; 小克 slides one over to 本鲸!
    const cupX = mix(0.65, -0.18, slide)
    teacup(s, cupX, 0.48, -0.05, 0xffb8cc, 0.9)
    teacup(s, 0.95, 0.48, -0.05, 0x8ad4ff, 0.9)
    const wx = -0.82
    const cx = mix(2.35, 0.42, slide)
    actor(s, 'whale', t < 18.9 ? 'shiver' : startle > 0.1 ? 'surprise' : 'idle', wx, 0.02, 0.32, {
      lean: -0.16 * slide + 0.08 * daze * Math.sin(t * 2.2),
      blush: 0.45 * slide,
    })
    actor(s, 'claude', t < 18.5 ? 'lookaround' : t < 19.45 ? 'walk' : 'tilt', cx, 0.02, 0.3, {
      flip: t >= 18.5 && t < 19.45,
      lean: 0.14 * slide + 0.06 * daze * Math.sin(t * 2.2),
    })
    // 小克 tilts the umbrella over 本鲸 (clickable to spin!)
    const open = ease(18.55, 19.2, t)
    const spin = ease(0.01, 1.3, s.age('rain'))
    if (open > 0.5) s.target('rain', s.pin(-0.15, 2.45, 0.45), 1.4 / s.span)
    s.put('parasol', parasol, mix(cx, -0.22, slide), 0.78, 0.45, open * 0.78, 0.1, 0.2 * t + TAU * spin, 0.22 * slide)
    // Sleepy bubble pops playfully on「发呆」
    const nose = s.pin(wx + 0.28, 1.05, 0.55)
    const nod = ease(19.75, 20.42, t) * (1 - ease(20.48, 20.56, t))
    if (nod > 0) s.fx.bubble(nose, (0.06 + 0.22 * nod) / s.span, 0.92)
    s.fx.burst(nose, (t - 20.52) / 0.55, 0.075, '#dff6ff', 4)
    s.fx.dots(s.pin(cx + 0.1, 2.15, 0.3), t - 19.65)
    s.fx.dots(s.pin(wx - 0.15, 2.0, 0.3), t - 19.85)
    word(s, '发呆', 0.5, 0.16, 0.082, 19.88, 20.8, 'navy')
  } else if (t < 23.87) {
    // 「你让我学会如何拨开阴霾」 — Physically pushing 3D storm clouds apart to reveal a 3D rainbow!
    const push = ease(21.75, 23.15, t)
    const f = ease(20.88, 23.87, t)
    s.view(0, 1.35 + 0.45 * push, 5.1 + 1.4 * push, -0.28 + 0.56 * f, 0.12 - 0.14 * push, 0, 5.6)
    s.sky.horizon = 0.74
    s.sky.part = ease(22.1, 23.15, t)
    ground(s, 0x7fd48f, -0.2, 30, 16, -2)
    hill(s, 0x6ac482, -5.0, -0.3, -6.5, 6.2, 2.2, 4)
    hill(s, 0x8be09b, 5.0, -0.3, -6.8, 6.6, 2.3, 4)
    // Rainbow arch rises behind them as clouds part!
    const rb = ease(22.4, 23.5, t)
    if (rb > 0) rainbow(s, 0, -0.5 + rb * 0.9, -4.6, 1.45 * rb)
    // Giant glowing storybook opens between them, spilling golden sparkles
    openBook(s, 0, 0.65 + Math.sin(t * 3) * 0.12 + push * 0.3, -0.2, 0.95, 0.18 + 0.35 * push)
    s.fx.halo(s.pin(0, 0.9, -0.1), 0.28, '#ffe99e', 0.5 + 0.4 * push)
    // 3D dark puffy clouds physically pushed outward left & right!
    for (let i = 0; i < 4; i++) {
      const side = i % 2 ? 1 : -1
      const row = Math.floor(i / 2)
      const cx = side * (0.9 + row * 1.1 + push * (4.4 + row * 1.2))
      const cy = 1.85 + row * 1.05 + push * 0.8 + Math.sin(t * 2 + i) * 0.1
      puffyCloud(s, cx, cy, -1.6 - row * 0.8, (1.15 - 0.3 * push) * (1 + row * 0.2), push < 0.75)
    }
    // 本鲸 and 小克 run outward together pushing the clouds away!
    const spread = mix(0.62, 1.65, push)
    actor(s, 'whale', t < 21.7 ? 'nod' : t < 22.8 ? 'walk' : 'hop', -spread, 0, 0.25, {
      flip: t >= 21.7 && t < 22.8,
      lean: 0.18 * arc(push),
      bounce: 1.35,
    })
    actor(s, 'claude', t < 21.7 ? 'read' : t < 22.8 ? 'walk' : 'hop', spread, 0, 0.25, {
      lean: -0.18 * arc(push),
      bounce: 1.35,
    })
    // Flowers burst open across the meadow in sync with the clearing sky
    for (let i = 0; i < 8; i++) {
      const g = ease(22.2 + i * 0.1, 22.8 + i * 0.1, t)
      if (g > 0) flower(s, [0xff9ec2, 0xffe066, 0x9be2ff, 0xffffff][i % 4], -3.6 + i * 1.05, 0, 1.25, g * 1.15, i)
    }
    s.fx.sunbeams({ x: 0.5, y: 0.0 }, push * 0.9, 0.32)
    s.sky.flash = 0.45 * pulse(t, 23.2, 0.48)
    word(s, '拨开阴霾', 0.5, 0.19, 0.088, 22.46, 23.75, 'gold')
  } else {
    // 「将快乐全都收集将不开心全都淘汰」 — Sunny candy terrace with giant 3D whale rice bowl!
    const f = ease(23.87, 26.67, t)
    const spin = ramp(25.32, 26.35, t)
    s.view(0, 1.2, 4.9 + 0.5 * f, -0.35 + 0.7 * f, 0.2 - 0.08 * f, 0.04 * Math.sin(f * TAU), 5.4)
    s.sky.horizon = 0.7
    s.sky.tint.set(1.06, 1.01, 0.96)
    driftingClouds(s, 5, 4.2, -7.5, 1.1, false, 20)
    ground(s, 0xe8b98a, -0.18, 26, 14, -2)
    rainbow(s, 0, 0.3, -6.2, 1.7)
    // Giant central bouncing blue rice bowl collecting happiness!
    const bowlPop = 1 + 0.05 * Math.sin(t * 9) * (1 - spin) + 0.04 * s.kick
    riceBowl(s, 0, -0.06, -0.35, 0.86 * bowlPop, Math.sin(t * 4) * 0.04)
    // Orbiting pastel puzzle tiles & balloons in the background
    for (let i = 0; i < 6; i++) {
      const a = t * 0.9 + (i * TAU) / 6
      s.gem(
        'puzzle',
        (['blue', 'rose', 'gold', 'mint', 'lilac', 'peach'] as const)[i],
        Math.cos(a) * 4.4,
        1.8 + Math.sin(a * 2) * 0.5,
        -2.6 + Math.sin(a) * 1.1,
        0.55,
        t,
        a,
        0.3
      )
    }
    const wx = -1.28 + Math.sin(t * 5.2) * 0.22
    const cx = 1.28 - Math.sin(t * 5.2) * 0.22
    const bonk = pulse(t, 25.92, 0.28)
    actor(s, 'whale', t < 25.32 ? 'hop' : t < 26.35 ? 'spin' : 'wave', wx, 0.32 * arc(spin), 0.35, {
      phase: t >= 25.32 && t < 26.35 ? spin * 2 : undefined,
      bounce: 1.5,
    })
    actor(s, 'claude', bonk > 0.25 ? 'shake' : 'hop', cx, 0, 0.35, { bounce: 1.45 })
    const bowlTop: XYZ = [0, 0.62, -0.3]
    for (let i = 0; i < 8; i++) {
      const q = ramp(23.7 + i * 0.19, 24.42 + i * 0.19, t)
      if (q <= 0 || q >= 1) continue
      const from: XYZ = i % 2 ? [wx + 0.2, 1.2, 0.4] : [cx - 0.2, 1.2, 0.4]
      pass(s, from, bowlTop, q, 1.25 + 0.2 * hash(i), 0.36, i % 3 === 0 ? 'heart' : 'star', i % 2 ? 'gold' : 'rose')
    }
    // Grumpy grey cinders get batted outward by spinning 本鲸!
    const targets: XYZ[] = [
      [cx, 1.9, 0.3],
      [-3.4, 0.6, 0.6],
      [4.2, 2.2, -0.4],
      [-4.4, 2.4, -0.2],
      [3.6, 0.4, 0.9],
      [-2.8, 3.2, -0.8],
    ]
    targets.forEach((to, i) => {
      const q = ramp(25.32 + i * 0.08, 25.92 + i * 0.08, t)
      if (q > 0 && q < 1) coal(s, fly([wx, 1.0, 0.4], to, q, 1.3 + (i % 3) * 0.4), arc(q) * 1.1)
    })
    s.fx.emote(s.pin(cx, 2.25, 0.3), 'dizzy', bonk, 0.048)
    // 笨鱼 dashes in on the left and gets bonked by a stray cinder!
    const up = ease(25.0, 25.5, t) * (1 - ease(26.35, 26.65, t))
    if (up > 0) {
      benyu(s, -3.25, 0.35 + Math.abs(Math.sin(t * 7)) * 0.14, 0.6, 1.45, {
        mood: t < 25.98 ? 'smile' : 'shock',
        flip: true,
      })
      if (t > 25.98) s.fx.emote(s.pin(-3.25, 1.25, 0.6), 'dizzy', 0.95, 0.042)
    }
    word(s, '快乐收集', 0.5, 0.18, 0.084, 24.11, 25.25, 'gold')
    word(s, '淘汰', 0.66, 0.2, 0.086, 26.15, 26.65, 'grey', 0.1)
  }
}

export function chorus(s: Stage) {
  const t = s.t
  if (t < 29.77) {
    // 「你对我说的情话」 — Twilight rooftop terrace with swaying glowing string-lights & rising lanterns
    const pan = ease(26.67, 29.77, t)
    const talk = ease(27.3, 28.95, t)
    s.view(0.45 - 0.9 * pan, 1.25, 4.15 + 0.4 * pan, 0.42 - 0.84 * pan, 0.08, 0.03 * Math.sin(t * 2), 4.6)
    s.sky.horizon = 0.78
    s.sky.tint.set(1.08, 0.94, 1.04)
    rooftop(s, 0, 0)
    risingLanterns(s, 9, -3.2, 13, 0.55)
    ferrisWheel(s, 5.2, -0.8, -8.5, 1.15, 0.7)
    // 小克 steps closer holding the letter; 本鲸 shyly fidgets, hops & blushes!
    const cx = mix(1.45, 0.72, ease(26.7, 27.6, t))
    const wx = mix(-1.25, -0.78, ease(27.8, 29.0, t))
    actor(s, 'claude', t < 27.5 ? 'walk' : t < 28.3 ? 'read' : 'tilt', cx, 0, 0.2, {
      flip: t < 27.5,
      lean: 0.15 * talk,
      blush: 0.5 * talk,
    })
    actor(s, 'whale', t < 28.4 ? 'sway' : t < 29.1 ? 'surprise' : 'hop', wx, 0, 0.22, {
      lean: -0.14 + 0.22 * talk,
      blush: ease(28.0, 28.8, t),
      glow: 0.12 * talk,
      bounce: 1.4,
    })
    const pos = fly([cx - 0.3, 0.92, 0.5], [wx + 0.2, 0.85, 0.52], talk, 0.38)
    letter(s, pos, 0.56 - 0.2 * ease(29.0, 29.77, t), 0.2 + TAU * talk, -0.2 + 0.35 * talk)
    flash(s, 28.85, [wx + 0.2, 0.95, 0.5], 0.18, '#ff9eae')
    // Floating pink whisper-hearts drift from 小克 toward 本鲸
    for (let i = 0; i < 4; i++) {
      const q = part((t - 26.8) * 0.65 + i * 0.25)
      spark(s, [mix(cx - 0.2, wx, q), 1.55 + q * 1.1 + Math.sin(q * 6) * 0.15, 0.45], 0.24 * arc(q), 'heart', 'rose', q * 4)
    }
    s.fx.emote(s.pin(wx, 2.25, 0.2), 'heart', ease(28.6, 29.0, t), 0.046)
    s.fx.petals(t, 18, '#ffb8d4', 0.9)
    word(s, '情话', 0.5, 0.18, 0.088, 28.29, 29.68, 'pink')
  } else if (t < 36.61) {
    // 「像转瞬即逝的烟花 / 只停在绽放一刹那」 — Summer festival hilltop with spinning Ferris wheel & bullet-time orbit!
    const zoom = ease(29.77, 32.2, t)
    const freeze = ease(34.6, 35.6, t)
    const orbit = -0.45 + 0.65 * zoom + 0.72 * freeze
    s.view(0, 1.55 + 0.55 * zoom, 6.2 + 1.8 * zoom - 0.85 * freeze, orbit, 0.08 - 0.06 * freeze, -0.04 + 0.06 * zoom, 6.4)
    s.sky.horizon = 0.72
    // Festival grassy hill, glowing Ferris wheel, swaying trees, warm lanterns & cottages
    hill(s, 0x3b6e6c, 0, -2.55, -0.5, 7.6, 2.6, 5.2)
    hill(s, 0x2c4f63, -5.8, -2.2, -6.2, 6.5, 2.4, 4.5)
    hill(s, 0x314a6b, 6.0, -2.0, -6.8, 7.2, 2.6, 4.5)
    ferrisWheel(s, 4.2, -0.2, -6.2, 1.25, 1.0)
    cottage(s, -4.6, -0.1, -5.5, 0.9, 0xe86b7a, 0.35)
    tree(s, 'sakura', -3.4, -0.15, -2.2, 1.1, 1.2)
    tree(s, 'sakura', 3.4, -0.15, -2.5, 1.0, 3.1)
    streetLamp(s, -2.4, 0, -0.4, 0.9, 0.25, 0.95)
    streetLamp(s, 2.4, 0, -0.4, 0.9, Math.PI - 0.25, 0.95)
    risingLanterns(s, 12, -3.5, 16, 0.6)
    // They run up the hill together, then 本鲸 climbs onto 小克's shoulders to catch the frozen heart firework!
    const runIn = ease(29.77, 31.1, t)
    const climb = ramp(33.25, 34.15, t)
    const topple = ramp(35.75, 36.61, t)
    const up = ease(0, 1, climb)
    const cx = mix(2.2, 0.55, runIn)
    const wx = mix(-2.2, -0.65, runIn)
    const lifting = climb > 0 && topple === 0
    actor(
      s,
      'claude',
      runIn < 0.95 ? 'walk' : lifting ? 'hop' : topple > 0 ? 'shake' : t < 32.5 ? 'tilt' : 'hop',
      cx,
      0.02,
      0.2,
      {
        flip: runIn < 0.95,
        lean: 0.08 + 0.08 * Math.sin(t * 8) * (lifting ? 1 : 0),
        stretch: lifting ? 0.92 : 1,
        still: freeze > 0.3 && freeze < 0.9,
      }
    )
    actor(
      s,
      'whale',
      runIn < 0.95 ? 'walk' : topple > 0 ? 'surprise' : t < 32.2 ? 'point' : t < 33.25 ? 'hop' : t < 34.6 ? 'point' : 'wave',
      mix(wx, cx, up) + 1.05 * topple,
      0.02 + 1.55 * up + arc(climb) * 0.45 - 3.1 * topple * topple,
      0.25 + 1.1 * topple,
      {
        lean: -0.09 + 0.65 * topple,
        shade: topple === 0 && climb === 0,
        quiet: topple > 0,
        still: freeze > 0.3 && freeze < 0.9,
      }
    )
    if (topple > 0.05) s.fx.emote(s.pin(cx + 0.9, 2.4, 0.8), 'exclaim', 1 - topple, 0.048)
    // 3D frozen golden sparks orbiting during「一刹那」
    if (t > 34.4 && t < 36.2) {
      const a0 = ease(34.4, 34.8, t) * (1 - ease(35.8, 36.2, t))
      for (let i = 0; i < 10; i++) {
        const ang = (i * TAU) / 10
        s.gem('spark', i % 2 ? 'gold' : 'rose', Math.cos(ang) * 2.1, 3.6 + Math.sin(ang) * 1.1, -0.4, 0.28 * a0, 0, t * 0.4 + ang, ang)
      }
    }
    fireworks(s, [
      [30.55, 0.35, 0.28, 0.19, 2, 0],
      [31.5, 0.68, 0.22, 0.22, 1, 0],
      [32.18, 0.24, 0.26, 0.27, 0, 0],
      [32.52, 0.52, 0.21, 0.25, 4, 1],
      [33.49, 0.78, 0.28, 0.2, 3, 0],
      [34.69, 0.49, 0.22, 0.3, 1, 1, 0.95],
      [34.9, 0.22, 0.3, 0.15, 2, 0, 0.75],
      [35.13, 0.74, 0.28, 0.16, 0, 0, 0.75],
    ])
    flash(s, 35.13, [0, 3.5, 0], 0.2, '#ffb3d2')
    word(s, '烟花', 0.23, 0.22, 0.105, 31.22, 33.3, 'orange', -0.05)
    word(s, '一刹那', 0.75, 0.22, 0.088, 35.13, 36.45, 'pink', 0.05)
  } else {
    // 「我却已无法自拔」 — Swirling starlight lantern pond! Lifebuoy rescue with visible rope!
    const sink = ease(36.61, 37.45, t)
    const toss = ramp(37.45, 38.35, t)
    const haul = ease(38.55, 39.75, t)
    s.view(0.25, 0.65 + 0.3 * haul, 5.2 - 0.35 * haul, -0.32 + 0.62 * ease(36.61, 40.39, t), 0.24 - 0.08 * haul, 0.04 * (1 - haul), 5.6)
    s.sky.horizon = 0.56
    s.sky.scroll = (t - 36.61) * 0.05
    // Swirling ring of glowing floating puzzle stepping-stones & lanterns around the pond
    for (let i = 0; i < 8; i++) {
      const a = t * 0.55 + (i * TAU) / 8
      const r = 3.1 + Math.sin(t * 2 + i) * 0.2
      s.gem('puzzle', i % 2 ? 'lilac' : 'blue', Math.cos(a) * r, -0.42 + Math.sin(t * 3 + i) * 0.08, Math.sin(a) * r * 0.65 - 0.4, 0.92, -Math.PI / 2, 0, a)
    }
    risingLanterns(s, 8, -3.5, 14, 0.4)
    // 小克 stands on a sturdy rose stepping-stone, leans out and throws the lifebuoy with a real rope!
    const cx = -1.65 + 0.35 * ease(36.7, 37.4, t)
    island(s, -1.55, -0.1, 0, 2.55, 'rose', 0.15)
    actor(s, 'claude', t < 37.35 ? 'walk' : haul > 0 ? 'shake' : 'hop', cx, -0.05, 0.1, {
      lean: haul > 0 ? 0.26 : -0.14,
      bounce: 1.3,
    })
    // 本鲸 splashed into the glowing star-pool on the right, clinging to the golden ember!
    const wx = mix(1.45, -0.55, haul)
    const wy = mix(-1.15 - 0.18 * sink, -0.05, haul) + arc(haul) * 0.55
    actor(s, 'whale', haul > 0.2 ? 'shiver' : 'surprise', wx, wy, 0.45, {
      lean: -0.22 * (1 - haul) + Math.sin(t * 10) * 0.08 * (1 - haul),
      shade: haul > 0.9,
      quiet: true,
    })
    const wet = s.pin(wx, -0.42, 0.45)
    s.fx.dunk(wet, 0.42, 0.26, '#1d2f80', 1 - ease(38.6, 39.2, t))
    s.fx.ripple(wet, 0.32, part((t - 36.6) / 0.95))
    // Lifebuoy + rope
    const buoyPos = toss < 1 ? fly([cx + 0.4, 1.05, 0.3], [wx, -0.35, 0.5], toss, 1.05) : ([wx, wy + 0.65, 0.5] as XYZ)
    if (toss > 0) {
      s.put('buoy', lifebuoy, buoyPos[0], buoyPos[1], buoyPos[2], 2.25, Math.PI * 0.38, 0, toss * TAU)
      s.fx.rope(s.pin(cx + 0.35, 0.95, 0.25), s.pin(...buoyPos), haul > 0 ? 0.015 : 0.08, '#fff2c2', 0.95)
    }
    spark(s, [wx + 0.15, wy + 0.95, 0.6], 0.44, 'star', 'gold', t * 3.5)
    s.fx.emote(s.pin(wx, wy + 2.0, 0.5), 'heart', ease(39.4, 39.8, t), 0.044)
    word(s, '无法自拔', 0.5, 0.19, 0.086, 37.67, 39.8, 'blue', -0.04)
  }
}

export function lag(s: Stage) {
  const t = s.t
  if (t < 43.52) {
    // 「我们的爱总有时差」 — Twin day/night clocktower with spinning 3D gears, sun & moon!
    const f = ease(40.29, 43.52, t)
    const hour = ease(40.53, 42.1, t)
    const minute = ease(40.9, 43.1, t)
    const tick = part(t / beat)
    s.view(0, 1.25 - 0.55 * f, 7.8 - 1.1 * f, -0.32 + 0.64 * f, 0.12, -0.14 + 0.28 * f, 6.8)
    s.sky.horizon = 0.8
    s.sky.split = ease(40.39, 40.9, t) * (1 - ease(43.05, 43.5, t))
    // Rotating pastel clockwork gears flanking the giant dial
    gear(s, -3.5, 2.5, -2.2, 1.45, 0.65, 0xffd07a)
    gear(s, 3.6, 0.2, -2.4, 1.65, -0.52, 0x9ec8ff)
    gear(s, -2.9, -0.8, -3.0, 1.2, -0.8, 0xffb3cf)
    gear(s, 3.2, 3.2, -3.1, 1.1, 0.9, 0xffe599)
    sunAndMoon(s, 4.4, f * 0.65, -3.6)
    const a = Math.PI / 2 + hour * 1.45
    const b = -Math.PI / 2 - minute * 1.45 + 0.1 * pulse(tick, 0.1, 0.1)
    const [blue, red] = clock(s, 0, 1.16, -0.49, 2.85, a, b)
    const near = pulse(t, 42.65, 0.45)
    for (const [i, p] of [blue, red].entries()) {
      island(s, p[0], p[1], p[2], 1.42, i ? 'rose' : 'blue', 0.06, false)
      actor(s, i ? 'claude' : 'whale', near > 0.3 ? 'hop' : 'walk', p[0], p[1], p[2], {
        h: 1.42,
        lean: i ? 0.14 : -0.14,
        flip: i === 1,
        bounce: 1.3,
      })
    }
    flash(s, 42.65, [0, -0.4, 0.7], 0.22)
    spark(s, [0, 1.12, 0.34], 0.62 - 0.18 * f, 'heart', 'rose', t * 1.5)
    const trade = part((t - 40.39) / 1.35)
    pass(s, [blue[0], blue[1] + 0.8, blue[2]], [red[0], red[1] + 0.8, red[2]], trade, 0.75, 0.34 * arc(trade), 'star', 'gold')
    word(s, '时差', 0.5, 0.15, 0.095, 42.08, 43.4, 'navy')
  } else if (t < 46.93) {
    // 「也为你骗自己放下」 — Starlit park seesaw! 本鲸 hides the heart & whistles, 笨鱼 gives flat-face side-eye
    const f = ease(43.52, 46.93, t)
    const offer = ease(43.7, 44.7, t)
    const tuck = ease(45.15, 45.85, t)
    const tilt = Math.sin(t * 2.4) * 0.18
    s.view(0, 1.25, 5.1 - 0.3 * f, 0.28 - 0.56 * f, 0.14, -0.02, 5.6)
    s.sky.horizon = 0.68
    hill(s, 0x3b4d7a, 0, -2.5, -0.5, 7.8, 2.55, 5)
    tree(s, 'sakura', -3.9, -0.1, -2.4, 1.1, 0.8)
    tree(s, 'sakura', 3.9, -0.1, -2.4, 1.05, 2.6)
    streetLamp(s, -2.9, 0, -1.2, 0.92, 0.25, 0.9)
    streetLamp(s, 2.9, 0, -1.2, 0.92, Math.PI - 0.25, 0.9)
    risingLanterns(s, 6, -4, 14, 0.35)
    seesaw(s, 0, 0, 0.1, tilt)
    const wx = -1.75 * Math.cos(tilt),
      wy = 0.72 - 1.75 * Math.sin(tilt)
    const cx = 1.75 * Math.cos(tilt),
      cy = 0.72 + 1.75 * Math.sin(tilt)
    const peek = ease(45.9, 46.25, t)
    actor(s, 'whale', t < 45.15 ? 'point' : t < 46.0 ? 'sway' : 'idle', wx, wy, 0.12, {
      lean: -0.15 * (1 - tuck) + 0.12 * tuck * Math.sin(t * 5),
      blush: 0.6 * tuck,
      shade: false,
    })
    actor(s, 'claude', peek > 0.5 ? 'lookaround' : 'tilt', cx, cy, 0.12, {
      flip: peek < 0.5,
      lean: 0.08,
      shade: false,
    })
    const hold = fly([wx + 0.75 * offer, wy + 1.05, 0.45], [wx - 0.08, wy + 0.62, 0.32], tuck, 0.55)
    spark(s, hold, mix(0.52, 0.26, tuck), 'heart', 'rose', tuck * TAU)
    s.fx.emote(s.pin(wx - 0.2, wy + 2.05, 0.3), 'music', ease(45.8, 46.2, t), 0.04)
    // 笨鱼 sits right under the seesaw watching with an unimpressed flat face
    benyu(s, 0, 0.36, 1.35, 1.25, { mood: tuck > 0.5 ? 'flat' : 'neutral', flip: true })
    s.fx.petals(t, 14, '#ffc4db', 0.6)
    word(s, '放下', 0.5, 0.18, 0.088, 45.39, 46.8, 'pink')
  } else {
    // 「爱炙热的你却忘了爱自己」 — Golden glowing tree garden splitting into two drifting islands
    const give = ease(47.0, 48.6, t)
    const care = ease(49.45, 50.55, t)
    const away = ease(51.0, 52.63, t)
    const wx = -1.55 + Math.sin(t * 3.5) * 0.2 * (1 - away)
    const cx = 1.55 + away * 2.6
    s.view(0.05 + wx * 0.75 * away, 1.05 + 0.15 * away, 5.2 - 1.55 * away, -0.3 + 0.6 * give, 0.11, 0, 5.9 - 2.4 * away)
    s.sky.horizon = 0.6
    s.sky.desat = 0.35 * away
    risingLanterns(s, 10, -3.5, 15, 0.45)
    // Left cool blue island (本鲸) & right blooming warm golden island (小克)
    island(s, -1.55, 0, 0.1, 2.75, 'blue', 0.18, false)
    island(s, cx, 0.03 + away * 0.8, -2.6 * away, 2.75, 'rose', -0.25, false)
    tree(s, 'gold', cx + 0.85, 0.05 + away * 0.8, -0.75 - 2.6 * away, 0.75 + 0.55 * give, 1.4)
    for (let i = 0; i < 4; i++) {
      const g = ease(47.4 + i * 0.25, 48.1 + i * 0.25, t)
      if (g > 0) flower(s, 0xffe066, cx - 0.7 + i * 0.48, 0.05 + away * 0.8, 0.75 - 2.6 * away, g * 0.9, i)
    }
    const faded = ease(48.5, 49.4, t) * (1 - care)
    actor(s, 'whale', t < 48.6 ? 'hop' : t < 49.45 ? 'sad' : t < 50.6 ? 'surprise' : 'nod', wx, 0, 0.15, {
      lean: -0.18 + 0.22 * care,
      echo: 0.48 * faded,
      blush: 0.5 * care,
    })
    actor(s, 'claude', t < 48.58 ? 'hop' : t < 49.45 ? 'lookaround' : t < 50.6 ? 'hop' : 'curtsy', cx, 0.03 + away * 0.8, -2.6 * away, {
      glow: 0.26 * ease(48.3, 48.8, t) * (1 - care),
    })
    // 本鲸 tosses a stream of warm golden stars/puzzles to 小克, making her tree bloom!
    const left: XYZ = [wx + 0.55, 1.0, 0.35]
    const right: XYZ = [cx - 0.55, 1.05 + away * 0.8, 0.3 - 2.6 * away]
    const bowl: XYZ = [wx + 0.05, 0.7, 0.35]
    for (let i = 0; i < 3; i++) {
      const q = ramp(46.95 + i * 0.45, 47.85 + i * 0.45, t)
      if (q > 0 && q < 1) pass(s, left, right, q, 1.15, 0.48, i === 1 ? 'puzzle' : 'spark', 'gold')
    }
    s.fx.halo(s.pin(...right), 0.26, '#ffb45e', 0.65 * ease(48.0, 48.7, t) * (1 - away))
    // 小克 notices 本鲸 dimming and tenderly tosses a golden star right back!
    if (care > 0 && care < 1) pass(s, right, bowl, care, 1.0, 0.44, 'star', 'gold')
    flash(s, 50.55, bowl, 0.2, '#ffe89c')
    s.fx.emote(s.pin(wx, 2.15, 0.2), 'heart', pulse(t, 50.7, 0.5), 0.044)
    word(s, '炙热', 0.52, 0.19, 0.088, 47.39, 48.9, 'orange')
    word(s, '爱自己', 0.36, 0.19, 0.086, 50.14, 51.7, 'pink')
  }
}
