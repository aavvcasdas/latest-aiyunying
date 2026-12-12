import { alpha, box, line, max, min, mist, mod, oval, poly, ramp, random, round, sin, turn, type Pen } from './paint'
import { bench, cables, fence } from './pier'
import { watch } from './props'
import { light, type Light } from './sky'
import type { Stage } from './stage'

const iron = '#171830', steel = '#303254', black = '#111229'
function sign(g: Pen, x: number, y: number) {
  box(g, x - 39, y - 23, 79, 23, steel)
  for (const u of [-26, 25]) box(g, x + u, y - 49, 2, 31, iron)
  box(g, x - 40, y - 21, 81, 35, iron)
  box(g, x - 38, y - 19, 77, 31, '#ffe5bb')
  box(g, x - 37, y + 1, 74, 8, '#34848b')
  box(g, x - 33, y + 4, 63, 1, '#fff2d6')
  poly(g, [x + 26, y + 2, x + 32, y + 4.55, x + 26, y + 7], '#fff2d6')
  g.fillStyle = '#242440'
  g.textAlign = 'center'
  g.font = '15px Song'
  g.fillText('鲸 湾', x, y - 2)
}

function stationRoof(g: Pen, mood: Light) {
  const p = light[mood]
  g.translate(144, 86)
  const lit = mood === 'noon' ? '#f6faf8' : '#ffd695'
  box(g, -144, -86, 928, 114, ramp(g, -36, 62, black, iron, '#34233d'))
  for (let i = -8; i <= 8; i++) {
    const u = i * 64 + 320
    poly(g, [u, 36, u + 10, 36, u + 10 + (u - 320) * .34, -70, u + (u - 320) * .34, -70], black)
    box(g, u, 0, 4, 42, iron)
  }
  box(g, -144, 21, 928, 5, '#423651')
  box(g, -144, 26, 928, 11, black)
  box(g, -144, 35, 928, 2, p.coast[2])
  for (const x of [55, 585]) {
    box(g, x - 6, 36, 12, 229, iron)
    box(g, x + 3, 36, 2, 213, p.coast[2])
    box(g, x - 10, 235, 20, 31, steel)
    box(g, x - 13, 264, 26, 3, black)
    for (const d of [-1, 1]) {
      line(g, x, 81, x + d * 59, 30, iron, 5)
      line(g, x, 88, x + d * 63, 33, p.coast[2])
    }
    box(g, x - 8, 80, 17, 4, '#514059')
    box(g, x - 8, 155, 17, 2, '#64536d')
    box(g, x - 6, 130, 13, 23, '#d3b999')
    box(g, x - 4, 135, 9, 9, '#a0465b')
    box(g, x - 4, 146, 9, 1, '#7f6668')
  }
  for (const x of [200, 439]) {
    box(g, x - 56, 36, 112, 6, iron)
    box(g, x - 52, 39, 104, 3, lit)
    mist(g, x, 41, 83, lit + '88', 9)
  }
  sign(g, 136, 79)
  box(g, 501, 30, 5, 41, iron)
}

function platformFloor(g: Pen, mood: Light) {
  const p = light[mood], r = random(923)
  g.translate(144, -252)
  box(g, -144, 253, 928, 218, ramp(g, 253, 105, p.sea[2], p.coast[3], iron))
  for (let i = 0; i < 6; i++) {
    const y = 254 + (i * 9) + i * i * 4
    box(g, -144, y, 928, 1, iron + 'ae')
    box(g, -144, y + 1, 928, 1, p.coast[1] + '77')
  }
  for (let i = -8; i < 9; i++) {
    line(g, 320 + i * 62, 254, 320 + i * 132, 408, iron + '9b')
  }
  box(g, -144, 257, 928, 2, '#f3afb5')
  box(g, -144, 261, 928, 8, '#c8774d')
  for (let i = 0; i < 184; i++) {
    box(g, -143 + i * 5, 262, 3, 2, '#ffd684')
    box(g, -141 + i * 5, 265, 3, 2, '#edaf6e')
  }
  for (let i = 0; i < 610; i++) {
    box(g, r() * 925 - 144, r() * 127 + 270, 1 + r() * 22, 1, p.coast[0] + '3b')
  }
  for (const x of [70, 570]) mist(g, x, 270, 67, '#ffd19a40', 140)
}

export function station(s: Stage, mood: Light, seats = false, hour: number | null = 5.74) {
  s.layer(-233, g => {
    cables(g, 30, 102, .68)
    cables(g, 626, 83, .81, true)
    fence(g, mood, 33, 253, 33)
  })
  s.put(s.asset('pave-' + mood, 928, 220, g => platformFloor(g, mood)), -144, 252, 0)
  s.put(s.asset('roof-' + mood, 928, 365, g => stationRoof(g, mood)), -144, -86, -81)
  s.layer(-74, g => {
    if (hour !== null) watch(g, 503, 79, 25, hour + s.t / 3600)
    if (seats) bench(g, 311, 279, 219)
  }, 1, [168, 39, 390, 256])
}

const carWidth = 456
const teal = '#23536a', tBlue = '#327382', band = '#bb644b', biscuit = '#f0bd92'
function wall(g: Pen) {
  g.translate(carWidth / 2, 0)
  box(g, -228, 17, 456, 213, black)
  box(g, -223, 13, 446, 210, '#26304b')
  box(g, -219, 1, 438, 23, '#2d3b58')
  box(g, -221, 8, 442, 13, '#6a657a')
  box(g, -221, 12, 442, 2, '#938492')
  box(g, -224, 20, 448, 195, teal)
  box(g, -223, 22, 446, 135, ramp(g, 23, 135, '#ba827d', '#ffc997', '#fff0be'))
  box(g, -225, 20, 450, 4, '#262a4a')
  box(g, -223, 146, 446, 7, band)
  box(g, -224, 153, 448, 2, '#56415a')
  box(g, -223, 157, 446, 28, tBlue)
  box(g, -223, 189, 446, 4, '#1c3955')
  box(g, -223, 194, 446, 2, '#4b7981')
  box(g, -222, 203, 444, 2, '#3e4765')
  box(g, -222, 214, 444, 6, '#1e243c')
  for (const x of [-144, 144]) {
    box(g, x - 66, 41, 132, 89, '#493b48')
    box(g, x - 68, 46, 136, 79, '#493b48')
    box(g, x - 64, 44, 128, 82, '#2f3e58')
    box(g, x - 62, 46, 124, 78, ramp(g, 46, 76, '#ffde93','#ffc588','#a76670'))
    box(g, x - 62, 46, 124, 7, '#fff9d3')
    box(g, x - 62, 63, 124, 61, '#64677d')
    box(g, x - 62, 64, 124, 58, ramp(g, 64, 61, '#526282', '#bc8998'))
    box(g, x - 62, 108, 124, 16, '#61415c')
    box(g, x - 62, 107, 124, 2, '#915663')
    for (let j = 0; j < 5; j++) {
      const u = x + j * 24 - 46
      line(g, u, 53, u, 68, steel)
      oval(g, u, 72, 5, 5, '#ffdca8')
      oval(g, u, 72, 3, 3, '#756379')
    }
    poly(g, [x - 55, 46, x - 39, 46, x + 4, 124, x - 11, 124], '#fff8cb3d')
    poly(g, [x + 1, 46, x + 7, 46, x + 54, 124, x + 48, 124], '#fffbeb2e')
    box(g, x - 2, 43, 5, 85, '#3c4158')
    box(g, x - 1, 43, 1, 85, '#bfa394')
    box(g, x - 67, 130, 134, 2, '#d58166')
    box(g, x - 53, 167, 24, 7, '#a6a9a3')
    box(g, x - 52, 168, 22, 5, '#35485e')
    for (let i = 0; i < 5; i++) box(g, x - 50 + i * 4, 169, 2, 3, '#ffe3ad')
    box(g, x - 27, 220, 55, 15, black)
    for (const dx of [-35, 35]) oval(g, x + dx, 221, 14, 14, '#1f1d32')
  }
  box(g, -65, 30, 130, 188, '#1b2539')
  box(g, -61, 35, 122, 176, ramp(g, 38, 170, '#ffdd9c', '#916274', '#55364e'))
  box(g, -61, 45, 122, 6, '#fff3b0')
  box(g, -42, 58, 84, 122, '#68556b')
  box(g, -40, 60, 80, 118, '#c58179')
  for (const x of [-21, 21]) {
    box(g, x - 15, 69, 30, 63, '#29344d')
    box(g, x - 13, 71, 26, 59, ramp(g, 71, 59, '#3f5781','#efb1a3'))
  }
  box(g, -61, 186, 122, 26, '#806072')
  box(g, -61, 207, 122, 4, '#ffce87')
  box(g, -61, 217, 122, 6, '#151a30')
}

function doorPanel(g: Pen, x: number, d: number) {
  g.save()
  g.translate(round(x), 0)
  g.scale(d, 1)
  box(g, 0, 31, 63, 181, '#161c32')
  box(g, 2, 33, 58, 177, teal)
  box(g, 2, 34, 58, 112, biscuit)
  box(g, 2, 146, 58, 6, band)
  box(g, 4, 156, 54, 52, tBlue)
  box(g, 7, 43, 47, 88, '#514350')
  box(g, 9, 45, 43, 84, ramp(g, 45, 85, '#514876','#ba9097'))
  poly(g, [9, 54, 9, 45, 27, 45, 52, 91, 52, 119], '#fff1da4d')
  box(g, 6, 140, 6, 6, '#974348')
  box(g, 1, 38, 1, 172, '#ffdbc9')
  g.restore()
}

export function train(s: Stage, center: number, openness: number, rider?: (g: Pen) => void) {
  const body = s.asset('rail-car', carWidth, 235, wall)
  const delta = mod(center + 136, carWidth) - 136
  for (let x = delta - carWidth; x < 1090; x += carWidth) {
    if (x > -388) s.put(body, x - 228, 28, -21)
  }
  s.layer(-21, g => {
    g.translate(0, 28)
    for (let x = delta - carWidth; x < 1090; x += carWidth) {
      if (x < -266 || x > 871) continue
      const featured = Math.abs(center - x) < 1
      const open = featured ? openness : 0
      g.save()
      g.beginPath()
      g.rect(x - 62, 31, 124, 183)
      g.clip()
      if (rider && featured) {
        g.save()
        g.translate(0, -28)
        rider(g)
        g.restore()
      }
      for (const d of [-1, 1]) doorPanel(g, x + 63 * open * d, d)
      g.restore()
      mist(g, x + 151, 73, 87, '#ffd7655e', 38)
    }
  }, 1, [-144, 34, 928, 218])
}

function carriage(g: Pen, night: boolean) {
  g.translate(144, 80)
  const red = night ? '#4c365e' : '#914153'
  const blue = night ? '#25234b' : '#29475d'
  const high = night ? '#74629a' : '#ca7981'
  const cream = night ? '#625579' : '#dcb19a'
  box(g, -144, -80, 928, 520, ramp(g, 0, 309, cream, blue, iron))
  for (const [left, w] of [[-237, 272],[71, 498],[605, 320]]) {
    box(g, left - 6, 42, w + 12, 185, iron)
    box(g, left - 2, 38, w + 4, 193, iron)
    box(g, left - 4, 42, w + 8, 185, high)
    box(g, left - 2, 41, w + 4, 187, steel)
    g.clearRect(left + 1, 44, w - 2, 181)
    box(g, left, 224, w, 5, '#665779')
    box(g, left - 7, 230, w + 14, 3, cream)
    box(g, left, 81, w, 6, '#27314e')
    box(g, left, 82, w, 1, cream)
    for (let i = 0; i < 4; i++) {
      const x = left + (i < 2 ? 14 : 251) + i * 16
      poly(g, [x, 44, x + 9, 44, x + 109, 224, x + 101, 224], '#fffbea1c')
    }
  }
  box(g, -144, -80, 928, 98, ramp(g, -60, 80, black, blue))
  box(g, -144, 6, 928, 4, iron)
  box(g, -144, 16, 928, 5, iron)
  for (const x of [66, 479]) {
    box(g, x, 5, 147, 7, '#fff2c4')
    box(g, x, 5, 147, 1, '#f8916f')
    mist(g, x + 65, 10, 119, '#ffce8a66', 42)
  }
  for (let i = -2; i < 10; i++) {
    const x = 89 * i
    box(g, x, 239, 85, 44, red)
    box(g, x + 2, 239, 82, 2, high)
    box(g, x + 2, 242, 79, 1, '#ffe0d344')
    box(g, x + 4, 247, 2, 29, '#ffcfb320')
    box(g, x, 283, 85, 13, ramp(g, 283, 14, '#ad6072', red))
    box(g, x, 295, 85, 9, red)
    box(g, x, 296, 85, 1, high)
  }
  box(g, -144, 306, 928, 20, black)
  box(g, -144, 327, 928, 156, ramp(g, 328, 69, iron, blue, black))
}

export function cabin(s: Stage, night = false, speed = 1) {
  const t = s.t
  s.layer(-240, g => {
    const x = 770 - mod(t * 291 * speed, 922)
    for (const j of [-319, 0, 361, 712]) {
      const xx = mod(x + j + 200, 1120) - 200
      box(g, xx, -52, 8, 321, '#161934')
      box(g, xx + 6, -50, 2, 320, '#875579')
      line(g, xx - 8, 62, xx + 18, 130, iron, 4)
    }
    line(g, -144, 182, 800, 196, '#1d1c34', 2)
  }, .78)
  s.put(s.asset('cabin-' + night, 928, 520, g => carriage(g, night)), -144, -80, -42)
  s.layer(-40, g => {
    for (let i = -1; i < 10; i++) {
      turn(g, 37 + 76 * i, 20, .127 * sin(t * 3.6 + i * .17), () => {
        box(g, -2, 0, 4, 21, iron)
        box(g, -1, 1, 1, 18, '#aa8185')
        box(g, -4, 18, 8, 5, '#51394d')
        line(g, -2, 21, -10, 33, '#ffe5b3', 3)
        line(g, 0, 21, 8, 33, '#ffe5b3', 3)
        box(g, -10, 33, 21, 3, '#ffdfad')
      })
    }
  }, 1, [-144, 0, 928, 100])
}

export function glass(s: Stage, rain = false) {
  const t = s.t
  s.layer(56, g => {
    const l = -100 + mod(t * 145, 1090)
    mist(g, l, 150, 90, '#ffae603d', 264)
    mist(g, 700 - l, 149, 132, '#e39dff29', 218)
    if (!rain) return
    const r = random(924)
    for (let i = 0; i < 125; i++) {
      const m = r(), x = 75 + r() * 479, y = 45 + mod(t * 24 * m + r() * 166, 173)
      const h = min(y - 45, m * 26)
      alpha(g, max(.2, m * .9), () => {
        line(g, x + h * .12, y - h, x, y, '#97bced69')
        oval(g, x + 1, y, m * 2, m * 3, '#d7f7ffaa')
        box(g, x, y + 1, 1, 1, '#fffddb')
      })
    }
  })
}