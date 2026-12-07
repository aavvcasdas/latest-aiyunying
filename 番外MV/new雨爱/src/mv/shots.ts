import type { Shot } from './types';
import { SHOTS_A } from './shotsA';
import { SHOTS_B } from './shotsB';

export const SHOTS: Shot[] = [...SHOTS_A, ...SHOTS_B].sort((a, b) => a.t0 - b.t0);
