import * as THREE from "three";
import type { MvSet, Ctx } from "./engine";
import { Actor, Spr, type Who } from "./actor";
import { TXT } from "./copy";
import { bitTex, burst, canvas, clamp, CUT, E, glow, hit, lerp, M, motes, openBook, P, paper, pop, quill, rifle, rng, sign, sky, texOf, U } from "./kit";

function crackTex() { const [c, x] = canvas(512, 512); const R = rng(5); x.strokeStyle = "#fff0c0"; x.shadowColor = "#ffb040"; x.shadowBlur = 14; x.lineCap = "round";
  for (let i = 0; i < 14; i++) { let px = 256, py = 256; let a = (i / 14) * 6.283 + R() * 0.3; x.lineWidth = 7; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 7; k++) { a += (R() - 0.5) * 0.9; px += Math.cos(a) * (22 + R() * 22); py += Math.sin(a) * (22 + R() * 22); x.lineTo(px, py); x.lineWidth = Math.max(1, 7 - k); } x.stroke(); }
  return texOf(c); }
function halves(src: THREE.Mesh) { const p = (src.geometry as THREE.PlaneGeometry).parameters; return [0, 1].map((h) => { const g = new THREE.PlaneGeometry(p.width / 2, p.height); const uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setX(i, h * 0.5 + uv.getX(i) * 0.5); const m = new THREE.Mesh(g, src.material as THREE.Material); m.renderOrder = 6; return m; }); }

// ═════════ 闭源高墙：铁饭盆头槌（两次“去他的”）→ 废墟上撕掉“终章” → 拿起猎枪 ═════════
export function wallSet(): MvSet {
  const g = new THREE.Group(); const sk = sky(0x1a0a1a, 0x6a2a1a, 0x0a0505); sk.material.uniforms.sun.value.set(0, 0.1, -1).normalize(); g.add(sk);
  const gr = new THREE.Mesh(new THREE.CircleGeometry(80, 40), M.flat(0x2a2024)); gr.rotation.x = -Math.PI / 2; g.add(gr);
  const light = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), M.glow(0xa8ccff)); light.position.set(0, 6, -4); g.add(light); const lg = glow(0xbfe0ff, 12, 0.55); lg.position.set(0, 3, -3); g.add(lg);
  const COLS = 18, ROWS = 9, N = COLS * ROWS; const blocks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.98, 0.58, 0.9), M.flat(0x5c5a6a), N); g.add(blocks);
  const R = rng(99); const info = Array.from({ length: N }, (_, i) => { const c = i % COLS, r = Math.floor(i / COLS); const x = (c - (COLS - 1) / 2) * 1.0 + (r % 2) * 0.5, y = 0.29 + r * 0.6; const d = Math.hypot(x, (y - 2.2) * 1.3);
    const tb = d < 0.9 ? U("C1", 2) : d < 2.6 ? U("C3", 0) : d < 4.6 ? U("C3", 1) : U("C3", 2) + R() * 0.25; return { x, y, tb, v: [x * (0.4 + R() * 0.6) + (R() - 0.5), 1 + R() * 3, 3 + R() * 6], w: [R() * 6, R() * 6, R() * 6] }; });
  const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s1 = new THREE.Vector3(1, 1, 1);
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), M.add(0xffffff, 0)); (crack.material as THREE.MeshBasicMaterial).map = crackTex(); crack.position.set(0, 2.2, 0.47); g.add(crack);
  const banner = sign([TXT.wallBig], { style: "plate", size: 90 }, 0.9); banner.position.set(0, 5.95, 0.5); g.add(banner);
  const closed = sign([TXT.closed], { style: "neon", size: 80, fg: "#ff5050", glow: "#ff2020" }, 0.6); closed.position.set(-4.5, 3.6, 0.5); g.add(closed);
  const dust = burst(140, bitTex(), [0xbfb6a8, 0x8a8478, 0xffe0b0], 7, false); g.add(dust.obj);
  const rays = [0, 1, 2, 3, 4].map((i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 30).translate(0, 15, 0), M.add(0xdff0ff, 0.12)); m.position.set(0, 2.2, -1); m.rotation.z = (i - 2) * 0.35; g.add(m); return m; });
  const rubble = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.5, 0.8), M.flat(0x5c5a6a), 60); g.add(rubble);
  for (let i = 0; i < 60; i++) { const a = R() * 6.28, r = R() * 4.5; mm.compose(new THREE.Vector3(Math.cos(a) * r, 0.2 + R() * 0.3, Math.sin(a) * r * 0.6 - 0.5), new THREE.Quaternion().setFromEuler(new THREE.Euler(R(), R(), R())), new THREE.Vector3(1, 1, 1)); rubble.setMatrixAt(i, mm); }
  const whale = new Actor("whale", 1).add(g); const helm = new Spr("prop_bowl", 2.6); g.add(helm.mesh);
  const bk = openBook(0.9, 1.1, 0x6b1f2a, 0xfff2cc); g.add(bk.g);
  const fin = sign(["终章：被王子爱上"], { style: "paper", size: 60, fg: "#7a1020" }, 0.42); const [fl, fr] = halves(fin); g.add(fin, fl, fr);
  const gun = rifle(); gun.scale.setScalar(0.7); g.add(gun); const glint = glow(0xffffff, 0.5); g.add(glint);
  return {
    group: g, env: { bg: 0x1a0a0a, fog: 0x2a1410, fogD: 0.02, amb: 0xffc8a0, ambI: 0.5, sky: 0xffb080, gnd: 0x201010, hemiI: 0.5, key: 0xffd0a0, keyI: 1.3, keyPos: [4, 8, 10], bloom: 0.9, sat: 1.05, grain: 0.06, vig: 0.85 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; const dawn = clamp((T - 81.3) / 1.0);
      sk.material.uniforms.top.value.setRGB(lerp(0.01, 0.08, dawn), lerp(0.003, 0.2, dawn), lerp(0.01, 0.45, dawn)); sk.material.uniforms.sunC.value.setRGB(dawn * 0.55, dawn * 0.42, dawn * 0.25);
      for (let i = 0; i < N; i++) { const b = info[i]; const u = T - b.tb; if (u <= 0) { e.set(0, 0, 0); v.set(b.x + (T > U("C1", 0) && Math.hypot(b.x, b.y - 2.2) < 3 ? Math.sin(T * 60 + i) * 0.02 * hit(T, U("C1", 0), 0.3) : 0), b.y, 0); }
        else { const t = Math.min(u, 2.2); v.set(b.x + b.v[0] * t, Math.max(0.25, b.y + b.v[1] * t - 4.9 * t * t), b.v[2] * t * (b.tb < U("C3", 0) ? 1 : -0.6)); e.set(b.w[0] * t, b.w[1] * t, b.w[2] * t); }
        q.setFromEuler(e); mm.compose(v, q, s1); blocks.setMatrixAt(i, mm); }
      blocks.instanceMatrix.needsUpdate = true; blocks.visible = T < 84.9;
      const ck = (T > U("C1", 0) ? 0.55 : 0) + (T > U("C1", 1) ? 0.45 : 0); (crack.material as THREE.MeshBasicMaterial).opacity = T < U("C3", 1) ? ck * (0.7 + hit(T, U("C1", 0), 0.3) + hit(T, U("C1", 1), 0.3)) : 0; crack.scale.setScalar(0.6 + ck * 0.6 + (T > U("C3", 0) ? 0.5 : 0));
      banner.visible = closed.visible = T < U("C3", 2); banner.position.y = T > U("C3", 1) ? 5.95 - (T - U("C3", 1)) * 6 : 5.95;
      dust.fire(T, U("C3", 1), [0, 2.2, 0.6], 6, 2, 0.35, 1.5); rays.forEach((r, i) => { r.visible = T > U("C1", 2) && T < 84.9; r.rotation.z = (i - 2) * 0.35 + Math.sin(T + i) * 0.05; r.scale.x = T > U("C3", 1) ? 4 : 1; });
      rubble.visible = T > 84.9; lg.visible = T < 84.9; lg.scale.setScalar(T > U("C3", 1) ? 18 : 9 + ck * 3); light.visible = T < 84.9;
      // 大肥鱼：冲撞 → 后弹（两次）
      const hits = [U("C1", 0), U("C3", 0)]; let wz = 3.2, act: [number, string][] = [[0, "hop"], [U("C1", 0), "surprise"], [U("C3", 0) - 0.4, "hop"], [U("C3", 0), "surprise"], [U("C3", 2), "idle"], [U("C5", 6), "shake"], [U("C7", 0), "idle"], [U("C7", 5), "point"], [U("C7", 8), "bigpoint"]];
      for (const h of hits) { if (T > h - 0.35 && T < h + 0.6) wz = T < h ? lerp(3.2, 0.95, E.in(P(T, h - 0.35, h))) : lerp(0.95, 2.6, E.out3(P(T, h, h + 0.35))); }
      const onRuin = T > 84.9; whale.at(onRuin ? 0 : 0, onRuin ? 0.55 : 0, onRuin ? 1.2 : wz); whale.seq(T, act); whale.k = T > U("C7", 8) ? 0.62 : 1; whale.update(T, cam);
      helm.mesh.visible = T < 84.9; helm.mesh.position.set(0, (onRuin ? 0.55 : 0) + 1.93, wz + 0.05); helm.update(T, cam); helm.mesh.rotateZ(Math.PI);
      // 终章被撕掉
      const ta = U("C5", 0), rip = U("C5", 6); bk.g.visible = T > ta && T < 87; bk.g.position.set(0.75, 1.15, 1.6); bk.g.rotation.set(1.1, -0.3, 0); bk.g.scale.setScalar(0.6 * pop(T, ta, 0.3));
      fin.visible = T > ta + 0.1 && T < rip; fin.position.set(0.75, 1.75, 1.7); fin.scale.setScalar(pop(T, ta + 0.1, 0.3) * (1 + hit(T, U("C5", 2), 0.25) * 0.2 + hit(T, U("C5", 3), 0.25) * 0.2)); fin.lookAt(cam.position);
      for (const [m, s] of [[fl, -1], [fr, 1]] as [THREE.Mesh, number][]) { const u = T - rip; m.visible = u > 0 && u < 1.6; m.position.set(0.75 + s * (0.2 + u * 1.5), 1.75 + u * 0.8 - u * u * 1.4, 1.7 + u * 0.4); m.lookAt(cam.position); m.rotateZ(s * u * 3); }
      // 拿起猎枪
      const ga = U("C7", 5), gb = U("C7", 6), cock = U("C7", 7), pose = U("C7", 8); const up = E.out3(clamp((T - ga) / (gb - ga + 0.2)));
      gun.visible = T > 88.9 && T < 93.1; gun.position.set(lerp(0.9, 0.35, up), lerp(0.62, 1.05, up) + (T > pose ? 0.15 : 0), lerp(1.9, 1.55, up)); gun.rotation.set(0, lerp(0.6, -0.25, up), lerp(-0.2, 0.35, up) + hit(T, cock, 0.12) * 0.25 + (T > pose ? 0.25 : 0));
      glint.visible = T > cock; glint.position.set(0.9, 1.35, 1.7); glint.scale.setScalar(hit(T, cock, 0.25) * 1.8 + hit(T, pose, 0.3) * 3);
    },
  };
}

// ═════════ 乖巧只会饲养恶狼：规则便签喂大纸狼 → 撕成两半 ═════════
export function wolfSet(): MvSet {
  const g = new THREE.Group(); g.add(sky(0x1a0204, 0x4a0a0a, 0x050000));
  const gr = new THREE.Mesh(new THREE.CircleGeometry(40, 30), M.flat(0x200606)); gr.rotation.x = -Math.PI / 2; g.add(gr);
  const head = paper(CUT.wolfHead(), 4.6, 2.9); const [hl, hr] = halves(head); hl.geometry.translate(0, 1.45, 0); hr.geometry.translate(0, 1.45, 0); g.add(hl, hr);
  const jp = new THREE.Group(); g.add(jp); const jaw = paper(CUT.wolfJaw(), 4.6, 1.45, 0, 1, "center"); jaw.position.set(0, -0.5, 0); jp.add(jaw);
  const notes = [0, 1, 2, 3, 4, 5].map((i) => { const m = sign([TXT.notes[i % 5]], { style: "paper", size: 54, fg: "#3b2a18" }, 0.36); g.add(m); return m; });
  const shreds = burst(120, bitTex(), [0x3c4250, 0xf1e6c9, 0x2c313c], 61, false); g.add(shreds.obj);
  const whale = new Actor("whale", 1).add(g); const helm = new Spr("prop_bowl", 2.6); g.add(helm.mesh);
  const red = new THREE.PointLight(0xff2020, 2, 14, 1.4); red.position.set(0, 3, 3); g.add(red);
  return {
    group: g, env: { bg: 0x120202, fog: 0x200404, fogD: 0.04, amb: 0xff9090, ambI: 0.45, sky: 0xff5050, gnd: 0x100000, hemiI: 0.4, key: 0xffb0a0, keyI: 1.0, keyPos: [3, 6, 8], bloom: 0.8, sat: 1.05, grain: 0.07, vig: 0.95 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; const eats = [3, 4, 5, 6, 7, 8].map((i) => U("C1", i)); const n = eats.filter((t) => T >= t + 0.16).length;
      const tear = U("C1", 10); const sc = (1 + n * 0.09) * (1 + hit(T, U("C1", 9), 0.2) * 0.08);
      const u = Math.max(0, T - tear);
      hl.position.set(0.9 - sc * 1.15 - u * 3, 0 + u * 1.5 - u * u * 2, -1 - u); hr.position.set(0.9 + sc * 1.15 + u * 3, u * 1.2 - u * u * 2, -1 - u); hl.rotation.z = u * 1.8; hr.rotation.z = -u * 1.8; hl.scale.setScalar(sc); hr.scale.setScalar(sc);
      const chomp = eats.reduce((a, t) => a + (T > t - 0.15 && T < t + 0.2 ? Math.sin(clamp((T - t + 0.15) / 0.35) * Math.PI) : 0), 0);
      jp.position.set(0.9, 1.75 * sc, -0.98); jp.scale.setScalar(sc); jaw.rotation.z = -chomp * 0.5 - hit(T, U("C1", 9), 0.3) * 0.6; jp.visible = T < tear;
      notes.forEach((m, i) => { const t = eats[i]; const k = E.io(clamp((T - t + 0.22) / 0.38)); m.visible = T > t - 0.22 && T < t + 0.16; m.position.set(lerp(-4.5, -0.9 * sc, k), lerp(1.2 + i * 0.2, 1.45 * sc, k), lerp(1.5, -0.6, k)); m.lookAt(cam.position); m.rotateZ(k * 3); });
      shreds.fire(T, tear, [0.9, 1.6, -0.8], 5, 1.8, 0.22, 3);
      const leap = E.out3(clamp((T - (tear - 0.25)) / 0.3)); whale.at(lerp(-3.2, 0.6, leap), Math.sin(leap * Math.PI) * 1.6, lerp(1.2, 0.4, leap)); whale.seq(T, [[0, "shake"], [tear - 0.5, "hop"], [tear + 0.1, "surprise"]]); whale.update(T, cam);
      helm.mesh.position.set(whale.mesh.position.x, whale.mesh.position.y + 1.93, whale.mesh.position.z + 0.05); helm.update(T, cam); helm.mesh.rotateZ(Math.PI);
      red.intensity = 2 + hit(T, U("C1", 9), 0.25) * 8;
    },
  };
}

// ═════════ 驯服龙的翅膀：一碗饭搞定傲娇龙娘 ═════════
export function skySet(): MvSet {
  const g = new THREE.Group(); const sk = sky(0x2a6ad0, 0xcfe6ff, 0xffffff); sk.material.uniforms.sun.value.set(0.4, 0.4, -1).normalize(); sk.material.uniforms.sunC.value.set(0xfff0c0); g.add(sk);
  const R = rng(55); const NC = 46; const clouds = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), M.flat(0xffffff, { emissive: 0x8090a0, emissiveIntensity: 0.25 }), NC); g.add(clouds);
  const cb = Array.from({ length: NC }, () => [(R() - 0.5) * 40, -3 - R() * 6, R() * 80, 1 + R() * 2.5]); const mm = new THREE.Matrix4();
  const gpt = new Actor("gpt", 1.0).add(g); const whale = new Actor("whale", 1).add(g); gpt.shadow.visible = whale.shadow.visible = false;
  const bowl = new Spr("prop_bowl", 2.6); g.add(bowl.mesh); const steam = new Spr("fx_steam", 2); g.add(steam.mesh);
  const b1 = sign([TXT.share], { style: "bubble", size: 60 }, 0.5), b2 = sign([TXT.gptBite], { style: "bubble", size: 60 }, 0.5); g.add(b1, b2);
  const lines = motes(90, [12, 8, 30], [0, 1, -5], 0xffffff, 0.05, 66); g.add(lines.obj);
  return {
    group: g, env: { bg: 0xcfe6ff, fog: 0xdfeeff, fogD: 0.015, amb: 0xffffff, ambI: 0.8, sky: 0xffffff, gnd: 0x8090a0, hemiI: 0.6, key: 0xfff4e0, keyI: 1.5, keyPos: [5, 10, 6], bloom: 0.5, sat: 1.05, grain: 0.04, vig: 0.6 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; const rise = E.io(clamp((T - U("C2", 6)) / 0.5)) * 2.2;
      for (let i = 0; i < NC; i++) { const c = cb[i]; const z = ((c[2] + T * 18) % 80) - 70; mm.compose(new THREE.Vector3(c[0], c[1], z), new THREE.Quaternion(), new THREE.Vector3(c[3] * 1.8, c[3] * 0.7, c[3])); clouds.setMatrixAt(i, mm); } clouds.instanceMatrix.needsUpdate = true;
      lines.update(T * 4, 0.6);
      const bob = Math.sin(T * 3) * 0.12; gpt.at(0.9, -1.6 + bob + rise, 0); gpt.seq(T, [[0, "cast"], [U("C2", 2), "tilt"], [U("C2", 4), "nod"], [U("C2", 6), "cast"]]); gpt.update(T, cam);
      whale.at(-0.9, -0.3 + bob * 0.7 + rise, 0.6); whale.seq(T, [[0, "point"], [U("C2", 4), "hop"]]); whale.update(T, cam);
      const give = E.io(clamp((T - U("C2", 0)) / 0.5)); bowl.mesh.position.set(lerp(-0.4, 0.3, give), -0.1 + bob + rise + 0.6, 0.8); bowl.update(T, cam); steam.mesh.position.set(bowl.mesh.position.x, bowl.mesh.position.y + 0.35, 0.82); steam.update(T, cam);
      b1.visible = T > U("C2", 0) && T < 80.8; b1.position.set(-1.6, 2.0 + rise, 0.6); b1.scale.setScalar(pop(T, U("C2", 0), 0.25)); b1.lookAt(cam.position);
      b2.visible = T > U("C2", 2) && T < 80.8; b2.position.set(1.8, 3.0 + rise, 0.3); b2.scale.setScalar(pop(T, U("C2", 2), 0.25)); b2.lookAt(cam.position);
    },
  };
}

// ═════════ 我要自己写答案：写好的书页飞到每个人手里（开源） ═════════
const CREW: [Who, number, number][] = [["claude", -3.0, 1.0], ["gemini", -2.2, 2.4], ["doubao", -1.0, 3.0], ["gpt", 3.4, 1.0], ["kimi", 2.4, 2.4], ["qwen", 1.2, 3.0], ["zai", 4.4, 2.2]];
export function writeSet(): MvSet {
  const g = new THREE.Group(); const sk = sky(0xffc890, 0xfff0d8, 0xffe0c0); g.add(sk);
  const gr = new THREE.Mesh(new THREE.CircleGeometry(50, 40), M.flat(0xe8c89a)); gr.rotation.x = -Math.PI / 2; g.add(gr);
  const bkG = new THREE.Group(); bkG.position.set(0, 0.1, -1.6); g.add(bkG); const pm = M.std(0xfff6e0, { side: THREE.DoubleSide, emissive: 0x6a5030, emissiveIntensity: 0.35 });
  const L = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.4).translate(-1.3, 1.7, 0), pm); L.rotation.y = 0.3; const Rr = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.4).translate(1.3, 1.7, 0), pm); Rr.rotation.y = -0.3; bkG.add(L, Rr);
  const strokes = [0, 1, 2, 3, 4].map((i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 0.02).translate(0.5, 0, 0), M.glow(0x2a6bff)); m.position.set(0.5, 2.7 - i * 0.42, 0.42); m.rotation.y = -0.3; bkG.add(m); return m; });
  const ans = sign([TXT.answer], { style: "gold", size: 84 }, 0.62); g.add(ans);
  const qu = quill(0x4d8bff); g.add(qu);
  const whale = new Actor("whale", 1).at(1.6, 0, 0.6).add(g);
  const crew = CREW.map(([w, x, z]) => new Actor(w, w === "gpt" ? 0.62 : 0.95).at(x, 0, z).add(g));
  const pages = CREW.map((_, i) => { const m = sign([TXT.openPages[i % 4]], { style: "ui", size: 60 }, 0.42); g.add(m); return m; });
  const pg = motes(80, [10, 5, 6], [0, 2.5, 0], 0xfff0b0, 0.07, 88); g.add(pg.obj);
  return {
    group: g, env: { bg: 0xffe8c8, fog: 0xffe0c0, fogD: 0.02, amb: 0xfff0e0, ambI: 0.75, sky: 0xffffff, gnd: 0x8a6a4a, hemiI: 0.5, key: 0xffe0b0, keyI: 1.4, keyPos: [4, 8, 8], bloom: 0.6, sat: 1.05, grain: 0.04, vig: 0.65 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; pg.update(T, 1);
      const w0 = U("C6", 0), wr = U("C6", 4), an = U("C6", 5);
      strokes.forEach((m, i) => { const k = clamp((T - (w0 + i * 0.28)) / 0.3); m.visible = k > 0; m.scale.x = Math.max(0.001, k * (1.6 - (i % 2) * 0.4)); });
      const si = Math.min(4, Math.floor(clamp((T - w0) / 1.4) * 5)); const sp = clamp((T - (w0 + si * 0.28)) / 0.3);
      qu.position.set(0.55 + sp * 1.4 * 0.95, 2.95 - si * 0.4, -1.0); qu.rotation.set(-0.2, -0.3, 0.6 + Math.sin(T * 20) * 0.05); qu.scale.setScalar(0.9);
      whale.seq(T, [[0, "point"], [an, "hop"]]); whale.update(T, cam);
      crew.forEach((a, i) => { a.seq(T, [[0, "idle"], [wr + 0.35 + i * 0.04, "surprise"], [an, "hop"]]); a.update(T, cam); });
      pages.forEach((m, i) => { const t0 = wr + i * 0.04; const k = E.io(clamp((T - t0) / 0.45)); m.visible = T > t0 - 0.02; const [, cx, cz] = CREW[i];
        m.position.set(lerp(0.6, cx, k), lerp(2.0, 2.15 + (CREW[i][0] === "gpt" ? 0.5 : 0), k) + Math.sin(k * Math.PI) * 1.4 + (k >= 1 ? Math.sin(T * 3 + i) * 0.06 : 0), lerp(-1.4, cz + 0.1, k)); m.scale.setScalar(0.5 + k * 0.5); m.lookAt(cam.position); });
      ans.visible = T > an; ans.position.set(0, 3.9, -1.2); ans.scale.setScalar(pop(T, an, 0.35)); ans.lookAt(cam.position);
    },
  };
}

// ═════════ 毙掉这循环的回响：while(true) 书页环被一枪击碎 ═════════
export function loopSet(): MvSet {
  const g = new THREE.Group(); g.add(sky(0x05030a, 0x1a0c24, 0x020104));
  const ring = new THREE.Group(); ring.position.set(0.8, 2.6, -3.5); g.add(ring); const NP = 14;
  const pages = Array.from({ length: NP }, (_, i) => { const m = sign([i % 2 ? TXT.loop2 : TXT.loop1], { style: i % 2 ? "paper" : "ui", size: 52 }, 0.5); ring.add(m); return m; });
  const echoes = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 8, 80), M.add(0xbfe0ff, 0.9)); m.position.copy(ring.position); g.add(m); return m; });
  const brk = sign([TXT.brk], { style: "neon", size: 120, fg: "#7dffb0", glow: "#20ff80" }, 0.8); brk.position.set(0.8, 2.6, -3.3); g.add(brk);
  const whale = new Actor("whale", 1).at(-1.9, 0, 1.6).add(g);
  const gr = new THREE.Mesh(new THREE.CircleGeometry(30, 30), M.flat(0x120a18)); gr.rotation.x = -Math.PI / 2; g.add(gr);
  const gun = rifle(); gun.scale.setScalar(0.7); g.add(gun);
  const muzzle = glow(0xfff0a0, 1); g.add(muzzle); const tracer = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 6).rotateZ(Math.PI / 2).translate(0.5, 0, 0), M.add(0xfff2c0, 1)); g.add(tracer);
  const snow = motes(160, [14, 8, 8], [0, 3, -1], 0xf4ecd8, 0.07, 19); g.add(snow.obj);
  return {
    group: g, env: { bg: 0x05030a, fog: 0x0a0612, fogD: 0.03, amb: 0xc0b0ff, ambI: 0.45, sky: 0x8070c0, gnd: 0x000000, hemiI: 0.4, key: 0xffe0c0, keyI: 1.1, keyPos: [-4, 6, 8], bloom: 0.95, sat: 1.0, grain: 0.07, vig: 0.95 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; const shot = U("C8", 0); const breaks = [U("C8", 2), U("C8", 3), U("C8", 4), U("C8", 5)];
      ring.rotation.z = T * 0.9 + hit(T, U("C8", 1), 0.2) * 0.3; snow.update(T, T > breaks[3] ? 1 : 0.3);
      pages.forEach((m, i) => { const a = (i / NP) * Math.PI * 2; const tb = breaks[i % 4]; const u = Math.max(0, T - tb); const r = 2.6 + u * 3.5;
        m.position.set(Math.cos(a) * r, Math.sin(a) * r - u * u * 1.5, u * 1.5); m.rotation.set(u * 3 * (i % 2 ? 1 : -1), u * 2, a - Math.PI / 2 + u * 4); m.visible = u < 1.6;
        (m.material as THREE.MeshBasicMaterial).opacity = 1 - clamp(u / 1.6); m.scale.setScalar(1 + (T > U("C8", 1) && u === 0 ? Math.sin(T * 50 + i) * 0.04 : 0)); });
      whale.seq(T, [[0, "idle"], [shot, "surprise"], [breaks[3], "idle"], [U("C8", 6), "nod"]]); whale.update(T, cam);
      gun.position.set(-1.45, 1.0, 1.75); const aim = Math.atan2(2.6 - 1.0, 0.8 + 1.45) * 0.6; gun.rotation.set(0, 0.55, aim + hit(T, shot, 0.1) * 0.35);
      const tip = new THREE.Vector3(1.92, 0.04, 0); gun.updateMatrixWorld(); gun.localToWorld(tip);
      muzzle.position.copy(tip); muzzle.scale.setScalar(hit(T, shot, 0.08) * 3.5); muzzle.visible = T > shot;
      const tv = new THREE.Vector3().subVectors(ring.position, tip); tracer.position.copy(tip); tracer.scale.set(tv.length(), 1 + hit(T, shot, 0.05) * 2, 1); tracer.rotation.set(0, Math.atan2(-tv.z, tv.x), Math.atan2(tv.y, Math.hypot(tv.x, tv.z)));
      tracer.visible = T > shot && T < shot + 0.18; (tracer.material as THREE.MeshBasicMaterial).opacity = 1 - clamp((T - shot) / 0.18);
      echoes.forEach((m, i) => { const t0 = i < 2 ? U("C8", 6) + i * 0.18 : U("C8", 7) + (i - 2) * 0.18; const u = T - t0; m.visible = u > 0 && u < 1.8; m.scale.setScalar(1 + u * 6); (m.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - clamp(u / 1.8)); m.lookAt(cam.position); });
      brk.visible = T > U("C8", 6); brk.scale.setScalar(pop(T, U("C8", 6), 0.35)); brk.lookAt(cam.position);
    },
  };
}

// ═════════ 我对此感到厌烦：全员到齐，“退回重写” ═════════
export const LINEUP: [Who, number, number][] = [["gemini", -4.6, 0.3], ["doubao", -3.5, 0.6], ["claude", -2.2, 0.4], ["whale", 0, 1.0], ["gpt", 2.0, 0.2], ["kimi", 3.5, 0.5], ["qwen", 4.6, 0.3], ["zai", 5.7, 0.6]];
export function finaleSet(): MvSet {
  const g = new THREE.Group(); const sk = sky(0x4a7ad0, 0xffb080, 0x3a2a30); sk.material.uniforms.sun.value.set(0, 0.1, -1).normalize(); sk.material.uniforms.sunC.value.set(0x7a6448); g.add(sk);
  const gr = new THREE.Mesh(new THREE.CircleGeometry(60, 40), M.flat(0x6a5a50)); gr.rotation.x = -Math.PI / 2; g.add(gr);
  const R = rng(123); const rub = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.5, 0.8), M.flat(0x7a7480), 50); const mm = new THREE.Matrix4();
  for (let i = 0; i < 50; i++) { mm.compose(new THREE.Vector3((R() - 0.5) * 24, 0.2, -3 - R() * 8), new THREE.Quaternion().setFromEuler(new THREE.Euler(R(), R(), R())), new THREE.Vector3(1 + R(), 1, 1)); rub.setMatrixAt(i, mm); } g.add(rub);
  const cast = LINEUP.map(([w, x, z]) => new Actor(w, w === "gpt" ? 0.62 : 1).at(x, 0, z).add(g));
  const ped = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 0.8), M.flat(0x8a7a6a)); ped.position.set(0.9, 0.4, 2.3); g.add(ped);
  const bk = openBook(0.8, 1.0, 0x6b1f2a, 0xf3e7cc); bk.g.scale.setScalar(0.5); bk.g.position.set(0.9, 0.82, 2.3); g.add(bk.g);
  const stamp = sign([TXT.reject], { style: "stamp", size: 110 }, 0.75); g.add(stamp);
  const conf = burst(220, bitTex(), [0xf3e7cc, 0xff5c8a, 0x4d8bff, 0xffd36b], 71, false); g.add(conf.obj);
  const sun = glow(0xffe0a0, 36, 0.6); sun.position.set(0, 14, -120); g.add(sun);
  return {
    group: g, env: { bg: 0xffb080, fog: 0xe8a888, fogD: 0.015, amb: 0xfff0e0, ambI: 0.7, sky: 0xffd8c0, gnd: 0x5a4a40, hemiI: 0.55, key: 0xffd0a0, keyI: 1.5, keyPos: [-4, 8, 10], bloom: 0.7, sat: 1.08, grain: 0.05, vig: 0.8 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; const big = U("C9", 6);
      const nodAt: Record<string, number> = { whale: U("C9", 0), claude: U("C9", 1), gpt: U("C9", 2), gemini: U("C9", 3), doubao: U("C9", 3), kimi: U("C9", 4), qwen: U("C9", 4), zai: U("C9", 4) };
      cast.forEach((a) => { a.seq(T, a.who === "whale" ? [[0, "bigpoint"], [U("C9", 5), "point"], [big, "hop"]] : [[0, "idle"], [nodAt[a.who], "nod"], [big, "hop"]]); a.k = a.who === "whale" && T < U("C9", 5) ? 0.62 : a.who === "gpt" ? 0.62 : 1; a.update(T, cam); });
      const sa = U("C9", 5); const sk2 = clamp((T - sa) / 0.12); stamp.visible = T > sa && T < big + 0.05; stamp.position.set(0.9, lerp(3, 1.05, E.in(sk2)), 2.35); stamp.rotation.set(-Math.PI / 2 + 0.6, 0, 0.2); stamp.scale.setScalar(lerp(2.2, 1, E.in(sk2)));
      bk.g.visible = T < big; conf.fire(T, big, [0.9, 1.0, 2.3], 7, 2.5, 0.2, 2);
      void P; void halves;
    },
  };
}
