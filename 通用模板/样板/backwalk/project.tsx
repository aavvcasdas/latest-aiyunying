// 背走样板：验证本鲸 / 本鲸扮小克的背走处理（backWalkBy / walkAway / back）。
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
