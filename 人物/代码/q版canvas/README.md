# Q 版全员 Canvas 重构（阶段一：形象/体型）

把 `人物/q版/` 下全部 10 位角色（不含无形象的「老大」）从图片资产重构为**可编程 Canvas 代码**：
共用一套 2.5 头身骨架，每人只换头发 / 服装 / 配饰 / 配色，因此体型完全一致、随时可加动作。

- 阶段一（本目录）：静态站姿，形象、体型、配色、配饰对齐 `人物/q版/*.png` 的参照帧。
- 阶段二（未开始）：动作重构（挥手、走路、惊喜、转圈……），按用户确认后再做。

## 角色清单

| id | 角色 | 参照 | 关键形象 |
| --- | --- | --- | --- |
| `whale` | 本鲸（DeepSeek） | `q版/whale.png` idle | 深海军蓝长发 + 白荷叶边头纱冠 + 鲸鳍耳 + 鲸尾 + 蓝白女仆裙 + 白围裙鲸刺绣 |
| `claude` | 小克（Claude） | `q版/claude.png` idle | 橘色波浪长发 + 橙花发饰 + 黑缎带 + 奶油/棕洋装 |
| `gpt` | 龙娘（GPT） | `q版/gpt.png` bow | 白波浪长发 + 龙角 + 龙翼 + 龙尾 + 白金长裙 |
| `gemini` | 哈吉米（Gemini） | `q版/gemini.png` idle | 蓝紫分色长发 + 猫耳猫尾 + 异色瞳 + 白蓝星星装 |
| `kimi` | Kimi | `q版/kimi.png` idle | 深蓝超长发 + 金月牙 + 蓝缎带 + 白蓝裙 + 蓝靴 |
| `qwen` | 千问（Qwen） | `q版/qwen.png` idle | 蓝紫长发 + 深紫兜帽（银白滚边）+ 白围裙长裙 |
| `zai` | 狐狸（GLM） | `q版/zai.png` idle | 黑色超长发 + 白蕾丝拱冠 + 狐耳狐尾 + 黑白女仆裙 |
| `doubao` | 豆包（Seed） | `q版/doubao.png` idle | 棕色短发 + 黑 T 恤长裤 + 白球鞋（休闲） |
| `grok` | Grok | `q版/grok.png` 整图 | 金色大卷发 + 黑蝠翼缎带 + 金月冠 + 尖耳 + 黑哥特裙 |
| `benyu` | 笨鱼 | `q版/笨鱼.png` / `笨鱼_px.png` | 直接复用 `人物/代码/笨鱼/benyu.ts`（蓝色小鲸抱饭碗） |

## 文件

- `chibi.ts`：共享骨架与工具 —— 脚底原点（`y=0` 为脚底，向上为负），`H=252`、`HEAD_CY=-204`、`HEAD_R=44`、`SHOULDER_Y=-150`、`WAIST_Y=-116`；
  `ell` / `vgrad` / `star4` / `crescent` / `bow` / `frillHem` / `drawFace` / `drawLegs` / `drawArms` / `hairBack` / `hairFront` / `hairCurls` / `twinTails` / `begin` / `end`。
- `characters.ts`：10 个 `drawXxx(c, o)` + `CAST` 注册表（含参照帧坐标）+ `drawCharacter(id, ctx, opts)`。
- `preview.ts` / `preview.html` / `preview-bundle.js`：预览页（左 Canvas、右参照帧，可缩放 / 换底色 / 镜像 / 导出 PNG）。
- `render-check.mjs`：本地把 10 位渲染成 PNG，供逐张核对（输出到临时目录，不进仓库）。
- `.check/`：本地核对产物，已 gitignore。

## 用法

```bash
cd 人物/代码/q版canvas
npm install            # 首次：esbuild + typescript
npm run typecheck      # strict 类型检查
npm run build          # 打包 preview-bundle.js

# 预览：从「仓库根」起静态服务，参照图用仓库根相对路径加载
cd ../../..
python3 -m http.server 8137 --bind 0.0.0.0
# 打开 http://<host>:8137/人物/代码/q版canvas/preview.html
```

本地核对（需要额外装 `@napi-rs/canvas`，`--no-save` 即可）：

```bash
cd 人物/代码/q版canvas
npm install --no-save @napi-rs/canvas
node --experimental-strip-types --disable-warning=ExperimentalWarning render-check.mjs .check
```

## 约定

- **体型统一**：所有人物的肩宽、腰线、头身比都来自 `chibi.ts` 常量，改骨架即全员生效。
- **坐标**：原点在脚底中心，`y` 向上为负；`o.s` 缩放、`o.flip=-1` 镜像、`o.blink>0.5` 闭眼。
- **颜色**：主色取自各角色 `人物/立绘/src/mv/cast.ts` 的 `color` 与参照帧，本鲸统一深海军蓝系。
- **形状挖空**：用 `fill("evenodd")`（见 `crescent`），不要用 `destination-out`，否则在深色底上会变黑洞。
- **Node 直接跑 TS**：相对 import 必须带 `.ts` 后缀（`--experimental-strip-types` 的限制）。
- 阶段一不写动作参数；动作请等阶段二统一设计，避免形象与动作两套接口打架。
