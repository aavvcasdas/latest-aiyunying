// 冷开场：画在「观众屏幕」上的裂纹与喊话（没有音乐的 5.4 秒）
import { TAU, back, clamp, hash, hr, ss } from "./core";

/** 五次砸屏的时刻（歌曲时间，音乐从 0 开始） */
export const KNOCKS = [-5.28, -4.5, -1.95, -1.58, -1.22];
export const BREAK = -0.8;
const HIT: [number, number][] = [[0.27, 0.24], [0.29, 0.27], [0.24, 0.52], [0.63, 0.34], [0.4, 0.66]];
export const knockPulse = (t: number, k = 9) => KNOCKS.reduce((a, h) => a + (t >= h ? Math.exp(-(t - h) * k) : 0), 0);

function crack(g: CanvasRenderingContext2D, i: number, age: number, W: number, H: number) {
  const [hx, hy] = HIT[i], x = hx * W, y = hy * H, R = H * [0.2, 0.3, 0.42, 0.5, 1.1][i], grow = clamp(age / 0.07);
  const n = [9, 11, 12, 13, 17][i];
  const ray = (k: number, r: number) => {
    const a = (k / n) * TAU + hr(i * 31 + k, -0.2, 0.2) + Math.sin(r * 5 + k * 2.1) * 0.07;
    const m = R * r * hr(i * 17 + k, 0.55, 1.15) * grow;
    return [x + Math.cos(a) * m, y + Math.sin(a) * m] as const;
  };
  const path = () => {
    g.beginPath();
    for (let k = 0; k < n; k++) { g.moveTo(x, y); for (let s = 1; s <= 7; s++) g.lineTo(...ray(k, s / 7)); }
    for (let c = 0; c < 4; c++) for (let k = 0; k < n; k++) if (hash(i * 7 + c * 13 + k) > 0.3) { const r = 0.14 + c * 0.17 + hash(c + k * 3) * 0.05; g.moveTo(...ray(k, r)); g.lineTo(...ray((k + 1) % n, r + 0.03)); }
  };
  g.save(); g.lineJoin = "round";
  g.translate(H * 0.003, H * 0.004); path(); g.strokeStyle = "rgba(8,12,40,.6)"; g.lineWidth = H * 0.006; g.stroke();
  g.translate(-H * 0.003, -H * 0.004); path(); g.strokeStyle = "rgba(236,246,255,.8)"; g.lineWidth = H * 0.0026; g.stroke();
  const r = g.createRadialGradient(x, y, 0, x, y, H * 0.07); r.addColorStop(0, "rgba(255,255,255,.8)"); r.addColorStop(1, "rgba(220,238,255,0)");
  g.fillStyle = r; g.fillRect(x - H * 0.08, y - H * 0.08, H * 0.16, H * 0.16);
  g.restore();
}

function shout(g: CanvasRenderingContext2D, s: string, t: number, a: number, b: number, x: number, y: number, sz: number, step: number, W: number, H: number) {
  if (t < a || t > b + 0.2) return;
  const out = 1 - ss(b, b + 0.2, t), px = sz * H;
  g.save(); g.translate(x * W, y * H); g.rotate(-0.06);
  g.font = `${px}px MVKuai`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  [...s].forEach((c, i) => {
    const q = (t - a - i * step) / 0.16; if (q <= 0) return;
    const e = 1 + (1 - back(q)) * 0.9, j = knockPulse(t, 12) * H * 0.008;
    g.save(); g.translate((i - (s.length - 1) / 2) * px * 0.9 + Math.sin(t * 91 + i) * j, hr(i, -0.06, 0.06) * px + Math.cos(t * 83 + i) * j);
    g.rotate(hr(i * 3, -0.09, 0.09)); g.scale(e, e); g.globalAlpha = clamp(q * 2) * out;
    g.lineWidth = px * 0.15; g.strokeStyle = "rgba(10,16,56,.88)"; g.strokeText(c, 0, 0);
    g.lineWidth = px * 0.04; g.strokeStyle = g.fillStyle = "#fffdf4"; g.strokeText(c, 0, 0); g.fillText(c, 0, 0);
    g.restore();
  });
  g.restore();
}

export function drawOpening(g: CanvasRenderingContext2D, t: number, W: number, H: number) {
  if (t > BREAK + 0.03) return false;
  KNOCKS.forEach((h, i) => { if (t >= h) crack(g, i, t - h, W, H); });
  shout(g, "喂！", t, -5.2, -4.55, 0.78, 0.3, 0.2, 0.05, W, H);
  shout(g, "看得见我吗？", t, -4.45, -3.2, 0.74, 0.8, 0.11, 0.075, W, H);
  shout(g, "别划走！", t, -2.3, -0.9, 0.75, 0.79, 0.16, 0.09, W, H);
  return true;
}
