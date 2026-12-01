import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const FONT = '"ZCOOL KuaiLe", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';

// ── 材质 ────────────────────────────────────────────────────────────────────
export function mat(color: THREE.ColorRepresentation, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.02, ...opts });
}
export function glow(
  color: THREE.ColorRepresentation,
  intensity = 1.1,
  opts: Partial<THREE.MeshStandardMaterialParameters> = {},
) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: intensity,
    roughness: 0.55,
    ...opts,
  });
}

function shadowed<T extends THREE.Mesh>(m: T, cast = true, receive = true): T {
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}

// ── 基础圆角体块（软糖黏土质感） ────────────────────────────────────────────
export function rbox(
  w: number,
  h: number,
  d: number,
  color: THREE.ColorRepresentation,
  r = 0.12,
  m?: THREE.Material,
) {
  const geo = new RoundedBoxGeometry(w, h, d, 3, Math.min(r, Math.min(w, h, d) / 2.01));
  return shadowed(new THREE.Mesh(geo, m ?? mat(color)));
}
export function box(w: number, h: number, d: number, color: THREE.ColorRepresentation, m?: THREE.Material) {
  return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m ?? mat(color)));
}
export function sphere(r: number, color: THREE.ColorRepresentation, m?: THREE.Material, seg = 20) {
  return shadowed(new THREE.Mesh(new THREE.SphereGeometry(r, seg, seg), m ?? mat(color)));
}
export function cyl(
  rt: number,
  rb: number,
  h: number,
  color: THREE.ColorRepresentation,
  m?: THREE.Material,
  seg = 20,
) {
  return shadowed(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m ?? mat(color)));
}
export function cone(r: number, h: number, color: THREE.ColorRepresentation, m?: THREE.Material, seg = 20) {
  return shadowed(new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), m ?? mat(color)));
}
export function capsule(r: number, len: number, color: THREE.ColorRepresentation, m?: THREE.Material) {
  return shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 14), m ?? mat(color)));
}
export function torus(
  r: number,
  tube: number,
  color: THREE.ColorRepresentation,
  m?: THREE.Material,
  arc = Math.PI * 2,
) {
  return shadowed(new THREE.Mesh(new THREE.TorusGeometry(r, tube, 12, 40, arc), m ?? mat(color)));
}
export function ground(radius: number, color: THREE.ColorRepresentation, m?: THREE.Material) {
  const g = new THREE.Mesh(new THREE.CircleGeometry(radius, 48), m ?? mat(color, { roughness: 1 }));
  g.rotation.x = -Math.PI / 2;
  g.receiveShadow = true;
  return g;
}
export function groundRect(w: number, d: number, color: THREE.ColorRepresentation, m?: THREE.Material) {
  const g = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m ?? mat(color, { roughness: 1 }));
  g.rotation.x = -Math.PI / 2;
  g.receiveShadow = true;
  return g;
}
export function at<T extends THREE.Object3D>(o: T, x: number, y: number, z: number): T {
  o.position.set(x, y, z);
  return o;
}
export function group(...children: THREE.Object3D[]) {
  const g = new THREE.Group();
  g.add(...children);
  return g;
}

// ── 文字贴图 ────────────────────────────────────────────────────────────────
export interface TextOpts {
  size?: number;
  color?: string;
  bg?: string | null;
  w?: number;
  h?: number;
  stroke?: string;
  strokeW?: number;
  font?: string;
  bold?: boolean;
  lines?: string[];
}
export function textTexture(text: string, o: TextOpts = {}) {
  const w = o.w ?? 256;
  const h = o.h ?? 256;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  if (o.bg) {
    g.fillStyle = o.bg;
    g.fillRect(0, 0, w, h);
  }
  const size = o.size ?? Math.floor(h * 0.7);
  g.font = `${o.bold ? "bold " : ""}${size}px ${o.font ?? FONT}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  const lines = o.lines ?? [text];
  const lh = size * 1.15;
  lines.forEach((ln, i) => {
    const y = h / 2 + (i - (lines.length - 1) / 2) * lh;
    if (o.stroke) {
      g.lineWidth = o.strokeW ?? size * 0.12;
      g.strokeStyle = o.stroke;
      g.lineJoin = "round";
      g.strokeText(ln, w / 2, y);
    }
    g.fillStyle = o.color ?? "#222";
    g.fillText(ln, w / 2, y);
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
export function textPlane(text: string, worldW: number, o: TextOpts = {}) {
  const w = o.w ?? 512;
  const h = o.h ?? 128;
  const tex = textTexture(text, { ...o, w, h });
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(worldW, (worldW * h) / w),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
  );
  return m;
}

/** 正面刻字的字砖 / 石碑 */
export function tablet(text: string, w: number, h: number, d: number, color: string, textColor: string) {
  const face = new THREE.MeshStandardMaterial({
    map: textTexture(text, {
      w: 256,
      h: 256,
      size: 170,
      color: textColor,
      bg: color,
      bold: true,
    }),
    roughness: 0.8,
  });
  const side = mat(color);
  return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, side, side, face, face]));
}

// ── 新增软3D 视觉奇观组件 ───────────────────────────────────────────────────

/** 鲸鱼娘标志性「受保护正红英雄长围巾」8节动态软3D飘带 */
export function heroScarf() {
  const g = new THREE.Group();
  const crimson = glow(0xe63946, 0.35, { roughness: 0.65 });
  const nodes: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const s = 1 - i * 0.06;
    const segMesh = rbox(0.34, 0.14 * s, 0.08, 0xe63946, 0.04, crimson);
    segMesh.castShadow = false;
    g.add(segMesh);
    nodes.push(segMesh);
  }
  g.visible = false;
  return { group: g, nodes };
}

/** 3D 剑气月牙弧光 */
export function slashArc(color: THREE.ColorRepresentation = 0xffe066) {
  const g = new THREE.Group();
  const outer = torus(1.35, 0.09, color, glow(color, 1.6), Math.PI * 0.85);
  const inner = torus(1.22, 0.04, 0xffffff, glow(0xffffff, 1.8), Math.PI * 0.75);
  outer.castShadow = false;
  inner.castShadow = false;
  g.add(outer, inner);
  g.visible = false;
  return g;
}

/** 彩虹拱桥（5色软糖圆环） */
export function rainbowArch(radius = 20) {
  const g = new THREE.Group();
  const cols = [0xff6b8b, 0xffa94d, 0xffd43b, 0x69db7c, 0x74c0fc];
  cols.forEach((col, i) => {
    const t = torus(radius - i * 0.75, 0.36, col, glow(col, 0.25, { roughness: 0.7 }), Math.PI);
    t.castShadow = false;
    g.add(t);
  });
  return g;
}

/** 间奏命运塔罗立体双面卡牌 */
export function tarotCard(title: string, role: string, accent: string) {
  const g = new THREE.Group();
  const frame = rbox(2.3, 3.4, 0.14, 0xd4a23a, 0.12, mat(0xd4a23a, { metalness: 0.45, roughness: 0.35 }));
  const frontTex = textTexture("", {
    w: 320,
    h: 480,
    bg: accent,
    lines: ["★", title, role],
    size: 62,
    color: "#fff8e7",
    stroke: "#141020",
    strokeW: 10,
    bold: true,
  });
  const backTex = textTexture("", {
    w: 320,
    h: 480,
    bg: "#261844",
    lines: ["✦", "DESTINY", "✦"],
    size: 54,
    color: "#ffd166",
    stroke: "#0e081c",
    strokeW: 8,
    bold: true,
  });
  const front = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 3.12),
    new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.6 }),
  );
  front.position.z = 0.08;
  const back = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 3.12),
    new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.6 }),
  );
  back.rotation.y = Math.PI;
  back.position.z = -0.08;
  g.add(frame, front, back);
  return g;
}

/** 3D 彩色字气球（S23 王座厅背诵气球阵） */
export function balloon3d(ch: string, color: THREE.ColorRepresentation) {
  const g = new THREE.Group();
  const ball = sphere(0.55, color, mat(color, { roughness: 0.35, metalness: 0.05 }), 16);
  ball.scale.set(1, 1.18, 1);
  const str = at(cyl(0.012, 0.012, 1.6, 0xdddddd, undefined, 6), 0, -1.35, 0);
  const lbl = textPlane(ch, 0.72, {
    w: 128,
    h: 128,
    size: 88,
    color: "#ffffff",
    stroke: "#11162a",
    strokeW: 14,
    bold: true,
  });
  lbl.position.set(0, 0.02, 0.58);
  g.add(ball, str, lbl);
  g.visible = false;
  return g;
}

// ── 景物与道具 ──────────────────────────────────────────────────────────────
export function tree(kind: "round" | "pine" | "snow" = "round", s = 1, leaf?: THREE.ColorRepresentation) {
  const g = new THREE.Group();
  if (kind === "round") {
    g.add(at(cyl(0.18 * s, 0.24 * s, 0.9 * s, 0x8a5a3b), 0, 0.45 * s, 0));
    g.add(at(sphere(0.85 * s, leaf ?? 0x6cbf5a), 0, 1.5 * s, 0));
    g.add(at(sphere(0.55 * s, leaf ?? 0x7fd16a), 0.5 * s, 1.9 * s, 0.2 * s));
  } else {
    g.add(at(cyl(0.15 * s, 0.2 * s, 0.7 * s, 0x6b4a2f), 0, 0.35 * s, 0));
    const c1 = leaf ?? (kind === "snow" ? 0x3f7a57 : 0x2f6b4a);
    g.add(at(cone(1.0 * s, 1.6 * s, c1), 0, 1.3 * s, 0));
    g.add(at(cone(0.8 * s, 1.4 * s, c1), 0, 2.1 * s, 0));
    g.add(at(cone(0.55 * s, 1.2 * s, c1), 0, 2.8 * s, 0));
    if (kind === "snow") {
      g.add(at(cone(0.62 * s, 0.5 * s, 0xdce6f7), 0, 3.15 * s, 0));
      g.add(at(cone(0.85 * s, 0.4 * s, 0xdce6f7), 0, 2.5 * s, 0));
    }
  }
  return g;
}

export function cloud(s = 1) {
  const g = new THREE.Group();
  const m = mat(0xf4f8ff, { roughness: 1 });
  const parts: [number, number, number, number][] = [
    [0, 0, 0, 1.1],
    [1.1, 0.2, 0.1, 0.85],
    [-1.0, 0.1, -0.1, 0.8],
    [0.4, 0.55, 0.2, 0.7],
    [-0.4, 0.5, 0.1, 0.65],
  ];
  for (const [x, y, z, r] of parts) g.add(at(sphere(r * s, 0xf4f8ff, m, 14), x * s, y * s, z * s));
  g.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = false;
  });
  return g;
}

export function house(wall: THREE.ColorRepresentation, roof: THREE.ColorRepresentation, s = 1, round = false) {
  const g = new THREE.Group();
  if (round) {
    g.add(at(cyl(1.0 * s, 1.1 * s, 1.5 * s, wall), 0, 0.75 * s, 0));
    g.add(at(cone(1.35 * s, 1.2 * s, roof), 0, 2.1 * s, 0));
  } else {
    g.add(at(rbox(2 * s, 1.6 * s, 1.8 * s, wall, 0.1), 0, 0.8 * s, 0));
    const rf = at(cone(1.6 * s, 1.2 * s, roof, undefined, 4), 0, 2.2 * s, 0);
    rf.rotation.y = Math.PI / 4;
    g.add(rf);
  }
  g.add(at(rbox(0.45 * s, 0.7 * s, 0.1 * s, 0x6b4a2f, 0.05), 0, 0.35 * s, 0.92 * s));
  g.add(at(rbox(0.4 * s, 0.4 * s, 0.08 * s, 0xffe9a8, 0.05, glow(0xffe9a8, 0.5)), 0.6 * s, 1.0 * s, 0.93 * s));
  return g;
}

export function flag(color: THREE.ColorRepresentation) {
  const g = new THREE.Group();
  g.add(at(cyl(0.04, 0.04, 1.2, 0xeeeeee), 0, 0.6, 0));
  const f = new THREE.Mesh(
    new THREE.PlaneGeometry(0.7, 0.42),
    new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: 0.9 }),
  );
  f.position.set(0.36, 1.0, 0);
  g.add(f);
  return { group: g, cloth: f };
}

export function windmill() {
  const g = new THREE.Group();
  g.add(at(cyl(1.1, 1.5, 4.5, 0xf6e7cf), 0, 2.25, 0));
  g.add(at(cone(1.4, 1.2, 0xd9534f), 0, 5.1, 0));
  g.add(at(rbox(0.5, 0.8, 0.1, 0x6b4a2f, 0.05), 0, 0.4, 1.45));
  const blades = new THREE.Group();
  blades.position.set(0, 3.8, 1.35);
  for (let i = 0; i < 4; i++) {
    const b = rbox(0.35, 3.0, 0.08, 0xfff4dd, 0.05);
    b.position.set(0, 1.5, 0);
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI) / 2;
    arm.add(b);
    blades.add(arm);
  }
  blades.add(sphere(0.22, 0x8a5a3b));
  g.add(blades);
  return { group: g, blades };
}

export function chest() {
  const g = new THREE.Group();
  g.add(at(rbox(1.2, 0.7, 0.8, 0x9c6b3c, 0.08), 0, 0.35, 0));
  g.add(at(box(1.24, 0.12, 0.84, 0xd8b45a), 0, 0.3, 0));
  const lid = new THREE.Group();
  lid.position.set(0, 0.7, -0.4);
  const top = rbox(1.2, 0.4, 0.8, 0xb07a44, 0.15);
  top.position.set(0, 0.2, 0.4);
  lid.add(top, at(box(0.2, 0.2, 0.1, 0xffd166), 0, 0.15, 0.82));
  g.add(lid);
  const inner = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.7), glow(0xffe08a, 1.4));
  inner.rotation.x = -Math.PI / 2;
  inner.position.y = 0.71;
  inner.visible = false;
  g.add(inner);
  return { group: g, lid, inner };
}

/** 黄金鸟笼：宽敞前向拱门，零栏杆遮挡 */
export function cage(r = 1.08, h = 2.35) {
  const g = new THREE.Group();
  const gold = mat(0xf2c14e, { metalness: 0.5, roughness: 0.4 });
  const ringB = at(torus(r, 0.06, 0xf2c14e, gold), 0, 0.06, 0);
  ringB.rotation.x = Math.PI / 2;
  const ringT = at(torus(r, 0.06, 0xf2c14e, gold), 0, h, 0);
  ringT.rotation.x = Math.PI / 2;
  g.add(ringB, ringT);
  g.add(at(cyl(r, r, 0.08, 0xf2c14e, gold), 0, 0.04, 0));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    // 正前方 90 度范围完全敞开，杜绝任何角度切割笼内豆包
    if (Math.sin(a) > 0.25) continue;
    g.add(at(cyl(0.035, 0.035, h, 0xf2c14e, gold, 8), Math.cos(a) * r, h / 2, Math.sin(a) * r));
  }
  g.add(at(sphere(0.18, 0xf2c14e, gold), 0, h + 0.3, 0));
  g.add(at(cyl(0.03, 0.03, 1.5, 0xf2c14e, gold, 8), 0, h + 1.1, 0));
  return g;
}

/** 疾风白马：马颈前伸留出充裕鞍部空间，骑手绝不与马颈/马首穿模 */
export function horse(color: THREE.ColorRepresentation = 0xf7f4ee) {
  const g = new THREE.Group();
  const parts: Record<string, THREE.Object3D> = {};
  const body = at(rbox(2.35, 0.96, 0.92, color, 0.35), 0, 1.32, 0);
  const neck = at(rbox(0.55, 1.05, 0.46, color, 0.2), 1.18, 1.96, 0);
  neck.rotation.z = -0.58;
  const head = at(rbox(0.92, 0.52, 0.48, color, 0.2), 1.72, 2.38, 0);
  const ear1 = at(cone(0.1, 0.28, color), 1.48, 2.75, 0.14);
  const ear2 = at(cone(0.1, 0.28, color), 1.48, 2.75, -0.14);
  const mane = at(rbox(0.46, 0.95, 0.24, 0xe8734a, 0.12), 1.0, 2.28, 0);
  mane.rotation.z = -0.58;
  const tail = at(rbox(0.25, 0.92, 0.25, 0xe8734a, 0.12), -1.35, 1.25, 0);
  tail.rotation.z = 0.52;
  const saddle = at(rbox(0.95, 0.26, 1.02, 0xd9534f, 0.1), -0.22, 1.88, 0);
  const legs: THREE.Mesh[] = [];
  const legPos: [number, number][] = [
    [0.82, 0.3],
    [0.82, -0.3],
    [-0.82, 0.3],
    [-0.82, -0.3],
  ];
  for (const [x, z] of legPos) {
    const l = rbox(0.3, 1.0, 0.3, color, 0.12);
    l.position.set(0, -0.5, 0);
    const pivot = new THREE.Group();
    pivot.position.set(x, 1.0, z);
    pivot.add(l, at(rbox(0.32, 0.2, 0.34, 0x4a4a55, 0.06), 0, -0.95, 0));
    g.add(pivot);
    legs.push(pivot as unknown as THREE.Mesh);
  }
  const eye1 = at(sphere(0.06, 0x222222), 2.02, 2.48, 0.25);
  const eye2 = at(sphere(0.06, 0x222222), 2.02, 2.48, -0.25);
  Object.assign(parts, { body, neck, head, ear1, ear2, mane, tail, saddle, eye1, eye2 });
  g.add(body, neck, head, ear1, ear2, mane, tail, saddle, eye1, eye2);
  return { group: g, legs, parts };
}

export function sword(scale = 1) {
  const g = new THREE.Group();
  const steel = mat(0xe9eef5, { metalness: 0.7, roughness: 0.25 });
  g.add(at(rbox(0.14 * scale, 1.5 * scale, 0.05 * scale, 0xe9eef5, 0.02, steel), 0, 1.05 * scale, 0));
  g.add(at(cone(0.08 * scale, 0.25 * scale, 0xe9eef5, steel, 4), 0, 1.92 * scale, 0));
  g.add(at(rbox(0.6 * scale, 0.12 * scale, 0.14 * scale, 0xf2c14e, 0.04), 0, 0.3 * scale, 0));
  g.add(at(cyl(0.06 * scale, 0.06 * scale, 0.45 * scale, 0xd9534f), 0, 0.02 * scale, 0));
  g.add(at(sphere(0.09 * scale, 0x3a7bd5, glow(0x3a7bd5, 1.0)), 0, -0.25 * scale, 0));
  return g;
}

export function coin() {
  const m = cyl(
    0.3,
    0.3,
    0.08,
    0xffd166,
    mat(0xffd166, { metalness: 0.6, roughness: 0.35, emissive: 0xffb300, emissiveIntensity: 0.22 }),
    18,
  );
  m.rotation.x = Math.PI / 2;
  const g = new THREE.Group();
  g.add(m);
  return g;
}

export function heart(color: THREE.ColorRepresentation = 0xff6b9a, s = 1) {
  const g = new THREE.Group();
  const m = glow(color, 0.45);
  const cube = new THREE.Mesh(new RoundedBoxGeometry(1.1 * s, 1.1 * s, 0.6 * s, 3, 0.08 * s), m);
  cube.rotation.z = Math.PI / 4;
  cube.position.y = -0.1 * s;
  g.add(cube, at(sphere(0.42 * s, color, m), -0.39 * s, 0.4 * s, 0), at(sphere(0.42 * s, color, m), 0.39 * s, 0.4 * s, 0));
  g.scale.setScalar(0.5);
  return g;
}

export function slime(color: THREE.ColorRepresentation = 0x7fd0ff) {
  const g = new THREE.Group();
  const body = sphere(0.55, color, mat(color, { roughness: 0.45 }));
  body.scale.set(1, 0.8, 1);
  body.position.y = 0.44;
  g.add(body, at(sphere(0.08, 0x222222), -0.2, 0.55, 0.45), at(sphere(0.08, 0x222222), 0.2, 0.55, 0.45));
  return g;
}

export function bat() {
  const g = new THREE.Group();
  g.add(sphere(0.3, 0x5a4b8a));
  const wl = at(rbox(0.9, 0.08, 0.4, 0x5a4b8a, 0.03), -0.6, 0, 0);
  const wr = at(rbox(0.9, 0.08, 0.4, 0x5a4b8a, 0.03), 0.6, 0, 0);
  g.add(
    wl,
    wr,
    at(sphere(0.06, 0xff4d4d, glow(0xff4d4d, 1)), -0.12, 0.08, 0.26),
    at(sphere(0.06, 0xff4d4d, glow(0xff4d4d, 1)), 0.12, 0.08, 0.26),
  );
  return { group: g, wl, wr };
}

export function pedestal(h = 1.0, color: THREE.ColorRepresentation = 0x8e8ea3) {
  const g = new THREE.Group();
  g.add(
    at(cyl(0.7, 0.9, 0.25, color), 0, 0.125, 0),
    at(cyl(0.5, 0.55, h - 0.25, color), 0, h / 2 + 0.1, 0),
    at(cyl(0.75, 0.6, 0.2, color), 0, h, 0),
  );
  return g;
}

export function signBoard(lines: string[]) {
  const g = new THREE.Group();
  g.add(at(cyl(0.08, 0.1, 2.2, 0x6b4a2f), -1.1, 1.1, 0), at(cyl(0.08, 0.1, 2.2, 0x6b4a2f), 1.1, 1.1, 0));
  const board = at(rbox(2.8, 1.6, 0.14, 0xb07a44, 0.06), 0, 2.0, 0);
  g.add(board);
  const tp = textPlane("", 2.5, { w: 512, h: 300, lines, size: 92, color: "#fff5d6", stroke: "#4a2f14", strokeW: 10 });
  tp.position.set(0, 2.0, 0.09);
  g.add(tp);
  return g;
}

export function riceBowl(s = 1) {
  const g = new THREE.Group();
  g.add(at(cyl(0.45 * s, 0.28 * s, 0.35 * s, 0x4a90e2), 0, 0.18 * s, 0));
  g.add(at(sphere(0.42 * s, 0xfbfbfb, mat(0xfbfbfb, { roughness: 0.9 })), 0, 0.34 * s, 0));
  const c1 = at(cyl(0.015 * s, 0.015 * s, 0.7 * s, 0x8a5a3b), 0.1 * s, 0.45 * s, 0);
  c1.rotation.z = -0.4;
  g.add(c1);
  return g;
}

export function marketStall(name: string, roofColor: THREE.ColorRepresentation = 0xd9534f) {
  const g = new THREE.Group();
  g.add(at(rbox(3.2, 1.1, 1.4, 0xb07a44, 0.08), 0, 0.55, 0));
  for (const x of [-1.4, 1.4]) {
    for (const z of [-0.55, 0.55]) {
      g.add(at(cyl(0.05, 0.05, 2.4, 0x6b4a2f), x, 1.2, z));
    }
  }
  const roof = at(rbox(3.5, 0.36, 1.8, roofColor, 0.1), 0, 2.45, 0);
  roof.rotation.x = 0.1;
  g.add(roof);
  const sign = textPlane(name, 1.8, { w: 256, h: 96, size: 68, color: "#fff5d6", bg: "#5a1414", bold: true });
  sign.position.set(0, 2.6, 0.95);
  g.add(sign);
  return g;
}

export function trainingDummy() {
  const g = new THREE.Group();
  g.add(at(cyl(0.12, 0.16, 2.2, 0x8a5a3b), 0, 1.1, 0));
  g.add(at(cyl(0.7, 0.8, 0.2, 0x5a3a24), 0, 0.1, 0));
  g.add(at(cyl(0.35, 0.35, 1.0, 0xd4b46a), 0, 1.4, 0));
  g.add(at(rbox(1.6, 0.15, 0.15, 0x8a5a3b, 0.03), 0, 1.5, 0));
  const target = at(cyl(0.45, 0.45, 0.08, 0xf8f9fa), 0, 1.4, 0.38);
  target.rotation.x = Math.PI / 2;
  const bull = at(cyl(0.2, 0.2, 0.09, 0xd9534f), 0, 1.4, 0.39);
  bull.rotation.x = Math.PI / 2;
  g.add(target, bull);
  return g;
}

export function afternoonTeaTable() {
  const g = new THREE.Group();
  g.add(at(cyl(0.8, 0.8, 0.08, 0xfff8ee), 0, 0.76, 0));
  g.add(at(cyl(0.1, 0.18, 0.72, 0xfff8ee), 0, 0.36, 0));
  g.add(at(cyl(0.55, 0.55, 0.08, 0xfff8ee), 0, 0.04, 0));
  g.add(at(sphere(0.16, 0x7fd0ff), -0.22, 0.92, 0));
  g.add(at(cyl(0.08, 0.06, 0.1, 0xffffff), 0.22, 0.82, 0.15));
  g.add(at(rbox(0.24, 0.14, 0.24, 0xfff0d0, 0.03), 0.1, 0.84, -0.18));
  g.add(at(sphere(0.05, 0xff4d6d), 0.1, 0.94, -0.18));
  return g;
}

export function spotCone(r: number, h: number, color: THREE.ColorRepresentation, opacity = 0.16) {
  return new THREE.Mesh(
    new THREE.ConeGeometry(r, h, 32, 1, true),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
  );
}

export function pointsCloud(
  n: number,
  boxSize: [number, number, number],
  color: THREE.ColorRepresentation,
  size: number,
  seed: number,
  opacity = 0.9,
) {
  const pos = new Float32Array(n * 3);
  let s = seed >>> 0;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (rnd() - 0.5) * boxSize[0];
    pos[i * 3 + 1] = rnd() * boxSize[1];
    pos[i * 3 + 2] = (rnd() - 0.5) * boxSize[2];
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(
    geo,
    new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false, sizeAttenuation: true }),
  );
  return { points: p, base: pos.slice(), pos: geo.getAttribute("position") as THREE.BufferAttribute };
}

export function stars(n: number, radius: number, seed: number) {
  const pos = new Float32Array(n * 3);
  let s = seed >>> 0;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < n; i++) {
    const th = rnd() * Math.PI * 2;
    const ph = Math.acos(rnd() * 0.9);
    pos[i * 3] = radius * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = radius * Math.cos(ph);
    pos[i * 3 + 2] = radius * Math.sin(ph) * Math.sin(th);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(
    geo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.9, transparent: true, opacity: 0.9, depthWrite: false }),
  );
}

// ── 五件离谱道具：昆特牌 · 小提琴 · 烤蛋挞 · 苏打水 · 马拉松终点带 ────────────────
export function propCards() {
  const g = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const c = rbox(0.7, 1.0, 0.03, 0xfff6e5, 0.03);
    c.position.set(-0.5 + i * 0.25, 0.5 + i * 0.02, i * 0.06);
    c.rotation.z = -0.35 + i * 0.17;
    g.add(c);
    const face = rbox(0.5, 0.75, 0.01, i % 2 ? 0xd9534f : 0x3a7bd5, 0.02);
    face.position.set(0, 0, 0.02);
    c.add(face);
  }
  return g;
}

export function propViolin() {
  const g = new THREE.Group();
  const wood = mat(0xb5651d, { roughness: 0.5 });
  const b1 = sphere(0.42, 0xb5651d, wood);
  b1.scale.set(1, 1.25, 0.35);
  b1.position.y = 0.45;
  const b2 = sphere(0.5, 0xb5651d, wood);
  b2.scale.set(1, 1.2, 0.35);
  b2.position.y = -0.3;
  const neck = at(rbox(0.12, 1.2, 0.08, 0x3b2314, 0.02), 0, 1.3, 0.05);
  const scroll = at(sphere(0.12, 0x3b2314), 0, 1.95, 0.05);
  const bow = at(cyl(0.02, 0.02, 1.8, 0xeeeeee, undefined, 6), 0.6, 0.6, 0.2);
  bow.rotation.z = 0.5;
  g.add(b1, b2, neck, scroll, bow);
  g.position.y = 0.7;
  return g;
}

export function propEggTart() {
  const g = new THREE.Group();
  g.add(at(cyl(0.75, 0.55, 0.35, 0xf2d7a0), 0, 0.18, 0));
  const custard = cyl(0.62, 0.62, 0.18, 0xffc53d, mat(0xffc53d, { roughness: 0.35 }));
  custard.position.y = 0.4;
  g.add(custard, at(sphere(0.12, 0x8a4b1f), 0.15, 0.5, 0.1), at(sphere(0.09, 0x8a4b1f), -0.22, 0.5, -0.12));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.add(at(sphere(0.1, 0xf2d7a0), Math.cos(a) * 0.72, 0.36, Math.sin(a) * 0.72));
  }
  return g;
}

export function propSoda() {
  const g = new THREE.Group();
  const glass = mat(0x7fd0ff, { roughness: 0.2, transparent: true, opacity: 0.85 });
  g.add(at(cyl(0.35, 0.3, 1.1, 0x7fd0ff, glass), 0, 0.55, 0));
  g.add(at(cyl(0.2, 0.35, 0.3, 0x7fd0ff, glass), 0, 1.25, 0));
  g.add(at(cyl(0.16, 0.16, 0.22, 0xd9534f), 0, 1.5, 0));
  g.add(at(rbox(0.5, 0.45, 0.02, 0xffffff, 0.02), 0, 0.55, 0.33));
  const bubbles = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    bubbles.add(
      at(
        sphere(0.05 + (i % 3) * 0.02, 0xffffff, glow(0xffffff, 0.7), 8),
        Math.sin(i * 2.1) * 0.18,
        0.3 + i * 0.15,
        Math.cos(i * 1.7) * 0.18,
      ),
    );
  }
  g.add(bubbles);
  return g;
}

export function propMarathon() {
  const g = new THREE.Group();
  g.add(at(cyl(0.06, 0.06, 1.8, 0xeeeeee), -1.0, 0.9, 0), at(cyl(0.06, 0.06, 1.8, 0xeeeeee), 1.0, 0.9, 0));
  const tape = textPlane("FINISH", 2.1, { w: 512, h: 120, size: 80, color: "#fff", bg: "#d9534f", bold: true });
  tape.position.set(0, 1.3, 0);
  g.add(tape);
  g.add(at(cyl(0.25, 0.25, 0.1, 0xffd166), 0, 0.05, 0.4));
  return g;
}

export function puff(color: THREE.ColorRepresentation, n = 7, seed = 1) {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color, roughness: 1, transparent: true, opacity: 0.9 });
  let s = seed;
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    const a = (i / n) * Math.PI * 2;
    const r = 0.4 + (s / 233280) * 0.5;
    const b = sphere(0.35 + (s / 233280) * 0.3, color, m, 10);
    b.castShadow = false;
    b.position.set(Math.cos(a) * r, 0.3 + Math.sin(a * 1.3) * 0.3, Math.sin(a) * r);
    g.add(b);
  }
  g.visible = false;
  return { group: g, material: m };
}

// ── v4：可读塔罗牌（含像素头像）· 大号字气球 · 小金冠 · 冲击波环 ──────────────────
export function tarotCardV2(
  title: string,
  role: string,
  accent: string,
  portrait?: { img: CanvasImageSource; rect: [number, number, number, number] },
) {
  const g = new THREE.Group();
  const frame = rbox(2.4, 3.5, 0.14, 0xd4a23a, 0.12, mat(0xd4a23a, { metalness: 0.4, roughness: 0.4 }));
  const c = document.createElement("canvas");
  c.width = 320;
  c.height = 480;
  const x = c.getContext("2d")!;
  x.fillStyle = "#fff4dc";
  x.fillRect(0, 0, 320, 480);
  x.fillStyle = accent;
  x.fillRect(0, 0, 320, 64);
  x.fillRect(0, 416, 320, 64);
  x.strokeStyle = accent;
  x.lineWidth = 10;
  x.strokeRect(12, 12, 296, 456);
  if (portrait) {
    x.imageSmoothingEnabled = false;
    const [sx, sy, sw, sh] = portrait.rect;
    x.fillStyle = "#1c1430";
    x.fillRect(58, 92, 204, 204);
    x.drawImage(portrait.img, sx, sy, sw, sh, 64, 98, 192, 192);
  }
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.font = `64px ${FONT}`;
  x.fillStyle = "#2a1a10";
  x.fillText(title, 160, 352);
  x.font = `30px ${FONT}`;
  x.fillStyle = "#ffffff";
  x.fillText(role, 160, 448);
  x.font = `34px ${FONT}`;
  x.fillText("★  ★  ★", 160, 34);
  const frontTex = new THREE.CanvasTexture(c);
  frontTex.colorSpace = THREE.SRGBColorSpace;
  const backTex = textTexture("", {
    w: 320,
    h: 480,
    bg: "#2b1d52",
    lines: ["✦", "DESTINY", "✦"],
    size: 54,
    color: "#ffd166",
    stroke: "#0e081c",
    strokeW: 8,
  });
  const front = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 3.22), new THREE.MeshBasicMaterial({ map: frontTex }));
  front.position.z = 0.08;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 3.22), new THREE.MeshBasicMaterial({ map: backTex }));
  back.rotation.y = Math.PI;
  back.position.z = -0.08;
  g.add(frame, front, back);
  return g;
}

export function balloonBig(ch: string, color: THREE.ColorRepresentation) {
  const g = new THREE.Group();
  const ball = sphere(0.72, color, mat(color, { roughness: 0.35, metalness: 0.05 }), 18);
  ball.scale.set(1, 1.16, 1);
  const knot = at(cone(0.1, 0.16, color), 0, -0.86, 0);
  knot.rotation.x = Math.PI;
  const str = at(cyl(0.012, 0.012, 1.0, 0xe6e6e6, undefined, 6), 0, -1.42, 0);
  const lbl = textPlane(ch, 0.95, { w: 128, h: 128, size: 92, color: "#ffffff", stroke: "#11162a", strokeW: 14 });
  lbl.position.set(0, 0.02, 0.76);
  g.add(ball, knot, str, lbl);
  g.visible = false;
  return g;
}

export function crown() {
  const g = new THREE.Group();
  const gold = mat(0xf2c14e, { metalness: 0.6, roughness: 0.3, emissive: 0x6b4a00, emissiveIntensity: 0.3 });
  g.add(at(cyl(0.26, 0.26, 0.16, 0xf2c14e, gold, 16), 0, 0.08, 0));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    g.add(at(cone(0.07, 0.2, 0xf2c14e, gold, 6), Math.cos(a) * 0.22, 0.26, Math.sin(a) * 0.22));
  }
  g.add(at(sphere(0.055, 0xff4d6d, glow(0xff4d6d, 0.6), 8), 0, 0.1, 0.26));
  g.visible = false;
  return g;
}

export function shockRing(color: THREE.ColorRepresentation = 0xfff2b0) {
  const m = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.035, 8, 56),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  m.visible = false;
  return m;
}
