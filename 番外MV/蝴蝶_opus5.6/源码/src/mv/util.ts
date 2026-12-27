import * as THREE from "three";
import { BEAT, BEAT0, C, Motes, TAU, V, clamp, hash, hr, wob, Env, Look } from "./core";
export const memo = <T,>(f: () => T) => { let v: T | undefined; return () => (v ??= f()); };
/** 吸附到拍点（略提前 1 帧切） */
export const sn = (t: number, div = 1) => BEAT0 + Math.round((t - BEAT0) / (BEAT * div)) * BEAT * div - 0.03;
export const beatPh = (t: number) => (t - BEAT0) / BEAT;
type P3 = [number, number, number];
export function look(cam: THREE.PerspectiveCamera, p: P3 | THREE.Vector3, q: P3 | THREE.Vector3, fov = 40, roll = 0, t = 0, shake = 0) {
  const a = Array.isArray(p) ? V(...p) : p, b = Array.isArray(q) ? V(...q) : q;
  cam.position.copy(a);
  if (shake) { cam.position.x += wob(t * 2.2, 1) * shake; cam.position.y += wob(t * 2.6, 5) * shake; }
  cam.fov = fov; cam.up.set(0, 1, 0); cam.lookAt(b); if (roll) cam.rotateZ(roll);
}
export const mix3 = (a: P3, b: P3, k: number): P3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
/** 世界坐标 → 屏幕 uv（体积光用） */
export function toUV(cam: THREE.PerspectiveCamera, p: THREE.Vector3): [number, number] {
  cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const q = p.clone().project(cam);
  return q.z > 1 ? [0.5, 1.4] : [q.x * 0.5 + 0.5, q.y * 0.5 + 0.5];
}
export const sunUV = (cam: THREE.PerspectiveCamera, e: Env) => toUV(cam, cam.position.clone().addScaledVector(e.u.uSun.value, 60));
/** 漂浮微尘 */
export function dust(m: Motes, t: number, c: THREE.Vector3, box: P3, size: number, col: number[], a = 0.8, vy = 0.12, vx = 0.2) {
  const cs = col.map((x) => C(x));
  for (let i = 0; i < m.n; i++) {
    const w = (k: number, s: number, v: number) => { const q = (hash(i * 3.7 + k * 11.3) * s + v * t * (0.5 + hash(i + k)) + s * 900) % s; return q - s / 2; };
    const fl = 0.45 + 0.55 * Math.sin(t * (1 + hash(i) * 2.5) + i);
    m.set(i, c.x + w(1, box[0], vx) + Math.sin(t + i) * 0.1, c.y + w(2, box[1], vy), c.z + w(3, box[2], 0.03), size * hr(i + 9, 0.5, 1.5), cs[i % cs.length], a * fl);
  }
  m.flush();
}
/** 花瓣 / 纸屑 */
export function petals(m: Motes, t: number, c: THREE.Vector3, box: P3, size: number, col: number[], vy = -0.6, vx = 0.8, a = 1) {
  const cs = col.map((x) => C(x));
  for (let i = 0; i < m.n; i++) {
    const w = (k: number, s: number, v: number) => (hash(i * 3.7 + k * 11.3) * s + v * t * (0.6 + 0.8 * hash(i + k)) + s * 900) % s - s / 2;
    m.set(i, c.x + w(1, box[0], vx) + Math.sin(t * 1.8 + i) * 0.25, c.y + w(2, box[1], vy), c.z + w(3, box[2], 0.1), size * hr(i, 0.6, 1.4) * (0.55 + 0.45 * Math.abs(Math.sin(t * 3 + i))), cs[i % cs.length], a, t * (1 + hash(i) * 2) + i);
  }
  m.flush();
}
/** 烟花（闭式），fire: [时刻, x, y, z, 半径, 色] */
export function fireworks(m: Motes, t: number, fire: [number, number, number, number, number, number][]) {
  const per = Math.floor(m.n / fire.length), wh = C(0xffffff);
  let n = 0;
  for (const [t0, x, y, z, r, col] of fire) {
    const d = t - t0, c = C(col);
    for (let i = 0; i < per; i++, n++) {
      if (d < -0.7 || d > 2.6) { m.set(n, 0, -99, 0, 0, c, 0); continue; }
      if (d < 0) { const k = 1 + d / 0.7; m.set(n, x + Math.sin(i) * 0.03, y * k - i * 0.03 * (1 - k * 0.6), z, i < 24 ? 0.16 : 0, c, 0.8 * (1 - i / 24)); continue; }
      const ring = i % 3 === 0 ? 0.55 : 1, th = Math.acos(1 - 2 * ((i + 0.5) / per)), ph = i * 2.399963;
      const e = (1 - Math.exp(-3.2 * d)) * r * ring * (0.92 + 0.12 * hash(i));
      m.set(n, x + Math.sin(th) * Math.cos(ph) * e, y + Math.cos(th) * e - 0.42 * d * d, z + Math.sin(th) * Math.sin(ph) * e, 0.24 * (r / 3) * (1 - d / 2.9), i % 3 === 0 ? wh : c, clamp(1.25 - d / 2.2) * (d > 1 ? 0.55 + 0.45 * Math.sin(t * 40 + i * 9) : 1));
    }
  }
  m.flush();
}
export const applyLook = (e: Env, l: Look, t: number, drift = 0.01) => { e.look(l); e.u.uTime.value = t; e.u.uDrift.value = t * drift; };
export const circle = (r: number, a: number, y = 0) => V(Math.sin(a) * r, y, Math.cos(a) * r);
export { TAU };
