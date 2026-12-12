import { abs, clamp, cos, PI, sin, smooth, TAU } from './clay';
import { bounce, confetti, fade, iris, navy, note, paper, paw, shine, strokes, tape, word } from './graphics';
import { balloon, houseSky, shadow, streaks, stripe } from './scenery';
import type { Prop } from './props';
import type { Stage } from './stage';

function run(d: Stage) {
  const { c, t } = d;
  const a = t - 51.89,
    step = sin((a - 0.17) * PI * 3.7),
    up = abs(step);
  const k = a < 3.24 ? 0 : a < 6.48 ? 1 : a < 9.72 ? 2 : 3;
  const dt = a - k * 3.24;
  const z = k === 1 ? 1.58 : k === 3 ? 1.13 : 1;
  const street = a * 1.05;
  houseSky(c, t, street);
  const block = d.prop('village', 0, 628, z, 0, -890);
  block.children.forEach((obj, i) => {
    const start = (Math.floor(i / 2) + 1) * 340 + (i % 2 ? 116 : 0);
    obj.position.x = ((start + 2380 * 6 - street * 392) % 2380) - 340;
  });
  const x = k === 1 ? 403 + dt * 90 : k === 2 ? 955 - 67 * dt : 430 + dt * 109;
  const y = 703 - (z * 301 + up * 28);
  if (k === 0 || k === 2) {
    const roll = k === 0 ? 1 : -1;
    const fishX = k === 0 ? 166 + dt * 56 : 1357 - 39 * dt;
    const fishY = k === 0 ? 389 + 47 * sin(3 * a) : 498 - 138 * sin(dt);
    const text = k === 0 ? '人は猫' : '絶対にそう';
    const pop = bounce(dt - 0.11);
    word(c, text, k === 0 ? 1055 : 502, 147 + 9 * step, 147 * pop, {
      depth: 16,
      ink: '#275393',
      outline: 3,
      rotation: roll * -0.053,
    });
    tape(c, k === 0 ? 'HITO WA NEKO' : 'ZETTAI NI SO', k === 0 ? 1073 : 500, 293, 415 * pop, 60, roll * -0.047);
    const ballX = k === 0 ? 1116 + 84 * dt : 497 - 86 * dt;
    shadow(c, x, 698, 220, 41);
    shadow(c, ballX, 699, 110, 23);
    d.lead(
      x,
      y,
      1.04,
      {
        gesture: 'sneak',
        mood: k === 0 ? 'sing' : 'wink',
        talk: 0.76,
        look: 4 * roll,
        stride: step,
        turn: 0.19 * roll,
        tilt: 0.06 * step,
      },
      -0.135 * roll,
      0.21 * roll,
    );
    d.prop('yarn', ballX, 622 - 25 * up, 1, -a * 3 * roll, 655);
    d.buddy(fishX, fishY, 1.04, 'joy', 0.18 * step, roll > 0, false, k === 2, false, 300);
    for (const i of [0, 1, 2]) {
      const u = x - roll * (146 + i * 47);
      strokes(c, '#ffffffc9', 8, [u, y + 115 + i * 25, u - roll * (91 + i * 13), y + 115 + i * 25]);
    }
  } else if (k === 1) {
    // Rack the camera down to the toy and let the two chase it out of frame.
    const travel = smooth(0.95, 2.88, dt);
    const ballX = 1009 + 610 * travel;
    const ballY = 579 - 323 * sin(travel * PI) - 36 * up;
    shadow(c, ballX, 703, 150, 34);
    d.prop('yarn', ballX, ballY, 1.48, -a * 3.8, 855);
    d.lead(
      x + 52 * travel,
      395 - 50 * up,
      2.06,
      {
        gesture: travel > 0.3 ? 'surprise' : 'paw',
        mood: travel > 0.3 ? 'shock' : 'star',
        turn: 0.32,
        tilt: 0.11 * step,
        look: 4,
        stride: step,
        talk: 0.87,
      },
      -0.15,
      0.16,
    );
    d.buddy(1273 + 61 * sin(t * 4), 466 + 158 * travel, 1.41, 'grit', 1.56 * travel, true, false, false, false, 400);
    if (dt < 1.4) balloon(c, 1266, 197, 1, '!', -1);
    else shine(c, 970, 217, 40 * up);
  } else {
    const p = smooth(0.3, 1.97, dt),
      hit = bounce(dt - 1.81, 0.45);
    const coverX = 1032 + 149 * hit;
    d.prop('yarn', 346 + 690 * p, 646 - 415 * sin(p * PI), 0.9, -t * 4.2, -340);
    d.prop('box', coverX, 588 + 23 * hit, 1.02 + 0.19 * hit, 0.06 - 0.19 * sin(dt * 10) * hit, 777, 0.15);
    d.lead(
      333 + 752 * p + 103 * hit,
      407 - 248 * sin(p * PI) + 9 * step,
      1.08 + 0.28 * hit,
      {
        gesture: p > 0.45 ? 'fly' : 'sneak',
        stride: step,
        mood: p > 0.92 ? 'oops' : 'sing',
        tilt: 0.1 * step,
        turn: 0.13,
      },
      -0.4 * sin(p * PI),
      0.1,
    );
    d.buddy(63 + 477 * p, 456 - 90 * up, 1.34, hit > 0.7 ? 'joy' : 'shock', 0.075 * step, true, false, true, true);
    if (dt >= 1.86) {
      balloon(c, 553, 178, 0.87 * hit, '?', 1);
      for (let i = 0; i < 3; i++) shine(c, 718 + 81 * i, 257 - 57 * i, 16 + 13 * abs(cos(t * 6 + i)));
    }
  }
  if (a < 0.44) d.front(() => iris(c, clamp(a / 0.43), 844, 371, '#73d5fe'));
  if (t > 64.81) d.front(() => stripe(c, (t - 64.81) / 0.66, '#59cbe7'));
}

function chalk(d: Stage) {
  const { c, t } = d;
  d.background('cyan');
  c.save();
  c.translate(800, 450);
  c.rotate(sin(t * 5) * 0.006);
  c.translate(-800, -450);
  c.beginPath();
  c.moveTo(68, 62);
  c.quadraticCurveTo(881, 36, 1545, 61);
  c.quadraticCurveTo(1536, 437, 1540, 842);
  c.quadraticCurveTo(780, 855, 58, 837);
  c.quadraticCurveTo(73, 416, 68, 62);
  c.strokeStyle = '#f7fffaad';
  c.lineWidth = 5;
  c.stroke();
  c.restore();
  confetti(c, t, 1600, 900, 9);
}

function snacks(d: Stage) {
  const { c, t, sway, hop } = d;
  chalk(d);
  if (t < 65.89) {
    d.lead(460, 448 - 28 * hop, 2.64, {
      mood: 'proud',
      gesture: 'point',
      left: true,
      turn: 0.17,
      nod: -0.11,
      tilt: 0.08 * sway,
      talk: 1,
    });
    word(c, '说白了', 1113, 350, 204 * bounce(t - 65.14 + 0.1), {
      depth: 16,
      ink: '#3c77bc',
      outline: 3,
      rotation: -0.08,
    });
    if (t < 65.47) d.front(() => stripe(c, (t - 64.81) / 0.66, '#59cbe7'));
    return;
  }
  const pairs: [Prop, Prop, number, number, string, string][] = [
    ['noodles', 'can', 65.89, 69.43, '泡面', '罐头'],
    ['spice', 'paste', 66.68, 70.1, '辣条', '猫条'],
    ['cable', 'yarn', 67.43, 70.77, '充电线', '毛线球'],
  ];
  const mid = t >= 68.22 && t < 69.43;
  const current = t < 66.68 ? 0 : t < 67.43 ? 1 : t < 69.43 ? 2 : t < 70.1 ? 0 : t < 70.77 ? 1 : 2;
  const heading = mid ? '它们本质上就是' : pairs[current][t >= 69.43 ? 5 : 4];
  const wordTime = mid ? 68.22 : (pairs[current][t >= 69.43 ? 3 : 2] as number);
  const pop = bounce(t - wordTime + 0.07, 0.34);
  if (mid) {
    for (const [i, g] of [...heading].entries())
      word(c, g, 439 + i * 120, 190 + 8 * sin(t * 8 + i), 108 * pop, {
        color: i >= 2 && i <= 4 ? '#ffdd59' : paper,
        depth: 10,
        ink: '#286aa3',
        outline: 2,
      });
  } else word(c, heading, 800, 182, 135 * pop, { rotation: -0.043, depth: 13, ink: '#306eb3', outline: 3 });
  pairs.forEach(([human, cat, hit, flip], j) => {
    if (t < hit) return;
    const next = t >= flip,
      x = 409 + 391 * j;
    const scale = (next ? 1.32 : 1.18) * (current === j && !mid ? 1.19 : 1);
    const motion = next ? bounce(t - flip + 0.02, 0.41) : bounce(t - hit + 0.013, 0.44);
    const y = 513 - 24 * hop - 37 * (current === j ? 1 : 0);
    shadow(c, x, 661, 161 * motion, 32);
    const id = next ? cat : human;
    const prop = d.prop(
      id,
      x,
      y,
      scale * motion,
      sin(t * 5 + j) * 0.081,
      60,
      (1 - motion) * 2.5 + cos(t * 3 + j) * 0.13,
      0.1,
    );
    if (id === 'can') prop.rotation.x = 0.28;
    if (id === 'spice' || id === 'paste') prop.rotation.z += 0.19;
    if (next && t - flip < 0.49) {
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * TAU;
        const dist = (t - flip) * 220 + 119;
        shine(c, x + dist * cos(a), y + dist * sin(a), 21 * (1 - (t - flip) * 2), '#fff7c9');
      }
    }
  });
  d.buddy(1434, 724 - 41 * hop, 1.1, t < 69.4 ? 'smile' : 'joy', 0.11 * sway, false, false, t > 69.42);
  d.lead(
    169,
    778 + 21 * sway,
    1.27,
    {
      mood: t < 69.43 ? 'star' : 'proud',
      gesture: 'surprise',
      cat: t >= 69.43,
      look: 4,
      tilt: -0.19,
      turn: 0.29,
      talk: 1,
    },
    -0.13,
  );
}

function manners(d: Stage) {
  const { c, t, sway, hop } = d;
  chalk(d);
  const [start, text] = d.caption;
  const dt = t - start;
  const big = t >= 73.66 && t < 75.81;
  const finale = t >= 77.51;
  if (big || finale) streaks(c, t, 800, 523, '#fffcd12f');
  const a = t - 71.62;
  const k = bounce(a, 0.44);
  const suit = t < 77.53;
  const roll = sin(a * 4.1);
  const high = t < 75.81 ? 0 : t < 76.68 ? -68 : t < 77.51 ? 84 : 0;
  const wide = t >= 78.35;
  const ly = (wide ? 528 : 476) - 33 * hop + high * 0.69,
    fy = 545 - 46 * hop - high;
  const firstX = 418 + 24 * roll,
    secondX = 1135 - 36 * roll;
  d.lead(firstX, ly, wide ? 2.13 : 1.32, {
    mood: wide ? 'laugh' : big ? 'wink' : suit ? 'proud' : 'stare',
    gesture: wide ? 'rice' : big ? 'paw' : 'proud',
    tilt: roll * 0.075,
    turn: 0.09,
    cat: !suit,
    talk: 1,
  });
  d.buddy(
    secondX,
    fy,
    wide ? 2.06 : 1.69,
    wide ? 'joy' : t < 72.8 ? 'flat' : suit ? 'grit' : 'shock',
    -0.038 * roll,
    false,
    wide,
    !suit,
  );
  const lift = smooth(77.5, 77.94, t);
  if (lift < 1) {
    d.prop('hat', firstX - 20, ly - 134 - 423 * lift, k, 0.14 + 2.5 * lift, 510, 0.03, 0.06);
    d.prop('smallHat', secondX - 29, fy - 107 - 507 * lift, k * 0.91, -0.095 - 2.2 * lift, 1069, -0.12, 0.07);
    if (t >= 73.66 && t < 75.81) d.prop('glasses', firstX, ly + 19, 1.28, roll * 0.075, 720);
  }
  const size = text.length > 6 ? 97 : 128;
  const n = bounce(dt + 0.067, 0.29);
  d.front(() => {
    if (t < 78.35) {
      word(c, text, 800, 163, size * n, { outline: 2.5, depth: 12, rotation: -0.035, ink: '#265699' });
    } else {
      word(c, '一模一样', 800, 160, 142 * n, { depth: 14, rotation: -0.043, outline: 3 });
      word(c, '=', 804, 522, 155 * n, { depth: 9, rotation: -0.11 });
    }
    if (!big && t < 77.5) {
      for (const x of [209, 1288]) shine(c, x, 346 + 31 * sway, 30 + 11 * hop, '#ffed7a');
    } else if (big) {
      note(c, 744, 424, 77, -0.32 + 0.23 * sway, navy);
      paw(c, 815, 530, 88, 0.36, '#ffea8a');
    }
  });
  if (t > 78.93) d.front(() => fade(c, clamp((t - 78.93) / 0.22), 0, 0, 1600, 900, '#101e41'));
}

export function comparison(d: Stage) {
  if (d.t < 65.14) run(d);
  else if (d.t < 71.62) snacks(d);
  else manners(d);
}
