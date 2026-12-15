import * as T from 'three'
import {
  MILK,
  PI,
  TAU,
  bake,
  ball,
  box,
  clamp,
  cos,
  cushion,
  cylinder,
  fade,
  glowClay,
  group,
  heart,
  makeClayMaterial,
  makeFrostedGlassMaterial,
  mix,
  ring,
  seed,
  sheet,
  sin,
  smooth,
  star,
  tube,
  type Parent,
} from './clay'

export interface SkyPalette {
  top: string
  mid: string
  horizon: string
  glow: number
}

/**
 * Full-screen twilight sky dome with smooth vertical gradient, crescent moon, and gentle stars.
 */
function makeSkyDome(scene: Parent) {
  const uniforms = {
    uTop: { value: new T.Color('#0c1229') },
    uMid: { value: new T.Color('#23254f') },
    uHorizon: { value: new T.Color('#6f4968') },
    uTime: { value: 0 },
    uGlow: { value: 0.45 },
  }
  const mat = new T.ShaderMaterial({
    uniforms,
    side: T.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform float uTime;
      uniform float uGlow;
      varying vec3 vDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        float y = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uHorizon, uMid, smoothstep(0.36, 0.62, y));
        col = mix(col, uTop, smoothstep(0.58, 0.92, y));

        // Warm honey glow band right above horizon (streetlamp-baked Tokyo night!)
        float band = exp(-pow((y - 0.43) * 7.5, 2.0)) * uGlow;
        col += vec3(1.0, 0.72, 0.42) * band * 0.48;

        // Soft glowing crescent moon in upper-left sky
        vec2 moonUv = vDir.xy - vec2(-0.34, 0.34);
        float d1 = length(moonUv);
        float d2 = length(moonUv - vec2(0.026, 0.014));
        float moonBody = smoothstep(0.056, 0.048, d1) * smoothstep(0.042, 0.052, d2);
        float moonHalo = exp(-d1 * 7.5) * 0.28;
        col += vec3(1.0, 0.93, 0.76) * (moonBody * 0.95 + moonHalo);

        // Delicate twinkling stars in upper hemisphere
        if (y > 0.52) {
          vec2 grid = floor(vDir.xy * 110.0);
          vec2 f = fract(vDir.xy * 110.0) - 0.5;
          float rnd = hash(grid);
          if (rnd > 0.972) {
            float tw = 0.55 + 0.45 * sin(uTime * (2.2 + rnd * 4.0) + rnd * 60.0);
            float pt = smoothstep(0.24, 0.03, length(f));
            col += vec3(1.0, 0.96, 0.88) * pt * tw * smoothstep(0.52, 0.72, y) * 0.85;
          }
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  })
  const dome = new T.Mesh(new T.SphereGeometry(4800, 32, 24), mat)
  scene.add(dome)
  return { dome, uniforms }
}

/**
 * Soft additive radial light halo texture for streetlamps, bokeh orbs, and contact shadows.
 */
function makeRadialDiscTexture(inner: string, mid: string, outer: string) {
  const s = sheet(128, 128)
  const g = s.ctx.createRadialGradient(64, 64, 2, 64, 64, 62)
  g.addColorStop(0, inner)
  g.addColorStop(0.42, mid)
  g.addColorStop(1, outer)
  s.ctx.fillStyle = g
  s.ctx.fillRect(0, 0, 128, 128)
  s.map.needsUpdate = true
  return s.map
}

/**
 * Procedurally painted Last Summer Polaroid Memory Card (zero AI images!).
 */
function makeSummerPolaroidTexture() {
  const s = sheet(320, 380)
  const c = s.ctx
  // Cream Polaroid frame
  c.fillStyle = '#fffaf0'
  c.fillRect(0, 0, 320, 380)

  // Warm summer sky gradient inside photo
  const sky = c.createLinearGradient(22, 22, 22, 286)
  sky.addColorStop(0, '#6ec9ff')
  sky.addColorStop(0.55, '#b8ebff')
  sky.addColorStop(1, '#ffe4a3')
  c.fillStyle = sky
  c.fillRect(22, 22, 276, 266)

  // Fluffy summer clouds
  c.fillStyle = 'rgba(255,255,255,0.88)'
  for (const [cx, cy, r] of [
    [82, 84, 26],
    [110, 76, 32],
    [142, 86, 24],
    [232, 108, 22],
    [256, 102, 28],
  ]) {
    c.beginPath()
    c.arc(cx, cy, r, 0, TAU)
    c.fill()
  }

  // Summer sea shimmer + golden meadow hills
  c.fillStyle = '#5bb8f5'
  c.fillRect(22, 204, 276, 42)
  c.fillStyle = '#97d468'
  c.beginPath()
  c.ellipse(160, 290, 180, 62, 0, PI, TAU)
  c.fill()

  // Cute stylized sunflowers
  for (const [sx, sy, sr] of [
    [66, 244, 18],
    [104, 258, 14],
    [248, 240, 20],
    [214, 260, 14],
  ]) {
    c.fillStyle = '#ffbe33'
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * TAU
      c.beginPath()
      c.ellipse(sx + cos(a) * sr, sy + sin(a) * sr, sr * 0.45, sr * 0.25, a, 0, TAU)
      c.fill()
    }
    c.fillStyle = '#6c3c1b'
    c.beginPath()
    c.arc(sx, sy, sr * 0.52, 0, TAU)
    c.fill()
  }

  // Tiny warm chibi silhouette of 小克 in straw hat smiling
  c.fillStyle = '#f28738'
  c.beginPath()
  c.arc(160, 178, 34, 0, TAU)
  c.fill()
  c.fillStyle = '#ffe5d4'
  c.beginPath()
  c.arc(160, 182, 25, 0, TAU)
  c.fill()
  // Straw hat
  c.fillStyle = '#f2ca77'
  c.beginPath()
  c.ellipse(160, 152, 46, 12, -0.06, 0, TAU)
  c.fill()
  c.beginPath()
  c.arc(160, 150, 26, PI, TAU)
  c.fill()
  c.fillStyle = '#d95c26'
  c.fillRect(136, 146, 48, 6)
  // Warm smile eyes
  c.strokeStyle = '#3d1c15'
  c.lineWidth = 3.2
  c.lineCap = 'round'
  for (const sgn of [-1, 1]) {
    c.beginPath()
    c.arc(160 + sgn * 10, 182, 5, PI * 1.1, PI * 1.9)
    c.stroke()
  }
  c.fillStyle = '#ff8b8b'
  c.beginPath()
  c.ellipse(144, 189, 5, 3, 0, 0, TAU)
  c.ellipse(176, 189, 5, 3, 0, 0, TAU)
  c.fill()
  c.beginPath()
  c.arc(160, 190, 5, 0.15 * PI, 0.85 * PI)
  c.stroke()

  // Handwritten Polaroid caption
  c.fillStyle = '#6c5a52'
  c.font = '600 22px "Noto Serif SC", serif'
  c.textAlign = 'center'
  c.fillText('Last Summer ☀', 160, 340)

  s.map.needsUpdate = true
  return s.map
}

/**
 * Procedurally painted floating soft-3D chat bubble decals with crisp vector icons!
 */
function makeChatBubbleTexture(
  text: string,
  icon: 'bell' | 'flower',
  bg: string,
  accent: string
) {
  const s = sheet(440, 184)
  const c = s.ctx
  c.clearRect(0, 0, 440, 184)

  // Soft rounded speech bubble
  c.fillStyle = bg
  c.beginPath()
  c.roundRect(14, 14, 412, 134, 34)
  c.fill()
  c.strokeStyle = accent
  c.lineWidth = 6
  c.stroke()

  // Little chat tail
  c.beginPath()
  c.moveTo(64, 146)
  c.lineTo(44, 174)
  c.lineTo(98, 146)
  c.closePath()
  c.fillStyle = bg
  c.fill()

  // Crisp vector icon badge (no font/emoji fallback risk)
  c.fillStyle = accent
  c.beginPath()
  c.arc(70, 81, 29, 0, TAU)
  c.fill()
  c.fillStyle = '#ffffff'
  if (icon === 'bell') {
    c.beginPath()
    c.arc(70, 76, 13, PI, TAU)
    c.lineTo(86, 92)
    c.lineTo(54, 92)
    c.closePath()
    c.fill()
    c.beginPath()
    c.arc(70, 96, 4.5, 0, TAU)
    c.fill()
  } else {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU - PI / 2
      c.beginPath()
      c.arc(70 + cos(a) * 10, 81 + sin(a) * 10, 7, 0, TAU)
      c.fill()
    }
    c.fillStyle = '#ffd56b'
    c.beginPath()
    c.arc(70, 81, 6, 0, TAU)
    c.fill()
  }

  c.fillStyle = '#1f2544'
  c.font = '700 31px "Noto Sans SC", sans-serif'
  c.textAlign = 'left'
  c.textBaseline = 'middle'
  c.fillText(text, 114, 83)

  s.map.needsUpdate = true
  return s.map
}

/**
 * Vintage Tokyo curved globe streetlamp with controllable warm glow!
 */
function makeStreetlamp(parent: Parent, x: number, y: number, z: number, haloTex: T.Texture) {
  const g = group(parent, x, y, z)
  // Base pedestal
  cylinder(g, '#222b4d', 0, 18, 0, 18, 26, 36, 0.35, 16)
  cylinder(g, '#2c3761', 0, 210, 0, 8, 11, 370, 0.35, 14)
  // Graceful curved neck
  tube(
    g,
    '#2c3761',
    [
      [0, 385, 0],
      [0, 428, 0],
      [34, 444, 0],
      [66, 434, 0],
      [74, 408, 0],
    ],
    6.5,
    0.35,
    false,
    18
  )
  // Vintage cap
  cylinder(g, '#202846', 74, 404, 0, 14, 30, 14, 0.4, 18)
  bake(g)

  // Glowing frosted globe (separate material so we can animate brightness!)
  const globeMat = makeClayMaterial({ emissive: 0.95 })
  ball(g, '#ffe3a8', 74, 376, 0, 28, 30, 28, 0.65, 18, globeMat)

  // Additive soft volumetric amber halo billboard
  const haloMat = new T.SpriteMaterial({
    map: haloTex,
    color: new T.Color('#ffbe66'),
    transparent: true,
    opacity: 0.82,
    blending: T.AdditiveBlending,
    depthWrite: false,
  })
  const halo = new T.Sprite(haloMat)
  halo.position.set(74, 374, 4)
  halo.scale.set(270, 270, 1)
  g.add(halo)

  // Warm puddle glow on the cobblestone beneath the lamp
  const poolMat = new T.MeshBasicMaterial({
    map: haloTex,
    color: new T.Color('#ffbe64'),
    transparent: true,
    opacity: 0.34,
    blending: T.AdditiveBlending,
    depthWrite: false,
  })
  const pool = new T.Mesh(new T.PlaneGeometry(340, 240), poolMat)
  pool.rotation.x = -PI / 2
  pool.position.set(74, 3, 0)
  g.add(pool)

  function setLit(lit: number) {
    const v = clamp(lit)
    globeMat.uniforms.uEmissive.value = mix(0.08, 0.98, v)
    haloMat.opacity = 0.85 * v
    halo.scale.setScalar(mix(120, 285, v))
    poolMat.opacity = 0.38 * v
  }

  return { group: g, setLit }
}

/**
 * Autumn Golden Ginkgo Tree in soft clay puffs.
 */
function makeGinkgoTree(parent: Parent, x: number, y: number, z: number) {
  const g = group(parent, x, y, z)
  tube(
    g,
    '#5e433a',
    [
      [0, 0, 0],
      [6, 130, 0],
      [-8, 250, 4],
      [-32, 330, -4],
    ],
    24,
    0.16,
    false,
    14
  )
  tube(
    g,
    '#5e433a',
    [
      [0, 210, 0],
      [48, 280, 12],
      [88, 326, 8],
    ],
    14,
    0.16,
    false,
    10
  )
  const puffs: [number, number, number, number, string][] = [
    [-40, 355, 10, 96, '#f6be4f'],
    [44, 348, 18, 92, '#ffd068'],
    [-95, 315, -14, 78, '#e8a23e'],
    [102, 312, -8, 82, '#f4ba4b'],
    [6, 408, -12, 88, '#ffe08a'],
    [-16, 304, 44, 74, '#f8c85a'],
  ]
  for (const [px, py, pz, r, col] of puffs) {
    ball(g, fade('#d88c34', col, py - r, py + r), px, py, pz, r, r * 0.78, r * 0.84, 0.16, 16)
  }
  bake(g)
  return g
}

/**
 * Cozy wooden park bench for Scene 5 ("左手牵右手") and Scene 9!
 */
function makeParkBench(parent: Parent, x: number, y: number, z: number) {
  const g = group(parent, x, y, z)
  // Seat planks
  box(g, '#b87f54', 0, 88, 12, 340, 16, 40, 5, 0.22)
  box(g, '#a97249', 0, 88, -32, 340, 16, 40, 5, 0.22)
  // Backrest planks
  const back1 = box(g, '#c2885c', 0, 156, -54, 340, 24, 14, 5, 0.22)
  back1.rotation.x = -0.14
  const back2 = box(g, '#b27a50', 0, 192, -60, 340, 24, 14, 5, 0.22)
  back2.rotation.x = -0.14
  // Cast-iron indigo armrests & legs
  for (const s of [-1, 1]) {
    box(g, '#293357', s * 144, 44, 24, 16, 88, 16, 4, 0.35)
    box(g, '#293357', s * 144, 100, -44, 16, 200, 16, 4, 0.35)
    box(g, '#293357', s * 144, 124, -4, 18, 14, 96, 5, 0.35)
  }
  bake(g)
  return g
}

/**
 * Soft matte-clay pedestrian silhouette for Scene 4 crowd & Scene 5 distant couple.
 */
function makeSoftSilhouette(parent: Parent, tint: string) {
  const g = group(parent)
  const mat = makeClayMaterial({ opacity: 0.74, transparent: true })
  ball(g, tint, 0, 178, 0, 42, 40, 38, 0.14, 14, mat)
  cylinder(g, tint, 0, 96, 0, 28, 48, 118, 0.14, 16, mat)
  ball(g, tint, -14, 24, 0, 12, 26, 14, 0.12, 10, mat)
  ball(g, tint, 14, 24, 0, 12, 26, 14, 0.12, 10, mat)
  return g
}

export function buildWorld(scene: Parent) {
  const sky = makeSkyDome(scene)
  const haloTex = makeRadialDiscTexture(
    'rgba(255, 246, 214, 1)',
    'rgba(255, 198, 112, 0.48)',
    'rgba(255, 170, 80, 0)'
  )
  const shadowTex = makeRadialDiscTexture(
    'rgba(14, 18, 44, 0.56)',
    'rgba(18, 22, 52, 0.25)',
    'rgba(18, 22, 52, 0)'
  )

  // =========================================================================
  // 1. COZY MIDNIGHT DESK & WINDOW SET (Scenes 1 & 2)
  // =========================================================================
  const deskSet = group(scene)
  // Cozy warm room back wall with glowing Tokyo window recess
  box(deskSet, '#252646', 0, 120, -340, 2200, 1300, 40, 0, 0.1)
  // Arched wooden window frame
  box(deskSet, '#3c314f', -340, 160, -310, 480, 460, 26, 12, 0.2)
  box(deskSet, '#141b3c', -340, 160, -304, 430, 410, 18, 8, 0.1, makeClayMaterial({ emissive: 0.45 }))
  // Distant cozy Tokyo tower lights outside window
  for (let i = 0; i < 6; i++) {
    const bx = -500 + i * 64
    const bh = 90 + seed(i + 5) * 140
    box(deskSet, '#242b59', bx, -42 + bh / 2, -295, 44, bh, 12, 4, 0.15)
    for (let w = 0; w < 3; w++) {
      box(
        deskSet,
        '#ffd48a',
        bx + (w % 2 ? 9 : -9),
        -10 + w * 28,
        -288,
        10,
        12,
        4,
        2,
        0.5,
        glowClay
      )
    }
  }
  // Window mullions
  box(deskSet, '#4c3e61', -340, 160, -284, 440, 16, 18, 4, 0.2)
  box(deskSet, '#4c3e61', -340, 160, -284, 16, 420, 18, 4, 0.2)

  // Warm rounded oak desk surface positioned cleanly IN FRONT of 本鲸 (z = +36 .. +318)
  box(deskSet, '#8d5d43', 0, -182, 177, 1520, 52, 282, 14, 0.24)
  // Cozy pastel laptop / keyboard on desk
  box(deskSet, '#dce8ff', -140, -149, 148, 220, 14, 110, 6, 0.36)
  box(deskSet, '#5874b8', -140, -141, 148, 196, 6, 86, 4, 0.22)
  // Cute glowing desk lamp on left
  const lampGroup = group(deskSet, -430, -156, 128)
  cylinder(lampGroup, '#e7c39a', 0, 10, 0, 46, 54, 20, 0.35, 24)
  tube(
    lampGroup,
    '#d9b084',
    [
      [0, 18, 0],
      [-20, 120, 0],
      [12, 226, 0],
      [64, 232, 0],
    ],
    9,
    0.35,
    false,
    18
  )
  const shadeCone = cylinder(lampGroup, '#ffe2b0', 74, 206, 0, 26, 64, 58, 0.3, 24)
  shadeCone.rotation.z = -0.25
  ball(lampGroup, '#fff1c9', 74, 188, 0, 26, 26, 26, 0.8, 16, glowClay)
  const deskLampHalo = new T.Sprite(
    new T.SpriteMaterial({
      map: haloTex,
      color: new T.Color('#ffd08a'),
      transparent: true,
      opacity: 0.72,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  )
  deskLampHalo.position.set(74, 188, 10)
  deskLampHalo.scale.set(280, 280, 1)
  lampGroup.add(deskLampHalo)

  // Little soft-3D wireframe/pastel Trash Bin on right of desk ("下了又删"!)
  const trashBin = group(deskSet, 355, -156, 132)
  cylinder(trashBin, '#7993c9', 0, 42, 0, 42, 32, 84, 0.32, 16)
  ring(trashBin, '#bcd6ff', 0, 84, 0, 43, 5, 0.45, true)
  bake(trashBin)

  // Floating Last Summer Polaroid Memory Frame!
  const polaroidGroup = group(deskSet, 185, 86, 40)
  const polaroidTex = makeSummerPolaroidTexture()
  box(polaroidGroup, '#fff8ed', 0, 0, -6, 224, 264, 10, 6, 0.25)
  const photoPlane = new T.Mesh(
    new T.PlaneGeometry(210, 250),
    new T.MeshBasicMaterial({ map: polaroidTex })
  )
  photoPlane.position.z = 1
  polaroidGroup.add(photoPlane)
  // Warm memory halo behind Polaroid
  const polaroidHalo = new T.Sprite(
    new T.SpriteMaterial({
      map: haloTex,
      color: new T.Color('#ffd386'),
      transparent: true,
      opacity: 0.55,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  )
  polaroidHalo.position.z = -18
  polaroidHalo.scale.set(420, 420, 1)
  polaroidGroup.add(polaroidHalo)

  // Glowing cyan Memory File Orb that 本鲸 pushes toward trash then catches back!
  const memoryOrb = group(deskSet, 120, -40, 110)
  ball(memoryOrb, '#7de6ff', 0, 0, 0, 32, 32, 32, 0.85, 18, glowClay)
  star(memoryOrb, '#fff7cc', 0, 0, 34, 16, 4, 0.4, glowClay)
  const orbHalo = new T.Sprite(
    new T.SpriteMaterial({
      map: haloTex,
      color: new T.Color('#8be8ff'),
      transparent: true,
      opacity: 0.72,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  )
  orbHalo.scale.set(160, 160, 1)
  memoryOrb.add(orbHalo)

  // =========================================================================
  // 2. TOKYO STREETLAMP AVENUE, CANAL & BENCH SET (Scenes 1, 3, 4, 5, 9)
  // =========================================================================
  const streetSet = group(scene)
  // Soft cobblestone ground deck
  box(streetSet, '#282d4a', 0, -252, 0, 4600, 44, 1800, 8, 0.22)
  // Raised sidewalk curb
  box(streetSet, '#393e62', 0, -226, -180, 4600, 22, 460, 6, 0.2)
  // Gentle reflective canal strip in back
  box(streetSet, '#182448', 0, -240, -640, 4600, 18, 520, 0, 0.72)

  // Background cozy Tokyo twilight shopfronts & glowing warm windows
  const shopsGroup = group(streetSet, 0, -220, -460)
  const shopSpecs: [number, number, number, string][] = [
    [-1120, 340, 380, '#2c2b4e'],
    [-700, 290, 310, '#363259'],
    [-320, 360, 420, '#2a2d4f'],
    [140, 310, 340, '#3a345c'],
    [540, 350, 390, '#2d2c50'],
    [960, 300, 330, '#383358'],
  ]
  for (let i = 0; i < shopSpecs.length; i++) {
    const [sx, sw, sh, scol] = shopSpecs[i]
    box(shopsGroup, scol, sx, sh / 2, -160, sw, sh, 160, 12, 0.16)
    // Sloped roof eave
    box(shopsGroup, '#20213d', sx, sh + 12, -155, sw + 28, 24, 186, 6, 0.2)
    // Glowing warm amber café windows
    for (let wx = -1; wx <= 1; wx++) {
      box(
        shopsGroup,
        '#ffd796',
        sx + wx * (sw * 0.27),
        sh * 0.56,
        -76,
        sw * 0.17,
        sh * 0.2,
        8,
        4,
        0.5,
        glowClay
      )
    }
    // Lower storefront warm awning window
    box(
      shopsGroup,
      '#ffc97c',
      sx,
      68,
      -76,
      sw * 0.62,
      86,
      8,
      6,
      0.5,
      glowClay
    )
  }
  bake(shopsGroup)

  // 6 Vintage Honey-Amber Tokyo Streetlamps along the avenue
  const lamps = [-980, -560, -160, 240, 640, 1040].map((lx, idx) =>
    makeStreetlamp(streetSet, lx, -216, -240 - (idx % 2) * 40, haloTex)
  )

  // Crosswalk stripes (visible in Scene 4)
  const crosswalkGroup = group(streetSet, 0, -228, 120)
  for (let i = -4; i <= 4; i++) {
    box(crosswalkGroup, '#cfd6ec', i * 150, 0, 0, 88, 4, 240, 2, 0.12)
  }
  bake(crosswalkGroup)

  // Soft translucent twilight crowd silhouettes (Scene 4)
  const crowdGroup = group(streetSet)
  const crowdItems = Array.from({ length: 6 }, (_, i) => {
    const s = makeSoftSilhouette(crowdGroup, i % 2 === 0 ? '#505b8c' : '#6a5b88')
    const dir = i % 2 === 0 ? 1 : -1
    const baseX = -780 + i * 310
    const z = i % 3 === 0 ? 160 : -110 - (i % 2) * 70
    s.position.set(baseX, -228, z)
    s.scale.setScalar(i % 3 === 0 ? 1.15 : 0.92)
    return { mesh: s, baseX, dir, z, speed: 68 + (i % 3) * 26 }
  })

  // Park Bench & Golden Ginkgo Tree (Scenes 5 & 9)
  const benchGroup = group(streetSet)
  makeParkBench(benchGroup, -80, -220, -20)
  makeGinkgoTree(benchGroup, -370, -220, -120)
  makeGinkgoTree(benchGroup, 480, -220, -150)

  // Distant warm glowing couple silhouettes strolling hand-in-hand across the canal (Scene 5)
  const distantCouple = group(streetSet, 320, -216, -420)
  const c1 = makeSoftSilhouette(distantCouple, '#f5c29d')
  c1.position.set(-28, 0, 0)
  c1.scale.setScalar(0.76)
  const c2 = makeSoftSilhouette(distantCouple, '#ffd7b0')
  c2.position.set(28, 0, 0)
  c2.scale.setScalar(0.72)
  heart(distantCouple, '#ffb2c0', 0, 185, 16, 18, glowClay)
  const coupleHalo = new T.Sprite(
    new T.SpriteMaterial({
      map: haloTex,
      color: new T.Color('#ffd090'),
      transparent: true,
      opacity: 0.52,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  )
  coupleHalo.position.set(0, 120, -10)
  coupleHalo.scale.set(280, 240, 1)
  distantCouple.add(coupleHalo)

  // Cozy Café Awning & Fairy Bulbs (Scene 9 right side where 小克 & 龙娘 stand!)
  const cafeAwning = group(streetSet, 290, -220, -120)
  box(cafeAwning, '#443658', 0, 190, -80, 420, 380, 60, 10, 0.16)
  box(cafeAwning, '#ffe0a8', 0, 145, -48, 340, 180, 8, 8, 0.5, glowClay)
  // Striped terracotta-and-cream slanted awning
  for (let i = -4; i <= 4; i++) {
    const stripe = box(
      cafeAwning,
      i % 2 === 0 ? '#e68c64' : '#fff5e4',
      i * 44,
      258,
      20,
      43,
      14,
      150,
      4,
      0.24
    )
    stripe.rotation.x = 0.28
  }
  bake(cafeAwning)
  for (let i = -4; i <= 4; i++) {
    ball(cafeAwning, '#ffe49e', i * 44, 232, 92, 9, 9, 9, 0.9, 10, glowClay)
  }

  // Warm Healing Amber Paper Lantern left by 小克 on the rail (Scene 9 Epilogue!)
  const healingLantern = group(streetSet, 60, -126, 20)
  cylinder(healingLantern, '#543528', 0, 36, 0, 22, 22, 8, 0.35, 18)
  cylinder(healingLantern, '#543528', 0, -34, 0, 20, 20, 8, 0.35, 18)
  ball(healingLantern, '#ffd582', 0, 1, 0, 32, 38, 32, 0.85, 20, glowClay)
  const lanternHalo = new T.Sprite(
    new T.SpriteMaterial({
      map: haloTex,
      color: new T.Color('#ffc466'),
      transparent: true,
      opacity: 0.85,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  )
  lanternHalo.scale.set(220, 220, 1)
  healingLantern.add(lanternHalo)

  // Sculpted glowing Blue Origami Star-Whale drifting from 本鲸 toward 小克
  const origamiWhale = group(streetSet, -40, 20, 40)
  ball(origamiWhale, '#8be6ff', 0, 0, 0, 24, 15, 16, 0.85, 14, glowClay)
  cushion(
    origamiWhale,
    '#67ceff',
    [
      [0, 0],
      [14, 16],
      [22, 10],
      [10, -2],
      [22, -12],
      [12, -16],
    ],
    4,
    -24,
    4,
    0,
    0.8,
    glowClay
  )
  star(origamiWhale, '#fff5b8', 6, 24, 0, 11, 4, 0.4, glowClay)

  // =========================================================================
  // 3. SPLIT-WINDOW STARLIGHT RESCUE SET (Scenes 6 & 7)
  // =========================================================================
  const chatSet = group(scene)
  // Left cozy blue-indigo window frame (本鲸's room)
  const leftAlcove = group(chatSet, -330, -20, -80)
  box(leftAlcove, '#2b396c', 0, 0, -40, 500, 470, 36, 18, 0.22)
  box(leftAlcove, '#1c2852', 0, 0, -18, 452, 422, 16, 12, 0.15)
  box(leftAlcove, '#6b85c2', 0, -214, 48, 520, 34, 175, 10, 0.26)
  bake(leftAlcove)

  // Right warm honey-amber book window frame (小克's room)
  const rightAlcove = group(chatSet, 330, -20, -80)
  box(rightAlcove, '#5a3b34', 0, 0, -40, 500, 470, 36, 18, 0.22)
  box(rightAlcove, '#3f2825', 0, 0, -18, 452, 422, 16, 12, 0.15)
  box(rightAlcove, '#b8835a', 0, -214, 48, 520, 34, 175, 10, 0.26)
  bake(rightAlcove)

  // Dreamy fairy-light garland arching between both rooftop windows
  const garlandPts: [number, number, number][] = Array.from({ length: 11 }, (_, i) => {
    const u = i / 10
    return [mix(-260, 260, u), 226 - sin(u * PI) * 44, -60]
  })
  tube(chatSet, '#4c578a', garlandPts, 2.5, 0.2, false, 20)
  garlandPts.forEach(([gx, gy, gz], i) => {
    if (i > 0 && i < garlandPts.length - 1) {
      ball(chatSet, i % 2 === 0 ? '#ffe099' : '#96e8ff', gx, gy - 8, gz, 8, 9, 8, 0.9, 10, glowClay)
    }
  })

  // Glowing turquoise Chat Ping Bubble ("叮叮当当 · 会是她吗?")
  const pingTex = makeChatBubbleTexture('叮叮当当 · 会是她吗?', 'bell', '#f0fbff', '#3bb4ff')
  const pingBubble = new T.Mesh(
    new T.PlaneGeometry(300, 126),
    new T.MeshBasicMaterial({ map: pingTex, transparent: true })
  )
  pingBubble.position.set(-190, 210, 140)
  chatSet.add(pingBubble)

  // Warm orange Thank-You Bubble from 小克 ("谢谢你帮大忙了!")
  const thanksTex = makeChatBubbleTexture('谢谢你帮大忙了!', 'flower', '#fff7ed', '#f58838')
  const thanksBubble = new T.Mesh(
    new T.PlaneGeometry(295, 124),
    new T.MeshBasicMaterial({ map: thanksTex, transparent: true })
  )
  thanksBubble.position.set(170, 210, 150)
  chatSet.add(thanksBubble)

  // 6 Floating Books around 小克 (whirling when flustered -> neatly stacked when solved!)
  const floatingBooks = Array.from({ length: 6 }, (_, i) => {
    const b = group(chatSet)
    const covers = ['#e87d4b', '#f2b857', '#7aa9e8', '#c96f85', '#7ec297', '#b689d6']
    box(b, covers[i], 0, 0, 0, 68, 16, 52, 3, 0.28)
    box(b, MILK, 2, 0, 0, 60, 11, 46, 2, 0.12)
    bake(b)
    return b
  })

  // 10 Luminous Cyan Star-Blocks arcing across the night sky from 本鲸 to 小克!
  const starBlocks = Array.from({ length: 10 }, (_, i) => {
    const sb = group(chatSet)
    if (i % 2 === 0) {
      star(sb, '#7ce8ff', 0, 0, 0, 22, 4, 0.42, glowClay)
    } else {
      box(sb, '#ffd87a', 0, 0, 0, 26, 26, 26, 7, 0.7, glowClay)
    }
    return sb
  })

  // =========================================================================
  // 4. MOONLIT STONE BRIDGE & FROSTED GLASS BARRIER OF PRIDE (Scene 8)
  // =========================================================================
  const bridgeSet = group(scene)
  // Arched soft-clay stone bridge floor
  box(bridgeSet, '#3c4063', 0, -242, 0, 1800, 48, 520, 14, 0.2)
  // Stone balustrade railing behind characters
  box(bridgeSet, '#4c5178', 0, -106, -210, 1740, 24, 34, 8, 0.24)
  for (let i = -5; i <= 5; i++) {
    box(bridgeSet, '#44486d', i * 165, -172, -210, 32, 130, 36, 8, 0.22)
    if (Math.abs(i) === 1 || Math.abs(i) === 4) {
      // Glowing warm amber bridge-post lanterns
      ball(bridgeSet, '#ffe0a0', i * 165, -72, -210, 24, 28, 24, 0.85, 16, glowClay)
      const bHalo = new T.Sprite(
        new T.SpriteMaterial({
          map: haloTex,
          color: new T.Color('#ffc46c'),
          transparent: true,
          opacity: 0.68,
          blending: T.AdditiveBlending,
          depthWrite: false,
        })
      )
      bHalo.position.set(i * 165, -72, -200)
      bHalo.scale.set(200, 200, 1)
      bridgeSet.add(bHalo)
    }
  }
  bake(bridgeSet)

  // Centerpiece Scene 8 prop: Translucent Shimmering Frosted-Glass Wall of Pride!
  const frostedMat = makeFrostedGlassMaterial()
  const frostedWall = group(bridgeSet, 0, -12, 20)
  const frostedPane = new T.Mesh(new T.BoxGeometry(14, 420, 340), frostedMat)
  frostedWall.add(frostedPane)
  // Luminous slim pearl-gold glass edge strips so the barrier reads crisply from every orbit angle
  box(frostedWall, '#d8ecff', 0, 210, 0, 18, 6, 346, 2, 0.7, glowClay)
  box(frostedWall, '#ffdba0', 0, -210, 0, 20, 7, 348, 2, 0.7, glowClay)
  box(frostedWall, '#e2f2ff', 0, 0, 170, 18, 424, 6, 2, 0.7, glowClay)
  box(frostedWall, '#e2f2ff', 0, 0, -170, 18, 424, 6, 2, 0.7, glowClay)
  // Subtle warm glow ripple right where 小克's fingertips touch the glass!
  const glassTouchGlow = new T.Sprite(
    new T.SpriteMaterial({
      map: haloTex,
      color: new T.Color('#ffd794'),
      transparent: true,
      opacity: 0,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  )
  glassTouchGlow.position.set(12, -32, 62)
  glassTouchGlow.scale.set(140, 140, 1)
  frostedWall.add(glassTouchGlow)

  // Tiny floating cyan water-drop hearts drifting softly behind 本鲸's back in Scene 8
  const secretHearts = Array.from({ length: 6 }, (_, i) => {
    const h = group(bridgeSet)
    heart(h, i % 2 === 0 ? '#7fe2ff' : '#ffb8cb', 0, 0, 0, 14 + (i % 3) * 4, glowClay)
    return h
  })

  // =========================================================================
  // 5. LIVING ATMOSPHERIC PARTICLES & CONTACT SHADOWS
  // =========================================================================
  // Warm rising milk-tea steam wisps (reimagining "只有手中烟在寂寞地渲染")
  const steamGroup = group(scene)
  const steamPuffs = Array.from({ length: 14 }, () => {
    const sp = new T.Sprite(
      new T.SpriteMaterial({
        map: haloTex,
        color: new T.Color('#fff4e4'),
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      })
    )
    steamGroup.add(sp)
    return sp
  })

  // 42 Floating Golden/Cyan Bokeh Light Orbs
  const bokehGroup = group(scene)
  const bokehOrbs = Array.from({ length: 42 }, (_, i) => {
    const warm = i % 4 !== 0
    const sp = new T.Sprite(
      new T.SpriteMaterial({
        map: haloTex,
        color: new T.Color(warm ? '#ffd082' : '#96e4ff'),
        transparent: true,
        opacity: 0.35 + seed(i + 1) * 0.42,
        blending: T.AdditiveBlending,
        depthWrite: false,
      })
    )
    const size = 26 + seed(i + 9) * 74
    sp.scale.set(size, size, 1)
    bokehGroup.add(sp)
    return {
      sp,
      x: (seed(i + 3) - 0.5) * 1900,
      y: -140 + seed(i + 11) * 620,
      z: -320 + seed(i + 19) * 620,
      phase: seed(i + 27) * TAU,
      speed: 0.25 + seed(i + 35) * 0.45,
      baseAlpha: 0.24 + seed(i + 41) * 0.38,
    }
  })

  // 24 Drifting Golden Autumn Ginkgo Petals
  const ginkgoGroup = group(scene)
  const ginkgoLeaves = Array.from({ length: 24 }, (_, i) => {
    const leaf = cushion(
      ginkgoGroup,
      i % 2 === 0 ? '#ffd26b' : '#f4ae45',
      [
        [0, -10],
        [12, 2],
        [16, 12],
        [4, 16],
        [0, 10],
        [-4, 16],
        [-16, 12],
        [-12, 2],
      ],
      2.6,
      0,
      0,
      0,
      0.3
    )
    return {
      leaf,
      x: (seed(i + 51) - 0.5) * 1650,
      y: -180 + seed(i + 61) * 640,
      z: -160 + seed(i + 71) * 340,
      phase: seed(i + 81) * TAU,
      fall: 28 + seed(i + 91) * 24,
    }
  })

  // Soft Ground Contact Shadow Discs (up to 4 characters)
  const shadows = Array.from({ length: 4 }, () => {
    const m = new T.Mesh(
      new T.PlaneGeometry(180, 110),
      new T.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
      })
    )
    m.rotation.x = -PI / 2
    m.visible = false
    scene.add(m)
    return m
  })

  function placeShadow(idx: number, visible: boolean, x = 0, y = -224, z = 0, scale = 1) {
    const sh = shadows[idx]
    sh.visible = visible
    if (visible) {
      sh.position.set(x, y, z)
      sh.scale.set(scale, scale, 1)
    }
  }

  function updateSky(pal: SkyPalette, time: number) {
    sky.uniforms.uTop.value.set(pal.top)
    sky.uniforms.uMid.value.set(pal.mid)
    sky.uniforms.uHorizon.value.set(pal.horizon)
    sky.uniforms.uGlow.value = pal.glow
    sky.uniforms.uTime.value = time
  }

  function updateAtmosphere(
    time: number,
    opts: {
      bokehStrength: number
      ginkgoVisible: boolean
      steamOrigin?: [number, number, number] | null
      audioPulse: number
    }
  ) {
    // Bokeh fireflies gently shimmer with the audio pulse!
    for (const o of bokehOrbs) {
      o.sp.position.set(
        o.x + sin(time * o.speed + o.phase) * 32,
        o.y + cos(time * o.speed * 0.8 + o.phase) * 22,
        o.z
      )
      const mat = o.sp.material as T.SpriteMaterial
      mat.opacity =
        o.baseAlpha *
        opts.bokehStrength *
        (0.75 + 0.25 * sin(time * 2.2 + o.phase) + opts.audioPulse * 0.28)
    }

    // Autumn ginkgo petals
    ginkgoGroup.visible = opts.ginkgoVisible
    if (opts.ginkgoVisible) {
      for (const g of ginkgoLeaves) {
        const cyc = ((g.y - time * g.fall + 220) % 680 + 680) % 680 - 220
        g.leaf.position.set(
          g.x + sin(time * 0.9 + g.phase) * 48,
          cyc,
          g.z + cos(time * 0.7 + g.phase) * 26
        )
        g.leaf.rotation.set(
          sin(time * 1.4 + g.phase) * 0.8,
          time * 0.9 + g.phase,
          cos(time * 1.1 + g.phase) * 0.7
        )
      }
    }

    // Rising pearlescent warm milk-tea steam wisps
    steamGroup.visible = !!opts.steamOrigin
    if (opts.steamOrigin) {
      const [ox, oy, oz] = opts.steamOrigin
      for (let i = 0; i < steamPuffs.length; i++) {
        const life = ((time * 0.42 + i / steamPuffs.length) % 1 + 1) % 1
        const sp = steamPuffs[i]
        sp.position.set(
          ox + sin(life * 5.2 + i) * (10 + life * 38),
          oy + life * 220,
          oz + cos(life * 3.8 + i) * (6 + life * 18)
        )
        const sc = mix(26, 86, life)
        sp.scale.set(sc, sc, 1)
        const mat = sp.material as T.SpriteMaterial
        mat.opacity = smooth(life, 0, 0.22) * (1 - smooth(life, 0.55, 1)) * 0.52
      }
    }
  }

  return {
    deskSet,
    streetSet,
    chatSet,
    bridgeSet,
    polaroidGroup,
    memoryOrb,
    trashBin,
    lamps,
    crosswalkGroup,
    crowdGroup,
    crowdItems,
    benchGroup,
    distantCouple,
    cafeAwning,
    healingLantern,
    origamiWhale,
    pingBubble,
    thanksBubble,
    floatingBooks,
    starBlocks,
    frostedWall,
    frostedMat,
    glassTouchGlow,
    secretHearts,
    placeShadow,
    updateSky,
    updateAtmosphere,
  }
}

export type WorldRig = ReturnType<typeof buildWorld>
