// 立体字：ZCOOL KuaiLe 子集 → 逐字挤出成 3D 几何（沿用老版写法）
import * as THREE from 'three';
import { TTFLoader } from 'three/examples/jsm/loaders/TTFLoader.js';
import { Font } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import fontUrl from '../assets/zcool.ttf';
import { toon, toonU } from './kit';

let font: Font | null = null;
export const FONT_FAMILY = 'MVFont';

export async function loadFont() {
  const ab = await (await fetch(fontUrl)).arrayBuffer();
  font = new Font(new TTFLoader().parse(ab.slice(0)) as never);
  try { const ff = new FontFace(FONT_FAMILY, ab.slice(0)); await ff.load(); document.fonts.add(ff); } catch (e) { console.warn('页面字体注册失败', e); }
}

const gcache = new Map<string, THREE.BufferGeometry>();
/** 一个字的几何（字号 1，居中，厚 0.22） */
export function glyphGeo(ch: string): THREE.BufferGeometry {
  let g = gcache.get(ch);
  if (!g) {
    if (!font) throw new Error('[glyph] 字体还没加载');
    const tg = new TextGeometry(ch, { font, size: 1, depth: 0.22, curveSegments: 4, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.022, bevelSegments: 2 });
    tg.computeBoundingBox(); const bb = tg.boundingBox!;
    tg.translate(-(bb.min.x + bb.max.x) / 2, -(bb.min.y + bb.max.y) / 2, -(bb.min.z + bb.max.z) / 2);
    g = tg; gcache.set(ch, g);
  }
  return g;
}
export function preloadGlyphs(text: string) { for (const ch of new Set(text)) if (ch.trim()) glyphGeo(ch); }

/** 场景里的立体词（关键词浮字） */
export interface Word { group: THREE.Group; chars: THREE.Mesh[] }
export function makeWord(text: string, face: number, side: number, size = 1, emissive = 0): Word {
  const fm = emissive ? toonU(face, face, emissive) : toon(face), sm = toon(side);
  const group = new THREE.Group(); const chars: THREE.Mesh[] = []; const list = Array.from(text); const n = list.length;
  list.forEach((ch, i) => {
    const m = new THREE.Mesh(glyphGeo(ch), [fm, sm]); m.scale.setScalar(size); m.position.x = (i - (n - 1) / 2) * size * 1.1; m.castShadow = true;
    m.userData.x0 = m.position.x; m.userData.s0 = size; group.add(m); chars.push(m);
  });
  group.visible = false; group.renderOrder = 3; return { group, chars };
}
