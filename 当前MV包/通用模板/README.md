# 通用模板

历史引擎的结构与维护文档：API、示例、生产命令。可以借鉴、改造，也可以整套不用，由每支作品自己决定；独立工程不会自动继承这里的更新。人设见 [设定目录](../设定/README.md)，完整角色与资源见 [角色索引](../人物/角色索引.json)，常用命令见 [工具速查](../docs/mv/制作入口.md)。

画面是「three.js 搭的 3D 世界 + 项目自带的 2D 像素角色当纸片人」，Remotion 逐帧截图，再把音轨按采样对齐混进去。
做法来自 `来源/remotion-fix-and-mv-recreation.zip`（《童话镇》立体童话书复刻那一页的源码），这里把其中写死的歌曲部分抽走，变成任何作品都能用的模板。

2026-11 重构之前的引擎、模板、成片和 skill 已全部废除，那份留档（`存档/重构前/`）也在 2026-11-12 随 MV 之外的内容一起从本分支删掉了，需要时用 `git show <旧提交>:<路径>` 取回。

---

## 一、历史模板维护入口（非新作上手）

```bash
npm ci                                             # 仓库根目录，装一次
pip install --user numpy pillow                    # 对齐 / 自检用

npm run template:film -- info   番外MV/童话镇                # 打印时间轴：每个镜头从第几帧开始
npm run template:film -- sheet  番外MV/童话镇                # 分镜总览图（每个镜头一格）
npm run template:film -- sheet  番外MV/童话镇 --shot C01,C02  # 只看某几个镜头：每个从头到尾抽 6 格
npm run template:film -- stills 番外MV/童话镇 720 2600       # 抽查任意帧
npm run template:film -- full   番外MV/童话镇                # 整片：逐帧渲染 → 编码 → 混音 → 自检 → 总览图
npm run template:film -- strip  番外MV/童话镇                # 渲完以后：整片每秒一格的胶片条，从头到尾过一遍

npm run template:new -- mv  番外MV/某首歌 "某首歌"            # 新开一部 MV
npm run template:preview                                    # 浏览器里边看边调（预览台）
npm test && npm run typecheck                      # 改了引擎之后跑
```

渲染一分钟成片大约要 12–15 分钟（2 核、无 GPU、软件渲染，实测 2–2.8 帧/秒）；有 GPU 的机器设 `FILM_GL=angle` 会快很多。

---

## 二、目录

```
通用模板/
├─ engine/        引擎（不认识任何具体作品）
│   ├─ timeline.ts    卡点 → 镜头时间轴 → 节拍；planByCues 通用排镜
│   ├─ project.ts     作品契约 defineProject（校验台词、镜头、排镜，有问题当场报错）
│   ├─ core.ts        镜头契约：ShotDef / Kit / 机位 cam · glide · track
│   ├─ engine.ts      FilmEngine：给帧号画出这一帧（无随机、无累积状态）
│   ├─ actors.ts      角色纸片：造型、步态、服饰叠层、接触阴影
│   ├─ tachie.ts      长大版立绘：把 `立绘/art/tachie/*.png` 沿脊柱切成横带逐帧形变（默认不用，见 设定/立绘.md）
│   ├─ kit.ts         卡通材质、墨线、基础体块、光照预设、特效贴图
│   ├─ sets.ts        户外大布景：小镇、城堡、拱桥、彩虹河、烟花…
│   ├─ props.ts       室内布景与道具：房间、门、桌子、饭碗、沙漏、账本、伞、雨…
│   ├─ subtitles.tsx  歌词条（逐字染色）/ 对话条（头像 + 名牌）
│   ├─ fonts.ts       模板字体：随合成加载（失败即报错）、字体栈 FONT
│   ├─ glyphs.ts      读字体文件的字符表：这个字体里到底有没有这个字
│   ├─ text.ts        文字预检：字幕、名牌、字卡、镜头画在 Canvas 上的字，逐字核对
│   ├─ Film.tsx       Remotion 合成：画布 + 字幕 + 字卡 + 闪白 / 渐黑
│   ├─ register.tsx   把作品注册成 <Composition>
│   └─ assets/        角色图集 cast_atlas.png / .json、字体 ZCOOL KuaiLe（OFL）
├─ cli/
│   ├─ film.mjs       出片命令行（见第四节）
│   ├─ new.mjs        新开作品
│   ├─ align_beats.py MV：实测拍点，歌词起点吸附到实拍
│   ├─ align_voice.py（引擎自带的 Day 分支：按配音切句，本分支不出 Day 片）
│   ├─ audio_mix.py   音轨按采样对位、淡出、配乐压低
│   └─ qa.py          逐帧 / 卡点 / 成片自检，分镜总览图
├─ cast/          图集的源数据与重建脚本（npm run atlas:check 校验逐字节一致）
├─ 样板/          历史结构示例（不整套复制为新作）：样板/mv、样板/day、样板/tachie（长大版立绘进成片，带分镜总览与长大段 gif）
├─ preview/       预览台
├─ tests/         node --test + python unittest
└─ 来源/          来源压缩包与原页面的诊断报告（只读）
```

作品放在模板外面：`番外MV/<歌名>/`。

---

## 二·五、长大版立绘（默认不用）

历史样板曾把立绘用于“长大”段落；这是当时作品的选择，不是现行全局要求。新作按人物、歌曲和已有素材选择造型，见 `设定/立绘.md`。下例只解释历史 API。
何时该用、分寸怎么拿，规则在 [`../设定/立绘.md`](../设定/立绘.md)；这里只说引擎里怎么写。

```ts
import { growInto } from '@tpl/tachie';

build: (k) => {
  const q = k.actor('whale');        // 默认：Q 版
  const g = k.tachie('whale');       // 长大版；动作名来自 立绘/src/mv/actions.ts
  return (f) => {
    const p = seg(f.u, 0.52, 0.60); // 交换压在闪白那 0.2 秒里
    q.idle(f.T).at(0, 0, 0.4);
    g.actFrame('idle', f).at(0, 0, 0.4); // f.t=动作局部时间，f.T=全片呼吸，f.bt=实测拍位
    growInto(q, g, p);               // 同镜渐变长大；想同框就各摆各的，不调它
    ...
  };
},
```

- 立绘要在 `project.tsx` 的 `preloads` 里预载：`() => preloadImage(TACHIE[id].url)`，没预载会当场报错。
- 动作能做的：点头、歪头、鞠躬、摇摆、起跳、转身、悬浮……**没有抬手、眨眼、口型**（单张图没有分层）。骨架锚点与图层状态以 `通用模板/engine/assets/tachie_anchors.json` 为准；`blend()` 可以做动作交叉淡入，但变不出不存在的独立五官 / 手部图层。
- 立绘吃引擎的镜头调色（`cardTint`），别自己上色；要半透明用 `.alpha()`。
- 全片预检把立绘也算进去：会不会算成 NaN、会不会悄悄不见、倒着走一不一样，都会在开渲前报。
- 三个镜头的样板：`通用模板/样板/tachie/`（G1 小时候 → G2 动态长大 → G3 同框对话）。

```bash
npm run template:film -- info   通用模板/样板/tachie
npm run template:film -- stills 通用模板/样板/tachie 200
npm run template:film -- full   通用模板/样板/tachie
```

---

## 三、一部作品长什么样

```
番外MV/童话镇/
├─ film.json      元数据：id、类型、音源、输出、码率
├─ 歌词.srt       （MV）带时间的歌词      ┐ 人写的
├─ 台词.txt       （Day 分支）一行一句    ┘
├─ cues.json      每句的起止秒数 —— 由 film.mjs plan / align 生成，不要手改
├─ project.tsx    把上面这些交给 defineProject，写明排镜
├─ shots/*.ts     镜头：搭景 + 逐帧摆人摆机位
├─ 素材/          音源
└─ 成片/          <标题>.mp4、.srt、_分镜总览.jpg、qa.json
```

### film.json

```jsonc
{
  "id": "tonghuazhen",          // Composition id：只用字母、数字、连字符
  "kind": "mv",                 // mv = 歌词 MV；day = 口播片
  "title": "童话镇",
  "subtitles": "歌词.srt",       // mv：带时间的歌词
  "script": "台词.txt",          // day：一行一句
  "speaker": "whale",           // day：台词没写角色时默认谁在说
  "audio": {
    "file": "素材/童话镇.mp4",    // 音源（wav / mp3 / m4a / mp4 / flac / ogg 都行）；没有这一段就只能出无声样片。写了而文件不在：见第四节「音源」
    "offset": 0,                // 正数 = 音源晚这么多秒进；负数 = 丢掉音源开头这么多秒
    "fadeOut": 1.5,             // 片子比音源短时，结尾线性淡出几秒
    "bgm": { "chip": 128 }      // day 可选：垫一条 128 BPM 的芯片风配乐，说话时自动压低；或 { "file": "素材/bgm.mp3", "gainDb": -20, "duckDb": -8 }
  },
  "output": "成片/童话镇",        // 输出文件名（不带扩展名）
  "video": { "bitrate": "4700k", "preset": "slow" }
}
```

### cues.json（卡点）

```jsonc
{
  "measured": true,             // true = 按 source.audio 这条音频实测过；false = 估的，只能出无声样片
  "method": "…怎么测的…",
  "source": { "audio": "素材/童话镇.mp4", "audio_sha256": "…", "subtitles": "歌词.srt", "subtitles_sha256": "…" },   // day 记的是 script / script_sha256
  "beat": { "period": 0.42871, "first": 10.1895, "bar": 4 },   // mv：实测拍点；day 为 null
  "lines": [ { "text": "听说白雪公主在逃跑", "start": 13.619, "end": 16.6 } ]   // day 的每句还有 who / face
}
```

**两条硬规矩（命令会直接拒绝，不是提醒）：**

1. **`mux` / `full` 只接受 `measured=true` 且 `audio_sha256` 与当前音源一致的卡点。** 估出来的轴、按另一条音频测的轴，都混不出成片——换了音源就重新 `align`。
2. **台词 / 歌词改过，就要重跑 `plan`（没有音源）或 `align`（有音源）。** 字幕的文字只存在 `cues.json` 里，渲染时不再读 `台词.txt` / `歌词.srt`；所以 `cues.json` 记着它是按哪一版文字做的（`script_sha256` / `subtitles_sha256`），对不上时除 `plan` / `align` 以外的命令都不干活——否则会悄悄渲出旧台词。

### project.tsx

```tsx
export default defineProject({
  id: film.id, kind: 'day', title: film.title,
  cues: cues as CueFile,
  shots: SHOTS,
  // 排镜：cue = 从第几句（0 起）开口前 2 帧切入；after = 第几句说完后 0.15 秒切入；at = 写死秒数。第一个镜头永远从 0 秒开始。
  planShots: [{ id: 'S1', cue: 0 }, { id: 'S2', cue: 2 }, { id: 'OUT', after: 5 }],
  planOptions: { tail: 0.6 },   // 最后一句结束后还留几秒；mv 可加 beat: 'estimate' | 'measured'
  cards: { title: { main: '歌名', sub: '歌手名' }, end: { shot: 'OUT', text: '片尾字' } },   // 可选；片头就这两行
});
```

排镜规则特别的作品可以不用 `planShots`，自己写 `plan(starts, ends) => Timeline`（参考 `番外MV/童话镇/plan.ts`）。

`defineProject` 会当场检查：台词顺序、镜头 id 重复、排镜引用了不存在的镜头、注册了却没用上的镜头、头像不在图集里……有问题直接抛错。

---

## 四、命令

`npm run template:film -- <命令> <作品目录> [选项]`

| 命令 | 做什么 |
|---|---|
| `info` | 打印时间轴，说明音源在不在，核对「仓库里的成片是不是现在这份源码渲的」（源码指纹），并做一遍角色预检和文字预检（见下） |
| `plan` | 还没有音源时的规划轴 → `cues.json`（`measured=false`）。day：按 3.36 字/秒估；mv：歌词 .srt 的时间照抄 |
| `align` | 按音源实测 → `cues.json`（`measured=true`）。mv：测全曲拍点，歌词起点吸附到最近的实拍（`--no-snap` 只测不挪）；day：按停顿切句（`--words asr.json` 改用逐词对齐） |
| `stills <帧号…>` | 抽查静帧 → 工作目录 `stills/` |
| `sheet` | 分镜总览图：每个镜头取 62% 处一格 → `成片/<标题>_分镜总览.jpg` |
| `sheet --shot <id[,id…]>` | 只看某几个镜头：每个从头到尾抽 `--n 6` 格（每格宽 `--cell 640`），格子下面标着那一刻在说哪一句 → 工作目录 `镜头_<id>.jpg`。**写镜头时主要靠它**：走位、道具时机、有没有人被画框切掉，一张图看完 |
| `strip` | 胶片条：把**已经渲好**的整片每隔 `--every 1` 秒抽一格，拼成几张图（每格标时间码、镜头号、帧号）→ 工作目录 `胶片条_NN.jpg`。不用再渲，几秒钟出图；出片后用它把全片从头到尾过一遍 |
| `frames` | 逐帧渲染 PNG 序列（300 帧一块，中断后重跑会续渲；时间轴或源码变了自动作废旧帧） |
| `encode` | PNG → H.264（默认两遍固定码率；`--crf 18` 改恒定质量） |
| `mux` | 音轨按采样对位混入 → `成片/<标题>.mp4` + `.srt` |
| `sample` | 没有音源时 → `成片/<标题>_无声样片.mp4`（文件名写明不是成片） |
| `qa` | 自检 → `成片/qa.json`；有问题时退出码非 0 |
| `full` | `frames → encode → mux（或 sample）→ qa → sheet`。声明了音源而文件不在会停；`--allow-missing-audio` 改出无声样片 |

通用选项：`--cues <文件>` 临时换卡点；`--work <目录>` 中间文件目录（默认系统临时目录 `newday-film/<id>`，PNG 序列每分钟约 0.7 GB，不进仓库）；`--allow-cast-problems` 角色预检有问题也继续；`--allow-missing-glyphs` 文字预检有问题也继续；`--allow-missing-audio`（只对 `full`）音源不在时改出无声样片。
环境变量：`FILM_GL`（默认 `swangle` 软件渲染；有 GPU 设 `angle`）、`FILM_BROWSER`、`FFMPEG`、`FFPROBE`、`PYTHON`。

### 角色预检（开渲之前）

凡是要开浏览器的命令（`info` / `stills` / `sheet` / `frames` / `full`）都会先**不出图**地把全片每一帧的镜头逻辑走一遍（多花两三秒），看每个角色这一帧画的是图集里的哪一格、会不会悄悄不见：

- 镜头点了图集里没有的格子（`a.set('写错的名字')`）、搭景或逐帧逻辑抛错——以前要渲到那一帧才炸，现在开渲前一次列全，写明是哪个镜头的第几帧；
- 看得见的角色，坐标 / 缩放 / 透明度算成了 `NaN` 或 `Infinity`——three.js 对这种情况**不报错，只是不画**，成片里人就没了（实测过：渲染照样「成功」）；机位里有坏数同理；
- 图集本身：PNG 和坐标表不是同一版、某一格出界或是空的、编号序列缺号——图集直接拒绝加载；
- **同一帧的画面取决于之前渲过哪些帧**：全片顺着走一遍，另起一套搭景倒着再走一遍，每一帧两边的角色、道具、机位必须一模一样。对不上就说明有状态「这几帧写了、那几帧没写」。出片时每个渲染页面只渲一部分帧，没写的那些帧各停在各自页面上一次渲到的样子——成片里隔帧来回跳，单帧抽出来看又是另一个样子，渲染全程不报错，`qa` 也查不出来。报告会写明是哪个镜头的哪个角色 / 第几个道具、哪几帧。

通过时打印一行 `角色预检通过：40 镜 / 4272 帧逐帧走过，8 个角色用到 84 格精灵；…；4272 帧顺着走、倒着走结果一致`。
`info` / `frames` / `full` 遇到问题就停（退出码 1）；`stills` / `sheet` 只提醒不拦，方便镜头写到一半时先看眼前这一镜。确实要带着问题出片，加 `--allow-cast-problems`。

预检只管「角色有没有被送到画面上」。站位好不好看、有没有被画框切掉、动作顺不顺，它看不出来——还是要看 `sheet --shot` 和胶片条。

### 文字预检（和角色预检同一趟）

模板内置两套本地字体：`playful` = ZCOOL KuaiLe（站酷快乐体）、`serif` = ZCOOL XiaoWei（站酷小薇体），均为 OFL 许可。通过 `ProjectDef.font` 选择，加载等待与文字预检按所选字体执行。默认快乐体有 GB2312 的 6763 个汉字和常用的中英文标点，一共 7053 个字；**没有** `→ ← ↑ ↓ ★ ☆ ♥ ♪ ① ② ✓ ℃` 这类符号、日文假名、韩文、emoji，也没有「囧」「喆」这样的生僻字。

字体里没有的字，浏览器不报错，悄悄换一个系统字体去画；系统里也没有，就画成豆腐块（□）。实测过：台词里写「囧」「喆」，出来是两个 □；写 `→ ★ ♪ ①`，被渲染机上碰巧装着的另一套字体画了出来，字形和旁边的字不是一家——换一台机器又会是别的样子。这几种情况渲染都照常报成功，逐帧自检也查不出来（字幕条在场，只是里面的字不对）。所以开渲前逐字核对：

- **字幕、说话人名牌、片名卡、片尾字**的每一个字；
- **镜头画在 Canvas 上的字**（价签、桌牌、批次条、纸上的字……）：预检走全片时记下每一次 `fillText` / `strokeText` 画了什么字、用的什么字体；
- Canvas 上的字**没用模板字体**（字体写成 `sans-serif`、楷体之类）也报：那种写法在每台机器上解析成不同的系统字体。

没通过时每个缺的字一条，写明码点和出处，例如 `字体 ZCOOLKuaiLe-Regular.ttf 里没有「→」（U+2192）：第 12 句「从零→一」`。改法：换个写法（「→」写成「到」，生僻字换常用字），或者去掉这个符号。
通过时打印一行 `文字预检通过：字幕、名牌、字卡、道具上的字共 38 处、193 个不同的字，模板字体里都有（字体共 7053 字）`。
`info` / `frames` / `full` 遇到问题就停（退出码 1）；`stills` / `sheet` 只提醒不拦。确实要带着缺字出片，加 `--allow-missing-glyphs`。

字体文件本身也查，而且没有放行开关（没有这套字体，全片文字都不对）：文件不在、不是字体（下载不完整、拿到的是 Git LFS 指针）——打包之前就停；被截断、字符表损坏——预检时停。报错里都带着找回它的命令。

文字预检只管「这个字画不画得出来」。字好不好看、会不会顶出纸面、字幕一行放不放得下，它看不出来。

### 音源

`film.json` 写了 `audio.file`，意思是这部片子要带着这条声音出。文件不在时：

| 命令 | 表现 |
|---|---|
| `info` | 照常，多一行 `⚠ 音源不在：…` |
| `stills` / `sheet` / `frames` / `encode` | 照常（用不到音轨） |
| `align` / `mux` / `full` | **动手之前就停**，写明文件该放在哪 |
| `full --allow-missing-audio` | 改出**无声样片**（`<标题>_无声样片.mp4`），不出成片；`qa.json` 里 `project.audio.present` 记为 `false` |

音源在的时候，`full` 在渲染之前、`mux` 在混音之前，先把这几件事一次查完：卡点是不是按这条音频实测的；音轨解不解得出来；`audio.bgm.file` 声明的配乐文件在不在、解不解得出来。任何一项不行当场停，不等渲完半小时再崩。

### 自检（qa.json）查什么

- **逐帧**：缺帧、尺寸、空画面（WebGL 没画上）、画面冻住（连续 ≥4 帧完全相同）、每个镜头首帧是否真的切了、每句字幕条是否在场；整段序列的 md5 指纹。
- **卡点**：是否实测；MV 的歌词起点离实拍多远、切点比拍点早几帧；不足 12 帧的镜头。
- **成片**：音轨相对音源的偏移（互相关，应为 0 个采样）与相关度、音画时长、帧数、能否完整解码、文件大小、SHA256。
  削波只算混音这一步新弄出来的（`mix.clipped_by_mix`）；音源自己就顶到满刻度的采样原样保留，只在 `final.notes` 里记一笔。
- **源码指纹**：这批帧是哪份源码渲的（渲染时记在帧目录里，`info` 会拿它和当前源码比）。只有这次自检真的逐帧查过那批 PNG 才写；`--skip-frames` 或帧已经不在了就写 `null`，`info` 会如实说「没有记录」。

自检查不了的：好不好看、动作顺不顺、口型（没有口型）、听感。**这些要人从头到尾看一遍、听一遍。**
`strip` 的胶片条能帮你（或 AI 助手）快速扫一遍「每一秒画面上是什么」，但它是静帧，替代不了连续播放。

---

## 五、写镜头

一个镜头 = `build`（搭景，只跑一次）+ 它返回的逐帧函数（摆人、摆道具、给机位）。

```ts
{
  id: 'S2', look: 'golden', title: '桌边对谈', cast: ['whale', 'gpt'],
  note: '两人隔着桌子对谈，谁在说话谁就轻轻一颠一颠。',      // 给人看的分镜说明，会进总览图和预览台
  fx: { flash: [0.5] },                                      // 可选：闪白 / 渐白 / 渐黑 / 片名卡
  build: (k) => {
    k.add(room()); k.add(table(), 0.6, 0, 0.2);
    const whale = k.actor('whale'), gpt = k.actor('gpt');
    const A = cam([-0.6, 1.7, 7.2], [0.7, 1.05, 0], 36), B = cam([0.9, 1.6, 6.6], [0.7, 1.1, 0], 34);
    return ({ u, T, line }) => {
      whale.front(T).at(-1.5, 0, 0.9).talk(T, line === 0);
      gpt.set('gpt_boss_idle').flip().at(2.9, 0, 0.7).talk(T, line === 1);
      return glide(A, B, u);
    };
  },
}
```

### 三条硬规矩（引擎靠它们保证「任意跳帧、任意分段渲染都得到同一帧」）

1. **渲染结果不能依赖页面调用历史，不是禁止物理与随机。** 禁用逐帧 `Math.random()`、`Date.now()` 和随 render 累加的状态。允许 `motion.ts` 的解析弹簧、固定步长预烘焙物理轨迹、按时间与种子寻址的连续噪声及粒子；`k.rnd()` 仍只在 build 中用于分配固定参数。
2. 角色和道具每帧的状态都要**重新写一遍**。引擎每帧只替角色复位修饰量（缩放、挤压、倾斜、跳起、透明度、闪白、剪影、翻转、染色、阴影）；**造型和位置不复位，道具更是完全不管**——哪一帧没写，它就停在这个渲染页面上一次渲到的样子，而每个页面渲过的帧不一样，成片里就是隔帧乱跳。别写 `if (某段时间) x.set(…)` 而另一段时间什么都不写；开渲前的预检会把这种情况查出来。
3. **缺素材直接报错**。`actor.set('不存在的格子')` 会抛错，不会悄悄换成别的造型。开渲前的角色预检会把全片这类错误一次列出来。

### 逐帧函数拿到什么

| 字段 | 含义 |
|---|---|
| `u` | 镜头进度 0–1（最常用） |
| `t` / `dur` | 镜头内的秒数 / 镜头总长 |
| `T` | 全片秒数（循环动作用它，跨镜头不跳） |
| `f` | 全片帧号 |
| `bt` | 节拍：`bt.pulse`（落拍时 1，随后衰减）、`bt.idx`（第几拍）、`bt.down`（重拍）、`bt.phase`（拍内 0–1）。口播片 `pulse` 恒为 0 |
| `line` / `lp` | 此刻在说 / 唱第几句（0 起，句间为 −1）与这句的进度 0–1 |
| `said` | 已经开口的最后一句（0 起；第一句开口前为 −1）。句间空档里**不会**变回 −1 |
| `when(n, p = 0)` | 第 n 句说到 p（0 开口、1 说完）的那一刻，折算成本镜头的进度 `u`。给相机关键帧定位用 |

配套的小函数 `lineU(f, n)`（从 `@tpl/core` 引入）：第 n 句说到哪了——还没轮到是 0，正在说是 0–1，说完以后一直是 1。

### 口播片：时机跟着「句子」走，不跟着秒数走

口播片先用估算的规划轴做分镜，配音到了再换成实测的卡点——每句话的起止都会变。
所以镜头里的时机**不要写死成镜头进度的百分比**，要挂在句子上：

```ts
return (f) => {
  // 第 8 句（序号 7）说到 30%–50% 时翻开封面
  nb.cover.rotation.z = ease(seg(lineU(f, 7), 0.3, 0.5)) * Math.PI;
  // 说到第 3 句以后一直举着手（句间空档也不放下）
  whale.set(f.said >= 2 ? 'whale_point' : 'whale_idle');
  // 第 8 句开口后，用它前 28% 的时间从双人机位推到账本特写
  return track([[0, A], [f.when(7), A2], [f.when(7, 0.28), B], [1, C]], f.u);
};
```

这样换了卡点不用回来改数字。句序号都是**全片**的序号（从 0 数），和 `planShots` 里的 `cue` 是同一套。
`when()` 引用了不存在的句子会直接报错。只是慢慢推拉的镜头，用 `glide(A, B, u)` 就够了。
完整的例子见 `番外MV/童话镇/shots/shotsA.ts`。

### 机位

```ts
cam([x, y, z], [看向 x, y, z], 视角度数 = 38, 侧倾 = 0)
glide(A, B, u)                       // A 滑到 B：缓入缓出 + 匀速蠕动，任何一帧都在动
track([[0, A], [0.5, B], [1, C]], u) // 多段运镜；每段起止机位要不一样（别写成两个一样的关键帧——那一段就静止了）
```

`track` 的关键帧时间必须从小到大，写乱了会直接报错（不会悄悄挑一段播）。

### 构图：几条量出来的经验

- **全身镜头不要意外截肢；特写允许有意裁切。** 被画框切掉半个身子、还一停好几秒，是最常见的毛病。鲸鱼娘、龙娘、Claude 连头发宽 1.5–1.7 个单位（从站位往左右各留 0.85），豆包、Kimi 这些窄的 0.7–1.0。例如两人隔着 3 个单位宽的桌子对谈，36° 视角时可能需要退到约 6 个单位；这只是估算，不是每镜头的机位参数。允许长焦特写、低角度、广角远景与有意的局部取景，需按镜头意图人工检查。
- **对话条占画面高度的 79%–96%**（1080p 下是第 858–1036 行，水平居中、宽度随字数变）。要让人看见的东西（手里的碗、桌上的字）放在它上面。俯拍桌面时，把「看向的点」定得比纸更靠近镜头，纸就会落在画面上半。
- **平放的纸从正面看是一条线。** 要读纸上的字：按文字可读性调整俯拍（50° 只是示例，不是硬下限），或者用 `standing()` 把纸立起来当桌牌。
- **雨、雪这类粒子别下到镜头跟前**——离镜头不到一米的雨丝会变成一条粗白杠。把粒子的纵深限制在人物所在的那一段。
- **同一个场景连着几个镜头，摆位写成常量共用**（人站哪、碗在哪），否则一切镜东西就跳位。沙漏这类「有状态」的道具，上一镜结束时漏到多少，下一镜就从多少开始。
- 写完一个镜头就 `sheet --shot <id>` 看六格；全片过一遍 `sheet`。

镜头间默认直切（不是造型过渡的禁令）；可组合运镜及 `fx`：上一镜 `whiteOut` + 下一镜 `whiteIn` 是闪白转场，`blackOut` / `blackIn` 是渐黑。

### 角色（k.actor(id, 放大倍数 = 1)）

| 方法 | 作用 |
|---|---|
| `.front(T)` | 正面待机 + 自动眨眼 |
| `.set('格子名')` | 立即换造型；可用 `.transition(from,to,p)` 显式单表面抖动溶解，不叠两层半透明 |
| `.walk(T, 速率 = 1)` / `.walkBy(走过的距离)` / `.walkX(a, b, p, y, z)` | 步态：每格 3 个整帧 / 按位移播（脚不打滑）/ 沿 x 轴从 a 走到 b。`walkBy` 一轮走过的距离是 **1.15 × 当前缩放**（跟人物大小走，另加 0.035 的上下颠），所以小个子和大个子的步幅都对得上；距离为负时回绕（倒着播），不会报缺格 |
| `.backWalk(相位, 步幅 = 0.65)` / `.backWalkBy(走过的距离)` / `.walkAway(z1, z2, p, x, y)` / `.back(T)` | 背走/背向站立（移植自《蝴蝶》opus5.6 工程的 showBack 处理）：单张 `back` 定格姿势按相位合成步态（重心摆动、落地压扁、浮动，着色器两腿交替抬起、尾巴随步摆），`backWalkBy` 按距离播（与 `walkBy` 同周期），`walkAway` 背对镜头走进场景，`back(T)` 背向站立呼吸。只支持高清图集中有 `back` 姿势的角色（本鲸/本鲸扮小克；不得与 `wear`/`transition` 混用，背走期间不要 `flip`）。样例见 `样板/backwalk` |
| `.wind(强度 = 0.78, 风向 = 0)` / `.frontWalk(相位圈数, 方向 = 0, 快步 = false)` / `.frontWalkBy(走过的距离)` / `.head(弧度)` / `.lean(弧度)` / `.breath(幅度 = 1)` | 飘发、正面小步走与刚体歪头/前倾/呼吸（移植自《神的随波逐流》工程 `actors.ts` 的顶点次级运动）：按各角色实测骨架参数（护头椭圆 + 垂发带 + 腿区 + 颈部支点）做交替抬腿、垂发随风摆动（发梢增益、钟摆下垂）、绕颈歪头与绕脚前倾，走路自带飘发提速与方向前倾；`wind`/`breath` 链在带时间的方法（`act`/`front`/`walk*`）之后，侧走仍用 `walkX` 的真实走路格。豆包无骨架参数：飘发无效、正面走与歪头报错。样例见 `样板/windwalk`（五人 × 七项共 35 镜） |
| `.at(x, y, z)` `.flip()` `.size(s)` | 位置、水平翻转、缩放 |
| `.talk(T, 在说话吗)` | 说话时轻轻颠（写在 `.lift()` / `.sq()` 之后） |
| `.lift(h)` `.sq(a)` `.tilt(r)` | 跳起高度、挤压拉伸、倾斜 |
| `.alpha(a)` `.hide()` `.flash(v)` `.sil(v)` `.tint(hex)` `.noShadow()` | 透明、隐藏、闪白、剪影、染色、去掉脚下阴影 |
| `.wear('crown' \| 'hood' \| 'tophat' \| 'bow' \| 'tiara' \| 'ears' \| 'tail')` | 像素服饰叠层（在 build 里调用一次） |
| `.idle(T)` | 呼吸待机（会呼吸、会眨眼；龙娘是悬浮）。**`.front(T)` 的替代品**——`front` 原样保留，老镜头不变 |
| `.act('动作名', T, 开始秒数 = 0)` | 播派生动作（下表）。循环的回绕，不循环的（点头、鞠躬、吃惊……）播完定格在最后一格；缺动作直接报错 |
| `.emote('fx_heart' 等, T)` | 头顶表情贴，每帧要显示就每帧写（`begin()` 会清掉）；多格的（`fx_zzz` `fx_sparkle` `fx_dizzy` `fx_steam`）按 T 轮播 |

身高约 1.7 个世界单位；脚底在 `y = 0`。

### 八位角色与可用造型

这张表只管**造型格**。人是谁、怎么说话、能演什么形象、哪些话不许说：**一人一页**在 [`设定/人物/`](../设定/人物/)（索引 [`设定/README.md`](../设定/README.md)）；MV 里的形象映射见 [`番外MV/设定表.md`](../../番外MV/设定表.md)。

| id | 角色 | 造型格（`.set(…)`） | 头像格（台词里的 `角色/头像:`） |
|---|---|---|---|
| `whale` | 鲸鱼娘（主角） | `whale_idle` `whale_blink` `whale_point` `whale_wave`；大号 `whale_big_idle/blink/point/wave`；步态 `walk_whale_0–7` | `p_whale_neutral` `p_whale_think` `p_whale_shout` |
| `gpt` | GPT 龙娘 | `gpt_boss_idle` `gpt_boss_blink` `gpt_boss_rage` `gpt_boss_cast0` `gpt_boss_cast1`；飞行 `gpt_fly_0/1` | `p_gpt_neutral` `p_gpt_haughty` `p_gpt_rage` |
| `claude` | Claude 大小姐 | `claude_front_0/1` `claude_side_0/1`；步态 `walk_claude_0–7` | `p_claude_neutral` `p_claude_dizzy` `p_claude_petri` |
| `doubao` | 豆包 | `doubao_cage_0/1`；步态 `walk_doubao_big_0–7` | `p_doubao_neutral` `p_doubao_blink` |
| `gemini` | Gemini | `gemini_front_0/1` `gemini_side_0/1`；步态 `walk_gemini_0–7` | `p_gemini` |

2026-12-24 封存：Kimi、千问、智谱三位旧造型已下架（不在上表、不在图集），见仓库根 `封存/旧人物2026-12-24/README.md`；本鲸/龙娘/小克/哈吉米已按用户新三视图重画，细节见各 `cast/source/*_redraw_refs/README.md`。

上面是原有的造型格。图集来自项目自己的像素角色数据（`cast/source/`）；除 2026-11-24 用户明确授权、在既有坐标与调色板内重画本鲸外，没有新增生图，详见 `docs/quality_comparison/whale_redraw/whale_redraw_report.md`。

步态数据 `cast/source/walk_cycle_data.js` 原先由旧工程脚本按 90 px 定距切格生成，原图不在仓库里。2026-11-13 曾用 `tools/fix_whale_walk_bleed.mjs` 按写死坐标清掉本鲸旧八帧里切进来的鱼尾与靴沿；`node tools/fix_whale_walk_bleed.mjs --check` 仍可追溯那次补丁。2026-11-24 用户授权重画本鲸后，`walk_whale_0–7` 已由新的侧面基础格确定性派生，新数据统一用 `npm run walk:check` 的连通域检查把关，历史补丁检测到新数据会跳过，不再按旧坐标清像素。

### 派生动作、道具与表情贴（2026-11 新增）

`npm run actions` 运行 `通用模板/cast/source/bake_actions.mjs`：只对上表的原格做形变（`motion_core.mjs`：两次 Scale2x 放大后反向映射取最近邻，**每个像素都是原图里已有的调色板号，不新增颜色**），派生出下面这些动作；道具与表情贴由 `pixel_things.mjs` 用几何笔画 + 自动墨线画出，颜色只取 `px.js` 调色板。产物：`cast/source/actions_data.js`、`engine/assets/cast_actions.json`；默认保留 `cast_atlas.json` 已有格子的坐标（原有 108 格坐标不动），只给新键装箱，确需重排全部派生格时显式 `npm run actions -- --repack`，然后 `npm run atlas` 重烘图集。2026-11-24 本鲸 `spin` 改用重画侧面基础格，其他角色的动作数据逐像素未变。`npm run actions -- --gif <目录>` 另出每个动作的 GIF 预览（放系统临时目录，不进仓库）。细节见 [`人物动作替换.md`](../人物动作替换.md)。

动作与道具是历史工程资源能力，不是当前人物必须执行的习性。当前性格见 `设定/`，选角与表演按作品决定。

### 动作预览台（浏览器）

`npm run actions:preview` 启动 [`通用模板/actions_preview/README.md`](actions_preview/README.md) 里的零依赖预览服务，默认监听 `0.0.0.0:4173`；根路径直接按 `通用模板/engine/assets/cast_atlas.png` / `cast_atlas.json` / `cast_actions.json` 取帧，展示全部 74 个动作 / 538 帧，也可一键切到本鲸 13 个动作 / 92 帧，或查看 15 件道具、12 组表情贴。首页支持内嵌历史 6.5 秒本鲸「原版 / V1 / 最终修复版」渲染对照，`/film/` 是全屏入口；历史 compare.mp4 默认不随源码分发，当前工作区未恢复，不能把该入口当作现成视频（媒体规则见 `媒体说明.md`）。另有 `npm run template:preview` 的真实模板预览台；`通用模板/样板/whale_clarity/` 是 13 个本鲸动作的全屏清晰度检查工程，先启动预览服务，再执行 `npm run clarity:shoot`，原生 1920×1080 截图与总览写入 `docs/quality_comparison/whale_redraw/template_clarity/`。预览只读资产，不生成 GIF、不写盘、不改母版；服务脚本是 `通用模板/actions_preview/server.mjs`。

| id | 角色 | 派生动作（`.act(…)`） | 推荐道具（`k.thing(…)`） |
|---|---|---|---|
| `whale` | 鲸鱼娘 | `idle`呼吸待机 `wave`挥手打招呼 `point`递出去（让位） `eat`干饭（8 帧已烘入可见饭碗） `hop`开心跳 `nod`点头 `shake`摇头 `bow`鞠躬 `sway`摇摆舞 `surprise`吃惊 `sad`低落 `spin`转圈 `shiver`发抖 | `prop_bowl` `prop_basket` |
| `gpt` | GPT 龙娘 | `float`悬浮待机 `hover`振翅飞行 `cast`施法 `rage`生气 `nod`点头 `tilt`歪头（疑问） `bow`鞠躬 `surprise`吃惊 `shake`摇头 | `prop_hourglass` |
| `claude` | Claude 大小姐 | `idle`呼吸待机 `curtsy`提裙行礼 `read`低头看书 `tilt`歪头（疑问） `nod`点头 `shake`摇头 `petri`石化 `lookaround`左右张望 `sad`低落 `hop`开心跳 | `prop_teacup` `prop_book` `prop_hourglass` |
| `doubao` | 豆包 | `idle`呼吸待机 `step`踩拍 `sway`摇摆舞 `hop`开心跳 `nod`点头 `bow`鞠躬 `tilt`歪头（疑问） `surprise`吃惊 `spin`转圈 | `prop_basket` `prop_redshoes` |
| `gemini` | Gemini | `idle`呼吸待机 `lookaround`左右张望 `choose`两边想想再选 `hop`开心跳 `sway`摇摆舞 `spin`转圈 `nod`点头 `surprise`吃惊 `tilt`歪头（疑问） | `prop_catclock` `prop_brush` |
| `bigfish` | 大肥鱼 | `idle`呼吸待机 `wave`挥手打招呼 `point`递出去（让位） `eat`干饭 `hop`开心跳 `nod`点头 `shake`摇头 `bow`鞠躬 `sway`摇摆舞 `surprise`吃惊 `sad`低落 `spin`转圈 `shiver`发抖 | — |
| `kimi` | Kimi | `idle`呼吸待机 `think`想事情 `nod`点头 `bow`鞠躬 `lookaround`左右张望 `shake`摇头 `sad`低落 `hop`开心跳 | `prop_scroll` |
| `qwen` | 千问 | `idle`呼吸待机 `spin`转圈 `bow`鞠躬 `sway`摇摆舞 `nod`点头 `tilt`歪头（疑问） `hop`开心跳 `shake`摇头 | `prop_fan` `prop_teacup` |
| `zai` | 智谱 | `idle`呼吸待机 `doze`打盹 `alert`惊醒竖耳 `nod`点头 `shake`摇头 `tilt`歪头（疑问） `hop`开心跳 `lookaround`左右张望 | `prop_abacus` `prop_eyemask` |

- 道具（15 件）：`prop_bowl` `prop_hourglass` `prop_teacup` `prop_book` `prop_scroll` `prop_fan` `prop_abacus` `prop_eyemask` `prop_phone` `prop_magnifier` `prop_card` `prop_basket` `prop_redshoes` `prop_catclock` `prop_brush`。`const bowl = k.thing('prop_bowl')`，每帧 `bowl.at(x, y, z)`（或 `.hide()`）；底边就是摆放高度。**不画假手**：要「拿着」就放在手边、略靠前。后三件（`prop_phone` `prop_magnifier` `prop_card`）原本推荐给 Grok，本分支没有人推荐，但画还在，谁都能用。
- 表情贴：`fx_heart` `fx_sweat` `fx_anger` `fx_exclaim` `fx_question` `fx_zzz` `fx_sparkle` `fx_dizzy` `fx_bulb` `fx_steam` `fx_gloom` `fx_shine`（`.emote(…)`，也可以 `k.thing('fx_heart_…')` 单独摆）。
- 图集动作内部仍按格播放（可在动作边界用 transition）、同一动作的格子同尺寸（测试会查），脚底基线不变；跳起类动作（`hop` `surprise` `alert`）的格子顶上留了空，人物在格子里离地，影子留在地上。
- 龙娘 `cast` 动作只用 `gpt_boss_cast0`（原图 `gpt_boss_cast1` 的小腿是坏的）。
- 历史图集未接入 Grok 的派生动作，但现有 `人物/q版/grok.png` 独立透明图；笨鱼另有可编辑 Canvas 角色代码及导出图，可持续修改形象与动作，见 `人物/代码/笨鱼/README.md`；不能把图集边界当角色能力上限。

**选角不再全局锁定。** 历史童话样板的公主、反派等映射仅属于当时作品。当前 11 位候选见 `人物/角色索引.json`，不能拿八位图集表排除笨鱼、Grok 或老大。

### 光照预设（`look`）

`day` 晴天 · `golden` 暖午后（室内常用）· `dusk` 黄昏 · `night` 夜 · `forest` 密林 · `magic` 紫色魔法 · `sea` 水下 · `cave` 洞穴 · `stage` 舞台 · `savanna` 草原
· `drizzle` 雨天 · `rainEve` 雨夜 · `cozy` 屋内 · `afterRain` 雨后（后四套是《雨爱》加的，见 `番外MV/雨爱/README.md`）

### 积木

- **kit.ts**：`box` `cyl` `cone` `ball` `disc` `roof`（体块，自带墨线）；`tree` `pine` `cloud` `rock` `house` `lantern` `flower` `paperBoat` `clock`；`sprite('star' | 'glow' | 'heart' | 'note' | 'bubble' | 'butterfly' | 'zzz' | 'petal' | 'smoke' | 'ring' | 'drop' | 'leaf' …)` 特效贴片；`canvasTex` 画贴图；缓动 `ease` `easeOut` `backOut` `seg` `lerp`。
- **sets.ts**：`hill` `castle` `bridge` `buildTown / useTown`（整座小镇，多个镜头共用一份）`book` `straightRiver` `Fireworks` `mushroom` `wheel`。
- **props.ts**：`room` `door`（可开合、带光束）`windowPane` `table` `riceBowl` `hourglass`（`set(漏下去的比例, T)` 沙量守恒；`flip(e, 翻之前漏了多少, T)` 整只倒过来）`sheet + writeLine`（纸上写字）`standing`（把纸立起来当桌牌 / 价签）`paperStack` `notebook`（可翻页）`umbrella` `rain` `cameraProp` `plant` `tv`（放一串帧的旧电视：`tv({sheet, cols, rows, count, w, h})`，`set(i)` 换帧）`photo`（立起来的一张照片 / 截屏）`preloadImage` / `imageOf`（图片预载与取用，配 `project.preloads`）。

会动的道具都是 `{ g, set(进度) }`：`set` 只吃当前进度，不存状态。

### 画面上的字

- 台词、歌词、字卡、道具上的字，只用模板字体里有的字（清单见第四节「文字预检」）。箭头、星号、音符、带圈数字、生僻字都没有：写成汉字，或者用画出来的贴片（`sprite('star')`、`sprite('note')`、`sprite('heart')`、`sprite('zzz')` 都是按轮廓画的，不是字）。
- 往 Canvas 上画字（`canvasTex` 里的 `fillText`），字体用 `` `400 40px ${fontCss(project.font)}` ``（`fontCss` 从 `@tpl/fonts` 引入；默认旧工程可继续用 `FONT`），或者直接用 `props.ts` 的 `writeLine()`。不要写 `sans-serif`、`"Kaiti SC"` 之类——那等于「这台机器上随便哪个字体」，换台机器字形就变。

---

## 六、两条产线

### MV

1. `npm run template:new -- mv 番外MV/歌名 "歌名"`；原曲放进 `素材/`，`film.json` 加 `audio`。
2. 换 `歌词.srt`（带时间；LRC 先转 SRT）。
3. `align`：实测全曲拍点，把每句起点吸附到最近的实拍（移动不超过半拍），写出 `cues.json`。**这是拍点级对齐，不是逐音节对齐。**
4. 写镜头、排镜；`sheet` 看总览，`stills` 抽帧。
5. `full` 出片；人工整片看一遍、听一遍。

### Day 口播

1. `npm run template:new -- day 通用模板/样板/day "标题"`（本分支不出 Day 片，这一节只为说清引擎的用法）。
2. 写 `台词.txt`：一行一句 = 一屏字幕；行首可写 `gpt:` 或 `whale/p_whale_think:`。一句别超过 22 个字；数字写成汉字。
3. `plan`：按语速估一份规划轴（`measured=false`）。
4. 写镜头、排镜。时机挂在句子上（`lineU` / `said` / `when`，见第五节）；每写完一个镜头 `sheet --shot <id>` 看六格。全片 `sheet` 过一遍，`full` 出**无声样片**（`成片/<标题>_无声样片.mp4`）给人过分镜。
5. 配音到位：放进 `素材/`，`film.json` 加 `audio`（可带 `bgm`）。
6. `align`：
   - 给了 `--words asr.json`（Vosk 词级时间戳）→ 逐字序列对齐 + RMS 修边界（旧项目 Day13 的口径）；
   - 不给 → 按停顿切句：停顿数刚好够 → 唯一解；停顿更多 → 按字数占比挑句界，并在 qa 里提醒「请听一遍核对」；停顿不够或语速离谱 → **直接失败，不写 cues.json**。
7. `full` 出成片。配乐只写进独立的伴奏轨，成片 = 干声 + 伴奏，干声本身一个采样都不改。

现成的例子：`通用模板/样板/day/`（引擎自带的两句样板，没有音源，只出无声样片）。

---

## 七、历史画面约定与当前素材边界（新片以根 AGENTS 为准）

- **零水印、零角标**：画面里不放任何常驻角标、平台水印、「AI 生成」贴纸。合规声明由发布页的平台声明承担。
- **MV 只呈现歌曲内容**：不生成主演 / 友情出演 / 角色名单 / 人物介绍 / 制作信息 / 版本说明 / 形象来源 / 版权或许可文字；片头、镜头和片尾都不加这类说明。歌名或歌词属于作品内容，可以保留。角色自然出现在故事中，不给角色加「主演」等标签。素材来源与授权信息只写在项目文档，不烧进 MV。
- **不出现运营数字**：粉丝数、播放量、目标值、进度条、余额条、数据曲线、账本表格，一律不进画面。沙漏只画沙子，钟只画指针。
- **不伪造接触**：角色是纸片，不给道具画一只假手。
- **不加片尾卡**：最后一句唱完就结束。
- **现行生图边界**：仅本鲸可基于实际传入的已有本鲸原图补充表情、动作差分或透明分层；先读 `人物/提示词/本鲸_形象提示词.md`。禁止生成其他角色、背景或道具，历史生图记录与哈希刷新不构成新授权。
- **缺素材就失败**：不允许静默回退。
- **时间只认实测**：`measured=false` 的东西只能叫样片。

---

## 八、相对旧引擎修掉了什么

重构前的旧引擎（`存档/重构前/tools/remotion-engine`，已从本分支删除）被诊断出九个问题，全文见 `来源/report.ts`。新模板的对应做法：

| # | 旧问题 | 现在 |
|---|---|---|
| 1 | 立绘不在 delayRender 等待链里，头几帧人物闪烁 | 图集解码 + 字体就绪 + 首帧画完才放行截帧；出片时任何错误都让渲染失败 |
| 2 | 换姿势时两层半透明交叉淡化，出现重影 | 默认直切；显式 transition 使用单表面抖动溶解，不是双层半透明 |
| 3 | 缺素材静默回退成木偶 | `set()` 直接抛错 |
| 4 | `will-change` + 1280×720 放大导致发糊 | 原生 1920×1080 画布 |
| 5 | 精灵被放大到超过素材分辨率 | 像素着色器在任意缩放下保持锐利 |
| 6 | 步态格不是整帧、帧号按时间走 | 每格 3 个整帧，或 `walkBy` 按位移播 |
| 7 | 多段运镜只吃第一段 | `track()` 多关键帧，每段都带蠕动 |
| 8 | 假甩镜转场 | 硬切 + 闪白 / 渐黑 |
| 9 | 不同渲染路径脚底基线不一致 | 单一基线：卡片底边 = 脚底 |

后来又有一份针对旧引擎的补丁 `remotion-engine-fix.patch`（仓库根目录；修的是「角色整个消失、图集被错切、而渲染照样报成功」）。它已经原样装在存档里的旧引擎上；它在角色动画上的四件事，新模板的对应做法是：

| 补丁在旧引擎里修的 | 新模板 |
|---|---|
| 步态 / 待机图集 404，角色整个消失 | 只有一张图集，随源码一起打包，没有单独的缓存目录可以落空。**新增**：加载时体检——PNG 与坐标表必须同一版、每一格都在界内且有像素，否则拒绝加载（`actors.ts` 的 `atlasProblems`） |
| 图集列数按「角色」写死，换一条图集就按错的列数切 | 每一格的位置和大小本来就各查各的。**新增**：一个序列有几格不再写在角色表里，以图集实际有几格为准（`framesIn`） |
| 帧号越界取到条带之外，整格空白 | **新增**：帧号对任何有限输入都回绕进序列之内；非有限数直接报错（`cycleIndex`） |
| 素材出错全程静默；补上开渲前预检 + 预载 + 失败即取消 | 预载和「失败即取消渲染」原来就有（上表第 1、3 条）。**新增**：开渲前的全片角色预检（`engine.ts` 的 `castPreflight`，见第四节） |

装的时候拿改动前渲出的整片帧逐像素对照，另外查出一处补丁里没有、但性质相同（渲染成功，画面却不是镜头写的那样）的问题，一并修了：Day14 里沙漏翻转用 `flip()`、翻完改用 `set()`，而 `set()` 不管倾角，沙漏就留着 `flip()` 最后一帧的角度；两个渲染页面留的角度不同，样片里沙漏隔帧来回跳了近 5 秒。现在 `hourglass().set()` 会立正，预检也加了上面那条「顺着走、倒着走必须一致」的核对（把修复撤掉，它会准确报出 C12a / C12b / C12c 三个镜头和帧号）。

补丁里与角色动画无关的三件事（字体、音频、README 里的路径），新模板的对应做法：

| 补丁在旧引擎里修的 | 新模板 |
|---|---|
| 仓库里找不到中文字体，全片文字成了豆腐块；字体加载失败被吞掉；`FontFace` 的地址没加引号，路径带空格、括号就加载不了 | 字体随仓库走、随合成加载，本来就不靠系统字体。**新增**：字体文件不在 / 不是字体 / 读不出来，开渲前就停（`film.mjs` 的 `checkFontFile`）；加载失败的报错写明是字体、是哪个文件；地址一律加引号并转义（`fonts.ts` 的 `cssUrl`）。同一种病在这边剩下的口子是**个别的字字体里没有**，用开渲前的文字预检堵上（`glyphs.ts`、`text.ts`，见第四节）。预检实际查出两处没用模板字体的 Canvas 字：《童话镇》L18 书页上的「很久很久以前」写的是楷体字体栈，改成了模板字体（渲染机上没有楷体，本来就是模板字体顶替的，画面不变）；`zzz` 贴片的 Z 是用 `sans-serif` 写的，改成按轮廓画，不再用字体（轮廓照着成片里的样子量的：形状对得上，边线上的像素不完全一样，实测数字在《童话镇》的 README 里） |
| 音频取不到，渲到半路才崩；补上「开渲前先取一次，取不到就停，显式放行才允许无声出片」 | 没写音源的作品本来就只出文件名带「无声样片」的样片。**新增**：声明了音源而文件不在，`align` / `mux` / `full` 动手之前就停；`full --allow-missing-audio` 才改出无声样片；出成片前先把音轨和配乐解一遍（`film.mjs` 的 `prepareAudio`，见第四节） |
| README 里的命令指着文件搬走之前的路径 | 现行文档里的每一条命令、选项、路径都由测试核对（`tests/docs.test.mjs`）：挪了文件、改了命令而文档没跟上，测试当场变红。重构前写的调研文档（`参考资料/项目调研/`）正文不改，凡是提到旧路径的，开头各加了一段补注，写明那些路径已经删除 |

补丁里还有两处在新模板里没有对应物：clipPath 的 id 相撞（这里的角色是 three.js 的网格，不用 DOM id）；两条图集交叉淡化时的列数（当前 transition 为单卡双格采样，非双图集叠层）。

回归测试：角色在 `tests/cast.test.mjs`，文字在 `tests/text.test.mjs`，音源在 `tests/cli.test.mjs`，文档在 `tests/docs.test.mjs`。

重构时另外补了两处（原页面源码里没有）：

- **绘制顺序确定化**：three 默认按全局自增的 material / object id 排序，同一帧在「刚打开的页面」和「渲染过别的镜头的页面」上会差出几十个远景边缘像素。现在只按深度和搭景先后排，同一帧在任何渲染顺序下逐像素相同（分段续渲、按 md5 复核的前提）。
- **字体随合成加载**：ZCOOL KuaiLe 打进包里用 FontFace 加载，预览和出片是同一套字形，不依赖机器装没装中文字体。（它没有的字仍然会落到系统字体上，所以后来加了文字预检。）

---

## 九、已知局限

- 已有独立五官角色可读取 RMS / 手工口型时间表；单层角色没有自动口型，不具备自动逐音素识别，MV 节拍卡点也不等于唇形对齐。
- 预检的「顺着走、倒着走一致」只比角色状态、机位、连续光照 / 后处理参数，以及搭景里每个物体的显隐 / 位置 / 朝向 / 缩放 / 材质颜色与透明度 / 数值 uniform。逐帧改顶点数据或重画贴图内容的道具，它看不出来。
- 文字预检核对的是：项目交给模板的字幕 / 说话人名牌 / 片名卡 / 片尾字，和镜头在 Canvas 2D 上用 `fillText` / `strokeText` 画的字。以后要是有人用别的办法出字（自己加一层网页文字、贴一张带字的图片、three.js 的文字几何体），它看不到。
- 已带快乐体、小薇体两套字体，各自真实字重均为 400；没有伪称多字重。所选字体缺字仍须修正文案或另外引入有许可、可预载和可查字形的字体。
- 音源只查「在不在、解不解得出来、卡点是不是按它测的」；声音本身对不对、好不好听，要人听。
- 原有造型每人 4–8 个；派生动作补到每人 8–13 个（都是原格的形变，转身、抬手这类原图没有的姿势仍然做不了），复杂表演还是靠走位、机位、道具和节奏撑。
- 已有可选空间景深、单尺度辉光与描边；不是 SSR / SSGI 或时域后期。没有新增音效轨和母带处理；现有生产配置仍以 16:9 横屏为主。
- 软件渲染慢（2 核实测 2–2.8 帧/秒，三分钟的片子要渲四十分钟上下）。
- 按停顿切句只在合成信号上测过，**没有用真人配音验证过**；第一次用到真配音时务必对着 `cues.json` 听一遍。


### 新增分层角色（2026-11-26）

`whale_cutout` 是追加的本鲸分层 key，原有 8 位立绘与像素图集不变。尺寸 / 骨架 / 源路径在 `通用模板/engine/assets/tachie_anchors.json`；浏览器的底图与图层 URL 在 `通用模板/engine/tachie-assets.ts` 注册。仅改 JSON 不会自动得到动画。

在 project 的预载数组中调用 preloadTachie('whale_cutout')，它会一起等待底图和所有声明的透明图层，缺层直接报错。镜头逐帧先调用 layer('eyes', {opacity: 1}) / layer('mouth', {opacity: 0.5}) / layer('hands', {rotation: 0})，再 actFrame('idle', f)。begin() 每帧清空图层状态。drawTachie 会把每个独立层只画一次，刚性挂接到对应高度的脊柱坐标，而不是逐横带拉伸五官。

注意：该模板 API 是独立层的透明度 / 刚性旋转，不是 Iki 的眨眼或嘴形求值。真实 Cutout + Iki 组合、分段肩肘和统一输出画布见 `paperdoll/README.md`；不能把模板中的整组 hands 层控制宣称成每根手指或两条手臂的独立 IK。

哈希默认用于版本记录：有意替换 / 新增注册素材只提示版本变动，不再作为禁止生图的开关；需要审计记录版本可运行 node tools/check_asset_hashes.mjs --strict，刷新用 npm run assets:write。缺文件与当前母版 / 镜像不一致仍会报错。历史模板示例按句子 / 实测拍点挂接；没有“解除美术限制”的全局授权。当前素材与生图边界以根 AGENTS 为准，不能绕过字体、音源或确定性检查。


### 当前角色工作入口：固定骨架与表情

上节基于单张 hands 层的控制只是早期接口说明，不能用于本鲸刚性关节。whale_cutout 的刚性骨架曾由 rig 声明强制进入固定骨长渲染器：身体不切横带，每肢为上段 / 下段 / 手掌或鞋，面部每帧独立求值，缺骨架不会回退到旧变形。该骨架与骨架定格台（原 rig:preview 命令）已随半成品清理一并移除，需要时从 git 历史恢复 `通用模板/engine/assets/rigid/whale/` 与 RigidBind 注册。模板接口说明见 `通用模板/角色骨架.md`。当前只做模板 / 通用角色改造与临时静帧回归，不再导出新样片。


## 可寻址动态与可选视觉语言（本轮工程修订）

本轮只修改通用工程与根目录 `remade.md`，没有重新渲染或改写历史作品。详细 API、验证结果与未覆盖范围见根目录 `remade.md`。

- `engine/motion.ts`：`springAt`、`noiseAt`、`rainAt`、`bakeMotion`、`breatheCamera`；物理轨迹在 build 中固定步长烘焙，然后按 t 查表。
- `ShotDef.lighting(f)` + `mixLook`：连续光照、自定义颜色；LOOKS 只作为起点。
- `ShotDef.post`：可选空间景深、单尺度辉光、描边、曝光 / 饱和度 / 对比度与暗角。基于本仓库 three r170，不宣称 SSR / SSGI 或时域降噪。参数每帧完整复位。字幕在后处理之后叠加，保持清晰。
- `Actor.transition(from,to,p)`：显式两端、单卡抖动溶解、固定脚底锚点；不是形变补帧。带 wear 叠层的角色会明确拒绝，需要作者提供匹配差分。
- `ProjectDef.subtitleLayout` / `subtitleByShot`：上下居中、左右位置、边距、字号、宽度、无底框、关闭；不再强制占用底部区域。
- `ProjectDef.font`：两套真实本地字形选择，预览与出片同源加载并逐字预检。Canvas 字须使用所选 `fontCss`；不接受系统字体碰巧可用。
- `mouthAt` / `faceWithSpeech`：音量开合表接入已有刚性角色独立五官；单层角色不自动多出嘴部。音量不是音素，逐字对口型仍要人工校对。
- `样板/mv/shots/expressive.ts`：独立曲面纸带、可寻址雨点、连续变光与长焦低机位示例；MV 新样板首镜采用此风格，其他镜头保留不同语言。不是全仓替换布景或强加统一滤镜。

纯逻辑测试：`node --experimental-transform-types --disable-warning=ExperimentalWarning --test 通用模板/tests/expressive.test.mjs`。小尺寸合成 WebGL 测试：`node 通用模板/tests/browser-expressive.mjs`（不写视频或图片）。

**预检通过 ≠ 好看。** 新风格仍须人为检查表演、构图、景深对焦、字幕遮挡、角色差分与整体审美；没有自动验收结论。
Warning --test 通用模板/tests/expressive.test.mjs`。小尺寸合成 WebGL 测试：`node 通用模板/tests/browser-expressive.mjs`（不写视频或图片）。

**预检通过 ≠ 好看。** 新风格仍须人为检查表演、构图、景深对焦、字幕遮挡、角色差分与整体审美；没有自动验收结论。
