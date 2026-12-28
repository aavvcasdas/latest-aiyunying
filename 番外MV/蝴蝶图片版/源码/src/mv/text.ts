import * as THREE from "three";
import { LYRIC, type Lyric } from "./lyrics";
import { eo, ss } from "./core/util";
import wenkai from "../assets/wenkai.woff2?inline";
import xiaowei from "../assets/xiaowei.woff2?inline";

export const F_BODY = `"MV Kai","LXGW WenKai","Kaiti SC","STKaiti","KaiTi","Noto Serif CJK SC",serif`;
export const F_TITLE = `"MV Title","MV Kai","Songti SC","STSong","Noto Serif CJK SC",serif`;

export async function loadFonts() {
  const add = async (n: string, url: string) => {
    try {
      const f = new FontFace(n, `url(${url})`);
      await f.load();
      document.fonts.add(f);
    } catch {
      /* system serif takes over */
    }
  };
  await Promise.all([add("MV Kai", wenkai), add("MV Title", xiaowei)]);
}

const VS = `varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;

/* ---------- the film title, hung in the sky behind the lighthouse ---------- */
let titleCanvas: HTMLCanvasElement | null = null;
let titleTex: THREE.CanvasTexture | null = null;
export function paintTitle() {
  if (!titleCanvas || !titleTex) return;
  const x = titleCanvas.getContext("2d")!;
  x.clearRect(0, 0, 2048, 900);
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillStyle = "#fff";
  x.font = `430px ${F_TITLE}`;
  ["瓶", "中", "夏"].forEach((c, i) => x.fillText(c, 1024 + (i - 1) * 600, 360));
  x.font = `78px ${F_BODY}`;
  const s = "SUMMER, KEPT IN GLASS";
  const w = [...s].map((c) => x.measureText(c).width + 20);
  let q = 1024 - w.reduce((a, b) => a + b, 0) / 2;
  x.textAlign = "left";
  [...s].forEach((c, i) => {
    x.fillText(c, q, 716);
    q += w[i];
  });
  x.fillRect(360, 640, 1328, 3);
  titleTex.needsUpdate = true;
}
export function titleMesh() {
  titleCanvas = document.createElement("canvas");
  titleCanvas.width = 2048;
  titleCanvas.height = 900;
  titleTex = new THREE.CanvasTexture(titleCanvas);
  titleTex.anisotropy = 4;
  paintTitle();
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(46, 46 * (900 / 2048)),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { tT: { value: titleTex }, uP: { value: 0 }, uO: { value: 0 } }, vertexShader: VS,
      fragmentShader: `varying vec2 vU;uniform sampler2D tT;uniform float uP,uO;void main(){float a=texture2D(tT,vU).a;float w=smoothstep(vU.x*.72,vU.x*.72+.28,uP);float g=0.;for(int i=0;i<24;i++){float t=float(i)*2.39996;float r=sqrt(float(i)/24.)*.024;g+=texture2D(tT,vU+vec2(cos(t),sin(t)*2.27)*r).a;}g/=24.;
 float e=exp(-abs(uP*1.28-.14-vU.x)*9.)*(1.-smoothstep(.85,1.,uP));float k=w*(1.-uO);vec3 c=mix(vec3(.30,.07,.16),vec3(1.5,1.36,1.14)*(1.+e*2.),a);gl_FragColor=vec4(c,max(a,smoothstep(0.,.8,g)*.52)*k);}`,
    }),
  );
  m.renderOrder = 3;
  return m;
}

/* ---------- small captions, all written for this film ---------- */
interface Cue {
  a: number;
  b: number;
  text: string;
  sub?: string;
  style: "center" | "tag" | "low" | "credit";
}
export const CUES: Cue[] = [
  { a: 2.3, b: 6.7, text: "很多个夏天以后", sub: "MANY SUMMERS LATER", style: "low" },
  { a: 39.9, b: 44.2, text: "第一瓶", sub: "黄昏", style: "tag" },
  { a: 99.2, b: 102.0, text: "第二瓶", sub: "烟火", style: "tag" },
  { a: 135.3, b: 138.0, text: "第三瓶", sub: "正午", style: "tag" },
  { a: 163.9, b: 166.6, text: "第四瓶", sub: "海光", style: "tag" },
  { a: 192.2, b: 195.2, text: "第五瓶", sub: "星屑", style: "tag" },
  { a: 206.5, b: 209.5, text: "第六瓶", sub: "雨", style: "tag" },
  { a: 235.4, b: 238.2, text: "第七瓶", sub: "黎明", style: "tag" },
  { a: 220.6, b: 224.1, text: "只要灯塔亮着，我就找得到回来的路。", style: "low" },
  { a: 267.9, b: 269.7, text: "又一年", style: "low" },
  { a: 269.9, b: 271.7, text: "又一年", style: "low" },
  { a: 271.9, b: 273.9, text: "又一年", style: "low" },
  { a: 291.5, b: 294.1, text: "把夏天，还给海。", style: "center" },
  { a: 334.6, b: 340.4, text: "今年夏天", style: "low" },
  { a: 341.6, b: 348.2, text: "瓶中夏", sub: "出演  小克 · 本鲸 · 哈吉米 · 龙娘 · 笨鱼", style: "credit" },
];

export interface Sub {
  a: number;
  b: number;
  jp: string;
  cn?: string;
}
/** the two tiers of one cue: first line big, the rest small */
const two = (text: string) => {
  const l = text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  return l.length > 1 ? { jp: l[0], cn: l.slice(1).join(" ") } : { jp: l[0] ?? "" };
};
/** the song's own lines, timed to the recording */
const fromLyric = (): Sub[] =>
  LYRIC.map((q: Lyric, i: number) => ({
    a: q.a,
    b: Math.min(LYRIC[i + 1]?.a ?? q.a + 4.6, q.a + 4.6) - 0.12,
    jp: q.jp,
    cn: q.cn,
  }));
/** user-supplied .lrc or .srt, which replaces the built-in lines */
export function parseSubs(src: string): Sub[] {
  const out: Sub[] = [];
  if (/-->/.test(src)) {
    const ts = (s: string) => {
      const m = s.trim().match(/(?:(\d+):)?(\d+):(\d+)[.,](\d+)/);
      return m ? (+(m[1] ?? 0) * 60 + +m[2]) * 60 + +m[3] + +("0." + m[4]) : 0;
    };
    for (const blk of src.replace(/\r/g, "").split(/\n\n+/)) {
      const l = blk.split("\n");
      const i = l.findIndex((x) => x.includes("-->"));
      if (i < 0) continue;
      const [a, b] = l[i].split("-->").map(ts);
      const text = l.slice(i + 1).join("\n").trim();
      if (text) out.push({ a, b, ...two(text) });
    }
  } else {
    const map = new Map<number, string[]>();
    for (const l of src.replace(/\r/g, "").split("\n")) {
      const tags = [...l.matchAll(/\[(\d+):(\d+)(?:[.:](\d+))?\]/g)];
      const text = l.replace(/\[[^\]]*\]/g, "").trim();
      for (const m of tags) {
        const t = +m[1] * 60 + +m[2] + (m[3] ? +("0." + m[3]) : 0);
        map.set(t, [...(map.get(t) ?? []), text]);
      }
    }
    const ks = [...map.keys()].sort((x, y) => x - y);
    ks.forEach((k, i) => {
      const text = map.get(k)!.filter(Boolean).join("\n");
      if (text) out.push({ a: k, b: Math.min(ks[i + 1] ?? k + 6, k + 9), ...two(text) });
    });
  }
  return out.sort((x, y) => x.a - y.a);
}

const FS = `varying vec2 vU;uniform sampler2D tT;uniform float uP,uO,uM;void main(){vec2 p=vU;float a=texture2D(tT,p).a;float g=0.;for(int i=0;i<8;i++){float t=float(i)*.785;g+=texture2D(tT,p+vec2(cos(t)*.006,sin(t)*.030)).a;}
 float w=smoothstep(vU.x*.6,vU.x*.6+.4,uP);float sh=g*.125;vec3 c=mix(vec3(.05,.03,.12),vec3(1.,.972,.93),clamp(a*1.6,0.,1.));gl_FragColor=vec4(c,max(a,sh*.42)*w*(1.-uO)*uM);}`;

class Card {
  mesh: THREE.Mesh;
  u = { tT: { value: null as any }, uP: { value: 0 }, uO: { value: 0 }, uM: { value: 1 } };
  key = "";
  private c = document.createElement("canvas");
  constructor(scene: THREE.Scene) {
    this.c.width = 1920;
    this.c.height = 384;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: this.u, vertexShader: VS, fragmentShader: FS }));
    this.mesh.visible = false;
    scene.add(this.mesh);
  }
  private spaced(x: CanvasRenderingContext2D, s: string, px: number, py: number, sp: number, al: "l" | "c") {
    const w = [...s].map((c) => x.measureText(c).width + sp);
    let q = al === "c" ? px - (w.reduce((a, b) => a + b, 0) - sp) / 2 : px;
    x.textAlign = "left";
    [...s].forEach((c, i) => {
      x.fillText(c, q, py);
      q += w[i];
    });
  }
  paint(key: string, cue: { text: string; sub?: string; style: string }) {
    if (this.key === key) return;
    this.key = key;
    const x = this.c.getContext("2d")!;
    x.clearRect(0, 0, 1920, 384);
    x.fillStyle = "#fff";
    x.textBaseline = "middle";
    if (cue.style === "tag") {
      x.font = `46px ${F_BODY}`;
      this.spaced(x, cue.text, 150, 120, 14, "l");
      x.fillRect(150, 162, 200, 2.5);
      x.font = `104px ${F_TITLE}`;
      this.spaced(x, cue.sub!, 146, 244, 22, "l");
    } else if (cue.style === "credit") {
      x.font = `128px ${F_TITLE}`;
      this.spaced(x, cue.text, 960, 130, 54, "c");
      x.font = `40px ${F_BODY}`;
      this.spaced(x, cue.sub!, 960, 280, 6, "c");
    } else if (cue.style === "ly") {
      const wrap = (t: string, px: number) => {
        x.font = `${px}px ${F_BODY}`;
        const out: string[] = [];
        let cur = "";
        for (const ch of t) {
          if (cur && x.measureText(cur + ch).width > 1690) {
            out.push(cur);
            cur = ch;
          } else cur += ch;
        }
        if (cur) out.push(cur);
        return out.slice(0, 2);
      };
      wrap(cue.text, 54).forEach((q, i) => {
        x.font = `54px ${F_BODY}`;
        this.spaced(x, q, 960, 104 + i * 66, 4, "c");
      });
      if (cue.sub)
        wrap(cue.sub, 34).forEach((q, i) => {
          x.font = `34px ${F_BODY}`;
          x.globalAlpha = 0.82;
          this.spaced(x, q, 960, 262 + i * 44, 3, "c");
          x.globalAlpha = 1;
        });
    } else {
      x.font = `${cue.style === "center" ? 72 : 60}px ${F_BODY}`;
      this.spaced(x, cue.text, 960, cue.sub ? 160 : 192, 18, "c");
      if (cue.sub) {
        x.font = `28px ${F_BODY}`;
        this.spaced(x, cue.sub, 960, 240, 12, "c");
      }
    }
    this.u.tT.value?.dispose();
    this.u.tT.value = new THREE.CanvasTexture(this.c);
  }
  place(y: number, w = 32 / 9) {
    this.mesh.scale.set(w, w * 0.2, 1);
    this.mesh.position.set(0, y, 0);
  }
}

export class TextLayer {
  private cap: Card;
  private sub: Card;
  subs: Sub[] = fromLyric();
  on = true;
  constructor(scene: THREE.Scene) {
    this.cap = new Card(scene);
    this.sub = new Card(scene);
  }
  update(t: number, bar = 0) {
    const c = CUES.find((q) => t >= q.a && t <= q.b);
    this.cap.mesh.visible = !!c;
    if (c) {
      this.cap.paint(c.a + c.text, c);
      this.cap.u.uP.value = eo((t - c.a) / Math.min(1.5, (c.b - c.a) * 0.5)) * 1.0;
      this.cap.u.uO.value = ss(c.b - 0.7, c.b, t);
      // captions live high in the frame so they never fight the lyric lines
      this.cap.place({ tag: 0.62, low: 0.4, center: 0.06, credit: 0.16 }[c.style]);
    }
    const s = this.on && this.subs.find((q) => t >= q.a && t <= q.b);
    this.sub.mesh.visible = !!s;
    if (s) {
      this.sub.paint(s.a + s.jp, { text: s.jp, sub: s.cn, style: "ly" });
      this.sub.u.uP.value = 1;
      this.sub.u.uM.value = eo((t - s.a) / 0.4);
      this.sub.u.uO.value = ss(s.b - 0.3, s.b, t);
      this.sub.place(-0.75 + bar * 1.6, 3.05);
    }
  }
}
