// 飘发走路样板：验证移植自《神的随波逐流》工程的走路抬腿 + 护头飘发在模板 Actor 上的样子。
// 卡点为手工规划轴（measured=false），只出无声样片，供预览台逐镜检查。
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
