# 本鲸 atlas 母图像素版拼接预览（同新版图幅、母图原生像素）

母图为 `人物/atlas.png`（2048×3647，git blob `78c4907…`，老像素帧总图集）。
（误用的 tachie 单图拼接 `e7db36a` 已撤回；上一版误把图幅做成 820×1348 旧规格，现按纠正重拼。）

## 规格（用户口径）

- **图幅和新版一样**：3244×7236，cell 392×590、8×12、pad/margin 12，92 帧 / 13 动作，
  帧名与行列与新版 `人物/q版/whale.png` 逐帧相同。
- **像素和母图一样**：每帧按 `人物/index.json` 的 atlas 矩形从母图原生裁切，
  不缩放、不平滑、不放大（帧像素约 84×90）。
- **只是名字叫像素版**：文件命名为像素版，未登记进 `人物/index.json`，不替换新版。
- 放置锚点：以新版同帧 sheet 矩形的水平中心与底边为锚（hop 等上跳帧的位置关系与新版一致）。

## 文件

- `build_sheet.py` — 生成脚本（Pillow），含逐帧像素复核（拼图内裁块与母图逐字节一致断言）。
- `whale-pixel-sheet.png` — 新拼像素版图集（3244×7236）。
- `whale-pixel-sheet.index.json` — 逐帧留痕（sheet 锚矩形 / placed 原生矩形 / atlas 矩形、RGBA 哈希）。
- `index.html` + `server.mjs` — 同步双画布预览：左右同图幅同帧播放，右侧像素版以 pixelated 显示。

## 运行

```bash
python3 atlas-whale-preview/build_sheet.py   # 重新生成图集
node atlas-whale-preview/server.mjs 5210      # 预览 (服务根目录即仓库根)
```

## 状态

预览实验。注意每帧在格内只占原生小像素区域，这是按「像素同母图」口径的结果；
图中人物在格内的视觉大小因此小于新版 HD 帧。若需放大显示，那将改变帧像素规格，需另行确认。
