import * as THREE from "three";
import { loadTextures } from "./actors";
import { loadFonts } from "./fonts";
import { Overlay } from "./overlay";
import { defaultFX, Post, type FX } from "./post";
import { Stage, type Ctx } from "./stage";
import { SHOTS1 } from "./shots1";
import { SHOTS2 } from "./shots2";
import type { Shot } from "./shot-utils";
import { clamp } from "./math";
import { DURATION } from "./timing";

export const SHOTS: Shot[] = [...SHOTS1, ...SHOTS2].sort((a, b) => a.t - b.t);

function applyTransitions(fx: FX, t: number) {
  for (const sh of SHOTS) {
    const tr = sh.in;
    if (!tr) continue;
    const dur = tr.dur ?? 0.5;
    const x = t - sh.t;
    if (x < -dur / 2 || x > dur * 0.75) continue;
    const ph = clamp(x / (dur / 2), -1, 1);
    const color = tr.color ?? "#fff4e0";
    switch (tr.type) {
      case "flash": {
        const a = x < 0 ? clamp(1 + x / (dur * 0.22)) : Math.pow(clamp(1 - x / (dur * 0.75)), 2);
        if (a > fx.flash) {
          fx.flash = a;
          fx.flashColor = color;
        }
        break;
      }
      case "cloud":
      case "iris":
      case "ink":
        if (Math.abs(x) < dur / 2) {
          fx.wipeType = tr.type === "cloud" ? 1 : tr.type === "iris" ? 2 : 3;
          fx.wipe = ph;
          fx.wipeColor = color;
        }
        break;
      case "whip": {
        const k = Math.pow(clamp(1 - Math.abs(x) / (dur / 2)), 1.5);
        fx.whip = [k * 0.22, 0];
        break;
      }
      case "zoom": {
        const k = Math.pow(clamp(1 - Math.abs(x) / (dur / 2)), 1.5);
        fx.zoomBlur = Math.max(fx.zoomBlur, k * 0.35);
        break;
      }
      case "fade":
        fx.fade = Math.max(fx.fade, clamp(1 - Math.abs(x) / (dur / 2)));
        break;
    }
  }
}

export function shotIndex(t: number) {
  let i = 0;
  for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k].t) i = k;
  return i;
}

export class Engine {
  renderer: THREE.WebGLRenderer;
  private post = new Post();
  private stage!: Stage;
  private overlay!: Overlay;
  private w = 16;
  private h = 9;
  ready: Promise<void>;
  lastShot = "";

  constructor(public canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(1);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.ready = this.init();
  }

  private async init() {
    await Promise.all([loadFonts(), loadTextures()]);
    this.stage = new Stage();
    this.overlay = new Overlay();
    this.renderer.compile(this.stage.scene, this.stage.camera);
  }

  setSize(w: number, h: number) {
    if (w === this.w && h === this.h) return;
    this.w = w;
    this.h = h;
    this.renderer.setSize(w, h, false);
    this.post.setSize(w, h);
  }

  private prepare(ctx: Ctx) {
    const s = this.stage;
    const cam = s.camera;
    s.sky.mesh.position.copy(cam.position);
    cam.updateMatrixWorld();
    for (const k in s.actors) s.actors[k].orient(cam, s.fog);
    const scale = this.h / (2 * Math.tan((cam.fov * Math.PI) / 360));
    s.motes.u.uScale.value = scale;
    s.motes2.u.uScale.value = scale;
    s.fireworks.u.uScale.value = scale;
    s.finaleWorks.u.uScale.value = scale;
    void ctx;
  }

  render(t: number) {
    if (!this.stage) return;
    t = clamp(t, 0, DURATION - 0.001);
    const s = this.stage;
    const i = shotIndex(t);
    const shot = SHOTS[i];
    const end = SHOTS[i + 1]?.t ?? DURATION;
    const fx = defaultFX();
    s.reset(t);
    this.overlay.reset();
    const ctx: Ctx = { t, lt: t - shot.t, u: clamp((t - shot.t) / (end - shot.t)), fx, s, o: this.overlay };
    s.camera.clearViewOffset();
    shot.run(ctx);
    this.lastShot = shot.name;
    applyTransitions(fx, t);
    this.overlay.subtitles(t);
    this.overlay.lalaLines(t);

    const r = this.renderer;
    const target = this.post.scene;
    const split = s.split as Stage["split"];
    if (split) {
      const W = this.w,
        H = this.h;
      const xa = Math.round(clamp(split.x) * W);
      this.prepare(ctx);
      s.camera.setViewOffset(W, H, (0.5 - split.x / 2) * W, 0, W, H);
      target.scissorTest = true;
      target.scissor.set(0, 0, xa, H);
      r.setRenderTarget(target);
      if (xa > 0) r.render(s.scene, s.camera);
      s.reset(t);
      split.second();
      this.prepare(ctx);
      s.camera.setViewOffset(W, H, -(split.x / 2) * W, 0, W, H);
      target.scissor.set(xa, 0, W - xa, H);
      r.setRenderTarget(target);
      if (W - xa > 0) r.render(s.scene, s.camera);
      target.scissorTest = false;
      target.scissor.set(0, 0, W, H);
      s.camera.clearViewOffset();
    } else {
      this.prepare(ctx);
      r.setRenderTarget(target);
      r.render(s.scene, s.camera);
    }
    this.post.render(r, fx, t, s.camera);
    r.setRenderTarget(null);
    r.autoClear = false;
    r.clearDepth();
    r.render(this.overlay.scene, this.overlay.camera);
    r.autoClear = true;
  }
}
