# 神的随波逐流（sonnet5.6xhigh 工程）

- 来源：仓库根 `sonnet5.6xhigh神的随波逐流.zip`（用户上传）原样解压到 `源码/`。独立 Vite + React + Three 工程，不走通用模板引擎。
- 内容：`源码/src/mv/`（`actors.ts` 角色系统：顶点着色器走路/护头飘发；`shots1.ts`、`shots2.ts` 镜头；`frames.json` 图集帧表），图集在 `源码/src/mv/assets/`，`.preview/` 是工程自带截图。
- 状态：按要求只解压，未配置端口、未开预览、未渲染出片。需要运行时进 `源码/` 执行 `npm install` 后 `npm run dev`。
- 备注：本工程 `actors.ts` 的走路与飘发处理已作参考移植进模板（见仓库根 `人物动作替换.md`「走路与飘发」一节与样板 `通用模板/样板/windwalk`）。
