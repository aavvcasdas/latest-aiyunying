import type * as THREE from 'three'
import { TAU, arc, backOut, clamp, hash } from './base'
import { lerpC, type C, type Stage } from './stage'

export const FONT = '"KuaiLe","PingFang SC","Microsoft YaHei",sans-serif'
type X = CanvasRenderingContext2D

/* =====================================================================
 * 画布贴图：全部是代码画的，不使用任何生成图片
 * ===================================================================== */
function circle(x: X, cx: number, cy: number, r: number) {
  x.beginPath()
  x.arc(cx, cy, r, 0, TAU)
}
function rr(x: X, a: number, b: number, w: number, h: number, r: number) {
  x.beginPath()
  x.moveTo(a + r, b)
  x.arcTo(a + w, b, a + w, b + h, r)
  x.arcTo(a + w, b + h, a, b + h, r)
  x.arcTo(a, b + h, a, b, r)
  x.arcTo(a, b, a + w, b, r)
  x.closePath()
}

/** 小克的速写稿。colored=本鲸用蜡笔涂过之后 */
export function sketchTex(s: Stage, i: number, colored: boolean) {
  i = ((i % 7) + 7) % 7
  return s.tex(`sketch${i}${colored ? 'c' : 'g'}`, 256, 340, (x, w, h) => {
    x.fillStyle = colored ? '#fffaf0' : '#eef0f6'
    x.fillRect(0, 0, w, h)
    x.strokeStyle = colored ? '#e9dfc8' : '#dfe3ee'
    x.lineWidth = 2
    for (let k = 1; k < 9; k++) {
      x.beginPath()
      x.moveTo(18, k * 36)
      x.lineTo(w - 18, k * 36)
      x.stroke()
    }
    x.lineCap = 'round'
    x.lineJoin = 'round'
    x.lineWidth = 6
    const pen = colored ? '#5b5470' : '#8d93aa'
    x.strokeStyle = pen
    const fill = (c: string) => {
      if (colored) {
        x.fillStyle = c
        x.fill()
      }
      x.stroke()
    }
    if (i === 0) {
      x.beginPath()
      x.moveTo(128, 300)
      x.quadraticCurveTo(118, 240, 128, 180)
      x.strokeStyle = colored ? '#58b368' : pen
      x.stroke()
      x.strokeStyle = pen
      x.beginPath()
      x.ellipse(98, 250, 30, 13, -0.5, 0, TAU)
      fill('#8fd694')
      x.beginPath()
      x.ellipse(160, 228, 30, 13, 0.5, 0, TAU)
      fill('#8fd694')
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * TAU
        circle(x, 128 + Math.cos(a) * 44, 128 + Math.sin(a) * 44, 27)
        fill(k % 2 ? '#ff8fa3' : '#ffa8b8')
      }
      circle(x, 128, 128, 24)
      fill('#ffd76a')
    } else if (i === 1) {
      x.beginPath()
      x.rect(66, 170, 124, 110)
      fill('#ffe2a8')
      x.beginPath()
      x.moveTo(50, 172)
      x.lineTo(128, 96)
      x.lineTo(206, 172)
      x.closePath()
      fill('#ff9f80')
      x.beginPath()
      x.rect(112, 222, 34, 58)
      fill('#b98a62')
      x.beginPath()
      x.rect(150, 190, 28, 28)
      fill('#9fdcff')
      x.beginPath()
      x.moveTo(170, 110)
      x.bezierCurveTo(160, 80, 196, 76, 184, 46)
      x.stroke()
    } else if (i === 2) {
      circle(x, 128, 160, 50)
      fill('#ffd35c')
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * TAU
        x.beginPath()
        x.moveTo(128 + Math.cos(a) * 68, 160 + Math.sin(a) * 68)
        x.lineTo(128 + Math.cos(a) * 92, 160 + Math.sin(a) * 92)
        x.strokeStyle = colored ? '#ffb347' : pen
        x.stroke()
      }
      x.strokeStyle = pen
      x.beginPath()
      x.arc(128, 166, 22, 0.2, Math.PI - 0.2)
      x.stroke()
    } else if (i === 3) {
      circle(x, 128, 236, 54)
      fill('#e9b16f')
      circle(x, 128, 160, 38)
      fill('#e9b16f')
      x.beginPath()
      x.rect(117, 36, 22, 104)
      fill('#9a6b45')
      circle(x, 128, 214, 17)
      fill('#5b4034')
      x.lineWidth = 2.5
      for (let k = -1; k <= 1; k++) {
        x.beginPath()
        x.moveTo(128 + k * 6, 40)
        x.lineTo(128 + k * 6, 270)
        x.stroke()
      }
    } else if (i === 4) {
      x.beginPath()
      x.moveTo(52, 190)
      x.bezierCurveTo(60, 120, 170, 110, 196, 170)
      x.bezierCurveTo(214, 150, 232, 140, 236, 128)
      x.bezierCurveTo(234, 160, 226, 186, 204, 200)
      x.bezierCurveTo(176, 250, 70, 250, 52, 190)
      x.closePath()
      fill('#8fb8ff')
      circle(x, 92, 178, 5)
      x.fillStyle = pen
      x.fill()
      x.beginPath()
      x.arc(104, 198, 16, 0.3, 2.2)
      x.stroke()
      x.beginPath()
      x.moveTo(118, 118)
      x.quadraticCurveTo(104, 84, 86, 86)
      x.moveTo(118, 118)
      x.quadraticCurveTo(128, 82, 148, 86)
      x.strokeStyle = colored ? '#7fd0ff' : pen
      x.stroke()
    } else if (i === 5) {
      x.beginPath()
      x.moveTo(128, 60)
      x.lineTo(186, 136)
      x.lineTo(128, 226)
      x.lineTo(70, 136)
      x.closePath()
      fill('#ffb86b')
      x.beginPath()
      x.moveTo(128, 60)
      x.lineTo(128, 226)
      x.moveTo(70, 136)
      x.lineTo(186, 136)
      x.stroke()
      x.beginPath()
      x.moveTo(128, 226)
      x.bezierCurveTo(150, 250, 104, 270, 132, 300)
      x.stroke()
    } else {
      rr(x, 46, 130, 164, 96, 22)
      fill('#ffd27a')
      for (let k = 0; k < 3; k++) {
        rr(x, 60 + k * 48, 146, 36, 30, 6)
        fill('#bfe6ff')
      }
      circle(x, 86, 232, 18)
      fill('#6b6f86')
      circle(x, 170, 232, 18)
      fill('#6b6f86')
    }
  })
}

/** 站牌点阵屏 */
export function ledTex(s: Stage, key: string, small: string, big: string, color = '#ffb347') {
  return s.tex('led' + key, 512, 128, (x, w, h) => {
    x.fillStyle = '#0f1328'
    x.fillRect(0, 0, w, h)
    x.fillStyle = color
    x.shadowColor = color
    x.shadowBlur = 12
    x.textBaseline = 'middle'
    x.font = `40px ${FONT}`
    x.fillText(small, 22, 64)
    x.font = `62px ${FONT}`
    x.textAlign = 'right'
    x.fillText(big, w - 24, 66)
    x.shadowBlur = 0
    x.globalAlpha = 0.25
    x.fillStyle = '#0f1328'
    for (let yy = 0; yy < h; yy += 6) x.fillRect(0, yy, w, 2)
  })
}

export function stopSignTex(s: Stage) {
  return s.tex('stopsign', 256, 256, x => {
    circle(x, 128, 128, 120)
    x.fillStyle = '#f4f7ff'
    x.fill()
    circle(x, 128, 128, 102)
    x.fillStyle = '#5f7fd8'
    x.fill()
    x.fillStyle = '#f4f7ff'
    rr(x, 70, 62, 116, 74, 16)
    x.fill()
    x.fillStyle = '#5f7fd8'
    rr(x, 82, 74, 40, 28, 5)
    x.fill()
    rr(x, 134, 74, 40, 28, 5)
    x.fill()
    x.fillStyle = '#f4f7ff'
    circle(x, 94, 142, 12)
    x.fill()
    circle(x, 162, 142, 12)
    x.fill()
    x.font = `44px ${FONT}`
    x.textAlign = 'center'
    x.fillText('终点站', 128, 204)
  })
}

/** 纸箱公交的侧面：记号笔画的窗、门、路线牌 */
export function busSideTex(s: Stage) {
  return s.tex('busside', 768, 224, (x, w, h) => {
    x.fillStyle = '#c99d6b'
    x.fillRect(0, 0, w, h)
    x.strokeStyle = 'rgba(120,84,48,0.22)'
    x.lineWidth = 3
    for (let k = 0; k < 26; k++) {
      x.beginPath()
      x.moveTo(k * 30 + 8, 0)
      x.lineTo(k * 30 + 8, h)
      x.stroke()
    }
    x.lineCap = 'round'
    x.lineJoin = 'round'
    x.strokeStyle = '#3b3550'
    x.lineWidth = 8
    for (let k = 0; k < 4; k++) {
      rr(x, 150 + k * 122, 34, 96, 78, 14)
      x.fillStyle = k === 1 ? '#fff2c2' : '#d9efff'
      x.fill()
      x.stroke()
    }
    rr(x, 40, 30, 84, 150, 12)
    x.fillStyle = '#e8c08e'
    x.fill()
    x.stroke()
    x.strokeStyle = '#ff6b6b'
    x.lineWidth = 12
    x.beginPath()
    x.moveTo(140, 142)
    x.bezierCurveTo(300, 132, 500, 150, 740, 140)
    x.stroke()
    x.fillStyle = '#3b3550'
    x.font = `46px ${FONT}`
    x.textBaseline = 'middle'
    x.fillText('本鲸号', 166, 184)
    x.font = `34px ${FONT}`
    x.fillStyle = '#7a4f2c'
    x.fillText('下一班 · 现在就来', 366, 186)
    // 小鲸鱼涂鸦
    x.strokeStyle = '#3f6fd0'
    x.lineWidth = 6
    x.beginPath()
    x.moveTo(660, 190)
    x.bezierCurveTo(664, 160, 716, 158, 726, 180)
    x.bezierCurveTo(736, 172, 744, 168, 748, 160)
    x.bezierCurveTo(748, 180, 740, 192, 728, 196)
    x.bezierCurveTo(712, 212, 668, 212, 660, 190)
    x.fillStyle = '#9cc4ff'
    x.fill()
    x.stroke()
  })
}

export function routeTex(s: Stage) {
  return s.tex('route', 256, 128, (x, w, h) => {
    rr(x, 4, 4, w - 8, h - 8, 18)
    x.fillStyle = '#fff6df'
    x.fill()
    x.lineWidth = 8
    x.strokeStyle = '#3b3550'
    x.stroke()
    x.fillStyle = '#ff6b6b'
    x.font = `64px ${FONT}`
    x.textAlign = 'center'
    x.textBaseline = 'middle'
    x.fillText('下一班', w / 2, h / 2 + 4)
  })
}

/** 候车亭广告牌里翻出来的“回忆” */
export function photoTex(s: Stage, i: number) {
  return s.tex('photo' + i, 256, 384, (x, w, h) => {
    x.fillStyle = '#fffdf6'
    x.fillRect(0, 0, w, h)
    const g = x.createLinearGradient(0, 16, 0, 320)
    const skies = [
      ['#8fd3ff', '#fff3cf'],
      ['#ffc3a0', '#ffe9c9'],
      ['#a8c8ff', '#ffd9ec'],
      ['#9fe0ff', '#f6ffd9'],
    ][i % 4]
    g.addColorStop(0, skies[0])
    g.addColorStop(1, skies[1])
    x.fillStyle = g
    x.fillRect(16, 16, w - 32, 304)
    x.save()
    x.beginPath()
    x.rect(16, 16, w - 32, 304)
    x.clip()
    circle(x, i % 2 ? 70 : 190, 84, 30)
    x.fillStyle = '#fff6b8'
    x.fill()
    x.fillStyle = ['#8fd694', '#f6b87a', '#9bd0a8', '#a6dd8f'][i % 4]
    x.beginPath()
    x.moveTo(0, 250)
    x.bezierCurveTo(70, 200, 170, 260, 260, 214)
    x.lineTo(260, 330)
    x.lineTo(0, 330)
    x.fill()
    const cols = ['#ff8fa3', '#ffd76a', '#ffffff', '#ffa86b', '#c9a6ff']
    const n = i === 3 ? 30 : 12
    for (let k = 0; k < n; k++) {
      const fx = 24 + hash(k * 3.3 + i) * 208
      const fy = (i === 3 ? 150 : 240) + hash(k * 7.1 + i) * (i === 3 ? 160 : 70)
      const fr = (i === 3 ? 13 : 7) + hash(k * 1.7) * 6
      x.fillStyle = cols[k % 5]
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * TAU
        circle(x, fx + Math.cos(a) * fr * 0.7, fy + Math.sin(a) * fr * 0.7, fr * 0.6)
        x.fill()
      }
      circle(x, fx, fy, fr * 0.45)
      x.fillStyle = '#fff3a8'
      x.fill()
    }
    if (i !== 3) {
      // 两个小小的身影：蓝的和橙的
      circle(x, 104, 214, 15)
      x.fillStyle = '#4f7fe0'
      x.fill()
      rr(x, 92, 226, 24, 30, 8)
      x.fill()
      circle(x, 150, 214, 15)
      x.fillStyle = '#ff8a3d'
      x.fill()
      rr(x, 138, 226, 24, 30, 8)
      x.fill()
      if (i === 0) {
        x.strokeStyle = '#ffffff'
        x.lineWidth = 2
        x.beginPath()
        x.moveTo(160, 226)
        x.lineTo(206, 120)
        x.stroke()
        x.fillStyle = '#ff6b6b'
        x.beginPath()
        x.moveTo(206, 96)
        x.lineTo(226, 122)
        x.lineTo(206, 150)
        x.lineTo(188, 122)
        x.fill()
      } else if (i === 2) {
        x.strokeStyle = '#ffffff'
        x.lineWidth = 2
        x.beginPath()
        x.moveTo(110, 226)
        x.lineTo(96, 130)
        x.stroke()
        circle(x, 96, 108, 24)
        x.fillStyle = '#ff5d5d'
        x.fill()
      }
    }
    x.restore()
  })
}

export function adOffTex(s: Stage) {
  return s.tex('adoff', 128, 192, (x, w, h) => {
    x.fillStyle = '#262d4f'
    x.fillRect(0, 0, w, h)
    x.fillStyle = '#313a63'
    for (let k = 0; k < 6; k++) rr(x, 16, 20 + k * 28, 96 - (k % 3) * 22, 10, 5), x.fill()
  })
}

export function bandaidTex(s: Stage) {
  return s.tex('bandaid', 256, 112, x => {
    rr(x, 8, 20, 240, 72, 36)
    x.fillStyle = '#f3c29b'
    x.fill()
    x.lineWidth = 5
    x.strokeStyle = '#d99f76'
    x.stroke()
    rr(x, 86, 24, 84, 64, 12)
    x.fillStyle = '#ffe8d2'
    x.fill()
    x.fillStyle = '#d99f76'
    for (let a = 0; a < 2; a++) for (let k = 0; k < 6; k++) circle(x, (a ? 190 : 34) + (k % 3) * 16, 46 + Math.floor(k / 3) * 20, 3.2), x.fill()
    x.strokeStyle = '#ff7f8f'
    x.lineWidth = 5
    x.lineCap = 'round'
    x.beginPath()
    x.arc(128, 50, 14, 0.25, Math.PI - 0.25)
    x.stroke()
  })
}

export function glyphTex(s: Stage, ch: string, color: string, glow = '') {
  return s.tex('glyph' + ch + color, 128, 128, x => {
    x.font = `92px ${FONT}`
    x.textAlign = 'center'
    x.textBaseline = 'middle'
    if (glow) {
      x.shadowColor = glow
      x.shadowBlur = 16
    }
    x.fillStyle = color
    x.fillText(ch, 64, 70)
  })
}

export function labelTex(s: Stage, text: string, color = '#ffffff') {
  return s.tex('label' + text + color, 256, 128, x => {
    x.font = `76px ${FONT}`
    x.textAlign = 'center'
    x.textBaseline = 'middle'
    x.fillStyle = color
    x.fillText(text, 128, 68)
  })
}

/* ---------- 签字笔画出来的乌托邦：按进度一笔一笔出现 ---------- */
type Stroke = { p: number[][]; len: number }
const circ = (cx: number, cy: number, r: number, n = 22, a0 = 0, a1 = TAU) => Array.from({ length: n + 1 }, (_, i) => [cx + Math.cos(a0 + ((a1 - a0) * i) / n) * r, cy + Math.sin(a0 + ((a1 - a0) * i) / n) * r])
function flowerStrokes(cx: number, cy: number, k: number) {
  const out: number[][][] = [
    [
      [cx, cy + 86 * k],
      [cx - 4 * k, cy + 40 * k],
      [cx, cy + 16 * k],
    ],
  ]
  for (let i = 0; i < 5; i++) out.push(circ(cx + Math.cos((i / 5) * TAU) * 20 * k, cy + Math.sin((i / 5) * TAU) * 20 * k, 13 * k, 10))
  return out
}
let strokes: Stroke[] | null = null
function utopiaStrokes() {
  if (strokes) return strokes
  const raw: number[][][] = []
  raw.push(circ(512, 520, 130, 40, -1.2, TAU - 1.2)) // 半平米
  // 小路
  raw.push(Array.from({ length: 30 }, (_, i) => [512 + Math.sin(i * 0.42) * 46, 660 + i * 12]))
  // 房子
  raw.push([
    [176, 420],
    [176, 300],
    [336, 300],
    [336, 420],
    [176, 420],
  ])
  raw.push([
    [154, 304],
    [256, 212],
    [358, 304],
  ])
  raw.push([
    [236, 420],
    [236, 350],
    [276, 350],
    [276, 420],
  ])
  raw.push(circ(306, 336, 15, 12))
  // 太阳
  raw.push(circ(850, 150, 54, 26))
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU
    raw.push([
      [850 + Math.cos(a) * 72, 150 + Math.sin(a) * 72],
      [850 + Math.cos(a) * 100, 150 + Math.sin(a) * 100],
    ])
  }
  // 树
  raw.push([
    [770, 470],
    [770, 380],
  ])
  raw.push(circ(770, 330, 62, 26))
  // 公交
  raw.push([
    [430, 250],
    [430, 160],
    [640, 160],
    [640, 250],
    [430, 250],
  ])
  raw.push(circ(476, 256, 20, 14))
  raw.push(circ(596, 256, 20, 14))
  for (let i = 0; i < 3; i++)
    raw.push([
      [452 + i * 62, 180],
      [496 + i * 62, 180],
      [496 + i * 62, 214],
      [452 + i * 62, 214],
      [452 + i * 62, 180],
    ])
  // 花
  for (const [fx, fy, k] of [
    [180, 620, 1.2],
    [300, 760, 1.5],
    [700, 800, 1.6],
    [830, 640, 1.3],
    [900, 860, 1.1],
    [120, 880, 1.2],
  ])
    raw.push(...flowerStrokes(fx, fy, k))
  // 云
  for (const [cx, cy] of [
    [170, 120],
    [520, 70],
  ]) {
    raw.push(circ(cx, cy, 34, 12, Math.PI, TAU))
    raw.push(circ(cx + 46, cy - 12, 40, 12, Math.PI * 1.1, TAU * 1.02))
    raw.push(circ(cx + 96, cy, 30, 12, Math.PI, TAU))
    raw.push([
      [cx - 34, cy],
      [cx + 126, cy],
    ])
  }
  // 两个牵手的小人
  raw.push(circ(650, 560, 20, 14))
  raw.push([
    [650, 580],
    [650, 640],
  ])
  raw.push(circ(720, 560, 20, 14))
  raw.push([
    [720, 580],
    [720, 640],
  ])
  raw.push([
    [650, 604],
    [720, 604],
  ])
  strokes = raw.map(p => {
    let len = 0
    for (let i = 1; i < p.length; i++) len += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])
    return { p, len }
  })
  return strokes
}
const utopiaKeys = new WeakMap<Stage, string>()
export function utopiaTex(s: Stage, progress: number, color = '#fff1cf') {
  const d = s.dyn('utopia', 1024, 1024)
  const key = clamp(progress).toFixed(3) + color
  if (key === utopiaKeys.get(s)) return d.tex
  utopiaKeys.set(s, key)
  const x = d.ctx
  x.clearRect(0, 0, 1024, 1024)
  x.lineCap = 'round'
  x.lineJoin = 'round'
  x.strokeStyle = color
  x.shadowColor = '#ffc46b'
  x.shadowBlur = 14
  x.lineWidth = 9
  const list = utopiaStrokes()
  const total = list.reduce((a, b) => a + b.len, 0)
  let budget = clamp(progress) * total
  for (const st of list) {
    if (budget <= 0) break
    x.beginPath()
    x.moveTo(st.p[0][0], st.p[0][1])
    let left = Math.min(budget, st.len)
    for (let i = 1; i < st.p.length && left > 0; i++) {
      const seg = Math.hypot(st.p[i][0] - st.p[i - 1][0], st.p[i][1] - st.p[i - 1][1])
      const k = Math.min(1, left / seg)
      x.lineTo(st.p[i - 1][0] + (st.p[i][0] - st.p[i - 1][0]) * k, st.p[i - 1][1] + (st.p[i][1] - st.p[i - 1][1]) * k)
      left -= seg
    }
    x.stroke()
    budget -= st.len
  }
  d.tex.needsUpdate = true
  return d.tex
}

/* =====================================================================
 * 软 3D 道具
 * ===================================================================== */
export function lampPost(s: Stage, x: number, z: number, warm = 0, on = 1, h = 3.3, y = 0) {
  const c = lerpC('#e6eeff', '#ffc777', warm)
  s.m('cyl', '#3a4570', x, y + h / 2, z, 0.1, h, 0.1)
  s.m('rbox', '#3a4570', x + 0.28, y + h, z, 0.78, 0.1, 0.16)
  s.m('rbox', c, x + 0.5, y + h - 0.09, z, 0.38, 0.1, 0.22, { e: on })
  const g = lerpC('#dfe8ff', '#ff9a3a', warm)
  s.glow(x + 0.5, y + h - 0.14, z, 1.7 * on, g, 0.72)
  s.beam(x + 0.5, y + h - 0.05, z, x + 0.5, y, z, 1.5, g, (0.12 + 0.08 * warm) * on)
  s.spot(x + 0.5, y, z, 3.6, g, (0.3 + 0.12 * warm) * on)
}

export function bench(s: Stage, x: number, y: number, z: number, w = 2.2, c: C = '#7d86ad') {
  s.m('rbox', c, x, y + 0.42, z, w, 0.09, 0.5)
  s.m('rbox', c, x, y + 0.8, z - 0.24, w, 0.3, 0.07)
  s.m('rbox', '#4a5580', x - w * 0.4, y + 0.2, z, 0.08, 0.4, 0.42)
  s.m('rbox', '#4a5580', x + w * 0.4, y + 0.2, z, 0.08, 0.4, 0.42)
}

export type Panel = { front: THREE.Texture; back: THREE.Texture; ry: number; lit: number }
/** 候车亭：三块会翻面的广告牌 + 点阵屏 */
export function shelter(s: Stage, x: number, z: number, panels: Panel[], led: THREE.Texture) {
  s.m('rbox', '#56638f', x, 2.78, z, 4.8, 0.14, 1.8)
  s.m('rbox', '#7480ad', x, 2.69, z + 0.86, 4.8, 0.1, 0.12)
  for (const dx of [-2.25, 2.25]) s.m('cyl', '#3d4873', x + dx, 1.38, z - 0.62, 0.11, 2.76, 0.11)
  s.m('box', '#a9bbec', x, 1.5, z - 0.72, 4.4, 2.3, 0.04, { o: 0.14 })
  panels.forEach((p, i) => {
    const px = x - 1.42 + i * 1.42
    const pz = z - 0.6
    s.m('rbox', '#2b345b', px, 1.6, pz, 1.2, 1.74, 0.1, { ry: p.ry })
    const nx = Math.sin(p.ry) * 0.058
    const nz = Math.cos(p.ry) * 0.058
    const dim = lerpC('#6a7396', '#ffffff', p.lit)
    s.pic(p.front, px + nx, 1.6, pz + nz, 1.06, 1.6, { ry: p.ry, c: dim })
    s.pic(p.back, px - nx, 1.6, pz - nz, 1.06, 1.6, { ry: p.ry + Math.PI, c: dim })
    if (p.lit > 0.05) s.glow(px, 1.6, pz + 0.3, 2.6, '#ffe2b0', 0.2 * p.lit)
  })
  bench(s, x, 0, z, 3.6)
  s.m('rbox', '#161a30', x + 1.25, 2.44, z + 0.8, 1.96, 0.5, 0.1)
  s.pic(led, x + 1.25, 2.44, z + 0.856, 1.84, 0.42)
}

export function signPole(s: Stage, x: number, z: number) {
  s.m('cyl', '#3d4873', x, 1.2, z, 0.08, 2.4, 0.08)
  s.pic(stopSignTex(s), x, 2.5, z + 0.02, 0.86, 0.86)
  s.m('cyl', '#3d4873', x, 0.04, z, 0.4, 0.08, 0.4)
}

export function vending(s: Stage, x: number, z: number, on = 1) {
  s.m('rbox', '#d9e2f8', x, 0.98, z, 1.05, 1.96, 0.72, { e: 0.22 * on })
  s.m('rbox', '#bccbf7', x - 0.1, 1.24, z + 0.37, 0.68, 1.16, 0.03, { e: 0.85 * on })
  const cols = ['#ff9aa8', '#ffd98a', '#9fe3c0', '#a8c6ff']
  for (let i = 0; i < 9; i++) s.m('rbox', cols[i % 4], x - 0.3 + (i % 3) * 0.2, 0.92 + Math.floor(i / 3) * 0.34, z + 0.39, 0.12, 0.2, 0.04, { e: 0.5 * on })
  s.m('rbox', '#33406d', x + 0.37, 1.1, z + 0.37, 0.14, 0.5, 0.03)
  s.m('rbox', '#33406d', x - 0.1, 0.4, z + 0.37, 0.6, 0.18, 0.03)
  s.glow(x, 1.2, z + 0.6, 3 * on, '#bcd0ff', 0.3)
  s.spot(x, 0, z + 0.9, 2.6, '#bcd0ff', 0.22 * on)
}

/** 纸飞机：朝 (dx,dy,dz) 飞 */
export function plane(s: Stage, x: number, y: number, z: number, dx: number, dy: number, dz: number, size = 0.34, glow = 0.6, c: C = '#fffaf0', roll = 0) {
  const l = Math.hypot(dx, dy, dz) || 1
  const ry = Math.atan2(dx, dz)
  const rx = -Math.asin(clamp(dy / l, -1, 1))
  s.m('dart', c, x, y, z, size, size, size, { rx, ry, rz: roll + Math.sin(s.t * 5 + x * 3) * 0.16, ds: true, e: 0.8 })
  if (glow > 0) s.glow(x, y, z, size * 3.4, '#ffd89a', glow * 0.5)
}

export type V3 = [number, number, number]
/** 沿弧线飞行的纸飞机，带一小段暖色尾迹 */
export function flight(s: Stage, u: number, a: V3, b: V3, lift = 1, size = 0.34, glow = 0.7, trail = 5) {
  if (u <= 0 || u >= 1) return null
  const pos = (v: number): V3 => {
    const w = Math.sin(v * 9 + a[0]) * 0.07
    return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v + arc(v) * lift + w, a[2] + (b[2] - a[2]) * v]
  }
  const p = pos(u)
  const q = pos(Math.min(1, u + 0.02))
  plane(s, p[0], p[1], p[2], q[0] - p[0], q[1] - p[1], q[2] - p[2], size, glow)
  for (let k = 1; k <= trail; k++) {
    const v = u - k * 0.028
    if (v <= 0) break
    const t = pos(v)
    s.glow(t[0], t[1], t[2], size * (1.5 - k * 0.16), '#ffd089', 0.34 * glow * (1 - k / (trail + 1)))
  }
  return p
}

export function sheet(s: Stage, tex: THREE.Texture, x: number, y: number, z: number, size: number, rx = 0, ry = 0, rz = 0, c: C = '#ffffff') {
  s.pic(tex, x, y, z, size * 0.75, size, { rx, ry, rz, c })
}

export function paperBall(s: Stage, x: number, y: number, z: number, size = 0.16, rot = 0) {
  s.m('ico', '#f1eee6', x, y, z, size, size, size, { rx: rot, ry: rot * 1.7, e: 0.3 })
}

export function balloon(s: Stage, x: number, y: number, z: number, ax: number, ay: number, az: number, size = 1, c: C = '#ff5d5d') {
  s.m('sph', c, x, y, z, 0.46 * size, 0.56 * size, 0.46 * size, { e: 0.4 })
  s.m('cone', c, x, y - 0.31 * size, z, 0.1 * size, 0.1 * size, 0.1 * size, { e: 0.3 })
  s.m('sph', '#ffffff', x - 0.1 * size, y + 0.13 * size, z + 0.17 * size, 0.09 * size, 0.14 * size, 0.05 * size, { basic: true, o: 0.75 })
  const mx = (x + ax) / 2 + 0.06
  const my = (y - 0.34 * size + ay) / 2 - 0.04
  const mz = (z + az) / 2
  s.rod('#f1eefc', x, y - 0.34 * size, z, mx, my, mz, 0.008, { basic: true })
  s.rod('#f1eefc', mx, my, mz, ax, ay, az, 0.008, { basic: true })
}

export function flowerHead(s: Stage, x: number, y: number, z: number, size: number, c: C, rot = 0) {
  if (size <= 0.001) return
  for (let i = 0; i < 5; i++) {
    const a = rot + (i / 5) * TAU
    s.m('sph', c, x + Math.cos(a) * size * 0.36, y + Math.sin(a) * size * 0.36, z, size * 0.46, size * 0.46, size * 0.2, { e: 0.4 })
  }
  s.m('sph', '#ffd76a', x, y, z + size * 0.06, size * 0.36, size * 0.36, size * 0.24, { e: 0.55 })
}

export function flower(s: Stage, x: number, y: number, z: number, size: number, c: C, grow: number) {
  if (grow <= 0) return
  const g = clamp(grow)
  const h = size * 1.5 * g
  s.rod('#6fbf73', x, y, z, x + size * 0.04, y + h, z, size * 0.035)
  const ls = size * 0.42 * g
  s.m('sph', '#86d18a', x - size * 0.2, y + h * 0.45, z, ls, ls * 0.34, ls * 0.6, { rz: 0.55 })
  s.m('sph', '#86d18a', x + size * 0.22, y + h * 0.62, z, ls, ls * 0.34, ls * 0.6, { rz: -0.55 })
  flowerHead(s, x + size * 0.04, y + h + size * 0.08, z, size * 0.9 * backOut(clamp(g * 1.6 - 0.5)), c, s.t * 0.3 + x)
}

export function pot(s: Stage, x: number, y: number, z: number, grow: number, bloom: number, k = 1) {
  s.m('cyl', '#d98f68', x, y + 0.14 * k, z, 0.36 * k, 0.28 * k, 0.36 * k)
  s.m('cyl', '#e9a682', x, y + 0.29 * k, z, 0.43 * k, 0.06 * k, 0.43 * k)
  s.m('cyl', '#5a4038', x, y + 0.318 * k, z, 0.35 * k, 0.02 * k, 0.35 * k)
  if (grow <= 0) return
  const g = clamp(grow)
  const h = 0.52 * k * g
  const base = y + 0.32 * k
  s.rod('#6fbf73', x, base, z, x + 0.02 * k, base + h, z, 0.02 * k)
  const ls = 0.2 * k * Math.min(1, g * 1.6)
  s.m('sph', '#86d18a', x - 0.1 * k, base + h * 0.5, z, ls, ls * 0.34, ls * 0.6, { rz: 0.55 })
  s.m('sph', '#86d18a', x + 0.11 * k, base + h * 0.72, z, ls, ls * 0.34, ls * 0.6, { rz: -0.55 })
  if (bloom > 0) flowerHead(s, x + 0.02 * k, base + h + 0.05 * k, z, 0.34 * k * backOut(bloom), '#ff8fa3', s.t * 0.25)
  else s.m('sph', '#9bdc9f', x + 0.02 * k, base + h + 0.02 * k, z, 0.08 * k, 0.11 * k, 0.08 * k)
}

export function bowl(s: Stage, x: number, y: number, z: number, k = 1) {
  s.m('dome', '#eef4ff', x, y + 0.17 * k, z, 0.5 * k, 0.34 * k, 0.5 * k, { rx: Math.PI, ds: true, e: 0.15 })
  s.m('cyl', '#7fa6f0', x, y + 0.165 * k, z, 0.51 * k, 0.03 * k, 0.51 * k)
  s.m('sph', '#ffffff', x, y + 0.18 * k, z, 0.42 * k, 0.2 * k, 0.42 * k, { e: 0.35 })
}

export function onigiri(s: Stage, x: number, y: number, z: number, k = 1) {
  s.m('rbox', '#ffffff', x, y + 0.13 * k, z, 0.3 * k, 0.26 * k, 0.17 * k, { e: 0.4 })
  s.m('rbox', '#2a3350', x, y + 0.07 * k, z + 0.012 * k, 0.2 * k, 0.13 * k, 0.18 * k)
}

/** 本鲸做的纸箱公交 */
export function cardBus(s: Stage, x: number, y: number, z: number, dir: 1 | -1, lights = 1, tilt = 0) {
  const L = 2.5
  const H = 0.54
  const D = 0.96
  const cy = y + 0.43
  s.m('box', '#c99d6b', x, cy, z + D / 2, L, H, 0.04, { rz: tilt })
  s.pic(busSideTex(s), x, cy, z + D / 2 + 0.026, L, H, { rz: tilt })
  s.m('box', '#b58a5b', x, cy, z - D / 2, L, H, 0.04, { rz: tilt })
  s.m('box', '#c1935f', x - L / 2, cy, z, 0.04, H, D, { rz: tilt })
  s.m('box', '#c1935f', x + L / 2, cy, z, 0.04, H, D, { rz: tilt })
  for (const dx of [-0.78, 0.78]) {
    s.m('cyl', '#f7f2e8', x + dx, y + 0.22, z + D / 2 + 0.07, 0.44, 0.04, 0.44, { rx: Math.PI / 2, e: 0.2 })
    s.m('cyl', '#3b3550', x + dx, y + 0.22, z + D / 2 + 0.1, 0.12, 0.03, 0.12, { rx: Math.PI / 2 })
  }
  const fx = x + dir * (L / 2 + 0.05)
  for (const dz of [-0.26, 0.26]) {
    s.m('cyl', '#ffe9b0', fx, cy + 0.06, z + dz, 0.17, 0.08, 0.17, { rz: Math.PI / 2, e: lights })
    s.glow(fx + dir * 0.12, cy + 0.06, z + dz, 1.4 * lights, '#ffd27a', 0.75)
  }
  s.beam(fx, cy + 0.06, z, fx + dir * 5.5, y + 0.05, z, 1.3, '#ffd27a', 0.14 * lights)
  const sx = x + dir * (L / 2 - 0.35)
  s.rod('#b58a5b', sx, cy + 0.2, z - D / 2, sx, cy + 1.3, z - D / 2, 0.022)
  s.pic(routeTex(s), sx, cy + 1.48, z - D / 2 + 0.02, 0.84, 0.42)
}

/** 用画稿糊成的伞。open 0..1 */
export function umbrella(s: Stage, x: number, y: number, z: number, open: number, lit = 0) {
  const top = y + 1.3
  s.rod('#8a6f5a', x, y, z, x, top, z, 0.022)
  const w = 0.25 + 2.5 * backOut(open)
  const hh = 1.5 - 0.75 * clamp(open)
  s.m('dome', lerpC('#e9d8b4', '#fff0cf', lit), x, top - hh * 0.5 + 0.02, z, w, hh, w, { ds: true, e: 0.16 + lit * 0.3 })
  s.m('sph', '#ff8fa3', x, top + 0.04, z, 0.09, 0.09, 0.09, { e: 0.4 })
  if (open > 0.6) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU + 0.3
      s.pic(sketchTex(s, i, true), x + Math.cos(a) * w * 0.3, top - hh * 0.22, z + Math.sin(a) * w * 0.3, 0.3, 0.4, { rx: -Math.PI / 2 + 0.5, ry: -a + Math.PI / 2, c: '#fff4de' })
    }
  }
}

/** 订起来的画稿本 */
export function book(s: Stage, x: number, y: number, z: number, k = 1, ry = 0) {
  s.m('rbox', '#fff7e6', x, y, z, 0.5 * k, 0.1 * k, 0.66 * k, { ry, e: 0.3 })
  s.m('box', '#ff8fa3', x, y + 0.052 * k, z, 0.1 * k, 0.012 * k, 0.67 * k, { ry, e: 0.3 })
  s.m('box', '#8fc7ff', x, y + 0.054 * k, z, 0.51 * k, 0.012 * k, 0.09 * k, { ry, e: 0.3 })
}

/** 本鲸抱着的一摞画稿 */
export function stack(s: Stage, x: number, y: number, z: number, n: number, wob = 0) {
  for (let i = 0; i < n; i++) s.m('box', i % 2 ? '#fffaf0' : '#efeade', x + Math.sin(wob + i * 0.6) * 0.012 * i, y + i * 0.034, z, 0.42, 0.028, 0.56, { ry: hash(i * 3.1) * 0.6 - 0.3, e: 0.3 })
}

export function cloud(s: Stage, x: number, y: number, z: number, k: number, c: C = '#ffffff', e = 0.5) {
  s.m('sph', c, x, y, z, 1.1 * k, 0.7 * k, 0.8 * k, { e })
  s.m('sph', c, x - 0.6 * k, y - 0.08 * k, z, 0.8 * k, 0.55 * k, 0.6 * k, { e })
  s.m('sph', c, x + 0.62 * k, y - 0.1 * k, z, 0.9 * k, 0.56 * k, 0.6 * k, { e })
  s.m('sph', c, x + 0.15 * k, y + 0.22 * k, z - 0.1 * k, 0.7 * k, 0.6 * k, 0.6 * k, { e })
}

/** 夜风：被吹成细线的光 */
export function wind(s: Stage, cx: number, cy: number, cz: number, n = 10, spread = 8, dir = -1, a = 0.3) {
  for (let i = 0; i < n; i++) {
    const ph = (s.t * 0.34 * (0.7 + hash(i)) + hash(i * 3.3)) % 1
    const x = cx - dir * (ph - 0.5) * spread * 2
    const y = cy + hash(i * 5.1) * 2.8 + Math.sin(ph * 6 + i) * 0.12
    const z = cz + (hash(i * 9.7) - 0.5) * 3.2
    const k = Math.sin(ph * Math.PI)
    s.m('box', '#cfe0ff', x, y, z, 0.3 + 1.7 * k, 0.014, 0.014, { add: true, o: a * k })
  }
}

/** 朝向镜头的小符号（♪ ! z …） */
export function glyph(s: Stage, ch: string, x: number, y: number, z: number, size: number, color = '#fff3d0', a = 1, rz = 0) {
  if (a <= 0.01) return
  s.pic(glyphTex(s, ch, color, color), x, y, z, size, size, { bb: true, t: true, o: a, rz })
}

/** 一小簇闪光 */
export function sparkle(s: Stage, x: number, y: number, z: number, u: number, color: C = '#fff0c0', n = 6, r = 0.5) {
  if (u <= 0 || u >= 1) return
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + hash(i) * 0.8
    const d = r * easeOutLocal(u)
    s.glow(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8 + u * 0.15, z, 0.22 * (1 - u) + 0.05, color, 1 - u)
  }
  s.glow(x, y, z, 1.2 * (1 - u), color, 0.6 * (1 - u))
}
const easeOutLocal = (x: number) => 1 - Math.pow(1 - x, 3)
