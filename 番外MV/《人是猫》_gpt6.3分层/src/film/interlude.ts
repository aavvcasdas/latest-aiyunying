import { at, beat, clamp, dot, ease, heart, line, marks, mix, navy, oval, pop, smooth, star, type Pen } from './ink'
import { cloudBurst, shadow } from './paper'
import { meadow } from './meadow'
import { fish } from './fish'
import { girl } from './whale'
import { yarn } from './props'
import type { Stage } from './stage'

function falling(s: Stage, t: number, u: number) {
  const p = (u - 1.33) / beat
  const roll = clamp((u - 0.3) / 2)
  const x = 1014 - roll * 208
  const y = -168 + 799 * Math.min(1, u / 0.9) ** 2 - 253 * Math.sin(clamp((u - 0.9) / 0.84) * Math.PI) - 73 * Math.sin(clamp((u - 1.74) / 0.47) * Math.PI)
  const enter = ease((u - 1.14) / 1.81)
  const a = Math.cos(p * Math.PI)
  const gx = 375 - (1 - enter) * 617, gy = 395 - 40 * Math.abs(a) * enter
  const fx = 1165 + 687 * (1 - enter)
  s.lookAt(800, 450, 1.18 - 0.18 * enter)
  s.page('paper', c => {
    meadow(c, u, t, true)
    shadow(c, x, 742, 71 + 58 * y / 630)
    if (u > 0.85) line(c, `M${x} ${y + 63} Q929 760 1059 705 Q1164 653 1234 710`, '#dd4b70', 10)
    yarn(c, x, y, 1, -roll * 8.2 + Math.cos(u * 6) * 0.14)
    shadow(c, gx, 735, 148)
    shadow(c, fx, 721, 184)
    if (u > 2.95) {
      const size = pop((u - 2.95) * 3)
      marks(c, gx + 139, 187, 2.43, size, navy)
      marks(c, fx - 127, 290, 0.52, size, navy)
      for (let i = 0; i < 3; i++) star(c, x - 130 + i * 133, y - 126 + (i % 2) * -60, size * (17 + i * 7), '#fff8a8', 0.31, '#f49f28')
    }
  })
  girl(s, t, gx, gy, 0.487, {
    action: u < 2.64 ? 'walk' : 'paw', mood: u < 2.95 ? 'bright' : 'star', mouth: u > 2.95 ? 0.8 : 0,
    angle: 0.07 * a + 0.068, flip: -1, look: -3,
  })
  fish(s, t, fx, 472 + 35 * Math.cos(t * 5.3), 1.67, {
    mood: u > 2.95 ? 'shock' : 'neutral', angle: -0.17, accessory: 'cat',
  })
}

function stalking(s: Stage, t: number, u: number) {
  const a = Math.sin(u * Math.PI / beat)
  const reverse = u >= 1.62
  const x = (reverse ? 420 : 1163) + 135 * a
  const y = 448 + 110 * Math.sin(u / beat * Math.PI * 2 + 1)
  s.lookAt(800, 450, 1.03 + 0.08 * (u % 1.62))
  s.page('paper', c => {
    meadow(c, u, t, false)
    line(c, `M805 -85 Q920 215 ${x} ${y}`, '#b73863', 16)
    line(c, `M805 -85 Q920 215 ${x} ${y}`, '#ff91af', 7)
    yarn(c, x, y, 1.48, a * 0.62)
    star(c, x + 135, y - 152, 26, '#ffe78d', 0.23, navy)
    star(c, x - 179, y + 81, 38)
  })
  if (!reverse) {
    girl(s, t, 432 + a * 47, 545 + a * 38, 1.21, {
      action: 'paw', phase: u / beat, angle: 0.22 * a, flip: -1, look: -4, mood: 'star', mouth: 0.49 + a * 0.33,
    })
  } else {
    fish(s, t, 1144 + a * 55, 522 - a * 32, 3.81, { mood: 'grit', accessory: 'cat', angle: a * 0.16, mouth: a * a })
    s.page('ink', c => {
      star(c, 917 + a * 54, 467 - 69 * a, 29, '#fff675')
      marks(c, 1366, 252, 2.57, 1.68, navy)
    })
  }
}

function rally(s: Stage, t: number, u: number) {
  const step = u / (beat * 2)
  const fromLeft = Math.floor(step) % 2 === 0
  const progress = step % 1
  const x = mix(fromLeft ? 547 : 1029, fromLeft ? 1029 : 547, progress)
  const y = 492 - Math.sin(progress * Math.PI) * 229
  const hit = (1 - progress) ** 4
  const a = Math.sin(t * 7)
  s.page('paper', c => {
    meadow(c, u, t, true)
    shadow(c, 375, 758, 164)
    shadow(c, 1221, 735, 188)
    shadow(c, x, 681, 86 + 26 * Math.cos(progress * Math.PI * 2))
    const tracks = [0.18, 0.1, 0.06]
    for (const d of tracks) {
      c.globalAlpha = 0.26
      dot(c, x - (fromLeft ? 1 : -1) * d * 455, 492 - Math.sin((progress - d) * Math.PI) * 229, 77 - d * 108, '#ff7a9a')
    }
    c.globalAlpha = 1
    if (hit > 0.03) marks(c, fromLeft ? 590 : 972, 429, fromLeft ? 0.62 : 2.23, hit * 2.7, '#fffac5')
  })
  girl(s, t, 384 - (fromLeft ? hit * 52 : 0), 407 + a * 26, 0.497, {
    mood: fromLeft ? 'wink' : 'bright', action: fromLeft ? 'hop' : 'paw',
    flip: -1, angle: (fromLeft ? -0.15 : 0.17) + a * 0.08, mouth: 0.5 + 0.37 * a,
  })
  fish(s, t, 1245 + (fromLeft ? 0 : hit * 42), 536 - 51 * Math.sin(t * 5), 1.88, {
    flip: fromLeft ? 1 : -1, mood: fromLeft ? 'neutral' : 'smile', accessory: 'cat', angle: 0.13 * a,
  })
  s.page('ink', c => yarn(c, x, y, 0.78, 3.6 * step))
}

function tangled(c: Pen, t: number) {
  const p = ease((t - 1.65) * 4.4)
  const angle = Math.sin(t * 6) * 0.016
  at(c, 786, 567, angle, p, () => {
    c.scale(0.875, 1)
    for (let i = 0; i < 5; i++) {
      const a = [-0.109, -0.058, 0.121, 0.08, 0.018][i]
      at(c, 0, 0, a, 1, () => {
        const y = i * 14
        const d = `M-269 ${y - 96} Q-338 ${y - 44} -112 ${y - 21} Q17 ${y - 4} 153 ${y - 16} Q282 ${y - 22} 267 ${y - 97}`
        line(c, d, '#b73d62', 21)
        line(c, d, i === 4 ? '#ff8299' : '#ff9eb0', 14)
      })
    }
    line(c, 'M20 14 C-198 -108 -90 76 8 28 C120 -63 150 85 20 28 M15 17 Q6 74 -69 107 M10 22 Q78 56 93 118', '#ae3a5e', 24)
    line(c, 'M20 14 C-198 -108 -90 76 8 28 C120 -63 150 85 20 28 M15 17 Q6 74 -69 107 M10 22 Q78 56 93 118', '#ff90a8', 15)
    oval(c, 14, 21, 22, 19, '#eb577e', 0, '#b73d62', 4)
  })
}

function hug(s: Stage, t: number, u: number) {
  const rush = smooth((u - 0.77) / 0.87)
  const surprise = u < 1.67
  const laugh = u > 3.28
  const a = Math.sin(t / beat * Math.PI)
  const bounce = laugh ? 22 * Math.abs(a) : 0
  const x = 340 + 316 * rush, fx = 1211 - 293 * rush
  s.lookAt(800, 450, 1 + rush * 0.11 + 0.039 * ease(u / 4.16))
  s.page('paper', c => {
    meadow(c, u, t, true)
    shadow(c, x + rush * 148, 736, 173 + 157 * rush)
    if (surprise) {
      shadow(c, fx, 736, 158)
      const y = 636 - 481 * Math.sin(clamp(u / 1.58) * Math.PI)
      yarn(c, 800, y, 0.84, t * 8)
    }
  })
  const y = 391 - Math.sin(rush * Math.PI) * 146 - bounce
  girl(s, t, x, y, surprise ? 0.485 : 0.537, {
    action: surprise ? 'hop' : 'hold', mood: laugh ? 'joy' : surprise ? 'star' : u > 2.34 ? 'worry' : 'dizzy',
    angle: surprise ? 0.13 + rush * 0.32 : 0.109 + (laugh ? a * 0.038 : 0), flip: -1,
    mouth: laugh ? 0.72 + 0.27 * a : surprise ? 0.82 : 0.17,
  })
  fish(s, t, fx, 516 - 164 * Math.sin(rush * Math.PI) - bounce, 1.48, {
    mood: laugh ? 'smile' : surprise ? 'grit' : 'shock', accessory: 'cat', angle: -0.15 + 0.02 * a,
  })
  s.page('ink', c => {
    if (!surprise) tangled(c, u)
    cloudBurst(c, 800, 459, u - 1.55, 545)
    if (u > 1.55 && u < 1.82) dot(c, 800, 457, 485 * Math.sin((u - 1.55) * Math.PI / 0.27), '#fffdf2')
    if (u > 2 && u < 3.28) {
      for (let i = 0; i < 3; i++) dot(c, 837 + i * 41, 231, 12 * pop((u - 2.07 - i * 0.29) * 6), navy)
    }
    if (laugh) {
      heart(c, 880, 231 - 54 * (u - 3.28), 55 * pop((u - 3.28) * 3.6), '#fb6384', 0.17, '#fff')
      heart(c, 1112, 329 - 101 * (u - 3.28), 29 * pop((u - 3.49) * 5), '#ff8c9e', 0.31, '#fff')
    }
  })
}

export function interlude(s: Stage, t: number) {
  if (t < 94.93) falling(s, t, t - 90.15)
  else if (t < 98.17) stalking(s, t, t - 94.93)
  else if (t < 101.41) rally(s, t, t - 98.17)
  else hug(s, t, t - 101.41)
  s.cel('bars', 1600, 900, { x: 800, y: 450, scale: 1 / s.camera.zoom, pivotX: 800, pivotY: 450 }, c => {
    const depth = 73 * smooth((t - 90.15) * 1.78) * smooth((105.61 - t) * 2.12)
    c.fillStyle = '#0c1529'
    c.fillRect(0, 0, 1600, depth); c.fillRect(0, 900 - depth, 1600, depth)
  })
}