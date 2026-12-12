import { at, beat, clamp, dot, lettering, line, navy, oval, pop, shape, star, TAU, white, type Color, type Pen } from './ink'
import { H, W } from './stage'

export function fill(c: Pen, color: Color) {
  c.fillStyle = color
  c.fillRect(-2, -2, W + 4, H + 4)
}

export function punch(c: Pen, words: string, x: number, y: number, size: number, age: number,
  o: { angle?: number; width?: number; ink?: string; depth?: string; delay?: number; spaced?: number } = {}) {
  const spacing = Math.min(size * (o.spaced ?? 1.075), (o.width ?? W) / words.length)
  at(c, x, y, o.angle || 0, 1, () => {
    for (let i = 0; i < words.length; i++) {
      const u = age - i * (o.delay ?? 0.044)
      const amount = pop(u / 0.205)
      const a = (i % 2 ? 1 : -1) * (0.02 + (1 - amount) * 0.3)
      const offset = (i - (words.length - 1) / 2) * spacing
      const height = Math.cos(i * 2.1 + u / beat * 2.4) * 0.022 * size
      at(c, offset, height - (1 - amount) * 0.64 * size, a, amount, () => {
        if (o.depth) lettering(c, words[i], -size * 0.045, size * 0.077, size, { color: o.depth, width: spacing })
        lettering(c, words[i], 0, 0, size, { color: o.ink ?? white, width: spacing })
      })
    }
  })
}

export function vertical(c: Pen, txt: string, x: number, y: number, size: number, age: number, shade?: string) {
  for (let i = 0; i < txt.length; i++) {
    const scale = pop((age - i * 0.072) * 5.8)
    const cy = y + (i - (txt.length - 1) / 2) * size * 1.18
    at(c, x, cy, 0, scale, () => {
      if (shade) lettering(c, txt[i], -3, 5, size, { color: shade })
      lettering(c, txt[i], 0, 0, size)
    })
  }
}

export function rays(c: Pen, x: number, y: number, t: number, color: string, n = 20) {
  at(c, x, y, t * 0.11, 1, () => {
    c.fillStyle = color
    for (let i = 0; i < n; i++) {
      c.beginPath(); c.moveTo(0, 0); c.lineTo(2000, 0); c.lineTo(2000, 5500 / n); c.fill()
      c.rotate(TAU / n)
    }
  })
}

export function glimmer(c: Pen, time: number, count = 28, ink = white) {
  for (let i = 0; i < count; i++) {
    const size = 1 + Math.sin(i * 23 + time * 3) * 0.51
    const x = ((i * 713 + 87) % 1570) + 15, y = 30 + (i * i * 83 + i * 179) % 840
    if (i % 3) dot(c, x, y, (2.5 + i % 3) * size, ink)
    else star(c, x, y, (12 + i % 5) * size, ink, 0.1 * Math.cos(time))
  }
}

export function puff(c: Pen, x: number, y: number, size: number, color = '#fffdf6') {
  at(c, x, y, 0, size, () => {
    shape(c, 'M-135 28 Q-163 19 -135 0 Q-127 -6 -107 -4 Q-104 -42 -68 -37 C-60 -100 44 -77 36 -23 Q74 -41 92 -8 C135 -11 156 32 109 32Z', color)
  })
}

export function cloudBurst(c: Pen, x: number, y: number, age: number, radius: number) {
  if (age < 0 || age >= 0.46) return
  const p = clamp(age / 0.46)
  for (let i = 0; i < 12; i++) {
    const angle = i * TAU / 12
    const d = radius * (0.24 + p) * (0.99 + Math.sin(i * 15) * 0.12)
    dot(c, x + Math.cos(angle) * d, y + Math.sin(angle) * d, (1 - p) * radius * 0.37, white)
  }
}

export function globe(c: Pen, x: number, y: number, r: number, t: number) {
  at(c, x, y, 0.23, r / 250, () => {
    dot(c, 0, 0, 274, '#83eee837')
    oval(c, 0, 0, 255, 255, '#459cff', 0, '#b6fbfc', 9)
    c.save()
    c.clip()
    for (let i = 0; i < 2; i++) {
      at(c, -((t * 56 + 330) % 720) + i * 720 - 250, 0, 0, 1, () => {
        shape(c, 'M-15 -211 L90 -213 L115 -181 L91 -155 L106 -138 L137 -163 L208 -128 L175 -67 L105 -38 L86 21 L40 0 L19 -62 L-62 -91 Z M99 19 L155 9 L176 37 L215 51 L200 95 L167 116 L162 158 L109 209 L114 118 L73 59 Z', '#81dfab')
        shape(c, 'M276 -155 L330 -195 L400 -164 L424 -187 L617 -173 L685 -84 L604 -57 L584 5 L550 -15 L536 29 L499 11 L465 -21 L450 17 L430 0 L393 -46 L334 -64 L309 -37 L276 -53 L307 -90 L287 -112 Z M281 -38 L338 -46 L362 -1 L416 12 L378 73 L366 129 L314 160 L301 58 L240 44 L237 4Z M550 88 L621 71 L652 116 L619 148 L557 138 L527 117Z', '#99eb9e')
        shape(c, 'M-41 -238 Q167 -289 263 -248 L231 -217 L74 -227 L13 -205 Z M-68 227 L139 215 L304 237 L397 214 L639 231 L658 266 L-68 266Z', '#dcfff5')
      })
    }
    shape(c, 'M-290 2 Q-99 279 255 15 L220 257 L-290 287Z', '#363db42c')
    line(c, 'M-193 -125 Q-165 -166 -133 -186 M-216 -80 L-210 -96', '#f1fdff', 12)
    for (let i = 0; i < 6; i++) puff(c, ((t * 38 + i * 131) % 612) - 305, -130 + (i * 101 % 301), 0.45, '#ffffffbd')
    c.restore()
  })
}

export function picnicTree(c: Pen, x: number, y: number, size: number) {
  at(c, x, y, 0, size, () => {
    shape(c, 'M-195 49 C-97 -148 -125 -289 -185 -453 L-383 -646 L-334 -708 L-124 -580 L-105 -831 L83 -805 L60 -455 L254 -614 L287 -543 L123 -335 Q101 -76 211 63Z', '#a96249', '#73444b', 9)
    shape(c, 'M-169 27 Q-76 -174 -144 -410 L-217 -546 L-64 -464 Q-24 -309 -64 -81 L-17 28Z', '#bb7654')
    line(c, 'M17 -443 Q53 -277 24 -191 M-92 -192 Q-118 -39 -89 -4 M-47 -614 L-12 -547', '#844c46', 11)
    oval(c, -33, -345, 32, 69, '#834342')
    oval(c, -38, -337, 20, 51, '#593543')
    for (const [dx, dy, r] of [[-425, -691, 136], [-232, -807, 170], [-228, -637, 152], [15, -742, 255], [202, -647, 169], [362, -769, 176]]) {
      dot(c, dx, dy, r, '#469669')
      dot(c, dx + 20, dy - 38, r * 0.91, '#79bd68')
      dot(c, dx + 21, dy - 94, r * 0.68, '#a1d66d')
      for (const i of [0, 1, 2]) oval(c, dx + i * 24, dy + 50 - 15 * i, 6, 13, '#f4e992', radian(i))
    }
  })
}

const radian = (i: number) => 0.6 + 2 * i

export function skyline(c: Pen, t: number, ground: number, tint = '#70bfcd') {
  for (let i = -2; i < 18; i++) {
    const x = i * 130 - (t * 40) % 130
    const h = 90 + 56 * ((i + 21) * 13 % 5)
    c.fillStyle = tint
    c.fillRect(x, ground - h, 133, h)
    c.fillRect(x + 36, ground - h - 22, 50, 23)
    c.fillStyle = '#ffffff66'
    for (let row = 0; row < h / 51; row++) for (let q = 0; q < 3; q++) c.fillRect(x + 20 + q * 33, ground - h + 21 + row * 46, 16, 20)
  }
}

export function cardboard(c: Pen, x: number, y: number, s: number, a = 0) {
  at(c, x, y, a, s, () => {
    shape(c, 'M-215 -106 L180 -106 L216 -97 V112 H-215Z', '#e8a86b', '#905445', 6)
    shape(c, 'M135 -106 L217 -97 V112 H135Z', '#c68654')
    shape(c, 'M-215 -106 H135 L107 -35 H-243Z M135 -106 L220 -106 L247 -44 H167Z', '#f4c387', '#905445', 6)
    shape(c, 'M-84 -103 H-3 L-34 -34 H-112Z M-77 81 H-15 V110 H-77Z', '#fce3a8')
    line(c, 'M44 63 V4 M20 30 L44 4 L68 30 M4 77 H87', '#9e5d49', 10)
    line(c, 'M-186 16 H-137 M-186 41 H-111', '#ae7451', 10)
  })
}

export function shadow(c: Pen, x: number, y: number, width: number) {
  oval(c, x, y, width, width * 0.137, `${navy}35`)
}