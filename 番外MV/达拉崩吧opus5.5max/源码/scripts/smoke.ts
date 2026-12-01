// Node 冒烟测试：在无 WebGL 的环境下搭建世界并跑完全部镜头函数，检查异常与 NaN
import * as THREE from "three";
const stubCtx = () => new Proxy({ canvas: null, measureText: () => ({ width: 10 }), createLinearGradient: () => ({ addColorStop() {} }), createRadialGradient: () => ({ addColorStop() {} }) }, { get: (o: any, k) => (k in o ? o[k] : () => undefined), set: () => true });
(globalThis as any).document = { createElement: (tag: string) => (tag === "canvas" ? { width: 0, height: 0, getContext: () => stubCtx(), toDataURL: () => "" } : {}), fonts: { add() {} } };
(globalThis as any).window = globalThis;
(globalThis as any).self = globalThis;

async function main() {
  const { buildWorld } = await import("../src/mv/world");
  const { Ctx, ACTORS } = await import("../src/mv/engine");
  const { Billboard, animKey } = await import("../src/mv/atlas");
  const { SHOT_FX } = await import("../src/mv/shots");
  const { SHOTS, DUR, LYRICS, shotAt, lyricAt, charTimes } = await import("../src/mv/timeline");
  const { freshHud } = await import("../src/mv/hud");
  const world = buildWorld();
  const ctx = new Ctx();
  ctx.world = world;
  ctx.camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 500);
  const tex = new THREE.Texture();
  for (const n of ACTORS) ctx.actors[n] = new Billboard(tex, animKey(n, "idle", 0));
  for (let i = 0; i < 10; i++) ctx.fx.push(new Billboard(tex, "fx_exclaim", 0.6));
  for (let i = 0; i < 4; i++) ctx.lights.push(new THREE.PointLight());
  // 覆盖检查：每镜都有函数、时间连续
  let prevEnd = 0;
  for (const s of SHOTS) {
    if (!SHOT_FX[s.id]) throw new Error(`missing fx for ${s.id}`);
    if (Math.abs(s.t0 - prevEnd) > 1e-6) throw new Error(`gap/overlap at ${s.id}: ${prevEnd} -> ${s.t0}`);
    if (s.t1 <= s.t0) throw new Error(`bad range ${s.id}`);
    prevEnd = s.t1;
  }
  if (Math.abs(prevEnd - DUR) > 1e-6) throw new Error(`last shot ends at ${prevEnd}, expected ${DUR}`);
  // 歌词覆盖：每句歌词都被某镜引用
  for (const l of LYRICS) {
    const owner = SHOTS.find((s) => s.lyrics.includes(l.i));
    if (!owner) throw new Error(`lyric ${l.i} not covered`);
    const sh = shotAt(l.t0);
    if (sh.id !== owner.id) throw new Error(`lyric ${l.i} starts inside ${sh.id} but owned by ${owner.id}`);
    const ct = charTimes(l);
    if (ct.some((x) => !Number.isFinite(x))) throw new Error(`bad char times ${l.i}`);
  }
  let frames = 0;
  const bad: string[] = [];
  for (let t = 0; t <= DUR + 1e-9; t += 1 / 24) {
    const s = shotAt(t);
    const u = (t - s.t0) / (s.t1 - s.t0);
    ctx.t = t;
    ctx.hud = freshHud();
    ctx.fxUsed = 0;
    ctx.lightsUsed = 0;
    ctx.shakeAmt = 0;
    ctx.roll = 0;
    try {
      SHOT_FX[s.id](ctx, Math.min(1, Math.max(0, u)), t - s.t0, t);
    } catch (e) {
      bad.push(`${s.id} t=${t.toFixed(2)}: ${(e as Error).stack?.split("\n").slice(0, 3).join(" | ")}`);
      if (bad.length > 10) break;
      continue;
    }
    const cp = ctx.camPos, cl = ctx.camLook;
    if (![cp.x, cp.y, cp.z, cl.x, cl.y, cl.z, ctx.fovV].every(Number.isFinite)) bad.push(`${s.id} t=${t.toFixed(2)}: camera NaN`);
    if (cp.distanceTo(cl) < 0.05) bad.push(`${s.id} t=${t.toFixed(2)}: camera at lookAt`);
    for (const n of ACTORS) {
      const b = ctx.actors[n];
      if (b.group.visible && ![b.group.position.x, b.group.position.y, b.group.position.z].every(Number.isFinite)) bad.push(`${s.id} t=${t.toFixed(2)}: actor ${n} NaN`);
    }
    lyricAt(t);
    frames++;
  }
  console.log(`frames tested: ${frames}, shots: ${SHOTS.length}, world children: ${world.root.children.length}`);
  if (bad.length) {
    console.log("PROBLEMS:\n" + bad.join("\n"));
    process.exit(1);
  }
  console.log("smoke OK");
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
