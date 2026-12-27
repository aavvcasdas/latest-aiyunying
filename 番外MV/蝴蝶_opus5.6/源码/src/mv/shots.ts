import { V, clamp, easeIO, easeOut, hash, hr, lerp, ss } from "./core";
import type { Shot } from "./film";
import { dust, look, petals } from "./util";
import { INTRO_SHOTS } from "./shotsIntro";
import { DAY, fh, field, fieldAt, shotsA } from "./shotsA";
import { shotsB } from "./shotsB";

const lane = (z: number) => Math.sin(z * 0.2) * 0.8;

/** 结尾：不合书、不回到开头——两人一路奔跑、起跳、张开翅膀，飞向蓝天 */
const ENDING: Shot = {
  id: "飞向蓝天", a: shotsB[shotsB.length - 1].a, tr: ["fly", 0.8], scene: () => field().env.scene,
  draw: ({ t, lt, cam, p }) => {
    const s = fieldAt(t, { ...DAY, sun: [0.1, 0.34, -0.9], lit: 0xfff6e4, rimK: 0.8, low: 0xfff0cc, cover: 0.46 });
    s.man.root.visible = s.qing.root.visible = s.pt.pts.visible = s.sw.g.visible = s.wish.pts.visible = true;
    const T = 1.9, fly = clamp((lt - T) / 4.2), z = 2.5 - lt * 2.9 - fly * fly * 9, x = lane(z) * (1 - fly), g = fh(x, z), lift = fly * fly * 15 + 1.1 * easeOut(clamp((lt - T) / 0.7));
    ([[s.man, -0.62, 0], [s.qing, 0.62, 0.5]] as const).forEach(([c, dx, ph]) => {
      if (lt < T) c.run(t, lt * 3.2 + ph, 0.95).dir("back"); else c.jump(t, 0.5).dir("back");
      c.at(x + dx * (1 + 0.75 * ss(T - 0.3, T + 0.5, lt)), (lt < T ? g : Math.max(g, fh(x, 2.5 - T * 2.9)) + lift - 0.6 * ss(T, T + 0.2, lt)) + Math.sin(t * 2.2 + dx) * 0.12 * fly, z, Math.PI);
      c.root.rotation.z = lt < T ? 0 : Math.sin(t * 1.6 + dx) * 0.07 - dx * 0.12;
      const w = ss(T - 0.1, T + 0.35, lt); c.wings.visible = w > 0; c.wings.scale.setScalar(Math.max(0.01, w)); c.wings.position.set(0, 1.15, 0.1); c.fx(t * 1.3, 1.5);
      c.shadow.visible = lt < T;
    });
    const py = g + (lt < T ? 0 : lift);
    for (let i = 0; i < 60; i++) { const q = clamp((lt - T + 0.3 - hash(i) * 0.6) / 3.5), a = i * 2.4, r = 0.8 + q * hr(i, 1, 6); s.sw.set(i, V(x + Math.sin(a + t * 0.6) * r, lerp(g + 0.5, py + hr(i + 4, -2.5, 2), easeIO(q)), z + Math.cos(a + t * 0.6) * r * 0.6 - 0.8), 0.24, a, t); } s.sw.flush();
    petals(s.pt, t, V(x, g + 2, z), [14, 7, 11], 0.13, [0xffffff, 0xffd0dc, 0xffe48a], 0.5, 1.4);
    dust(s.wish, t, V(x, py + 0.8, z), [5, 4, 5], 0.16, [0xffe8a0, 0xffffff], 0.8, 0.4);
    const cz = Math.max(z + 4.6, -4.2), cy = fh(lane(cz), cz) + lerp(1.15, 2.7, ss(0.3, 3.4, lt));
    look(cam, [lane(cz) * 0.9, cy, cz], [x * 0.8, lerp(g + 1.25, py + 0.9, ss(T - 0.2, T + 1.2, lt)), z - 1.5], lerp(48, 42, fly), 0.03 * Math.sin(lt * 0.9), t, 0.02);
    p.bloom = 0.48; p.warm = 0.12; p.vig = 0.32; p.sat = 1.1; p.dark = ss(5.55, 6.1, lt);
  },
};

// 正片镜头全部回到原本的歌词 / 拍点位置
export const buildShots = (): Shot[] => [
  ...INTRO_SHOTS,
  { ...shotsA[2], tr: ["fly", 0.7] },
  ...shotsA.slice(3),
  ...shotsB.slice(0, -1),
  ENDING,
];
