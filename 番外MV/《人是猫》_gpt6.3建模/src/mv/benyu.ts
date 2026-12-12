import * as T from 'three';
import { ball, canvas, clamp, cos, decal, group, hoop, lock, ombre, piece, PI, sin, sqrt, surface, TAU } from './clay';
import { bake } from './occlusion';

const cobalt = '#2948d2',
  midnight = '#101a4d',
  belly = '#f2f5ff';

export function riceBowl(parent: T.Group) {
  const bowl = group(parent);
  piece(
    bowl,
    surface(
      40,
      14,
      (u, v) => {
        const r = 31 * cos(PI * 0.45 * (1 - v));
        return [r * sin(u * TAU), 4 - 29 * sin(PI * 0.45 * (1 - v)), r * cos(u * TAU)];
      },
      true,
    ),
    ombre(4, -24, '#5486ff', cobalt),
    1.35,
  );
  hoop(bowl, midnight, 0, 4, 0, 30, 2.1).rotation.x = PI / 2;
  hoop(bowl, '#aecbff', 0, -23, 0, 12, 2).rotation.x = PI / 2;
  ball(bowl, '#fffdf4', 0, 3, 0, 29, 22, 29, 0.35);
  for (let i = 0; i < 38; i++) {
    const a = i * 2.4,
      r = sqrt(i / 38) * 28;
    ball(
      bowl,
      '#fffdf4',
      r * cos(a),
      3 + sqrt(1 - (r * r) / (29 * 29)) * 21.5,
      r * sin(a),
      4.1,
      2.55,
      3.4,
      0.3,
      10,
    ).rotation.z = cos(a);
  }
  return bowl;
}

export type FishMood = 'smile' | 'joy' | 'sleep' | 'shock' | 'flat' | 'grit' | 'sing';

// Same bent tail, blue bowl, dark fin and single eyelash as the branch's
// 人物/代码/笨鱼/benyu.ts, modeled here as a little three-dimensional puppet.
export function makeFish(parent: T.Group) {
  const root = group(parent);
  const fish = group(root);
  const tail = group(fish, 68, 3, -4);
  lock(
    tail,
    cobalt,
    [
      [0, 0, 0, 29],
      [28, 12, 0, 20],
      [50, 32, 0, 13, 12],
      [59, 57, 0, 10],
      [59, 72, 0, 8],
    ],
    1.05,
  );
  for (const s of [-1, 1]) {
    const lobe = group(tail, 59, 58, 0);
    lobe.scale.x = s;
    lock(
      lobe,
      ombre(38, 0, '#5b82ff', '#2c41cf'),
      [
        [0, 0, 0, 7],
        [6, 11, 0, 13, 9],
        [17, 21, 0, 11, 8],
        [32, 32, 0, 5, 4],
        [35, 37, 0, 0],
      ],
      1.2,
    );
  }
  const c = canvas(768, 512);
  const map = decal(c);
  const geometry = surface(
    84,
    56,
    (u, v) => {
      const a = TAU * u,
        b = (v - 0.5) * (PI - 0.002);
      const x = sin(a) * cos(b),
        y = sin(b);
      const size = 1 - 0.16 * x - 0.18 * x * x;
      return [99 * x, y * 65 * size + 14 * x * x * x + 3, cos(a) * cos(b) * 65 * size];
    },
    true,
  );
  const p = geometry.getAttribute('position');
  const uv = geometry.getAttribute('uv');
  for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getX(i) / 210, 0.5 + p.getY(i) / 140);
  piece(fish, geometry, ombre(66, -31, '#829fff', '#4675ff', '#354cde'), 1.32, map);
  bake(fish, 160, 24);
  const fin = group(fish, -8, -21, 58);
  lock(
    fin,
    cobalt,
    [
      [0, 0, -5, 6],
      [14, 0, 0, 13, 8],
      [35, -6, 6, 13, 9],
      [54, -9, 8, 7, 6],
      [59, -8, 5, 0],
    ],
    1,
  );
  const left = group(fish, -69, -14, -34);
  lock(left, cobalt, [
    [0, 0, 0, 9],
    [-10, -9, 0, 12],
    [-30, -19, 7, 7],
    [-36, -21, 15, 0],
  ]);
  const bowl = riceBowl(fish);
  bowl.position.set(-65, -43, 63);
  bowl.scale.setScalar(0.98);
  bowl.rotation.x = 0.18;
  bowl.visible = false;
  const drops = group(fish, -24, 67, -3);
  for (let i = 0; i < 3; i++) {
    const b = ball(drops, '#c5faff', (i - 1) * 18, i === 1 ? 37 : 19, 1, 4.5, i === 1 ? 10 : 7, 5, 1.4);
    b.rotation.z = (1 - i) * -0.72;
  }
  drops.visible = false;
  const ears = group(fish, -23, 47, 0);
  for (const s of [-1, 1]) {
    const g = group(ears, s * 36, 0, 0);
    g.scale.x = s;
    lock(
      g,
      midnight,
      [
        [0, 0, 0, 23, 12],
        [6, 19, 1, 17, 10],
        [12, 37, 2, 7, 6],
        [13, 40, 2, 0],
      ],
      0.7,
    );
    lock(
      g,
      '#ffadba',
      [
        [2, 9, 9, 12, 3],
        [8, 19, 10, 8, 3],
        [12, 31, 9, 0],
      ],
      0.35,
    );
  }
  ears.visible = false;
  let previous = '';
  function expression(mood: FishMood, blink: boolean) {
    const key = `${mood}-${blink}`;
    if (key === previous) return;
    previous = key;
    c.resetTransform();
    c.clearRect(0, 0, 768, 512);
    c.translate(384, 256);
    c.scale(768 / 210, 512 / 140);
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.fillStyle = belly;
    c.beginPath();
    c.ellipse(0, 65, 118, 45, 0.02, 0, TAU);
    c.fill();
    c.strokeStyle = '#b8c9f8';
    c.lineWidth = 1.8;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(-72 + i * 10, 30 + i * 5);
      c.quadraticCurveTo(-16, 42 + i * 6, 36 - i * 10, 33 + i * 6);
      c.stroke();
    }
    c.fillStyle = '#ff9eb4';
    c.beginPath();
    c.ellipse(-41, -1, 10, 5, 0.05, 0, TAU);
    c.fill();
    c.fillStyle = midnight;
    c.strokeStyle = midnight;
    c.lineWidth = 3.3;
    c.beginPath();
    if (blink || mood === 'sleep') c.arc(-54, -18, 10, 0.2 * PI, 0.81 * PI);
    else if (mood === 'joy') c.arc(-54, -10, 10, 1.13 * PI, 1.89 * PI);
    else {
      c.ellipse(-54, -16, 8.3, mood === 'shock' ? 14 : 10, 0, 0, TAU);
      c.fill();
      c.fillStyle = 'white';
      c.beginPath();
      c.arc(-57, -20, 3, 0, TAU);
      c.fill();
      c.beginPath();
      c.moveTo(-48, -20);
      c.lineTo(-40, -26);
    }
    c.stroke();
    if (mood === 'grit' || mood === 'shock') {
      c.beginPath();
      c.moveTo(-64, -31);
      c.lineTo(-46, -39);
      c.stroke();
    }
    c.beginPath();
    if (mood === 'shock' || mood === 'sing') {
      c.ellipse(-77, 5, 6, 8, 0, 0, TAU);
      c.fillStyle = '#fa788e';
      c.fill();
    } else if (mood === 'flat' || mood === 'grit') {
      c.moveTo(-85, 7);
      c.lineTo(-72, 7);
    } else {
      c.moveTo(-85, 2);
      c.bezierCurveTo(-82, mood === 'joy' ? 17 : 12, -74, mood === 'joy' ? 17 : 12, -68, 2);
    }
    c.stroke();
    c.fillStyle = '#d0ecff99';
    c.beginPath();
    c.ellipse(-47, -45, 12, 3, -0.39, 0, TAU);
    c.fill();
    c.beginPath();
    c.ellipse(-30, -49, 3, 1.9, -0.21, 0, TAU);
    c.fill();
    map.needsUpdate = true;
  }
  function act(t: number, mood: FishMood = 'smile', flip = false, rice = false, cat = false, spout = false) {
    fish.scale.x = flip ? -1 : 1;
    tail.rotation.z = 0.18 * sin(t * 5.7) - 0.09;
    tail.rotation.x = 0.15 * cos(t * 5);
    fin.rotation.z = rice ? -2.94 + 0.09 * sin(t * 5) : -0.23 + 0.3 * sin(t * 6.2);
    fin.position.set(rice ? -14 : -8, rice ? -26 : -20, rice ? 84 : 58);
    bowl.visible = rice;
    bowl.rotation.z = 0.035 * sin(t * 6);
    ears.visible = cat;
    drops.visible = spout;
    drops.scale.setScalar(clamp(0.7 + 0.27 * sin(t * 6), 0.1, 1.2));
    expression(mood, t % 3.52 > 3.37);
  }
  act(0);
  return { root, act };
}
