import * as THREE from 'three'
import { curve } from './math'

/**
 * Backgrounds are built per shot instead of one repeating backdrop:
 *  - the baked texture holds only sky, sun/moon and haze
 *  - the ground below the horizon is drawn live, so each scene can own it
 *  - clouds are drawn live too, so they drift, part and react to the lyrics
 */
export type World = 'sea' | 'meadow' | 'stone' | 'room' | 'city'

function billows() {
  const canvas = document.createElement('canvas')
  canvas.width = 2000
  canvas.height = 840
  const g = canvas.getContext('2d')!
  let seed = 621
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  const lobe = (x: number, y: number, r: number, light: number, stretch = 1.13) => {
    const color = (v: number) => `rgb(${v},${v},${v})`
    const grad = g.createRadialGradient(x + r * 0.32, y - r * 0.98, 0, x + r * 0.2, y - r * 0.73, 1.75 * r)
    grad.addColorStop(0, color(255))
    grad.addColorStop(0.31, color(218 + 25 * light))
    grad.addColorStop(0.57, color(123 + 50 * light))
    grad.addColorStop(1, color(39 + 48 * light))
    g.fillStyle = grad
    g.beginPath()
    g.ellipse(x, y, r * stretch, r, 0, 0, Math.PI * 2)
    g.fill()
  }
  const bank = (x: number, y: number, r: number, sx = 1) => {
    lobe(x, y, r, 0.75, sx * 1.2)
    for (let i = 0; i < 28; i++) {
      const a = rand() * Math.PI * 2
      const s = (0.18 + rand() * 0.43) * r
      const px = x + Math.cos(a) * r * sx * 0.92
      const py = y + Math.sin(a) * r * 0.68 + r * 0.06
      lobe(px, py, s, rand(), 1.14)
      for (let j = 0; j < 7; j++) {
        const b = rand() * Math.PI
        lobe(px + Math.cos(b) * s * 0.87, py - Math.sin(b) * s * 0.74, (0.14 + rand() * 0.23) * s, rand())
      }
    }
  }
  for (const [x, y, r, sx] of [
    [8, 620, 173, 1],
    [135, 703, 119, 1.07],
    [236, 765, 76, 1.45],
    [405, 819, 43, 2.4],
    [1010, 751, 82, 1.17],
    [1150, 674, 108, 0.92],
    [1250, 568, 120, 1.07],
    [1385, 685, 150, 1.23],
    [1725, 665, 211, 1.33],
    [1860, 478, 174, 0.9],
    [1980, 397, 138, 1],
    [2000, 705, 229, 1],
    [1525, 760, 126, 1.24],
    [1150, 810, 119, 1.06],
    [190, 808, 104, 1.44],
  ]) {
    bank(x, y, r, sx)
  }
  for (let i = 0; i < 60; i++) bank(rand() * 2100 - 50, 847 + 24 * rand(), 14 + rand() * 42, 2.1)
  const texture = new THREE.CanvasTexture(canvas)
  texture.flipY = false
  texture.wrapS = THREE.MirroredRepeatWrapping
  texture.wrapT = THREE.ClampToEdgeWrapping
  return texture
}

function grain() {
  const data = new Uint8Array(256 * 256 * 4)
  for (let i = 0; i < data.length; i++) data[i] = 256 * Math.random()
  const texture = new THREE.DataTexture(data, 256, 256)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.magFilter = texture.minFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return texture
}

// Baked pass: sky gradient, sun/moon and haze only. Ground and clouds are live.
const skyFragment = `
varying vec2 v;
uniform sampler2D noiseMap;
uniform float t, aspect, pitch, sunX, sunY;
uniform float sunset, night, overcast, stars;
uniform vec3 skyTop, skyMid, skyHaze;

vec3 noise3(vec2 q){return texture2D(noiseMap,(q+.5)/256.).rgb;}
float n(vec2 q){return noise3(q).r;}
float fbm(vec2 q){return .53*n(q)+.26*n(q*2.13+12.)+.135*n(q*4.17-71.)+.075*n(q*8.2+17.);}

void main(){
  vec2 p = vec2(v.x, 1.-v.y+(v.x-.5)*pitch);
  float h = 0.661;
  float t01 = clamp(p.y/max(h,0.001),0.,1.);

  vec3 col = mix(skyTop, skyMid, smoothstep(0.,0.6,t01));
  col = mix(col, skyHaze, smoothstep(0.56,1.,t01));

  float sx = (p.x-sunX)*aspect;
  float sy = (p.y-sunY)*1.3;
  float d = length(vec2(sx,sy));
  vec3 beam = mix(vec3(1.,.9,.66), vec3(.62,.74,1.), night);
  col += beam*exp(-d*3.2)*(.52-.18*night)*(1.-overcast*.65);
  col += beam*exp(-d*13.)*.8*(1.-overcast*.65);

  // Diagonal anime sunbeams & delicate high-altitude cirrus wisps
  float ray = sx / max(.2, (p.y-sunY)+.64);
  float rays = pow(fbm(vec2(ray*15., 1.2)), 3.)*.38 + pow(n(vec2(ray*36., .4)), 6.)*.1;
  vec2 thin = vec2(p.x*aspect, p.y+.1*(p.x-.5)*aspect);
  float cir = fbm(thin*vec2(4.2, 48.));
  float wisps = smoothstep(.56,.88,cir)*smoothstep(.45,.82,fbm(thin*vec2(3.,13.)+23.));
  col += (vec3(.24,.2,.15)*wisps + vec3(.15,.12,.08)*rays)*(1.-night*.88)*(1.-overcast*.85);

  if(stars>.01){
    vec2 sp = vec2(p.x*aspect,p.y)*140.;
    vec3 sn = noise3(floor(sp));
    float tw = smoothstep(.945,1.,sn.x)*(1.-smoothstep(0.,.17,length(fract(sp)-sn.yz)));
    col += vec3(.94,.97,1.)*tw*stars*(1.-overcast);
  }

  vec3 discCol = mix(vec3(1.,.97,.84), vec3(.9,.94,1.), night);
  float disc = 1.-smoothstep(.038,.042,d);
  col = mix(col, discCol, disc*(1.-overcast*.6));
  col += discCol*exp(-d*20.)*.55*(1.-overcast*.6);

  col = mix(col, skyHaze*.96, smoothstep(h-.04,h+.06,p.y)*(1.-night*.65));
  gl_FragColor = vec4(col,1.);
}`

// Live pass: baked sky + drifting clouds + per-shot ground + lyric effects.
const composite = `
varying vec2 v;
uniform sampler2D a, b, c, noiseMap, clouds;
uniform float t, blend, horizon, pan, pitch, glint, marine, part, split, dark, scroll, desat, bloomR, aspect;
uniform float mode, wave, sunset, night, overcast, storm, glowR, glowI, sunX;
uniform vec2 bloomPos, glowPos;
uniform vec3 tint, groundA, groundB, glowColor;

vec3 noise3(vec2 q){return texture2D(noiseMap,(q+.5)/256.).rgb;}
float n(vec2 q){return noise3(q).r;}
float fbm(vec2 q){return .53*n(q)+.26*n(q*2.13+12.)+.135*n(q*4.17-71.)+.075*n(q*8.2+17.);}
float hash11(float p){return fract(sin(p*127.1)*43758.5453);}

void main(){
  vec2 p = vec2(v.x, 1.-v.y+(v.x-.5)*pitch);
  float h = horizon;
  float t01 = clamp(p.y/max(h,0.001),0.,1.);
  float drift = scroll + t*.0045;

  float depth = clamp((p.y-h)/max(0.002,1.-h),0.,1.);
  float su = p.y < h ? 0.661 * t01 : 0.661 + 0.339 * depth;
  vec2 skyUv = vec2(p.x + pan*.55 + drift*.35, 1.-su);
  vec3 rgb = texture2D(a,skyUv).rgb;
  if(blend>.001){
    vec2 wide = vec2(.5+(skyUv.x-.5)*(1.+part*1.1), skyUv.y);
    rgb = mix(rgb,texture2D(b,wide).rgb,blend);
  }
  if(split>.001){
    float seam = .5 + sin(p.y*7.-t*1.6)*.012;
    float side = 1.-smoothstep(seam-.04,seam+.04,p.x);
    rgb = mix(rgb,texture2D(c,skyUv).rgb,split*side);
    rgb += vec3(1.,.93,.75)*split*(1.-smoothstep(0.,.012,abs(p.x-seam)))*.5;
  }

  // Live volumetric cumulus clouds shaded by cl.r (painted 3D lobe luminance),
  // mirrored seamlessly and parting cleanly for「拨开阴霾」.
  float sea = max(p.y - h, 0.);
  float side = p.x < .5 ? -1. : 1.;
  float cScale = max(.42, h);
  vec2 cp = vec2(p.x + pan*.45 + drift*.75, (h - abs(p.y - h)) / cScale);
  cp.x = (cp.x - .5) * clamp(aspect * .57, .58, 1.08) + .5;
  cp.x = .5 + (cp.x - .5) * (1. + part * 1.35) + side * part * .22;
  vec2 q = vec2(cp.x * 2.2, cp.y);
  vec2 fluff = (noise3(q * 9.5 + t * .025).xy * .6 + noise3(q * 22. - t * .02).xy * .4) - .5;
  cp += fluff * vec2(.032, .055);
  // Subtle wave ripple when sampling the reflected cloud bank in the sea
  float xAsp = (p.x - .5) * aspect;
  vec2 wCoord = vec2(xAsp / (sea + .068), 1. / (sea + .068));
  vec2 wobble = noise3(wCoord * vec2(3.1, 11.5) + vec2(-t * .38, t * .78)).xy - .5;
  cp += wobble * vec2(.09, .13) * smoothstep(0., .022, sea) * (1. - step(.5, mode));
  cp.y = clamp(cp.y, 0.002, 0.996);
  vec4 cl = texture2D(clouds, cp);
  float lum = smoothstep(.07, .98, cl.r * .94 + fluff.y * .22 + .06);
  float cover = cl.a * (1. - overcast * .18);
  // Softly pull clouds aside during「拨开阴霾」
  float opening = smoothstep(part * .26, part * .26 + .2, abs(p.x - .5));
  cover *= mix(1., opening, smoothstep(0., .06, part));
  // Keep cloud bank slightly lower/softer on night scenes so fireworks shine
  cover *= mix(1., .68, night * (1. - overcast));
  vec3 cShade = mix(mix(vec3(.45,.70,.95), vec3(.58,.30,.60), sunset), vec3(.10,.14,.36), night);
  cShade = mix(cShade, vec3(.18,.25,.36), overcast);
  vec3 cLit = mix(mix(vec3(1.,1.,1.), vec3(1.,.84,.72), sunset), vec3(.48,.48,.82), night);
  cLit = mix(cLit, vec3(.58,.66,.76), overcast);
  vec3 cloud = mix(cShade, cLit, lum);
  float rim = 1. - clamp(abs(p.y - h) * 6., 0., 1.);
  cloud = mix(cloud, rgb, .36 * rim * rim);
  cloud += max(0., lum - .82) * .28 * (1. - night * .65);
  cloud += vec3(1.,.94,.72) * exp(-abs(p.x - .5) * 5.5) * part * .45;
  rgb = mix(rgb, cloud, cover * .92);
  rgb += vec3(1.,.95,.72) * part * exp(-abs(p.x - .5) * 6.5) * (1. - p.y * .5) * .24;

  // Crisp luminous horizon glint line
  rgb += vec3(.85,.97,1.) * .2 * exp(-abs(p.y - h) * 320.) * (1. - night * .7) * (1. - step(.5, mode));

  vec3 ground;
  if(mode < .5){
    // Sparkling perspective-projected anime ocean with horizontal ripples & sky/cloud reflection
    vec2 ripple = wCoord * vec2(3.6, 18.5) + vec2(.45 * t + scroll * 6., .72 * t);
    vec3 w1 = noise3(ripple * .45 - vec2(.15 * t, .84 * t));
    vec3 w2 = noise3(ripple * 1.45 + wobble * .62);
    vec3 w3 = noise3(ripple * 3.5 + w1.gb * 1.9 - vec2(.14 * t, 1.05 * t));
    float waves = .48 * w1.r + .33 * w2.g + .19 * w3.b;
    vec3 water = mix(groundA, groundB, smoothstep(-.03, .42, sea + .085 * (waves - .5)));
    water = mix(water, water * vec3(.58, .66, .96), night * .55);
    float sx = (p.x - sunX) * aspect;
    float refl = exp(-pow(sx / (.075 + .34 * sea), 2.));
    float flicker = smoothstep(.65, .79, waves + .18 * refl) * wave;
    water += (.38 * w1.b + .38 * w2.r + .24 * w3.g - .5) * vec3(.16, .31, .36) * (1. - night * .45);
    water = mix(water, rgb, (.28 * (1. - smoothstep(0., .24, sea)) + .22 * flicker + .28 * exp(-sea * 80.)));
    water += (smoothstep(.59, .69, waves) * .11 + flicker * .58) * vec3(.88, 1., 1.) * (1. - night * .68);
    vec3 beam = mix(vec3(1., .91, .72), vec3(.52, .68, 1.), night);
    water += beam * (refl * (.24 + .82 * flicker) + .28 * pow(w3.r, 20.)) * (1. - overcast * .85);
    ground = water;
  } else if(mode < 1.5){
    // meadow: grass grain and scattered little flowers
    ground = mix(groundA, groundB, smoothstep(0.,.85,depth));
    float grain = noise3(vec2(p.x*90., p.y*90.)).r;
    ground *= .92 + .16*grain;
    float fx = floor(p.x*46.), fy = floor(p.y*46.);
    float fl = hash11(fx*1.7+fy*3.3);
    float fl2 = hash11(fx*7.1-fy*2.9);
    vec3 petal = fl2 < .34 ? vec3(1.,.78,.86) : (fl2 < .67 ? vec3(1.,.93,.6) : vec3(.93,.95,1.));
    ground = mix(ground, petal, step(.986, fl)*smoothstep(.25,.8,depth)*.85);
  } else if(mode < 2.5){
    // stone courtyard / station platform
    ground = mix(groundA, groundB, smoothstep(0.,.9,depth));
    float gx = fract(p.x*13.), gy = fract(p.y*9.);
    float line = smoothstep(.93,1.,max(abs(gx-.5),abs(gy-.5)));
    ground = mix(ground, ground*.86, line*.45);
    float pud = smoothstep(.72,.95,noise3(vec2(p.x*5.+t*.02,p.y*7.)).r);
    ground = mix(ground, vec3(.62,.78,.92), pud*.4*overcast);
  } else {
    // deep seabed
    ground = mix(groundA, groundB, smoothstep(0.,.7,depth));
    float caust = pow(fbm(vec2(p.x*9.+t*.16,p.y*13.-t*.1)),2.4);
    ground += vec3(.22,.6,.66)*caust*.7;
  }

  // haze band: non-sea grounds melt softly into the sky; sea keeps its crisp anime horizon
  float hazeBand = 1.-smoothstep(h,h+.14,p.y);
  float hazeAmt = mix(.58, .06, smoothstep(0., .55, night)) * step(.5, mode);
  ground = mix(ground, rgb, hazeBand*hazeAmt);
  float groundMask = smoothstep(h-.004,h+.006,p.y);
  if(mode > 2.5 && mode < 3.5){
    // interior: warm wall, framed window with real sky, wooden floor
    vec3 wall = mix(vec3(.985,.945,.885), vec3(.9,.83,.75), p.y*.85);
    wall *= .96 + .08*noise3(vec2(p.x*40.,p.y*40.)).r;
    vec3 room = wall;
    float wx = smoothstep(.305,.322,p.x)*(1.-smoothstep(.695,.712,p.x));
    float wy = smoothstep(.055,.075,p.y)*(1.-smoothstep(.505,.525,p.y));
    float win = wx*wy;
    room = mix(room, rgb, win);
    room += vec3(1.,.96,.8)*win*.18;
    float shaft = exp(-abs(p.x-.5)*3.4)*smoothstep(.05,.45,p.y);
    room += vec3(1.,.95,.76)*shaft*.16;
    float floorM = smoothstep(.615,.645,p.y);
    vec3 fl = mix(vec3(.82,.63,.42), vec3(.63,.44,.29), (p.y-.63)/.37);
    fl *= .95 + .12*noise3(vec2(p.x*70.,p.y*24.)).r;
    room = mix(room, fl, floorM);
    float base = smoothstep(.585,.6,p.y)*(1.-smoothstep(.615,.63,p.y));
    room = mix(room, vec3(.68,.5,.36), base*.8);
    rgb = room;
  } else {
    rgb = mix(rgb, ground, groundMask);
    if(mode > 3.5){
      // city skyline behind a rooftop
      float colId = floor(p.x*7.);
      float hgt = .085 + .105*hash11(colId*2.7);
      float inside = smoothstep(h-hgt-.012, h-hgt+.012, p.y);
      vec3 wallc = mix(vec3(.11,.15,.27), vec3(.17,.21,.36), hash11(colId*5.1));
      float winx = fract(p.x*7.*3.);
      float winy = fract(p.y*26.);
      float lit = step(.62, hash11(colId*11.+floor(p.y*26.)*3.)) * step(.3,winx)*step(winx,.68)*step(.25,winy)*step(winy,.72);
      wallc += vec3(1.,.86,.52)*lit*.55;
      rgb = mix(rgb, wallc, inside*step(h-.02,p.y));
    }
  }

  if(marine > .001){
    float dep = clamp(p.y/max(h,.001),0.,1.);
    vec3 deep = mix(vec3(.03,.42,.63), vec3(.012,.05,.22), pow(dep,.6));
    deep += vec3(.2,.8,.9)*pow(fbm(vec2(p.x*8.+t*.18,p.y*11.-t*.09)),2.7)*.75;
    rgb = mix(rgb, deep, marine);
  }

  // atmosphere from lamps, beacons, ferris wheels and fireworks
  float gd = length((p-glowPos)*vec2(aspect,1.));
  float sky = 1.-smoothstep(h-.02,h+.06,p.y);
  rgb += glowColor*glowI*exp(-gd/max(glowR,.001))*sky;

  rgb = clamp(rgb*tint,0.,1.4);
  if(desat>.001){
    float lum = dot(rgb,vec3(.299,.587,.114));
    vec3 grey = mix(vec3(lum), vec3(lum*.92,lum*.95,lum*1.08),.6);
    float dist = length((vec2(p.x,p.y)-bloomPos)*vec2(aspect,1.));
    float keep = 1.-smoothstep(max(0.,bloomR-.22),bloomR+.02,dist);
    rgb = mix(rgb, grey, desat*(1.-keep));
    rgb += vec3(1.,.92,.72)*(1.-smoothstep(0.,.06,abs(dist-bloomR)))*desat*.38;
  }
  rgb += vec3(.95,.77,.53)*glint;
  gl_FragColor = vec4(rgb,1.);
}`

type Look = 'day' | 'dusk' | 'night' | 'storm' | 'deep'
const skies: Record<Look, number[]> = {
  day: [0, 0, 0, 0, 0.84, -0.09],
  dusk: [1, 0, 0, 0, 0.515, 0.465],
  night: [1, 1, 0, 0, 0.754, 0.181],
  storm: [0, 0, 1, 0, 0.93, 0.16],
  deep: [1, 1, 0, 1, 0.78, 0.18],
}

export class Sky {
  // lyric driven state
  part = 0
  split = 0
  scroll = 0
  desat = 0
  bloomR = 0
  bloomPos = new THREE.Vector2(0.5, 0.5)
  tint = new THREE.Vector3(1, 1, 1)
  sharp = false
  // per shot world
  world: World = 'sea'
  wave = 1
  groundA = new THREE.Color(0x7fd8f7)
  groundB = new THREE.Color(0x1c62b8)

  private readonly u = {
    clouds: { value: billows() },
    noiseMap: { value: grain() },
    t: { value: 0 },
    horizon: { value: 0.65 },
    aspect: { value: 1 },
    pan: { value: 0 },
    pitch: { value: 0 },
    sunX: { value: 0.81 },
    sunY: { value: -0.08 },
    sunset: { value: 0 },
    night: { value: 0 },
    overcast: { value: 0 },
    marine: { value: 0 },
    mist: { value: 0 },
    stars: { value: 0 },
    storm: { value: 0 },
    glint: { value: 0 },
    mode: { value: 0 },
    wave: { value: 1 },
    glowR: { value: 0.2 },
    glowI: { value: 0 },
    glowPos: { value: new THREE.Vector2(0.5, 0.5) },
    glowColor: { value: new THREE.Color(0xffe6a8) },
    tint: { value: new THREE.Vector3(1, 1, 1) },
    groundA: { value: new THREE.Color(0x7fd8f7) },
    groundB: { value: new THREE.Color(0x1c62b8) },
    skyTop: { value: new THREE.Color(0x185fd4) },
    skyMid: { value: new THREE.Color(0x3dade0) },
    skyHaze: { value: new THREE.Color(0xccefff) },
  }
  private readonly shader = new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 v; void main(){v = uv; gl_Position = vec4(position.xy, 1.0, 1.0);}',
    fragmentShader: skyFragment,
    uniforms: this.u,
    depthTest: false,
    depthWrite: false,
  })
  readonly mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.shader)
  private readonly backdrops = new Map<Look, THREE.WebGLRenderTarget>()
  private readonly composite = new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 v; void main(){v = uv; gl_Position = vec4(position.xy, 1.0, 1.0);}',
    fragmentShader: composite,
    uniforms: {
      ...this.u,
      a: { value: null },
      b: { value: null },
      c: { value: null },
      blend: { value: 0 },
      part: { value: 0 },
      split: { value: 0 },
      dark: { value: 0 },
      scroll: { value: 0 },
      desat: { value: 0 },
      bloomR: { value: 0 },
      bloomPos: { value: new THREE.Vector2(0.5, 0.5) },
    },
    depthTest: false,
    depthWrite: false,
  })
  constructor() {
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = -999
  }
  get darkness() {
    return this.u.night.value * 0.8 + this.u.overcast.value * 0.5 + this.u.marine.value * 0.8
  }
  get storm() {
    return this.u.overcast.value
  }
  get depth() {
    return this.u.marine.value
  }
  get twilight() {
    return this.u.sunset.value
  }
  get horizon() {
    return this.u.horizon.value
  }
  set horizon(y: number) {
    this.u.horizon.value = y
  }
  set flash(v: number) {
    this.u.glint.value = v
  }
  set shift(v: number) {
    this.u.pan.value = v
  }
  set roll(v: number) {
    this.u.pitch.value = v
  }
  set haze(v: number) {
    this.u.mist.value = v
  }
  sun(x: number, y: number) {
    this.u.sunX.value = x
    this.u.sunY.value = y
  }
  /** Choose the ground the shot stands on (sRGB hex colors, matching ShaderMaterial output). */
  setWorld(world: World, far = 0x3dd5fc, near = 0x0548b3) {
    this.world = world
    this.groundA.setHex(far).convertLinearToSRGB()
    this.groundB.setHex(near).convertLinearToSRGB()
    this.u.mode.value = world === 'sea' ? 0 : world === 'meadow' ? 1 : world === 'stone' ? 2 : world === 'room' ? 3 : 4
  }
  /** Override sky time-of-day for a specific shot (e.g. opening match-cuts). */
  mood(sunset: number, night: number, overcast = this.u.overcast.value) {
    this.u.sunset.value = sunset
    this.u.night.value = night
    this.u.overcast.value = overcast
  }
  /** A warm pool of light in the sky, used by lamps, beacons and fireworks. */
  glow(x: number, y: number, radius: number, intensity: number, color = 0xffe6a8) {
    this.u.glowPos.value.set(x, y)
    this.u.glowR.value = radius
    this.u.glowI.value = intensity
    this.u.glowColor.value.setHex(color)
  }

  private sample(renderer: THREE.WebGLRenderer, cam: THREE.Camera, look: Look) {
    const cached = this.backdrops.get(look)
    if (cached) return cached.texture
    const canvas = renderer.domElement
    const budget =
      (this.sharp ? (look === 'day' ? 1.9e6 : 1.2e6) : look === 'day' ? 6e5 : 4e5) /
      Math.max(1, canvas.width * canvas.height)
    const scale = Math.min(1, Math.sqrt(budget))
    const buffer = new THREE.WebGLRenderTarget(
      Math.max(64, Math.round(canvas.width * scale)),
      Math.max(64, Math.round(canvas.height * scale)),
      {
        depthBuffer: false,
        wrapS: THREE.MirroredRepeatWrapping,
        wrapT: THREE.MirroredRepeatWrapping,
      }
    )
    const values = Object.values(this.u)
    const saved = values.map(u => u.value)
    const [sunset, night, overcast, marine, x, y] = skies[look]
    this.sun(x, y)
    this.u.t.value = 0
    this.u.sunset.value = sunset
    this.u.night.value = night
    this.u.overcast.value = overcast
    this.u.marine.value = marine
    this.u.stars.value = night > 0.5 ? 1 : 0
    const top = new THREE.Color()
      .setHSL(0.6, 0.85, 0.42)
      .lerp(new THREE.Color(0x38346f), sunset)
      .lerp(new THREE.Color(0x071036), night)
      .lerp(new THREE.Color(0x1b2d5a), overcast)
    const mid = new THREE.Color()
      .setHSL(0.56, 0.82, 0.72)
      .lerp(new THREE.Color(0xdc6a9f), sunset)
      .lerp(new THREE.Color(0x1f3582), night)
      .lerp(new THREE.Color(0x405d85), overcast)
    const haze = new THREE.Color()
      .setHSL(0.55, 0.8, 0.93)
      .lerp(new THREE.Color(0xffe4a8), sunset)
      .lerp(new THREE.Color(0x7264b6), night)
      .lerp(new THREE.Color(0xbfd3ea), overcast)
    this.u.skyTop.value.copy(top).convertLinearToSRGB()
    this.u.skyMid.value.copy(mid).convertLinearToSRGB()
    this.u.skyHaze.value.copy(haze).convertLinearToSRGB()
    this.flash = this.haze = this.roll = this.shift = 0
    this.mesh.material = this.shader
    renderer.setRenderTarget(buffer)
    renderer.render(this.mesh, cam)
    renderer.setRenderTarget(null)
    values.forEach((u, i) => {
      u.value = saved[i]
    })
    this.backdrops.set(look, buffer)
    return buffer.texture
  }

  cached(renderer: THREE.WebGLRenderer, cam: THREE.Camera) {
    const night = this.u.night.value,
      u = this.composite.uniforms
    let a: Look = 'day',
      b: Look = 'dusk',
      f = this.twilight
    if (this.storm > 0.001) {
      a = night > 0.55 ? 'night' : 'day'
      b = 'storm'
      f = this.storm
    } else if (this.depth > 0.001) {
      a = 'night'
      b = 'deep'
      f = this.depth
    } else if (night > 0.001) {
      a = 'dusk'
      b = 'night'
      f = night
    }
    u.a.value = this.sample(renderer, cam, a)
    u.b.value = f < 0.001 ? u.a.value : this.sample(renderer, cam, b)
    u.c.value = this.split > 0.001 ? this.sample(renderer, cam, night > 0.5 ? 'day' : 'night') : u.a.value
    u.blend.value = f
    u.split.value = this.split
    u.part.value = this.part
    u.dark.value = night
    u.scroll.value = this.scroll
    u.desat.value = this.desat
    u.bloomR.value = this.bloomR
    u.bloomPos.value.copy(this.bloomPos)
    u.tint.value.copy(this.tint)
    u.mode.value = this.u.mode.value
    u.wave.value = this.wave
    u.night.value = night
    u.overcast.value = this.u.overcast.value
    u.storm.value = this.storm
    u.groundA.value.copy(this.groundA)
    u.groundB.value.copy(this.groundB)
    this.mesh.material = this.composite
  }

  clearCache() {
    this.backdrops.forEach(buffer => buffer.dispose())
    this.backdrops.clear()
  }

  update(time: number, aspect: number, poster: boolean) {
    const u = this.u
    u.t.value = time
    u.aspect.value = aspect
    this.horizon = poster ? 0.662 : 0.59
    this.shift = this.roll = this.flash = this.haze = 0
    this.part = this.split = this.scroll = this.desat = this.bloomR = 0
    this.bloomPos.set(0.5, 0.5)
    this.tint.set(1, 1, 1)
    this.u.glowI.value = 0
    this.wave = 1
    this.u.wave.value = 1
    if (poster) this.setWorld('sea', 0x3dd5fc, 0x0548b3)
    const t = poster ? -1 : time
    const sunset = curve(
      t,
      [
        -1, 0, 23, 0, 27, 0.85, 32, 1, 51, 1, 54, 0.37, 64, 0.16, 68, 0.36, 69, 0.9, 82, 1, 84, 0.7, 86, 0.37, 94, 0.45,
        97, 1, 136, 1, 141, 0.96, 144, 0.3, 148, 0.87, 152, 1, 166, 1, 172, 0.52, 178, 0,
      ]
    )
    const night = curve(
      t,
      [
        -1, 0, 26, 0, 29, 0.54, 31, 1, 51, 1, 54, 0, 82, 0, 84, 0.6, 88, 0.8, 95, 0.3, 98, 1, 138, 1, 142, 0, 152, 0,
        155, 0.8, 156, 1, 166, 1, 171, 0,
      ]
    )
    u.sunset.value = sunset
    u.night.value = night
    u.overcast.value = curve(t, [-1, 0, 16.2, 0, 17.7, 1, 21.9, 1, 22.9, 0, 85, 0, 87.84, 1, 93.12, 1, 93.62, 0])
    u.marine.value = curve(t, [-1, 0, 106.7, 0, 107.5, 1, 140.64, 1, 142.36, 0])
    this.sun(poster ? 0.84 : 0.78, -0.09 + sunset * 0.52 - night * 0.26)
  }

  dispose() {
    this.clearCache()
    this.shader.dispose()
    this.composite.dispose()
    this.u.clouds.value.dispose()
    this.u.noiseMap.value.dispose()
  }
}
