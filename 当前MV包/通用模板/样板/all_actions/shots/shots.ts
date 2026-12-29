// 全人物动作样片镜头：每位角色的每个派生动作一个全屏镜头（另加一段横穿行走），
// 直接用模板 FilmEngine / Actor.act() 渲染——检查补丁高清替换后所有人物与动作在成片里的样子。
// 豆包不在补丁图集内，仍走旧 Q 版图集，同一条管线里对比看。
import * as THREE from 'three';
import { ACTIONS, type CharId } from '@tpl/actors';
import { cam, type Kit, type ShotDef } from '@tpl/core';
import { FONT } from '@tpl/fonts';
import { canvasTex, disc } from '@tpl/kit';

const CHARS: { id: CharId; name: string }[] = [
  { id: 'whale', name: '本鲸' },
  { id: 'bigfish', name: '本鲸扮小克' },
  { id: 'gpt', name: '龙娘' },
  { id: 'claude', name: '小克' },
  { id: 'gemini', name: '哈吉米' },
  { id: 'doubao', name: '豆包' },
];

function actionLabel(text: string): THREE.Sprite {
  const tex = canvasTex(640, 56, (c) => {
    c.fillStyle = 'rgba(8, 12, 24, 0.9)';
    c.fillRect(0, 0, 640, 56);
    c.strokeStyle = '#86efac';
    c.lineWidth = 2;
    c.strokeRect(1, 1, 638, 54);
    c.fillStyle = '#e5e7eb';
    c.font = `bold 26px ${FONT}`; // 预检要求：画字用模板字体（否则字形随机器漂移）
    c.textBaseline = 'middle';
    c.fillText(text, 14, 29);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  s.scale.set(4.4, 0.38, 1);
  return s;
}

function stage(k: Kit, id: CharId, label: string) {
  k.add(disc(60, 0x18223a, -0.02));
  k.add(actionLabel(label), 0, 3.05, 0);
  return k.actor(id);
}

export const SHOTS: ShotDef[] = CHARS.flatMap(({ id, name }) => {
  const A = cam([0, 1.8, 7], [0, 1.4, 0], 34);
  const byAction = Object.keys(ACTIONS[id]).map((aname) => ({
    id: `${id}_${aname}`,
    look: 'day' as const,
    title: `${name} · ${aname} ${ACTIONS[id][aname].label}`,
    note: `${name}的派生动作「${aname}」（${ACTIONS[id][aname].label}），经模板 Actor.act() 播放。`,
    cast: [id],
    build: (k: Kit) => {
      const actor = stage(k, id, `${name} ${aname}`);
      return ({ t }: { t: number }) => {
        actor.act(aname, t).at(0, 0, 0).size(1.7).noShadow();
        return A;
      };
    },
  }));
  const walkShot: ShotDef = {
    id: `${id}_walk`,
    look: 'day',
    title: `${name} · walk 行走`,
    note: `${name}沿画面横穿，步态由行走距离驱动。`,
    cast: [id],
    build: (k: Kit) => {
      const actor = stage(k, id, `${name} walk`);
      return ({ u }) => {
        actor.walkX(-1.6, 1.6, u, 0, 0).size(1.7).noShadow();
        return A;
      };
    },
  };
  return [...byAction, walkShot];
});
