#!/usr/bin/env python3
"""哈吉米（gemini）Q 版重画的确定性后处理：高清母版 -> 项目像素精灵 / 高清动作表。

母版（本目录 *_clean.png）由 2026-12-24 按用户三视图 + 提示词经 Arena
generate_image 生成并绿幕去底（细节与哈希见同目录 README.md）。本脚本只做
可复现的本地加工，不再调用生图：

  python3 build_gemini_sprites.py            # 写回 sprites_data.js / walk_cycle_data.js 的 gemini 格
  python3 build_gemini_sprites.py --sheet    # 另出高清动作表 人物/生成/gemini_q版动作表_高清.png

像素格尺寸与改版前逐格一致（front 88x84、side 61x84 / 56x84、walk 86x84、
头像 64x64），所以 cast_atlas.json 坐标与 682 格总数不变；写回后跑：
  npm run actions && npm run atlas && npm run atlas:check
（actions 从新基础格派生 9 个动作 68 格；atlas 重烘图集 PNG。）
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
    front = Image.open(HERE / "gemini_front_clean.png").convert("RGBA")
    blink = Image.open(HERE / "gemini_front_blink_clean.png").convert("RGBA")
    side = Image.open(HERE / "gemini_side_clean.png").convert("RGBA")
    side_blink = Image.open(HERE / "gemini_side_blink_clean.png").convert("RGBA")
    walk_sheet = Image.open(HERE / "gemini_walk_sheet_clean.png").convert("RGBA")

    sprites = {
        "gemini_front_0": fit_quantize(front, 88, 84),
        "gemini_front_1": fit_quantize(blink, 88, 84),
        "gemini_side_0": fit_quantize(side, 61, 84),
        "gemini_side_1": fit_quantize(side_blink, 56, 84),
        "p_gemini": portrait_quantize(front),
    }
    # 走路：4x2 表格切 8 格，统一尺度；以头部质心 (x,y) 为锚点对齐（x 到画布中心、y 到八帧中位高度），
    # 避免按裁剪框居中 + 脚底对齐时身体逐帧漂移；合成行走表身体逐帧同位，锚点对齐可原样保持。
    # 逐帧直读 walk_frames/（原尺寸，不拼表、不预缩放）；缺帧回退旧行走表
    wf_dir = HERE / "walk_frames"
    if all((wf_dir / f"gemini_walk_{i}.png").exists() for i in range(8)):
        cells = [trim(Image.open(wf_dir / f"gemini_walk_{i}.png").convert("RGBA")) for i in range(8)]
    else:
        W, H = walk_sheet.size
        cells = []
        for r in range(2):
            for c in range(4):
                cells.append(trim(walk_sheet.crop((c * W // 4, r * H // 2, (c + 1) * W // 4, (r + 1) * H // 2))))
    # 各帧生成尺寸不一：按裁剪高度归一到中位高度（原生图只重采样一次，避免拼表+预缩放两道模糊）
    med_h = float(np.median([c.height for c in cells]))
    norm_w = [c.width * med_h / c.height for c in cells]
    s = min((86 - 2) / max(norm_w), (84 - 2) / med_h)
    prep = []
    for cell, cw_norm in zip(cells, norm_w):
        nw, nh = max(1, round(cw_norm * s)), max(1, round(med_h * s))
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
        dx = round(43 - ax)
        dy = max(0, min(round(target_y - ay), 84 - nh))
        canvas = Image.new("RGBA", (86, 84), (0, 0, 0, 0))
        canvas.paste(small, (dx, dy), small)
        a = np.asarray(canvas)
        idx = np.full(a.shape[:2], T, dtype=np.uint8)
        m = a[..., 3] >= 80
        if m.any():
            idx[m] = nearest(a[..., :3][m].astype(np.float32))
        sprites[f"walk_gemini_{i}"] = fill_interior(idx)

    sp_path = SRC / "sprites_data.js"
    sp = sp_path.read_text(encoding="utf-8")
    for key in ("gemini_front_0", "gemini_front_1", "gemini_side_0", "gemini_side_1", "p_gemini"):
        idx = sprites[key]
        sp = replace_entry(sp, key, idx.shape[1], idx.shape[0], encode_rle(idx), quoted=True)
        print(f"{key}: {idx.shape[1]}x{idx.shape[0]}")
    sp_path.write_text(sp, encoding="utf-8")

    wk_path = SRC / "walk_cycle_data.js"
    wk = wk_path.read_text(encoding="utf-8")
    for i in range(8):
        key = f"walk_gemini_{i}"
        idx = sprites[key]
        wk = replace_entry(wk, key, idx.shape[1], idx.shape[0], encode_rle(idx), quoted=False)
        print(f"{key}: {idx.shape[1]}x{idx.shape[0]}")
    wk_path.write_text(wk, encoding="utf-8")
    print("已写回 sprites_data.js（5 格）与 walk_cycle_data.js（8 格）")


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
        self.neckY = self.H * 0.48
        self.hipY = self.H * 0.65

    def warp(self, CW, CH, p):
        # 0.82 高：给 hop 起跳（dy 最大 -15 格）与 surprise 拉伸留头顶余量，格内不裁切
        scale0 = (CH * 0.82) / self.H
        footx, footy = CW / 2, CH * 0.97
        yy, xx = np.mgrid[0:CH, 0:CW].astype(np.float32)
        mx = (xx - footx) / scale0 + self.cx
        my = (yy - footy) / scale0 + self.foot
        k = self.H / 84.0  # bake_actions 的像素参数 -> 母版像素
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
    """与 bake_actions.mjs 中 gemini 的 9 个动作逐帧同参数（k: front/blink/side）。"""
    S = np.sin
    idle = []
    for i, v in enumerate([0, 0, 1, 2, 2, 1, 0, 0]):
        idle.append({"k": "blink" if i == 5 else "front", "headDy": v * 0.6,
                     "bow": v * 0.008, "sy": 1 - v * 0.004})
    lookaround = [{"k": "front"}, {"k": "side"}, {"k": "side", "head": -0.04}, {"k": "front"},
                  {"k": "side", "flip": True}, {"k": "side", "flip": True, "head": 0.04},
                  {"k": "front"}, {"k": "blink"}]
    choose = []
    for i, v in enumerate([0, 0.08, 0.14, 0.14, 0.06, -0.06, -0.14, -0.14, -0.06, 0]):
        choose.append({"k": "blink" if i == 9 else "front", "head": v,
                       "sway": v * 14, "headDy": 2 if i == 9 else 0})
    hop = []
    for p in [{"sy": 0.9, "sx": 1.06}, {"sy": 1.07, "sx": 0.96, "dy": -4},
              {"dy": -11, "sy": 1.03}, {"dy": -15}, {"dy": -12},
              {"dy": -5, "sy": 1.04, "sx": 0.97}, {"sy": 0.9, "sx": 1.07}, {"sy": 0.97, "sx": 1.02}]:
        hop.append({"k": "front", **p})
    hop[3]["k"] = "blink"
    sway = []
    for i in range(8):
        t = i / 8
        sway.append({"k": "front", "sway": 5 * S(t * 2 * np.pi), "head": -0.07 * S(t * 2 * np.pi),
                     "sy": 1 - 0.02 * abs(S(t * 4 * np.pi))})
    spin = [{"k": "front"}, {"k": "front", "sx": 0.62}, {"k": "side"}, {"k": "side", "sx": 0.72},
            {"k": "side", "sx": 0.72, "flip": True}, {"k": "side", "flip": True},
            {"k": "front", "sx": 0.62, "flip": True}, {"k": "front"}]
    nod = [{"k": "blink" if v > 2.5 else "front", "headDy": v, "bow": v * 0.012}
           for v in [0, 1.6, 3, 2, 0.6, 0]]
    surprise = [{"k": "front", **p} for p in
                [{"sy": 0.93, "sx": 1.04}, {"sy": 1.1, "sx": 0.95, "dy": -4}, {"sy": 1.07, "dy": -2},
                 {"sy": 1.04, "dy": -1}, {"sy": 1.03}, {"sy": 1.03}]]
    tilt = [{"k": "blink" if i == 3 else "front", "head": v, "sway": v * 6}
            for i, v in enumerate([0, 0.06, 0.12, 0.16, 0.18, 0.18])]
    return [("idle", idle), ("lookaround", lookaround), ("choose", choose), ("hop", hop),
            ("sway", sway), ("spin", spin), ("nod", nod), ("surprise", surprise), ("tilt", tilt)]


def build_sheet():
    masters = {
        "front": Master(HERE / "gemini_front_clean.png", 0.50),
        "blink": Master(HERE / "gemini_front_blink_clean.png", 0.50),
        "side": Master(HERE / "gemini_side_clean.png", 0.54),
    }
    rows = frame_specs()
    # 走路行：4x2 表格的 8 张侧面母版格
    wf_dir = HERE / "walk_frames"
    if all((wf_dir / f"gemini_walk_{i}.png").exists() for i in range(8)):
        walk_cells = [trim(Image.open(wf_dir / f"gemini_walk_{i}.png").convert("RGBA")) for i in range(8)]
    else:
        walk_sheet = Image.open(HERE / "gemini_walk_sheet_clean.png").convert("RGBA")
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

    out = ROOT / "人物" / "生成" / "gemini_q版动作表_高清.png"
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
