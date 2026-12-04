# 年轮 · 本鲸 软3D MV 迁移素材包（v3）

## 本版要点
- 33 镜 / 98 拍：以首版 29 镜机位为底重构，每镜 2–4 个机位关键帧（时间参数化 Hermite 样条，单调切线不过冲），切点落在实测词界。
- 转场：硬切 23 次 / 叠化 9 次——时间流逝（季节、入夜、等清晨、荒草延时）与进出回忆 / 梦境处用叠化，避免机位频繁闪切。
- 歌词意象：勾勒（年轮逐圈描出）、印在嘴唇（指尖触唇的光圈）、回忆是树根（光点顺根须流入树心）、遮住黄昏（路灯闪两下才亮）、剩我一个人（先拍空长椅）、我的笨（笨鱼与纸条）。
- 笨鱼：分支原作，依设定「每集只碰一次」，仅出现在 S15–S16。

## 目录
- `whale/rig/`：分支 `通用模板/engine/assets/rigid/whale/` 15 张分层刚体纹理（912×1136 同画幅）+ `bind.json`。
- `whale/generated_poses/`：按 `whale_q版_绿幕` 口径新增的 4 张透明姿态（背影 / 抱膝 / 仰望 / 漫步）。
- `whale/benyu/`：笨鱼原作 `benyu.png`（1024²）+ 来源与设定摘要。
- `textures_procedural/`：Three.js 程序化贴图（年轮截面、树皮、剧本纸页、云、笨鱼纸条、唇印光圈）。
- `fonts/`：字幕 / 片头 / 纸条用的中文字体子集（Noto Serif SC 700、ZCOOL XiaoWei）。
- `prompts/`：4 张新增姿态的生图提示词与抠像规格。
- `docs/分镜脚本.md`：逐镜节拍、转场与机位关键帧（人类可读）。
- `config/`：`storyboard_shots.json`（33 镜完整数据）、`timeline_lyrics.json`（逐词时间轴）、`events_sync.json`（视听卡点事件）、`assets_manifest.json`。
- `audio/nianlun.wav`：分支原曲（可选）。

## 许可
- 本鲸 / 笨鱼形象沿用分支素材（本鲸源自 ZipZipPipe《大AI和小AI们》，CC BY-NC-SA 4.0；笨鱼为分支原创住户）。二创请保留署名、非商用、同协议共享。
