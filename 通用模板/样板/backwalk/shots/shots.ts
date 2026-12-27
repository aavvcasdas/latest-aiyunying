// 背走样板镜头：验证本鲸 / 本鲸扮小克的背走处理（移植自《蝴蝶》opus5.6 工程 chars.ts 的 showBack）。
// 没有背走动画帧：单张 back 定格姿势经 Actor.backWalkBy() 按距离合成步态（重心摆动/落地压扁/浮动），
// 着色器里两腿交替抬起、尾巴随步摆动；walkAway() 是背对镜头走远的走法，back() 是背向站立呼吸。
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
    id: 'whale_backwalk',
    look: 'day',
    title: '本鲸 · 背走（walkAway）',
    note: '本鲸背对镜头走进场景深处，步态由背走距离驱动（backWalkBy 合成步态）。',
    cast: ['whale'],
    build: (k: Kit) => {
      stage(k, '本鲸 · 背走 walkAway');
      const actor = k.actor('whale');
      return ({ u }) => {
        actor.walkAway(1.8, -2.8, u, 0, 0).size(1.7).noShadow();
        return A;
      };
    },
  },
  {
    id: 'bigfish_backwalk',
    look: 'day',
    title: '本鲸扮小克 · 背走（斜行走远）',
    note: '本鲸扮小克斜向背走远离，位置自算、步态由走过的距离驱动（backWalkBy）。',
    cast: ['bigfish'],
    build: (k: Kit) => {
      stage(k, '本鲸扮小克 · 背走 斜行');
      const actor = k.actor('bigfish');
      const dx = 2.8, dz = -4.6;
      const total = Math.hypot(dx, dz);
      return ({ u }) => {
        actor.backWalkBy(u * total).at(-1.4 + dx * u, 0, 1.8 + dz * u).size(1.7).noShadow();
        return A;
      };
    },
  },
  {
    id: 'whale_back',
    look: 'day',
    title: '本鲸 · 背向站立（back）',
    note: '本鲸背向站立，back 姿势 + 缓慢呼吸浮动/摇摆（无步态）。',
    cast: ['whale'],
    build: (k: Kit) => {
      stage(k, '本鲸 · 背向站立 back');
      const actor = k.actor('whale');
      return ({ t }) => {
        actor.back(t).at(0, 0, 0).size(1.7).noShadow();
        return A;
      };
    },
  },
];
