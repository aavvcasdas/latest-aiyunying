import { arrival } from './arrival'
import { firstRefrain } from './firstRefrain'
import { summer } from './dream'
import { passing } from './undertow'
import { finale } from './finale'
import { type Pen } from './paint'
import type { Stage } from './stage'

export function shoot(s: Stage, ink: Pen) {
  const t = s.t
  if (t < 26.67) arrival(s, ink)
  else if (t < 54.94) firstRefrain(s, ink)
  else if (t < 84) summer(s, ink)
  else if (t < 125.93) passing(s, ink)
  else finale(s, ink)
}