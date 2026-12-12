import { abs, canvas, clamp, cos, PI, sin, smooth, TAU } from './clay';

export type Ctx = CanvasRenderingContext2D;
export const navy = '#192b56',
  paper = '#fffdf6';
export const zh = '"Neko Han", "PingFang SC", "Microsoft YaHei", sans-serif';
export const latin = '"Nunito", sans-serif';
export const themes = {
  orange: ['#ffce48', '#ffad20', '#ff8d17'],
  grape: ['#a787dc', '#8461c3', '#5941a1'],
  teal: ['#8bdfd6', '#5fc5bf', '#299baf'],
  cyan: ['#87e5f6', '#52caec', '#38a5de'],
  sky: ['#faf9e2', '#9cdcff', '#529bee'],
  pink: ['#ffdfc2', '#ffb5af', '#f0768b'],
  night: ['#4652ac', '#262e72', '#101334'],
  deep: ['#27669e', '#1a365d', '#122342'],
  dawn: ['#ffdc8e', '#ffa1a5', '#886fb8'],
};
export type Theme = keyof typeof themes;

export function dot(c: Ctx, x: number, y: number, r: number, color: string) {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fillStyle = color;
  c.fill();
}

export function strokes(c: Ctx, color: string, width: number, ...lines: [number, number, number, number][]) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.beginPath();
  for (const [x, y, endX, endY] of lines) {
    c.moveTo(x, y);
    c.lineTo(endX, endY);
  }
  c.stroke();
}

export function shine(c: Ctx, x: number, y: number, r: number, color = paper, a = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(r, r * 1.18);
  c.fillStyle = color;
  c.fill(
    new Path2D(
      'M -.09 -1 Q 0 -1.2 .09 -1 Q .23 -.24 .9 -.1 Q 1.12 0 .9 .1 Q .23 .25 .09 1 Q 0 1.2 -.09 1 Q -.23 .25 -.9 .1 Q -1.12 0 -.9 -.1 Q -.23 -.24 -.09 -1',
    ),
  );
  c.restore();
}

export function paw(c: Ctx, x: number, y: number, size: number, angle: number, color: string) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(size / 100, size / 100);
  c.fillStyle = color;
  c.fill(new Path2D('M0 -5 C19 -5 38 22 35 35 C31 53 11 42 0 42 C-11 42 -31 53 -35 35 C-38 22 -19 -5 0 -5Z'));
  for (const s of [-1, 1]) {
    c.beginPath();
    c.ellipse(s * 40, -5, 11, 15, s * 0.44, 0, TAU);
    c.fill();
    c.beginPath();
    c.ellipse(s * 15, -27, 12, 17, s * 0.2, 0, TAU);
    c.fill();
  }
  c.restore();
}

export function note(c: Ctx, x: number, y: number, size: number, angle: number, color: string) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(size / 100, size / 100);
  c.fillStyle = color;
  c.fill(
    new Path2D(
      'M -6 -46 Q2 -50 8 -45 C10 -21 49 -25 34 11 C30 -9 23 -2 7 -13 L 7 28 C 5 47 -31 55 -39 37 C -46 22 -23 8 -6 15 Z',
    ),
  );
  c.restore();
}

export function accent(c: Ctx, x: number, y: number, r: number, angle: number, color = paper) {
  c.save();
  c.translate(x, y);
  c.scale(r, r);
  c.rotate(angle);
  strokes(c, color, 9, [0, -11, 13, -34], [17, 1, 47, -12], [22, 20, 42, 25]);
  c.restore();
}

export function field(c: Ctx, w: number, h: number, theme: Theme, x = 0, y = 0) {
  const colors = themes[theme];
  const gradient = c.createRadialGradient(
    x + w * 0.48,
    y + h * 0.45,
    0,
    x + w * 0.48,
    y + h * 0.45,
    Math.max(w, h) * 0.73,
  );
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(0.58, colors[1]);
  gradient.addColorStop(1, colors[2]);
  c.fillStyle = gradient;
  c.fillRect(x, y, w, h);
}

export function halftone(c: Ctx, x: number, y: number, side: number, flip: number, color = '#fff5c259') {
  c.save();
  c.translate(x, y);
  c.scale(side, flip);
  c.beginPath();
  for (let i = 0; i < 23; i++)
    for (let j = 0; j < 16; j++) {
      const r = 6.8 * Math.max(1 - i / 22 - j / 16, 0);
      if (r < 0.7) continue;
      const xx = 25 * i + (j % 2) * 12.5,
        yy = j * 22;
      c.moveTo(xx + r, yy);
      c.arc(xx, yy, r, 0, TAU);
    }
  c.fillStyle = color;
  c.fill();
  c.restore();
}

export function confetti(c: Ctx, t: number, w = 1600, h = 900, amount = 26) {
  for (let n = 0; n < amount; n++) {
    const x = ((n * 221.57) % w) + 13 * sin(t + n),
      y = ((n * 429.15 + 33) % h) + 12 * sin(t * 0.8 + n * 3);
    if (n % 4 === 0) shine(c, x, y, 10 + 5 * sin(t * 3 + n), paper, 0.15 * sin(t * 2 + n));
    else if (n % 5 === 0) paw(c, x, y, 38 + n * 1.5, n * 0.8 + 0.1 * cos(t), '#fffcdd47');
    else dot(c, x, y, 2 + 2 * (n % 3), '#fffffb99');
  }
}

export function bounce(t: number, length = 0.42) {
  const dt = clamp(t / length);
  return 1 - Math.pow(1 - dt, 3) * cos(dt * PI * 2.5);
}

type PaintText = {
  color?: string;
  rotation?: number;
  outline?: number;
  stroke?: string;
  ink?: string;
  depth?: number;
  weight?: number;
  spacing?: number;
  western?: boolean;
  max?: number;
  scaleY?: number;
};

export function word(c: Ctx, value: string, x: number, y: number, size: number, opts: PaintText = {}) {
  if (!value || size < 1) return;
  const {
    color = paper,
    outline = 0,
    stroke = color,
    ink = navy,
    depth = 0,
    weight = 900,
    spacing = 0,
    rotation = 0,
    max = 0,
    scaleY = 1,
  } = opts;
  const roman = opts.western ?? /^[\x20-\x7E]+$/.test(value);
  c.save();
  c.translate(x, y);
  c.rotate(rotation);
  c.font = `${weight} ${size}px ${roman ? latin : zh}`;
  c.textAlign = 'center';
  c.textBaseline = 'alphabetic';
  c.lineJoin = 'round';
  c.lineCap = 'round';
  c.letterSpacing = spacing + 'px';
  const metrics = c.measureText(value);
  const offset = (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) * 0.5;
  c.scale(max ? Math.min(1, max / metrics.width) : 1, scaleY);
  if (depth) {
    c.strokeStyle = ink;
    c.fillStyle = ink;
    c.lineWidth = outline + 1;
    for (let i = depth; i > 0; i -= 2) {
      c.strokeText(value, 0.25 * i, offset + i);
      c.fillText(value, 0.25 * i, offset + i);
    }
  }
  if (outline > 0) {
    c.lineWidth = outline;
    c.strokeStyle = stroke;
    c.strokeText(value, 0, offset);
  }
  c.fillStyle = color;
  c.fillText(value, 0, offset);
  c.restore();
}

export function tape(
  c: Ctx,
  text: string,
  x: number,
  y: number,
  width: number,
  height: number,
  tilt = 0,
  color = navy,
  letters = paper,
) {
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.save();
  c.transform(1, 0, -0.145, 1, 0, 0);
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(-width / 2, -height / 2, width, height, 4);
  c.fill();
  c.restore();
  word(c, text, 0, -1, height * 0.55, { color: letters, spacing: height * 0.075, max: width * 0.88 });
  c.restore();
}

let logo: HTMLCanvasElement | undefined;

// The three staggered faces share an extrusion so this reads as one logotype.
function lettering() {
  if (logo) return logo;
  const c = canvas(1570, 730);
  c.scale(2, 2);
  c.translate(390, 341 / 2);
  const chars: [Path2D, number, number, number][] = [
    [
      new Path2D(
        'M-22 -98 L23 -98 Q28 -98 28 -91 C27 -22 44 28 103 59 Q108 62 104 67 L80 102 Q78 106 72 103 Q23 76 3 27 Q-22 78 -78 104 Q-83 106 -86 101 L-108 66 Q-110 62 -106 60 C-34 26 -27 -23 -27 -92 Q-27 -98 -22 -98Z',
      ),
      -229,
      -3,
      -0.098,
    ],
    [
      new Path2D(`M-77 -106 H77 Q83 -106 83 -100 V-19 Q83 -13 77 -13 H-77 Q-83 -13 -83 -19 V-100 Q-83 -106 -77 -106 Z
      M-44 -86 H44 V-70 H-44 Z M-44 -53 H44 V-36 H-44 Z
      M-102 -3 H101 V24 H24 V37 H88 V62 H24 V75 Q51 77 107 72 L98 104 Q-19 111 -47 79 Q-58 98 -79 110 L-104 85 Q-72 63 -67 29 L-32 35 L-34 48 Q-25 60 -14 63 V24 H-102 Z`),
      -4,
      2,
      0.062,
    ],
    [
      new Path2D(`M-111 -75 L-86 -100 Q-76 -91 -68 -81 L-50 -104 L-30 -79 L-30 -84 H-10 V-107 H23 V-84 H52 V-107 H85 V-84 H110 V-51 H85 V-32 H52 V-51 H23 V-32 H-10 V-51 H-29 V-74 L-49 -51 Q-31 -18 -34 56 Q-35 105 -71 106 H-94 L-106 72 Q-67 79 -69 61 V36 Q-80 52 -99 62 L-114 26 Q-84 9 -74 -14 L-79 -24 L-99 -7 L-115 -41 L-94 -55 Z
      M-24 -22 H105 V104 H-24 Z M7 7 H27 V30 H7 Z M56 7 H76 V30 H56 Z M7 54 H27 V77 H7 Z M56 54 H76 V77 H56 Z`),
      231,
      -3,
      -0.036,
    ],
  ];
  c.lineJoin = 'round';
  const draw = (color: string, y: number, outline: number, x = 0) => {
    c.fillStyle = color;
    c.strokeStyle = color;
    c.lineWidth = outline;
    for (const [glyph, left, top, rotation] of chars) {
      c.save();
      c.translate(left + x, top + y);
      c.rotate(rotation);
      c.fill(glyph, 'evenodd');
      c.stroke(glyph);
      c.restore();
    }
  };
  c.shadowBlur = 23;
  c.shadowOffsetY = 23;
  c.shadowColor = '#96401466';
  draw('#362d51', 18, 12, 2);
  c.shadowColor = 'transparent';
  for (let i = 21; i >= 0; i -= 2) draw('#192746', i, 14, i * 0.19);
  for (let i = 16; i >= 0; i -= 2) draw('#384978', i, 6, i * 0.2);
  draw('#cbd6ef', 4, 4);
  draw('#fff9ed', 1, 4);
  draw('#fffefa', -1, 4);
  logo = c.canvas;
  return logo;
}

export function titleArt(c: Ctx, x: number, y: number, scale: number, t: number, names = true) {
  c.save();
  c.translate(x, y);
  c.rotate(-0.078);
  c.scale(scale, scale);
  c.drawImage(lettering(), -392.5, -170.5, 785, 365);
  accent(c, -313, -61, 1.12, -1.93);
  c.save();
  c.translate(0, 195);
  c.rotate(0.023);
  c.save();
  c.transform(1, 0, -0.18, 1, 0, 0);
  c.fillStyle = navy;
  c.beginPath();
  c.roundRect(-239, -35, 478, 70, 5);
  c.fill();
  c.restore();
  word(c, 'HITO WA NEKO', 2, 0, 38, { spacing: 5.1 });
  for (const s of [-1, 1]) {
    shine(c, s * 203, 0, 10, '#ffce43');
    strokes(c, paper, 6, [s * 259, -8, s * 284, -13], [s * 259, 8, s * 278, 14]);
  }
  c.restore();
  if (names) {
    c.save();
    c.translate(-3, 284);
    c.rotate(0.033);
    word(c, '本鲸', -72, 0, 31, { color: navy, spacing: 4 });
    word(c, '笨鱼', 76, 0, 31, { color: navy, spacing: 4 });
    strokes(c, navy, 4.1, [-7, -7, 7, 7], [-7, 7, 7, -7]);
    c.restore();
  }
  shine(c, 344, -132, 20 + sin(t * 2) * 3, paper, 0.06);
  shine(c, 378, -100, 10 + sin(t * 2 + 0.3) * 2, paper, 0.06);
  c.restore();
}

export function coverInk(
  c: Ctx,
  w: number,
  h: number,
  t: number,
  titleX: number,
  titleY: number,
  s: number,
  portrait: boolean,
) {
  field(c, w, h, 'orange');
  halftone(c, 0, 0, 1, 1);
  halftone(c, w, 0, -1, 1);
  halftone(c, w, h, -1, -1);
  halftone(c, 0, h, 1, -1);
  const pawColor = '#f075135e';
  for (const [x, y, sz, a] of [
    [0.076, 0.205, 89, -0.54],
    [0.47, 0.093, 61, 0.35],
    [0.942, 0.283, 95, 0.45],
    [0.092, 0.797, 92, -0.45],
    [0.42, 0.77, 76, 0.46],
  ]) {
    paw(c, w * x, h * y, sz, a + sin(t * 0.88 + x) * 0.043, pawColor);
  }
  const list = [
    [0.036, 0.652, 16],
    [0.171, 0.09, 12],
    [0.37, 0.122, 9],
    [0.516, 0.217, 18],
    [0.97, 0.43, 12],
    [0.394, 0.862, 10],
    [0.255, 0.888, 7],
    [0.93, 0.08, 18],
  ];
  list.forEach(([x, y, r], i) => {
    shine(c, w * x, h * y, r * (1 + 0.2 * sin(t * 2.2 + i)), paper, 0.12 * cos(i + t));
    dot(c, w * x - 18, h * y + 23, 3.5, '#fff0b8');
  });
  if (portrait) paw(c, w * 0.85, h * 0.55, 87, 0.6, pawColor);
  c.save();
  c.translate(titleX, titleY);
  c.scale(s, s);
  note(c, -210, -196 + 6 * sin(t * 2), 48, -0.16, navy);
  note(c, 100, -226 + 6 * sin(t * 2 + 0.3), 40, 0.34, navy);
  c.restore();
  titleArt(c, titleX, titleY, s, t);
}

export function fade(c: Ctx, t: number, x: number, y: number, w: number, h: number, color: string) {
  c.save();
  c.globalAlpha = clamp(t);
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
  c.restore();
}

export function iris(c: Ctx, t: number, x: number, y: number, color: string) {
  const r = 2000 * smooth(0, 1, abs(t));
  c.beginPath();
  c.rect(-1800, -1600, 5200, 4100);
  c.moveTo(x + r, y);
  c.arc(x, y, r, 0, TAU);
  c.fillStyle = color;
  c.fill('evenodd');
}
