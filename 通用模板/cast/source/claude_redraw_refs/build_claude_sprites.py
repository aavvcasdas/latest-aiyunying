#!/usr/bin/env python3
"""小克（claude）Q 版重画的确定性后处理：高清母版 -> 项目像素精灵 / 高清动作表。

母版（本目录 *_clean.png）由 2026-12-24 按用户橙发三视图 + 提示词经 Arena
generate_image 生成并绿幕去底（正面 / 闭眼正面 / 侧面 / 闭眼侧面 / 行走表 /
dizzy 头像共 6 张；细节与哈希见同目录 README.md）。石化版 petri 底稿由正面
母版同像素去色派生（旧 petri 格即同姿态灰版）。本脚本只做可复现的本地加工：

  python3 build_claude_sprites.py            # 写回 sprites_data.js / walk_cycle_data.js 的 claude 格
  python3 build_claude_sprites.py --sheet    # 另出高清动作表 人物/生成/claude_q版动作表_高清.png

像素格尺寸与改版前逐格一致（front_0 85x90、front_1 86x90、side_0/1 62x90、
claude_petri 85x90、claude_big_petri 139x148、walk_claude_0-7 92x90、
p_claude_neutral / p_claude_dizzy / p_claude_petri 64x64），所以
cast_atlas.json 坐标与 682 格总数不变；写回后跑：
  npm run actions && npm run atlas && npm run atlas:check
（actions 从新基础格派生 10 个动作 70 格；atlas 重烘图集 PNG。）
"""
import argparse
import base64
import re
import sys
from collections import Counter, deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
SRC = HERE.parent
T = 255


def load_palette():
    sprites_txt = (SRC / "sprites_data.js").read_text(encoding="utf-8")
    char_hex = re.findall(r"#([0-9a-fA-F]{6})",
                           re.search(r"CHAR_HEX = \[(.*?)\];", sprites_txt, re.S).group(1))
    px_txt = (SRC / "px.js").read_text(encoding="utf-8")
    hex48 = re.findall(r"#([0-9a-fA-F]{6})",
                       px_txt.split("const HEX = [")[1].split("...CHAR_HEX")[0])
    pal = np.array([[int(h[i:i + 2], 16) for i in (0, 2, 4)] for h in hex48 + char_hex],
                   dtype=np.float32)
    assert pal.shape == (248, 3), pal.shape
    return pal


PAL = load_palette()
WGT = np.array([0.3, 0.59, 0.11], dtype=np.float32)  # 与 px.js nearestIdx 同权重


def nearest(rgb):
    flat = rgb.reshape(-1, 3).astype(np.float32)
    out = np.empty(len(flat), dtype=np.uint8)
    for i in range(0, len(flat), 8192):
        c = flat[i:i + 8192]
        d = ((c[:, None, :] - PAL[None]) ** 2 * WGT).sum(axis=2)
        out[i:i + 8192] = np.argmin(d, axis=1)
    return out.reshape(rgb.shape[:-1])


def encode_rle(idx):
    """与 motion_core.mjs encodeRLE / sprites_data.js 解码完全一致。"""
    flat = idx.reshape(-1).tolist()
    out = bytearray()
    i = 0
    while i < len(flat):
        n = 1
        while i + n < len(flat) and flat[i + n] == flat[i] and n < 255:
            n += 1
        if n >= 3:
            out += bytes([254, n, flat[i]])
            i += n
        else:
            out.append(flat[i])
            i += 1
    return base64.b64encode(bytes(out)).decode()


def trim(im):
    return im.crop(im.getchannel("A").point(lambda v: 255 if v > 10 else 0).getbbox())


def fill_interior(idx):
    """填掉不与边框连通的透明小洞（发卷夹缝在小尺寸下会变成黑斑）。"""
    h, w = idx.shape
    trans = idx == T
    seen = np.zeros_like(trans)
    dq = deque()
    for x in range(w):
        for y in (0, h - 1):
            if trans[y, x] and not seen[y, x]:
                seen[y, x] = True
                dq.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if trans[y, x] and not seen[y, x]:
                seen[y, x] = True
                dq.append((y, x))
    while dq:
        y, x = dq.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and trans[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True
                dq.append((ny, nx))
    remaining = trans & ~seen
    out = idx.copy()
    while remaining.any():
        fills = {}
        ys, xs = np.where(remaining)
        for y, x in zip(ys.tolist(), xs.tolist()):
            neigh = [int(out[ny, nx]) for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1))
                     for ny, nx in [(y + dy, x + dx)]
                     if 0 <= ny < h and 0 <= nx < w and out[ny, nx] != T]
            if neigh:
                fills[(y, x)] = Counter(neigh).most_common(1)[0][0]
        if not fills:
            break
        for (y, x), v in fills.items():
            out[y, x] = v
            remaining[y, x] = False
    return out


def fit_quantize(im, W, H, fill=True):
    """高清母版按比例塞进 WxH：先在源图尺度轻模糊掉发丝级细节，再 BOX 缩放
    （预乘 alpha），最后量化到 px.js 的 248 色。"""
    bw, bh = im.size
    s = min((W - 2) / bw, (H - 2) / bh)
    nw, nh = max(1, round(bw * s)), max(1, round(bh * s))
    radius = max(1.2, (bw / nw) / 3.0)
    src = im.convert("RGBa").filter(ImageFilter.GaussianBlur(radius))
    small = src.resize((nw, nh), Image.BOX).convert("RGBA")
    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    canvas.alpha_composite(small, ((W - nw) // 2, H - 1 - nh))
    a = np.asarray(canvas)
    idx = np.full(a.shape[:2], T, dtype=np.uint8)
    m = a[..., 3] >= 80
    if m.any():
        idx[m] = nearest(a[..., :3][m].astype(np.float32))
    return fill_interior(idx) if fill else idx


def portrait_quantize(front):
    bw, bh = front.size
    side = int(bw * 0.94)
    cx = bw // 2
    crop = front.crop((max(0, cx - side // 2), 0, min(bw, cx - side // 2 + side), side))
    radius = max(1.0, (crop.size[0] / 64) / 3.0)
    small = crop.convert("RGBa").filter(ImageFilter.GaussianBlur(radius)) \
        .resize((64, 64), Image.BOX).convert("RGBA")
    a = np.asarray(small)
    idx = np.full(a.shape[:2], T, dtype=np.uint8)
    m = a[..., 3] >= 80
    if m.any():
        idx[m] = nearest(a[..., :3][m].astype(np.float32))
    return idx


def dizzy_quantize(im):
    """dizzy 头像母版是横构图头肩像：取以脸为中心、顶对齐的正方形裁 64x64。"""
    bw, bh = im.size
    side = int(bh * 0.99)
    cx = int(bw * 0.47)
    x0 = min(max(0, cx - side // 2), bw - side)
    crop = im.crop((x0, 0, x0 + side, side))
    radius = max(1.0, (crop.size[0] / 64) / 3.0)
    small = crop.convert("RGBa").filter(ImageFilter.GaussianBlur(radius)) \
        .resize((64, 64), Image.BOX).convert("RGBA")
    a = np.asarray(small)
    idx = np.full(a.shape[:2], T, dtype=np.uint8)
    m = a[..., 3] >= 80
    if m.any():
        idx[m] = nearest(a[..., :3][m].astype(np.float32))
    return idx


def replace_entry(text, key, w, h, b64, quoted):
    if quoted:
        pat = re.compile(r'"' + re.escape(key) + r'":\[\d+,\d+,"[^"]*"\]')
        new = f'"{key}":[{w},{h},"{b64}"]'
    else:
        pat = re.compile(re.escape(key) + r"\s*:\s*\[\s*\d+\s*,\s*\d+\s*,\s*'[^']*'\s*\]")
        new = f"{key}: [{w}, {h}, '{b64}']"
    text2, n = pat.subn(new, text, count=1)
    assert n == 1, f"{key}: 替换 {n} 处"
    return text2


def build_pixels():
    front = Image.open(HERE / "claude_front_clean.png").convert("RGBA")
    blink = Image.open(HERE / "claude_front_blink_clean.png").convert("RGBA")
    side = Image.open(HERE / "claude_side_clean.png").convert("RGBA")
    side_blink = Image.open(HERE / "claude_side_blink_clean.png").convert("RGBA")
    petri = Image.open(HERE / "claude_petri_clean.png").convert("RGBA")
    dizzy = Image.open(HERE / "claude_dizzy_clean.png").convert("RGBA")
    walk_sheet = Image.open(HERE / "claude_walk_sheet_clean.png").convert("RGBA")

    sprites = {
        "claude_front_0": fit_quantize(front, 85, 90),
        "claude_front_1": fit_quantize(blink, 86, 90),
        "claude_side_0": fit_quantize(side, 62, 90),
        "claude_side_1": fit_quantize(side_blink, 62, 90),
        "claude_petri": fit_quantize(petri, 85, 90),
        "claude_big_petri": fit_quantize(petri, 139, 148),
        "p_claude_neutral": portrait_quantize(front),
        "p_claude_dizzy": dizzy_quantize(dizzy),
        "p_claude_petri": portrait_quantize(petri),
    }
    # 走路：4x2 表格切 8 格，统一尺度；以头部质心 (x,y) 为锚点对齐（x 到画布中心、y 到八帧中位高度），
    # 避免按裁剪框居中 + 脚底对齐时身体逐帧漂移；合成行走表身体逐帧同位，锚点对齐可原样保持。
    W, H = walk_sheet.size
    cells = []
    for r in range(2):
        for c in range(4):
            cells.append(trim(walk_sheet.crop((c * W // 4, r * H // 2, (c + 1) * W // 4, (r + 1) * H // 2))))
    maxbw = max(c.width for c in cells)
    maxbh = max(c.height for c in cells)
    s = min((92 - 2) / maxbw, (90 - 2) / maxbh)
    prep = []
    for cell in cells:
        nw, nh = max(1, round(cell.width * s)), max(1, round(cell.height * s))
        radius = max(1.2, (cell.width / nw) / 3.0)
        small = cell.convert("RGBa").filter(ImageFilter.GaussianBlur(radius)) \
            .resize((nw, nh), Image.BOX).convert("RGBA")
        ca = np.asarray(cell)[:, :, 3].astype(np.float32)
        band = ca[:max(1, int(cell.height * 0.28)), :]
        ys, xs = np.mgrid[0:band.shape[0], 0:band.shape[1]]
        denom = band.sum()
        ax = float((band * xs).sum() / denom) * (nw / cell.width) if denom > 0 else nw / 2
        ay = float((band * ys).sum() / denom) * (nh / cell.height) if denom > 0 else nh * 0.14
        prep.append((small, nw, nh, ax, ay))
    target_y = float(np.median([p[4] for p in prep]))
    for i, (small, nw, nh, ax, ay) in enumerate(prep):
        dx = round(46 - ax)
        dy = max(0, min(round(target_y - ay), 90 - nh))
        canvas = Image.new("RGBA", (92, 90), (0, 0, 0, 0))
        canvas.paste(small, (dx, dy), small)
        a = np.asarray(canvas)
        idx = np.full(a.shape[:2], T, dtype=np.uint8)
        m = a[..., 3] >= 80
        if m.any():
            idx[m] = nearest(a[..., :3][m].astype(np.float32))
        sprites[f"walk_claude_{i}"] = fill_interior(idx)

    sp_path = SRC / "sprites_data.js"
    sp = sp_path.read_text(encoding="utf-8")
    for key in ("claude_front_0", "claude_front_1", "claude_side_0", "claude_side_1",
                "claude_petri", "claude_big_petri",
                "p_claude_neutral", "p_claude_dizzy", "p_claude_petri"):
        idx = sprites[key]
        sp = replace_entry(sp, key, idx.shape[1], idx.shape[0], encode_rle(idx), quoted=True)
        print(f"{key}: {idx.shape[1]}x{idx.shape[0]}")
    sp_path.write_text(sp, encoding="utf-8")

    wk_path = SRC / "walk_cycle_data.js"
    wk = wk_path.read_text(encoding="utf-8")
    for i in range(8):
        key = f"walk_claude_{i}"
        idx = sprites[key]
        wk = replace_entry(wk, key, idx.shape[1], idx.shape[0], encode_rle(idx), quoted=False)
        print(f"{key}: {idx.shape[1]}x{idx.shape[0]}")
    wk_path.write_text(wk, encoding="utf-8")
    print("已写回 sprites_data.js（9 格）与 walk_cycle_data.js（8 格）")


# ---------------- 高清动作表（连续变形，不降采样到像素格） ----------------

def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def bilinear_premult(pre, mx, my):
    H, W = pre.shape[:2]
    x0 = np.floor(mx).astype(np.int32)
    y0 = np.floor(my).astype(np.int32)
    fx = (mx - x0).astype(np.float32)
    fy = (my - y0).astype(np.float32)
    out = np.zeros(mx.shape + (4,), dtype=np.float32)
    for dy in (0, 1):
        for dx in (0, 1):
            xi = x0 + dx
            yi = y0 + dy
            wgt = ((fx if dx else 1 - fx) * (fy if dy else 1 - fy))[..., None]
            valid = (xi >= 0) & (xi < W) & (yi >= 0) & (yi < H)
            xi_c = np.clip(xi, 0, W - 1)
            yi_c = np.clip(yi, 0, H - 1)
            out += pre[yi_c, xi_c] * wgt * valid[..., None]
    return out


class Master:
    def __init__(self, path, cx_frac):
        im = Image.open(path).convert("RGBA")
        a = np.asarray(im).astype(np.float32)
        self.pre = a.copy()
        self.pre[..., :3] *= (a[..., 3:4] / 255.0)
        self.W, self.H = im.size
        self.cx = self.W * cx_frac
        self.foot = float(self.H)
        self.neckY = self.H * 0.50
        self.hipY = self.H * 0.68

    def warp(self, CW, CH, p):
        # 0.82 高：给 hop 起跳（dy 最大 -15 格）与 surprise 拉伸留头顶余量，格内不裁切
        scale0 = (CH * 0.82) / self.H
        footx, footy = CW / 2, CH * 0.97
        yy, xx = np.mgrid[0:CH, 0:CW].astype(np.float32)
        mx = (xx - footx) / scale0 + self.cx
        my = (yy - footy) / scale0 + self.foot
        k = self.H / 90.0  # bake_actions 的像素参数 -> 母版像素（claude 格高 90）
        if p.get("flip"):
            mx = 2 * self.cx - mx
        mx -= p.get("dx", 0) * k
        my -= p.get("dy", 0) * k
        sx, sy = p.get("sx", 1), p.get("sy", 1)
        mx = self.cx + (mx - self.cx) / sx
        my = self.foot - (self.foot - my) / sy
        sway = p.get("sway", 0)
        if sway:
            hgt = np.maximum(0, (self.foot - my) / self.H)
            mx -= sway * k * np.power(hgt, 1.35)
        bow = p.get("bow", 0)
        if bow:
            torso = self.hipY - self.neckY
            neck2 = self.hipY - torso * (1 - bow)
            above = my < self.hipY
            my2 = np.where(my >= neck2, self.hipY - (self.hipY - my) / (1 - bow),
                           my + (self.neckY - neck2))
            my = np.where(above, my2, my)
        soft = self.H * 0.12
        hw = smooth(self.neckY + soft, self.neckY - soft * 0.5, my)
        mx -= p.get("headDx", 0) * k * hw
        my -= p.get("headDy", 0) * k * hw
        head = p.get("head", 0)
        if head:
            a = -head * hw
            c, sn = np.cos(a), np.sin(a)
            rx, ry = mx - self.cx, my - self.neckY
            mx = self.cx + rx * c - ry * sn
            my = self.neckY + rx * sn + ry * c
        sampled = bilinear_premult(self.pre, mx, my)
        alpha = sampled[..., 3]
        rgb = np.zeros_like(sampled[..., :3])
        nz = alpha > 0.5
        rgb[nz] = sampled[..., :3][nz] * (255.0 / alpha[nz][:, None])
        rgba = np.dstack([np.clip(rgb, 0, 255), np.clip(alpha, 0, 255)]).astype(np.uint8)
        return Image.fromarray(rgba, "RGBA")


def frame_specs():
    """与 bake_actions.mjs 中 claude 的 10 个动作逐帧同参数（k: front/blink/side/petri）。"""
    S = np.sin
    idle = []
    for i, v in enumerate([0, 0, 1, 2, 2, 1, 0, 0]):
        idle.append({"k": "blink" if i == 5 else "front", "headDy": v * 0.6,
                     "bow": v * 0.008, "sy": 1 - v * 0.004})
    curtsy = [{"k": "blink" if v > 0.1 else "front", "bow": v * 1.5, "headDy": v * 3,
               "sy": 1 - v * 0.35, "sx": 1 + v * 0.15}
              for v in [0, 0.05, 0.1, 0.14, 0.14, 0.1, 0.04, 0]]
    read = [{"k": "blink" if i == 3 else "front", "headDy": v, "bow": 0.03, "head": 0.04}
            for i, v in enumerate([2, 2.4, 2.8, 2.4, 2, 2])]
    tilt = [{"k": "blink" if i == 3 else "front", "head": v, "sway": v * 6}
            for i, v in enumerate([0, 0.06, 0.12, 0.16, 0.18, 0.18])]
    nod = [{"k": "blink" if v > 2.5 else "front", "headDy": v, "bow": v * 0.012}
           for v in [0, 1.6, 3, 2, 0.6, 0]]
    shake = [{"k": "front", "headDx": v, "head": -v * 0.012}
             for v in [0, -2, -3, -1, 1.5, 3, 2, 0]]
    petri = [{"k": "front"}, {"k": "front", "dx": 1}, {"k": "front", "dx": -1},
             {"k": "petri", "sy": 1.02}, {"k": "petri"}, {"k": "petri"}]
    lookaround = [{"k": "front"}, {"k": "side"}, {"k": "side", "head": -0.04}, {"k": "front"},
                  {"k": "side", "flip": True}, {"k": "side", "flip": True, "head": 0.04},
                  {"k": "front"}, {"k": "blink"}]
    sad = [{"k": "blink" if i >= 4 else "front", "headDy": v * 3, "bow": v * 0.05,
            "sy": 1 - v * 0.02, "head": v * 0.05}
           for i, v in enumerate([0, 0.3, 0.6, 0.85, 1, 1])]
    hop = []
    for p in [{"sy": 0.9, "sx": 1.06}, {"sy": 1.07, "sx": 0.96, "dy": -4},
              {"dy": -11, "sy": 1.03}, {"dy": -15}, {"dy": -12},
              {"dy": -5, "sy": 1.04, "sx": 0.97}, {"sy": 0.9, "sx": 1.07}, {"sy": 0.97, "sx": 1.02}]:
        hop.append({"k": "front", **p})
    hop[3]["k"] = "blink"
    return [("idle", idle), ("curtsy", curtsy), ("read", read), ("tilt", tilt),
            ("nod", nod), ("shake", shake), ("petri", petri),
            ("lookaround", lookaround), ("sad", sad), ("hop", hop)]


def build_sheet():
    masters = {
        "front": Master(HERE / "claude_front_clean.png", 0.50),
        "blink": Master(HERE / "claude_front_blink_clean.png", 0.50),
        "side": Master(HERE / "claude_side_clean.png", 0.50),
        "petri": Master(HERE / "claude_petri_clean.png", 0.50),
    }
    rows = frame_specs()
    # 走路行：4x2 表格的 8 张侧面母版格
    walk_sheet = Image.open(HERE / "claude_walk_sheet_clean.png").convert("RGBA")
    W, H = walk_sheet.size
    walk_cells = []
    for r in range(2):
        for c in range(4):
            walk_cells.append(trim(walk_sheet.crop((c * W // 4, r * H // 2, (c + 1) * W // 4, (r + 1) * H // 2))))

    CW, CH, COLS = 256, 288, 10
    nrows = len(rows) + 1
    sheet = Image.new("RGBA", (COLS * CW, nrows * CH), (0, 0, 0, 0))
    for ri, (name, frames) in enumerate(rows):
        for ci, p in enumerate(frames):
            cell = masters[p["k"]].warp(CW, CH, p)
            sheet.alpha_composite(cell, (ci * CW, ri * CH))
        print(f"row {ri} {name}: {len(frames)} frames")
    ri = len(rows)
    for ci, cell_im in enumerate(walk_cells):
        bw, bh = cell_im.size
        s = min((CW - 8) / bw, (CH - 8) / bh)
        small = cell_im.resize((round(bw * s), round(bh * s)), Image.LANCZOS)
        sheet.alpha_composite(small, (ci * CW + (CW - small.width) // 2, ri * CH + CH - 4 - small.height))
    print(f"row {ri} walk: {len(walk_cells)} frames")

    out = ROOT / "人物" / "生成" / "claude_q版动作表_高清.png"
    sheet.save(out)
    print(f"已写 {out} {sheet.size}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--sheet", action="store_true", help="只出高清动作表，不改精灵数据")
    args = ap.parse_args()
    if args.sheet:
        build_sheet()
    else:
        build_pixels()
