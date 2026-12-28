import * as THREE from "three";
import claudeN from "../assets/claude_n.png";
import claudeT from "../assets/claude.webp";
import friendsN from "../assets/friends_n.png";
import friendsT from "../assets/friends.webp";
import whaleN from "../assets/whale_n.png";
import whaleT from "../assets/whale.webp";
import { tex } from "./core/actor";
import { Look, Post, TR, screenOf } from "./core/post";
import { V, clamp, eio, lerp, noise1, ss } from "./core/util";
import { BEATS, CamPose, Ctx, END, LookPart, Shot, buildFilm, env, toReal, toStage } from "./film";
import { Lamp } from "./stages/inner";
import { Island } from "./stages/outdoor";
import { TextLayer, loadFonts, paintTitle } from "./text";

const HITS: [number, number][] = [[22.67, 0.07], [98.54, 0.04], [163.13, 0.06], [177.45, 0.05], [234.82, 0.07], [285.02, 0.07]];

/** frame opens and closes with the story: scope while remembering, full frame while living it */
const BARS: [number, number][] = [[0, 0.115], [21.9, 0.115], [22.9, 0], [205.2, 0], [206.8, 0.115], [234.1, 0.115], [235.1, 0], [283.5, 0], [290.5, 0.115], [294.4, 0.115], [297.2, 0]];
const barAt = (t: number) => {
  for (let i = 0; i < BARS.length - 1; i++) if (t < BARS[i + 1][0]) return lerp(BARS[i][1], BARS[i + 1][1], eio((t - BARS[i][0]) / (BARS[i + 1][0] - BARS[i][0])));
  return 0;
};

/** a breath of zoom on each beat while the whole band plays */
const LOUD: [number, number][] = [[22.6, 37.4], [98.5, 134], [163.1, 205.4], [234.8, 263.2], [304, 318.2]];
const kick = (t: number) => {
  if (!LOUD.some(([a, b]) => t > a && t < b)) return 0;
  let lo = 0;
  let hi = BEATS.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (BEATS[m] <= t) lo = m;
    else hi = m;
  }
  const k = lo % 2 ? 0.45 : 1;
  const d = t - BEATS[lo];
  return k * Math.exp(-d * 6.5) * ss(0, 0.05, d);
};

export class Director {
  r: THREE.WebGLRenderer;
  post: Post;
  film!: ReturnType<typeof buildFilm>;
  text: TextLayer;
  private cam = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 2200);
  private prev = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 2200);
  private spare!: THREE.WebGLRenderTarget;
  ready = false;

  constructor(public canvas: HTMLCanvasElement) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
    this.r.toneMapping = THREE.NoToneMapping;
    this.r.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.r.shadowMap.enabled = true;
    this.r.shadowMap.type = THREE.PCFShadowMap;
    this.r.setPixelRatio(1);
    this.post = new Post(this.r);
    this.text = new TextLayer(this.post.overlay);
  }

  size(w: number, h: number, samples = 4) {
    this.r.setSize(w, h, false);
    const same = this.post.w === w && this.post.h === h && this.post.main.length;
    this.post.setSize(w, h, samples);
    if (!same || !this.spare) {
      this.spare?.dispose();
      this.spare = this.post.lens[0].clone();
    }
  }

  async load(cb: (k: number) => void, warm = true) {
    const L = new THREE.TextureLoader();
    let k = 0;
    const one = async (url: string, srgb: boolean) => {
      const t = await L.loadAsync(url);
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = srgb ? 4 : 1;
      t.generateMipmaps = srgb;
      t.minFilter = srgb ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
      cb(0.02 + ++k * 0.035);
      return t;
    };
    const [wt, wn, ct, cn, ft, fn] = await Promise.all([one(whaleT, true), one(whaleN, false), one(claudeT, true), one(claudeN, false), one(friendsT, true), one(friendsN, false), loadFonts()]);
    tex.whale = { map: wt, n: wn };
    tex.claude = { map: ct, n: cn };
    tex.friends = { map: ft, n: fn };
    const breathe = () => new Promise((f) => setTimeout(f, 0));
    await breathe();
    this.film = buildFilm((p) => cb(p * 0.9));
    paintTitle();
    if (!this.post.main.length) this.size(1280, 720);
    if (warm) {
      // touch every stage once so nothing compiles mid-song
      const keep: [number, number] = [this.post.w, this.post.h];
      this.size(320, 180, 0);
      const seen = new Set<any>();
      let n = 0;
      for (const s of this.film.shots) {
        if (seen.has(s.st) && !s.portal) continue;
        seen.add(s.st);
        this.render(toReal((s.a + s.b) / 2));
        cb(0.9 + (++n / 12) * 0.1);
        await breathe();
      }
      for (const t of [98.6, 128, 162.9, 178.4, 235, 272, 283, 286.5, 306]) {
        this.render(t);
        await breathe();
      }
      this.size(keep[0], keep[1]);
    }
    cb(1);
    this.ready = true;
  }

  private pose(c: THREE.PerspectiveCamera, k: CamPose, t: number, shake: number) {
    const d = k.p.distanceTo(k.l);
    const a = (0.0045 + shake * 0.012) * Math.min(d, 14);
    const f = 0.32 + shake * 1.5;
    c.position.set(k.p.x + noise1(t * f) * a, k.p.y + noise1(t * f + 40) * a * 0.8, k.p.z + noise1(t * f + 80) * a * 0.5);
    c.up.set(0, 1, 0);
    c.lookAt(k.l.x + noise1(t * f * 1.1 + 120) * a * 0.6, k.l.y + noise1(t * f * 1.1 + 160) * a * 0.6, k.l.z);
    c.rotateZ((k.roll ?? 0) + noise1(t * f * 0.8 + 200) * (0.002 + shake * 0.006));
    c.fov = (k.fov ?? 38) * (1 - 0.011 * kick(toReal(t)));
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
  }

  private shoot(slot: 0 | 1, i: number, t: number): { look: Look; ray: THREE.Vector2 | null } {
    const S = this.film.shots;
    const s = S[i];
    const ea = s.a - (s.tr?.d ?? 0) / 2;
    const eb = s.b + (S[i + 1]?.tr?.d ?? 0) / 2;
    const u = (t - ea) / (eb - ea);
    const at = (x: number) => s.cam((x - ea) / (eb - ea), x - s.a, x);
    if (s.portal) {
      this.shoot(1, s.portal === "next" ? i + 1 : i - 1, t);
      const l = this.post.lens;
      [l[1], this.spare] = [this.spare, l[1]];
      const j = this.film.table.jars!;
      j.portal.value = this.spare.texture;
      j.res.value.set(this.post.w, this.post.h);
    }
    const st = s.st;
    st.reset();
    const ctx: Ctx = { t, s: t - s.a, u: clamp(u), cam: this.cam };
    const k = at(t);
    const lp: LookPart = (typeof s.look === "function" ? s.look(ctx) : s.look) ?? {};
    const shake = lp.shake ?? 0;
    this.pose(this.prev, at(t - 1 / 50), t - 1 / 50, shake);
    this.pose(this.cam, k, t, shake);
    st.tick(t, this.cam);
    s.act(ctx);
    const pulse = env("low", toReal(t)) * 0.1;
    const look: Look = {
      focus: k.f ?? k.p.distanceTo(k.l), aperture: k.ap ?? 0.4, rays: lp.rays ?? 0, bloom: (lp.bloom ?? 1) * (1 + pulse), exposure: (lp.exposure ?? 1) * st.atm.mood.exp,
      sat: (lp.sat ?? 1) * st.atm.mood.sat, vignette: lp.vignette ?? 0.45, shutter: 0.5,
    };
    look.rays *= 0.62;
    look.bloom *= 0.85;
    this.post.shoot(slot, st.scene, this.cam, this.prev, look);
    let ray = screenOf(st.atm.u.uSunDir.value, this.cam);
    if (st instanceof Lamp && st.lu.uGlow.value > 0.05) {
      ray = screenOf(V(0, 1.75, 0), this.cam, true);
      look.rays = Math.max(look.rays, Math.min(0.6, st.lu.uGlow.value * 0.32));
    } else if (st instanceof Island && st.beam.g.visible) ray = screenOf(st.lampP, this.cam, true);
    return { look, ray };
  }

  index(t: number) {
    const S = this.film.shots;
    let i = 0;
    while (i < S.length - 1 && S[i + 1].a <= t) i++;
    return i;
  }

  /** t is the time of the recording */
  render(real: number, out: THREE.WebGLRenderTarget | null = null) {
    real = clamp(real, 0, END);
    const t = toStage(real);
    const S = this.film.shots;
    const i = this.index(t);
    const nx = S[i + 1];
    let a = i;
    let b = -1;
    let k = 0;
    let tr = S[i].tr;
    if (nx?.tr && nx.tr.d > 0 && t > nx.a - nx.tr.d / 2) {
      b = i + 1;
      tr = nx.tr;
      k = (t - (nx.a - nx.tr.d / 2)) / nx.tr.d;
    } else if (tr && tr.d > 0 && i > 0 && t < S[i].a + tr.d / 2) {
      a = i - 1;
      b = i;
      k = (t - (S[i].a - tr.d / 2)) / tr.d;
    }
    const A = this.shoot(0, a, t);
    let look = A.look;
    let ray = A.ray;
    if (b >= 0) {
      const B = this.shoot(1, b, t);
      const e = ss(0.2, 0.8, k);
      look = { ...A.look };
      for (const q of ["rays", "bloom", "exposure", "sat", "vignette"] as const) look[q] = lerp(A.look[q], B.look[q], e);
      if (k > 0.5) ray = B.ray;
    }
    let white = 0;
    for (const [h, w] of HITS) if (real >= h) white += w * Math.exp(-(real - h) * 7.5);
    const fade = Math.max(1 - ss(0.1, 2.6, real), ss(346.2, 348.5, real), 0.58 * ss(340.6, 342.4, real), real > 291.6 && real < 294.6 ? 0.55 * ss(291.6, 292.6, real) * ss(294.6, 294.1, real) : 0);
    this.text.update(real, barAt(real));
    this.post.finish({
      t, mode: b >= 0 ? TR[tr!.k] : 0, k: clamp(k), tint: new THREE.Color(tr?.tint ?? "#ffd8b0"), cen: new THREE.Vector2(...(tr?.cen ?? [0.5, 0.5])), look, ray, fade, white, bar: barAt(real), out,
    });
  }
}
export { END };
export type { Shot };
