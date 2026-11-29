import * as THREE from 'three';
import { FONT, Kit, PI, TAU, box, cone, cyl, disc, hit, many, put, rnd, seg, slab, sprite, txt, type Frame, type TxtOpt } from './core';
import { Actor, PixelThing, getAtlas, type CharId } from './cast';
import { PAL, cloud, fireflies, grass, hills, mushroom, paperTree, party, pine, rock, roundTree, shotgun, signpost } from './props';

/* ───────────── 角色 / 道具工厂 ───────────── */
export function actor(k: Kit, id: CharId, size = 1): Actor { const a = new Actor(getAtlas(), id, size); k.actors.push(a); k.root.add(a.holder); return a; }
export function thing(k: Kit, key: string, size = 1): PixelThing { const t = new PixelThing(getAtlas(), key, size); k.faces.push(t); k.root.add(t.holder); return t; }

/* ───────────── 节拍小动作 ───────────── */
export const beatSq = (b: Frame['bt'], amt = 0.05) => b.pulse * amt * (b.down ? 1 : 0.55);
/** 每拍一跳（落地在拍点上） */
export const beatHop = (b: Frame['bt'], h = 0.3) => Math.sin(Math.min(1, b.phase * 1.6) * PI) * h;
/** 镜头在 at 时刻的推拉冲击（返回 fov 减量） */
export const punch = (t: number, at: number, amt = 4, dur = 0.3) => hit(t, at, dur) * amt;

/* ───────────── 字卡 ───────────── */
export function stamp(s: string, h: number, o: TxtOpt = {}) {
  return txt(s, h, { font: FONT.hei, color: '#fff6e0', stroke: '#1a1020', sw: 0.07, rough: true, top: true, shadow: true, ...o });
}
export function brushCard(s: string, h: number, o: TxtOpt = {}) {
  return txt(s, h, { font: FONT.brush, color: '#fff6e0', top: true, shadow: true, ...o });
}

/* ───────────── 场景：夜森林（三维松林 + 萤火） ───────────── */
export interface Forest { fire: (t: number) => void }
export function nightForest(k: Kit, opts: { corridor?: number; depth?: number; seed?: number; fireflies?: number } = {}): Forest {
  const corridor = opts.corridor ?? 2.4, depth = opts.depth ?? 26, seed = opts.seed ?? 1;
  k.add(disc(90, 0x16352c));
  hills(k.root, 0x0f2a24, 8, 55, 1.3);
  // 小径
  const path = put(k.root, slab(2.2, depth + 10, 0x3a2e24, 0.01), 0, 0, -depth / 2 + 5);
  for (let i = 0; i < 14; i++) put(k.root, disc(0.25 + rnd(i) * 0.2, 0x4a3c30, 0.015, 7), (rnd(i * 3 + seed) - 0.5) * 1.4, 0, 4 - i * (depth / 14));
  void path;
  let n = 0;
  for (let i = 0; i < 70; i++) {
    const side = i % 2 ? 1 : -1;
    const x = side * (corridor + 0.9 + rnd(i * 7 + seed) * 10), z = 7 - rnd(i * 3 + seed) * (depth + 12);
    const h = 5 + rnd(i * 11 + seed) * 5;
    const tr = i % 5 === 0 ? roundTree(h * 0.7, 0x2f6b4a, i) : pine(h, i % 3 ? PAL.pine : 0x245a44, PAL.pineD);
    tr.position.set(x, 0, z); tr.rotation.y = rnd(i) * TAU; k.root.add(tr); n++;
  }
  for (let i = 0; i < 8; i++) { const side = i % 2 ? 1 : -1; const m = mushroom(0.22 + rnd(i) * 0.14, i % 3 ? PAL.red : 0xf1c453); m.position.set(side * (corridor - 0.6 + rnd(i * 5) * 0.5), 0, 3 - i * 2.4); k.root.add(m); }
  for (let i = 0; i < 6; i++) { const r = rock(0.3 + rnd(i) * 0.3, 0x3f4a56); r.position.set((i % 2 ? 1 : -1) * (corridor + 0.3), 0, 2 - i * 3.5); k.root.add(r); }
  k.add(grass(90, 14, 0x245a44, seed), 0, 0, -6);
  const ff = party(k.root, opts.fireflies ?? 36, i => sprite('firefly', 0.18 + rnd(i) * 0.14, i % 4 ? 0xcfff8a : 0xffe08a, true));
  return { fire: (t: number) => fireflies(ff, t, 0, -6, 11, 3.5) };
}

/* ───────────── 场景：立体书里的剪纸森林（序章） ───────────── */
export interface PaperForest { trees: THREE.Mesh[]; sign: THREE.Group; sun: THREE.Group; popAll: (t: number, at: number) => void }
export function paperForest(k: Kit, night = false): PaperForest {
  // 书页地面（带页边）
  k.add(slab(60, 60, night ? 0x4a3e5c : 0xf3e6c8, -0.02));
  k.add(box(26, 0.06, 18, night ? 0x5a4e6c : PAL.paper, 0.02), 0, -0.06, -3);
  k.add(box(26.4, 0.02, 18.4, night ? 0x3a3048 : PAL.paperDark, 0), 0, -0.08, -3);
  // 纸小径
  const path = put(k.root, slab(1.6, 24, night ? 0x6a5a4a : 0xd9b98a, 0.012), 0, 0, -2);
  path.rotation.z = 0; void path;
  const cols = night ? ['#2a3a4a', '#1f3040', '#33465a', '#3a5a4a'] : ['#2f7a55', '#235c48', '#55c060', '#3e8a4e'];
  const trees: THREE.Mesh[] = [];
  const spots: [number, number, number][] = [
    [-7.5, -7, 6.5], [-4.5, -7.5, 7], [-1.5, -8, 6], [1.8, -7.6, 7.2], [5, -7.2, 6.4], [8, -7.6, 6.8],
    [-8.5, -4, 5.2], [-5.5, -4.5, 4.8], [-2.8, -4.2, 5.6], [2.6, -4.4, 5], [5.6, -4.2, 5.4], [8.6, -4.4, 4.6],
    [-7, -1, 4], [-4.2, -1.3, 3.6], [4.4, -1.2, 3.8], [7.2, -1.0, 4.2],
    [-6.5, 2.2, 3.2], [6.6, 2.0, 3.4],
  ];
  spots.forEach(([x, z, h], i) => {
    const m = paperTree(h, cols[i % cols.length], i % 4 === 3 ? 'round' : 'pine');
    m.position.set(x, 0, z); k.root.add(m); trees.push(m);
  });
  for (let i = 0; i < 6; i++) { const m = mushroom(0.3 + rnd(i) * 0.15, i % 2 ? PAL.red : 0xffd166); m.position.set([-3.2, -2.2, 2.4, 3.4, -4.6, 4.8][i], 0, [1.6, 2.4, 1.9, 2.6, 0.2, 0.4][i]); k.root.add(m); }
  const sign = k.add(signpost(['？', '？']), 1.9, 0, -0.9, -0.2);
  // 纸太阳 / 纸月 与云
  const sun = k.add(new THREE.Group(), -9, 11, -16);
  put(sun, new THREE.Mesh(new THREE.CircleGeometry(2.2, 32), new THREE.MeshBasicMaterial({ color: night ? 0xfff4cc : 0xffd166, fog: false })));
  if (!night) for (let i = 0; i < 12; i++) { const r = put(sun, box(0.25, 1.0, 0.05, 0xffb347, 0.01), Math.cos(i / 12 * TAU) * 2.9, Math.sin(i / 12 * TAU) * 2.9, 0); r.rotation.z = i / 12 * TAU - PI / 2; }
  put(sun, sprite('glow', 9, night ? 0xfff4cc : 0xffe08a, true, 0.5), 0, 0, -0.2);
  for (let i = 0; i < 4; i++) { const c = cloud(0.9 + rnd(i) * 0.4, night ? 0x8a7aa8 : 0xffffff); c.position.set(-14 + i * 9 + rnd(i * 3) * 3, 8 + rnd(i * 5) * 3, -14 - rnd(i * 7) * 4); c.scale.y *= 0.55; k.root.add(c); }
  return {
    trees, sign, sun,
    popAll(t: number, at: number) {
      trees.forEach((m, i) => { const p = seg(t, at + i * 0.045, at + i * 0.045 + 0.42); m.visible = p > 0; m.rotation.x = (1 - (1 + 2.3 * Math.pow(p - 1, 3) + 1.3 * Math.pow(p - 1, 2))) * -PI / 2; });
      const sp = seg(t, at + 0.7, at + 1.1); sign.visible = sp > 0; sign.rotation.x = (1 - sp) * -PI / 2;
    },
  };
}

/* ───────────── 场景：猎人的树下（智谱打盹，猎枪靠在树上） ───────────── */
export function hunterCamp(k: Kit) {
  const f = nightForest(k, { corridor: 3.2, depth: 20, seed: 7, fireflies: 20 });
  const tree = k.add(roundTree(6.5, 0x2f6b4a, 3), 1.6, 0, -1.8);
  void tree;
  const zai = actor(k, 'zai');
  const gun = k.add(shotgun(), 0.35, 0.12, -0.9); gun.rotation.z = 1.15; gun.rotation.y = 0.3;
  const fire = k.add(new THREE.Group(), -1.8, 0, 0.2);
  for (let i = 0; i < 4; i++) { const l = put(fire, cyl(0.07, 0.08, 0.9, PAL.wood, 6), 0, 0, 0); l.rotation.z = PI / 2 + 0.3; l.rotation.y = i * PI / 4; l.position.y = 0.08; }
  const flame = put(fire, sprite('glow', 1.4, 0xff9a3a, true), 0, 0.5, 0);
  const light = new THREE.PointLight(0xff8a3a, 2.2, 9, 1.6); light.position.set(-1.8, 0.8, 0.2); k.root.add(light);
  const zz = many(3, i => k.add(sprite('zzz', 0.3 + i * 0.12, 0xdfe8ff)));
  return {
    f, zai, gun, flame,
    sleep(t: number, awake = false) {
      f.fire(t);
      flame.scale.setScalar(1.2 + 0.25 * Math.sin(t * 11) + 0.15 * Math.sin(t * 23));
      light.intensity = 2 + 0.5 * Math.sin(t * 13);
      zai.act(awake ? 'alert' : 'doze', t, awake ? t : 0).at(0.9, 0, -1.0);
      zz.forEach((z, i) => { const ph = ((t * 0.4 + i / 3) % 1); z.position.set(1.4 + ph * 0.6 + i * 0.1, 1.7 + ph * 1.1, -0.9); z.material.opacity = awake ? 0 : Math.sin(ph * PI) * 0.9; z.visible = !awake; });
    },
  };
}

/* ───────────── 场景：暗红虚空舞台（副歌字卡用的三人阵列背景） ───────────── */
export function voidStage(k: Kit, color = 0x2a0a1e, floor = 0x1a0612) {
  k.add(disc(60, floor));
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; const p = k.add(cone(0.6, 10 + rnd(i) * 8, color, 4), Math.cos(a) * 18, 0, Math.sin(a) * 18, a); void p; }
  const beams = many(6, i => { const b = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 26), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); b.position.set(-8 + i * 3.2, 8, -8); b.rotation.z = (i % 2 ? 1 : -1) * 0.25; k.root.add(b); return b; });
  return { beams };
}
