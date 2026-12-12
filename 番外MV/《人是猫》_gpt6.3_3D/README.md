# 人是猫 | 本鲸与笨鱼

浏览器实时演出的 Three.js MV，音轨为分支根目录的 `人是猫.wav`（小写扩展名，44.1 kHz 双声道，5,855,232 个采样帧）。不依赖参考视频播放，也没有背景图文件。

## 播放

运行 `npm ci` 和 `npm run dev`，在浏览器打开开发服务器，单击画面或播放按钮启播。`npm run build` 后可使用 `npm run preview` 预览。**歌曲的 MP3 副本直接内嵌在单文件页面中**，不会再因为 `/music/` 路径不存在而无法播放；如浏览器不支持该来源，会尝试 `public/music/` 下的原始 WAV。部署整个 `dist/`，以保留原曲、字体和手机画面里的角色缩图。

- 空格或 K：播放 / 暂停；左右方向键：前后 5 秒；上下方向键：音量。
- C：切换字幕；M：静音；F：全屏。下方猫爪进度条可定位，控制栏含循环和倍速。
- 片内的大字属于画面设计。字幕按钮控制独立的歌词、日文读音和中文翻译层。
- 点控制栏的「导出 MP4」可离线导出 1280×720、24 fps 的 H.264/AAC 完整视频（含声音和字幕）。导出依设备性能可能耗时数分钟，期间保持页面开启，也可随时取消。需要支持 WebCodecs H.264 编码的新版 Chrome、Edge 等浏览器；不支持的浏览器会明确提示。AAC 缺失时使用项目自带的编码器扩展。

## 分镜

| 起点（约） | 内容 |
| --- | --- |
| 00:00 | 橙色标题，猫耳、指字、摆尾，副歌双人接唱 |
| 00:13 | 总部来电，起床失败，乔装潜行 |
| 00:26 | 相片取证：独行、傲娇、推杯子 |
| 00:39 | 第二次副歌 |
| 00:52 | 街头追毛线球，收集零食 |
| 01:05 | 三组食物和道具变形，两位戴上礼帽比排场，最后一起干饭 |
| 01:18 | 汇报调查，绕过蓝星，飞船吸走的竟是饭碗 |
| 01:30 | 间奏：本鲸用毛线钓回笨鱼的饭，两人分享 |
| 01:45 | 终段副歌，彩纸和舞步 |
| 01:58 | 星空合唱，晚安，回到片名 |

`src/film/score.ts` 以 148 BPM 编排独立字幕轨；`director.ts` 以音频播放时间为唯一播放时钟，不用累计帧数推进剧情。`voice.ts` 为音轨谐波起伏的 30 Hz 量化包络，辅助嘴型开合，不是音素级识别。`whale.ts`、`hair.ts`、`costume.ts`、`face.ts` 和 `benyu.ts` 组成两个可动角色。`stage.ts` 使用 Three.js 正交相机，`finish.ts` 做屏幕空间接触阴影；无 WebGL 2 或软件加速播放时，`raster.ts` 直接绘制同一场景的几何体。舞台、漫画字和装饰由代码绘制。

## 素材

来自用户指定的 [项目分支](https://github.com/aavvcasdas/latest-aiyunying/tree/arena/2df170f0-latest-aiyunying)：

- `人物/q版/whale.png`、`paperdoll/assets/reference.png`、`人物/提示词/本鲸_形象提示词.md`：本鲸造型依据。`public/cast/whale.png` 和 `apron.png` 分别是 `paperdoll/assets/whale-regenerated-cutout.png` 的缩图和围裙图案裁切。
- `人物/代码/笨鱼/benyu.ts`、`人物/q版/笨鱼.png`：笨鱼轮廓、配色、表情与抱碗依据，`public/cast/benyu.png` 为原图缩图。两张缩图用于手机画面，演员本身使用新建的三维模型。
- `参考资料/项目调研/Agent-Reach研究/ai-girls-memes-and-remotion.md` 及设定页提供性格依据。`人是猫.mp4` 仅作画风与分镜节奏参考（该参考片已于 2026-12-11 删除，仅存 git 历史），时间线依照 WAV 的实际段落重新编排。
- `public/music/ren-shi-mao.wav` 是原 WAV 的本地副本，SHA-256 为 `1fbd18927b66b53bb6d8532991de525697f19868042e68e0aa070c9a97ea999f`。`src/assets/ren-shi-mao.mp3` 是由它压缩而来的播放/导出音源（160 kbps，44.1 kHz 双声道）；构建时使用 Vite 的 `?inline` 转成内嵌数据 URI。歌词及翻译由用户提供。
- 字体使用 Noto Sans SC、Dela Gothic One、Nunito、Lilita One 的本地子集，OFL 文本见 `public/fonts/`。音源和角色的公开发布授权需另行确认。