import { HAND, HEAVY, type CharOpt, type Stage } from './stage'
import { BLUE, BONE, G, INK, PALE, RED } from './shaders'
import { Sets } from './sets'
import { drawUtopia, drawFlower, drawWhaleDream, ekg, staves, wave } from './art'
import {
  B, BAR, BEAT, DURATION, TAU, backOut, clamp, hash, inCubic, inExpo, inOut, low, mid, mix, outCubic, outExpo, part, pulse, smooth, sp, wob,
} from './time'

/** t：镜头内秒数；u：0..1；b：镜头内拍数；T：全片时间 */
type Fn = (s: Stage, t: number, u: number, b: number, T: number) => void
export type Shot = { a: number; b: number; f: Fn }
const S: Shot[] = []
const shot = (a: number, b: number, f: Fn) => S.push({ a: B(a), b: B(b), f })

const EYE: [number, number, number, number] = [0, 80, -276, 40]
const GREY: CharOpt = { blue: 0, eye: 1, mouth: 0, wind: 0.05, light: 0.92 }
const step = (b: number, n: number) => Math.min(n, Math.floor(b))
/** 入画冲击：0 时刻最强 */
const hit = (t: number, k = 7) => (t < 0 ? 0 : Math.exp(-t * k))

/* ================================================================
 * 第一条 心脏归公
 * ================================================================ */
S.push({
  a: 0, b: B(1),
  f: (s, t, _u, _b, T) => {
    s.void('#030204')
    G.uFogC.value.set('#030204')
    G.uFogD.value = 0.03
    G.uEyeI.value = 0
    const k = t - 1.132
    const on = sp(t, 0.15, 0.9)
    const beat = Math.max(hit(t - 0.35, 6), hit(t - 0.75, 6), k > 0 ? pulse(T, 5) : 0)
    G.uKey.value.set(-0.5, 0.6, 0.8)
    G.uAmb.value = 0.1 * on
    G.uKeyC.value.set(BONE).multiplyScalar(on * (k > 0 ? 0.8 : 0.25))
    s.sets.heartAt(T, beat, 0, k > 0 ? clamp(k / 1.5) : 0, on * 0.75)
    const z = k < 0 ? mix(4.4, 5.6, inOut(part(t, 0, 1.132))) : mix(5.2, 8.6, outExpo(k / 1.6))
    s.look(wob(T, 1) * 0.12, 0.1, z, 0, 0.05, 0, 42, k > 0 ? (1 - outExpo(k / 1.2)) * 0.25 : 0)
    s.ring(0, 0, -1.2, 6, T * 1.6, { I: 0.25 * on + beat * 0.2, n: 7 })
    s.post.zoom = (k > 0 ? hit(k, 6) * 0.35 : 0) + inExpo(part(k, 1.55, 1.96)) * 1.1
    s.post.shift = 1 + hit(k, 5) * 7
    s.post.fade = on
    s.post.bar = mix(0.5, 0.118, outExpo(part(t, 0.1, 1.2)))
  },
})

const panorama = (s: Stage, on: number, conv: number, eyeOpen = 1) => {
  s.sets.pan.visible = true
  G.uFogC.value.set('#140506')
  G.uFogD.value = 0.0085
  G.uKey.value.set(0.1, 1, 0.1)
  G.uKeyC.value.set('#6b5f52')
  const c = s.sets.cellM.uniforms
  c.uOn.value = on
  c.uConv.value = conv
  c.uHeroI.value = 0
  c.uHero.value.set(-99, -99)
  s.eye(0, 60, 0, 9, { open: eyeOpen, pupil: 0.26, look: [Math.sin(s.t * 1.2) * 0.8, -0.5] })
}

shot(1, 2, (s, _t, u, b) => {
  // 网 = 环形监狱，摄影机贴着牢笼螺旋上升
  const a = mix(-0.7, 0.55, inOut(u * 0.9 + 0.05))
  const y = mix(16, 40, u)
  s.look(Math.sin(a) * 27, y, Math.cos(a) * 27, -Math.sin(a) * 34, y + 6 - u * 4, -Math.cos(a) * 34, mix(74, 60, outCubic(u)), mix(0.35, -0.12, u))
  panorama(s, 1, 0)
  s.post.zoom = hit(u, 9) * 0.9
  s.post.gl = b > 3.6 ? 0.5 : 0
  s.post.tone = 0.35
})

shot(2, 3, (s, t, u, b) => {
  // 每一拍点亮几层：光亮 = 点名
  const n = (step(b, 3) + 1) / 4
  const f = b - Math.floor(b)
  s.look(17, 3.2, 27, 3, mix(24, 46, inOut(u)), -8, 66, mix(-0.06, 0.05, u))
  panorama(s, n * 0.95 + 0.05, 0, smooth((b - 2.6) * 1.2))
  G.uMarch.value = 0
  s.sets.ranks({ cols: 12, rows: 7, z0: 22, dx: 2.0, dz: 2.4 })
  s.post.exp = 0.95 + Math.exp(-f * 5) * 0.4
  s.post.zoom = Math.exp(-f * 8) * 0.05
  s.post.fade = 1 - part(t, BAR - 0.06, BAR) * 0.8
})

const cityLook = (fog = '#1f0706', lit = 0.32) => {
  G.uFogC.value.set(fog)
  G.uFogD.value = 0.0042
  G.uLit.value = lit
  G.uKey.value.set(0.35, 0.55, 0.7)
  G.uKeyC.value.set('#7a6a5e')
  G.uAmb.value = 0.13
}

shot(3, 4, (s, t, u, b, T) => {
  if (b < 2) {
    // 恒日睁眼
    const k = b / 2
    const op = Math.max(0.02, backOut(part(t, 0.02, 0.5), 1.2))
    s.look(wob(T) * 0.6, 62 + k * 6, mix(-86, -150, inOut(k)), 0, 80, -276, 38, (1 - outExpo(k)) * 0.12)
    cityLook('#2a0806')
    s.sets.city.visible = true
    s.sets.roof.visible = false
    s.eye(...EYE, { open: op, pupil: mix(0.62, 0.2, outCubic(k)), hot: 1.1 + pulse(T) * 0.3 })
    s.post.zoom = hit(t) * 0.5 + inExpo(k) * 0.4
    s.post.bloom = 1.25
  } else {
    // 过曝：她的轮廓被烧穿
    const k = (b - 2) / 2
    s.look(0.1, 1.55, mix(3.5, 2.7, k), 0, 1.62, 0, 34, -0.03)
    G.uFogC.value.set('#5c1009')
    G.uFogD.value = 0
    s.eye(0, 2.0, -9, 4.6, { pupil: 0.14, hot: 1.5 + k })
    s.char({ ...GREY, sil: 0.9 - k * 0.3, rim: 2.2, rimC: '#ffb890', rimD: [0, 0.012], over: k * 0.9, wind: 0.45, eye: 2, step: 0 })
    s.post.flash = hit(b - 2, 5) * 0.9 + inExpo(u) * 0.9
    s.post.shift = 4
    s.post.bloom = 1.3
  }
})

const cellLight = (x = 0, I = 1) => {
  G.uKey.value.set(-0.78, 0.33, 0.8)
  G.uKeyC.value.set('#ffe9cd').multiplyScalar(I)
  G.uAmb.value = 0.15
  G.uEyeI.value = 0
  G.uFogC.value.set('#0c0607')
  G.uFogD.value = 0.022
  return x
}

shot(4, 5, (s, _t, u, b, T) => {
  s.sets.cell.visible = true
  cellLight()
  s.sets.cellRoomM.uniforms.uGoboX.value = mix(-1.0, 0.7, u)
  if (b < 2) {
    const k = b / 2
    s.look(mix(8.6, 7.8, k), 1.7, 5.3, 5.2, 2.3, -2.5, 48, 0.02 + wob(T) * 0.008)
    s.char({ ...GREY, x: 5.4, z: -0.6, h: 2.5, light: 0.75, rim: 0.9, rimC: '#ffe2bd', rimD: [-0.008, 0.006], shade: 0.8 })
    s.beam(-0.2, 4.7, 0.2, 5.8, 2.0, -5.6, 2.5, 0.3, '#ffe2bd')
  } else {
    const k = (b - 2) / 2
    s.look(5.1, 2.15, mix(1.55, 1.2, k), 5.46, 2.13, -0.6, 36, -0.05 + wob(T, 2) * 0.01)
    s.char({ ...GREY, x: 5.4, z: -0.6, h: 2.5, light: 0.9, rim: 1, rimC: '#ffe2bd', rimD: [-0.006, 0.004], shade: 0.4, eye: b > 3 && b < 3.22 ? 2 : 1, head: k * 0.05 })
  }
  s.post.flash = hit(b, 6) * 0.8
  s.post.cctv = b < 2 ? 0.55 : 0
})

shot(5, 6, (s, t, u, b, T) => {
  // 小刀：刀身映着恒日；最后被拉直，变成一条声波
  s.void('#060405')
  G.uFogD.value = 0
  G.uKey.value.set(Math.sin(t * 1.6) * 0.9, 0.35, 0.7)
  G.uAmb.value = 0.06
  G.uEyeP.value.set(3, 3, 4)
  G.uEyeI.value = 0.9
  const m = inOut(part(b, 2.5, 3.4))
  s.sets.slab(0, mix(-2, -1.6, u), 0.2, -4, 2.1 * (1 - m), 14, -0.5, RED)
  const k = s.sets.blade
  k.visible = m < 0.98
  k.position.set(0, mix(-0.75, 0, m), 0)
  k.rotation.set(0, mix(-0.9, 0.5, u) * (1 - m), mix(0.55, -Math.PI / 2, m))
  k.scale.set(mix(1, 0.02, m), mix(1, 3, m), mix(1, 0.05, m))
  s.look(wob(T) * 0.08, 0, mix(5.4, 4.3, u), 0, 0, 0, 36)
  if (b > 2.7) s.art = (g, w, h) => wave(g, w, h, T, smooth((b - 2.7) / 0.7), clamp((b - 3) * 1.2))
  s.post.shift = 1.5 + pulse(T) * 3
  s.post.flash = hit(b, 9) * 0.5
})

const onRoof = (s: Stage, o: CharOpt = {}) => {
  s.sets.city.visible = true
  s.sets.roof.visible = true
  return s.char({ x: 0, y: 46, z: 41, h: 2.6, wind: 0.75, rim: 1.1, rimC: '#ff4a2c', rimD: [0.006, 0.006], light: 1, ...o })
}

shot(6, 7, (s, t, _u, b, T) => {
  // 全片第一次出现完整的蓝
  cityLook('#260807')
  const cut = b < 2
  const k = cut ? b / 2 : (b - 2) / 2
  if (cut) s.look(mix(-2.6, -1.5, outCubic(k)), 46.7, 45.6, 0.15, 48, 41, 36, -0.08)
  else s.look(mix(0.7, 0.25, k), 48.25, mix(43.7, 43.2, k), 0.02, 48.2, 41, 32, 0.05 - k * 0.05)
  s.eye(...EYE, { pupil: 0.3, look: [0, -0.4], hot: 0.85 })
  onRoof(s, { mouth: s.sing(T), eye: cut ? 2 : b > 3.5 ? 1 : 0, head: Math.sin(T * 3) * 0.05, raw: 0.5, light: 1.08 })
  s.ring(0, 47.7, 40.4, 9, T * 2.2, { I: 0.5 + mid(T) * 0.7, n: 6 })
  G.uWaveC.value.set(0, 46, 40)
  G.uWaveR.value = t * 45
  s.post.flash = hit(t, 6) * 0.7
  s.post.flashC = PALE
  s.post.zoom = hit(b - 2, 8) * 0.25
})

const title = (s: Stage, T: number, blue: number, drop = 0) => {
  Array.from('反乌托邦').forEach((c, i) => {
    const d = drop ? outCubic(part(drop, i * 0.18, i * 0.18 + 0.5)) : 1
    s.glyph(c, { x: [-38, -17.5, 17.5, 38][i], y: mix(-30, 46, d), z: 38, s: 20, d: 0.32, col: '#e6dccb', em: blue ? BLUE : '#cfc4b2', emI: blue ? 0.25 + blue * 0.6 : 0.5, ry: (1.5 - i) * 0.05 })
  })
  void T
}

shot(7, 8, (s, t, u, b, T) => {
  cityLook('#2b0907', 0.42)
  const k = outCubic(u)
  s.look(mix(0, -16, k), mix(48.2, 74, k), mix(46, 128, inOut(u)), 0, mix(48, 28, k), mix(41, -150, k), mix(38, 46, k), mix(0.1, 0, k))
  s.eye(...EYE, { pupil: 0.24 + pulse(T) * 0.05, look: [-0.1, -0.35] })
  onRoof(s, { mouth: s.sing(T), eye: 2, raw: 0.5 })
  s.ring(0, 47.6, 40, mix(4, 26, k), T * 2, { I: 0.8, n: 6 })
  title(s, T, 0, b * 0.35 + 0.02)
  for (let i = 0; i < 5; i++) s.beam((i - 2) * 30, 70, -262, Math.sin(T * 0.7 + i * 1.9) * 80, 0, -40 + i * 12, 12, 0.35, i % 2 ? '#ff5a3c' : BONE, 0.5)
  s.post.zoom = hit(t, 6) * 0.25 + inExpo(part(u, 0.6, 1)) * 0.5
  s.post.shift = 1 + pulse(T) * 1.5
})

/* ================================================================
 * 第二条 禁止等待
 * ================================================================ */
const sky = (spin: number, fog = '#1d0605') => {
  G.uFogC.value.set(fog)
  G.uSkyArc.value = 0.8
  G.uSkySpin.value = spin
  G.uFogD.value = 0.004
  G.uKey.value.set(-0.6, 0.5, 0.6)
  G.uKeyC.value.set('#cdbfac')
  G.uAmb.value = 0.1
}

const planetShot = (dir: number, blue: number): Fn => (s, _t, u, _b, T) => {
  sky(T * 0.5 * dir)
  s.sets.planet.visible = true
  s.sets.spin.rotation.set(0.25, 0, dir * mix(-2.2, 0, inOut(u)))
  s.sets.orbits.forEach((o, i) => o.rotation.set(1.2 + i * 0.5, i * 0.8 + T * 0.3 * dir, T * 0.4))
  const a = dir * mix(-2.4, 0.75, u) + 1.4
  const z = mix(84, 38, inOut(u))
  s.look(0, mix(-12, 0, inOut(u)), z, 0, mix(-14, -5, inOut(u)), 0, 42, dir * mix(0.5, 0, outCubic(u)))
  s.eye(Math.cos(a) * 46, -8 + Math.sin(a) * 30, -46, 13, { pupil: 0.3, look: [-Math.cos(a), -Math.sin(a) * 0.6] })
  if (blue) {
    G.uWaveC.value.set(0, 0, 0)
    G.uWaveR.value = u * 26
    s.ring(0, 0, 0, 30, T * 2, { I: 0.8 * blue, n: 6 })
  }
  s.post.zoom = hit(u, 8) * 0.6
}
shot(8, 9, planetShot(1, 0))

shot(9, 10, (s, _t, _u, b, T) => {
  sky(T * 0.9)
  s.sets.planet.visible = true
  s.sets.spin.rotation.set(0, 0.2, 0)
  const back = b < 2
  const k = back ? b / 2 : (b - 2) / 2
  if (back) {
    // 背影望着恒日升起
    s.look(0, 0.7, mix(6.6, 5.6, k), 0, 2.0, -3, 50, mix(-0.12, 0.1, k))
    s.eye(0, mix(2, 9, outCubic(k)), -34, 9, { pupil: 0.3, look: [0, -0.7] })
    s.char({ ...GREY, y: -0.05, z: 1.6, h: 1.5, sil: 0.97, rim: 1.3, rimC: '#ff5a38', rimD: [0, 0.01], wind: 0.3 })
  } else {
    s.look(mix(-0.5, 0.4, k), 0.9, mix(4.4, 4.0, k), 0, 1.15, 1.6, 34, mix(0.16, -0.1, k))
    s.eye(9, 10, 26, 4, { hot: 0.8 })
    s.eyeG.visible = false
    G.uEyeI.value = 0.3
    G.uKeyC.value.set('#d9cbb8')
    s.char({ ...GREY, y: -0.05, z: 1.6, h: 1.5, rim: 0.7, head: mix(-0.06, 0.07, k), light: 0.85, tone: '#ffd9cc', wind: 0.3 })
  }
  s.post.whip = [hit(b - 2, 10) * 0.2 * (b >= 2 ? 1 : 0), 0]
})

const terminalLook = (T: number, fog = '#1b0705') => {
  sky(T * 0.25, fog)
  G.uSkyArc.value = 0.35
  G.uFogD.value = 0.012
  G.uKey.value.set(0.3, 0.7, 0.8)
  G.uKeyC.value.set('#efe0cb')
  G.uAmb.value = 0.2
}

shot(10, 11, (s, _t, u, b, T) => {
  // 队列每一拍少一截，最后只剩她
  terminalLook(T)
  s.sets.term.visible = true
  s.sets.flap(T, [{ s: '终点站', t0: 0 }, { s: '请等待', t0: 0 }])
  s.look(mix(-4.4, -3.2, u), 0.85, mix(5.6, 4.9, u), 1.7, 1.75, -0.6, 50, 0.04)
  s.eye(-26, 14, -70, 7, { look: [0.5, -0.5] })
  const left = [9, 6, 3, 0][step(b, 3)]
  const c = s.sets.crowd
  for (let i = 0; i < 9; i++) {
    const on = i < left ? 1 : 0.0001
    c.put(i, 2.6 + i * 1.15, 0, 0.9, on, on, on, 0, 0.1)
    c.tag(i, hash(i))
  }
  c.done(9)
  c.mesh.visible = true
  s.char({ ...GREY, x: 0.9, z: 0.9, h: 1.95, rim: 0.8, rimD: [-0.006, 0.006], light: 0.85, head: b > 2 ? 0.05 : -0.02 })
  s.post.gl = b - Math.floor(b) < 0.22 ? 0.8 : 0
  s.post.flash = hit((b - Math.floor(b)) * BEAT, 14) * 0.25
  s.post.cctv = 0.5
})

shot(11, 12, (s, _t, u, _b, T) => {
  terminalLook(T)
  s.sets.term.visible = true
  s.sets.flap(T, [{ s: '下一班', t0: B(11) - 0.05, from: '终点站' }, { s: '不存在', t0: B(11) + BEAT * 1.6, from: '请等待' }])
  s.look(mix(-1.6, 1.0, u), mix(1.6, 2.2, u), mix(1.5, 0.85, u), 0.4, 2.33, -1.5, 46, mix(-0.12, 0.03, u))
  G.uEyeI.value = 0.4
  s.post.bloom = 1.2
  s.post.zoom = inExpo(u) * 0.5
})

const carousel = (s: Stage, T: number, u: number, dir: number, stop: number, blue: number, o: CharOpt) => {
  terminalLook(T)
  G.uSkyArc.value = 0.7
  G.uSkySpin.value = T * dir
  s.sets.term.visible = true
  s.sets.term.children[1].visible = false
  const a = dir * mix(-0.4, TAU * 0.8, inOut(u))
  const R = mix(8.5, 3.5, inOut(u))
  s.look(Math.sin(a) * R, mix(5.2, 1.7, inOut(u)), Math.cos(a) * R, 0, 1.3, 0, 44, dir * mix(0.2, -0.08, u))
  s.eye(-30, 22, -70, 9, { look: [0.4, -0.5] })
  const c = s.sets.crowd
  let i = 0
  for (let r = 0; r < 5; r++) {
    const n = 16 + r * 8
    for (let j = 0; j < n; j++, i++) {
      const halted = hash(i + 7) < stop ? 1 : 0
      const d = r % 2 ? 1 : -1
      const th = (j / n) * TAU + d * dir * u * (halted ? 0.4 : 1.1)
      const rr = 4.7 + r * 1.9
      const x = Math.sin(th) * rr
      const z = Math.cos(th) * rr
      c.put(i, x, 0, z, 1, 1, 1, 0, halted ? th + Math.PI : th + (d * dir > 0 ? Math.PI / 2 : -Math.PI / 2))
      c.tag(i, hash(i), 0, halted * blue * 0.6, halted ? 0.5 : 0)
    }
  }
  c.done(i)
  c.mesh.visible = true
  G.uMarch.value = 1
  s.char({ x: 0, z: 0, h: 2.1, face: true, rim: 0.7, ...o })
}
shot(12, 13, (s, _t, u, b, T) => {
  carousel(s, T, u, 1, 0, 0, { ...GREY, head: Math.sin(b * Math.PI) * 0.06 })
  s.sets.term.children[1].visible = true
  s.sets.term.children[1].visible = false
  s.post.whip = [Math.sin(u * Math.PI) * 0.012, 0]
})

/** 相册：每半拍翻一页。back=true 时涂黑被一页页揭开 */
const album = (s: Stage, T: number, t: number, back: boolean) => {
  s.void('#0a0606')
  G.uFogD.value = 0
  G.uEyeI.value = 0
  G.uKey.value.set(0.2, 0.5, 0.9)
  const half = BEAT / 2
  const n = Math.floor(t / half)
  const f = (t - n * half) / half
  s.look(mix(0.9, -0.3, t / BAR), 1.55, mix(4.3, 3.5, t / BAR), 0.15, 1.5, 0, 38, mix(0.07, -0.05, t / BAR))
  for (let k = 0; k < 4; k++) {
    const i = n + k
    const turn = k === 0 ? inCubic(clamp(f * 1.25)) : 0
    const a = -turn * 2.7
    const W = 2.5
    const lv = back ? 7 - Math.min(7, i) : Math.min(7, i)
    const x = -W / 2 + (Math.cos(a) * W) / 2 + k * 0.05
    const z = (-Math.sin(a) * W) / 2 - k * 0.1
    const y = 1.5 - k * 0.03
    const c = s.sets.crowd
    void c
    const pg = s.sets.slab(10 + k, x, y, z, W, 2.9, (hash(i) - 0.5) * 0.05, i % 3 === 1 ? '#8f1a12' : i % 3 === 2 ? '#201b1a' : '#cfc5b3')
    pg.rotation.set(0, a, (hash(i) - 0.5) * 0.05)
    if (turn < 0.5)
      s.char({
        x: x + Math.sin(a) * 0.03, y: -0.6, z: z + 0.03, h: 2.95, ry: a, wind: 0.1,
        blue: lv < 3 ? 1 : lv < 5 ? 0.35 : 0, eye: lv < 4 ? 0 : 1, mouth: lv < 2 ? 3 : lv < 4 ? 4 : 0, a: i % 2 ? 0 : 1, raw: 0.5, ph: i,
      }).renderOrder = 2 - k * 0.2
    if (i % 2 && turn < 0.5) {
      // 特写页：只留脸
      const m = s.char({ x: x + 0.05, y: -1.45, z: z + 0.035, h: 3.45, ry: a, blue: lv < 3 ? 1 : lv < 5 ? 0.35 : 0, eye: lv < 4 ? 0 : 1, mouth: lv < 2 ? 3 : lv < 4 ? 4 : 0, wind: 0, raw: 0.5 })
      m.renderOrder = 2 - k * 0.2
    }
    if (lv >= 4 && turn < 0.5) {
      const bar = s.sets.slab(20 + k, x, i % 2 ? 1.51 : 1.93, z + 0.06, i % 2 ? 1.0 : 0.9, i % 2 ? 0.2 : 0.18, 0.03, INK)
      bar.rotation.set(0, a, 0.03)
    }
  }
  s.post.whip = [f > 0.3 ? 0 : (0.3 - f) * 0.14, 0]
  void T
}
shot(13, 14, (s, t, _u, _b, T) => {
  album(s, T, t, false)
  s.post.flash = hit(t, 8) * 0.4
})

shot(14, 15, (s, _t, u, _b, T) => {
  // 唯一一次画幅完全打开：城市从高空看是一朵花
  G.uFogC.value.set('#0a1230')
  G.uFogD.value = 0.0035
  G.uSkyUp.value.set('#050816')
  G.uKey.value.set(0.5, 0.75, 0.4)
  G.uKeyC.value.set('#d9e4ff')
  G.uEyeP.value.set(0, 40, 0)
  G.uEyeC.value.set(PALE)
  G.uEyeI.value = 0.5 * u
  s.sets.bloomAt(T, outCubic(clamp(u * 1.15)))
  const a = mix(-0.5, 0.35, u)
  s.look(Math.sin(a) * mix(70, 26, u), mix(74, 142, outCubic(u)), Math.cos(a) * mix(80, 30, u), 0, 0, 0, 50, mix(0.2, -0.15, u))
  s.post.bar = mix(0.118, 0, outExpo(u * 2))
  s.post.flash = hit(u, 8) * 0.6
  s.post.flashC = PALE
  s.post.tone = 0.3
  s.post.bloom = 1.3
})

shot(15, 16, (s, t, u, b, T) => {
  const fl = outExpo(part(t, 0, 0.45))
  if (b < 1) {
    G.uFogC.value.set('#0f0b0b')
    G.uFogD.value = 0.004
    G.uEyeI.value = 0
    s.sets.bloomAt(T, 1, fl)
    s.look(9, mix(142, 120, u), 28, 0, 0, 0, 50, -0.15)
    s.post.bar = mix(0, 0.118, fl)
  } else {
    // 平淡：一条地平线
    const k = (b - 1) / 3
    s.void('#a79d8e')
    s.lightBg = true
    G.uFogC.value.set('#a79d8e')
    G.uFogD.value = 0
    s.look(0, 1.6, mix(13, 14.5, k), 0, 1.6, 0, 40)
    s.sets.slab(0, 0, -4.4, -0.5, 60, 8.8, 0, '#8d8376')
    s.char({ ...GREY, x: 0, h: 1.15, light: 0.7, wind: 0 })
    s.art = (g, w, h) => ekg(g, w, h, 0.5 + 1.6 / (mix(13, 14.5, k) + 0.5) / 0.728, k, false, INK)
    s.post.bar = 0.118 + k * 0.16
    s.post.tone = 0.25
    s.post.bloom = 0.3
  }
})

/* ================================================================
 * 第三条 上交歌声（鼓和贝斯停下，白色审讯室）
 * ================================================================ */
const white = (s: Stage) => {
  s.void('#d9cfbd')
  s.lightBg = true
  G.uFogC.value.set('#d9cfbd')
  G.uFogD.value = 0.012
  G.uEyeI.value = 0
  G.uAmb.value = 0.42
  G.uKey.value.set(-0.4, 0.8, 0.6)
  G.uKeyC.value.set('#b5aa9a')
  s.post.bloom = 0.25
  s.post.vig = 0.7
  s.post.tone = 0.4
}
const tag = (s: Stage, no: string, name: string, x: number, y: number, z: number, h: number, k: number, rz = -0.06) => {
  if (k <= 0) return
  const p = mix(2.2, 1, outExpo(k * 2.2))
  s.say(`物证${no} ${name}`, x, y, z, h * p, { bg: RED, fg: BONE, rz, a: clamp(k * 5), pad: 0.22 })
}

shot(16, 17, (s, t, u, _b, T) => {
  white(s)
  const up = inOut(part(t, 0.75, 1.95))
  s.look(mix(0.3, 0.75, u), 1.6, mix(6.2, 5.4, u), mix(0.2, 0.6, u), 1.6 + up * 0.35, 0, 38, 0.015)
  s.char({ x: -1.25, y: -0.35, h: 2.9, eye: t > 0.8 ? 0 : 1, mouth: 0, head: mix(0.02, -0.07, up), wind: 0.08, raw: 0.5, shade: 0.1 })
  const g = s.sets.guitar
  g.visible = true
  g.scale.setScalar(0.56)
  g.position.set(1.5, 0.95 + up * 2.6, 0.3)
  g.rotation.set(0, -0.35 + Math.sin(T * 1.3) * 0.12, Math.sin(T * 1.9) * 0.06 + 0.05)
  const cy = mix(5.4, 2.42, outExpo(t / 0.6)) + up * 2.6
  s.sets.claw(0, 1.42, cy, 0.42, 1 - part(t, 0.5, 0.7), 0.75)
  tag(s, '001', '吉他', 1.75, 0.95, 0.9, 0.34, (t - 0.72) / 0.5)
  s.post.flash = hit(t, 5) * 0.7
})

shot(17, 18, (s, t, u, _b, T) => {
  white(s)
  s.look(mix(-0.3, 0.2, u), 1.95, mix(4.1, 3.6, u), 0.55, 1.95, 0, 38, -0.02)
  const out = part(t, 0.15, 1.6)
  s.char({ x: -0.75, y: -0.75, h: 3.3, eye: out > 0.75 ? 1 : 2, mouth: out < 0.85 ? s.sing(T) : 0, head: 0.04, wind: 0.05 + 0.5 * out, raw: 0.5, shade: 0.1 })
  s.art = (g, w, h) => staves(g, w, h, T, out)
  tag(s, '002', '歌', 1.35, 1.3, 0.5, 0.29, (t - 0.95) / 0.5, 0.05)
})

shot(18, 20, (s, t, u, b, T) => {
  // 四只机械爪收走她的蓝
  white(s)
  s.post.tone = 0.5
  const k = inOut(part(t, 0.5, 3.3))
  s.look(wob(T) * 0.05, mix(1.7, 2.35, inOut(u)), mix(6.8, 2.9, inOut(u)), 0, mix(1.65, 2.42, inOut(u)), 0, 38, mix(-0.04, 0.03, u))
  s.char({ y: -0.35, h: 3.2, blue: mix(1, 0, k), eye: k > 0.55 ? 1 : 0, mouth: 0, wind: 0.05, raw: mix(0.5, 0.2, k), shade: 0.15, head: k * 0.05 })
  for (let i = 0; i < 4; i++) {
    const x = [-2.3, -1.45, 1.5, 2.35][i]
    s.sets.claw(i, x * mix(1, 0.92, k), mix(5.8, [2.2, 3.1, 3.0, 2.0][i], outExpo((t - 0.1 - i * 0.12) / 0.7)) + inCubic(part(t, 3.2, 3.9)) * 3, 0.4, 0.5 + 0.5 * Math.sin(T * 3 + i), 0.7)
  }
  tag(s, '003', '理想', -1.75, 1.35, 0.8, 0.32, (t - BEAT * 1.0) / 0.5, 0.07)
  tag(s, '004', '人生', 1.7, 1.75, 0.8, 0.32, (t - BEAT * 3.2) / 0.5, -0.05)
  if (b > 5.6) {
    const q = (b - 5.6) * BEAT
    s.say('已收缴', 0, 2.05, 1.0, 0.62 * mix(3, 1, outExpo(q * 5)), { fg: RED, border: RED, pad: 0.32, rz: -0.14, a: clamp(q * 14) })
    s.post.shift = 1 + hit(q, 5) * 10
    s.post.flash = hit(q, 10) * 0.35
    s.post.flashC = RED
  }
  s.post.fade = 1 - part(t, BAR * 2 - 0.5, BAR * 2 - 0.42)
})

shot(20, 20.86, (s, t, u, _b, T) => {
  // 看不见的地方：地板下面。唯一的光是笔尖
  s.void('#020204')
  G.uFogC.value.set('#020204')
  G.uFogD.value = 0.05
  G.uEyeI.value = 0
  const g = 0.6 + 0.4 * Math.sin(T * 5)
  s.look(mix(0.5, 0.2, u), 1.6, mix(4.4, 3.4, u), 0, 1.65, 0, 34, 0.03)
  s.char({ y: -0.35, h: 2.7, blue: 0.16 + u * 0.1, from: [0.23, 0.6], eye: 2, mouth: t > 0.9 ? 4 : 0, light: 0.32 + u * 0.12, rim: 1.4 * u, rimC: BLUE, rimD: [0.004, -0.008], wind: 0.05 })
  s.ring(0.02, 1.33, 0.12, 1.7 + u, T * 1.2, { I: 0.55 * g, n: 4 })
  s.post.fade = sp(t, 0, 0.35)
  s.post.zoom = inExpo(u) * 0.35
  s.post.bar = 0.2
})

shot(20.86, 21.79, (s, t, u) => {
  s.void('#05060c')
  s.look(0, 0, 5, 0, 0, 0)
  s.art = (g, w, h) => drawUtopia(g, w, h, t / (0.93 * BAR), u)
  s.post.bar = mix(0.2, 0.05, outExpo(u * 2))
  s.post.grain = 1.4
})

const third = (s: Stage, i: number, k: number, light: boolean) => {
  const prev = s.art
  s.art = (g, w, h) => {
    prev?.(g, w, h)
    // 一天的刻度盘：三等分
    const r = h * 0.062
    const x = w * 0.5
    const y = h * 0.2
    g.lineWidth = h * 0.0135
    for (let j = 0; j < 3; j++) {
      const a0 = -Math.PI / 2 + (j / 3) * TAU + 0.07
      const a1 = a0 + TAU / 3 - 0.14
      g.strokeStyle = light ? 'rgba(8,7,10,.22)' : 'rgba(236,228,212,.2)'
      g.beginPath()
      g.arc(x, y, r, a0, a1)
      g.stroke()
      const f = j < i ? 1 : j === i ? k : 0
      if (f > 0) {
        g.strokeStyle = j === 0 ? RED : j === 1 ? '#7fb2ff' : BLUE
        g.beginPath()
        g.arc(x, y, r, a0, mix(a0, a1, f))
        g.stroke()
      }
    }
    g.fillStyle = light ? INK : BONE
    g.font = `${h * 0.052}px ${HEAVY}`
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText('八', x, y + h * 0.003)
  }
}

shot(21.79, 22.55, (s, _t, u, _b, T) => {
  // 八小时清醒：一条看不到头的上班队伍
  white(s)
  G.uMarch.value = 1.2
  s.look(mix(-3, 3, u), 3.4, 9, mix(-1, 1, u), 1.6, -12, 44, -0.03)
  s.sets.ranks({ cols: 8, rows: 40, dx: 1.7, dz: 1.9, z0: 4, off: T * 2.4 })
  s.char({ ...GREY, x: 0, z: 1.6, y: 0, h: 2.2, step: T / BEAT, eye: 0, light: 0.95 })
  third(s, 0, u, true)
})
shot(22.55, 23.16, (s, t, u, _b, T) => {
  // 八小时做梦
  s.void('#04060f')
  G.uEyeI.value = 0
  s.look(0, 1.5, 5, 0, 1.5, 0, 38, 0.04 * Math.sin(T))
  s.char({ x: mix(1.4, 1.1, u), y: 0.05 + Math.sin(T * 2) * 0.12, h: 2.4, rz: -0.32, eye: 2, mouth: 4, wind: 0.6, raw: 0.5, light: 0.95, head: -0.08 })
  s.art = (g, w, h) => drawWhaleDream(g, w, h, T, outCubic(t / 0.7))
  third(s, 1, u, false)
  s.post.zoom = hit(t, 8) * 0.4
})
shot(23.16, 24, (s, t, u, _b, T) => {
  // 八小时种朵花：饭碗当花盆
  s.sets.cell.visible = true
  cellLight(0, 1.05)
  s.sets.cellRoomM.uniforms.uGoboX.value = -0.3
  s.look(mix(6.4, 5.7, u), 2.0, mix(3.2, 2.5, u), 5.5, 2.0, -0.6, 38, -0.02)
  s.char({ x: 5.4, z: -0.6, h: 2.5, eye: u > 0.4 ? 0 : 1, mouth: u > 0.4 ? 4 : 0, blue: mix(0.12, 0.62, outCubic(u)), from: [0.232, 0.63], rim: 0.8, rimC: '#ffe2bd', rimD: [-0.006, 0.005], head: 0.04, light: 0.95 })
  s.beam(-0.2, 4.7, 0.2, 5.8, 2.0, -5.6, 2.5, 0.2, '#ffe2bd')
  const v = s.cam.position.clone().set(5.4, 1.66, -0.5).project(s.cam)
  s.art = (g, w, h) => drawFlower(g, (v.x * 0.5 + 0.5) * w, (0.5 - v.y * 0.5) * h, h * 0.27, outCubic(part(t, 0.15, 1.35)), T)
  third(s, 2, u, false)
  s.post.gl = u > 0.9 ? 1 : 0
  s.post.fade = u > 0.95 ? 0 : 1
})

/* ================================================================
 * 第四条 禁止怀念
 * ================================================================ */
const streetLook = (fog = '#150708') => {
  G.uFogC.value.set(fog)
  G.uFogD.value = 0.013
  G.uLit.value = 0.1
  G.uKey.value.set(0.2, 1, 0.35)
  G.uKeyC.value.set('#8f8272')
  G.uAmb.value = 0.09
  G.uEyeI.value = 0.5
}
const lampBeams = (s: Stage, n = 12, I = 0.42) => {
  for (let i = 0; i < n; i++) {
    const [x, y, z] = s.sets.lampPos(i)
    s.beam(x, y, z, x * 0.95, 0, z, 2.3, I, '#ffe6c4')
  }
}

shot(24, 25, (s, t, u, b, T) => {
  streetLook()
  s.sets.street.visible = true
  const z = mix(-26, -20, u)
  s.look(mix(-1.4, -0.7, u), 1.15, z + 4.8, 0.15, 1.75, z, 42, wob(T) * 0.012 - 0.03)
  s.eye(0, 30, -170, 16, { look: [0, -0.5] })
  lampBeams(s)
  s.char({ ...GREY, z, h: 2.4, step: T / BEAT, wind: 0.95, rim: 0.9, rimC: '#ffd9ae', rimD: [0, 0.009], light: 0.75, shade: 0.6 })
  s.sets.wind(T, { x: 0, y: 2.6, z: z + 1, sx: 18, sy: 5, sz: 12, v: 9, n: 46 })
  s.post.flash = hit(t, 6) * 0.6
  s.post.zoom = hit(b, 5) * 0.2
})

shot(25, 26, (s, _t, u, _b, T) => {
  // 一点透视：街道空到只剩她
  streetLook()
  s.sets.street.visible = true
  s.look(0, mix(1.0, 8.5, inOut(u)), mix(6, 15, u), 0, mix(2.4, 2.6, u), -30, 40)
  s.eye(0, 26, -170, 20, { look: [0, -0.6], pupil: 0.35 })
  lampBeams(s, 16, 0.5)
  s.char({ ...GREY, z: -11, h: 2.1, sil: 0.98, rim: 1.2, rimC: '#ff8f63', rimD: [0, 0.009], step: T / BEAT, wind: 0.6 })
  s.sets.wind(T, { x: 0, y: 3, z: -10, sx: 30, sy: 6, sz: 40, v: 6, n: 26 })
  s.post.tone = 0.65
})

const poster = (s: Stage, i: number, x: number, y: number, z: number, h: number, mode: 'smile' | 'gone' | 'blue', sing = 4) => {
  const w = h * 0.72
  s.sets.slab(30 + i, x, y, z, w, h, 0, '#cbbfab')
  s.sets.slab(60 + i, x, y + h * 0.06, z + 0.01, w * 0.88, h * 0.66, 0, mode === 'blue' ? '#0d1b45' : i % 2 ? '#8f160e' : '#1a1413')
  const ch = h * 1.62
  const m = s.char({ x: x, y: y + h * 0.06 - ch * 0.8, z: z + 0.02, h: ch, wind: 0, ph: i, eye: 0, mouth: sing as 3 | 4, red: mode === 'smile' ? 1 : 0, sil: mode === 'gone' ? 1 : 0, silC: '#cbbfab', raw: 0.5, clip: (w * 0.44) / ch })
  m.renderOrder = 2
  // 立绘下半身用海报底边遮住
  const c = s.sets.slab(90 + i, x, y - h * 0.62, z + 0.03, w, h * 0.7, 0, '#cbbfab')
  c.renderOrder = 3
  s.say(mode === 'gone' ? '查无此人' : '通缉', x, y - h * 0.355, z + 0.04, h * 0.14, { fg: mode === 'gone' ? INK : RED, pad: 0.06 })
  s.say(mode === 'gone' ? '微笑已删除' : '未经批准的微笑', x, y - h * 0.448, z + 0.04, h * 0.062, { fg: INK, pad: 0.06 })
}

shot(26, 27, (s, _t, u, b, T) => {
  // 满墙通缉令：罪名是笑过
  G.uFogC.value.set('#120808')
  G.uFogD.value = 0.03
  G.uEyeI.value = 0
  s.sky.visible = false
  s.sets.slab(0, 0, 2, -0.1, 60, 14, 0, '#3a332e')
  const k = inOut(u)
  s.look(mix(-7.2, 0.35, k), mix(2.6, 2.75, k), mix(4.6, 3.5, k), mix(-5.4, 0, k), mix(2.3, 2.34, k), 0, 40, mix(0.1, 0, k))
  for (let c = -4; c <= 2; c++) for (let r = 0; r < 2; r++) poster(s, (c + 4) * 2 + r, c * 1.9, 2.55 - r * 2.55 + (hash(c + r * 9) - 0.5) * 0.08, hash(c * 3 + r) * 0.03, 2.4, 'smile', c === 0 && r === 0 && b > 2.5 ? 3 : 4)
  s.post.whip = [0.016 * (1 - k), 0]
  s.post.exp = 0.95 + pulse(T) * 0.1
})

shot(27, 28, (s, _t, u, b, T) => {
  streetLook('#0f0708')
  s.sets.street.visible = true
  s.eye(0, 30, -170, 12, { look: [0, -0.5] })
  lampBeams(s, 6, 0.4)
  // 回头：一拍转身，灯下的蓝影一拍后消失
  const turn = inOut(part(b, 0.7, 1.15))
  const front = turn > 0.5
  s.look(mix(0.9, 0.5, u), 1.75, mix(-3.4, -4.0, u), front ? -0.25 : 0.2, 1.75, -8, 40, mix(-0.04, 0.04, u))
  const gone = clamp((b - 1.75) / 1.1)
  if (gone < 1) s.char({ x: -2.7, z: -12, h: 2.5, eye: 0, mouth: 4, dis: gone, raw: 0.6, light: 1.2, rim: 0.8, rimC: PALE, wind: 0.5 })
  const m = s.char({ ...GREY, x: 0.75, z: -8, h: 2.5, sil: front ? 0 : 1, eye: 0, rim: 1, rimC: '#ffd0a0', rimD: [front ? 0.006 : -0.006, 0.008], wind: 0.9, light: 0.8, head: front ? 0.08 : 0 })
  m.scale.x *= Math.max(0.06, Math.abs(Math.cos(turn * Math.PI)))
  s.sets.wind(T, { x: 0, y: 2.5, z: -8, sx: 14, sy: 5, sz: 8, v: 9, n: 24 })
  s.post.whip = [Math.sin(turn * Math.PI) * 0.09, 0]
})

const factory = (s: Stage, T: number, fog = '#2a0a06') => {
  G.uFogC.value.set(fog)
  G.uFogD.value = 0.02
  G.uKey.value.set(0.3, 0.7, 0.8)
  G.uKeyC.value.set('#b7a48f')
  G.uAmb.value = 0.13
  G.uEyeP.value.set(0, 14, 6)
  G.uEyeI.value = 0.55
  s.sky.visible = false
  void T
}

shot(28, 29, (s, _t, u, b, T) => {
  // 每天重演：每一拍冲压一个「今天」
  factory(s, T)
  const f = b - Math.floor(b)
  const mv = Math.floor(b) + inOut(part(f, 0.35, 1))
  const pr = f < 0.3 ? 1 - outCubic(f / 0.3) * 0.0 : 1 - outCubic((f - 0.3) / 0.35)
  s.sets.lineAt(mv * 6, clamp(pr), T * 0.35)
  s.look(mix(-6, 3.4, u), 2.0, 6.1, mix(-3.8, 2.4, u), 2.65, 0, 46, 0.05)
  const DAY = '一二三四五六日'
  for (let i = -4; i <= 5; i++) {
    const x = i * 6 + ((mv * 6) % 6) - 0
    const id = i - Math.floor(mv) + 40
    const cy = x < 40 ? pr : 0
    void cy
    s.char({ ...GREY, x, y: 1.18, z: 0.2, h: 1.95, light: 0.85, eye: 1, ph: 0, wind: 0 })
    s.say(`周${DAY[((id % 7) + 7) % 7]}`, x + 0.95, 1.55, 0.8, 0.42, { bg: RED, fg: BONE, pad: 0.16 })
  }
  s.post.shift = 1 + hit(f * BEAT, 8) * 6
  s.post.zoom = hit(f * BEAT, 12) * 0.06
})

shot(29, 30, (s, _t, u, b, T) => {
  // 换了人间：楼从地里长出来，镜头倒转
  cityLook('#250806', 0.38)
  s.sets.city.visible = true
  s.sets.roof.visible = false
  s.sets.cityRise(part(b, 0, 3.8), 1.4)
  s.look(mix(-5, 3, u), mix(4, 22, inOut(u)), mix(30, -8, u), 0, mix(18, 26, u), -140, 66, inOut(part(b, 0.6, 3.8)) * Math.PI)
  s.eye(...EYE, { look: [0, -0.4], pupil: 0.3 + pulse(T) * 0.08 })
  s.post.zoom = hit(u, 7) * 0.4
  s.post.shift = 1 + pulse(T) * 3
})

shot(30, 31, (s, _t, u, b, T) => {
  // 路灯也是眼睛
  streetLook()
  s.sets.street.visible = true
  const [lx, ly, lz] = s.sets.lampPos(5)
  s.look(mix(lx - 3.6, lx - 1.5, inOut(u)), mix(1.0, 3.6, inOut(u)), lz + mix(6.5, 2.6, inOut(u)), lx, ly + 0.1, lz, 40, mix(-0.25, 0.08, u))
  s.eye(lx, ly - 0.1, lz + 0.12, 0.62, { open: smooth((b - 0.4) * 1.4) * (b > 2.9 && b < 3.1 ? 0.1 : 1), hot: 0.72, pupil: mix(0.62, 0.26, u) })
  s.sets.lampLight[5].visible = false
  G.uEyeI.value = 0.8
  lampBeams(s, 14, 0.4)
  s.sets.wind(T, { x: 0, y: 5, z: lz, sx: 16, sy: 6, sz: 10, v: 4, n: 14 })
  s.post.bloom = 0.85
  s.post.zoom = inExpo(u) * 0.6
})

shot(31, 32, (s, _t, u, b) => {
  // 灯把她的影子打在墙上：影子还是会笑的那个
  s.sky.visible = false
  G.uFogC.value.set('#0b0607')
  G.uFogD.value = 0.012
  G.uEyeI.value = 0
  s.sets.slab(0, 0, 4, -6, 44, 26, 0, '#b8ad9b')
  s.sets.slab(1, 0, -7.0, -5.9, 44, 14, 0, '#2a2422')
  const alive = smooth((b - 1.7) / 0.7)
  s.look(mix(1.6, 0.4, inOut(u)), 1.75, mix(5.6, 6.9, u), mix(0.6, 0.1, u), 2.5, -2, 44, 0.02)
  const sh = s.char({ x: 1.0, y: 0, z: -5.8, h: 6.3, sil: 1 - alive, silC: '#17120f', eye: 0, mouth: b > 2.8 ? 3 : 4, head: alive * -0.09, wind: alive * 0.7, raw: 0.5, light: 1.05 })
  sh.renderOrder = 1
  s.char({ ...GREY, x: -1.0, z: 0, h: 2.6, light: 0.62, rim: 1, rimC: '#ffe6c4', rimD: [0.004, 0.008], shade: 0.7, head: alive * 0.07, eye: b > 3 ? 0 : 1 })
  s.beam(-3.5, 9, 5, 0.4, 1, -5, 5.5, 0.3, '#ffe6c4')
  s.post.bloom = 0.6
  s.post.gl = b > 1.6 && b < 1.85 ? 0.7 : 0
})

/* ================================================================
 * 第五条 禁止盛开
 * ================================================================ */
shot(32, 33, planetShot(-1, 1))

shot(33, 34, (s, _t, _u, b, T) => {
  // 对视：一拍一切，瞳孔对瞳孔
  const i = step(b, 3)
  const f = b - i
  if (i % 2 === 0) {
    s.void('#0a0405')
    s.look(0, 0, mix(3.1, 2.5, f) - i * 0.3, 0, 0, 0, 40, (i ? -1 : 1) * 0.06)
    s.eye(0, 0, 0, 1.35, { pupil: 0.22 + 0.2 * Math.exp(-f * 5), hot: 0.74, crack: i ? 0.5 : 0, look: [0, 0] })
  } else {
    s.void('#0a0506')
    const x = i === 1 ? 0.051 : -0.008
    const y = i === 1 ? 2.168 : 2.14
    s.look(x, y, i === 1 ? mix(0.42, 0.33, f) : mix(0.86, 0.72, f), x, y, 0, 30, 0.14)
    s.char({ h: 2.5, eye: 0, mouth: 0, blue: i === 1 ? 0 : 1, raw: 0.7, light: 1, rim: 0, wind: 0.2, shade: 0 })
  }
  s.post.zoom = hit(f * BEAT, 9) * 0.5
  s.post.flash = hit(f * BEAT, 14) * 0.4
  s.post.flashC = i % 2 ? PALE : RED
  s.post.bloom = 0.6
  void T
})

shot(34, 35, (s, t, u, _b, T) => {
  // 囚车呼啸而过，不停站
  terminalLook(T, '#210705')
  s.sets.term.visible = true
  s.sets.flap(T, [{ s: '终点站', t0: 0 }, { s: '不存在', t0: 0 }])
  const x = mix(-75, 88, part(t, 0.15, 1.6))
  s.sets.bus.visible = true
  s.sets.bus.position.set(x, 0, 4.6)
  const near = Math.exp(-Math.pow(x / 16, 2))
  s.look(mix(5.2, 4.2, u) + wob(T * 5) * near * 0.09, 1.35 + wob(T * 6, 3) * near * 0.09, 11.5, 0.6, 1.9, 0, 44, -0.03)
  s.eye(-24, 15, -70, 7, { look: [0.5, -0.4] })
  s.char({ ...GREY, x: 0.9, z: 0.9, h: 2.1, light: 0.85, rim: 0.8, wind: 0.2 + near * 1.5, eye: x > 14 ? 0 : 1, blue: sp(t, 1.0, 1.9) * 0.2 })
  s.sets.wind(T, { x: 0, y: 2, z: 3, sx: 26, sy: 4, sz: 7, v: 6 + near * 8, n: 40 })
  s.post.whip = [near * 0.07, 0]
})

shot(35, 36, (s, _t, u, b, T) => {
  // 「不」字掉了下来 → 存在
  terminalLook(T)
  s.sets.term.visible = true
  const f = clamp((b - 1.7) / 1.3)
  s.sets.flap(T, [{ s: '下一班', t0: 0 }, { s: '不存在', t0: b > 1.7 ? B(35) + BEAT * 1.7 : 0, from: '不存在', blue: b > 1.7, fall: f }])
  s.look(mix(1.2, 0.8, u), mix(2.5, 1.9, u), mix(1.5, 0.7, inOut(u)), mix(0.4, 0.7, u), mix(2.35, 2.03, inOut(u)), -1.5, 46, mix(0.08, -0.06, u))
  G.uEyeI.value = 0.4
  s.post.gl = b > 1.6 && b < 2 ? 0.9 : 0
  s.post.bloom = 1.4
  s.post.shift = 1 + hit(b - 1.7, 2) * 5
})

shot(36, 37, (s, _t, u, b, T) => {
  carousel(s, T, u, -1, smooth(u * 1.3 - 0.1), 1, { eye: 0, mouth: b > 2 ? s.sing(T) : 4, blue: 0.2 + 0.5 * inOut(u), wind: 0.5, light: 1 })
  s.ring(0, 0.05, 0, 14, T * 2, { flat: true, I: 0.8 * u, n: 7 })
})

shot(37, 38, (s, t, u, _b, T) => {
  album(s, T, t, true)
  s.post.zoom = inExpo(u) * 0.7
  s.post.flashC = PALE
  s.post.flash = inExpo(u) * 0.8
})

shot(38, 38.8, (s, t, u, _b, T) => {
  // 广播喇叭开成花
  G.uFogC.value.set('#0b1434')
  G.uSkyUp.value.set('#04060f')
  G.uFogD.value = 0.016
  G.uKey.value.set(0.4, 0.7, 0.6)
  G.uKeyC.value.set('#dfe6ff')
  G.uAmb.value = 0.2
  G.uEyeP.value.set(0, 20, -120)
  G.uEyeC.value.set(PALE)
  G.uEyeI.value = 0.35
  const f = backOut(part(t, 0, 1.0), 1.1)
  s.sets.hornsAt(T, f * 1.0, t * 38, 0.75)
  s.look(mix(-3, 1.2, outCubic(u)), mix(1.7, 7.2, inOut(u)), mix(4.4, 9.5, inOut(u)), 0, mix(2.6, 1.8, u), -9, 50, mix(-0.12, 0.05, u))
  s.char({ x: 0.1, y: 0, z: -2.4, h: 2.9, mouth: s.sing(T), eye: 2, raw: 0.6, wind: 0.6, light: 1.05 })
  s.post.flash = hit(t, 6) * 0.9
  s.post.flashC = PALE
  s.post.bar = mix(0.118, 0, outExpo(u * 2.4))
  s.post.bloom = 1.3
  s.post.tone = 0.3
})

shot(38.8, 39.55, (s, t, u) => {
  // 切断。只剩一条平线
  s.void('#050405')
  s.look(0, 1.6, 13, 0, 1.6, 0, 40)
  s.char({ ...GREY, h: 1.5, y: -0.02, light: 1.05, wind: 0, rim: 0.8, rimC: BONE })
  s.art = (g, w, h) => ekg(g, w, h, 0.669, part(t, 0, 1.1), u > 0.72, BONE)
  s.post.bar = mix(0.02, 0.3, outExpo(u * 3))
  s.post.gl = hit(t, 6)
})

/* ================================================================
 * 第六条 禁止歌唱
 * ================================================================ */
shot(39.55, 41, (s, t, u, _b, T) => {
  s.void('#070306')
  G.uFogC.value.set('#070306')
  G.uFogD.value = 0.02
  G.uEyeI.value = 0
  G.uKey.value.set(0.5, 0.6, 0.8)
  const bt = pulse(T, 4)
  const burst = part(t, 2.1, 2.86)
  s.sets.heartAt(T, Math.max(bt, burst), burst, 1, 0.8 + burst * 2)
  const a = mix(-0.7, 0.35, inOut(u))
  const z = mix(8.5, 5.0, inOut(part(t, 0, 2.1))) + outExpo(burst) * 1.5
  s.look(Math.sin(a) * z, 0.2 + wob(T) * 0.1, Math.cos(a) * z, 0, 0, 0, 42, mix(-0.2, 0.05, u))
  s.ring(0, 0, -1.5, 8 + burst * 10, T * 3, { I: 0.35 + bt * 0.4 + burst, n: 7 })
  s.post.shift = 1 + bt * 3 + hit(t - 2.1, 3) * 8
  s.post.flash = hit(t - 2.1, 7) * 0.8 + inExpo(part(t, 2.5, 2.86)) * 0.9
  s.post.flashC = PALE
})

shot(41, 42, (s, _t, u, b, T) => {
  // 网里有一格变成蓝色，然后是旁边那格
  const k = inOut(u)
  s.look(mix(20, 3.2, k), mix(30, 47.2, k), mix(16, -31.5, k), mix(4, 2.6, k), mix(44, 47.2, k), -40, mix(66, 52, k), mix(0.25, 0, k))
  panorama(s, 0.95, smooth((b - 1.6) / 2.4) * 0.35)
  const c = s.sets.cellM.uniforms
  c.uHero.value.set(0, 8)
  c.uHeroI.value = 1
  s.char({ x: 2.6, y: 45.35, z: -39.1, h: 3.9, mouth: s.sing(T), eye: 2, raw: 0.6, wind: 0.4, light: 1.1, rim: 0.6, rimC: PALE })
  s.ring(2.6, 47.6, -40.4, 16 * k + 2, T * 2.4, { I: 0.6 * k, n: 6 })
  s.post.zoom = hit(u, 8) * 0.6
})

shot(42, 43, (s, _t, u, b, T) => {
  // 全城探照灯一束束转向屋顶
  cityLook('#360a07', 0.5)
  const a = mix(0.9, 0.35, inOut(u))
  s.look(Math.sin(a) * mix(26, 11, u), mix(54, 48, u), 41 + Math.cos(a) * mix(26, 11, u), 0, mix(50, 48.2, u), 38, 46, mix(0.1, -0.05, u))
  s.eye(...EYE, { pupil: mix(0.4, 0.14, u), look: [0, -0.5], hot: 1.2 })
  onRoof(s, { mouth: 0, eye: b > 2 ? 0 : 1, wind: 0.9 })
  for (let i = 0; i < 7; i++) {
    const on = outExpo((b - i * 0.45) / 0.9)
    const x = (i - 3) * 38
    s.beam(x * 0.62, 100 + hash(i) * 16, -190, mix(x * 1.6 + Math.sin(T + i) * 30, 0, on), mix(90, 47.6, on), mix(60, 41, on), mix(16, 3.4, on), 0.3 + 0.4 * on, i % 2 ? '#ff6a48' : BONE, 0.25)
  }
  s.post.exp = 0.95 + pulse(T) * 0.3
  s.post.shift = 1 + pulse(T) * 3
})

shot(43, 44, (s, _t, u, b, T) => {
  // 灼伤 → 用饭碗把光反射回去
  cityLook('#3a0b07', 0.4)
  const back = part(b, 2, 2.3)
  const over = (1 - back) * smooth(b / 1.8)
  s.look(mix(-1.4, -0.6, u) + wob(T * 6) * over * 0.03, 47.4 + wob(T * 7, 2) * over * 0.03, mix(45.6, 44.8, u), 0.1, 47.75, 41, 40, mix(0.07, -0.06, u))
  s.eye(0, 62, 4, 9, { pupil: 0.12, hot: 1.3 + over, look: [0, -0.4], crack: back * 0.7 })
  onRoof(s, { mouth: back ? s.sing(T) : 0, eye: back ? 0 : 2, over: over * 0.8, rim: 1.4 * (1 - back) + 0.5, rimC: back ? PALE : '#ffcaa8', wind: 1.1, raw: 0.6, h: 2.6 })
  s.beam(0, 60, 6, 0, 47.4, 41.4, 2.4, 0.9 * (1 - back * 0.9), BONE, 0.3)
  if (back) {
    for (let i = 0; i < 9; i++) {
      const th = (i / 9) * TAU + T * 0.4
      s.beam(0.02, 47.42, 40.85, Math.cos(th) * 30, 47.4 + Math.sin(th) * 22, 32, 3.2 * back, 0.5, i % 3 ? BLUE : PALE)
    }
    s.ring(0.02, 47.42, 40.7, 14 * outExpo(back * (b - 1.9)), T * 3, { I: 1.2, n: 5 })
  }
  s.post.flash = hit((b - 2) * BEAT, 6) * (b >= 2 ? 1 : 0) + hit(u, 9) * 0.5
  s.post.flashC = b >= 2 ? PALE : BONE
  s.post.bloom = 1.25
})

shot(44, 45, (s, _t, u, _b, T) => {
  // 迷茫：迷宫里的蓝线自己找到出口
  G.uFogC.value.set('#120607')
  G.uFogD.value = 0.012
  G.uKey.value.set(0.55, 0.75, 0.35)
  G.uKeyC.value.set('#c9bba6')
  G.uEyeI.value = 0
  G.uAmb.value = 0.1
  const f = inOut(u * 0.97 + 0.03)
  s.sets.mazeAt(f)
  const [x, z] = s.sets.pathAt(f)
  const k = inOut(part(u, 0.25, 1))
  s.look(mix(x * 0.75 - 4, 0, k), mix(13, 62, k), mix(z + 11, 14, k), mix(x, 0, k), 0, mix(z, 0, k), 48, mix(0.4, 0, k))
  s.ring(x, 4.4, z, 7, T * 3, { flat: true, I: 0.9, n: 4 })
  s.post.tone = 0.7
  s.post.bloom = 1.3
})

shot(45, 46, (s, _t, u, b, T) => {
  // 刀落下，扎进地面；松开手，它是话筒
  s.void('#0a0405')
  G.uFogC.value.set('#0a0405')
  G.uFogD.value = 0.01
  G.uKey.value.set(-0.6, 0.5, 0.7)
  G.uEyeI.value = 0
  const land = 1.0
  const sw = 2.0
  s.sets.slab(0, 0.6, 1.5, -5, 3.2, 20, 0.6, b < sw ? '#a5150c' : '#12327e')
  s.sets.slab(1, 0, -3, -2, 40, 6, 0, '#191312')
  const y = mix(9, 1.72, inCubic(part(b, 0, land)))
  if (b < sw) {
    const k = s.sets.blade
    k.visible = true
    k.position.set(0, y, 0)
    k.rotation.set(0, 0.35 + T * 0.2, Math.PI + (b > land ? Math.sin(b * 40) * 0.05 * hit(b - land, 3) : 0))
    k.scale.setScalar(0.8)
  } else {
    const m = s.sets.mic
    m.visible = true
    m.position.set(0, 0, 0)
    m.scale.setScalar(mix(1.25, 1.1, outExpo((b - sw) * 1.4)))
    s.char({ x: mix(1.5, 0.75, outExpo((b - sw) / 1.4)), y: -0.05, z: -0.7, h: 2.35, eye: b > 3 ? 0 : 1, mouth: 4, wind: 0.5, raw: 0.6, rim: 0.7, rimC: PALE })
  }
  s.look(mix(-0.7, 0.35, u), mix(1.0, 1.55, u), mix(4.3, 3.3, inOut(u)), 0.2, 1.4, 0, 40, mix(-0.09, 0.03, u) + wob(T * 9) * 0.03 * hit((b - land) * BEAT, 6) * (b > land ? 1 : 0))
  s.post.flash = (b > sw ? hit((b - sw) * BEAT, 7) : 0) + (b > land ? hit((b - land) * BEAT, 12) * 0.5 : 0)
  s.post.flashC = b > sw ? PALE : BONE
  s.post.shift = 1 + (b > land ? hit((b - land) * BEAT, 6) * 9 : 0)
})

shot(46, 47, (s, _t, u, b, T) => {
  cityLook('#16102a', 0.35)
  G.uWaveC.value.set(0, 46, 40)
  G.uWaveR.value = 60 + u * 60
  const cut = b < 2
  const k = cut ? b / 2 : (b - 2) / 2
  if (cut) s.look(mix(0.62, 0.38, k), 48.15, mix(43.1, 42.75, k), 0.04, 48.18, 41, 34, mix(-0.09, -0.02, k))
  else s.look(mix(-3.4, -1.8, outCubic(k)), 46.55, mix(45.4, 46.2, k), 0.2, 48.0, 41, 42, 0.12 - k * 0.08)
  s.eye(...EYE, { pupil: 0.36, look: [Math.sin(T * 9) * 0.2, -0.4], crack: 0.7, hot: 0.8 })
  onRoof(s, { mouth: s.sing(T), eye: b > 1 && b < 3 ? 2 : 0, head: Math.sin(T * 6.4) * 0.06, raw: 0.6, wind: 0.9, rimC: '#6da8ff', light: 1.1 })
  s.sets.mic.visible = true
  s.sets.mic.position.set(cut ? 0.33 : 0.42, 46, 41.45)
  s.sets.mic.scale.setScalar(cut ? 1.08 : 1.2)
  s.ring(0, 47.9, 40.2, 10, T * 3, { I: 0.6 + mid(T) * 0.9, n: 6 })
  s.post.zoom = hit(b - (cut ? 0 : 2), 8) * 0.3 + low(T) * 0.02
  s.post.flashC = PALE
  s.post.flash = hit(b, 7) * 0.6
})

shot(47, 48, (s, t, u, b, T) => {
  // 与第一段同一机位，这一次蓝色顺着街道烧过去
  cityLook('#180a1c', 0.4)
  G.uWaveC.value.set(0, 46, 40)
  G.uWaveR.value = mix(40, 330, inOut(u))
  const k = outCubic(u)
  s.look(mix(0, 16, k), mix(48.2, 78, k), mix(46, 130, inOut(u)), 0, mix(48, 28, k), mix(41, -150, k), mix(38, 46, k), mix(-0.12, 0, k))
  s.eye(...EYE, { pupil: 0.3, crack: 1, look: [Math.sin(T * 11) * 0.3, -0.3], hot: mix(1, 0.6, u), open: mix(1, 0.55, inOut(u)) })
  onRoof(s, { mouth: s.sing(T), eye: 2, raw: 0.6, rimC: PALE })
  s.ring(0, 47.6, 40, mix(5, 60, k), T * 2.6, { I: 1, n: 8 })
  title(s, T, smooth(b / 3) * 0.9)
  for (let i = 0; i < 5; i++) s.beam((i - 2) * 30, 70, -262, Math.sin(T * 2.7 + i * 1.9) * 120, 60, -20, 12, 0.3, i % 2 ? '#ff5a3c' : BONE, 0.5)
  s.post.zoom = hit(t, 6) * 0.25 + inExpo(part(u, 0.65, 1)) * 0.8
  s.post.fade = 1 - part(u, 0.97, 1)
})

/* ================================================================
 * 第七条
 * ================================================================ */
/** 活 / 下 / 去：三拍三个硬切；第 v 种舞台 */
const live = (v: number): Fn => (s, _t, _u, b, T) => {
  s.hideLyric = true
  const i = step(b, 2)
  const f = (b - i) * BEAT
  const ch = '活下去'[i]
  const slam = outExpo(f * 4.5)
  G.uFogD.value = 0
  G.uEyeI.value = 0
  G.uKey.value.set(-0.45, 0.5, 0.8)
  G.uAmb.value = 0.2
  G.uKeyC.value.set(BONE)
  const scheme = [
    [['#b3170d', '#ece4d4'], ['#0a0809', '#d81e12'], ['#d9cfbd', '#141012']],
    [['#0a0809', '#ece4d4'], ['#d9cfbd', '#b3170d'], ['#b3170d', '#ece4d4']],
    [['#d9cfbd', '#1c3f9a'], ['#b3170d', '#ece4d4'], ['#0a1230', '#7fb2ff']],
    [['#0a1230', '#9cc6ff'], ['#0d1f5c', '#ece4d4'], ['#1d4fd0', '#f4efe4']],
  ][v][i]
  s.void(scheme[0])
  G.uFogC.value.set(scheme[0])
  const sd = [1, -1, 1][i] * (v % 2 ? -1 : 1)
  const line = v % 2 === 1
  const put = (c: string, x: number, sc: number, col: string, ry: number) => s.glyph(c, { x, y: 0.02, s: sc, d: 0.42, ry, col, em: col, emI: 0.28 })
  s.sets.slab(0, -sd * 1.5, 0, -1.4, 0.9, 9, sd * 0.55, i % 2 ? '#1a1413' : v > 1 ? '#123a9c' : '#5a0c07')
  if (line) {
    // 三个字一拍一个砸成一行
    s.look(sd * 0.25, -0.5 + i * 0.12, 3.3 - f * 0.25, 0, 0, 0, 40, sd * 0.04)
    for (let k = 0; k <= i; k++) put('活下去'[k], (k - 1) * 1.16, k === i ? mix(2.4, 1.12, slam) : 1.12 + pulse(T) * 0.03, scheme[1], (1 - k) * 0.1)
  } else {
    s.look(sd * mix(1.2, 0.8, slam), -0.3 + i * 0.2, mix(2.7, 2.35, slam) + f * 0.12, 0, 0, 0, 40, sd * 0.07)
    put(ch, 0, mix(2.2, 1.16, slam), scheme[1], sd * 0.12)
  }
  s.post.flash = hit(f, 18) * 0.55
  s.post.flashC = v > 1 ? PALE : BONE
  s.post.shift = 1.5 + hit(f, 9) * 10
  s.post.zoom = hit(f, 18) * 0.4
  s.post.bloom = 0.35
  s.post.vig = 0.7
  s.post.bar = 0.05
}

shot(48, 48.75, live(0))
shot(48.75, 50, (s, t, u, b, T) => {
  // 冲压机落到她头顶，停住。齿轮卡死
  factory(s, T, '#330b06')
  const stop = 2.6
  const f = b - Math.floor(b)
  const jam = b > stop ? 1 : 0
  const mv = jam ? 0 : (b - stop) * 2.0
  const pr = jam ? 0.18 + Math.sin(T * 60) * 0.012 * (1 - part(b, stop, 5)) : clamp(1 - outCubic((f - 0.3) / 0.35))
  s.sets.lineAt(mv, pr, jam ? stop * BEAT * 0.4 : t * 0.4, jam)
  s.look(mix(-2.6, 0.9, inOut(u)), mix(1.9, 2.35, u), mix(7.2, 4.5, inOut(u)), 0, mix(2.6, 2.55, u), 0, 44, mix(-0.07, 0.03, u) + jam * wob(T * 9) * 0.02 * hit((b - stop) * BEAT, 2))
  for (let i = -3; i <= 3; i++) {
    const x = i * 6 + mv
    if (i === 0) s.char({ x, y: 1.18, z: 0.4, h: 2.0, eye: jam ? 0 : 1, mouth: jam ? s.sing(T) : 0, blue: jam ? outCubic((b - stop) / 1.6) : 0.08, raw: 0.6, wind: jam * 0.6, rim: 0.7, light: 1 })
    else s.char({ ...GREY, x, y: 1.18, z: 0.2, h: 1.95 })
  }
  if (jam) s.ring(0, 2.5, 0.1, 6, T * 3, { I: 0.7, n: 5 })
  s.say('不合格', 1.45, 1.75, 0.9, 0.44, { bg: b > stop ? '#1d4fd0' : RED, fg: BONE, pad: 0.18, rz: -0.08, a: b > 0.8 ? 1 : 0 })
  s.post.shift = 1 + (jam ? hit((b - stop) * BEAT, 4) * 10 : hit(f * BEAT, 8) * 4)
  s.post.flash = jam ? hit((b - stop) * BEAT, 9) * 0.6 : 0
  s.post.flashC = PALE
})

shot(50, 50.75, live(1))
shot(50.75, 52, (s, _t, u, b, T) => {
  // 没人能听见：监视器里她在唱，音轨被切断
  s.void('#050405')
  G.uFogC.value.set('#050405')
  G.uFogD.value = 0.03
  G.uEyeI.value = 0.2
  G.uKeyC.value.set('#6f665c')
  G.uAmb.value = 0.06
  s.sets.hornsAt(T, 0, -10)
  const k = inOut(u)
  s.look(0.1, mix(2.75, 5.4, outCubic(u)), mix(-1.2, 9.5, k), 0, mix(2.55, 2.0, k), -4, 42, 0)
  s.char({ x: 0, z: -3.6, y: 0.1, h: 2.9, mouth: s.sing(T), eye: 2, raw: 0.4, light: mix(1, 0.75, k), wind: 0.25, blue: mix(1, 0.5, k) })
  s.ring(0, 2.3, -3.8, 4.6, T * 1.4, { I: 0.6 * (1 - k), n: 5 })
  s.post.cctv = 0.9
  s.post.gl = hash(Math.floor(T * 8)) > 0.8 ? 0.35 : 0
  s.art = (g, w, h) => {
    g.fillStyle = RED
    g.font = `${h * 0.036}px ${HEAVY}`
    g.textAlign = 'left'
    g.textBaseline = 'middle'
    if (b % 1 < 0.65) {
      g.beginPath()
      g.arc(w * 0.075, h * 0.2, h * 0.011, 0, TAU)
      g.fill()
    }
    g.fillText('音频已切断', w * 0.09, h * 0.202)
    ekg(g, w, h, 0.79, 1, false, 'rgba(236,228,212,.55)')
  }
})

shot(52, 52.75, live(2))
shot(52.75, 54, (s, t, _u, b, T) => {
  // 方阵里一个零件停下，然后是下一个
  cityLook('#1a0c1c', 0.3)
  s.sets.city.visible = true
  s.sets.roof.visible = false
  const k = b / 5
  const R = Math.max(0, (b - 0.8) * 9)
  G.uMarch.value = mix(1.2, 0, smooth((b - 1.2) / 2))
  G.uWaveC.value.set(0, 0, 0)
  G.uWaveR.value = R * 1.2
  s.sets.ranks({
    cols: 14, rows: 62, z0: -0.4, off: Math.min(t, 0.9) * 2.6,
    blue: (r, c) => smooth((R - Math.hypot((c - 6.5) * 1.5, r * 2.1 - 5) - hash(r * 14 + c) * 3) / 2),
    ry: (_i, r, c) => 0.25 * Math.sin(c * 3 + r) * smooth((b - 2) / 2),
  })
  s.look(mix(2.2, -0.8, inOut(k)), mix(1.75, 6.6, inOut(k)), mix(6.2, 17, inOut(k)), 0, mix(1.7, 4.2, k), -30, 46, mix(-0.06, 0.03, k))
  s.eye(...EYE, { crack: 1, look: [Math.sin(T * 13) * 0.4, -0.6], open: mix(1, 0.4, k), hot: 0.8 })
  s.char({ x: 0, z: 2.4, h: 2.3, raw: 0.6, eye: b > 1 ? 0 : 1, mouth: b > 1.4 ? s.sing(T) : 0, blue: outCubic((b - 0.7) / 1.2), wind: 0.5, step: b < 1 ? T / BEAT : 0 })
  if (b > 0.8) s.ring(0, 0.06, 2.4, R * 1.1 + 0.1, T * 2, { flat: true, I: 0.9, n: 6 })
  s.post.shift = 1 + pulse(T) * 2
})

shot(54, 54.7, live(3))
shot(54.7, 55.9, (s, t, u, _b, T) => {
  // 两个她隔着铁栅，灰色的那个终于听见
  s.void('#04060f')
  G.uFogC.value.set('#04060f')
  G.uEyeI.value = 0
  const near = inOut(part(t, 0, 1.7))
  s.look(0, 2.05, mix(3.6, 2.25, inOut(u)), 0, 2.12, 0, 38, 0)
  const lit = outCubic(part(t, 0.7, 1.9))
  s.char({ x: mix(-0.98, -0.42, near), h: 2.5, z: 0, rz: -0.05 * near, eye: lit > 0.45 ? 0 : 1, mouth: lit > 0.8 ? 4 : 0, blue: lit, from: [0.42, 0.75], raw: 0.6, light: 0.98, rim: 0.7, rimC: PALE, rimD: [0.006, 0.003], wind: 0.1, head: -0.05 * near })
  s.char({ x: mix(0.98, 0.42, near), h: 2.5, z: 0.02, rz: 0.05 * near, flip: true, eye: 2, mouth: s.sing(T), raw: 0.6, light: 1.08, rim: 0.7, rimC: PALE, rimD: [0.006, 0.003], wind: 0.35, head: -0.05 * near })
  for (let i = -5; i <= 5; i++) {
    const y = outExpo(part(t, 0.7 + Math.abs(i) * 0.07, 1.6 + Math.abs(i) * 0.07)) * 6
    s.sets.slab(100 + i, i * 0.42, 2 + y, 0.5, 0.055, 5, 0, '#0c0a0b')
  }
  s.ring(0, 2.1, -0.6, 4.5, T * 2.2, { I: 0.45 + lit * 0.5, n: 6 })
  s.post.flash = inExpo(part(t, 1.9, 2.36)) * 0.95
  s.post.flashC = PALE
  s.post.bloom = 1.15
})

S.push({
  a: B(55.9), b: DURATION + 1,
  f: (s, t, _u, _b, T) => {
    // 城市没有变。恒日重新睁开。但有几扇窗还是蓝的。
    cityLook('#1c0706', 0.12)
    G.uBlueP.value = mix(0.5, 0.05, outCubic(t / 1.6))
    const k = outCubic(t / 2.6)
    s.look(0, mix(56, 60, k), mix(62, 80, k), 0, mix(50, 49, k), -40, 42)
    s.eye(...EYE, { open: smooth((t - 0.5) / 1.1), pupil: 0.3, look: [0, -0.4], hot: 0.8 })
    onRoof(s, { mouth: 4, eye: 0, raw: 0.6, wind: 0.6, z: 43 })
    s.sets.crowd.mesh.visible = false
    s.ring(0, 47.4, 42, 7, T * 1.2, { I: 0.55, n: 5 })
    s.art = (g, w, h) => {
      const p = part(t, 0.35, 1.25)
      if (p <= 0) return
      g.save()
      g.beginPath()
      g.rect(0, 0, w * mix(0.28, 0.75, p), h)
      g.clip()
      g.fillStyle = '#9cc6ff'
      g.shadowColor = BLUE
      g.shadowBlur = h * 0.03
      g.font = `${h * 0.115}px ${HAND}`
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      g.fillText('第七条 活下去', w / 2, h * 0.5)
      g.restore()
    }
    s.post.flash = hit(t, 3.2)
    s.post.flashC = PALE
    s.post.fade = 1 - part(T, 112.75, 113.3)
  },
})

export const SHOTS = S.sort((a, b) => a.a - b.a)
export const PANEL_ROWS = Sets.PH

export function direct(s: Stage, T: number) {
  T = clamp(T, 0, DURATION)
  s.reset(T)
  let i = SHOTS.length - 1
  while (i > 0 && SHOTS[i].a > T) i--
  const sh = SHOTS[i]
  const t = T - sh.a
  // city 楼群高度在「换了人间」里被改写，离开该镜头时复位
  if (dirty && !(T >= B(29) && T < B(30))) {
    s.sets.cityRise(1)
    dirty = false
  }
  if (T >= B(29) && T < B(30)) dirty = true
  s.sets.term.children[1].visible = true
  s.sets.lampLight.forEach(l => (l.visible = true))
  sh.f(s, t, clamp(t / (sh.b - sh.a)), t / BEAT, T)
  return i
}
let dirty = false
export { HEAVY }
