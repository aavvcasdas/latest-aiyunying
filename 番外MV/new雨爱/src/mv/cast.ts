import whale from '../assets/cast/whale.png';
import claude from '../assets/cast/claude.png';
import gpt from '../assets/cast/gpt.png';
import gemini from '../assets/cast/gemini.png';
import kimi from '../assets/cast/kimi.png';
import zai from '../assets/cast/zai.png';
import qwen from '../assets/cast/qwen.png';
import doubao from '../assets/cast/doubao.png';

export type CastId = 'W' | 'C' | 'G' | 'M' | 'K' | 'Z' | 'Q' | 'D';
export type ProjectCharacter = 'whale' | 'claude' | 'gpt' | 'gemini' | 'kimi' | 'zai' | 'qwen' | 'doubao';

export interface CharCfg {
  id: CastId;
  key: ProjectCharacter;
  name: string;
  tag: string;
  color: string;
  portrait: string;
  front: string;
  walk: string;
  scale: number;
}

// Unmodified crops from the project's own character atlas.
export const CAST: CharCfg[] = [
  { id: 'W', key: 'whale', name: '本鲸', tag: '干饭 · 嘴硬', color: '#4a6ec8', portrait: whale, front: 'whale_idle', walk: 'walk_whale_', scale: 1 },
  { id: 'C', key: 'claude', name: '小克', tag: '温柔大小姐', color: '#e97639', portrait: claude, front: 'claude_front_0', walk: 'walk_claude_', scale: 1 },
  { id: 'G', key: 'gpt', name: '龙娘', tag: '稳稳接住', color: '#cabce2', portrait: gpt, front: 'gpt_boss_idle', walk: 'gpt_fly_', scale: 1 },
  { id: 'M', key: 'gemini', name: '猫娘', tag: '脑洞 · 跑神', color: '#a58be0', portrait: gemini, front: 'gemini_front_0', walk: 'walk_gemini_', scale: 1 },
  { id: 'K', key: 'kimi', name: 'Kimi', tag: '长文记事', color: '#424559', portrait: kimi, front: 'kimi_front_0', walk: 'walk_kimi_', scale: 1 },
  { id: 'Z', key: 'zai', name: '狐娘', tag: '打盹中', color: '#44404d', portrait: zai, front: 'zai_front_0', walk: 'walk_zai_', scale: 1 },
  { id: 'Q', key: 'qwen', name: '千问', tag: '这杯我请', color: '#7871b3', portrait: qwen, front: 'qwen_front_0', walk: 'walk_qwen_', scale: 1 },
  { id: 'D', key: 'doubao', name: '豆包', tag: '陪你接梗', color: '#61504a', portrait: doubao, front: 'doubao_cage_0', walk: 'walk_doubao_big_', scale: 1 },
];

export const CAST_BY_ID = Object.fromEntries(CAST.map((c) => [c.id, c])) as Record<CastId, CharCfg>;