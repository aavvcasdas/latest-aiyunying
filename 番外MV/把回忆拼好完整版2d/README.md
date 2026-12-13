# 把回忆拼好给你

本鲸与小克的网页 MV。原分支的短版用拼图串联群像，这一版沿着一架纸飞机走完鲸湾的月夜、雨天、烟火、车站和海底。相遇时两人接住同一张纸，分别时它变成信，最后本鲸折了一艘船，放它走，给自己留了一碗热饭。

## 观看

- 运行 `npm ci`、`npm run dev`。也可以 `npm run build` 后用浏览器直接打开 `dist/index.html`，不依赖外部网络、音频服务器或 Web 服务的 Range 支持。请连同 `dist/media` 中的字体许可一起保留。
- 点画面、播放键或按空格/K 开始播放。左右键跳转 5 秒，上下键调音量，M 静音，C 切换字幕，F 全屏。L 或音符列表打开歌词，点选任一句定位，Esc 收起。循环键只重复本曲。
- 封面是独立的待机镜头，不占歌词时间。播放器以音频 `currentTime` 为唯一演出时钟。横屏以 16:9 为构图基准；窗口比 16:9 窄时（`stage.ts` 的 `gate()`）保留中心动作区并用环境色补边，这只是浏览器内查看的自适应，**成片导出按 16:9 横屏输出**（1280×720 或 960×540），与仓库画幅规定一致。

## 工程

`src/App.tsx` 管理播放。`src/mv/score.ts` 记录 50 句歌词、508 个字的入点和 12 段导航。完整曲长约 181.24 秒。对照原短版的逐字参考、完整 MP3 的声谱、重复段相关峰和本地中文识别结果重新落点。`levels.json` 是从原曲提取的低频与人声频段包络，每秒 30 个采样，不是音素或口型标注。**本版已关闭对口型**：原实现用这段包络驱动角色嘴部开合，现改为固定闭嘴，`Acting.speak` 参数与全部传参一并移除，包络仍供其他动作使用。

`src/mv/stage.ts` 用 Three.js 透视相机、分层平面、裁切面和折纸三角网格布景。海面、云场、车站、道具与烟花在代码中绘制。没有硬件 WebGL2 时使用相同的 Three.js 场景、相机和投影矩阵，把平面与折纸面片画到 Canvas。粒子用固定种子，动作按绝对时间求值。

| 时间 | 分镜代码 | 动作与转场 |
| --- | --- | --- |
| 00:00 | `arrival.ts` | 逆风追纸飞机、小克俯身捡起，视线切到海面；递伞、接伞、拨云、收星 |
| 00:26.67 | `firstRefrain.ts` | 耳语与手中火花升空，烟花闪成合照；钟面快转，车门隔开两人 |
| 00:54.94 | `dream.ts` | 合照入梦、喂饭、擦米粒、同乘纸飞机；醒来错身、折信、两次挥别 |
| 01:24 | `undertow.ts` | 车窗空座映出从前的伞，本鲸擦开雾气；烟花倒影落入深海，时针拉开两人，胶片倒卷 |
| 02:05.93 | `finale.ts` | 整理相册、泪落空站、日夜分屏、双机交会、最后一次烟花，收回对自己的爱 |

保留原播放器检查接口：`window.__mv.ready()`，`seek(秒)`，`render(秒)`（带歌词），`cover(秒)`（不带歌词），`frame(秒, 宽, 高[, 质量])`（带歌词、任意尺寸 JPEG，导出用）。前四项返回 1920x1080 PNG 数据 URL；`frame` 按指定尺寸实时渲染，避免固定 1080p 的开销。`npx tsc --noEmit` 用于类型检查。

## 导出成片

`成片/把回忆拼好完整版2d-720p.mp4`：1280×720，24fps，181.23 秒，H.264 / AAC，39 MB。
早先导出过 960×540 版，已由本 720p 版取代并删除，避免同一片留两份大文件。需要其他分辨率时改 `render-frames.mjs` / `encode.mjs` 开头的 `W/H` 常量重跑即可。

两段式导出（本环境无 ffmpeg，用 Chromium 自带的 H.264 编码）：

1. `node render-frames.mjs .` 逐帧调 `window.__mv.frame()` 渲染成 `tmp/frames/*.jpg`（4350 帧，约 29 分钟）。
2. `node encode.mjs . 成片/把回忆拼好完整版2d.mp4` 起本地 HTTP 服务提供帧与 `memories.mp3`，页面内按 24fps 实时推帧给 `MediaRecorder`，混入音轨输出 MP4（约 3.4 分钟）。

必须先落盘再按实时节奏推帧：直接边渲染边录会让 MediaRecorder 把渲染耗时写入时间戳，15 秒素材会变成 269 秒。运行需要可用的 Chromium；本沙箱用 `@sparticuz/chromium` 的二进制并补 `LD_LIBRARY_PATH` 提供 libnss/libnspr。

## 素材来源

指定[项目分支](https://github.com/aavvcasdas/latest-aiyunying/tree/arena/2df170f0-latest-aiyunying)，核对版本 `95d1e928f7d770b64965101864fafe7c1bddf71d`。仅参考该分支的目标作品 `番外MV/把回忆拼好_opus5.5max`、共用人物素材与设定，不调用旧片运行时。

- 音频：根目录 `把回忆拼好给你完整.MP3`，对应 `src/mv/assets/memories.mp3`，Git blob `3887e478e8198256953a94f84f43f544d3fed76e`，未裁切或转码。
- 人物：`人物/q版/whale.png`、`人物/q版/claude.png`、`人物/行走/walk.png`、`人物/变体/variants.png`。按 `人物/index.json` 的坐标，只裁取本鲸和小克的透明帧重排为 `src/mv/assets/players.png`、`src/mv/frames.json`。侧身手臂和鲸尾的裁分、关节旋转、眨眼与情绪细节见 `actors.ts`。未新增生成图。
- 人设：`设定/人物/本鲸.md` 和 `参考资料/项目调研/Agent-Reach研究/ai-girls-memes-and-remotion.md` 的第 4、11、15 节。活泼、贪吃又会主动关心别人的本鲸，与体贴内敛的小克形成对照。车站与纸飞机是本片的演绎，不是角色的通用设定。
- 字体：标题使用 [Zhi Mang Xing](https://github.com/google/fonts/tree/main/ofl/zhimangxing)，歌词使用分支中的站酷小薇体，均为本片用字子集。SIL OFL 许可在 `public/media`。

本项目供本次重构预览使用。原仓库未确认全部上游角色及音乐的公开发行权限，发布前需另行核实。本工程不含自动发布或推送操作。