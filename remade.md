> **这是一份历史工程日志，不是规则，也不必读。** 它记录 2026-12 某轮对 `通用模板/` 的修改内容、边界和验证结果，用于查"某块模板代码为什么长这样"。当前的创作约束在 [AGENTS.md](AGENTS.md)，创作手法在 [docs/mv/创作参考.md](docs/mv/创作参考.md)，新片步骤在 [docs/mv/制作入口.md](docs/mv/制作入口.md)。文中的"未提交、未推送"描述的是当时的状态。

# 通用工程修订：保留可复现，不再把表现力锁死

## 本轮范围

按用户要求，只改通用工程及本说明，不重新渲染 MV，不导出新成片、不覆盖旧成片，不同步历史工程引擎副本、不修改人物图集、历史音轨、设定或媒体记录。

修改落在 `通用模板/engine/`、`通用模板/preview/src/App.tsx`、`通用模板/样板/mv/`、`通用模板/tests/`、`通用模板/cli/mouth_envelope.py` 与模板自身 README。根目录新增本文；不把用户写的 `remade.md` 擅自当成 `README.md`。未提交、未推送。

## 1. 根因校正：不是取消确定性，而是取消错误的“禁物理”解读

任意跳帧要求的是 **画面只由作品输入、种子与目标时间决定**，不是“所有运动只能做正弦”。物理步骤可以依赖之前的物理步骤，只要这些步骤与浏览器收到 render 的先后次序解耦。

新增 `engine/motion.ts`：

| API | 用途 | 保持确定性的方式 |
| --- | --- | --- |
| `springAt(t, from, to, frequency, damping, velocity)` | 惯性、回弹、动作跟随 | 欠阻尼 / 临界 / 过阻尼解析解；支持初速度 |
| `noiseAt(t, seed)` | 风、轻微抖动、呼吸、慢变随机 | 固定种子的 C2 连续值噪声，不推进随机流 |
| `rainAt(t, index, seed, life)` | 雨点出生、下落、换落点 | 粒子编号与生命周期直接寻址，每轮落点可变 |
| `bakeMotion(initial, duration, hz, step)` | 弹簧链、外力驱动等数值物理 | build 时从固定初值固定步长预计算，渲染仅插值读取 |
| `breatheCamera(camera, t, options)` | 低幅机位呼吸与手持感 | 时间寻址噪声；不累计相机位置，不覆盖原构图 |

```ts
import { bakeMotion, noiseAt, springAt } from '@tpl/motion';

// build 内执行一次。复杂模型应控制长度、采样率与内存，不要每帧重新烘焙。
const sample = bakeMotion([0, 0], 8, 120, ([x, v], t, dt) => {
  const acceleration = -18 * (x - 1) - 4 * v + noiseAt(t, 13) * 0.1;
  const nextV = v + acceleration * dt;
  return [x + nextV * dt, nextV];
});
// update(f) 中使用 sample(f.t)，不保存“上一次 sample 的状态”。
// 弹簧也可直接 springAt(f.t, 0, 1, 2, 0.65)。
```

继续禁止每帧无种子 `Math.random()`、墙钟时间和依赖页面调用顺序的累加器；这些会破坏分段与并发，不是所需的艺术性。建景的 `k.rnd()` 仍保留。噪声 seed 固定于镜头 / 物体，不在 update 里反复抽 seed。

**边界：** 这些能力不会凭空把单层角色拆成独立头发和布料。样板用曲面纸带演示有相位差的风动；真实头发、衣摆需要适合的分层 / 骨架 / 模型。没有声称已给历史八位角色完成重绑。

## 2. 造型过渡不再“一律硬切”

`Actor.set()` 保持立即切换，作为像素逐格动作及明确切换的兼容路径。另增：

```ts
actor.transition('whale_idle', 'whale_wave', progress).at(0, 0, 0);
```

- 两端格名与进度显式传入，跳帧时不猜测“上一帧是什么”。
- 单卡片、单材质，根据固定屏幕噪声每像素选择旧格或新格；不再把两个半透明人物叠起来。
- 两端按实际世界尺寸归一到联合矩形，底边对齐；不会因为两格大小不同拉长人体。
- begin 复位过渡参数、卡片尺寸与高度；进度 0 / 1 为原始端点，缺格 / 非有限进度直接报错。
- 预检状态签名包含 from / to / progress。

**边界：** 这是抖动溶解，不是骨骼插值、光流补帧或形变动画，近看可能有颗粒。wear 叠层暂不支持这一模式，会明确报错，避免衣服跟错造型；立绘原有 `blend()` 仍是另一条可用路径。需要自然连续表演时应使用有分层的角色、动作中间帧与骨架插值，不能仅靠溶解掩盖素材不足。

## 3. 实际接入后处理，不照抄版本功能宣传

根项目当前为 **three.js 0.170.0**，不是用户分析中提到的 r185–r187。本轮没有升级全仓 three 版本，也没有声称实现 SSR、SSGI 或时域降噪。

新增 `engine/post.ts`，接入 `FilmEngine.render()`；按镜头显式开启，不给旧工程强加滤镜：

```ts
const shot = {
  // …原有镜头定义…
  post: f => ({
    focus: 9, focusRange: 2.2, aperture: 3,
    bloom: 0.18, threshold: 0.72, radius: 7,
    saturation: 0.88 + f.u * 0.12,
    contrast: 1.02, exposure: 1, vignette: 0.14,
    outline: 0,
  }),
  cameraMotion: { seed: 27, position: 0.012, roll: 0.001, punch: 0 },
};
```

| 参数 | 行为 / 单位 |
| --- | --- |
| focus / focusRange | 相机空间对焦距离 / 清晰范围，世界单位 |
| aperture | 最大散焦采样半径，输出像素；默认 0，范围 0–24 |
| bloom / threshold / radius | 单尺度亮部辉光强度 / 阈值 / 半径（像素）；非物理镜头光晕 |
| saturation / contrast / exposure | 空间色彩分级，默认均为 1 |
| vignette / outline | 暗角 / 深度边缘描边，0–1，默认关闭 |
| cameraMotion.punch | 卡拍 FOV 推进幅度；0 可取消原有统一轻推 |

颜色和深度在同一次场景绘制中写入，尊重角色 shader 的透明像素 discard，不使用把人物整张矩形写进深度的替代材质。全屏采样阶段不保存历史帧，字幕在其后以 DOM 绘制，保持清晰。每次使用完整缺省参数，不把上一镜的 bloom / focus 泄漏给下一镜；没有 post 的镜头仍走直绘。销毁时释放后处理材质、几何体、深度纹理与渲染目标。

**边界：** 这是空间近似景深和单尺度辉光，不是离线物理镜头。散焦边缘与近远遮挡仍可能有瑕疵，透明半混合物体的深度也有通常的限制。没有宣称漂亮的人脸对焦或全镜头后期已由人验收。修改分辨率需重新创建引擎，与现有 Film 生命周期一致。

## 4. 拆掉固定机位、离散光照和唯一布景的惯性

- `ShotDef.lighting(f)` 返回完整 `Look`，每帧求值；`mixLook(a,b,u)` 支持连续插值色彩、主光、环境光、方向、雾距与星光。14 套 LOOKS 是起点，不再是只能切换的色卡。
- 机位仍由镜头作者提供 p / l / fov / roll，可低机位、长焦、广角、有意特写。文档中的“36° 退 6 单位”和“俯拍 50°”改为条件示例，不是硬性构图模板；意外截肢仍需要检查。
- `cameraMotion` 在作者机位上增加小幅、不同相位的连续扰动，可完全不用；既不强迫所有镜头摇晃，也不把随机抖动当镜头设计。
- `样板/mv/shots/expressive.ts` 新增可选曲面纸带 + 疏密雨点风格，没有复用小屋 / 城堡搭景。纸带各顶点的相位与噪声按当前时间完整更新，不靠上一次 render 的顶点位置。
- MV 新样板首镜接入该示例，其余镜头保留不同场景，另有低机位长焦示例。历史 MV 的镜头代码不会被自动改写。

## 5. 字幕布局和字体真正可选

```ts
// defineProject 内：
font: 'serif', // 'playful' = 快乐体；'serif' = 小薇体
subtitleLayout: {
  anchor: 'bottom', align: 'center', inset: 64,
  treatment: 'plain', fontScale: 0.82,
},
subtitleByShot: {
  L1: { anchor: 'top', align: 'left', maxWidth: 1150 },
  L2: { align: 'right', maxWidth: 1300 },
  // 某镜可 hidden: true，为画面留白。
},
```

- 歌词 / 对话条共用布局配置；anchor 为 top / center / bottom，align 为 left / center / right。inset / maxWidth 使用 1080p 参考像素，随输出高度缩放。
- 不再要求全部字幕占画面 79%–96%；可去底框、改变字号与宽度、换行，按镜头留空。字号缩放配置只作用字幕，片名字卡另有样式。
- 同一作品先保持一套主字体，可在作品间切换；不是为了“多样”让一部片里的每句字都变样。
- 字体从本地打包，FontFace 等待链、预览缺字提示和正式预检都使用所选字体；没有以系统字体兜底冒充新增字体。
- 两套字体现实中均只有 regular 400，字幕 / 字卡不用虚构 900 字重。Canvas 请用 `fontCss(project.font)`；若选择 serif 后仍在 Canvas 用旧 FONT，会明确提示不匹配。

### 新增字体来源

- 上游：https://github.com/google/fonts/tree/main/ofl/zcoolxiaowei
- 文件：`通用模板/engine/assets/fonts/ZCOOLXiaoWei-Regular.ttf`
- SHA-256：`a42b620140f493db42f741351dfbf343c0936d58588ee8004b8b2a218d997ff1`
- GitHub contents API 对应的 blob 内容下载，实际 TTF 6,313,808 B，非 LFS 指针。
- 许可：同目录 `OFL-ZCOOLXiaoWei.txt`，SIL Open Font License 1.1；保留原版权与许可文本。具体字符覆盖按 cmap 实测，不假定两套字体字符完全相同。

## 6. 口型不是把人物上下晃动

- 新增 `MouthCue { start, end, open }`、`mouthAt(t,cues)` 和 `faceWithSpeech(face,cues)`。
- 按绝对音轨时间查开合值，区间左闭右开；空档与结尾闭口，倒放 / 跳帧一致，重叠、乱序或非有限数据拒绝。
- `faceWithSpeech` 直接返回已有独立五官刚性渲染器使用的 `FaceState.mouth`，没有假手、软骨或横带蒙皮回退。
- 新增 `通用模板/cli/mouth_envelope.py`，标准库读取 PCM16 WAV，每 40ms 取双声道能量并输出开合表。保护原音频、不覆盖已存在输出，记录源音轨哈希，可设置与画面同时间轴的 offset。

```bash
# 仅音频分析，不渲染视频。不要对未经授权的历史作品执行。
python3 通用模板/cli/mouth_envelope.py input.wav /tmp/mouth-cues.json --offset 0
```

```ts
import { faceWithSpeech } from '@tpl/motion';
// 传给已有 drawRigidCharacter(..., face) 的 face：
const face = faceWithSpeech({ emotion: 'happy', strength: 0.5, time: f.T }, mouthCues);
```

**边界：** RMS 只表示响度，不是音素识别 / 自动对歌词。音轨应是干净人声；伴奏也会引起开合。表情强弱、嘴形切换、逐字唇形需要实测 / 标注与人工校对。没有给历史单层像素人物承诺不存在的嘴部素材，也没替任何旧 MV 生成口型表。

## 7. 验证与已知失败

本轮验证不输出 MV、MP4 或截图文件，只运行类型检查、单元测试与小尺寸合成 WebGL 检查。

- `npm run typecheck`：通过。
- 新增 `expressive.test.mjs`：10 项通过，覆盖弹簧分支、连续噪声、带种子的雨点、预烘焙查询、乱序重放、口型区间、造型过渡复位、光照插值、后处理参数复位、布局与真实字体字符检查，以及预检捕获依赖历史的后处理。
- `node 通用模板/tests/browser-expressive.mjs`：通过。两套字体真实加载；192×108 小尺寸场景取 7 个离散目标帧，正序 / 乱序像素一致，新引擎的抽样帧也一致；景深、辉光、调色、描边、暗角分别确实改变像素，默认参数恢复后像素复原；浏览器 / WebGL 无错误。字幕布局与长句高亮换行对齐也通过浏览器检查。没有完整歌曲渲染，没有写图片或视频。
- 新增口型音频分析测试 3 项通过：合成 PCM16 WAV 的静音、双声道反相信号、偏移、输入格式和不覆盖保护。使用当前沙箱已有 `/tmp/gif-tools` 中的 numpy / Pillow 运行 Python 全套，16 项通过（历史测试有资源关闭警告）。
- Node 全套 76 项中 73 项通过、3 项失败，均为原有文档检查：旧成片已删除但文档仍列路径，独立 Vite 工程参数被按模板 CLI 校验，以及调研 README 缺旧路径补注。这些不属于本轮授权范围，不修改历史文档或削弱检查来刷绿。
- `npm run readonly:check` 当前不能通过：现有冻结基线与此前已授权接入 / 删除的作品不一致，并有本轮之前的无关工作区改动。不刷新基线，不修改这些作品来消除报错。`npm test` 会先在这里停止；不能因此声称全仓测试全绿。

### 仍需人检查

**预检通过 ≠ 好看。** 状态预检现增加光照 / 后处理参数，但仍不是自动审美判断；任意自定义贴图内容、几何顶点动画不能仅凭原有状态哈希证明像素一致，本轮样板另有小尺寸 WebGL 像素抽查，不能外推到所有作品 / GPU。

真实头发布料、复杂骨架表演、自然动作中间帧、音素级口型、手工镜头调色、字幕避让与跨风格美术资产仍需要创作。此次交付的是可用工程能力和样板，不是声称历史片子的观感已被自动修好。
