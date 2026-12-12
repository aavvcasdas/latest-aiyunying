import * as T from 'three';
import { abs, ball, cos, group, hoop, lock, ombre, PI, piece, sin, star, surface, TAU, type Point } from './clay';
import { face, type Mood } from './face';
import { bow, gold, hair, ink, sea, snow } from './hair';
import { bake } from './occlusion';
import { riceBowl } from './benyu';

const satin = '#213880',
  pink = '#ff899c';

function flounce(parent: T.Group, radius: number, y: number, z: number, h: number, count: number, col: string = snow) {
  return piece(
    parent,
    surface(
      count * 8,
      6,
      (u, v) => {
        const pleat = sin(TAU * count * u);
        const r = radius + (pleat * 0.31 + v * 0.62) * h;
        return [sin(TAU * u) * r, y - v * h - pleat * 2 * v, z + cos(TAU * u) * r];
      },
      true,
    ),
    col,
    0.37,
  );
}

function dress(body: T.Group) {
  ball(body, satin, 0, -120, 1, 48, 54, 38, 0.53, 34);
  ball(body, snow, 0, -110, 6, 34, 44, 39, 0.3, 32);
  ball(body, snow, 0, -85, 4, 44, 25, 41, 0.4);
  for (let n = 0; n < 3; n++) ball(body, ink, 0, -115 - n * 11, 45 - n * 1.8, 3.2, 3.2, 2.9, 0.9, 12);
  for (const s of [-1, 1]) {
    const g = group(body);
    g.scale.x = s;
    lock(g, snow, [
      [29, -75, 4, 6],
      [33, -85, 25, 8, 5],
      [28, -115, 34, 7, 4],
      [22, -141, 29, 6, 3],
    ]);
    for (let i = 0; i < 7; i++) ball(g, snow, 40 - i * 1.6, -87 - i * 8, 27 + sin(i * 0.55) * 6, 6.6, 6.2, 3, 0.6, 12);
    for (let i = 0; i < 4; i++) {
      ball(g, snow, 9 + i * 7, -98 + i * 4, 47 - i * 2, 7.8, 9, 4, 0.8, 14).rotation.z = -0.48;
    }
  }
  bow(body, 0, -96, 53, sea, true).scale.setScalar(1.25);
  const skirt = group(body, 0, -133, 0);
  const cloth = surface(
    120,
    18,
    (u, v) => {
      const a = u * TAU;
      const r = 41 + 46 * sin(v * PI * 0.56) + v * sin(a * 12) * 4;
      return [r * sin(a), -72 * v + 2 * v * sin(a * 12), r * cos(a) * 0.83];
    },
    true,
  );
  piece(skirt, cloth, ombre(0, -75, ink, '#2344a3', sea), 0.72);
  flounce(skirt, 75, -68, 0, 14, 24, '#dcdffb').scale.z = 0.86;
  flounce(skirt, 85, -67, 0, 9, 26).scale.z = 0.83;
  for (let n = 0; n < 14; n++) {
    const a = (n / 14) * TAU;
    const s = star(skirt, gold, 88 * sin(a), -56, 74 * cos(a), 3.5, 4);
    s.rotation.y = a;
  }
  ball(skirt, snow, 0, -5, 0, 49, 13, 43, 0.33, 36);
  ball(skirt, snow, 0, -37, 52, 63, 37, 27, 0.4, 44);
  for (let i = 0; i <= 22; i++) {
    const t = (i / 22) * PI * 1.29 - 0.46;
    ball(skirt, snow, 62 * cos(t), -37 - 37 * sin(t), 54 + 6 * sin(t), 7.6, 7, 6, 0.43, 12);
  }
  const emblem = group(skirt, 1, -40, 78);
  ball(emblem, sea, 2, 1, 0, 13, 8, 2, 0.2, 18);
  lock(emblem, sea, [
    [-5, -3, 0, 4],
    [-14, 1, 0, 3, 1.8],
    [-17, 7, 0, 2],
  ]);
  for (const s of [-1, 1]) ball(emblem, sea, -17 + s * 3, 8, 0, 4.5, 2.1, 1.5, 0.3, 12).rotation.z = s * 0.62;
  ball(emblem, snow, 9, 3, 2, 1.1, 1.1, 1.1, 0.2, 8);
  ball(emblem, sea, 6, 14, 0, 1.7, 3, 1, 0.2, 8).rotation.z = -0.5;
  ball(emblem, sea, 1, 13, 0, 1, 2, 1, 0.2, 8).rotation.z = 0.5;
  return skirt;
}

function leg(parent: T.Group, s: number) {
  const g = group(parent, s * 26, -189, 2);
  ball(g, '#ffe5ce', 0, -32, 0, 15, 41, 15, 0.3);
  ball(g, snow, 0, -64, 0, 15.6, 27, 15.6, 0.3);
  flounce(g, 14, -47, 0, 7, 9);
  const boot = group(g, 0, -85, 0);
  boot.rotation.y = s * 0.26;
  ball(boot, ink, 0, 0, 6, 21, 16, 28, 1.15);
  ball(boot, '#172050', 0, -9, 5, 21, 8, 29, 0.6);
  ball(boot, sea, 0, 1, 17, 19, 13, 18, 1.3);
  bow(boot, 0, 11, 25, gold).scale.setScalar(0.45);
  return g;
}

function whaleTail(parent: T.Group) {
  const g = group(parent, 25, -155, -42);
  const hue = ombre(68, -64, '#3044b8', '#234196', '#509cfa', '#a0dbfa');
  lock(
    g,
    hue,
    [
      [0, 0, 0, 25],
      [56, -32, 1, 27, 27],
      [105, -43, 3, 24, 18],
      [143, -22, 7, 15],
      [154, 20, 15, 11],
    ],
    0.9,
    8,
    24,
  );
  lock(
    g,
    hue,
    [
      [149, 9, 15, 11],
      [145, 29, 20, 21, 12],
      [126, 46, 24, 14, 9],
      [121, 65, 25, 0],
    ],
    1,
  );
  lock(
    g,
    hue,
    [
      [149, 9, 17, 12],
      [169, 20, 18, 21, 11],
      [192, 36, 11, 13, 9],
      [204, 49, 17, 0],
    ],
    0.95,
  );
  lock(
    g,
    '#a0e0ff',
    [
      [68, -48, 25, 0],
      [108, -50, 19, 6, 1],
      [140, -29, 22, 4, 1],
      [151, 9, 27, 0.1],
    ],
    0.6,
  );
  return g;
}

function arm(body: T.Group, side: number) {
  const arm = group(body);
  arm.scale.x = side;
  const shoulder = ball(arm, satin, 46, -100, 12, 25, 28, 25, 0.7);
  shoulder.rotation.z = 0.38;
  const upper = ball(arm, satin, 0, 0, 0, 1, 1, 1, 0.5);
  const lower = ball(arm, ink, 0, 0, 0, 1, 1, 1, 0.58);
  const joint = ball(arm, ink, 0, 0, 0, 17.5, 17.5, 17.5, 0.48, 18);
  const cuff = group(arm);
  ball(cuff, sea, 0, 0, 0, 22, 13, 22, 0.6);
  hoop(cuff, gold, 0, 4, 0, 20, 1.6).rotation.x = PI / 2;
  const lace = flounce(cuff, 17, 0, 0, 11, 10);
  lace.scale.y = -1;
  const hand = group(arm);
  const paw = group(hand);
  ball(paw, snow, 0, -5, 0, 33, 29, 24, 0.48, 36);
  for (const [x, y, r, a] of [
    [-27, 10, 11, 0.51],
    [-12, 24, 13, 0.2],
    [9, 25, 13.5, -0.16],
    [27, 12, 12, -0.55],
  ]) {
    const finger = group(paw, x, y, 1);
    finger.rotation.z = a;
    ball(finger, snow, 0, 0, 0, r, r * 1.24, r * 1.23, 0.5);
    ball(finger, pink, 0, 0, r * 1.13, r * 0.56, r * 0.73, 4.1, 0.75, 18);
  }
  ball(paw, pink, 0, -4, 21, 14.5, 13, 5.2, 0.85);
  for (const s of [-1, 1]) ball(paw, pink, s * 9, -9, 20, 9, 8, 5.1, 0.87);
  bake(paw, 96, 24);
  const fist = group(hand);
  ball(fist, snow, 0, 0, 1, 17, 17, 17, 0.52);
  ball(fist, snow, -10, 3, 11, 8, 12, 7, 0.36).rotation.z = 0.28;
  const index = ball(fist, snow, 6, 16, 0, 7.3, 24, 8, 0.52);
  index.rotation.z = -0.32;
  const start = new T.Vector3(47, -103, 12);
  const mid = new T.Vector3(),
    end = new T.Vector3(),
    dir = new T.Vector3();
  const up = new T.Vector3(0, 1, 0);
  function segment(mesh: T.Mesh, a: T.Vector3, b: T.Vector3, width: number) {
    dir.subVectors(b, a);
    mesh.scale.set(width, dir.length() * 0.5 + 10, width);
    mesh.position.copy(a).lerp(b, 0.5);
    mesh.quaternion.setFromUnitVectors(up, dir.normalize());
  }
  return (elbow: Point, pos: Point, roll: number, mittens: boolean, pointing = false) => {
    mid.set(...elbow);
    end.set(...pos);
    segment(upper, start, mid, 20);
    segment(lower, mid, end, 18.9);
    joint.position.copy(mid);
    cuff.position.copy(end).addScaledVector(dir, mittens ? -27 : -17);
    cuff.quaternion.copy(lower.quaternion);
    hand.position.copy(end);
    hand.rotation.set(-0.045, -0.13, roll);
    paw.visible = mittens;
    fist.visible = !mittens;
    index.visible = pointing;
  };
}

export type Gesture =
  | 'pounce'
  | 'point'
  | 'hop'
  | 'paw'
  | 'wave'
  | 'hold'
  | 'rice'
  | 'sneak'
  | 'sleep'
  | 'surprise'
  | 'fly'
  | 'proud'
  | 'hug'
  | 'idle';
export interface Performance {
  mood?: Mood;
  gesture?: Gesture;
  look?: number;
  tilt?: number;
  nod?: number;
  turn?: number;
  cat?: boolean;
  talk?: number;
  stride?: number;
  left?: boolean;
  bust?: boolean;
}

export function makeWhale(parent: T.Group) {
  const root = group(parent),
    body = group(root),
    head = group(root, 0, -55, 0),
    skull = group(head, 0, 55, 0);
  const features = hair(skull);
  const drawFace = face(skull);
  const skirt = dress(body);
  const legs = [leg(body, -1), leg(body, 1)];
  const tail = whaleTail(body);
  bake(root, 268, 32);
  const arms = [arm(body, -1), arm(body, 1)];
  const rice = riceBowl(body);
  rice.scale.setScalar(1.42);
  rice.visible = false;
  function act(t: number, beat: number, p: Performance) {
    const swing = sin(PI * beat),
      bounce = cos(TAU * beat),
      step = p.stride || 0;
    const gesture = p.gesture ?? 'idle';
    const mood = p.mood ?? 'sing';
    drawFace(mood, (t + 1.1) % 3.86 > 3.74 && mood !== 'wink', p.look || 0, p.talk ?? 1);
    head.rotation.order = 'YXZ';
    head.rotation.set((p.nod || 0) + 0.012 * bounce, p.turn || 0, (p.tilt || 0) + 0.02 * swing);
    features.forelock.rotation.z = 0.085 * sin(PI * beat + 0.9);
    features.waves.rotation.z = -(p.tilt || 0) * 0.25 + 0.035 * sin(PI * beat - 0.8);
    tail.rotation.z = sin(t * 4.6) * 0.12;
    tail.rotation.y = cos(t * 3) * 0.12;
    skirt.rotation.z = swing * 0.038;
    rice.visible = gesture === 'rice';
    rice.position.set(0, -125 + 4 * swing, 95);
    rice.rotation.set(0.12, 0, swing * 0.06);
    for (const [i, s] of [-1, 1].entries()) {
      const wave = sin(PI * beat + 0.4 * s);
      features.ears[i].visible = p.cat !== false;
      features.ears[i].rotation.z = s * (0.056 * wave + 0.036 * bounce);
      features.fins[i].rotation.z = s * (0.1 * wave + 0.05);
      legs[i].visible = !p.bust;
      legs[i].rotation.x = step * s * 0.6;
      legs[i].rotation.z = s * (0.04 + abs(step) * 0.3);
      const pose = arms[i];
      switch (gesture) {
        case 'pounce':
          if (i === 0) pose([103, -110, 51], [113 + 5 * wave, -45 + 6 * wave, 97], 0.38 + 0.14 * wave, true);
          else pose([94, -117, 40], [76, -82 + 10 * wave, 108], -0.28 + 0.15 * wave, true);
          break;
        case 'point':
          if (i === (p.left ? 1 : 0))
            pose([106, -77, 42], [162, -57 + 9 * swing, 47], -1.19 + 0.18 * wave, false, true);
          else pose([84, -127, 37], [54, -139, 58], 0.2, false);
          break;
        case 'paw':
          pose([78, -121, 57], [72 + 8 * s * wave, -78 + 19 * wave * s, 108], 0.1 + 0.32 * s * wave, true);
          break;
        case 'wave':
          pose([101, -74, 52], [117 + 13 * wave, -17 + 12 * s * wave, 68], wave * 0.39, true);
          break;
        case 'hop':
          pose([84, -124 + 12 * wave * s, 28], [98 + 11 * wave, -95 + 31 * wave * s, 71], -0.37 + 0.6 * s * wave, true);
          break;
        case 'rice':
          pose([73, -149, 41], [37, -133 + 4 * swing, 115], 0.39, false);
          break;
        case 'hold':
          pose([66, -130, 41], [26, -113 + 4 * swing, 89], 0.45, false);
          break;
        case 'hug':
          pose([82, -140, 46], [44, -146 + 3 * wave, 136], 0.53, false);
          break;
        case 'sleep':
          pose([84, -120, 36], i === 0 ? [42, -36 + 4 * bounce, 93] : [35, -102, 65], 0.62, false);
          break;
        case 'surprise':
          pose([84, -121, 52], [62, -55 + 4 * swing, 76], 0.32, false);
          break;
        case 'sneak':
          pose([81, -145 + 10 * s * step, 21], [80 + s * 32 * step, -116 + 22 * s * step, 60], 0.8, false);
          break;
        case 'fly':
          pose([103, -90, 25], [152, -84 + 20 * wave, 46], -1, false);
          break;
        case 'proud':
          pose([89, -129, 31], [53, -141, 55], 0.39, false);
          break;
        default:
          pose([71, -132, 28], [83 + 5 * wave, -164 + s * 6 * wave, 46], -0.2, false);
      }
    }
  }
  act(0, 0, {});
  return { root, act };
}
