// 歌词条：延续老版——每个字是一块立体拼图卡（相邻卡凸榫咬凹槽），字是挤出的立体字；关键词换色。
// 唱到哪个字弹出哪块卡（逐字实测时间），当前字随鼓点轻跳；整句唱完后按顺序向下翻走。
import * as THREE from 'three';
import { LINES, TITLE, type Kind, type Line } from './lyrics';
import { backOut, clamp, ease5, pieceGeo, toon, type Tabs } from './kit';
import { glyphGeo } from './glyphs';

const easeIn = (x: number) => Math.pow(clamp(x), 3);
const PAL: Record<Kind, [number, number]> = {
  base: [0xfff3dc, 0x3b3355], gold: [0xffc857, 0xa8321f], pink: [0xff9eb8, 0x7a1f45], blue: [0x9fdcff, 0x1d3d7a], grey: [0xc3c6cf, 0x3f434d],
};
interface Tile { holder: THREE.Group; ghost: THREE.Mesh; x: number; t: number }
interface RL { g: THREE.Group; tiles: Tile[]; end: number; t0: number }

export class LyricRig {
  root = new THREE.Group(); private lines: RL[] = [];
  constructor() {
    const ghostMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.17, depthWrite: false });
    const build = (ln: Line) => {
      const g = new THREE.Group(); g.visible = false; this.root.add(g);
      const title = !!ln.title; const chars = Array.from(ln.text); const n = chars.length;
      const pitch = title ? 0.84 : n > 13 ? 0.52 : 0.55; const sc = title ? 0.82 : n > 13 ? 0.505 : 0.535;
      const kinds: Kind[] = Array(n).fill('base');
      for (const [s, len, k] of ln.kw) for (let j = s; j < s + len && j < n; j++) kinds[j] = k;
      let prevR = 0; const tiles: Tile[] = [];
      for (let i = 0; i < n; i++) {
        const r = i === n - 1 ? 0 : i % 2 === 0 ? 1 : -1; const tabs: Tabs = [0, r, 0, -prevR]; prevR = r;
        const [tc, gc] = PAL[kinds[i]]; const holder = new THREE.Group();
        const tile = new THREE.Mesh(pieceGeo(tabs, 0.16), toon(tc)); tile.scale.set(sc, sc, 1);
        const gs = sc * 0.6; const glyph = new THREE.Mesh(glyphGeo(chars[i]), toon(gc)); glyph.scale.setScalar(gs); glyph.position.z = 0.13 + 0.15 * gs;
        holder.add(tile, glyph);
        const ghost = new THREE.Mesh(pieceGeo(tabs, 0.02), ghostMat); ghost.scale.set(sc, sc, 1);
        const x = (i - (n - 1) / 2) * pitch; holder.position.set(x, 0, 0); ghost.position.set(x, 0, -0.06);
        g.add(holder, ghost); tiles.push({ holder, ghost, x, t: ln.ct[i] });
      }
      g.position.y = title ? 2.0 : -2.22;
      this.lines.push({ g, tiles, end: ln.t1, t0: ln.ct[0] });
    };
    LINES.forEach(build); build(TITLE);
  }
  update(T: number, hit: number) {
    for (const L of this.lines) {
      const vis = T >= L.t0 - 0.35 && T < L.end + 0.75; L.g.visible = vis; if (!vis) continue;
      let cur = -1; L.tiles.forEach((tl, i) => { if (T >= tl.t) cur = i; });
      L.tiles.forEach((tl, i) => {
        const s = T - tl.t; const h = tl.holder; const out = T - L.end - i * 0.028;
        if (s < 0) { h.visible = false; tl.ghost.visible = out < 0 && T >= L.t0 - 0.35; return; }
        tl.ghost.visible = false;
        const p = clamp(s / 0.26); const b = backOut(p, 2.2);
        let y = (1 - ease5(p)) * 0.75; let sc = 0.22 + 0.78 * b; let rx = 0;
        const x = tl.x - (1 - b) * 0.4, z = (1 - p) * 1.3; const rz = (1 - b) * 0.95, ry = (1 - ease5(p)) * -1.35;
        if (p >= 1) y += Math.sin(T * 3.1 + i * 0.7) * 0.018;
        if (i === cur && out < 0) { const k = Math.exp(-s * 3); sc *= 1 + 0.13 * k + 0.05 * hit; y += 0.09 * k; }
        if (out > 0) { const q = clamp(out / 0.3); if (q >= 1) { h.visible = false; return; } rx = -easeIn(q) * Math.PI * 0.6; y -= easeIn(q) * 0.55; sc *= 1 - easeIn(q); }
        h.visible = true; h.position.set(x, y, z); h.rotation.set(rx, ry, rz); h.scale.setScalar(Math.max(0.001, sc));
      });
    }
  }
}
