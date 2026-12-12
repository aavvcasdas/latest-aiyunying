import * as T from 'three';
import { abs, cos, PI, sin, TAU } from './clay';
import { makeWhale, type Performance } from './whale';
import { makeFish, type FishMood } from './benyu';
import { builders, type Prop } from './props';
import { field, type Ctx, type Theme } from './graphics';
import { beat, lineAt } from './lyrics';

export function place(obj: T.Object3D, x: number, y: number, s: number, angle = 0, z = 0, turn = 0, pitch = 0) {
  obj.visible = s > 0;
  obj.scale.setScalar(s);
  obj.position.set(x, 900 - y, z);
  obj.rotation.set(pitch, turn, angle, 'ZXY');
  return obj;
}

// All poses are evaluated from absolute song time. A seek to a frame has no
// dependency on the previous shot, even if the user scrubs backwards.
export class Stage {
  readonly whale: ReturnType<typeof makeWhale>;
  readonly fish: ReturnType<typeof makeFish>;
  private props = new Map<Prop, T.Group>();
  t = 0;
  b = 0;
  hop = 0;
  sway = 0;
  blow = 0;
  caption = lineAt(0);
  after: (() => void)[] = [];
  constructor(
    readonly c: Ctx,
    readonly root: T.Group,
  ) {
    this.whale = makeWhale(root);
    this.fish = makeFish(root);
  }

  start(t: number) {
    this.t = t;
    this.b = (t - 0.18) / beat;
    this.sway = sin(PI * this.b);
    this.hop = 0.5 - 0.5 * cos(TAU * this.b);
    this.blow = abs(sin(PI * this.b * 2));
    this.caption = lineAt(t);
    this.after.length = 0;
    for (const object of this.root.children) object.visible = false;
  }

  background(theme: Theme) {
    field(this.c, 1600, 900, theme);
  }

  lead(x: number, y: number, size: number, p: Performance = {}, angle = 0, turn = 0, z = 0) {
    place(this.whale.root, x, y, size, angle, z, turn);
    this.whale.act(this.t, this.b, { talk: this.caption[1] ? this.blow : 0, ...p });
  }

  buddy(
    x: number,
    y: number,
    size: number,
    mood: FishMood = 'smile',
    angle = 0,
    flip = false,
    rice = false,
    cat = false,
    spout = false,
    z = 660,
  ) {
    place(this.fish.root, x, y, size, angle, z);
    this.fish.act(this.t, mood, flip, rice, cat, spout);
  }

  prop(id: Prop, x: number, y: number, size: number, angle = 0, z = 750, turn = 0, pitch = 0) {
    let g = this.props.get(id);
    if (!g) {
      g = builders[id]();
      this.root.add(g);
      this.props.set(id, g);
    }
    return place(g, x, y, size, angle, z, turn, pitch);
  }

  front(paint: () => void) {
    this.after.push(paint);
  }
}
