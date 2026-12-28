#!/usr/bin/env python3
"""用 atlas 总图集母图拼接像素版本鲸图集: 图幅同新版, 像素同母图。

规格 (按用户纠正, 取代上一版 820x1348 规格):
- 图集尺寸/格子与新版完全一致: 人物/q版/whale.png 的 cell 392x590、cols 8、rows 12、
  pad/margin 12、画布 3244x7236, 帧名/行列/actions 逐帧相同。
- 每帧像素与母图一样: 按 index 里新版同帧的 atlas 矩形从 人物/atlas.png
  (2048x3647, blob 78c4907)【原生裁切、不缩放、不平滑】, 帧像素尺寸不变。
- 只是名字叫像素版: 输出仍命名 whale-pixel-sheet.png, 未登记进 人物/index.json。
放置: 每帧母图裁块以新版同帧 sheet 矩形为锚 —— 水平中心对齐该矩形中心、
      底边对齐该矩形底边 (hop 等上跳帧底边更高, 位置关系与新版一致)。
运行: python3 atlas-whale-preview/build_sheet.py
"""
import hashlib
import json
import os

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATLAS = os.path.join(ROOT, "人物/atlas.png")
NEW_SHEET = os.path.join(ROOT, "人物/q版/whale.png")
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "whale-pixel-sheet.png")
OUT_META = os.path.join(HERE, "whale-pixel-sheet.index.json")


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
        crop = atlas.crop((ax, ay, ax + aw, ay + ah))  # 原生像素, 不缩放
        tx, ty, tw, th = f["sheet"]                   # 新版同帧矩形为锚
        x = tx + (tw - aw) // 2                        # 水平中心对齐
        y = ty + th - ah                              # 底边对齐
        sheet.alpha_composite(crop, (x, y))
        meta_frames.append({"name": f["name"], "row": f["row"], "col": f["col"],
                            "sheet": [tx, ty, tw, th], "placed": [x, y, aw, ah],
                            "atlas": [ax, ay, aw, ah]})

    # 逐帧复核: 拼好的每个格内像素与母图裁块完全一致 (无缩放/无改动)
    for mf in meta_frames:
        x, y, aw, ah = mf["placed"]
        placed = sheet.crop((x, y, x + aw, y + ah))
        ax, ay = mf["atlas"][0], mf["atlas"][1]
        assert placed.tobytes() == atlas.crop((ax, ay, ax + aw, ay + ah)).tobytes(), mf["name"]

    sheet.save(OUT, optimize=True)
    rgba_sha = hashlib.sha256(sheet.tobytes()).hexdigest()
    meta = {
        "source": "人物/atlas.png",
        "layoutFrom": "q版/whale.png (同图幅/同格子/帧名/行列/actions)",
        "cell": cell, "cols": cols, "rows": rows, "pad": pad, "margin": margin,
        "size": [sheet_w, sheet_h], "frames": meta_frames,
        "rgbaSha256": rgba_sha,
        "note": "图幅与格子同新版; 每帧像素为母图原生裁切不缩放, 以新版同帧sheet矩形中心/底边为锚放置",
    }
    with open(OUT_META, "w", encoding="utf-8") as fh:
        json.dump(meta, fh, ensure_ascii=False, indent=1)
    print(f"OK {OUT} {sheet_w}x{sheet_h} frames={len(meta_frames)} bytes={os.path.getsize(OUT)} rgbaSha256={rgba_sha}")


if __name__ == "__main__":
    main()
