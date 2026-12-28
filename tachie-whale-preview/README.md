# 本鲸 tachie 母图拼接预览（实验）

把单张 HD 立绘母图 `通用模板/engine/assets/tachie/whale.png`（721×1280，端碗站姿）参照新版
`人物/q版/whale.png` 的拼接布局拼成一张新图集，并保留新版的动作时序。

## 文件

- `build_sheet.py` — 生成脚本（Pillow）。版面与逐帧行列取自 `人物/index.json` 的
  `q版/whale.png`（cell 392×590、8×12、pad/margin 12、92 帧 / 13 动作）；
  每帧的位移、缩放、旋转、翻转取自 `通用模板/engine/hd-characters/hd-characters.json`
  中同名补丁帧，施加到母图上（缩放脚底锚定）。
- `whale-tachie-sheet.png` — 生成的新图集，3244×7236，与新版同尺寸。
- `whale-tachie-sheet.index.json` — 逐帧参数留痕（帧名/行列/补丁参数）。
- `index.html` + `server.mjs` — 同步预览页：左侧新版原图集、右侧新拼图，
  共用同一帧号与动作按钮（13 个动作，8 FPS）。

## 运行

```bash
python3 tachie-whale-preview/build_sheet.py   # 重新生成图集
node tachie-whale-preview/server.mjs 5210      # 预览 (服务根目录即仓库根)
```

## 限制（先说清）

单张母图只有一个姿势。动作的时序、位移、缩放、倾斜、翻转都沿用了新版同名帧参数，
但挥手/鞠躬/指物等手势姿势母图里没有，拼图里不会出现——同一站姿会随参数
跳起、摇晃、翻转，眨眼/表情类差异也没有。

## 状态

实验预览，未登记进 `人物/index.json`，不替换 `人物/q版/whale.png`。
原图集与索引均未改动。如决定采用，需另行登记版面并处理与现行图集的关系。
