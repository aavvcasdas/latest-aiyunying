# 笨鱼：可编辑的 Canvas 代码角色

**笨鱼由代码构成，不是只能摆动整张 PNG 的静态角色。** 可以持续修改绘制代码来调整形象、轮廓、表情与动作；现存 PNG 和像素版只是一次参数状态的导出，不是外形或动作上限。改这类 Canvas 代码属于代码开发，不是 AI 生图。

## 已核对的原始实现

原始 `那些没有天赋的人笨鱼版.zip` 曾因全仓 ZIP 清理从工作树移除，仍在 Git 历史。具体提交、归档哈希、成员哈希和摘录行号见 [provenance.json](provenance.json)。本次只取出角色需要的代码，没有恢复整份 ZIP 或历史 MV。

- 原 `src/mv/art.ts`：`WhaleOpts`、`bodyPath()`、`whale(c, o)`、`bowl()` 与颜色常量。
- 原 `src/mv/fx.ts`：Canvas 类型与绘制米粒所需的固定种子 `rng()`。
- 原 `src/Cast.tsx` 的 `WhaleCard()` 使用中性表情、抱碗和向右朝向；这只是角色卡的一个状态。
- 原 `src/mv/scenesA.ts` / `scenesB.ts` 已随时间驱动尾巴、眨眼、表情、旋转、位置和饭碗参数，例如 `tail: t * 2`、`blink: blinkAt(t)`、`bowlRot: pour * 0.75`、`bowlFill: 1 - 0.8 * pour`。她原本就不是只有静止状态。

[benyu.ts](benyu.ts) 是这些必要部分的独立摘录，提取时保留原函数正文；无模板引擎依赖，不包含原片场景、其他角色或整套样板。历史函数名为 `whale`，在这里对应 **笨鱼 / benyu**，不是本鲸少女形象。来源哈希用于追溯，不是禁止修改的锁。

## 已有参数，不是待补的静态差分

| 参数 | 原代码已有能力 |
|---|---|
| `x` / `y` / `s` | 位置与缩放 |
| `rot` / `flip` | 整体旋转、朝向；默认朝左，`-1` 朝右 |
| `tail` | 尾巴相位，函数内部用 `sin(tail)` 驱动摆动 |
| `blink` | 眨眼状态，当前实现大于 0.5 时闭眼，不是连续眼皮插值 |
| `mood` | `neutral`、`sad`、`smile`、`shock`、`grit`、`sleep`、`cry`、`flat`，分别改变眼、眉、嘴或泪滴 |
| `bowl` | 正值抱碗；0 或不传则无碗，胸鳍画法也随之变化 |
| `bowlFill` / `bowlRot` / `bowlGlow` | 饭量、碗的倾斜、发光 |
| `tint` / `tintBelly` / `alpha` / `silhouette` | 配色、肚皮色、透明度与剪影表达；可用参数不等于剧情必须如此 |

## 可以继续修改什么

- 直接编辑身体与尾巴路径、比例、颜色、胸鳍和饭碗绘制，按作品需要调整形象，不把“抱碗”固定成人设。
- 添加新的表情、张闭嘴、胸鳍动作、尾部运动或姿势参数；可更改已有绘制逻辑，而非只能从八种表情和既有参数中选择。
- 由目标工程按歌曲、拍点和目标时间驱动参数。保留确定性，不用墙钟或累加状态决定画面。
- 既可逐帧直接画 Canvas，也可由独立工程把画布用于纹理或按需导出差分。选用 PNG 是一种实现选择，不是强制路线。

这是代码绘制和动画开发。新增动作要实际实现与验证；原版没有完整分肢骨架、自动音素对齐或任意角度的立体模型。

## 使用示意

在目标独立工程中按自己的相对路径导入 `whale`，可重命名为 `drawBenyu` 以避免与本鲸混淆。以下只是参数调用示意，不是强制表演：

```ts
import { whale as drawBenyu } from './benyu';

function drawAt(ctx: CanvasRenderingContext2D, t: number) {
  drawBenyu(ctx, {
    x: 320, y: 240, s: 1, flip: -1,
    tail: t * 2, blink: Math.cos(t * 2) > 0.98 ? 1 : 0,
    mood: 'smile', bowl: 0,
  });
}
```

既有静态导出见 [PNG 来源记录](../../q版/笨鱼_来源.md)。
