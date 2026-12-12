import { abs, clamp, cos, PI, sin, smooth, TAU } from './clay';
import {
  accent,
  bounce,
  confetti,
  dot,
  fade,
  halftone,
  iris,
  navy,
  note,
  paper,
  paw,
  shine,
  strokes,
  tape,
  titleArt,
  word,
} from './graphics';
import { balloon, cloud, desk, focus, scenery, shadow, stars, streaks, trail } from './scenery';
import { hooks, returns } from './lyrics';
import type { Stage } from './stage';

function report(d: Stage) {
  const { c, t, hop, sway } = d;
  const a = t - 79.14;
  if (t < 82.36) {
    d.background('deep');
    for (let i = 0; i < 27; i++) {
      strokes(c, '#8feeff1c', 2, [4 + i * 63, 0, 4 + i * 63, 900], [0, i * 63, 1600, i * 63]);
    }
    const x = 465,
      y = 383;
    for (let i = 0; i < 5; i++) {
      c.lineWidth = i === 4 ? 5 : 2;
      c.strokeStyle = '#73fff795';
      c.beginPath();
      c.arc(x, y, 61 * (i + 1), 0, TAU);
      c.stroke();
    }
    c.beginPath();
    c.moveTo(x, y);
    c.arc(x, y, 304, a * 2.5 - 1, a * 2.5);
    c.lineTo(x, y);
    c.fillStyle = '#5affea54';
    c.fill();
    paw(c, x, y, 153 + 13 * hop, -0.06, '#b5fff7');
    paw(c, x - 144, y - 107, 70, 0.33, '#5efbde89');
    paw(c, x + 165, y + 126, 76, -0.47, '#5efbde89');
    focus(c, x, y, 680, 680, t);
    const zoom = 1 + 0.21 * smooth(0, 3, a);
    d.lead(1094, 482 - hop * 12, 1.64 * zoom, {
      cat: false,
      gesture: 'point',
      mood: 'sing',
      turn: -0.18,
      look: -2,
      tilt: 0.06 * sway,
      bust: true,
    });
    d.buddy(496, 660 - 30 * hop, 1.36, 'flat', 0.05 * sway, true, false, false, false, 909);
    d.front(() => {
      c.fillStyle = '#764960';
      c.fillRect(0, 756, 1600, 154);
      desk(c, 756);
      word(c, '这独来独往', 1128, 103, 95, { depth: 10 });
      word(c, '的身影', 1176, 215, 97, { depth: 10 });
      if (a < 0.25) fade(c, 1 - a / 0.25, 0, 0, 1600, 900, '#101e41');
    });
  } else if (t < 85.62) {
    d.background('night');
    stars(c, t, 71 * a);
    const u = (t - 82.36) / 3.26,
      flight = sin(PI * u);
    d.prop('globe', 390 + 96 * u, 463, 3.73 - 0.74 * u, -0.18, 0, 0.41 * a, -0.08);
    trail(
      c,
      t,
      [
        [1319, 16, 0],
        [1193, 439, 194],
        [694, 693, -73],
      ],
      '#9befffaf',
    );
    const x = 1400 - 661 * u,
      y = 171 + 470 * u;
    const scale = 0.72 + 0.45 * flight;
    d.prop('ufo', x, y, scale, -0.24 + 0.22 * sway, 1000, -0.45, 0.23);
    d.buddy(x - 7, y - 52 * scale, 0.61 * scale, 'smile', -0.18 + 0.06 * sway, false, false, false, false, 1210);
    d.front(() => {
      const text = '和那目中无人的神情';
      for (let i = 0; i < text.length; i++) {
        const size = 82 * bounce(u * 3.26 - 0.041 * i);
        word(c, text[i], 761 + i * 81, 693 + 74 * sin(PI * (i / 16 + 0.3)), size, { depth: 8, rotation: -0.052 });
      }
    });
  } else {
    const local = t - 85.62,
      drop = smooth(0, 1.32, local);
    scenery(c, t, 0);
    const x = 796 + 42 * sway,
      y = 223 - (1 - drop) * 406 + 13 * sin(t * 5);
    const take = smooth(1.68, 3.24, local);
    const alpha = 0.33 * drop;
    const beam = c.createLinearGradient(x, y, x, 830);
    beam.addColorStop(0, `rgba(255,255,225,${alpha * 2})`);
    beam.addColorStop(1, `rgba(164,255,247,${alpha * 0.9})`);
    c.fillStyle = beam;
    c.beginPath();
    c.moveTo(x - 140, y);
    c.lineTo(x + 140, y);
    c.lineTo(x + 446, 761);
    c.lineTo(x - 446, 761);
    c.closePath();
    c.fill();
    shadow(c, x, 751, 454, 39);
    d.prop('ufo', x, y, 1.38, 0.044 * sway, 580, local * 1.5, 0.14);
    const late = local > 3.02;
    d.lead(
      425 + 101 * take,
      489 - 68 * take - 12 * hop,
      0.97 + take * 0.13,
      { mood: late ? 'stare' : 'shock', gesture: 'surprise', cat: late, tilt: 0.11 * sway, look: 4 },
      -0.24 * take,
      0,
      810,
    );
    d.buddy(
      1170 - 151 * take,
      565 - 95 * take + 17 * sway,
      1.17,
      late ? 'smile' : 'grit',
      0.22 * take,
      false,
      false,
      late,
    );
    const p = smooth(0.68, 2.88, local);
    if (p < 0.99) d.prop('rice', 794 + 41 * sin(5 * t), 656 - 453 * p, 2.04 * (1 - 0.62 * p), p * TAU, 311);
    d.front(() => {
      const [start, text] = d.caption;
      word(c, text, 800, late ? 733 : 86, (late ? 123 : 82) * bounce(t - start + 0.015), {
        depth: 10,
        outline: 2,
        rotation: late ? -0.048 : 0,
      });
      if (late) accent(c, 1244, 281, 1.4, -0.39, '#fff9af');
    });
  }
}

function interlude(d: Stage) {
  const { c, t } = d;
  const a = t - 90.24;
  const side = sin(2.37 * a),
    breath = cos(2.35 * a);
  scenery(c, t, 0.19 * a, a > 11.3);
  if (a < 3.13) {
    // A game of fishing, but the bait is the ball of wool from the rap.
    const arm = bounce(a, 0.99);
    const x = 967 + 159 * side;
    shadow(c, 430, 717, 183, 27);
    shadow(c, 1225, 692, 150, 20);
    d.lead(411, 441 - 11 * breath, 1, {
      gesture: 'sleep',
      mood: a < 1.56 ? 'sleep' : 'stare',
      look: 3,
      tilt: -0.11,
      turn: 0.19,
      cat: true,
    });
    d.buddy(1257, 429 + 26 * breath, 1.4, 'smile', 0.11 * side, false, false, false);
    const endX = 1002 + 98 * side;
    strokes(c, '#74516a', 11, [1232, 490 + 26 * breath, endX, 150]);
    strokes(c, paper, 3, [endX, 150, x, 150 + 275 * arm]);
    d.prop('yarn', x, 145 + 275 * arm, 0.71 * arm, side, 388);
    if (a > 1.53) balloon(c, 609, 227, 0.68 * bounce(a - 1.53), '?', -1);
    if (a < 0.44) d.front(() => fade(c, 1 - a / 0.44, 0, 0, 1600, 900, '#fff5d8'));
  } else if (a < 6.34) {
    const turn = smooth(3.13, 6.34, a);
    const dx = sin((a - 3.13) * 3.2);
    const x = 800 + 542 * dx;
    d.lead(784, 463, 3.1 + 0.96 * turn, {
      mood: turn > 0.81 ? 'star' : 'smile',
      gesture: 'hold',
      turn: 0.37 * dx,
      look: Math.round(5 * dx),
      tilt: -0.063 * dx,
      talk: 0,
    });
    strokes(c, paper, 7, [807, -80, x, 623]);
    d.prop('yarn', x, 714 - 116 * abs(dx), 1.49, -dx * 1.7, 921);
    d.front(() => {
      strokes(c, paper, 6, [807, -80, x, 584 - 116 * abs(dx)]);
      if (a > 5.1)
        for (const s of [-1, 1]) shine(c, 800 + s * 387, 317 + 66 * breath, 31 + 6 * side, '#ffeb71', s * 0.12);
    });
  } else if (a < 9.75) {
    const leap = smooth(6.46, 9.1, a);
    const wave = sin(leap * PI);
    const whaleX = 286 + 516 * leap;
    const fishX = 1168 + 154 * leap;
    const ballX = 887 + 184 * leap;
    shadow(c, whaleX, 718, 194, 31);
    shadow(c, ballX, 705, 93, 17);
    d.lead(
      whaleX,
      397 - 151 * wave,
      1.07 + 0.38 * leap,
      { mood: a > 8.6 ? 'shock' : 'star', gesture: 'pounce', stride: side, look: 3, turn: 0.25, tilt: -0.14, talk: 1 },
      -0.15 - 0.48 * wave,
      0.34,
    );
    d.buddy(fishX, 430 + 58 * side, 1.25, a > 8.6 ? 'shock' : 'joy', 0.21 * side);
    const zoom = bounce(a - 9.08, 0.73);
    const y = 581 - 93 * side - 112 * zoom;
    d.prop('yarn', ballX - 274 * zoom, y, 1.13 + 13.3 * zoom, -a * 2.4, 1399);
    if (wave > 0.6) {
      streaks(c, t, 763, 412, '#ffffe752');
      note(c, 1012, 178, 64, 0.19, navy);
    }
  } else {
    const settle = bounce(a - 9.74, 0.56);
    const gasp = a > 14.26;
    const squish = sin(PI * smooth(14.19, 15.13, a));
    d.lead(794, 390 + 43 * breath, 1.99 + 0.48 * squish, {
      mood: gasp ? 'shock' : 'sleep',
      gesture: 'hug',
      tilt: -0.06 + 0.04 * breath,
      turn: 0.07,
      cat: true,
      nod: gasp ? 0 : 0.14,
    });
    d.buddy(
      803,
      647 + 40 * breath,
      1.06 + 0.15 * squish,
      gasp ? 'shock' : 'sleep',
      -0.08 + 0.016 * side,
      false,
      false,
      true,
      false,
      218,
    );
    if (settle < 0.985) d.prop('yarn', 800, 470, 16 * (1 - settle), 0.3 * a, 1550);
    d.front(() => {
      for (let j = 0; j < 4; j++) {
        c.beginPath();
        c.moveTo(590 - j * 9, 577 + j * 42 + 38 * breath);
        c.bezierCurveTo(635, 738 + 42 * breath, 933, 775 + 11 * breath, 995, 583 + j * 40 + 38 * breath);
        c.strokeStyle = j % 2 ? '#ff84a0' : '#f46388';
        c.lineWidth = 10;
        c.lineCap = 'round';
        c.stroke();
      }
      if (gasp) {
        accent(c, 1132, 278, 1.38, -0.34);
        balloon(c, 1272, 353, 0.8, '!', -1);
      } else {
        for (let j = 0; j < 3; j++)
          word(c, 'Z', 1147 + j * 60, 356 - j * 68 + 22 * side, 42 + j * 16, { depth: 5, rotation: -0.14 });
      }
      if (a > 14.7) iris(c, (hooks[2] - t) / 0.47, 811, 494, '#ffad20');
    });
  }
  d.front(() => {
    const wide = smooth(0, 0.66, a) * (1 - smooth(14.25, 14.95, a));
    c.fillStyle = '#11162c';
    c.fillRect(0, 0, 1600, 65 * wide);
    c.fillRect(0, 900 - 69 * wide, 1600, 70 * wide);
  });
}

function ending(d: Stage) {
  const { t, c, hop, sway } = d;
  const a = t - returns[1];
  const q = sin(a * 2.43),
    y = 52 * q;
  if (a < 6.5) {
    d.background('night');
    stars(c, t, 64 * a);
    const grow = smooth(2.4, 6.5, a);
    d.prop('globe', 790 - 436 * grow, 1078 - 91 * grow, 4.78 - 1.91 * grow, -0.19, 0, 0.22 * a, 0.34);
    const x = 362 + 161 * grow;
    d.lead(
      x,
      356 + y,
      1.36 + 0.26 * grow,
      { gesture: 'fly', mood: a > 3 ? 'laugh' : 'sing', tilt: 0.12 * sway, look: 1, talk: 0.86 },
      -0.34 + 0.18 * q,
      0.15,
      766,
    );
    d.buddy(
      1190 - 266 * grow,
      596 - y,
      1.42 + 0.27 * grow,
      a > 3 ? 'joy' : 'sing',
      0.22 + 0.17 * q,
      false,
      true,
      true,
      false,
      826,
    );
    const p = bounce(a - 0.13, 0.8);
    word(c, '人は猫', 974, 158, p * 173, { depth: 17, outline: 5, rotation: -0.035, ink: '#101a45' });
    if (p > 0) tape(c, 'HITO WA NEKO', 981, 303, 371 * p, 62, -0.044, '#ffbd42', navy);
    for (let j = 0; j < 6; j++)
      note(
        c,
        1040 + j * 106 - 156 * grow,
        652 + 54 * sin(2 * a + j) - 203 * grow,
        36 + 12 * sin(j),
        0.4 * sin(t + j),
        '#ffe996b6',
      );
    if (a >= 6.06) d.front(() => fade(c, smooth(6.06, 6.51, a), 0, 0, 1600, 900, '#816fc3'));
  } else if (a < 11.77) {
    d.background('grape');
    stars(c, t, 29 * a);
    for (let j = 0; j < 8; j++)
      cloud(c, 260 * j - 7 * a, 809 + 66 * sin(j + t * 0.45), 2.4, j % 2 ? '#d9d1ff' : '#bcbcec');
    d.prop('moon', 421, 420 + y, 2.32, -0.29 + 0.04 * q, 0, 0.17);
    d.lead(
      541,
      404 + y,
      1.17,
      { mood: a < 9 ? 'smile' : 'sleep', gesture: 'rice', tilt: 0.097 * q, talk: 0 },
      -0.24,
      0,
      535,
    );
    d.buddy(859, 643 - y, 1.2, a < 9 ? 'joy' : 'sleep', -0.04 + 0.05 * q, false, true, true);
    const k = bounce(a - 6.5, 0.62);
    word(c, '絶対にそう', 1119, 247, 145 * k, { depth: 13, outline: 3, rotation: -0.068 });
    tape(c, 'ZETTAI NI SO', 1122, 399, 442 * k, 74, -0.066);
    shine(c, 1454, 481, 26 + hop * 7, '#ffed94');
    if (a >= 11.34) d.front(() => iris(c, clamp((11.78 - a) / 0.44), 676, 549, '#ffad20'));
  } else {
    const r = a - 11.77;
    d.background('orange');
    halftone(c, 0, 0, 1, 1);
    halftone(c, 1600, 900, -1, -1);
    confetti(c, t);
    const pop = bounce(r + 0.049, 0.55);
    const look = t > 131.59;
    titleArt(c, 420, 414, 0.91 * pop, a);
    d.lead(1187 + 14 * sway, 397 + 55 * abs(q), 2.14, {
      mood: look ? 'laugh' : 'wink',
      gesture: look ? 'rice' : 'pounce',
      turn: -0.12,
      tilt: 0.11 + 0.05 * sway,
      talk: 1,
    });
    d.buddy(376, 199 - 9 * sway, 0.97, look ? 'joy' : 'smile', 0.14, true, true, false, false);
    if (look) {
      paw(c, 1493, 143, 98 * bounce(t - 131.59), 0.28, paper);
      dot(c, 1499, 208, 4, paper);
    }
  }
}

export function orbit(d: Stage) {
  if (d.t < 90.24) report(d);
  else if (d.t < hooks[2]) interlude(d);
  else ending(d);
}
