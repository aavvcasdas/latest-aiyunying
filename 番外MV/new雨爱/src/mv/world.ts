import * as THREE from 'three';
import { Char, CAST, CastId, textPlane } from './rig';
import {
  Bowl, Umbrella, Cloud, Rainbow, Teapot, makeCup, Present, Jar, CameraProp, TissueBox, Scroll, makeRays, makeFan, makePhone, makeMic, makeSpoon,
  makeCushion, Rain, Emitter, EmCfg, RainCfg, rainDefault, heartGeo, FISH_GEO, FISH_COLORS, fishMesh, smooth, lerp, Surface, Deflector,
} from './props';
import { buildStreet, buildRoom, buildMeadow, SetGroup } from './sets';
import { SHOTS } from './shots';
import { DURATION, beatPulse } from './data';
import { Overlay } from './overlay';

export type LightName = 'rain' | 'cozy' | 'sun';
export type V3 = [number, number, number];

const LIGHTS: Record<LightName, { sky: number; ground: number; hi: number; dir: number; di: number }> = {
  rain: { sky: 0xe6eeff, ground: 0xa3b4d6, hi: 1.55, dir: 0xffffff, di: 1.5 },
  cozy: { sky: 0xfff1e2, ground: 0xdcb99c, hi: 1.7, dir: 0xffe2bd, di: 1.7 },
  sun: { sky: 0xffffff, ground: 0xbde6b2, hi: 1.85, dir: 0xfff3d4, di: 2.3 },
};

export interface Fx {
  skyTop: string;
  skyBot: string;
  blur: number;
  flash: number;
  fade: number;
  shot: number;
  lt: number;
}

export class World {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 200);
  cast = {} as Record<CastId, Char>;
  street = buildStreet();
  room = buildRoom();
  meadow = buildMeadow();
  sets: Record<string, SetGroup> = { street: this.street, room: this.room, meadow: this.meadow };

  bowls = [new Bowl(), new Bowl(), new Bowl()];
  umbrellas = [0xf26d6d, 0xa78bfa, 0xffa94d, 0x5fd08c, 0xc9b6ff, 0x5aa2ff].map((c) => new Umbrella(c));
  clouds: Cloud[] = [];
  rainbow = new Rainbow();
  teapot = new Teapot();
  cups = [makeCup(0xfff3e2), makeCup(0xffe0e8), makeCup(0xdff1ff)];
  present = new Present();
  jars = [0xffa94d, 0x6fb6ff, 0xff8fb1, 0xffd84d, 0x8ee6b0, 0xb69cff].map((c) => new Jar(c));
  camProp = new CameraProp();
  tissue = new TissueBox();
  scroll = new Scroll();
  rays = makeRays();
  fan = makeFan();
  phones = [makePhone(), makePhone(0xf26d6d)];
  mic = makeMic();
  spoon = makeSpoon();
  cushions = [0xffb5c8, 0xb5d6ff, 0xffe29a, 0xc9f0d3].map((c) => makeCushion(c));
  table = new THREE.Group();
  hat = fishMesh(0xffa94d, 0.5);
  flop = [fishMesh(0xff8fb1, 0.55), fishMesh(0x6fb6ff, 0.55), fishMesh(0xffd84d, 0.55)];
  chase = fishMesh(0xff7a6b, 0.6);
  rainie = fishMesh(0xffa7c4, 2.0);
  belly = new THREE.Group();
  water!: THREE.Mesh;
  bellyFish: THREE.Mesh[] = [];
  private props: THREE.Object3D[] = [];
  private propDefaults = new Map<THREE.Object3D, { position: THREE.Vector3; rotation: THREE.Euler; scale: THREE.Vector3 }>();

  fish = new Rain(FISH_GEO, new THREE.MeshStandardMaterial({ roughness: 0.5, vertexColors: true }), 110, FISH_COLORS, true, 0.58);
  drops = new Rain(
    new THREE.CapsuleGeometry(0.018, 0.34, 3, 6),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }),
    120,
    [0x9fcbff, 0xc4e0ff],
    false,
  );
  fishCfg: RainCfg = rainDefault();
  dropCfg: RainCfg = rainDefault();
  em: Record<string, Emitter> = {};
  emCfg: Record<string, EmCfg | null> = {};
  private catchList: { obj: THREE.Object3D; off: V3; r: number }[] = [];
  private capture: { w: number; h: number; dpr: number } | null = null;

  hemi = new THREE.HemisphereLight(0xffffff, 0xbbccee, 1.5);
  dirL = new THREE.DirectionalLight(0xffffff, 1.5);
  fx: Fx = { skyTop: '#cfe0f7', skyBot: '#eaf1fc', blur: 0, flash: 0, fade: 0, shot: 0, lt: 0 };
  shake = 0;
  fov = 38;
  private lightName: LightName = 'rain';
  private activeSet = 'street';
  private warned = new Set<number>();
  /** 本帧是否有人用 ghost 等需要重置 */
  t = 0;

  constructor(public canvas: HTMLCanvasElement, public overlay: Overlay, atlas: THREE.Texture) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.setClearColor(0x000000, 0);

    this.scene.fog = new THREE.Fog(0xeaf1fc, 28, 80);
    this.scene.add(this.hemi, this.dirL, this.dirL.target);
    this.dirL.position.set(7, 14, 9);
    this.dirL.castShadow = true;
    this.dirL.shadow.mapSize.set(2048, 2048);
    const sc = this.dirL.shadow.camera;
    sc.left = -14;
    sc.right = 14;
    sc.top = 12;
    sc.bottom = -8;
    sc.near = 1;
    sc.far = 50;
    this.dirL.shadow.radius = 5;
    this.dirL.shadow.bias = -0.0006;

    for (const k of Object.keys(this.sets)) this.scene.add(this.sets[k].g);
    for (const cfg of CAST) {
      const c = new Char(cfg, atlas);
      this.cast[cfg.id] = c;
      this.scene.add(c.root);
    }

    // 云
    for (let i = 0; i < 8; i++) {
      const c = new Cloud(i + 1, 1.3 + (i % 3) * 0.4);
      this.clouds.push(c);
      this.props.push(c.g);
      this.scene.add(c.g);
    }
    // 桌子
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.1, 32), new THREE.MeshStandardMaterial({ color: 0xc99a6a, roughness: 0.7 }));
    top.position.y = 0.6;
    top.castShadow = true;
    top.receiveShadow = true;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.3, 0.6, 16), new THREE.MeshStandardMaterial({ color: 0xa87a4c, roughness: 0.7 }));
    leg.position.y = 0.3;
    this.table.add(top, leg);

    // 肚子里的水箱（通透）
    this.water = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ color: 0x66b8ff, roughness: 0.1, transparent: true, opacity: 0.8 }));
    this.water.scale.set(0.2, 0.22, 0.14);
    this.belly.add(this.water);
    for (let i = 0; i < 3; i++) {
      const f = fishMesh(FISH_COLORS[i], 0.12);
      this.bellyFish.push(f);
      this.belly.add(f);
    }
    this.belly.position.set(0, 0.6, 0.16);
    this.cast.W.body.add(this.belly);

    // 汇总需要每帧隐藏的道具
    const reg = (...o: THREE.Object3D[]) =>
      o.forEach((x) => {
        this.props.push(x);
        if (!x.parent) this.scene.add(x);
      });
    reg(
      ...this.bowls.map((b) => b.g), ...this.umbrellas.map((u) => u.g), this.rainbow.g, this.teapot.g, ...this.cups, this.present.g, ...this.jars.map((j) => j.g),
      this.camProp.g, this.tissue.g, this.scroll.g, this.rays, this.fan, ...this.phones, this.mic, this.spoon, ...this.cushions, this.table, this.hat,
      ...this.flop, this.chase, this.rainie,
    );
    this.scene.add(this.fish.mesh, this.drops.mesh);

    // 粒子
    const cam = this.camera;
    const mk = (name: string, geo: THREE.BufferGeometry, m: THREE.Material, n: number, billboard = false, palette?: number[]) => {
      const e = new Emitter(geo, m, n, billboard ? cam : undefined, palette);
      this.em[name] = e;
      this.emCfg[name] = null;
      this.scene.add(e.mesh);
    };
    mk('hearts', heartGeo(), new THREE.MeshStandardMaterial({ color: 0xff6f9c, roughness: 0.4, emissive: 0xff3d78, emissiveIntensity: 0.25 }), 36);
    mk('sparkles', new THREE.OctahedronGeometry(0.12), new THREE.MeshBasicMaterial({ color: 0xffffff }), 60, false, [0xfff2a8, 0xffffff, 0xffc4e0, 0xbfe3ff]);
    mk('tears', new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshStandardMaterial({ color: 0x7cc4ff, roughness: 0.1 }), 30);
    mk('steam', new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false }), 40);
    mk('bubbles', new THREE.SphereGeometry(0.2, 14, 10), new THREE.MeshStandardMaterial({ color: 0xcfeaff, roughness: 0.05, transparent: true, opacity: 0.32, depthWrite: false }), 50);
    mk('zzz', new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: (textPlane('Z', 0.5, '#6b7cff', null, 'bold 100px sans-serif').material as THREE.MeshBasicMaterial).map, transparent: true, depthWrite: false, side: THREE.DoubleSide }), 6, true);
    mk('qmark', new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: (textPlane('?', 0.5, '#ff7a6b', null, 'bold 100px sans-serif').material as THREE.MeshBasicMaterial).map, transparent: true, depthWrite: false, side: THREE.DoubleSide }), 6, true);
    mk('tissues', new THREE.BoxGeometry(0.3, 0.01, 0.3), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }), 14);
    mk('petals', new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }), 50, false, [0xff9fbd, 0xffd84d, 0xffffff, 0xb69cff]);
    for (const prop of this.props) {
      this.propDefaults.set(prop, { position: prop.position.clone(), rotation: prop.rotation.clone(), scale: prop.scale.clone() });
    }
  }

  resize(w: number, h: number) {
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // ———— 给镜头用的小工具 ————
  on<T extends THREE.Object3D>(o: T): T {
    o.visible = true;
    return o;
  }
  setName(n: 'street' | 'room' | 'meadow') {
    this.activeSet = n;
  }
  light(n: LightName) {
    this.lightName = n;
  }
  sky(top: string, bot: string) {
    this.fx.skyTop = top;
    this.fx.skyBot = bot;
  }
  /** 相机：k = 镜头内进度 0..1 */
  cm(k: number, a: V3, la: V3, b?: V3, lb?: V3, fov = 38) {
    const e = smooth(k);
    const p = b ? [lerp(a[0], b[0], e), lerp(a[1], b[1], e), lerp(a[2], b[2], e)] : a;
    const l = lb ? [lerp(la[0], lb[0], e), lerp(la[1], lb[1], e), lerp(la[2], lb[2], e)] : la;
    const f = 1.15;
    this.camera.position.set(l[0] + (p[0] - l[0]) * f, l[1] + (p[1] - l[1]) * f, l[2] + (p[2] - l[2]) * f);
    this.camera.lookAt(l[0], l[1] - 0.25, l[2]);
    this.fov = fov;
  }
  orbit(k: number, c: V3, r: number, h: number, a0: number, a1: number, fov = 38) {
    const a = lerp(a0, a1, smooth(k));
    r *= 1.15;
    this.camera.position.set(c[0] + Math.sin(a) * r, c[1] + (h - c[1]) * 1.15, c[2] + Math.cos(a) * r);
    this.camera.lookAt(c[0], c[1] - 0.25, c[2]);
    this.fov = fov;
  }
  fishRain(p: Partial<RainCfg>) {
    Object.assign(this.fishCfg, p);
  }
  dropRain(p: Partial<RainCfg>) {
    Object.assign(this.dropCfg, p);
  }
  emit(name: string, cfg: EmCfg | null) {
    this.emCfg[name] = cfg;
  }
  /** 让鱼落进某个物体（局部偏移处） */
  catchAt(obj: THREE.Object3D, off: V3 = [0, 0.05, 0], r = 0.5) {
    this.catchList.push({ obj, off, r });
  }
  /** Hold an umbrella over a character; the rim is placed above the head so it cannot cut into it. */
  umbrellaOver(c: Char, u: Umbrella, side: 1 | -1, rim: number, scale = 1.15) {
    c.body.add(u.g);
    u.g.visible = true;
    u.g.scale.setScalar(scale);
    u.g.position.set(side * 0.5, rim - 0.85 * scale, 0.3);
    u.g.rotation.set(0, 0, side * 0.05);
  }
  /** 云：gray=0 白 / 1 灰；spread 向两边拨开 */
  cloudsOn(gray: number, spread = 0, y = 9.5, z = -6) {
    this.clouds.forEach((c, i) => {
      c.g.visible = true;
      c.tone(gray);
      const x0 = (i - 3.5) * 5.2;
      const side = x0 === 0 ? 1 : Math.sign(x0);
      c.g.position.set(x0 + side * spread * 9 + Math.sin(this.t * 0.1 + i) * 0.6, y + (i % 3) * 1.1, z - (i % 4) * 2.5);
    });
  }
  rest(c: Char, h = 0.1) {
    c.body.position.y = h;
    if (c.cfg.id === 'Z') c.act('doze');
  }
  // Props use local sockets; the original character artwork is never repainted.
  holdAt(c: Char, obj: THREE.Object3D, pos: V3, s = 1, rot: V3 = [0, 0, 0]) {
    c.body.add(obj);
    obj.visible = true;
    obj.position.set(...pos);
    obj.rotation.set(...rot);
    obj.scale.setScalar(s);
  }
  headAt(c: Char, obj: THREE.Object3D, pos: V3, s = 1, rot: V3 = [0, 0, 0]) {
    c.head.add(obj);
    obj.visible = true;
    obj.position.set(...pos);
    obj.rotation.set(...rot);
    obj.scale.setScalar(s);
  }
  free(obj: THREE.Object3D, x: number, y: number, z: number, ry = 0, s = 1) {
    if (obj.parent !== this.scene) this.scene.add(obj);
    obj.visible = true;
    obj.position.set(x, y, z);
    obj.rotation.set(0, ry, 0);
    obj.scale.setScalar(s);
  }

  /** 画一帧 */
  frame(t: number, poster = false, skipOverlay = false) {
    this.t = t;
    let idx = 0;
    for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i].t0) idx = i;
    const shot = SHOTS[idx];
    const end = SHOTS[idx + 1]?.t0 ?? DURATION + 0.4;
    const lt = t - shot.t0;
    const dur = end - shot.t0;

    // 重置
    for (const k of Object.keys(this.cast)) this.cast[k as CastId].reset(t);
    for (const prop of this.props) {
      prop.visible = false;
      if (prop.parent !== this.scene) this.scene.add(prop);
      const initial = this.propDefaults.get(prop)!;
      prop.position.copy(initial.position);
      prop.rotation.copy(initial.rotation);
      prop.scale.copy(initial.scale);
    }
    this.room.pile.forEach((f) => (f.visible = false));
    this.belly.visible = false;
    for (const k of Object.keys(this.sets)) this.sets[k].g.visible = false;
    this.fishCfg = rainDefault();
    this.dropCfg = { ...rainDefault(), top: 12, period: 0.9, size: 1 };
    for (const k of Object.keys(this.emCfg)) this.emCfg[k] = null;
    this.catchList = [];
    this.fx.blur = 0;
    this.fx.flash = 0;
    this.fx.fade = 0;
    this.shake = 0;
    this.fov = 38;
    this.activeSet = 'street';
    this.lightName = 'rain';
    this.camera.rotation.z = 0;
    this.bowls.forEach((b) => b.setFill(0));

    try {
      if (poster) this.poster(t);
      else shot.run(this, lt, dur, t);
    } catch (e) {
      if (!this.warned.has(idx)) {
        this.warned.add(idx);
        console.error('[shot ' + shot.id + ']', e);
      }
    }

    // 收尾
    for (const k of Object.keys(this.cast)) this.cast[k as CastId].finish(this.camera);
    this.sets[this.activeSet].g.visible = true;
    this.sets[this.activeSet].tick(t);
    this.scene.updateMatrixWorld(true);
    const wp = new THREE.Vector3();
    const cs = this.catchList.map((c) => {
      const v = new THREE.Vector3(...c.off);
      c.obj.localToWorld(v);
      return { x: v.x, y: v.y, z: v.z, r: c.r };
    });
    const surfaces: Surface[] = [];
    const deflectors: Deflector[] = [...this.sets[this.activeSet].colliders];
    for (const id of Object.keys(this.cast) as CastId[]) {
      const c = this.cast[id];
      if (!c.root.visible) continue;
      c.root.getWorldPosition(wp);
      deflectors.push({ x: wp.x, z: wp.z, r: Math.max(0.36, c.worldHalfWidth() * 0.85) });
    }
    for (const bowl of this.bowls) {
      if (!bowl.g.visible) continue;
      bowl.g.localToWorld(wp.set(0, 0, 0));
      const e = bowl.g.matrixWorld.elements;
      surfaces.push({ x: wp.x, y: wp.y, z: wp.z, r: 0.3 * Math.hypot(e[0], e[1], e[2]) });
    }
    for (const umbrella of this.umbrellas) {
      if (!umbrella.g.visible) continue;
      const e = umbrella.g.matrixWorld.elements;
      const scale = Math.max(Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6]));
      umbrella.g.localToWorld(wp.set(0, 0.85, 0));
      surfaces.push({ x: wp.x, y: wp.y, z: wp.z, r: 0.85 * scale, h: 0.48 * scale });
    }
    this.fishCfg.catchers = cs;
    this.fishCfg.surfaces = surfaces;
    this.fishCfg.deflectors = deflectors;
    this.fish.update(t, this.fishCfg);
    this.drops.update(t, this.dropCfg);
    for (const k of Object.keys(this.em)) {
      const cfg = this.emCfg[k];
      this.em[k].mesh.visible = !!cfg;
      if (cfg) this.em[k].update(t, cfg);
    }
    if (this.belly.visible) {
      this.bellyFish.forEach((f, i) => {
        const a = t * 1.6 + i * 2.1;
        f.position.set(Math.cos(a) * 0.1, Math.sin(a * 1.3) * 0.1, Math.sin(a) * 0.05);
        f.rotation.y = -a + Math.PI / 2;
      });
    }

    // 灯光 / 天空
    const L = LIGHTS[this.lightName];
    this.hemi.color.set(L.sky);
    this.hemi.groundColor.set(L.ground);
    this.hemi.intensity = L.hi;
    this.dirL.color.set(L.dir);
    this.dirL.intensity = L.di;
    (this.scene.fog as THREE.Fog).color.set(this.fx.skyBot);

    // 相机：节拍轻推 + 手持抖动
    const pulse = beatPulse(t);
    const asp = this.camera.aspect;
    let fov = this.fov - pulse * 0.8;
    if (asp < 1.4 && !poster) fov = (2 * Math.atan((Math.tan((fov * Math.PI) / 360) * 1.4) / asp) * 180) / Math.PI;
    if (Math.abs(this.camera.fov - fov) > 0.01) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
    if (this.shake > 0) {
      const s = this.shake;
      this.camera.position.x += Math.sin(t * 13.1) * 0.03 * s + Math.sin(t * 7.3) * 0.02 * s;
      this.camera.position.y += Math.cos(t * 11.7) * 0.03 * s;
      this.camera.rotation.z += Math.sin(t * 9.1) * 0.012 * s;
    }
    this.fx.shot = idx;
    this.fx.lt = lt;

    this.renderer.render(this.scene, this.camera);

    // 贴纸
    if (skipOverlay) return;
    const v = new THREE.Vector3();
    this.overlay.frame(idx, lt, poster ? [] : shot.st ?? [], (s) => {
      if (s.on) {
        const c = this.cast[s.on];
        c.head.getWorldPosition(v);
        v.y += 0.45 * c.baseScale;
      } else if (s.at) v.set(...s.at);
      else return null;
      v.project(this.camera);
      if (v.z > 1) return null;
      return [(v.x * 0.5 + 0.5) * 100, (-v.y * 0.5 + 0.5) * 100];
    });
  }

  /** Capture helpers for the MP4 exporter. Rendering stays at a fixed 16:9 size. */
  beginCapture(width: number, height: number) {
    if (this.capture) return;
    const size = new THREE.Vector2();
    this.renderer.getSize(size);
    this.capture = { w: size.x, h: size.y, dpr: this.renderer.getPixelRatio() };
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  endCapture() {
    if (!this.capture) return;
    const { w, h, dpr } = this.capture;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(Math.max(2, w), Math.max(2, h), false);
    this.camera.aspect = Math.max(2, w) / Math.max(2, h);
    this.camera.updateProjectionMatrix();
    this.capture = null;
  }

  isCapturing() {
    return !!this.capture;
  }

  /** Project a world point to percentages of the current render size. */
  projectPoint(point: THREE.Vector3): [number, number] | null {
    const v = point.clone().project(this.camera);
    if (!Number.isFinite(v.x) || !Number.isFinite(v.y) || v.z > 1) return null;
    return [(v.x * 0.5 + 0.5) * 100, (-v.y * 0.5 + 0.5) * 100];
  }

  projectOn(id: CastId, dy = 0.45): [number, number] | null {
    const c = this.cast[id];
    const p = new THREE.Vector3();
    c.head.getWorldPosition(p);
    p.y += dy * c.baseScale;
    return this.projectPoint(p);
  }

  projectAt(at: V3): [number, number] | null {
    return this.projectPoint(new THREE.Vector3(...at));
  }

  private poster(t: number) {
    this.setName('street');
    this.light('sun');
    this.sky('#c5dcf7', '#e9f2ff');
    this.cloudsOn(0.08, 0.2, 10.5, -9);
    this.fishRain({ density: 0.26, x0: -5, x1: 7, z0: -4, z1: 0.8, top: 8.5, period: 4.5, size: 0.48 });
    const mobile = this.camera.aspect < 1;
    if (mobile) {
      this.cm(0, [2.2, 2.6, 9.2], [2.2, 2.8, 0.8], undefined, undefined, 46);
      this.cast.W.put(2.2, 1.18, 1.5, 0, 1.13).preview(t);
      this.cast.C.put(0.82, 1.18, 0.05, 0, 0.75).act('idle', t);
      this.cast.G.put(3.55, 1.12, -0.4, 0, 0.75).act('float', t);
    } else {
      this.cm(0, [0, 2.9, 10.8], [0, 1.55, 0.7]);
      const W = this.cast.W.put(2.25, 0, 1.65, 0, 1.48).preview(t);
      this.holdAt(W, this.bowls[0].g, [0.02, 0.4, 0.52], 0.9);
      this.bowls[0].setFill(3);
      this.cast.C.put(4.4, 0, -0.5, 0, 1.05).act('idle', t);
      this.cast.G.put(0.65, 0, -0.9, 0, 0.97).act('float', t);
    }
  }

  dispose() {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    this.scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      geometries.add(object.geometry);
      for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material);
    });
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
    this.overlay.clear();
    this.renderer.dispose();
  }
}
