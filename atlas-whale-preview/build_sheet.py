#!/usr/bin/env python3
"""用老像素总图集母图原生拼接本鲸像素版图集 (参照新版布局/动作)。

母图: 人物/atlas.png (2048x3647, git blob 78c4907b3f7ec7d4fa6bda6af32a47a182adbdf8)
参照: 人物/index.json 中 q版/whale.png 的 92 帧 (帧名、行列、atlas 矩形、13 个动作)。
拼接: 每帧按 index 里的 atlas 矩形从母图【原生裁切、不缩放、不平滑】,
      放进像素版格子 (cell 100x110, cols 8, rows 12, pad 2, margin 2),
      格内水平居中、脚底贴格底 —— 与历史上 dac9242/65119c8 的 oldwhale 版面逐帧一致。
输出: atlas-whale-preview/whale-pixel-sheet.png (820x1348)
      以及同目录 whale-pixel-sheet.index.json (逐帧版面留痕)。
不改动 人物/q版/whale.png 与 人物/index.json; 本图集也不登记进 index。
运行: python3 atlas-whale-preview/build_sheet.py
"""
import hashlib
import json
import os

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATLAS = os.path.join(ROOT, "人物/atlas.png")
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "whale-pixel-sheet.png")
OUT_META = os.path.join(HERE, "whale-pixel-sheet.index.json")

CELL = [100, 110]
COLS, ROWS, PAD, MARGIN = 8, 12, 2, 2
# 历史画布尺寸 820x1348: 按公式为 818x1346, 右/下各多 2px 全透明边, 与 dac9242 版面一致
CANVAS = [820, 1348]


def main() -> None:
    index = json.load(open(os.path.join(ROOT, "人物/index.json"), encoding="utf-8"))
    lay = index["sheets"]["q版/whale.png"]
    frames = lay["frames"]
    assert len(frames) == 92, f"期望新版 92 帧, 实际 {len(frames)}"
    assert all("atlas" in f for f in frames), "index 缺 atlas 矩形, 拒绝生成"

    atlas = Image.open(ATLAS).convert("RGBA")
    sheet = Image.new("RGBA", tuple(CANVAS), (0, 0, 0, 0))
    meta_frames = []
    for f in frames:
        ax, ay, aw, ah = f["atlas"]
        if aw <= 0 or ah <= 0 or ax < 0 or ay < 0 or ax + aw > atlas.width or ay + ah > atlas.height:
            raise SystemExit(f"帧 {f['name']} 的 atlas 矩形越界母图: {[ax, ay, aw, ah]}")
        crop = atlas.crop((ax, ay, ax + aw, ay + ah))  # 原生像素, 不缩放
        cell_x = MARGIN + f["col"] * (CELL[0] + PAD)
        cell_y = MARGIN + f["row"] * (CELL[1] + PAD)
        x = cell_x + (CELL[0] - aw) // 2   # 格内水平居中
        y = cell_y + (CELL[1] - ah)        # 脚底贴格底
        sheet.alpha_composite(crop, (x, y))
        meta_frames.append({"name": f["name"], "row": f["row"], "col": f["col"],
                            "sheet": [x, y, aw, ah], "atlas": [ax, ay, aw, ah]})

    sheet.save(OUT, optimize=True)
    rgba_sha = hashlib.sha256(sheet.tobytes()).hexdigest()
    meta = {
        "source": "人物/atlas.png",
        "layoutFrom": "q版/whale.png (帧名/行列/atlas矩形/actions)",
        "cell": CELL, "cols": COLS, "rows": ROWS, "pad": PAD, "margin": MARGIN,
        "size": CANVAS, "frames": meta_frames,
        "rgbaSha256": rgba_sha,
        "note": "原生裁切不缩放; 与历史上 dac9242 的 oldwhale.png 逐像素一致 (解码后 RGBA 哈希相同), PNG 字节编码可不同",
    }
    with open(OUT_META, "w", encoding="utf-8") as fh:
        json.dump(meta, fh, ensure_ascii=False, indent=1)
    print(f"OK {OUT} {CANVAS[0]}x{CANVAS[1]} frames={len(meta_frames)} bytes={os.path.getsize(OUT)} rgbaSha256={rgba_sha}")


if __name__ == "__main__":
    main()
