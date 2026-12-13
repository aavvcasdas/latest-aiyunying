// 软 3D 道具：全部用代码搭建（不生图）
import { THREE, RoundedBoxGeometry, radialTex, drawSprite, gradientMap } from './kit';

const std = (c: number, o: THREE.MeshStandardMaterialParameters = {}) => { const { roughness, metalness, ...rest } = o; void roughness; void metalness; return new THREE.MeshToonMaterial({ color: c, gradientMap: gradientMap(), ...(rest as THREE.MeshToonMaterialParameters) }); };
const sh = <T extends THREE.Object3D>(o: T) => { o.traverse(m => { if ((m as THREE.Mesh).isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };

/** 带凸点的拼图块 */
export function piece(color: number, s = 1) {
  const g = new THREE.Group(); const m = std(color, { roughness: 0.6 });
  g.add(new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.9, 0.24, 3, 0.1), m));
  const k1 = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), m); k1.position.set(0.5, 0, 0); k1.scale.z = 0.7;
  const k2 = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), m); k2.position.set(0, 0.5, 0); k2.scale.z = 0.7;
  g.add(k1, k2); g.scale.setScalar(s); return sh(g);
}
export function heart(color: number, s = 1, emissive = 0.35) {
  const sp = new THREE.Shape(); sp.moveTo(0, -0.45); sp.bezierCurveTo(-0.62, -0.05, -0.5, 0.5, 0, 0.22); sp.bezierCurveTo(0.5, 0.5, 0.62, -0.05, 0, -0.45);
  const geo = new THREE.ExtrudeGeometry(sp, { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 4, curveSegments: 18 }); geo.translate(0, 0, -0.08);
  const m = new THREE.Mesh(geo, std(color, { emissive: color, emissiveIntensity: emissive, roughness: 0.45 })); m.scale.setScalar(s); return sh(m);
}
export function puff(color: number, s = 1) {
  const g = new THREE.Group(); const m = std(color, { roughness: 1 });
  ([[0, 0, 0, 1], [0.95, -0.12, 0.1, 0.72], [-0.95, -0.16, 0, 0.7], [0.45, 0.5, 0, 0.68], [-0.42, 0.42, 0.1, 0.6], [0, -0.1, 0.5, 0.7]] as number[][]).forEach(([x, y, z, r]) => {
    const p = new THREE.Mesh(new THREE.SphereGeometry(r * 0.9, 18, 14), m); p.position.set(x, y, z); g.add(p);
  });
  g.scale.setScalar(s); return sh(g);
}
export function raft() {
  const g = new THREE.Group(); const w = std(0xd9a066, { roughness: 0.9 }), w2 = std(0xb8804a, { roughness: 0.9 });
  [-0.84, -0.28, 0.28, 0.84].forEach((z, i) => { const b = new THREE.Mesh(new RoundedBoxGeometry(3.2, 0.16, 0.5, 2, 0.05), i % 2 ? w : w2); b.position.set(0, 0.09, z); g.add(b); });
  [-1.1, 1.1].forEach(x => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 2.1, 14).rotateX(Math.PI / 2), w2); l.position.set(x, -0.04, 0); g.add(l); });
  const flag = new THREE.Group(); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 8), std(0xf4efe6)); pole.position.y = 0.8;
  const f = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.45), new THREE.MeshStandardMaterial({ color: 0xff9f43, side: THREE.DoubleSide })); f.position.set(0.37, 1.35, 0);
  flag.add(pole, f); flag.position.set(-1.35, 0.1, -0.7); g.add(flag); g.userData.flag = f; return sh(g);
}
export function cup() {
  const g = new THREE.Group(); const w = std(0xfffaf0, { roughness: 0.4 });
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.2, 20), w); c.position.y = 0.16;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.15, 0.05, 20), std(0x6fa8ff)); band.position.y = 0.19;
  const sa = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.04, 20), w); sa.position.y = 0.02;
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 8, 14), w); h.position.set(0.19, 0.16, 0);
  const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.01, 18), std(0xc98a4b)); tea.position.y = 0.255;
  g.add(c, band, sa, h, tea); return sh(g);
}
export function bowl() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.5, 26, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf2f7ff, roughness: 0.35, side: THREE.DoubleSide }));
  b.position.y = 0.5; const rim = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.03, 8, 30).rotateX(Math.PI / 2), std(0x4a8cff)); rim.position.y = 0.5;
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 14), new THREE.MeshStandardMaterial({ color: 0xffe08a, emissive: 0xffc94a, emissiveIntensity: 1.2 })); orb.position.y = 0.5; orb.scale.setScalar(0.01);
  g.add(b, rim, orb); g.userData.orb = orb; return sh(g);
}
export function globe(r = 4.2) {
  const g = new THREE.Group();
  const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), new THREE.MeshPhysicalMaterial({ color: 0xcfe9ff, transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0, side: THREE.DoubleSide, depthWrite: false }));
  dome.position.y = r; const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.78, r * 0.92, 1.1, 40), std(0x7a5a3a)); base.position.y = -0.55;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.78, 0.12, 10, 50).rotateX(Math.PI / 2), std(0xf0c987, { metalness: 0.5, roughness: 0.3 })); ring.position.y = 0.02;
  const hl = new THREE.Mesh(new THREE.SphereGeometry(r * 0.98, 24, 16, 0.4, 0.6, 0.5, 0.5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false })); hl.position.y = r;
  g.add(base, ring, dome, hl); g.userData.dome = dome; return g;
}
function faceTex(rim = '#fff', bg = '#fffaf0', fg = '#35507a') {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!;
  g.fillStyle = rim; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.fillStyle = bg; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.fill();
  g.strokeStyle = fg; g.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = i % 3 ? 5 : 10; g.beginPath(); g.moveTo(128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); g.lineTo(128 + Math.sin(a) * 106, 128 - Math.cos(a) * 106); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function clockProp(body: number, rim = '#ffd89a', bg = '#fffaf0') {
  const g = new THREE.Group();
  const d = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.3, 48).rotateX(Math.PI / 2), std(body, { roughness: 0.5 }));
  const f = new THREE.Mesh(new THREE.CircleGeometry(0.96, 48), new THREE.MeshBasicMaterial({ map: faceTex(rim, bg) })); f.position.z = 0.16;
  const mk = (len: number, wd: number, c: number) => { const p = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(wd, len, 0.05), std(c)); b.position.y = len / 2 - 0.08; p.add(b); p.position.z = 0.2; return p; };
  const hr = mk(0.5, 0.1, 0x35507a), mn = mk(0.78, 0.07, 0xff7a59);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), std(0x35507a)); cap.position.z = 0.22;
  g.add(d, f, hr, mn, cap); g.userData.set = (h: number, m: number) => { hr.rotation.z = -h; mn.rotation.z = -m; };
  return sh(g);
}
export function glow(color: number, size: number, op = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex(), color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: op }));
  s.scale.setScalar(size); s.renderOrder = 4; return s;
}
export function lantern(color = 0xffb84a) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 16), new THREE.MeshToonMaterial({ gradientMap: gradientMap(), color, emissive: color, emissiveIntensity: 1.1, transparent: true, opacity: 0.92 })); b.scale.y = 1.2;
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.1, 12), std(0x7a4a2a)); top.position.y = 0.5;
  const bot = top.clone(); bot.position.y = -0.5;
  const gl = glow(color, 2.6, 0.8); g.add(b, top, bot, gl); g.userData.glow = gl; return g;
}
export function door() {
  const g = new THREE.Group(); const m = std(0xf6e9d4);
  const L = new THREE.Mesh(new RoundedBoxGeometry(0.2, 3.4, 0.4, 2, 0.05), m); L.position.set(-0.9, 1.7, 0);
  const R = L.clone(); R.position.x = 0.9; const T = new THREE.Mesh(new RoundedBoxGeometry(2.0, 0.22, 0.4, 2, 0.05), m); T.position.set(0, 3.4, 0);
  const light = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 3.3), new THREE.MeshBasicMaterial({ map: radialTex([[0, 'rgba(255,255,240,1)'], [0.7, 'rgba(255,230,170,.95)'], [1, 'rgba(255,200,120,.85)']]), transparent: true, depthWrite: false })); light.position.set(0, 1.7, -0.05);
  g.add(L, R, T, light); g.userData.light = light; return sh(g);
}

/* ───────── 回忆画面（画在 2D 画布上，贴到相框/拼图） ───────── */
export function paintMemory(kind: number, w = 320, h = 240): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!;
  const skies: [string, string][] = [['#ffd6a5', '#ffb4a2'], ['#8aa1b8', '#c9d6df'], ['#1e2a5a', '#6a4c93'], ['#bde0fe', '#e2f0ff'], ['#ffe5b4', '#ffc8dd'], ['#2b3a67', '#f4a261']];
  const [a, b] = skies[kind % skies.length]; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = kind % 6 === 2 ? '#25305c' : kind % 6 === 3 ? '#8fd3fe' : '#4d8fd6'; g.fillRect(0, h * 0.68, w, h * 0.32);
  g.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 6; i++) g.fillRect((i * 57 + kind * 31) % w, h * 0.72 + (i % 3) * 14, 36, 4);
  if (kind % 6 === 2 || kind % 6 === 5) { for (let i = 0; i < 14; i++) { g.fillStyle = ['#fff3a0', '#ff9ec7', '#9ee7ff'][i % 3]; const x = (i * 83 + kind * 17) % w, y = 20 + (i * 47) % (h * 0.4); g.fillRect(x, y, 3, 3); g.fillRect(x - 5, y, 13, 1); g.fillRect(x, y - 5, 1, 13); } }
  if (kind % 6 === 1) { g.fillStyle = '#6f7f94'; [[60, 40], [170, 30], [250, 50]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 26, 0, 7); g.arc(x + 24, y + 6, 20, 0, 7); g.fill(); }); }
  if (kind % 6 === 3) { g.fillStyle = 'rgba(255,255,255,.9)'; [[80, 50], [230, 40]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 22, 0, 7); g.arc(x + 22, y + 5, 17, 0, 7); g.fill(); }); }
  g.fillStyle = '#d9a066'; g.fillRect(w * 0.18, h * 0.64, w * 0.64, 10);
  drawSprite(g, 'whale', kind % 2 ? 'idle' : 'sway', kind, w * 0.38, h * 0.67, h * 0.46);
  drawSprite(g, 'claude', kind % 2 ? 'read' : 'idle', kind, w * 0.62, h * 0.67, h * 0.46, true);
  return c;
}
export function canvasTex(c: HTMLCanvasElement) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
export function polaroid(kind: number) {
  const g = new THREE.Group();
  const card = new THREE.Mesh(new RoundedBoxGeometry(1.7, 2.0, 0.07, 2, 0.03), std(0xfffbf2, { roughness: 0.6 })); g.add(card);
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.05), new THREE.MeshBasicMaterial({ map: canvasTex(paintMemory(kind)) })); pic.position.set(0, 0.2, 0.04); g.add(pic);
  g.userData.pic = pic; return sh(g);
}

/** 整幅"回忆拼图"：24 块，每块贴着大图的一格 */
export function board(cols = 6, rows = 4) {
  const W = 768, H = 512; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#ff9a8b'); gr.addColorStop(0.55, '#ffd6a5'); gr.addColorStop(1, '#fff2cc'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = '#fff6d6'; g.beginPath(); g.arc(560, 190, 70, 0, 7); g.fill();
  g.fillStyle = '#5aa0e8'; g.fillRect(0, 300, W, 212); g.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 14; i++) g.fillRect((i * 97) % W, 320 + (i % 5) * 30, 70, 6);
  g.fillStyle = '#d9a066'; g.fillRect(180, 336, 420, 22); g.fillStyle = '#b8804a'; g.fillRect(180, 358, 420, 8);
  const fr = [['kimi', 'idle', 90, 0], ['qwen', 'sway', 150, 1], ['doubao', 'idle', 650, 2], ['zai', 'idle', 710, 3]] as [string, string, number, number][];
  fr.forEach(([k, a, x, i]) => drawSprite(g, k, a, i, x, 330, 120, x > 400));
  drawSprite(g, 'whale', 'wave', 1, 330, 340, 230); drawSprite(g, 'claude', 'idle', 2, 470, 340, 230, true);
  g.fillStyle = '#ffffff'; g.font = 'bold 40px sans-serif'; g.fillText('♥', 392, 190);
  const tex = canvasTex(c); const grp = new THREE.Group(); const pieces: THREE.Group[] = [];
  const m = std(0xeaf2ff, { roughness: 0.5 });
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const p = new THREE.Group(); const b = new THREE.Mesh(new RoundedBoxGeometry(0.97, 0.97, 0.12, 2, 0.06), m); b.castShadow = true; p.add(b);
    const t = tex.clone(); t.needsUpdate = true; t.repeat.set(1 / cols, 1 / rows); t.offset.set(q / cols, 1 - (r + 1) / rows);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.93, 0.93), new THREE.MeshBasicMaterial({ map: t })); f.position.z = 0.065; p.add(f);
    p.userData.home = new THREE.Vector3(q - (cols - 1) / 2, (rows - 1) / 2 - r, 0); p.userData.i = r * cols + q;
    grp.add(p); pieces.push(p);
  }
  grp.userData.pieces = pieces; grp.userData.canvas = c; return grp;
}
