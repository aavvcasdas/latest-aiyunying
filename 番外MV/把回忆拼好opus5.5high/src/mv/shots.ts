import { SHOTS_A } from './shotsA';
import { SHOTS_B } from './shotsB';
import { SHOTS_C } from './shotsC';
import type { Shot } from './helpers';
import { LINES, DURATION } from './lyrics';
export type { Shot };
export { buildProps } from './helpers';

/** 镜头起点对齐到指定句子的第一个字（提前 0.12 s 切），终点 = 下一镜起点 */
const all: Shot[] = [...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
for (const s of all) if (s.li !== undefined) s.t0 = Math.max(0, LINES[s.li].ct[0] - 0.12 + (s.lead ?? 0));
all.sort((a, b) => a.t0 - b.t0);
all[0].t0 = 0;
all.forEach((s, i) => { s.t1 = i + 1 < all.length ? all[i + 1].t0 : DURATION; });
export const SHOTS = all;
