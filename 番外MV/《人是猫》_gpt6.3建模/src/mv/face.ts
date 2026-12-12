import * as T from 'three';
import { canvas, clamp, cos, decal, piece, PI, sin, TAU } from './clay';

export type Mood =
  'sing' | 'smile' | 'wink' | 'laugh' | 'sleep' | 'yawn' | 'proud' | 'shock' | 'stare' | 'star' | 'oops' | 'love';
type C = CanvasRenderingContext2D;
const navy = '#172351';

function ellipse(c: C, color: string | CanvasGradient, x: number, y: number, rx: number, ry: number, rotation = 0) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rotation, 0, TAU);
  c.fill();
}
function shape(c: C, color: string | CanvasGradient, path: string, line = 0) {
  if (line) {
    c.lineWidth = line;
    c.strokeStyle = color;
    c.stroke(new Path2D(path));
  } else {
    c.fillStyle = color;
    c.fill(new Path2D(path));
  }
}

function gleam(c: C, x: number, y: number, w: number, h: number, col = 'white') {
  c.beginPath();
  c.moveTo(x, y - h);
  for (let i = 0; i < 4; i++) {
    const a = (PI * i) / 2;
    c.quadraticCurveTo(
      x + (sin(a) + cos(a)) * w * 0.09,
      y + (sin(a) - cos(a)) * h * 0.09,
      x + cos(a) * w,
      y + sin(a) * h,
    );
  }
  c.fillStyle = col;
  c.fill();
}

function eye(c: C, side: number, mood: Mood, blink: boolean, look: number) {
  c.save();
  c.translate(side * 36, 16);
  c.scale(side, 1);
  const closed = blink || mood === 'sleep' || mood === 'yawn' || mood === 'laugh' || (mood === 'wink' && side > 0);
  // The brows are separate from the upper lash so they still act on a blink.
  c.save();
  c.translate(0, mood === 'shock' ? -6 : mood === 'proud' ? 3 : 0);
  c.rotate(mood === 'proud' ? -0.35 : mood === 'oops' ? 0.34 : -0.03);
  shape(c, '#68485a', 'M -14 -30 Q -4 -38 10 -34 Q 14 -31 9 -31 Q -3 -33 -14 -30');
  c.restore();
  if (mood === 'stare') {
    ellipse(c, navy, 0, 3, 4, 8);
    ellipse(c, '#fafcff', -1, 0, 1.4, 2.3);
  } else if (closed) {
    if (mood === 'wink' && side > 0) {
      shape(
        c,
        navy,
        'M -17 4 Q -6 -6 17 -13 Q 24 -14 19 -9 Q 2 0 -6 3 Q 13 1 23 9 Q 26 14 20 13 Q 1 7 -15 9 Q -21 9 -17 4',
      );
      shape(c, navy, 'M 7 6 Q 19 5 25 0 Q 23 8 15 9 Z');
    } else if (mood === 'laugh') {
      shape(c, navy, 'M -19 6 Q 1 -23 23 6 Q 25 12 19 9 Q 2 -6 -15 9 Q -20 12 -19 6');
      shape(c, navy, 'M 12 3 Q 19 4 24 -2 Q 24 6 19 7');
    } else {
      shape(c, navy, 'M -19 2 Q -5 13 22 2 Q 23 7 15 10 Q -6 19 -19 2');
      shape(c, navy, 'M 9 7 Q 18 6 24 -2 Q 24 6 17 8 M 11 9 Q 19 9 24 6 Q 23 12 12 12');
    }
  } else if (mood === 'love') {
    shape(c, '#f35279', 'M0 19 C-36 -6 -12 -23 0 -12 C12 -23 36 -6 0 19');
    ellipse(c, '#fff6ef', -9, -9, 4, 3, -0.5);
  } else {
    const proud = mood === 'proud';
    if (mood === 'shock') c.scale(1.09, 1.08);
    c.save();
    const sclera = c.createLinearGradient(0, -21, 0, 8);
    sclera.addColorStop(0, '#a3a8d9');
    sclera.addColorStop(0.5, '#f3f5ff');
    sclera.addColorStop(1, '#fff');
    ellipse(c, sclera, 0, 1, 21.8, 21.7);
    c.clip();
    c.translate(-1.85 + side * look, -0.5);
    if (mood === 'shock') c.scale(0.72, 0.77);
    const iris = c.createLinearGradient(0, -20, 0, 23);
    iris.addColorStop(0, '#101643');
    iris.addColorStop(0.3, '#1a206a');
    iris.addColorStop(0.62, '#2455da');
    iris.addColorStop(0.85, '#1ebaff');
    iris.addColorStop(1, '#acfff9');
    ellipse(c, navy, 0, -0.6, 17.8, 23.2);
    ellipse(c, iris, 0, -0.8, 16.45, 22.15);
    shape(c, '#68ddff', 'M-14 8 Q-11 21 0 20 Q12 21 14 7 Q5 14 -14 8');
    shape(c, '#2e75ff', 'M-13 5 Q-8 11 0 10 Q9 11 13 6 Q8 16 0 16 Q-9 14 -13 5');
    for (let i = 0; i < 12; i++) {
      const a = i * 0.227 + 0.29;
      ellipse(c, '#cdf8ffb3', 14 * cos(a), 17.7 * sin(a), 0.48, 1.35, a - PI / 2);
    }
    ellipse(c, '#507efe', 0, 1, 10, 14);
    const pupil = c.createLinearGradient(0, -10, 0, 14);
    pupil.addColorStop(0, '#0e1240');
    pupil.addColorStop(0.7, '#15226b');
    pupil.addColorStop(1, '#2840a6');
    ellipse(c, pupil, 0, -2.3, 10.8, 15.1);
    ellipse(c, '#15239e', 6, 13, 1.7, 1.3);
    c.scale(side, 1);
    ellipse(c, '#6969e5', 7, -10, 6, 2.3, 0.37);
    ellipse(c, '#ffffff', -8, -10, 5.9, 6.7, 0.43);
    ellipse(c, '#fff', -13, -3, 1.7, 1.6);
    ellipse(c, '#d7faff', 8, 11, 3.3, 2.3, -0.48);
    gleam(c, 8, -3, 3.3, 4.4);
    gleam(c, -6, 9, 2.4, 2.8, '#bafaff');
    if (mood === 'star') gleam(c, 0, 0, 15, 19, '#fff789');
    c.restore();
    if (proud) {
      shape(c, '#ffebd1', 'M-25 -26 H26 V-9 L-25 0 Z');
      shape(c, navy, 'M -21 -1 Q -6 -1 23 -9 M16 -7 L26 -14', 4);
    } else {
      shape(c, navy, 'M -20 -4 C-18 -29 16 -35 23 -9 Q26 -1 20 7 C22 -21 -6 -26 -18 -5 Q-21 0 -20 -4');
      shape(
        c,
        navy,
        'M 7 -19 Q19 -18 24 -26 Q24 -17 18 -15 M 16 -14 Q23 -12 28 -17 Q26 -8 20 -8 M9 -20 Q15 -20 16 -28 Q19 -24 15 -20',
      );
    }
    shape(c, '#5c3654', 'M 6 22 Q 16 20 18 14 Q 16 22 6 22');
  }
  c.restore();
}

function mouth(c: C, mood: Mood, lift: number) {
  c.save();
  c.translate(0, 40);
  const color = '#782e40';
  if (mood === 'sleep') {
    shape(c, '#994652', 'M -5 2 Q 0 5 5 2', 1.55);
  } else if (mood === 'oops' || mood === 'stare') {
    shape(c, color, 'M-8 3 Q-4 -2 0 3 Q4 -1 8 3', 2.2);
  } else if (mood === 'shock' || mood === 'yawn' || (mood === 'sing' && lift === 1)) {
    const r = mood === 'shock' ? 6.5 : 8;
    ellipse(c, color, 0, 4, r, r * 1.32);
    ellipse(c, '#ff8b92', 0, 4 + r * 0.56, r * 0.67, r * 0.57);
  } else if (mood === 'smile' || mood === 'proud' || lift === 0) {
    shape(c, color, 'M -11 1 Q -7 8 0 1 Q 6 8 11 0', 2.4);
  } else {
    c.scale(1.08, lift === 2 ? 0.59 : 1);
    const path = 'M-14 -2 Q-16 -6 -10 -5 Q-1 -3 10 -5 Q16 -7 14 -1 Q10 14 0 15 Q-10 14 -14 -2';
    shape(c, '#932d48', path);
    c.clip(new Path2D(path));
    ellipse(c, '#ff747e', 1, 12, 15, 10);
    ellipse(c, '#ffadb1', 3, 16, 12, 8);
    shape(c, 'white', 'M -15 -7 H 14 Q 7 -1 -6 -2 L -8 1 L -11 -2 Z');
    shape(c, color, path, 1.45);
  }
  c.restore();
}

export function face(parent: T.Group) {
  const c = canvas(896);
  const map = decal(c);
  const mesh = new T.SphereGeometry(1, 80, 58);
  const pos = mesh.getAttribute('position'),
    uv = mesh.getAttribute('uv');
  for (let i = 0; i < pos.count; i++) {
    const sy = pos.getY(i),
      sx = pos.getX(i);
    const x = sx * 93 * (1 + 0.2 * sy * sy),
      y = sy * 78 - 3;
    const z = pos.getZ(i) * 79 * (1 + 0.19 * (sx * sx + sy * sy)) + 6;
    pos.setXYZ(i, x, y, z);
    uv.setXY(i, 0.5 + x / 200, 0.5 + y / 200);
  }
  mesh.computeVertexNormals();
  piece(parent, mesh, '#ffecd7', 0, map, true);
  let prev = '';
  return (mood: Mood, blink: boolean, look: number, open: number) => {
    const lift = clamp(Math.round(open * 3), 0, 3);
    const key = `${mood}/${blink}/${lift}/${look}`;
    if (key === prev) return;
    prev = key;
    c.resetTransform();
    c.clearRect(0, 0, 896, 896);
    c.translate(448, 448);
    c.scale(4.48, 4.48);
    c.lineJoin = 'round';
    c.lineCap = 'round';
    for (const s of [-1, 1]) {
      c.save();
      c.translate(54 * s, 37);
      c.scale(1, 0.58);
      const blush = c.createRadialGradient(0, 0, 3, 0, 0, 25);
      blush.addColorStop(0, '#ff8082d9');
      blush.addColorStop(0.54, '#ff909199');
      blush.addColorStop(1, '#ff848400');
      ellipse(c, blush, 0, 0, 27, 27);
      c.restore();
      for (let i = -1; i <= 1; i++) ellipse(c, '#ff716eaa', s * 55 + i * 5, 38, 0.95, 2.7, 0.43);
      eye(c, s, mood, blink, look);
    }
    ellipse(c, '#e9a58d88', -0.35, 28.3, 1, 0.76);
    mouth(c, mood, lift);
    map.needsUpdate = true;
  };
}
