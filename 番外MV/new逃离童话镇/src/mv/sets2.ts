import * as THREE from "three";
import type { MvSet, Ctx } from "./engine";
import { Actor, Spr } from "./actor";
import { TXT } from "./copy";
import { bun, canvas, clamp, CUT, drawText, E, glow, hit, lerp, LiveSign, M, motes, openBook, P, paper, pop, rng, rrect, sign, sky, texOf, treeGeo, U } from "./kit";

// ═════════ 第一段主歌：黄昏森林（小红帽 · 饰演：大肥鱼） ═════════
export const walkX = (T: number) => lerp(-6, 0, clamp((T - 28.3) / 4.1));
export function forestSet(): MvSet {
  const g = new THREE.Group();
  const sk = sky(0x0c2630, 0xd9785a, 0x0a1210); sk.material.uniforms.sun.value.set(1, 0.06, -0.6).normalize(); sk.material.uniforms.sunC.value.set(0xff9a50); g.add(sk);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), M.flat(0x1d3526)); gr.rotation.x = -Math.PI / 2; g.add(gr);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(60, 1.7), M.flat(0x5a4a32)); path.rotation.x = -Math.PI / 2; path.position.y = 0.01; g.add(path);
  const parts = treeGeo(); const NT = 90; const R = rng(42);
  const mats = [M.flat(0x4a3220), M.flat(0x1f5a3c), M.flat(0x2a6b46), M.flat(0x357a50)];
  const inst = parts.map((p, i) => { const m = new THREE.InstancedMesh(p, mats[i], NT); g.add(m); return m; });
  const tp: [number, number, number, number][] = [];
  for (let i = 0; i < NT; i++) {
    let x: number, z: number;
    if (i < 10) { x = -5.2 + i * 1.15 + (R() - 0.5) * 0.4; z = -2.0 - (i % 3) * 0.9 - R() * 0.4; }
    else { x = (R() - 0.5) * 64; z = R() < 0.72 ? -(2.8 + R() * 18) : 6 + R() * 14; }
    tp.push([x, z, 0.8 + R() * 0.7, R() * 6]);
  }
  const mm = new THREE.Matrix4(); const q = new THREE.Quaternion(); const v = new THREE.Vector3(), s = new THREE.Vector3();
  const place = (T: number) => { for (let i = 0; i < NT; i++) { const [x, z, k, r] = tp[i]; let sc = k; if (i < 10) sc *= pop(T, i < 5 ? U("V1", 6) : U("V1", 7), 0.35); q.setFromEuler(new THREE.Euler(0, r, 0)); v.set(x, 0, z); s.setScalar(Math.max(0.001, sc)); mm.compose(v, q, s); inst.forEach((m) => m.setMatrixAt(i, mm)); } inst.forEach((m) => (m.instanceMatrix.needsUpdate = true)); };
  const ff = motes(130, [34, 4, 22], [0, 1.7, -2], 0xd8ff7a, 0.07, 8); g.add(ff.obj);
  const whale = new Actor("whale", 1).at(-6, 0, 0.3).add(g);
  const basket = new Spr("prop_basket", 2.0); g.add(basket.mesh);
  const buns = [0, 1, 2].map(() => { const b = bun(); g.add(b); return b; });
  const card = sign([TXT.roleRed, TXT.castRed], { style: "card", sizes: [72, 58], fgs: ["#9a1020", "#3b2a18"] }, 0.95); g.add(card);
  const cottage = paper(CUT.cottage(), 2.6, 2.6); cottage.position.set(2.9, 0, -2.6); g.add(cottage);
  const granny = paper(CUT.grandma(), 1.4, 1.4); granny.position.set(2.3, 0, -1.5); g.add(granny);
  const say = sign([TXT.grandma], { style: "bubble", size: 60 }, 0.55); g.add(say);
  const notes = TXT.notes.map((t, i) => { const m = sign([t], { style: "paper", size: 54, fg: i % 2 ? "#7a1020" : "#3b2a18" }, 0.3); g.add(m); return m; });
  const eyes = [glow(0xff2020, 0.5), glow(0xff2020, 0.5)]; eyes.forEach((e, i) => { e.position.set(-0.9 + i * 0.5, 1.9, -6); g.add(e); });
  const wolfH = paper(CUT.wolfHead(), 5.4, 3.4); wolfH.position.set(1.9, 0, -1.6); g.add(wolfH);
  const jp = new THREE.Group(); g.add(jp); const jaw = paper(CUT.wolfJaw(), 5.4, 1.7, 0, 1, "center"); jaw.position.set(0, -0.6, 0); jp.add(jaw);
  const red = new THREE.PointLight(0xff3020, 0, 12, 1.5); red.position.set(1, 3, 1); g.add(red);
  return {
    group: g, env: { bg: 0x10202a, fog: 0x2a3a40, fogD: 0.04, amb: 0x8ab0c0, ambI: 0.45, sky: 0xff9a70, gnd: 0x10201a, hemiI: 0.5, key: 0xffa860, keyI: 1.4, keyPos: [12, 4, 4], bloom: 0.6, sat: 1.0, grain: 0.06, vig: 0.9 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; place(T); ff.update(T, 1);
      const wx = walkX(T); whale.mesh.position.x = wx;
      whale.seq(T, [[0, "walk"], [32.4, "idle"], [U("V2", 8), "bow"], [U("V2", 11), "nod"], [U("V2", 12), "shiver"], [U("V3", 0), "surprise"]]); whale.update(T, cam);
      const lift = pop(T, U("V1", 8), 0.3) * 0.18; basket.mesh.position.set(wx + 0.5, 0.62 + lift + (T < 32.4 ? Math.abs(Math.sin(T * 10)) * 0.04 : 0), 0.45); basket.update(T, cam);
      buns.forEach((b, i) => { const t0 = U("V1", 10 + i); const k = pop(T, t0, 0.35); b.visible = T > t0 && T < 32.6; b.position.set(wx + 0.5 + (i - 1) * 0.42 * k, 0.8 + k * (0.75 + (i === 1 ? 0.15 : 0)) + Math.sin(T * 4 + i) * 0.04 * k, 0.5); b.scale.setScalar(k); });
      const ca = U("V1", 0); const ck = pop(T, ca, 0.45); card.visible = T > ca && T < 30.9; card.position.set(wx + 1.7, 2.05, 0.6); card.rotation.y = (1 - ck) * 1.4 + Math.sin(T * 1.5) * 0.06; card.scale.setScalar(Math.max(0.001, ck * (1 - P(T, 30.4, 30.9))));
      const gu = pop(T, U("V2", 0), 0.4); cottage.rotation.x = granny.rotation.x = -Math.PI / 2 * (1 - gu); cottage.visible = granny.visible = T > 32.4 && T < 36.6;
      say.visible = T > U("V2", 3) && T < 36.2; say.position.set(2.6, 2.05, -1.2); say.scale.setScalar(pop(T, U("V2", 3), 0.3)); say.lookAt(cam.position);
      notes.forEach((n, i) => { const t0 = U("V2", 8 + i); const k = E.out3(clamp((T - t0) / 0.2)); n.visible = T > t0 && T < 37.42; const a = -0.9 + i * 0.45; const tx = wx + Math.cos(a + 1.57) * 0.62, ty = 0.55 + i * 0.27, tz = 0.75;
        n.position.set(lerp(2.3, tx, k), lerp(1.6, ty, k) + (1 - k) * Math.sin(k * 3.14) * 0.8, lerp(-1.4, tz, k)); n.rotation.set(0, 0, (i % 2 ? 1 : -1) * 0.18 * k + Math.sin(T * 9 + i) * 0.02); n.lookAt(cam.position); n.rotateZ((i % 2 ? 1 : -1) * 0.2); });
      eyes.forEach((e) => { const k = clamp((T - U("V2", 12)) / 0.25); e.visible = T > U("V2", 12) && T < U("V3", 0) + 0.2; (e.material as THREE.SpriteMaterial).opacity = k * (0.7 + 0.3 * Math.sin(T * 20)); });
      const wu = pop(T, U("V3", 0), 0.5); wolfH.visible = jaw.visible = T > U("V3", 0) - 0.05; wolfH.rotation.x = -Math.PI / 2 * (1 - wu); jp.rotation.x = wolfH.rotation.x;
      jp.position.set(1.9, (3.4 * 0.62) * wu + 0.0, -1.58);
      const open = clamp((T - U("V3", 1) + 0.15) / 0.3) * (1 - clamp((T - U("V3", 2)) / 0.07)); jaw.rotation.z = -open * 0.55;
      red.intensity = wu * 3 + hit(T, U("V3", 2), 0.2) * 6;
    },
  };
}

// ═════════ 狼的肚腹：一片黑暗里大肥鱼抱着饭盆摸鱼；剧本说要等猎人 ═════════
function ribTex() {
  const [c, x] = canvas(512, 256); const gr = x.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#2a0508"); gr.addColorStop(0.5, "#5a1018"); gr.addColorStop(1, "#2a0508"); x.fillStyle = gr; x.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 22; i++) { const xx = i * 23.3; const g2 = x.createLinearGradient(xx, 0, xx + 23, 0); g2.addColorStop(0, "rgba(0,0,0,0.5)"); g2.addColorStop(0.5, "rgba(255,120,120,0.18)"); g2.addColorStop(1, "rgba(0,0,0,0.5)"); x.fillStyle = g2; x.fillRect(xx, 0, 23.3, 256); }
  const R = rng(3); for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(255,${80 + R() * 80},${80 + R() * 60},${R() * 0.12})`; x.beginPath(); x.ellipse(R() * 512, R() * 256, 2 + R() * 8, 1 + R() * 4, 0, 0, 7); x.fill(); }
  const t = texOf(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1); return t;
}
export function bellySet(): MvSet {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(7, 48, 32), new THREE.MeshStandardMaterial({ map: ribTex(), side: THREE.BackSide, roughness: 0.55, emissive: 0x220306, emissiveIntensity: 0.6 })); g.add(shell);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(6.5, 40), M.std(0x2a0608, { roughness: 0.4 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -1; g.add(floor);
  const whale = new Actor("whale", 1).at(0, -1, 0).add(g);
  const bowlG = glow(0x9fd8ff, 0.9); g.add(bowlG); const bl = new THREE.PointLight(0x9fd8ff, 0, 9, 1.4); g.add(bl);
  const steam = new Spr("fx_steam", 2.2); g.add(steam.mesh);
  const slack = sign([TXT.slack], { style: "bubble", size: 62 }, 0.5); g.add(slack);
  const bk = openBook(0.8, 1.0, 0x6b1f2a, 0xfff2cc); bk.g.scale.setScalar(0.55); g.add(bk.g); const bkG = glow(0xffe0a0, 1.6, 0.6); g.add(bkG);
  const says = sign([TXT.scriptSays], { style: "gold", size: 60 }, 0.32); g.add(says);
  const panel = new LiveSign(720, 220, 0.9, (c, w, h, s: { busy: boolean; p: number }) => {
    c.fillStyle = "rgba(12,16,26,0.94)"; rrect(c, 4, 4, w - 8, h - 8, 26); c.fill(); c.lineWidth = 6; c.strokeStyle = s.busy ? "#ff4040" : "#4d6bfe"; c.stroke();
    c.fillStyle = s.busy ? "#ffd0d0" : "#e6ecff"; drawText(c, s.busy ? TXT.busy : TXT.hunterComing, w / 2, 92, s.busy ? 52 : 60, "center");
    c.fillStyle = "#23293a"; rrect(c, 60, 140, w - 120, 30, 15); c.fill(); c.fillStyle = s.busy ? "#ff5050" : "#4d8bff"; rrect(c, 60, 140, Math.max(30, (w - 120) * s.p), 30, 15); c.fill();
  });
  g.add(panel.mesh);
  const slit = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), M.add(0xfff2c0, 1)); slit.position.set(0, 1.2, -6.2); g.add(slit);
  const slitG = glow(0xfff0c0, 6, 0.8); slitG.position.set(0, 1.4, -5.8); g.add(slitG);
  const hunter = paper(CUT.hunter(), 2.2, 2.2); hunter.position.set(0, -1, -5.4); g.add(hunter); (hunter.material as THREE.MeshLambertMaterial).color.set(0x222222);
  const stamp = sign([TXT.act1], { style: "stamp", size: 96 }, 0.85); g.add(stamp);
  const dizzy = new Spr("fx_dizzy", 2.4); g.add(dizzy.mesh);
  const flood = new THREE.PointLight(0xfff0c0, 0, 20, 1.2); flood.position.set(0, 1.5, -5); g.add(flood);
  return {
    group: g, env: { bg: 0x050102, fog: 0x0a0102, fogD: 0.06, amb: 0xff8080, ambI: 0.12, sky: 0x401010, gnd: 0x000000, hemiI: 0.15, key: 0xff6060, keyI: 0.15, keyPos: [0, 5, 3], bloom: 0.8, sat: 1.0, grain: 0.08, vig: 1.0 },
    update(x: Ctx) {
      const T = x.T, cam = x.cam; const oh = U("V3", 5);
      shell.scale.setScalar(1 + Math.sin(T * 5.2) * 0.012 + hit(T, U("V3", 3), 0.3) * 0.04 + hit(T, U("V3", 4), 0.3) * 0.04);
      const lit = clamp((T - oh) / 0.5); bl.intensity = lit * (5 + Math.sin(T * 7) * 0.4); bowlG.position.set(0.32, -0.35, 0.4); bowlG.scale.setScalar(lit * 0.45); bl.position.set(0.3, -0.2, 0.9);
      whale.seq(T, [[0, "idle"], [U("V4", 0) - 0.4, "eat"], [U("V5", 9), "surprise"], [U("V5", 13), "sad"]]); whale.update(T, cam);
      steam.mesh.visible = T > U("V4", 0) - 0.4 && T < U("V5", 9); steam.mesh.position.set(0.35, 0.05, 0.5); steam.update(T, cam, 1);
      slack.visible = T > U("V4", 0) && T < U("V5", 3); slack.position.set(1.1, 0.75, 0.3); slack.scale.setScalar(pop(T, U("V4", 0), 0.3)); slack.lookAt(cam.position);
      const ba = U("V5", 0); const bk1 = pop(T, ba, 0.4); bk.g.visible = bkG.visible = says.visible = T > ba;
      bk.g.position.set(-1.5, 0.35 + Math.sin(T * 2) * 0.06, 0.5); bk.g.rotation.set(0.9, 0.5, 0); bk.g.scale.setScalar(0.55 * bk1); bkG.position.set(-1.5, 0.45, 0.5); bkG.scale.setScalar(1.4 * bk1);
      says.position.set(-1.5, 0.95, 0.5); says.scale.setScalar(pop(T, U("V5", 1), 0.3)); says.lookAt(cam.position);
      const pa = U("V5", 4), busy = T > U("V5", 6); panel.mesh.visible = T > pa && T < U("V5", 10) + 0.3;
      panel.set({ busy, p: busy ? 1 : Math.round(clamp((T - pa) / 6) * 20) / 100 + 0.05 }); panel.mesh.position.set(-1.1, 1.0, 0.8); panel.mesh.scale.setScalar(0.75 * pop(T, pa, 0.3) * (1 + hit(T, U("V5", 6), 0.15) * 0.12)); panel.mesh.lookAt(cam.position);
      const cut = U("V5", 9), wide = U("V5", 10); slit.visible = T > cut; slit.scale.set(0.06 + E.out3(clamp((T - wide) / 0.4)) * 2.2, Math.max(0.01, E.out3(clamp((T - cut) / 0.25)) * 7), 1);
      slitG.visible = T > cut; slitG.scale.setScalar(2 + clamp((T - wide) / 0.5) * 10); flood.intensity = clamp((T - cut) / 0.6) * 9;
      hunter.visible = T > wide + 0.15; hunter.scale.setScalar(pop(T, wide + 0.15, 0.4));
      const sa = U("V5", 13); stamp.visible = T > sa; const sk = clamp((T - sa) / 0.12); stamp.position.set(0.2, 1.3, 1.2); stamp.scale.setScalar(lerp(3, 1, E.in(sk))); stamp.lookAt(cam.position); stamp.rotateZ(-0.18);
      dizzy.mesh.visible = T > U("V5", 12); dizzy.mesh.position.set(0, 1.0, 0.1); dizzy.update(T, cam, 1);
    },
  };
}
