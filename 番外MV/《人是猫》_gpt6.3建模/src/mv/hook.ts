import { abs, clamp, cos, PI, sin, smooth } from './clay';
import {
  accent,
  bounce,
  confetti,
  dot,
  halftone,
  iris,
  navy,
  note,
  paper,
  paw,
  shine,
  tape,
  titleArt,
  word,
} from './graphics';
import { balloon, beams, shadow } from './scenery';
import { beat, hooks } from './lyrics';
import type { Stage } from './stage';

// Return to orange on all three choruses, varying the blocking, camera scale
// and lead in the call-and-response rather than replaying the opening shot.
export function hook(d: Stage, round: number) {
  const { c, t, b, sway, hop } = d;
  const q = t - hooks[round],
    last = round === 2;
  const back = q > 6.34;
  d.background('orange');
  if (last) beams(c, 800, 450, 1320, q);
  halftone(c, back ? 1600 : 0, 0, back ? -1 : 1, 1);
  halftone(c, back ? 0 : 1600, 900, back ? 1 : -1, -1);
  confetti(c, t, 1600, 900, last ? 37 : 17);
  if (q < 1.71) {
    const dt = bounce(q + 0.01, 0.44);
    const titleX = round === 1 ? 1067 : 437;
    const right = round !== 1;
    if (round === 0) {
      titleArt(c, 425, 401 + 6 * sway, 0.94 + 0.03 * hop, q, false);
      const from = smooth(0.21, 0.73, q);
      d.lead(1200 + 44 * from, 422 + 24 * from - hop * 23, 2.45 + 0.085 * hop, {
        mood: from < 0.18 ? 'wink' : 'sing',
        gesture: from < 0.54 ? 'pounce' : 'point',
        tilt: 0.07 + 0.04 * sway,
        turn: -0.14,
      });
      d.buddy(
        372 + 40 * sin(3 * q),
        188 + 16 * sway,
        0.9,
        hop > 0.4 ? 'sing' : 'smile',
        0.16 + 0.17 * sway,
        true,
        true,
      );
      note(c, 560, 169 + 10 * sway, 41, 0.4, navy);
    } else {
      const force = q > 0.9 ? 1.16 : 1;
      word(c, '人は猫', titleX, 328, 251 * dt, { color: paper, outline: 7, rotation: -0.09, depth: 20 });
      tape(c, 'HITO WA NEKO', titleX, 535, 479 * dt, 78, -0.07);
      d.lead(right ? 1260 : 362, 433 - 44 * hop, 2.28 * force, {
        mood: last ? 'star' : 'sing',
        gesture: q > 0.88 ? 'point' : 'wave',
        left: !right,
        tilt: 0.09 * sway,
        turn: right ? -0.13 : 0.13,
      });
      d.buddy(titleX, 673 - 37 * hop, 0.86 * dt, 'joy', sway * 0.28, right, false, true);
      accent(c, titleX + 260, 470, 1, 0.72);
    }
    return;
  }

  if (q >= 5.92 && q < 8.08) {
    const a = q - 5.92,
      n = bounce(a - 0.26);
    shadow(c, 470, 758, 353, 57);
    d.lead(467 + 25 * sway, 298 - 29 * hop, 1.58, {
      mood: a < 0.51 ? 'stare' : 'proud',
      gesture: a < 0.48 ? 'idle' : 'proud',
      nod: -0.09,
      turn: 0.17,
      tilt: 0.045 * sway,
    });
    d.buddy(1030, 664 - hop * 34, 1.28, a < 0.5 ? 'flat' : 'joy', sway * 0.1, false, round === 1, true);
    balloon(c, 1267, 136, 0.85 * bounce(a), a < 0.52 ? '?' : 'paw', -1);
    d.front(() => {
      const label = last ? '本当にそう' : '絶対にそう';
      word(c, label, 1073, 332, 134 * n, { rotation: -0.07, outline: 3, depth: 14 });
      if (n > 0) tape(c, last ? 'HONTOU NI SOU' : 'ZETTAI NI SO', 1066, 457, 379 * n, 58, -0.068);
      shine(c, 697, 141, 24 + hop * 8);
    });
    return;
  }

  if (q >= 12.08) {
    const a = q - 12.08;
    const zoom = 1 + 0.38 * bounce(a, 0.43);
    d.lead(440, 491 - 35 * hop, 2.29 * zoom, {
      mood: a < 0.36 ? 'wink' : 'laugh',
      gesture: 'paw',
      turn: 0.2,
      tilt: -0.1,
      talk: 1,
    });
    d.buddy(1222, 509 + 30 * sway, 1.94 * zoom, 'joy', 0.18, false, false, true);
    paw(c, 873, 266, 114 * bounce(a), 0.2, paper);
    if (round !== 2) d.front(() => iris(c, clamp((12.98 - q) / 0.56), 829, 410, round === 0 ? '#8059ba' : '#73d5fe'));
    return;
  }

  const side = back ? -1 : 1;
  const times = back ? [8.08, 9.18, 10.8] : [1.71, 2.69, 4.3];
  const names = back ? ['NYA', 'DIDO', 'NINO'] : ['DALA', 'PICO', 'BIBO'];
  const step = q < times[1] ? 0 : q < times[2] ? 1 : 2;
  const local = q - times[step];
  const syllable = local / beat;
  const title = names[step];
  const x = 800 - side * 337,
    y = 347 + 25 * sway;
  const jump = bounce(local + 0.02, 0.42);
  const tilt = side * (-0.09 + 0.045 * sway);
  const switchRole = round === 1 && step === 1;
  const move = step === 0 ? 'paw' : step === 1 ? 'point' : 'wave';
  const tx = x - side * (1 - jump) * 313;
  c.save();
  c.translate(tx, y);
  c.rotate(tilt);
  c.scale(1 + 0.036 * hop, 1 + 0.07 * hop);
  for (let j = -1; j <= 1; j += 2) {
    c.save();
    c.globalAlpha = 0.28;
    word(c, title, 70 * sin((PI * syllable) / 2), 235 * j, 222, {
      outline: 4,
      stroke: paper,
      color: '#ffae1e',
      spacing: 5,
    });
    c.restore();
  }
  const mark = syllable > 2.03 ? (back && step === 2 ? 'NA' : 'BA') : title;
  if (syllable > 2.03 && step !== 0) {
    for (const s of [-1, 1]) {
      const beatOffset = (syllable * 2) % 1;
      word(c, mark, s * 182, s * (beatOffset - 0.5) * 44, 219, { depth: 18, outline: 5, rotation: 0.14 * s * sway });
    }
  } else {
    for (let i = 0; i < title.length; i++) {
      const r = bounce(local + 0.04 - i * 0.036, 0.4),
        unit = title.length === 3 ? 228 : 184;
      word(c, title[i], (i - (title.length - 1) / 2) * unit, 24 * sin(syllable * PI - 1.1 * i), unit * 1.27 * r, {
        rotation: 0.093 * sin(syllable * PI - i),
        depth: 19,
        outline: 4,
      });
    }
  }
  c.restore();
  tape(c, d.caption[1].toUpperCase(), x, 560 + 9 * sway, step ? 497 : 387, 65, tilt * 0.71);
  if (back) paw(c, 1408, 656, 126 + 7 * hop, 0.21, paper);
  else paw(c, 139, 173, 93, -0.25, '#fff9d196');
  const actorX = 800 + side * (414 - 23 * sway) + side * (1 - jump) * 38;
  if (switchRole) {
    d.buddy(actorX, 445 - 37 * hop, 2.62, hop > 0.39 ? 'sing' : 'joy', -0.14 * sway, !back, false, true, true);
    d.lead(x, 748 - 21 * hop, 0.97, { mood: 'laugh', gesture: 'wave', tilt: 0.17 * sway });
  } else {
    const scale = (step === 2 ? 2.57 : 2.25) + (last ? 0.15 : 0) + 0.115 * hop;
    const mood = back ? (step === 0 ? 'wink' : step === 1 ? 'laugh' : 'star') : step === 2 ? 'star' : 'sing';
    d.lead(actorX, 431 - 31 * hop, scale, {
      mood,
      gesture: move,
      left: back,
      tilt: 0.13 * sway,
      turn: -side * 0.18,
      nod: 0.048 * cos(PI * b),
    });
    d.buddy(
      x + sin(b * PI * 0.5) * 88,
      733 - hop * 34,
      0.77,
      abs(sway) > 0.52 ? 'joy' : 'smile',
      0.21 * sway,
      !back,
      false,
      back,
      false,
    );
  }
  if (last)
    for (let i = 0; i < 19; i++)
      dot(
        c,
        (i * 337 + 47 * t) % 1600,
        ((i * 761 + 320 * t) % 980) - 40,
        5 + (i % 4) * 1.3,
        i % 2 ? '#ffe993' : '#ff8371',
      );
}
