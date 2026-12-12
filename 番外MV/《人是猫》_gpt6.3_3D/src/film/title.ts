import { clamp, cos, sin } from './clay'
import { draw, oval, pen } from './face'
import {
  CORAL, type Ctx, type Frame, INK, LATIN, PAPER, YELLOW, dots,
  emphasis, fill, heart, note, pawprint, push, sparkle, type,
} from './art'

// Lettered by hand so the ears, crop, extrusion and irregular counters move
// with the beat, without any dependency on the platform's Chinese font.
const ren = 'M81 10 Q81 6 86 6 L133 7 Q137 7 136 13 L133 45 C134 91 163 136 208 154 Q215 157 212 162 L186 204 Q182 211 175 207 Q128 183 107 136 Q84 185 35 208 Q30 210 26 205 L-1 164 Q-4 159 2 156 C70 130 80 87 81 10Z'
const shi = 'M29 6 Q29 2 34 2 H180 Q185 2 185 8 V89 H29Z M66 22 H148 V38 H66Z M66 54 H148 V70 H66Z M9 104 H205 V128 H128 V143 H187 V164 H128 V180 Q173 183 211 178 L203 209 Q102 215 66 183 Q56 201 34 213 L5 187 Q28 171 35 139 L69 143 L67 152 Q74 164 93 171 L93 128 H9Z'
const mao = 'M0 30 L20 10 Q31 18 39 29 L58 4 L83 22 Q76 36 59 54 Q78 84 78 125 Q81 207 46 211 L16 211 L10 177 L35 177 Q50 177 47 124 Q31 146 12 158 L-1 124 Q24 108 40 83 L35 74 L11 93 L-3 64 L20 49 Z M92 24 H107 V1 H134 V24 H170 V1 H197 V24 H213 V50 H197 V70 H170 V50 H134 V70 H107 V50 H92 Z M94 84 H210 V209 H94 Z M118 109 H141 V136 H118 Z M162 109 H186 V136 H162 Z M118 157 H141 V185 H118 Z M162 157 H186 V185 H162 Z'
const ears = 'M10 8 Q-4 -49 6 -49 Q18 -54 58 -7 L58 10Z M153 -4 Q199 -57 210 -50 Q217 -49 205 22 L176 24Z'

function paintLogo(c: Ctx, x: number, y: number, scale: number, tilt: number, pulse: number) {
  push(c, x, y, tilt, scale)
  const shapes = [
    { d: ren, x: -342, y: -111, a: -3 },
    { d: shi, x: -106, y: -107, a: 2 },
    { d: mao, x: 130, y: -106, a: 4 },
  ]
  const layers = [
    { dx: -5, dy: 28, width: 23, color: '#eb7728' },
    { dx: -4, dy: 17, width: 25, color: INK },
    { dx: -3, dy: 8, width: 25, color: INK },
    { dx: 0, dy: 0, width: 23, color: INK },
    { dx: -2, dy: 6, width: 4, color: '#6682c8' },
    { dx: -1, dy: 3, width: 4, color: '#bdccf5' },
    { dx: 0, dy: 0, width: 4, color: PAPER },
  ]
  for (const { dx, dy, width, color } of layers) {
    shapes.forEach(({ d, x, y, a }, i) => {
      push(c, x + dx, y + dy + (i === 1 ? -4 : 4) * pulse, a)
      const path = new Path2D(d)
      c.fillStyle = c.strokeStyle = color
      c.lineWidth = width
      if (i === 2) {
        const cat = new Path2D(ears)
        c.stroke(cat)
        c.fill(cat)
      }
      c.stroke(path)
      c.fill(path, 'evenodd')
      if (i === 2 && dy === 0 && color === PAPER) {
        draw(c, 'M11 -32 Q17 -34 43 -7 L13 5Z M177 -8 Q198 -31 203 -33 L197 4Z', '#ff9397')
      }
      c.restore()
    })
  }
  c.restore()
}

export function title(c: Ctx, x: number, y: number, k: number, t: number, pulse = 0) {
  const tilt = -7 + sin(t * 1.5) * .6
  paintLogo(c, x, y, k, tilt, pulse)
  push(c, x, y, tilt, k)
  push(c, 6, 185, 1)
  draw(c, 'M-248 -26 Q-8 -36 248 -27 L242 31 Q-23 22 -239 32Z', INK, INK, 10)
  c.letterSpacing = '6px'
  type(c, 'HITO WA NEKO', 5, 3, 43, PAPER, LATIN)
  c.letterSpacing = '0px'
  for (const d of [-1, 1]) {
    pawprint(c, d * 204, 0, 16, d * 17, YELLOW)
    push(c, d * 266, 4, d * -8, d)
    pen(c, 'M0 -11 L40 -19 M3 1 L54 3 M1 12 L32 23', PAPER, 6)
    c.restore()
  }
  c.restore()
  c.restore()
}

export function mango(f: Frame, t: number, cover: boolean) {
  const { c, w, h, l, t: top } = f
  const sun = c.createRadialGradient(767, 405, 35, 800, 410, Math.max(w, h) * .62)
  sun.addColorStop(0, '#ffca43')
  sun.addColorStop(.61, '#ffb626')
  sun.addColorStop(1, '#ff9520')
  fill(f, sun)
  dots(c, l + 6, top + 12, 437, '#db5f2348', 18)
  dots(c, l + w, top + h - 74, 392, '#e05e314f', 18)
  dots(c, l + 15, top + h - 111, 394, '#ffdd663b', 18)
  dots(c, l + w - 13, top, 347, '#ffec904b', 16)
  const paws = '#ffec9982'
  pawprint(c, l + 61, top + .48 * h, 50, 26, '#ffde713f')
  pawprint(c, w + l - 160, top - 6, 77, -21, '#ffde714f')
  pawprint(c, l + w - 32, top + h * .67, 67, -16, paws)
  pawprint(c, l + 101, top + h - 160, 83, -22, '#ffe7804a')
  if (!cover) {
    for (let i = 0; i < 13; ++i) {
      const cy = top + (i * 475 + t * 32) % h
      sparkle(c, l + i * (w / 13), cy, 13 + 5 * cos(i + t * 3), sin(i) * 18, '#fff2be77')
    }
  }
}

export function coverArt(f: Frame, t: number) {
  const { c, portrait, w, h, t: top } = f
  const bob = sin(t * 2)
  const scale = portrait ? Math.min(1.18, w / 843) : clamp(w / 1620, 1, 1.16)
  const logoX = portrait ? 800 : 428 - (w - 1600) * .158
  const logoY = portrait ? top + h * .194 : 302 - (h - 900) * .09
  const dx = portrait ? 824 : 1156 + (w - 1600) * .136 + Math.min(30, (h - 900) * .16)
  const high = portrait ? top + h * .605 : 413 - (h - 900) * .036
  const size = portrait ? Math.min(2.54, h / 705) : Math.min(2.37, 2.17 + (h - 900) * .00117)
  const bx = portrait ? dx - size * .5 - 199 : logoX + 11 * scale
  const by = portrait ? high + 156 * size : logoY + 353 * scale + (h - 900) * .19
  mango(f, t, true)
  push(c, logoX, logoY, 0, scale)
  emphasis(c, -272, -87, .95 + .05 * bob, -138)
  sparkle(c, -132, -152, 19 + bob * 3, 12)
  sparkle(c, -185, -125, 9 - bob, 12)
  sparkle(c, 48, -164, 17, -10, PAPER)
  if (!portrait) {
    note(c, 188, -223 - 8 * bob, 35, 5 + 6 * bob, INK, true)
    note(c, -298, 301 + 10 * bob, 37, -14 + 5 * bob, PAPER, false)
    sparkle(c, 386, -154, 25 + bob * 5, 15, PAPER)
    sparkle(c, -296, 362, 12, 7, PAPER)
  }
  c.restore()
  title(c, logoX, logoY + bob * 3, scale, t)
  push(c, dx, high, 0, size)
  emphasis(c, 137, -124, .5 - bob * .04, -39, PAPER)
  sparkle(c, 158, -26, 14 + 2 * sin(3 * t), -11, PAPER)
  sparkle(c, 141, -44, 7 - 1.4 * bob, -11, PAPER)
  if (!portrait) {
    pawprint(c, 4, -171, 19, 22, '#ffec9252')
    if (h < 1000) note(c, 184, 32 + 4 * bob, 16, 15 + 7 * bob, INK, false)
    note(c, -181, 80 + 4 * bob, 15, -15 + 4 * bob, INK, true)
  }
  c.restore()
  const fishSize = portrait ? size * .61 : 1.18 * scale
  push(c, bx, by, -10, fishSize)
  if (!portrait) heart(c, 127, -62 + bob * 9, 24 + 2 * bob, 21, CORAL, PAPER)
  if (!portrait) {
    pen(c, 'M-142 -26 Q-182 -27 -206 -12 M-135 -12 Q-165 -9 -179 2 M-127 0 Q-140 4 -151 9', PAPER, 5)
    oval(c, -217, -6, 3.4, 3.4, PAPER)
    sparkle(c, -136, 32, 12 + 2 * bob, 5, YELLOW)
  }
  c.restore()
  return { dx, high, size, bx, by, fishSize }
}