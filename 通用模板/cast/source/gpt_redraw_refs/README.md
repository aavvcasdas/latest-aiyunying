# 龙娘（gpt）Q 版重画参考（2026-12-24）

用户本轮提供白发紫角三视图（`gpt_3view_ref.png`，512×288）与提示词（全文见
`人物/提示词/gpt_q版_绿幕.txt`），要求重新生成龙娘 Q 版所有动作和图片，
并要所有人物动作的动态预览。处理方式沿用本鲸 / 哈吉米 / 小克先例：
高清母版由生图工具生成，本地确定性加工写回像素精灵。

## 母版（8 张高清原图 -> 8 张去底稿）

| 文件 | 内容 |
|---|---|
| `gpt_front_clean.png` | 正面全身（睁大淡紫眼、微露口水；紫色弯角、紫色花饰流苏、小蝠翼、覆鳞尾、白蕾丝裙、同色系短靴） |
| `gpt_blink_clean.png` | 正面闭眼（由正面母版编辑；眼闭合、嘴闭合无口水） |
| `gpt_rage_clean.png` | 生气（由正面母版编辑；红眼、怒眉、张嘴喊） |
| `gpt_cast0_clean.png` | 施法 0（由正面母版编辑；单臂前伸、掌周紫色魔法火花） |
| `gpt_cast1_clean.png` | 施法 1（由正面母版编辑；双臂前伸聚光、双脚并拢——旧 cast1 小腿是坏的坏的白块，动作库本就只用 cast0，此帧仅变体格保持同造型） |
| `gpt_fly0_clean.png` | 侧面飞行·翅膀上扇（悬空侧面，蝠翼展开、尾巴后伸、腿垂落） |
| `gpt_fly1_clean.png` | 侧面飞行·翅膀下扇（由 fly0 编辑，只改翅膀下扇） |
| `gpt_haughty_clean.png` | haughty 表情全身版（半眯眼审视；p_gpt_haughty 头像由其头部裁切） |

- 原图均为纯绿 #00FF00 背景的单图（正面另存 `人物/生成/gpt_绿幕_Q版.png`）；
  cast1 原图背景为偏灰的绿色，同一全局键可去净（去底后无残余绿像素）。
- 去底：绿幕全局键（G>105 且 G 比 R、B 高 25 以上即背景）+ 去绿溢色
  （G 钳到 max(R,B)+8）。发卷之间的绿幕夹缝保留透明，不填充。
- 去底稿尺寸：front/blink/rage/haughty 759×1157（haughty 758），
  cast0 778×1157，cast1 581×751，fly0/fly1 620×886。
- 生图原图 SHA256（原图未入库，哈希留档）：
  front `acc2edb75e4cce858565e8e9660b05a3fac29d867025743ef5371403b46dd3cf`、
  blink `e928432840bbdc42a73cb0b7723e8bc6f23296c6a2c537191c6b420392a26497`、
  rage `2b1ae3cf89ee453bb09c9ea9f22a2c1744a6f70355e32b739b8096f9fa4ad813`、
  cast0 `ab1967dbe6cea40c37980dc1720545cba4bb1b823320dc28a822949f63501b55`、
  cast1 `4499c78edeba6f3a60dd03e8e947d905230a3bef9feb8303c152b48b8ef8af8a`、
  fly0 `7cb2407f3cf3c7e67da7bea7f705fe328ac86283bbb6cbbba1c7d62635eaa702`、
  fly1 `d587f840e19b427e99155e6047b36c3d08777ed5df8b892f454a7e32ae3644ab`、
  haughty（采用版）`56f38a31ac9e2027666cc4d3aacd49bdb646ea2034ecf57954048c4c56cba74e`、
  三视图参考 `1d7ac74f92efa1b24047f2a16de0f169301e2db4f1162256029c7a6dcc9a2756`。
- 生成工具为 Arena `generate_image`，模型 / 版本 / seed 工具未提供，记为 unknown。

## 写回像素精灵（build_gpt_sprites.py）

```bash
python3 通用模板/cast/source/gpt_redraw_refs/build_gpt_sprites.py           # 写回精灵数据（无行走帧）
python3 通用模板/cast/source/gpt_redraw_refs/build_gpt_sprites.py --sheet   # 高清动作表
npm run actions && npm run atlas && npm run atlas:check
python3 tools/split_cast.py --write   # 重建 人物/ 派生表（只 gpt 相关表有像素变化）
npm run assets:write                  # 同步图集镜像哈希（人物/atlas.png 等）
```

- 像素格尺寸逐格保持旧尺寸：`gpt_boss_idle/blink/rage` 132×176、
  `gpt_boss_cast0` 137×176、`gpt_boss_cast1` 127×176、`gpt_fly_0` 69×96、
  `gpt_fly_1` 64×96、`p_gpt_neutral/haughty/rage` 64×64。
  头像分别由正面 / haughty / 生气母版头部裁切（同 portrait 方法）。
- 量化到 `px.js` 既有 248 色调色板（透明索引 255，RLE 与 motion_core 一致）；
  降采样前在源图尺度轻模糊去掉发丝级细节，BOX 缩放后量化。
- 派生动作不手改：`npm run actions` 从新基础格按原参数重烘 float / hover /
  cast / rage / nod / tilt / bow / surprise / shake 共 62 格
  （hover 交替 fly_0/fly_1，cast 只用 cast0，rage 全程用生气格），
  `cast_atlas.json` 坐标与 682 格总数不变，其余角色像素逐字节不变。
- 图集镜像（`assets.manifest.json` 登记的）已同步：`人物/atlas.png`、
  `番外MV/譬如我/src/assets/atlas.png`、
  `番外MV/超级棒棒糖_童年治愈3D/源码/public/mv/atlas.png`。交付快照与未登记副本未动。

## 高清动作表

`人物/生成/gpt_q版动作表_高清.png`（2560×2592）：与像素动作逐帧同参数、
在高清母版上连续变形（不降采样），9 行 × 10 列，依次为
float / hover / cast / rage / nod / tilt / bow / surprise / shake，
共 62 格（龙娘无行走帧）。高清母版本身即清晰图，不经小尺寸压缩。

## 未动与限制

- 立绘（长大形态）未改：锚点按高挑比例，本次三视图是 Q 版，不套用。
- cast1 只在变体表出现、不参与任何动作（动作库注释原意：cast0 为准），
  本次仍只保证造型同源，已避免旧版小腿坏块。
- 全人物动态预览页为临时件（/tmp，不入库），由 `npm run actions -- --gif`
  的逐动作 GIF 与行走帧拼成；继续在旧端口目录服务。
- 许可：AI 生成，无上游许可声明；角色形象上游许可仍未核，见 `素材许可与来源.md`。
