import * as THREE from "three";
import type { MvSet, Ctx } from "./engine";
import { Actor, Spr, type Who } from "./actor";
import { TXT } from "./copy";
import { canvas, clamp, CUT, E, glow, hit, lerp, M, motes, openBook, P, padlock, paper, pop, quill, rng, sign, sky, texOf, U, burst, bitTex } from "./kit";

function planks(c1: string, c2: string) {
  const [c, x] = canvas(256, 256); x.fillStyle = c1; x.fillRect(0, 0, 256, 256); const R = rng(9);
  for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? c2 : c1; x.fillRect(0, i * 32, 256, 31); x.fillStyle = "rgba(0,0,0,0.35)"; x.fillRect(0, i * 32 + 31, 256, 1); x.fillRect(R() * 256, i * 32, 1, 32); }
  for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(0,0,0,${R() * 0.08})`; x.fillRect(R() * 256, R() * 256, 8 + R() * 30, 1); }
  const t = texOf(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
export function stars(n = 500, r = 250, seed = 4) {
  const g = new THREE.BufferGeometry(); const p = new Float32Array(n * 3); const R = rng(seed);
  for (let i = 0; i < n; i++) { const a = R() * 6.283, y = 0.08 + R() * 0.92, s = Math.sqrt(1 - y * y); p.set([Math.cos(a) * s * r, y * r, Math.sin(a) * s * r], i * 3); }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.85, fog: false })); m.renderOrder = -9; return m;
}

// ═════════ 片头：旧剧本书房（Claude 朗读写好的童话） ═════════
export function librarySet(): MvSet {
  const g = new THREE.Group();
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: planks("#3a2414", "#33200f"), roughness: 0.9 }));
  (fl.material as THREE.MeshStandardMaterial).map!.repeat.set(8, 8); fl.rotation.x = -Math.PI / 2; g.add(fl);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), M.std(0x24160c)); wall.position.set(0, 7, -6.2); g.add(wall);
  // 书架
  const R = rng(21); const bookGeo = new THREE.BoxGeometry(1, 1, 0.5); const N = 420; const books = new THREE.InstancedMesh(bookGeo, M.std(0xffffff, { roughness: 0.8 }), N);
  const pal = [0x7a1f2b, 0x2b4a7a, 0x3d6b3a, 0x8a6a2a, 0x5a2a6a, 0x9a4a1a, 0x1f3a4a]; const mm = new THREE.Matrix4(); let bi = 0;
  for (let row = 0; row < 6; row++) { let x = -11; while (x < 11 && bi < N) { const w = 0.12 + R() * 0.16, h = 0.55 + R() * 0.3; mm.compose(new THREE.Vector3(x + w / 2, 0.5 + row * 1.0 + h / 2, -5.7), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, (R() - 0.5) * 0.08)), new THREE.Vector3(w, h, 0.5)); books.setMatrixAt(bi, mm); books.setColorAt(bi, new THREE.Color(pal[Math.floor(R() * pal.length)])); bi++; x += w + 0.01; } }
  books.count = bi; g.add(books);
  for (let row = 0; row < 7; row++) { const sh = new THREE.Mesh(new THREE.BoxGeometry(22.4, 0.08, 0.7), M.std(0x4a2c16)); sh.position.set(0, 0.46 + row * 1.0, -5.65); g.add(sh); }
  // 巨书
  const bk = openBook(2.4, 3.2); g.add(bk.g);
  const top = 0.25;
  const pageText = sign([TXT.loop2], { style: "ink", fg: "#6b4a1a", size: 70 }, 0.32); pageText.rotation.x = -Math.PI / 2; pageText.position.set(1.2, top + 0.01, 1.05); g.add(pageText);
  const strike = new THREE.Mesh(new THREE.BoxGeometry(1, 0.02, 0.05), M.glow(0x2a6bff)); strike.position.set(1.2, top + 0.03, 1.05); g.add(strike);
  const canEdit = sign([TXT.canEdit], { style: "ink", size: 110, fg: "#2a6bff", glow: "#6aa8ff" }, 0.5); canEdit.rotation.set(-Math.PI / 2, 0, 0.12); canEdit.position.set(1.4, top + 0.02, 0.45); g.add(canEdit);
  // 立体书里的纸板角色
  const treeT = CUT.tree(); const trees: THREE.Mesh[] = [];
  [[0.5, -1.0], [1.6, -1.2], [2.1, -0.4], [0.7, -0.2], [1.9, 0.5], [0.4, 0.7]].forEach(([x, z], i) => { const t = paper(treeT, 0.8, 0.9); t.position.set(x, top, z); t.userData.i = i; g.add(t); trees.push(t); });
  const girl = paper(CUT.girl(), 0.55, 0.55); girl.position.set(1.2, top, 0.2); g.add(girl);
  const wolfH = paper(CUT.wolfHead(), 1.7, 1.06); wolfH.position.set(1.4, top + 0.35, -0.6); g.add(wolfH);
  const jawT = CUT.wolfJaw(); const jawPivot = new THREE.Group(); jawPivot.position.set(1.4 + 0.0, top + 0.53, -0.58); g.add(jawPivot);
  const jaw = paper(jawT, 1.7, 0.53, 0, 1, "center"); jaw.position.set(0, -0.2, 0); jawPivot.add(jaw);
  const castle = paper(CUT.castle(), 1.5, 1.5); castle.position.set(-1.2, top, -0.9); g.add(castle);
  const princess = paper(CUT.princess(), 0.75, 0.75); princess.position.set(-1.9, top, 0.4); g.add(princess);
  const prince = paper(CUT.prince(), 0.8, 0.8); prince.position.set(-0.5, top, 0.4); g.add(prince);
  const flip = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.2).translate(1.2, 0, 0), M.std(0xf6ead0, { side: THREE.DoubleSide })); flip.rotation.x = -Math.PI / 2; const flipG = new THREE.Group(); flipG.position.y = top + 0.02; flipG.add(flip); g.add(flipG);
  const hearts = Array.from({ length: 7 }, () => { const s = new Spr("fx_heart", 2.4); g.add(s.mesh); return s; });
  const lock = padlock(); lock.scale.setScalar(0.8); g.add(lock);
  const tag = sign([TXT.locked], { style: "tag", size: 60 }, 0.34); g.add(tag);
  const qu = quill(); qu.scale.setScalar(0.55); g.add(qu);
  // 蜡烛
  const cands = [[-2.4, -2.1], [2.8, -2.2], [-4.5, -0.4]].map(([x, z], i) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.9, 10), M.std(0xf2e6cf)); c.position.set(x, 0.45, z); g.add(c);
    const f = glow(0xffa640, 0.7); f.position.set(x, 1.0, z); g.add(f); const l = new THREE.PointLight(0xffa040, 0, 9, 1.6); l.position.set(x, 1.2, z); g.add(l);
    return { f, l, t: 0.25 + i * 0.5 };
  });
  const bookLight = new THREE.PointLight(0xffd08a, 0.6, 7, 1.4); bookLight.position.set(0, 2.2, 0.6); g.add(bookLight);
  const dust = motes(140, [12, 5, 8], [0, 2.5, -0.5], 0xffd9a0, 0.06, 5); g.add(dust.obj);
  const claude = new Actor("claude", 1.05).at(-3.2, 0, 0.9).add(g);
  const whale = new Actor("whale", 1.0).at(0.85, top, 0.15).add(g);
  const qmark = new Spr("fx_question", 2.2); g.add(qmark.mesh);
  return {
    group: g, env: { bg: 0x0d0805, fog: 0x0d0805, fogD: 0.045, amb: 0xffd2a0, ambI: 0.35, key: 0xffc890, keyI: 0.7, keyPos: [-3, 6, 4], bloom: 0.75, sat: 0.9, grain: 0.07, vig: 0.95 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; const Tf = T > 20.42 && T < 24.5 ? 20.42 : T; // Stop! 定格
      for (const c of cands) { const k = clamp((T - c.t) / 0.4); c.l.intensity = k * (2.2 + Math.sin(Tf * 13 + c.t * 9) * 0.25); c.f.scale.setScalar(k * (0.6 + Math.sin(Tf * 17 + c.t) * 0.06)); }
      dust.update(Tf, 0.8);
      // 森林与小红帽（Little / Red / Riding 各立起两棵树，Hood 立起小红帽）
      const fold = E.io(P(T, 13.0, 13.45));
      trees.forEach((t, i) => { const at = U("E1", 5 + Math.floor(i / 2)); t.rotation.x = -Math.PI / 2 * (1 - pop(T, at, 0.32)) - fold * Math.PI / 2; t.rotation.y = T > U("E1", 9) && T < 13 ? Math.sin((T - U("E1", 9)) * 3 + i) * 0.35 : 0; t.visible = T < 13.5; });
      const gHood = U("E1", 8), eaten = U("E2", 7);
      girl.rotation.x = -Math.PI / 2 * (1 - pop(T, gHood, 0.3)); girl.rotation.y = T > U("E1", 9) ? (T - U("E1", 9)) * 4 * (1 - P(T, 7.6, 8.0)) : 0;
      girl.scale.setScalar(T < eaten + 0.08 ? 1 : 0.001); girl.visible = T < 13.5;
      const wUp = pop(T, U("E2", 2), 0.5) * 0.4 + pop(T, U("E2", 4), 0.35) * 0.6;
      wolfH.visible = jaw.visible = T > U("E2", 2) - 0.05 && T < 13.5; wolfH.rotation.x = -Math.PI / 2 * (1 - wUp) - fold * Math.PI / 2; jawPivot.rotation.x = wolfH.rotation.x;
      const open = clamp((T - U("E2", 5)) / 0.4) * (1 - clamp((T - eaten) / 0.06));
      jaw.rotation.z = -open * 0.5; jawPivot.position.y = top + 0.35 + 0.18 * wUp;
      // 翻页 → 城堡 / 公主 / 王子 / 婚礼
      flipG.rotation.z = Math.PI * E.io(P(T, U("E3", 3) - 0.1, U("E3", 3) + 0.4)); flip.visible = T > U("E3", 3) - 0.1 && T < U("E3", 3) + 0.45;
      castle.rotation.x = -Math.PI / 2 * (1 - pop(T, U("E3", 4), 0.4)); castle.visible = T > 13.5;
      const wed = E.io(P(T, U("E3", 11), U("E3", 11) + 0.6));
      princess.rotation.x = -Math.PI / 2 * (1 - pop(T, U("E3", 5), 0.3)); princess.position.x = lerp(-1.9, -1.45, wed); princess.visible = T > 13.5;
      prince.rotation.x = -Math.PI / 2 * (1 - pop(T, U("E3", 8), 0.3)); prince.position.x = lerp(-0.5, -0.95, wed); prince.visible = T > 13.5;
      hearts.forEach((h, i) => { const t0 = U("E3", 11) + i * 0.07, u = T - t0; const vis = u > 0 && u < 2.2; h.mesh.visible = vis; if (!vis) return; h.mesh.position.set(-1.2 + Math.sin(i * 2.1) * 0.6 * u, top + 0.9 + u * 0.8, 0.4 + Math.cos(i * 1.7) * 0.3); h.update(T, cam, Math.min(1, u * 5) * (1 - clamp((u - 1.6) / 0.6))); });
      // happily ever after：金光、锁定
      pageText.visible = T > U("E4", 0); (pageText.material as THREE.MeshBasicMaterial).opacity = clamp((T - U("E4", 0)) / 0.4);
      bookLight.intensity = 0.6 + clamp((T - U("E4", 2)) / 1.0) * 2.4 * (T < 20.42 ? 1 : 0.4);
      const ld = U("E4", 4); const lk = clamp((T - ld) / 0.22); lock.visible = T > ld - 0.01; lock.position.set(0.15, lerp(4, top + 0.42, E.in(lk)) + (lk >= 1 ? Math.abs(Math.sin((T - ld - 0.22) * 14)) * 0.12 * Math.exp(-(T - ld) * 5) : 0), 0.8); lock.rotation.y = -0.4;
      tag.visible = T > ld + 0.15; tag.position.set(-0.55, top + 0.35, 1.1); tag.rotation.set(-0.5, 0.3, Math.sin(T * 3) * 0.08); tag.scale.setScalar(pop(T, ld + 0.15, 0.3));
      // Claude：朗读 → 歪头 → 点头
      claude.seq(T, [[0, "read"], [U("E6", 2), "tilt"], [U("E7", 3), "nod"]]); claude.update(T, cam);
      qmark.mesh.visible = T > U("E6", 2) && T < 24.5; qmark.mesh.position.set(-3.0, 2.35, 0.9); qmark.update(T, cam, pop(T, U("E6", 2), 0.25));
      // 大肥鱼砸进来
      const stop = U("E5", 0); const dk = clamp((T - (stop - 0.12)) / 0.14);
      whale.show(T > stop - 0.12); whale.mesh.position.y = lerp(6, top, E.in(dk)) + (dk >= 1 ? Math.abs(Math.sin((T - stop) * 12)) * 0.25 * Math.exp(-(T - stop) * 6) : 0);
      whale.seq(T, [[stop, "surprise"], [U("E6", 0), "shake"], [U("E6", 4), "shake"], [U("E7", 0), "point"]]); whale.update(T, cam);
      // 羽毛笔：CAN 出现，CHANGE 划掉“从此幸福地生活在一起”，写下“可以改”
      const qa = U("E7", 1), qc = U("E7", 2); qu.visible = T > qa; const sw = E.io(P(T, qc, qc + 0.28));
      qu.position.set(lerp(1.85, 0.4, sw) + (T < qc ? 0.3 : 0), top + 0.15 + (T < qc ? 0.4 * (1 - pop(T, qa, 0.25)) + 0.2 : 0), 1.05 + (T < qc ? -0.3 : 0)); qu.rotation.set(-0.3, 0, 0.7);
      qu.scale.setScalar(0.55 * pop(T, qa, 0.25));
      strike.visible = T > qc; strike.scale.x = Math.max(0.001, sw * 2.0); strike.position.x = 1.2 + (1 - sw) * 1.0 - 0.0;
      canEdit.visible = T > qc + 0.12; canEdit.scale.setScalar(pop(T, qc + 0.12, 0.3));
    },
  };
}

// ═════════ 童话镇（片名夜景 / 片尾黎明） ═════════
export function townSet(mode: "night" | "dawn"): MvSet {
  const g = new THREE.Group(); const dawn = mode === "dawn";
  const sk = dawn ? sky(0x5f9be0, 0xffc29a, 0x4a3442) : sky(0x03061a, 0x1b1d4a, 0x05060c); if (dawn) { sk.material.uniforms.sun.value.set(0, 0.12, -1).normalize(); sk.material.uniforms.sunC.value.set(0x8a7050); } g.add(sk);
  if (!dawn) { g.add(stars()); const moon = new THREE.Mesh(new THREE.SphereGeometry(6, 24, 16), M.glow(0xf4f1e0)); moon.position.set(-60, 70, -160); g.add(moon); const mg = glow(0xbfd0ff, 40, 0.5); mg.position.copy(moon.position); g.add(mg); }
  else { const sun = glow(0xffe0a0, 40, 0.6); sun.position.set(0, 20, -200); g.add(sun); }
  const gr = new THREE.Mesh(new THREE.CircleGeometry(120, 48), M.flat(dawn ? 0x5a7a48 : 0x16241e)); gr.rotation.x = -Math.PI / 2; g.add(gr);
  const R = rng(dawn ? 77 : 7); const RAD = 16, NS = 30; const segG = new THREE.BoxGeometry(1, 1, 1);
  const segs = new THREE.InstancedMesh(segG, M.flat(dawn ? 0x8a8478 : 0x5f6476), NS * 3); const mm = new THREE.Matrix4(); let n = 0;
  for (let i = 0; i < NS; i++) {
    const a = (i / NS) * Math.PI * 2; if (Math.abs(Math.sin(a) - 1) < 0.02) continue; const cx = Math.cos(a) * RAD, cz = Math.sin(a) * RAD;
    const h = dawn ? 0.6 + R() * 1.6 : 4.2; const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(dawn ? (R() - 0.5) * 0.3 : 0, -a + Math.PI / 2, dawn ? (R() - 0.5) * 0.3 : 0));
    mm.compose(new THREE.Vector3(cx, h / 2, cz), q, new THREE.Vector3(3.5, h, 1.1)); segs.setMatrixAt(n++, mm);
    if (!dawn) for (let k = -1; k <= 1; k += 2) { mm.compose(new THREE.Vector3(cx + Math.cos(a + Math.PI / 2) * k * 1.0, h + 0.35, cz + Math.sin(a + Math.PI / 2) * k * 1.0), q, new THREE.Vector3(0.8, 0.7, 1.15)); segs.setMatrixAt(n++, mm); }
    else for (let k = 0; k < 2; k++) { mm.compose(new THREE.Vector3(cx * (1.05 + R() * 0.3), 0.25, cz * (1.05 + R() * 0.3)), new THREE.Quaternion().setFromEuler(new THREE.Euler(R(), R(), R())), new THREE.Vector3(0.6 + R() * 0.6, 0.5, 0.6 + R() * 0.5)); segs.setMatrixAt(n++, mm); }
  }
  segs.count = n; g.add(segs);
  // 城门、挂锁、标语
  const gate = new THREE.Group(); gate.position.set(0, 0, RAD); g.add(gate);
  for (const sx of [-1, 1]) { const tw = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.5, dawn ? 2.2 : 6.5, 10), M.flat(dawn ? 0x8a8478 : 0x555a6c)); tw.position.set(sx * 2.9, dawn ? 1.1 : 3.25, 0); gate.add(tw); if (!dawn) { const rf = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.2, 10), M.flat(0x3a2a5a)); rf.position.set(sx * 2.9, 7.6, 0); gate.add(rf); } }
  const door = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.8, 0.5), M.std(0x3d2614)); door.position.set(0, dawn ? 0.26 : 1.9, dawn ? 2.4 : 0); if (dawn) door.rotation.x = -Math.PI / 2; gate.add(door);
  const locks: THREE.Group[] = [];
  if (!dawn) {
    const bl = padlock(); bl.scale.setScalar(1.6); bl.position.set(0, 2.0, 0.5); gate.add(bl); locks.push(bl);
    const s1 = sign([TXT.wall1], { style: "wood", size: 80 }, 0.9); s1.position.set(0, 4.6, 0.6); gate.add(s1);
    const s2 = sign([TXT.closed], { style: "neon", size: 90, fg: "#ff5050", glow: "#ff2020" }, 0.7); s2.position.set(0, 3.55, 0.55); gate.add(s2);
    [[-0.32, TXT.wall2], [0.32, TXT.wall3]].forEach(([da, t]) => { const a = Math.PI / 2 + (da as number); const s = sign([t as string], { style: "plate", size: 64 }, 0.8); s.position.set(Math.cos(a) * (RAD + 0.62), 2.4, Math.sin(a) * (RAD + 0.62)); s.rotation.y = -a + Math.PI / 2; g.add(s); });
    for (let i = 0; i < 8; i++) { const a = Math.PI / 2 + (i - 3.5) * 0.17 + (i >= 4 ? 0.12 : -0.12); const l = padlock(); l.position.set(Math.cos(a) * (RAD + 0.6), 1.2, Math.sin(a) * (RAD + 0.6)); l.rotation.y = -a + Math.PI / 2; g.add(l); }
  }
  // 城里的房子与城堡
  const hb = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.flat(0xffffff), 46), hr = new THREE.InstancedMesh(new THREE.ConeGeometry(0.78, 1, 4), M.flat(0xffffff), 46);
  const hc = [0xe8d5b0, 0xd9b48a, 0xc9d6e8, 0xe6c3c8], rc = [0x9c3d2e, 0x3d5b8c, 0x6b3d7a, 0x2e6b4a];
  for (let i = 0; i < 46; i++) { const a = R() * 6.283, r = 4 + R() * 9.5, s = 1 + R() * 0.8, x = Math.cos(a) * r, z = Math.sin(a) * r; mm.compose(new THREE.Vector3(x, s * 0.6, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, R() * 3, 0)), new THREE.Vector3(s, s * 1.2, s)); hb.setMatrixAt(i, mm); hb.setColorAt(i, new THREE.Color(hc[i % 4]));
    mm.compose(new THREE.Vector3(x, s * 1.2 + s * 0.45, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 4, 0)), new THREE.Vector3(s, s * 0.9, s)); hr.setMatrixAt(i, mm); hr.setColorAt(i, new THREE.Color(rc[i % 4])); }
  g.add(hb, hr);
  [[0, 0, 2.2, 9], [-2.6, -1.2, 1.2, 6], [2.6, -1.2, 1.2, 6], [-1.4, 2, 1, 5], [1.5, 2, 1, 5]].forEach(([x, z, r, h]) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.1, h, 12), M.flat(0xe8d8f0)); t.position.set(x, h / 2, z); g.add(t); const c = new THREE.Mesh(new THREE.ConeGeometry(r * 1.3, h * 0.45, 12), M.flat(dawn ? 0xff8a5a : 0xb03a6a)); c.position.set(x, h + h * 0.22, z); g.add(c); });
  const wins = motes(90, [24, 6, 24], [0, 3, 0], dawn ? 0xffe2b0 : 0xffd27a, 0.12, 31); g.add(wins.obj);
  // 探照灯（夜）
  const beams: THREE.Mesh[] = [];
  if (!dawn) for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.ConeGeometry(2.2, 26, 20, 1, true).translate(0, -13, 0), M.add(0xbfd4ff, 0.08)); b.position.set(sx * 2.9, 8.2, RAD); g.add(b); beams.push(b); }
  // 角色
  const whale = new Actor("whale", 1).at(0, 0, RAD + 3.2).add(g);
  const cast: [Who, number, number][] = [["gemini", -5.2, 0.4], ["doubao", -3.9, 0.1], ["kimi", -2.6, 0.5], ["claude", -1.3, 0.1], ["gpt", 1.6, 0.0], ["qwen", 3.0, 0.4], ["zai", 4.3, 0.1]];
  const crew = dawn ? cast.map(([w, x, z]) => new Actor(w, w === "gpt" ? 0.75 : 1).at(x, 0, RAD + 3.4 + z).add(g)) : [];
  const conf = burst(160, bitTex(), [0xff5c8a, 0x4d8bff, 0xffd36b, 0x7ce0a0, 0xffffff], 12, false); if (dawn) g.add(conf.obj);
  let big: { L: THREE.Mesh; Rr: THREE.Mesh; strike: THREE.Mesh; tbc: THREE.Mesh; the: THREE.Mesh } | null = null;
  if (dawn) {
    const bkG = new THREE.Group(); bkG.position.set(0, 0.2, RAD - 2.5); g.add(bkG); const pm = M.std(0xf6ead0, { side: THREE.DoubleSide, emissive: 0x3a2a10, emissiveIntensity: 0.3 });
    const L = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 5.6).translate(-2.2, 2.8, 0), pm); L.rotation.y = 0.35; const Rr = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 5.6).translate(2.2, 2.8, 0), pm); Rr.rotation.y = -0.35; bkG.add(L, Rr);
    const t1 = sign([TXT.bookTitle, TXT.author], { style: "ink", fg: "#3b2a18", sizes: [120, 60] }, 1.5); t1.position.set(-2.0, 3.4, 0.86); t1.rotation.y = 0.35; bkG.add(t1);
    const the = sign([TXT.theEnd], { style: "ink", fg: "#3b2a18", size: 120 }, 0.8); the.position.set(2.0, 3.8, 0.86); the.rotation.y = -0.35; bkG.add(the);
    const strike = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.02), M.glow(0x2a6bff)); strike.position.set(2.0, 3.8, 0.9); strike.rotation.y = -0.35; bkG.add(strike);
    const tbc = sign([TXT.tbc], { style: "ink", fg: "#2a5bd7", size: 110, glow: "#6aa8ff" }, 0.75); tbc.position.set(2.05, 2.7, 0.9); tbc.rotation.y = -0.35; bkG.add(tbc);
    big = { L, Rr, strike, tbc, the };
  }
  return {
    group: g,
    env: dawn ? { bg: 0xffc29a, fog: 0xf0b896, fogD: 0.012, amb: 0xfff0e0, ambI: 0.75, sky: 0xbfe0ff, gnd: 0x6a5a3a, hemiI: 0.6, key: 0xffd8a8, keyI: 1.6, keyPos: [-6, 10, 12], bloom: 0.55, sat: 1.05, grain: 0.05, vig: 0.7 }
      : { bg: 0x05060f, fog: 0x0a0c22, fogD: 0.012, amb: 0x8a9cff, ambI: 0.35, sky: 0x4a5aa0, gnd: 0x101010, hemiI: 0.4, key: 0xbfd0ff, keyI: 0.9, keyPos: [-20, 30, 10], bloom: 0.85, sat: 0.95, grain: 0.06, vig: 0.9 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; wins.update(T, 0.9);
      beams.forEach((b, i) => { b.rotation.z = Math.sin(T * 1.2 + i * 2) * 0.6; b.rotation.x = 0.5 + Math.cos(T * 0.9 + i) * 0.3; });
      locks.forEach((l) => { l.rotation.z = Math.sin(T * 8) * 0.03 * hit(T, 28.06, 0.4); });
      if (!dawn) { whale.show(T > 27.8); whale.seq(T, [[0, "walk"], [28.3, "idle"]]); whale.mesh.position.z = RAD + 3.2 + (1 - clamp((T - 27.8) / 0.5)) * 1.5; whale.update(T, cam); return; }
      whale.seq(T, [[0, "eat"], [106.5, "hop"]]); whale.update(T, cam);
      const acts: Record<string, [number, string][]> = { gemini: [[0, "sway"]], doubao: [[0, "step"]], kimi: [[0, "idle"], [103.6, "hop"]], claude: [[0, "hop"]], gpt: [[0, "idle"], [102.5, "nod"], [103.5, "idle"]], qwen: [[0, "sway"]], zai: [[0, "doze"], [103.2, "alert"], [104.2, "hop"]] };
      crew.forEach((a) => { a.seq(T, acts[a.who]); a.update(T, cam); });
      conf.fire(T, 101.0, [0, 7, RAD + 2], 6, 6, 0.12, 0.5);
      if (big) { const sk = E.io(P(T, 103.3, 103.7)); big.strike.visible = T > 103.3; big.strike.scale.x = Math.max(0.001, sk * 3.2); big.tbc.visible = T > 103.9; big.tbc.scale.setScalar(pop(T, 103.9, 0.4)); }
    },
  };
}
