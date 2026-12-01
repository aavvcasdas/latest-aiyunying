import * as THREE from "three";
import { SPRITES } from "./atlasData";
import { rng } from "./timeline";
import {
  afternoonTeaTable,
  at,
  balloonBig,
  bat,
  box,
  cage,
  chest,
  cloud,
  coin,
  cone,
  crown,
  cyl,
  flag,
  glow,
  ground,
  groundRect,
  group,
  heart,
  horse,
  house,
  marketStall,
  mat,
  pedestal,
  pointsCloud,
  propCards,
  propEggTart,
  propMarathon,
  propSoda,
  propViolin,
  puff,
  rainbowArch,
  rbox,
  riceBowl,
  shockRing,
  signBoard,
  slashArc,
  slime,
  sphere,
  spotCone,
  stars,
  sword,
  tablet,
  tarotCardV2,
  textPlane,
  textTexture,
  torus,
  trainingDummy,
  tree,
  windmill,
} from "./kit";

export type HorseRig = ReturnType<typeof horse>;
export type Puff = ReturnType<typeof puff>;
export type PointsRig = ReturnType<typeof pointsCloud>;
export type BatRig = ReturnType<typeof bat>;

export const HERO_NAME = "达拉崩吧斑得贝迪卜多比鲁翁";
export const DRAGON_NAME = "昆图库塔卡提考特苏瓦西拉松";

export interface World {
  root: THREE.Group;
  sets: Record<string, THREE.Group>;
  sky: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  toybox: {
    group: THREE.Group;
    lid: THREE.Group;
    walls: THREE.Group;
    deskBook: THREE.Group;
    bookCoverPivot: THREE.Group;
    bookPortal: THREE.Mesh;
    bookRings: THREE.Mesh[];
    deskProps: THREE.Group;
    coinsPile: THREE.Group;
  };
  studio: { group: THREE.Group; floorMat: THREE.MeshStandardMaterial; shapes: THREE.Mesh[] };
  castle: {
    group: THREE.Group;
    groundDisc: THREE.Mesh;
    towers: THREE.Group[];
    flags: THREE.Mesh[];
    clouds: THREE.Group[];
    fires: THREE.Mesh[];
    impactFires: THREE.Mesh[];
    fireballs: THREE.Group[];
    beam: THREE.Mesh;
    cage: THREE.Group;
    poof: Puff;
    smoke: Puff[];
    teaTable: THREE.Group;
    stalls: THREE.Group[];
    tarts: THREE.Group[];
    rationTable: THREE.Group;
    dummy: THREE.Group;
    arenaSlimes: THREE.Group[];
    windmillBlades: THREE.Group;
    petals: PointsRig;
    sign: THREE.Group;
    crown: THREE.Group;
  };
  throne: {
    group: THREE.Group;
    tiles: THREE.Mesh[];
    tileMats: THREE.MeshStandardMaterial[];
    balloons: THREE.Group[];
    confetti: PointsRig;
    quill: THREE.Group;
    chandelier: THREE.Group;
    spot: THREE.Mesh;
  };
  dream: {
    group: THREE.Group;
    altar: THREE.Group;
    altarSword: THREE.Group;
    mountain: THREE.Group;
    peakFlag: THREE.Group;
    forest: THREE.Group;
    fireflies: PointsRig;
    reunion: THREE.Group;
    bigHeart: THREE.Group;
    sparkles: PointsRig;
    spot: THREE.Mesh;
    tarotGroup: THREE.Group;
    tarotCards: THREE.Group[];
  };
  map: { group: THREE.Group; dots: THREE.Mesh[]; pins: THREE.Group[]; curve: THREE.CatmullRomCurve3; stamp: THREE.Group };
  plains: { group: THREE.Group; slimes: THREE.Group[]; bats: BatRig[]; beam: THREE.Mesh; sparkles: PointsRig; dust: Puff[] };
  village: { group: THREE.Group; blades: THREE.Group; chests: ReturnType<typeof chest>[]; loot: THREE.Group[]; flowers: THREE.InstancedMesh };
  snow: { group: THREE.Group; snow: PointsRig; streaks: THREE.Mesh[] };
  moon: { group: THREE.Group; moon: THREE.Mesh; crescent: THREE.Group; beam: THREE.Mesh; path: THREE.Mesh; light: THREE.SpotLight; mouth: THREE.Vector3 };
  cave: {
    group: THREE.Group;
    eyes: THREE.Mesh[];
    scales: THREE.Mesh[];
    scaleMats: THREE.MeshStandardMaterial[];
    tablets: THREE.Mesh[];
    props: THREE.Group[];
    flame: PointsRig;
    burn: Puff[];
    goldLight: THREE.PointLight;
    cageObj: THREE.Group;
    emberPts: PointsRig;
  };
  props: {
    horse: HorseRig;
    sword: THREE.Group;
    slashes: THREE.Group[];
    coins: THREE.Group[];
    hearts: THREE.Group[];
    puffs: Puff[];
    rings: THREE.Mesh[];
    orbs: THREE.Mesh[];
    bats: BatRig[];
  };
}

function skyDome() {
  const m = new THREE.ShaderMaterial({
    uniforms: { top: { value: new THREE.Color(0x5aa6f8) }, bottom: { value: new THREE.Color(0xd2ebff) } },
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = normalize(vP).y; float k = smoothstep(-0.15, 0.6, h); gl_FragColor = vec4(mix(bottom, top, k), 1.0); }`,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(380, 24, 16), m);
  s.renderOrder = -10;
  return s;
}

function checkerTexture(a: string, b: string, n = 8) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const s = 256 / n;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      g.fillStyle = (x + y) % 2 ? a : b;
      g.fillRect(x * s, y * s, s, s);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter;
  return t;
}

function stainedGlass() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256;
  const g = c.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, "#ffb3c7");
  grd.addColorStop(0.45, "#9fd0ff");
  grd.addColorStop(1, "#ffe08a");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 256);
  g.strokeStyle = "#3a2a40";
  g.lineWidth = 6;
  for (let i = 1; i < 4; i++) {
    g.beginPath();
    g.moveTo(i * 32, 0);
    g.lineTo(i * 32, 256);
    g.stroke();
  }
  for (let i = 1; i < 6; i++) {
    g.beginPath();
    g.moveTo(0, i * 44);
    g.lineTo(128, i * 44);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ── 1. 书桌魔导书 + 立体书箱 ────────────────────────────────────────────────
function buildToybox() {
  const g = new THREE.Group();
  const table = groundRect(400, 400, 0x6c462c, mat(0x6c462c, { roughness: 0.95 }));
  table.position.y = -4.02;
  g.add(table);

  const deskBook = new THREE.Group();
  const pagesBase = rbox(11, 1.0, 14, 0xf6ebd2, 0.18);
  pagesBase.position.set(0, 0.5, 0);
  const backSpine = rbox(11.4, 0.25, 14.4, 0x8f1d28, 0.08);
  backSpine.position.set(0, 0.05, 0);
  const bookPortal = new THREE.Mesh(new THREE.CircleGeometry(3.6, 40), glow(0xffc24a, 1.25, { side: THREE.DoubleSide }));
  bookPortal.rotation.x = -Math.PI / 2;
  bookPortal.position.set(0, 1.04, 0);
  bookPortal.scale.setScalar(0.001);
  const bookRings: THREE.Mesh[] = [];
  [2.2, 3.1, 4.0].forEach((r, i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.07, 8, 64), glow(i === 1 ? 0x9fd8ff : 0xffd36b, 1.6));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 1.12 + i * 0.06, 0);
    ring.visible = false;
    bookRings.push(ring);
  });
  const bookCoverPivot = new THREE.Group();
  bookCoverPivot.position.set(-5.6, 1.05, 0);
  const frontCover = rbox(11.4, 0.32, 14.4, 0xa8202d, 0.12);
  frontCover.position.set(5.6, 0.16, 0);
  const goldBorder = rbox(9.8, 0.36, 12.6, 0xd4a23a, 0.08);
  goldBorder.position.set(5.6, 0.17, 0);
  const innerRed = rbox(9.2, 0.38, 12.0, 0x991b27, 0.08);
  innerRed.position.set(5.6, 0.18, 0);
  const bookTitle = textPlane("达拉崩吧", 8.5, { w: 512, h: 180, size: 118, color: "#ffd166", stroke: "#3a0b0e", strokeW: 14 });
  bookTitle.rotation.x = -Math.PI / 2;
  bookTitle.position.set(5.6, 0.4, -1.2);
  const bookSub = textPlane("▶ START QUEST", 6.8, { w: 512, h: 120, size: 68, color: "#ffffff", stroke: "#1c080a", strokeW: 10 });
  bookSub.rotation.x = -Math.PI / 2;
  bookSub.position.set(5.6, 0.4, 3.2);
  bookCoverPivot.add(frontCover, goldBorder, innerRed, bookTitle, bookSub);
  deskBook.add(backSpine, pagesBase, bookPortal, ...bookRings, bookCoverPivot);
  deskBook.position.set(2.2, -3.98, -1.5);
  g.add(deskBook);

  const deskProps = new THREE.Group();
  const bowl = riceBowl(2.2);
  bowl.position.set(-9.2, -3.98, -3.2);
  const potionR = group(at(sphere(0.85, 0xff4d6d, glow(0xff4d6d, 0.35)), 0, 0.85, 0), at(cyl(0.32, 0.32, 0.6, 0xf8f9fa), 0, 1.75, 0));
  potionR.position.set(11.5, -3.98, -4.5);
  const potionB = group(at(sphere(0.7, 0x4dabf7, glow(0x4dabf7, 0.35)), 0, 0.7, 0), at(cyl(0.26, 0.26, 0.5, 0xf8f9fa), 0, 1.45, 0));
  potionB.position.set(13.4, -3.98, -3.2);
  const coinsPile = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const c = coin();
    c.scale.setScalar(1.35);
    c.position.set(10.5 + (i % 3) * 1.0, -3.9 + Math.floor(i / 3) * 0.16, 2.2 + (i % 2) * 0.9);
    coinsPile.add(c);
  }
  deskProps.add(bowl, potionR, potionB, coinsPile);
  g.add(deskProps);

  const walls = new THREE.Group();
  const wood = mat(0xc99a5b, { roughness: 0.8 });
  const W = 46;
  const H = 7;
  walls.add(at(rbox(W, H, 1.2, 0xc99a5b, 0.2, wood), 0, H / 2 - 4, -W / 2));
  walls.add(at(rbox(W, H, 1.2, 0xc99a5b, 0.2, wood), 0, H / 2 - 4, W / 2));
  walls.add(at(rbox(1.2, H, W, 0xc99a5b, 0.2, wood), -W / 2, H / 2 - 4, 0));
  walls.add(at(rbox(1.2, H, W, 0xc99a5b, 0.2, wood), W / 2, H / 2 - 4, 0));
  walls.add(at(box(W, 0.6, W, 0xb3864a), 0, -3.7, 0));
  const lid = new THREE.Group();
  lid.position.set(0, H - 4, -W / 2);
  const top = rbox(W + 1, 0.8, W + 1, 0xd9ad6a, 0.25, mat(0xd9ad6a));
  top.position.set(0, 0.4, W / 2);
  lid.add(top);
  g.add(walls, lid);
  return { group: g, lid, walls, deskBook, bookCoverPivot, bookPortal, bookRings, deskProps, coinsPile };
}

// ── 2. 角色亮相摄影棚（纯色天穹 + 圆台 + 漂浮几何体）──────────────────────────
function buildStudio() {
  const g = new THREE.Group();
  const floorMat = mat(0x3a6fe0, { roughness: 0.85 });
  g.add(ground(18, 0x3a6fe0, floorMat));
  const ringA = new THREE.Mesh(
    new THREE.RingGeometry(1.25, 1.42, 64),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false }),
  );
  ringA.rotation.x = -Math.PI / 2;
  ringA.position.y = 0.012;
  const ringB = new THREE.Mesh(
    new THREE.RingGeometry(2.5, 2.58, 64),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false }),
  );
  ringB.rotation.x = -Math.PI / 2;
  ringB.position.y = 0.012;
  g.add(ringA, ringB);
  const shapes: THREE.Mesh[] = [];
  const rand = rng(53);
  for (let i = 0; i < 16; i++) {
    const geo =
      i % 3 === 0 ? new THREE.OctahedronGeometry(0.3) : i % 3 === 1 ? new THREE.TetrahedronGeometry(0.34) : new THREE.IcosahedronGeometry(0.26);
    const m = new THREE.Mesh(geo, glow(0xffffff, 0.45));
    const x = (rand() - 0.5) * 11;
    const y = 0.7 + rand() * 3.6;
    const z = -2.4 - rand() * 5;
    m.position.set(x, y, z);
    m.userData.baseY = y;
    shapes.push(m);
    g.add(m);
  }
  return { group: g, floorMat, shapes };
}

// ── 3. 王城 ────────────────────────────────────────────────────────────────
function buildCastle() {
  const g = new THREE.Group();
  const rand = rng(7);
  const groundDisc = ground(95, 0x74c365);
  g.add(groundDisc);
  g.add(at(box(12, 0.05, 24, 0xdccbb1), 0, 0.025, 25));

  const rb = rainbowArch(22);
  rb.position.set(0, 1, -12);
  g.add(rb);
  const castleWm = windmill();
  castleWm.group.scale.setScalar(0.85);
  castleWm.group.position.set(-19, 0, -7);
  g.add(castleWm.group);

  const cream = 0xf4e6ce;
  const coral = 0xe86b74;
  g.add(at(rbox(9.4, 9.2, 9, cream, 0.3), 0, 4.6, 0));

  const towers: THREE.Group[] = [];
  const flags: THREE.Mesh[] = [];
  const mkTower = (x: number, z: number, r: number, h: number, roofH: number) => {
    const t = new THREE.Group();
    t.add(at(cyl(r, r * 1.08, h, cream), 0, h / 2, 0));
    t.add(at(cone(r * 1.35, roofH, coral), 0, h + roofH / 2, 0));
    t.add(at(rbox(r * 0.5, r * 0.7, 0.1, 0x3a5f8a, 0.05, glow(0x9fd0ff, 0.25)), 0, h * 0.65, r * 1.02));
    const f = flag(0xffd166);
    f.group.position.set(0, h + roofH, 0);
    t.add(f.group);
    flags.push(f.cloth);
    t.position.set(x, 0, z);
    g.add(t);
    towers.push(t);
  };
  mkTower(0, -1, 2.05, 16.2, 3.3);
  for (const [x, z] of [
    [-5.6, -5.5],
    [5.6, -5.5],
    [-5.6, 5.5],
    [5.6, 5.5],
    [-9.2, -1.5],
    [9.2, -1.5],
  ]) {
    mkTower(x, z, 1.45, 11, 2.6);
  }

  // 皇室大露台（正前方无立柱）
  g.add(at(rbox(6.8, 0.45, 3.0, 0xfff3dc, 0.12), 0, 5.6, 5.8));
  g.add(at(rbox(2.4, 1.1, 0.1, 0xc0392b, 0.04), 0, 4.9, 7.28));
  for (const sx of [-2.85, 2.85]) {
    g.add(at(rbox(0.9, 0.45, 0.6, 0x8a5a3b, 0.06), sx, 6.05, 7.0));
    g.add(at(sphere(0.28, 0xff85a2), sx - 0.2, 6.4, 7.0));
    g.add(at(sphere(0.28, 0xffd166), sx + 0.2, 6.4, 7.0));
  }
  const teaTable = afternoonTeaTable();
  teaTable.position.set(-2.35, 5.83, 5.45);
  teaTable.visible = false;
  g.add(teaTable);
  const rose = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), glow(0xff9ac2, 0.5));
  rose.position.set(0, 8.2, 4.54);
  g.add(rose);
  g.add(at(torus(1.55, 0.12, 0xd8b45a), 0, 8.2, 4.56));

  // 城墙与城门
  const wallC = 0xe9dcc3;
  g.add(at(rbox(30, 3, 1.6, wallC, 0.15), 0, 1.5, -14), at(rbox(1.6, 3, 30, wallC, 0.15), -14, 1.5, 0), at(rbox(1.6, 3, 30, wallC, 0.15), 14, 1.5, 0));
  g.add(at(rbox(11, 3, 1.6, wallC, 0.15), -9.5, 1.5, 14), at(rbox(11, 3, 1.6, wallC, 0.15), 9.5, 1.5, 14));
  for (const x of [-3.8, 3.8]) g.add(at(cyl(1.15, 1.25, 5.5, cream), x, 2.75, 14), at(cone(1.55, 2, coral), x, 6.5, 14));
  g.add(at(rbox(6.4, 1.2, 1.6, cream, 0.2), 0, 4.6, 14));

  // 集市货摊 + 蛋挞
  const stalls: THREE.Group[] = [];
  const stallData: [string, number, THREE.ColorRepresentation][] = [
    ["蛋挞铺", -8.2, 0xe86b74],
    ["药水屋", 0, 0x4a90e2],
    ["铁匠铺", 8.2, 0x50b86c],
  ];
  stallData.forEach(([sname, sx, scol]) => {
    const st = marketStall(sname, scol);
    st.position.set(sx, 0, 17.6);
    st.visible = false;
    g.add(st);
    stalls.push(st);
  });
  const tarts: THREE.Group[] = [];
  [-9.0, -8.2, -7.4].forEach((x) => {
    const tt = propEggTart();
    tt.scale.setScalar(0.3);
    tt.position.set(x, 1.12, 18.0);
    tt.visible = false;
    g.add(tt);
    tarts.push(tt);
  });
  const rationTable = new THREE.Group();
  rationTable.add(at(rbox(2.6, 0.9, 1.2, 0x8a5a3b, 0.08), 0, 0.45, 0));
  const bigBowl = riceBowl(1.5);
  bigBowl.position.set(0, 0.9, 0);
  rationTable.add(bigBowl);
  rationTable.position.set(4.4, 0, 19.2);
  rationTable.visible = false;
  g.add(rationTable);

  const dummy = trainingDummy();
  dummy.position.set(4.8, 0, 21.2);
  dummy.visible = false;
  g.add(dummy);
  const arenaSlimes: THREE.Group[] = [];
  [0x74c0fc, 0x69db7c, 0xff8787].forEach((col, i) => {
    const sl = slime(col);
    sl.position.set([2.4, 4.0, 5.6][i], 0, [21.8, 22.5, 21.8][i]);
    sl.visible = false;
    g.add(sl);
    arenaSlimes.push(sl);
  });

  // 民居（全部远离城前广场与大道）
  const palette = [0xfff1d6, 0xffd9c9, 0xd9ecff, 0xfff6b3, 0xe8d5ff];
  const roofs = [0xe8737a, 0xd9534f, 0x6c8ebf, 0xf0a04b, 0x8a6bbf];
  const hp: [number, number][] = [
    [-10, -9],
    [10, -9],
    [-10.5, 2],
    [10.5, 2],
    [-10, 9],
    [10, 9],
    [-17, 19],
    [17, 19],
    [-18, 26],
    [18, 26],
    [-18, 5],
    [18, -2],
    [-20, -12],
    [21, -14],
    [-16, 32],
  ];
  const fires: THREE.Mesh[] = [];
  hp.forEach(([x, z], i) => {
    const h = house(palette[i % 5], roofs[i % 5], 0.9 + rand() * 0.3);
    h.position.set(x, 0, z);
    h.rotation.y = rand() * Math.PI * 2;
    g.add(h);
    if (i < 8) {
      const f = cone(0.9, 1.6, 0xff7a2f, glow(0xff7a2f, 1.4));
      f.position.set(x, 2.9, z);
      f.visible = false;
      fires.push(f);
      g.add(f);
    }
  });
  const impactFires: THREE.Mesh[] = [];
  [
    [-8.2, 16.6],
    [8.2, 16.6],
    [-11.5, 15.2],
    [11.5, 15.2],
  ].forEach(([x, z]) => {
    const f = cone(0.95, 1.7, 0xff7a2f, glow(0xff7a2f, 1.5));
    f.position.set(x, 0.85, z);
    f.visible = false;
    impactFires.push(f);
    g.add(f);
  });

  for (let i = 0; i < 26; i++) {
    const a = rand() * Math.PI * 2;
    const r = 23 + rand() * 28;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (Math.abs(x) < 15 && z > 10) continue;
    const t = tree("round", 0.9 + rand() * 0.8);
    t.position.set(x, 0, z);
    g.add(t);
  }
  const sign = signBoard(["勇者招募", "悬赏 999 G"]);
  sign.position.set(11.2, 0, 22.0);
  sign.rotation.y = -0.35;
  g.add(sign);

  const clouds: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) {
    const c = cloud(1.5 + rand() * 1.4);
    const a = (i / 8) * Math.PI * 2 + rand();
    c.position.set(Math.cos(a) * (28 + rand() * 18), 18 + rand() * 8, Math.sin(a) * (28 + rand() * 18));
    g.add(c);
    clouds.push(c);
  }
  const sun = sphere(3.2, 0xffe8a3, glow(0xffe8a3, 1.4), 16);
  sun.position.set(-45, 42, -70);
  sun.castShadow = false;
  g.add(sun);

  const fireballs: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const fb = group(sphere(0.6, 0xff7a2f, glow(0xff7a2f, 1.8), 12), at(sphere(0.35, 0xffd166, glow(0xffd166, 1.5), 10), 0, 0.6, 0));
    fb.visible = false;
    g.add(fb);
    fireballs.push(fb);
  }
  const beam = spotCone(3.0, 34, 0xfff1b8, 0.13);
  beam.position.set(-1, 17, 24);
  beam.visible = false;
  g.add(beam);
  const cg = cage(1.08, 2.35);
  cg.visible = false;
  g.add(cg);
  const poof = puff(0xffffff, 9, 3);
  g.add(poof.group);
  const smoke: Puff[] = [];
  for (let i = 0; i < 3; i++) {
    const s = puff(0x4a4a55, 6, 11 + i);
    g.add(s.group);
    smoke.push(s);
  }
  const petals = pointsCloud(180, [24, 14, 20], 0xff9ebb, 0.24, 19, 0.9);
  petals.points.visible = false;
  g.add(petals.points);
  const cr = crown();
  g.add(cr);

  return {
    group: g,
    groundDisc,
    towers,
    flags,
    clouds,
    fires,
    impactFires,
    fireballs,
    beam,
    cage: cg,
    poof,
    smoke,
    teaTable,
    stalls,
    tarts,
    rationTable,
    dummy,
    arenaSlimes,
    windmillBlades: castleWm.blades,
    petals,
    sign,
    crown: cr,
  };
}

// ── 4. 王座厅 ───────────────────────────────────────────────────────────────
function buildThrone() {
  const g = new THREE.Group();
  const floorTex = checkerTexture("#f3e9d8", "#cdb79a", 8);
  floorTex.repeat.set(4, 5);
  const floor = groundRect(26, 32, 0xffffff, new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.65 }));
  floor.position.z = -2;
  g.add(floor);
  const wallC = 0xe4d3c0;
  g.add(at(rbox(26, 14, 1, wallC, 0.1), 0, 7, -15), at(rbox(1, 14, 32, wallC, 0.1), -13, 7, -2), at(rbox(1, 14, 32, wallC, 0.1), 13, 7, -2));
  for (const x of [-9.5, 9.5]) {
    for (const z of [-9, -2, 5]) g.add(at(cyl(0.7, 0.8, 13, 0xf3e9d8), x, 6.5, z), at(cyl(1.0, 0.8, 0.5, 0xd8b45a), x, 0.25, z));
  }
  const glass = stainedGlass();
  for (const x of [-6.5, 0, 6.5]) {
    const w = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 7),
      new THREE.MeshStandardMaterial({ map: glass, emissive: 0xffffff, emissiveMap: glass, emissiveIntensity: 0.6, roughness: 1 }),
    );
    w.position.set(x, 8, -14.45);
    g.add(w);
    g.add(at(torus(1.6, 0.12, 0xd8b45a), x, 11.6, -14.4));
  }
  g.add(at(rbox(8, 0.6, 5.2, 0xd8b45a, 0.15), 0, 0.3, -10.5), at(rbox(6, 0.5, 4.2, 0xc0392b, 0.1), 0, 0.85, -10.5));
  g.add(at(rbox(2.2, 1.0, 1.2, 0xc0392b, 0.2), 0, 1.6, -12.0), at(rbox(2.4, 3.4, 0.5, 0xd8b45a, 0.2), 0, 2.9, -12.7), at(rbox(1.9, 2.9, 0.2, 0xc0392b, 0.1), 0, 2.9, -12.4));
  g.add(at(sphere(0.3, 0xffd166, glow(0xffd166, 0.6)), -1.0, 4.7, -12.7), at(sphere(0.3, 0xffd166, glow(0xffd166, 0.6)), 1.0, 4.7, -12.7));
  g.add(at(box(3.2, 0.05, 26, 0xc0392b), 0, 0.025, 1));

  const chandelier = new THREE.Group();
  const ringC = torus(2.2, 0.12, 0xd8b45a);
  ringC.rotation.x = Math.PI / 2;
  chandelier.add(ringC);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    chandelier.add(at(sphere(0.22, 0xffe9a8, glow(0xffe9a8, 1.1), 10), Math.cos(a) * 2.2, -0.25, Math.sin(a) * 2.2));
  }
  chandelier.position.set(0, 12.6, -3);
  g.add(chandelier);

  g.add(at(rbox(1.5, 0.9, 0.9, 0x8a5a3b, 0.1), -7.0, 0.45, -7.8));
  const quill = group(at(cyl(0.03, 0.03, 0.9, 0xffffff, undefined, 8), 0, 0.45, 0), at(cone(0.12, 0.5, 0xffffff), 0, 0.95, 0));
  quill.position.set(-7.0, 0.9, -7.8);
  quill.rotation.z = -0.3;
  g.add(quill);

  const spot = spotCone(1.7, 9, 0xfff2c8, 0.15);
  spot.position.set(0, 4.5, -1);
  spot.visible = false;
  g.add(spot);

  const tiles: THREE.Mesh[] = [];
  const tileMats: THREE.MeshStandardMaterial[] = [];
  const balloons: THREE.Group[] = [];
  const bCols = [0xe63946, 0xf4a261, 0xe9c46a, 0x2a9d8f, 0x4dabf7, 0x9b5de5, 0xf15bb5];
  Array.from(HERO_NAME).forEach((ch, idx) => {
    const t = tablet(ch, 1.15, 1.15, 0.3, "#fff4dc", "#1f2f6b");
    t.visible = false;
    g.add(t);
    tiles.push(t);
    tileMats.push(...(t.material as THREE.MeshStandardMaterial[]));
    const bl = balloonBig(ch, bCols[idx % bCols.length]);
    g.add(bl);
    balloons.push(bl);
  });
  const confetti = pointsCloud(260, [20, 12, 24], 0xffd166, 0.28, 21, 0.95);
  confetti.points.position.set(0, 0, -3);
  confetti.points.visible = false;
  g.add(confetti.points);
  return { group: g, tiles, tileMats, balloons, confetti, quill, chandelier, spot };
}

// ── 5. 立誓幻境 + 塔罗 ─────────────────────────────────────────────────────
function buildDream(img?: CanvasImageSource | null) {
  const g = new THREE.Group();
  g.add(ground(60, 0x111a3c, mat(0x111a3c, { roughness: 1 })));
  g.add(stars(500, 200, 5));
  const spot = spotCone(5, 16, 0xcfe0ff, 0.1);
  spot.position.set(0, 8, 0);
  g.add(spot);

  const altar = new THREE.Group();
  altar.add(pedestal(1.3, 0x5c6b94));
  const altarSword = sword(1.4);
  altarSword.position.set(0, 1.55, 0);
  altar.add(altarSword);
  // 石柱只放在祭坛后半圈，前方留给角色站位，绝不遮挡
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * 1.05 + (i / 6) * Math.PI * 0.9;
    altar.add(at(cyl(0.28, 0.32, 0.7 + (i % 2) * 0.5, 0x3c4a73), Math.cos(a) * 4.6, 0.35, Math.sin(a) * 4.6));
  }
  g.add(altar);

  const mountain = new THREE.Group();
  mountain.add(at(cone(7.2, 16.5, 0x7f95b8, undefined, 9), 0, 8.25, 0), at(cone(2.8, 5.4, 0xeef4ff, undefined, 9), 0, 14.1, 0));
  for (let i = 0; i <= 18; i++) {
    const p = i / 18;
    const a = p * 4.2 + 0.4;
    const r = 7.2 * (1 - p * 0.85) + 0.95;
    const step = rbox(1.1, 0.25, 1.1, 0xd8c3a5, 0.08);
    step.position.set(Math.cos(a) * r, p * 15.2 + 0.12, Math.sin(a) * r);
    step.rotation.y = -a;
    mountain.add(step);
  }
  const pf = flag(0xe63946);
  pf.group.position.set(0, 16.6, 0);
  pf.group.visible = false;
  mountain.add(pf.group);
  g.add(mountain);

  const forest = new THREE.Group();
  const inst = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 3.2, 8), mat(0x1f4a3a, { roughness: 1 }), 220);
  inst.castShadow = true;
  inst.receiveShadow = true;
  const d = new THREE.Object3D();
  const rand = rng(99);
  let n = 0;
  while (n < 220) {
    const x = (rand() - 0.5) * 60;
    const z = (rand() - 0.5) * 70;
    if (Math.abs(x) < 2.3) continue;
    if (x > -5.4 && x < 9 && Math.abs(z) < 18) continue;
    const s = 0.9 + rand() * 1.4;
    d.position.set(x, 1.6 * s, z);
    d.scale.set(s, s, s);
    d.rotation.y = rand() * 3;
    d.updateMatrix();
    inst.setMatrixAt(n++, d.matrix);
  }
  forest.add(inst);
  const fireflies = pointsCloud(160, [40, 4, 60], 0xfff1a8, 0.22, 31);
  forest.add(fireflies.points);
  g.add(forest);

  const reunion = new THREE.Group();
  const bigHeart = heart(0xff6b9a, 3.0);
  bigHeart.position.set(0, 3.4, -3.4);
  reunion.add(bigHeart);
  const sparkles = pointsCloud(200, [16, 8, 10], 0xfff1a8, 0.22, 41);
  reunion.add(sparkles.points);
  g.add(reunion);

  const tarotGroup = new THREE.Group();
  const cardDefs: [string, string, string, string][] = [
    ["鲸鱼娘", "HERO · 勇者", "#2f5fd0", "p_whale_neutral"],
    ["豆包", "PRINCESS · 公主", "#c4467a", "p_doubao_neutral"],
    ["GPT 龙娘", "DRAGON · 恶龙", "#8a1f36", "p_gpt_haughty"],
    ["Claude", "QUEEN · 女王", "#c46a1c", "p_claude_neutral"],
  ];
  const tarotCards: THREE.Group[] = [];
  cardDefs.forEach(([nm, rl, bg, pk], i) => {
    const rect = SPRITES[pk];
    const tc = tarotCardV2(nm, rl, bg, img && rect ? { img, rect } : undefined);
    tc.position.set(-4.5 + i * 3.0, 2.5, 0);
    tarotGroup.add(tc);
    tarotCards.push(tc);
  });
  tarotGroup.visible = false;
  g.add(tarotGroup);

  return { group: g, altar, altarSword, mountain, peakFlag: pf.group, forest, fireflies, reunion, bigHeart, sparkles, spot, tarotGroup, tarotCards };
}

// ── 6. 羊皮大地图 ───────────────────────────────────────────────────────────
function buildMap() {
  const g = new THREE.Group();
  g.add(groundRect(46, 30, 0xe5d09b, mat(0xe5d09b, { roughness: 1 })));
  g.add(at(box(46.6, 0.2, 30.6, 0x9c6b3c), 0, -0.12, 0));
  const title = textPlane("王国全图 · 远征路线", 12, { w: 768, h: 128, size: 80, color: "#5c3314" });
  title.rotation.x = -Math.PI / 2;
  title.position.set(-14, 0.03, -11.5);
  g.add(title);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-16, 0.1, 7),
    new THREE.Vector3(-9, 0.1, 1),
    new THREE.Vector3(-2, 0.1, -3),
    new THREE.Vector3(5, 0.1, 3),
    new THREE.Vector3(11, 0.1, -2),
    new THREE.Vector3(17, 0.1, -6),
  ]);
  const dots: THREE.Mesh[] = [];
  const dotMat = mat(0xc0392b, { roughness: 0.6 });
  for (let i = 0; i < 70; i++) {
    const dm = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 10), dotMat);
    dm.position.copy(curve.getPoint(i / 69));
    dm.visible = false;
    g.add(dm);
    dots.push(dm);
  }
  const miniCastle = group(at(rbox(2.4, 2, 2.4, 0xf6e7cf, 0.1), 0, 1, 0), at(cyl(0.5, 0.5, 3.4, 0xf6e7cf), 0, 1.7, 0), at(cone(0.8, 1, 0xe8737a), 0, 3.9, 0));
  miniCastle.position.set(-17, 0, 7.5);
  g.add(miniCastle);
  const wm = windmill();
  wm.group.scale.setScalar(0.45);
  wm.group.position.set(-2, 0, -4.8);
  g.add(wm.group);
  g.add(at(cone(2.2, 4, 0xaab7cc), 11, 2, -3.5), at(cone(1.0, 1.5, 0xf4f7ff), 11, 3.8, -3.5), at(cone(1.6, 3, 0xaab7cc), 13, 1.5, -1.5));
  const caveMini = group(at(sphere(2.2, 0x4a4458), 0, 0, 0), at(new THREE.Mesh(new THREE.CircleGeometry(0.9, 16), new THREE.MeshBasicMaterial({ color: 0x000000 })), 0, 0.6, 2.1));
  caveMini.position.set(17.5, 0, -7.2);
  g.add(caveMini);
  for (let i = 0; i < 7; i++) g.add(at(tree("round", 0.5), -8 + i * 1.7, 0, 9 + (i % 2) * 1.5));
  for (let i = 0; i < 5; i++) g.add(at(tree("pine", 0.5), 2 + i * 1.6, 0, 8 - (i % 2)));
  const pins: THREE.Group[] = [];
  ["平原", "风车村", "雪山", "龙穴"].forEach((label, i) => {
    const p = curve.getPoint([0.28, 0.5, 0.75, 0.98][i]);
    const pin = group(at(cyl(0.05, 0.3, 1.4, 0xd9534f), 0, 0.7, 0), at(sphere(0.45, 0xd9534f, mat(0xd9534f, { roughness: 0.4 })), 0, 1.6, 0));
    const lbl = textPlane(label, 3.2, { w: 256, h: 96, size: 64, color: "#fff5d6", stroke: "#5a1a10", strokeW: 10 });
    lbl.position.set(0, 2.6, 0);
    pin.add(lbl);
    pin.position.set(p.x, 0, p.z);
    pin.visible = false;
    g.add(pin);
    pins.push(pin);
  });
  const stamp = new THREE.Group();
  const sq = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 5),
    new THREE.MeshBasicMaterial({ map: textTexture("", { w: 256, h: 256, lines: ["王城", "出征"], size: 88, color: "#c0392b", bg: null }), transparent: true }),
  );
  sq.rotation.x = -Math.PI / 2;
  stamp.add(sq);
  stamp.position.set(-13, 0.05, -7);
  stamp.visible = false;
  g.add(stamp);
  return { group: g, dots, pins, curve, stamp };
}

// ── 7. 平原（相机侧 z>0 留出 14 米净空，树木绝不挡镜头）──────────────────────
function buildPlains() {
  const g = new THREE.Group();
  const rand = rng(17);
  const gr = groundRect(320, 120, 0x7cc866);
  gr.position.set(80, 0, 0);
  g.add(gr);
  g.add(at(box(320, 0.05, 3.6, 0xd9c08a), 80, 0.025, 0));
  for (let i = 0; i < 9; i++) {
    const h = sphere(9 + rand() * 7, 0x90d076);
    h.scale.y = 0.35;
    h.position.set(-20 + i * 28, -1, -34 - rand() * 12);
    g.add(h);
  }
  for (let i = 0; i < 12; i++) g.add(at(cone(10 + rand() * 8, 16 + rand() * 10, 0xaec0dc), -40 + i * 26, 6, -80));
  for (let i = 0; i < 44; i++) {
    const t = tree("round", 0.8 + rand() * 1.0);
    const far = rand() > 0.35;
    t.position.set(-30 + rand() * 230, 0, far ? -(7.5 + rand() * 20) : 15 + rand() * 16);
    g.add(t);
  }
  for (let i = 0; i < 6; i++) {
    const c = cloud(2 + rand() * 1.6);
    c.position.set(-20 + i * 40, 18 + rand() * 6, -30 - rand() * 20);
    g.add(c);
  }
  const castleFar = group(at(rbox(6, 6, 6, 0xf6e7cf, 0.2), 0, 3, 0), at(cyl(1.3, 1.3, 10, 0xf6e7cf), 0, 5, 0), at(cone(1.8, 2.5, 0xe8737a), 0, 11, 0));
  castleFar.position.set(-30, 0, -20);
  g.add(castleFar);
  const slimes: THREE.Group[] = [];
  [0x7fd0ff, 0x9fe08a, 0xffa3c4].forEach((col) => {
    const s = slime(col);
    s.visible = false;
    g.add(s);
    slimes.push(s);
  });
  const bats: BatRig[] = [];
  for (let i = 0; i < 2; i++) {
    const b = bat();
    b.group.visible = false;
    g.add(b.group);
    bats.push(b);
  }
  const beam = spotCone(2.2, 30, 0xffe08a, 0.2);
  beam.visible = false;
  g.add(beam);
  const sparkles = pointsCloud(220, [8, 10, 8], 0xfff1a8, 0.25, 51);
  sparkles.points.visible = false;
  g.add(sparkles.points);
  const dust: Puff[] = [];
  for (let i = 0; i < 4; i++) {
    const p = puff(0xe9dcc3, 5, 61 + i);
    g.add(p.group);
    dust.push(p);
  }
  return { group: g, slimes, bats, beam, sparkles, dust };
}

// ── 8. 风车村 ───────────────────────────────────────────────────────────────
function buildVillage() {
  const g = new THREE.Group();
  const rand = rng(23);
  g.add(ground(70, 0x8ecf74));
  g.add(at(box(80, 0.05, 3.6, 0xd9c08a), 0, 0.025, 0));
  const wm = windmill();
  wm.group.position.set(7, 0, -9);
  g.add(wm.group);
  const hs: [number, number, number, number][] = [
    [-9, -7, 0xfff1d6, 0xe8737a],
    [-3, -12, 0xffd9c9, 0x6c8ebf],
    [13, -4, 0xd9ecff, 0xf0a04b],
    [-14, -14, 0xfff6b3, 0xd9534f],
  ];
  for (const [x, z, w, r] of hs) g.add(at(house(w, r, 1.1, true), x, 0, z));
  const cols = [0xff8fb1, 0xffd166, 0xffffff, 0xb49cff, 0xff7a5c];
  const flowers = new THREE.InstancedMesh(new THREE.SphereGeometry(0.22, 8, 8), mat(0xffffff, { roughness: 1 }), 700);
  const d = new THREE.Object3D();
  const col = new THREE.Color();
  let n = 0;
  while (n < 700) {
    const a = rand() * Math.PI * 2;
    const r = 4.5 + rand() * 22;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (Math.abs(z) < 3.0 || (z > 1.5 && z < 12 && Math.abs(x) < 10)) continue;
    d.position.set(x, 0.2 + rand() * 0.3, z);
    const s = 0.7 + rand() * 0.8;
    d.scale.set(s, s, s);
    d.updateMatrix();
    flowers.setMatrixAt(n, d.matrix);
    flowers.setColorAt(n, col.set(cols[n % 5]));
    n++;
  }
  flowers.castShadow = true;
  g.add(flowers);
  for (let i = 0; i < 14; i++) {
    const t = tree("round", 0.8 + rand() * 0.8, 0x7fd16a);
    const a = rand() * Math.PI * 2;
    t.position.set(Math.cos(a) * (24 + rand() * 12), 0, Math.sin(a) * (24 + rand() * 12));
    g.add(t);
  }
  const chests: ReturnType<typeof chest>[] = [];
  const loot: THREE.Group[] = [];
  [-4, 0, 4].forEach((x, i) => {
    const c = chest();
    c.group.position.set(x, 0, 2.6);
    g.add(c.group);
    chests.push(c);
    let item: THREE.Group;
    if (i === 0) item = group(at(cyl(0.22, 0.22, 0.6, 0xff4d6d, mat(0xff4d6d, { roughness: 0.3 })), 0, 0.3, 0), at(cyl(0.12, 0.12, 0.2, 0xffffff), 0, 0.7, 0), at(sphere(0.3, 0xff4d6d, glow(0xff4d6d, 0.5)), 0, 0.25, 0));
    else if (i === 1) item = group(at(rbox(0.9, 1.1, 0.15, 0x3a7bd5, 0.15), 0, 0.55, 0), at(rbox(0.2, 0.8, 0.05, 0xffd166, 0.03), 0, 0.55, 0.1), at(rbox(0.6, 0.2, 0.05, 0xffd166, 0.03), 0, 0.65, 0.1));
    else item = group(sword(0.7), at(new THREE.Mesh(new THREE.OctahedronGeometry(0.3), glow(0xffe08a, 1.4)), 0, 1.45, 0));
    item.position.set(x, 0.6, 2.6);
    item.visible = false;
    g.add(item);
    loot.push(item);
  });
  return { group: g, blades: wm.blades, chests, loot, flowers };
}

// ── 9. 雪山隘口 ─────────────────────────────────────────────────────────────
function buildSnow() {
  const g = new THREE.Group();
  const rand = rng(29);
  const gr = groundRect(200, 140, 0xcad6ea);
  gr.position.x = 40;
  g.add(gr);
  for (let i = 0; i < 44; i++) {
    const t = tree("snow", 0.9 + rand() * 1.2);
    const far = rand() > 0.35;
    t.position.set(-30 + rand() * 140, 0, far ? -(6 + rand() * 25) : 13 + rand() * 18);
    g.add(t);
  }
  for (let i = 0; i < 10; i++) g.add(at(cone(14 + rand() * 10, 26 + rand() * 14, 0xbecce2), -40 + i * 22, 10, -70 - rand() * 10));
  for (let i = 0; i < 16; i++) {
    const r = sphere(0.6 + rand() * 1.2, 0x9aa8bf);
    r.scale.y = 0.6;
    r.position.set(-20 + rand() * 120, 0.2, -(4.5 + rand() * 15));
    g.add(r);
  }
  const snow = pointsCloud(2000, [80, 26, 80], 0xeef4ff, 0.3, 71, 0.85);
  g.add(snow.points);
  const streaks: THREE.Mesh[] = [];
  for (let i = 0; i < 18; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(6 + rand() * 6, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: 0xe8f0ff, transparent: true, opacity: 0.45 }));
    s.position.set(rand() * 60, 1 + rand() * 10, (rand() - 0.5) * 30);
    g.add(s);
    streaks.push(s);
  }
  return { group: g, snow, streaks };
}

// ── 10. 圣月光之林 ─────────────────────────────────────────────────────────
function buildMoon() {
  const g = new THREE.Group();
  const rand = rng(37);
  g.add(groundRect(160, 160, 0x1b2542));
  g.add(stars(700, 220, 9));
  for (let i = 0; i < 90; i++) {
    const x = (rand() - 0.5) * 90;
    const z = -40 + rand() * 70;
    if (x > -4 && x < 9 && z < 16) continue;
    if (z < -18 && Math.abs(x) < 16) continue;
    const t = tree("pine", 0.9 + rand() * 1.4, 0x173a30);
    t.position.set(x, 0, z);
    g.add(t);
  }
  const mountain = sphere(16, 0x2d3350);
  mountain.position.set(0, -3, -38);
  g.add(mountain);
  g.add(at(sphere(9, 0x343a5c), -14, -2, -33), at(sphere(8, 0x343a5c), 13, -2, -34));
  const mouth = new THREE.Vector3(0, 2.6, -22.4);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(3.4, 24), new THREE.MeshBasicMaterial({ color: 0x000000 }));
  hole.position.copy(mouth);
  g.add(hole);
  g.add(at(torus(3.6, 0.5, 0x3d4466), 0, 2.6, -22.5));
  const moon = sphere(3.4, 0xfff0b8, glow(0xfff0b8, 1.2), 24);
  moon.castShadow = false;
  moon.position.set(9, 15, -22);
  moon.scale.setScalar(0.001);
  g.add(moon);
  const crescent = new THREE.Group();
  const cr = torus(2.6, 0.55, 0xfff0b8, glow(0xfff0b8, 1.05), Math.PI * 1.05);
  cr.rotation.z = Math.PI + 0.1;
  crescent.add(cr);
  crescent.position.set(9, 15, -22);
  g.add(crescent);
  const beam = spotCone(2.4, 30, 0xcfe0ff, 0.06);
  beam.visible = false;
  g.add(beam);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 34), new THREE.MeshBasicMaterial({ color: 0xbfd2ff, transparent: true, opacity: 0, depthWrite: false }));
  path.rotation.x = -Math.PI / 2;
  path.position.set(0, 0.03, -6);
  g.add(path);
  const light = new THREE.SpotLight(0xcfe0ff, 0, 80, 0.5, 0.6, 1);
  light.position.set(9, 15, -22);
  light.target.position.copy(mouth);
  light.castShadow = true;
  g.add(light, light.target);
  return { group: g, moon, crescent, beam, path, light, mouth };
}

// ── 11. 龙穴 ───────────────────────────────────────────────────────────────
function buildCave() {
  const g = new THREE.Group();
  const rand = rng(43);
  g.add(ground(60, 0x1a1522, mat(0x1a1522, { roughness: 1 })));
  const shell = new THREE.Mesh(new THREE.SphereGeometry(44, 32, 20), mat(0x282034, { side: THREE.BackSide, roughness: 1 }));
  shell.position.y = 6;
  shell.receiveShadow = true;
  g.add(shell);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const cx = Math.cos(a) * 18;
    const cz = Math.sin(a) * 18 - 4;
    if (cz > 6 && Math.abs(cx) < 8) continue;
    const cry = cone(0.45, 2.4 + (i % 3) * 0.8, 0x9b5de5, glow(0x9b5de5, 0.7));
    cry.position.set(cx, 1.1, cz);
    cry.rotation.z = (rand() - 0.5) * 0.4;
    g.add(cry);
  }
  for (let i = 0; i < 46; i++) {
    const a = rand() * Math.PI * 2;
    const r = 4 + rand() * 30;
    const h = 2 + rand() * 5;
    const s = cone(0.4 + rand() * 1.0, h, 0x3a3048);
    s.rotation.x = Math.PI;
    s.position.set(Math.cos(a) * r, 16 - h / 2 - rand() * 3, Math.sin(a) * r);
    g.add(s);
  }
  const goldMat = mat(0xf2c14e, { metalness: 0.5, roughness: 0.38, emissive: 0x8c6200, emissiveIntensity: 0.12 });
  const pile = cyl(4.2, 8.2, 3.2, 0xf2c14e, goldMat, 28);
  pile.position.set(-1, 1.6, -10.8);
  g.add(pile);
  const coins = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.32, 0.1, 12), goldMat, 260);
  const d = new THREE.Object3D();
  for (let i = 0; i < 260; i++) {
    const a = rand() * Math.PI * 2;
    const r = 4.3 + rand() * 3.6;
    d.position.set(-1 + Math.cos(a) * r, Math.max(0.06, (1 - (r - 4.2) / 4.0) * 2.8), -10.8 + Math.sin(a) * r);
    d.rotation.set(rand() * 0.6 - 0.3, rand() * 3, rand() * 0.6 - 0.3);
    d.updateMatrix();
    coins.setMatrixAt(i, d.matrix);
  }
  coins.castShadow = true;
  g.add(coins);
  const goldLight = new THREE.PointLight(0xffb347, 0, 40, 1.6);
  goldLight.position.set(0, 6, -6);
  g.add(goldLight);
  g.add(at(cyl(1.15, 1.45, 2.5, 0x3b334a), 5.4, 1.25, -7.2));
  const cageObj = cage(1.08, 2.35);
  cageObj.position.set(5.4, 2.5, -7.2);
  g.add(cageObj);
  const eyes: THREE.Mesh[] = [];
  for (const dx of [-0.45, 0.45]) {
    const e = sphere(0.3, 0xff1030, glow(0xff1030, 3.4), 12);
    e.scale.set(1, 0.001, 1);
    e.position.set(-1 + dx, 8.0, -10.4);
    e.castShadow = false;
    g.add(e);
    eyes.push(e);
  }
  const scales: THREE.Mesh[] = [];
  const scaleMats: THREE.MeshStandardMaterial[] = [];
  Array.from(DRAGON_NAME).forEach((ch) => {
    const t = tablet(ch, 1.2, 1.2, 0.22, "#f4c95d", "#7a1f1f");
    t.visible = false;
    g.add(t);
    scales.push(t);
    scaleMats.push(...(t.material as THREE.MeshStandardMaterial[]));
  });
  const tablets: THREE.Mesh[] = [];
  Array.from(DRAGON_NAME).forEach((ch) => {
    const t = tablet(ch, 2.3, 3.1, 0.6, "#8f8aa0", "#1b1522");
    t.visible = false;
    g.add(t);
    tablets.push(t);
  });
  const props: THREE.Group[] = [];
  const builders = [propCards, propViolin, propEggTart, propSoda, propMarathon];
  [-6.4, -3.2, 0, 3.2, 6.4].forEach((x, i) => {
    const p = pedestal(1.0, 0x5c5570);
    p.position.set(x, 0, 2.5);
    g.add(p);
    const pr = builders[i]();
    pr.position.set(x, 1.1, 2.5);
    pr.visible = false;
    g.add(pr);
    props.push(pr);
  });
  const flame = pointsCloud(700, [1, 1, 1], 0xff8c3a, 0.9, 81, 0.9);
  (flame.points.material as THREE.PointsMaterial).blending = THREE.AdditiveBlending;
  flame.points.visible = false;
  g.add(flame.points);
  const burn: Puff[] = [];
  for (let i = 0; i < 5; i++) {
    const b = puff(0x222028, 6, 91 + i);
    g.add(b.group);
    burn.push(b);
  }
  const emberPts = pointsCloud(300, [40, 14, 40], 0xff9a4a, 0.2, 101, 0.8);
  (emberPts.points.material as THREE.PointsMaterial).blending = THREE.AdditiveBlending;
  g.add(emberPts.points);
  return { group: g, eyes, scales, scaleMats, tablets, props, flame, burn, goldLight, cageObj, emberPts };
}

// ── 共用道具 ───────────────────────────────────────────────────────────────
function buildProps() {
  const g = new THREE.Group();
  const h = horse();
  h.group.visible = false;
  g.add(h.group);
  const sw = sword(0.75);
  sw.visible = false;
  g.add(sw);
  const slashes: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const sl = slashArc(i === 1 ? 0x74c0fc : 0xffe066);
    g.add(sl);
    slashes.push(sl);
  }
  const coins: THREE.Group[] = [];
  for (let i = 0; i < 12; i++) {
    const c = coin();
    c.visible = false;
    g.add(c);
    coins.push(c);
  }
  const hearts: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) {
    const hh = heart(0xff6b9a, 0.8);
    hh.visible = false;
    g.add(hh);
    hearts.push(hh);
  }
  const puffs: Puff[] = [];
  for (let i = 0; i < 4; i++) {
    const p = puff(0xffffff, 7, 111 + i);
    g.add(p.group);
    puffs.push(p);
  }
  const rings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const r = shockRing(i === 1 ? 0xbfe6ff : 0xfff2b0);
    g.add(r);
    rings.push(r);
  }
  const orbs: THREE.Mesh[] = [];
  [0xff8fb8, 0x8fd0ff, 0xffd36b, 0xc8a8ff].forEach((col) => {
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), glow(col, 1.6, { transparent: true, opacity: 1 }));
    o.visible = false;
    g.add(o);
    orbs.push(o);
  });
  const bats: BatRig[] = [];
  for (let i = 0; i < 4; i++) {
    const b = bat();
    b.group.visible = false;
    g.add(b.group);
    bats.push(b);
  }
  return { group: g, horse: h, sword: sw, slashes, coins, hearts, puffs, rings, orbs, bats };
}

export function buildWorld(img?: CanvasImageSource | null): World {
  const root = new THREE.Group();
  const sky = skyDome();
  root.add(sky);
  const toybox = buildToybox();
  const studio = buildStudio();
  const castle = buildCastle();
  const throne = buildThrone();
  const dream = buildDream(img);
  const map = buildMap();
  const plains = buildPlains();
  const village = buildVillage();
  const snow = buildSnow();
  const moon = buildMoon();
  const cave = buildCave();
  const props = buildProps();
  const sets: Record<string, THREE.Group> = {
    toybox: toybox.group,
    studio: studio.group,
    castle: castle.group,
    throne: throne.group,
    dream: dream.group,
    map: map.group,
    plains: plains.group,
    village: village.group,
    snow: snow.group,
    moon: moon.group,
    cave: cave.group,
  };
  for (const k of Object.keys(sets)) {
    sets[k].visible = false;
    root.add(sets[k]);
  }
  root.add(props.group);
  return { root, sets, sky, toybox, studio, castle, throne, dream, map, plains, village, snow, moon, cave, props };
}
