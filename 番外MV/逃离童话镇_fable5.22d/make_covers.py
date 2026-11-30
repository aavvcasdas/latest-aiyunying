#!/usr/bin/env python3
# 为《逃离童话镇》fable5.22d 制作 4:3 / 3:4 封面
# 口径：参照 交付/逃离童话镇_neno_opus5.5max/成片/封面.jpg —— 剧照底图 + 仅片名「逃离童话镇」
# 流程：解析 timeline.ts 分镜 → 每镜抽帧 → 亮度方差+饱和度打分选最优帧 → 居中裁切 → 加片名
import json
import os
import re
import statistics
import subprocess
import sys
import tempfile

ROOT = "/home/user/latest-aiyunying"
MV = os.path.join(ROOT, "番外MV/逃离童话镇_fable5.22d")
MP4 = os.path.join(MV, "成片/逃离童话镇_fable5.22d.mp4")
QA = os.path.join(MV, "成片/qa.json")
OUTDIR = os.path.join(MV, "封面")
FFMPEG = os.path.join(ROOT, "node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg")
FONT = os.path.join(
    ROOT, "交付/逃离童话镇_neno_opus5.5max/源码/public/mv/fonts/ZCOOLKuaiLe-Regular.ttf"
)
TITLE = "逃离童话镇"


def shot_frames(mp4, shots):
    """每镜起点 +1.5s 抽一帧，返回 [(score, path, shot_id), ...]"""
    cands = []
    with tempfile.TemporaryDirectory() as td:
        for s in shots:
            t = float(s["start"]) + 1.5
            out = os.path.join(td, f"{s['id']}.png")
            subprocess.run(
                [FFMPEG, "-y", "-ss", f"{t:.3f}", "-i", mp4,
                 "-frames:v", "1", out],
                check=True, capture_output=True,
            )
            cands.append((s["id"], out))
        # 打分：亮度方差（细节）+ 2×平均饱和度
        scored = []
        for sid, p in cands:
            score = frame_score(p)
            scored.append((score, p, sid))
        return scored


def frame_score(path):
    from PIL import Image
    im = Image.open(path).convert("RGB").resize((160, 90))
    px = list(im.getdata())
    lum = [0.2126 * r + 0.7152 * g + 0.0722 * b for r, g, b in px]
    sat = 0
    for r, g, b in px:
        mxc, mnc = max(r, g, b), min(r, g, b)
        sat += 0 if mxc == 0 else (mxc - mnc) / mxc
    sat /= len(px)
    return statistics.pstdev(lum) + 2 * sat


def crop_center(im, tw, th):
    w, h = im.size
    scale = max(tw / w, th / h)
    nw, nh = int(round(w * scale)), int(round(h * scale))
    im = im.resize((nw, nh))
    left = (nw - tw) // 2
    top = (nh - th) // 2
    return im.crop((left, top, left + tw, top + th))


def draw_title(im, title, font, fs_frac, y_frac):
    from PIL import ImageDraw, ImageFont
    w, h = im.size
    fs = int(w * fs_frac)
    f = ImageFont.truetype(font, fs)
    d = ImageDraw.Draw(im)
    tb = d.textbbox((0, 0), title, font=f)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    x = (w - tw) / 2 - tb[0]
    y = h * y_frac - tb[1]
    color = (255, 252, 245)
    # 轻阴影 + 细描边
    for dx, dy in [(-2, -2), (2, 2), (-2, 2), (2, -2), (0, -2), (0, 2), (-2, 0), (2, 0)]:
        d.text((x + dx, y + dy), title, font=f, fill=(0, 0, 0, 160))
    for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        d.text((x + dx, y + dy), title, font=f, fill=(0, 0, 0, 200))
    d.text((x, y), title, font=f, fill=color)


def load_shots():
    """从 timeline.ts 静态解析分镜表（不依赖 qa.json）"""
    tl = os.path.join(ROOT, "番外MV/逃离童话镇_fable5.22d/源码/src/mv/timeline.ts")
    txt = open(tl, encoding="utf-8").read()
    return [
        {"id": m.group(1), "start": float(m.group(2)), "name": m.group(3)}
        for m in re.finditer(r"\{ id: '([A-Za-z0-9]+)', a: ([\d.]+), name: '([^']*)'", txt)
    ]


def main():
    if not os.path.exists(MP4):
        sys.exit(f"成片不存在: {MP4}")
    shots = load_shots()
    if not shots:
        sys.exit("timeline.ts 里没解析到分镜")
    scored = shot_frames(MP4, shots)
    scored.sort(reverse=True)
    best = scored[0]
    print("最优帧:", best[2], "score=", round(best[0], 4))
    from PIL import Image
    im = Image.open(best[1]).convert("RGB")
    os.makedirs(OUTDIR, exist_ok=True)
    jobs = [
        ("4比3", 1200, 900, 0.075, 0.10),
        ("3比4", 900, 1200, 0.075, 0.10),
    ]
    for tag, tw, th, fsf, yf in jobs:
        c = crop_center(im, tw, th)
        draw_title(c, TITLE, FONT, fsf, yf)
        p = os.path.join(OUTDIR, f"逃离童话镇_fable5.22d_{tag}.png")
        c.save(p, optimize=True)
        print("已生成:", p, c.size)


if __name__ == "__main__":
    main()
