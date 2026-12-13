// 引擎：Three.js 场景、灯光、相机、导演（按时间选镜头）、观众互动
import { THREE, Actor, TileField, Cloud, Streaks, POINT_SCALE, skyTex, loadImages, clamp, prog, hash, backOut, camPath, type CamKey } from './kit';
import { LyricRig } from './lyricRig';
import { loadFont, preloadGlyphs, makeWord, type Word } from './glyphs';
import { LINES, TITLE, at as atAbs, endOf } from './lyrics';
import { ONSET_ENC, RMS_ENC } from './audioData';
import { WORDS } from './helpers';

const dec = (s: string) => Array.from(s, ch => (ch.charCodeAt(0) - 48) / 74);
const ONSET = dec(ONSET_ENC), RMS = dec(RMS_ENC);
import { SHOTS, buildProps, type Shot } from './shots';

export type ActorKey = 'whale' | 'claude' | 'gemini' | 'gpt' | 'kimi' | 'qwen' | 'doubao' | 'zai' | 'whale2' | 'claude2';
export const ACTOR_KEYS: ActorKey[] = ['whale', 'claude', 'gemini', 'gpt', 'kimi', 'qwen', 'doubao', 'zai', 'whale2', 'claude2'];

export class CamCtl {
  pos = new THREE.Vector3(0, 3, 10); tgt = new THREE.Vector3(0, 1, 0); fov = 40; roll = 0; shake = 0;
  set(px: number, py: number, pz: number, tx: number, ty: number, tz: number, fov = 40, roll = 0) { this.pos.set(px, py, pz); this.tgt.set(tx, ty, tz); this.fov = fov; this.roll = roll; this.shake = 0; }
  /** 绕某点环绕：angle 弧度（0 在 +z 方向） */
  /** 关键帧镜头：keys 的时间是镜头内局部时间 */
  key(t: number, keys: CamKey[]) { const v = camPath(t, keys); this.set(v[0], v[1], v[2], v[3], v[4], v[5], v[6] ?? 40, v[7] ?? 0); }
  orbit(cx: number, cy: number, cz: number, r: number, ang: number, h: number, fov = 40, ty = cy, roll = 0) { this.set(cx + Math.sin(ang) * r, h, cz + Math.cos(ang) * r, cx, ty, cz, fov, roll); }
}

export interface Ctx {
  T: number; A: Record<ActorKey, Actor>; field: TileField; cam: CamCtl;
  glow: Cloud; glow2: Cloud; hard: Cloud; hard2: Cloud; rain: Streaks;
  fx: { white: number; black: number; tint: number; tintC: string };
  put: (name: string, x: number, y: number, z: number, s?: number, ry?: number) => THREE.Object3D;
  prop: (name: string) => THREE.Object3D;
  ground: boolean; sun: THREE.DirectionalLight; hemi: THREE.HemisphereLight; bgOnly: boolean;
  light: (sky: number, gnd: number, hi: number, sunC: number, si: number) => void;
  sky: (top: number, bot: number, mid?: number) => void;
  /** 镜头内局部时间：第 li 句第 ci 个字起唱 / 第 li 句唱完 */
  at: (li: number, ci?: number) => number; end: (li: number) => number; s0: number;
  /** 鼓点脉冲（0..1，按 0.12 s 衰减）与响度 */
  hit: number; e: number;
  /** 场景里的立体关键词：从 tIn 起逐字弹出，tOut 起逐字落下（局部时间） */
  pop: (name: string, x: number, y: number, z: number, tIn: number, tOut?: number, o?: { spin?: number; rise?: number; ry?: number; s?: number; face?: boolean }) => THREE.Group | null;
}

export class Engine {
  renderer: THREE.WebGLRenderer; scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 200);
  ctx: Ctx; props: Record<string, THREE.Object3D> = {}; ui: Cloud; ready = false;
  overlay = new THREE.Scene(); ocam = new THREE.PerspectiveCamera(28, 16 / 9, 0.1, 100); lyric: LyricRig | null = null; words: Record<string, Word> = {}; showLyrics = true;
  mouse = { x: 0, y: 0, sx: 0, sy: 0 }; bursts: { p: THREE.Vector3; t: number; hue: number }[] = [];
  shotIdx = -1; cam = new CamCtl(); w = 1280; h = 720;
  private ray = new THREE.Raycaster();

  constructor(public canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NoToneMapping; this.renderer.outputColorSpace = THREE.SRGBColorSpace; this.renderer.autoClear = false;
    this.ocam.position.set(0, 0, 12); this.ocam.lookAt(0, 0, 0);
    this.overlay.add(new THREE.AmbientLight(0xffffff, 1.35)); const odl = new THREE.DirectionalLight(0xffffff, 2.1); odl.position.set(-2, 4, 6); this.overlay.add(odl);
    const hemi = new THREE.HemisphereLight(0xdfeaff, 0x8a8fa8, 1.25); const sun = new THREE.DirectionalLight(0xfff1dd, 2.2);
    sun.position.set(8, 16, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 60 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04;
    this.scene.add(hemi, sun, sun.target);
    const field = new TileField(35); this.scene.add(field.mesh);
    const A = {} as Record<ActorKey, Actor>;
    this.ctx = {
      T: 0, A, field, cam: this.cam, glow: new Cloud(2400, true, 0), glow2: new Cloud(1600, true, 0), hard: new Cloud(1600, false, 1), hard2: new Cloud(1200, false, 2), rain: new Streaks(420),
      fx: { white: 0, black: 0, tint: 0, tintC: '#000' }, ground: false, sun, hemi, bgOnly: false,
      put: (n, x, y, z, s = 1, ry = 0) => { const o = this.props[n]; if (!o) throw new Error('缺少道具 ' + n); o.visible = true; o.position.set(x, y, z); o.rotation.set(0, n.startsWith('hr') ? Math.sin(ry * 1.3) * 0.55 : ry, 0); o.scale.setScalar(s); return o; },
      prop: (n) => { const o = this.props[n]; if (!o) throw new Error('缺少道具 ' + n); o.visible = true; return o; },
      at: (li, ci = 0) => atAbs(li, ci) - this.ctx.s0, end: (li) => endOf(li) - this.ctx.s0, s0: 0, hit: 0, e: 0,
      pop: (n, x, y, z, tIn, tOut = 1e9, o = {}) => this.popWord(n, x, y, z, tIn, tOut, o),
      sky: (t, b, m) => { this.scene.background = skyTex(t, b, m); (this.scene.fog as THREE.Fog).color.set(b); },
      light: (s, g, hi, sc, si) => { hemi.color.set(s); hemi.groundColor.set(g); hemi.intensity = hi; sun.color.set(sc); sun.intensity = si; },
    };
    this.ui = new Cloud(600, false, 2);
    const c = this.ctx; [c.glow, c.glow2, c.hard, c.hard2, this.ui].forEach(k => this.scene.add(k.pts)); this.scene.add(c.rain.lines);
  }

  async load(onP: (p: number) => void) {
    await loadImages(p => onP(p * 0.5));
    await loadFont(); onP(0.6);
    preloadGlyphs(LINES.map(l => l.text).join('') + TITLE.text + WORDS.map(w => w[1]).join('')); onP(0.75);
    this.lyric = new LyricRig(); this.overlay.add(this.lyric.root);
    for (const [n, t, f, sd, sz, em] of WORDS) { const w = makeWord(t, f, sd, sz, em ?? 0); this.words[n] = w; this.scene.add(w.group); }
    onP(0.85);
    const A = this.ctx.A; ACTOR_KEYS.forEach(k => { A[k] = new Actor(k.replace('2', ''), k.startsWith('whale') || k.startsWith('claude') ? 5 : 3); this.scene.add(A[k].obj); });
    buildProps(this.props, this.scene);
    onP(1); this.ready = true;
  }

  setSize(w: number, h: number) {
    if (w < 2 || h < 2) return;
    this.w = w; this.h = h; const pr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(pr); this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.ocam.aspect = w / h; this.ocam.position.z = 12 * Math.max(1, (16 / 9) / (w / h)); this.ocam.updateProjectionMatrix();
  }

  shotAt(T: number) { let k = 0; for (let i = 0; i < SHOTS.length; i++) if (T >= SHOTS[i].t0) k = i; return k; }

  render(T: number, now: number, hideUi = false) {
    if (!this.ready) return;
    const c = this.ctx; c.T = T;
    const si = this.shotAt(T); const s: Shot = SHOTS[si]; this.shotIdx = si;
    const lt = T - s.t0, d = s.t1 - s.t0;
    c.s0 = s.t0; c.hit = this.pulse(T); c.e = RMS[Math.min(RMS.length - 1, Math.floor(T * 30))] ?? 0;
    for (const k in this.words) this.words[k].group.visible = false;
    // 复位
    for (const k of ACTOR_KEYS) c.A[k].reset();
    for (const k in this.props) this.props[k].visible = false;
    [c.glow, c.glow2, c.hard, c.hard2].forEach(k => k.hide()); c.rain.lines.visible = false;
    c.fx.white = 0; c.fx.black = 0; c.fx.tint = 0; c.ground = false;
    this.scene.background = skyTex(s.sky[0], s.sky[1], s.sky[2]);
    const fogC = new THREE.Color(s.sky[1]); this.scene.fog = new THREE.Fog(fogC, s.fog?.[0] ?? 22, s.fog?.[1] ?? 60);
    c.light(0xdfeaff, 0x8a8fa8, 1.25, 0xfff1dd, 2.2);
    c.sun.position.set(8, 16, 9);
    this.cam.set(0, 3, 10, 0, 1, 0, 40);
    s.run(lt, d, c);
    if (!c.ground) c.field.update((_x, _z, o) => { o.c.set(0x9aa3b5); });
    s.cam(lt, d, this.cam, c);
    // 转场：切入 / 切出
    const tr = s.tr ?? 'cut';
    if (tr === 'flash') c.fx.white = Math.max(c.fx.white, 1 - prog(lt, 0, 0.4));
    if (tr === 'fade') c.fx.black = Math.max(c.fx.black, 1 - prog(lt, 0, 0.7));
    if (tr === 'white') c.fx.white = Math.max(c.fx.white, 1 - prog(lt, 0, 0.8));
    const nx = SHOTS[si + 1]; if (nx?.tr === 'fade' || s.out === 'fade') c.fx.black = Math.max(c.fx.black, prog(lt, d - 0.5, d));
    if (s.out === 'white') c.fx.white = Math.max(c.fx.white, prog(lt, d - 0.35, d));
    if (T < 0.6) c.fx.black = Math.max(c.fx.black, 1 - T / 0.6);
    if (T > 179.6) c.fx.black = Math.max(c.fx.black, prog(T, 179.6, 181.2));
    // 相机：手持微晃 + 鼠标视差
    const cm = this.cam, cam = this.camera;
    const sway = 0.5 + cm.shake; const tt = T * 0.8;
    const px = cm.pos.x + Math.sin(tt * 1.3) * 0.03 * sway + Math.sin(T * 37) * 0.04 * cm.shake, py = cm.pos.y + Math.cos(tt * 1.7) * 0.025 * sway + Math.cos(T * 41) * 0.04 * cm.shake, pz = cm.pos.z;
    this.mouse.sx += (this.mouse.x - this.mouse.sx) * 0.08; this.mouse.sy += (this.mouse.y - this.mouse.sy) * 0.08;
    cam.position.set(px, py, pz); cam.fov = cm.fov; cam.updateProjectionMatrix();
    cam.lookAt(cm.tgt); cam.rotateZ(cm.roll);
    const dist = cam.position.distanceTo(cm.tgt); const par = Math.min(0.5, dist * 0.03);
    cam.translateX(this.mouse.sx * par); cam.translateY(this.mouse.sy * par * 0.6);
    cam.lookAt(cm.tgt.x, cm.tgt.y, cm.tgt.z); cam.rotateZ(cm.roll);
    // 朝镜头的浮字 / 便签：镜头定下来之后再转
    for (const k in this.words) { const g = this.words[k].group; if (g.visible && g.userData.face) g.lookAt(cam.position); }
    for (const k in this.props) { const o = this.props[k]; if (o.visible && (k.startsWith('msg') || k === 'tagFriend')) o.lookAt(cam.position); }
    POINT_SCALE.value = (this.h * Math.min(window.devicePixelRatio || 1, 2)) / (2 * Math.tan((cam.fov * Math.PI) / 360));
    // 光影跟随
    c.sun.target.position.set(0, 0, 0);
    for (const k of ACTOR_KEYS) c.A[k].apply(cam, now);
    // 观众点击烟花
    this.drawBursts(now, hideUi);
    this.renderer.setClearColor(0x000000, 1); this.renderer.clear();
    this.renderer.render(this.scene, cam);
    if (this.lyric && this.showLyrics) { this.lyric.update(T, c.hit); this.renderer.clearDepth(); this.renderer.render(this.overlay, this.ocam); }
  }

  pulse(T: number) {
    const f = Math.floor(T * 30); let v = 0;
    for (let k = 0; k < 8; k++) { const j = f - k; if (j < 0 || j >= ONSET.length) continue; v = Math.max(v, ONSET[j] * Math.exp(-(T - j / 30) / 0.12)); }
    return clamp(v);
  }

  private popWord(n: string, x: number, y: number, z: number, tIn: number, tOut: number, o: { spin?: number; rise?: number; ry?: number; s?: number; face?: boolean }) {
    const w = this.words[n]; if (!w) throw new Error('缺少立体字 ' + n); const lt = this.ctx.T - this.ctx.s0;
    if (lt < tIn || lt > tOut + 0.9) return null;
    const g = w.group; g.visible = true; g.position.set(x, y, z); g.scale.setScalar(o.s ?? 1);
    g.userData.face = !!o.face; g.rotation.set(0, o.ry ?? 0, 0);
    w.chars.forEach((m, i) => {
      const s = lt - tIn - i * 0.09, q = prog(s, 0, 0.42), b = backOut(q, 2.4); const out = prog(lt, tOut + i * 0.06, tOut + i * 0.06 + 0.5);
      m.visible = s > 0;
      m.position.set(m.userData.x0 as number, (1 - q) * -(o.rise ?? 0.6) + Math.sin(lt * 2.2 + i) * 0.05 - out * out * 2.5 + 0.06 * this.ctx.hit, 0);
      m.rotation.set(out * 2, (1 - b) * (o.spin ?? 1.2) * Math.PI, (1 - b) * 0.4 + out * 0.8);
      const k = Math.max(0.001, b * (1 - out)); m.scale.setScalar(k * (w.chars.length ? (m.userData.s0 as number ?? 1) : 1));
    });
    return g;
  }

  private drawBursts(now: number, hide: boolean) {
    this.bursts = this.bursts.filter(b => now - b.t < 1.6);
    const pal = [[1, 0.6, 0.8], [1, 0.9, 0.5], [0.6, 0.9, 1], [0.8, 0.7, 1], [0.6, 1, 0.8]];
    this.ui.run(hide ? 0 : this.bursts.length * 28, (i, o) => {
      const b = this.bursts[Math.floor(i / 28)], j = i % 28; const age = now - b.t; const a = hash(j * 3.1 + b.hue * 17) * Math.PI * 2, v = 1.2 + hash(j * 7.7 + b.hue) * 2.6, up = hash(j * 1.3) * 2.2;
      o.x = b.p.x + Math.cos(a) * v * age; o.z = b.p.z + Math.sin(a) * v * age * 0.6; o.y = b.p.y + up * age - 2.4 * age * age;
      const c = pal[(j + Math.floor(b.hue * 5)) % 5]; o.r = c[0]; o.g = c[1]; o.b = c[2]; o.a = clamp(1 - age / 1.6); o.s = 0.28 * (1 - age / 2.2);
    });
  }

  /** 观众点击：点中角色 → 角色蹦一下并撒花；点空地 → 撒花 */
  poke(nx: number, ny: number, now: number) {
    const c = this.ctx; const v = new THREE.Vector3(); let hit: Actor | null = null, best = 1e9;
    for (const k of ACTOR_KEYS) {
      const a = c.A[k]; if (!a.vis) continue;
      const head = v.set(a.x, a.y + 1.5 * a.s, a.z).project(this.camera); const hx = head.x, hy = head.y;
      const foot = new THREE.Vector3(a.x, a.y, a.z).project(this.camera);
      const rr = Math.max(0.07, Math.abs(hy - foot.y) * 0.6); const cy = (hy + foot.y) / 2;
      const dx = (nx - hx) * this.camera.aspect, dy = ny - cy; const dd = Math.hypot(dx, dy);
      if (dd < rr * this.camera.aspect * 0.8 && dd < best) { best = dd; hit = a; }
    }
    if (hit) { hit.clickAt = now; this.bursts.push({ p: new THREE.Vector3(hit.x, hit.y + 1.6, hit.z), t: now, hue: Math.random() }); return hit.key; }
    this.ray.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
    const p = new THREE.Vector3(); const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.8);
    if (!this.ray.ray.intersectPlane(pl, p)) p.copy(this.ray.ray.at(8, p));
    this.bursts.push({ p, t: now, hue: Math.random() }); return null;
  }
}
