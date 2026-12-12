import { chorus } from './chorus'
import { mission } from './mission'
import { investigation } from './clues'
import { arcade } from './arcade'
import { comparison } from './comparison'
import { report } from './report'
import { interlude } from './interlude'
import { ending } from './ending'
import { dot, smooth } from './ink'
import type { Stage } from './stage'

export function movie(s: Stage, t: number) {
  s.begin()
  if (t < 13.02) {
    chorus(s, t, 0)
    if (t > 12.47) s.page('wipe', c => dot(c, 800, 960, smooth((t - 12.47) / 0.55) * 1250, '#683696'))
  } else if (t < 26.51) mission(s, t)
  else if (t < 39.03) investigation(s, t)
  else if (t < 52.03) chorus(s, t, 1)
  else if (t < 65.14) arcade(s, t)
  else if (t < 78.51) comparison(s, t)
  else if (t < 90.15) report(s, t)
  else if (t < 105.61) interlude(s, t)
  else if (t < 118.47) {
    chorus(s, t, 2)
    if (t > 118.09) s.page('wipe', c => dot(c, 800, 450, smooth((t - 118.09) / 0.38) * 929, '#222556'))
  } else ending(s, t)
  s.finish()
}