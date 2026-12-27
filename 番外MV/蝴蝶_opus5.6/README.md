# 蝴蝶 · 人生游乐园 MV（opus5.6 工程）

- 来源：仓库根 `蝴蝶opus5.6.zip`（用户上传）原样解压到 `源码/`。独立 Vite + React + Three 工程，不走通用模板引擎。
- 内容：以本鲸、本鲸扮小克为主角的《蝴蝶》歌词 MV。源码在 `源码/src/mv/`（`chars.ts` 角色系统、`shots*.ts` 镜头、`castData.ts` 图集数据、`lyrics.json` 歌词）；图集 `源码/src/assets/cast.webp`，混音 `源码/src/assets/mix.mp3`，字体同目录 woff2。
- 运行（在 `源码/` 目录里）：
  - `npm install`（`node_modules/` 已被仓库根 .gitignore 忽略，不进版本库）
  - `npm run dev`：开发预览，端口 5186（`vite.config.ts` 已配 `host: 0.0.0.0`）
  - `npm run build`：出单文件 `dist/index.html`（`dist/` 同样被忽略）
  - 页面内嵌 MP4 导出流程在 `源码/src/mv/exportMp4.ts`；本次只解压配置、验证构建，未渲染出片。
- 备注：本工程 `chars.ts` 的 showBack 背走处理已移植进模板 `Actor`（`backWalk` 系列接口），见仓库根 `人物动作替换.md`「背走」一节。
