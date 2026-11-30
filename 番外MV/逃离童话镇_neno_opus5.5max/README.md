# 逃离童话镇 · neno + opus5.5max（番外MV 工程）

用户 2026-11-30 指定：把仓库根的 `neno+opus5.5max逃离.zip` 解压配置到 `番外MV/`，**只配好、不渲染**。

## 来源

- ZIP：仓库根 `neno+opus5.5max逃离.zip`（Git blob 同 `交付/逃离童话镇_neno_opus5.5max/来源.json` 记录的 `f1af5cf04f7ef7f3e4ef383d21d2e290e430b6ce`）。
- 原 ZIP 是 Next.js 预览工程（三维引擎 + 43 镜头 + 字幕时间表），不含 public 下的音频 / 图集 / 字体。
- 配置方式沿用 `交付/逃离童话镇_neno_opus5.5max/源码` 已验证的同一套：去掉 Next.js 脚手架（next/drizzle/eslint/postcss 配置与 package.json），补 `index.html` + `src/main.tsx` + `vite.config.ts`，把图集与字体放进 `public/mv/`，音频放进 `public/audio/`。

## 音频

- 按用户指定，歌曲换成仓库根的 **`逃离童话镇 (2).mp3`**，置于 `源码/public/audio/song.mp3`（代码里 `segments.ts` 引用的就是 `/audio/song.mp3`）。
- SHA256 `28d5a373f23d7d575e184b749901c035c8b8a8dbc9cd520581a1c06ce8e3b201`，与仓库根原文件逐字节一致。
- 两个原片段音轨 `seg1.wav` / `seg2.wav` 沿用交付版，未改动。

## 运行（仓库根目录）

```bash
npm ci                                             # 装依赖（首次）
node_modules/.bin/vite --config 番外MV/逃离童话镇_neno_opus5.5max/源码/vite.config.ts
```

服务监听 `0.0.0.0:5180`。浏览器打开 `/` 可播放，`/?capture` 只显示整幅画面与字幕。

## 状态

- **未渲染**：没有出片、没有截图、没有写任何渲染产物。
- 本目录在用户 2026-11-30 明确授权下写入 `番外MV/`，只读基线已同步刷新。
- 素材许可与来源沿用 `交付/逃离童话镇_neno_opus5.5max/素材许可与来源.md` 的记录，未新增许可结论。
