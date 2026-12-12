import { Group } from 'three';
import {
  ball,
  cos,
  group,
  hoop,
  line,
  lock,
  ombre,
  piece,
  PI,
  pow,
  rgb,
  sin,
  star,
  surface,
  TAU,
  type Paint,
  type Point,
} from './clay';

export const ink = '#192b68',
  sea = '#2251b6',
  ribbon = '#226ef2',
  snow = '#fffafd',
  gold = '#ffc445';
const fringe = ombre(97, -45, '#2544a1', '#365bd0', '#2e4eb5', '#263b89');
const shade = ombre(60, -218, '#15245e', '#102364', '#16439d', '#3995ea', '#67defe');
const blue = ombre(55, -219, '#263e93', '#233581', '#1e4ead', '#2285df', '#78e6ff');
const bright = ombre(66, -198, '#426df0', '#284aaa', '#235bcd', '#3faaff', '#93eeff');

export function bow(parent: Group, x: number, y: number, z: number, paint = ribbon, jewel = false) {
  const g = group(parent, x, y, z);
  for (const s of [-1, 1]) {
    const half = group(g);
    half.scale.x = s;
    lock(
      half,
      paint,
      [
        [2, 0, 0, 4, 2],
        [9, -8, -1, 5, 2],
        [14, -18, -3, 5, 2],
        [20, -23, -5, 5.4, 1.6],
      ],
      0.9,
    );
    lock(
      half,
      paint,
      [
        [0, 0, 0, 4, 3],
        [10, 1, 2, 8, 5],
        [18, 3, 1, 11, 7],
        [22, 4, 0, 9, 5],
        [24, 4, -1, 0, 0],
      ],
      1.2,
    );
    lock(
      half,
      '#253984',
      [
        [4, 0, 4, 0],
        [11, 2, 7, 1, 0.5],
        [17, 3, 7.9, 0.1],
      ],
      0.5,
      4,
      8,
    );
  }
  ball(g, paint, 0, 0, 4, 7, 8, 5, 1);
  if (jewel) {
    const gem = group(g, 0, 0, 7);
    gem.scale.y = 1.24;
    ball(gem, '#0494ee', 0, 0, 2, 6, 6, 4, 2);
    hoop(gem, gold, 0, 0, 2.3, 6, 1.6, 1.7);
    ball(gem, '#fff', -1.8, 2, 5.9, 1.2, 1, 0.36, -1, 12);
  } else star(g, gold, 0, 0, 9, 5.1);
  return g;
}

function ear(parent: Group, s: number) {
  const base = group(parent, 74 * s, 63, -6);
  base.scale.x = s;
  const g = group(base);
  lock(
    g,
    ink,
    [
      [-7, -5, 0, 19, 13],
      [-5, 10, 0, 34, 18],
      [3, 32, 1, 30, 15],
      [15, 59, 2, 18, 10],
      [24, 72, 3, 8, 7],
      [27, 75, 4, 0.1, 0.1],
    ],
    1,
    6,
    28,
  );
  lock(
    g,
    '#645697',
    [
      [1, 2, 12, 22, 5],
      [3, 18, 12, 23, 6],
      [13, 42, 10, 15, 5],
      [23, 62, 9, 4, 3],
      [24, 63, 8, 0, 0],
    ],
    0.5,
    6,
    22,
  );
  lock(
    g,
    ombre(64, 8, '#ff9ba2', '#ff94a6', '#ffa3bb'),
    [
      [1, 5, 13, 16, 6],
      [4, 19, 13, 20, 7],
      [14, 42, 11, 11, 5],
      [22, 59, 10, 2, 1],
      [23, 60, 9, 0],
    ],
    0.25,
    6,
    22,
  );
  for (let i = 0; i < 3; i++) {
    lock(
      g,
      '#fff2df',
      [
        [i * 9 - 8, 1, 13, 7],
        [i * 8 - 6, 13, 20, 9, 5],
        [i * 8 - 2, 22 - i * 3, 22, 5, 3],
        [i * 7 + 5, 32 - i * 5, 21, 0],
      ],
      0.45,
    );
  }
  return base;
}

function sideFin(parent: Group, s: number) {
  const side = group(parent, 85 * s, -3, 4);
  side.scale.x = s;
  lock(
    side,
    ombre(6, -31, '#2844a1', '#1c3478', '#2d73c8'),
    [
      [0, 0, 0, 16, 10],
      [16, -5, 0, 20, 13],
      [34, -15, -3, 15, 9],
      [54, -18, -4, 8, 6],
      [68, -14, -5, 0.15],
    ],
    0.9,
  );
  lock(
    side,
    snow,
    [
      [6, -6, 9, 5],
      [21, -16, 10, 9, 4],
      [40, -22, 4, 6, 3],
      [53, -20, 1, 1],
    ],
    0.5,
  );
  for (let i = 0; i < 6; i++)
    ball(side, '#fffdf6', 10 + i * 6, -11 - i * 5 + i * i * 0.4, 7 - i, 6.5 - i * 0.37, 6.5 - i * 0.37, 3, 0.55, 14);
  return side;
}

function veil(parent: Group) {
  const curve = (a: number, r: number, z: number): Point => [r * sin(a), r * 0.91 * cos(a) + 7, z - 10 * (1 - cos(a))];
  piece(
    parent,
    surface(156, 14, (u, v) => {
      const a = (u - 0.5) * 2.12;
      const pleat = 0.5 + 0.5 * cos(14 * TAU * u);
      const r = 88 + v * 26 + v * pleat * 5;
      return curve(a, r, 59 - v * 8 + pleat * (3 + v * 6));
    }),
    snow,
    0.38,
  );
  for (let i = 0; i <= 14; i++) {
    const a = (i / 14 - 0.5) * 2.12;
    const puff = ball(parent, snow, ...curve(a, 112, 54), 11.7, 8.5, 5.6, 0.55, 18);
    puff.rotation.z = -a;
  }
  const arc = Array.from({ length: 25 }, (_, i) => curve((i / 24 - 0.5) * 2.21, 92, 63));
  line(parent, '#2745b9', arc, 4.7);
  line(
    parent,
    '#8fb5ff',
    arc.map(([x, y, z]): Point => [x, y + 1, z + 4.1]),
    0.85,
  );
}

function locks(parent: Group, s: number) {
  const g = group(parent);
  g.scale.x = s;
  // Back waves widen behind the shoulders. Each side has a different silhouette.
  lock(
    g,
    shade,
    [
      [18, 72, -39, 17],
      [48, 24, -50, 49, 25],
      [48, -69, -49, 49, 31],
      [58, -129, -55, 54, 26],
      [38, -185, -43, 37, 17],
      [24, -212, -29, 17, 12],
      [40, -232, -16, 0],
    ],
    0.45,
  );
  lock(
    g,
    blue,
    [
      [36, 48, -40, 14],
      [66, 0, -46, 35, 22],
      [84, -58, -42, 31, 21],
      [121, -108, -49, 28, 20],
      [117, -163, -36, 29, 14],
      [79, -191, -18, 15, 8],
      [78, -225, -16, 0],
    ],
    0.9,
  );
  lock(
    g,
    bright,
    [
      [73, 33, -14, 8],
      [95, -12, -22, 13, 12],
      [100, -55, -29, 13, 13],
      [138, -109, -35, 11, 10],
      [150, -139, -15, 7, 5],
      [141, -165, 0, 0.1],
    ],
    1,
  );
  lock(
    g,
    shade,
    [
      [78, 12, -12, 17],
      [81, -51, -22, 24],
      [109, -106, -18, 24, 15],
      [103, -150, -14, 26, 16],
      [80, -181, -6, 19, 13],
      [90, -218 + 7 * s, -8, 10],
      [113, -220 + 8 * s, 5, 0],
    ],
    0.81,
  );
  lock(
    g,
    blue,
    [
      [70, 25, 4, 10],
      [88, -30, 3, 16],
      [94, -83, 0, 16],
      [120, -129, -3, 16],
      [137, -159 + 9 * s, 12, 11],
      [152, -158 + 9 * s, 23, 4],
      [157, -149 + 9 * s, 22, 0],
    ],
    0.8,
  );
  lock(
    g,
    bright,
    [
      [73, 1, 6, 4],
      [85, -36, 22, 6],
      [89, -79, 14, 6],
      [124, -131, 13, 5],
      [126, -170, 21, 3],
      [101, -184, 17, 0.1],
    ],
    1.12,
    6,
    10,
  );
  lock(
    g,
    shade,
    [
      [68, 26, 11, 9],
      [71, -19, 21, 17, 16],
      [74, -66, 15, 18, 11],
      [96, -112, 27, 17, 12],
      [78, -164, 35, 14, 9],
      [95, -201, 22, 2],
    ],
    0.94,
  );
  return g;
}

export function hair(parent: Group) {
  const waves = group(parent);
  const ears = [-1, 1].map((s) => ear(parent, s));
  const fins = [-1, 1].map((s) => sideFin(parent, s));
  const forelock = group(parent, -16, 88, 10);
  lock(
    forelock,
    fringe,
    [
      [0, 0, 0, 6],
      [4, 21, 5, 5],
      [21, 39, 6, 4.6],
      [39, 40, 3, 3.9],
      [45, 29, 3, 3.3],
      [36, 22, 5, 2.7],
      [24, 25, 7, 0],
    ],
    0.95,
    6,
  );
  ball(parent, shade, 0, 5, -24, 103, 93, 78, 0.7, 56);
  piece(
    parent,
    surface(
      72,
      32,
      (u, v) => {
        const a = u * TAU,
          start = -1.24 + pow(Math.max(cos(a), 0), 0.54) * 1.51;
        const b = start + v * (PI / 2 - 0.002 - start);
        return [106 * sin(a) * cos(b), 92 * sin(b) + 10, 97 * cos(a) * cos(b) - 6];
      },
      true,
    ),
    fringe,
    0.78,
  );
  veil(parent);
  for (const s of [-1, 1]) {
    locks(waves, s);
    const half = group(parent);
    half.scale.x = s;
    lock(
      half,
      fringe,
      [
        [47, 78, 13, 13],
        [74, 57, 28, 23, 17],
        [88, 31, 35, 20, 16],
        [94, 0, 32, 16],
        [103, -19, 31, 8],
        [113, -19, 28, 0],
      ],
      0.7,
    );
    lock(
      half,
      blue,
      [
        [64, 58, 29, 8],
        [86, 21, 38, 15],
        [85, -24, 40, 16, 14],
        [74, -52, 44, 16, 12],
        [65, -74, 45, 14, 11],
        [71, -96, 50, 10],
        [66, -115, 53, 5],
        [52, -121 + 6 * s, 51, 0],
      ],
      0.99,
      7,
      20,
    );
    lock(
      half,
      bright,
      [
        [77, 51, 41, 3],
        [92, 20, 36, 5],
        [93, -18, 41, 5],
        [83, -47, 51, 3.8],
        [94, -71, 52, 3],
        [89, -86, 55, 0],
      ],
      0.95,
      5,
      10,
    );
    const ribbonSide = bow(half, 88, 54, 66);
    ribbonSide.scale.setScalar(1);
    ribbonSide.rotation.z = -0.51;
    ribbonSide.rotation.y = 0.38;
  }
  // Curved fringe and narrow highlights are sculpted, not a hair texture.
  const vivid: Paint = (x, y) => {
    const a = y - 59 + x * x * 0.004;
    return rgb('#2944a3').lerp(rgb('#3d68db'), 0.82 * Math.exp((-a * a) / 850));
  };
  lock(
    parent,
    fringe,
    [
      [-21, 86, 23, 6],
      [-50, 73, 39, 21, 14],
      [-76, 44, 45, 20, 15],
      [-79, 11, 50, 15, 12],
      [-75, -17, 57, 11, 9],
      [-62, -38, 61, 0],
    ],
    0.68,
    7,
    20,
  );
  lock(
    parent,
    vivid,
    [
      [-7, 89, 29, 4],
      [-34, 74, 52, 22, 13],
      [-62, 49, 63, 19, 13],
      [-72, 19, 60, 14, 11],
      [-71, -8, 60, 11, 7],
      [-63, -21, 58, 0.1],
    ],
    0.64,
    7,
    22,
  );
  lock(
    parent,
    vivid,
    [
      [-15, 86, 25, 5],
      [19, 79, 43, 26, 14],
      [55, 57, 62, 26, 15],
      [70, 25, 62, 18, 13],
      [78, -4, 57, 12, 8],
      [70, -28, 57, 0.1],
    ],
    0.86,
    7,
    22,
  );
  lock(
    parent,
    fringe,
    [
      [-8, 89, 35, 8],
      [12, 72, 59, 26, 13],
      [31, 50, 79, 22, 14],
      [51, 29, 78, 16, 11],
      [59, 8, 75, 0],
    ],
    1,
    7,
    22,
  );
  lock(
    parent,
    fringe,
    [
      [-11, 88, 35, 7],
      [-23, 72, 59, 21, 11],
      [-39, 51, 74, 19, 10],
      [-54, 28, 74, 12, 9],
      [-62, 2, 69, 0.1],
    ],
    0.71,
    7,
    22,
  );
  lock(
    parent,
    fringe,
    [
      [-6, 87, 39, 12],
      [-8, 69, 67, 25, 15],
      [-22, 42, 81, 20, 13],
      [-30, 27, 86, 14, 9],
      [-46, 12, 81, 0.1],
    ],
    0.74,
    7,
    24,
  );
  lock(
    parent,
    vivid,
    [
      [-14, 87, 38, 5],
      [-7, 74, 61, 19, 12],
      [4, 50, 81, 22, 13],
      [20, 33, 89, 17, 9],
      [34, 16, 84, 9, 7],
      [41, 3, 83, 0],
    ],
    0.95,
    7,
    22,
  );
  lock(
    parent,
    vivid,
    [
      [-13, 82, 54, 3],
      [-8, 58, 78, 13, 8],
      [-5, 36, 91, 15, 10],
      [-1, 14, 92, 9.5, 7],
      [-9, -3, 87, 0],
    ],
    0.78,
    7,
    22,
  );
  lock(
    parent,
    fringe,
    [
      [-16, 77, 50, 0],
      [-20, 50, 85, 3],
      [-36, 27, 92, 3],
      [-50, 16, 85, 1],
      [-55, 3, 82, 0],
    ],
    0.7,
    6,
    10,
  );
  // Soft studio reflections broken into short dabs across individual locks.
  const glints = [
    [-71, 39, 76, 4],
    [-62, 46, 80, 2.5],
    [-44, 55, 85, 8],
    [-26, 60, 89, 4],
    [16, 57, 94, 6],
    [33, 54, 92, 2.5],
    [56, 44, 82, 6],
    [71, 36, 76, 4],
  ];
  for (const [x, y, z, r] of glints) {
    const light = ball(parent, '#7696f2', x, y, z, r, 2.15, 1, 0.2, 14);
    light.rotation.z = -x * 0.008;
  }
  return { ears, fins, forelock, waves };
}
