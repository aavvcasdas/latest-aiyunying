import * as THREE from 'three';
import atlasUrl from '../assets/cast/project-atlas.png';
import atlasMeta from '../assets/cast/project-atlas.json';
import projectActions from '../assets/cast/project-actions.json';
import type { CharCfg, ProjectCharacter } from './cast';

export { CAST } from './cast';
export type { CastId, CharCfg } from './cast';

type Rect = [number, number, number, number];
type Action = { fps: number; loop: boolean; frames: string[] };
type Mood = 'neutral' | 'joy' | 'sad' | 'surprised' | 'confident' | 'sleepy';
const rects = atlasMeta.s as unknown as Record<string, Rect>;
const actions = projectActions.actions as Record<ProjectCharacter, Record<string, Action>>;
const PX = 0.0195;
const CAM_DIR = new THREE.Vector3();

const MOODS: Record<ProjectCharacter, Record<Mood, string>> = {
  whale: { neutral: 'idle', joy: 'sway', sad: 'sad', surprised: 'surprise', confident: 'wave', sleepy: 'idle' },
  claude: { neutral: 'idle', joy: 'curtsy', sad: 'sad', surprised: 'lookaround', confident: 'nod', sleepy: 'idle' },
  gpt: { neutral: 'float', joy: 'float', sad: 'tilt', surprised: 'surprise', confident: 'cast', sleepy: 'float' },
  gemini: { neutral: 'idle', joy: 'sway', sad: 'tilt', surprised: 'surprise', confident: 'choose', sleepy: 'idle' },
  kimi: { neutral: 'idle', joy: 'nod', sad: 'sad', surprised: 'lookaround', confident: 'think', sleepy: 'idle' },
  zai: { neutral: 'idle', joy: 'nod', sad: 'tilt', surprised: 'alert', confident: 'lookaround', sleepy: 'doze' },
  qwen: { neutral: 'idle', joy: 'sway', sad: 'tilt', surprised: 'tilt', confident: 'bow', sleepy: 'idle' },
  doubao: { neutral: 'idle', joy: 'sway', sad: 'tilt', surprised: 'surprise', confident: 'nod', sleepy: 'idle' },
};
const walkFrames = Object.fromEntries(Object.keys(actions).map((id) => {
  const prefix = id === 'gpt' ? 'gpt_fly_' : id === 'doubao' ? 'walk_doubao_big_' : `walk_${id}_`;
  const frames = Object.keys(rects).filter((key) => key.startsWith(prefix)).sort((a, b) =>
    Number(a.slice(prefix.length)) - Number(b.slice(prefix.length)));
  return [id, frames];
})) as Record<ProjectCharacter, string[]>;

let atlasPromise: Promise<THREE.Texture> | null = null;

export function loadProjectCast(): Promise<THREE.Texture> {
  if (!atlasPromise) {
    atlasPromise = new THREE.TextureLoader().loadAsync(atlasUrl).then((texture) => {
      if (texture.image.width !== atlasMeta.w || texture.image.height !== atlasMeta.h) {
        throw new Error('Character atlas dimensions do not match its manifest.');
      }
      for (const [character, motions] of Object.entries(actions)) {
        for (const [motion, action] of Object.entries(motions)) {
          for (const key of action.frames) {
            if (!rects[key]) throw new Error(`Missing project frame: ${character}/${motion}/${key}`);
          }
        }
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.magFilter = THREE.NearestFilter;
      texture.minFilter = THREE.NearestFilter;
      texture.generateMipmaps = false;
      return texture;
    }).catch((error) => {
      atlasPromise = null;
      throw error;
    });
  }
  return atlasPromise;
}

export function mat(color: number, rough = 0.62, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
}

export class Char {
  root = new THREE.Group();
  body = new THREE.Group();
  head = new THREE.Group();
  baseScale: number;
  height = 1.7;
  frameKey = '';
  actionName = '';
  private card: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  private shadow: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  private clock = 0;
  private alpha = 1;
  private mirrored = false;

  constructor(public cfg: CharCfg, atlas: THREE.Texture) {
    this.baseScale = cfg.scale;
    const geometry = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
    this.card = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
      map: atlas, transparent: true, alphaTest: 0.08,
      side: THREE.DoubleSide, depthWrite: true, toneMapped: false,
    }));
    this.card.castShadow = true;
    this.body.add(this.card, this.head);

    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const ctx = cv.getContext('2d')!;
    const gradient = ctx.createRadialGradient(32, 32, 1, 32, 32, 31);
    gradient.addColorStop(0, 'rgba(30, 43, 71, .27)');
    gradient.addColorStop(0.55, 'rgba(30, 43, 71, .13)');
    gradient.addColorStop(1, 'rgba(30, 43, 71, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.9), new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false,
    }));
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.055;
    this.root.add(this.body, this.shadow);
    this.setFrame(cfg.front);
  }

  private setFrame(key: string) {
    if (this.frameKey === key) return;
    const rect = rects[key];
    if (!rect) throw new Error(`Missing project character frame: ${key}`);
    this.frameKey = key;
    const [x, y, width, height] = rect;
    const scale = key.startsWith('whale_big') ? 0.6 : key.startsWith('gpt_boss') || (key.startsWith('act_gpt_') && !key.startsWith('act_gpt_hover_')) ? 0.58 : 1;
    this.card.scale.set(width * PX * scale, height * PX * scale, 1);
    this.height = height * PX * scale;
    this.head.position.set(0, this.height * 0.73, 0.02);

    // Half-pixel insets prevent neighboring atlas frames bleeding into a character.
    const l = (x + 0.5) / atlasMeta.w;
    const r = (x + width - 0.5) / atlasMeta.w;
    const top = 1 - (y + 0.5) / atlasMeta.h;
    const bottom = 1 - (y + height - 0.5) / atlasMeta.h;
    const uv = this.card.geometry.attributes.uv as THREE.BufferAttribute;
    uv.setXY(0, l, top);
    uv.setXY(1, r, top);
    uv.setXY(2, l, bottom);
    uv.setXY(3, r, bottom);
    uv.needsUpdate = true;
  }

  reset(t: number) {
    this.clock = t;
    this.root.position.set(0, 0, 0);
    this.root.rotation.set(0, 0, 0);
    this.root.scale.setScalar(this.baseScale);
    this.root.visible = false;
    this.body.position.set(0, 0, 0);
    this.body.rotation.set(0, 0, 0);
    this.head.rotation.set(0, 0, 0);
    this.mirrored = false;
    this.alpha = 1;
    this.mood(this.cfg.id === 'Z' ? 'sleepy' : 'neutral');
  }

  put(x: number, y: number, z: number, ry = 0, s = 1) {
    this.root.visible = true;
    this.root.position.set(x, y, z);
    this.root.rotation.y = ry;
    this.root.scale.setScalar(this.baseScale * s);
    this.mirrored = ry < -0.12;
    return this;
  }

  act(name: string, t = this.clock, start = 0) {
    const action = actions[this.cfg.key][name];
    if (!action) throw new Error(`Project character ${this.cfg.key} has no action named ${name}.`);
    const frame = Math.floor(Math.max(0, t - start) * action.fps);
    const index = action.loop ? frame % action.frames.length : Math.min(frame, action.frames.length - 1);
    this.actionName = name;
    this.setFrame(action.frames[index]);
    return this;
  }

  mood(mood: Mood) {
    return this.act(MOODS[this.cfg.key][mood]);
  }

  preview(t: number) {
    if (this.cfg.id === 'W') {
      this.actionName = 'portrait';
      this.setFrame(t % 3.2 < 0.14 ? 'whale_big_blink' : 'whale_big_idle');
    } else this.act(this.cfg.id === 'G' ? 'float' : 'idle', t);
    return this;
  }

  walk(t: number, speed = 6) {
    const frames = walkFrames[this.cfg.key];
    if (!frames.length) throw new Error(`No walk frames for ${this.cfg.key}.`);
    this.actionName = 'walk';
    this.setFrame(frames[Math.floor(Math.max(0, t) * 10 * speed / 6) % frames.length]);
    return this;
  }

  /** Half of the card width in world units, used as the column that fish fall around. */
  worldHalfWidth() {
    return Math.abs(this.card.scale.x) * this.root.scale.x * 0.5;
  }

  hop(t: number, frequency = 2.7, amplitude = 0.14) {
    if (amplitude <= 0) return this;
    // Native jump frames contain lift already; do not add a second jump.
    return this.act(this.cfg.id === 'G' ? 'float' : 'hop', t * frequency / 2.7);
  }

  tilt(angle: number) {
    this.body.rotation.z = angle;
    return this;
  }

  ghost(alpha: number) {
    this.alpha = Math.max(0, Math.min(1, alpha));
    return this;
  }

  finish(camera: THREE.Camera) {
    if (!this.root.visible) return;
    // Cards stay parallel to the camera plane (not aimed at the camera position), so two cards
    // at different depths can never cut through each other.
    camera.getWorldDirection(CAM_DIR);
    const yaw = Math.atan2(-CAM_DIR.x, -CAM_DIR.z);
    this.body.rotation.y = yaw - this.root.rotation.y;
    this.card.scale.x = Math.abs(this.card.scale.x) * (this.mirrored ? -1 : 1);
    this.card.material.opacity = this.alpha;
    this.card.material.depthWrite = this.alpha > 0.98;
    this.shadow.material.opacity = this.alpha;
  }
}

export function textPlane(text: string, size: number, fg: string, bg: string | null, font = 'bold 84px sans-serif') {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const g = cv.getContext('2d')!;
  if (bg) {
    g.fillStyle = bg;
    g.beginPath();
    g.arc(64, 64, 60, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = fg;
  g.font = font;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 64, 68);
  const texture = new THREE.CanvasTexture(cv);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(size * 2, size * 2), new THREE.MeshBasicMaterial({ map: texture, transparent: true }));
}
