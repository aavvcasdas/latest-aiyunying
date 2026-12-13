// 镜头公用：Shot 类型、道具注册、烟花、海面、文字牌
import { THREE, Cloud, TileOut, col, clamp, lerp, outCubic, hash, sm } from './kit';
import { piece, heart, puff, raft, cup, bowl, globe, clockProp, glow, lantern, door, polaroid, board } from './props';
import type { Ctx, CamCtl } from './engine';

export interface Shot {
  t0: number; t1: number; li?: number; lead?: number; name: string; sky: [number, number, number?]; fog?: [number, number];
  tr?: 'cut' | 'flash' | 'fade' | 'white'; out?: 'fade' | 'white';
  run: (lt: number, d: number, c: Ctx) => void;
  cam: (lt: number, d: number, cm: CamCtl, c: Ctx) => void;
}

export const PAL = [0xff9ec7, 0xffd166, 0x7fd8ff, 0xb9a3ff, 0x8affc1, 0xffa07a, 0xfff1a8, 0x9bf6ff];
export const FONT = '"MVFont","ZCOOL KuaiLe","PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';

export function textPlane(str: string, h = 0.7, color = '#35507a', bubble = true, glowC = '') {
  const c = document.createElement('canvas'); const g = c.getContext('2d')!; const fs = 96;
  g.font = `${fs}px ${FONT}`; const w = Math.ceil(g.measureText(str).width) + (bubble ? 90 : 60); c.width = w; c.height = fs + 70;
  g.font = `${fs}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (bubble) { g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.roundRect(6, 6, w - 12, c.height - 12, 44); g.fill(); g.strokeStyle = '#ffb3c8'; g.lineWidth = 6; g.stroke(); }
  if (glowC) { g.shadowColor = glowC; g.shadowBlur = 28; }
  g.fillStyle = color; g.fillText(str, w / 2, c.height / 2 + 4); if (glowC) g.fillText(str, w / 2, c.height / 2 + 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * w / c.height, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  m.renderOrder = 6; return m;
}

/** 场景立体关键词池：[名字, 文字, 正面色, 侧面色, 字号, 自发光] */
export const WORDS: [string, string, number, number, number, number?][] = [
  ['渺小', '渺小', 0xffd166, 0xb5651d, 0.32], ['挫败', '挫败', 0x8b90a3, 0x3f434d, 0.5], ['光明', '光明', 0xffe08a, 0xc8781e, 0.55, 0.6], ['大海', '大海', 0x9fdcff, 0x1d3d7a, 1.1],
  ['取代', '不可取代', 0xffc857, 0xa8321f, 0.42], ['发呆', '发呆', 0xc3c6cf, 0x3f434d, 0.4], ['阴霾', '阴霾', 0x6b7385, 0x2a2e3a, 0.9], ['快乐', '快乐', 0xffd166, 0xb5651d, 0.45], ['淘汰', '淘汰', 0x8b90a3, 0x3f434d, 0.45],
  ['情话', '情话', 0xff9eb8, 0x7a1f45, 0.45, 0.3], ['烟花', '烟花', 0xffc857, 0xa8321f, 1.1, 0.5], ['刹那', '一刹那', 0xfff3dc, 0x3b3355, 0.6], ['自拔', '无法自拔', 0xff9eb8, 0x7a1f45, 0.55],
  ['时差', '时差', 0x9fdcff, 0x1d3d7a, 0.8], ['放下', '放下', 0xff9eb8, 0x7a1f45, 0.5], ['炙热', '炙热', 0xff8a3c, 0x8a2a10, 0.7, 0.6], ['爱自己', '爱自己', 0xff9eb8, 0x7a1f45, 0.5],
  ['脑海', '脑海', 0x9fdcff, 0x1d3d7a, 0.5], ['小孩', '小孩', 0xffd166, 0xb5651d, 0.42], ['未来', '未来', 0xffd6f5, 0x6a3a8a, 0.4, 0.4], ['醒来', '醒来', 0xc3c6cf, 0x3f434d, 0.6],
  ['谢谢', '谢谢', 0xffc857, 0xa8321f, 0.5], ['不理不睬', '不理不睬', 0xc3c6cf, 0x3f434d, 0.55], ['告白', '告白', 0xff9eb8, 0x7a1f45, 0.55], ['拜拜', '拜拜', 0xfff3dc, 0x3b3355, 0.6],
  ['回忆', '回忆', 0xffc857, 0xa8321f, 0.7, 0.4], ['为何', '为何', 0xc3c6cf, 0x3f434d, 0.9], ['过去', '过去', 0xd8c8a8, 0x5a4a3a, 0.8], ['证明', '证明', 0xffc857, 0xa8321f, 0.6],
  ['天各一方', '天各一方', 0x9fdcff, 0x1d3d7a, 0.9], ['余生动听', '余生动听', 0xffd166, 0xb5651d, 0.6, 0.5],
];

export const MSGS = ['晚安', '吃饱了吗', '别逞强', '我在', '笑一个', '谢谢你'];

export function buildProps(reg: Record<string, THREE.Object3D>, scene: THREE.Scene) {
  const add = (n: string, o: THREE.Object3D) => { o.visible = false; scene.add(o); reg[n] = o; return o; };
  add('raft', raft()); add('raft2', raft()); add('cup', cup()); add('cup2', cup()); add('bowl', bowl()); add('globe', globe(4.2));
  add('clockD', clockProp(0xffb347, '#ffd89a', '#fff8e6')); add('clockN', clockProp(0x4a5fa8, '#8aa0ff', '#e8efff'));
  add('door', door()); add('board', board());
  for (let i = 0; i < 12; i++) add('pg' + i, piece(0x7b8497));
  for (let i = 0; i < 30; i++) add('pc' + i, piece(PAL[i % PAL.length]));
  for (let i = 0; i < 8; i++) { add('pw' + i, puff(0xffffff)); add('pk' + i, puff(0x6b7385)); }
  for (let i = 0; i < 8; i++) add('hr' + i, heart(0xff7eb6, 0.5));
  add('hrO', heart(0xff9a3c, 1, 0.5)); add('hrM', heart(0xff6fa5, 1, 0.5));
  for (let i = 0; i < 3; i++) add('lan' + i, lantern(i === 0 ? 0xffb84a : i === 1 ? 0xff9ec7 : 0x9fe3ff));
  for (let i = 0; i < 9; i++) add('pol' + i, polaroid(i));
  MSGS.forEach((m, i) => add('msg' + i, textPlane(m)));
  add('tagFriend', textPlane('朋友', 0.9, '#4a7fc9'));
  // 水面
  add('pond', new THREE.Mesh(new THREE.CircleGeometry(6.5, 56).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x3a78c0, transparent: true, opacity: 0.6, roughness: 0.15, metalness: 0.2, depthWrite: false })));
  // 梦泡泡
  add('bubble', new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), new THREE.MeshPhysicalMaterial({ color: 0xffd6f5, transparent: true, opacity: 0.2, roughness: 0.05, iridescence: 1, side: THREE.DoubleSide, depthWrite: false })));
  // 太阳球
  const sb = new THREE.Group(); sb.add(new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), new THREE.MeshBasicMaterial({ color: 0xfff2c0, fog: false })), glow(0xffb347, 5)); add('sunBall', sb);
  // 昼夜分裂背景
  { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d')!;
    let gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#8fd3ff'); gr.addColorStop(1, '#fff1c9'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0b1030'); gr.addColorStop(1, '#3b3f8f'); g.fillStyle = gr; g.fillRect(256, 0, 256, 256);
    g.fillStyle = '#fff6c9'; g.beginPath(); g.arc(120, 70, 26, 0, 7); g.fill(); g.fillStyle = '#eaf0ff'; g.beginPath(); g.arc(400, 70, 24, 0, 7); g.fill(); g.fillStyle = '#0b1030'; g.beginPath(); g.arc(410, 64, 20, 0, 7); g.fill();
    g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) g.fillRect(262 + hash(i) * 244, hash(i + 50) * 200, 2, 2);
    g.fillStyle = '#ffd36b'; g.fillRect(253, 0, 6, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    add('splitBG', new THREE.Mesh(new THREE.PlaneGeometry(90, 45), new THREE.MeshBasicMaterial({ map: t, fog: false }))); }
  // 迷你风景岛
  const isl = (n: string, top: number, deco: (g: THREE.Group) => void) => {
    const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 1.6, 0.8, 32), new THREE.MeshStandardMaterial({ color: top, roughness: 0.8 })); b.position.y = -0.4; b.castShadow = b.receiveShadow = true; g.add(b);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.2, 1.2, 28), new THREE.MeshStandardMaterial({ color: 0xc9b79c, roughness: 1 })); s.position.y = -1.3; g.add(s); deco(g); add(n, g);
  };
  isl('isl0', 0x5aa9e6, g => { const r = raft(); r.scale.setScalar(0.5); r.position.y = 0.05; g.add(r); const c1 = cup(); c1.scale.setScalar(0.8); c1.position.set(0.2, 0.18, 0.2); g.add(c1); });
  isl('isl1', 0x8c97a8, g => { const p = puff(0x6b7385, 0.7); p.position.y = 2.3; g.add(p); const q = puff(0xffffff, 0.45); q.position.set(1.0, 1.6, 0.2); g.add(q); });
  isl('isl2', 0x1c2455, g => { [0xff9ec7, 0xffd166, 0x7fd8ff].forEach((c, i) => { const s = glow(c, 2.2 + i * 0.4); s.position.set(-0.8 + i * 0.8, 1.6 + (i % 2) * 0.6, 0); g.add(s); }); });
  isl('isl3', 0xffc2dc, g => { const b = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 18), new THREE.MeshPhysicalMaterial({ color: 0xffd6f5, transparent: true, opacity: 0.25, roughness: 0.05 })); b.position.y = 1.2; g.add(b); const h = heart(0xff7eb6, 0.8); h.position.y = 1.2; g.add(h); });
}

/* ───────── 烟花（闭式，可拖进度条） ───────── */
export interface Launch { t: number; x: number; y: number; z: number; c: [number, number, number]; sz?: number }
export function fw(cl: Cloud, T: number, L: Launch[], alpha = 1) {
  const P = 52;
  cl.run(L.length * P, (i, o) => {
    const l = L[Math.floor(i / P)], j = i % P; const age = T - l.t; o.a = 0; o.s = 0;
    if (age < 0) return; const rise = 0.85;
    if (age < rise) { if (j) return; const u = age / rise; o.x = l.x; o.z = l.z; o.y = lerp(-0.2, l.y, outCubic(u)); o.r = 1; o.g = 0.9; o.b = 0.7; o.a = alpha; o.s = 0.3; return; }
    const ba = age - rise; if (ba > 3.2) return;
    const phi = Math.acos(1 - 2 * (j + 0.5) / P), th = j * 2.39996; const sp = (l.sz ?? 1) * 3.3 * (0.72 + 0.28 * hash(j * 3 + l.t * 7));
    const r = sp * (1 - Math.exp(-2.3 * ba)) / 1.0;
    o.x = l.x + Math.sin(phi) * Math.cos(th) * r; o.y = l.y + Math.cos(phi) * r - 0.75 * ba * ba; o.z = l.z + Math.sin(phi) * Math.sin(th) * r;
    const fl = 0.75 + 0.25 * Math.sin(ba * 30 + j * 5); o.r = l.c[0]; o.g = l.c[1]; o.b = l.c[2]; o.a = alpha * Math.pow(clamp(1 - ba / 3.2), 1.4) * fl; o.s = 0.34 * (1 - ba / 4.2);
  });
}

/* ───────── 海：软 3D 拼图海（砖块起伏） ───────── */
export const hopY = (t: number, rate = 2, h = 0.45) => Math.abs(Math.sin(Math.PI * t * rate)) * h;
export const palC = (p: [number, number, number]) => p.map(h => col(h)) as [THREE.Color, THREE.Color, THREE.Color];
export function seaAt(x: number, z: number, T: number, t: TileOut, cs: [THREE.Color, THREE.Color, THREE.Color], amp = 1) {
  const w = Math.sin(x * 0.55 + T * 1.6) * 0.16 + Math.sin(z * 0.7 - T * 1.25) * 0.13 + Math.sin((x + z) * 0.35 + T * 0.9) * 0.1;
  t.y = -0.35 + w * amp; const k = clamp((w + 0.3) / 0.6);
  t.c.copy(cs[0]).lerp(cs[1], k); if (w > 0.2) t.c.lerp(cs[2], (w - 0.2) * 1.6 * amp);
}
export function seaTiles(c: Ctx, T: number, o: { x: number; z: number; hole?: number; dark?: number; pal?: [number, number, number]; amp?: number }) {
  const cs = palC(o.pal ?? [0x2f7fc8, 0x5aa9e6, 0xcdeeff]); c.ground = true;
  c.field.update((x, z, t: TileOut) => {
    seaAt(x, z, T, t, cs, o.amp ?? 1);
    if (o.hole && Math.hypot(x - o.x, z - o.z) < o.hole) t.y -= 0.4;
    if (o.dark) t.c.multiplyScalar(1 - o.dark);
  });
}

/** 星空 / 闪光粒子（glow 层） */
export function stars(c: Ctx, T: number, n = 160, a = 1) {
  c.glow2.run(n, (i, o) => {
    const th = hash(i) * Math.PI * 2, ph = 0.15 + hash(i + 9) * 0.85;
    o.x = Math.cos(th) * 60 * (1 - ph * 0.3); o.z = -30 - hash(i + 4) * 14; o.y = 4 + ph * 34;
    const tw = 0.55 + 0.45 * Math.sin(T * (1 + hash(i + 3) * 2) + i); o.r = 1; o.g = 1; o.b = 0.92; o.a = a * tw; o.s = 0.5 + hash(i + 2) * 0.6;
  });
}

export const grayHex = (v: number) => (Math.round(v * 255) << 16) | (Math.round(v * 255) << 8) | Math.round(v * 255);
export { sm };
