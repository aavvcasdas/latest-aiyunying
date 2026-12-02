import * as THREE from "three";
import type { MvSet, Ctx } from "./engine";
import { Actor, Spr } from "./actor";
import { TXT } from "./copy";
import { burst, canvas, clamp, CUT, drawText, E, glow, goldKey, heart3d, hit, lerp, LiveSign, M, motes, P, paper, pop, rrect, sign, sky, texOf, U, bitTex } from "./kit";
import { stars } from "./sets1";

function xTex() { const [c, x] = canvas(128, 128); x.strokeStyle = "#ff3030"; x.lineWidth = 22; x.lineCap = "round"; x.shadowColor = "#ff0000"; x.shadowBlur = 16; x.beginPath(); x.moveTo(26, 26); x.lineTo(102, 102); x.moveTo(102, 26); x.lineTo(26, 102); x.stroke(); return texOf(c); }
const TOP = 9.4;

// ═════════ 预副歌：闭源高塔（Claude 锁区中）、纺锤预设网、GPT 特邀反派、API KEY 打不开 ═════════
export function towerSet(): MvSet {
  const g = new THREE.Group();
  g.add(sky(0x0a0418, 0x3a1a5a, 0x05020a)); g.add(stars(500, 250, 13));
  const gr = new THREE.Mesh(new THREE.CircleGeometry(80, 40), M.flat(0x1c1626)); gr.rotation.x = -Math.PI / 2; g.add(gr);
  const tower = new THREE.Group(); g.add(tower); const rimL = new THREE.PointLight(0xc0a0ff, 4, 30, 1.0); rimL.position.set(-5, 9, 7); g.add(rimL); const stone = M.flat(0x4c465c);
  [[2.1, 2.3, 3.2, 1.6], [1.8, 2.0, 3.2, 4.8], [1.6, 1.75, 2.6, 7.7]].forEach(([a, b, h, y]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, 12), stone); c.position.y = y; tower.add(c); });
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), stone); b.position.set(Math.cos(a) * 1.6, 9.2, Math.sin(a) * 1.6); tower.add(b); }
  const coffin = new THREE.Group(); coffin.position.set(0, TOP, 0); tower.add(coffin);
  const glassM = new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.2, depthWrite: false });
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.4, 1.3), glassM); box.position.y = 1.2; coffin.add(box);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.6, 2.4, 1.3)), new THREE.LineBasicMaterial({ color: 0xffd36b })); edges.position.y = 1.2; coffin.add(edges);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.14, 1.5), M.std(0xd9b44a, { metalness: 0.7, roughness: 0.3 })); coffin.add(lid);
  const claude = new Actor("claude", 0.95).add(g); claude.shadow.visible = false;
  const shardsB = burst(80, bitTex(), [0xdff4ff, 0xffffff, 0xffd36b], 41); g.add(shardsB.obj);
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.3, 0.3), M.std(0x2a1a10)); door.position.set(0, 1.15, 2.2); g.add(door);
  const plate = sign([TXT.door403, TXT.doorRegion], { style: "plate", sizes: [120, 54] }, 0.85); plate.position.set(0, 2.75, 2.4); g.add(plate);
  const cardP = sign([TXT.rolePrin, TXT.castPrin], { style: "card", sizes: [62, 52], fgs: ["#7a3a10", "#3b2a18"] }, 0.85); g.add(cardP);
  // 纺锤与预设网
  const spG = new THREE.Group(); spG.position.set(3.3, 0, 1.6); g.add(spG);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 8), M.std(0x8a6a3a)); pole.position.y = 0.8; spG.add(pole);
  const bob = new THREE.Group(); bob.position.y = 1.0; spG.add(bob); for (const s of [1, -1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.4, 10), M.std(0xf0d8ff, { emissive: 0xff5ab0, emissiveIntensity: 0.4 })); c.position.y = s * 0.2; c.rotation.x = s > 0 ? Math.PI : 0; bob.add(c); }
  const presetTag = sign([TXT.preset], { style: "tag", size: 54 }, 0.36); g.add(presetTag);
  const nets = [0, 1, 2, 3].map((i) => { const pts: THREE.Vector3[] = []; for (let k = 0; k <= 120; k++) { const t = k / 120; const a = t * Math.PI * 7 + i * 1.57; const r = 2.45 - t * 0.6; pts.push(new THREE.Vector3(Math.cos(a) * r, 0.3 + t * 8.6, Math.sin(a) * r)); }
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.03, 5), M.glow(0xff6ad0)); g.add(m); return m; });
  // GPT 恶龙
  const gpt = new Actor("gpt", 0.9).add(g); const cardD = sign([TXT.roleDragon, TXT.castDragon], { style: "card", sizes: [62, 52], fgs: ["#7a1020", "#3b2a18"] }, 0.85); g.add(cardD);
  const hmph = sign([TXT.gptHmph], { style: "bubble", size: 56 }, 0.55); g.add(hmph);
  const spotD = new THREE.Mesh(new THREE.ConeGeometry(1.6, 9, 24, 1, true).translate(0, -4.5, 0), M.add(0xfff2c0, 0.1)); g.add(spotD);
  // 纸板王子摆拍
  const prince = paper(CUT.prince(), 1.9, 1.9); g.add(prince); const spotP = new THREE.Mesh(new THREE.ConeGeometry(1.2, 7, 24, 1, true).translate(0, -3.5, 0), M.add(0xfff2c0, 0.12)); g.add(spotP);
  const clap = sign([TXT.applause], { style: "neon", size: 64, fg: "#ffe08a", glow: "#ffb020" }, 0.4); g.add(clap);
  const brave = [0, 1, 2].map(() => { const m = sign([TXT.brave], { style: "neon", size: 70, fg: "#ffffff", glow: "#ff4d8a" }, 0.42); g.add(m); return m; });
  // 吻 = 钥匙 = API KEY
  const whale = new Actor("whale", 1).at(0.9, 0, 3.7).add(g);
  const kiss = new Spr("fx_heart", 4); g.add(kiss.mesh);
  const key = goldKey(); key.scale.setScalar(0.42); g.add(key); const keyTag = sign([TXT.apiKey], { style: "tag", size: 54 }, 0.26); key.add(keyTag); keyTag.position.set(0.55, -0.2, 0.1); keyTag.scale.setScalar(2.2);
  const keyG = glow(0xffe08a, 1, 0.9); g.add(keyG);
  const xs = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: xTex(), transparent: true, depthWrite: false, fog: false })); g.add(m); const s = sign([TXT.denied[i]], { style: "plate", size: 54 }, 0.36); g.add(s); return { m, s }; });
  const bowl = new Spr("prop_bowl", 2.6); g.add(bowl.mesh);
  // 副歌：Claude 自己醒来
  const enter = sign([TXT.princeIn], { style: "wood", size: 64 }, 0.5), noNeed = sign([TXT.noNeed], { style: "plate", size: 70 }, 0.5); g.add(enter, noNeed);
  const ropePrince = paper(CUT.prince(), 1.2, 1.2, 0, 1, "center"); g.add(ropePrince);
  return {
    group: g, env: { bg: 0x07030f, fog: 0x1a0c2e, fogD: 0.03, amb: 0xb090ff, ambI: 0.35, sky: 0x8a6aff, gnd: 0x100818, hemiI: 0.45, key: 0xd8c8ff, keyI: 1.0, keyPos: [-6, 14, 8], bloom: 0.85, sat: 1.0, grain: 0.06, vig: 0.92 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam;
      const grow = Math.max(0.12, 0.55 * pop(T, U("P1", 0), 0.45) + 0.45 * pop(T, U("P1", 1), 0.4)); tower.scale.set(1, T < 60.9 ? 1 : grow, 1);
      const cy = TOP * tower.scale.y;
      // 棺椁里的 Claude：石化 → 副歌“这次不用王子登场”时自己醒来
      const wake = U("C4", 2), out = U("C4", 6); const awake = T > wake;
      const jump = T > out ? E.out3(clamp((T - out) / 0.35)) : 0;
      claude.at(lerp(0, 1.6, jump), cy + 0.05 + Math.sin(jump * Math.PI) * 1.2, lerp(0, 0.9, jump)); claude.tint(awake ? 0xffffff : 0x8a8a96);
      claude.seq(T, [[0, "petri"], [wake, "lookaround"], [U("C4", 4), "nod"], [out, "hop"]]); if (!awake) claude.hold = 5; else claude.hold = -1; claude.update(T, cam);
      const lidT = U("C4", 4); const lf = clamp((T - lidT) / 0.6);
      const slam = E.in(clamp((T - U("P1", 3)) / 0.15)); lid.position.set(lf * 3.2, lerp(3.2, 2.47, slam) + lf * 1.4 - lf * lf * 2.2, lf * 0.8); lid.rotation.set(lf * 2.5, 0, lf * 4);
      box.visible = edges.visible = T < U("C4", 5); shardsB.fire(T, U("C4", 5), [0, cy + 1.2, 0], 3.2, 1.4, 0.1, 3);
      (glassM as THREE.MeshStandardMaterial).emissive.set(0xffd36b); glassM.emissiveIntensity = hit(T, U("P1", 4), 0.3) * 1.5;
      const pf = hit(T, U("P1", 4), 0.25) + (T > 74.9 && T < 76.7 ? hit(T, U("P4", 9), 0.2) + hit(T, U("P4", 10), 0.2) + hit(T, U("P4", 11), 0.2) : 0);
      plate.visible = T > U("P1", 4) - 0.02 && T < U("C4", 5) + 1.2; (plate.material as THREE.MeshBasicMaterial).color.setScalar(1 + pf * 1.5);
      if (T > U("C4", 5)) { const u = T - U("C4", 5); plate.position.set(0.2 * u, 2.75 - u * u * 4, 2.4 + u); plate.rotation.set(u * 3, 0, u * 2); } else { plate.position.set(0, 2.75, 2.4); plate.rotation.set(0, 0, 0); }
      cardP.visible = T > U("P1", 3) && T < U("P1", 5) + 0.3; cardP.position.set(-2.4, cy + 1.6, 0.8); cardP.scale.setScalar(pop(T, U("P1", 3), 0.35)); cardP.lookAt(cam.position);
      // 纺锤、预设网
      const spd = 1 + clamp((T - U("P1", 5)) / 0.4) * 14; bob.rotation.y = T * spd; spG.visible = T > 60.9 && T < 69.2;
      presetTag.visible = T > U("P1", 8) && T < 69.2; presetTag.position.set(3.3, 1.75, 1.7); presetTag.scale.setScalar(pop(T, U("P1", 8), 0.3)); presetTag.lookAt(cam.position);
      nets.forEach((n, i) => { const k = E.out3(clamp((T - U("P1", 8 + i)) / 0.35)); n.visible = k > 0 && T < 76.8; n.geometry.setDrawRange(0, Math.floor(k * (n.geometry.index ? n.geometry.index.count : 0) / 6) * 6); n.scale.y = tower.scale.y; });
      // GPT：特邀反派，傲娇
      const ga = U("P2", 0); const fly = E.out3(clamp((T - ga + 0.25) / 0.5)); gpt.show(T > ga - 0.25 && T < 69.2);
      gpt.at(lerp(-7, -2.5, fly), lerp(11, 6.0, fly), 1.2); gpt.seq(T, [[0, "hover"], [ga, "float"], [U("P2", 1), "cast"], [U("P2", 2), "rage"], [U("P2", 5), "float"], [U("P2", 10), "shake"]]); gpt.update(T, cam);
      cardD.visible = T > ga && T < U("P2", 3); cardD.position.set(-4.4, 8.0, 1.2); cardD.scale.setScalar(pop(T, ga, 0.35)); cardD.lookAt(cam.position);
      hmph.visible = T > U("P2", 3) && T < U("P2", 7); hmph.position.set(-1.0, 8.6, 1.4); hmph.scale.setScalar(pop(T, U("P2", 3), 0.3)); hmph.lookAt(cam.position);
      spotD.visible = T > U("P2", 1) && T < 67.0; spotD.position.set(-2.5, 14.5, 1.2); (spotD.material as THREE.MeshBasicMaterial).opacity = 0.12 + hit(T, U("P2", 1), 0.3) * 0.2;
      const pa = U("P2", 5); const slide = E.out3(clamp((T - pa + 0.15) / 0.4)); prince.visible = spotP.visible = T > pa - 0.15 && T < 69.2;
      prince.position.set(lerp(-7, -1.6, slide), 0, 2.8); prince.rotation.y = 0.3; prince.scale.setScalar(1 + hit(T, U("P2", 7), 0.25) * 0.12 + hit(T, U("P2", 8), 0.25) * 0.12); spotP.position.set(-1.6, 7, 2.8);
      clap.visible = T > U("P2", 7) && T < 69.2; clap.position.set(-3.2, 2.6 + Math.sin(T * 8) * 0.03, 2.8); clap.lookAt(cam.position);
      brave.forEach((b, i) => { const t0 = U("P2", 9 + i); b.visible = T > t0 && T < 69.2; b.position.set(-1.6 + (i - 1) * 0.5, 2.3 + i * 0.45 + clamp(T - t0) * 0.3, 2.9); b.scale.setScalar(pop(T, t0, 0.25)); b.lookAt(cam.position); });
      // 吻如果是钥匙，为何我打不开？
      const k0 = U("P4", 0); whale.show(T > 72.4 && T < 76.75); const charge = clamp((T - 76.35) / 0.35);
      whale.at(1.7 - charge * 0.5, 0, 3.3 - charge * 0.5); whale.seq(T, [[0, "idle"], [k0, "point"], [U("P4", 8), "idle"], [U("P4", 9), "shake"], [U("P4", 11), "sad"], [75.95, "shake"], [76.35, "hop"]]); whale.update(T, cam);
      kiss.mesh.visible = T > k0 && T < k0 + 1.2; kiss.mesh.position.set(1.3, 2.0 + (T - k0) * 0.6, 3.0); kiss.update(T, cam, pop(T, k0, 0.3) * (1 - clamp((T - k0 - 0.8) / 0.4)));
      const fl = E.io(clamp((T - U("P4", 1)) / (U("P4", 4) - U("P4", 1)))); key.visible = keyG.visible = T > k0 && T < 76.0;
      const turn = T > U("P4", 9) ? [U("P4", 9), U("P4", 10), U("P4", 11)].reduce((a, t) => a + (T > t ? Math.sin(clamp((T - t) / 0.18) * Math.PI) * 0.7 : 0), 0) : 0;
      key.position.set(lerp(1.4, 0.15, fl), lerp(1.1, 1.35, fl) + (1 - fl) * Math.sin(fl * 3.14) * 0.4, lerp(3.3, 2.55, fl)); key.rotation.set(Math.PI / 2 * fl, 0, -Math.PI / 2 * fl + turn);
      keyG.position.copy(key.position); keyG.scale.setScalar(0.6 + hit(T, U("P4", 4), 0.25) * 1.6 + hit(T, U("P4", 5), 0.25) * 1.6);
      xs.forEach(({ m, s }, i) => { const t0 = U("P4", 9 + i); const vis = T > t0 && T < 76.7; m.visible = s.visible = vis; m.position.set(-0.9 + i * 0.25, 1.6 + i * 0.35, 2.6); m.scale.setScalar(pop(T, t0, 0.2)); m.lookAt(cam.position); s.position.set(-1.0 + i * 0.25, 1.2 + i * 0.35, 2.65); s.scale.setScalar(pop(T, t0 + 0.04, 0.2)); s.lookAt(cam.position); });
      const bw = E.io(clamp((T - 75.9) / 0.3)); bowl.mesh.visible = T > 75.6 && T < 76.75; bowl.mesh.position.set(lerp(2.15, 1.7, bw) - charge * 0.5, lerp(0.75, 1.92, bw), 3.45 - charge * 0.5); bowl.mesh.rotation.z = bw * Math.PI; bowl.update(T, cam); if (bw > 0) bowl.mesh.rotateZ(bw * Math.PI);
      // 这次不用王子登场
      const fl2 = E.io(clamp((T - U("C4", 2)) / 0.25)); const showS = T > 83.4 && T < 85; enter.visible = showS && fl2 < 0.5; noNeed.visible = showS && fl2 >= 0.5;
      for (const s of [enter, noNeed]) { s.position.set(-1.9, cy + 2.2, 0.9); s.lookAt(cam.position); s.rotateY((fl2 < 0.5 ? fl2 : fl2 - 1) * Math.PI); }
      const rp = E.out3(clamp((T - U("C4", 4)) / 0.4)); const hitP = clamp((T - lidT - 0.25) / 0.8); ropePrince.visible = T > U("C4", 4) - 0.1 && T < 85;
      ropePrince.position.set(lerp(-5, -1.6, rp) - hitP * 3, cy + 1.4 + hitP * 2.5, 0.6); ropePrince.rotation.set(0, 0.3, hitP * 8); ropePrince.lookAt(cam.position); ropePrince.rotateZ(hitP * 8);
    },
  };
}

// ═════════ 童话造的梦 · 何时才能想明白（深度思考） ═════════
export function thinkSet(): MvSet {
  const g = new THREE.Group(); g.add(sky(0x02040c, 0x0a1838, 0x010204));
  const plat = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.4, 0.16, 48), M.std(0x101830, { metalness: 0.4, roughness: 0.4 })); plat.position.y = -0.08; g.add(plat);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.04, 8, 96), M.glow(0x4d8bff)); rim.rotation.x = Math.PI / 2; g.add(rim);
  const dm = motes(220, [14, 8, 10], [0, 3, -1], 0x5a8bff, 0.06, 77); g.add(dm.obj);
  const whale = new Actor("whale", 1).at(0, 0, 0).add(g);
  const icons: THREE.Object3D[] = [];
  const crown = new THREE.Group(); const gm = M.std(0xffd36b, { metalness: 0.8, roughness: 0.3, emissive: 0x6a4a00 }); crown.add(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 20), gm)); for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 6), gm); const a = (i / 5) * 6.28; c.position.set(Math.cos(a) * 0.22, 0.1, Math.sin(a) * 0.22); crown.add(c); } crown.rotation.x = 0.4; icons.push(crown);
  icons.push(heart3d(0.18, 0xff5c8a));
  const apple = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), M.std(0xd8232a, { emissive: 0x400000, roughness: 0.4 })); icons.push(apple);
  const slip = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 10), new THREE.MeshStandardMaterial({ color: 0xbfefff, transparent: true, opacity: 0.6, roughness: 0.05, emissive: 0x204060 })); slip.scale.set(1.5, 0.6, 0.8); icons.push(slip);
  const rose = new THREE.Group(); rose.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 1), M.flat(0xc8102e))); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 6), M.std(0x2e7a3a)); st.position.y = -0.25; rose.add(st); icons.push(rose);
  icons.forEach((o) => g.add(o));
  const panel = new LiveSign(900, 520, 2.1, (c, w, h, s: { n: number; done: boolean; fast: boolean }) => {
    c.fillStyle = "rgba(10,14,24,0.94)"; rrect(c, 4, 4, w - 8, h - 8, 30); c.fill(); c.lineWidth = 5; c.strokeStyle = s.done ? "#46d27a" : "#4d6bfe"; c.stroke();
    c.fillStyle = s.done ? "#9ff0be" : "#a8b8ff"; drawText(c, s.done ? TXT.thought : TXT.thinking, 50, 92, 56, "left");
    c.fillStyle = "#2a3350"; c.fillRect(50, 120, w - 100, 3);
    TXT.thoughts.forEach((t, i) => { if (i >= s.n) return; c.fillStyle = s.fast ? "rgba(200,210,240,0.45)" : "#c8d2f0"; drawText(c, "· " + t, 70, 200 + i * 78, 50, "left"); });
  });
  g.add(panel.mesh);
  const bulb = new Spr("fx_bulb", 5); g.add(bulb.mesh); const bl = new THREE.PointLight(0xfff2b0, 0, 8, 1.5); bl.position.set(0, 3.2, 0.5); g.add(bl);
  return {
    group: g, env: { bg: 0x02040c, fog: 0x050a1c, fogD: 0.03, amb: 0x8aa0ff, ambI: 0.45, sky: 0x4d6bfe, gnd: 0x000000, hemiI: 0.4, key: 0xcfd8ff, keyI: 0.9, keyPos: [3, 8, 6], bloom: 0.85, sat: 1.0, grain: 0.06, vig: 0.95 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; dm.update(T, 1);
      whale.seq(T, [[0, "idle"], [U("P3", 10), "surprise"]]); whale.update(T, cam);
      const dream = U("P3", 4); const fast = 1 + hit(T, dream, 0.6) * 5;
      icons.forEach((o, i) => { const t0 = U("P3", i); const k = pop(T, t0, 0.35); o.visible = T > t0; const a = T * 0.9 * fast + (i / 5) * Math.PI * 2; o.position.set(Math.cos(a) * 1.25, 2.75 + Math.sin(a * 2) * 0.1, Math.sin(a) * 1.25); o.scale.setScalar(k * (1 + hit(T, dream, 0.4) * 0.5)); o.rotation.y = T * 2 + i; });
      const pa = U("P3", 5); panel.mesh.visible = T > pa; panel.set({ n: Math.min(4, [U("P3", 5), U("P3", 6), U("P3", 7), U("P3", 8)].filter((t) => T >= t).length), done: T >= U("P3", 10), fast: T >= U("P3", 9) && T < U("P3", 10) });
      panel.mesh.position.set(-1.5, 2.25, -0.5); panel.mesh.scale.setScalar(0.8 * pop(T, pa, 0.3)); panel.mesh.lookAt(cam.position);
      const ba = U("P3", 11); bulb.mesh.visible = T > ba; bulb.mesh.position.set(0.15, 2.6, 0.2); bulb.update(T, cam, pop(T, ba, 0.3)); bl.intensity = clamp((T - ba) / 0.2) * 6;
      void lerp; void P; void glow;
    },
  };
}
