import { clamp, cos, PI, sin, TAU, type Point } from './clay';
import { dot, field, navy, paper, paw, shine, strokes, word, type Ctx } from './graphics';

export function cloud(c: Ctx, x: number, y: number, s: number, col = paper) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.fillStyle = col;
  c.beginPath();
  c.roundRect(-103, -43, 205, 52, 26);
  c.fill();
  for (const [dx, dy, r] of [
    [-48, -39, 34],
    [-5, -50, 56],
    [46, -32, 36],
  ])
    dot(c, dx, dy, r, col);
  c.restore();
}

export function scenery(c: Ctx, t: number, motion = 0, dusk = false) {
  const gradient = c.createLinearGradient(0, 50, 0, 635);
  gradient.addColorStop(0, dusk ? '#fc8fa5' : '#61c5fc');
  gradient.addColorStop(0.79, dusk ? '#ffd68e' : '#aff0ff');
  gradient.addColorStop(1, '#f9fff6');
  c.fillStyle = gradient;
  c.fillRect(-250, -90, 2100, 960);
  dot(c, 1280, 240, 136, dusk ? '#ffefae' : '#ffffb7');
  for (let i = -1; i < 7; i++)
    cloud(
      c,
      ((i * 410 - t * 13 - motion * 20 + 4200) % 2100) - 250,
      240 + 80 * sin(i * 3.5),
      0.73 + (i % 3) * 0.29,
      dusk ? '#ffe7c8' : '#fcffffe3',
    );
  for (let j = 0; j < 2; j++) {
    c.fillStyle = j === 0 ? '#86ceb6' : '#41bc93';
    c.beginPath();
    c.moveTo(-300, 730);
    for (let x = -300; x <= 1900; x += 20) {
      const p = x + t * 9 + motion * (90 + j * 160);
      c.lineTo(x, 500 + 85 * j - 90 * sin(p * 0.004 + j * 7) - 46 * cos(p * 0.011 + j * 9));
    }
    c.lineTo(1900, 896);
    c.lineTo(-300, 896);
    c.fill();
  }
  const ground = c.createLinearGradient(0, 622, 0, 900);
  ground.addColorStop(0, '#b9e376');
  ground.addColorStop(1, '#73d884');
  c.fillStyle = ground;
  c.fillRect(-200, 622, 2000, 410);
  for (let i = 0; i < 88; i++) {
    const x = ((i * 731 - motion * 500 + 21000) % 2100) - 250,
      y = 652 + ((i * 117.64) % 235);
    strokes(c, '#429e726e', 6, [x, y, x - 5, y - 7], [x, y, x + 7, y - 6]);
    if (i % 4 === 0) {
      for (let k = 0; k < 5; k++) dot(c, x + 7 * cos((k * TAU) / 5), y - 12 + 7 * sin((k * TAU) / 5), 5, paper);
      dot(c, x, y - 12, 4, '#ffaf33');
    }
  }
}

export function stars(c: Ctx, t: number, drift = 0) {
  for (let i = 1; i <= 122; i++) {
    const x = ((i * 37.32 * i + 4100 - drift * ((i % 4) + 1)) % 1920) - 160,
      y = ((i * 143.89) % 1040) - 70;
    const a = 0.56 + sin(i * 38 + t * 2) * 0.36;
    if (i % 8 === 0) shine(c, x, y, a * 15, i % 3 ? '#ffe6ad' : '#d9f6ff', sin(t) * 0.14);
    else dot(c, x, y, 1 + a * 2.5, '#fffefdbf');
  }
}

export function shadow(c: Ctx, x: number, y: number, w: number, h: number) {
  c.save();
  c.translate(x, y);
  c.scale(w, h);
  const gr = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  gr.addColorStop(0, '#2e244d51');
  gr.addColorStop(0.55, '#21245330');
  gr.addColorStop(1, '#21245300');
  c.fillStyle = gr;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}

export function rug(c: Ctx, t: number, warm = false) {
  c.save();
  c.translate(800, 675);
  c.scale(1, 0.21);
  dot(c, 0, 46, 569, warm ? '#eb6658' : '#6378dd');
  dot(c, 0, 0, 569, warm ? '#fff2c4' : '#c1ecfb');
  c.strokeStyle = warm ? '#ffbe44' : '#ffffff';
  c.lineWidth = 8;
  c.setLineDash([38, 34]);
  c.lineDashOffset = t * 23;
  c.beginPath();
  c.arc(0, 0, 508, 0, TAU);
  c.stroke();
  c.restore();
}

export function desk(c: Ctx, y: number, w = 1680) {
  c.fillStyle = '#bd6855';
  c.beginPath();
  c.roundRect(800 - w / 2, y, w, 79, 28);
  c.fill();
  c.fillStyle = '#ffd48a';
  c.beginPath();
  c.roundRect(800 - w / 2, y - 20, w, 61, 26);
  c.fill();
  c.fillStyle = '#ffe5aa';
  c.beginPath();
  c.roundRect(800 - w / 2, y - 20, w, 33, 16);
  c.fill();
}

export function balloon(c: Ctx, x: number, y: number, s: number, text: string, tail = -1) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.fillStyle = paper;
  c.beginPath();
  c.ellipse(0, 0, 136, 97, -0.08, 0, TAU);
  c.fill();
  c.beginPath();
  c.moveTo(48 * tail, 70);
  c.lineTo(95 * tail, 60);
  c.lineTo(115 * tail, 119);
  c.closePath();
  c.fill();
  if (text === 'paw') paw(c, 0, -1, 109, 0.13, '#ff8694');
  else word(c, text, 0, -6, 89, { color: navy, max: 206 });
  c.restore();
}

export function streaks(c: Ctx, t: number, x = 800, y = 450, col = '#fffdeaab') {
  c.save();
  c.translate(x, y);
  for (let i = 0; i < 39; i++) {
    const a = (i / 39) * TAU,
      r = 350 + ((((i * 81 - t * 319) % 220) + 220) % 220);
    c.save();
    c.rotate(a);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(r, 0);
    c.lineTo(1350, 18 + 6 * sin(i));
    c.lineTo(1350, -20);
    c.closePath();
    c.fill();
    c.restore();
  }
  c.restore();
}

export function focus(c: Ctx, cx: number, cy: number, w: number, h: number, t: number) {
  const x = cx - w / 2,
    y = cy - h / 2;
  for (const side of [0, 1])
    for (const dir of [0, 1]) {
      const a = x + w * side,
        b = y + h * dir;
      strokes(c, paper, 6, [a, b, a + (1 - side * 2) * 60, b], [a, b, a, b + (1 - dir * 2) * 55]);
    }
  dot(c, x + 43, y + 43, 11 + 3 * sin(8 * t), '#ff4d61');
  word(c, 'REC', x + 100, y + 43, 27, { spacing: 2 });
}

export function houseSky(c: Ctx, t: number, offset: number) {
  field(c, 1600, 900, 'sky');
  scenery(c, t, offset);
  c.fillStyle = '#fff6d9';
  c.fillRect(0, 630, 1600, 260);
  c.fillStyle = '#f7c57a';
  c.fillRect(0, 784, 1600, 145);
  for (let i = 0; i < 14; i++) {
    const x = ((i * 166 - offset * 445 + 16600) % 2000) - 280;
    c.fillStyle = '#ffe499';
    c.beginPath();
    c.roundRect(x, 788, 150, 24, 8);
    c.fill();
    paw(c, x, 753, 32, i % 2 ? 0.26 : -0.34, '#af686e52');
  }
}

export function trail(c: Ctx, t: number, path: Point[], color: string) {
  c.save();
  c.strokeStyle = color;
  c.lineCap = 'round';
  c.setLineDash([17, 19]);
  c.lineDashOffset = -t * 58;
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(path[0][0], path[0][1]);
  for (let i = 1; i < path.length; i++) {
    const [x, y, k] = path[i];
    c.quadraticCurveTo((x + path[i - 1][0]) / 2, (y + path[i - 1][1]) / 2 - k, x, y);
  }
  c.stroke();
  c.restore();
}

export function stripe(c: Ctx, p: number, color: string) {
  c.save();
  c.transform(1, 0, -0.34, 1, 0, 0);
  c.fillStyle = color;
  const x = -2410 + clamp(p) * 4820;
  c.fillRect(x, -190, 2290, 1260);
  c.restore();
}

export function nightWindow(c: Ctx, t: number) {
  c.save();
  c.fillStyle = '#5a479b';
  c.beginPath();
  c.roundRect(1010, 117, 437, 410, 50);
  c.fill();
  c.beginPath();
  c.roundRect(1028, 135, 401, 374, 31);
  c.clip();
  c.fillStyle = '#28296a';
  c.fillRect(1000, 100, 500, 500);
  stars(c, t);
  dot(c, 1236, 256, 72, '#ffe59e');
  dot(c, 1272, 232, 64, '#28296a');
  cloud(c, 1220 + 50 * sin(0.53 * t), 485, 1.6, '#7771b7');
  c.restore();
}

export function beams(c: Ctx, x: number, y: number, r: number, t: number) {
  c.save();
  c.translate(x, y);
  c.rotate(t * 0.15);
  for (let i = 0; i < 18; i++) {
    c.rotate(TAU / 18);
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, r, 0, PI / 18);
    c.closePath();
    c.fillStyle = '#fff8ca38';
    c.fill();
  }
  c.restore();
}
