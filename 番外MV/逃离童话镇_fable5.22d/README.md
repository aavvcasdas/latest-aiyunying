# 逃离童话镇 · fable5.22d（番外MV 工程）

用户 2026-11-30 指定：解压 `fable5.22d逃离.zip`、渲染出片并推送分支。

## 来源与配置

- ZIP：仓库根 `fable5.22d逃离.zip`（Next/Vite 预览工程：Canvas2D 场景层 + 文字层 + WebGL2 后期，30 镜 / 109.2 秒 / 1920×1080 @30fps）。
- 音频：`源码/src/assets/song.mp3` = 仓库根用户指定的 `逃离童话镇 (2).mp3`（SHA256 `28d5a373…e3b201`，与 neno 工程所用为同一份）。
- 字体：ZIP 未带字体。按 `index.css` 的 @font-face 口径从 fontsource（Noto Serif SC / Noto Sans SC / Ma Shan Zheng / Playfair Display）与 fontworks-fonts/DotGothic16（GitHub，OFL）取源字体，用 fontTools 按本片实际用字裁剪合并为 6 个子集：`src/assets/fonts/{serif,hei,ui,brush,dot,play}.woff2`。
- vite 配置：`vite.config.ts` 指定 root、监听 `0.0.0.0:5182`、放行预览主机，构建输出到系统临时目录。
- `src/Player.tsx` 的 `__mv` 钩子补充了 `png()`（画布整幅 PNG）与 `duration/shots` 元信息，供渲染脚本逐帧截取。

## 渲染

```bash
# 仓库根目录
node_modules/.bin/vite --config 番外MV/逃离童话镇_fable5.22d/源码/vite.config.ts   # 预览 5182
node 番外MV/逃离童话镇_fable5.22d/render.mjs --check                              # 预检
node 番外MV/逃离童话镇_fable5.22d/render.mjs                                      # 逐帧渲染 + 编码
```

渲染脚本：预检（时长 / 字体 / 画布）→ 逐镜正逆序确定性检查 → 逐帧 PNG 管道送 ffmpeg（libx264 + 音轨截 0–109.2s）→ ffprobe 校验 → 写 `qa.json`。

## 成片与验收

- `成片/逃离童话镇_fable5.22d.mp4`：1920×1080，30fps，3276 帧，109.2 秒，H.264 / AAC。首渲 crf18 达 166.8 MB 超单文件上限，以 crf24 / maxrate 6000k 重编码至 79.5 MB（有一代编码损失，见 `qa.json`）。
- `成片/分镜总览.jpg`：每镜一格。
- `成片/qa.json`：哈希、字节、流信息与未人工签收状态。
- 逆序确定性检查：含时间驱动动态效果的镜头（P1 / V1a / V1b 等）正逆序帧不完全一致；成片为 0→109.2s 单次正序渲染，输出自洽。
- 机器检查与人工审美 / 听验分开：**未整片人工观看 / 听验，human_sign_off=false。**

素材许可：字体为 SIL OFL（fontsource / fontworks-fonts），音轨为用户上传素材，逐项记录沿用仓库 `素材许可与来源.md` 的口径。
