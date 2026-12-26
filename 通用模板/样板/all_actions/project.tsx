// 全人物动作样片：六位角色的每个动作各占一段（外加一次横穿行走），
// 用真实模板引擎在 720p 下渲染，检查高清替换后的全部人物与动作。
// 卡点为手工规划轴（measured=false），只出无声样片。
import { defineProject, type CueFile } from '@tpl/project';
import cues from './cues.json';
import film from './film.json';
import { SHOTS } from './shots/shots';

export default defineProject({
  id: film.id,
  kind: 'day',
  title: film.title,
  cues: cues as CueFile,
  shots: SHOTS,
  planShots: SHOTS.map((s, i) => ({ id: s.id, cue: i })),
  planOptions: { tail: 0.8, beat: 'none' },
  subtitle: 'lyric',
  lyricTone: 'gold',
});
