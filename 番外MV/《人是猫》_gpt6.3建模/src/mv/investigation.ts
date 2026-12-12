import type { Stage } from './stage';
import { abs, clamp, cos, PI, sin, smooth, TAU } from './clay';
import {
  accent,
  bounce,
  confetti,
  dot,
  fade,
  halftone,
  iris,
  paper,
  paw,
  shine,
  strokes,
  tape,
  word,
  type Ctx,
} from './graphics';
import { balloon, desk, focus, nightWindow, scenery, shadow, stars, streaks, stripe, trail } from './scenery';

function dispatch(d: Stage) {
  const { c, t, hop, sway } = d;
  const a = t - 12.89,
    move = smooth(14.96, 15.46, t);
  d.background('grape');
  halftone(c, 0, 900, 1, -1, '#fffbfb44');
  confetti(c, t, 1600, 900, 13);
  const jitter = sin(t * 43) * 0.065 * (t < 15.75 ? 1 : 0.35);
  const x = 800 - move * 315,
    y = 533 + (1 - bounce(a, 0.65)) * 655;
  const roll = 0.14 * move + jitter;
  for (const s of [-1, 1]) {
    const n = bounce(t - (s < 0 ? 13.25 : 13.74)) * (1 - move * 0.77);
    word(c, s < 0 ? '叮' : '咚', 800 + s * 480, 206 + hop * 17, 338 * n, {
      rotation: s * 0.14,
      outline: 6,
      depth: 19,
      ink: '#493980',
    });
    if (a > 1.2 && move < 0.8) {
      for (let j = 0; j < 2; j++) {
        const u = bounce(a - 1.27 - j * 0.26 - (s + 1) * 0.13);
        word(c, s < 0 ? '叮' : '咚', 774 + s * (453 + j * 127), 525 + 90 * j + 16 * sway, 103 * u, {
          rotation: -s * 0.16,
          color: '#483071',
        });
      }
    }
  }
  d.prop('phone', x, y, 1.27, roll);
  for (const [i, id] of (['note1', 'note2', 'note3'] as const).entries()) {
    const k = bounce(t - 14.09 - 0.59 * i);
    if (!k) continue;
    const off = -47 + 95 * i;
    d.prop(id, x + off * sin(roll), y + off * cos(roll), 1.26 * k, roll, 850);
  }
  if (t > 15.08) {
    const k = bounce(t - 15.08);
    d.buddy(1012 + 60 * sway, 631 - 37 * hop, 1.52 * k, 'grit', 0.08 * sway, false, false, false, true);
    d.front(() => {
      word(c, '收到总部命令', 1057, 355, 98 * k, { rotation: -0.056, depth: 11, outline: 3 });
      accent(c, 1302, 505, 1.2, 0.12, '#ffe264');
    });
  } else if (a > 0.26) {
    for (const s of [-1, 1]) {
      c.save();
      c.translate(x + s * 255, 349);
      c.scale(s, 1);
      for (let i = 0; i < 2; i++) {
        c.lineWidth = 11;
        c.strokeStyle = paper;
        c.beginPath();
        c.arc(-71, 0, 74 + 32 * i + 12 * sway, -0.76, 0.76);
        c.stroke();
      }
      c.restore();
    }
  }
  if (t > 16.71) d.front(() => stripe(c, (t - 16.71) / 0.66, '#7559bc'));
}

function earth(d: Stage) {
  const { c, t, b, sway, hop } = d;
  const a = t - 17.04;
  d.background('night');
  stars(c, t, 43 * a);
  const x = 1086 + 33 * sway;
  trail(
    c,
    a,
    [
      [-80, 610, 0],
      [768, 385, 384],
      [1284, 434, 120],
    ],
    '#ffffff77',
  );
  d.prop('globe', x, 494, 2.56 + 0.17 * hop, 0.09 * sway, 0, -a * 0.9, 0.1);
  d.buddy(
    200 + 268 * a,
    367 + 78 * cos(a * 2.6),
    1.32,
    a < 1.3 ? 'smile' : 'joy',
    0.22 * sin(a * 3),
    true,
    false,
    false,
    true,
    680,
  );
  const heading = t > 18.41 ? '调查人类习性' : '前往蓝星';
  for (let i = 0; i < heading.length; i++) {
    const n = bounce(t - (t > 18.41 ? 18.41 : 17.04) - 0.05 * i, 0.28);
    const left = heading.length === 4 ? 242 : 164;
    word(c, heading[i], left + i * 121, 137 + 10 * sin(PI * b - i * 0.7), 108 * n, {
      depth: 10,
      outline: 3,
      rotation: 0.055 * sin(i * 2),
    });
  }
  focus(c, 500, 512, 671, 452, t);
  if (a < 0.33) d.front(() => stripe(c, (a + 0.33) / 0.66, '#7559bc'));
  if (t > 19.39) d.front(() => iris(c, (19.8 - t) / 0.43, 1070, 453, '#8661bb'));
}

function sleepy(d: Stage) {
  const { t, c, sway, hop } = d;
  const a = t - 19.77;
  d.background('grape');
  nightWindow(c, a);
  const rise = bounce(a + 0.02, 0.72),
    awake = smooth(22.83, 23.2, t);
  const xx = 740 + 26 * sin(t * 2);
  const yy = 441 + 202 * (1 - rise) - 90 * awake;
  const wake = t > 23.41;
  d.lead(xx, yy, 2.21, {
    mood: wake ? 'shock' : t > 22.72 ? 'yawn' : 'sleep',
    gesture: t > 22.33 ? 'sleep' : 'hold',
    cat: false,
    tilt: 0.12 + 0.08 * sway,
    turn: 0.09,
    nod: 0.055,
  });
  d.prop('quilt', 724, 766 - 17 * cos(4 * t), 1.27, 0.025 * sin(t * 2), 800);
  d.prop('phone', 689, 662 + 8 * sway, 0.39, -0.11, 725, PI - 0.06);
  d.buddy(1233, 510 - 29 * hop - 100 * awake, 0.95, awake > 0.8 ? 'shock' : 'smile', 0.15 * sway, false, true);
  for (let i = 0; i < 3; i++) {
    const z = (((a * 0.61 + i / 3) % 1) + 1) % 1;
    if (t < 22.84)
      word(c, 'Z', 327 - 118 * z, 459 - 255 * z, 39 + 55 * z, {
        color: '#cfc4ff',
        rotation: -0.3 + z * 0.55,
        depth: 5,
      });
  }
  d.front(() => {
    if (t < 21.54) {
      for (const [i, v] of ['惺', '忪'].entries())
        word(c, v, 220 + i * 202, 133 + 5 * sway, 179 * bounce(a - i * 0.31), {
          outline: 4,
          rotation: -0.08,
          depth: 15,
          ink: '#46307e',
        });
    } else if (!wake) {
      word(c, '困倦还未清零', 453, 103, 92 * bounce(a - 1.77), { outline: 2, rotation: -0.06, depth: 9 });
      const x = 1190,
        y = 215;
      c.save();
      c.translate(x, y);
      c.rotate(0.11);
      c.strokeStyle = paper;
      c.lineWidth = 9;
      c.beginPath();
      c.roundRect(-100, -47, 190, 94, 16);
      c.stroke();
      strokes(c, paper, 14, [106, -19, 106, 19]);
      c.fillStyle = hop > 0.25 ? '#ff8588' : '#ff574d';
      c.fillRect(-87, -34, 23 + 4 * hop, 68);
      c.restore();
      if (t >= 23) word(c, '哈～', 352, 332, 122, { depth: 9, rotation: -0.14 });
    } else {
      streaks(c, t, 758, 415, '#ffef8d64');
      word(c, '!', 1084, 151, 196, { depth: 14, color: '#ffe064', rotation: 0.23 });
    }
  });
}

function disguise(d: Stage) {
  const { t, c, sway, hop } = d;
  const a = t - 23.71,
    p = smooth(24.65, 25.99, t);
  const x = 850 - 591 * p;
  d.background('teal');
  halftone(c, 0, 0, 1, 1);
  for (let i = 0; i < 10; i++)
    paw(c, ((96 + i * 189 + 110 * t) % 1900) - 180, 718 + (i % 2) * 68, 62, -1.22, '#12868645');
  const masked = a > 0.31;
  shadow(c, x, 760, 459, 67);
  d.lead(
    x,
    391 + 34 * sway,
    1.61,
    { cat: masked, mood: masked ? 'proud' : 'stare', gesture: 'sneak', stride: sway, look: -3, tilt: 0.06 * sway },
    0,
    -0.08,
  );
  d.prop('box', x, 604 + 18 * sway, 1.33, 0.043 * sway, 700, -0.27);
  d.buddy(x + 431, 499 - 42 * hop, 0.93, masked ? 'flat' : 'shock', -0.13 * sway, false, false, masked);
  if (masked) {
    for (let n = 0; n < 5; n++) shine(c, x + 420 * cos(n), 316 - 150 * sin(n), 18 + hop * 10, '#ffffaa');
  }
  if (a < 1.05) tape(c, '披上伪装', 307, 300, 389, 131, -0.13);
  else word(c, '开始秘密潜行', 1053, 188, 110, { outline: 2, depth: 12, rotation: -0.074 });
  if (a > 0.18 && a < 0.43) d.front(() => fade(c, 1 - abs(a - 0.305) * 8, 0, 0, 1600, 900, paper));
}

function frame(c: Ctx, n: number, label: string, t: number) {
  c.strokeStyle = paper;
  c.lineWidth = 41;
  c.strokeRect(164, 137, 982, 576);
  c.fillStyle = paper;
  c.fillRect(143, 689, 1024, 88);
  for (let i = 0; i < 3; i++) dot(c, 972 + 58 * i, 734, 14, n === i ? '#ff7767' : '#eeded2');
  for (let i = 0; i < label.length; i++) {
    const enter = bounce(t - 0.065 * i);
    word(c, label[i], 1355 + 5 * sin(t * 4 - i), 111 + i * 78, 63 * enter, {
      depth: 5,
      ink: '#24777f',
      rotation: 0.014 * sin(i * 5),
    });
  }
  paw(c, 226, 737, 61, -0.26, '#ed8c54');
  for (let i = 0; i < 2; i++) {
    const x = 346 + i * 662;
    strokes(c, '#ff7957', 7, [x, 119, 121 + i * 1217, -10]);
    dot(c, x, 118, 24, '#a33d49');
    dot(c, x, 109, 21, '#ff6246');
    dot(c, x - 5, 100, 7, '#ffc597');
  }
}

function evidence(d: Stage) {
  const { c, t, sway, hop } = d;
  const n = t < 29.77 ? 0 : t < 33.02 ? 1 : 2;
  const a = t - [26.32, 29.77, 33.02][n];
  const label = ['这独来独往的身影', '和那目中无人的神情', '这无法无天的行径'][n];
  d.background('teal');
  halftone(c, 1600, 900, -1, -1, '#fff9a834');
  c.save();
  c.translate(606, 482);
  c.rotate(-0.123);
  c.fillStyle = '#e9ffea67';
  c.fillRect(-511, -313, 1030, 678);
  c.restore();
  c.save();
  c.shadowColor = '#17476649';
  c.shadowOffsetY = 20;
  c.shadowBlur = 36;
  c.fillStyle = paper;
  c.fillRect(143, 116, 1024, 661);
  c.restore();
  c.save();
  c.beginPath();
  c.rect(152, 135, 1009, 570);
  c.clip();
  if (n === 0) {
    scenery(c, t, 0.67 * a);
    c.fillStyle = '#8396bb';
    c.fillRect(100, 577, 1081, 117);
    for (let i = 0; i < 9; i++) {
      c.fillStyle = '#e9ecff';
      c.fillRect(160 + i * 160 - ((t * 147) % 160), 626, 93, 14);
    }
    const x = 368 + a * 148;
    shadow(c, x, 652, 170, 30);
    d.lead(
      x,
      354 - 16 * hop,
      0.99,
      { mood: 'smile', gesture: 'sneak', stride: sway, tilt: 0.08 * sway, turn: 0.28, look: 4 },
      -0.069,
      0.31,
    );
    for (let i = 0; i < 4; i++) paw(c, x - 153 - 79 * i, 603 + 19 * (i % 2), 29, 1.24, '#555b96c0');
  } else if (n === 1) {
    c.fillStyle = '#ffcd6d';
    c.fillRect(0, 0, 1200, 790);
    for (let i = 0; i < 13; i++) paw(c, (i * 327) % 1200, 100 + ((i * 173) % 587), 88, -0.3, '#ffefab88');
    const drop = bounce(a - 0.76, 0.55);
    d.lead(507, 375, 1.6, { mood: 'proud', gesture: 'proud', turn: 0.01, nod: -0.14, look: -2, bust: true });
    if (a > 0.77) d.prop('glasses', 508, 379 - (1 - drop) * 365, 1.66, 0.012 * sway, 691);
    d.buddy(961, 476 - 27 * hop, 1.03, 'flat', 0.043 * sway, false, true);
    if (a > 1.44) balloon(c, 940, 270, 0.73, '...', -1);
  } else {
    c.fillStyle = '#fec4b4';
    c.fillRect(0, 0, 1200, 790);
    for (let i = 0; i < 8; i++) strokes(c, '#fff2d953', 60, [220 + i * 166, 112, 92 + i * 166, 772]);
    desk(c, 633, 2353);
    const hit = smooth(0.65, 0.86, a),
      fall = clamp((a - 0.76) / 0.8),
      watch = a > 1.67;
    d.lead(
      460,
      334 + 9 * sway,
      1.09,
      { mood: watch ? 'oops' : 'proud', gesture: 'point', turn: 0.21, left: true, look: 3 },
      0.1 * hit,
    );
    d.prop('rice', 737 + 210 * fall, 517 - 200 * sin(PI * fall) + 37 * fall, 2.9, -TAU * fall, 780, 0.13, 0.14);
    if (a > 1.3) d.buddy(952, 607 - 22 * hop, 1.17 * bounce(a - 1.3), 'shock', -0.055, false);
    if (a > 1.68) word(c, '?!', 889, 272, 99, { depth: 9, rotation: -0.19 });
    if (hit > 0 && fall < 0.52) accent(c, 698, 437, 1.41, -1.1);
  }
  c.restore();
  d.front(() => {
    frame(c, n, label, a);
    if (n === 1 && a > 1.17) shine(c, 591, 356, 15 + 15 * hop);
    if (a < 0.21) fade(c, 1 - a / 0.21, 0, 0, 1600, 900, paper);
  });
}

function hunch(d: Stage) {
  const { t, c, sway, hop } = d;
  const a = t - 35.91;
  const reveal = t >= 38.53;
  d.background(reveal ? 'orange' : 'deep');
  if (!reveal) {
    for (let i = 0; i < 13; i++)
      word(c, '?', 86 + i * 127, 520 + 254 * cos(i * 3) + 40 * sway, 129 + 42 * sin(i), {
        color: '#95f1ff43',
        rotation: 0.17 * sway,
      });
    word(c, t < 37.37 ? '似曾相识' : '难道说……', 800, 113, 114 * bounce(a), { depth: 9, outline: 2 });
  } else streaks(c, t);
  const zoom = t < 37.37 ? 1 : reveal ? 1.38 : 1.14;
  d.lead(532, 503, 1.99 * zoom, {
    gesture: 'surprise',
    mood: reveal ? 'star' : t < 37.37 ? 'stare' : 'shock',
    look: 4,
    tilt: 0.06 * sway,
    turn: 0.09,
    talk: 1,
  });
  d.buddy(1128, 532 + 12 * sway, 1.74 * zoom, reveal ? 'joy' : 'flat', sway * 0.053, false, false, true);
  if (!reveal) d.prop('lens', 976 + 37 * sway, 481, 1.02, 0.43, 1000);
  else
    d.front(() => {
      word(c, '哦！', 910, 308 - 32 * hop, 179, { depth: 14, rotation: -0.1, outline: 3 });
      shine(c, 886, 488, 49, '#ffed73');
    });
}

export function investigation(d: Stage) {
  if (d.t < 17.04) dispatch(d);
  else if (d.t < 19.77) earth(d);
  else if (d.t < 23.71) sleepy(d);
  else if (d.t < 26.32) disguise(d);
  else if (d.t < 35.91) evidence(d);
  else hunch(d);
}
