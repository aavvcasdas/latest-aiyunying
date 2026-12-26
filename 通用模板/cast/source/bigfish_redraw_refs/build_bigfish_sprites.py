#!/usr/bin/env python3
"""大肥鱼（bigfish，伪装成小克的另一个形态）Q 版确定性后处理：高清母版 -> 项目像素精灵 / 高清动作表。

形象来源：投稿人「肥鱼出没」中转站小肥鱼三视图（`bigfish_3view_ref.png`，橘发、狐耳、
白色连帽卫衣 + Claude 工牌、橘棕百褶裙）。尾巴参照本鲸 Q 版短粗鲸尾
（`whale_q_tail_ref.png`）：藏在身后只露下半截，根部是 Claude 的橘色、平滑渐变到
深藏青分叉鳍尖、整体偏蓝，是「没藏好」的呆萌感——人物本身颜色不褪，只有尾巴这样。
母版（本目录 *_clean.png）由 2026-12-24 经 Arena generate_image 多轮迭代后绿幕去底
（正面 / 闭眼 / 挥手 / 递出 / 侧面 / 行走表共 6 张；细节与哈希见同目录 README.md）。
本形态是本鲸的伪装变身，单独成角色名册（bigfish），与本鲸本体并存；动作清单与本鲸同为
13 个（idle/wave/point/eat/hop/nod/shake/bow/sway/surprise/sad/spin/shiver）+ 行走 8 帧。

  python3 build_bigfish_sprites.py            # 替换/追加写回 sprites_data.js / walk_cycle_data.js + 图集新格
  python3 build_bigfish_sprites.py --sheet    # 另出高清动作表 人物/生成/bigfish_q版动作表_高清.png

写回后跑：npm run actions && npm run atlas && npm run atlas:check
（actions 从新基础格派生 13 个动作；图集旧格坐标不变，新格排在图集底部。）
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


KEEP_SIZES = [
    ("bigfish_idle", 78, 88), ("bigfish_blink", 78, 88), ("bigfish_wave", 78, 88),
    ("bigfish_point", 77, 88),
    ("bigfish_big_idle", 131, 148), ("bigfish_big_blink", 131, 148),
    ("bigfish_big_wave", 131, 148), ("bigfish_big_point", 130, 148),
    ("p_bigfish", 64, 64),
] + [(f"walk_bigfish_{i}", 90, 88) for i in range(8)]


def append_entries(text, items, quoted=True):
    """往 sprites_data.js 的 RAW_SPRITES 对象末尾追加新键（对象只有一行，找 `"]};` 收尾处）。"""
    idx = text.rfind('"]};')
    assert idx > 0
    ins = "".join(f',"{k}":[{idx2.shape[1]},{idx2.shape[0]},"{encode_rle(idx2)}"]' for k, idx2 in items)
    return text[:idx + 2] + ins + text[idx + 2:]


def upsert_entries(text, items):
    """已有键替换（母版重做后重跑用）、新键追加到 RAW_SPRITES 对象末尾。"""
    for k, idx2 in items:
        entry = f'"{k}":[{idx2.shape[1]},{idx2.shape[0]},"{encode_rle(idx2)}"]'
        pat = re.compile(r'"' + re.escape(k) + r'":\[\d+,\d+,"[^"]*"\]')
        if pat.search(text):
            text, n = pat.subn(entry, text, count=1)
            assert n == 1, f"{k}: 替换 {n} 处"
        else:
            text = append_entries(text, [(k, idx2)])
    return text


def build_pixels():
    L = lambda n: Image.open(HERE / f"bigfish_{n}_clean.png").convert("RGBA")
    front, blink, wave, point, side = L("front"), L("blink"), L("wave"), L("point"), L("side")
    walk_sheet = L("walk_sheet")

    sprites = {
        "bigfish_idle": fit_quantize(front, 78, 88),
        "bigfish_blink": fit_quantize(blink, 78, 88),
        "bigfish_wave": fit_quantize(wave, 78, 88),
        "bigfish_point": fit_quantize(point, 77, 88),
        "bigfish_side": fit_quantize(side, 78, 88),
        "bigfish_big_idle": fit_quantize(front, 131, 148),
        "bigfish_big_blink": fit_quantize(blink, 131, 148),
        "bigfish_big_wave": fit_quantize(wave, 131, 148),
        "bigfish_big_point": fit_quantize(point, 130, 148),
        "p_bigfish": portrait_quantize(front),
    }
    # 行走：2x4 表格切 8 格，统一尺度；以头部质心 (x,y) 为锚点对齐（x 到画布中心、y 到八帧中位高度），
    # 避免按裁剪框居中 + 脚底对齐时身体逐帧漂移；合成行走表身体逐帧同位，锚点对齐可原样保持。
    # 逐帧直读 walk_frames/（原尺寸，不拼表、不预缩放）；缺帧回退旧行走表
    wf_dir = HERE / "walk_frames"
    if all((wf_dir / f"bigfish_walk_{i}.png").exists() for i in range(8)):
        cells = [trim(Image.open(wf_dir / f"bigfish_walk_{i}.png").convert("RGBA")) for i in range(8)]
    else:
        W, H = walk_sheet.size
        cells = []
        for r in range(2):
            for c in range(4):
                cells.append(trim(walk_sheet.crop((c * W // 4, r * H // 2, (c + 1) * W // 4, (r + 1) * H // 2))))
    # 各帧生成尺寸不一：按头部宽度中位定标、同一缩放作用于八帧（原生图只重采样一次，避免拼表+预缩放两道模糊）。
    # 不再按裁剪高度逐帧拉齐——那会把 passing 帧（裁剪高）放大、stride 帧缩小，造成身体一帧大一帧小脉冲。
    def _head_w(c):
        a = np.asarray(c)[:, :, 3]
        band = a[:max(1, int(c.height * 0.30)), :]
        cols = np.where(band.max(axis=0) > 10)[0]
        return float(cols[-1] - cols[0] + 1) if len(cols) else float(c.width)
    hws = [_head_w(c) for c in cells]
    med_hw = float(np.median(hws))
    s = min((90 - 2) / max(c.width / hw for c, hw in zip(cells, hws)), (88 - 2) / max(c.height / hw for c, hw in zip(cells, hws)))
    prep = []
    for cell, hw in zip(cells, hws):
        nw, nh = max(1, round(cell.width / hw * s)), max(1, round(cell.height / hw * s))
        radius = max(1.2, (cell.width / nw) / 3.0)
        small = cell.convert("RGBa").filter(ImageFilter.GaussianBlur(radius)) \
            .resize((nw, nh), Image.BOX).convert("RGBA")
        ca = np.asarray(cell)[:, :, 3].astype(np.float32)
        band = ca[:max(1, int(cell.height * 0.30)), :]
        ys, xs = np.mgrid[0:band.shape[0], 0:band.shape[1]]
        denom = band.sum()
        ax = float((band * xs).sum() / denom) * (nw / cell.width) if denom > 0 else nw / 2
        ay = float((band * ys).sum() / denom) * (nh / cell.height) if denom > 0 else nh * 0.15
        prep.append((small, nw, nh, ax, ay))
    print(f"walk anchor: head_w med={med_hw:.0f}px s={s:.3f} ax={[round(p[3],1) for p in prep]} ay={[round(p[4],1) for p in prep]}")
    target_y = float(np.median([p[4] for p in prep]))
    walk_idx = {}
    for i, (small, nw, nh, ax, ay) in enumerate(prep):
        dx = round(45 - ax)
        dy = max(0, min(round(target_y - ay), 88 - nh))
        canvas = Image.new("RGBA", (90, 88), (0, 0, 0, 0))
        canvas.paste(small, (dx, dy), small)
        a = np.asarray(canvas)
        idx = np.full(a.shape[:2], T, dtype=np.uint8)
        m = a[..., 3] >= 80
        if m.any():
            idx[m] = nearest(a[..., :3][m].astype(np.float32))
        walk_idx[f"walk_bigfish_{i}"] = fill_interior(idx)

    sp_path = SRC / "sprites_data.js"
    sp = sp_path.read_text(encoding="utf-8")
    sp = upsert_entries(sp, list(sprites.items()))
    sp_path.write_text(sp, encoding="utf-8")
    for k, v in sprites.items():
        print(f"{k}: {v.shape[1]}x{v.shape[0]}")

    wk_path = SRC / "walk_cycle_data.js"
    wk = wk_path.read_text(encoding="utf-8")
    for k, v in walk_idx.items():
        entry = f"{k}: [90, 88, '{encode_rle(v)}']"
        pat = re.compile(re.escape(k) + r": \[90, 88, '[^']*'\]")
        if pat.search(wk):
            wk, n = pat.subn(entry, wk, count=1)
            assert n == 1, f"{k}: 替换 {n} 处"
        else:
            end = wk.index("\n});")
            wk = wk[:end + 1] + f"  {entry},\n" + wk[end + 1:]
    wk_path.write_text(wk, encoding="utf-8")
    print(f"已替换/追加 sprites_data.js {len(sprites)} 格、walk_cycle_data.js {len(walk_idx)} 格")

    # 图集坐标表：把新基础格排在现有图集底部（旧格坐标不变），side 与本鲸一样不进图集 keep 集
    meta_path = ROOT / "通用模板" / "engine" / "assets" / "cast_atlas.json"
    meta = meta_path.read_text(encoding="utf-8")
    todo = [(k, w, h) for k, w, h in KEEP_SIZES if f'"{k}"' not in meta]
    if todo:
        import json as _json
        cur = _json.loads(meta)
        x, y, row_h = 2, cur["h"] + 2, 0
        new_lines = []
        for k, w, h in todo:
            if x + w + 2 > cur["w"]:
                x = 2; y += row_h + 2; row_h = 0
            new_lines.append(f'    "{k}": [{x}, {y}, {w}, {h}]')
            x += w + 2; row_h = max(row_h, h)
        new_h = y + row_h + 2
        meta = meta.replace(f'"h": {cur["h"]}', f'"h": {new_h}', 1)
        tail = "\n  }\n}"
        assert tail in meta
        meta = meta.replace(tail, ",\n" + ",\n".join(new_lines) + tail, 1)
        meta_path.write_text(meta, encoding="utf-8")
        print(f"cast_atlas.json 新增 {len(todo)} 格，高度 {cur['h']} -> {new_h}（旧格坐标不变）")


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
        self.neckY = self.H * 0.47
        self.hipY = self.H * 0.68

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
    """与 bake_actions.mjs 中 bigfish 的 13 个动作逐帧同参数（通用动作库参数，非本鲸专属联动）。"""
    S = np.sin
    idle = []
    for i, v in enumerate([0, 0, 1, 2, 2, 1, 0, 0]):
        idle.append({"k": "blink" if i == 5 else "front", "headDy": v * 0.6,
                     "bow": v * 0.008, "sy": 1 - v * 0.004})
    wave = [{"k": "front"}, {"k": "wave"}, {"k": "wave", "head": 0.05, "sway": 1},
            {"k": "wave", "head": 0.08, "sway": 2}, {"k": "wave", "head": 0.05, "sway": 1},
            {"k": "wave"}, {"k": "wave", "head": -0.03, "sway": -1}, {"k": "wave"}]
    point = [{"k": "front"}, {"k": "front", "lean": 0.03}, {"k": "point", "lean": 0.06},
             {"k": "point", "lean": 0.08, "headDy": 1}, {"k": "point", "lean": 0.08, "headDy": 1},
             {"k": "point", "lean": 0.05}]
    eat = [{"k": "blink" if v >= 3 else "front", "headDy": v, "bow": v * 0.012, "sy": 1 - v * 0.006}
           for v in [0, 3, 1, 3, 0, 3, 1, 0]]
    hop = []
    for pp in [{"sy": 0.9, "sx": 1.06}, {"sy": 1.07, "sx": 0.96, "dy": -4},
               {"dy": -11, "sy": 1.03}, {"dy": -15}, {"dy": -12},
               {"dy": -5, "sy": 1.04, "sx": 0.97}, {"sy": 0.9, "sx": 1.07}, {"sy": 0.97, "sx": 1.02}]:
        hop.append({"k": "front", **pp})
    hop[3]["k"] = "blink"
    nod = [{"k": "blink" if v > 2.5 else "front", "headDy": v, "bow": v * 0.012}
           for v in [0, 1.6, 3, 2, 0.6, 0]]
    shake = [{"k": "front", "headDx": v, "head": -v * 0.012}
             for v in [0, -2, -3, -1, 1.5, 3, 2, 0]]
    bow = [{"k": "blink" if v > 0.15 else "front", "bow": v * 1.6, "headDy": v * 4}
           for v in [0, 0.06, 0.12, 0.17, 0.2, 0.2, 0.12, 0.04]]
    sway = []
    for i in range(8):
        tt = i / 8
        sway.append({"k": "front", "sway": 5 * S(tt * 2 * np.pi), "head": -0.07 * S(tt * 2 * np.pi),
                     "sy": 1 - 0.02 * abs(S(tt * 4 * np.pi))})
    surprise = [{"k": "front", **pp} for pp in
                [{"sy": 0.93, "sx": 1.04}, {"sy": 1.1, "sx": 0.95, "dy": -4}, {"sy": 1.07, "dy": -2},
                 {"sy": 1.04, "dy": -1}, {"sy": 1.03}, {"sy": 1.03}]]
    sad = [{"k": "blink" if i >= 4 else "front", "headDy": v * 3, "bow": v * 0.05,
            "sy": 1 - v * 0.02, "head": v * 0.05}
           for i, v in enumerate([0, 0.3, 0.6, 0.85, 1, 1])]
    spin = [{"k": "front"}, {"k": "front", "sx": 0.62}, {"k": "side"}, {"k": "side", "sx": 0.72},
            {"k": "side", "sx": 0.72, "flip": True}, {"k": "side", "flip": True},
            {"k": "front", "sx": 0.62, "flip": True}, {"k": "front"}]
    shiver = [{"k": "front", "dx": v * 0.6, "sway": -v * 1.2, "sy": 0.97, "sx": 1.01,
               "headDy": 1 + (i % 2) * 0.4}
              for i, v in enumerate([1, -1, 1, -1])]
    return [("idle", idle), ("wave", wave), ("point", point), ("eat", eat), ("hop", hop),
            ("nod", nod), ("shake", shake), ("bow", bow), ("sway", sway),
            ("surprise", surprise), ("sad", sad), ("spin", spin), ("shiver", shiver)]


def build_sheet():
    masters = {
        "front": Master(HERE / "bigfish_front_clean.png", 0.50, px_h=88),
        "blink": Master(HERE / "bigfish_blink_clean.png", 0.50, px_h=88),
        "wave": Master(HERE / "bigfish_wave_clean.png", 0.50, px_h=88),
        "point": Master(HERE / "bigfish_point_clean.png", 0.50, px_h=88),
        "side": Master(HERE / "bigfish_side_clean.png", 0.50, px_h=88),
    }
    rows = frame_specs()
    wf_dir = HERE / "walk_frames"
    if all((wf_dir / f"bigfish_walk_{i}.png").exists() for i in range(8)):
        walk_cells = [trim(Image.open(wf_dir / f"bigfish_walk_{i}.png").convert("RGBA")) for i in range(8)]
    else:
        walk_sheet = Image.open(HERE / "bigfish_walk_sheet_clean.png").convert("RGBA")
        W, H = walk_sheet.size
        walk_cells = []
        for r in range(2):
            for c in range(4):
                walk_cells.append(trim(walk_sheet.crop((c * W // 4, r * H // 2, (c + 1) * W // 4, (r + 1) * H // 2))))
    CW, CH, COLS = 256, 288, 10
    sheet = Image.new("RGBA", (COLS * CW, (len(rows) + 1) * CH), (0, 0, 0, 0))
    for ri, (name, frames) in enumerate(rows):
        for ci, pp in enumerate(frames):
            cell = masters[pp["k"]].warp(CW, CH, pp)
            sheet.alpha_composite(cell, (ci * CW, ri * CH))
        print(f"row {ri} {name}: {len(frames)} frames")
    ri = len(rows)
    for ci, cell_im in enumerate(walk_cells):
        bw, bh = cell_im.size
        s = min((CW - 8) / bw, (CH - 8) / bh)
        small = cell_im.resize((round(bw * s), round(bh * s)), Image.LANCZOS)
        sheet.alpha_composite(small, (ci * CW + (CW - small.width) // 2, ri * CH + CH - 4 - small.height))
    print(f"row {ri} walk: {len(walk_cells)} frames")
    out = ROOT / "人物" / "生成" / "bigfish_q版动作表_高清.png"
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
