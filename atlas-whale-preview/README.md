# 本鲸 atlas 母图像素版拼接预览

> 纠正记录：上一笔 `e7db36a` 误用了单张立绘 `通用模板/engine/assets/tachie/whale.png` 做拼接，
> 该提交已撤回（tachie 图集与预览页不再保留）。本目录为重做的版本，母图改为
> `人物/atlas.png` —— 老像素帧的总图集母图（2048×3647，git blob `78c4907…`，当前树内存在）。

参照新版 `人物/q版/whale.png` 的帧布局与动作（92 帧 / 13 动作），逐帧按
`人物/index.json` 中同名帧的 atlas 矩形从母图原生裁切拼接：

- 版面（像素版原生规格）：cell 100×110、8×12、pad/margin 2，画布 820×1348；
  格内水平居中、脚底贴格底，与历史上 `dac9242` / `65119c8` 的 `oldwhale.png` 版面逐帧一致。
- 纪律：原生像素裁切，不缩放、不平滑、不放大。解码后 RGBA 哈希与历史 `oldwhale.png` 相同
  （`b65af47f…`），仅 PNG 字节编码不同。
- 因为母图本身包含全部老像素帧动作，13 个动作的真实姿势逐帧保留。

## 文件

- `build_sheet.py` — 生成脚本（Pillow），运行即重建 `whale-pixel-sheet.png`。
- `whale-pixel-sheet.png` — 新拼像素版图集（820×1348）。
- `whale-pixel-sheet.index.json` — 逐帧版面留痕（name/row/col/sheet/atlas 矩形、RGBA 哈希）。
- `index.html` + `server.mjs` — 同步双画布预览：左新版 HD、右像素版（pixelated 放大显示），
  共用帧号与 13 个动作按钮，8 FPS。

## 运行

```bash
python3 atlas-whale-preview/build_sheet.py   # 重新生成图集
node atlas-whale-preview/server.mjs 5210      # 预览 (服务根目录即仓库根)
```

## 状态

预览实验：未登记进 `人物/index.json`，不替换 `人物/q版/whale.png`；
`人物/q版/oldwhale.png` 实体当前仍不在树内（历史中可取回），本图集是按母图重新拼接的等同物。
如需正式启用老本鲸，需另行登记 `q版/oldwhale.png` 版面条目并恢复实体文件。
