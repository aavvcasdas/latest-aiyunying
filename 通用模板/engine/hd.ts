// 高清角色图集接入（补丁包 hd-characters，见 hd-characters/安装说明同名原文：
// 仓库根 q-hd-patch.zip 内的《安装说明.md》）。
// 用法与补丁一致：图集里有的帧画高清（drawFrame 离屏绘制成纹理），没有的（豆包等）保持旧图集路径。
// 加载失败或非浏览器环境一律回退旧路径，绝不阻断出片。
import * as THREE from 'three';
import { createHdCharacters, oldFrameScale, type HdCharacters, type HdCharactersData } from './hd-characters/hd-characters.mjs';
import hdData from './hd-characters/hd-characters.json';
import hdImgUrl from './hd-characters/characters-hd.webp';

const DATA = hdData as unknown as HdCharactersData;

let hd: HdCharacters | null = null;
let hdPromise: Promise<boolean> | null = null;

/** 预载高清图集（浏览器；失败返回 false 并保持旧路径）。Film/register 的预加载阶段调用。 */
export function loadHd(): Promise<boolean> {
  if (!hdPromise) {
    hdPromise = (async () => {
      try {
        if (typeof document === 'undefined') return false;
        const img = new Image();
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('高清图集加载失败'));
          img.src = hdImgUrl;
        });
        hd = createHdCharacters(DATA, img);
        return true;
      } catch {
        return false;
      }
    })();
  }
  return hdPromise;
}

export function hdHas(frameName: string): boolean {
  return !!hd?.has(frameName);
}

const cache = new Map<string, { tex: THREE.Texture; w: number; h: number; ax: number; ay: number; ex: number; ey: number }>();

/**
 * 把一帧高清图离屏画到画布并做成纹理（按原生分辨率，unit = (k/oldFrameScale)/unitsPerPixel，
 * 与补丁说明的 unit = k/oldFrameScale 等价换算）。k 为旧代码对该帧的放大倍数（scaleFor）。
 * 无高清帧 / 未加载 / 非浏览器 → null（走旧路径）。
 */
export function hdFrameTexture(frameName: string, k: number): { tex: THREE.Texture; w: number; h: number; ax: number; ay: number; ex: number; ey: number } | null {
  if (!hd || typeof document === 'undefined' || !hd.has(frameName)) return null;
  const cacheKey = `${frameName}@${k}`;
  const hit = cache.get(cacheKey);
  if (hit) return hit;
  const fr = DATA.frames[frameName] as [string, number, number, number, number, number, number];
  const cell = DATA.cells[fr[0]];
  if (!cell) return null;
  const [, moveX, moveY, scaleX, scaleY, rotation] = fr;
  const [, , sw, sh, upp, offX, offY] = cell;
  const unit = (k / oldFrameScale(frameName)) / upp;
  const imgW = sw * upp * unit * Math.abs(scaleX);
  const imgH = sh * upp * unit * Math.abs(scaleY);
  // 图像中心相对站立点（与模块内 translate/drawImage 的推导一致）
  const cx = (moveX + offX) * unit;
  const cy = -(moveY + offY) * unit - imgH / 2;
  const cos = Math.abs(Math.cos(rotation));
  const sin = Math.abs(Math.sin(rotation));
  const ex = (cos * imgW + sin * imgH) / 2;
  const ey = (sin * imgW + cos * imgH) / 2;
  const pad = 6;
  const W = Math.max(1, Math.ceil((ex * 2) + 2 * pad));
  const H = Math.max(1, Math.ceil((ey * 2) + 2 * pad));
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const ax = -cx + ex + pad, ay = -cy + ey + pad; // 脚底锚点在画布中的位置（+ ex/ey 半幅供着色器归一化角色空间）
  hd.drawFrame(ctx, frameName, ax, ay, unit);
  const tex = new THREE.CanvasTexture(canvas);
  tex.flipY = false;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.premultiplyAlpha = false;
  tex.needsUpdate = true;
  const entry = { tex, w: W, h: H, ax, ay, ex, ey };
  if (cache.size > 160) { for (const e of cache.values()) e.tex.dispose(); cache.clear(); }
  cache.set(cacheKey, entry);
  return entry;
}

/** 定格姿势（如 whale 的 back）的高清纹理：同 hdFrameTexture 的取框数学，drawPose 无旋转/缩放/翻转。
 *  返回 sprite 在画布中的 dest 矩形 bbox（像素，y 自画布顶），供背走着色器按精灵相对坐标算腿/尾区域。 */
const poseCache = new Map<string, { tex: THREE.Texture; w: number; h: number; bbox: [number, number, number, number] }>();
export function hdPoseTexture(character: string, pose: string, k: number): { tex: THREE.Texture; w: number; h: number; bbox: [number, number, number, number] } | null {
  if (!hd || typeof document === 'undefined') return null;
  const cellName = `${character}.${pose}`;
  const cell = DATA.cells[cellName];
  if (!cell) return null;
  const cacheKey = `pose:${cellName}@${k}`;
  const hit = poseCache.get(cacheKey);
  if (hit) return hit;
  const [, , sw, sh, upp, offX, offY] = cell;
  const unit = (k / oldFrameScale(`${character}_${pose}`)) / upp;
  const imgW = sw * upp * unit, imgH = sh * upp * unit;
  const pad = 6;
  // drawPose 的 dest 矩形左上 = (ax + offX*unit - imgW/2, ay - offY*unit - imgH)，锚点须让它落在画布内
  const ax = pad + Math.max(0, imgW / 2 - offX * unit);
  const ay = pad + Math.max(0, imgH + offY * unit);
  const W = Math.max(1, Math.ceil(ax + imgW / 2 + offX * unit + pad));
  const H = Math.max(1, Math.ceil(ay - offY * unit + pad));
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  hd.drawPose(ctx, character, pose, ax, ay, unit);
  const tex = new THREE.CanvasTexture(canvas);
  tex.flipY = false;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.premultiplyAlpha = false;
  tex.needsUpdate = true;
  const entry = { tex, w: W, h: H, bbox: [ax + offX * unit - imgW / 2, ay - offY * unit - imgH, imgW, imgH] as [number, number, number, number] };
  if (poseCache.size > 160) { for (const e of poseCache.values()) e.tex.dispose(); poseCache.clear(); }
  poseCache.set(cacheKey, entry);
  return entry;
}
