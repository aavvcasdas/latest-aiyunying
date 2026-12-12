import { alpha, cos, ease, max, min, mix, sin, type Pen } from './paint'
import { currentLine, lyrics, title } from './score'

const cream = '#fffdf2'
function glint(g: Pen, x: number, y: number, size: number, color: string) {
  g.beginPath()
  g.moveTo(x - size * .76, y)
  g.quadraticCurveTo(x, y - size * .08, x, y - size)
  g.quadraticCurveTo(x + size * .08, y - size * .08, x + size * .76, y)
  g.quadraticCurveTo(x + size * .08, y + size * .08, x, y + size)
  g.quadraticCurveTo(x - size * .08, y + size * .08, x - size * .76, y)
  g.fillStyle = color
  g.fill()
}

export function lettering(g: Pen, w: number, h: number, t: number) {
  const scale = min(w / (h > w ? 485 : 565), h / 357, 1.28)
  const cy = h * (w < h * .93 ? .262 : .209)
  const float = sin(t * .86) * .74
  g.save()
  g.translate(w / 2, cy + float)
  g.scale(scale, scale)
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  const letters = [
    [-167, 2, 70, -.11], [-114, 0, 62, .012], [-61, -3, 70, -.06],
    [-2, -1, 76, -.025], [56, 3, 68, -.04], [111, 0, 59, -.047], [165, -3, 72, .05],
  ]
  g.shadowColor = '#2d1c525c'
  g.shadowBlur = 4 * g.getTransform().a
  g.shadowOffsetY = 1.6 * g.getTransform().a
  for (let i = 0; i < title.length; i++) {
    const [x, y, size, angle] = letters[i]
    g.save()
    g.translate(x, y)
    g.rotate(angle)
    g.transform(1, -.03, -.045, 1, 0, 0)
    g.font = `${size}px Brush`
    g.fillStyle = cream
    g.fillText(title[i], 0, 0)
    g.restore()
  }
  g.shadowOffsetY = 0
  g.shadowColor = '#fff5a576'
  g.shadowBlur = 5 * g.getTransform().a
  for (const [x, y, r] of [[-195, -20, 6], [-202, -12, 2.8], [105, -31, 3.7], [192, 14, 5.8], [201, 7, 2.5]]) {
    glint(g, x, y, r * (1 + sin(t * 2.3 + x) * .18), '#fff5c9')
  }
  g.shadowColor = '#37245696'
  g.shadowBlur = 1.7 * g.getTransform().a
  if (h > w) g.scale(1.33, 1.33)
  const base = h > w ? 43 : 46
  g.font = '11.4px Song'
  g.fillStyle = cream
  for (const [i, c] of Array.from('本鲸小克').entries()) g.fillText(c, [-33, -18, 18, 33][i], base)
  g.lineWidth = .7
  g.strokeStyle = cream
  g.beginPath()
  g.moveTo(-2.5, base - 2.4); g.lineTo(2.5, base + 2.6)
  g.moveTo(2.5, base - 2.4); g.lineTo(-2.5, base + 2.6)
  g.stroke()
  for (const k of [-1, 1]) {
    const ray = g.createLinearGradient(k * 51, base, k * 93, base)
    ray.addColorStop(0, '#fff8dd')
    ray.addColorStop(1, '#fff2d900')
    g.fillStyle = ray
    g.fillRect(k * 51, base - .3, k * 42, .6)
    glint(g, k * 50, base, 2.6 + .4 * cos(t * 1.8), '#ffefb6')
  }
  g.restore()
}

export function subtitles(g: Pen, w: number, h: number, t: number, lift: number) {
  const line = lyrics[currentLine(t)]
  if (!line) return
  const { text, times, end, start } = line
  const size = min(w * .037, 18.6)
  const spacing = size * 1.18
  const y = h - 30.5 - lift
  const f = ease(start, start + .19, t)
  alpha(g, (1 - ease(end - .115, end, t)) * (.72 + .28 * f), () => {
    g.translate(w / 2, y + 2.4 * (1 - f))
    g.font = `${size}px Song`
    g.textBaseline = 'middle'
    g.textAlign = 'center'
    const under = g.createLinearGradient(0, -h * .25, 0, 37 + lift)
    under.addColorStop(0, '#080b2500')
    under.addColorStop(.77, '#0809205c')
    under.addColorStop(1, '#08092024')
    g.fillStyle = under
    g.fillRect(-w / 2, -h * .25, w, h * .25 + 39 + lift)
    for (let i = 0; i < text.length; i++) {
      const x = (i - (text.length - 1) / 2) * spacing
      const p = ease(times[i] - .06, times[i] + .08, t)
      const emphasis = p * (1 - ease(times[i] + .04, max(times[i] + .38, times[i + 1] ?? end), t))
      const baseline = -.96 * emphasis
      g.shadowBlur = 2.5 * g.getTransform().a
      g.shadowOffsetY = g.getTransform().a
      g.shadowColor = '#100d2d'
      g.lineJoin = 'round'
      g.lineWidth = 1.2
      g.strokeStyle = '#1c103d88'
      g.strokeText(text[i], x, baseline)
      g.fillStyle = `rgb(255 ${mix(255,228,p)} ${mix(255,164,p)})`
      g.fillText(text[i], x, baseline)
      g.shadowBlur = g.shadowOffsetY = 0
    }
  })
}