// 角色系统：本鲸 (whale) 与 本鲸扮小克 (bigfish) 立体书高清纸偶 + 蝴蝶与蝶群
import * as THREE from "three";
import { B, C, Env, M, TAU, V, canvasTex, clamp, hash, lerp, pulse, ss } from "./core";
import { ACT_SEQS, ActName, CAST_H, CAST_W, CELLS, FrameStep, PoseName, WALK_SEQ, Who } from "./castData";
import castUrl from "../assets/cast.webp?inline";

export type Kind = "man" | "qing" | "kid" | "whale" | "bigfish";
export type EmoteKind = "" | "steam" | "sparkle" | "sweat" | "exclaim" | "heart" | "zzz" | "pout" | "music";
export type DirMode = "auto" | "front" | "back" | "side";

const UNIT = 1.82 / 87; // 87 角色单位 = 1.82 世界高度，与全片场景道具尺度精确对齐

let castTex: THREE.Texture | null = null;
let castLoading: Promise<THREE.Texture> | null = null;

export function loadCast(): Promise<THREE.Texture> {
  if (castTex) return Promise.resolve(castTex);
  if (!castLoading) {
    castLoading = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const t = new THREE.Texture(img);
        t.flipY = false;
        t.generateMipmaps = true;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        t.magFilter = THREE.LinearFilter;
        t.anisotropy = 4;
        t.premultiplyAlpha = false;
        t.needsUpdate = true;
        castTex = t;
        for (const ch of registry) ch.cardMat.uniforms.uMap.value = t;
        resolve(t);
      };
      img.onerror = () => reject(new Error("角色图集加载失败"));
      img.src = castUrl;
    });
  }
  return castLoading;
}

/* ---------- 角色头顶表情贴图集 ---------- */
let emoteAtlas: THREE.Texture | null = null;
const EMOTE_LIST: Exclude<EmoteKind, "">[] = ["steam", "sparkle", "sweat", "exclaim", "heart", "zzz", "pout", "music"];
function getEmoteTex() {
  if (emoteAtlas) return emoteAtlas;
  emoteAtlas = canvasTex(512, 256, (g) => {
    g.lineCap = g.lineJoin = "round";
    EMOTE_LIST.forEach((k, idx) => {
      const cx = (idx % 4) * 128 + 64, cy = Math.floor(idx / 4) * 128 + 64;
      g.save();
      g.translate(cx, cy);
      if (k === "steam") {
        g.strokeStyle = "rgba(255,252,245,.92)"; g.lineWidth = 10;
        for (const dx of [-24, 0, 24]) {
          g.beginPath(); g.moveTo(dx, 32); g.bezierCurveTo(dx - 12, 10, dx + 12, -10, dx - 4, -34); g.stroke();
        }
      } else if (k === "sparkle") {
        const star = (x: number, y: number, r: number, col: string) => {
          g.fillStyle = col; g.beginPath();
          for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, d = i % 2 ? r * 0.28 : r; i ? g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d) : g.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
          g.closePath(); g.fill();
        };
        star(-14, -6, 30, "#ffe066"); star(24, -22, 18, "#fff8d6"); star(18, 22, 15, "#ffae42");
      } else if (k === "sweat") {
        g.fillStyle = "#7fd4ff"; g.strokeStyle = "#244b8a"; g.lineWidth = 6;
        for (const [x, y, s] of [[-14, -6, 1], [20, 14, 0.72]] as const) {
          g.save(); g.translate(x, y); g.scale(s, s);
          g.beginPath(); g.moveTo(0, -32); g.bezierCurveTo(22, -4, 24, 28, 0, 30); g.bezierCurveTo(-24, 28, -22, -4, 0, -32);
          g.fill(); g.stroke(); g.restore();
        }
      } else if (k === "exclaim") {
        g.fillStyle = "#ff5a36"; g.strokeStyle = "#fff8ee"; g.lineWidth = 11;
        g.font = "bold 86px MVKuai, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        g.strokeText("!!", 0, 4); g.fillText("!!", 0, 4);
      } else if (k === "heart") {
        g.fillStyle = "#ff6b8b"; g.strokeStyle = "#fff5f7"; g.lineWidth = 8;
        g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-44, 2, -40, -34, -16, -34); g.bezierCurveTo(-2, -34, 0, -18, 0, -18);
        g.bezierCurveTo(0, -18, 2, -34, 16, -34); g.bezierCurveTo(40, -34, 44, 2, 0, 30); g.stroke(); g.fill();
      } else if (k === "zzz") {
        g.font = "bold 52px MVKuai, sans-serif"; g.fillStyle = "#9ec5ff"; g.strokeStyle = "#1e2f68"; g.lineWidth = 8;
        g.strokeText("Z", -18, 18); g.fillText("Z", -18, 18);
        g.font = "bold 36px MVKuai, sans-serif"; g.strokeText("z", 18, -18); g.fillText("z", 18, -18);
      } else if (k === "pout") {
        g.strokeStyle = "#ff4d3d"; g.lineWidth = 9;
        for (let i = 0; i < 4; i++) {
          g.save(); g.rotate((i * Math.PI) / 2 + 0.25);
          g.beginPath(); g.moveTo(8, 28); g.quadraticCurveTo(8, 8, 28, 8); g.stroke();
          g.restore();
        }
      } else if (k === "music") {
        g.fillStyle = "#ffd15c"; g.strokeStyle = "#3a2554"; g.lineWidth = 7;
        g.font = "bold 76px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        g.strokeText("♪", 0, 4); g.fillText("♪", 0, 4);
      }
      g.restore();
    });
  });
  return emoteAtlas;
}

const registry: Char[] = [];

export class Char {
  who: Who;
  root = new THREE.Group();
  billboard = new THREE.Group();
  pivot = new THREE.Group();
  card: THREE.Mesh;
  cardMat: THREE.ShaderMaterial;
  emoteMesh: THREE.Mesh;
  emoteMat: THREE.ShaderMaterial;
  shadow: THREE.Mesh;

  // 兼容三维挂点与道具绑定
  hips = new THREE.Group();
  torso = new THREE.Group();
  head = new THREE.Group();
  armL = new THREE.Group(); armR = new THREE.Group();
  foreL = new THREE.Group(); foreR = new THREE.Group();
  legL = new THREE.Group(); legR = new THREE.Group();
  shinL = new THREE.Group(); shinR = new THREE.Group();
  hairB = new THREE.Group();
  wings = new THREE.Group();
  wingL?: THREE.Object3D; wingR?: THREE.Object3D;

  wind = 0.5;
  baseScale = 1;
  alpha = 1;
  /** 立牌在画面平面内的翻滚角（坠落、翻跟头用，不影响朝向相机） */
  spin = 0;
  private curTime = 0;
  private mode: "act" | "pose" | "walk" | "run" | "jump" = "act";
  private curAct: ActName = "idle";
  private curPose: PoseName = "idle";
  private walkPh = 0;
  private walkAmp = 1;
  private jumpU = 0;
  private actSpeed = 1;
  private actT0 = 0;
  private dirMode: DirMode = "auto";
  private forcedFlip: -1 | 0 | 1 = 0;
  private emoteKind: EmoteKind = "";
  private crouchK = 0;
  private sitK = 0;
  private flyK = 0;

  constructor(public env: Env, public kind: Kind) {
    this.who = kind === "qing" || kind === "bigfish" ? "bigfish" : "whale";
    this.baseScale = kind === "kid" ? 0.74 : 1;

    this.cardMat = new THREE.ShaderMaterial({
      uniforms: {
        ...(env.u as any),
        uMap: { value: castTex },
        uTexSize: { value: new THREE.Vector2(CAST_W, CAST_H) },
        uRect: { value: new THREE.Vector4(61, 28, 306, 475) },
        uFlip: { value: 0 },
        uAlpha: { value: 1 },
        uGlow: { value: 0.28 },
        uTint: { value: C(0xffffff) },
        uPaperRim: { value: 1 },
        uBackGait: { value: 0 },
        uBackAmp: { value: 0 },
      },
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: true,
      vertexShader: `varying vec2 vU;varying vec3 vV,vW;
      void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying vec2 vU;varying vec3 vV,vW;
      uniform sampler2D uMap;uniform vec2 uTexSize,uNF;uniform vec4 uRect;
      uniform float uFlip,uAlpha,uGlow,uPaperRim,uRimK,uBackGait,uBackAmp;
      uniform vec3 uLit,uShade,uRim,uFog,uTint;
      void main(){
        float ux=uFlip>.5?1.-vU.x:vU.x;
        float uy=vU.y;
        if(uBackAmp>.001){
          float legZ=1.-smoothstep(.09,.19,uy);
          float lM=smoothstep(.52,.44,ux);
          float rM=smoothstep(.48,.56,ux);
          float lift=(max(0.,uBackGait)*lM+max(0.,-uBackGait)*rM)*.046*uBackAmp*legZ;
          uy-=lift;
          float tailZ=(1.-smoothstep(.15,.35,vU.y))*smoothstep(.04,.14,vU.y);
          ux+=uBackGait*.022*uBackAmp*tailZ;
        }
        if(uy<0.||ux<0.||ux>1.)discard;
        vec2 lo=uRect.xy+1.5,hi=uRect.xy+uRect.zw-1.5;
        vec2 px=uRect.xy+vec2(ux,1.-uy)*uRect.zw;
        vec4 tx=texture2D(uMap,clamp(px,lo,hi)/uTexSize);
        float rimA=0.;
        if(tx.a<.52&&uPaperRim>.01){
          float r=2.8;
          float a1=texture2D(uMap,clamp(px+vec2(r,0.),lo,hi)/uTexSize).a;
          float a2=texture2D(uMap,clamp(px+vec2(-r,0.),lo,hi)/uTexSize).a;
          float a3=texture2D(uMap,clamp(px+vec2(0.,r),lo,hi)/uTexSize).a;
          float a4=texture2D(uMap,clamp(px+vec2(0.,-r),lo,hi)/uTexSize).a;
          rimA=max(max(a1,a2),max(a3,a4));
        }
        float a=max(tx.a,step(.58,rimA)*.96)*uAlpha;
        if(a<.35)discard;
        if(uAlpha<.995){
          float d=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453);
          if(d>uAlpha)discard;
        }
        vec3 paperCol=vec3(1.,.985,.95);
        vec3 base=tx.a>=.48?tx.rgb:paperCol;
        vec3 amb=mix(uShade,uLit,.82);
        vec3 c=base*uTint*mix(amb,vec3(1.04),uGlow);
        c+=uRim*uRimK*.09*smoothstep(.25,.95,vU.y);
        float dist=length(vV);
        c=mix(c,uFog,smoothstep(uNF.x,uNF.y,dist)*.92);
        gl_FragColor=vec4(c,1.);
      }`,
    });

    const plane = new THREE.PlaneGeometry(1, 1);
    this.card = new THREE.Mesh(plane, this.cardMat);
    this.card.frustumCulled = false;
    this.card.renderOrder = 3;
    this.pivot.add(this.card);
    this.billboard.add(this.pivot);

    // 头顶表情贴
    this.emoteMat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: getEmoteTex() }, uCell: { value: 0 }, uAlpha: { value: 1 } },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 vU;uniform sampler2D uMap;uniform float uCell,uAlpha;
      void main(){
        float col=mod(uCell,4.),row=floor(uCell/4.);
        vec2 uv=vec2((col+vU.x)*.25,1.-(row+1.-vU.y)*.5);
        vec4 c=texture2D(uMap,uv);
        if(c.a*uAlpha<.03)discard;
        gl_FragColor=vec4(c.rgb,c.a*uAlpha);
      }`,
    });
    this.emoteMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), this.emoteMat);
    this.emoteMesh.visible = false;
    this.emoteMesh.renderOrder = 8;
    this.billboard.add(this.emoteMesh);

    // 骨骼挂点（位于 billboard 下，使翅膀、手持花束/画笔始终与立牌协调朝向）
    this.hips.position.set(0, 0.42, 0);
    this.head.position.set(0, 0.93, 0);
    this.armL.position.set(0.19, 0.41, 0);
    this.armR.position.set(-0.19, 0.41, 0);
    this.foreL.position.set(0, -0.19, 0.06);
    this.foreR.position.set(0, -0.19, 0.06);
    this.armL.add(this.foreL);
    this.armR.add(this.foreR);
    this.legL.position.set(0.105, 0.02, 0);
    this.legR.position.set(-0.105, 0.02, 0);
    this.shinL.position.set(0, -0.17, 0);
    this.shinR.position.set(0, -0.17, 0);
    this.legL.add(this.shinL);
    this.legR.add(this.shinR);
    this.torso.add(this.head, this.armL, this.armR, this.wings);
    this.hips.add(this.torso, this.legL, this.legR);
    this.billboard.add(this.hips);

    this.shadow = blob(0.44);
    this.root.add(this.billboard, this.shadow);

    // 蝴蝶双翼（两个角色都可展开翅膀）
    this.addWings(this.who === "bigfish" ? ORANGE : CYAN);

    if (kind === "kid") this.root.scale.setScalar(this.baseScale);
    this.reset();
    registry.push(this);
  }

  addWings(pal: Pal = ORANGE) {
    this.wingL = bigWing(this.env, 1, pal);
    this.wingR = bigWing(this.env, -1, pal);
    this.wings.add(this.wingL, this.wingR);
    this.wings.position.set(0, 0.46, -0.12);
    this.wings.visible = false;
  }

  reset() {
    for (const g of [this.hips, this.torso, this.head, this.armL, this.armR, this.foreL, this.foreR, this.legL, this.legR, this.shinL, this.shinR, this.hairB]) {
      g.rotation.set(0, 0, 0);
    }
    this.hips.position.set(0, 0.42, 0);
    this.shadow.visible = true;
    this.dirMode = "auto";
    this.forcedFlip = 0;
    this.emoteKind = "";
    this.crouchK = 0;
    this.sitK = 0;
    this.flyK = 0;
    this.alpha = 1;
    this.spin = 0;
    this.pivot.position.set(0, 0, 0);
    this.pivot.rotation.set(0, 0, 0);
    this.pivot.scale.set(1, 1, 1);
  }

  at(x: number, y: number, z: number, ry = 0) {
    this.root.position.set(x, y, z);
    this.root.rotation.set(0, ry, 0);
    return this;
  }

  /** 直接指定 13 种派生动画之一 */
  act(name: ActName, t: number, speed = 1, t0 = 0) {
    this.curTime = t;
    this.mode = "act";
    this.curAct = name;
    this.actSpeed = speed;
    this.actT0 = t0;
    return this;
  }

  /** 直接指定 17 种高清单帧姿态之一 */
  pose(name: PoseName, t = 0) {
    this.curTime = t;
    this.mode = "pose";
    this.curPose = name;
    return this;
  }

  /** 方向覆盖与水平翻转控制 */
  dir(d: DirMode) { this.dirMode = d; return this; }
  flipTo(f: -1 | 0 | 1) { this.forcedFlip = f; return this; }
  emote(k: EmoteKind) { this.emoteKind = k; return this; }
  fade(a: number) { this.alpha = clamp(a); return this; }

  stand(t: number) {
    this.reset();
    this.curTime = t;
    this.mode = "act";
    this.curAct = "idle";
    this.fx(t);
    return this;
  }

  run(t: number, ph: number, k = 1) {
    this.reset();
    this.curTime = t;
    if (k < 0.05) {
      this.mode = "act";
      this.curAct = "idle";
    } else {
      this.mode = "run";
      this.walkPh = ph;
      this.walkAmp = k;
    }
    this.fx(t, 1.4);
    return this;
  }

  walk(t: number, ph: number) {
    this.reset();
    this.curTime = t;
    this.mode = "walk";
    this.walkPh = ph;
    this.walkAmp = 0.65;
    this.fx(t, 1.0);
    return this;
  }

  sit(t: number) {
    this.stand(t);
    this.sitK = 1;
    return this;
  }

  crouch(t: number) {
    this.stand(t);
    this.crouchK = 1;
    this.curAct = "shiver";
    return this;
  }

  fly(t: number, s = 0) {
    this.reset();
    this.curTime = t + s;
    this.mode = "pose";
    this.curPose = "jump";
    this.flyK = 1;
    this.shadow.visible = false;
    this.fx(t, 1.8);
    return this;
  }

  jump(t: number, u: number) {
    this.reset();
    this.curTime = t;
    this.mode = "jump";
    this.jumpU = clamp(u);
    this.fx(t, 1.6);
    return this;
  }

  /** 兼容旧表情签名，智能映射到本鲸/本鲸扮小克的招牌姿态与动作 */
  face(
    eye: "open" | "half" | "close" | "happy" | "sad" | "wide" | "down",
    mouth: "smile" | "open" | "flat" | "o" | "sad" | "grin",
    t = this.curTime,
    tear = false,
  ) {
    this.curTime = t;
    // 奔跑/行走/跳跃期间保持步态或跳跃姿态，仅在站立/蹲坐时切换表情立绘
    if (this.mode === "run" || this.mode === "walk" || this.mode === "jump") return this;
    if (eye === "sad" || mouth === "sad") {
      this.mode = "act";
      this.curAct = tear ? "sad" : "shiver";
    } else if (eye === "down") {
      this.mode = "pose";
      this.curPose = tear ? "cry" : "pout";
    } else if (eye === "wide" && mouth === "o") {
      this.mode = "act";
      this.curAct = "surprise";
    } else if (eye === "close") {
      this.mode = "pose";
      this.curPose = mouth === "o" ? "bow" : "blink";
    } else if (eye === "happy" && (mouth === "grin" || mouth === "open")) {
      this.mode = "act";
      this.curAct = this.sitK > 0 ? "wave" : "hop";
    } else if (eye === "happy") {
      this.mode = "pose";
      this.curPose = "blink";
    } else if (mouth === "grin" || mouth === "open") {
      this.mode = "act";
      this.curAct = "wave";
    } else {
      this.mode = "act";
      this.curAct = "idle";
    }
    return this;
  }

  fx(t: number, k = 1) {
    if (this.wingL && this.wingR && this.wings.visible) {
      const f = 0.38 + 0.48 * Math.sin(t * 5.3) * (0.4 + 0.6 * ss(-1, 1, Math.sin(t * 1.3)));
      this.wingL.rotation.y = f;
      this.wingR.rotation.y = -f;
    }
    void k;
  }

  /** 在相机矩阵确定后调用：完成立牌朝向、正侧背自动选帧、节拍律动与表情气泡定位 */
  sync(cam: THREE.Camera) {
    if (!this.isVisibleInTree()) return;
    const t = this.curTime;

    // 相机在角色 root 局部坐标系下的方位：+Z 为角色面朝前方，-Z 为背后
    const lc = _v1.copy(cam.position);
    this.root.worldToLocal(lc);
    const yawToCam = Math.atan2(lc.x, lc.z);
    this.billboard.rotation.set(0, yawToCam, this.spin);

    const hz = Math.hypot(lc.x, lc.z) || 1;
    const cosFront = lc.z / hz;
    // lc.x < 0 表示角色局部 +Z 朝向屏幕右侧；lc.x > 0 表示朝向屏幕左侧
    const naturalFlip: -1 | 1 = lc.x <= 0 ? 1 : -1;

    let step: FrameStep;
    let extraY = 0;
    let extraRoll = 0;
    let sqX = 1, sqY = 1;
    let backGait = 0;
    let backAmp = 0;

    const showBack =
      this.dirMode === "back" ||
      (this.dirMode === "auto" && cosFront < -0.58 && this.sitK === 0 && this.crouchK === 0);

    if (this.mode === "jump") {
      const arc = Math.sin(this.jumpU * Math.PI);
      step = [showBack ? "back" : "jump", 0, 0, 1 - 0.04 * arc, 1 + 0.05 * arc, 0, 0];
      extraY = arc * 0.78;
    } else if (showBack) {
      const moving = this.mode === "run" || this.mode === "walk";
      const gSin = Math.sin(this.walkPh * Math.PI);
      const stepUp = Math.abs(gSin);
      const amp = clamp(this.walkAmp, 0.35, 1.15);
      const bob = moving ? stepUp * 0.026 * amp : Math.sin(t * 2.4) * 0.01;
      const sway = moving ? gSin * 0.048 * amp : Math.sin(t * 1.6) * 0.014;
      const shiftX = moving ? gSin * 1.3 * amp : 0;
      const plant = moving ? (1 - stepUp) * 0.028 * amp : 0;
      step = ["back", shiftX, 0, 1 + plant, 1 - plant, sway, 0];
      extraY = bob;
      if (moving) {
        backGait = gSin;
        backAmp = amp;
      }
    } else if ((this.mode === "run" || this.mode === "walk") && this.dirMode !== "front") {
      // 侧面 8 帧行走/奔跑循环：walk0/walk2 落地扎实踩地，walk1/walk3 抬腿腾空与步态相位严格同相
      const idx = ((Math.floor(this.walkPh * 4) % 8) + 8) % 8;
      step = WALK_SEQ[idx];
      const stepUp = Math.abs(Math.sin(this.walkPh * Math.PI));
      const amp = clamp(this.walkAmp, 0.4, 1.15);
      extraY = stepUp * (this.mode === "run" ? 0.048 : 0.018) * amp;
      extraRoll = (this.mode === "run" ? -0.052 : -0.018) * amp;
      const plant = (1 - stepUp) * (this.mode === "run" ? 0.032 : 0.016) * amp;
      sqX *= 1 + plant;
      sqY *= 1 - plant;
    } else if (this.mode === "run" || this.mode === "walk") {
      // 正面小碎步：轻盈左右摇摆与微弹，避免在无关姿势间硬切闪烁
      const gSin = Math.sin(this.walkPh * Math.PI);
      const stepUp = Math.abs(gSin);
      const amp = clamp(this.walkAmp, 0.4, 1.15);
      step = [stepUp > 0.72 && this.mode === "run" ? "wave2" : "wave", gSin * 1.2, 0, 1 + (1 - stepUp) * 0.03, 1 - (1 - stepUp) * 0.03, gSin * 0.05, 0];
      extraY = stepUp * 0.045 * amp;
    } else if (this.mode === "pose") {
      const b = Math.sin(t * 2.3 + (this.who === "bigfish" ? 1.4 : 0));
      step = [this.curPose, 0, 0, 1 - b * 0.008, 1 + b * 0.01, Math.sin(t * 1.2) * 0.012, 0];
    } else {
      const seq = ACT_SEQS[this.curAct];
      const elapsed = Math.max(0, t - this.actT0) * seq.fps * this.actSpeed;
      const raw = Math.floor(elapsed);
      const idx = seq.loop ? ((raw % seq.steps.length) + seq.steps.length) % seq.steps.length : Math.min(seq.steps.length - 1, raw);
      step = seq.steps[idx];
    }

    // 蹲下/坐下/飞行的柔和姿态偏移與节拍微弹
    if (this.crouchK > 0) {
      sqX *= 1.05;
      sqY *= 0.88;
      extraY -= 0.04;
    }
    if (this.sitK > 0) {
      extraY += 0.24;
      extraRoll += Math.sin(t * 2.0 + (this.who === "bigfish" ? 1.2 : 0)) * 0.025;
    }
    if (this.flyK > 0) {
      extraY += Math.sin(t * 2.6) * 0.08;
      extraRoll += Math.sin(t * 1.9) * 0.06;
    }
    const beatB = pulse(t, 2, 7) * 0.022;
    sqX *= 1 + beatB;
    sqY *= 1 - beatB * 0.7;

    const [poseName, moveX, moveY, scX, scY, rot, stepFlip] = step;
    const cell = CELLS[this.who][poseName];
    const [sx, sy, sw, sh, upp, offX, offY] = cell;

    let flipSign: -1 | 1 = this.forcedFlip !== 0 ? this.forcedFlip : naturalFlip;
    // 正面待机/哭泣/发抖默认不乱翻面，保持角色标志性刘海与工牌正方向（除非显式指定或侧面行走/递出）
    if (
      this.forcedFlip === 0 &&
      poseName !== "walk0" && poseName !== "walk1" && poseName !== "walk2" && poseName !== "walk3" &&
      poseName !== "offer" && poseName !== "pout"
    ) {
      flipSign = 1;
    }
    if (stepFlip) flipSign = (flipSign * -1) as -1 | 1;

    const wu = sw * upp * UNIT;
    const hu = sh * upp * UNIT;
    this.cardMat.uniforms.uRect.value.set(sx, sy, sw, sh);
    this.cardMat.uniforms.uFlip.value = flipSign < 0 ? 1 : 0;
    this.cardMat.uniforms.uAlpha.value = this.alpha;
    this.cardMat.uniforms.uBackGait.value = backGait;
    this.cardMat.uniforms.uBackAmp.value = backAmp;

    this.pivot.position.set(flipSign * moveX * UNIT, moveY * UNIT + extraY, 0);
    this.pivot.rotation.set(0, 0, flipSign * (rot + extraRoll));
    this.pivot.scale.set(scX * sqX, scY * sqY, 1);

    this.card.scale.set(wu, hu, 1);
    this.card.position.set(flipSign * offX * UNIT, (offY + (sh * upp) / 2) * UNIT, 0);

    // 阴影随腾空高度收缩
    const air = Math.max(0, extraY + (poseName === "jump" ? 0.22 : 0));
    const shS = clamp(1 - air * 0.45, 0.35, 1);
    this.shadow.scale.setScalar(shS);

    // 自动与手动表情贴气泡
    let em: EmoteKind = this.emoteKind;
    if (!em && this.mode === "act") {
      if (this.curAct === "eat") em = "steam";
      else if (this.curAct === "surprise") em = "exclaim";
      else if (this.curAct === "shiver") em = "sweat";
    }
    if (em) {
      const idx = EMOTE_LIST.indexOf(em);
      this.emoteMesh.visible = idx >= 0 && this.alpha > 0.25;
      this.emoteMat.uniforms.uCell.value = idx;
      this.emoteMat.uniforms.uAlpha.value = this.alpha;
      this.emoteMesh.position.set(
        flipSign * 0.44,
        hu * scY * sqY + extraY + 0.08 + Math.sin(t * 5.2) * 0.04,
        0.05,
      );
      const es = 0.88 + 0.12 * Math.sin(t * 6.5);
      this.emoteMesh.scale.setScalar(es);
    } else {
      this.emoteMesh.visible = false;
    }
  }

  private isVisibleInTree() {
    let o: THREE.Object3D | null = this.root;
    while (o) {
      if (!o.visible) return false;
      o = o.parent;
    }
    return true;
  }
}

const _v1 = new THREE.Vector3();

/** 同步当前场景内所有可见角色立牌 */
export function syncChars(scene: THREE.Scene, cam: THREE.Camera) {
  scene.updateMatrixWorld(true);
  for (const ch of registry) {
    let top: THREE.Object3D = ch.root;
    while (top.parent) top = top.parent;
    if (top === scene) ch.sync(cam);
  }
}

/* ---------- 接触阴影 ---------- */
const blobTex = () =>
  canvasTex(128, 128, (g) => {
    const r = g.createRadialGradient(64, 64, 8, 64, 64, 62);
    r.addColorStop(0, "rgba(26,28,74,.48)");
    r.addColorStop(0.68, "rgba(26,28,74,.32)");
    r.addColorStop(0.92, "rgba(26,28,74,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
  });
let _bt: THREE.Texture;
export function blob(r: number) {
  _bt ??= blobTex();
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(r * 2, r * 2),
    new THREE.MeshBasicMaterial({
      map: _bt,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -8,
    }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.015;
  m.renderOrder = 1;
  return m;
}

/* ---------- 蝴蝶与蝶群 ---------- */
export type Pal = [string, string, string, string];
export const ORANGE: Pal = ["#fff0a0", "#ffa42e", "#ff5a1f", "#4a1420"];
export const PAPER: Pal = ["#ffffff", "#f3f1ea", "#dcdad4", "#55525e"];
export const CYAN: Pal = ["#f0fffb", "#7ce8ee", "#2c7be5", "#14245e"];
export const PINK: Pal = ["#fff4e6", "#ffb3c0", "#f56a9a", "#5a1f56"];

function hairLock(pts: THREE.Vector3[], w: number, th: number, seg = 7, rad = 5) {
  const cv = new THREE.CatmullRomCurve3(pts);
  const pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const u = i / seg, p = cv.getPoint(u), t = cv.getTangent(u);
    const out = V(p.x, p.y * 0.35 + 0.01, p.z + 0.01).normalize();
    const side = t.clone().cross(out).normalize();
    const nn = side.clone().cross(t).normalize();
    const k = Math.pow(Math.sin(Math.PI * Math.min(1, 0.16 + u * 0.84)), 0.62) * (1 - 0.15 * u);
    for (let j = 0; j < rad; j++) {
      const a = (j / rad) * TAU;
      const q = p.clone().addScaledVector(side, Math.cos(a) * w * k).addScaledVector(nn, Math.sin(a) * th * k);
      pos.push(q.x, q.y, q.z);
    }
  }
  for (let i = 0; i < seg; i++)
    for (let j = 0; j < rad; j++) {
      const a = i * rad + j, b = i * rad + ((j + 1) % rad), c = a + rad, d = b + rad;
      idx.push(a, b, c, b, d, c);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const wt = new Map<string, THREE.Texture>();
export function wingTex(p: Pal, torn = false, sketch = false) {
  const key = p.join() + torn + sketch;
  if (wt.has(key)) return wt.get(key)!;
  const t = canvasTex(512, 512, (g) => {
    const fore = () => { g.beginPath(); g.moveTo(6, 268); g.bezierCurveTo(40, 120, 250, -8, 440, 22); g.bezierCurveTo(520, 40, 470, 210, 352, 262); g.bezierCurveTo(230, 306, 90, 300, 6, 268); };
    const hind = () => { g.beginPath(); g.moveTo(6, 262); g.bezierCurveTo(120, 270, 300, 268, 348, 340); g.bezierCurveTo(384, 410, 300, 470, 262, 456); g.bezierCurveTo(250, 500, 206, 512, 196, 470); g.bezierCurveTo(110, 450, 40, 360, 6, 262); };
    for (const [f, cx, cy] of [[hind, 30, 280], [fore, 20, 262]] as const) {
      f();
      const r = g.createRadialGradient(cx, cy, 10, cx, cy, 460);
      r.addColorStop(0, p[0]); r.addColorStop(0.45, p[1]); r.addColorStop(0.95, p[2]);
      g.fillStyle = sketch ? p[0] : r; g.fill();
      g.save(); g.clip();
      g.strokeStyle = p[3]; g.lineWidth = sketch ? 4 : 7; g.globalAlpha = sketch ? 0.45 : 0.8;
      for (let i = 0; i < 7; i++) { const a = f === fore ? -1.15 + i * 0.19 : 0.12 + i * 0.2; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx + Math.cos(a) * 200, cy + Math.sin(a) * 180 - 14, cx + Math.cos(a) * 470, cy + Math.sin(a) * 470); g.stroke(); }
      g.globalAlpha = 1;
      if (!sketch) {
        f(); g.lineWidth = 58; g.stroke(); g.fillStyle = p[0];
        for (let i = 0; i < 9; i++) { const u = i / 8; const x = f === fore ? 440 - 80 * u * u : 340 - 170 * u, y = f === fore ? 60 + 190 * u : 372 + 78 * Math.sin(u * 2); g.beginPath(); g.arc(x, y, 9 - u * 3, 0, TAU); g.fill(); }
      } else { f(); g.lineWidth = 9; g.stroke(); }
      g.restore();
    }
    if (torn) {
      g.globalCompositeOperation = "destination-out";
      g.beginPath(); g.moveTo(520, 60); g.lineTo(420, 92); g.lineTo(436, 128); g.lineTo(372, 150); g.lineTo(410, 190); g.lineTo(380, 226); g.lineTo(520, 260); g.fill();
      g.globalCompositeOperation = "source-over";
      g.save(); g.translate(340, 170); g.rotate(-0.5); g.fillStyle = "rgba(255,250,230,.8)"; g.fillRect(-46, -15, 92, 30); g.fillStyle = "rgba(190,170,140,.5)"; g.fillRect(-46, -15, 6, 30); g.fillRect(40, -15, 6, 30); g.restore();
    }
  });
  wt.set(key, t);
  return t;
}

const wingGeo = () => new B().add(new THREE.PlaneGeometry(1, 1).translate(0.5, 0, 0), 0xffffff).build();
function bigWing(env: Env, s: number, pal: Pal = ORANGE) {
  const o = new THREE.Group();
  const m = new THREE.Mesh(wingGeo(), env.mat({ map: wingTex(pal, s > 0 && pal === ORANGE), side: THREE.DoubleSide, glow: 0.75 }));
  m.scale.set(s * 1.45, 1.65, 1);
  m.position.y = 0.12;
  o.add(m);
  return o;
}

export class Fly {
  root = new THREE.Group();
  L = new THREE.Group(); Rr = new THREE.Group();
  mats: THREE.ShaderMaterial[] = [];
  constructor(env: Env, pal: Pal = ORANGE, torn = true, sketch = false, glow = 0.8) {
    for (const [g, s] of [[this.L, 1], [this.Rr, -1]] as const) {
      const mt = env.mat({ map: wingTex(pal, torn && s > 0, sketch), side: THREE.DoubleSide, glow, noFog: true });
      const m = new THREE.Mesh(wingGeo(), mt);
      m.scale.set(s, 1, 1); m.position.y = 0.02;
      this.mats.push(mt);
      g.add(m);
      this.root.add(g);
    }
    const b = new B().add(new THREE.CapsuleGeometry(0.035, 0.34, 4, 8), 0x4a2030, M([0, -0.02, 0])).ball(0.055, 0x4a2030, M([0, 0.2, 0]), undefined, 8);
    for (const s of [-1, 1]) b.add(hairLock([V(s * 0.02, 0.23, 0.01), V(s * 0.06, 0.34, 0.03), V(s * 0.12, 0.42, 0.04), V(s * 0.18, 0.44, 0.04)], 0.01, 0.01), 0x4a2030);
    this.root.add(new THREE.Mesh(b.build(), env.mat({ noFog: true })));
  }
  tex(pal: Pal, torn: boolean, sketch = false) {
    this.mats.forEach((m, i) => (m.uniforms.uMap.value = wingTex(pal, torn && i === 0, sketch)));
  }
  glow(g: number) { this.mats.forEach((m) => (m.uniforms.uGlow.value = g)); }
  set(p: THREE.Vector3, size: number, t: number, o: { yaw?: number; pitch?: number; roll?: number; rest?: number } = {}) {
    this.root.position.copy(p);
    this.root.scale.setScalar(size);
    this.root.rotation.set(o.pitch ?? -0.9, o.yaw ?? 0, o.roll ?? 0, "YXZ");
    const f = o.rest !== undefined ? lerp(0.2, 0.95, 0.5 + 0.5 * Math.sin(t * 2.2)) * o.rest + (1 - o.rest) * Math.sin(t * 17) : Math.sin(t * 17) * 0.95 + 0.25;
    this.L.rotation.y = -f; this.Rr.rotation.y = f;
  }
}

export class Swarm {
  L: THREE.InstancedMesh; Rr: THREE.InstancedMesh; g = new THREE.Group();
  private m = new THREE.Matrix4(); private w = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(0, 0, 0, "YXZ");
  constructor(env: Env, public n: number, pal: Pal = ORANGE, glow = 0.85, cols?: number[]) {
    const mk = (s: number) => {
      const g = wingGeo(); if (s < 0) g.scale(-1, 1, 1);
      const im = new THREE.InstancedMesh(g, env.mat({ map: wingTex(pal), side: THREE.DoubleSide, glow }), n);
      im.frustumCulled = false;
      if (cols) for (let i = 0; i < n; i++) im.setColorAt(i, C(cols[i % cols.length]));
      this.g.add(im);
      return im;
    };
    this.L = mk(1); this.Rr = mk(-1);
  }
  set(i: number, p: THREE.Vector3, size: number, yaw: number, t: number, pitch = -0.9) {
    this.q.setFromEuler(this.e.set(pitch, yaw, Math.sin(t * 2 + i) * 0.3));
    this.m.compose(p, this.q, V(size, size, size));
    const f = Math.sin(t * (13 + hash(i) * 7) + i * 1.7) * 0.95 + 0.2;
    this.L.setMatrixAt(i, this.w.makeRotationY(-f).premultiply(this.m));
    this.Rr.setMatrixAt(i, this.w.makeRotationY(f).premultiply(this.m));
  }
  flush() { this.L.instanceMatrix.needsUpdate = this.Rr.instanceMatrix.needsUpdate = true; }
}
