# 本鲸双版指定：`whale.png`（新版，默认）与 `oldwhale.png`（像素版）

本目录里本鲸有两张图集文件。**引用本鲸时必须在两版中指定一个；未指定则默认新版。**

| 文件 | 版本 | 尺寸 | cell | pad/margin | 帧 / 动作 | 来源 |
|---|---|---|---|---|---|---|
| `whale.png` | 新版（HD，**默认**） | 3244×7236 | 392×590 | 12/12 | 92 帧 / 13 动作 | 补丁原图原生重构（`tools/rebuild_qban_hd.mjs`） |
| `oldwhale.png` | 老版（像素版） | 820×1348 | 100×110 | 2/2 | 92 帧 / 13 动作 | 总图集母图原生拼接（见下） |

两版结构完全同构：同样的 92 个帧名（`act_whale_*`）和 13 个动作——`bow` 8 · `eat` 8 · `hop` 8 · `idle` 8 · `nod` 6 · `point` 6 · `sad` 6 · `shake` 8 · `shiver` 4 · `spin` 8 · `surprise` 6 · `sway` 8 · `wave` 8（帧数）。区别只有画风/分辨率与格规格，以文件路径区分两版。

## 指定规则

- 说「本鲸」的图集、新写引用、做镜头选角时，必须明确指定 `whale.png`（新版）或 `oldwhale.png`（像素版）之一；没指定就是新版 `whale.png`。
- 模板引擎默认通道走新版（补丁直读 + Q 版 `whale.png` 旧图集路径）；只有明确指定像素版时，才使用 `oldwhale.png` 及其在 `../index.json` 中的条目 `q版/oldwhale.png`。
- 禁止混写帧源：禁止把 HD 补丁帧回灌进 `oldwhale.png`，禁止把像素帧放大冒充 HD（像素帧只许原生尺寸，不许平滑放大模糊）。
- `tools/rebuild_qban_hd.mjs` 只重构 `whale.png`（及另外四张 HD 表），不写 `oldwhale.png`，也不改它在 `index.json` 里的条目；跑完工具后不要动 `oldwhale.png`。

## `oldwhale.png` 的母图与拼接（2026-12-28 核验）

- 母图：当前仓库 `../atlas.png`（总图集）中本鲸 92 帧的原生像素，裁切矩形在 `../index.json` 的 `q版/whale.png` 条目 `frames[].atlas`；与初始项目基线分支 `arena/2df170f0-latest-aiyunying` 的同名帧逐帧像素一致（已核验 92/92）。
- 拼接：按 atlas 矩形裁每帧原图，按像素版条目（`q版/oldwhale.png`，cell 100×110、pad/margin 2）的 `frames[].sheet` 矩形原生贴位，画布 820×1348；零缩放、不用平滑。
- 像素核验：拼出的 `oldwhale.png` 与基线分支 `人物/q版/whale.png` 逐像素一致，RGBA SHA256 = `b65af47ff677a30662901330763afe6ec044af991fa9b6fd3d5b89afa134b9b3`。
- 重拼步骤（母图变更时）：从 `../atlas.png` 按 atlas 矩形裁 92 帧 → 按 sheet 矩形贴入 820×1348 画布 → PNG 无损保存并复核像素哈希 → `node tools/check_asset_hashes.mjs --write` → `npm test`。
