import { CAST } from './cast';

// 《雨爱》思鱼版：歌词时间沿用原曲实测（句起点与音轨对齐），每句配一条抽象吐槽。
export const DURATION = 131.2;
export const AUDIO_DURATION = 131.267;

export interface Lyric {
  s: number;
  e: number;
  text: string;
  note: string;
  tag: string;
}

export const LYRICS: Lyric[] = [
  { s: 16.891, e: 19.46, text: '窗外的天气', note: '今日有鱼，降水概率 100%', tag: '预报' },
  { s: 21.335, e: 25.2, text: '就像是你多变的表情', note: '晴、阴、雨、鱼，四种表情循环播放', tag: '小克' },
  { s: 26.89, e: 31.16, text: '下雨了 雨陪我哭泣', note: '本肥鱼没哭，是鱼雨。（正在哭着干饭）', tag: '本鲸' },
  { s: 33.186, e: 37.68, text: '看不清 我也不想看清', note: '视力 0.1，饭盆 0.0', tag: '本鲸' },
  { s: 38.741, e: 42.15, text: '离开你 我安静的抽离', note: '抽离 = 抽纸 + 离场，已读不回', tag: '小克' },
  { s: 42.444, e: 44.9, text: '不忍揭晓的剧情', note: '盲盒开箱，内含：一条鱼', tag: '盲盒' },
  { s: 45.407, e: 47.9, text: '我的泪流在心里', note: '泪水内部循环，通透认证', tag: '通透' },
  { s: 48.369, e: 50.5, text: '学会放弃', note: '放弃成功率 0%，实际坚持 0.6 秒', tag: '本鲸' },
  { s: 51.332, e: 53.7, text: '听雨的声音 一滴滴清晰', note: '咚 · 啪 · 噗通，清晰度 100%', tag: 'Kimi' },
  { s: 53.924, e: 58.7, text: '你的呼吸像雨滴渗入我的爱里', note: '龙姐：稳稳接住你。渗透率上升中', tag: '龙娘' },
  { s: 59.479, e: 62.7, text: '真希望雨能下不停', note: '再来一碗，不许停', tag: '本鲸' },
  { s: 63.183, e: 68.6, text: '让想念继续 让爱变透明', note: '想念 +3 杯；透明度 −75%', tag: '千问' },
  { s: 69.108, e: 74.1, text: '我爱上给我勇气的 Rainie love', note: '勇气来源：铁盆。Rainie 是一条大鱼', tag: '勇气' },
  { s: 75.033, e: 77.5, text: '窗外的雨滴 一滴滴累积', note: '窗台库存：鱼（不能吃）', tag: '库存' },
  { s: 77.996, e: 82.4, text: '屋内的湿气像储存爱你的记忆', note: 'Kimi 把潮气存档了，长文预警', tag: 'Kimi' },
  { s: 83.181, e: 86.0, text: '真希望雨能下不停', note: '全员撑伞，伞上全是鱼', tag: '全员' },
  { s: 86.513, e: 92.3, text: '雨爱的秘密能一直延续', note: '绝密：其实只是想吃饭。请勿外传', tag: '秘密' },
  { s: 92.809, e: 99.3, text: '我相信我将会看到彩虹的美丽', note: '龙娘借过，云层让开，彩虹加载中', tag: '彩虹' },
  { s: 99.475, e: 101.25, text: '窗外的雨滴 一滴滴累积', note: '雨后重唱：这次是彩虹下的鱼', tag: '重唱' },
  { s: 101.327, e: 106.4, text: '屋内的湿气像储存爱你的记忆', note: '全员到齐，点名开始', tag: '点名' },
  { s: 107.252, e: 109.8, text: '真希望雨能下不停', note: '猫娘：等一下，那条鱼有点帅', tag: '猫娘' },
  { s: 110.585, e: 116.2, text: '雨爱的秘密能一直延续', note: '秘密 = 饭 + 你们', tag: '合影' },
  { s: 116.51, e: 123.2, text: '我相信我将会看到彩虹的美丽', note: '三、二、一，咔嚓。雨后合影', tag: '合影' },
];

export const BEAT = { period: 0.74066, first: 12.8178 };
export const beatPhase = (t: number) => {
  const x = (t - BEAT.first) / BEAT.period;
  return x - Math.floor(x);
};
export const beatPulse = (t: number) => Math.exp(-beatPhase(t) * 5);

export const CAST_INFO = CAST;
