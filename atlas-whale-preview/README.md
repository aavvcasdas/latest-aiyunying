# 本鲸 atlas 母图像素版（q版/whale_px.png）

母图为 `人物/atlas.png`（2048×3647，git blob `78c4907…`，老像素帧总图集）。
（误用的 tachie 单图拼接 `e7db36a` 已撤回；此前图幅与 contain 小图规格均已作废。）

## 规格

- **位置与名字**：正式图集在 `人物/q版/whale_px.png`（沿用 `笨鱼_px.png` 的像素版命名），
  已登记进 `人物/index.json` 的 `q版/whale_px.png` 条目。
- **图幅和新版一样**：3244×7236，cell 392×590、8×12、pad/margin 12，92 帧 / 13 动作，
  帧名与行列与新版 `人物/q版/whale.png` 逐帧相同。
- **帧大小和新版一样**：每帧按 index 的 atlas 矩形从母图裁像素块，以最近邻缩放
  装满新版同帧 sheet 矩形（宽高分别缩放到矩形尺寸），放置矩形与新版逐帧完全相同。
  放大只用最近邻，不平滑、不混色，像素边保持硬朗；真实动作姿势全保留。

## 文件

- `../人物/q版/whale_px.png` — 像素版图集（3244×7236）。
- `build_sheet.py` — 生成脚本（Pillow），输出直达 `q版/whale_px.png`（不改 index）。
- `whale-pixel-sheet.index.json` — 逐帧留痕（sheet/placed 矩形、atlas 矩形、scaleX/scaleY、RGBA 哈希）。
- `index.html` + `server.mjs` — 同步双画布预览：左新版 HD、右像素版，共用帧号与 13 个动作按钮，8 FPS。

## 运行

```bash
python3 atlas-whale-preview/build_sheet.py   # 重新生成 q版/whale_px.png
node atlas-whale-preview/server.mjs 5210      # 预览 (服务根目录即仓库根)
node tools/check_asset_hashes.mjs --write     # index 变更后刷新清单记录
```

## 状态

已登记进 `人物/index.json`（条目 sheet 矩形与新版相同）；原新版 `whale.png` 未改动。
若用 `split_cast.py` 重跑索引，该条目会被覆盖，需手工恢复（脚本有告警）。
