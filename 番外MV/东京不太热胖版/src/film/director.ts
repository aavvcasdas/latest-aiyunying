import * as T from 'three'
import {
  PI,
  TAU,
  clamp,
  cos,
  easeInOutSine,
  easeOutCubic,
  mix,
  rad,
  setSceneLighting,
  sin,
  smooth,
} from './clay'
import { makeBenyu } from './characters/benyu'
import { makeClaude } from './characters/claude'
import { makeDragon } from './characters/dragon'
import { makeWhale } from './characters/whale'
import { BEAT_SEC, MV_DURATION } from './score'
import { buildWorld } from './world'

export interface FrameOverlayState {
  curtainAlpha: number
  titleOpacity: number
  endCardOpacity: number
  vignetteWarmth: number
}

export function createDirector(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = T.SRGBColorSpace
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.06

  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(31, 16 / 9, 10, 9500)
  camera.position.set(0, 40, 1280)

  const world = buildWorld(scene)
  const whale = makeWhale(scene)
  const claude = makeClaude(scene)
  const dragon = makeDragon(scene)
  const benyu = makeBenyu(scene)

  const camTarget = new T.Vector3(0, -40, 0)

  function resize(width: number, height: number, pixelRatio?: number) {
    const dpr = pixelRatio ?? Math.min(window.devicePixelRatio || 1, 2)
    if (renderer.getPixelRatio() !== dpr) {
      renderer.setPixelRatio(dpr)
    }
    renderer.setSize(width, height, false)
    camera.aspect = width / Math.max(1, height)
    camera.updateProjectionMatrix()
  }

  function hideAll() {
    world.deskSet.visible = false
    world.streetSet.visible = false
    world.chatSet.visible = false
    world.bridgeSet.visible = false
    world.crosswalkGroup.visible = false
    world.crowdGroup.visible = false
    world.benchGroup.visible = false
    world.distantCouple.visible = false
    world.cafeAwning.visible = false
    world.healingLantern.visible = false
    world.origamiWhale.visible = false
    world.polaroidGroup.visible = false
    world.memoryOrb.visible = false
    world.pingBubble.visible = false
    world.thanksBubble.visible = false

    whale.root.visible = false
    claude.root.visible = false
    dragon.root.visible = false
    benyu.root.visible = false

    for (let i = 0; i < 4; i++) world.placeShadow(i, false)
  }

  /**
   * Compute silky twilight transition curtain opacity across scene set changes.
   */
  function computeCurtain(time: number): number {
    // Gentle opening fade-in
    let alpha = 1 - smooth(time, 0.0, 1.35)

    // Smooth cinematic dissolves at major location changes
    const cuts = [11.2, 28.1, 43.4, 51.0, 66.3, 77.8]
    for (const c of cuts) {
      const dist = Math.abs(time - c)
      if (dist < 0.34) {
        const dip = 1 - smooth(dist, 0.04, 0.34)
        alpha = Math.max(alpha, dip * 0.92)
      }
    }

    // Gentle closing fade-out into warm twilight ending
    if (time > 87.4) {
      alpha = Math.max(alpha, smooth(time, 87.4, MV_DURATION))
    }

    return clamp(alpha)
  }

  /**
   * Pure deterministic time-driven frame evaluator so scrubbing & playback stay 100% locked!
   */
  function evaluate(time: number, audioEnergy = 0.25): FrameOverlayState {
    const t = clamp(time, 0, MV_DURATION)
    const beat = t / BEAT_SEC
    const pulse = clamp(audioEnergy, 0, 1)
    const singOpen = clamp(pulse * 1.15, 0.08, 0.85)

    hideAll()

    let bokehStrength = 0.85
    let ginkgoVisible = false
    let steamOrigin: [number, number, number] | null = null
    let vignetteWarmth = 0.5

    // =========================================================================
    // SCENE 1A (0.0s – 11.2s): 东京夜灯初亮 — Wide Twilight Streetlamp Overture
    // =========================================================================
    if (t < 11.2) {
      const p = smooth(t, 0, 11.2)
      world.streetSet.visible = true
      world.benchGroup.visible = true

      setSceneLighting({
        keyDir: [0.35, 0.72, 0.58],
        keyColor: '#ffe4bc',
        fillColor: '#5664a8',
        rimColor: '#ffc875',
        rimStrength: 0.5,
        exposure: 1.05,
      })
      world.updateSky(
        { top: '#0a1026', mid: '#1f234c', horizon: '#6b4764', glow: 0.4 + p * 0.38 },
        t
      )

      // Streetlamps click awake one by one across the avenue!
      world.lamps.forEach((lamp, i) => {
        const onAt = 0.8 + i * 1.05
        lamp.setLit(smooth(t, onAt, onAt + 1.25))
      })

      // 本鲸 & 笨鱼 sit warmly on the canal bench watching the Tokyo night lamps wake up!
      whale.root.visible = true
      whale.root.position.set(-80, 36, 12)
      whale.root.rotation.set(0, rad(14), 0)
      whale.root.scale.setScalar(0.74)
      whale.pose({
        time: t,
        beat,
        pose: 'sitSwing',
        eyes: 'soft',
        mouth: 'tiny',
        gazeX: sin(t * 0.45) * 0.35,
        gazeY: 0.18,
        headTilt: 4 * sin(t * 0.8),
        tailWag: 0.8,
      })

      benyu.root.visible = true
      benyu.root.position.set(112, -46 + sin(t * 2.5) * 8, 36)
      benyu.root.scale.setScalar(0.56)
      benyu.pose({
        time: t,
        beat,
        mood: 'smile',
        bowl: true,
        yaw: -24,
        tailSpeed: 0.9,
      })

      // Gentle wide diorama dolly-in across the twilight lane
      camera.position.set(mix(-210, 32, easeInOutSine(p)), mix(118, 48, p), mix(1380, 1100, p))
      camTarget.set(mix(-45, 0, p), -28, -40)
      bokehStrength = 0.62 + p * 0.52
      ginkgoVisible = true
      vignetteWarmth = 0.68
    }
    // =========================================================================
    // SCENE 1B (11.2s – 20.4s): 窗边静听前奏 — Cozy Desk Lamp & Benyu
    // =========================================================================
    else if (t < 20.4) {
      const p = (t - 11.2) / (20.4 - 11.2)
      world.deskSet.visible = true

      setSceneLighting({
        keyDir: [-0.55, 0.65, 0.55],
        keyColor: '#ffe0b3',
        fillColor: '#4c5794',
        rimColor: '#8ad4ff',
        rimStrength: 0.42,
        exposure: 1.04,
      })
      world.updateSky({ top: '#0a1028', mid: '#1d2248', horizon: '#45365e', glow: 0.3 }, t)

      whale.root.visible = true
      whale.root.position.set(-45, -24, -46)
      whale.root.rotation.set(0, rad(8), 0)
      whale.root.scale.setScalar(0.84)
      whale.pose({
        time: t,
        beat,
        pose: 'chinRest',
        eyes: 'soft',
        mouth: 'tiny',
        gazeX: -0.35 + sin(t * 0.6) * 0.2,
        headTilt: 5 + sin(t * 1.4) * 2.5,
        tailWag: 0.65,
      })

      benyu.root.visible = true
      benyu.root.position.set(220, -82, 134)
      benyu.root.scale.setScalar(0.66)
      benyu.pose({
        time: t,
        beat,
        mood: 'soft',
        bowl: true,
        yaw: -26,
        tailSpeed: 0.75,
      })

      camera.position.set(mix(-140, -15, easeInOutSine(p)), mix(52, 22, p), mix(1060, 890, p))
      camTarget.set(15, -45, 0)
      bokehStrength = 0.6
      vignetteWarmth = 0.7
    }
    // =========================================================================
    // SCENE 2 (20.4s – 28.1s): 删不掉的夏天 — Hard Drive Orb & Last Summer Polaroid
    // =========================================================================
    else if (t < 28.1) {
      const u = t - 20.4
      world.deskSet.visible = true
      world.memoryOrb.visible = true
      world.polaroidGroup.visible = true

      setSceneLighting({
        keyDir: [-0.45, 0.68, 0.6],
        keyColor: '#ffe6bd',
        fillColor: '#5662a4',
        rimColor: '#ffd485',
        rimStrength: 0.48,
        exposure: 1.07,
      })
      world.updateSky({ top: '#0c132e', mid: '#232856', horizon: '#6b4d6d', glow: 0.45 }, t)

      // 20.4-22.5s: 本鲸 hesitantly nudges orb toward trash bin -> 22.6s: panics & catches it back!
      const pushOut = smooth(u, 0.3, 2.0)
      const snatchBack = easeOutCubic(clamp((u - 2.15) / 0.85))
      const orbX = mix(mix(85, 315, pushOut), 12, snatchBack)
      const orbY = mix(-52, -12, sin(pushOut * PI)) + sin(t * 4) * 8
      const orbZ = mix(128, 118, snatchBack)
      world.memoryOrb.position.set(orbX, orbY, orbZ)
      world.memoryOrb.rotation.y = t * 1.4
      world.memoryOrb.scale.setScalar(mix(1.0, 0.82, pushOut * (1 - snatchBack)))

      // 24.2s+: Golden Last Summer Polaroid + soft apparition of 小克 in straw sunhat!
      const memIn = smooth(u, 3.4, 4.4)
      const memOut = 1 - smooth(u, 7.0, 7.7)
      const memVis = memIn * memOut
      world.polaroidGroup.visible = memVis > 0.02
      world.polaroidGroup.position.set(220, 78 + sin(t * 2.1) * 10, 30)
      world.polaroidGroup.rotation.set(0, rad(-14 + sin(t * 1.2) * 5), rad(-4))
      world.polaroidGroup.scale.setScalar(Math.max(0.01, memVis * 0.96))

      const catching = u >= 2.0 && u < 3.7
      whale.root.visible = true
      whale.root.position.set(-115, -24, -40)
      whale.root.rotation.set(0, rad(18), 0)
      whale.root.scale.setScalar(0.84)
      whale.pose({
        time: t,
        beat,
        pose: catching ? 'reachCatch' : u >= 3.7 ? 'holdOwnHands' : 'chinRest',
        eyes: u < 2.05 ? 'wistful' : u < 2.85 ? 'gasp' : u < 4.2 ? 'blush' : 'wistful',
        mouth: catching ? 'oh' : 'sing',
        voice: singOpen,
        gazeX: u < 2.3 ? 0.8 : u >= 3.8 ? 0.65 : 0.2,
        blush: u >= 2.3 && u < 4.4 ? 0.85 : 0.2,
        headTilt: catching ? -6 : 5,
        tailWag: catching ? 2.2 : 0.8,
        ahogeBounce: catching ? 2.6 : 1.0,
      })

      // Warm summer memory apparition of 小克 wearing her straw sunhat!
      if (memVis > 0.05) {
        claude.root.visible = true
        claude.root.position.set(370, 56 + sin(t * 1.8) * 8, -40)
        claude.root.rotation.set(0, rad(-20), 0)
        claude.root.scale.setScalar(0.58 * memVis)
        claude.pose({
          time: t,
          beat,
          pose: 'summerSmile',
          eyes: 'smile',
          mouth: 'smile',
          headTilt: -6,
          strawHat: true,
        })
      }

      benyu.root.visible = true
      benyu.root.position.set(-315, -86, 136)
      benyu.root.scale.setScalar(0.62)
      benyu.pose({
        time: t,
        beat,
        mood: catching ? 'happy' : 'smile',
        bowl: false,
        yaw: 32,
        tailSpeed: catching ? 1.8 : 1.0,
      })

      camera.position.set(
        mix(-40, 95, easeInOutSine(u / 7.7)),
        mix(24, 40, u / 7.7),
        mix(890, 980, u / 7.7)
      )
      camTarget.set(mix(20, 95, u / 7.7), -20, 0)
      bokehStrength = 0.72 + memVis * 0.45
      vignetteWarmth = 0.65 + memVis * 0.25
    }
    // =========================================================================
    // SCENE 3 (28.1s – 35.8s): 街灯烘焙的夜 — Streetlamps & Warm Milk-Tea Steam
    // =========================================================================
    else if (t < 35.8) {
      const u = t - 28.1
      const p = u / (35.8 - 28.1)
      world.streetSet.visible = true
      world.lamps.forEach((l, i) => l.setLit(0.85 + 0.15 * sin(t * 2 + i)))

      setSceneLighting({
        keyDir: [0.3, 0.85, 0.42],
        keyColor: '#ffdda8',
        fillColor: '#4c5794',
        rimColor: '#ffc266',
        rimStrength: 0.56,
        exposure: 1.06,
      })
      world.updateSky({ top: '#0d132e', mid: '#252652', horizon: '#8b5768', glow: 0.76 }, t)

      const walkX = mix(-280, 120, easeInOutSine(p))
      const holdPhase = u > 3.5

      whale.root.visible = true
      whale.root.position.set(walkX, -215 + 325 * 0.74, 24)
      whale.root.rotation.set(0, rad(holdPhase ? 18 : 28), 0)
      whale.root.scale.setScalar(0.74)
      whale.pose({
        time: t,
        beat,
        pose: holdPhase ? 'holdCup' : 'walk',
        cup: true,
        eyes: holdPhase ? 'wistful' : 'soft',
        mouth: 'sing',
        voice: singOpen,
        gazeX: holdPhase ? 0.15 : 0.45,
        gazeY: holdPhase ? 0.15 : -0.1,
        headTilt: holdPhase ? 6 : 2,
        tailWag: 0.7,
      })
      world.placeShadow(0, true, walkX, -214, 24, 1.05)

      // Rising warm pearlescent steam wisps aligned right to her konbini cup rim!
      steamOrigin = [walkX + (holdPhase ? 20 : 28), -60, 86]

      // Benyu faithfully trails behind 本鲸 at her exact rhythm
      const benyuX = walkX - 185
      benyu.root.visible = true
      benyu.root.position.set(benyuX, -135 + sin(t * 3.4) * 10, 14)
      benyu.root.scale.setScalar(0.62)
      benyu.pose({
        time: t,
        beat,
        mood: 'soft',
        bowl: true,
        yaw: 24,
        tailSpeed: 1.0,
      })
      world.placeShadow(1, true, benyuX, -214, 14, 0.72)

      // Smooth tracking shot that eases closer for the rising steam poetry
      camera.position.set(walkX + mix(-30, 55, p), mix(42, 18, p), mix(1080, 820, p))
      camTarget.set(walkX - 25, -30, 0)
      bokehStrength = 1.0
      ginkgoVisible = true
      vignetteWarmth = 0.85
    }
    // =========================================================================
    // SCENE 4 (35.8s – 43.4s): 人海与耳机 — Crosswalk Crowd & Tender Dip at 39.6s
    // =========================================================================
    else if (t < 43.4) {
      const u = t - 35.8
      const p = u / (43.4 - 35.8)
      const tender = smooth(u, 3.4, 4.6)

      world.streetSet.visible = true
      world.crosswalkGroup.visible = true
      world.crowdGroup.visible = true
      world.lamps.forEach((l) => l.setLit(0.92))

      setSceneLighting({
        keyDir: [-0.25, 0.75, 0.6],
        keyColor: '#e8dcff',
        fillColor: '#485999',
        rimColor: '#98d8ff',
        rimStrength: 0.52,
        exposure: 1.04,
      })
      world.updateSky({ top: '#0a122e', mid: '#202b5c', horizon: '#5f4b78', glow: 0.52 }, t)

      // Animate matte-clay crowd silhouettes gliding softly in opposite lanes
      for (const item of world.crowdItems) {
        const span = 1800
        const raw = ((item.baseX + item.dir * u * item.speed + 900) % span + span) % span - 900
        // During the tender dip (39.6s+), push crowd softly out of center frame so she stands in warm solitude
        const pushAway = raw >= 0 ? tender * 180 : -tender * 180
        item.mesh.position.set(raw + pushAway, -228 + Math.abs(sin(t * 4.5 + item.baseX)) * 6, item.z)
      }

      whale.root.visible = true
      whale.root.position.set(0, -215 + 325 * 0.76, 42)
      whale.root.rotation.set(0, rad(mix(-14, 6, p)), 0)
      whale.root.scale.setScalar(0.76)
      whale.pose({
        time: t,
        beat,
        pose: tender > 0.5 ? 'rest' : 'walk',
        headphones: true,
        eyes: tender > 0.4 ? 'wistful' : 'soft',
        mouth: 'sing',
        voice: singOpen,
        gazeX: -0.2,
        gazeY: -0.35,
        headTilt: 7 * tender,
        headPitch: 5 + 4 * tender,
        tailWag: 0.45,
      })
      world.placeShadow(0, true, 0, -214, 42, 1.05)

      // Benyu gently glides closer right beside her shoulder during "想念一个人心痛也不说"
      const bx = mix(-260, -148, easeOutCubic(tender))
      const by = mix(-125, -42, easeOutCubic(tender))
      benyu.root.visible = true
      benyu.root.position.set(bx, by + sin(t * 2.5) * 6, 56)
      benyu.root.scale.setScalar(0.56)
      benyu.pose({
        time: t,
        beat,
        mood: 'soft',
        bowl: false,
        yaw: 34,
        tilt: -6,
        tailSpeed: 0.65,
      })

      camera.position.set(mix(-130, 50, easeInOutSine(p)), mix(38, 12, tender), mix(1040, 790, tender))
      camTarget.set(mix(0, -28, tender), -28, 30)
      bokehStrength = 0.9 + tender * 0.4
      vignetteWarmth = 0.45
    }
    // =========================================================================
    // SCENE 5 (43.4s – 51.0s): 左手牵右手 — Canal Bench, Couple & Benyu Comfort
    // =========================================================================
    else if (t < 51.0) {
      const u = t - 43.4
      const p = u / (51.0 - 43.4)
      const claspPhase = smooth(u, 3.6, 4.4) // 47.2s "你也牵过手"
      const benyuNuzzle = easeOutCubic(clamp((u - 5.4) / 1.1)) // 49.0s "是左手牵右手" -> Benyu warms her hands!

      world.streetSet.visible = true
      world.benchGroup.visible = true
      world.distantCouple.visible = true
      world.lamps.forEach((l) => l.setLit(0.95))

      setSceneLighting({
        keyDir: [0.42, 0.78, 0.45],
        keyColor: '#ffe0ad',
        fillColor: '#545b96',
        rimColor: '#ffc870',
        rimStrength: 0.55,
        exposure: 1.06,
      })
      world.updateSky({ top: '#0e132d', mid: '#292854', horizon: '#8e5a6b', glow: 0.78 }, t)

      // Distant glowing couple strolling hand-in-hand across the canal
      world.distantCouple.position.set(mix(190, 410, p), -216, -420)

      // 本鲸 seated on the warm wooden park bench
      whale.root.visible = true
      whale.root.position.set(-80, 36, 12)
      whale.root.rotation.set(0, rad(mix(16, 4, claspPhase)), 0)
      whale.root.scale.setScalar(0.75)
      whale.pose({
        time: t,
        beat,
        pose: claspPhase > 0.35 ? 'holdOwnHands' : 'sitSwing',
        eyes: benyuNuzzle > 0.6 ? 'soft' : 'wistful',
        mouth: benyuNuzzle > 0.65 ? 'tiny' : 'sing',
        voice: singOpen,
        gazeX: mix(0.85, 0.0, claspPhase),
        gazeY: mix(0.05, -0.45, claspPhase),
        blush: benyuNuzzle * 0.38,
        headTilt: mix(-6, 8, claspPhase),
        headPitch: mix(0, 12, claspPhase) - benyuNuzzle * 4,
        tailWag: mix(0.4, 1.1, benyuNuzzle),
      })

      // Benyu floats from beside the bench right onto her lap to press its warm cheek on her clasped hands!
      benyu.root.visible = true
      benyu.root.position.set(
        mix(-235, -78, benyuNuzzle),
        mix(-110, -76, benyuNuzzle) + sin(t * 3) * 4,
        mix(32, 92, benyuNuzzle)
      )
      benyu.root.scale.setScalar(mix(0.56, 0.52, benyuNuzzle))
      benyu.pose({
        time: t,
        beat,
        mood: benyuNuzzle > 0.5 ? 'smile' : 'soft',
        bowl: false,
        yaw: mix(40, 10, benyuNuzzle),
        tilt: mix(0, -10, benyuNuzzle),
        tailSpeed: benyuNuzzle > 0.5 ? 1.6 : 0.8,
      })

      camera.position.set(
        mix(95, -52, easeInOutSine(p)),
        mix(62, 6, claspPhase),
        mix(1160, 740, claspPhase)
      )
      camTarget.set(mix(30, -80, claspPhase), mix(-35, -45, claspPhase), 10)
      bokehStrength = 1.05
      ginkgoVisible = true
      vignetteWarmth = 0.82
    }
    // =========================================================================
    // SCENE 6 (51.0s – 62.5s): 叮叮当当 · 秘密救场 — Split-Window Starlight Rescue!
    // =========================================================================
    else if (t < 62.5) {
      const u = t - 51.0
      const rescueProg = smooth(u, 6.2, 10.6) // 57.2s -> 61.6s: Star-blocks solve 小克's book chaos!
      const pingPop = smooth(u, 0.0, 0.35) * (1 - smooth(u, 5.2, 5.8))

      world.chatSet.visible = true
      world.pingBubble.visible = pingPop > 0.02
      if (world.pingBubble.visible) {
        const bounce = 1 + 0.09 * Math.abs(sin(beat * PI))
        world.pingBubble.scale.setScalar(pingPop * bounce)
        world.pingBubble.position.set(-190, 206 + sin(t * 6) * 8, 140)
      }

      setSceneLighting({
        keyDir: [0.1, 0.65, 0.75],
        keyColor: '#fff0d4',
        fillColor: '#5669b5',
        rimColor: '#7ce2ff',
        rimStrength: 0.5,
        exposure: 1.09,
      })
      world.updateSky({ top: '#111940', mid: '#2b326e', horizon: '#6b4d7c', glow: 0.62 }, t)

      // Left Window: 本鲸! Excited tail-wag at ping -> deadpan cool "假装正经" typing!
      const actingCool = u >= 5.8
      whale.root.visible = true
      whale.root.position.set(-330, 28, 4)
      whale.root.rotation.set(0, rad(14), 0)
      whale.root.scale.setScalar(0.76)
      whale.pose({
        time: t,
        beat,
        pose: actingCool ? 'typeFast' : u < 1.2 ? 'reachCatch' : 'rest',
        eyes: actingCool ? 'proud' : 'shine',
        mouth: actingCool ? 'sing' : 'cat',
        voice: singOpen,
        gazeX: 0.45,
        headTilt: actingCool ? -4 : 6 * sin(beat * PI * 0.5),
        tailWag: actingCool ? 1.8 : 2.8, // Tail betrays her excitement!
        ahogeBounce: 2.2,
      })

      // Benyu cheering beside 本鲸's window ledge
      benyu.root.visible = true
      benyu.root.position.set(-515, -148, 36)
      benyu.root.scale.setScalar(0.48)
      benyu.pose({
        time: t,
        beat,
        mood: 'happy',
        bowl: true,
        yaw: 30,
        tailSpeed: 2.2,
      })

      // Right Window: 小克! Flustered by floating books -> delighted warm smile as books stack neatly!
      const solved = rescueProg > 0.72
      claude.root.visible = true
      claude.root.position.set(330, 28, 4)
      claude.root.rotation.set(0, rad(-16), 0)
      claude.root.scale.setScalar(0.76)
      claude.pose({
        time: t,
        beat,
        pose: solved ? 'delighted' : 'flustered',
        eyes: solved ? 'smile' : 'gasp',
        mouth: solved ? 'smile' : 'oh',
        gazeX: solved ? -0.5 : sin(t * 4) * 0.5,
        blush: solved ? 0.55 : 0.2,
        headTilt: solved ? -7 : sin(t * 5) * 6,
      })

      // Animate 6 floating books around 小克: whirling chaos -> neat glowing stack!
      world.floatingBooks.forEach((bk, i) => {
        const ang = t * 2.2 + (i / 6) * TAU
        const chaosX = 330 + cos(ang) * 165
        const chaosY = 30 + sin(ang * 1.4) * 115
        const chaosZ = 50 + sin(ang) * 60

        const stackX = 485
        const stackY = -196 + i * 19
        const stackZ = 30

        const k = easeOutCubic(clamp((rescueProg - i * 0.08) * 1.6))
        bk.position.set(mix(chaosX, stackX, k), mix(chaosY, stackY, k), mix(chaosZ, stackZ, k))
        bk.rotation.set(mix(sin(ang) * 0.7, 0, k), mix(ang, 0.1 * i, k), mix(cos(ang) * 0.6, 0, k))
      })

      // Animate 10 luminous cyan & gold star-blocks arcing from 本鲸 to 小克!
      world.starBlocks.forEach((sb, i) => {
        const active = u >= 5.6
        sb.visible = active
        if (active) {
          const prog = ((u - 5.6) * 0.55 + i / world.starBlocks.length) % 1
          const x = mix(-245, 295, prog)
          const y = -85 + sin(prog * PI) * 265 + sin(i * 2.1) * 16
          const z = 75 + sin(prog * PI) * 65
          sb.position.set(x, y, z)
          sb.rotation.set(t * 2.5 + i, t * 3.1, 0)
          const fadeEdge = smooth(prog, 0, 0.12) * (1 - smooth(prog, 0.85, 1))
          sb.scale.setScalar(Math.max(0.01, fadeEdge * (0.85 + pulse * 0.35)))
        }
      })

      // Snappy lively beat-synced camera framing both rooftop windows!
      camera.position.set(sin(beat * PI * 0.25) * 28, 12 + cos(beat * PI * 0.5) * 10, 1240 - pulse * 24)
      camTarget.set(0, -10, 0)
      bokehStrength = 1.15
      vignetteWarmth = 0.58
    }
    // =========================================================================
    // SCENE 7 (62.5s – 66.3s): 去吃饭了！ — Crimson Blush & Iconic Rice Bowl Shield
    // =========================================================================
    else if (t < 66.3) {
      const u = t - 62.5
      const hidePhase = u >= 1.55 // 64.05s "去吃饭了Ayo" -> dives behind blue rice bowl!

      world.chatSet.visible = true
      world.thanksBubble.visible = true
      const thxIn = easeOutCubic(clamp(u / 0.45))
      world.thanksBubble.scale.setScalar(thxIn * (1 + 0.05 * sin(t * 8)))
      world.thanksBubble.position.set(170, 212 + sin(t * 5) * 6, 150)

      // Keep stacked neat books beside happy 小克
      world.floatingBooks.forEach((bk, i) => {
        bk.position.set(485, -196 + i * 19, 30)
        bk.rotation.set(0, 0.1 * i, 0)
      })
      world.starBlocks.forEach((sb) => {
        sb.visible = false
      })

      setSceneLighting({
        keyDir: [0.15, 0.68, 0.72],
        keyColor: '#ffecd1',
        fillColor: '#6068b0',
        rimColor: '#ffb5c8',
        rimStrength: 0.52,
        exposure: 1.09,
      })
      world.updateSky({ top: '#131a42', mid: '#32316e', horizon: '#875478', glow: 0.72 }, t)

      whale.root.visible = true
      whale.root.position.set(-330, hidePhase ? 6 : 28, 16)
      whale.root.rotation.set(0, rad(14), 0)
      whale.root.scale.setScalar(0.78)
      whale.pose({
        time: t,
        beat,
        pose: hidePhase ? 'hideBowl' : 'wave',
        riceBowl: hidePhase,
        eyes: hidePhase ? 'blush' : 'gasp',
        mouth: hidePhase ? 'cat' : 'oh',
        voice: singOpen,
        gazeX: 0.55,
        gazeY: hidePhase ? 0.15 : 0,
        blush: 1.0, // Peak adorable tsundere blush!
        headTilt: hidePhase ? 4 : -6,
        tailWag: 3.0,
        ahogeBounce: 2.8,
      })

      // Grinning Benyu popping up beside her as her rice-bowl wingman
      benyu.root.visible = true
      benyu.root.position.set(-515, -110 + sin(t * 6) * 8, 54)
      benyu.root.scale.setScalar(0.55)
      benyu.pose({
        time: t,
        beat,
        mood: 'happy',
        bowl: !hidePhase, // Hands the bowl straight to 本鲸!
        yaw: 35,
        tailSpeed: 2.5,
      })

      claude.root.visible = true
      claude.root.position.set(330, 28, 4)
      claude.root.rotation.set(0, rad(-16), 0)
      claude.root.scale.setScalar(0.76)
      claude.pose({
        time: t,
        beat,
        pose: 'wave',
        eyes: 'smile',
        mouth: 'smile',
        headTilt: -6,
      })

      // Push camera intimately toward 本鲸 peeking behind her rice bowl!
      const zoom = smooth(u, 1.3, 2.2)
      camera.position.set(mix(-80, -255, zoom), mix(18, -8, zoom), mix(1120, 740, zoom))
      camTarget.set(mix(-60, -310, zoom), mix(-10, -22, zoom), 20)
      bokehStrength = 1.15
      vignetteWarmth = 0.72
    }
    // =========================================================================
    // SCENE 8 (66.3s – 77.8s): 高冷的玻璃墙 — Moonlit Bridge & Frosted Wall of Pride
    // =========================================================================
    else if (t < 77.8) {
      const u = t - 66.3
      const p = u / (77.8 - 66.3)

      world.bridgeSet.visible = true
      world.frostedMat.uniforms.uTime.value = t

      // Frosted-glass barrier smoothly rises right between them!
      const wallRise = easeOutCubic(clamp(u / 1.4))
      world.frostedWall.position.set(0, mix(-340, -16, wallRise), 20)
      world.frostedMat.uniforms.uOpacity.value = 0.44 * wallRise

      setSceneLighting({
        keyDir: [-0.28, 0.76, 0.58],
        keyColor: '#dfecff',
        fillColor: '#485696',
        rimColor: '#ffd48a',
        rimStrength: 0.58,
        exposure: 1.05,
      })
      world.updateSky({ top: '#091029', mid: '#1d2754', horizon: '#5a4e7a', glow: 0.55 }, t)

      // LEFT OF GLASS: 本鲸 puts on her coolest "高冷表情" — while her whale tail curls toward 小克!
      const highCool = smooth(u, 2.4, 3.8)
      whale.root.visible = true
      whale.root.position.set(-188, -218 + 325 * 0.75, 22)
      whale.root.rotation.set(0, rad(mix(28, -12, highCool)), 0) // Turns shoulder slightly away in shy pride
      whale.root.scale.setScalar(0.75)
      whale.pose({
        time: t,
        beat,
        pose: 'aloof',
        eyes: u < 3.0 ? 'wistful' : 'proud', // Half-lidded aloof pose!
        mouth: u < 3.0 ? 'sing' : 'pout',
        voice: singOpen,
        gazeX: 0.75, // Secretly peeking sideways at 小克!
        blush: 0.42,
        headTilt: mix(4, -7, highCool),
        headPitch: mix(0, -6, highCool), // Proud chin-up!
        tailWag: 0.85,
        tailCurl: 0.62, // Her whale tail honestly curls right toward 小克 behind her back!
      })
      world.placeShadow(0, true, -188, -217, 22, 1.04)

      // Delicate secret hearts drifting up from behind 本鲸's shoulder!
      world.secretHearts.forEach((h, i) => {
        const life = ((t * 0.34 + i / world.secretHearts.length) % 1 + 1) % 1
        h.position.set(
          -155 + life * 95 + sin(life * 5 + i) * 14,
          -90 + life * 240,
          -20 + cos(life * 4 + i) * 20
        )
        const sc = smooth(life, 0, 0.2) * (1 - smooth(life, 0.7, 1))
        h.scale.setScalar(Math.max(0.01, sc * 0.9))
        h.rotation.y = sin(t * 2 + i) * 0.5
      })

      // RIGHT OF GLASS: 小克 gently steps closer, fingertips kiss the frosted glass, then hesitantly withdraws
      const stepIn = smooth(u, 3.5, 5.2)
      const withdraw = smooth(u, 8.8, 10.6)
      const claudeX = mix(210, 122, stepIn * (1 - withdraw * 0.75))
      const touching = u >= 4.4 && u < 9.3
      const touchGlowAmt = smooth(u, 4.4, 5.2) * (1 - smooth(u, 8.6, 9.4))
      ;(world.glassTouchGlow.material as T.SpriteMaterial).opacity =
        touchGlowAmt * (0.65 + 0.18 * sin(t * 4.2))
      world.glassTouchGlow.scale.setScalar(120 + touchGlowAmt * 42 + sin(t * 4.2) * 10)

      claude.root.visible = true
      claude.root.position.set(claudeX, -218 + 325 * 0.75, 22)
      claude.root.rotation.set(0, rad(mix(-36, -54, touching ? 1 : 0) + withdraw * 26), 0)
      claude.root.scale.setScalar(0.75)
      claude.pose({
        time: t,
        beat,
        pose: touching ? 'touchGlass' : 'rest',
        eyes: 'wistful',
        mouth: 'tiny',
        gazeX: -0.65,
        gazeY: withdraw * -0.35,
        headTilt: touching ? 6 : -4,
        headPitch: withdraw * 8,
      })
      world.placeShadow(1, true, claudeX, -217, 22, 1.02)

      // Poetic slow crane-orbit revealing both sides of the frosted glass wall
      const orbitAng = mix(-0.24, 0.26, easeInOutSine(p))
      const dist = mix(1060, 920, sin(p * PI))
      camera.position.set(sin(orbitAng) * dist, mix(55, 22, p), cos(orbitAng) * dist)
      camTarget.set(0, -18, 20)
      bokehStrength = 1.05
      ginkgoVisible = true
      vignetteWarmth = 0.42
    }
    // =========================================================================
    // SCENE 9 (77.8s – 90.0s): 雨灯转身与治愈尾声 — Bittersweet Glance → Streetlamp Healing!
    // =========================================================================
    else {
      const u = t - 77.8
      const healProg = smooth(u, 4.35, 6.4) // 82.15s "一盏一盏街灯烘焙了夜" -> Golden healing turn!
      const smileBloom = smooth(u, 6.4, 7.6)

      world.streetSet.visible = true
      world.benchGroup.visible = true
      world.cafeAwning.visible = true
      world.healingLantern.visible = healProg > 0.05
      world.origamiWhale.visible = u > 4.2 && u < 8.5

      // Lamps blossom warmly brighter on the healing streetlamp reprise!
      world.lamps.forEach((l, i) => {
        const wave = smooth(u, 4.1 + i * 0.28, 5.2 + i * 0.28)
        l.setLit(mix(0.68, 1.0, wave))
      })

      // Lighting shifts gently from bittersweet twilight indigo -> honey-baked healing gold!
      setSceneLighting({
        keyDir: [0.35, 0.78, 0.52],
        keyColor: healProg > 0.5 ? '#ffe1ab' : '#dce6ff',
        fillColor: healProg > 0.5 ? '#615d96' : '#404c87',
        rimColor: '#ffc86e',
        rimStrength: mix(0.46, 0.68, healProg),
        exposure: mix(1.02, 1.1, healProg),
      })
      world.updateSky(
        {
          top: '#0d132e',
          mid: healProg > 0.5 ? '#2f2957' : '#1d244e',
          horizon: healProg > 0.5 ? '#a3646c' : '#57466b',
          glow: mix(0.45, 0.95, healProg),
        },
        t
      )

      // RIGHT SIDE UNDER CAFÉ AWNING: 龙娘 (GPT) calmly holds cream parasol over 小克!
      dragon.root.visible = true
      dragon.root.position.set(365, -215 + 325 * 0.74, -22)
      dragon.root.rotation.set(0, rad(-20), 0)
      dragon.root.scale.setScalar(0.74)
      dragon.pose({
        time: t,
        beat,
        pose: 'holdParasol',
        parasol: true,
        eyes: 'soft',
        mouth: 'smile',
        gazeX: -0.35,
        headTilt: 4,
      })
      world.placeShadow(2, true, 365, -214, -22, 1.02)

      // 小克: smiling calmly beside 龙娘 -> at 82.8s notices drifting blue star-whale & waves warmly to 本鲸!
      const claudeWaves = u >= 5.2
      claude.root.visible = true
      claude.root.position.set(222, -215 + 325 * 0.73, 4)
      claude.root.rotation.set(0, rad(mix(12, -32, smooth(u, 4.8, 5.8))), 0)
      claude.root.scale.setScalar(0.73)
      claude.pose({
        time: t,
        beat,
        pose: claudeWaves ? 'wave' : 'holdCup',
        eyes: 'smile',
        mouth: 'smile',
        gazeX: claudeWaves ? -0.55 : 0.25,
        headTilt: claudeWaves ? -6 : 5,
      })
      world.placeShadow(1, true, 222, -214, 4, 0.98)

      // Tiny blue origami star-whale drifting gently across the lane at 82.0s -> 86.2s
      if (world.origamiWhale.visible) {
        const ow = clamp((u - 4.2) / 3.8)
        world.origamiWhale.position.set(
          mix(-220, 150, ow),
          -20 + sin(ow * PI) * 140,
          48
        )
        world.origamiWhale.rotation.y = t * 2.2
        world.origamiWhale.scale.setScalar(smooth(ow, 0, 0.15) * (1 - smooth(ow, 0.85, 1)))
      }

      // Warm amber paper lantern glowing softly between them on the rail!
      world.healingLantern.scale.setScalar(Math.max(0.01, easeOutCubic(healProg)))
      world.healingLantern.position.set(52, -124 + sin(t * 2.2) * 5, 22)

      // LEFT SIDE UNDER GINKGO TREE: 本鲸 — teary bittersweet pause -> warm healing smile hugging 笨鱼!
      whale.root.visible = true
      whale.root.position.set(-258, -215 + 325 * 0.75, 26)
      whale.root.rotation.set(0, rad(26), 0)
      whale.root.scale.setScalar(0.75)
      whale.pose({
        time: t,
        beat,
        pose: smileBloom > 0.35 ? 'hugBenyu' : 'rest',
        eyes: smileBloom > 0.5 ? 'smile' : healProg > 0.35 ? 'soft' : 'teary',
        mouth: smileBloom > 0.45 ? 'smile' : 'tiny',
        gazeX: 0.72,
        blush: smileBloom * 0.42,
        headTilt: mix(8, -5, smileBloom),
        headPitch: mix(7, -2, smileBloom),
        tailWag: mix(0.22, 1.35, smileBloom),
      })
      world.placeShadow(0, true, -258, -214, 26, 1.05)

      // 笨鱼 hops up beside 本鲸 holding its warm glowing golden rice-bowl lantern!
      const benyuHop = easeOutCubic(clamp((u - 4.4) / 1.8))
      benyu.root.visible = true
      benyu.root.position.set(
        mix(-420, -182, benyuHop),
        mix(-155, -82, benyuHop) + sin(t * 3.4) * 8,
        mix(16, 76, benyuHop)
      )
      benyu.root.scale.setScalar(0.56)
      benyu.pose({
        time: t,
        beat,
        mood: healProg > 0.35 ? 'happy' : 'soft',
        bowl: true,
        bowlGlow: healProg > 0.25,
        yaw: mix(36, 18, benyuHop),
        tilt: -6,
        tailSpeed: mix(0.6, 2.0, healProg),
      })
      world.placeShadow(3, true, mix(-420, -182, benyuHop), -214, 48, 0.65)

      // Camera: bittersweet focus on 本鲸 & distant awning -> warm sweeping healing pull-back!
      const pullBack = easeInOutSine(clamp((u - 4.2) / 6.8))
      camera.position.set(
        mix(-115, 28, pullBack),
        mix(24, 68, pullBack),
        mix(1040, 1290, pullBack)
      )
      camTarget.set(mix(-30, 18, pullBack), mix(-32, -16, pullBack), 0)
      bokehStrength = mix(0.8, 1.4, healProg)
      ginkgoVisible = true
      vignetteWarmth = mix(0.38, 0.96, healProg)
    }

    // Apply subtle organic cinema camera breath
    camera.position.x += sin(t * 0.7) * 5
    camera.position.y += cos(t * 0.55) * 3.5
    camera.lookAt(camTarget)

    world.updateAtmosphere(t, {
      bokehStrength,
      ginkgoVisible,
      steamOrigin,
      audioPulse: pulse,
    })

    renderer.render(scene, camera)

    // Opening title appears gracefully during the streetlamp overture (2.4s -> 10.4s)
    const titleOpacity = smooth(t, 2.4, 3.8) * (1 - smooth(t, 9.2, 10.6))
    // Healing closing card blooms softly at the end (85.2s -> 90.0s)
    const endCardOpacity = smooth(t, 85.2, 87.2)

    return {
      curtainAlpha: computeCurtain(t),
      titleOpacity,
      endCardOpacity,
      vignetteWarmth,
    }
  }

  function dispose() {
    scene.traverse((obj) => {
      if (obj instanceof T.Mesh) {
        obj.geometry.dispose()
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach((m) => m.dispose())
      }
    })
    renderer.dispose()
  }

  return { resize, evaluate, dispose }
}

export type Director = ReturnType<typeof createDirector>
