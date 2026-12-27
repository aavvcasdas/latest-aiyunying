import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { rng } from "./math";

export const C = (s: string | number) => new THREE.Color(s);

/** 全局共享的边缘光参数，导演按场景调整 */
export const RIM = {
  uRimColor: { value: C("#ffd9b0") },
  uRimPower: { value: 0.35 },
};

type SoftOpt = {
  emissive?: string;
  emissiveIntensity?: number;
  vc?: boolean;
  rough?: number;
  side?: THREE.Side;
  transparent?: boolean;
  opacity?: number;
  map?: THREE.Texture;
  flat?: boolean;
};

/** 软 3D 标准材质：高粗糙度 + 菲涅尔边缘光（像黏土/绒面玩具） */
export function soft(color: string, o: SoftOpt = {}) {
  const m = new THREE.MeshStandardMaterial({
    color: C(color),
    roughness: o.rough ?? 0.86,
    metalness: 0,
    vertexColors: !!o.vc,
    side: o.side ?? THREE.FrontSide,
    transparent: !!o.transparent,
    opacity: o.opacity ?? 1,
    flatShading: !!o.flat,
  });
  if (o.map) m.map = o.map;
  if (o.emissive) {
    m.emissive = C(o.emissive);
    m.emissiveIntensity = o.emissiveIntensity ?? 1;
  }
  m.onBeforeCompile = (s) => {
    s.uniforms.uRimColor = RIM.uRimColor;
    s.uniforms.uRimPower = RIM.uRimPower;
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uRimColor; uniform float uRimPower;")
      .replace(
        "#include <opaque_fragment>",
        `{ float rimF = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.6);
           outgoingLight += uRimColor * rimF * uRimPower * (0.35 + diffuseColor.rgb); }
         #include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => "soft";
  return m;
}

export const glow = (color: string, intensity = 1) => new THREE.MeshBasicMaterial({ color: C(color).multiplyScalar(intensity), fog: false });

export function mesh(g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, cast = true, recv = true) {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = cast;
  o.receiveShadow = recv;
  return o;
}
export function group(...children: THREE.Object3D[]) {
  const g = new THREE.Group();
  if (children.length) g.add(...children);
  return g;
}

export const rbox = (w: number, h: number, d: number, r = 0.12) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));

export function paint(g: THREE.BufferGeometry, color: string) {
  const c = C(color);
  const n = g.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    a[i * 3] = c.r;
    a[i * 3 + 1] = c.g;
    a[i * 3 + 2] = c.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g;
}

export function merge(gs: THREE.BufferGeometry[]) {
  const list = gs.map((g) => (g.index ? g.toNonIndexed() : g));
  return mergeGeometries(list, false)!;
}

/** 由若干球体拼成的软团（云、树冠） */
export function puff(seed: number, n: number, rx: number, ry: number, rz: number, r: number, detail = 3) {
  const rand = rng(seed);
  const gs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < n; i++) {
    const u = i / Math.max(1, n - 1);
    const s = new THREE.IcosahedronGeometry(r * (0.6 + rand() * 0.55) * (1 - Math.abs(u - 0.5) * 0.6), detail);
    s.translate((u - 0.5) * 2 * rx + (rand() - 0.5) * r, (rand() - 0.3) * ry, (rand() - 0.5) * 2 * rz);
    gs.push(s);
  }
  return merge(gs);
}

/** 对顶点做噪声扰动（岩石） */
export function smoothed(g: THREE.BufferGeometry) {
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  const m = mergeVertices(g, 1e-4);
  m.computeVertexNormals();
  return m;
}
export function lumpy(src: THREE.BufferGeometry, amp: number, seed = 1, freq = 1.7) {
  src.deleteAttribute("uv");
  src.deleteAttribute("normal");
  const g = mergeVertices(src, 1e-4);
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n =
      Math.sin(v.x * freq + seed) * Math.cos(v.y * freq * 1.3 + seed * 2) +
      Math.sin(v.z * freq * 1.7 + seed * 3) * 0.6 +
      Math.sin((v.x + v.y + v.z) * freq * 2.9 + seed) * 0.3;
    v.multiplyScalar(1 + n * amp);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, srgb = true) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** 柔和圆形光斑贴图 */
let _dot: THREE.Texture | null = null;
export function dotTex() {
  if (_dot) return _dot;
  _dot = canvasTex(128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(0.25, "rgba(255,255,255,0.65)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  });
  return _dot;
}

export function halo(color: string, size: number, opacity = 1) {
  const m = new THREE.SpriteMaterial({ map: dotTex(), color: C(color), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const s = new THREE.Sprite(m);
  s.scale.setScalar(size);
  return s;
}

export const FONT_JP = `"MVJP","Hiragino Maru Gothic ProN","Noto Sans CJK JP",sans-serif`;
export const FONT_CN = `"MVCN","PingFang SC","Noto Sans CJK SC",sans-serif`;
export const FONT_BRUSH = `"MVBrush","Yu Mincho","Noto Serif CJK JP",serif`;

/** 文字贴图（用于场景内立体牌匾等） */
export function textTex(text: string, o: { font?: string; size?: number; color?: string; stroke?: string; sw?: number; w?: number; h?: number; bg?: string; vertical?: boolean } = {}) {
  const size = o.size ?? 200;
  const chars = [...text];
  const w = o.w ?? (o.vertical ? size * 1.3 : Math.ceil(size * (chars.length + 0.4)));
  const h = o.h ?? (o.vertical ? Math.ceil(size * (chars.length * 1.05 + 0.3)) : size * 1.35);
  return canvasTex(w, h, (g) => {
    if (o.bg) {
      g.fillStyle = o.bg;
      g.fillRect(0, 0, w, h);
    }
    g.font = `${size}px ${o.font ?? FONT_BRUSH}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const draw = (s: string, x: number, y: number) => {
      if (o.stroke) {
        g.lineJoin = "round";
        g.lineWidth = o.sw ?? size * 0.14;
        g.strokeStyle = o.stroke;
        g.strokeText(s, x, y);
      }
      g.fillStyle = o.color ?? "#fff";
      g.fillText(s, x, y);
    };
    if (o.vertical) chars.forEach((ch, i) => draw(ch, w / 2, size * 0.68 + i * size * 1.05));
    else draw(text, w / 2, h / 2);
  });
}

export function textPlane(tex: THREE.Texture, height: number, opts: { basic?: boolean } = {}) {
  const img = tex.image as HTMLCanvasElement;
  const w = (height * img.width) / img.height;
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, fog: !opts.basic });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, height), m);
}

export function disposeAll(o: THREE.Object3D) {
  o.traverse((c) => {
    const me = c as THREE.Mesh;
    me.geometry?.dispose?.();
  });
}
