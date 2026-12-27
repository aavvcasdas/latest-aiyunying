import * as THREE from "three";
import { arc, clamp, fract, smooth } from "./math";
import { beatPos, BEAT } from "./timing";
import type { Ctx } from "./stage";

export type Trans = { type: "flash" | "cloud" | "iris" | "ink" | "whip" | "zoom" | "fade"; dur?: number; color?: string };
export type Shot = { t: number; name: string; in?: Trans; run: (c: Ctx) => void };

/** 踩拍跳跃：拍头落地挤压，拍中腾空，含平滑帧间混合 */
export function hop(t: number, off = 0, h = 0.42) {
  const u = fract(beatPos(t) + off);
  let f: number;
  if (u < 0.12) f = 6;
  else if (u < 0.2) f = 0;
  else f = 1 + ((u - 0.2) / 0.8) * 5;
  const lift = arc((u - 0.18) / 0.82) * h;
  const sq = u < 0.16 ? Math.sin((u / 0.16) * Math.PI) : 0;
  return { a: "hop", f, lift, sx: 1 + sq * 0.06, sy: 1 - sq * 0.08, blend: false };
}

/** 左右摇摆舞：每拍两帧，支持平滑帧间过渡 */
export const sway = (t: number, off = 0) => {
  const b = beatPos(t) + off;
  const sq = Math.pow(1 - fract(b), 4);
  return { a: "sway", f: b * 2, sx: 1 + sq * 0.035, sy: 1 - sq * 0.045, rz: Math.sin(b * Math.PI) * 0.06 };
};

/**
 * 节拍同步走路：驱动着色器交替抬脚、3D前后摆步、重心上下起伏与左右轻晃
 * rate=1 为一拍一步（135BPM 下舒适步行），rate>=1.8 为轻快小跑/急行
 */
export const walk = (t: number, off = 0, rate = 1, dir = 0) => {
  const ph = (beatPos(t) * rate + off) * Math.PI;
  const brisk = rate >= 1.8;
  return {
    lift: Math.abs(Math.sin(ph)) * (brisk ? 0.13 : 0.075),
    rz: Math.sin(ph) * (brisk ? 0.055 : 0.042),
    walkP: ph,
    walkA: brisk ? 0.095 : 0.072,
    walkDir: dir,
  };
};

/**
 * 纯函数动作时间轴：在动作切换时自动做 0.13s 平滑混合，并叠加阻尼弹簧回弹（sq）
 * keys: [起止时间, 动作名, 可选帧函数(dt)]
 */
export function clipKeys(
  t: number,
  keys: [number, string, ((dt: number) => number)?][],
  defaultF = 0,
  fadeDur = 0.13,
) {
  let idx = 0;
  for (let i = 0; i < keys.length; i++) if (t >= keys[i][0]) idx = i;
  const [t0, a, fFn] = keys[idx];
  const dt = Math.max(0, t - t0);
  const f = fFn ? fFn(dt) : defaultF;
  // 阻尼回弹：借鉴柔和落地/切动作的微弹手感
  const sq = idx > 0 && dt < 0.85 ? -0.06 * Math.exp(-dt * 7.5) * Math.cos(dt * 19) : 0;
  if (idx > 0 && dt < fadeDur) {
    const [pt0, pa, pfFn] = keys[idx - 1];
    const pf = pfFn ? pfFn(Math.max(0, t - pt0)) : defaultF;
    return { a: pa, f: pf, mixA: a, mixF: f, mixK: smooth(dt / fadeDur), sq };
  }
  return { a, f, sq };
}

export const blinkIdle = (t: number, off = 0, idx = 2) => ((t + off) % 3.3 < 0.13 ? idx : 0);
export const bob = (t: number, off = 0) => Math.sin(t * 2.2 + off) * 0.06;
export const beatsSince = (t: number, t0: number) => (t - t0) / BEAT;
export const appear = (t: number, t0: number, d = 0.35) => clamp((t - t0) / d);
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
