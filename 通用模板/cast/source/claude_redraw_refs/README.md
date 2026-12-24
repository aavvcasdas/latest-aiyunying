# 小克（claude）Q 版重画参考（2026-12-24）

用户本轮提供橙发三视图（`claude_3view_ref.png`，512×384）与详细提示词（全文见
`人物/提示词/claude_q版_绿幕.txt`），要求重新生成 claude Q 版的所有动作和图片，
并要端口预览与改版前对比。处理方式沿用本鲸 / 哈吉米先例：高清母版由生图工具
生成，本地确定性加工写回像素精灵；端口预览页为临时件（/tmp，不入库）。

## 母版（6 张高清原图 -> 6 张去底稿 + 1 张派生底稿）

| 文件 | 内容 |
|---|---|
| `claude_front_clean.png` | 正面全身（半眯橙眼、平静略审视、小嘴） |
| `claude_front_blink_clean.png` | 正面闭眼（由正面母版编辑，只改眼） |
| `claude_side_clean.png` | 侧面全身朝右（向日葵发饰、缎带、小书挂包厚度、圆头鞋侧面） |
| `claude_side_blink_clean.png` | 侧面闭眼（由侧面母版编辑，只改眼） |
| `claude_walk_sheet_clean.png` | 行走表 4×2 共 8 格（2026-12-24 重做：8 帧逐张单独生成后抠图对齐拼表，f1/f3 鞋色统一、f7 与 f3 同相位复用；处理脚本 `/tmp/bigfish_gen/walk1/process.py`，原帧存 `/tmp/bigfish_gen/walk1/claude_f0–f7.png`） |
| `claude_dizzy_clean.png` | dizzy 头像母版（头肩像，挤眼 + 张嘴，由正面母版编辑） |
| `claude_petri_clean.png` | 石化底稿（正面母版同像素去色派生：灰度 85% + 原色 15%、×0.92、固定种子细噪点；旧 petri 格即同姿态灰版） |

- 原图均为纯绿 #00FF00 背景的单图/单表（正面另存 `人物/生成/claude_绿幕_Q版.png`）。
- 去底：绿幕全局键（G>105 且 G 比 R、B 高 25 以上即背景）+ 去绿溢色
  （G 钳到 max(R,B)+8）。发卷之间的绿幕夹缝保留透明，不填充——填充会从描边取色染出深色斑。
- 去底稿尺寸：front/blink/petri 768×1141，side/side_blink 662×1112，
  dizzy / walk_sheet 1195×896（未裁）。
- 生图原图 SHA256（原图未入库，哈希留档）：
  front `9fd775b37e306ea3a914a9228cd08928bf8fdbfdd6685f82e6abfccda1a430e9`、
  front_blink `d19d9e553477efa97a130241c18461bc6e52502ebc00bdfa0144091cecfb46e6`、
  side `f66027abaebc13de82343bcb638e6b6fed1fbcebad73f502b7ebd94c0e761401`、
  side_blink `94c771dc621c6b85fd868abe94ff6cf673fcf7fc5b44e9e170573fbd5a780cc2`、
  walk_sheet `db398940cbc15464b23f`、
  dizzy（改嘴后采用版）`d961496e6a44930e1aae3b4586a331862b1718ed8e13ed71fb8b06e7a607f239`、
  三视图参考 `a8186ee98ee0ac8544803ae32cc4addb21d9bfaa8ce772e24c561ce509bb5c5a`。
- 生成工具为 Arena `generate_image`，模型 / 版本 / seed 工具未提供，记为 unknown。

## 写回像素精灵（build_claude_sprites.py）

```bash
python3 通用模板/cast/source/claude_redraw_refs/build_claude_sprites.py           # 写回精灵数据
python3 通用模板/cast/source/claude_redraw_refs/build_claude_sprites.py --sheet   # 高清动作表
npm run actions && npm run atlas && npm run atlas:check
python3 tools/split_cast.py --write   # 重建 人物/ 派生表（只 claude 相关表有像素变化）
npm run assets:write                  # 同步图集镜像哈希（人物/atlas.png 等）
```

- 像素格尺寸逐格保持旧尺寸：`claude_front_0` 85×90、`claude_front_1` 86×90、
  `claude_side_0/1` 62×90、`claude_petri` 85×90、`claude_big_petri` 139×148、
  `walk_claude_0-7` 92×90、`p_claude_neutral/dizzy/petri` 64×64。
  neutral/petri 头像由对应母版头部裁切；dizzy 头像以脸为中心取正方形。
- 量化到 `px.js` 既有 248 色调色板（透明索引 255，RLE 与 motion_core 一致）；
  降采样前在源图尺度轻模糊去掉发丝级细节，BOX 缩放后量化，小尺寸下发卷夹缝小洞填回发色。
- 派生动作不手改：`npm run actions` 从新基础格按原参数重烘 idle / curtsy / read /
  tilt / nod / shake / petri / lookaround / sad / hop 共 70 格
  （petri 动作后 3 帧用新 claude_petri），`cast_atlas.json` 坐标与 682 格总数不变，
  其余角色像素逐字节不变。
- 图集镜像（`assets.manifest.json` 登记的）已同步：`人物/atlas.png`、
  `番外MV/譬如我/src/assets/atlas.png`、
  `番外MV/超级棒棒糖_童年治愈3D/源码/public/mv/atlas.png`。交付快照与未登记副本未动。

## 高清动作表

`人物/生成/claude_q版动作表_高清.png`（2560×3168）：与像素动作逐帧同参数、
在高清母版上连续变形（不降采样），11 行 × 10 列，前 10 行依次为
idle / curtsy / read / tilt / nod / shake / petri / lookaround / sad / hop，
第 11 行为行走 8 格，共 76 格。高清母版本身即清晰图，不经小尺寸压缩。

## 未动与限制

- 立绘（长大形态）未改：锚点按高挑比例，本次三视图是 Q 版，不套用。
- 行走 8 格的腿步差异是生图在原稿中的微差（长裙与长发遮住大半腿部），
  小尺寸下读作轻步，不如旧手绘步态分明——已如实保留，未另行编造关节帧。
- spin 不在 claude 动作清单内（ROSTER 无 spin），其侧面格只用于 lookaround。
- 预览页（端口服务）只在 /tmp 临时目录生成，不入库；旧造型帧由 git HEAD 图集同坐标裁出对比。
- 许可：AI 生成，无上游许可声明；角色形象上游许可仍未核，见 `素材许可与来源.md`。
