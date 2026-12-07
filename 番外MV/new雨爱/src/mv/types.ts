import type { World } from './world';
import type { Sticker } from './overlay';

export interface Shot {
  id: string;
  t0: number;
  run: (w: World, lt: number, dur: number, t: number) => void;
  st?: Sticker[];
}
