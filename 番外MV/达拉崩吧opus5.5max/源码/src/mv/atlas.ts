import * as THREE from "three";
import { ATLAS_H, ATLAS_W, SPRITES } from "./atlasData";

/** 每个动作组的帧数（例如 act_whale_idle → 8） */
export const ANIM_SETS: Record<string, number> = (() => {
  const out: Record<string, number> = {};
  for (const k of Object.keys(SPRITES)) {
    const m = /^(.*)_(\d+)$/.exec(k);
    if (m) out[m[1]] = Math.max(out[m[1]] ?? 0, Number(m[2]) + 1);
  }
  return out;
})();

export const PX_PER_UNIT = 58;

/** 根据角色与动作名解析出当前帧 key（找不到则逐级回退到 idle） */
export function animKey(name: string, anim: string, t: number, fps = 8): string {
  const candidates =
    anim === "walk"
      ? [`walk_${name}`, `walk_${name}_big`, `act_${name}_float`, `act_${name}_idle`]
      : [`act_${name}_${anim}`, `act_${name}_idle`];
  for (const base of candidates) {
    const n = ANIM_SETS[base];
    if (n) {
      const f = Math.floor(Math.max(0, t) * fps) % n;
      return `${base}_${f}`;
    }
  }
  if (SPRITES[`${name}_idle`]) return `${name}_idle`;
  return Object.keys(SPRITES).find((k) => k.includes(name)) ?? "fx_question";
}

export function loadAtlas(url: string): Promise<{ tex: THREE.Texture; img: HTMLImageElement }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const tex = new THREE.Texture(img);
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.flipY = true;
      tex.needsUpdate = true;
      resolve({ tex, img });
    };
    img.onerror = () => reject(new Error("atlas load failed"));
    img.src = url;
  });
}

/**
 * 「整卡同深度」顶点改写：整张纸片人的深度 = 卡片中心（向相机前移 uPull）的深度。
 * 因此纸片人永远是一张完整的剪纸：要么整体在物体前，要么被前方物体整齐遮挡，
 * 不会再出现身体被柱子 / 马颈 / 另一个角色「切开」的穿模。
 */
const FLAT_DEPTH_CHUNK = `#include <project_vertex>
{
  vec4 anchorView = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  float anchorDist = length(anchorView.xyz);
  anchorView.xyz *= max(0.05, anchorDist - uPull) / max(anchorDist, 0.0001);
  vec4 anchorClip = projectionMatrix * anchorView;
  gl_Position.z = (anchorClip.z / anchorClip.w) * gl_Position.w;
}`;

/** 图集纸片人（无光照真彩色 + 整卡同深度 + 与相机平行朝向） */
export class Billboard {
  group = new THREE.Group();
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  blob: THREE.Mesh<THREE.CircleGeometry, THREE.MeshBasicMaterial>;
  key = "";
  h = 1.5;
  w = 1;
  flip = false;
  flipBase = false;
  move: [number, number] | null = null;
  tintOverride: [number, number, number] | null = null;
  readonly uPull = { value: 0.35 };
  private uv: THREE.BufferAttribute;

  constructor(tex: THREE.Texture, key: string, h?: number) {
    const geo = new THREE.PlaneGeometry(1, 1);
    this.uv = geo.getAttribute("uv") as THREE.BufferAttribute;
    const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide });
    const uPull = this.uPull;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uPull = uPull;
      shader.vertexShader = "uniform float uPull;\n" + shader.vertexShader.replace("#include <project_vertex>", FLAT_DEPTH_CHUNK);
    };
    mat.customProgramCacheKey = () => "flat-depth-sprite";
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(
      new THREE.CircleGeometry(0.5, 24),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.26, depthWrite: false }),
    );
    this.blob.rotation.x = -Math.PI / 2;
    this.blob.position.y = 0.03;
    this.blob.renderOrder = 1;
    this.group.add(this.mesh, this.blob);
    this.setFrame(key, h);
  }

  setFrame(key: string, h?: number) {
    const rect = SPRITES[key] ?? SPRITES["fx_question"];
    const [x, y, w, hh] = rect;
    this.h = h !== undefined ? h : hh / PX_PER_UNIT;
    this.key = key;
    const u0 = x / ATLAS_W;
    const u1 = (x + w) / ATLAS_W;
    const v0 = 1 - (y + hh) / ATLAS_H;
    const v1 = 1 - y / ATLAS_H;
    const a = this.uv;
    a.setXY(0, u0, v1);
    a.setXY(1, u1, v1);
    a.setXY(2, u0, v0);
    a.setXY(3, u1, v0);
    a.needsUpdate = true;
    this.w = (w / hh) * this.h;
    this.mesh.scale.set(this.flip ? -this.w : this.w, this.h, 1);
    this.mesh.position.set(0, this.h / 2 + 0.04, 0);
    this.blob.scale.set(this.w * 0.85, this.h * 0.32, 1);
  }

  setPull(p: number) {
    this.uPull.value = p;
  }

  setFlip(f: boolean) {
    if (f !== this.flip) {
      this.flip = f;
      this.mesh.scale.x = -this.mesh.scale.x;
    }
  }

  setTint(r: number, g: number, b: number) {
    this.mesh.material.color.setRGB(r, g, b);
  }
}

export function drawSprite(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  key: string,
  x: number,
  y: number,
  scale: number,
  align: "lt" | "cb" = "lt",
) {
  const r = SPRITES[key];
  if (!r) return;
  const [sx, sy, sw, sh] = r;
  const w = sw * scale;
  const h = sh * scale;
  ctx.imageSmoothingEnabled = false;
  if (align === "cb") ctx.drawImage(img, sx, sy, sw, sh, x - w / 2, y - h, w, h);
  else ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  ctx.imageSmoothingEnabled = true;
}
