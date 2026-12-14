import * as THREE from 'three'
import frames from '../frames.json'
import whaleImage from '../media/cast/whale.png'
import claudeImage from '../media/cast/claude.png'
import motionSheet from '../media/cast/motion.png'
import { clamp, ease, mix, part, pulse, TAU } from './math'
import { beat } from './score'
import type { Cast, Stage } from './stage'

type Lead = 'whale' | 'claude'
type Poses<T extends string> = T extends `${string}_${infer Pose}` ? Pose : never
type Pose = Poses<keyof typeof frames>
const poses: Record<string, number[][]> = frames

export async function loadCast(): Promise<Cast> {
  const loader = new THREE.TextureLoader()
  const [whale, claude, motion] = await Promise.all(
    [whaleImage, claudeImage, motionSheet].map(async (url, i) => {
      const tex = await loader.loadAsync(url)
      tex.flipY = false
      tex.generateMipmaps = false
      tex.magFilter = i === 2 ? THREE.NearestFilter : THREE.LinearFilter
      tex.minFilter = THREE.LinearFilter
      tex.needsUpdate = true
      return tex
    })
  )
  return { whale, claude, motion }
}

export function shadow(s: Stage, x: number, y: number, z: number, width: number, darkness = 0.44) {
  const obj = s.put(
    'shadow',
    () =>
      new THREE.Mesh(
        new THREE.PlaneGeometry(1, 0.64),
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: { darkness: { value: 0 } },
          vertexShader:
            'varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader: `varying vec2 v; uniform float darkness;
      void main(){float f = 1.-smoothstep(.0,.5,length(v-.5));gl_FragColor=vec4(.058,.067,.282,darkness*f);}`,
        })
      ),
    x,
    y + 0.032,
    z,
    width,
    -Math.PI / 2
  )
  obj.material.uniforms.darkness.value = darkness
}

function figure(map: THREE.Texture) {
  return new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0),
    new THREE.ShaderMaterial({
      uniforms: {
        map: { value: map },
        rect: { value: new THREE.Vector4() },
        alpha: { value: 1 },
        glow: { value: 0 },
        tone: { value: new THREE.Vector3() },
        pale: { value: 0 },
      },
      side: THREE.DoubleSide,
      transparent: true,
      vertexShader: `
      varying vec2 st;
      uniform vec4 rect;
      void main(){
        st = rect.xy + vec2(uv.x,1.-uv.y)*rect.zw;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
      fragmentShader: `
      varying vec2 st;
      uniform sampler2D map;
      uniform float alpha, glow, pale;
      uniform vec3 tone;
      void main(){
        vec4 c=texture2D(map,st);
        if(c.a<.12) discard;
        vec3 rgb=mix(c.rgb* tone, vec3(.58,.82,.994),pale);
        gl_FragColor=vec4(rgb+vec3(1.,.88,.52)*glow,c.a*alpha);
      }`,
    })
  )
}

type Action = {
  h?: number
  lean?: number
  flip?: boolean
  phase?: number
  opacity?: number
  turn?: number
  glow?: number
  echo?: number
  stretch?: number
  shade?: boolean
  quiet?: boolean
  blush?: number
  still?: boolean
  bounce?: number
}

export function actor(s: Stage, id: Lead, pose: Pose, x: number, y: number, z = 0, o: Action = {}) {
  const whale = id === 'whale'
  const age = o.quiet ? Infinity : s.age(id)
  const response = o.quiet ? Infinity : s.age(whale ? 'claude' : 'whale') - 0.62
  const cheer = Math.min(age, response >= 0 ? response : Infinity)
  const hop = pulse(cheer, 0.295, 0.295)
  const phase = s.t / (beat * 2) + (whale ? 0 : 0.35)
  const beatPhase = s.t / beat + (whale ? 0 : 0.5)
  const size = o.h ?? 1.9
  const h = size / (whale ? 90 : 92)
  const motion = cheer < 1.1 ? (whale ? 'wave' : 'tilt') : pose
  const sheet = poses[id + '_' + motion] ?? poses[id + '_idle']
  const cycle = o.phase ?? (pose === 'walk' ? s.t / (beat * 1.12) : pose === 'hop' ? s.t / (beat * 1.35) : phase)
  const [l, t, w, b] = sheet[Math.floor(part(cheer < 1.1 ? cheer * 1.4 : cycle) * sheet.length)]
  const sad = motion === 'sad' || motion === 'shiver' || motion === 'bow'
  const lively = o.still ? 0 : (o.bounce ?? 1)
  const walkBob = motion === 'walk' ? Math.abs(Math.sin(cycle * Math.PI * 2)) * size * 0.068 * lively : 0
  const hopBob = motion === 'hop' ? Math.abs(Math.sin(cycle * Math.PI)) * size * 0.095 * lively : 0
  const groove =
    !sad && motion !== 'walk' && motion !== 'hop'
      ? Math.abs(Math.sin(beatPhase * Math.PI * 0.5)) * size * (0.026 + 0.02 * s.kick) * lively
      : 0
  const shiver = motion === 'shiver' ? Math.sin(s.t * 36) * 0.028 * lively : 0
  const sway = (sad ? 0.022 : motion === 'walk' ? 0.068 : motion === 'sway' ? 0.09 : 0.048) * lively
  const lean = (o.lean ?? 0) + Math.sin(phase * TAU) * sway + shiver + hop * (whale ? -0.18 : 0.14)
  const lift = hop * size * 0.19 + walkBob + hopBob + groove
  const squash =
    (o.stretch ?? 1) +
    (sad ? -0.015 : 0.042 * s.kick * lively) +
    0.028 * Math.cos(beatPhase * Math.PI) * lively -
    (motion === 'walk' ? 0.03 * Math.cos(cycle * TAU * 2) * lively : 0)
  const stretch = clamp(squash, 0.72, 1.3)
  if (o.shade !== false) {
    const air = clamp(lift / (size * 0.45), 0, 0.6)
    shadow(s, x, y, z, size * (0.92 - 0.25 * air), 0.53 * (1 - 0.35 * air) * (o.opacity ?? 1))
  }
  const obj = s.put('actor', () => figure(s.cast.motion), x, y + lift, z)
  obj.quaternion.copy(s.cam.quaternion)
  obj.rotateZ(lean)
  obj.rotateY(o.turn ?? 0)
  obj.scale.set((w * h * (o.flip ? -1 : 1)) / Math.sqrt(stretch), b * h * stretch, 1)
  const u = obj.material.uniforms
  const image = s.cast.motion.image as HTMLImageElement
  u.rect.value.set(l / image.width, t / image.height, w / image.width, b / image.height)
  u.alpha.value = o.opacity ?? 1
  u.glow.value = (o.glow ?? 0) + 0.16 * hop
  u.pale.value = o.echo ?? 0
  const dusk = s.sky.twilight,
    dark = s.sky.darkness
  u.tone.value.set(1 - 0.11 * dark, 1 - 0.069 * dusk - 0.05 * dark, 1 - 0.11 * dusk + 0.14 * dark)
  obj.material.depthWrite = u.alpha.value > 0.95
  obj.renderOrder = 1
  obj.visible = u.alpha.value > 0.01 && size > 0.001
  if ((o.blush ?? 0) > 0.01 && obj.visible) {
    const cheekY = y + size * 0.56 + lift
    const spread = size * 0.13
    const alpha = (o.blush ?? 0) * (o.opacity ?? 1) * 0.55
    s.fx.halo(s.pin(x - spread, cheekY, z + 0.08), (size * 0.11) / s.span, '#ff6f9c', alpha)
    s.fx.halo(s.pin(x + spread, cheekY, z + 0.08), (size * 0.11) / s.span, '#ff6f9c', alpha)
  }
  if (!o.quiet && obj.visible) {
    s.target(id, s.pin(x - 0.44 * size * Math.sin(lean), y + 0.51 * size + lift, z), (0.5 * size) / s.span)
  }
  return obj
}

// Pixel-space control points on the original single-layer portrait. The
// head, ears, tips of the hair, tail and bowl each have a different falloff.
const portraitVertex = `
uniform vec2 dim;
uniform float whale, clock, bend, lift, wave;
varying vec2 coord;
mat2 rotate2(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
  coord = vec2(uv.x,1.-uv.y)*dim;
  vec2 p = coord;
  vec2 center = mix(vec2(337.,216.),vec2(293.,263.),whale);
  float head = 1.-smoothstep(center.y-48.,center.y+42.,p.y);
  float side = abs(p.x-center.x);
  float outer = smoothstep(105.,255.,side);
  float t = clock;
  float hair = smoothstep(166.,471.,p.y)*outer;
  float tail = smoothstep(475.,560.,p.x)*smoothstep(290.,397.,p.y)*whale;
  float bob = sin(t*2.13);
  p = mix(p,rotate2(bend)*(p-center)+center,head);
  p.x += hair*(12.*sin(p.y*.012-2.14*t)+7.*wave+9.);
  p.y += 5.*cos(p.x*.022-t*2.)*hair;
  p.y += tail*(22.*sin(t*2.36+1.)-wave*29.);
  p.x += tail*8.*sin(t*1.96-.3);
  float fin = (1.-smoothstep(28.,46.,abs(p.y-196.))) * smoothstep(84.,154.,side)*whale;
  p.y += fin*(sin(t*3.12)*4.2-4.*lift);
  float hands = 1.-smoothstep(64.,175.,distance(p,vec2(center.x,452.)));
  p.y -= hands*(5.*bob+12.*lift);
  p.y -= (1.-smoothstep(236.,824.,p.y))*(3.7*bob+2.25*cos(t*1.4));
  p.x += (1.-smoothstep(118.,804.,p.y))*(4.*sin(t*1.21)-6.*lift);
  vec3 pos = position + vec3((p-coord)*vec2(1.,-1.)/dim.y,0.);
  gl_Position = projectionMatrix*modelViewMatrix*vec4(pos,1.);
}`

const portraitFragment = `
uniform sampler2D map;
uniform vec2 dim, blink, look;
uniform float whale, lightness, warmth, fade, lip;
varying vec2 coord;

vec3 eyelid(vec3 rgb, vec2 d, float closed){
  d.y += d.x*.16;
  float side=abs(d.x);
  float mask=1.-smoothstep(.89,1.08,length(d/vec2(21.,15.7)));
  float crease=3.2-.011*d.x*d.x;
  float line=crease-16.*(1.-closed);
  float fold=smoothstep(.25,.84,closed);
  float cover=max(fold, (1.-smoothstep(line,line+2.,d.y))*smoothstep(.0,.45,closed));
  vec3 skin=mix(vec3(1.,.93,.88),vec3(1.,.824,.764),smoothstep(-7.,14.,d.y));
  skin-=vec3(.04,.105,.112)*exp(-abs(d.y-line+3.)*.34);
  vec3 color=mix(rgb,skin,mask*cover);
  float width=1.54-.98*smoothstep(11.,20.,side);
  float lash=1.-smoothstep(width-.43,width+.47,abs(d.y-line));
  vec3 ink=mix(vec3(.256,.103,.09),vec3(.11,.082,.171),whale);
  return mix(color,ink,mask*lash*smoothstep(.05,.42,closed));
}
void main(){
  vec2 p = coord;
  vec2 a = mix(vec2(286.,136.),vec2(255.,178.5),whale);
  vec2 b = mix(vec2(355.,122.),vec2(326.,170.),whale);
  p -= look*(1.-smoothstep(5.,16.,min(length(p-a),length(p-b))));
  float smile = (1.-smoothstep(9.,19.,distance(p,vec2(295.,216.))))*whale;
  p.y += smile*(p.y-216.)*lip;
  vec2 st = p/dim;
  vec4 c = texture2D(map,st);
  if(c.a < .04) discard;
  if(blink.x>.005 && length(coord-a)<24.) c.rgb=eyelid(c.rgb,coord-a,blink.x);
  if(blink.y>.005 && length(coord-b)<24.) c.rgb=eyelid(c.rgb,coord-b,blink.y);
  float edge = 1. - texture2D(map,st+vec2(.003,-.0017)).a;
  float rim = pow(smoothstep(.454,1.,st.x),2.)*(1.-smoothstep(.26,.71,st.y));
  float light = smoothstep(.185,.55,st.y)*.08+.13*rim + .29*edge;
  vec3 glow = mix(vec3(.65,.91,1.),vec3(1.,.68,.394),warmth);
  vec3 lit = c.rgb * (vec3(1.032,1.,1.) + vec3(.126,-.028,-.081)*warmth);
  lit = mix(lit,glow+.116,light);
  lit += vec3(.027,.039,.075) + glow * lightness;
  gl_FragColor = vec4(lit,c.a*fade);
}`

function portraitMesh(texture: THREE.Texture, whale: boolean) {
  const width = whale ? 721 : 657
  const ratio = width / 1280
  const offset = (width * 0.5 - (whale ? 293 : 332)) / 1280
  const geo = new THREE.PlaneGeometry(ratio, 1, 48, 86).translate(offset, -0.5, 0)
  const material = new THREE.ShaderMaterial({
    uniforms: {
      dim: { value: new THREE.Vector2(width, 1280) },
      map: { value: texture },
      clock: { value: 0 },
      whale: { value: whale ? 1 : 0 },
      blink: { value: new THREE.Vector2() },
      look: { value: new THREE.Vector2() },
      lightness: { value: 0 },
      warmth: { value: 0 },
      bend: { value: 0 },
      lift: { value: 0 },
      wave: { value: 0 },
      fade: { value: 1 },
      lip: { value: 0 },
    },
    vertexShader: portraitVertex,
    fragmentShader: portraitFragment,
    transparent: true,
    side: THREE.DoubleSide,
  })
  return new THREE.Mesh(geo, material)
}

type Portrait = {
  lean?: number
  lift?: number
  tilt?: number
  close?: number
  light?: number
  opacity?: number
  flip?: boolean
  look?: [number, number]
}

export function portrait(s: Stage, id: Lead, x: number, y: number, z: number, h: number, o: Portrait = {}) {
  const whale = id === 'whale'
  const t = s.t + (whale ? 0 : 1.38)
  const recent = s.age(id)
  const p = pulse(recent, 0.4, 0.4)
  // Blinking is only allowed in the film between 2.00s and 2:30 (150s):
  // no closed eyes in the opening 0–2s and none after 2:30. Poster keeps its idle blink.
  const canBlink = s.poster || (s.t >= 2 && s.t < 150)
  const wink = canBlink ? ease(0.05, 0.21, recent) * ease(0.68, 0.47, recent) : 0
  const close = canBlink ? (o.close ?? 0) : 0
  const blink = canBlink ? Math.max(pulse(part((t + 1.9) / 4.81), 0.03, 0.027), close) : 0
  const breathe = s.poster ? 0 : Math.sin(t * 2.4) * h * 0.008 + s.kick * h * 0.004
  const obj = s.put(id, () => portraitMesh(s.cast[id], whale), x, y + h * p * 0.014 + breathe, z, h)
  obj.quaternion.copy(s.cam.quaternion)
  obj.rotateZ((o.lean ?? 0) + (s.poster ? 0 : Math.sin(t * 1.35) * 0.018))
  if (o.flip) obj.scale.x *= -1
  const u = obj.material.uniforms
  u.clock.value = t
  u.blink.value.set(blink, Math.max(blink, wink))
  u.look.value.set(s.pointer.x * 1.92 + (o.look?.[0] ?? 0), s.pointer.y * 1.05 + (o.look?.[1] ?? 0))
  u.bend.value = Math.sin(t * 1.75 + 0.87) * 0.034 + (o.tilt ?? 0) + p * 0.121 + s.pointer.x * 0.03
  u.lift.value = p + (o.lift ?? 0)
  u.wave.value = Math.sin(t * 1.23) + p
  u.lightness.value = (o.light ?? 0) + p * 0.05
  u.warmth.value = s.sky.twilight
  u.fade.value = o.opacity ?? 1
  // 关闭对口型：正片里本鲸的嘴型固定为立绘自带的微笑，不再随人声包络开合。
  // 封面待机保留一点轻微微笑呼吸（点击反应 p），那不属于对口型。
  u.lip.value = !whale ? 0 : s.poster ? mix(0.14, 0, p) + 0.039 * Math.sin(t * 2.7) : 0
  obj.material.depthWrite = u.fade.value > 0.96
  obj.renderOrder = 1
  if (u.fade.value > 0.2) {
    s.target(id, s.pin(x, y - 0.18 * h, z), (0.123 * h) / s.span)
    s.target(id, s.pin(x, y - 0.36 * h, z), (0.115 * h) / s.span)
  }
  return obj
}
