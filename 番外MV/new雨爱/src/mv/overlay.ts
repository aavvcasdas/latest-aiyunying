import type { CastId } from './rig';

export type StickerKind = 'tag' | 'toast' | 'bubble' | 'big' | 'stamp' | 'ui' | 'caption' | 'title' | 'frame' | 'count';

export interface Sticker {
  k: StickerKind;
  html: string | ((lt: number) => string);
  a: number;
  b: number;
  /** 跟随某个角色的头顶 */
  on?: CastId;
  /** 世界坐标 */
  at?: [number, number, number];
  /** 屏幕百分比坐标 */
  xy?: [number, number];
  dx?: number;
  dy?: number;
  rot?: number;
  s?: number;
}

/** 把「镜头里的字」做成 DOM 贴纸，每帧由导演层定位 */
export class Overlay {
  private nodes = new Map<string, { el: HTMLElement; inner: HTMLElement; html: string }>();
  constructor(private root: HTMLElement) {}

  clear() {
    this.nodes.forEach((n) => n.el.remove());
    this.nodes.clear();
  }

  frame(shot: number, lt: number, list: Sticker[], project: (s: Sticker) => [number, number] | null) {
    const alive = new Set<string>();
    list.forEach((s, i) => {
      if (lt < s.a || lt >= s.b) return;
      const pos = s.xy ? s.xy : project(s);
      if (!pos) return;
      const id = `${shot}:${i}`;
      alive.add(id);
      let n = this.nodes.get(id);
      if (!n) {
        const el = document.createElement('div');
        el.className = `mv-label mv-${s.k}`;
        const inner = document.createElement('div');
        inner.className = 'mv-in';
        el.appendChild(inner);
        this.root.appendChild(el);
        n = { el, inner, html: '' };
        this.nodes.set(id, n);
      }
      const html = typeof s.html === 'function' ? s.html(lt - s.a) : s.html;
      if (html !== n.html) {
        n.inner.innerHTML = html;
        n.html = html;
      }
      n.el.style.left = `${pos[0] + (s.dx ?? 0)}%`;
      n.el.style.top = `${pos[1] + (s.dy ?? 0)}%`;
      n.el.style.setProperty('--r', `${s.rot ?? 0}deg`);
      n.el.style.setProperty('--s', `${s.s ?? 1}`);
      const out = s.b - lt < 0.14 ? Math.max(0, (s.b - lt) / 0.14) : 1;
      n.el.style.opacity = String(out);
    });
    this.nodes.forEach((n, id) => {
      if (!alive.has(id)) {
        n.el.remove();
        this.nodes.delete(id);
      }
    });
  }
}
