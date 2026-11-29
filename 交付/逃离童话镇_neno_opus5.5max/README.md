# 逃离童话镇 · neno + opus5.5max · 无黑边字幕版

本次仅处理用户指定的 `neno+opus5.5max逃离.zip`，不混入本鲸角色生成工作的未提交修改。原 `番外MV/` 保持只读，工程与成片放在本目录。

## 来源与范围

- 用户来源：`https://github.com/aavvcasdas/latest-aiyunying/blob/arena/e3350838-latest-aiyunying/neno%2Bopus5.5max%E9%80%83%E7%A6%BB.zip`。
- ZIP Git blob：`f1af5cf04f7ef7f3e4ef383d21d2e290e430b6ce`，安全解压到系统临时目录后导入。
- ZIP 是 Next.js 预览工程，包含三维引擎、43 镜头与字幕时间表，**没有 public 下的音频 / 图集 / 字体**。
- 缺少的原曲、两个原片段和配套图集从同仓库来源分支读取；逐项路径、Git blob 与 SHA256 在 `来源.json`。不从其他作品借音轨，不静默换图集。
- 主时间轴为原工程 `FULL`：**0–111.5 秒、43 镜头**。原始 MP3 实际长 212.2713 秒，本次按所选工程的结束点导出，不擅自补做后半首。
- 原有词级卡点来自 ZIP 的 `lyrics.ts` / `cues.ts`，不是本轮重新识别、人工对齐或人工听验；保留其时间，不手工篡改来迎合截图。

## 去黑边和字幕

1. 原 `.mv-view` 高度 86%，下方 14% 是独立黑底字幕带。现在画面占舞台 **100%**，相机按实际 1280×720 更新宽高比，非裁剪拉伸。
2. 字幕带改为透明绝对定位，距离画面底边 5%，保留白字 / 粉色当前词，加深描边和阴影；长句自动缩小到 92% 安全宽度。
3. 隐藏顶部额外遮幅和 Intro / Verse 等段落标签；保留原有剧情需要的短黑场、闪白和翻页转场。转场黑场不是常驻黑边。
4. 保留原三维场景和像素角色，不使用新生成的本鲸母版，不做无关角色替换。
5. 所有出片文字显式加载仓库的 ZCOOL KuaiLe 字体；字体加载失败或缺字会报错，不能靠系统字体静默补齐。实际 3D 字牌与字幕共 276 个去重字符通过 cmap 检查。
6. 关闭基于 CSS 墙钟播放的噪点动画。截图模式不运行自动播放循环，由导出器每帧按 `i/30` 调用原 `renderAt()`，避免截图与 RAF 抢时钟；原角色每帧 `begin()` 复位逻辑保留。

## 音频

使用对应原曲首 111.5 秒，按原工程 `AudioEngine.mixdown()` 离线混入同一时间表驱动的合成音效；保留原 SONG_LEVEL 0.9、SFX_LEVEL 0.62、压限器和片尾淡出。不是无声样片，也没有使用视频生成模型。音频混音 WAV 和截图检查文件仅留在 `/tmp/escape-neno-render/`。

## 复现

先在仓库根目录安装原有依赖。下列命令也都从仓库根目录执行：

```bash
node_modules/.bin/vite --config 交付/逃离童话镇_neno_opus5.5max/源码/vite.config.ts
```

服务监听 `0.0.0.0:5180`，放行预览主机。保持服务运行，在另一个终端执行：

```bash
node 交付/逃离童话镇_neno_opus5.5max/检查.mjs
node_modules/.bin/tsc --noEmit -p 交付/逃离童话镇_neno_opus5.5max/源码/tsconfig.json
node 交付/逃离童话镇_neno_opus5.5max/render.mjs --check
node 交付/逃离童话镇_neno_opus5.5max/render.mjs
python3 交付/逃离童话镇_neno_opus5.5max/验收.py
npm test
npm run readonly:check
```

导出器依赖根目录已有 Puppeteer / Chromium / Remotion FFmpeg，Python 验收依赖 Pillow 和 fontTools。开发预览默认可播整篇和两个原片段；`?capture` 只展示整幅画面与字幕，隐藏所有网页操作控件。构建命令 `node_modules/.bin/vite build --config 交付/逃离童话镇_neno_opus5.5max/源码/vite.config.ts` 的输出固定在系统临时目录，不污染冻结目录。

## 成片与验收

- `成片/逃离童话镇_neno_opus5.5max_无黑边字幕版.mp4`：1280×720，30fps，3345 帧，111.5 秒，H.264 / AAC；按用户本轮“渲染导出并推送”指示单独纳入当前分支，不改变全仓 MP4 默认忽略规则。
- `成片/qa.json`：实际成片哈希、字节、音视频流、逐帧数、截图时钟检查及未人工签收状态。
- `成片/分镜总览.jpg`、`成片/逐镜六帧/*.jpg`：每个镜头六个时间点，不只挑一张静帧。
- `成片/歌词.srt`：从相同运行时字幕表导出；MP4 已烧入画面内字幕，不依赖播放器额外挂载 SRT。
- `成片/源码指纹.json`：可执行源码与 public 依赖的逐项 SHA256，方便识别后续改动造成的成片过期。

机器检查与人工审美 / 听验分开。即使解码、帧数、字体、尺寸和字幕布局检查通过，仍不表示所有角色遮挡、镜头构图和逐词听感已由人完整确认。**未整片人工观看 / 听验，human_sign_off=false。**

素材许可与来源见本目录 `素材许可与来源.md`；没有新增对外发布或商业许可结论。
