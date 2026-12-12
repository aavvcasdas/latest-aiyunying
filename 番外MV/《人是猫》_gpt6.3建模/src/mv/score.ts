import { hook } from './hook';
import { hooks, returns } from './lyrics';
import { investigation } from './investigation';
import { comparison } from './comparison';
import { orbit } from './orbit';
import type { Stage } from './stage';

export function stageSong(d: Stage) {
  const t = d.t;
  if (t < 12.89) hook(d, 0);
  else if (t < hooks[1]) investigation(d);
  else if (t < returns[0]) hook(d, 1);
  else if (t < 79.14) comparison(d);
  else if (t < hooks[2]) orbit(d);
  else if (t < returns[1]) hook(d, 2);
  else orbit(d);
}
