import * as THREE from "three";
import type { MvSet, Ctx } from "./engine";
import { Actor } from "./actor";
import { TXT } from "./copy";
import { bubbleTex, burst, canvas, clamp, col, CUT, E, glow, hit, lerp, M, noteTex, openBook, P, paper, pop, Pts, rng, sign, sky, starTex, texOf, U } from "./kit";
import { stars } from "./sets1";

function water(deep: number, shallow: number, glit: number, hor: number) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, deep: { value: col(deep) }, shal: { value: col(shallow) }, glit: { value: col(glit) }, hor: { value: col(hor) }, moon: { value: new THREE.Vector3(-0.3, 0.35, -1).normalize() } },
    vertexShader: `uniform float time; varying vec3 vW; varying vec3 vN;
      void main(){ vec3 p=position; float x=p.x, z=-p.y; float t=time;
        float h=.12*sin(x*.5+t*1.2)+.08*sin(z*.7+t*1.6+x*.2)+.04*sin((x+z)*1.7+t*2.3);
        float dx=.06*cos(x*.5+t*1.2)+.016*cos(z*.7+t*1.6+x*.2)+.068*cos((x+z)*1.7+t*2.3);
        float dz=.056*cos(z*.7+t*1.6+x*.2)+.068*cos((x+z)*1.7+t*2.3);
        vec4 w=modelMatrix*vec4(x,h,z,1.); vW=w.xyz; vN=normalize(vec3(-dx,1.,-dz)); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform vec3 deep,shal,glit,hor,moon; varying vec3 vW; varying vec3 vN;
      void main(){ vec3 V=normalize(cameraPosition-vW); float fr=pow(1.-max(dot(V,vN),0.),3.);
        vec3 c=mix(deep,shal,fr*.9+.1); vec3 Rf=reflect(-V,vN); float s=pow(max(dot(Rf,moon),0.),180.); float s2=pow(max(dot(Rf,moon),0.),12.);
        c+=glit*(s*3.+s2*.18); float d=length(cameraPosition.xz-vW.xz); c=mix(c,hor,smoothstep(18.,80.,d)); gl_FragColor=vec4(c,1.); }`,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(180, 180, 180, 180), mat); m.rotation.x = -Math.PI / 2; return m as THREE.Mesh & { material: THREE.ShaderMaterial };
}
function muteTex() { const [c, x] = canvas(128, 128); x.fillStyle = "#ffffff"; x.strokeStyle = "#ffffff"; x.beginPath(); x.moveTo(20, 48); x.lineTo(44, 48); x.lineTo(72, 22); x.lineTo(72, 106); x.lineTo(44, 80); x.lineTo(20, 80); x.closePath(); x.fill(); x.strokeStyle = "#ff3b3b"; x.lineWidth = 12; x.beginPath(); x.moveTo(84, 40); x.lineTo(116, 88); x.moveTo(116, 40); x.lineTo(84, 88); x.stroke(); return texOf(c); }

export function seaSet(mode: "night" | "dawn"): MvSet {
  const g = new THREE.Group(); const dawn = mode === "dawn";
  const sk = dawn ? sky(0x3a6ab8, 0xffa070, 0x1a2a4a) : sky(0x020818, 0x0d2a5a, 0x020408);
  if (dawn) { sk.material.uniforms.sun.value.set(0.2, 0.08, -1).normalize(); sk.material.uniforms.sunC.value.set(0x806040); } g.add(sk);
  if (!dawn) { g.add(stars(600, 250, 9)); const mg = glow(0xdfe8ff, 26, 0.9); mg.position.set(-60, 70, -200); g.add(mg); const mo = glow(0xffffff, 9, 1); mo.position.copy(mg.position); g.add(mo); }
  else { const sun = glow(0xffd9a0, 32, 0.45); sun.position.set(40, 16, -200); g.add(sun); }
  const wt = dawn ? water(0x1a3a6a, 0xffb48a, 0xfff0d0, 0xffa070) : water(0x02122e, 0x2a5a9a, 0xdfeaff, 0x0d2a5a); if (dawn) wt.material.uniforms.moon.value.set(0.2, 0.25, -1).normalize(); g.add(wt);
  const whale = new Actor("whale", 1).at(0, -0.85, 0).add(g); whale.shadow.visible = false;
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 48), M.add(0xdff4ff, 0.8)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; g.add(ring);
  const splash = burst(70, bitTex2(), [0xffffff, 0xbfe8ff], 5); g.add(splash.obj);
  const notes = new Pts(60, noteTex()); g.add(notes.pts);
  const fw = [0, 1, 2].map((i) => { const b = burst(90, starTex(), [[0x6ff0ff, 0xffffff], [0xffd36b, 0xffffff], [0xff7ab0, 0xffffff]][i], 20 + i); g.add(b.obj); return b; });
  const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 0), M.flat(dawn ? 0x5a4a52 : 0x22283a)); rock.position.set(3.7, -0.5, -1.6); rock.scale.set(1.2, 0.85, 1); g.add(rock);
  const gem = new Actor("gemini", 1).at(3.6, 0.85, -1.5).add(g);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 14), M.std(0xb48aff, { emissive: 0x8a4aff, emissiveIntensity: 1.2, roughness: 0.2 })); ball.position.set(2.95, 1.25, -1.0); g.add(ball); const ballG = glow(0xb07aff, 1.2, 0.8); ballG.position.copy(ball.position); g.add(ballG);
  const bottle = new THREE.Group(); bottle.position.set(4.35, 0.95, -1.0); g.add(bottle);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.6, 16), new THREE.MeshStandardMaterial({ color: 0xbfefff, transparent: true, opacity: 0.35, roughness: 0.1 })); bottle.add(glass);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.25, 12), glass.material); neck.position.y = 0.42; bottle.add(neck); const inner = glow(0x6ff0ff, 0.8, 0.9); bottle.add(inner);
  const shards = burst(60, bitTex2(), [0xdff8ff, 0x9fe8ff], 33); g.add(shards.obj);
  const card = sign([TXT.roleWitch, TXT.castWitch], { style: "card", sizes: [66, 54], fgs: ["#5a2a8a", "#3b2a18"] }, 0.9); g.add(card);
  const doubao = new Actor("doubao", 1).at(5.0, 0.0, -2.4).add(g); doubao.shadow.visible = false;
  const dq = sign([TXT.doubaoQ], { style: "bubble", size: 56 }, 0.45); g.add(dq);
  const contract = sign([TXT.contract, TXT.contract1, TXT.contract2], { style: "paper", sizes: [84, 58, 50], fgs: ["#5a1a1a", "#3b2a18", "#7a1020"] }, 1.35); g.add(contract);
  const cL = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1), (contract.material as THREE.Material)); const cR = cL.clone(); g.add(cL, cR);
  { const ua = cL.geometry.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < ua.count; i++) ua.setX(i, ua.getX(i) * 0.5); }
  cR.geometry = new THREE.PlaneGeometry(0.5, 1); { const ua = cR.geometry.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < ua.count; i++) ua.setX(i, 0.5 + ua.getX(i) * 0.5); }
  const cw = (contract.geometry as THREE.PlaneGeometry).parameters.width, ch = (contract.geometry as THREE.PlaneGeometry).parameters.height; cL.scale.set(cw, ch, 1); cR.scale.set(cw, ch, 1);
  const deal = sign([TXT.deal], { style: "stamp", size: 110 }, 0.7); g.add(deal);
  const mute = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: muteTex(), transparent: true, depthWrite: false, fog: false })); g.add(mute);
  // 刀尖阵、远处的船与纸板王子
  const knives = new THREE.Group(); g.add(knives); const kg = new THREE.ConeGeometry(0.09, 1.25, 4); const km = M.std(0xd8dde8, { metalness: 0.9, roughness: 0.18, emissive: 0x401010, emissiveIntensity: 0.4 });
  const kn: { m: THREE.Mesh; row: number }[] = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) { const m = new THREE.Mesh(kg, km); m.position.set((c - 3) * 0.32 + (r % 2) * 0.16, 0, (r - 2.5) * 0.3); knives.add(m); kn.push({ m, row: r }); }
  const kl = new THREE.PointLight(0xff3030, 0, 6, 1.5); kl.position.set(0, 0.3, 1); g.add(kl);
  const ship = paper(CUT.ship(), 6.4, 4.8); ship.position.set(-8, -0.6, -14); g.add(ship);
  const prince = paper(CUT.prince(), 1.5, 1.5); prince.position.set(-8.2, 1.4, -13.8); g.add(prince);
  const load = sign([TXT.princeLoad], { style: "ui", size: 58 }, 0.55); g.add(load); const seen = sign([TXT.readNoReply], { style: "plate", size: 64 }, 0.55); g.add(seen);
  const spin = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.3, 32, 1, 0, 4.6), M.add(0x6f9bff, 1)); g.add(spin);
  const fsplash = burst(50, bitTex2(), [0xffffff], 9); g.add(fsplash.obj);
  const bk = openBook(0.8, 1.0, 0x6b1f2a, 0xfff2cc); g.add(bk.g); const foam = sign([TXT.foam], { style: "gold", size: 62 }, 0.4); g.add(foam);
  const bub = new Pts(110, bubbleTex(), false); g.add(bub.pts); const R = rng(17); const bs = Array.from({ length: 110 }, () => [R(), R(), R(), R()]);
  const notesBack = new Pts(40, noteTex()); g.add(notesBack.pts);
  const cyan = col(0x6ff0ff), gold = col(0xffe08a);
  return {
    group: g,
    env: dawn ? { bg: 0xffa070, fog: 0xffa070, fogD: 0.01, amb: 0xffe0d0, ambI: 0.7, sky: 0xffd0b0, gnd: 0x203050, hemiI: 0.5, key: 0xffc890, keyI: 1.6, keyPos: [10, 6, 6], bloom: 0.7, sat: 1.05, grain: 0.05, vig: 0.8 }
      : { bg: 0x020818, fog: 0x06142e, fogD: 0.02, amb: 0x7aa0ff, ambI: 0.4, sky: 0x4a7ad0, gnd: 0x020408, hemiI: 0.4, key: 0xcfdcff, keyI: 1.0, keyPos: [-8, 10, -6], bloom: 0.8, sat: 1.0, grain: 0.06, vig: 0.9 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; wt.material.uniforms.time.value = T;
      const onKnife = !dawn && T > U("M3", 0) - 0.1 && T < 57.4; const rise = dawn ? 1 : E.out3(clamp((T - U("M1", 4)) / 0.5));
      let wy = lerp(-2.4, -0.85, rise) + Math.sin(T * 1.6) * 0.05; if (onKnife) wy = 1.22 + Math.abs(Math.sin(T * 6)) * 0.05;
      whale.mesh.position.set(0, wy, 0); whale.ground = wy;
      const fade = !dawn && T > U("M5", 6) && T < U("M5", 13) ? 0.5 + 0.5 * Math.abs(Math.sin(T * 13)) : 1; whale.mat.opacity = fade;
      if (dawn) whale.seq(T, [[0, "sad"], [U("C3", 9), "surprise"], [U("C3", 10) + 0.2, "sway"]]);
      else whale.seq(T, [[0, "idle"], [U("M1", 8), "sway"], [U("M2", 12), "shiver"], [U("M3", 0), "sway"], [U("M3", 3), "hop"], [U("M3", 5), "idle"], [U("M4", 2), "shake"], [U("M5", 0), "idle"], [U("M5", 12), "point"]]);
      whale.update(T, cam);
      ring.visible = !dawn && T > U("M1", 4) && T < U("M1", 4) + 1.4; { const u = T - U("M1", 4); ring.scale.setScalar(0.5 + u * 2.2); (ring.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - clamp(u / 1.4)); }
      if (!dawn) splash.fire(T, U("M1", 5), [0, 0.1, 0], 2.2, 1.0, 0.09, 4);
      // 歌声：音符升起；多 / 璀 / 璨 各炸一朵
      for (let i = 0; i < 60; i++) { const t0 = (i < 30 ? U("M1", 8) : U("M1", 9)) + (i % 30) * 0.03; const u = T - t0; if (dawn || u < 0 || u > 2.4 || T > U("M2", 6)) { notes.set(i, 0, -99, 0, 0, 0); continue; } const a = i * 2.4 + u * 1.5; notes.set(i, Math.cos(a) * (0.6 + u * 0.8), 1.2 + u * 1.3, Math.sin(a) * (0.6 + u * 0.8), 0.32, (1 - u / 2.4) * clamp(u * 6), i % 3 ? cyan : gold); }
      // 被吸走的歌喉（割 / 让 / 歌 / 喉）
      if (!dawn && T > U("M2", 6) - 0.1) for (let i = 0; i < 60; i++) { const grp = Math.floor(i / 15); if (grp > 3) continue; const t0 = U("M2", 6 + grp) + (i % 15) * 0.012; const u = clamp((T - t0) / 0.5); if (T < t0 || u >= 1) { notes.set(i, 0, -99, 0, 0, 0); continue; } const k = E.io(u); notes.set(i, lerp(0.1, 4.35, k) + Math.sin(i) * 0.1 * (1 - k), lerp(1.3, 1.0, k) + Math.sin(k * 3.14) * 1.1, lerp(0.3, -1.0, k), 0.28, 1 - u * 0.4, cyan); }
      notes.commit();
      fw.forEach((b, i) => b.fire(T, U("M1", 10 + i), [[-2.2, 4.2, -3], [2.4, 4.8, -4], [0, 5.6, -5]][i] as [number, number, number], 3.2, 1.4, 0.32, 1.5));
      // 海巫 Gemini · 北美大豆包
      const wa = dawn ? 0 : U("M2", 0); gem.show(T > wa - 0.05); gem.seq(T, dawn ? [[0, "idle"], [U("C3", 5), "choose"], [U("C3", 9), "surprise"]] : [[wa, "spin"], [U("M2", 3), "choose"], [U("M2", 11), "nod"], [U("M3", 0), "idle"]]); gem.update(T, cam);
      ball.position.y = 1.25 + Math.sin(T * 2) * 0.06; ballG.position.copy(ball.position); ballG.scale.setScalar(1.1 + Math.sin(T * 5) * 0.15);
      const broke = dawn && T > U("C3", 10); bottle.visible = !broke; const fill = dawn ? 1 : clamp((T - U("M2", 6)) / 1.2); inner.scale.setScalar(0.3 + fill * 0.9); (inner.material as THREE.SpriteMaterial).opacity = 0.4 + fill * 0.6;
      if (dawn) shards.fire(T, U("C3", 10), [4.35, 1.0, -1.0], 2.6, 1.3, 0.08, 4);
      card.visible = !dawn && T > wa && T < U("M2", 6); card.position.set(3.6, 3.1, -1.4); card.scale.setScalar(pop(T, wa, 0.4)); card.lookAt(cam.position);
      doubao.show(!dawn && T > U("M2", 3) - 0.2 && T < 52.9); doubao.seq(T, [[0, "idle"], [U("M2", 3), "tilt"]]); doubao.update(T, cam);
      dq.visible = doubao.mesh.visible && T > U("M2", 3); dq.position.set(5.3, 1.75, -2.2); dq.scale.setScalar(pop(T, U("M2", 3), 0.3)); dq.lookAt(cam.position);
      const ca = dawn ? U("C3", 5) : U("M2", 3); const ce = dawn ? U("C3", 9) : U("M3", 0); const unroll = E.out3(clamp((T - ca) / 0.35));
      contract.visible = T > ca && T < ce; contract.position.set(1.7, 1.75, -0.3); contract.scale.set(1, Math.max(0.001, unroll), 1); contract.lookAt(cam.position);
      (contract.material as THREE.MeshBasicMaterial).color.setScalar(1 + (dawn ? hit(T, U("C3", 7), 0.3) + hit(T, U("C3", 8), 0.3) : 0) * 0.6);
      const torn = dawn && T >= U("C3", 9); cL.visible = cR.visible = torn && T < U("C3", 9) + 1.6;
      if (torn) { const u = T - U("C3", 9); for (const [m, s] of [[cL, -1], [cR, 1]] as [THREE.Mesh, number][]) { m.position.set(1.7 + s * (cw * 0.25 + u * 1.6), 1.75 + u * 0.6 - u * u * 1.2, -0.3 + u * 0.5); m.lookAt(cam.position); m.rotateZ(s * u * 2.2); } }
      const da = U("M2", 12); deal.visible = !dawn && T > da && T < U("M3", 0); deal.position.set(1.75, 1.6, -0.2); deal.scale.setScalar(lerp(2.6, 1, E.in(clamp((T - da) / 0.12)))); deal.lookAt(cam.position); deal.rotateZ(0.2);
      const ma = dawn ? U("C3", 3) : U("M2", 12), me = dawn ? U("C3", 10) : U("M3", 0); mute.visible = T > ma && T < me; mute.position.set(0, wy + 2.25, 0.2); mute.scale.setScalar(pop(T, ma, 0.3)); mute.quaternion.copy(cam.quaternion);
      // 刀尖上跳舞
      knives.visible = onKnife; kn.forEach(({ m, row }) => { const t0 = U("M3", row < 2 ? 0 : row < 4 ? 1 : 2); m.position.y = lerp(-1.4, 0.62, E.back(clamp((T - t0) / 0.3))); });
      kl.intensity = onKnife ? 2.5 + hit(T, U("M3", 3), 0.2) * 5 + hit(T, U("M3", 4), 0.2) * 5 : 0;
      // 等待王子：加载中 → 已读不回 → 荒诞地倒下
      const showShip = !dawn && T > U("M3", 5) - 0.3 && T < 57.6; ship.visible = prince.visible = showShip; ship.position.y = -0.6 + Math.sin(T * 1.3) * 0.12; ship.rotation.z = Math.sin(T * 1.1) * 0.04;
      const fall = E.in(clamp((T - U("M4", 2)) / 0.28)); prince.rotation.x = -fall * Math.PI / 2; prince.position.y = 1.4 + Math.sin(T * 1.3) * 0.12;
      const ld = !dawn && T > U("M3", 5) && T < U("M3", 10); load.visible = ld; spin.visible = ld; load.position.set(-8.2, 3.9, -13.8); load.lookAt(cam.position); spin.position.set(-8.2, 3.25, -13.7); spin.lookAt(cam.position); spin.rotateZ(-T * 6);
      seen.visible = !dawn && T > U("M3", 10) && T < 57.6; seen.position.set(-8.2, 3.6, -13.8); seen.scale.setScalar(pop(T, U("M3", 10), 0.3)); seen.lookAt(cam.position);
      if (!dawn) fsplash.fire(T, U("M4", 3), [-8.2, 0.2, -13.5], 2.5, 1.0, 0.18, 4);
      // 剧本说：泡沫的升华是真爱的模样 → 气泡聚成心，被她一指戳破
      const ba = U("M5", 0); bk.g.visible = foam.visible = !dawn && T > ba && T < 60.9; bk.g.position.set(-1.7, 2.0 + Math.sin(T * 2) * 0.05, 0.4); bk.g.rotation.set(0.8, 0.5, 0); bk.g.scale.setScalar(0.6 * pop(T, ba, 0.4)); foam.position.set(-1.7, 2.65, 0.4); foam.scale.setScalar(pop(T, U("M5", 2), 0.3)); foam.lookAt(cam.position);
      const hA = U("M5", 8), hB = U("M5", 11), popT = U("M5", 13);
      for (let i = 0; i < 110; i++) {
        const b = bs[i]; if (dawn || T < U("M5", 3) || T > 61.5) { bub.set(i, 0, -99, 0, 0, 0); continue; }
        const t0 = (i < 40 ? U("M5", 3) : i < 70 ? U("M5", 4) : U("M5", 6)) + b[0] * 0.5; const u = Math.max(0, T - t0); const up = i >= 70 ? 1.8 : 0.9;
        let px = Math.cos(b[1] * 6.28) * (0.4 + b[2] * 1.2) + Math.sin(u * 2 + i) * 0.1, py = -0.2 + u * up * (0.6 + b[3]), pz = Math.sin(b[1] * 6.28) * (0.4 + b[2] * 1.0);
        if (i < 46) { const th = (i / 46) * Math.PI * 2; const hx = 16 * Math.pow(Math.sin(th), 3) / 16, hy = (13 * Math.cos(th) - 5 * Math.cos(2 * th) - 2 * Math.cos(3 * th) - Math.cos(4 * th)) / 16; const k = E.io(clamp((T - hA - i * 0.008) / (hB - hA))); px = lerp(px, hx * 1.1, k); py = lerp(py, 2.6 + hy * 1.1, k); pz = lerp(pz, 0.3, k); }
        let a = T < t0 ? 0 : clamp(u * 4) * (py > 6 ? 0 : 1); if (T > popT) { const v = T - popT; px *= 1 + v * 2.5; py += v * 1.2; a *= 1 - clamp(v / 0.6); }
        bub.set(i, px, py, pz, 0.12 + b[3] * 0.16, a);
      }
      bub.commit();
      for (let i = 0; i < 40; i++) { const t0 = U("C3", 10) + i * 0.02; const u = T - t0; if (!dawn || u < 0) { notesBack.set(i, 0, -99, 0, 0, 0); continue; } const k = E.io(clamp(u / 0.6)); const a = i * 0.9 + u * 2; notesBack.set(i, lerp(4.35, Math.cos(a) * 0.9, k), lerp(1.0, 1.4 + Math.sin(a) * 0.4 + (k >= 1 ? (u - 0.6) * 0.5 : 0), k), lerp(-1.0, Math.sin(a) * 0.9, k), 0.3, k >= 1 ? 1 - clamp((u - 0.6) / 1.2) : 1, i % 2 ? cyan : gold); }
      notesBack.commit();
    },
  };
}
let _bit: THREE.Texture | null = null;
function bitTex2() { if (_bit) return _bit; const [c, x] = canvas(32, 32); const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return (_bit = texOf(c)); }
void P;
