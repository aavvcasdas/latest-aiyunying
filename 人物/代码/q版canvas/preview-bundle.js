"use strict";
(() => {
  // chibi.ts
  var HEAD_CY = -204;
  var HEAD_R = 44;
  var SHOULDER_Y = -150;
  function ell(c, x, y, rx, ry, fill) {
    c.fillStyle = fill;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
  }
  function vgrad(c, y0, y1, stops) {
    const g = c.createLinearGradient(0, y0, 0, y1);
    for (const [p, col] of stops) g.addColorStop(p, col);
    return g;
  }
  function star4(c, x, y, r, fill) {
    c.fillStyle = fill;
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 - Math.PI / 2;
      const rr = i % 2 === 0 ? r : r * 0.32;
      const px = x + Math.cos(a) * rr;
      const py = y + Math.sin(a) * rr;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
  }
  function crescent(c, x, y, r, fill) {
    c.fillStyle = fill;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.arc(x + r * 0.45, y - r * 0.18, r * 0.82, 0, Math.PI * 2);
    c.fill("evenodd");
  }
  function bow(c, x, y, w, h, fill, dark) {
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x - w, y - h, x - w * 1.15, y - h * 0.2);
    c.quadraticCurveTo(x - w * 1.15, y + h * 0.7, x, y + h * 0.25);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w, y - h, x + w * 1.15, y - h * 0.2);
    c.quadraticCurveTo(x + w * 1.15, y + h * 0.7, x, y + h * 0.25);
    c.closePath();
    c.fill();
    c.fillStyle = dark;
    ell(c, x, y + h * 0.1, w * 0.22, h * 0.3, dark);
  }
  function frillHem(c, y, halfW, fill, waves = 9) {
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(-halfW, y - 5);
    for (let i = 0; i < waves; i++) {
      const x0 = -halfW + i / waves * halfW * 2;
      const x1 = -halfW + (i + 0.5) / waves * halfW * 2;
      c.quadraticCurveTo(x1, y + 5, x0 + halfW * 2 / waves, y - 5);
    }
    c.lineTo(halfW, y - 12);
    c.lineTo(-halfW, y - 12);
    c.closePath();
    c.fill();
  }
  function drawFace(c, cfg, o) {
    ell(c, 0, HEAD_CY, HEAD_R, HEAD_R * 0.96, cfg.skin);
    ell(c, -HEAD_R + 2, HEAD_CY + 4, 7, 9, cfg.skin);
    ell(c, HEAD_R - 2, HEAD_CY + 4, 7, 9, cfg.skin);
    const blink = o.blink ?? 0;
    const mouth = o.mouth ?? "smile";
    const ey = HEAD_CY + 4;
    const ex = 16;
    for (const side of [-1, 1]) {
      const x = side * ex;
      const iris = side < 0 ? cfg.eyeL : cfg.eyeR;
      if (blink > 0.5) {
        c.strokeStyle = cfg.lash;
        c.lineWidth = 3;
        c.lineCap = "round";
        c.beginPath();
        c.arc(x, ey - 2, 7, Math.PI * 0.15, Math.PI * 0.85);
        c.stroke();
      } else {
        ell(c, x, ey, 7.5, 10, "#ffffff");
        ell(c, x, ey + 1, 6.2, 8.6, iris);
        ell(c, x, ey + 1.5, 3.1, 4.6, "#1a1a2e");
        ell(c, x - 2.2, ey - 2.4, 2.4, 3.2, "#ffffff");
        ell(c, x + 2.4, ey + 4.4, 1.3, 1.7, "rgba(255,255,255,0.85)");
        c.strokeStyle = cfg.lash;
        c.lineWidth = 3.2;
        c.lineCap = "round";
        c.beginPath();
        c.arc(x, ey - 1, 7.8, Math.PI * 1.08, Math.PI * 1.92);
        c.stroke();
      }
    }
    c.strokeStyle = "rgba(90,60,50,0.3)";
    c.lineWidth = 1.8;
    c.lineCap = "round";
    for (const side of [-1, 1]) {
      const bx = side * ex;
      c.beginPath();
      c.moveTo(bx - side * 6, ey - 14.5);
      c.quadraticCurveTo(bx, ey - 17.5, bx + side * 6, ey - 15.5);
      c.stroke();
    }
    ell(c, -25, HEAD_CY + 16, 7, 4.2, cfg.blush);
    ell(c, 25, HEAD_CY + 16, 7, 4.2, cfg.blush);
    ell(c, 0, HEAD_CY + 12, 1.6, 1.2, "rgba(200,140,120,0.7)");
    c.strokeStyle = "#b0503f";
    c.fillStyle = "#c96a5a";
    c.lineWidth = 2.4;
    c.lineCap = "round";
    const my = HEAD_CY + 22;
    if (mouth === "open") {
      c.beginPath();
      c.ellipse(0, my + 2, 6.5, 5.5, 0, 0, Math.PI * 2);
      c.fill();
      ell(c, 0, my + 4.5, 4, 2.4, "#e88a7a");
    } else if (mouth === "o") {
      c.beginPath();
      c.ellipse(0, my + 1, 3.4, 4.2, 0, 0, Math.PI * 2);
      c.fill();
    } else if (mouth === "flat") {
      c.beginPath();
      c.moveTo(-5, my + 1);
      c.lineTo(5, my + 1);
      c.stroke();
    } else {
      c.beginPath();
      c.arc(0, my - 2, 6, Math.PI * 0.2, Math.PI * 0.8);
      c.stroke();
    }
  }
  function drawLegs(c, cfg, hemY) {
    for (const side of [-1, 1]) {
      const x = side * 12;
      c.fillStyle = cfg.leg;
      c.beginPath();
      c.moveTo(x - 6.5, hemY + 4);
      c.lineTo(x + 6.5, hemY + 4);
      c.lineTo(x + 5.5, -14);
      c.lineTo(x - 5.5, -14);
      c.closePath();
      c.fill();
      if (cfg.sock) {
        c.fillStyle = cfg.sock;
        c.fillRect(x - 5.5, -26, 11, 8);
        ell(c, x, -26, 6.5, 2.6, cfg.sock);
      }
      const sy = -8;
      c.fillStyle = cfg.shoe;
      if (cfg.style === "boot") {
        c.beginPath();
        c.moveTo(x - 7, -30);
        c.lineTo(x + 7, -30);
        c.lineTo(x + 7, -4);
        c.quadraticCurveTo(x + 7, 0, x + 2, 0);
        c.lineTo(x - 6, 0);
        c.quadraticCurveTo(x - 8, 0, x - 8, -4);
        c.closePath();
        c.fill();
        c.fillStyle = cfg.shoeDark;
        c.fillRect(x - 7, -30, 14, 4);
      } else if (cfg.style === "sneaker") {
        c.beginPath();
        c.ellipse(x, sy, 9, 6.5, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#ffffff";
        c.fillRect(x - 9, -3, 18, 3);
      } else if (cfg.style === "heel") {
        c.beginPath();
        c.moveTo(x - 6, -16);
        c.lineTo(x + 6, -16);
        c.quadraticCurveTo(x + 9, -8, x + 8, -2);
        c.lineTo(x - 5, -2);
        c.quadraticCurveTo(x - 7, -8, x - 6, -16);
        c.closePath();
        c.fill();
        c.fillStyle = cfg.shoeDark;
        c.fillRect(x + 4, -2, 3, 4);
      } else {
        c.beginPath();
        c.ellipse(x, sy, 8.5, 6, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = cfg.shoeDark;
        c.fillRect(x - 8.5, -11, 17, 3);
        ell(c, x, -9.5, 2, 1.6, "#f5d67b");
      }
    }
  }
  function drawArm(c, cfg, side) {
    const sx = side * 27;
    const sy = SHOULDER_Y + 4;
    const ex = side * 36;
    const ey = -118;
    const hx = side * 37;
    const hy = -94;
    const armCol = cfg.glove ?? cfg.sleeve;
    c.strokeStyle = armCol;
    c.lineCap = "round";
    if (cfg.sleeveStyle === "puff") {
      ell(c, sx, sy + 2, 11, 10, cfg.sleeve);
      c.lineWidth = 8;
      c.beginPath();
      c.moveTo(sx + side * 4, sy + 8);
      c.lineTo(ex, ey);
      c.stroke();
      ell(c, ex, ey, 6, 5, cfg.cuff);
    } else if (cfg.sleeveStyle === "wide") {
      c.fillStyle = cfg.sleeve;
      c.beginPath();
      c.moveTo(sx, sy);
      c.lineTo(sx + side * 20, ey + 6);
      c.lineTo(sx + side * 8, ey + 14);
      c.lineTo(sx - side * 4, sy + 14);
      c.closePath();
      c.fill();
      c.lineWidth = 8;
      c.beginPath();
      c.moveTo(sx + side * 6, ey + 8);
      c.lineTo(hx, hy);
      c.stroke();
    } else if (cfg.sleeveStyle === "short") {
      c.lineWidth = 10;
      c.beginPath();
      c.moveTo(sx, sy);
      c.lineTo(ex, ey);
      c.stroke();
      ell(c, ex, ey, 6.5, 5.5, cfg.cuff);
      c.strokeStyle = cfg.skin;
      c.lineWidth = 7;
      c.beginPath();
      c.moveTo(ex, ey);
      c.lineTo(hx, hy);
      c.stroke();
    } else {
      c.lineWidth = 10;
      c.beginPath();
      c.moveTo(sx, sy);
      c.lineTo(ex, ey);
      c.lineTo(hx, hy);
      c.stroke();
      ell(c, hx, hy, 5.5, 4.5, cfg.cuff);
    }
    ell(c, hx, hy + 5, 6, 7, cfg.glove ?? cfg.skin);
  }
  function drawArms(c, cfg) {
    drawArm(c, cfg, -1);
    drawArm(c, cfg, 1);
  }
  function hairBack(c, cfg) {
    const top = HEAD_CY - 30;
    const bot = cfg.length;
    const w = cfg.width;
    const midY = (HEAD_CY + bot) / 2;
    const g = vgrad(c, top, bot + 20, [
      [0, cfg.top],
      [0.55, cfg.mid],
      [1, cfg.tip]
    ]);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(2, top - 14);
      c.bezierCurveTo(w * 0.46, top - 12, w * 0.72, HEAD_CY - 30, w * 0.8, HEAD_CY - 8);
      c.bezierCurveTo(w * 0.9, HEAD_CY + 10, w * 0.96, HEAD_CY + 18, w * 0.94, HEAD_CY + 34);
      c.bezierCurveTo(w * 0.92, midY - 10, w * 0.84, midY + 6, w * 0.82, midY + 18);
      c.bezierCurveTo(w * 0.86, bot - 4, w * 0.9, bot + 2, w * 0.9, bot + 10);
      c.quadraticCurveTo(w * 0.78, bot + 24, w * 0.6, bot + 12);
      c.quadraticCurveTo(w * 0.66, bot + 26, w * 0.42, bot + 14);
      c.quadraticCurveTo(w * 0.46, bot + 24, w * 0.24, bot + 10);
      c.quadraticCurveTo(w * 0.3, bot - 8, w * 0.2, midY);
      c.bezierCurveTo(w * 0.16, HEAD_CY + 10, w * 0.12, HEAD_CY - 30, 2, top - 14);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(255,255,255,0.12)";
      c.lineWidth = 5;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(w * 0.42, HEAD_CY - 20);
      c.bezierCurveTo(w * 0.52, HEAD_CY + 20, w * 0.72, midY - 10, w * 0.62, bot - 8);
      c.stroke();
      c.restore();
    }
  }
  function hairFront(c, cfg) {
    const top = HEAD_CY - 34;
    const g = vgrad(c, top, HEAD_CY + 10, [
      [0, cfg.top],
      [1, cfg.mid]
    ]);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-HEAD_R - 4, HEAD_CY - 6);
    c.bezierCurveTo(-HEAD_R - 6, top - 4, -20, top - 8, 0, top - 8);
    c.bezierCurveTo(20, top - 8, HEAD_R + 6, top - 4, HEAD_R + 4, HEAD_CY - 6);
    c.lineTo(HEAD_R - 8, HEAD_CY - 18);
    const tips = [
      [30, -14],
      [18, -6],
      [6, -2],
      [-6, -2],
      [-18, -6],
      [-30, -14]
    ];
    for (const [x, dy] of tips) c.lineTo(x, HEAD_CY + dy);
    c.lineTo(-HEAD_R + 8, HEAD_CY - 18);
    c.closePath();
    c.fill();
    for (const side of [-1, 1]) {
      const x = side * (HEAD_R - 3);
      const len = cfg.style === "bob" ? 30 : 56;
      c.beginPath();
      c.moveTo(x - side * 9, HEAD_CY - 12);
      c.quadraticCurveTo(x + side * 7, HEAD_CY + len * 0.45, x + side * 3, HEAD_CY + len);
      c.quadraticCurveTo(x - side * 6, HEAD_CY + len * 0.5, x - side * 11, HEAD_CY - 8);
      c.closePath();
      c.fill();
    }
    if (cfg.ahoge) {
      c.strokeStyle = cfg.mid;
      c.lineWidth = 4;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(0, top - 6);
      c.bezierCurveTo(6, top - 20, 18, top - 22, 20, top - 12);
      c.stroke();
    }
  }
  function twinTails(c, cfg) {
    const g = vgrad(c, HEAD_CY - 30, -24, [
      [0, cfg.top],
      [0.5, cfg.mid],
      [1, cfg.tip]
    ]);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(34, HEAD_CY - 26);
      c.bezierCurveTo(62, HEAD_CY - 40, 84, HEAD_CY + 6, 78, HEAD_CY + 52);
      c.bezierCurveTo(74, -100, 66, -60, 62, -24);
      c.quadraticCurveTo(56, -14, 46, -22);
      c.quadraticCurveTo(46, -10, 38, -18);
      c.bezierCurveTo(48, -54, 46, HEAD_CY + 10, 34, HEAD_CY - 26);
      c.closePath();
      c.fill();
      c.fillStyle = "#111827";
      ell(c, 40, HEAD_CY - 14, 9, 6, "#111827");
      c.restore();
    }
  }
  function hairCurls(c, cfg, r = 15) {
    const w = cfg.width;
    const bot = cfg.length;
    const y0 = HEAD_CY - 4;
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      let i = 0;
      for (let y = y0; y < bot + r; y += r * 1.25, i++) {
        const t = (y - y0) / Math.max(1, bot - y0);
        const x = w * (0.86 - 0.06 * Math.sin(t * Math.PI));
        const rr = r * (1 - 0.18 * t);
        const col = t > 0.6 ? cfg.tip : cfg.mid;
        c.fillStyle = col;
        c.beginPath();
        c.ellipse(x + (i % 2 ? 2 : -2), y, rr, rr * 0.92, 0, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();
    }
  }
  function begin(c, o) {
    c.save();
    c.translate(o.x, o.y);
    c.scale((o.s ?? 1) * (o.flip ?? 1), o.s ?? 1);
    c.globalAlpha *= o.alpha ?? 1;
    c.lineJoin = "round";
    c.lineCap = "round";
  }
  function end(c) {
    c.restore();
  }

  // ../笨鱼/benyu.ts
  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var BLUE = "#4d6bfe";
  var BLUE_D = "#2c3fc4";
  var BLUE_L = "#8ea2ff";
  var BELLY = "#e4e9ff";
  function bowl(c, x, y, s, fill = 0.85, rot = 0, glow = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.scale(s, s);
    if (glow > 0) {
      c.shadowColor = "#ffe9a8";
      c.shadowBlur = 30 * glow;
    }
    if (fill > 0) {
      c.fillStyle = glow > 0 ? "#fff6d8" : "#f6f7fb";
      c.beginPath();
      c.ellipse(0, -2, 26, 9 + 16 * fill, 0, Math.PI, 0);
      c.fill();
      const r = rng(5);
      c.fillStyle = "#cfd4e6";
      for (let i = 0; i < 12; i++) {
        c.fillRect(-18 + r() * 36, -4 - r() * 18 * fill, 3, 1.5);
      }
    }
    c.shadowBlur = 0;
    c.fillStyle = BLUE;
    c.beginPath();
    c.moveTo(-30, -4);
    c.quadraticCurveTo(-28, 28, 0, 30);
    c.quadraticCurveTo(28, 28, 30, -4);
    c.closePath();
    c.fill();
    c.fillStyle = "rgba(255,255,255,0.28)";
    c.beginPath();
    c.moveTo(-22, 4);
    c.quadraticCurveTo(-20, 18, -8, 22);
    c.quadraticCurveTo(-18, 14, -22, 4);
    c.fill();
    c.fillStyle = BLUE_D;
    c.beginPath();
    c.ellipse(0, -4, 31, 6, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#a9b6ff";
    c.fillRect(-12, 30, 24, 3);
    c.restore();
  }
  function bodyPath(c) {
    c.beginPath();
    c.moveTo(-100, 6);
    c.bezierCurveTo(-102, -46, -56, -66, 0, -62);
    c.bezierCurveTo(50, -59, 85, -42, 99, -14);
    c.bezierCurveTo(84, 30, 32, 62, -30, 58);
    c.bezierCurveTo(-76, 54, -99, 36, -100, 6);
    c.closePath();
  }
  function whale(c, o) {
    const s = o.s ?? 1;
    const mood = o.mood ?? "neutral";
    const tail = o.tail ?? 0;
    c.save();
    c.translate(o.x, o.y);
    c.rotate(o.rot ?? 0);
    c.scale(s * (o.flip ?? 1), s);
    c.globalAlpha *= o.alpha ?? 1;
    const sil = o.silhouette;
    const bellyC = sil || o.tintBelly || BELLY;
    c.lineJoin = "round";
    c.lineCap = "round";
    c.save();
    c.translate(92, -6);
    c.rotate(Math.sin(tail) * 0.22 - 0.1);
    c.translate(-92, 6);
    c.fillStyle = sil || (o.tint ? o.tint : BLUE_D);
    c.beginPath();
    c.moveTo(84, -24);
    c.bezierCurveTo(112, -28, 120, -50, 112, -74);
    c.bezierCurveTo(96, -72, 88, -88, 90, -102);
    c.bezierCurveTo(104, -94, 112, -88, 119, -86);
    c.bezierCurveTo(124, -94, 136, -102, 148, -100);
    c.bezierCurveTo(142, -82, 136, -64, 130, -48);
    c.bezierCurveTo(126, -20, 106, 2, 86, 12);
    c.closePath();
    c.fill();
    c.restore();
    c.save();
    bodyPath(c);
    if (sil) c.fillStyle = sil;
    else {
      const g = c.createLinearGradient(0, -62, 0, 60);
      g.addColorStop(0, o.tint ? o.tint : BLUE_L);
      g.addColorStop(0.45, o.tint ? o.tint : BLUE);
      g.addColorStop(1, o.tint ? o.tint : BLUE_D);
      c.fillStyle = g;
    }
    c.fill();
    c.clip();
    c.fillStyle = bellyC;
    c.beginPath();
    c.ellipse(-12, 66, 118, 40, -0.06, 0, Math.PI * 2);
    c.fill();
    if (!sil) {
      c.strokeStyle = "rgba(60,80,200,0.22)";
      c.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        c.beginPath();
        c.moveTo(-70 + i * 10, 32 + i * 5);
        c.quadraticCurveTo(-20, 38 + i * 6, 40 - i * 14, 40 + i * 4);
        c.stroke();
      }
    }
    c.restore();
    if (!sil) {
      const bl = o.blink ?? 0;
      const ex = -62;
      const ey = -14;
      c.fillStyle = "rgba(255,150,170,0.5)";
      c.beginPath();
      c.ellipse(-48, 6, 9, 5, 0, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "#101a4d";
      c.fillStyle = "#101a4d";
      c.lineWidth = 3.4;
      const closed = mood === "sleep" || mood === "smile" || bl > 0.5;
      if (mood === "smile") {
        c.beginPath();
        c.arc(ex, ey + 4, 8, Math.PI * 1.1, Math.PI * 1.9);
        c.stroke();
      } else if (closed) {
        c.beginPath();
        c.arc(ex, ey - 2, 8, Math.PI * 0.15, Math.PI * 0.85);
        c.stroke();
      } else {
        const big = mood === "shock" ? 1.35 : 1;
        c.beginPath();
        c.ellipse(ex, ey, 7.5 * big, 9.5 * big, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#fff";
        c.beginPath();
        c.arc(ex - 2.5, ey - 3.5, 2.6, 0, Math.PI * 2);
        c.fill();
        if (mood === "cry") {
          c.fillStyle = "rgba(190,220,255,0.9)";
          c.beginPath();
          c.ellipse(ex + 3, ey + 18, 3.4, 6, 0, 0, Math.PI * 2);
          c.fill();
        }
      }
      c.strokeStyle = "#101a4d";
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(ex + 7, ey - 6);
      c.lineTo(ex + 14, ey - 11);
      c.stroke();
      c.lineWidth = 3;
      if (mood === "sad" || mood === "cry") {
        c.beginPath();
        c.moveTo(ex - 9, ey - 21);
        c.lineTo(ex + 9, ey - 15);
        c.stroke();
      } else if (mood === "grit") {
        c.beginPath();
        c.moveTo(ex - 8, ey - 14);
        c.lineTo(ex + 8, ey - 21);
        c.stroke();
      } else if (mood === "shock") {
        c.beginPath();
        c.arc(ex, ey - 24, 9, Math.PI * 1.15, Math.PI * 1.85);
        c.stroke();
      }
      c.lineWidth = 3;
      c.beginPath();
      if (mood === "smile") {
        c.arc(-82, 4, 9, 0.2, Math.PI * 0.85);
      } else if (mood === "sad" || mood === "cry") {
        c.arc(-84, 20, 8, Math.PI * 1.15, Math.PI * 1.85);
      } else if (mood === "shock") {
        c.ellipse(-86, 14, 4, 6, 0, 0, Math.PI * 2);
      } else if (mood === "grit") {
        c.moveTo(-90, 12);
        c.lineTo(-76, 14);
      } else if (mood === "flat") {
        c.moveTo(-90, 13);
        c.lineTo(-77, 13);
      } else {
        c.arc(-83, 8, 6, 0.3, Math.PI * 0.8);
      }
      c.stroke();
    }
    if ((o.bowl ?? 0) > 0) {
      bowl(c, -58, 44, 0.95, o.bowlFill ?? 0.85, o.bowlRot ?? 0, o.bowlGlow ?? 0);
      c.fillStyle = sil || (o.tint ? o.tint : BLUE_D);
      c.beginPath();
      c.ellipse(-30, 40, 24, 11, -0.35, 0, Math.PI * 2);
      c.fill();
    } else {
      c.fillStyle = sil || (o.tint ? o.tint : BLUE_D);
      c.beginPath();
      c.ellipse(-10, 28, 30, 11, 0.5, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  // characters.ts
  var SKIN = "#ffe0cc";
  function torso(c, fill) {
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(-27, -146);
    c.quadraticCurveTo(0, -158, 27, -146);
    c.lineTo(21, -114);
    c.quadraticCurveTo(0, -106, -21, -114);
    c.closePath();
    c.fill();
  }
  function skirt(c, fill, hemY, halfW) {
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(-21, -118);
    c.lineTo(21, -118);
    c.quadraticCurveTo(halfW, (hemY - 118) / 2 - 118, halfW, hemY);
    c.quadraticCurveTo(0, hemY + 8, -halfW, hemY);
    c.quadraticCurveTo(-halfW, (hemY - 118) / 2 - 118, -21, -118);
    c.closePath();
    c.fill();
  }
  function neck(c) {
    c.fillStyle = SKIN;
    c.fillRect(-7, -168, 14, 16);
  }
  function drawWhaleTail(c) {
    const g = vgrad(c, -90, -10, [[0, "#16265e"], [1, "#2f5bb8"]]);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(14, -84);
    c.bezierCurveTo(42, -88, 56, -74, 54, -56);
    c.bezierCurveTo(68, -64, 82, -68, 92, -62);
    c.bezierCurveTo(88, -48, 76, -40, 62, -38);
    c.bezierCurveTo(48, -36, 36, -46, 30, -60);
    c.bezierCurveTo(24, -70, 18, -78, 14, -84);
    c.closePath();
    c.fill();
  }
  function drawWhale(c, o) {
    begin(c, o);
    const hair = { skin: SKIN, eyeL: "#2f7fe0", eyeR: "#2f7fe0", lash: "#1e3a5f", blush: "rgba(244,114,182,0.45)" };
    const hc = { top: "#16265e", mid: "#24418f", tip: "#4a72c8", length: -18, width: 74, style: "long", ahoge: true };
    drawWhaleTail(c);
    hairBack(c, hc);
    drawLegs(c, { leg: "#f8fafc", shoe: "#1e3a8a", shoeDark: "#172554", style: "mary", sock: "#ffffff" }, -62);
    skirt(c, "#1e3a8a", -64, 52);
    frillHem(c, -62, 52, "#f8fafc");
    c.fillStyle = "#f8fafc";
    c.beginPath();
    c.moveTo(-16, -114);
    c.lineTo(16, -114);
    c.lineTo(22, -70);
    c.quadraticCurveTo(0, -62, -22, -70);
    c.closePath();
    c.fill();
    ell(c, 0, -88, 6, 4.5, "#3b82f6");
    ell(c, 5, -92, 3.5, 2.6, "#3b82f6");
    torso(c, "#1e3a8a");
    c.fillStyle = "#f8fafc";
    c.beginPath();
    c.moveTo(-12, -150);
    c.lineTo(12, -150);
    c.lineTo(8, -136);
    c.lineTo(-8, -136);
    c.closePath();
    c.fill();
    bow(c, 0, -140, 9, 6, "#1e3a8a", "#172554");
    drawArms(c, { sleeve: "#1e3a8a", cuff: "#f8fafc", sleeveStyle: "puff", skin: SKIN });
    neck(c);
    drawFace(c, hair, o);
    hairFront(c, hc);
    c.strokeStyle = "#f8fafc";
    c.lineWidth = 12;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-42, -214);
    c.quadraticCurveTo(0, -252, 42, -214);
    c.stroke();
    for (let i = 0; i <= 11; i++) {
      const t = i / 11;
      const bx = -42 + t * 84;
      const by = -213 - Math.sin(t * Math.PI) * 27;
      ell(c, bx, by, 4.8, 3.8, "#f8fafc");
    }
    for (const side of [-1, 1]) {
      c.fillStyle = "#1e3a8a";
      c.beginPath();
      c.moveTo(side * 42, -208);
      c.quadraticCurveTo(side * 66, -212, side * 74, -198);
      c.quadraticCurveTo(side * 66, -188, side * 44, -192);
      c.closePath();
      c.fill();
      c.fillStyle = "#7ea6e0";
      c.beginPath();
      c.moveTo(side * 47, -204);
      c.quadraticCurveTo(side * 63, -206, side * 66, -197);
      c.quadraticCurveTo(side * 58, -193, side * 47, -195);
      c.closePath();
      c.fill();
    }
    end(c);
  }
  function drawClaude(c, o) {
    begin(c, o);
    const face = { skin: SKIN, eyeL: "#d97706", eyeR: "#d97706", lash: "#7c2d12", blush: "rgba(251,146,60,0.5)" };
    const hc = { top: "#c2410c", mid: "#f97316", tip: "#fdba74", length: -22, width: 76, style: "long" };
    hairCurls(c, hc, 13);
    hairBack(c, hc);
    drawLegs(c, { leg: "#fff7ed", shoe: "#78350f", shoeDark: "#451a03", style: "mary", sock: "#fff7ed" }, -56);
    skirt(c, "#fef3c7", -58, 56);
    frillHem(c, -56, 56, "#fff7ed");
    c.fillStyle = "#5b2c14";
    for (const side of [-1, 1]) {
      c.beginPath();
      c.moveTo(side * 6, -116);
      c.lineTo(side * 34, -116);
      c.quadraticCurveTo(side * 44, -90, side * 48, -62);
      c.lineTo(side * 20, -62);
      c.quadraticCurveTo(side * 12, -90, side * 6, -116);
      c.closePath();
      c.fill();
    }
    bow(c, -34, -78, 8, 6, "#f97316", "#c2410c");
    bow(c, 34, -78, 8, 6, "#f97316", "#c2410c");
    torso(c, "#fef3c7");
    c.fillStyle = "#5b2c14";
    c.beginPath();
    c.moveTo(-14, -148);
    c.lineTo(14, -148);
    c.lineTo(11, -118);
    c.lineTo(-11, -118);
    c.closePath();
    c.fill();
    bow(c, 0, -142, 8, 5, "#f97316", "#c2410c");
    drawArms(c, { sleeve: "#fef3c7", cuff: "#ffffff", sleeveStyle: "puff", skin: SKIN });
    neck(c);
    drawFace(c, face, o);
    hairFront(c, hc);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      ell(c, 36 + Math.cos(a) * 7, -230 + Math.sin(a) * 7, 5, 3.4, "#fb923c");
    }
    ell(c, 36, -230, 4, 4, "#fde68a");
    bow(c, 44, -216, 7, 5, "#1f2937", "#111827");
    end(c);
  }
  function drawDragonWing(c, side) {
    c.fillStyle = "#f1f5f9";
    c.strokeStyle = "#cbd5e1";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(side * 18, -148);
    c.bezierCurveTo(side * 58, -162, side * 82, -142, side * 78, -112);
    c.bezierCurveTo(side * 66, -120, side * 60, -116, side * 54, -100);
    c.bezierCurveTo(side * 44, -110, side * 36, -108, side * 30, -96);
    c.bezierCurveTo(side * 24, -114, side * 16, -132, side * 18, -148);
    c.closePath();
    c.fill();
    c.stroke();
  }
  function drawDragonTail(c) {
    c.fillStyle = "#e2e8f0";
    c.strokeStyle = "#cbd5e1";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(16, -72);
    c.bezierCurveTo(44, -66, 56, -44, 50, -22);
    c.bezierCurveTo(46, -8, 32, -4, 22, -10);
    c.bezierCurveTo(30, -16, 34, -26, 30, -38);
    c.bezierCurveTo(26, -50, 18, -60, 16, -72);
    c.closePath();
    c.fill();
    c.stroke();
    c.strokeStyle = "#cbd5e1";
    c.lineWidth = 1.4;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.arc(38 - i * 4, -52 + i * 12, 6, 0.4, 2.4);
      c.stroke();
    }
  }
  function drawGpt(c, o) {
    begin(c, o);
    const face = { skin: SKIN, eyeL: "#8b5cf6", eyeR: "#8b5cf6", lash: "#4c1d95", blush: "rgba(196,181,253,0.55)" };
    const hc = { top: "#cbd5e1", mid: "#e2e8f0", tip: "#f8fafc", length: -8, width: 84, style: "long", ahoge: true };
    drawDragonWing(c, -1);
    drawDragonWing(c, 1);
    hairCurls(c, hc, 13);
    hairBack(c, hc);
    drawLegs(c, { leg: SKIN, shoe: "#f8fafc", shoeDark: "#cbd5e1", style: "mary" }, -28);
    drawDragonTail(c);
    skirt(c, "#f8fafc", -28, 48);
    c.fillStyle = "#ddd6fe";
    c.beginPath();
    c.moveTo(-10, -30);
    c.lineTo(10, -30);
    c.lineTo(16, -44);
    c.lineTo(-16, -44);
    c.closePath();
    c.fill();
    c.strokeStyle = "#d4af37";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-14, -60);
    c.lineTo(14, -60);
    c.moveTo(-10, -84);
    c.lineTo(10, -84);
    c.stroke();
    torso(c, "#f8fafc");
    c.fillStyle = SKIN;
    c.beginPath();
    c.moveTo(-20, -148);
    c.lineTo(4, -140);
    c.lineTo(2, -128);
    c.lineTo(-16, -134);
    c.closePath();
    c.fill();
    drawArms(c, { sleeve: "#f8fafc", cuff: "#ddd6fe", sleeveStyle: "wide", skin: SKIN });
    neck(c);
    drawFace(c, face, o);
    hairFront(c, hc);
    for (const side of [-1, 1]) {
      c.fillStyle = "#f8fafc";
      c.strokeStyle = "#cbd5e1";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(side * 18, -240);
      c.quadraticCurveTo(side * 34, -254, side * 32, -268);
      c.quadraticCurveTo(side * 22, -256, side * 10, -242);
      c.closePath();
      c.fill();
      c.stroke();
    }
    end(c);
  }
  function drawCatTail(c) {
    const g = vgrad(c, -80, -10, [[0, "#7dd3fc"], [1, "#c4b5fd"]]);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(14, -78);
    c.bezierCurveTo(44, -76, 56, -56, 50, -34);
    c.bezierCurveTo(46, -18, 34, -12, 26, -18);
    c.bezierCurveTo(34, -26, 36, -40, 30, -52);
    c.bezierCurveTo(24, -62, 16, -68, 14, -78);
    c.closePath();
    c.fill();
    ell(c, 30, -16, 7, 6, "#f8fafc");
  }
  function drawGemini(c, o) {
    begin(c, o);
    const face = { skin: SKIN, eyeL: "#38bdf8", eyeR: "#a78bfa", lash: "#312e81", blush: "rgba(196,181,253,0.55)" };
    drawCatTail(c);
    const top = HEAD_CY - 30;
    const bot = -14;
    for (const [side, col] of [[-1, "#7dd3fc"], [1, "#c4b5fd"]]) {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(side * 2, top + 4);
      c.bezierCurveTo(side * 34, top - 8, side * 56, HEAD_CY - 10, side * 52, HEAD_CY + 26);
      c.bezierCurveTo(side * 58, (HEAD_CY + bot) / 2, side * 46, (HEAD_CY + bot) / 2 + 10, side * 34, bot + 14);
      c.lineTo(side * 2, bot + 16);
      c.closePath();
      c.fill();
    }
    drawLegs(c, { leg: "#f1f5f9", shoe: "#334155", shoeDark: "#1e293b", style: "sneaker" }, -58);
    skirt(c, "#f8fafc", -60, 46);
    c.fillStyle = "#3b82f6";
    c.beginPath();
    c.moveTo(-8, -118);
    c.lineTo(8, -118);
    c.lineTo(14, -64);
    c.lineTo(-14, -64);
    c.closePath();
    c.fill();
    torso(c, "#f8fafc");
    star4(c, 0, -132, 7, "#fbbf24");
    drawArms(c, { sleeve: "#f8fafc", cuff: "#3b82f6", sleeveStyle: "long", skin: SKIN });
    neck(c);
    drawFace(c, face, o);
    const hcL = { top: "#7dd3fc", mid: "#bae6fd", tip: "#7dd3fc", length: -14, width: 56, style: "long" };
    const hcR = { top: "#c4b5fd", mid: "#ddd6fe", tip: "#c4b5fd", length: -14, width: 56, style: "long" };
    c.save();
    c.beginPath();
    c.rect(-60, -260, 60, 130);
    c.clip();
    hairFront(c, hcL);
    c.restore();
    c.save();
    c.beginPath();
    c.rect(0, -260, 60, 130);
    c.clip();
    hairFront(c, hcR);
    c.restore();
    for (const [side, col] of [[-1, "#7dd3fc"], [1, "#c4b5fd"]]) {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(side * 14, -240);
      c.lineTo(side * 28, -258);
      c.lineTo(side * 34, -236);
      c.closePath();
      c.fill();
      c.fillStyle = "#f8fafc";
      c.beginPath();
      c.moveTo(side * 20, -240);
      c.lineTo(side * 27, -250);
      c.lineTo(side * 30, -238);
      c.closePath();
      c.fill();
    }
    star4(c, -30, -226, 6, "#fbbf24");
    star4(c, 30, -226, 6, "#fbbf24");
    end(c);
  }
  function drawKimi(c, o) {
    begin(c, o);
    const face = { skin: SKIN, eyeL: "#2563eb", eyeR: "#2563eb", lash: "#172554", blush: "rgba(147,197,253,0.5)" };
    const hc = { top: "#172554", mid: "#1e3a5f", tip: "#3b82f6", length: -6, width: 78, style: "long" };
    hairBack(c, hc);
    drawLegs(c, { leg: SKIN, shoe: "#1e3a8a", shoeDark: "#172554", style: "boot" }, -58);
    skirt(c, "#dbeafe", -60, 48);
    frillHem(c, -58, 48, "#eff6ff");
    c.fillStyle = "#1e3a8a";
    for (const side of [-1, 1]) {
      c.beginPath();
      c.moveTo(side * 4, -116);
      c.lineTo(side * 30, -116);
      c.quadraticCurveTo(side * 38, -90, side * 42, -64);
      c.lineTo(side * 16, -64);
      c.quadraticCurveTo(side * 8, -90, side * 4, -116);
      c.closePath();
      c.fill();
    }
    torso(c, "#f8fafc");
    c.fillStyle = "#1e3a8a";
    c.beginPath();
    c.moveTo(-27, -146);
    c.lineTo(27, -146);
    c.lineTo(20, -122);
    c.lineTo(-20, -122);
    c.closePath();
    c.fill();
    c.fillStyle = "#1d4ed8";
    c.fillRect(-20, -118, 40, 7);
    ell(c, 0, -114, 4, 3, "#fbbf24");
    drawArms(c, { sleeve: "#f8fafc", cuff: "#1e3a8a", sleeveStyle: "long", skin: SKIN });
    neck(c);
    drawFace(c, face, o);
    hairFront(c, hc);
    bow(c, -40, -222, 8, 6, "#2563eb", "#1e3a8a");
    crescent(c, -30, -232, 7, "#fbbf24");
    end(c);
  }
  function drawQwen(c, o) {
    begin(c, o);
    const face = { skin: SKIN, eyeL: "#6d7fb8", eyeR: "#6d7fb8", lash: "#3b3a6b", blush: "rgba(196,181,253,0.5)" };
    const hc = { top: "#5b62b8", mid: "#7c83d0", tip: "#a5abe4", length: -16, width: 74, style: "long" };
    c.fillStyle = "#3f3d7a";
    c.beginPath();
    c.arc(0, -216, 62, Math.PI * 0.62, Math.PI * 2.38);
    c.closePath();
    c.fill();
    c.strokeStyle = "#e8e6ff";
    c.lineWidth = 4;
    c.lineCap = "round";
    c.beginPath();
    c.arc(0, -216, 60, Math.PI * 0.66, Math.PI * 2.34);
    c.stroke();
    hairBack(c, hc);
    drawLegs(c, { leg: SKIN, shoe: "#4c4a8a", shoeDark: "#33325f", style: "mary" }, -28);
    skirt(c, "#f8fafc", -28, 54);
    c.fillStyle = "#3f3d7a";
    for (const side of [-1, 1]) {
      c.beginPath();
      c.moveTo(side * 10, -148);
      c.lineTo(side * 40, -146);
      c.quadraticCurveTo(side * 52, -100, side * 50, -40);
      c.lineTo(side * 26, -36);
      c.quadraticCurveTo(side * 28, -96, side * 10, -148);
      c.closePath();
      c.fill();
    }
    c.strokeStyle = "rgba(212,175,55,0.6)";
    c.lineWidth = 2;
    for (const side of [-1, 1]) {
      c.beginPath();
      c.moveTo(side * 14, -142);
      c.quadraticCurveTo(side * 30, -100, side * 30, -44);
      c.stroke();
    }
    torso(c, "#f8fafc");
    c.fillStyle = "rgba(255,255,255,0.75)";
    c.beginPath();
    c.moveTo(-16, -146);
    c.lineTo(16, -146);
    c.lineTo(20, -112);
    c.lineTo(-20, -112);
    c.closePath();
    c.fill();
    bow(c, 0, -146, 6.5, 4.5, "#5b62b8", "#3f3d7a");
    drawArms(c, { sleeve: "#3f3d7a", cuff: "#f8fafc", sleeveStyle: "long", skin: SKIN });
    neck(c);
    drawFace(c, face, o);
    hairFront(c, hc);
    c.save();
    c.translate(-6, -232);
    c.rotate(-0.14);
    c.fillStyle = "#f8fafc";
    c.beginPath();
    c.roundRect?.(-20, -4, 40, 8, 4);
    if (!c.roundRect) c.rect(-20, -4, 40, 8);
    c.fill();
    c.restore();
    end(c);
  }
  function drawFoxTail(c) {
    c.fillStyle = "#1f2937";
    c.beginPath();
    c.moveTo(-14, -80);
    c.bezierCurveTo(-46, -78, -58, -56, -52, -32);
    c.bezierCurveTo(-48, -16, -36, -10, -28, -16);
    c.bezierCurveTo(-36, -26, -38, -42, -32, -56);
    c.bezierCurveTo(-26, -66, -18, -72, -14, -80);
    c.closePath();
    c.fill();
    ell(c, -34, -14, 8, 7, "#f8fafc");
  }
  function drawZai(c, o) {
    begin(c, o);
    const face = { skin: SKIN, eyeL: "#3b82f6", eyeR: "#3b82f6", lash: "#111827", blush: "rgba(148,163,184,0.5)" };
    const hc = { top: "#111827", mid: "#1f2937", tip: "#4b5563", length: -8, width: 84, style: "hime" };
    drawFoxTail(c);
    c.fillStyle = "#0b1220";
    c.beginPath();
    c.arc(0, -212, 60, Math.PI * 0.58, Math.PI * 2.42);
    c.closePath();
    c.fill();
    c.strokeStyle = "#f8fafc";
    c.lineWidth = 7;
    c.lineCap = "round";
    c.beginPath();
    c.arc(0, -212, 63, Math.PI * 0.58, Math.PI * 2.42);
    c.stroke();
    for (let i = 0; i <= 17; i++) {
      const a = Math.PI * (0.58 + i / 17 * 1.84);
      ell(c, Math.cos(a) * 68, -212 + Math.sin(a) * 68, 6, 4.8, "#f8fafc");
    }
    for (const side of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        ell(c, side * (58 - j * 3), -168 + j * 17, 5.2, 6.4, "#f8fafc");
      }
    }
    hairBack(c, hc);
    drawLegs(c, { leg: "#f8fafc", shoe: "#111827", shoeDark: "#030712", style: "mary", sock: "#ffffff" }, -60);
    skirt(c, "#111827", -62, 50);
    frillHem(c, -60, 50, "#f8fafc");
    c.fillStyle = "#f8fafc";
    c.beginPath();
    c.moveTo(-13, -116);
    c.lineTo(13, -116);
    c.lineTo(18, -68);
    c.lineTo(-18, -68);
    c.closePath();
    c.fill();
    torso(c, "#111827");
    c.fillStyle = "#f8fafc";
    c.beginPath();
    c.moveTo(-11, -150);
    c.lineTo(11, -150);
    c.lineTo(8, -137);
    c.lineTo(-8, -137);
    c.closePath();
    c.fill();
    bow(c, 0, -141, 8, 5, "#111827", "#030712");
    drawArms(c, { sleeve: "#111827", cuff: "#f8fafc", sleeveStyle: "long", skin: SKIN });
    neck(c);
    drawFace(c, face, o);
    hairFront(c, hc);
    for (const side of [-1, 1]) {
      c.fillStyle = "#111827";
      c.beginPath();
      c.moveTo(side * 16, -242);
      c.lineTo(side * 34, -256);
      c.lineTo(side * 36, -238);
      c.closePath();
      c.fill();
      c.fillStyle = "#f8fafc";
      c.beginPath();
      c.moveTo(side * 22, -242);
      c.lineTo(side * 32, -250);
      c.lineTo(side * 33, -240);
      c.closePath();
      c.fill();
    }
    end(c);
  }
  function drawDoubao(c, o) {
    begin(c, o);
    const face = { skin: SKIN, eyeL: "#92400e", eyeR: "#92400e", lash: "#451a03", blush: "rgba(251,191,36,0.4)" };
    const hc = { top: "#5b3a1e", mid: "#7c4a2d", tip: "#a16207", length: -140, width: 64, style: "bob" };
    hairBack(c, hc);
    drawLegs(c, { leg: "#111827", shoe: "#f8fafc", shoeDark: "#cbd5e1", style: "sneaker" }, -72);
    torso(c, "#111827");
    c.fillStyle = "#111827";
    c.beginPath();
    c.moveTo(-21, -118);
    c.lineTo(21, -118);
    c.lineTo(24, -70);
    c.lineTo(-24, -70);
    c.closePath();
    c.fill();
    drawArms(c, { sleeve: "#111827", cuff: "#111827", sleeveStyle: "short", skin: SKIN });
    neck(c);
    drawFace(c, face, o);
    hairFront(c, hc);
    end(c);
  }
  function drawGrok(c, o) {
    begin(c, o);
    const face = { skin: SKIN, eyeL: "#2563eb", eyeR: "#2563eb", lash: "#1e3a8a", blush: "rgba(244,114,182,0.45)" };
    const hc = { top: "#c8952b", mid: "#e8c25a", tip: "#f7e4a8", length: -30, width: 72, style: "twin" };
    hairCurls(c, hc, 16);
    hairBack(c, hc);
    twinTails(c, hc);
    drawLegs(c, { leg: "#1f2937", shoe: "#111827", shoeDark: "#030712", style: "mary" }, -58);
    skirt(c, "#111827", -60, 52);
    c.fillStyle = "#7f1d1d";
    c.beginPath();
    c.moveTo(-16, -62);
    c.lineTo(16, -62);
    c.lineTo(24, -76);
    c.lineTo(-24, -76);
    c.closePath();
    c.fill();
    c.strokeStyle = "#d4af37";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-40, -64);
    c.lineTo(40, -64);
    c.stroke();
    torso(c, "#111827");
    c.fillStyle = "#f8fafc";
    c.beginPath();
    c.moveTo(-12, -150);
    c.lineTo(12, -150);
    c.lineTo(9, -138);
    c.lineTo(-9, -138);
    c.closePath();
    c.fill();
    ell(c, 0, -140, 4, 5, "#dc2626");
    for (let i = 0; i < 3; i++) ell(c, 0, -128 + i * 7, 1.8, 1.8, "#d4af37");
    drawArms(c, { sleeve: "#111827", cuff: "#f8fafc", sleeveStyle: "puff", skin: SKIN, glove: "#111827" });
    neck(c);
    for (const side of [-1, 1]) {
      c.fillStyle = SKIN;
      c.beginPath();
      c.moveTo(side * 40, -212);
      c.lineTo(side * 56, -204);
      c.lineTo(side * 40, -196);
      c.closePath();
      c.fill();
    }
    drawFace(c, face, o);
    hairFront(c, hc);
    for (const side of [-1, 1]) {
      const x = side * 32;
      c.fillStyle = "#111827";
      c.beginPath();
      c.moveTo(x, -228);
      c.lineTo(x + side * 34, -246);
      c.lineTo(x + side * 26, -228);
      c.lineTo(x + side * 36, -216);
      c.lineTo(x + side * 22, -216);
      c.lineTo(x + side * 30, -202);
      c.lineTo(x + side * 6, -216);
      c.closePath();
      c.fill();
      ell(c, x + side * 8, -220, 8, 7, "#111827");
      ell(c, x + side * 8, -220, 4.5, 4, "#dc2626");
    }
    crescent(c, 0, -256, 12, "#d4af37");
    for (const dx of [-14, -7, 7, 14]) {
      c.fillStyle = "#d4af37";
      c.beginPath();
      c.moveTo(dx - 3, -250);
      c.lineTo(dx, -262);
      c.lineTo(dx + 3, -250);
      c.closePath();
      c.fill();
    }
    end(c);
  }
  function drawBenyu(c, o) {
    const s = o.s ?? 1;
    const k = s * 0.7;
    whale(c, {
      x: o.x,
      y: o.y - 80 * s,
      s: k,
      flip: o.flip ?? 1,
      mood: "neutral",
      bowl: 1,
      blink: o.blink ?? 0,
      alpha: o.alpha ?? 1
    });
  }
  var CAST = [
    { id: "whale", name: "\u672C\u9CB8", alias: "\u9CB8\u9C7C\u5A18 \xB7 DeepSeek", refKind: "sheet", sheet: "\u4EBA\u7269/q\u7248/whale.png", frame: [10, 358, 84, 90], mouth: "smile", draw: drawWhale },
    { id: "claude", name: "\u5C0F\u514B", alias: "Claude", refKind: "sheet", sheet: "\u4EBA\u7269/q\u7248/claude.png", frame: [10, 250, 92, 92], mouth: "open", draw: drawClaude },
    { id: "gpt", name: "\u9F99\u5A18", alias: "GPT", refKind: "sheet", sheet: "\u4EBA\u7269/q\u7248/gpt.png", frame: [10, 16, 138, 178], mouth: "smile", draw: drawGpt },
    { id: "gemini", name: "\u54C8\u5409\u7C73", alias: "Gemini", refKind: "sheet", sheet: "\u4EBA\u7269/q\u7248/gemini.png", frame: [906, 130, 94, 86], mouth: "smile", draw: drawGemini },
    { id: "kimi", name: "Kimi", alias: "\u6708\u4E4B\u6697\u9762", refKind: "sheet", sheet: "\u4EBA\u7269/q\u7248/kimi.png", frame: [10, 238, 57, 86], mouth: "smile", draw: drawKimi },
    { id: "qwen", name: "\u5343\u95EE", alias: "Qwen", refKind: "sheet", sheet: "\u4EBA\u7269/q\u7248/qwen.png", frame: [10, 238, 51, 86], mouth: "smile", draw: drawQwen },
    { id: "zai", name: "\u72D0\u72F8", alias: "\u667A\u8C31 GLM", refKind: "sheet", sheet: "\u4EBA\u7269/q\u7248/zai.png", frame: [682, 238, 94, 86], mouth: "smile", draw: drawZai },
    { id: "doubao", name: "\u8C46\u5305", alias: "Seed", refKind: "sheet", sheet: "\u4EBA\u7269/q\u7248/doubao.png", frame: [10, 238, 41, 86], mouth: "smile", draw: drawDoubao },
    { id: "grok", name: "Grok", alias: "\u54E5\u7279\u5C11\u5973", refKind: "image", image: "\u4EBA\u7269/q\u7248/grok.png", mouth: "smile", draw: drawGrok },
    { id: "benyu", name: "\u7B28\u9C7C", alias: "\u539F\u521B\u9CB8\u9C7C", refKind: "image", image: "\u4EBA\u7269/q\u7248/\u7B28\u9C7C.png", mouth: "smile", draw: drawBenyu }
  ];
  function drawCharacter(id, c, o) {
    const e = CAST.find((x) => x.id === id);
    if (!e) throw new Error(`unknown character: ${id}`);
    e.draw(c, { mouth: e.mouth, ...o });
  }

  // preview.ts
  var W = 440;
  var H = 520;
  function previewRel(repoPath) {
    return "../../" + repoPath.replace(/^人物\//, "");
  }
  function fitBox(iw, ih, bw, bh) {
    const k = Math.min(bw / iw, bh / ih);
    const w = iw * k;
    const h = ih * k;
    return [(bw - w) / 2, (bh - h) / 2, w, h];
  }
  function drawRef(cv, entry) {
    const ctx = cv.getContext("2d");
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, W, H);
      if (entry.refKind === "sheet" && entry.frame) {
        const [fx, fy, fw, fh] = entry.frame;
        const [dx, dy, dw, dh] = fitBox(fw, fh, W - 24, H - 24);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, fx, fy, fw, fh, dx + 12, dy + 12, dw, dh);
      } else if (entry.image) {
        const [dx, dy, dw, dh] = fitBox(img.naturalWidth, img.naturalHeight, W - 24, H - 24);
        ctx.drawImage(img, dx + 12, dy + 12, dw, dh);
      }
    };
    img.onerror = () => {
      ctx.fillStyle = "#f87171";
      ctx.font = "14px sans-serif";
      ctx.fillText("\u53C2\u7167\u56FE\u52A0\u8F7D\u5931\u8D25\uFF08\u8BF7\u4ECE\u4ED3\u5E93\u6839\u8D77\u670D\u52A1\uFF09", 20, 40);
    };
    img.src = previewRel(entry.sheet ?? entry.image ?? "");
  }
  function drawChar(cv, id, scale, flip) {
    const ctx = cv.getContext("2d");
    ctx.clearRect(0, 0, W, H);
    const s = 1.75 * scale;
    drawCharacter(id, ctx, { x: W / 2, y: H - 26, s, flip: flip ? -1 : 1 });
  }
  function download(cv, name) {
    const a = document.createElement("a");
    a.download = `${name}.png`;
    a.href = cv.toDataURL("image/png");
    a.click();
  }
  function mount() {
    const root = document.getElementById("app");
    const scaleInput = document.getElementById("scale");
    const bgInput = document.getElementById("bg");
    const flipInput = document.getElementById("flip");
    const cards = [];
    for (const e of CAST) {
      const card = document.createElement("section");
      card.className = "card";
      card.innerHTML = `
      <header><strong>${e.name}</strong><span>${e.alias}</span><span class="id">${e.id}</span></header>
      <div class="pair">
        <figure><canvas width="${W}" height="${H}"></canvas><figcaption>Canvas \u91CD\u6784</figcaption></figure>
        <figure><canvas width="${W}" height="${H}"></canvas><figcaption>Q \u7248\u53C2\u7167</figcaption></figure>
      </div>
      <footer><button type="button">\u5BFC\u51FA PNG</button></footer>`;
      const [charCv, refCv] = Array.from(card.querySelectorAll("canvas"));
      const btn = card.querySelector("button");
      btn.onclick = () => download(charCv, `${e.id}-canvas`);
      drawRef(refCv, e);
      cards.push({ id: e.id, cv: charCv });
      root.appendChild(card);
    }
    const redraw = () => {
      const scale = parseFloat(scaleInput.value);
      const flip = flipInput.checked;
      document.body.dataset.bg = bgInput.value;
      for (const { id, cv } of cards) drawChar(cv, id, scale, flip);
    };
    scaleInput.oninput = redraw;
    bgInput.onchange = redraw;
    flipInput.onchange = redraw;
    redraw();
  }
  mount();
})();
