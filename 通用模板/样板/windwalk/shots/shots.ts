// 走路与飘发样板：验证移植自《神的随波逐流》工程（src/mv/actors.ts）的处理在模板 Actor 上的样子——
// 1) 正面小步走：frontWalkBy 顶点着色器交替抬腿（正面帧合成），走路自带飘发提速；
// 2) 飘发：wind() 两鬓垂发带随风摆动、发梢增益、钟摆下垂（头部椭圆锁定不变形）；
// 3) 侧走行走帧 + wind()：真实走路格外再叠飘发；
// 4) 落地回弹：落地震荡 sq = -0.08·e^(−8Δt)·cos(20Δt)（模板 _sq 符号相反，shot 内翻转）+ 落地前后风速变化。
import * as THREE from 'three';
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

export const SHOTS: ShotDef[] = [
  {
    id: 'whale_frontwalk',
    look: 'day',
    title: '本鲸 · 正面小步走（飘发提速）',
    note: '本鲸正面小步走向镜头：顶点着色器交替抬腿，步态按距离驱动，走路时飘发自动提速。',
    cast: ['whale'],
    build: (k: Kit) => {
      stage(k, '本鲸 · 正面小步走');
      const actor = k.actor('whale');
      return ({ t, u }) => {
        const z = -2.4 + 4.2 * u;
        actor.size(1.7).frontWalkBy(u * 4.2, 1.15, 0).wind(1.08, 0, t).at(0, 0, z).noShadow();
        return A;
      };
    },
  },
  {
    id: 'whale_wind',
    look: 'day',
    title: '本鲸 · 飘发（强风）',
    note: '本鲸正面站立，强风下两鬓垂发摆动、发梢钟摆下垂，头部保持不变形。',
    cast: ['whale'],
    build: (k: Kit) => {
      stage(k, '本鲸 · 飘发 强风');
      const actor = k.actor('whale');
      return ({ t }) => {
        actor.front(t).wind(1.5, 0.7).at(0, 0, 0).size(1.7).noShadow();
        return A;
      };
    },
  },
  {
    id: 'bigfish_sidewalk',
    look: 'day',
    title: '本鲸扮小克 · 侧走行走（飘发）',
    note: '本鲸扮小克沿画面侧向行走（真实走路格），同时叠加迎面风飘发。',
    cast: ['bigfish'],
    build: (k: Kit) => {
      stage(k, '本鲸扮小克 · 侧走 飘发');
      const actor = k.actor('bigfish');
      return ({ t, u }) => {
        actor.walkX(-1.8, 1.8, u, 0, 0).wind(1.1, -0.6, t).size(1.7).noShadow();
        return A;
      };
    },
  },
  {
    id: 'gemini_land',
    look: 'day',
    title: '哈吉米 · 落地回弹（弹簧挤压+飘发）',
    note: '哈吉米从天而降：下坠时强风拉发，落地以阻尼弹簧挤压回弹（sq = 0.08·e^(−8Δt)·cos(20Δt)，模板符号与原工程相反已翻转）。',
    cast: ['gemini'],
    build: (k: Kit) => {
      stage(k, '哈吉米 · 落地回弹');
      const actor = k.actor('gemini');
      const fallEnd = 0.9;
      return ({ t }) => {
        if (t < fallEnd) {
          const g = t / fallEnd;
          actor.front(t).wind(1.8, 0).at(0, (1 - g * g) * 3.4, 0).sq(0.05).size(1.7).noShadow();
        } else {
          const dt = t - fallEnd;
          const sqLand = 0.08 * Math.exp(-dt * 8) * Math.cos(dt * 20);
          actor.front(t).wind(1.0, 0).at(0, 0, 0).sq(sqLand).size(1.7).noShadow();
        }
        return A;
      };
    },
  },
];
