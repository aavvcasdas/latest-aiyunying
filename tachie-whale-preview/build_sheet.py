#!/usr/bin/env python3
"""把单张 HD 立绘母图按新版 Q 版 whale.png 的布局拼接成一张实验图集。

来源母图: 通用模板/engine/assets/tachie/whale.png (721x1280, 透明底单张站姿)
版面参照: 人物/index.json 中 q版/whale.png (cell 392x590, cols 8, rows 12,
          pad/margin 12, 92 帧 / 13 动作), 帧名、行列与新版逐帧一致。
动作参数: 通用模板/engine/hd-characters/hd-characters.json 中同名帧的
          [cellId, moveX, moveY, scaleX, scaleY, rotation(rad), flip]。
          本脚本把这些参数施加到单张母图上: scaleX/scaleY 以脚底为锚缩放,
          moveX/moveY 平移 (按经验系数换算到格内像素), rotation 绕中心旋转,
          flip=1 时水平镜像。因此时序/位移/缩放/翻转与新版一致, 但姿势仍是
          母图的端碗站姿 —— 单张图没有挥手/鞠躬等手势帧, 不会凭空生成。

输出: tachie-whale-preview/whale-tachie-sheet.png (3244x7236, 与新版同尺寸)
      以及同目录 whale-tachie-sheet.index.json (逐帧参数留痕)。
不改动 人物/q版/whale.png, 也不登记进 人物/index.json。
运行: python3 tachie-whale-preview/build_sheet.py
"""
import json
import math
import os

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "通用模板/engine/assets/tachie/whale.png")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "whale-tachie-sheet.png")
OUT_META = os.path.join(os.path.dirname(os.path.abspath(__file__)), "whale-tachie-sheet.index.json")

# 单帧内母图的基准尺寸: 高 550、宽按原图比例约 310, 脚底距格底 8px
BASE_H = 550
BASE_W = 310
BOTTOM_PAD = 8
MOVE_X_PX = 12.0  # moveX 单位 -> 格内像素 (经验换算, 与新版 sheet 偏移量级一致)
MOVE_Y_PX = 10.0  # moveY 单位 -> 格内像素, 向上为正


def paste_clipped(dst: Image.Image, src: Image.Image, x: int, y: int) -> None:
    """把 src 粘到 dst 的 (x,y), 超出 dst 的部分裁掉 (保证不污染相邻格)。"""
    dx0, dy0 = max(0, x), max(0, y)
    dx1, dy1 = min(dst.width, x + src.width), min(dst.height, y + src.height)
    if dx1 <= dx0 or dy1 <= dy0:
        return
    sx0, sy0 = dx0 - x, dy0 - y
    crop = src.crop((sx0, sy0, sx0 + (dx1 - dx0), sy0 + (dy1 - dy0)))
    dst.alpha_composite(crop, (dx0, dy0))


def main() -> None:
    index = json.load(open(os.path.join(ROOT, "人物/index.json"), encoding="utf-8"))
    hd = json.load(open(os.path.join(ROOT, "通用模板/engine/hd-characters/hd-characters.json"), encoding="utf-8"))
    lay = index["sheets"]["q版/whale.png"]
    cell_w, cell_h = lay["cell"]
    cols, rows, pad, margin = lay["cols"], lay["rows"], lay["pad"], lay["margin"]
    frames = lay["frames"]
    assert len(frames) == 92, f"期望新版 92 帧, 实际 {len(frames)}"

    sheet_w = 2 * margin + cols * cell_w + (cols - 1) * pad
    sheet_h = 2 * margin + rows * cell_h + (rows - 1) * pad
    sheet = Image.new("RGBA", (sheet_w, sheet_h), (0, 0, 0, 0))

    mother = Image.open(SRC).convert("RGBA")
    meta_frames = []
    for f in frames:
        name = f["name"]
        p = hd["frames"].get(name)
        if p is None:
            raise SystemExit(f"补丁数据缺帧 {name}, 拒绝漏帧生成")
        cell_id, move_x, move_y, scale_x, scale_y, rotation, flip = p

        w = max(1, round(BASE_W * abs(scale_x)))
        h = max(1, round(BASE_H * abs(scale_y)))
        img = mother.resize((w, h), Image.LANCZOS)
        if flip:
            img = ImageOps.mirror(img)
        if rotation:
            # canvas 里 rotation 为顺时针正角; PIL rotate 为逆时针正角, 取负号
            img = img.rotate(-math.degrees(rotation), expand=True, resample=Image.BICUBIC)

        cell = Image.new("RGBA", (cell_w, cell_h), (0, 0, 0, 0))
        cx = cell_w / 2 + move_x * MOVE_X_PX
        bottom = cell_h - BOTTOM_PAD - move_y * MOVE_Y_PX
        cy = bottom - h / 2  # 缩放以脚底为锚: 底边位置不变, 中心随高度上移
        paste_clipped(cell, img, round(cx - img.width / 2), round(cy - img.height / 2))

        cell_x = margin + f["col"] * (cell_w + pad)
        cell_y = margin + f["row"] * (cell_h + pad)
        sheet.alpha_composite(cell, (cell_x, cell_y))
        meta_frames.append({
            "name": name, "row": f["row"], "col": f["col"], "patchCell": cell_id,
            "moveX": move_x, "moveY": move_y, "scaleX": scale_x, "scaleY": scale_y,
            "rotation": rotation, "flip": flip,
        })

    sheet.save(OUT, optimize=True)
    meta = {
        "source": "通用模板/engine/assets/tachie/whale.png",
        "layoutFrom": "q版/whale.png",
        "cell": lay["cell"], "cols": cols, "rows": rows, "pad": pad, "margin": margin,
        "size": [sheet_w, sheet_h], "frames": meta_frames,
        "note": "单张母图按新版同名帧的位移/缩放/旋转/翻转参数拼接; 姿势为母图站姿, 不含新版逐动作手势",
    }
    with open(OUT_META, "w", encoding="utf-8") as fh:
        json.dump(meta, fh, ensure_ascii=False, indent=1)
    print(f"OK {OUT} {sheet_w}x{sheet_h} frames={len(meta_frames)} bytes={os.path.getsize(OUT)}")


if __name__ == "__main__":
    main()
