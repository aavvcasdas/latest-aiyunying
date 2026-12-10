// 引擎：一个场景 = 一次性搭景 build(kit) + 逐帧纯函数 update(f)。
// update 只读 f 里的时间，所以任意拖动进度条都得到同一帧；切镜全部挂在实测的歌词起唱点上。
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Actor, beatPulse, clamp, rng, skyDome, type Atlas, type C, type V3 } from './kit';

export const DURATION = 79.62;

export interface Out { p: V3; l: V3; fov?: number; roll?: number; white?: number; black?: number; bloom?: number }
/** T 全片秒；t 场景内秒；u 场景进度；beat 拍点脉冲（1 → 0） */
export interface F { T: number; t: number; u: number; dur: number; beat: number }
export interface SceneDef { id: string; t0: number; build: (k: Kit) => (f: F) => Out }

export class Kit {
  root = new THREE.Group();
  actors: Actor[] = [];
  follow: THREE.Object3D[] = [];
  fog: THREE.Fog | null = null;
  bg = new THREE.Color(0x101018);
  bloom = 0.32;
  rnd: () => number;
  constructor(public atlas: Atlas, seed: number) { this.rnd = rng(seed); }
  add<T extends THREE.Object3D>(o: T, x = 0, y = 0, z = 0): T { o.position.set(x, y, z); this.root.add(o); return o; }
  private reg(a: Actor) { this.actors.push(a); this.root.add(a.g); if (a.shadow) this.root.add(a.shadow); return a; }
  /** 分支图集里的角色：whale / claude / gpt / gemini / kimi / doubao / qwen / zai */
  actor(id: string, size = 1, shadow = true): Actor { return this.reg(new Actor(this.atlas, id, size, shadow)); }
  /** 图集里的道具与特效格（饭盆、茶杯、爱心…） */
  thing(key: string, size = 1, shadow = false): Actor { return this.reg(new Actor(this.atlas, '', size, shadow).set(key)); }
  setFog(color: C, near: number, far: number) { this.fog = new THREE.Fog(color, near, far); this.bg.set(color); return this.fog; }
  sky(top: C, mid: C, bot: C): THREE.Mesh { const m = skyDome(top, mid, bot); this.root.add(m); this.follow.push(m); return m; }
  lights(sky: C, ground: C, hemi: number, sun: C, sunI: number, dir: V3 = [4, 8, 6]) {
    const h = new THREE.HemisphereLight(sky, ground, hemi); this.root.add(h);
    const d = new THREE.DirectionalLight(sun, sunI); d.position.set(dir[0], dir[1], dir[2]); this.root.add(d); this.root.add(d.target);
    return { hemi: h, dir: d };
  }
}

interface Built { def: SceneDef; t0: number; t1: number; kit: Kit; update: (f: F) => Out }

export class Engine {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 800);
  composer: EffectComposer;
  bloom: UnrealBloomPass;
  built: Built[] = [];
  cur = -1;
  private dir = new THREE.Vector3();

  constructor(canvas: HTMLCanvasElement, atlas: Atlas, defs: SceneDef[]) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    const rt = new THREE.WebGLRenderTarget(16, 9, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(this.renderer, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(640, 360), 0.3, 0.6, 0.9);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    defs.forEach((def, i) => {
      const kit = new Kit(atlas, 1000 + i * 77);
      const update = def.build(kit);
      this.built.push({ def, t0: def.t0, t1: i + 1 < defs.length ? defs[i + 1].t0 : DURATION, kit, update });
    });
  }

  resize(w: number, h: number, dpr: number) {
    this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(dpr); this.composer.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  /** 每个场景先画一帧，把着色器编译掉，正片切镜时不卡 */
  warm() { for (const b of this.built) this.frame(b.t0 + 0.02); this.frame(0); }

  frame(Tin: number): Out {
    const T = clamp(Tin, 0, DURATION);
    let i = 0;
    for (let k = 0; k < this.built.length; k++) if (T >= this.built[k].t0) i = k;
    const s = this.built[i];
    if (i !== this.cur) {
      if (this.cur >= 0) this.scene.remove(this.built[this.cur].kit.root);
      this.scene.add(s.kit.root); this.scene.fog = s.kit.fog; this.scene.background = s.kit.bg; this.cur = i;
    }
    for (const a of s.kit.actors) a.begin();
    const dur = s.t1 - s.t0, t = T - s.t0;
    const out = s.update({ T, t, u: clamp(t / dur), dur, beat: beatPulse(T) });
    const cam = this.camera;
    // 一点点手持呼吸感
    const d = Math.hypot(out.p[0] - out.l[0], out.p[1] - out.l[1], out.p[2] - out.l[2]) * 0.004;
    cam.position.set(out.p[0] + Math.sin(T * 0.83) * d, out.p[1] + Math.sin(T * 1.21 + 1) * d * 0.7, out.p[2]);
    cam.up.set(0, 1, 0); cam.lookAt(out.l[0], out.l[1], out.l[2]);
    if (out.roll) cam.rotateZ(out.roll);
    const fov = out.fov ?? 40;
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    for (const o of s.kit.follow) o.position.copy(cam.position);
    // 纸片绕 Y 轴面向镜头，俯拍时跟着后仰一部分
    cam.getWorldDirection(this.dir);
    const yaw = Math.atan2(-this.dir.x, -this.dir.z), pitch = Math.asin(clamp(-this.dir.y, -1, 1));
    for (const a of s.kit.actors) if (a.g.visible) { a.g.rotation.order = 'YXZ'; a.g.rotation.set(-pitch * a.tilt, yaw, 0); }
    this.bloom.strength = (out.bloom ?? s.kit.bloom) * 0.6;
    this.composer.render();
    return out;
  }
}
