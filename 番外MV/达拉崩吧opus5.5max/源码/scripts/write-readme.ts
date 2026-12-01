import { writeFileSync } from "node:fs";
import { BAR, BEAT, BPM, CAST, DUR, FPS, LYRICS, PHASE, SHOTS } from "../src/mv/timeline";

const fmt = (t: number) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, "0")}`;
const rows = SHOTS.map(
  (s) =>
    `| **${s.id}** | \`${fmt(s.t0)} – ${fmt(s.t1)}\` | ${s.act} | ${
      s.lyrics.map((i) => `L${i}「${LYRICS[i - 1].text}」`).join("<br>") || "（开场引子 / 间奏）"
    } | ${s.title} | ${s.desc} | ${s.cast.map((c) => CAST[c]?.name ?? c).join("、") || "—"} | ${s.camera} |`,
).join("\n");

const lyr = LYRICS.map(
  (l) =>
    `| ${l.i} | \`${fmt(l.t0)}\` | \`${fmt(l.t1)}\` | ${l.text} | ${l.kind} · ${
      l.who === "narrator" ? "旁白" : CAST[l.who]?.name ?? l.who
    } |`,
).join("\n");

const md = `# 《达拉崩吧》软3D 童话剧场版 MV — 导演阐述 · 分镜表 · 工程说明

> 对标 \`vocaloid-style-mv-pipeline\` 的方法（听歌 → 概念 → 选角 → 分镜 → 搭景编排 → 审片 → 交付），
> 以 **帧 = f(t) 的确定性前端渲染** 重做《达拉崩吧》：时长 **${DUR}s** 与原片 \`dalabengba.mp4\` 完全一致，画面全部重做为 **软糖黏土风格的 3D 玩具王国**。

## 1. 一句话概念

当 GPT 龙娘掳走豆包公主，鲸鱼娘骑上一匹按节拍拼出来的黏土白马出征——真正击败所有人的，是正邪双方 13 个字的真名。
整部片子是一只被打开的玩具箱：桌面魔导书、立体书城堡、集市干饭、练武场砍怪、熔岩龙穴、王座厅、羊皮地图、平原、风车村、雪山、月夜森林全是圆角黏土体块与粒子，**没有任何生成的背景图片**；
角色沿用本仓库 AI娘图鉴 Q 版图集（\`public/mv/cast_atlas.png\`，逐字节一致）作为站在 3D 世界里的纸片人，接受场景光照与投影（软 3D），并加入 polygonOffset 与深度偏移消除一切穿模。

## 2. 听歌：节拍网格与卡点

- BPM **${BPM}**，1 beat = ${BEAT.toFixed(5)} s，1 bar = ${BAR.toFixed(5)} s，下拍相位 ${PHASE} s；${FPS} fps。
- 46 句歌词时间轴来自原片实测 \`dalabengba.srt\`；**每个切点落在开口前两帧**。
- 前奏 18 秒按项目参考细分为 6 镜快节奏章节（S01a 魔导书启动 → S01b 立体书展开全景 → S01c 王城集市干饭 → S01d 练武场劈史莱姆 CRIT 999 → S01e 恶龙苏醒警报 → S02 露台下午茶），节奏充实紧凑！
- 「卡点」落在物件上：真名 13 字 → 13 块字砖 / 13 枚龙鳞 / 13 块石碑逐音节触发；「十二金币」12 枚逐枚计数；「所有宝箱」三箱按拍弹开；「昆特牌·提琴·烤蛋挞·苏打·马拉松」五件 3D 道具按词弹出；马由黏土块按 8 拍拼装；间奏四枚图钉按拍砸下。
- 字幕底板采用 94% 不透明高对比暗色胶囊与纯黑阴影描边，高亮字跳跃卡点，彻底解决背景高光太亮看不清的问题。

## 3. 选角（图集全员）

| 图集 id | 角色 | 戏份 |
|---|---|---|
${Object.entries(CAST)
  .map(([id, c]) => `| \`${id}\` | ${c.name} | ${c.role} |`)
  .join("\n")}

## 4. 美术规则

- 软糖黏土：全部 \`RoundedBoxGeometry\` / 球 / 胶囊 / 圆锥，哑光 \`MeshStandardMaterial\`，ACES 色调映射，柔和阴影 + 轻泛光 + 暗角。
- 调色板随剧情塌陷/回暖：晴空 → 天灾暗紫 → 余烬 → 晴空；黄昏琥珀；凛冬冰蓝；圣月深靛；龙穴紫金；暴怒赤红。
- 文字只用站酷快乐体（SIL OFL 1.1，\`public/fonts/\`），零水印、零角标。

## 5. 分镜表（${SHOTS.length} 镜）

| 镜号 | 时间 | 段落 | 歌词 | 标题 | 画面 | 登场 | 机位 |
|---:|---|---|---|---|---|---|---|
${rows}

## 6. 歌词时间轴（${LYRICS.length} 句）

| # | 开口 | 结束 | 歌词 | 类型与角色 |
|--:|---|---|---|---|
${lyr}

## 7. 导出 MP4 功能

页面内置 **「🎬 导出 MP4」** 按钮：
- 提供 **1080P 全高清** 与 **720P 高清** 双分辨率；
- 提供 **高速录制模式**（MediaRecorder + Web Audio 混流直出 MP4，含音轨）与 **逐帧超清模式**（WebCodecs + \`mp4-muxer\` 零丢帧导出）；
- 导出时展示实时进度百分比、已用时间与剩余预估时间，支持随时中止与自动下载。

同时保持出帧钩子：\`window.__mv.render(t, clean, w, h)\`（返回 PNG dataURL）与 \`window.__seek(t)\`。
`;

writeFileSync("MV_README.md", md);
console.log("MV_README.md written", md.length);
