# 素材与时序记录

项目来源：[aavvcasdas/latest-aiyunying · arena/2df170f0-latest-aiyunying](https://github.com/aavvcasdas/latest-aiyunying/tree/arena/2df170f0-latest-aiyunying)。以下未特别注明的路径均相对这个分支的根目录。

## 保留与重排

- 参考 `番外MV/把回忆拼好_opus5.5max/源码/src/mv/` 下的 `data.ts`、`actors.ts`、`shots.ts`、`shotsA.ts` 和 `shotsB.ts`。原剪辑约 60 秒，原歌词时间不能直接套用到完整歌曲。保留「我」是本鲸、「你」是小克，以及拼图、饭碗和时差的意象，并沿用关键词立体字的做法。没有把原片当成视频底层。
- `设定/人物/本鲸.md` 及 `参考资料/项目调研/Agent-Reach研究/ai-girls-memes-and-remotion.md` 第 4、5、11 节是本片人物和关系的参考。本鲸会主动追光、让出船位、逞强、干饭，也有自己点亮灯塔的能力。本片是一次关于两位朋友的演绎，不把歌词关系写成固定设定。
- 本片只登场本鲸和小克，笨鱼按要求客串。调研资料写明笨鱼是本库另有来源的形象，本片不替她指定模型或身世。
- `把回忆拼好给你完整.MP3` 原样存放在 `src/media/audio/memories.mp3`，Git blob `3887e478e8198256953a94f84f43f544d3fed76e`。全长约 181.238 秒，未截取、变速或循环凑时长。
- `把回忆拼好完整版2d.zip` 中的音频和指定 MP3 逐字节相同。仅取了同曲 `src/mv/score.ts` 的逐字时间、节拍和能量采样方法，`src/mv/levels.json` 的两路包络及下列两个字体子集。重复段偏移为 69.898 秒、126.14 秒。末段唱词是「我早已无法自拔」。章节、舞台、互动、角色表演和运镜均在本项目重新编写。

## 角色原件

| 分支中的文件 | 用途 | Git blob |
| --- | --- | --- |
| `人物/立绘/art/tachie/whale.png` | 封面及长大后的本鲸 | `e148545bca10fd595cb1353d402cdb8cf1b94e54` |
| `人物/立绘/art/tachie/claude.png` | 长大后的小克 | `16576f8b7e65858440d1aab09de06bccb988b05d` |
| `人物/q版/whale.png` | 本鲸动作 | `07a02198ef1b0a0c7a2fc440db11f501201f9467` |
| `人物/q版/claude.png` | 小克动作 | `e2bb92c30c61b04171b66d045d390aaad028f65a` |
| `人物/行走/walk.png` | 只取两位主演的走路帧 | `2e402add2b5ad156f49bf067261ed123c2a1f6c3` |
| `人物/代码/笨鱼/benyu.ts` | 笨鱼客串，逐帧调用原绘制函数 | `867a728221131140cf408052b84170cc004bf74c` |

两张立绘保留原始 PNG，眨眼、发尾、鲸尾、身体、手和饭碗的动作由 `src/film/cast.ts` 运行时处理。按 `人物/index.json` 中的 sheet 坐标裁切、无重绘地重新排布 172 帧，得到 `src/media/cast/motion.png` 和 `src/frames.json`。

笨鱼是分支里由 Canvas 代码构成的角色，不是本鲸的改色版本。`src/film/benyu.ts` 是 `人物/代码/笨鱼/benyu.ts` 的原样副本，来源见该目录的 `README.md` 与 `provenance.json`。本项目每帧调用其中的 `whale()` 绘制到画布再作为贴图，没有使用 `笨鱼.png`。假发桥段是 `src/film/cameo.ts` 里新增的绘制代码，属于代码开发。本片没有调用生图或补画服务。

## 布景与字体

天空、云层光照图、海面、水下光束、船、灯塔、琴键、伞、钟、信和拼图均由代码构造。梦境相片是同一 Three.js 舞台前面实际渲染的画面。`src/media/cover.webp`、`portrait.webp` 是启动时的画面缓存，分别由 `projector.project(0.3, 0, true, false)` 以 1536 x 930 和 657 x 1380 直接渲染，不是另外制作的背景或人物素材。

片名、歌词字幕与立体关键词统一采用 [Chiron GoRound TC](https://github.com/google/fonts/tree/main/ofl/chirongoroundtc)（昭源圆体，分别实例化为 800 / 600 / 700 字重），界面标题与正文采用 [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) 可变字重子集。所有字体均按本片实际用到的字做子集并内联，SIL OFL 授权文件在 `public/fonts`。角色和歌曲权利归原权利人所有，发布或商用前请另行核对授权。
