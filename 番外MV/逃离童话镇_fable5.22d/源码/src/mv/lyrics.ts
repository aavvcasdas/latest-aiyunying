/**
 * 歌词时间轴 + 字面排版方案。
 * 时间来自分支工程对原曲的逐词实测（逐词识别 + 拍点吸附），本工程又用离线节拍分析复核了 117.5 BPM 网格。
 * w = [起始秒, 词]；词前带空格 = 原歌词里的气口。
 */
export type Anim = 'rise' | 'cut' | 'slam';
export interface Plan {
  /** none=由场景自己排字；en=英文念白；row=横排（可折行/阶梯）；vert=竖排 */
  k: 'none' | 'en' | 'row' | 'vert';
  x?: number; y?: number; size?: number; font?: 'serif' | 'hei' | 'brush' | 'cute';
  align?: 'l' | 'c' | 'r'; step?: number; br?: number; indent?: number; cols?: number[]; em?: number[];
  col?: string; acc?: string; stroke?: string; anim?: Anim; rot?: number;
}
export interface Line { a: number; b: number; sec: string; w: [number, string][]; zh?: string; p: Plan }

const RED = '#ff3355', GOLD = '#ffd24a', CYAN = '#5ff0ff', VIO = '#c59bff';
const INK = 'rgba(8,4,14,.9)';

export const LINES: Line[] = [
  /* ── 序章：英文念白（古书页） ── */
  { a: 2.1, b: 7.9, sec: 'PROLOGUE', zh: '古老的童话里，小红帽迷了路——', w: [[2.2, 'In the old fairy tales,'], [5.4, 'Little Red Riding Hood'], [6.5, 'gets lost,']], p: { k: 'en' } },
  { a: 8.15, b: 11.95, sec: 'PROLOGUE', zh: '遇见大灰狼……然后，被吃掉。', w: [[8.24, 'meets the Big Bad Wolf...'], [10.1, 'and is eaten.']], p: { k: 'en' } },
  { a: 12.05, b: 17.15, sec: 'PROLOGUE', zh: '而故事的最后？公主和王子总要结婚，', w: [[12.18, 'And in the end?'], [13.82, 'The princess and the prince'], [15.24, 'always get married,']], p: { k: 'en' } },
  { a: 17.2, b: 20.3, sec: 'PROLOGUE', zh: '从此“幸福地生活在一起”。', w: [[17.34, 'and live'], [17.94, '“happily ever after.”']], p: { k: 'en' } },
  { a: 20.35, b: 21.45, sec: 'PROLOGUE', zh: '停！', w: [[20.42, 'Stop!']], p: { k: 'none' } },
  { a: 21.5, b: 23.2, sec: 'PROLOGUE', zh: '我不喜欢这个故事。', w: [[21.6, 'I'], [21.8, "don't"], [21.95, 'like'], [22.14, 'that'], [22.36, 'story.']], p: { k: 'none' } },
  { a: 23.25, b: 24.5, sec: 'PROLOGUE', zh: '我们可以改写它！', w: [[23.32, 'We'], [23.48, 'CAN'], [23.68, 'CHANGE'], [23.9, 'IT!']], p: { k: 'none' } },

  /* ── 主歌一：小红帽 ── */
  { a: 28.5, b: 32.5, sec: 'VERSE 1', w: [[28.58, '小红帽'], [29.3, '迷失在'], [30.0, '森林'], [30.54, ' 提着'], [31.08, '糕点篮']],
    p: { k: 'row', x: 130, y: 205, size: 96, font: 'serif', br: 3, indent: 190, em: [0], acc: RED } },
  { a: 32.5, b: 36.4, sec: 'VERSE 1', w: [[32.58, '外婆的'], [33.14, '叮咛'], [33.44, '是'], [33.66, '你要'], [34.14, '乖巧'], [34.68, '与'], [35.0, '和善']],
    p: { k: 'row', x: 960, y: 190, size: 84, font: 'serif', align: 'c', em: [4, 6], acc: GOLD } },
  { a: 36.45, b: 40.05, sec: 'VERSE 1', w: [[36.54, '狼的'], [37.42, '肚腹里'], [38.4, '哦'], [38.62, '一片'], [39.36, '黑暗']],
    p: { k: 'vert', x: 330, y: 170, size: 100, font: 'serif', cols: [2], em: [4], acc: RED } },
  { a: 40.05, b: 40.95, sec: 'VERSE 1', w: [[40.1, '多么'], [40.6, '夸张']], p: { k: 'none' } },
  { a: 40.95, b: 44.7, sec: 'VERSE 1', w: [[41.0, '剧本说：'], [41.8, '要等待'], [42.36, '猎人来'], [42.8, '剖开'], [43.36, '这'], [43.58, '磨难']],
    p: { k: 'row', x: 120, y: 190, size: 76, font: 'serif', br: 3, indent: 150, em: [5], acc: RED } },

  /* ── 主歌二：小美人鱼 ── */
  { a: 44.75, b: 48.8, sec: 'VERSE 2', w: [[44.8, '小美人鱼'], [45.88, '浮上'], [46.4, '海面'], [46.92, '歌声'], [47.42, '多'], [47.68, '璀璨']],
    p: { k: 'vert', x: 1730, y: 150, size: 96, font: 'serif', cols: [3], em: [5], acc: CYAN } },
  { a: 48.85, b: 52.85, sec: 'VERSE 2', w: [[48.92, '女巫的'], [49.48, '交易'], [49.82, '是'], [50.02, '割让'], [50.5, '歌喉的'], [51.4, '谈判']],
    p: { k: 'row', x: 960, y: 185, size: 84, font: 'serif', align: 'c', em: [3, 5], acc: VIO } },
  { a: 52.9, b: 56.35, sec: 'VERSE 2', w: [[52.96, '刀尖上'], [54.0, '跳舞'], [54.86, ' 等待'], [55.12, '王子的'], [55.86, '青睐']],
    p: { k: 'row', x: 120, y: 190, size: 88, font: 'serif', br: 2, indent: 150, em: [0], acc: RED } },
  { a: 56.35, b: 57.38, sec: 'VERSE 2', w: [[56.4, '多么'], [56.96, '荒诞']], p: { k: 'none' } },
  { a: 57.38, b: 60.9, sec: 'VERSE 2', w: [[57.42, '剧本说：'], [58.14, '泡沫的'], [58.64, '升华'], [58.88, '是'], [59.16, '真爱的'], [59.9, '模样']],
    p: { k: 'row', x: 120, y: 190, size: 76, font: 'serif', br: 3, indent: 150, em: [1], acc: CYAN } },

  /* ── 预副歌：高塔 / 恶龙 / 梦 / 钥匙 ── */
  { a: 60.92, b: 64.85, sec: 'PRE-CHORUS', w: [[60.98, '高塔'], [61.94, '是'], [62.2, '棺椁'], [63.08, '纺锤'], [63.72, '是'], [63.82, '预设的'], [64.54, '网']],
    p: { k: 'vert', x: 330, y: 150, size: 104, font: 'serif', cols: [3], em: [2, 6], acc: VIO, anim: 'cut' } },
  { a: 64.88, b: 69.1, sec: 'PRE-CHORUS', w: [[64.92, '恶龙'], [65.94, '是'], [66.32, '借口'], [67.08, '印证'], [67.38, '王子'], [67.84, '多'], [68.14, '勇敢']],
    p: { k: 'vert', x: 1740, y: 150, size: 104, font: 'serif', cols: [3], em: [2], acc: GOLD, anim: 'cut' } },
  { a: 69.15, b: 72.58, sec: 'PRE-CHORUS', w: [[69.2, '童话'], [70.06, '造的'], [70.62, '梦'], [71.24, ' 何时'], [71.5, '才能'], [71.92, '想'], [72.18, '明白']],
    p: { k: 'row', x: 960, y: 185, size: 90, font: 'serif', align: 'c', em: [2, 6], acc: GOLD, anim: 'cut' } },
  { a: 72.6, b: 76.5, sec: 'PRE-CHORUS', w: [[72.64, '吻'], [73.12, '如果是'], [73.86, '钥匙'], [74.2, ' 为何'], [74.76, '我'], [75.02, '打'], [75.28, '不'], [75.52, '开']],
    p: { k: 'row', x: 960, y: 190, size: 92, font: 'serif', align: 'c', em: [0, 5, 6, 7], col: '#15101a', acc: '#e3203e', stroke: 'rgba(255,255,255,.95)', anim: 'cut' } },

  /* ── 副歌 ── */
  { a: 76.7, b: 77.5, sec: 'CHORUS', w: [[76.76, '去'], [77.24, '他'], [77.42, '的，']], p: { k: 'none' } },
  { a: 77.5, b: 79.48, sec: 'CHORUS', w: [[77.52, '乖巧'], [78.12, '只会'], [78.58, '饲养'], [79.14, '恶狼']],
    p: { k: 'row', x: 960, y: 205, size: 124, font: 'hei', align: 'c', em: [3], acc: RED, anim: 'slam' } },
  { a: 79.48, b: 80.8, sec: 'CHORUS', w: [[79.52, '我要'], [79.76, '驯服'], [80.08, '龙的'], [80.46, '翅膀']],
    p: { k: 'row', x: 960, y: 950, size: 124, font: 'hei', align: 'c', em: [3], acc: GOLD, anim: 'slam' } },
  { a: 80.8, b: 81.6, sec: 'CHORUS', w: [[80.84, '去'], [81.32, '他'], [81.48, '的，']], p: { k: 'none' } },
  { a: 81.6, b: 83.46, sec: 'CHORUS', w: [[81.62, '沉默'], [82.12, '只能'], [82.64, '交换'], [83.16, '假象']],
    p: { k: 'row', x: 960, y: 205, size: 124, font: 'hei', align: 'c', em: [3], acc: CYAN, anim: 'slam' } },
  { a: 83.46, b: 84.92, sec: 'CHORUS', w: [[83.5, '这次'], [83.82, '不用'], [84.1, '王子'], [84.56, '登场']],
    p: { k: 'row', x: 960, y: 205, size: 124, font: 'hei', align: 'c', em: [1], acc: RED, anim: 'slam' } },
  { a: 84.92, b: 86.9, sec: 'CHORUS', w: [[84.96, '如果'], [85.52, '被'], [85.98, '爱'], [86.24, '才是'], [86.46, '终章——']],
    p: { k: 'row', x: 960, y: 945, size: 108, font: 'serif', align: 'c', em: [1, 2], col: '#2b1608', acc: '#c8102e', stroke: 'rgba(255,246,224,.95)', anim: 'slam' } },
  { a: 86.9, b: 89.1, sec: 'CHORUS', w: [[86.94, '我要'], [87.58, '自己'], [88.1, '写'], [88.52, '答案']],
    p: { k: 'row', x: 960, y: 945, size: 124, font: 'hei', align: 'c', em: [1], col: '#15101a', acc: '#e3203e', stroke: 'rgba(255,255,255,.95)', anim: 'slam' } },
  { a: 89.1, b: 93.05, sec: 'CHORUS', w: [[89.14, '我宁愿…'], [89.76, '自己'], [90.3, '拿起'], [91.08, '猎枪！']],
    p: { k: 'row', x: 960, y: 950, size: 116, font: 'hei', align: 'c', em: [1], acc: RED, anim: 'slam' } },
  { a: 93.08, b: 96.98, sec: 'CHORUS', w: [[93.13, '毙掉'], [93.76, '这'], [93.88, '循环的'], [95.28, '回响！']],
    p: { k: 'row', x: 960, y: 950, size: 124, font: 'hei', align: 'c', em: [0], acc: GOLD, anim: 'slam' } },
  { a: 96.98, b: 102.6, sec: 'CHORUS', w: [[97.05, '我'], [97.51, '对'], [97.7, '此！'], [97.98, '感'], [99.01, '到'], [99.38, '厌'], [99.92, '烦！']], p: { k: 'none' } },
];

export const DEF = { col: '#ffffff', acc: RED, stroke: INK };
/** 取词时刻：W(行, 词) */
export const wt = (li: number, wi: number) => LINES[li].w[wi][0];
export const lineAt = (t: number) => { for (let i = 0; i < LINES.length; i++) if (t >= LINES[i].a && t < LINES[i].b) return i; return -1; };

/** 段落（用于 HUD 与进度条） */
export const SECTIONS: { a: number; name: string; zh: string }[] = [
  { a: 0, name: 'PROLOGUE', zh: '序章 · 旧童话' },
  { a: 24.5, name: 'TITLE', zh: '标题 · 登场人物' },
  { a: 28.54, name: 'VERSE 1', zh: '主歌一 · 小红帽' },
  { a: 44.75, name: 'VERSE 2', zh: '主歌二 · 小美人鱼' },
  { a: 60.92, name: 'PRE-CHORUS', zh: '预副歌 · 高塔与恶龙' },
  { a: 76.7, name: 'CHORUS', zh: '副歌 · 去他的' },
  { a: 102.9, name: 'OUTRO', zh: '尾声 · 由我续写' },
];
export const sectionAt = (t: number) => { let s = SECTIONS[0]; for (const x of SECTIONS) if (t >= x.a) s = x; return s; };
