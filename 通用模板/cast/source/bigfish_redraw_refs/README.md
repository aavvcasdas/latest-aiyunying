# 大肥鱼（bigfish）Q 版重画稿与派生精灵

本鲸伪装成小克的另一个形态的完整像素资产：脸与服装依投稿三视图、尾巴依本鲸 Q 版鲸尾，
去底量化后写回精灵表并派生与本鲸相同的 13 个动作 + 行走 8 帧。

## 参考图

| 文件 | 说明 |
|---|---|
| `bigfish_3view_ref.png` | 用户提供的投稿三视图（依据「肥鱼出没」Claude 中转站小肥鱼形象绘制）。脸部硬标准：灰蓝大眼、刘海下的细弯眉、小张嘴；服装为白色连帽卫衣 + Claude 工牌、橘棕百褶裙、腿套。 |
| `whale_q_tail_ref.png` | 用户提供的本鲸三视图，仅用于参照鲸尾形状（短、粗、圆润分叉）。 |

## 最终设计口径（多轮迭代后定稿，中间版已弃）

- **脸**严格按三视图正面：不另改表情风格、不加竖耳（只有头侧横向耳）、保留发夹、工牌与挂绳。
- **人物颜色不褪**：橘发、卫衣、裙子保持正常鲜亮（不要做整体掉色）。
- **尾巴**：参照本鲸 Q 版短粗鲸尾，藏在身后只露一小截——根部上面一截是 Claude 的橘色、
  平滑渐变到下面露出的深藏青分叉鳍尖，整体偏蓝，是“没藏好”的呆萌感。
  尾巴大小与藏法参照本鲸 Q 版（正面裙边露一截、侧面身后横向短尾），不拖地、不绕到身前。
- 母版由 Arena `generate_image` 生成（2026-12-24），最终版为 `*_raw10` 六张
  （正面 / 闭眼 / 挥手 / 递出 / 侧面 / 行走表），纯绿幕；闭眼、挥手、递出由最终正面派生以保持脸不变。

## 文件与哈希

本目录 `bigfish_*_clean.png` 是上述六张母版绿幕去底后的透明图（本机构图与尺寸见文件本身）。

SHA256（母版原图位于生成时的工作区临时目录，哈希供溯源）：

- front `aaefb3550518d3f83655e63a45b23de52ed744e2de65b0594804ed77a062fcba`
- blink `862b83dac30f2db9a1f679e7c42f11cbbddcd9d0c5679c8685f72aca227a5687`
- wave `5612907f64ebb71b6290a6954088164c033846c145c68f4fd7e490b535f8984c`
- point `9d0e55423217293fd4eec1d246f286d754df3611ba8fd5a2bd6d4ae21fc05073`
- side `18002a33cd519c3db36d0757bfc52e46e96cd4bc5dce44fc044246e41abba442`
- walk_frames 8 帧直读（2026-12-25 再次重做：姿势按小克现行走路逐帧复刻并逐帧对照核验，构建器直读 `walk_frames/` 原尺寸帧、不再拼表；归一化改按每帧自身头宽定标，替换按裁剪高度逐帧拉齐；原图存 `/tmp/bigfish_gen/walkH/`（`bigfish_h0–h6` + 第 7 帧重生成的 `bigfish_h7b`）；行走提示词原文见 git 历史 98d0b38；原版人物提示词与三视图存档见 `人物/提示词/bigfish_q版_绿幕.txt`）
- `bigfish_3view_ref.png` `5d86abb4e4e257a96f1753d657d1f3b599abc7f4098566adaaa9b2315953a639`
- `whale_q_tail_ref.png` `904e014b41bea4d971b28bdff9407c87a8bf85ae12f5aa8ca6ae050c83faa7e7`

## 复现

```bash
python3 通用模板/cast/source/bigfish_redraw_refs/build_bigfish_sprites.py          # 精灵替换/追加 + 图集基础格
python3 通用模板/cast/source/bigfish_redraw_refs/build_bigfish_sprites.py --sheet  # 高清动作表
cd 通用模板 && npm run actions && npm run atlas && npm run atlas:check
```

产物：

- 精灵（与本鲸同尺寸）：`bigfish_idle/blink/wave` 78×88、`bigfish_point` 77×88、`bigfish_side` 78×88、
  `bigfish_big_idle/blink/wave` 131×148、`bigfish_big_point` 130×148、`p_bigfish` 64×64、`walk_bigfish_0–7` 90×88。
- 高清：`人物/生成/bigfish_绿幕_Q版.png`（最终正面母版）、`人物/生成/bigfish_q版动作表_高清.png`（2560×4032，13 动作 + 行走）。
- 图集：新增 17 基础格 + 92 派生动作帧（全图集 574 格，旧格坐标不变）；派生表 `人物/q版/本鲸扮小克.png`（820×1348，本鲸伪装形态表，归入本鲸名下）等在 `人物/` 下。
- 与本鲸动作的差别：`eat` 用通用形变（不像本鲸那样烘入可见饭碗），`spin` 用通用侧面压缩帧。

许可见根目录 `素材许可与来源.md` 中大肥鱼一行（AI 生成、无上游许可声明，角色形象授权未核）。

## 更新记录

- 2026-12-25：图集人物 Q 版命名层改名归位——显示名「大肥鱼」改为「本鲸扮小克」，归入本鲸名下
  （`人物/角色索引.json` 的 whale.forms、`人物/q版/本鲸扮小克.png` 表名、`人物/index.json` 登记
  formOf=whale、烘焙名册与引擎说话人显示名；内部 id 仍为 `bigfish`，格名 `act_bigfish_*` 不变，
  仅在需要扮演小克时登场）。设定文档（`设定/人物/`）未动。
- 2026-12-25：行走再次重生成（见上 walk_frames 一行），atlas sha256 `94d25e3e…`，574 格不变；
  原版人物提示词与三视图存档见 `人物/提示词/bigfish_q版_绿幕.txt`。
- 2026-12-25：`人物/番外跳舞/` 两段 GIF（小克跳舞/本鲸跳舞）解除绑定移入 `封存/番外跳舞/` 仅作存档，
  只有用户点名时才可用（见该目录 README）。
