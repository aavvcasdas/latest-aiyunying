# 新老本鲸同步对比预览

并排同步播放新版 `whale.png`（HD，默认）与老版像素版 `oldwhale.png` 的全部 13 个动作（bow/eat/hop/idle/nod/point/sad/shake/shiver/spin/surprise/sway/wave），两侧共用同一帧号时钟；老版以最近邻（pixelated）渲染，保持像素锐利不模糊。帧数据取自 `人物/index.json`，双版指定规则见 `人物/q版/oldwhale.md`。

运行（仓库根目录）：`node whale-compare/server.mjs [端口，默认 5190]`，打开 `http://localhost:5190/`。
