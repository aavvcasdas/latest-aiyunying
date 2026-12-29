// 走路与飘发样板：每位高清角色各占七镜，逐项验证移植自《神的随波逐流》工程（src/mv/actors.ts）
// 的处理在模板 Actor 上的样子：
// 1) frontwalk 正面小步走：frontWalkBy 顶点着色器交替抬腿（正面帧合成），自带前倾与飘发提速；
// 2) wind     强风飘发：wind() 两鬓垂发带随风摆动、发梢增益、钟摆下垂（头部椭圆锁定）；
// 3) sidewalk 侧走行走：walkX 真实走路格 + wind() 叠飘发；
// 4) headlean 呼吸+刚体歪头+前倾：breath()/head()/lean()（顶点 §2/§4/§5）；
// 5) land     落地回弹：阻尼弹簧挤压 sq = 0.08·e^(−8Δt)·cos(20Δt)（模板 _sq 符号与原工程相反，已翻转）；
// 6) blend    动作过渡：transition() 正面→眨眼（原工程 clipKeys 的 0.13s 平滑混合在模板的对应机制）；
// 7) hopbeat  节拍跳跃：act('hop')（龙娘用 hover）随节拍起伏 + 落地挤压脉冲（原工程 hop() 辅助函数的对应）。
import * as THREE from 'three';
import { CAST_SETS, type Actor, type CharId } from '@tpl/actors';
import { cam, type Kit, type ShotDef } from '@tpl/core';
import { FONT } from '@tpl/fonts';
import { canvasTex, disc } from '@tpl/kit';

function actionLabel(text: string): THREE.Sprite {
  const tex = canvasTex(640, 56, (c) => {
    c.fillStyle = 'rgba(8, 12, 24, 0.9)';
    c.fillRect(0, 0, 640, 56);
    c.strokeStyle = '#86efac';
    c.lineWidth = 2;
    c.strokeRect(1, 1, 638, 54);
    c.fillStyle = '#e5e7eb';
    c.font = `bold 26px ${FONT}`;
    c.textBaseline = 'middle';
    c.fillText(text, 14, 29);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  s.scale.set(4.4, 0.38, 1);
  return s;
}

function stage(k: Kit, label: string) {
  k.add(disc(60, 0x18223a, -0.02));
  k.add(actionLabel(label), 0, 3.05, 0);
}

const A = cam([0, 1.8, 7], [0, 1.4, 0], 34);

const CHARS: { id: CharId; name: string }[] = [
  { id: 'whale', name: '本鲸' },
  { id: 'bigfish', name: '本鲸扮小克' },
  { id: 'claude', name: '小克' },
  { id: 'gemini', name: '哈吉米' },
  { id: 'gpt', name: '龙娘' },
];

type Run = (actor: Actor, t: number, u: number) => void;
function one(id: CharId, suffix: string, title: string, note: string, label: string, run: Run): ShotDef {
  return {
    id: `${id}_${suffix}`,
    look: 'day',
    title,
    note,
    cast: [id],
    build: (k: Kit) => {
      stage(k, label);
      const actor = k.actor(id);
      return ({ t, u }) => {
        run(actor, t, u);
        return A;
      };
    },
  };
}

export const SHOTS: ShotDef[] = CHARS.flatMap(({ id, name }) => [
  one(id, 'frontwalk', `${name} · 正面小步走（抬腿+飘发）`,
    '正面小步走向镜头：顶点着色器交替抬腿合成步态，自带前倾与飘发提速。',
    `${name} 正面小步走`,
    (a, t, u) => { a.size(1.7).frontWalkBy(u * 4.2, 1.15, 0).wind(1.08, 0, t).at(0, 0, -2.4 + 4.2 * u).noShadow(); }),
  one(id, 'wind', `${name} · 飘发（强风）`,
    '正面站立，强风下两鬓垂发摆动、发梢钟摆下垂，头部保持不变形。',
    `${name} 飘发 强风`,
    (a, t) => { a.front(t).wind(1.5, 0.7).at(0, 0, 0).size(1.7).noShadow(); }),
  one(id, 'sidewalk', `${name} · 侧走行走（飘发）`,
    '沿画面侧向行走（真实走路格），同时叠加迎面风飘发。',
    `${name} 侧走 飘发`,
    (a, t, u) => { a.walkX(-1.8, 1.8, u, 0, 0).wind(1.1, -0.6, t).size(1.7).noShadow(); }),
  one(id, 'headlean', `${name} · 呼吸·歪头·前倾`,
    '背呼吸微动、颈部刚体歪头、绕脚底前倾，同时保留轻风飘发。',
    `${name} 呼吸歪头前倾`,
    (a, t) => { a.front(t).breath(1).head(0.18).lean(0.08).wind(0.9, 0.3).at(0, 0, 0).size(1.7).noShadow(); }),
  one(id, 'land', `${name} · 落地回弹（弹簧挤压）`,
    '从天而降：下坠时强风拉发，落地以阻尼弹簧挤压回弹后站稳。',
    `${name} 落地回弹`,
    (a, t) => {
      const fallEnd = 0.9;
      if (t < fallEnd) {
        const g = t / fallEnd;
        a.front(t).wind(1.8, 0).at(0, (1 - g * g) * 3.4, 0).sq(0.05).size(1.7).noShadow();
      } else {
        const dt = t - fallEnd;
        a.front(t).wind(1.0, 0).at(0, 0, 0).sq(0.08 * Math.exp(-dt * 8) * Math.cos(dt * 20)).size(1.7).noShadow();
      }
    }),
  one(id, 'blend', `${name} · 动作过渡（transition）`,
    '正面帧在这一镜内过渡到眨眼帧（模板 transition 机制，对应原工程 clipKeys 的动作切换混合）。',
    `${name} 动作过渡`,
    (a, t, u) => {
      const [f0, f1] = CAST_SETS[id].front;
      const p = Math.min(1, Math.max(0, (u - 0.25) / 0.5));
      a.transition(f0, f1, p).at(0, 0, 0).size(1.7).noShadow();
    }),
  one(id, 'hopbeat', `${name} · 节拍跳跃`,
    '随节拍起伏（135bpm）：动作帧随节拍切换，落地瞬间挤压脉冲（龙娘用 hover 悬浮代替 hop）。',
    `${name} 节拍跳跃`,
    (a, t) => {
      const u = (t * 2.25) % 1;
      const arcU = Math.min(1, Math.max(0, (u - 0.18) / 0.82));
      const lift = Math.sin(arcU * Math.PI) * 0.22;
      const sqP = u < 0.16 ? Math.sin((u / 0.16) * Math.PI) * 0.07 : 0;
      a.act(id === 'gpt' ? 'hover' : 'hop', t).at(0, lift, 0).sq(sqP).size(1.7).noShadow();
    }),
]);
