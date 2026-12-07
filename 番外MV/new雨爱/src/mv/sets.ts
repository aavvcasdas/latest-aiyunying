import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mat } from './rig';
import { hash, fishMesh, FISH_COLORS } from './props';

export interface SetGroup {
  g: THREE.Group;
  tick: (t: number) => void;
  /** Trees and lamp posts that falling fish must go around. */
  colliders: { x: number; z: number; r: number }[];
}

const rbox = (w: number, h: number, d: number, c: number, r = 0.15, rough = 0.8) => {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat(c, rough));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
};

function houses(g: THREE.Group, z: number, xs: number[], seed: number, scale = 1) {
  const walls = [0xfde2e4, 0xe2ecf9, 0xfff1d6, 0xdff3e6, 0xeadcf8, 0xffe7d1];
  const roofs = [0xf28b82, 0x7aa7e8, 0xf6b960, 0x7cc79a, 0x9d86d9, 0xe98b6a];
  xs.forEach((x, i) => {
    const k = Math.floor(hash(seed, i) * 6);
    const w = (2.6 + hash(seed, i + 4) * 1.6) * scale;
    const h = (3 + hash(seed, i + 8) * 2.6) * scale;
    const b = rbox(w, h, 2.6 * scale, walls[k], 0.3);
    b.position.set(x, h / 2, z);
    g.add(b);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(w * 0.78, 1.5 * scale, 4), mat(roofs[k], 0.7));
    roof.rotation.y = Math.PI / 4;
    roof.position.set(x, h + 0.7 * scale, z);
    roof.castShadow = true;
    g.add(roof);
    const wm = new THREE.MeshStandardMaterial({ color: 0xfff0b8, emissive: 0xffd878, emissiveIntensity: 0.55, roughness: 0.4 });
    for (let r = 0; r < 2; r++) {
      const win = new THREE.Mesh(new RoundedBoxGeometry(0.6 * scale, 0.8 * scale, 0.1, 2, 0.05), wm);
      win.position.set(x + (r - 0.5) * w * 0.4, h * 0.55, z + 1.31 * scale);
      g.add(win);
    }
    const door = rbox(0.7 * scale, 1.1 * scale, 0.12, roofs[k], 0.1);
    door.position.set(x, 0.55 * scale, z + 1.31 * scale);
    g.add(door);
  });
}

function tree(x: number, z: number, s = 1, c = 0x8ed6a4) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.18 * s, 1.2 * s, 10), mat(0xb98a63));
  trunk.position.y = 0.6 * s;
  trunk.castShadow = true;
  g.add(trunk);
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.9 * s, 18, 14), mat(c, 0.9));
  leaf.position.y = 1.7 * s;
  leaf.castShadow = true;
  g.add(leaf);
  const leaf2 = new THREE.Mesh(new THREE.SphereGeometry(0.6 * s, 16, 12), mat(c, 0.9));
  leaf2.position.set(0.5 * s, 1.4 * s, 0.2 * s);
  g.add(leaf2);
  g.position.set(x, 0, z);
  return g;
}

function lamp(x: number, z: number) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 3.4, 10), mat(0x5a6b8c, 0.4));
  pole.position.y = 1.7;
  pole.castShadow = true;
  g.add(pole);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 10), new THREE.MeshStandardMaterial({ color: 0xfff2b8, emissive: 0xffe08a, emissiveIntensity: 0.9 }));
  bulb.position.y = 3.5;
  g.add(bulb);
  g.position.set(x, 0, z);
  return g;
}

export function buildStreet(): SetGroup & { puddles: THREE.Mesh[] } {
  const g = new THREE.Group();
  const ground = new THREE.Mesh(new THREE.CircleGeometry(70, 56), mat(0xc5d4ee, 0.95));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  g.add(ground);
  const road = new THREE.Mesh(new RoundedBoxGeometry(90, 0.12, 5.4, 2, 0.05), mat(0xe3ebf9, 0.9));
  road.position.set(0, -0.02, 0.5);
  road.receiveShadow = true;
  g.add(road);
  houses(g, -6.5, [-18, -13.5, -9, -4.5, 0, 4.5, 9, 13.5, 18], 3);
  houses(g, -11.5, [-20, -14, -8, -2, 4, 10, 16, 22], 11, 1.3);
  g.add(tree(-7.2, -3.8, 1.1), tree(6.4, -3.8, 1.2, 0x9fd9b0), tree(11.5, -3.8, 1), tree(-13, -3.8, 1.2, 0xa7dfc0));
  g.add(lamp(-4.4, -2.2), lamp(5.6, -2.2), lamp(-11, -2.2));
  const colliders = [
    ...([[-7.2, -3.8, 1.1], [6.4, -3.8, 1.2], [11.5, -3.8, 1], [-13, -3.8, 1.2]] as const).map(([x, z, s]) => ({ x, z, r: s * 1.05 + 0.15 })),
    ...([[-4.4, -2.2], [5.6, -2.2], [-11, -2.2]] as const).map(([x, z]) => ({ x, z, r: 0.35 })),
  ];
  const puddles: THREE.Mesh[] = [];
  const pm = new THREE.MeshStandardMaterial({ color: 0x8cc4ff, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.85 });
  [
    [-3.2, 2.2, 1.1],
    [3.4, 1.4, 1.3],
    [-0.4, 3.4, 0.9],
    [6.6, 3, 1.0],
    [-6.2, 1.6, 1.2],
  ].forEach(([x, z, r]) => {
    const p = new THREE.Mesh(new THREE.CircleGeometry(r, 32), pm);
    p.rotation.x = -Math.PI / 2;
    p.position.set(x, 0.045, z);
    p.scale.set(1, 0.7, 1);
    p.userData.r = r;
    p.receiveShadow = true;
    g.add(p);
    puddles.push(p);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.06, z);
    ring.userData.base = r;
    p.add(ring);
    ring.position.set(0, 0, 0.02);
    ring.rotation.x = 0;
  });
  return {
    g,
    colliders,
    puddles,
    tick(t) {
      puddles.forEach((p, i) => {
        const ring = p.children[0] as THREE.Mesh;
        const f = (t * 0.7 + i * 0.37) % 1;
        const s = (0.2 + f * 0.8) * p.userData.r * 0.85;
        ring.scale.set(s / p.userData.r, s / p.userData.r, 1);
        (ring.material as THREE.MeshBasicMaterial).opacity = (1 - f) * 0.55;
      });
    },
  };
}

export function buildRoom(): SetGroup & { pile: THREE.Mesh[] } {
  const g = new THREE.Group();
  const wallC = 0xfdeee6;
  const floor = rbox(22, 0.3, 14, 0xe7c7a0, 0.1, 0.9);
  floor.position.set(0, -0.15, 0);
  g.add(floor);
  const wz = -3.5;
  const wall = (w: number, h: number, x: number, y: number) => {
    const m = rbox(w, h, 0.3, wallC, 0.05);
    m.position.set(x, y, wz);
    g.add(m);
  };
  wall(8.35, 7.4, -6.475, 3.7);
  wall(8.35, 7.4, 6.475, 3.7);
  wall(4.6, 1.6, 0, 0.8);
  wall(4.6, 3.0, 0, 5.9);
  const sideL = rbox(0.3, 7.4, 14, 0xf9dfd6, 0.05);
  sideL.position.set(-10.7, 3.7, 3.5);
  g.add(sideL);
  const sideR = sideL.clone();
  sideR.position.x = 10.7;
  g.add(sideR);
  // 窗框 + 窗台
  const fm = mat(0xffffff, 0.5);
  const fr = (w: number, h: number, x: number, y: number, z = wz) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.4), fm);
    m.position.set(x, y, z);
    m.castShadow = true;
    g.add(m);
  };
  fr(0.2, 2.8, -2.4, 3.0);
  fr(0.2, 2.8, 2.4, 3.0);
  fr(5.0, 0.2, 0, 4.5);
  fr(0.12, 2.8, 0, 3.0);
  fr(5.0, 0.1, 0, 3.0);
  const sill = rbox(5.4, 0.18, 1.0, 0xffffff, 0.06, 0.5);
  sill.position.set(0, 1.62, wz + 0.1);
  g.add(sill);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.8), new THREE.MeshStandardMaterial({ color: 0xcfe6ff, transparent: true, opacity: 0.14, roughness: 0.05, depthWrite: false }));
  glass.position.set(0, 3.0, wz + 0.02);
  g.add(glass);
  // 窗帘
  for (const s of [-1, 1]) {
    const c = rbox(0.9, 3.8, 0.3, 0xffb5c8, 0.2);
    c.position.set(s * 3.1, 3.2, wz + 0.45);
    g.add(c);
  }
  // 地毯
  const rug = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, 0.04, 40), mat(0xffd2dc, 0.95));
  rug.position.set(0, 0.02, 1.2);
  rug.receiveShadow = true;
  g.add(rug);
  const rug2 = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.05, 40), mat(0xfff0f3, 0.95));
  rug2.position.set(0, 0.025, 1.2);
  g.add(rug2);
  // 书架 / 架子
  const shelf = rbox(3.6, 0.14, 0.7, 0xc99a6a, 0.05);
  shelf.position.set(6.6, 3.6, wz + 0.5);
  g.add(shelf);
  const shelf2 = shelf.clone();
  shelf2.position.y = 2.4;
  g.add(shelf2);
  const shelf3 = shelf.clone();
  shelf3.position.y = 1.2;
  g.add(shelf3);
  // 外面的远景
  houses(g, -16, [-22, -14, -6, 2, 10, 18, 26], 21, 1.5);
  const out = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), mat(0xc5d4ee, 0.95));
  out.rotation.x = -Math.PI / 2;
  out.position.set(0, -0.02, -34);
  g.add(out);
  // 窗外窗台上的小鱼堆
  const pile: THREE.Mesh[] = [];
  for (let i = 0; i < 26; i++) {
    const f = fishMesh(FISH_COLORS[i % FISH_COLORS.length], 0.42);
    const row = Math.floor(i / 9);
    const col = i % 9;
    f.position.set((col - 4) * 0.5 + (row % 2) * 0.25, 1.78 + row * 0.2, wz - 0.18 - row * 0.02 + hash(i, 1) * 0.1);
    f.rotation.set(0, hash(i, 2) * 0.6 - 0.3 + (i % 2 ? Math.PI : 0), hash(i, 3) * 0.8 - 0.4);
    f.visible = false;
    pile.push(f);
    g.add(f);
  }
  return { g, pile, colliders: [], tick() {} };
}

export function buildMeadow(): SetGroup & { puddles: THREE.Mesh[] } {
  const g = new THREE.Group();
  const ground = new THREE.Mesh(new THREE.CircleGeometry(70, 56), mat(0xb9e6ae, 0.95));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  g.add(ground);
  const hillC = [0xa5dd9c, 0x93d48c, 0xb9e6ae, 0x86cc86];
  [
    [-16, -16, 8],
    [-3, -20, 11],
    [14, -17, 9],
    [26, -22, 12],
    [-30, -22, 12],
  ].forEach(([x, z, r], i) => {
    const h = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), mat(hillC[i % 4], 0.95));
    h.scale.y = 0.45;
    h.position.set(x, -1, z);
    h.receiveShadow = true;
    g.add(h);
  });
  const sun = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff1a8 }));
  sun.position.set(-14, 13, -26);
  g.add(sun);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(3.4, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff6c8, transparent: true, opacity: 0.35 }));
  halo.position.copy(sun.position);
  g.add(halo);
  // 花
  const fl = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 8, 6), mat(0xffffff, 0.6), 160);
  const d = new THREE.Object3D();
  const pal = [0xff8fb1, 0xffd84d, 0xffffff, 0xb69cff, 0xff9f6b];
  const c = new THREE.Color();
  for (let i = 0; i < 160; i++) {
    const a = hash(i, 1) * Math.PI * 2;
    const r = 3 + hash(i, 2) * 22;
    d.position.set(Math.cos(a) * r, 0.1, Math.sin(a) * r - 4);
    d.scale.setScalar(0.7 + hash(i, 3) * 0.8);
    d.updateMatrix();
    fl.setMatrixAt(i, d.matrix);
    fl.setColorAt(i, c.set(pal[i % pal.length]));
  }
  g.add(fl);
  g.add(tree(-8, -5, 1.3, 0x8ed6a4), tree(9, -6, 1.5, 0x9fd9b0), tree(15, -3, 1.1), tree(-14, -7, 1.4, 0xa7dfc0));
  // 地上留一点积水
  const pm = new THREE.MeshStandardMaterial({ color: 0xbfe0ff, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.85 });
  const puddles: THREE.Mesh[] = [];
  [
    [-4, 2.4, 1.2],
    [4.6, 1.8, 1.4],
    [0.6, 4.2, 1.0],
  ].forEach(([x, z, r]) => {
    const p = new THREE.Mesh(new THREE.CircleGeometry(r, 32), pm);
    p.rotation.x = -Math.PI / 2;
    p.position.set(x, 0.04, z);
    p.scale.set(1, 0.7, 1);
    g.add(p);
    puddles.push(p);
  });
  const colliders = ([[-8, -5, 1.3], [9, -6, 1.5], [15, -3, 1.1], [-14, -7, 1.4]] as const).map(([x, z, s]) => ({ x, z, r: s * 1.05 + 0.15 }));
  return { g, puddles, colliders, tick() {} };
}
