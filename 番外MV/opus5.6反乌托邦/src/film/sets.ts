import * as THREE from 'three'
import { Inst, SLOGAN, Stage, boxG, citizenG, cubeG, flatMat, gearG, hornG } from './stage'
import { BLUE, BONE, C, INK, RED, cellsMat, ink, type InkMat } from './shaders'
import { TAU, clamp, hash, mix, outCubic, smooth } from './time'

const mesh = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => {
  const o = new THREE.Mesh(g, m)
  o.position.set(x, y, z)
  o.scale.set(sx, sy, sz)
  return o
}

export class Sets {
  private all: THREE.Group[] = []
  private group() {
    const g = new THREE.Group()
    g.visible = false
    this.s.scene.add(g)
    this.all.push(g)
    return g
  }
  hideAll() {
    this.all.forEach(g => (g.visible = false))
  }
  constructor(private s: Stage) {
    this.buildCity()
    this.buildPan()
    this.buildCell()
    this.buildPlanet()
    this.buildTerminal()
    this.buildLine()
    this.buildStreet()
    this.buildMaze()
    this.buildBloom()
    this.buildHorns()
    this.buildHeart()
    this.buildProps()
  }

  crowd = new Inst(citizenG(), ink({ vc: true, color: '#8a837a' }), 1400)
  papers = new Inst(new THREE.PlaneGeometry(0.42, 0.58, 1, 1), ink({ color: '#d8d0c0', side: THREE.DoubleSide }), 90)

  /* ================= 恒日城 ================= */
  city!: THREE.Group
  private cityT!: Inst
  private cityH: number[][] = []
  roof!: THREE.Group
  cityFloor!: THREE.Mesh
  private buildCity() {
    const g = (this.city = this.group())
    const list: number[][] = []
    let k = 1
    for (let side = -1; side <= 1; side += 2)
      for (let row = 0; row < 4; row++)
        for (let z = 30; z > -270; z -= 13 + row * 3) {
          const r = hash(k++), r2 = hash(k++), r3 = hash(k++)
          const w = 9 + r * 6 + row * 2
          const x = side * (19 + row * 17 + w * 0.5 + r2 * 3)
          const h = 22 + row * 16 + r3 * r3 * 52
          list.push([x, h, z, w, 10 + r2 * 4 + row, k])
          if (r3 > 0.55) list.push([x - side * w * 0.2, h + 8 + r * 14, z, w * 0.45, 5, k + 0.5])
        }
    // 远景天际线
    for (let i = 0; i < 90; i++) {
      const a = -Math.PI * (0.08 + 0.84 * hash(i + 900))
      const R = 330 + hash(i + 77) * 160
      list.push([Math.cos(a) * R, 40 + hash(i + 5) * 120, Math.sin(a) * R + 20, 18 + hash(i) * 26, 20, i])
    }
    this.cityH = list
    this.cityT = new Inst(boxG, ink({ win: 1.5, color: '#6d665d', panel: 6 }), list.length)
    this.cityRise(1)
    this.cityFloor = mesh(new THREE.PlaneGeometry(1400, 1400).rotateX(-Math.PI / 2), ink({ color: '#4a443f', wet: true, panel: 5 }), 0, 0, -100)
    // 恒日的基座：阶梯金字塔 + 双臂
    const pm = ink({ color: '#4d4640', panel: 8, win: 2.6 })
    const pl = ink({ color: '#3b3531', panel: 8 })
    g.add(this.cityT.mesh, this.cityFloor)
    for (let i = 0; i < 5; i++) g.add(mesh(boxG, i % 2 ? pl : pm, 0, i * 9, -292, 96 - i * 17, 9.2, 60 - i * 9))
    for (const x of [-1, 1]) {
      const arm = mesh(boxG, pl, x * 34, 34, -292, 9, 66, 14)
      arm.rotation.z = x * -0.12
      g.add(arm, mesh(boxG, pl, x * 47, 60, -292, 5, 74, 8))
    }
    // 喇叭柱
    const n = 30
    const poles = new Inst(boxG, ink({ color: '#2c2725' }), n)
    const horns = new Inst(hornG(), (this.cityHornM = ink({ color: '#7d756b', horn: true, side: THREE.DoubleSide })), n * 3)
    for (let i = 0; i < n; i++) {
      const sd = i % 2 ? 1 : -1
      const z = 6 - Math.floor(i / 2) * 15
      poles.put(i, sd * 14.6, 0, z, 0.35, 11.5, 0.35)
      for (let j = 0; j < 3; j++) horns.put(i * 3 + j, sd * 14.6, 11.4 - j * 1.5, z + 0.1, 1.5, 1.5, 1.5, 0.18, -sd * (0.2 + j * 0.75), 0)
    }
    poles.done()
    horns.done()
    g.add(poles.mesh, horns.mesh)
    // 屋顶
    const r = (this.roof = new THREE.Group())
    const rm = ink({ color: '#7a7268', panel: 2.5 })
    r.add(mesh(boxG, ink({ color: '#5f5850', win: 1.5, panel: 6 }), 0, -44, 0, 15, 44, 11))
    r.add(mesh(boxG, rm, 0, -0.3, 0, 16, 0.6, 12), mesh(boxG, rm, 0, 0, -5.8, 16, 0.55, 0.4), mesh(boxG, rm, -7.8, 0, 0, 0.4, 0.55, 12), mesh(boxG, rm, 7.8, 0, 0, 0.4, 0.55, 12))
    const dk = ink({ color: '#2b2624' })
    for (const [x, z, h] of [[-5.6, -3.6, 7], [6.2, -4.4, 5], [-6.8, 1.4, 3.6]]) {
      r.add(mesh(boxG, dk, x, 0, z, 0.09, h, 0.09))
      for (let i = 0; i < 4; i++) r.add(mesh(cubeG, dk, x, h - 0.4 - i * 0.5, z, 1.5 - i * 0.28, 0.05, 0.05))
    }
    r.add(mesh(boxG, rm, 5, 0, -2.6, 2.6, 1.7, 2.2), mesh(boxG, dk, 4.4, 1.7, -2.6, 0.5, 0.9, 0.5))
    r.position.set(0, 46, 40)
    g.add(r)
  }
  cityHornM!: InkMat
  /** f：楼群生长 0..1；wave 为沿 z 的延迟 */
  cityRise(f: number, wave = 0) {
    this.cityH.forEach((b, i) => {
      const u = f >= 1 ? 1 : outCubic(clamp(f * (1 + wave) - wave * clamp((30 - b[2]) / 300)))
      this.cityT.put(i, b[0], 0, b[2], b[3], Math.max(0.05, b[1] * u), b[4])
      this.cityT.tag(i, hash(b[5]))
    })
    this.cityT.done()
  }
  /** 方阵 */
  ranks(o: { cols?: number; rows?: number; dx?: number; dz?: number; z0?: number; y?: number; ry?: (i: number, r: number, c: number) => number; blue?: (r: number, c: number) => number; off?: number; gap?: number } = {}) {
    const { cols = 14, rows = 60, dx = 1.5, dz = 2.1, z0 = 0, y = 0, off = 0, gap = 1.6 } = o
    let i = 0
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        if (i >= this.crowd.n) break
        const x = (c - (cols - 1) / 2) * dx + (c < cols / 2 ? -gap / 2 : gap / 2)
        const z = z0 - r * dz + (((off % dz) + dz) % dz)
        this.crowd.put(i, x, y, z, 1, 1 + hash(i) * 0.04, 1, 0, o.ry ? o.ry(i, r, c) : 0)
        this.crowd.tag(i, hash(i), 0, o.blue ? o.blue(r, c) : 0, 0)
        i++
      }
    this.crowd.done(i)
    this.crowd.mesh.visible = true
  }

  /* ================= 环形监狱 ================= */
  pan!: THREE.Group
  cellM!: THREE.ShaderMaterial
  static PR = 40
  static PH = 112
  private buildPan() {
    const g = (this.pan = this.group())
    this.cellM = cellsMat(48, 20, Sets.PR, Sets.PH)
    g.add(mesh(new THREE.CylinderGeometry(Sets.PR, Sets.PR, Sets.PH, 96, 1, true).translate(0, Sets.PH / 2, 0), this.cellM))
    const m = ink({ color: '#4b443e', panel: 4 })
    g.add(mesh(new THREE.CircleGeometry(Sets.PR, 64).rotateX(-Math.PI / 2), ink({ color: '#3b3632', wet: true, panel: 4 })))
    g.add(mesh(new THREE.CylinderGeometry(4.6, 6.4, 52, 24).translate(0, 26, 0), m))
    for (let i = 0; i < 6; i++) g.add(mesh(new THREE.CylinderGeometry(6.6, 6.6, 0.8, 32), m, 0, 6 + i * 8, 0))
    const br = ink({ color: '#38322f', panel: 3 })
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4
      const b = mesh(cubeG, br, Math.sin(a) * 20, 8 + i * 11, Math.cos(a) * 20, 1.6, 0.6, 40)
      b.rotation.y = a
      if (i !== 4 && i !== 5) g.add(b)
    }
  }

  /* ================= 牢房 ================= */
  cell!: THREE.Group
  cellRoomM!: InkMat
  private buildCell() {
    const g = (this.cell = this.group())
    const m = (this.cellRoomM = ink({ color: '#a59c8e', gobo: true, panel: 2.2, side: THREE.BackSide }))
    g.add(mesh(boxG, m, 6, 0, 0, 12, 7, 11))
    const o = ink({ color: '#8e867a', gobo: true })
    g.add(mesh(boxG, o, 9.4, 0.55, -3.6, 4.4, 0.3, 2.2), mesh(boxG, o, 11.2, 0, -3.6, 0.3, 0.6, 2.2), mesh(boxG, o, 7.4, 0, -3.6, 0.3, 0.6, 2.2))
    // 窗格实体
    const d = ink({ color: '#1a1615' })
    for (let i = -2; i <= 2; i++) g.add(mesh(cubeG, d, 0.06, 4.6, i * 0.87, 0.1, 2.6, 0.12))
    const horn = mesh(hornG(), ink({ color: '#8a8175', side: THREE.DoubleSide }), 6.6, 5.7, -5.3, 1.1, 1.1, 1.1)
    horn.rotation.set(0.35, 0, 0)
    g.add(horn)
  }

  /* ================= 小行星终点站 ================= */
  planet!: THREE.Group
  spin!: THREE.Group
  planetM!: InkMat
  private shelter(m: THREE.Material, d: THREE.Material) {
    const g = new THREE.Group()
    g.add(mesh(boxG, m, 0, 0, -1.7, 7.4, 3.3, 0.25), mesh(boxG, m, 0, 3.3, -0.7, 8.2, 0.28, 3), mesh(boxG, m, -3.8, 0, -1, 0.25, 3.3, 1.7))
    g.add(mesh(boxG, d, 0.6, 0.55, -1.2, 4, 0.14, 0.7), mesh(boxG, d, -0.9, 0, -1.2, 0.14, 0.55, 0.6), mesh(boxG, d, 2.1, 0, -1.2, 0.14, 0.55, 0.6))
    g.add(mesh(boxG, d, 4.9, 0, 0, 0.13, 4.1, 0.13))
    return g
  }
  private buildPlanet() {
    const g = (this.planet = this.group())
    const sp = (this.spin = new THREE.Group())
    g.add(sp)
    const R = 14
    this.planetM = ink({ win: 0.62, color: '#6d665d' })
    const body = mesh(new THREE.SphereGeometry(R, 64, 48), ink({ color: '#7f776c', panel: 3 }))
    const n = 760
    const t = new Inst(boxG, this.planetM, n)
    const up = new THREE.Vector3(0, 1, 0)
    const q = new THREE.Quaternion()
    const mt = new THREE.Matrix4()
    for (let i = 0; i < n; i++) {
      const y = 1 - (2 * (i + 0.5)) / n
      const a = i * 2.39996
      const r = Math.sqrt(1 - y * y)
      const v = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)
      q.setFromUnitVectors(up, v)
      const cap = y > 0.93
      const h = cap ? 0.001 : 0.8 + Math.pow(hash(i), 3) * 6.5
      mt.compose(v.clone().multiplyScalar(R - 0.2), q, new THREE.Vector3(cap ? 0.001 : 0.8 + hash(i + 9) * 0.7, h, cap ? 0.001 : 0.8 + hash(i + 4) * 0.7))
      t.mesh.setMatrixAt(i, mt)
      t.tag(i, hash(i * 3))
    }
    t.done()
    const sh = this.shelter(ink({ color: '#8b8377' }), ink({ color: '#26211f' }))
    sh.scale.setScalar(0.62)
    sh.position.set(0, R - 0.12, -0.6)
    sp.add(body, t.mesh, sh)
    sp.position.set(0, -R, 0)
    // 锁住星球的轨道环
    const rm = ink({ color: '#8f1a12', em: '#3a0604' })
    for (let i = 0; i < 3; i++) {
      const o = mesh(new THREE.TorusGeometry(20 + i * 1.6, 0.12 + i * 0.03, 8, 160), rm, 0, -R, 0)
      o.rotation.set(1.2 + i * 0.5, i * 0.8, 0)
      this.orbits.push(o)
      g.add(o)
    }
  }
  orbits: THREE.Mesh[] = []

  /* ================= 终点站（平地） ================= */
  term!: THREE.Group
  boardC = document.createElement('canvas')
  private boardT = new THREE.CanvasTexture(this.boardC)
  board!: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>
  bus!: THREE.Group
  private buildTerminal() {
    const g = (this.term = this.group())
    g.add(mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), ink({ color: '#4b4540', wet: true, panel: 4 })))
    const sh = this.shelter(ink({ color: '#7d756a', panel: 1.7 }), ink({ color: '#221d1b' }))
    g.add(sh)
    this.boardC.width = 1280
    this.boardC.height = 480
    this.board = mesh(new THREE.PlaneGeometry(1, 1), flatMat(this.boardT), 0.4, 2.35, -1.52, 4.6, 1.725, 1) as unknown as typeof this.board
    const bg = this.group()
    this.boardG = bg
    bg.add(this.board, mesh(cubeG, ink({ color: '#1c1817' }), 0.4, 2.35, -1.62, 4.9, 1.95, 0.16))
    // 远处立柱与电网
    const p = new Inst(boxG, ink({ color: '#2a2523' }), 40)
    for (let i = 0; i < 40; i++) p.put(i, (i - 20) * 9, 0, -34 - (i % 2) * 3, 0.5, 9 + (i % 3) * 2, 0.5)
    p.done()
    g.add(p.mesh)
    // 囚车
    const b = (this.bus = this.group())
    const bm = ink({ color: '#332d2a', panel: 2 })
    b.add(mesh(boxG, bm, 0, 0.6, 0, 26, 3.4, 3), mesh(boxG, ink({ color: '#141111' }), 0, 0.25, 0, 25.6, 0.4, 2.7))
    for (let i = 0; i < 9; i++) b.add(mesh(cubeG, ink({ color: '#000000', em: '#ff2a18', emI: 1.5 }), -11 + i * 2.75, 3.05, 1.51, 1.9, 0.16, 0.04))
    b.add(mesh(cubeG, ink({ color: '#000000', em: BONE, emI: 2.4 }), 13.02, 1.5, 0.95, 0.05, 0.4, 0.55), mesh(cubeG, ink({ color: '#000000', em: BONE, emI: 2.4 }), 13.02, 1.5, -0.95, 0.05, 0.4, 0.55))
    for (let i = 0; i < 4; i++) b.add(mesh(new THREE.CylinderGeometry(0.62, 0.62, 3.1, 20).rotateX(Math.PI / 2), ink({ color: '#0e0c0c' }), [-10, -7.6, 7.4, 9.9][i], 0.62, 0))
  }
  boardG!: THREE.Group
  /** 翻牌屏：两行。每格 [目标字, 翻动开始, 翻动次数]，fall>0 的格子会掉下来 */
  flap(t: number, rows: { s: string; t0: number; from?: string; blue?: boolean; fall?: number }[]) {
    const c = this.boardC
    const g = c.getContext('2d')!
    g.fillStyle = '#0d0b0b'
    g.fillRect(0, 0, 1280, 480)
    const pool = Array.from('静默服从安全秩序沉睡归公零件编号禁止')
    rows.forEach((r, ri) => {
      const chars = Array.from(r.s)
      const from = Array.from(r.from ?? '')
      const cw = 188
      const x0 = 640 - (chars.length * cw) / 2
      chars.forEach((ch, i) => {
        const x = x0 + i * cw + 8
        const y = 26 + ri * 222
        const w = cw - 16
        const h = 202
        const k = (t - r.t0 - i * 0.07) / 0.075
        const N = 5 + i
        const drop = i === 0 && !!r.fall
        const at = (j: number) => (drop || j >= N ? ch : j <= 0 ? (from[i] ?? ' ') : pool[(j * 7 + i * 5 + ri * 3) % pool.length])
        const j = Math.floor(clamp(k, 0, N))
        const f = k <= 0 || k >= N ? 0 : k - j
        const cell = (s: string, top: boolean, sy: number, dark: number) => {
          g.save()
          const mid = y + h / 2
          g.translate(0, mid)
          g.scale(1, sy)
          g.beginPath()
          g.rect(x, top ? -h / 2 : 1, w, h / 2 - 1)
          g.clip()
          g.fillStyle = `rgb(${34 - dark * 20},${29 - dark * 18},${28 - dark * 18})`
          g.fillRect(x, -h / 2, w, h)
          g.fillStyle = r.blue && s === ch && !drop ? '#7db4ff' : ri === 0 ? BONE : '#ff3a26'
          g.font = `168px ${SLOGAN}`
          g.textAlign = 'center'
          g.textBaseline = 'middle'
          g.fillText(s, x + w / 2, 8)
          g.restore()
        }
        const fall = i === 0 && r.fall ? r.fall : 0
        g.save()
        if (fall > 0) {
          g.translate(x, y + h)
          g.rotate(fall * 1.5)
          g.translate(-x, -y - h + fall * fall * 420)
          g.globalAlpha = 1 - smooth(fall * 1.1 - 0.3)
        }
        const [a, b] = [at(j), at(j + 1)]
        cell(f > 0 ? b : a, true, 1, 0)
        cell(a, false, 1, 0)
        if (f > 0) f < 0.5 ? cell(a, true, 1 - f * 2, f) : cell(b, false, f * 2 - 1, 1 - f)
        g.restore()
      })
    })
    this.boardT.needsUpdate = true
    this.boardG.visible = true
  }

  /* ================= 流水线 ================= */
  line!: THREE.Group
  private belt!: Inst
  private presses: THREE.Group[] = []
  private gears!: Inst
  private buildLine() {
    const g = (this.line = this.group())
    const wall = ink({ color: '#5b534c', panel: 5 })
    g.add(mesh(new THREE.PlaneGeometry(200, 60), wall, 0, 20, -13), mesh(new THREE.PlaneGeometry(200, 60).rotateX(-Math.PI / 2), ink({ color: '#3a3430', wet: true, panel: 4 })))
    g.add(mesh(boxG, ink({ color: '#2e2926', panel: 2 }), 0, 0.2, 0, 160, 0.9, 2.6))
    this.belt = new Inst(cubeG, ink({ color: '#8b8276' }), 120)
    g.add(this.belt.mesh)
    const pm = ink({ color: '#6b1711', panel: 1.4 })
    const dk = ink({ color: '#2a2523', panel: 2 })
    for (let i = 0; i < 7; i++) {
      const p = new THREE.Group()
      p.add(mesh(boxG, pm, 0, 0, 0, 2.9, 1.1, 2.7), mesh(boxG, dk, 0, 1.1, 0, 1.1, 9, 1.1), mesh(boxG, dk, 0, 0.9, 0, 2.3, 0.6, 2.2))
      this.presses.push(p)
      g.add(p, mesh(boxG, dk, (i - 3) * 6, 9.4, -0.4, 4, 5, 4))
    }
    this.gears = new Inst(gearG(), ink({ color: '#6f675d' }), 26)
    g.add(this.gears.mesh)
    for (let i = 0; i < 6; i++) g.add(mesh(new THREE.CylinderGeometry(0.35, 0.35, 200, 12).rotateZ(Math.PI / 2), dk, 0, 13 + i * 1.3, -11 + (i % 2)))
  }
  /** off：传送带位移；press：0 抬起 1 压下；jam：齿轮卡死抖动 */
  lineAt(off: number, press: number, spin: number, jam = 0) {
    this.line.visible = true
    for (let i = 0; i < 120; i++) this.belt.put(i, ((((i * 1.34 + off) % 160) + 160) % 160) - 80, 1.14, 0, 1.24, 0.1, 2.4)
    this.belt.done()
    this.presses.forEach((p, i) => p.position.set((i - 3) * 6, mix(5.2, 3.35, press), 0))
    for (let i = 0; i < 26; i++) {
      const r = 1.6 + hash(i + 3) * 3.2
      const d = i % 2 ? 1 : -1
      const j = jam * (hash(i * 7 + Math.floor(spin * 40)) - 0.5) * 0.05
      this.gears.put(i, -36 + i * 2.9, 3 + hash(i) * 11, -9.5 - hash(i + 8) * 2, r, r, 1.6, 0, 0, (d * spin * 3) / r + j)
      this.gears.tag(i, hash(i))
    }
    this.gears.done()
  }

  /* ================= 街道 ================= */
  street!: THREE.Group
  lampHeads: THREE.Mesh[] = []
  lampLight: THREE.Mesh[] = []
  private buildStreet() {
    const g = (this.street = this.group())
    g.add(mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), ink({ color: '#4b4540', wet: true, panel: 2.4 }), 0, 0, -80))
    const n = 34
    const w = new Inst(boxG, ink({ color: '#5d564e', win: 1.2, panel: 4 }), n)
    for (let i = 0; i < n; i++) {
      const sd = i % 2 ? 1 : -1
      w.put(i, sd * (12 + hash(i) * 2), 0, 14 - Math.floor(i / 2) * 9.5, 9, 13 + hash(i + 40) * 16, 9.4)
      w.tag(i, hash(i + 3))
    }
    w.done()
    g.add(w.mesh)
    const dk = ink({ color: '#1f1b1a' })
    for (let i = 0; i < 18; i++) {
      const sd = i % 2 ? 1 : -1
      const z = 6 - i * 6
      g.add(mesh(boxG, dk, sd * 5.4, 0, z, 0.16, 6.2, 0.16), mesh(cubeG, dk, sd * 4.75, 6.15, z, 1.5, 0.12, 0.12))
      const h = mesh(new THREE.CylinderGeometry(0.55, 0.36, 0.5, 20), dk, sd * 4.1, 6.0, z)
      const l = mesh(new THREE.SphereGeometry(0.4, 20, 12), ink({ color: '#000000', em: '#fff0d2', emI: 1.6 }), sd * 4.1, 5.78, z)
      this.lampHeads.push(h)
      this.lampLight.push(l)
      g.add(h, l)
    }
  }
  lampPos(i: number): [number, number, number] {
    return [(i % 2 ? 1 : -1) * 4.1, 5.7, 6 - i * 6]
  }
  /** 风里的纸 */
  wind(t: number, o: { x?: number; y?: number; z?: number; sx?: number; sy?: number; sz?: number; v?: number; n?: number; dir?: [number, number, number]; blue?: number } = {}) {
    const { x = 0, y = 3, z = 0, sx = 20, sy = 6, sz = 20, v = 6, n = 60, dir = [1, 0.05, 0.2] } = o
    for (let i = 0; i < n; i++) {
      const f = (h: number, s: number, d: number) => ((((hash(i * 3 + h) * s + t * v * d * (0.6 + 0.8 * hash(i + 50))) % s) + s) % s) - s / 2
      this.papers.put(i, x + f(1, sx, dir[0]), y + f(2, sy, dir[1]) + Math.sin(t * 2 + i) * 0.4, z + f(3, sz, dir[2]), 1, 1, 1, t * (2 + hash(i) * 4) + i, t * 3 * hash(i + 7) + i, t + i)
      this.papers.tag(i, hash(i), 0, (o.blue ?? 0) > hash(i + 31) ? 1 : 0)
    }
    this.papers.done(n)
    this.papers.mesh.visible = true
  }

  /* ================= 迷宫 ================= */
  maze!: THREE.Group
  path: [number, number][] = []
  private trail!: Inst
  static MN = 25
  private buildMaze() {
    const g = (this.maze = this.group())
    const N = Sets.MN
    const a = Array.from({ length: N }, () => Array(N).fill(1))
    let sd = 5
    const st: [number, number][] = [[1, 1]]
    a[1][1] = 0
    while (st.length) {
      const [x, y] = st[st.length - 1]
      const op = [[2, 0], [-2, 0], [0, 2], [0, -2]].filter(([dx, dy]) => a[y + dy]?.[x + dx] === 1 && x + dx > 0 && y + dy > 0 && x + dx < N - 1 && y + dy < N - 1)
      if (!op.length) {
        st.pop()
        continue
      }
      const [dx, dy] = op[Math.floor(hash(sd++) * op.length)]
      a[y + dy / 2][x + dx / 2] = 0
      a[y + dy][x + dx] = 0
      st.push([x + dx, y + dy])
    }
    a[N - 2][N - 1] = 0
    // BFS 求解
    const prev = new Map<string, [number, number] | null>([['1,1', null]])
    const q: [number, number][] = [[1, 1]]
    while (q.length) {
      const [x, y] = q.shift()!
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const k = `${x + dx},${y + dy}`
        if (a[y + dy]?.[x + dx] === 0 && !prev.has(k)) {
          prev.set(k, [x, y])
          q.push([x + dx, y + dy])
        }
      }
    }
    let c: [number, number] | null | undefined = [N - 1, N - 2]
    while (c) {
      this.path.unshift(c)
      c = prev.get(`${c[0]},${c[1]}`)
    }
    const w = new Inst(boxG, ink({ color: '#8d857a', panel: 2 }), N * N)
    let i = 0
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (a[y][x]) {
      w.put(i, (x - 12) * 2, 0, (y - 12) * 2, 2, 3.4 + hash(i) * 0.8, 2)
      w.tag(i++, hash(i))
    }
    w.done(i)
    g.add(w.mesh, mesh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), ink({ color: '#3b3531', panel: 2 })))
    this.trail = new Inst(cubeG, ink({ color: '#103070', em: BLUE, emI: 1.7 }), this.path.length)
    g.add(this.trail.mesh)
  }
  pathAt(f: number): [number, number] {
    const p = this.path
    const x = clamp(f) * (p.length - 1)
    const i = Math.floor(x)
    const a = p[i]
    const b = p[Math.min(i + 1, p.length - 1)]
    return [(mix(a[0], b[0], x - i) - 12) * 2, (mix(a[1], b[1], x - i) - 12) * 2]
  }
  mazeAt(f: number) {
    this.maze.visible = true
    const n = Math.floor(clamp(f) * this.path.length)
    this.path.forEach((p, i) => this.trail.put(i, (p[0] - 12) * 2, 0.1, (p[1] - 12) * 2, 1.0, 0.1, 1.0))
    this.trail.done(n)
  }

  /* ================= 花城：楼群从俯视看是一朵花 ================= */
  bloom!: THREE.Group
  private bl!: Inst
  private blP: number[][] = []
  private buildBloom() {
    const g = (this.bloom = this.group())
    for (let ring = 0; ring < 30; ring++) {
      const n = 10 + ring * 5
      for (let i = 0; i < n; i++) {
        const a = ((i + (ring % 2) * 0.5) / n) * TAU
        this.blP.push([a, 3 + ring * 2.1, ring / 30])
      }
    }
    this.bl = new Inst(boxG, ink({ color: '#777066', win: 0.9 }), this.blP.length)
    g.add(this.bl.mesh, mesh(new THREE.PlaneGeometry(500, 500).rotateX(-Math.PI / 2), ink({ color: '#26211f', panel: 5 })))
  }
  /** b：绽放 0..1；flat：压平 0..1 */
  bloomAt(t: number, b: number, flat = 0) {
    this.bloom.visible = true
    this.blP.forEach(([a, r, k], i) => {
      let best = 0
      let bh = 0
      for (let l = 0; l < 3; l++) {
        const R = 64 - l * 20
        const pet = Math.pow(Math.abs(Math.cos((a + l * 0.32 + t * 0.05) * (2.5 + (l === 2 ? 1.5 : 0)))), 0.55)
        const e = R * (0.35 + 0.65 * pet) * smooth(b * 1.5 - l * 0.12)
        const v = smooth((e - r) / 5)
        const h = v * (3 + l * 7 + 9 * Math.pow(r / R, 2))
        if (h > bh) {
          bh = h
          best = v
        }
      }
      const base = 2 + hash(i) * hash(i + 1) * 11
      const h = mix(mix(base, bh + 1, smooth(b * 2.2 - k)), 0.06, flat)
      this.bl.put(i, Math.cos(a) * r, 0, Math.sin(a) * r, 1.7, h, 1.7, 0, -a)
      this.bl.tag(i, hash(i), k < 0.1 ? b * 0.7 * (1 - flat) : 0, (k < 0.1 ? 0 : 1) * best * smooth(b * 1.6 - k * 0.5) * (1 - flat))
    })
    this.bl.done()
  }

  /* ================= 喇叭花田 ================= */
  horns!: THREE.Group
  hornM!: InkMat
  private hf!: Inst
  private hs!: Inst
  private hc!: Inst
  private buildHorns() {
    const g = (this.horns = this.group())
    this.hornM = ink({ color: '#8d857a', horn: true, side: THREE.DoubleSide })
    this.hf = new Inst(hornG(), this.hornM, 260)
    this.hs = new Inst(boxG, ink({ color: '#2a2523' }), 260)
    this.hc = new Inst(new THREE.SphereGeometry(0.16, 10, 8), ink({ color: '#c9b27c', em: BONE, emI: 0.7 }), 260)
    g.add(this.hf.mesh, this.hs.mesh, this.hc.mesh, mesh(new THREE.PlaneGeometry(500, 500).rotateX(-Math.PI / 2), ink({ color: '#3a3430', wet: true })))
  }
  /** f：绽放；wave：从镜头前向远处扩散的蓝 */
  hornsAt(t: number, f: number, blueR: number, up = 0) {
    this.horns.visible = true
    this.hornM.uniforms.uFlare.value = f
    for (let i = 0; i < 260; i++) {
      const row = Math.floor(i / 13)
      const x = ((i % 13) - 6) * 2.5 + (row % 2) * 1.25 + (hash(i) - 0.5) * 0.7
      const z = -row * 2.6
      const h = 1.7 + hash(i + 5) * 1.5
      const d = Math.hypot(x, z - 2)
      const bl = smooth((blueR - d) / 5)
      const s = (Math.abs(x) < 1.9 && row < 3 ? 0.0001 : 1) * (0.95 + hash(i + 9) * 0.5) * (1 + 0.12 * bl * Math.sin(t * 12.8 + i))
      const rx = mix(0.25, -0.75, up * bl) + Math.sin(t * 1.3 + i) * 0.04
      const ry = (hash(i + 2) - 0.5) * 0.9
      this.hs.put(i, x, 0, z, 0.08, s < 0.01 ? 0.0001 : h, 0.08)
      this.hf.put(i, x, h, z, s, s, s, rx, ry, 0)
      this.hf.tag(i, hash(i), 0, bl)
      const cz = 0.45 * s
      this.hc.put(i, x + Math.sin(ry) * Math.cos(rx) * cz, h - Math.sin(rx) * cz, z + Math.cos(ry) * Math.cos(rx) * cz, bl * s, bl * s, bl * s)
    }
    this.hf.done()
    this.hs.done()
    this.hc.done()
  }

  /* ================= 机械心脏与牢笼 ================= */
  heart!: THREE.Group
  private hv!: Inst
  private hvP: number[][] = []
  heartM!: InkMat
  private cage: THREE.Mesh[] = []
  private buildHeart() {
    const g = (this.heart = this.group())
    const st = 0.2
    for (let x = -1.4; x <= 1.4; x += st) for (let y = -1.3; y <= 1.4; y += st) for (let z = -0.8; z <= 0.8; z += st) {
      const Y = y * 1.0 + 0.1
      const q = x * x + 2.25 * z * z + Y * Y - 1
      const f = q * q * q - x * x * Y * Y * Y - 0.1125 * z * z * Y * Y * Y
      if (f < 0) this.hvP.push([x, y, z, Math.max(q, -0.6)])
    }
    this.heartM = ink({ color: '#14305f', em: BLUE, emI: 0.35 })
    this.hv = new Inst(cubeG, this.heartM, this.hvP.length)
    g.add(this.hv.mesh)
    const cm = ink({ color: '#9c1b12', em: '#4d0805' })
    for (let i = 0; i < 26; i++) {
      const m = mesh(new THREE.TorusGeometry(2.05 + hash(i) * 0.12, 0.022 + 0.02 * hash(i + 5), 6, 90), cm)
      m.rotation.set(hash(i + 1) * Math.PI, hash(i + 2) * Math.PI, 0)
      m.userData.q = m.rotation.clone()
      this.cage.push(m)
      g.add(m)
    }
  }
  /** beat：收缩 0..1；burst：牢笼崩断 0..1；grow：缆线逐根合拢 */
  heartAt(t: number, beat: number, burst = 0, grow = 1, glow = 0.5) {
    this.heart.visible = true
    this.heartM.uniforms.uEmI.value = glow * (0.4 + beat)
    const k = 1 + beat * 0.13 + burst * 0.25
    this.hvP.forEach(([x, y, z], i) => {
      const j = 1 + beat * 0.1 * hash(i) + Math.sin(t * 2 + i) * 0.006
      const s = 0.15 + 0.045 * hash(i + 3)
      this.hv.put(i, x * k * j, y * k * j, z * k * j, s, s, s)
      this.hv.tag(i, hash(i), 0, hash(i + 11) < 0.12 + beat * 0.3 ? 0.8 : 0)
    })
    this.hv.done()
    this.cage.forEach((m, i) => {
      const u = clamp(grow * 1.6 - (i / 26) * 0.6)
      m.visible = u > 0
      const e = m.userData.q as THREE.Euler
      m.rotation.set(e.x + (1 - outCubic(u)) * 1.4, e.y + t * 0.05 * (i % 2 ? 1 : -1), burst * (hash(i) - 0.5) * 4)
      const b = outCubic(burst)
      m.scale.setScalar(mix(2.6, 1, outCubic(u)) * (1 + b * (1.5 + hash(i) * 5)))
      m.position.set((hash(i + 3) - 0.5) * b * 9, (hash(i + 6) - 0.5) * b * 7, b * hash(i + 8) * 7)
    })
  }

  /* ================= 道具 ================= */
  guitar!: THREE.Group
  mic!: THREE.Group
  blade!: THREE.Group
  bladeM!: InkMat
  claws: THREE.Group[] = []
  private buildProps() {
    this.s.scene.add(this.crowd.mesh, this.papers.mesh)
    this.all.push(this.crowd.mesh as unknown as THREE.Group, this.papers.mesh as unknown as THREE.Group)
    // 吉他
    const g = (this.guitar = this.group())
    const sh = new THREE.Shape()
    sh.moveTo(0, -1.05)
    sh.bezierCurveTo(0.95, -1.05, 0.95, -0.15, 0.5, 0.05)
    sh.bezierCurveTo(0.38, 0.2, 0.72, 0.42, 0.55, 0.75)
    sh.bezierCurveTo(0.42, 1.0, 0.15, 0.98, 0, 0.92)
    sh.bezierCurveTo(-0.15, 0.98, -0.42, 1.0, -0.55, 0.75)
    sh.bezierCurveTo(-0.72, 0.42, -0.38, 0.2, -0.5, 0.05)
    sh.bezierCurveTo(-0.95, -0.15, -0.95, -1.05, 0, -1.05)
    const body = new THREE.ExtrudeGeometry(sh, { depth: 0.24, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 20 })
    const blue = ink({ color: '#2a62d8' })
    const dk = ink({ color: '#1a1615' })
    const bn = ink({ color: '#e8dfcf' })
    g.add(mesh(body, blue), mesh(new THREE.CircleGeometry(0.23, 32), dk, 0, 0.2, 0.275), mesh(new THREE.RingGeometry(0.24, 0.28, 32), bn, 0, 0.2, 0.276))
    g.add(mesh(cubeG, dk, 0, 1.55, 0.27, 0.17, 1.75, 0.09), mesh(cubeG, blue, 0, 2.58, 0.25, 0.27, 0.42, 0.08), mesh(cubeG, bn, 0, -0.5, 0.3, 0.5, 0.07, 0.05))
    for (let i = 0; i < 6; i++) g.add(mesh(cubeG, bn, -0.06 + i * 0.024, 1.0, 0.33, 0.006, 3.0, 0.006))
    for (let i = 0; i < 6; i++) g.add(mesh(cubeG, bn, (i % 2 ? 1 : -1) * 0.18, 2.44 + Math.floor(i / 2) * 0.13, 0.25, 0.1, 0.05, 0.05))
    // 话筒架
    const m = (this.mic = this.group())
    m.add(mesh(boxG, ink({ color: '#b9b0a2' }), 0, 0, 0, 0.035, 1.5, 0.035))
    m.add(mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.05, 32), dk, 0, 0.03, 0))
    const cap = mesh(new THREE.CapsuleGeometry(0.075, 0.13, 8, 20), ink({ color: '#cfc6b6' }), 0, 1.6, 0.02)
    m.add(cap, mesh(new THREE.TorusGeometry(0.082, 0.014, 8, 28).rotateX(Math.PI / 2), ink({ color: '#000000', em: BLUE, emI: 1.5 }), 0, 1.57, 0.02))
    // 刀
    const k = (this.blade = this.group())
    const bs = new THREE.Shape()
    bs.moveTo(-0.17, 0)
    bs.lineTo(0.17, 0)
    bs.lineTo(0.17, 1.7)
    bs.lineTo(-0.17, 2.1)
    bs.closePath()
    this.bladeM = ink({ color: '#c9c1b4' })
    k.add(mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.03, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, bevelSegments: 1 }), this.bladeM))
    for (let i = 1; i < 6; i++) {
      const l = mesh(cubeG, dk, 0, i * 0.3, 0.06, 0.4, 0.012, 0.01)
      l.rotation.z = -0.35
      k.add(l)
    }
    k.add(mesh(cubeG, ink({ color: '#8f1a12' }), 0, -0.75, 0.01, 0.42, 1.5, 0.16), mesh(cubeG, dk, 0, -0.35, 0.1, 0.14, 0.4, 0.05))
    // 机械爪
    for (let i = 0; i < 4; i++) {
      const c = this.group()
      const cm = ink({ color: '#2b2624' })
      const rd = ink({ color: '#b01c12' })
      c.add(mesh(boxG, cm, 0, 0.7, 0, 0.2, 40, 0.2), mesh(cubeG, rd, 0, 0.62, 0, 0.62, 0.36, 0.5))
      for (const sd of [-1, 1]) {
        const a = new THREE.Group()
        a.position.set(sd * 0.22, 0.5, 0)
        const f1 = mesh(cubeG, cm, sd * 0.2, -0.22, 0, 0.12, 0.62, 0.2)
        f1.rotation.z = sd * 0.75
        const f2 = mesh(cubeG, cm, sd * 0.28, -0.68, 0, 0.1, 0.52, 0.18)
        f2.rotation.z = -sd * 0.35
        a.add(f1, f2)
        a.userData.sd = sd
        c.add(a)
      }
      this.claws.push(c)
    }
  }
  claw(i: number, x: number, y: number, z: number, open: number, s = 1) {
    const c = this.claws[i]
    c.visible = true
    c.position.set(x, y, z)
    c.scale.setScalar(s)
    c.children.forEach(a => {
      if (a.userData.sd) a.rotation.z = a.userData.sd * open * 0.55
    })
  }

  /** 纯色色带：构成主义斜切面 */
  slabs: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[] = []
  slab(i: number, x: number, y: number, z: number, w: number, h: number, rz: number, col: string) {
    let m = this.slabs[i]
    if (!m) {
      const g = this.group()
      m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), ink({ color: '#000000' }))
      g.add(m)
      this.slabs[i] = m
    }
    m.parent!.visible = true
    m.position.set(x, y, z)
    m.scale.set(w, h, 1)
    m.rotation.z = rz
    m.material.uniforms.uEm.value.copy(C(col))
    return m
  }
}
export { INK, RED }
