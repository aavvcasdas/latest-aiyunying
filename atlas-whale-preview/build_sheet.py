#!/usr/bin/env python3
"""用 atlas 总图集母图拼接本鲸像素版: 同新版图幅, 装入新版帧矩形。

母图: 人物/atlas.png (2048x3647, blob 78c4907, 老像素帧总图集)
输出: 人物/q版/whale_px.png (像素版, 与新版 whale.png 同图幅 3244x7236、
      cell 392x590、cols 8、rows 12、pad/margin 12, 92 帧 / 13 动作逐帧对应)
方法: 每帧按 index 中新版同帧的 atlas 矩形从母图裁像素块, 以【最近邻】等比
      放大装入新版同帧 sheet 矩形 (contain: 宽高比不变形, 水平居中于该矩形、
      底边对齐该矩形底边)。放大只用最近邻, 不平滑、不混色, 像素边保持硬朗。
登记: 本图集已登记进 人物/index.json 的 q版/whale_px.png 条目
      (sheet 矩形为实际放置矩形, atlas 矩形与 actions 与新版相同)。
      本脚本只生成 PNG 与留痕 JSON, 不改 index。
运行: python3 atlas-whale-preview/build_sheet.py
"""
import hashlib
import json
import os

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATLAS = os.path.join(ROOT, "人物/atlas.png")
NEW_SHEET = os.path.join(ROOT, "人物/q版/whale.png")
OUT = os.path.join(ROOT, "人物/q版/whale_px.png")
OUT_META = os.path.join(os.path.dirname(os.path.abspath(__file__)), "whale-pixel-sheet.index.json")


def main() -> None:
    index = json.load(open(os.path.join(ROOT, "人物/index.json"), encoding="utf-8"))
    lay = index["sheets"]["q版/whale.png"]
    frames = lay["frames"]
    assert len(frames) == 92, f"期望新版 92 帧, 实际 {len(frames)}"
    assert all("atlas" in f and "sheet" in f for f in frames), "index 缺 atlas/sheet 矩形, 拒绝生成"

    cell, cols, rows, pad, margin = lay["cell"], lay["cols"], lay["rows"], lay["pad"], lay["margin"]
    sheet_w = 2 * margin + cols * cell[0] + (cols - 1) * pad
    sheet_h = 2 * margin + rows * cell[1] + (rows - 1) * pad
    new_size = Image.open(NEW_SHEET).size
    assert (sheet_w, sheet_h) == new_size, f"版面公式 {sheet_w}x{sheet_h} 与新版图集 {new_size} 不一致"

    atlas = Image.open(ATLAS).convert("RGBA")
    sheet = Image.new("RGBA", (sheet_w, sheet_h), (0, 0, 0, 0))
    meta_frames = []
    for f in frames:
        ax, ay, aw, ah = f["atlas"]
        if aw <= 0 or ah <= 0 or ax < 0 or ay < 0 or ax + aw > atlas.width or ay + ah > atlas.height:
            raise SystemExit(f"帧 {f['name']} 的 atlas 矩形越界母图: {[ax, ay, aw, ah]}")
        tx, ty, tw, th = f["sheet"]
        scale = min(tw / aw, th / ah)  # 等比 contain, 不变形
        pw, ph = max(1, round(aw * scale)), max(1, round(ah * scale))
        crop = atlas.crop((ax, ay, ax + aw, ay + ah)).resize((pw, ph), Image.NEAREST)
        x = tx + (tw - pw) // 2
        y = ty + th - ph  # 底边对齐新版同帧矩形底边
        cell_x = margin + f["col"] * (cell[0] + pad)
        cell_y = margin + f["row"] * (cell[1] + pad)
        assert cell_x <= x and x + pw <= cell_x + cell[0] and cell_y <= y and y + ph <= cell_y + cell[1], \
            f"帧 {f['name']} 放置越出格子"
        sheet.alpha_composite(crop, (x, y))
        meta_frames.append({"name": f["name"], "row": f["row"], "col": f["col"],
                            "sheet": [tx, ty, tw, th], "placed": [x, y, pw, ph],
                            "atlas": [ax, ay, aw, ah], "scale": round(scale, 4)})

    sheet.save(OUT, optimize=True)
    rgba_sha = hashlib.sha256(sheet.tobytes()).hexdigest()
    meta = {
        "source": "人物/atlas.png",
        "output": "人物/q版/whale_px.png",
        "layoutFrom": "q版/whale.png (同图幅/同格子/帧名/行列/actions)",
        "cell": cell, "cols": cols, "rows": rows, "pad": pad, "margin": margin,
        "size": [sheet_w, sheet_h], "frames": meta_frames,
        "rgbaSha256": rgba_sha,
        "note": "母图像素块最近邻等比放大装入新版同帧矩形 (contain, 底边对齐); 已登记 index q版/whale_px.png",
    }
    with open(OUT_META, "w", encoding="utf-8") as fh:
        json.dump(meta, fh, ensure_ascii=False, indent=1)
    print(f"OK {OUT} {sheet_w}x{sheet_h} frames={len(meta_frames)} bytes={os.path.getsize(OUT)} rgbaSha256={rgba_sha}")


if __name__ == "__main__":
    main()
