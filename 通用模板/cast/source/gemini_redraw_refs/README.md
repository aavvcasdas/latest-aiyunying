# 哈吉米（gemini）Q 版重画参考（2026-12-24）

用户本轮提供三视图（`gemini_3view_ref.png`，512×384）与详细提示词（全文见
`人物/提示词/gemini_q版_绿幕.txt`），要求重新生成 gemini Q 版的所有动作和图片。
处理方式沿用本鲸重画先例：高清母版由生图工具生成，本地确定性加工写回像素精灵。

## 母版（5 张高清原图 -> 5 张去底稿）

| 文件 | 内容 |
|---|---|
| `gemini_front_clean.png` | 正面全身（异色瞳：左洋红、右金黄，张嘴笑） |
| `gemini_front_blink_clean.png` | 正面闭眼（笑眼闭合，其余与正面一致） |
| `gemini_side_clean.png` | 侧面全身朝右（单耳、金色眼、发包星饰、猫尾、厚底鞋轮廓） |
| `gemini_side_blink_clean.png` | 侧面闭眼 |
| `walk_frames/gemini_walk_0–7.png` | 行走 8 帧逐帧原尺寸文件（2026-12-24 重做：按小克行走 GIF 姿势逐帧生成，构建器直读、不再拼表，见 `build_gemini_sprites.py`）；旧行走表 `gemini_walk_sheet_clean.png` 仅作回退 |

- 原图均为纯绿 #00FF00 背景的单图/单表（正面另存 `人物/生成/gemini_绿幕_Q版.png`）。
- 去底：绿幕全局键（G>105 且 G 比 R、B 高 25 以上即背景）+ 去绿溢色
  （G 钳到 max(R,B)+8）。发卷之间的绿幕夹缝保留透明，不填充——填充会从描边取色染出深色斑。
- 生图原图 SHA256（原图未入库，哈希留档）：
  front `7a5f89a985a2a4deeba59cd0f1eda5e33d9ce5871c40a5607a2a43531c049d48`、
  front_blink `c05886f24f14e12475dd82561a83b9e842758471cf6ce4329d5b56dfa5dfe040`、
  side `cd3cd64e0310444bf3025fa22a899cb9db87f71cc59d654181d8fbaf6a8e2ed6`、
  side_blink `d8995db549c664336f31af49053ec3ce70b013d6cc0cc3987b9bbc64f126e4f4`、
  walk_frames 8 帧直读（`walkC` 小克姿势参考生成）、
  三视图参考 `5706a5ae42497671be8ef36b079d1445ed9417ece56768704d7096a40b03933f7`。
- 生成工具为 Arena `generate_image`，模型 / 版本 / seed 工具未提供，记为 unknown。

## 写回像素精灵（build_gemini_sprites.py）

```bash
python3 通用模板/cast/source/gemini_redraw_refs/build_gemini_sprites.py           # 写回精灵数据
python3 通用模板/cast/source/gemini_redraw_refs/build_gemini_sprites.py --sheet   # 高清动作表
npm run actions && npm run atlas && npm run atlas:check
python3 tools/split_cast.py --write   # 重建 人物/ 派生表（只 gemini 相关表有像素变化）
npm run assets:write                  # 同步图集镜像哈希（人物/atlas.png 等）
```

- 像素格尺寸逐格保持旧尺寸：`gemini_front_0/1` 88×84、`gemini_side_0` 61×84、
  `gemini_side_1` 56×84、`p_gemini` 64×64、`walk_gemini_0-7` 86×84；头像由正面母版头部裁切。
- 量化到 `px.js` 既有 248 色调色板（透明索引 255，RLE 与 motion_core 一致）；
  降采样前在源图尺度轻模糊去掉发丝级细节，BOX 缩放后量化，小尺寸下发卷夹缝小洞填回发色。
- 派生动作不手改：`npm run actions` 从新 front/blink/side 按原参数重烘
  idle / lookaround / choose / hop / sway / spin / nod / surprise / tilt 共 68 格，
  `cast_atlas.json` 坐标与 682 格总数不变，其余角色像素逐字节不变。
- 图集镜像（`assets.manifest.json` 登记的）已同步：`人物/atlas.png`、
  `番外MV/譬如我/src/assets/atlas.png`、
  `番外MV/超级棒棒糖_童年治愈3D/源码/public/mv/atlas.png`。交付快照与未登记副本未动。

## 高清动作表

`人物/生成/gemini_q版动作表_高清.png`（2560×2880）：与像素动作逐帧同参数、
在高清母版上连续变形（不降采样），10 行 × 10 列，前 9 行依次为
idle / lookaround / choose / hop / sway / spin / nod / surprise / tilt，
第 10 行为行走 8 格，共 76 格。高清母版本身即清晰图，不经小尺寸压缩。

## 未动与限制

- 立绘（长大形态）`人物/立绘/art/raw/gemini.png` 等未改：锚点按高挑比例，
  本次三视图是 Q 版，不套用。
- 行走 8 格的腿步差异是生图在原稿中的微差（stride / 交叉 / 并步），
  小尺寸下读作轻步，不如旧手绘步态分明——已如实保留，未另行编造关节帧。
- spin 的侧面挤压帧沿用原动作库参数，侧面格较窄是原设计。
- 许可：AI 生成，无上游许可声明；角色形象上游许可仍未核，见 `素材许可与来源.md`。
