import * as T from 'three';
import { disposeModel, group } from './clay';
import { coverInk, navy, word, type Ctx } from './graphics';
import { coverLayout } from './poster';
import { stageSong } from './score';
import { place, Stage } from './stage';

export { DURATION } from './lyrics';
export { fontsReady } from './poster';

export class Film {
  readonly ctx: Ctx;
  readonly scene = new T.Scene();
  readonly stage = group(this.scene);
  readonly camera = new T.OrthographicCamera(0, 1600, 900, 0, 1, 8000);
  readonly renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  readonly director: Stage;
  get whale() {
    return this.director.whale;
  }
  get fish() {
    return this.director.fish;
  }
  private ratio = 1;

  constructor(readonly canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d', { alpha: false })!;
    this.director = new Stage(this.ctx, this.stage);
    this.renderer.setClearColor(0, 0);
    this.renderer.sortObjects = false;
    this.camera.position.z = 4000;
  }

  resize(width: number, height: number) {
    if (width === this.canvas.width && height === this.canvas.height && this.renderer.domElement.width === width)
      return;
    this.canvas.width = width;
    this.canvas.height = height;
    this.renderer.setSize(width, height, false);
    this.ratio = width / height;
  }

  private frame(w: number, h: number, dx = 0, dy = 0) {
    const zoom = this.canvas.width / w;
    this.ctx.setTransform(zoom, 0, 0, zoom, dx * zoom, dy * zoom);
    this.camera.right = w;
    this.camera.top = h;
    this.camera.updateProjectionMatrix();
    this.stage.position.set(dx, h - 900 - dy, 0);
  }

  private models() {
    this.renderer.render(this.scene, this.camera);
    this.ctx.save();
    this.ctx.resetTransform();
    this.ctx.drawImage(this.renderer.domElement, 0, 0);
    this.ctx.restore();
  }

  cover(t: number) {
    this.director.start(t);
    const { w, h, titleX, titleY, vertical, size, whale, fish } = coverLayout(this.ratio, t);
    this.frame(w, h);
    coverInk(this.ctx, w, h, t, titleX, titleY, size, vertical);
    place(this.whale.root, whale.x, whale.y, whale.size, whale.rotation);
    this.whale.act(t, t * 0.61, { mood: 'wink', gesture: 'pounce', tilt: 0.12, turn: -0.15, nod: -0.028 });
    place(this.fish.root, fish.x, fish.y, fish.size, fish.rotation, 750);
    this.fish.act(t, 'smile', true, true);
    this.models();
  }

  seek(time: number, captions = false) {
    const c = this.ctx,
      d = this.director;
    const w = Math.max(this.ratio * 900, 1600),
      h = w / this.ratio;
    this.frame(w, h, (w - 1600) / 2, (h - 900) / 2);
    c.save();
    if (Math.abs(this.ratio - 16 / 9) > 0.001) {
      c.fillStyle = '#0f142c';
      c.fillRect(-w, -h, 3 * w, 3 * h);
      c.beginPath();
      c.rect(0, 0, 1600, 900);
      c.clip();
    }
    d.start(time);
    stageSong(d);
    this.models();
    for (const paint of d.after) paint();
    if (captions && d.caption[1]) {
      const [, vocal, translation, reading] = d.caption;
      if (reading) word(c, reading, 800, 787, 28, { stroke: navy, outline: 7 });
      word(c, translation ? `${vocal}   ${translation}` : vocal, 800, 838, 49, { outline: 10, stroke: navy });
    }
    c.restore();
  }

  dispose() {
    disposeModel(this.scene);
    this.renderer.dispose();
  }
}
