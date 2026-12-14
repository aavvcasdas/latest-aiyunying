import { concerto, memories } from './dream'
import { chorus, lag, meet, rain } from './duet'
import { current, seaFloor, secondFire, submerge, undertow } from './tide'
import { goodbye, reprise } from './farewell'
import { lastChorus, outro, rise } from './dawn'
import { hash, pulse } from './math'
import { currentLine, lyrics } from './score'
import type { World } from './sky'
import type { Stage } from './stage'

/**
 * Every shot owns its background: the ground it stands on, the sky it sees and
 * the light that reaches it. The table below is the single place that maps
 * the song to its scenery.
 */
type Backdrop = { at: number; world: World; far: number; near: number; wave?: number }
const BACKDROPS: Backdrop[] = [
  { at: 0, world: 'sea', far: 0x3dd5fc, near: 0x0a4db8 },
  { at: 1.74, world: 'meadow', far: 0x9ad8b8, near: 0x5da97c },
  { at: 3.48, world: 'sea', far: 0x4fd9ff, near: 0x1b6cc9 },
  { at: 6.79, world: 'meadow', far: 0x86d48e, near: 0x4fa669 },
  { at: 10.19, world: 'sea', far: 0x3dd5fc, near: 0x0a4db8 },
  { at: 11.35, world: 'sea', far: 0x46dcff, near: 0x0c54c4, wave: 1.4 },
  { at: 14.1, world: 'meadow', far: 0x93dd9b, near: 0x55ab70 },
  { at: 17.55, world: 'stone', far: 0x7b88a6, near: 0x3d4763 },
  { at: 20.88, world: 'meadow', far: 0x8ad994, near: 0x4ea367 },
  { at: 23.87, world: 'stone', far: 0xf0dcb8, near: 0xd0b489 },
  { at: 26.67, world: 'city', far: 0x9fb6e8, near: 0x5f6ea0 },
  { at: 29.77, world: 'meadow', far: 0x6473a3, near: 0x2d3457 },
  { at: 36.61, world: 'sea', far: 0x7f92e2, near: 0x28336f },
  { at: 40.39, world: 'sea', far: 0xa9c0ea, near: 0x53608f },
  { at: 43.52, world: 'meadow', far: 0x7a88b4, near: 0x3a4166 },
  { at: 46.93, world: 'sea', far: 0xf3b98e, near: 0x6d4d86 },
  { at: 52.63, world: 'meadow', far: 0xd6e3f8, near: 0x93a9d2 },
  { at: 58.33, world: 'meadow', far: 0xeaf1ff, near: 0xbecfe8 },
  { at: 68.58, world: 'sea', far: 0xffc6a0, near: 0x8a5f88 },
  { at: 84, world: 'stone', far: 0x74809c, near: 0x3f4a66 },
  { at: 96.568, world: 'sea', far: 0x7590dd, near: 0x2a366f },
  { at: 106.508, world: 'stone', far: 0x0d3a5c, near: 0x061a35 },
  { at: 110.288, world: 'stone', far: 0x0d3a5c, near: 0x061a35 },
  { at: 125.93, world: 'stone', far: 0x0d3a5c, near: 0x061a35 },
  { at: 139.54, world: 'sea', far: 0x9fe0fb, near: 0x2f7ec4 },
  { at: 146.36, world: 'sea', far: 0xffc9a4, near: 0x8b6390 },
  { at: 152.81, world: 'sea', far: 0xffe3c0, near: 0x6f86c4 },
]

function backdrop(t: number) {
  let hit = BACKDROPS[0]
  for (const entry of BACKDROPS) if (t >= entry.at) hit = entry
  return hit
}

export function direct(s: Stage) {
  const t = s.t
  const back = backdrop(t)
  s.sky.setWorld(back.world, back.far, back.near)
  s.sky.wave = back.wave ?? 1

  if (t < 14.1) meet(s)
  else if (t < 26.67) rain(s)
  else if (t < 40.39) chorus(s)
  else if (t < 52.63) lag(s)
  else if (t < 58.33) memories(s)
  else if (t < 68.58) concerto(s)
  else if (t < 84) goodbye(s)
  else if (t < 96.568) reprise(s)
  else if (t < 106.508) secondFire(s)
  else if (t < 110.288) submerge(s)
  else if (t < 125.93) undertow(s)
  else if (t < 139.54) seaFloor(s)
  else if (t < 152.81) rise(s)
  else if (t < 178.77) lastChorus(s)
  else return outro(s)

  if (s.sky.depth > 0) current(s)
  if (!s.fx.veil) {
    s.fx.dust(t, s.sky.horizon, 0.63 - 0.37 * s.sky.storm, s.sky.depth > 0.25)
    s.fx.rain(t, s.sky.storm)
    // The scenery keeps time with the vocal: one star over the horizon per syllable.
    const line = lyrics[currentLine(t)]
    if (line) {
      for (let i = 0; i < line.times.length; i++) {
        const x = 0.06 + 0.88 * hash(line.start * 7.3 + i * 3.1)
        const y = s.sky.horizon - 0.04 - 0.3 * hash(line.start * 3.7 + i * 5.9)
        s.fx.syllable(x, y, t - line.times[i])
      }
    }
  }
  for (const when of [
    0.9, 1.74, 3.48, 6.79, 10.19, 11.35, 14.1, 23.86, 40.39, 52.63, 58.33, 68.58, 78.82, 84, 93.28, 96.568, 106.508,
    146.36, 152.81, 159.53, 166.53, 169.66, 173.07, 178.77,
  ]) {
    const glow = pulse(t, when, 0.14)
    if (glow > 0) s.fx.wash('#fff7e0', (when < 4 ? 0.36 : 0.44) * glow)
  }
}
