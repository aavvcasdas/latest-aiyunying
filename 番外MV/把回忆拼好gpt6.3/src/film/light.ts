import { arc, clamp, ease, hash, mix, part, ramp, TAU, type Point } from './math'

// Screen-space light, spray and particles. Positions are projected by the
// Three camera; radii are fractions of the short dimension of the frame.
export class Light {
  readonly g: CanvasRenderingContext2D
  w = 1
  h = 1
  unit = 1
  constructor(canvas: HTMLCanvasElement) {
    this.g = canvas.getContext('2d')!
  }
  resize(w: number, h: number, dpr: number) {
    const g = this.g
    g.canvas.width = Math.round(w * dpr)
    g.canvas.height = Math.round(h * dpr)
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    this.w = w
    this.h = h
    this.unit = Math.min(w * 1.1, h)
  }
  clear() {
    this.g.clearRect(0, 0, this.w, this.h)
    this.veil = 0
  }

  wash(color: string, opacity: number) {
    if (opacity <= 0) return
    const g = this.g
    g.globalAlpha = clamp(opacity)
    g.fillStyle = color
    g.fillRect(0, 0, this.w, this.h)
    g.globalAlpha = 1
  }
  halo(p: Point, radius: number, color: string, opacity = 1) {
    if (opacity < 0.01 || radius <= 0) return
    const g = this.g,
      x = p.x * this.w,
      y = p.y * this.h,
      r = radius * this.unit
    const grad = g.createRadialGradient(x, y, 0, x, y, r)
    grad.addColorStop(0, color)
    grad.addColorStop(0.28, color + '7f')
    grad.addColorStop(1, color + '00')
    g.globalAlpha = clamp(opacity)
    g.fillStyle = grad
    g.fillRect(x - r, y - r, r * 2, r * 2)
    g.globalAlpha = 1
  }
  star(p: Point, radius: number, alpha = 1, angle = 0, color = '#fffde7') {
    if (alpha <= 0 || radius < 0.0003) return
    const g = this.g,
      r = radius * this.unit
    g.save()
    g.translate(p.x * this.w, p.y * this.h)
    g.rotate(angle)
    g.globalAlpha = clamp(alpha)
    g.fillStyle = color
    g.beginPath()
    g.moveTo(0, -r)
    g.quadraticCurveTo(0.095 * r, -0.076 * r, 0.79 * r, 0)
    g.quadraticCurveTo(0.082 * r, 0.082 * r, 0, r)
    g.quadraticCurveTo(-0.082 * r, 0.082 * r, -0.79 * r, 0)
    g.quadraticCurveTo(-0.095 * r, -0.076 * r, 0, -r)
    g.fill()
    g.restore()
  }
  bubble(p: Point, radius: number, alpha: number) {
    if (alpha <= 0 || radius <= 0) return
    const g = this.g,
      r = radius * this.unit
    g.save()
    g.globalAlpha = clamp(alpha)
    g.translate(p.x * this.w, p.y * this.h)
    let grad = g.createRadialGradient(-0.11 * r, 0.01 * r, 0.4 * r, 0, 0, r)
    grad.addColorStop(0, '#dafbff00')
    grad.addColorStop(0.74, '#cdffff21')
    grad.addColorStop(0.94, '#f8fdff46')
    grad.addColorStop(1, '#ffffffa8')
    g.fillStyle = grad
    grad = g.createLinearGradient(-r, r, r, -r)
    grad.addColorStop(0, '#d2fbff52')
    grad.addColorStop(0.22, '#ffaedfcb')
    grad.addColorStop(0.46, '#e1f9ffb4')
    grad.addColorStop(0.68, '#f5ffffde')
    grad.addColorStop(1, '#fff6bdbd')
    g.strokeStyle = grad
    g.lineWidth = Math.max(1, r * 0.048)
    g.beginPath()
    g.arc(0, 0, r, 0, TAU)
    g.fill()
    g.stroke()
    g.fillStyle = '#ffffffea'
    g.beginPath()
    g.ellipse(-r * 0.34, -r * 0.64, r * 0.25, r * 0.092, -0.45, 0, TAU)
    g.fill()
    g.beginPath()
    g.arc(-r * 0.66, -r * 0.37, r * 0.066, 0, TAU)
    g.fill()
    g.lineCap = 'round'
    g.lineWidth = r * 0.071
    g.strokeStyle = '#f8ffffbb'
    g.beginPath()
    g.arc(0, 0, r * 0.82, 0.62, 1.29)
    g.stroke()
    g.restore()
  }
  ripple(p: Point, radius: number, age: number, color = '#edffff', ratio = 0.24) {
    if (age < 0 || age >= 1) return
    const g = this.g
    g.save()
    g.translate(p.x * this.w, p.y * this.h)
    g.strokeStyle = color
    for (let i = 0; i < 3; i++) {
      const t = age - i * 0.123
      if (t <= 0) continue
      const r = radius * this.unit * Math.sqrt(t)
      g.globalAlpha = 0.86 * Math.pow(1 - age, 1.6)
      g.lineWidth = Math.max(1, this.unit * 0.005 * (1 - age))
      g.beginPath()
      g.ellipse(0, 0, r, r * ratio, 0, 0, TAU)
      g.stroke()
    }
    g.restore()
  }
  dust(t: number, horizon: number, density = 1, deep = false) {
    const g = this.g
    g.save()
    for (let i = 0; i < 90 * density; i++) {
      const b = hash(i + 175),
        speed = 0.012 + hash(i) * 0.034
      const p = { x: hash(i + 88) + 0.016 * Math.sin(t * 0.44 + i), y: part(hash(i + 33) - t * speed) }
      if (b > 0.73 && !deep && p.x > 0.56 && p.x < 0.82 && p.y < 0.52) continue
      const v = 0.46 + 0.46 * Math.cos(t * 1.37 + i * 26.46)
      const r = 0.0011 + 0.0033 * b
      if (i % 6 === 0) this.star(p, r * 3, v, 0.24)
      else {
        g.globalAlpha = v * 0.83
        g.fillStyle = '#ffffff'
        g.beginPath()
        g.arc(p.x * this.w, p.y * this.h, r * this.unit * 0.74, 0, TAU)
        g.fill()
      }
      if (b > 0.84) this.halo(p, 0.0146, '#fffdea', v * 0.81)
    }
    if (!deep) {
      for (let i = 0; i < 67 * density; i++) {
        const p = { x: hash(i + 1193), y: horizon + Math.pow(hash(i + 431), 1.4) * (1 - horizon) }
        const q = Math.sin(t * (2.9 + hash(i) * 1.91) + i * 19.5) * 0.5 + 0.5
        const r = (0.003 + hash(i + 96) * 0.012) * q
        if (q > 0.42) {
          this.halo(p, r * 1.95, '#eaffff', q * 0.83)
          this.star(p, r * 1.2, q, 0.06, '#ffffff')
        }
      }
    }
    g.restore()
  }
  rain(t: number, density: number) {
    if (density <= 0.002) return
    const g = this.g
    g.save()
    g.strokeStyle = '#dceefd'
    g.lineWidth = 1.3
    g.beginPath()
    g.globalAlpha = 0.44 * density
    for (let i = 0; i < 213; i++) {
      const y = part(hash(i + 123) + t * (0.93 + hash(i) * 0.74)),
        x = part(hash(i + 343) - y * 0.12)
      const length = ((9 + hash(i + 87) * 36) * this.h) / 900
      g.moveTo(x * this.w, y * this.h)
      g.lineTo(x * this.w - length * 0.172, y * this.h + length)
    }
    g.stroke()
    g.restore()
  }
  // A burst follows a decelerating radial trajectory, then gravity takes over.
  burst(p: Point, age: number, radius: number, color: string, seed = 0, big = false, heart = false) {
    if (age < 0 || age >= 1) return
    const g = this.g,
      x = p.x * this.w,
      y = p.y * this.h,
      r = radius * this.unit
    this.halo(p, radius * 1.58, color, (1 - age) * (big ? 0.55 : 0.3))
    this.halo(p, radius * 0.6, '#fffddb', Math.max(0, 1 - age * 3.6))
    g.save()
    g.translate(x, y)
    g.lineCap = 'round'
    const amount = big ? 105 : 21
    for (let i = 0; i < amount; i++) {
      const k = i + seed * 74
      const a = ((i + hash(k) * 0.72) * TAU) / amount
      const v = hash(k + 18),
        w = hash(k + 9)
      const s = r * (heart && v > 0.24 ? 0.98 + v * 0.04 : 0.36 + 0.68 * v)
      const dx = (heart ? Math.sin(a) ** 3 : Math.cos(a)) * s
      const dy =
        (heart ? (-13 * Math.cos(a) + 5 * Math.cos(2 * a) + 2 * Math.cos(3 * a) + Math.cos(4 * a)) / 16 : Math.sin(a)) *
        s
      const t = clamp(age * (1.13 - 0.26 * w))
      const f = 1 - (1 - t) ** 3,
        end = 1 - (1 - clamp(t - 0.105 - w * 0.04)) ** 3
      const e = ease(1, 0.3, t) * (0.74 + 0.26 * Math.cos(73 * t + 18 * i))
      const px = dx * f,
        py = dy * f + r * t * t * 0.36
      g.globalAlpha = clamp(e * 0.8)
      g.strokeStyle = i % 4 === 1 ? '#fff5d1' : color
      g.lineWidth = Math.max(0.7, (big ? 0.003 : 0.002) * this.unit * (1 - t))
      g.beginPath()
      g.moveTo(dx * end, dy * end + r * t * t * 0.24)
      g.lineTo(px, py)
      g.stroke()
      g.globalAlpha = clamp(e)
      g.fillStyle = '#fffde4'
      g.beginPath()
      g.arc(px, py, (0.0014 + 0.002 * w) * this.unit, 0, TAU)
      g.fill()
      if (i % 7 === 0) this.star({ x: px / this.w, y: py / this.h }, 0.012 * e, e, a)
    }
    g.restore()
  }
  comet(from: Point, to: Point, fraction: number, color: string, high = 0.12) {
    const f = ramp(0, 1, fraction)
    for (let i = 0; i < 20; i++) {
      const u = f - i * 0.009
      if (u < 0) break
      const v = 1 - i / 20
      const p = { x: mix(from.x, to.x, u), y: mix(from.y, to.y, u) - high * arc(u) }
      this.halo(p, 0.022 * v, color, v * 0.68)
      if (i === 0) this.star(p, 0.026, 1, f)
    }
  }
  // Set by a shot that covers the frame (the eye close-up) to keep weather off it.
  veil = 0
  // Dreamy sapphire anime-iris aperture: the 3D ocean scene sparkles inside the pupil.
  eye(p: Point, radius: number, alpha: number) {
    if (alpha <= 0.002 || radius <= 0.002) return
    const g = this.g,
      x = p.x * this.w,
      y = p.y * this.h,
      r = radius * this.unit
    g.save()
    g.globalAlpha = clamp(alpha)
    // Soft luminous sapphire-to-indigo bokeh surround instead of flat skin.
    const outer = g.createRadialGradient(x, y, r * 0.86, x, y, Math.max(this.w, this.h) * 0.78)
    outer.addColorStop(0, '#1748a800')
    outer.addColorStop(0.16, '#143c96e6')
    outer.addColorStop(0.45, '#0b2363f5')
    outer.addColorStop(1, '#07143bff')
    g.fillStyle = outer
    g.fillRect(0, 0, this.w, this.h)
    // Inner glowing cyan iris ring.
    const iris = g.createRadialGradient(x, y, r * 0.25, x, y, r * 1.04)
    iris.addColorStop(0, '#7fe8ff00')
    iris.addColorStop(0.76, '#50bfff26')
    iris.addColorStop(0.92, '#7ceeff99')
    iris.addColorStop(1, '#12317ecc')
    g.fillStyle = iris
    g.beginPath()
    g.arc(x, y, r * 1.04, 0, TAU)
    g.fill()
    // Soft curved eyelash crescent above & subtle shimmer arc below.
    g.lineCap = 'round'
    g.strokeStyle = '#0d1b4d'
    g.lineWidth = r * 0.085
    g.beginPath()
    g.ellipse(x, y + r * 0.06, r * 1.16, r * 0.96, 0, Math.PI * 1.08, Math.PI * 1.92)
    g.stroke()
    g.strokeStyle = '#9cf4ffaa'
    g.lineWidth = r * 0.025
    g.beginPath()
    g.arc(x, y, r * 0.88, Math.PI * 0.2, Math.PI * 0.8)
    g.stroke()
    // Luminous catchlights & bokeh stars inside the iris.
    g.fillStyle = '#ffffffea'
    g.beginPath()
    g.ellipse(x - r * 0.42, y - r * 0.42, r * 0.19, r * 0.105, -0.58, 0, TAU)
    g.fill()
    g.beginPath()
    g.arc(x - r * 0.62, y - r * 0.18, r * 0.055, 0, TAU)
    g.fill()
    g.beginPath()
    g.arc(x + r * 0.46, y + r * 0.36, r * 0.045, 0, TAU)
    g.fill()
    this.star({ x: p.x + (r * 0.48) / this.w, y: p.y - (r * 0.38) / this.h }, radius * 0.11, alpha * 0.95, 0.25)
    g.restore()
  }
  // Drifting, fluttering sakura / golden petals across the frame.
  petals(t: number, count: number, color = '#ffc2d6', speed = 1) {
    if (count <= 0) return
    const g = this.g
    g.save()
    for (let i = 0; i < count; i++) {
      const f = part(hash(i * 3.1 + 11) + t * (0.06 + hash(i) * 0.08) * speed)
      const x = part(hash(i * 7.7) + t * (0.05 + hash(i + 2) * 0.06) * speed + Math.sin(t * 1.4 + i) * 0.04)
      const r = (0.006 + hash(i + 9) * 0.011) * this.unit
      const spin = t * (1.2 + hash(i + 4) * 2.1) + i
      g.save()
      g.translate(x * this.w, f * this.h)
      g.rotate(spin)
      g.scale(1, 0.45 + 0.4 * Math.abs(Math.cos(t * 2.4 + i)))
      g.globalAlpha = 0.78 * arc(f)
      g.fillStyle = i % 3 === 0 ? '#fff2f7' : color
      g.beginPath()
      g.ellipse(0, 0, r, r * 0.58, 0, 0, TAU)
      g.fill()
      g.restore()
    }
    g.restore()
  }
  // Expressive anime reaction badges above characters' heads.
  emote(p: Point, kind: 'heart' | 'exclaim' | 'sweat' | 'dizzy' | 'spark' | 'music', alpha = 1, size = 0.042) {
    if (alpha <= 0.02) return
    const g = this.g,
      x = p.x * this.w,
      y = p.y * this.h,
      r = size * this.unit
    g.save()
    g.globalAlpha = clamp(alpha)
    g.translate(x, y)
    if (kind === 'heart') {
      g.fillStyle = '#ff6b9d'
      g.beginPath()
      g.moveTo(0, r * 0.55)
      g.bezierCurveTo(-r * 1.1, -r * 0.1, -r * 0.75, -r * 0.95, 0, -r * 0.35)
      g.bezierCurveTo(r * 0.75, -r * 0.95, r * 1.1, -r * 0.1, 0, r * 0.55)
      g.fill()
    } else if (kind === 'exclaim') {
      g.fillStyle = '#ffd94a'
      g.strokeStyle = '#6b3b09'
      g.lineWidth = Math.max(1.5, r * 0.12)
      g.beginPath()
      g.roundRect(-r * 0.18, -r * 0.85, r * 0.36, r * 0.95, r * 0.16)
      g.fill()
      g.stroke()
      g.beginPath()
      g.arc(0, r * 0.42, r * 0.2, 0, TAU)
      g.fill()
      g.stroke()
    } else if (kind === 'sweat') {
      g.fillStyle = '#8be4ff'
      g.strokeStyle = '#2560a8'
      g.lineWidth = Math.max(1.2, r * 0.1)
      g.beginPath()
      g.moveTo(0, -r * 0.7)
      g.quadraticCurveTo(r * 0.55, r * 0.1, 0, r * 0.6)
      g.quadraticCurveTo(-r * 0.55, r * 0.1, 0, -r * 0.7)
      g.fill()
      g.stroke()
    } else if (kind === 'dizzy') {
      g.restore()
      for (let i = 0; i < 3; i++) {
        const a = (i * TAU) / 3 + alpha * 4
        this.star({ x: p.x + (Math.cos(a) * r * 0.95) / this.w, y: p.y + (Math.sin(a) * r * 0.38) / this.h }, size * 0.46, alpha, a, '#ffe36e')
      }
      return
    } else if (kind === 'spark') {
      g.restore()
      this.star({ x: p.x - (r * 0.38) / this.w, y: p.y - (r * 0.2) / this.h }, size * 0.58, alpha, 0.2, '#fff59d')
      this.star({ x: p.x + (r * 0.42) / this.w, y: p.y + (r * 0.18) / this.h }, size * 0.4, alpha, -0.2, '#ffffff')
      return
    } else {
      g.fillStyle = '#ffd559'
      g.beginPath()
      g.ellipse(-r * 0.18, r * 0.32, r * 0.28, r * 0.2, -0.4, 0, TAU)
      g.fill()
      g.fillRect(r * 0.02, -r * 0.55, r * 0.14, r * 0.88)
      g.beginPath()
      g.moveTo(r * 0.1, -r * 0.55)
      g.quadraticCurveTo(r * 0.6, -r * 0.38, r * 0.45, r * 0.05)
      g.quadraticCurveTo(r * 0.36, -r * 0.22, r * 0.1, -r * 0.3)
      g.fill()
    }
    g.restore()
  }
  // Soft diagonal sunbeams streaming through parted clouds or a window.
  sunbeams(origin: Point, alpha: number, spread = 0.28) {
    if (alpha <= 0.01) return
    const g = this.g,
      ox = origin.x * this.w,
      oy = origin.y * this.h
    g.save()
    for (let i = 0; i < 5; i++) {
      const a = (i - 2) * spread
      const w0 = this.unit * 0.04,
        w1 = this.unit * (0.16 + (i % 2) * 0.08)
      const len = this.h * 1.15
      const grad = g.createLinearGradient(ox, oy, ox + Math.sin(a) * len, oy + Math.cos(a) * len)
      grad.addColorStop(0, '#fff7ccaa')
      grad.addColorStop(0.55, '#ffeaa040')
      grad.addColorStop(1, '#ffeaa000')
      g.globalAlpha = clamp(alpha * (i === 2 ? 0.55 : 0.32))
      g.fillStyle = grad
      g.beginPath()
      g.moveTo(ox - w0, oy)
      g.lineTo(ox + w0, oy)
      g.lineTo(ox + Math.sin(a) * len + w1, oy + Math.cos(a) * len)
      g.lineTo(ox + Math.sin(a) * len - w1, oy + Math.cos(a) * len)
      g.closePath()
      g.fill()
    }
    g.restore()
  }
  // Soft curling steam wisps above hot tea or rice bowls.
  steam(p: Point, t: number, alpha = 0.7) {
    if (alpha <= 0.01) return
    const g = this.g,
      x = p.x * this.w,
      y = p.y * this.h,
      u = this.unit * 0.045
    g.save()
    g.strokeStyle = '#ffffff'
    g.lineCap = 'round'
    for (let i = 0; i < 2; i++) {
      const f = part(t * 0.55 + i * 0.5)
      g.globalAlpha = alpha * arc(f) * 0.65
      g.lineWidth = Math.max(1.5, u * 0.09)
      const sx = x + (i - 0.5) * u * 0.45
      const sy = y - f * u * 1.2
      g.beginPath()
      g.moveTo(sx, sy + u * 0.4)
      g.quadraticCurveTo(sx + Math.sin(t * 3 + i) * u * 0.25, sy, sx - Math.sin(t * 3 + i) * u * 0.18, sy - u * 0.4)
      g.stroke()
    }
    g.restore()
  }
  // Visible sagging rope connecting two projected points (e.g., lifebuoy rescue).
  rope(a: Point, b: Point, sag = 0.06, color = '#fff0c4', alpha = 0.92) {
    if (alpha <= 0.01) return
    const g = this.g
    g.save()
    g.globalAlpha = clamp(alpha)
    g.strokeStyle = color
    g.lineWidth = Math.max(2, this.unit * 0.0065)
    g.lineCap = 'round'
    g.beginPath()
    g.moveTo(a.x * this.w, a.y * this.h)
    g.quadraticCurveTo(
      ((a.x + b.x) * 0.5) * this.w,
      ((a.y + b.y) * 0.5 + sag) * this.h,
      b.x * this.w,
      b.y * this.h
    )
    g.stroke()
    g.restore()
  }
  // Three dots that appear one after another above a daydreaming head.
  dots(p: Point, age: number, size = 0.012) {
    for (let i = 0; i < 3; i++) {
      const k = clamp((age - i * 0.28) / 0.3)
      if (k <= 0) continue
      this.bubble({ x: p.x + i * size * 1.7, y: p.y - i * size * 1.1 }, size * (0.7 + 0.3 * i) * k, 0.95 * k)
    }
  }
  // Tint whatever is below the waterline so a figure reads as half submerged.
  dunk(p: Point, width: number, depth: number, color = '#2b74d6', alpha = 0.72) {
    if (alpha <= 0.01) return
    const g = this.g,
      x = p.x * this.w,
      y = p.y * this.h,
      w = width * this.unit,
      h = depth * this.unit
    const grad = g.createLinearGradient(0, y, 0, y + h)
    grad.addColorStop(0, color + '00')
    grad.addColorStop(0.18, color + 'c8')
    grad.addColorStop(1, color + '00')
    g.save()
    g.fillStyle = grad
    g.fillRect(x - w / 2, y, w, h)
    g.globalAlpha = clamp(alpha)
    g.strokeStyle = '#e9fdff'
    g.lineWidth = Math.max(1, this.unit * 0.004)
    g.beginPath()
    g.ellipse(x, y + h * 0.1, w * 0.56, h * 0.07, 0, 0, TAU)
    g.stroke()
    g.restore()
  }
  // A small private storm cloud, optionally with a bolt.
  cloud(p: Point, size: number, alpha: number, bolt = 0) {
    if (alpha <= 0.01) return
    const g = this.g,
      x = p.x * this.w,
      y = p.y * this.h,
      r = size * this.unit
    g.save()
    g.globalAlpha = clamp(alpha)
    g.fillStyle = '#7f8db3'
    for (const [dx, dy, k] of [
      [-0.7, 0.1, 0.62],
      [0, -0.18, 0.86],
      [0.72, 0.12, 0.6],
      [0.1, 0.25, 0.7],
    ]) {
      g.beginPath()
      g.arc(x + dx * r, y + dy * r, k * r, 0, TAU)
      g.fill()
    }
    if (bolt > 0) {
      g.globalAlpha = clamp(alpha * bolt)
      g.fillStyle = '#ffd95a'
      g.beginPath()
      g.moveTo(x - 0.1 * r, y + 0.55 * r)
      g.lineTo(x + 0.28 * r, y + 0.55 * r)
      g.lineTo(x + 0.05 * r, y + 1.02 * r)
      g.lineTo(x + 0.38 * r, y + 0.92 * r)
      g.lineTo(x - 0.12 * r, y + 1.72 * r)
      g.lineTo(x + 0.02 * r, y + 1.1 * r)
      g.lineTo(x - 0.3 * r, y + 1.16 * r)
      g.closePath()
      g.fill()
    }
    g.restore()
  }
  // A sung syllable twinkles over the horizon, so the scenery follows the lyric.
  syllable(x: number, y: number, age: number) {
    if (age < 0 || age > 0.55) return
    const k = age / 0.55
    this.halo({ x, y }, 0.02 * (1 - k) + 0.006, '#fff3c4', 0.55 * (1 - k))
    this.star({ x, y }, 0.017 * (1 - k) + 0.005, 1 - k, 0.3, '#fffbe6')
  }
}
