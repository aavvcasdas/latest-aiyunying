import { abs, alpha, box, cos, ease, floor, hash, line, max, min, mist, mix, mod, oval, poly, random, round, sat, sin, sparkle, TAU, type Pen } from './paint'
import { Stage } from './stage'

export const light = {
  sunset: {
    sky: ['#090c36','#242054','#292f72','#484a9c','#856bb9','#e894b0','#ffb184','#ffd687','#fff4b2'],
    cloud: ['#3f3978','#574886','#784f92','#aa6297','#dc7198','#f78992','#ffa07b','#ffd08f','#fff3c3'],
    sea: ['#ffbf92','#e8839c','#915798','#4e4387','#252e56','#171a37'],
    coast: ['#d98295','#a65983','#613973','#382955','#1d1d42'], sun: '#fffdd8', aura: '#ffad4b', x: 320, y: 184, radius: 24, stars: 1,
  },
  noon: {
    sky: ['#182e80','#1f60be','#228ddb','#42b6ec','#6dd9f7','#99e8fb','#c8efff','#e0faff','#fffddf'],
    cloud: ['#4072c4','#629dda','#95caf4','#b0dafa','#c5eeff','#ddf8ff','#f7feff','#fffdfc','#ffffff'],
    sea: ['#56cbd6','#209ecb','#0c7dc2','#1274ac','#195397','#224682'],
    coast: ['#98c4d5','#609fbb','#356e95','#245478','#143753'], sun: '#ffffed', aura: '#fffeee', x: 404, y: 52, radius: 18, stars: 0,
  },
  dark: {
    sky: ['#03041d','#080c2e','#0c1540','#182862','#293783','#5455a8','#8c69bb','#c081b9','#ef99a5'],
    cloud: ['#111638','#191b4d','#25215d','#302e73','#524184','#6a5397','#8264af','#ac84ce','#efa7ce'],
    sea: ['#a378bd','#57579a','#303577','#192457','#121539','#0b1232'],
    coast: ['#865fa2','#523c86','#292056','#171437','#0d0f28'], sun: '#fffad9', aura: '#9ecbff', x: 455, y: 68, radius: 18, stars: 1.7,
  },
  dream: {
    sky: ['#101444','#231553','#412276','#633eaa','#9b65ce','#c786d6','#f0a0d1','#ffccbb','#fff6dc'],
    cloud: ['#38266b','#54328b','#7044a0','#895cc0','#ab7cdd','#ca93e5','#edaff6','#ffdded','#fff5e9'],
    sea: ['#f093ed','#965da4','#4f3881','#302465','#191238','#090824'],
    coast: ['#db8fca','#8852ab','#65378d','#361e72','#22114c'], sun: '#ffffdc', aura: '#ffbeed', x: 211, y: 91, radius: 35, stars: 2,
  },
  rain: {
    sky: ['#060e21','#191c35','#242f50','#394d6a','#516586','#7188a2','#8fa6bc','#b8cbd4','#d2dce0'],
    cloud: ['#141b32','#1f284b','#2d3e63','#415575','#52688a','#63779b','#849bb8','#a5b9cf','#bccfda'],
    sea: ['#8294a8','#546686','#344769','#2a335b','#1a2349','#0b0f2f'],
    coast: ['#70829e','#465477','#333957','#232847','#131829'], sun: '#ced5e4', aura: '#dbebff', x: 360, y: 176, radius: 0, stars: 0,
  },
  dawn: {
    sky: ['#19285f','#344e90','#4870b3','#6696ce','#9cc4e3','#fab4ba','#ffd1ac','#ffdc98','#fffcca'],
    cloud: ['#52518c','#806297','#ac7eac','#d58fae','#ef9caa','#ffb9a8','#ffd7a7','#fff4bd','#fffde3'],
    sea: ['#fca594','#c48aa0','#957fbe','#465f9e','#324686','#241745'],
    coast: ['#e48f95','#a66e98','#845588','#4b4075','#292551'], sun: '#ffffe3', aura: '#ffc365', x: 256, y: 165, radius: 28, stars: .25,
  },
}
export type Light = keyof typeof light
export const horizon = 202

function noise(x: number, y: number) {
  const i = floor(x), j = floor(y)
  const f = x - i, d = y - j
  const u = f * f * (3 - 2 * f), v = d * d * (3 - 2 * d)
  const a = i + j * 1543
  return mix(mix(hash(a), hash(a + 1), u), mix(hash(a + 1543), hash(a + 1544), u), v)
}

const cw = 1152, ch = 242
let relief: Float32Array | undefined

// Billows are a height field of intersecting ellipsoids. A second, smaller
// relief breaks up the edges before the light is quantized into cel tones.
function cloudRelief() {
  if (relief) return relief
  const heights = new Float32Array(cw * ch).fill(-30)
  const rand = random(31127)
  function puff(cx: number, cy: number, w: number, h: number) {
    cx += 256
    cy += 38
    const r = min(w, h)
    const x1 = max(0, floor(cx - 1.5 * w)), x2 = min(cw, cx + 1.5 * w)
    for (let y = max(0, floor(cy - 1.5 * h)); y < min(ch, cy + 1.5 * h); y++) {
      const depth = 1 - ((y - cy) / h) ** 2
      for (let x = x1; x < x2; x++) {
        const index = y * cw + x
        heights[index] = max(heights[index], (depth - ((x - cx) / w) ** 2) * r * .58)
      }
    }
  }
  function tower(cx: number, cy: number, w: number, h: number) {
    puff(cx, cy, w, h)
    for (let i = 0; i < 28; i++) {
      const a = rand() * TAU, r = (.08 + rand() * .29) * min(w, h)
      const x = cx + cos(a) * (.65 + .44 * rand()) * w
      const y = cy + sin(a) * (.65 + .38 * rand()) * h
      puff(x, y, r * (1 + rand() * .75), r)
    }
  }
  const puffs = [
    [-215,118,115,65],[-131,93,54,62],[-84,124,90,57],[-54,67,85,65],[-12,110,82,58],
    [21,87,32,25],[66,113,41,38],[89,138,52,24],[123,143,27,18],[162,159,35,15],
    [202,163,39,7],[185,174,66,5],[108,171,69,11],[7,154,62,23],[25,185,92,22],
    [734,117,87,65],[703,60,52,75],[654,101,49,43],[622,92,53,36],[585,124,44,37],
    [561,142,75,22],[532,134,23,22],[504,143,30,24],[479,158,40,16],[452,161,41,10],
    [420,169,31,4],[583,178,92,21],[646,169,39,26],[799,164,95,54],
  ]
  for (const p of puffs) tower(p[0], p[1], p[2], p[3])
  for (let i = 0; i < 65; i++) {
    const x = rand() * 1000 - 180
    const y = 187 + rand() * 28 - 11 * sat(abs(x - 320) / 360)
    if (abs(x - 320) > 45) puff(x, y, 6 + rand() * 35, 2 + rand() * 5)
  }
  const field = new Float32Array(heights.length)
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const i = y * cw + x
      if (heights[i] <= -12) { field[i] = -20; continue }
      const texture = 8 * noise(x / 17, y / 15) + 4 * noise(x / 8, y / 6) + 2.7 * noise(x / 4, y / 3) + 1.6 * noise(x / 2, y / 1.5)
      field[i] = heights[i] + texture - 8.1
    }
  }
  relief = field
  return field
}

function paintClouds(g: Pen, mood: Light) {
  const h = cloudRelief(), colors = light[mood].cloud
  const img = g.createImageData(cw, ch)
  const dst = new Uint32Array(img.data.buffer)
  const palette = colors.map(hex => {
    const n = parseInt(hex.slice(1), 16)
    return 0xff000000 | (n & 255) << 16 | (n & 0xff00) | n >> 16
  })
  for (let y = 3; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const i = y * cw + x, d = h[i]
      if (d < 0) continue
      const sx = x < cw / 2 ? 1 : -1
      const center = 1 - sat(abs(x - cw / 2) / 395)
      const small = d - h[i + sx * 3 - cw * 2]
      const big = d - (h[i + sx * 10 - cw * 6] ?? 0)
      const lit = .25 * small + .23 * min(big, 9)
      const rim = d < 3.3 && small > .6 ? 1.6 : 0
      const haze = sat((y - 137) / 95)
      const amount = .28 + 3.2 * center + lit + rim + haze * 1.3 + noise(x / 24, y / 7) * 1.7 - (mood === 'rain' ? 1 : 0)
      dst[i] = palette[min(8, max(0, floor(amount)))]
    }
  }
  g.putImageData(img, 0, 0)
}

function vault(g: Pen, mood: Light) {
  const p = light[mood], rand = random(35)
  g.translate(256, 430)
  const sky = g.createLinearGradient(0, -420, 0, horizon)
  ;[-420, -105, 0, 54, 101, 139, 166, 185, 202].forEach((y, i) => sky.addColorStop((y + 420) / 622, p.sky[i]))
  box(g, -256, -430, cw, 730, sky)
  if (p.stars < 1.2) {
    mist(g, 320, 202, 330, p.aura + 'ab', 95)
    mist(g, p.x, p.y + 12, 147, '#fff3a2a0', 76)
    const shaft = g.createLinearGradient(0, 52, 0, 180)
    shaft.addColorStop(0, '#ffffe800')
    shaft.addColorStop(.68, '#fffae00d')
    shaft.addColorStop(1, '#fffad20c')
    for (let i = 0; i < 46; i++) {
      const x = p.x + (rand() - .5) * 1100
      poly(g, [p.x, p.y + 22, x, 52, x + rand() * 60, 52], shaft)
    }
  } else {
    for (let i = 0; i < 1700; i++) {
      const x = -245 + rand() * 1140
      const y = 60 - (x - 320) * .35 + (rand() + rand() - 1) * 100
      box(g, x, y, 1, 1, rand() < .5 ? '#e8b5ff1d' : '#6fc7ff27')
    }
  }
  for (let i = 0; i < 52; i++) {
    const x = -200 + rand() * 1020, y = -65 + rand() * 266
    if (abs(x - 320) < 207 && y < 135) continue
    const w = 6 + rand() * 125, hh = rand() * rand() * 4.8 + .6
    const slope = (x - 320) * (y - 202) / 330000
    const tone = floor(rand() * 3) + 3
    alpha(g, .16 + rand() * .44, () => {
      for (let j = -w / 2; j < w / 2; j++) {
        const k = noise(.06 * j + 200, i) * 1.33 + rand() * .3
        const h = hh * (1 - (j / w * 2) ** 2) * k
        const top = y + slope * j + noise(.023 * j, i) * hh
        box(g, x + j, top, 1, h, p.cloud[tone])
        if (h > 1.4) box(g, x + j, top + h, 1, 1, p.cloud[6])
      }
    })
  }
  if (p.stars > 0) {
    for (let i = 0; i < 1400; i++) {
      const x = rand() * cw - 256, y = rand() * 570 - 420
      const k = sat((142 - y) / 120) * rand() * p.stars
      alpha(g, k, () => box(g, x, y, 1, 1, i % 3 ? '#fff3d3' : '#a7e8ff'))
    }
    for (const [x,y,length] of [[132,39,62], [479,23,48], [549,57,76], [346,-54,65]]) {
      for (let i = 0; i < length; i++) {
        alpha(g, .86 * (1 - i / length) ** 2, () => box(g, x + i, y - i * .29, 1, 1, '#ffe8e9'))
      }
      sparkle(g, x, y, .86, '#ffffff')
    }
  }
  if (p.radius) {
    mist(g, p.x, p.y, 112, p.aura + '81')
    mist(g, p.x, p.y, p.radius * 2, p.sun + 'a8')
    oval(g, p.x, p.y, p.radius, p.radius, p.sun)
    if (mood === 'dream') oval(g, p.x + 13, p.y - 9, p.radius - 3, p.radius - 3, '#9163c1')
    if (mood === 'sunset' || mood === 'dawn') {
      for (let i = 0; i < 29; i++) {
        const x = rand() * 266 - 133
        box(g, p.x + x, horizon - rand() * 34, 2 + rand() * 39, 1, i % 3 ? '#fff8c69e' : '#ffae7291')
      }
    }
  }
}

export function skyTextures(s: Stage, mood: Light) {
  const horizon = s.asset(`sky-${mood}`, cw, 730, g => vault(g, mood))
  const clouds = s.asset(`clouds-${mood}`, cw, ch, g => paintClouds(g, mood))
  return { horizon, clouds }
}

export function heavens(s: Stage, mood: Light, opacity = 1, wind = 0) {
  if (opacity < .005) return
  const p = light[mood], t = s.t
  const textures = skyTextures(s, mood)
  s.put(textures.horizon, -256, -430, -3550, opacity)
  if (p.stars) {
    s.layer(-3020, g => {
      for (let i = 0; i < 180; i++) {
        const x = hash(i + 519) * 966 - 163, y = hash(i + 1927) * 358 - 235
        const twinkle = sin(t * (1.1 + hash(i + 82) * 1.5) + i * 31)
        const r = .5 + twinkle * .5
        const k = sat((147 - y) / 95)
        alpha(g, (.48 + .6 * r) * k, () => {
          if (i % 6 === 0) mist(g, x, y, 5 + r * 7, '#ffe1c446')
          sparkle(g, x, y, (.25 + r * (i % 6 ? .96 : 3.1)) * k, i % 3 === 0 ? '#ffffce' : '#fffaff')
        })
      }
      for (let i = 0; i < 3; i++) {
        const q = mod(t * .148 + i * .343, 1), x = 617 - q * 1280 + i * 116, y = -32 + q * 319 - i * 33
        const glow = ease(0, .075, q) * (1 - ease(.1, .285, q))
        if (!glow) continue
        for (let j = 0; j < 70; j++) alpha(g, glow * (1 - j / 70) ** 2, () => box(g, x + j, y - j * .25, 1, 1, '#fffcdc'))
        alpha(g, glow, () => sparkle(g, x, y, 1.2))
      }
    }, opacity * min(1, p.stars), [-166, -238, 972, 388])
  }
  const clouds = textures.clouds
  const drift = 10 * sin(t * .065) + wind
  s.put(clouds, -256 + drift, -38, -1720, opacity)
  if (mood === 'rain') s.put(clouds, -475 + drift * 2, -74, -970, opacity * .82, cw * 1.34, ch * 1.1)
}

export function cloudDeck(s: Stage, travel: number) {
  const bank = s.asset('cloud-bed', cw, ch + 110, g => {
    paintClouds(g, 'dream')
    const shade = g.createLinearGradient(0, ch - 32, 0, ch + 110)
    shade.addColorStop(0, '#9f61af00')
    shade.addColorStop(.225, '#96599c')
    shade.addColorStop(1, '#412878')
    box(g, 0, ch - 32, cw, 143, shade)
  })
  s.put(bank, -106 - 156 * travel, 121, -520, .84, cw * .9, 203)
  s.put(bank, 990 - 267 * travel, 143, -198, 1, -cw, 216)
}

export function birds(g: Pen, t: number, x: number, y: number, n = 5, size = 1, color = '#6b416b') {
  for (let i = 0; i < n; i++) {
    const u = round(x + i * 12 + sin(i * 20) * 8)
    const v = round(y + sin(i * 8 + .9) * 6 + sin(t * 1.38 + i * 5) * 2.6)
    const d = size * mix(2, 5, hash(594 + i))
    const h = 1 + 1.8 * sin(t * 4.7 + i)
    line(g, u, v, u + d * .6, v - h, color)
    line(g, u + d * .6, v - h, u + d, v - h * .76, color)
    line(g, u, v, u - d * .84, v - h, color)
    line(g, u - d * .84, v - h, u - d * 1.4, v - h * .8, color)
  }
}