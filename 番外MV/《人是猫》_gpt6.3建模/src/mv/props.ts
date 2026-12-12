import * as T from 'three';
import {
  ball,
  block,
  canvas,
  cos,
  decal,
  group,
  hoop,
  line,
  lock,
  ombre,
  PI,
  piece,
  sin,
  star,
  TAU,
  type Point,
} from './clay';
import { navy, paper, paw, word, type Ctx } from './graphics';
import { riceBowl } from './benyu';

const dark = '#23306a',
  blue = '#3664eb',
  cherry = '#ff605c',
  yellow = '#ffcd41',
  milk = '#fff8ea';

function print(
  g: T.Group,
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  draw: (c: Ctx) => void,
  tint = paper,
) {
  const c = canvas(w * 3, h * 3);
  c.scale(3, 3);
  draw(c);
  const flat = piece(g, new T.PlaneGeometry(w, h), tint, -1, decal(c));
  flat.position.set(x, y, z);
  return flat;
}

function phone() {
  const g = group();
  block(g, '#a97bbc', 322, 596, 54, 26, 0, 0, -5);
  block(g, '#ffe8d6', 321, 596, 38, 19, 0, 0, 13);
  block(g, '#90dfeb', 289, 562, 18, 9, 0, 0, 28);
  print(g, 286, 556, 0, 0, 38, (c) => {
    const grad = c.createLinearGradient(0, 0, 194, 556);
    grad.addColorStop(0, '#8ccfde');
    grad.addColorStop(1, '#51afec');
    c.fillStyle = grad;
    c.fillRect(0, 0, 286, 556);
    paw(c, 150, 375, 168, -0.22, '#c2efff66');
    word(c, '07:01', 144, 111, 76);
    c.fillStyle = navy;
    c.beginPath();
    c.roundRect(96, 11, 94, 22, 12);
    c.fill();
    c.fillStyle = 'white';
    c.beginPath();
    c.roundRect(99, 537, 88, 6, 6);
    c.fill();
    c.fillRect(245, 14, 20, 11);
    for (let i = 0; i < 4; i++) c.fillRect(17 + i * 5, 25 - 3 * (i + 1), 3, 3 * (i + 1));
  });
  block(g, '#ff8767', 9, 74, 20, 4, -162, 83, 2);
  return g;
}

function message(label: string) {
  const g = group();
  block(g, paper, 266, 64, 16, 8);
  print(g, 254, 54, 0, 0, 8.7, (c) => {
    c.fillStyle = '#4159c9';
    c.beginPath();
    c.roundRect(3, 5, 44, 44, 10);
    c.fill();
    paw(c, 25, 27, 29, -0.18, paper);
    word(c, label, 144, 26, 24, { color: navy, spacing: 2 });
  });
  return g;
}

function globe() {
  const g = group();
  const world = group(g);
  world.rotation.z = -0.29;
  const c = canvas(1024, 512);
  c.fillStyle = '#83e1a8';
  for (const path of [
    'M68 66 L210 67 Q248 81 285 65 L337 87 Q351 118 304 143 L285 175 L230 182 Q213 226 261 251 L218 235 Q192 211 171 209 L118 151 L99 157 Z',
    'M239 249 Q275 232 300 260 Q355 265 348 289 L323 324 L315 349 L288 370 L260 439 L244 419 Q235 359 245 336 L218 303 Q208 265 239 249',
    'M360 38 L457 42 L472 65 L383 103 L363 84 Z',
    'M427 190 L514 177 Q531 188 582 179 L628 228 L601 249 L582 287 L595 319 L553 360 L507 363 L493 326 L472 285 Q423 282 402 234 Z',
    'M398 150 L456 112 L490 120 L524 74 L668 72 L696 90 L722 74 L820 76 L843 60 L955 74 L964 97 L871 137 L875 167 L797 154 L764 189 L698 203 L688 250 L644 213 L627 240 L587 229 L548 151 L531 165 L501 128 L484 151 L448 171 L422 163 Z',
    'M749 352 L776 324 L831 307 L856 324 L882 303 L909 351 L887 397 L829 398 L802 369 L748 380 Z',
    'M 0 454 Q147 444 255 458 T530 452 T805 454 T1024 449 V512 H0Z',
  ])
    c.fill(new Path2D(path));
  for (let j = 0; j < 30; j++) {
    const x = 28 + ((j * 369.8) % 962),
      y = 116 + ((j * 224.12) % 268);
    c.fillStyle = j % 3 === 1 ? '#74dc90' : '#efffffdd';
    c.beginPath();
    c.roundRect(x, y, 38 + (j % 5) * 6, 10, 5);
    c.fill();
  }
  piece(world, new T.SphereGeometry(120, 54, 40), '#2791ea', 1, decal(c));
  const orbit = hoop(g, '#bbfaff', 0, 0, 0, 157, 1.7, 0.7);
  orbit.rotation.order = 'ZXY';
  orbit.rotation.x = 1.35;
  orbit.rotation.z = 0.4;
  ball(orbit, yellow, 157, 0, 0, 10);
  return g;
}

function quilt() {
  const g = group();
  ball(g, '#cab7ef', 0, -95, 0, 565, 195, 110, 0.27, 40);
  lock(
    g,
    '#e5defc',
    [
      [-545, -96, 3, 2],
      [-422, -3, 9, 30],
      [-204, 54, 21, 38],
      [10, 72, 32, 37],
      [210, 49, 22, 36],
      [414, 3, 8, 32],
      [547, -109, 2, 0],
    ],
    0.4,
    6,
    16,
  );
  for (let i = 0; i < 7; i++) star(g, '#ffe4a2', (i - 3) * 117, i % 2 ? -146 : -30, 116, 20, 5).rotation.z = i;
  return g;
}

function box() {
  const g = group();
  block(g, '#bd7653', 482, 244, 260, 10, 0, -6, -74);
  block(g, '#f4ba73', 492, 244, 24, 8, 0, 0, 64);
  block(g, '#ffdf90', 499, 34, 32, 7, 0, 110, 74);
  for (const s of [-1, 1]) {
    block(g, '#d99150', 146, 15, 218, 6, 308 * s, 92, -36).rotation.z = -0.42 * s;
    block(g, '#ffdfa4', 52, 215, 6, 2, s * 157, -12, 79);
  }
  print(g, 137, 120, 0, -6, 78, (c) => paw(c, 69, 60, 100, -0.14, '#b16a40'), '#f6bc76');
  return g;
}

function lens() {
  const g = group();
  hoop(g, dark, 0, 0, 0, 92, 14);
  hoop(g, yellow, 0, 0, 9, 91, 6.5);
  const handle = group(g, 60, -61, 0);
  handle.rotation.z = 0.78;
  block(handle, dark, 32, 126, 36, 15, 0, -62, -9);
  block(handle, '#ff9f38', 41, 92, 40, 15, 0, -103, 0);
  line(
    g,
    paper,
    [
      [-67, 22, 7],
      [-54, 42, 7],
      [-30, 60, 7],
    ],
    4,
  );
  return g;
}

function glasses() {
  const g = group();
  for (const s of [-1, 1]) {
    ball(g, navy, s * 38, 0, 0, 33, 31, 7, 1.2);
    hoop(g, dark, s * 38, 0, -1, 31, 3);
    for (let j = 0; j < 2; j++)
      line(
        g,
        '#9ab4dc',
        [
          [38 * s - 12 + j * 9, 1, 7],
          [38 * s - 1 + j * 9, 14, 7],
        ],
        1.8,
      );
  }
  block(g, dark, 33, 7, 6, 3, 0, 4, 0);
  return g;
}

function ufo() {
  const g = group();
  ball(g, '#b9ebff', 0, 15, 0, 114, 93, 111, 1.45, 40);
  ball(g, '#dae3ff', 0, 0, 0, 212, 58, 183, 0.98, 40);
  ball(g, '#423d88', 0, -17, 0, 200, 51, 167, 1, 36);
  ball(g, '#ffee91', 0, -51, 0, 114, 25, 114, 0.72);
  for (let i = 0; i < 14; i++) {
    const a = (i * TAU) / 14;
    ball(g, i % 2 ? cherry : yellow, sin(a) * 199, -3, cos(a) * 169, 14, 13, 15, 1.65, 12);
  }
  return g;
}

function cylinder(parent: T.Group, color: string, top: number, bottom: number, height: number, y = 0) {
  const part = piece(parent, new T.CylinderGeometry(top, bottom, height, 36), color, 0.83);
  part.position.y = y;
  return part;
}

function topHat() {
  const g = group();
  ball(g, dark, 0, 0, 0, 85, 11, 74);
  cylinder(g, navy, 56, 50, 82, 41);
  cylinder(g, cherry, 54, 54, 22, 21);
  hoop(g, dark, 0, 82, 0, 55, 4).rotation.x = PI / 2;
  star(g, yellow, -23, 28, 49, 12);
  return g;
}

function yarn() {
  const g = group();
  ball(g, '#e44f72', 0, 0, 0, 74, 74, 74, 0.4, 36);
  for (let j = 0; j < 3; j++) {
    const bundle = group(g);
    bundle.rotation.set(j - 0.5, j * 1.48, -0.78 + j * 1.43);
    for (let k = -3; k <= 3; k++) {
      const dist = k * 10;
      hoop(bundle, j === 2 ? '#ff7483' : '#ff8496', 0, 0, dist, Math.sqrt((73 + j * 1.9) ** 2 - dist * dist), 5.2, 0.3);
    }
  }
  return g;
}

function noodle() {
  const g = group();
  cylinder(g, cherry, 88, 65, 159);
  cylinder(g, paper, 85, 82, 24, 41);
  cylinder(g, yellow, 83, 83, 13, 73);
  for (const [r, y] of [
    [69, -78],
    [89, 81],
  ])
    hoop(g, milk, 0, y, 0, r, 7).rotation.x = PI / 2;
  print(g, 91, 63, 0, -9, 81, (c) => word(c, '面', 45, 32, 54, { color: cherry }), yellow);
  for (const s of [-1, 1]) block(g, '#ae6144', 7, 140, 7, 3, s * 10 + 42, 113, 22).rotation.z = -0.39;
  for (let i = 0; i < 5; i++) {
    const strand: Point[] = [];
    for (let j = 0; j < 13; j++) strand.push([i * 8 - 34 + sin(j * 1.3) * 4 + j * 6, 81 + 8 * j, 44 - i * 3]);
    line(g, '#ffcf51', strand, 3.4);
  }
  return g;
}

function strip(snack = false) {
  const g = group();
  if (snack) {
    for (let i = 0; i < 4; i++)
      block(g, i % 2 ? '#ee5b33' : '#ff8d27', 17, 136, 21, 6, 24 * i - 36, 61 + i * 9, 0).rotation.z = (1.7 - i) * 0.11;
  }
  const w = snack ? 128 : 79,
    h = snack ? 158 : 216;
  const color = snack ? '#ff9044' : '#ff8192';
  block(g, color, w, h, 47, 21, 0, snack ? -16 : 0, 0);
  for (const s of [-1, 1]) block(g, color, w + 6, 23, 20, 5, 0, s * (h / 2 - 6) - (snack ? 16 : 0), 0);
  print(g, w - 16, h - 53, 0, snack ? -19 : 0, 24, (c) => {
    if (snack) word(c, '辣', w / 2 - 8, 53, 64, { color: cherry });
    else {
      paw(c, 32, 42, 41, 0.21, color);
      for (let j = 0; j < 2; j++) word(c, '猫条'[j], 32, 92 + 41 * j, 37, { color: navy });
    }
  });
  g.rotation.z = 0.19;
  return g;
}

function can() {
  const g = group();
  cylinder(g, '#ffd960', 92, 92, 104);
  for (const s of [-1, 1]) hoop(g, milk, 0, s * 51, 0, 92, 6).rotation.x = PI / 2;
  hoop(g, '#d2903e', 0, 57, 24, 19, 6).rotation.x = PI / 2;
  print(g, 100, 72, 0, -2, 94, (c) => paw(c, 50, 35, 66, -0.22, cherry), milk);
  g.rotation.x = 0.29;
  return g;
}

function wire() {
  const g = group();
  for (let i = 0; i < 4; i++) hoop(g, milk, 0, 0, i * 11, 81, 7, 0.65).rotation.y = 0.19;
  line(
    g,
    milk,
    [
      [-81, 0, 0],
      [-94, -48, 6],
      [-79, -95, 13],
      [-49, -109, 37],
    ],
    7,
  );
  line(
    g,
    milk,
    [
      [81, 0, 30],
      [96, 63, 44],
      [82, 118, 43],
    ],
    7,
  );
  block(g, milk, 35, 44, 19, 7, 77, 117, 51).rotation.z = 0.28;
  block(g, '#545379', 28, 27, 12, 4, 69, 149, 51).rotation.z = 0.28;
  block(g, milk, 40, 21, 22, 7, -35, -109, 37);
  block(g, '#686788', 21, 17, 14, 4, -8, -109, 37);
  return g;
}

function moon() {
  const g = group();
  lock(
    g,
    ombre(130, -133, '#fff4a9', '#ffdc63', '#ffa34a'),
    [
      [50, 137, 0, 0],
      [0, 117, 0, 24],
      [-45, 80, 0, 36],
      [-64, 14, 0, 45],
      [-50, -56, 0, 47],
      [24, -109, 0, 43],
      [91, -110, 0, 25],
      [152, -67, 0, 0],
    ],
    1,
    8,
    24,
  );
  star(g, '#fff3aa', 81, 62, 0, 24);
  return g;
}

export const builders = {
  phone,
  note1: () => message('总部命令'),
  note2: () => message('前往蓝星'),
  note3: () => message('调查人类习性'),
  globe,
  quilt,
  box,
  lens,
  glasses,
  ufo,
  hat: topHat,
  smallHat: topHat,
  noodles: noodle,
  spice: () => strip(true),
  paste: () => strip(),
  cable: wire,
  can,
  yarn,
  moon,
  rice: () => riceBowl(group()),
  village,
};
export type Prop = keyof typeof builders;

// Small scenic models can repeat without introducing additional characters.
export function tree(parent: T.Group, x: number, y: number, scale: number) {
  const g = group(parent, x, y, 0);
  g.scale.setScalar(scale);
  block(g, '#915141', 34, 210, 35, 17, 0, 95, 0);
  ball(g, '#3fb893', 0, 214, 0, 92, 111, 90, 0.42, 20);
  for (const s of [-1, 1]) ball(g, '#56c696', s * 65, 170, 4, 68, 76, 64, 0.52, 18);
  for (const [x, y] of [
    [-16, 238],
    [61, 183],
    [-73, 160],
  ])
    ball(g, '#ff9254', x, y, 82, 12, 12, 12, 1, 12);
}

export function village() {
  const g = group();
  for (let i = 0; i < 7; i++) {
    const h = 109 + ((i * 17) % 5) * 23;
    const home = group(g, i * 340, 0, -500);
    home.rotation.y = ((i % 2) - 0.5) * 0.56;
    block(home, i % 2 ? '#ffdd9b' : milk, 225, h, 186, 16, 0, h / 2, 0);
    block(home, i % 2 ? cherry : blue, 235, 26, 197, 11, 0, h, 0);
    block(home, cherry, 52, 80, 19, 8, -54, 40, 95);
    for (let j = 0; j < 3; j++) block(home, '#72dbf2', 24, 43, 17, 7, j * 32 + 6, h * 0.58, 98);
    tree(g, i * 340 + 116, 0, 0.5 + (i % 3) * 0.23);
  }
  return g;
}
