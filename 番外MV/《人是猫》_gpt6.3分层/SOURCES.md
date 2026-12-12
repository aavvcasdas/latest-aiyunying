# 《人是猫》 / HITO WA NEKO

这是一支网页实时演出的双人 2D MV，不依赖外部素材服务器。`npm ci` 后用 `npm run dev` 观看。`npm run build` 后用 `npm run preview` 播放构建版；部署时把整个 `dist/` 放在站点根目录，而不是单独复制 HTML。

点击封面播放。空格或 K 暂停 / 继续，左右方向键快退 / 快进 5 秒，M 静音，C 切换附加歌词和译文，L 循环，F 全屏。画面内的动态字是演出的一部分。竖屏手机可直接点击全屏横向观看。

## 分镜入口

| 入点（秒） | 演出 | `src/film/` 文件 |
| ---: | --- | --- |
| 0.00 | 橙色动字、猫爪舞、本鲸指认笨鱼 | `chorus.ts` |
| 13.02 | 总部响铃、蓝星任务、醒不来、猫耳伪装、树后潜行 | `mission.ts` |
| 26.51 | 现场调查照：猫步、墨镜、推落饭碗 | `clues.ts` |
| 39.03 | 再次验证猜想，笨鱼抢麦 | `chorus.ts` |
| 52.03 | 跑酷追饭，跳进纸箱 | `arcade.ts` |
| 65.14 | 泡面、辣条、充电线与罐头、猫条、毛线球逐个互换 | `comparison.ts`、`props.ts` |
| 78.51 | 调查汇报、笨鱼神游、飞碟吸走证物 | `report.ts` |
| 90.15 | 草地追球、你来我往、毛线把两位调查员绑到一起 | `interlude.ts` |
| 105.61 | 最后一段副歌，双人同台 | `chorus.ts` |
| 118.47 | 乘纸箱回家、分饭、打盹、调查结论 | `ending.ts` |

`movie.ts` 调度镜头，`stage.ts` 用 Three.js 正交相机、透明图层、CanvasTexture 和 WebGL 合成。没有硬件 WebGL 的设备使用相同的 Three.js 场景矩阵投影到 Canvas。`track.ts` 是歌词入点；镜头、表情、字幕都以正在播放的音频秒数为准，可直接跳转。`cover.ts` 的封面动作不占用音轨时长。

## 本次素材

来源是用户指定的 [arena/2df170f0-latest-aiyunying 分支](https://github.com/aavvcasdas/latest-aiyunying/tree/arena/2df170f0-latest-aiyunying)，取用时指向 [53f9fc5](https://github.com/aavvcasdas/latest-aiyunying/tree/53f9fc5ea9f520c8232b53fc3c7d06646749f576)。没有引入其他 MV 的分镜、引擎或片段。

- BGM：根目录的 `人是猫.wav`，不是同名大写 `.WAV`，Git blob `969dceed1e8102513b2325ac8cbab71d6025780b`。44.1 kHz 双声道，约 132.772 秒。用 FFmpeg 转为 256 kbps 的 `public/hito-wa-neko.mp3`，未剪辑、变速或替换声音。歌词、译文与罗马音来自用户消息。
- 风格参考：曾参考根目录 `人是猫.mp4` 的字体动势、色彩切换、调查照、道具配对及镜头节奏，没有使用其视频帧或音轨。参考片的剪辑长度与 WAV 不同。该参考片已于 2026-12-11 应用户要求删除，仅存 git 历史，不影响本工程构建与预览。
- 本鲸：参考 `参考资料/项目调研/Agent-Reach研究/ai-girls-memes-and-remotion.md` 第 11.1 节与 `人物/提示词/本鲸_形象提示词.md`。形象源自上善无形、ZipZipPipe 这一支；使用 `通用模板/engine/assets/rigid/whale/` 已有的身体、四肢与眼睛分层和 `bind.json`。分支记录的原画含历史 AI 辅助重绘。裁去重复的固定腿部，使用同一原画另一侧的完整手部补齐被裁切的手指，打包到 `public/whale.png` 和 `src/film/rig.json`。`public/edge.png` 仅为透明角色轮廓。袖口、猫耳、爪套和表情动作在 `whale.ts` 中绘制。
- 笨鱼：取自 `人物/代码/笨鱼/benyu.ts`，来源记录在该目录 `provenance.json`；原函数名 `whale` 指抱碗小鲸鱼，不是本鲸少女。本片增加描边、开口、表情和配饰。角色关系参考 `设定/人物/笨鱼.md`，本片为独立喜剧。
- 所有场景、道具、封面字形及特效均为本片编写的矢量绘制和动效。不使用生成式背景图，不新增 AI 生图。`voice.ts` 只保存离线分析人声音量得到的每秒 30 个强度值，用于辅助嘴部开合，不是逐音素对口型。分析时使用 [UVR MDX-Net Voc FT](https://github.com/TRvlvr/model_repo/releases/tag/all_public_uvr_models)，未打包模型或分离的人声音频。
- 字体：Google Fonts 的 Noto Sans SC、Baloo 2、Dela Gothic One，按片中字符取子集。SIL Open Font License 及署名见 `public/fonts/` 中相应的 `LICENSE.txt` 文件。

以上为素材来源和处理记录，不代表已获得角色、音乐、演唱或改编作品的对外发布或商业授权。公开发布前请按原分支的 `素材许可与来源.md` 和 `媒体说明.md` 另行核对。