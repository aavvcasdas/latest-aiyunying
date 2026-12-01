import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { Billboard, animKey, loadAtlas } from "./atlas";
import { buildWorld, type World } from "./world";
import { DUR, beatPhase, clamp01, lerp, lyricAt, noise1, shotAt, type Lyric, type ShotMeta } from "./timeline";
import { type HudState, drawHud, freshHud, type Dialog } from "./hud";
import { SHOT_FX } from "./shots";

export type RGB = [number, number, number];

export interface Palette {
  top: number;
  bottom: number;
  fog: number;
  fogD: number;
  hemiSky: number;
  hemiGround: number;
  hemiI: number;
  sun: number;
  sunI: number;
  sunDir: [number, number, number];
  amb: number;
  spr: RGB;
}
const P = (
  top: number,
  bottom: number,
  fog: number,
  fogD: number,
  hemiSky: number,
  hemiGround: number,
  hemiI: number,
  sun: number,
  sunI: number,
  sunDir: [number, number, number],
  amb: number,
  spr: RGB,
): Palette => ({ top, bottom, fog, fogD, hemiSky, hemiGround, hemiI, sun, sunI, sunDir, amb, spr });

export const PALETTES: Record<string, Palette> = {
  lamp: P(0x2a1a10, 0x5a3a24, 0x3a2618, 0.004, 0xffd29d, 0x3a2416, 0.75, 0xffcc94, 1.7, [-10, 30, 20], 0.2, [1, 0.94, 0.86]),
  day: P(0x4a9df2, 0xc2e2ff, 0xc2dff8, 0.0045, 0xb5dcff, 0x729860, 0.8, 0xffefd2, 1.75, [-20, 32, 22], 0.18, [1, 1, 1]),
  dayWarm: P(0x5fa8f5, 0xf5dcb8, 0xe8d8be, 0.004, 0xf7dcb4, 0x869e62, 0.8, 0xffebc2, 1.85, [-20, 30, 24], 0.2, [1, 0.98, 0.95]),
  doom: P(0x180d30, 0x542673, 0x361e59, 0.011, 0x6a3cb0, 0x1a1024, 0.75, 0xc08bff, 1.2, [12, 26, 14], 0.15, [0.84, 0.76, 0.97]),
  ember: P(0x28121e, 0x733526, 0x452626, 0.012, 0xff9a66, 0x2a1414, 0.75, 0xff9a66, 1.5, [12, 22, 14], 0.15, [1, 0.86, 0.78]),
  dream: P(0x070a22, 0x1a2250, 0x0b1030, 0.016, 0x3450a8, 0x05070f, 0.55, 0x9fb4ff, 1.3, [-10, 28, 16], 0.14, [0.93, 0.95, 1]),
  forest: P(0x05120d, 0x0a2a1c, 0x08221a, 0.045, 0x1f5a48, 0x03110c, 0.6, 0x8fd1b0, 0.9, [8, 30, 10], 0.1, [0.86, 0.96, 0.9]),
  throne: P(0x281e3c, 0x463656, 0x362b46, 0.006, 0xf7d2ab, 0x664b4b, 0.82, 0xffeac8, 1.6, [10, 24, 14], 0.2, [1, 0.98, 0.95]),
  map: P(0xcbb380, 0xe3d3a6, 0xdccaa0, 0.0, 0xf8f0dc, 0xb59862, 0.85, 0xfff0d4, 1.65, [-6, 40, 12], 0.24, [1, 1, 1]),
  plains: P(0x4b9ef2, 0xc4e4ff, 0xc8e4d2, 0.005, 0xb5dcff, 0x749a60, 0.82, 0xffefd2, 1.75, [-20, 32, -18], 0.18, [1, 1, 1]),
  dusk: P(0x523480, 0xf2a45e, 0xdc8048, 0.009, 0xffc498, 0x564636, 0.75, 0xffa868, 1.75, [40, 9, -12], 0.15, [1, 0.88, 0.77]),
  village: P(0x74b5f5, 0xf5d6a8, 0xf2dbb8, 0.006, 0xf7dec0, 0x94a662, 0.82, 0xffdaa0, 1.75, [-24, 26, 18], 0.2, [1, 0.98, 0.94]),
  snow: P(0x7e96b5, 0xc2d0e3, 0xbac8dc, 0.02, 0xd4e2f7, 0x8a9cb5, 0.85, 0xdce8f8, 1.2, [20, 26, 10], 0.22, [0.95, 0.97, 1]),
  moon: P(0x05081a, 0x16204a, 0x0b1230, 0.013, 0x2a3a7a, 0x0b1020, 0.5, 0x8ea6ff, 0.55, [12, 30, -10], 0.08, [0.85, 0.88, 1]),
  cave: P(0x05030a, 0x120b1c, 0x0c0816, 0.028, 0x3a2a4a, 0x050308, 0.32, 0x6a5a8a, 0.18, [10, 30, 10], 0.06, [0.62, 0.58, 0.74]),
  caveBoss: P(0x0a0410, 0x2a0e1e, 0x1a0a16, 0.018, 0x6a2a3a, 0x120408, 0.55, 0xff9a5a, 0.5, [10, 30, 10], 0.08, [0.93, 0.86, 0.88]),
  rage: P(0x280408, 0x701810, 0x440c0a, 0.016, 0xff6a4a, 0x200404, 0.75, 0xff7a4a, 1.1, [10, 30, 10], 0.1, [1, 0.8, 0.74]),
  studio: P(0x1f4fc4, 0x9fd0ff, 0x9fd0ff, 0.0, 0xffffff, 0x8899bb, 0.95, 0xffffff, 1.5, [-8, 20, 18], 0.3, [1, 1, 1]),
};

const SET_DEFAULT_PAL: Record<string, string> = {
  toybox: "lamp",
  studio: "studio",
  castle: "day",
  throne: "throne",
  dream: "dream",
  map: "map",
  plains: "plains",
  village: "village",
  snow: "snow",
  moon: "moon",
  cave: "cave",
};

export const ACTORS = ["whale", "gpt", "doubao", "claude", "kimi", "gemini", "zai", "qwen"] as const;
/** 每个角色的微小深度差，杜绝同深度角色互相闪烁 */
const ACTOR_BIAS: Record<string, number> = { whale: 0.012, gpt: 0, doubao: 0.009, claude: 0.006, kimi: 0.004, gemini: 0.003, zai: 0.002, qwen: 0.001 };

export interface PutOpts {
  anim?: string;
  key?: string;
  flip?: boolean;
  h?: number;
  fps?: number;
  bob?: number;
  tint?: RGB;
  rot?: number;
  blob?: boolean;
  pull?: number;
  /** 世界坐标中的移动方向 [dx, dz]：引擎按屏幕方向自动翻转侧面行走图 */
  move?: [number, number];
}

export class Ctx {
  t = 0;
  world!: World;
  camera!: THREE.PerspectiveCamera;
  actors: Record<string, Billboard> = {};
  fx: Billboard[] = [];
  fxUsed = 0;
  lights: THREE.PointLight[] = [];
  lightsUsed = 0;
  hud: HudState = freshHud();
  camPos = new THREE.Vector3(0, 5, 20);
  camLook = new THREE.Vector3(0, 2, 0);
  fovV = 40;
  roll = 0;
  shakeAmt = 0;
  kickAmt = 0;
  palA: Palette = PALETTES.day;
  palB: Palette | null = null;
  palK = 0;
  skyTop: number | null = null;
  skyBottom: number | null = null;
  swordReq: { actor: string; side: number; angle: number; scale: number } | null = null;

  cam(px: number, py: number, pz: number, lx: number, ly: number, lz: number) {
    this.camPos.set(px, py, pz);
    this.camLook.set(lx, ly, lz);
  }
  camLerp(a: number[], b: number[], k: number) {
    this.camPos.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k));
    this.camLook.set(lerp(a[3], b[3], k), lerp(a[4], b[4], k), lerp(a[5], b[5], k));
  }
  fov(v: number) {
    this.fovV = v;
  }
  shake(a: number) {
    this.shakeAmt = Math.max(this.shakeAmt, a);
  }
  /** 节拍推镜（FOV 收缩量，单位度） */
  kick(a: number) {
    this.kickAmt = Math.max(this.kickAmt, a);
  }
  handheld(a = 0.08) {
    const n = noise1(this.t * 1.3) * a;
    const m = noise1(this.t * 1.7 + 9) * a;
    this.camPos.x += n;
    this.camPos.y += m;
    this.camLook.x += n * 0.5;
    this.camLook.y += m * 0.5;
  }
  pal(a: string, b?: string, k = 0) {
    this.palA = PALETTES[a] ?? PALETTES.day;
    this.palB = b ? (PALETTES[b] ?? null) : null;
    this.palK = clamp01(k);
  }
  sky(top: number, bottom: number) {
    this.skyTop = top;
    this.skyBottom = bottom;
  }
  put(name: string, x: number, y: number, z: number, o: PutOpts = {}) {
    const b = this.actors[name];
    if (!b) return null;
    const key = o.key ?? animKey(name, o.anim ?? "idle", this.t, o.fps ?? 8);
    b.flipBase = !!o.flip;
    b.move = o.move ?? null;
    b.setPull((o.pull ?? 0.35) + (ACTOR_BIAS[name] ?? 0));
    b.setFrame(key, o.h);
    const bob = o.bob ? o.bob * Math.abs(Math.sin(Math.PI * beatPhase(this.t))) : 0;
    b.group.position.set(x, y + bob, z);
    b.group.visible = true;
    b.blob.visible = o.blob !== false;
    b.mesh.rotation.z = o.rot ?? 0;
    b.tintOverride = o.tint ?? null;
    return b;
  }
  /** 让一把圣剑漂浮在角色身侧（side=1 屏幕右侧，-1 左侧；angle 为向外倾斜弧度） */
  sword(actor = "whale", side = 1, angle = 0.28, scale = 0.62) {
    this.swordReq = { actor, side, angle, scale };
  }
  fxAt(key: string, x: number, y: number, z: number, h = 0.6) {
    if (this.fxUsed >= this.fx.length || h <= 0.01) return;
    const b = this.fx[this.fxUsed++];
    b.setPull(0.6);
    b.setFrame(key, h);
    b.group.position.set(x, y - h / 2, z);
    b.group.visible = true;
    b.blob.visible = false;
  }
  point(x: number, y: number, z: number, color: number, intensity: number, dist = 30) {
    if (this.lightsUsed >= this.lights.length) return;
    const l = this.lights[this.lightsUsed++];
    l.position.set(x, y, z);
    l.color.setHex(color);
    l.intensity = intensity;
    l.distance = dist;
  }
  flash(v: number) {
    this.hud.flash = Math.max(this.hud.flash, clamp01(v));
  }
  fade(v: number) {
    this.hud.fade = Math.max(this.hud.fade, clamp01(v));
  }
  tint(color: string, a: number) {
    this.hud.tint = { color, a: clamp01(a) };
  }
  alarm(v: number) {
    this.hud.alarm = Math.max(this.hud.alarm, clamp01(v));
  }
  letterbox(v: number) {
    this.hud.letterbox = clamp01(v);
  }
  speed(v: number) {
    this.hud.speed = clamp01(v);
  }
  dialog(d: Dialog) {
    this.hud.dialog = d;
  }
  card(title: string, sub: string | undefined, a: number, style: "title" | "chapter" | "vs" | "end" = "chapter") {
    this.hud.card = { title, sub, a: clamp01(a), style };
  }
  chip(title: string, sub: string, color: string, a = 1) {
    this.hud.chip = { title, sub, color, a: clamp01(a) };
  }
  bubble(text: string, x: number, y: number, a: number) {
    this.hud.bubble = { text, x, y, a: clamp01(a) };
  }
  rpg(lv: number, hp: number, gold: number, exp: number) {
    this.hud.rpg = { lv, hp, gold, exp, name: "鲸鱼娘" };
  }
  items(labels: string[], shown: number, burnt: number) {
    this.hud.items = { labels, shown, burnt };
  }
  nameGrid(text: string, filled: number) {
    this.hud.nameGrid = { text, filled };
  }
  brainstorm(stage: number) {
    this.hud.brainstorm = stage;
  }
  banner(text: string, a: number, color?: string, y?: number, scale?: number) {
    if (a <= 0) return;
    this.hud.banner = { text, a: clamp01(a), color, y, scale };
  }
  counter(text: string, x: number, y: number, a: number, color?: string) {
    if (a <= 0) return;
    this.hud.counters.push({ text, x, y, a: clamp01(a), color });
  }
  vignette(v: number) {
    this.hud.vignette = Math.max(this.hud.vignette, v);
  }
  sepia(v: number) {
    this.hud.sepia = clamp01(v);
  }
}

export interface Engine {
  render(t: number): void;
  resize(w: number, h: number): void;
  renderToDataURL(t: number, w: number, h: number): string;
  shotAt(t: number): ShotMeta;
  lyricAt(t: number): Lyric | null;
  dispose(): void;
  readonly canvas: HTMLCanvasElement;
}

export async function createEngine(gl: HTMLCanvasElement, hud: HTMLCanvasElement, width: number, height: number): Promise<Engine> {
  try {
    const ff = new FontFace("ZCOOL KuaiLe", "url(/fonts/ZCOOLKuaiLe-Regular.ttf)");
    await ff.load();
    document.fonts.add(ff);
  } catch {
    /* 回退到系统字体 */
  }
  const { tex, img } = await loadAtlas("/mv/cast_atlas.png");

  const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xc2dff8, 0.005);
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 500);
  const world = buildWorld(img);
  scene.add(world.root);

  const hemi = new THREE.HemisphereLight(0xb5dcff, 0x729860, 0.8);
  const sun = new THREE.DirectionalLight(0xffefd2, 1.75);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 200;
  sun.shadow.camera.left = -36;
  sun.shadow.camera.right = 36;
  sun.shadow.camera.top = 36;
  sun.shadow.camera.bottom = -36;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  const amb = new THREE.AmbientLight(0xffffff, 0.2);
  scene.add(hemi, sun, sun.target, amb);

  const ctx = new Ctx();
  ctx.world = world;
  ctx.camera = camera;
  for (const name of ACTORS) {
    const b = new Billboard(tex, animKey(name, "idle", 0));
    b.group.visible = false;
    world.root.add(b.group);
    ctx.actors[name] = b;
  }
  for (let i = 0; i < 12; i++) {
    const b = new Billboard(tex, "fx_exclaim", 0.6);
    b.mesh.castShadow = false;
    b.group.visible = false;
    world.root.add(b.group);
    ctx.fx.push(b);
  }
  for (let i = 0; i < 5; i++) {
    const l = new THREE.PointLight(0xffffff, 0, 30, 1.8);
    scene.add(l);
    ctx.lights.push(l);
  }

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(width, height), 0.32, 0.42, 1.0));
  composer.addPass(new OutputPass());

  const hudCtx = hud.getContext("2d")!;
  let W = width;
  let H = height;
  const setSize = (w: number, h: number) => {
    W = w;
    H = h;
    renderer.setPixelRatio(1);
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    hud.width = w;
    hud.height = h;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  setSize(width, height);

  const tmpA = new THREE.Color();
  const tmpB = new THREE.Color();
  const mixHex = (a: number, b: number, k: number) => tmpA.setHex(a).lerp(tmpB.setHex(b), k);
  const sprTint: RGB = [1, 1, 1];
  const applyPalette = (a: Palette, b: Palette | null, k: number) => {
    const bb = b ?? a;
    const kk = b ? k : 0;
    const topU = world.sky.material.uniforms.top.value as THREE.Color;
    const botU = world.sky.material.uniforms.bottom.value as THREE.Color;
    if (ctx.skyTop !== null && ctx.skyBottom !== null) {
      topU.setHex(ctx.skyTop);
      botU.setHex(ctx.skyBottom);
    } else {
      topU.copy(mixHex(a.top, bb.top, kk));
      botU.copy(mixHex(a.bottom, bb.bottom, kk));
    }
    const fog = scene.fog as THREE.FogExp2;
    fog.color.copy(mixHex(a.fog, bb.fog, kk));
    fog.density = lerp(a.fogD, bb.fogD, kk);
    hemi.color.copy(mixHex(a.hemiSky, bb.hemiSky, kk));
    hemi.groundColor.copy(mixHex(a.hemiGround, bb.hemiGround, kk));
    hemi.intensity = lerp(a.hemiI, bb.hemiI, kk);
    sun.color.copy(mixHex(a.sun, bb.sun, kk));
    sun.intensity = lerp(a.sunI, bb.sunI, kk);
    amb.intensity = lerp(a.amb, bb.amb, kk);
    for (let i = 0; i < 3; i++) sprTint[i] = lerp(a.spr[i], bb.spr[i], kk);
    const d = new THREE.Vector3(lerp(a.sunDir[0], bb.sunDir[0], kk), lerp(a.sunDir[1], bb.sunDir[1], kk), lerp(a.sunDir[2], bb.sunDir[2], kk)).normalize();
    sun.target.position.copy(ctx.camLook);
    sun.position.copy(ctx.camLook).addScaledVector(d, 70);
  };

  const resetDynamic = () => {
    for (const k of Object.keys(world.sets)) world.sets[k].visible = false;
    for (const name of ACTORS) {
      const b = ctx.actors[name];
      b.group.visible = false;
      b.blob.visible = true;
      b.mesh.rotation.z = 0;
      b.flipBase = false;
      b.move = null;
      b.tintOverride = null;
    }
    for (const b of ctx.fx) b.group.visible = false;
    ctx.fxUsed = 0;
    for (const l of ctx.lights) l.intensity = 0;
    ctx.lightsUsed = 0;
    ctx.hud = freshHud();
    ctx.shakeAmt = 0;
    ctx.kickAmt = 0;
    ctx.roll = 0;
    ctx.fovV = 40;
    ctx.skyTop = null;
    ctx.skyBottom = null;
    ctx.swordReq = null;

    const w = world;
    const tb = w.toybox;
    tb.walls.visible = true;
    tb.lid.visible = true;
    tb.deskBook.visible = false;
    tb.deskProps.visible = false;
    tb.bookCoverPivot.rotation.z = 0;
    tb.bookPortal.scale.setScalar(0.001);
    tb.bookRings.forEach((r) => (r.visible = false));
    tb.coinsPile.position.y = 0;

    const cs = w.castle;
    cs.fires.forEach((f) => (f.visible = false));
    cs.impactFires.forEach((f) => (f.visible = false));
    cs.fireballs.forEach((f) => (f.visible = false));
    cs.beam.visible = false;
    cs.cage.visible = false;
    cs.poof.group.visible = false;
    cs.smoke.forEach((s) => (s.group.visible = false));
    cs.teaTable.visible = false;
    cs.rationTable.visible = false;
    cs.dummy.visible = false;
    cs.arenaSlimes.forEach((s) => {
      s.visible = false;
      s.scale.setScalar(1);
    });
    cs.stalls.forEach((s) => {
      s.visible = false;
      s.scale.setScalar(1);
    });
    cs.tarts.forEach((s) => (s.visible = false));
    cs.petals.points.visible = false;
    cs.sign.position.y = 0;
    cs.crown.visible = false;

    const th = w.throne;
    th.tiles.forEach((tl) => {
      tl.visible = false;
      tl.scale.setScalar(1);
      tl.rotation.set(0, 0, 0);
    });
    th.tileMats.forEach((m) => {
      m.emissive.setHex(0x000000);
      m.emissiveIntensity = 0;
    });
    th.balloons.forEach((bl) => (bl.visible = false));
    th.confetti.points.visible = false;
    th.quill.rotation.set(0, 0, -0.3);
    th.chandelier.visible = true;
    th.spot.visible = false;

    const dr = w.dream;
    dr.altar.visible = dr.mountain.visible = dr.forest.visible = dr.reunion.visible = false;
    dr.altarSword.visible = true;
    dr.tarotGroup.visible = false;
    dr.peakFlag.visible = false;
    dr.spot.visible = true;

    w.map.dots.forEach((d) => (d.visible = false));
    w.map.pins.forEach((p) => (p.visible = false));
    w.map.stamp.visible = false;

    w.plains.slimes.forEach((s) => (s.visible = false));
    w.plains.bats.forEach((b) => (b.group.visible = false));
    w.plains.beam.visible = false;
    w.plains.sparkles.points.visible = false;
    w.plains.dust.forEach((d) => (d.group.visible = false));

    w.village.chests.forEach((c) => {
      c.lid.rotation.x = 0;
      c.inner.visible = false;
    });
    w.village.loot.forEach((l) => (l.visible = false));
    w.village.flowers.scale.set(1, 1, 1);

    w.moon.beam.visible = false;
    (w.moon.path.material as THREE.MeshBasicMaterial).opacity = 0;
    w.moon.light.intensity = 0;
    w.moon.moon.scale.setScalar(0.001);
    w.moon.crescent.visible = true;

    const cv = w.cave;
    cv.eyes.forEach((e) => {
      e.visible = true;
      e.scale.set(1, 0.001, 1);
    });
    cv.scales.forEach((s) => {
      s.visible = false;
      s.scale.setScalar(1);
      s.rotation.set(0, 0, 0);
    });
    cv.scaleMats.forEach((m) => {
      m.emissive.setHex(0x000000);
      m.emissiveIntensity = 0;
    });
    cv.tablets.forEach((tbl) => (tbl.visible = false));
    cv.props.forEach((p) => {
      p.visible = false;
      p.scale.setScalar(1);
    });
    cv.flame.points.visible = false;
    cv.burn.forEach((b) => (b.group.visible = false));
    cv.goldLight.intensity = 0;
    cv.cageObj.visible = true;

    const pr = w.props;
    pr.horse.group.visible = false;
    pr.sword.visible = false;
    pr.slashes.forEach((s) => (s.visible = false));
    pr.coins.forEach((c) => {
      c.visible = false;
      c.scale.setScalar(1);
    });
    pr.hearts.forEach((h) => (h.visible = false));
    pr.puffs.forEach((p) => (p.group.visible = false));
    pr.rings.forEach((r) => (r.visible = false));
    pr.orbs.forEach((o) => {
      o.visible = false;
      o.scale.setScalar(1);
      (o.material as THREE.MeshStandardMaterial).opacity = 1;
    });
    pr.bats.forEach((b) => (b.group.visible = false));
  };

  const camQ = new THREE.Vector3();
  const fwd = new THREE.Vector3();
  const right = new THREE.Vector3();
  const tmpL = new THREE.Vector3();

  const orient = (b: Billboard, yaw: number) => {
    b.group.rotation.set(0, yaw, 0);
    let f = b.flipBase;
    if (b.move) {
      const d = b.move[0] * right.x + b.move[1] * right.z;
      if (Math.abs(d) > 1e-4) f = d < 0;
    }
    b.setFlip(f);
    const tt = b.tintOverride ?? sprTint;
    b.setTint(tt[0], tt[1], tt[2]);
  };

  const frame = (t: number) => {
    t = Math.max(0, Math.min(DUR, t));
    ctx.t = t;
    resetDynamic();
    const shot = shotAt(t);
    const u = clamp01((t - shot.t0) / Math.max(0.001, shot.t1 - shot.t0));
    const lt = t - shot.t0;
    const setNames = shot.set.split("+");
    for (const s of setNames) if (world.sets[s]) world.sets[s].visible = true;
    ctx.pal(SET_DEFAULT_PAL[setNames[setNames.length - 1]] ?? "day");
    const fx = SHOT_FX[shot.id];
    if (fx) fx(ctx, u, lt, t);
    const ly = lyricAt(t);

    applyPalette(ctx.palA, ctx.palB, ctx.palK);
    camQ.copy(ctx.camPos);
    if (ctx.shakeAmt > 0) {
      camQ.x += noise1(t * 60) * ctx.shakeAmt;
      camQ.y += noise1(t * 53 + 7) * ctx.shakeAmt;
    }
    camera.position.copy(camQ);
    camera.up.set(0, 1, 0);
    camera.lookAt(ctx.camLook);
    if (ctx.roll) camera.rotateZ(ctx.roll);
    camera.fov = Math.max(12, ctx.fovV - ctx.kickAmt);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);

    camera.getWorldDirection(fwd);
    const yaw = Math.atan2(-fwd.x, -fwd.z);
    right.set(-fwd.z, 0, fwd.x).normalize();
    for (const name of ACTORS) if (ctx.actors[name].group.visible) orient(ctx.actors[name], yaw);
    for (const b of ctx.fx) if (b.group.visible) orient(b, yaw);

    // 身侧漂浮圣剑（在朝向确定之后挂接，永远不与身体重叠）
    const req = ctx.swordReq;
    if (req) {
      const b = ctx.actors[req.actor];
      if (b && b.group.visible) {
        b.group.updateMatrixWorld(true);
        const side = req.side;
        tmpL.set(side * (b.w * 0.5 + 0.1), b.h * 0.16, b.uPull.value + 0.1);
        const wp = b.group.localToWorld(tmpL);
        const sw = world.props.sword;
        sw.visible = true;
        sw.position.copy(wp);
        sw.position.y += Math.sin(t * 3.2) * 0.05;
        sw.quaternion.copy(b.group.quaternion);
        sw.rotateZ(-side * req.angle);
        sw.scale.setScalar(req.scale);
      }
    }

    composer.render();
    drawHud(hudCtx, W, H, t, ctx.hud, img, ly);
  };

  return {
    canvas: gl,
    render: frame,
    resize(w, h) {
      setSize(w, h);
    },
    renderToDataURL(t, w, h) {
      const pw = W;
      const ph = H;
      setSize(w, h);
      frame(t);
      const out = document.createElement("canvas");
      out.width = w;
      out.height = h;
      const g = out.getContext("2d")!;
      g.drawImage(gl, 0, 0, w, h);
      g.drawImage(hud, 0, 0, w, h);
      const url = out.toDataURL("image/png");
      setSize(pw, ph);
      return url;
    },
    shotAt,
    lyricAt,
    dispose() {
      renderer.dispose();
      composer.dispose();
    },
  };
}
