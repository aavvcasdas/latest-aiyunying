import * as THREE from "three";
import { LINES, LALA, type Line } from "./lyrics";
import { bar, BEAT } from "./timing";
import { backOut, clamp, easeOut, elasticOut, part, smooth, sp } from "./math";
import { FONT_BRUSH, FONT_CN, FONT_JP } from "./gfx";

const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const FS = `uniform sampler2D tA, tB; uniform float uProg, uAlpha, uReveal, uGlow; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec4 a = texture2D(tA, vUv);
  vec4 b = texture2D(tB, vUv);
  float k = smoothstep(uProg-0.004, uProg+0.004, vUv.x);
  vec4 c = mix(b, a, k);
  c.rgb += uGlow * exp(-abs(vUv.x-uProg)*60.0) * step(0.001,uProg) * step(uProg,0.999) * vec3(1.0,0.85,0.5) * c.a;
  if(uReveal < 1.0){
    float n = h(floor(vUv*vec2(160.0,40.0)))*0.05 + sin(vUv.y*23.0)*0.02;
    c.a *= 1.0 - smoothstep(uReveal*1.15-0.08, uReveal*1.15, vUv.x + n);
  }
  gl_FragColor = vec4(c.rgb, c.a*uAlpha);
}`;

type TextStyle = {
  font: string;
  size: number;
  fill: string | string[];
  stroke?: string;
  sw?: number;
  stroke2?: string;
  sw2?: number;
  shadow?: string;
  spacing?: number;
  vertical?: boolean;
};

function renderText(text: string, s: TextStyle) {
  const pad = Math.ceil((s.sw2 ?? s.sw ?? 0) + 24);
  const probe = document.createElement("canvas").getContext("2d")!;
  probe.font = `${s.size}px ${s.font}`;
  const chars = [...text];
  const sp_ = s.spacing ?? 0;
  const widths = chars.map((c) => probe.measureText(c).width + sp_);
  const total = widths.reduce((a, b) => a + b, 0);
  const c = document.createElement("canvas");
  c.width = Math.ceil((s.vertical ? s.size * 1.2 : total) + pad * 2);
  c.height = Math.ceil((s.vertical ? chars.length * s.size * 1.08 : s.size * 1.3) + pad * 2);
  const g = c.getContext("2d")!;
  g.font = `${s.size}px ${s.font}`;
  g.textBaseline = "middle";
  g.textAlign = "center";
  g.lineJoin = "round";
  const pos: [number, number][] = [];
  let x = pad;
  chars.forEach((_, i) => {
    if (s.vertical) pos.push([c.width / 2, pad + s.size * 0.56 + i * s.size * 1.08]);
    else {
      pos.push([x + widths[i] / 2, c.height / 2]);
      x += widths[i];
    }
  });
  const each = (f: (ch: string, x: number, y: number) => void) => chars.forEach((ch, i) => f(ch, pos[i][0], pos[i][1]));
  if (s.stroke2) {
    g.strokeStyle = s.stroke2;
    g.lineWidth = s.sw2!;
    g.shadowColor = s.shadow ?? "transparent";
    g.shadowBlur = 16;
    g.shadowOffsetY = 5;
    each((ch, px, py) => g.strokeText(ch, px, py));
    g.shadowColor = "transparent";
  }
  if (s.stroke) {
    g.strokeStyle = s.stroke;
    g.lineWidth = s.sw!;
    if (!s.stroke2 && s.shadow) {
      g.shadowColor = s.shadow;
      g.shadowBlur = 14;
      g.shadowOffsetY = 4;
    }
    each((ch, px, py) => g.strokeText(ch, px, py));
    g.shadowColor = "transparent";
  }
  if (Array.isArray(s.fill)) {
    const gr = g.createLinearGradient(0, c.height / 2 - s.size / 2, 0, c.height / 2 + s.size / 2);
    s.fill.forEach((col, i) => gr.addColorStop(i / (s.fill.length - 1), col));
    g.fillStyle = gr;
  } else g.fillStyle = s.fill;
  each((ch, px, py) => g.fillText(ch, px, py));
  return { canvas: c, pad, widths, total };
}

function tex(c: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(c);
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

class Item {
  mesh: THREE.Mesh;
  u: { [k: string]: THREE.IUniform };
  w: number;
  h: number;
  constructor(a: THREE.Texture, b: THREE.Texture, w: number, h: number) {
    this.w = w;
    this.h = h;
    this.u = { tA: { value: a }, tB: { value: b }, uProg: { value: 0 }, uAlpha: { value: 1 }, uReveal: { value: 1 }, uGlow: { value: 0 } };
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false }));
    this.mesh.visible = false;
  }
  show(x: number, y: number, o: { alpha?: number; scale?: number; rot?: number; prog?: number; reveal?: number; glow?: number; order?: number } = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.001) return;
    this.mesh.visible = true;
    this.mesh.position.set(x, y, 0);
    this.mesh.scale.setScalar(o.scale ?? 1);
    this.mesh.rotation.z = o.rot ?? 0;
    this.u.uAlpha.value = a;
    this.u.uProg.value = o.prog ?? 0;
    this.u.uReveal.value = o.reveal ?? 1;
    this.u.uGlow.value = o.glow ?? 0;
    this.mesh.renderOrder = o.order ?? 1;
  }
}

const SUB: Record<Line["style"], { base: TextStyle; hi: string | string[] }> = {
  verse: { base: { font: FONT_JP, size: 62, fill: "#ffffff", stroke: "rgba(42,28,62,0.92)", sw: 11, shadow: "rgba(0,0,0,0.45)", spacing: 2 }, hi: ["#fff3c4", "#ffc36b"] },
  night: { base: { font: FONT_JP, size: 60, fill: "#e4e9ff", stroke: "rgba(10,10,32,0.92)", sw: 11, shadow: "rgba(0,0,0,0.5)", spacing: 3 }, hi: ["#d8f4ff", "#8fc4ff"] },
  fest: { base: { font: FONT_JP, size: 68, fill: "#fffaf0", stroke: "#7c1f36", sw: 14, stroke2: "#fff1d6", sw2: 21, shadow: "rgba(30,0,20,0.55)", spacing: 2 }, hi: ["#fff6a8", "#ffb12a"] },
  gold: { base: { font: FONT_JP, size: 66, fill: "#ffffff", stroke: "#7a360c", sw: 14, stroke2: "rgba(52,20,6,0.6)", sw2: 22, shadow: "rgba(90,40,0,0.5)", spacing: 3 }, hi: ["#fff7c2", "#ffc21a"] },
};

export type WordStyle = TextStyle;
export type WordAnim = "pop" | "slam" | "rise" | "brush" | "drop" | "fade";

export class Overlay {
  scene = new THREE.Scene();
  camera = new THREE.OrthographicCamera(0, 1920, 1080, 0, -10, 10);
  private lines: { jp: Item; cn: Item; bounds: number[]; line: Line; pad: number; total: number }[] = [];
  private words = new Map<string, Item>();
  private lala: Item[][] = [];
  private lalaCn: Item;
  private divider: THREE.Mesh;

  constructor() {
    for (const line of LINES) {
      const st = SUB[line.style];
      const text = line.segs.map((s) => s[0]).join("");
      const base = renderText(text, st.base);
      const hi = renderText(text, { ...st.base, fill: st.hi });
      const jp = new Item(tex(base.canvas), tex(hi.canvas), base.canvas.width, base.canvas.height);
      const cnR = renderText(line.cn, { font: FONT_CN, size: 42, fill: "#fff6e6", stroke: "rgba(28,14,36,0.95)", sw: 10, shadow: "rgba(0,0,0,0.45)", spacing: 3 });
      const cn = new Item(tex(cnR.canvas), tex(cnR.canvas), cnR.canvas.width, cnR.canvas.height);
      // 逐段边界
      const bounds = [base.pad];
      let ci = 0;
      let x = base.pad;
      for (const [seg] of line.segs) {
        for (let k = 0; k < [...seg].length; k++) x += base.widths[ci++];
        bounds.push(x);
      }
      this.lines.push({ jp, cn, bounds: bounds.map((b) => b / base.canvas.width), line, pad: base.pad, total: base.total });
      this.scene.add(jp.mesh, cn.mesh);
    }
    const lalaStyle: TextStyle = { font: FONT_JP, size: 84, fill: "#fffdf4", stroke: "#c2416b", sw: 13, stroke2: "#fff", sw2: 20, shadow: "rgba(60,0,40,0.45)" };
    for (const L of LALA) {
      const row: Item[] = [];
      for (let i = 0; i < L.n; i++) {
        const col = ["#fff6a0", "#ffd0e0", "#c8f4ff", "#d8ffc4", "#ffd9a8"][i % 5];
        const r = renderText("la", { ...lalaStyle, fill: col });
        const it = new Item(tex(r.canvas), tex(r.canvas), r.canvas.width, r.canvas.height);
        row.push(it);
        this.scene.add(it.mesh);
      }
      this.lala.push(row);
    }
    const c = renderText("啦啦啦啦啦啦啦啦啦啦", { font: FONT_CN, size: 34, fill: "#fff4e0", stroke: "rgba(80,20,60,0.85)", sw: 8, spacing: 4 });
    this.lalaCn = new Item(tex(c.canvas), tex(c.canvas), c.canvas.width, c.canvas.height);
    this.scene.add(this.lalaCn.mesh);
    this.divider = new THREE.Mesh(new THREE.PlaneGeometry(16, 1300), new THREE.MeshBasicMaterial({ color: "#ffffff", depthTest: false }));
    this.divider.visible = false;
    this.scene.add(this.divider);
  }

  reset() {
    this.scene.children.forEach((c) => (c.visible = false));
  }

  split(x: number, rot = 0.06) {
    this.divider.visible = true;
    this.divider.position.set(x, 540, 0);
    this.divider.rotation.z = rot;
    this.divider.renderOrder = 0;
  }

  subtitles(t: number) {
    for (let i = 0; i < this.lines.length; i++) {
      const { jp, cn, bounds, line } = this.lines[i];
      const next = this.lines[i + 1]?.line.a ?? 1e9;
      const inT = line.a - 0.18;
      const outT = Math.min(line.b + 0.35, next - 0.02);
      if (t < inT || t > outT) continue;
      const appear = sp(t, inT, inT + 0.22);
      const fade = appear * (1 - sp(t, outT - 0.14, outT));
      let prog = 0;
      for (let k = 0; k < line.segs.length; k++) {
        const s0 = line.segs[k][1];
        const s1 = k + 1 < line.segs.length ? line.segs[k + 1][1] : Math.min(line.b, s0 + 1.4);
        if (t >= s0) prog = bounds[k] + (bounds[k + 1] - bounds[k]) * clamp((t - s0) / Math.max(0.05, s1 - s0));
      }
      const scale = Math.min(1, 1700 / jp.w) * (0.94 + 0.06 * backOut(part(t, inT, inT + 0.3)));
      const y = 148 - (1 - easeOut(part(t, inT, inT + 0.25))) * 16;
      jp.show(960, y, { alpha: fade, prog, scale, glow: 0.7, order: 5 });
      cn.show(960, y - 80, { alpha: fade, order: 5 });
    }
  }

  lalaLines(t: number) {
    for (let r = 0; r < LALA.length; r++) {
      const L = LALA[r];
      const a = bar(L.bar);
      const b = bar(L.bar + 1);
      if (t < a - 0.05 || t > b - 0.02) continue;
      const row = this.lala[r];
      const step = Math.min(BEAT / 2, (b - a - 0.25) / L.n);
      const gap = 140;
      const x0 = 960 - ((L.n - 1) * gap) / 2;
      const out = 1 - sp(t, b - 0.14, b - 0.02);
      row.forEach((it, i) => {
        const t0 = a + i * step;
        const k = part(t, t0, t0 + 0.35);
        if (k <= 0) return;
        const hop = Math.abs(Math.sin(Math.max(0, t - t0) * (Math.PI / BEAT))) * 18 * (1 - clamp((t - t0) / 1.4));
        it.show(x0 + i * gap, 158 + hop + (r % 2 ? 6 : 0), { alpha: out * smooth(k * 3), scale: 0.4 + 0.6 * elasticOut(k), rot: Math.sin(i * 2.3 + r) * 0.12, order: 5 });
      });
      this.lalaCn.show(960, 66, { alpha: out * sp(t, a, a + 0.2) });
    }
  }

  private get(key: string, text: string, style: TextStyle) {
    let it = this.words.get(key);
    if (!it) {
      const r = renderText(text, style);
      const tx = tex(r.canvas);
      it = new Item(tx, tx, r.canvas.width, r.canvas.height);
      this.words.set(key, it);
      this.scene.add(it.mesh);
    }
    return it;
  }
  /** 预生成，避免播放中卡顿 */
  prewarm(key: string, text: string, style: TextStyle) {
    this.get(key, text, style);
  }

  word(
    t: number,
    t0: number,
    t1: number,
    text: string,
    style: TextStyle,
    o: { x: number; y: number; anim?: WordAnim; rot?: number; scale?: number; drift?: number; key?: string },
  ) {
    if (t < t0 || t > t1) return;
    const it = this.get(o.key ?? `${text}|${style.size}|${style.fill}`, text, style);
    const anim = o.anim ?? "pop";
    const k = part(t, t0, t0 + 0.42);
    let scale = o.scale ?? 1;
    let alpha = 1 - sp(t, t1 - 0.22, t1);
    let y = o.y;
    let rot = o.rot ?? 0;
    let reveal = 1;
    if (anim === "pop") {
      scale *= 0.35 + 0.65 * elasticOut(k);
      alpha *= smooth(k * 5);
    } else if (anim === "slam") {
      const s = part(t, t0, t0 + 0.18);
      scale *= 2.6 - 1.6 * easeOut(s) + Math.sin(part(t, t0 + 0.18, t0 + 0.5) * Math.PI) * -0.07;
      alpha *= smooth(s * 2);
      rot += (1 - easeOut(s)) * 0.14;
    } else if (anim === "rise") {
      y -= (1 - easeOut(k)) * 70;
      alpha *= k;
    } else if (anim === "drop") {
      y += (1 - backOut(k)) * 160;
      alpha *= smooth(k * 4);
    } else if (anim === "brush") {
      reveal = part(t, t0, t0 + 1.1);
    } else alpha *= sp(t, t0, t0 + 0.6);
    scale *= 1 + (o.drift ?? 0.03) * part(t, t0, t1);
    it.show(o.x, y, { alpha, scale, rot, reveal, order: 3 });
  }
}

export const BRUSH = (size: number, fill: string | string[], stroke = "#1b1026", sw = size * 0.1, stroke2?: string): TextStyle => ({
  font: FONT_BRUSH,
  size,
  fill,
  stroke,
  sw,
  stroke2,
  sw2: stroke2 ? sw * 1.9 : undefined,
  shadow: "rgba(0,0,0,0.45)",
});
export const VBRUSH = (size: number, fill: string | string[], stroke = "#1b1026"): TextStyle => ({ ...BRUSH(size, fill, stroke), vertical: true });
export const POP = (size: number, fill: string | string[], stroke = "#7c1f36", stroke2 = "#fff"): TextStyle => ({
  font: FONT_JP,
  size,
  fill,
  stroke,
  sw: size * 0.14,
  stroke2,
  sw2: size * 0.24,
  shadow: "rgba(0,0,0,0.4)",
});
export const CN = (size: number, fill = "#fff4e0", stroke = "rgba(28,14,36,0.9)"): TextStyle => ({ font: FONT_CN, size, fill, stroke, sw: size * 0.22, shadow: "rgba(0,0,0,0.4)", spacing: size * 0.18 });
