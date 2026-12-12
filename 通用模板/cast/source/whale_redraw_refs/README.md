# 本鲸母版重画参考（清理后留存）

> **2026-12-11 清理**：本目录原有 54 个文件 / 15 MB，是 2026-11-24 那一轮
> 「完全重画 / 重新生成全部本鲸帧」的中间产物堆积，含大量 `_before`、`_v1_clean`、
> `_v2_clean`、`_raw` 迭代稿。按要求只保留**运行时仍需要**与**可核对**的部分。
> 完整历史见 git：`37a2379` 及之前。

## 当前保留的 8 个文件

| 文件 | 作用 |
|---|---|
| `whale_wave_ref.png` / `whale_wave_clean.png` | 挥手稿。二者逐像素一致（回滚到「加裙子固定之前」） |
| `whale_point_ref.png` / `whale_point_clean.png` | 递出去稿。同上 |
| `whale_side_clean.png` | 蓝发侧面基础格，转圈动作使用 |
| `whale_sprites.json` | 29 条索引色精灵记录（`sprites_data.js` 的来源数据） |
| `walk_legacy.json` | 重画前那套步态的逐字节备份（commit `7217fde`） |
| `README.md` | 本文件 |

## 已删除的内容

- `encode_whale_sprites.py`、`fix_whale_clothes.py`：这两个脚本依赖
  `docs/quality_comparison/whale_redraw/` 下的 `cast_atlas.before.png` 与
  `whale_palette.json`。该目录已整体删除，脚本无法再运行，故一并移除。
- 其余 44 个文件：`_v1_clean` / `_v2_clean` / `*_before` / `*_raw` / `_static_hand_before`
  等已废弃迭代稿，以及 `new_base_contact.png` 等预览图。

## 当前可用的构建产物（未删除，运行时依赖）

```
通用模板/cast/source/sprites_data.js      458 KB
通用模板/cast/source/walk_cycle_data.js   235 KB
```

这两个文件是已经烘焙好的成品，**不需要本目录也能正常运行**。
只要不改本鲸的精灵帧，就不需要重建。

## 如果需要重新生成

光靠本目录已无法重建，需从 git 历史恢复完整素材链：

```bash
git checkout 37a2379 -- 通用模板/cast/source/whale_redraw_refs docs/quality_comparison/whale_redraw
```

恢复后可运行原来的确定性脚本：

```bash
.venv/bin/python 通用模板/cast/source/whale_redraw_refs/fix_whale_clothes.py
.venv/bin/python 通用模板/cast/source/whale_redraw_refs/encode_whale_sprites.py
node 通用模板/cast/source/whale_redraw_refs/apply_whale_sprites.mjs
```

## 画法与限制（沿用原文）

- 造型锚点沿用旧本鲸格：蓝发、鲸鳍鲸尾、蓝白女仆装、白围裙；未引入外部角色图。
- 像素量化到 `通用模板/cast/source/px.js` 的 248 个调色板条目，透明索引固定 `255`。
- 挥手 / 递出去两张稿带原始参考稿里的第三只手，这是用户当时明确要求的取舍。
- 8 帧侧视步态已整体回退到 2026-11-24 之前的状态（`walk_legacy.json` 逐字节写回）。
- 生成工具为 Arena `generate_image`，模型 / 版本 / seed 未记录，记为
  `model_unknown / version_unknown / seed_unknown`。角色形象上游许可仍未核。
