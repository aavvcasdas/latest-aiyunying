import { at, lettering, line, navy, shape, type Pen } from './ink'

// Hand-lettered as individual cels so the three glyphs can land on different beats.
const glyphs = [
  {
    x: -215, y: -3, a: -0.085,
    paths: [
      'M80 6 Q80 1 87 1 L122 4 Q130 5 129 13 L127 40 C128 85 150 120 197 142 Q205 146 200 154 L181 188 Q177 195 169 191 Q121 166 101 118 Q79 165 37 189 Q31 193 26 186 L2 157 Q-3 150 6 145 C58 117 78 77 80 6Z',
    ],
  },
  {
    x: -11, y: 3, a: 0.06,
    paths: [
      'M25 8 Q25 0 34 0 H168 Q176 0 176 8 V75 Q176 81 169 81 H32 Q25 81 25 74Z',
      'M11 90 H189 Q195 90 195 96 V113 Q195 120 189 120 H120 V129 H171 Q177 129 177 135 V148 Q177 154 171 154 H120 V163 Q153 164 191 159 Q198 158 196 166 L190 188 Q189 194 182 194 H121 Q80 194 60 175 Q54 187 44 197 Q39 201 33 198 L6 184 Q0 181 6 175 Q26 155 30 132 Q31 126 38 127 L66 130 Q72 130 70 137 L68 143 Q74 151 82 154 V120 H11 Q5 120 5 113 V96 Q5 90 11 90Z',
    ],
    cuts: ['M63 19 H138 V29 H63Z M63 49 H138 V60 H63Z'],
  },
  {
    x: 201, y: -4, a: -0.032,
    paths: [
      'M2 41 L16 31 L5 17 Q3 14 8 10 L29 -3 Q34 -6 38 -1 L46 9 L59 -2 Q63 -5 67 0 L81 21 Q83 25 79 29 L65 41 Q80 74 76 133 Q75 193 39 196 L16 196 Q11 196 10 190 L4 166 Q3 161 9 161 H24 Q40 163 39 124 L20 142 Q15 147 12 141 L-3 117 Q-6 112 -2 109 Q22 91 34 76 L30 64 L20 72 Q17 75 11 69 L-2 49 Q-4 45 2 41Z',
      'M89 22 H98 L96 -22 Q96 -30 104 -26 Q122 -16 136 4 L138 22 H165 L167 4 Q180 -15 199 -24 Q207 -28 206 -18 L204 22 H212 Q217 22 217 28 V50 Q217 55 212 55 H203 V67 Q203 72 197 72 H171 Q165 72 165 66 V55 H137 V66 Q137 72 131 72 H104 Q98 72 98 66 V55 H88 Q82 55 82 50 V28 Q82 22 89 22Z',
      'M86 87 Q86 81 92 81 H204 Q212 81 212 89 V188 Q212 195 205 195 H181 Q176 195 176 188 H122 Q122 195 116 195 H93 Q86 195 86 189Z',
    ],
    cuts: ['M119 107 H137 V125 H119Z M163 107 H180 V125 H163Z M119 145 H137 V163 H119Z M163 145 H180 V163 H163Z'],
  },
].map(g => ({ ...g, paths: g.paths.map(d => new Path2D(d)) }))

export function logotype(c: Pen, x: number, y: number, size: number, tilt: number, show: number[] = [1, 1, 1]) {
  at(c, x, y, tilt, size, () => {
    const each = (fn: (i: number) => void) => glyphs.forEach((g, i) => {
      at(c, g.x, g.y - (1 - show[i]) * 30, g.a + (show[i] - 1) * 0.4, show[i], () => {
        c.translate(-100, -97)
        fn(i)
      })
    })
    for (let layer = 0; layer < 3; layer++) {
      c.save()
      c.translate(-6 + 3 * layer, 16 - 8 * layer)
      each(i => glyphs[i].paths.forEach(p => shape(c, p, navy, navy, 20)))
      c.restore()
    }
    each(i => {
      glyphs[i].paths.forEach(p => shape(c, p, '#fffefa'))
      glyphs[i].cuts?.forEach(d => shape(c, d, navy))
      if (i === 2) {
        shape(c, 'M105 -14 Q123 -1 128 13 L106 12 Z M194 -11 Q180 -2 174 13 L194 12Z', '#ff98a0')
      }
    })
  })
}

export function latin(c: Pen, x: number, y: number, s: number, tilt: number) {
  at(c, x, y, tilt, s, () => {
    lettering(c, 'HITO WA NEKO', 6, 0, 47, { face: 'Pop', color: navy, tracking: 8.8 })
    for (const i of [-1, 1]) {
      c.save()
      c.scale(i, 1)
      line(c, 'M222 0 l35 -2 M221 -12 l26 -8 M221 12 l24 7', navy, 6.5)
      c.restore()
    }
  })
}