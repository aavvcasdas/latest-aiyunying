#!/usr/bin/env python3
"""龙娘（gpt）Q 版重画的确定性后处理：高清母版 -> 项目像素精灵 / 高清动作表。

母版（本目录 *_clean.png）由 2026-12-24 按用户白发紫角三视图 + 提示词经 Arena
generate_image 生成并绿幕去底（正面睁眼微露口水 / 闭眼 / 生气红眼 / 施法两帧 /
侧面飞行两帧 / haughty 表情共 8 张；细节与哈希见同目录 README.md）。
本脚本只做可复现的本地加工，不再调用生图：

  python3 build_gpt_sprites.py            # 写回 sprites_data.js 的 gpt 格（无行走帧，龙娘悬浮/飞行）
  python3 build_gpt_sprites.py --sheet    # 另出高清动作表 人物/生成/gpt_q版动作表_高清.png

像素格尺寸与改版前逐格一致（boss_idle/blink/rage 132x176、boss_cast0 137x176、
boss_cast1 127x176、fly_0 69x96、fly_1 64x96、p_gpt_neutral/haughty/rage 64x64），
所以 cast_atlas.json 坐标与 682 格总数不变；写回后跑：
  npm run actions && npm run atlas && npm run atlas:check
（actions 从新基础格派生 9 个动作：float/hover/cast/rage/nod/tilt/bow/surprise/shake。）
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
    L = lambda n: Image.open(HERE / f"gpt_{n}_clean.png").convert("RGBA")
    front, blink, rage = L("front"), L("blink"), L("rage")
    cast0, cast1 = L("cast0"), L("cast1")
    fly0, fly1, haughty = L("fly0"), L("fly1"), L("haughty")

    sprites = {
        "gpt_boss_idle": fit_quantize(front, 132, 176),
        "gpt_boss_blink": fit_quantize(blink, 132, 176),
        "gpt_boss_rage": fit_quantize(rage, 132, 176),
        "gpt_boss_cast0": fit_quantize(cast0, 137, 176),
        "gpt_boss_cast1": fit_quantize(cast1, 127, 176),
        "gpt_fly_0": fit_quantize(fly0, 69, 96),
        "gpt_fly_1": fit_quantize(fly1, 64, 96),
        "p_gpt_neutral": portrait_quantize(front),
        "p_gpt_haughty": portrait_quantize(haughty),
        "p_gpt_rage": portrait_quantize(rage),
    }
    sp_path = SRC / "sprites_data.js"
    sp = sp_path.read_text(encoding="utf-8")
    for key, idx in sprites.items():
        sp = replace_entry(sp, key, idx.shape[1], idx.shape[0], encode_rle(idx), quoted=True)
        print(f"{key}: {idx.shape[1]}x{idx.shape[0]}")
    sp_path.write_text(sp, encoding="utf-8")
    print("已写回 sprites_data.js（10 格；gpt 无行走帧）")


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
    def __init__(self, path, cx_frac, px_h=176):
        self.px_h = px_h
        im = Image.open(path).convert("RGBA")
        a = np.asarray(im).astype(np.float32)
        self.pre = a.copy()
        self.pre[..., :3] *= (a[..., 3:4] / 255.0)
        self.W, self.H = im.size
        self.cx = self.W * cx_frac
        self.foot = float(self.H)
        self.neckY = self.H * 0.42
        self.hipY = self.H * 0.62

    def warp(self, CW, CH, p):
        # 0.82 高：给 hop 起跳（dy 最大 -15 格）与 surprise 拉伸留头顶余量，格内不裁切
        scale0 = (CH * 0.82) / self.H
        footx, footy = CW / 2, CH * 0.97
        yy, xx = np.mgrid[0:CH, 0:CW].astype(np.float32)
        mx = (xx - footx) / scale0 + self.cx
        my = (yy - footy) / scale0 + self.foot
        k = self.H / self.px_h  # bake_actions 的像素参数 -> 母版像素（按该母版对应像素格高）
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
        lean = p.get("lean", 0)
        if lean:
            lw = smooth(self.hipY + self.H * 0.05, self.hipY - self.H * 0.10, my)
            a = -lean * lw
            c, sn = np.cos(a), np.sin(a)
            rx, ry = mx - self.cx, my - self.hipY
            mx = self.cx + rx * c - ry * sn
            my = self.hipY + rx * sn + ry * c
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
    """与 bake_actions.mjs 中 gpt 的 9 个动作逐帧同参数（k: front/blink/rage/cast/fly0/fly1）。"""
    S = np.sin
    def rep(n, f):
        return [f(i, i / n) for i in range(n)]
    float_ = rep(8, lambda i, t: {"k": "blink" if i == 5 else "front",
                                  "dy": -4 - 3 * S(t * 2 * np.pi), "sway": 1.5 * S(t * 2 * np.pi + 1)})
    hover = rep(8, lambda i, t: {"k": f"fly{i % 2}", "dy": -3 - 3 * S(t * 2 * np.pi),
                                 "head": 0.03 * S(t * 2 * np.pi)})
    cast = rep(8, lambda i, t: {"k": "cast", "dy": -round(2.5 * abs(S(t * 2 * np.pi))),
                                "sy": 1 + 0.02 * S(t * 4 * np.pi), "lean": 0.03 * S(t * 2 * np.pi),
                                "head": -0.02 * S(t * 2 * np.pi)})
    rage = [{"k": "rage", "dx": v * 0.7, "sy": 1.03, "sway": v * 0.8}
            for v in [2, -2, 1.5, -1.5, 2, -2]]
    nod = [{"k": "blink" if v > 2.5 else "front", "headDy": v, "bow": v * 0.012}
           for v in [0, 1.6, 3, 2, 0.6, 0]]
    tilt = [{"k": "blink" if i == 3 else "front", "head": v, "sway": v * 6}
            for i, v in enumerate([0, 0.06, 0.12, 0.16, 0.18, 0.18])]
    bow = [{"k": "blink" if v > 0.15 else "front", "bow": v * 1.6, "headDy": v * 4}
           for v in [0, 0.06, 0.12, 0.17, 0.2, 0.2, 0.12, 0.04]]
    surprise = [{"k": "front", **p} for p in
                [{"sy": 0.93, "sx": 1.04}, {"sy": 1.1, "sx": 0.95, "dy": -4}, {"sy": 1.07, "dy": -2},
                 {"sy": 1.04, "dy": -1}, {"sy": 1.03}, {"sy": 1.03}]]
    shake = [{"k": "front", "headDx": v, "head": -v * 0.012}
             for v in [0, -2, -3, -1, 1.5, 3, 2, 0]]
    return [("float", float_), ("hover", hover), ("cast", cast), ("rage", rage),
            ("nod", nod), ("tilt", tilt), ("bow", bow), ("surprise", surprise), ("shake", shake)]


def build_sheet():
    masters = {
        "front": Master(HERE / "gpt_front_clean.png", 0.50, px_h=176),
        "blink": Master(HERE / "gpt_blink_clean.png", 0.50, px_h=176),
        "rage": Master(HERE / "gpt_rage_clean.png", 0.50, px_h=176),
        "cast": Master(HERE / "gpt_cast0_clean.png", 0.50, px_h=176),
        "fly0": Master(HERE / "gpt_fly0_clean.png", 0.50, px_h=96),
        "fly1": Master(HERE / "gpt_fly1_clean.png", 0.50, px_h=96),
    }
    rows = frame_specs()
    CW, CH, COLS = 256, 288, 10
    sheet = Image.new("RGBA", (COLS * CW, len(rows) * CH), (0, 0, 0, 0))
    for ri, (name, frames) in enumerate(rows):
        for ci, p in enumerate(frames):
            cell = masters[p["k"]].warp(CW, CH, p)
            sheet.alpha_composite(cell, (ci * CW, ri * CH))
        print(f"row {ri} {name}: {len(frames)} frames")
    out = ROOT / "人物" / "生成" / "gpt_q版动作表_高清.png"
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
