import * as THREE from 'three';
import { PI, back, ball, box, cone, cyl, hit, many, put, seg, sprite3D } from './engine';

/** 节拍挤压：随鼓点轻轻一压 */
export const sqz = (bt: { pulse: number }, k = 0.04) => bt.pulse * k;
/** 多个时间点的「命中」包络取最大：用来给相机震动 / 闪白卡点 */
export const shk = (t: number, ts: number[], amp = 0.25, d = 0.25) => ts.reduce((m, x) => Math.max(m, hit(t, x, d) * amp), 0);

/** 弹出：t < a 隐藏；之后 0→1 带回弹。返回 0..1 进度 */
export function appear(o: THREE.Object3D, t: number, a: number, s = 1, d = 0.3) {
  o.visible = t >= a;
  const p = seg(t, a, a + d);
  o.scale.setScalar(Math.max(0.0001, s * back(p)));
  return p;
}

/** 涟漪环（叮咛的铃声 / 起音的冲击波）：a 时刻起扩散 d 秒 */
export function ripple(sp: THREE.Sprite, t: number, a: number, size = 3, d = 0.7) {
  const p = seg(t, a, a + d);
  sp.visible = t >= a && p < 1;
  sp.scale.setScalar(size * (0.15 + p * 0.95));
  (sp.material as THREE.SpriteMaterial).opacity = (1 - p) * 0.9;
}

export function cake3D(c = 0xff9ad0) {
  const g = new THREE.Group();
  put(g, cyl(0.11, 0.08, 0.12, 0xe8b46a, 8), 0, 0, 0);
  put(g, ball(0.12, c, true, 0.02), 0, 0.14, 0);
  put(g, ball(0.045, 0xe63946, true, 0.015), 0, 0.27, 0);
  return g;
}

/**
 * 大灰狼（精修版）。旧版 wolf3D 的问题：体色 0x100816 近乎纯黑、落在 0x160308 的黑洞穴里；
 * 而且眼球 (r=0.11) 放在半径 0.78 的头球里面，从外面根本看不到——所以「狼看不清」。
 * 这一版：灰蓝皮毛 + 浅色胸腹 + 粉色耳内 + 突出于头部的白眼球 / 琥珀虹膜 / 黑瞳孔 + 发光 + 背光晕，
 * 黑色墨线外壳负责把轮廓从深色背景里勾出来。朝向 −x（侧脸），左右对称，任意角度都读得出是狼。
 */
export function wolfPro() {
  const FUR = 0xaab0cc, FUR_D = 0x6a7090, CHEST = 0xf0edf6, INNER = 0xf4a7ba, TOOTH = 0xfffaf0;
  const g = new THREE.Group();
  const body = put(g, ball(1.05, FUR, true), 0.7, 1.2, 0); body.scale.set(1.45, 0.88, 0.84);
  put(g, ball(0.62, CHEST, true, 0.02), -0.35, 1.18, 0.0).scale.set(1.0, 1.05, 0.95);        // 胸前浅色毛，体量小于身体，不穿出
  const head = new THREE.Group(); put(g, head, -0.62, 1.95, 0);
  put(head, ball(0.78, FUR, true), 0, 0, 0);
  for (const s of [-1, 1]) {
    const ear = cone(0.32, 1.0, FUR_D, 4); ear.position.set(0.1, 0.6, s * 0.4); ear.rotation.z = -0.18; head.add(ear);
    const inn = cone(0.18, 0.7, INNER, 4, 0.01); inn.position.set(0.08, 0.64, s * 0.4 + s * 0.06); inn.rotation.z = -0.18; inn.scale.z = 0.7; head.add(inn);
    // 眼：白眼球 + 琥珀虹膜 + 黑瞳孔，全部突出头球表面（z = ±0.55 处头球表面 ≈ 0.57）
    const ez = s * 0.56;
    put(head, ball(0.17, 0xfff6e0, false, 0.015), -0.47, 0.2, ez);
    put(head, ball(0.115, 0xffa81c, false, 0), -0.55, 0.2, ez + s * 0.07);
    put(head, ball(0.055, 0x120808, false, 0), -0.61, 0.2, ez + s * 0.1);
    const gl = sprite3D('glow', 1.1, 0xffa020, true, 0.7); gl.position.set(-0.5, 0.2, ez + s * 0.15); head.add(gl);
    (g.userData.glows ??= []).push(gl);
    // 颊毛
    put(head, cone(0.2, 0.5, FUR, 4, 0.02), -0.1, -0.5, s * 0.5).rotation.set(0, 0, 2.7);
  }
  const snout = put(head, box(1.0, 0.38, 0.58, FUR), -0.8, -0.1, 0);
  put(head, ball(0.14, 0x181018, true, 0.02), -1.32, 0.04, 0);                              // 鼻头
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) put(snout, cone(0.06, 0.22, TOOTH, 5, 0.01), -0.38 + i * 0.28, -0.14, s * 0.2).rotation.x = PI;
  const jaw = new THREE.Group(); jaw.position.set(-0.22, -0.26, 0); head.add(jaw);
  put(jaw, box(0.9, 0.24, 0.48, FUR_D), -0.52, -0.1, 0);
  put(jaw, box(0.7, 0.04, 0.34, 0xd8344a, 0), -0.55, 0.12, 0);                              // 舌头
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) put(jaw, cone(0.055, 0.2, TOOTH, 5, 0.01), -0.82 + i * 0.25, 0.14, s * 0.18);
  // 背毛、尾巴（尾尖白）、四肢（深色爪）
  const tail = put(g, cone(0.34, 1.5, FUR, 5), 2.15, 1.4, 0); tail.rotation.z = -0.95;
  put(g, ball(0.2, CHEST, true, 0.02), 2.9, 2.25, 0);
  for (const [x, z] of [[-0.15, 0.5], [-0.15, -0.5], [1.45, 0.48], [1.45, -0.48]]) {
    put(g, box(0.3, 1.0, 0.3, FUR), x, 0.0, z);
    put(g, box(0.4, 0.14, 0.44, FUR_D), x - 0.05, 0.0, z);
  }
  g.userData.jaw = jaw; g.userData.head = head; g.userData.tail = tail;
  return g;
}
