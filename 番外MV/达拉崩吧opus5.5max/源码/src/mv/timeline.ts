// ─────────────────────────────────────────────────────────────────────────────
// 《达拉崩吧》软3D 童话剧场版 — 节拍网格 · 46 句逐词卡点歌词 · 62 镜快节奏分镜表
// 时长 132.77 s（严格对齐 dalabengba.mp4）；BPM 119.728（1 beat = 0.50114 s，1 bar = 2.00455 s）
// ─────────────────────────────────────────────────────────────────────────────

export const DUR = 132.77;
export const FPS = 24;
export const BPM = 119.728;
export const BEAT = 60 / BPM;
export const BAR = BEAT * 4;
export const PHASE = 0.035;
/** 切点比开口早两帧（与通用模板一致） */
export const LEAD = 2 / FPS;

export const beatAt = (k: number) => PHASE + k * BEAT;
export const barAt = (n: number) => PHASE + n * BAR;
export const beatPos = (t: number) => (t - PHASE) / BEAT;
export const beatPhase = (t: number) => {
  const b = beatPos(t);
  return b - Math.floor(b);
};

export type LyricKind = "line" | "name" | "wrong" | "say";
export type SpeakerId = "narrator" | "whale" | "claude" | "gpt" | "doubao";

export interface WordStamp {
  /** 该词首字在去空格歌词中的下标 */
  atChar: number;
  /** 屏幕弹出的视觉卡点短词 */
  tag: string;
  /** 颜色主题 */
  accent?: string;
}

export interface Lyric {
  i: number;
  t0: number;
  t1: number;
  text: string;
  kind: LyricKind;
  who: SpeakerId;
  /** 句内关键词卡点视觉印章（按对应字唱响时刻精准弹出） */
  stamps?: WordStamp[];
}

const L = (
  i: number,
  t0: number,
  t1: number,
  text: string,
  kind: LyricKind = "line",
  who: SpeakerId = "narrator",
  stamps?: WordStamp[],
): Lyric => ({ i, t0, t1, text, kind, who, stamps });

/** 46 条实测歌词时间轴 + 句内逐词视觉卡点印章 */
export const LYRICS: Lyric[] = [
  L(1, 18.08, 20.06, "很久很久以前", "line", "narrator", [
    { atChar: 0, tag: "童话序章", accent: "#ffd166" },
    { atChar: 4, tag: "王城晴空", accent: "#74c0fc" },
  ]),
  L(2, 20.08, 22.07, "巨龙突然出现", "line", "narrator", [
    { atChar: 0, tag: "⚠ 巨龙袭来!", accent: "#ff6b6b" },
    { atChar: 2, tag: "天色骤变!", accent: "#cc5de8" },
  ]),
  L(3, 22.09, 24.07, "带来灾难", "line", "narrator", [
    { atChar: 2, tag: "烈焰天灾!!", accent: "#ff922b" },
  ]),
  L(4, 24.09, 26.07, "带走了公主又消失不见", "line", "narrator", [
    { atChar: 3, tag: "掳走豆包公主!", accent: "#f783ac" },
    { atChar: 6, tag: "瞬移消失!", accent: "#b197fc" },
  ]),
  L(5, 26.09, 28.08, "王国十分危险", "line", "narrator", [
    { atChar: 0, tag: "全城告急!", accent: "#ff6b6b" },
    { atChar: 4, tag: "DANGER!!", accent: "#ffa94d" },
  ]),
  L(6, 28.1, 30.08, "世间谁最勇敢", "line", "narrator", [
    { atChar: 0, tag: "悬赏 999G", accent: "#ffd166" },
    { atChar: 3, tag: "谁敢应战？", accent: "#74c0fc" },
  ]),
  L(7, 30.1, 32.09, "一位勇者赶来", "line", "narrator", [
    { atChar: 2, tag: "★ 本鲸参上!", accent: "#4dabf7" },
    { atChar: 4, tag: "红围巾疾驰!", accent: "#ff6b6b" },
  ]),
  L(8, 32.11, 34.09, "大声喊", "line", "whale", [
    { atChar: 0, tag: "接单讨伐!!", accent: "#ffd166" },
  ]),
  L(9, 34.11, 36.1, "我要带上最好的剑", "line", "whale", [
    { atChar: 4, tag: "① 传说圣剑 ATK+99", accent: "#ffd166" },
  ]),
  L(10, 36.12, 38.1, "翻过最高的山", "line", "whale", [
    { atChar: 2, tag: "② 万仞雪峰登顶!", accent: "#74c0fc" },
  ]),
  L(11, 38.12, 40.11, "闯进最深的森林", "line", "whale", [
    { atChar: 2, tag: "③ 迷雾幽林突破!", accent: "#63e6be" },
  ]),
  L(12, 40.13, 42.11, "把公主带回到面前", "line", "whale", [
    { atChar: 1, tag: "④ 救回豆包 ♥", accent: "#f783ac" },
  ]),
  L(13, 42.13, 44.12, "国王非常高兴", "line", "narrator", [
    { atChar: 2, tag: "女王大喜!!", accent: "#ffd166" },
  ]),
  L(14, 44.14, 46.62, "忙问他的姓名", "say", "claude", [
    { atChar: 4, tag: "【勇者登记簿】", accent: "#ffa94d" },
  ]),
  L(15, 46.64, 49.63, "年轻人想了想", "line", "narrator", [
    { atChar: 0, tag: "起名脑暴中…", accent: "#74c0fc" },
    { atChar: 4, tag: "灵光一闪 💡", accent: "#ffd166" },
  ]),
  L(16, 49.65, 51.63, "他说 陛下我叫", "line", "whale", [
    { atChar: 2, tag: "高能真名预警!", accent: "#ff922b" },
  ]),
  L(17, 51.65, 54.14, "达拉崩吧斑得贝迪卜多比鲁翁", "name", "whale", [
    { atChar: 0, tag: "达拉崩吧!", accent: "#ffd166" },
    { atChar: 4, tag: "斑得贝迪!", accent: "#74c0fc" },
    { atChar: 8, tag: "13字溢出边框!!", accent: "#ff6b6b" },
  ]),
  L(18, 54.16, 55.39, "再说一次", "say", "claude", [
    { atChar: 0, tag: "羽毛笔折断!", accent: "#ff6b6b" },
  ]),
  L(19, 55.41, 58.15, "达拉崩吧斑得贝迪卜多比鲁翁", "name", "whale", [
    { atChar: 0, tag: "昵称格 8/8 已满!", accent: "#ffa94d" },
    { atChar: 8, tag: "撑裂 13/8 警报!!", accent: "#ff6b6b" },
  ]),
  L(20, 58.17, 59.4, "是不是", "say", "claude", [
    { atChar: 0, tag: "CPU 过载眩晕…", accent: "#cc5de8" },
  ]),
  L(21, 59.42, 62.16, "达拉崩吧斑得贝迪卜多比鲁翁", "name", "claude", [
    { atChar: 0, tag: "女王背诵挑战!", accent: "#ffa94d" },
    { atChar: 8, tag: "13层高塔封顶!", accent: "#63e6be" },
  ]),
  L(22, 62.18, 63.66, "啊对对", "say", "whale", [
    { atChar: 0, tag: "✓ 回答正确!", accent: "#51cf66" },
  ]),
  L(23, 63.68, 66.85, "达拉崩吧斑得贝迪卜多比鲁翁", "name", "whale", [
    { atChar: 0, tag: "全殿齐诵!", accent: "#ffd166" },
    { atChar: 8, tag: "黄金巨碑镇殿!!", accent: "#ff922b" },
  ]),
  L(24, 85.23, 87.21, "英雄达拉崩吧", "line", "narrator", [
    { atChar: 0, tag: "第二幕 · 远征启程!", accent: "#ffd166" },
  ]),
  L(25, 87.23, 89.22, "骑上最快的马", "line", "narrator", [
    { atChar: 2, tag: "SPD +999 疾风白马!", accent: "#74c0fc" },
  ]),
  L(26, 89.24, 91.22, "带着大家的希望", "line", "narrator", [
    { atChar: 4, tag: "全员祝福 ♥", accent: "#f783ac" },
  ]),
  L(27, 91.24, 93.23, "从城堡里出发", "line", "narrator", [
    { atChar: 4, tag: "QUEST START!", accent: "#63e6be" },
  ]),
  L(28, 93.25, 95.23, "战胜魔兽来袭", "line", "narrator", [
    { atChar: 2, tag: "三连斩 · 魔兽讨伐!", accent: "#ff922b" },
  ]),
  L(29, 95.25, 97.24, "获得十二金币", "line", "narrator", [
    { atChar: 2, tag: "+12 GOLD 入手!", accent: "#ffd166" },
  ]),
  L(30, 97.26, 99.24, "无数伤痕见证", "line", "narrator", [
    { atChar: 2, tag: "HP 濒危 · 咬牙坚持!", accent: "#ff6b6b" },
  ]),
  L(31, 99.26, 101.24, "他慢慢升级", "line", "narrator", [
    { atChar: 3, tag: "★ LEVEL UP! LV.1→18", accent: "#ffd166" },
  ]),
  L(32, 101.26, 103.25, "偏远美丽村庄", "line", "narrator", [
    { atChar: 2, tag: "风车花海 · 千问迎候", accent: "#b197fc" },
  ]),
  L(33, 103.27, 105.25, "打开所有宝箱", "line", "narrator", [
    { atChar: 0, tag: "三连开箱 · 神装满配!", accent: "#ffd166" },
  ]),
  L(34, 105.27, 107.26, "一路风霜伴随", "line", "narrator", [
    { atChar: 2, tag: "凛冬暴雪逆行!", accent: "#a5d8ff" },
  ]),
  L(35, 107.28, 110.52, "指引前路的圣月光", "line", "narrator", [
    { atChar: 5, tag: "🌙 Kimi 圣月光引路", accent: "#d0bfff" },
  ]),
  L(36, 110.54, 112.52, "闯入一座山洞", "line", "narrator", [
    { atChar: 4, tag: "深入暗黑龙穴!", accent: "#ffa94d" },
  ]),
  L(37, 112.54, 114.53, "公主和可怕巨龙", "line", "doubao", [
    { atChar: 0, tag: "豆包：小心后面!!", accent: "#f783ac" },
    { atChar: 5, tag: "LV.99 GPT龙娘现身!", accent: "#ff6b6b" },
  ]),
  L(38, 114.55, 116.28, "英雄拔出宝剑", "line", "whale", [
    { atChar: 2, tag: "拔剑出鞘 · BOSS战!", accent: "#ffd166" },
  ]),
  L(39, 116.3, 117.53, "巨龙说 我是", "line", "gpt", [
    { atChar: 3, tag: "恶龙真名咏唱!", accent: "#ff6b6b" },
  ]),
  L(40, 117.55, 120.29, "昆图库塔卡提考特苏瓦西拉松", "name", "gpt", [
    { atChar: 0, tag: "昆图库塔!", accent: "#ffa94d" },
    { atChar: 4, tag: "卡提考特!", accent: "#ff6b6b" },
    { atChar: 8, tag: "13枚金鳞全亮!!", accent: "#ffd166" },
  ]),
  L(41, 120.31, 121.54, "再来一次", "say", "whale", [
    { atChar: 0, tag: "听力考试崩盘?!", accent: "#74c0fc" },
  ]),
  L(42, 121.56, 124.3, "昆图库塔卡提考特苏瓦西拉松", "name", "gpt", [
    { atChar: 0, tag: "烈焰龙语符文!", accent: "#ff922b" },
    { atChar: 8, tag: "苏瓦西拉松!!", accent: "#ff6b6b" },
  ]),
  L(43, 124.32, 125.3, "是不是", "say", "whale", [
    { atChar: 0, tag: "空耳推理启动…", accent: "#ffd166" },
  ]),
  L(44, 125.32, 128.31, "昆特牌提琴烤蛋挞苏打马拉松", "wrong", "whale", [
    { atChar: 0, tag: "① 昆特牌", accent: "#ff8787" },
    { atChar: 3, tag: "② 提琴", accent: "#ffd166" },
    { atChar: 5, tag: "③ 烤蛋挞", accent: "#ffa94d" },
    { atChar: 8, tag: "④ 苏打", accent: "#74c0fc" },
    { atChar: 10, tag: "⑤ 马拉松", accent: "#69db7c" },
  ]),
  L(45, 128.33, 129.56, "不对是", "say", "gpt", [
    { atChar: 0, tag: "🔥 龙焰焚毁道具栏!!", accent: "#ff4d4f" },
  ]),
  L(46, 129.58, 132.72, "昆图库塔卡提考特苏瓦西拉松", "name", "gpt", [
    { atChar: 0, tag: "远古巨碑轰落!", accent: "#ffa94d" },
    { atChar: 8, tag: "焦炭勇者屹立不倒!!", accent: "#ffd166" },
  ]),
];

export const lyricByIndex = (i: number) => LYRICS[i - 1];

/** 当前时刻显示的歌词（含 0.08s 提前与 0.35s 拖尾） */
export function lyricAt(t: number): Lyric | null {
  for (const l of LYRICS) {
    const hold = l.i === 46 ? 10 : 0.35;
    if (t >= l.t0 - LEAD && t < l.t1 + hold) return l;
  }
  return null;
}

/** 每个字的开口时刻（卡点） */
export function charTimes(l: Lyric): number[] {
  const chars = Array.from(l.text.replace(/\s/g, ""));
  const n = chars.length;
  const dur = l.t1 - l.t0;
  let span: number;
  if (l.kind === "name" || l.kind === "wrong") span = Math.min(dur * 0.82, 0.19 * n);
  else span = Math.min(dur * 0.85, 0.23 * n);
  const step = n > 1 ? span / (n - 1) : 0;
  return chars.map((_, k) => l.t0 + k * step);
}

/** 「昆特牌/提琴/烤蛋挞/苏打/马拉松」五个词的开口时刻 */
export function wrongWordTimes(): number[] {
  const l = lyricByIndex(44);
  const ct = charTimes(l);
  return [0, 3, 5, 8, 10].map((k) => ct[k]);
}

// ─────────────────────────────────────────────────────────────────────────────
// 分镜表（60 镜：开场 9 镜按小节快切（镜内再按拍切）+ 间奏 5 镜 + 全曲逐句卡点）
// ─────────────────────────────────────────────────────────────────────────────
export interface ShotMeta {
  id: string;
  t0: number;
  t1: number;
  set: string;
  title: string;
  desc: string;
  cast: string[];
  camera: string;
  lyrics: number[];
  act: "序章" | "第一幕" | "间奏" | "第二幕" | "终幕";
}

const S = (
  id: string,
  t0: number,
  t1: number,
  set: string,
  title: string,
  desc: string,
  cast: string[],
  camera: string,
  lyrics: number[],
  act: ShotMeta["act"],
): ShotMeta => ({ id, t0, t1, set, title, desc, cast, camera, lyrics, act });

const c = (i: number) => lyricByIndex(i).t0 - LEAD;

export const SHOTS: ShotMeta[] = [
  // ── 序章（0.00 – 18.08s：9 镜快节奏约 2s 一切，全员亮相 + RPG 世界观高能引子）──
  S("O1", 0, barAt(1), "toybox", "书桌魔导书 · 本鲸跃入书页", "四拍四切：烫金封面特写 → 小鲸鱼娘在书桌上助跑（侧面跟拍）→ 高高跃起 → 魔导书翻开金色传送阵，她一头扎进书里，闪白！", ["whale"], "封面俯拍 / 侧面跟拍 / 低角仰拍 / 俯冲入书", [], "序章"),
  S("O2", barAt(1), barAt(2), "toybox+castle", "立体书王国弹起 · 片名", "立体书箱盖掀开，七座童话尖塔每半拍弹起一座，彩虹拱桥与红风车转动，片名《达拉崩吧》大徽章落位。", [], "高空俯冲环摇", [], "序章"),
  S("O3", barAt(2), barAt(3), "studio", "主角团四拍亮相", "纯色摄影棚四拍四切：勇者鲸鱼娘（身侧漂浮圣剑）/ 公主豆包 / 女王 Claude / 伙伴 Kimi·Gemini·智谱·千问，每拍换一种主题色天穹 + 大字名牌。", ["whale", "doubao", "claude", "kimi", "gemini", "zai", "qwen"], "角色近景推镜 + 每拍推镜震动", [], "序章"),
  S("O4", barAt(3), barAt(4), "castle", "王城集市 · 干饭中", "四拍四切：集市全景货摊弹起 → 千问蛋挞铺（蛋挞随拍跳）→ 智谱铁匠铺火花 → 鲸鱼娘捧碗干饭、Gemini 蹦跳。", ["whale", "gemini", "qwen", "zai"], "全景 / 近景快切", [], "序章"),
  S("O5", barAt(4), barAt(5), "castle", "练武场 · 四拍四连斩", "每拍一刀、每刀换一个机位：漂浮圣剑横扫，史莱姆与草人靶依次被斩，COMBO×1/2/3 → CRIT 999!!，女王与 Kimi 在城墙上欢呼。", ["whale", "claude", "kimi"], "左前 / 右前 / 低角 / 全景", [], "序章"),
  S("O6", barAt(5), barAt(6), "map", "远征地图预告 · START QUEST", "鲸鱼娘与 Gemini 站在巨大的羊皮地图上，红色路线一路点亮，四枚图钉（平原·风车村·雪山·龙穴）踩拍砸下。", ["whale", "gemini"], "地图上空横移", [], "序章"),
  S("O7", barAt(6), barAt(7), "cave", "熔岩龙穴 · 恶龙睁眼", "漆黑中两只红瞳睁开 → 暗影蝠扑向镜头 → LV.99 GPT 龙娘在金币山顶现身 → 暴怒震屏，WARNING！", ["gpt"], "红瞳特写 / 蝙蝠扑镜 / 揭示全身", [], "序章"),
  S("O8", barAt(7), barAt(8), "cave", "银翼升空 · 掠过王城", "龙娘伴着雷光冲出洞顶 → 切到王城上空，巨龙剪影从城堡上方掠过。", ["gpt"], "仰拍升空 / 王城仰视", [], "序章"),
  S("O9", barAt(8), c(1), "castle", "彩虹露台下午茶", "风暴前的宁静：玫瑰窗露台上 Claude、豆包、Kimi 喝茶说笑，花瓣飘落，镜头推向豆包，接第一句歌词。", ["doubao", "claude", "kimi"], "露台推镜", [], "序章"),

  // ── 第一幕（L01–L23）──────────────────────────────────────────────────────
  S("S03", c(1), c(2), "castle", "很久很久以前", "童话柔光下的彩虹玫瑰窗露台，豆包公主头戴小金冠微笑挥手，粉心与金尘飘起。", ["doubao", "claude"], "露台中近景缓拉", [1], "第一幕"),
  S("S04", c(2), c(3), "castle", "巨龙突然出现", "开口瞬间晴空塌陷成暗紫雷云！GPT 龙娘展翼撕裂天幕俯冲掠过王城，巨影扫地、全城震动！", ["gpt", "doubao"], "广角仰拍 + 震屏横摇跟龙", [2], "第一幕"),
  S("S05", c(3), c(4), "castle", "带来灾难", "四颗烈焰火球踩拍砸落街巷，屋顶燃起 3D 火焰黑烟，Gemini 与智谱在宽阔大道上惊呼奔逃！", ["gpt", "gemini", "zai"], "街巷低机位火雨掠顶", [3], "第一幕"),
  S("S06", c(4), c(5), "castle", "带走了公主又消失不见", "龙娘悬停露台，黄金鸟笼罩住豆包腾空掠起；唱到「消失不见」瞬间化作紫金传送光圈「啵」地消失，只留空荡露台！", ["gpt", "doubao"], "露台跟升 → 传送门闪光定格", [4], "第一幕"),
  S("S07", c(5), c(6), "castle", "王国十分危险", "Claude 女王冲上露台焦急呼救，头顶红色「!」与全屏危机暗角随节拍急促脉动！", ["claude"], "仰拍露台推近 + 手持急晃", [5], "第一幕"),
  S("S08", c(6), c(7), "castle", "世间谁最勇敢", "城门「勇者招募 · 悬赏999G」木牌前，Gemini、智谱、Kimi 焦急张望，三颗问号踩拍依次弹出。", ["gemini", "zai", "kimi"], "招募广场横移", [6], "第一幕"),
  S("S09", c(7), c(8), "castle", "一位勇者赶来", "金色圣光柱劈破阴云！鲸鱼娘飘扬着十米正红英雄围巾疾奔入场，尘土飞扬！", ["whale", "gemini", "zai", "kimi"], "侧向高速跟拍落位", [7], "第一幕"),
  S("S10", c(8), c(9), "castle", "大声喊", "舞台聚光灯劈下！鲸鱼娘拔剑振臂高呼，金色剑气划破悬赏榜，放射速度线与大字「大声喊!!」炸裂全场！", ["whale"], "英雄大特写 + 剑光斜劈", [8], "第一幕"),
  S("S11", c(9), c(10), "dream", "我要带上最好的剑", "立誓幻境①：深蓝星穹聚光舞台，石台上的传说圣剑绽放金芒旋转，鲸鱼娘伸手立誓！", ["whale"], "绕圣剑 180° 环摇", [9], "第一幕"),
  S("S12", c(10), c(11), "dream", "翻过最高的山", "立誓幻境②：万仞黏土雪峰外盘旋着立体登山栈道，鲸鱼娘沿栈道飞奔登顶插下红旗！", ["whale"], "自山脚螺旋纵摇升至雪顶", [10], "第一幕"),
  S("S13", c(11), c(12), "dream", "闯进最深的森林", "立誓幻境③：幽暗翡翠松林间萤火漫天，鲸鱼娘披荆斩棘沿林间大道疾奔突进！", ["whale"], "林间低机位穿行推进", [11], "第一幕"),
  S("S14", c(12), c(13), "dream", "把公主带回到面前", "立誓幻境④：鲸鱼娘牵着豆包公主欢快跑回 Claude 女王面前，巨型粉红爱心与漫天金星升起！", ["whale", "doubao", "claude"], "团聚中景缓拉 + 爱心喷泉", [12], "第一幕"),
  S("S15", c(13), c(14), "throne", "国王非常高兴", "华丽彩窗王座厅：漫天鎏金彩纸纷飞，Claude 女王在王座红毯台上欢呼雀跃，群臣列队喝彩！", ["claude", "kimi", "zai", "whale", "gemini"], "王座厅大全景推进", [13], "第一幕"),
  S("S16", c(14), c(15), "throne", "忙问他的姓名", "女王俯身笑问，Kimi 翻开【勇者登记簿】，弹出 RPG 对话框：「勇士，快报上你的大名！」", ["claude", "kimi", "whale"], "缓推女王与书记官", [14], "第一幕"),
  S("S17", c(15), c(16), "throne", "年轻人想了想", "鲸鱼娘歪头呆毛微晃，身旁依次弹出搞笑候选名弹窗「护食本鲸✕」「干饭魔丸✕」「★13字真名拉满💡」！", ["whale", "claude"], "勇者近景 + 脑暴弹窗连弹", [15], "第一幕"),
  S("S18", c(16), c(17), "throne", "他说 陛下我叫", "鲸鱼娘挺胸拔剑一指王座，金色气场全开：「咳咳，陛下听好！我叫——」", ["whale", "claude", "kimi", "zai"], "过肩英雄对视镜头", [16], "第一幕"),
  S("S19", c(17), c(18), "throne", "真名①·13字砸砖破框", "13 块黄金字砖踩准 13 个音节从穹顶轰然砸落排成一长排，同时对话框直接被 13 字撑破右边界！", ["whale", "claude", "kimi", "zai"], "紧随字砖高速横摇后拉", [17], "第一幕"),
  S("S20", c(18), c(19), "throne", "再说一次", "Claude 女王瞬间石化脸：「再说一次？！」身旁 Kimi 手里的羽毛笔咔嚓折断！", ["claude", "kimi", "zai"], "女王石化特写微震", [18], "第一幕"),
  S("S21", c(19), c(20), "throne", "真名②·昵称爆格旋转木马", "13 块字砖腾空绕鲸鱼娘高速旋转成金色木马，屏幕上方弹出【昵称输入 13/8 爆格警告!】强行撑裂！", ["whale", "claude", "kimi", "zai"], "环绕字砖木马反向旋转", [19], "第一幕"),
  S("S22", c(20), c(21), "throne", "是不是", "女王头顶蚊香圈晕头转向：「是不是……」，镜头随眩晕轻轻摇晃。", ["claude", "whale"], "女王眩晕近景摇摆", [20], "第一幕"),
  S("S23", c(21), c(22), "throne", "真名③·气球升空叠高塔", "女王颤巍巍复述：13 块字砖逐字叠成直通穹顶的 13 层摩天字塔，彩色气球飘满半空！", ["claude", "whale", "kimi", "zai"], "顺字塔一路仰摇至穹顶", [21], "第一幕"),
  S("S24", c(22), c(23), "throne", "啊对对", "鲸鱼娘得意点头灿笑：「啊对对！」，13 层字塔瞬间全亮翡翠绿通关金光！", ["whale", "claude"], "勇者得意近景闪光", [22], "第一幕"),
  S("S25", c(23), 66.77, "throne", "真名④·满殿鎏金巨碑", "全殿齐诵！13 块巨型鎏金铭牌分四拍重重砸满王座厅半圆阵，四连重度震屏定格！", ["whale", "claude", "kimi", "zai"], "王座厅广角大全景 + 四连震屏", [23], "第一幕"),

  // ── 间奏 Break（66.77 – 85.15s：5 镜丰富远征整备蒙太奇）─────────────────────
  S("B01", 66.77, 69.8, "castle", "铁匠铺整备 · 圣剑与白饭MAX", "行前整备！铁匠铺前 Gemini 挥锤敲出金色锻造火花，千问打包干粮与超大冒烟白饭碗，鲸鱼娘装备升级！", ["whale", "gemini", "qwen"], "铁匠铺横移近景 + 火星飞溅", [], "间奏"),
  S("B02", 69.8, 73.8, "castle", "王城马厩 · 八拍拼出疾风白马", "八个拍点依次弹装出黏土白马（前腿·后腿·躯干·骏颈·马首·火鬃·长尾·红鞍），末拍鲸鱼娘翻身跃上马鞍！", ["whale", "zai", "kimi"], "绕白马 150° 环摇跟拍上马", [], "间奏"),
  S("B03", 73.8, 77.8, "dream", "命运塔罗 · 四角色卡牌翻转", "星穹桌面上四张立体鎏金角色塔罗牌（勇者鲸鱼娘·公主豆包·恶龙GPT·女王Claude）踩拍依次 180° 翻转绽放光芒！", ["whale", "doubao", "gpt", "claude"], "塔罗牌阵正面推近巡礼", [], "间奏"),
  S("B04", 77.8, 80.8, "castle", "城门仪仗 · 全员彩带送别", "Gemini、智谱、Kimi、千问、女王列队城门两侧踩拍跳跃挥手，漫天爱心与彩带欢送白马出城！", ["whale", "gemini", "zai", "kimi", "claude", "qwen"], "沿欢送队列横移跟拍", [], "间奏"),
  S("B05", 80.8, c(24), "map", "羊皮世界地图 · 盖章点亮全路线", "俯视羊皮大地图：红色出征方印重重盖落，红虚线与四枚图钉（平原·风车村·雪山·龙穴）踩拍砸下，末拍闪白出征！", ["whale"], "大地图俯视横摇推进", [], "间奏"),

  // ── 第二幕（L24–L39）──────────────────────────────────────────────────────
  S("S30", c(24), c(25), "castle", "英雄达拉崩吧", "朝阳金辉洒满城门，白马昂首人立，鲸鱼娘高举圣剑、红围巾猎猎飘扬，金色大字「英雄 达拉崩吧」！", ["whale", "gemini", "zai", "kimi", "claude"], "低角英雄仰拍定格", [24], "第二幕"),
  S("S31", c(25), c(26), "plains", "骑上最快的马", "翠绿平原全速疾驰！白马四蹄生风卷起烟尘，红围巾拉成笔直红线，放射速度线全开！", ["whale"], "侧向超高速跟拍 + 甩镜", [25], "第二幕"),
  S("S32", c(26), c(27), "castle", "带着大家的希望", "回望王城：伙伴们站在高高的城墙与露台上挥手送别，粉红爱心升空，远方白马向天际奔去。", ["gemini", "zai", "kimi", "claude", "whale"], "城头升降机拉远全景", [26], "第二幕"),
  S("S33", c(27), c(28), "castle", "从城堡里出发", "白马驮着勇者从城堡里冲出城门，迎着镜头疾驰而来，身后王城越来越小。", ["whale"], "城门正面迎冲", [27], "第二幕"),
  S("S34", c(28), c(29), "plains", "战胜魔兽来袭", "三只彩色黏土史莱姆与两只暗影蝠扑来，鲸鱼娘踩拍挥出金色剑弧，魔兽逐只爆成旋转金币！", ["whale"], "横版动作 RPG 战斗中景", [28], "第二幕"),
  S("S35", c(29), c(30), "plains", "获得十二金币", "十二枚黄金币在空中盘旋成璀璨金环，左上 HUD 金币从 00 逐枚跳至 12，弹出「+12 GOLD」！", ["whale"], "360° 环绕金币光环", [29], "第二幕"),
  S("S36", c(30), c(31), "plains", "无数伤痕见证", "琥珀色夕阳原野：血条仅剩两格闪烁，鲸鱼娘顶着汗珠仍拄剑迎风前行。", ["whale"], "夕阳逆光剪影缓推", [30], "第二幕"),
  S("S37", c(31), c(32), "plains", "他慢慢升级", "EXP 经验槽蓄满爆表！冲天金光柱劈落，漫天星屑升腾，LV.1 狂飙至 LV.18，弹出「LEVEL UP!」！", ["whale"], "低角仰拍升级光柱", [31], "第二幕"),
  S("S38", c(32), c(33), "village", "偏远美丽村庄", "暖金花海与旋转大风车，千问长老在圆顶小屋前微笑摇扇迎候，白马踏过花田小径入村。", ["whale", "qwen"], "摇臂下降掠过花海进村", [32], "第二幕"),
  S("S39", c(33), c(34), "village", "打开所有宝箱", "三只镶金宝箱踩准半拍依次弹开，飞出红药水、圣十字盾与星辰圣剑，千问开心旋转庆贺！", ["whale", "qwen"], "沿三只宝箱横移特写", [33], "第二幕"),
  S("S40", c(34), c(35), "snow", "一路风霜伴随", "凛冬雪山隘口狂风暴雪横扫，白马与鲸鱼娘逆风艰难前倾，红围巾在风雪中鲜亮夺目！", ["whale"], "暴风雪逆风手持跟拍", [34], "第二幕"),
  S("S41", c(35), c(36), "moon", "指引前路的圣月光", "静谧深靛夜林：Kimi 端坐新月之巅，满月绽放银蓝圣月光束铺亮林间银径，直指前方狰狞龙穴！", ["whale", "kimi"], "仰摇望月 → 顺圣月光束推向龙穴", [35], "第二幕"),
  S("S42", c(36), c(37), "cave", "闯入一座山洞", "幽暗钟乳石龙穴，唯有圣剑剑尖跃动暖光，鲸鱼娘握剑一步步踏入深渊。", ["whale"], "背后越肩潜入跟拍", [36], "第二幕"),
  S("S43", c(37), c(38), "cave", "公主和可怕巨龙", "剑光照亮黑曜石柱顶金笼里的豆包公主（「小心后面！」）——黑暗深处巨型赤瞳猛睁，LV.99 GPT 龙娘盘踞金山霸气现身！", ["whale", "doubao", "gpt"], "探照灯急拉揭示巨龙全景", [37], "第二幕"),
  S("S44", c(38), c(39), "cave", "英雄拔出宝剑", "鲸鱼娘拔剑寒芒爆闪！屏幕正中炸开烈焰「VS」史诗对峙徽章（鲸鱼娘 LV.18 vs GPT龙娘 LV.99）！", ["whale", "gpt", "doubao"], "低角拔剑特写 + VS 对峙屏", [38], "第二幕"),
  S("S45", c(39), c(40), "cave", "巨龙说 我是", "GPT 龙娘高傲微扬银白龙角，红瞳微眯，弹出威严对话框：「听好了，凡人，我是——」", ["gpt"], "巨龙威压中近景缓推", [39], "第二幕"),

  // ── 终幕（L40–L46）────────────────────────────────────────────────────────
  S("S46", c(40), c(41), "cave", "龙名①·十三金鳞逐枚点亮", "13 枚黄金龙鳞圆章沿巨龙身侧排成壮丽大弧，每唱一字点亮一枚金鳞，镜头沿金弧高速横扫！", ["gpt", "whale", "doubao"], "顺 13 枚金鳞弧线横摇", [40], "终幕"),
  S("S47", c(41), c(42), "cave", "再来一次", "史诗气氛一秒破功！鲸鱼娘惊得呆毛竖起、冷汗狂飙：「等一下，再来一次？！」", ["whale"], "勇者震惊近景 + 速度线", [41], "终幕"),
  S("S48", c(42), c(43), "cave", "龙名②·洞顶烈焰龙语符文", "13 枚龙鳞腾空化作燃烧的赤金符文环绕洞窟穹顶旋转，每唱一字爆起一团火光！", ["gpt", "whale"], "低角仰摇洞顶符文火环", [42], "终幕"),
  S("S49", c(43), c(44), "cave", "是不是", "鲸鱼娘头顶蚊香圈掰着手指疯狂空耳推理：「是不是……」", ["whale"], "勇者眩晕推理特写", [43], "终幕"),
  S("S50", c(44), c(45), "cave", "昆特牌提琴烤蛋挞苏打马拉松", "五座石台与中央【道具栏 ITEM 5/5】精准卡着五个词依次弹出：昆特牌·小提琴·烤蛋挞·冰苏打·马拉松冲刺带！", ["whale", "gpt"], "沿五座道具石台卡点横移", [44], "终幕"),
  S("S51", c(45), c(46), "cave", "不对是", "GPT 龙娘双目赤红暴怒：「不对！！是——」一口粗壮粒子龙息横扫全场，五件错名道具烧成黑烟，鲸鱼娘秒变黑炭仍眨眼挺立！", ["gpt", "whale"], "暴怒特写 → 全屏龙息横扫震屏", [45], "终幕"),
  S("S52", c(46), DUR, "cave", "龙名③·十三巨碑震屏定格", "13 块远古巨石碑分四拍轰然砸满山洞前景！笼中豆包捂脸、黑炭鲸鱼娘红围巾傲立、GPT 龙娘仰天长啸定格收尾！", ["gpt", "whale", "doubao"], "终局广角定格 + 四连重震屏", [46], "终幕"),
];

export function shotAt(t: number): ShotMeta {
  for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].t0) return SHOTS[i];
  return SHOTS[0];
}

export const CAST: Record<string, { name: string; role: string; color: string; badge: string; avatar: string }> = {
  whale: { name: "鲸鱼娘", role: "勇者 · 达拉崩吧斑得贝迪卜多比鲁翁", color: "#2f4fd6", badge: "勇者", avatar: "p_whale_neutral" },
  gpt: { name: "GPT 龙娘", role: "巨龙 · 昆图库塔卡提考特苏瓦西拉松", color: "#b33951", badge: "恶龙", avatar: "p_gpt_haughty" },
  doubao: { name: "豆包", role: "王国公主", color: "#d97736", badge: "公主", avatar: "p_doubao_neutral" },
  claude: { name: "Claude 大小姐", role: "王国女王陛下", color: "#e67e22", badge: "女王", avatar: "p_claude_neutral" },
  kimi: { name: "Kimi", role: "皇家书记官 · 圣月光", color: "#3a3f8f", badge: "书记官", avatar: "p_kimi" },
  gemini: { name: "Gemini", role: "王城双子使者", color: "#4a90e2", badge: "使者", avatar: "p_gemini" },
  zai: { name: "智谱", role: "皇家禁卫队长", color: "#34495e", badge: "禁卫", avatar: "p_zai" },
  qwen: { name: "千问", role: "风车村长老", color: "#8e44ad", badge: "长老", avatar: "p_qwen" },
};

// ─────────────────────────────────────────────────────────────────────────────
// 数学插值工具
// ─────────────────────────────────────────────────────────────────────────────
export const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (x: number) => {
  const k = clamp01(x);
  return k * k * (3 - 2 * k);
};
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
export const easeIn = (x: number) => Math.pow(clamp01(x), 3);
export const easeInOut = (x: number) => {
  const k = clamp01(x);
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
};
export const bounceOut = (x: number) => {
  const k = clamp01(x);
  const n1 = 7.5625;
  const d1 = 2.75;
  if (k < 1 / d1) return n1 * k * k;
  if (k < 2 / d1) {
    const q = k - 1.5 / d1;
    return n1 * q * q + 0.75;
  }
  if (k < 2.5 / d1) {
    const q = k - 2.25 / d1;
    return n1 * q * q + 0.9375;
  }
  const q = k - 2.625 / d1;
  return n1 * q * q + 0.984375;
};
export const backOut = (x: number) => {
  const k = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
};
export const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const pulse = (t: number, t0: number, decay = 0.4) => (t < t0 ? 0 : Math.exp(-(t - t0) / decay));
export const noise1 = (x: number) => Math.sin(x * 1.7) * 0.5 + Math.sin(x * 3.1 + 1.3) * 0.3 + Math.sin(x * 5.3 + 0.7) * 0.2;
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
