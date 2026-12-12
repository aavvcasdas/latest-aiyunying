# 人是猫 / Hito wa Neko

本鲸与笨鱼的双人软 3D MV。这里是可独立运行的 Vite 工程，不依赖原仓库的模板，也不加载参考视频。

## 观看与交付

- `public/hito-wa-neko.mp4`：完整横屏成片，1280 × 720、24 fps、H.264、AAC 立体声，内含可关闭的歌词字幕轨。
- `public/hito-wa-neko.srt`：可在剪辑软件单独导入的 UTF-8 歌词，日语段有中文和罗马字。
- `npm ci` 后 `npm run dev` 启动播放器。默认播放逐帧渲染的 MP4，点右下角下载按钮即可保存。访问 `/?live=1` 改用 WebGL2 实时生成画面，按配套 MP3 的播放位置取帧。
- 空格或 K 播放 / 暂停，左右键跳转 5 秒，上下键调音量，M 静音，C 切换歌词，L 循环，F 全屏。字幕开关只影响附加字幕，不会消去镜头里的动态字效。
- `npm run build` 生成可部署的 `dist/`。需一起部署媒体文件、字体和 HTML，而非只拷贝 HTML。

## 分镜与表演

| 时间 | 调度 | 主要源码 |
| --- | --- | --- |
| 00:00、00:39、01:45 | 橙色立体字、指向口令、左右换位的猫爪舞，末段改为「本当にそう」 | `src/mv/hook.ts` |
| 00:13 | 笨鱼带来总部命令，本鲸赖床、猫耳伪装、钻箱潜行。三张调查照片里她自己就像只猫 | `src/mv/investigation.ts` |
| 00:52 | 小镇追逐毛线球，泡面变罐头、辣条变猫条、充电线变毛线球，最后两位一起捧饭碗 | `src/mv/comparison.ts` |
| 01:19 | 蓝星汇报和飞碟，间奏由笨鱼用毛线球钓本鲸，追着玩却一起睡着 | `src/mv/orbit.ts` |
| 01:58 | 环游蓝星、靠着月牙吃饭、片名收尾 | `src/mv/orbit.ts` |

`src/mv/film.ts` 负责合成，`score.ts` 负责切镜。`stage.ts` 按绝对秒数安排表演，节拍约 148 BPM。歌词时间轴见 `lyrics.ts`。指定 WAV 和参考片的段落不完全等长，不能直接套用原视频时间码。

`whale.ts`、`hair.ts`、`face.ts` 和 `benyu.ts` 是角色的立体几何、表情和姿态。模型用 Three.js 曲面、变截面发束、程序着色和顶点遮蔽制作。`props.ts` 是道具；`scenery.ts` 和 `graphics.ts` 实时绘制场景及动字。**没有生成背景图片，也没有把参考片的画面混入成片**。`public/cast/` 只有两张由本工程 Three.js 模型导出的透明角色姿势，便于手机和不支持 WebGL 的设备立即显示动态封面。

## 重新出片

本地需装 FFmpeg（含 libx264）、Node.js 20.19+，并执行 `npx playwright install chromium --only-shell`。保持 `npm run dev` 运行，在另一个终端调用：

```sh
node tools/render.mjs cast
node tools/render.mjs shots -1 3.24 21.3 37.45 67.8 96.5 126.6
node tools/render.mjs subs
AUDIO='/path/to/人是猫.wav' WIDTH=1280 FPS=24 OUT='public/hito-wa-neko.mp4' node tools/render.mjs movie
```

`shots` 把指定时刻的审片帧写入 `shots/`，`-1` 表示封面。`movie` 逐帧合成，不采集网页控件。建议 `AUDIO` 设为分支中的小写 `.wav`，未传时使用随附的 256 kbps 试听转码。可以指定 `URL_BASE`（默认 `http://localhost:5173/`）、`FFMPEG`、`START`、`END`、`CRF`。默认嵌入可选字幕，`CAPTIONS=1` 改为硬字幕。修改演员造型后记得重新运行 `cast`。

## 来源

用户指定分支：[aavvcasdas/latest-aiyunying，arena/2df170f0-latest-aiyunying](https://github.com/aavvcasdas/latest-aiyunying/tree/arena/2df170f0-latest-aiyunying)。

- 音轨：根目录 `人是猫.wav`，44.1 kHz 双声道，时长 132.7717 秒。源文件 SHA-256：`1fbd18927b66b53bb6d8532991de525697f19868042e68e0aa070c9a97ea999f`。
- 视觉节奏参考：同目录 `人是猫.mp4`。歌词、翻译依照本次提供的文本编排。
- 本鲸：`人物/q版/whale.png`、`人物/提示词/本鲸_形象提示词.md`、`参考资料/项目调研/Agent-Reach研究/ai-girls-memes-and-remotion.md` 第 11.1 节。
- 笨鱼：`人物/q版/笨鱼.png`、`人物/代码/笨鱼/benyu.ts`、`设定/人物/笨鱼.md`。本片为独立番外。
- 字体：Noto Sans SC、Nunito 的子集，OFL 文本在 `public/type/`。原音源与角色的公开发行授权请按原项目的来源记录另行核实。