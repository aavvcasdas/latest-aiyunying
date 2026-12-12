import { clamp, cos, PI, sin, TAU } from './clay'
import type { FishMood } from './benyu'
import { type Frame, INK, PAPER, LATIN, push, rect, type } from './art'
import { beats } from './score'
import { place, type Stage } from './stage'
import type { Acting } from './whale'
import type { Prop } from './props'
import { vocalLevel } from './voice'

type Performance = Partial<Acting> & { tilt?: number; turn?: number; depth?: number; flip?: boolean }

// All placements are absolute functions of the audio clock. A cut can be
// entered from any direction, including a backwards seek in the middle of a gag.
export class Shot {
  readonly b: number
  readonly sway: number
  readonly step: number
  readonly punch: number
  readonly vocal: number
  readonly tall: boolean
  readonly cap: number
  shadow = .65

  constructor(readonly f: Frame, readonly stage: Stage, readonly t: number) {
    stage.props.hideAll()
    stage.girl.root.visible = stage.fish.root.visible = false
    this.b = beats(t)
    this.sway = sin(PI * this.b)
    this.step = sin(TAU * this.b)
    this.punch = (1 - cos(this.b * TAU)) * .5
    this.vocal = clamp(.10 + .81 * vocalLevel(t) + .22 * sin(this.b * TAU * 2))
    this.tall = f.portrait
    this.cap = this.tall ? f.t + f.h * .21 : 145
  }

  whale(x: number, y: number, k: number, options: Performance = {}) {
    const { girl } = this.stage
    const { tilt = 0, turn = 0, depth = 0, flip } = options
    place(girl.root, x, y, k, tilt, turn, 0, depth)
    if (flip) girl.root.scale.x *= -1
    girl.pose({ time: this.t, beat: this.b, lips: 'sing', voice: this.vocal, ...options })
    return girl.root
  }

  fish(x: number, y: number, k: number, mood: FishMood = 'neutral', tilt = 0, flip = false, rice = false, noble = false, open = 0, z = 292) {
    const fish = this.stage.fish
    place(fish.root, x, y, k, tilt, 4, 0, z)
    if (flip) fish.root.scale.x *= -1
    fish.pose(this.t, mood, rice, noble, open)
    return fish.root
  }

  prop(name: Prop, x: number, y: number, k: number, angle = 0, turn = 0, pitch = 0, z = 520) {
    const obj = this.stage.props.get(name)
    place(obj, x, y, k, angle, turn, pitch, z)
    return obj
  }

  tape(text: string, x: number, y: number, size: number, tilt: number, color = INK, letters = PAPER) {
    const c = this.f.c
    push(c, x, y, tilt)
    c.letterSpacing = `${size * .07}px`
    c.font = `${size}px ${LATIN}`
    const w = c.measureText(text).width + size * 1.04
    rect(c, -w / 2, -size * .74, w, size * 1.48, 4, color)
    type(c, text, 0, size * .065, size, letters, LATIN)
    c.restore()
  }
}