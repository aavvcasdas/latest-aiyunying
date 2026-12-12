import { actor } from './actors'
import { max, min, mist, sin, sparkle } from './paint'
import { greenery, lamp, motes, pier } from './pier'
import { coast } from './sea'
import type { Stage } from './stage'

export function cover(s: Stage) {
  const t = s.t, extent = max(0, s.height - 360)
  s.look(320, 180 - extent * .098)
  coast(s, 'sunset')
  pier(s, 'sunset')
  const gap = min(65, s.width * .184)
  const h = min(119, 114 + extent * .04)
  s.layer(0, g => {
    lamp(g, 320 - s.width * .399, 270, t)
    actor(g, t, 'w', 320 - gap, 280, h, { arm: .98, head: .05 + .04 * sin(t * 1.34), lean: .036, aura: '#ffe579', blush: .74 })
    actor(g, t, 'c', 320 + gap, 280, h * 1.03, { arm: .92, head: -.026 + .032 * sin(t * 1.18), lean: -.03, aura: '#ffd7a1', blush: .68 })
  }, 1, [-115, 64, 870, 241])
  const planeY = 213 + sin(t * 1.7) * 2.2
  s.layer(1, g => {
    mist(g, 318, planeY, 22, '#ff8a5099')
    sparkle(g, 298, planeY + 5, 1.5)
    sparkle(g, 341, planeY + 1, 2.1 + .8 * sin(2 * t))
  }, 1, [290, 177, 60, 56])
  s.plane(320 + 2 * sin(.76 * t), planeY, 35, -.38 + sin(1.5 * t) * .061, 'pearl', .17 + sin(1.3 * t) * .36)
  greenery(s, 'sunset')
  motes(s, 90)
}