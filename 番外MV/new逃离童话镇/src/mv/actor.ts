import * as THREE from "three";
import atlasJson from "./cast_atlas.json";
import actJson from "./cast_actions.json";
import { clamp, dotTex } from "./kit";

// 角色全部来自目标分支（逃离童话镇_neno_opus5.5max）的 cast_atlas.png + cast_actions.json，不另造角色
export const ATLAS_W = (atlasJson as any).w as number;
export const ATLAS_H = (atlasJson as any).h as number;
export const RECTS = (atlasJson as any).s as Record<string, [number, number, number, number]>;
export interface Act { fps: number; loop: boolean; frames: string[] }
export type Who = "whale" | "gpt" | "claude" | "doubao" | "gemini" | "kimi" | "qwen" | "zai";
const BASE = (actJson as any).actions as Record<string, Record<string, Act>>;
const seqOf = (p: string, n: number) => Array.from({ length: n }, (_, i) => `${p}_${i}`);
// 图集里已有、但动作表没收录的帧：行走循环、大尺寸立绘、龙娘 Boss 立绘、豆包笼中帧
const EXTRA: Record<string, Record<string, Act>> = {
  whale: {
    walk: { fps: 10, loop: true, frames: seqOf("walk_whale", 8) },
    big: { fps: 5, loop: true, frames: ["whale_big_idle", "whale_big_idle", "whale_big_idle", "whale_big_idle", "whale_big_idle", "whale_big_blink"] },
    bigwave: { fps: 4, loop: true, frames: ["whale_big_wave", "whale_big_idle"] },
    bigpoint: { fps: 1, loop: false, frames: ["whale_big_point"] },
  },
  claude: { walk: { fps: 10, loop: true, frames: seqOf("walk_claude", 8) } },
  kimi: { walk: { fps: 10, loop: true, frames: seqOf("walk_kimi", 8) } },
  gemini: { walk: { fps: 10, loop: true, frames: seqOf("walk_gemini", 8) } },
  qwen: { walk: { fps: 10, loop: true, frames: seqOf("walk_qwen", 8) } },
  zai: { walk: { fps: 10, loop: true, frames: seqOf("walk_zai", 8) } },
  doubao: { cage: { fps: 3, loop: true, frames: seqOf("doubao_cage", 2) } },
  gpt: {
    idle: { fps: 8, loop: true, frames: seqOf("act_gpt_float", 8) },
    boss: { fps: 4, loop: true, frames: ["gpt_boss_idle", "gpt_boss_idle", "gpt_boss_idle", "gpt_boss_idle", "gpt_boss_blink"] },
    bossrage: { fps: 1, loop: false, frames: ["gpt_boss_rage"] },
    bosscast: { fps: 3, loop: true, frames: ["gpt_boss_cast0", "gpt_boss_cast1"] },
    fly: { fps: 6, loop: true, frames: seqOf("gpt_fly", 2) },
  },
};
export const ACTIONS: Record<string, Record<string, Act>> = {};
for (const who of Object.keys(BASE)) ACTIONS[who] = { ...BASE[who], ...(EXTRA[who] || {}) };
export const FXF = (actJson as any).fx as Record<string, string[]>;

export const R: { atlas: THREE.Texture | null } = { atlas: null };
export const PX = 1 / 46; // 1 世界单位 = 46 像素 → 鲸鱼娘约 1.9 个单位高

function setUV(uv: THREE.BufferAttribute, name: string) {
  const r = RECTS[name]; if (!r) return [1, 1];
  const [x, y, w, h] = r; const e = 0.35;
  const u0 = (x + e) / ATLAS_W, u1 = (x + w - e) / ATLAS_W, v0 = 1 - (y + h - e) / ATLAS_H, v1 = 1 - (y + e) / ATLAS_H;
  uv.setXY(0, u0, v1); uv.setXY(1, u1, v1); uv.setXY(2, u0, v0); uv.setXY(3, u1, v0); uv.needsUpdate = true;
  return [w, h];
}
let shadowMat: THREE.MeshBasicMaterial | null = null;

/** 像素纸片人：始终面向镜头，按动作帧播放；所有状态都由时间 T 推出（可任意拖动） */
export class Actor {
  mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; shadow: THREE.Mesh; uv: THREE.BufferAttribute;
  act = "idle"; t0 = 0; k: number; flip = 1; roll = 0; ground = 0; speed = 1; billboard = true; hold = -1; tilt = 0;
  constructor(public who: Who, k = 1, act?: string) {
    this.k = k;
    const g = new THREE.PlaneGeometry(1, 1); g.translate(0, 0.5, 0); this.uv = g.getAttribute("uv") as THREE.BufferAttribute;
    this.mat = new THREE.MeshBasicMaterial({ map: R.atlas, color: 0xe2e2e2, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.rotation.order = "YXZ"; this.mesh.renderOrder = 4;
    shadowMat ??= new THREE.MeshBasicMaterial({ map: dotTex(), color: 0x000000, transparent: true, opacity: 0.5, depthWrite: false });
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shadowMat); this.shadow.rotation.x = -Math.PI / 2; this.shadow.renderOrder = 1;
    this.act = act ?? (ACTIONS[who].idle ? "idle" : Object.keys(ACTIONS[who])[0]);
  }
  add(p: THREE.Object3D) { p.add(this.mesh); p.add(this.shadow); return this; }
  at(x: number, y: number, z: number) { this.mesh.position.set(x, y, z); this.ground = y; return this; }
  play(a: string, t0 = 0) { this.act = a; this.t0 = t0; return this; }
  /** 按时间表切动作：[[起始秒, 动作], …] */
  seq(T: number, list: [number, string][]) { let a = list[0][1], t = list[0][0]; for (const [tt, aa] of list) if (T >= tt) { a = aa; t = tt; } this.act = a; this.t0 = t; return this; }
  show(v: boolean) { this.mesh.visible = v; this.shadow.visible = v; return this; }
  tint(c: number, o = 1) { this.mat.color.set(c === 0xffffff ? 0xe2e2e2 : c); this.mat.opacity = o; return this; }
  update(T: number, cam: THREE.Camera) {
    const A = ACTIONS[this.who][this.act] ?? ACTIONS[this.who][Object.keys(ACTIONS[this.who])[0]];
    const n = A.frames.length; const f = this.hold >= 0 ? this.hold : Math.floor(Math.max(0, T - this.t0) * A.fps * this.speed);
    const idx = A.loop ? ((f % n) + n) % n : Math.min(n - 1, f);
    const [w, h] = setUV(this.uv, A.frames[idx]);
    const s = PX * this.k; this.mesh.scale.set(w * s * this.flip, h * s, 1);
    const p = this.mesh.position;
    if (this.billboard) this.mesh.rotation.y = Math.atan2(cam.position.x - p.x, cam.position.z - p.z);
    this.mesh.rotation.z = this.roll; this.mesh.rotation.x = this.tilt;
    const lift = clamp((p.y - this.ground) * 0.25, 0, 0.6);
    this.shadow.position.set(p.x, this.ground + 0.015, p.z); const sh = w * s * 0.85 * (1 - lift); this.shadow.scale.set(sh, sh * 0.42, 1);
  }
}

/** 图集里的静态/循环小图：道具（饭盆、篮子…）与表情符号（爱心、感叹号、灯泡…） */
export class Spr {
  mesh: THREE.Mesh; uv: THREE.BufferAttribute; mat: THREE.MeshBasicMaterial; frames: string[]; fps = 6; billboard = true;
  constructor(name: string, public k = 1) {
    this.frames = FXF[name] ?? [name];
    const g = new THREE.PlaneGeometry(1, 1); this.uv = g.getAttribute("uv") as THREE.BufferAttribute;
    this.mat = new THREE.MeshBasicMaterial({ map: R.atlas, color: 0xe2e2e2, transparent: true, alphaTest: 0.25, side: THREE.DoubleSide, fog: false });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.renderOrder = 7;
  }
  update(T: number, cam: THREE.Camera, scale = 1) {
    const f = this.frames[Math.floor(Math.max(0, T) * this.fps) % this.frames.length];
    const [w, h] = setUV(this.uv, f); const s = PX * this.k * scale;
    this.mesh.scale.set(Math.max(1e-4, w * s), Math.max(1e-4, h * s), 1);
    if (this.billboard) this.mesh.quaternion.copy(cam.quaternion);
    this.mesh.visible = scale > 0.001;
  }
}
