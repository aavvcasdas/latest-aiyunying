# 电影级分镜音效合成与调性对齐混音脚本（《蝴蝶》：D/G 大调 → 152s 转调 Eb 大调）
import numpy as np
import subprocess
from scipy.signal import butter, sosfilt, sosfiltfilt

SR = 44100
PRE = 5.4  # 与 src/mv/core.ts 的 PRE 一致：音乐之前的冷开场；以下所有时间都是歌曲时间
FFMPEG = "/tmp/t/node_modules/ffmpeg-static/ffmpeg"
SONG = "/tmp/ref/song.mp3"
OUT = "src/assets/mix.mp3"

raw = subprocess.run(
    [FFMPEG, "-v", "error", "-i", SONG, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
    capture_output=True,
    check=True,
).stdout
song = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
song = np.concatenate([np.zeros((int(PRE * SR), 2), np.float32), song])
N = len(song)
fx = np.zeros((N + SR * 8, 2), np.float32)
rs = np.random.default_rng(17)

# 按实测乐曲调性分区的五声音阶（与人声/钢琴完全协和）
D_PENT = [587.33, 659.25, 739.99, 880.00, 987.77, 1174.66, 1318.51, 1479.98, 1760.00, 1975.53, 2349.32]
G_PENT = [783.99, 880.00, 987.77, 1174.66, 1318.51, 1567.98, 1760.00, 1975.53, 2349.32, 2637.02, 3135.96]
EB_PENT = [622.25, 698.46, 783.99, 932.33, 1046.50, 1244.51, 1396.91, 1567.98, 1864.66, 2093.00, 2489.02]


def scale_at(t):
    if t >= 151.8:
        return EB_PENT
    if (25 <= t < 50) or (75 <= t < 125):
        return G_PENT
    return D_PENT


def T(d):
    return np.arange(max(1, int(d * SR))) / SR


def noise(d):
    return rs.standard_normal(max(1, int(d * SR)))


def pink(d):
    """精确频域 -3dB/oct 粉红噪声（零发散、温暖顺滑、无高频毛刺）"""
    w = noise(d)
    n = len(w)
    F = np.fft.rfft(w)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    F *= 1.0 / np.sqrt(np.maximum(freqs, 25.0))
    F[0] = 0.0
    y = np.fft.irfft(F, n=n)
    return y / (y.std() + 1e-9)


def bp(x, lo, hi, o=2):
    if lo <= 25:
        return sosfilt(butter(o, hi, "low", fs=SR, output="sos"), x)
    return sosfilt(butter(o, [lo, hi], "band", fs=SR, output="sos"), x)


def put(t, x, g=1.0, pan=0.0, rev=0.22):
    t += PRE
    if t < 0:
        cut = int(-t * SR)
        if cut >= len(x):
            return
        x = x[cut:]
        t = 0.0
    peak = float(np.abs(x).max())
    if peak < 1e-9:
        return
    x = (x / peak) * g
    i = int(t * SR)
    l = np.cos((pan + 1) * np.pi / 4)
    r = np.sin((pan + 1) * np.pi / 4)
    fx[i : i + len(x), 0] += x * l
    fx[i : i + len(x), 1] += x * r
    if rev > 0:
        taps = [
            (0.037, 0.45, 0),
            (0.061, 0.36, 1),
            (0.097, 0.28, 0),
            (0.149, 0.21, 1),
            (0.211, 0.14, 0),
            (0.293, 0.09, 1),
        ]
        for dl, a, ch in taps:
            j = i + int(dl * SR)
            fx[j : j + len(x), ch] += x * (a * rev)


def celesta(t, f, g=0.032, d=1.5, pan=0.0):
    """温暖清透的钢片琴 / 八音盒音色（无金属刺耳感）"""
    x = T(d)
    atk = np.minimum(1.0, x / 0.006)
    y = (
        1.00 * np.sin(2 * np.pi * f * x) * np.exp(-x * 2.8)
        + 0.32 * np.sin(2 * np.pi * f * 2.0 * x) * np.exp(-x * 6.5)
        + 0.10 * np.sin(2 * np.pi * f * 3.0 * x) * np.exp(-x * 13.0)
    )
    put(t, y * atk, g, pan, rev=0.45)


def harp_gliss(t, d=1.3, g=0.026, n=11, up=True, pan0=-0.45, pan1=0.45):
    sc = scale_at(t)
    for i in range(n):
        u = i / max(1, n - 1)
        idx = int(round((u if up else 1 - u) * (len(sc) - 1)))
        f = sc[idx]
        dt = u * d
        celesta(t + dt, f, g * (0.7 + 0.3 * np.sin(u * np.pi)), 1.35, pan0 + (pan1 - pan0) * u)


def whoosh(t, d=0.65, g=0.065, lo=220, hi=2600, peak=0.45, pan=0.0):
    n = pink(d)
    u = np.linspace(0, 1, len(n))
    e = np.where(u < peak, (u / peak) ** 2.1, ((1 - u) / (1 - peak)) ** 1.7)
    a = bp(n, lo, min(hi, lo * 3.5))
    b = bp(n, hi * 0.35, hi)
    put(t - d * peak, (a * (1 - e) + b * e) * e, g, pan, rev=0.28)


def page_turn(t, g=0.075, d=0.58, pan=0.1):
    """真实的厚纸页翻动与纸面摩擦声"""
    n = pink(d)
    u = np.linspace(0, 1, len(n))
    e = (np.sin(np.pi * (u ** 0.7)) ** 1.8) * (0.65 + 0.35 * np.sin(u * 26))
    y = bp(n, 550, 4200, 2) * e + bp(pink(d), 140, 480, 2) * (np.sin(np.pi * u) ** 2) * 0.35
    put(t, y, g, pan, rev=0.22)


def tear(t, g=0.095):
    d = 0.68
    n = bp(pink(d), 900, 5800)
    k = np.repeat(rs.random(int(d * 110) + 1) ** 1.6, int(SR / 110) + 1)[: len(n)]
    e = np.minimum(1.0, T(d) / 0.025) * np.exp(-T(d) * 1.9)
    put(t, n * k * e, g, 0.0, rev=0.2)


def wood_step(t, g=0.028, pan=0.0):
    """可爱的木桌轻快小脚步声"""
    x = T(0.08)
    body = np.sin(2 * np.pi * (210 + 180 * np.exp(-x * 90)) * x) * np.exp(-x * 48)
    tap = bp(pink(0.08), 800, 3200) * np.exp(-x * 65) * 0.45
    put(t, body + tap, g, pan, rev=0.12)


def pop_fold(t, f=320, g=0.036, pan=0.0):
    """立体书纸模柔和弹出声（轻木敲+纸页轻弹）"""
    x = T(0.11)
    y = np.sin(2 * np.pi * np.cumsum(f * (0.85 + 0.65 * np.exp(-x * 42))) / SR) * np.exp(-x * 32)
    y += bp(pink(0.11), 900, 3600) * np.exp(-x * 45) * 0.25
    put(t, y, g, pan, rev=0.18)


def bowl_clink(t, g=0.034, pan=-0.1):
    """蓝白瓷碗与木筷轻碰的清脆瓷器声"""
    x = T(0.32)
    y = (
        np.sin(2 * np.pi * 2380 * x) * np.exp(-x * 16)
        + 0.45 * np.sin(2 * np.pi * 3920 * x) * np.exp(-x * 24)
        + 0.25 * bp(pink(0.32), 1800, 5200) * np.exp(-x * 60)
    )
    put(t, y * np.minimum(1.0, x / 0.002), g, pan, rev=0.25)


def basin_plink(t, f=1174.66, g=0.036, pan=0.1):
    """铁盆接住雨滴的柔和金属清鸣"""
    x = T(0.45)
    y = (
        np.sin(2 * np.pi * f * x) * np.exp(-x * 11)
        + 0.35 * np.sin(2 * np.pi * f * 1.58 * x) * np.exp(-x * 18)
    )
    put(t, y * np.minimum(1.0, x / 0.002), g, pan, rev=0.35)


def drop(t, f=1174.66, g=0.055, pan=0.0):
    """温润水滴入水声（调性对齐）"""
    x = T(0.24)
    freq = f * (0.72 + 0.55 * (1 - np.exp(-x * 26)))
    y = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-x * 20) * np.minimum(1.0, x / 0.003)
    put(t, y, g, pan, rev=0.45)


def thud(t, f=58, g=0.11, pan=0.0):
    x = T(0.36)
    y = np.sin(2 * np.pi * np.cumsum(f * (1 + 0.75 * np.exp(-x * 28))) / SR) * np.exp(-x * 11.5)
    put(t, y, g, pan, rev=0.12)


def turnstile_clunk(t, g=0.09):
    """柔和真实的闸机机械卡顿声（彻底取代生硬方波）"""
    thud(t, 76, g)
    x = T(0.18)
    metal = (
        np.sin(2 * np.pi * 440 * x) * np.exp(-x * 22)
        + 0.5 * np.sin(2 * np.pi * 783 * x) * np.exp(-x * 30)
        + bp(pink(0.18), 700, 2600) * np.exp(-x * 38) * 0.45
    )
    put(t + 0.015, metal, g * 0.55, 0.05, rev=0.2)
    celesta(t + 0.09, 587.33, 0.022, 0.35, -0.1)
    celesta(t + 0.19, 440.0, 0.024, 0.45, 0.1)


def thunder(t, g=0.15, d=3.2, crack=True):
    n = pink(d)
    x = T(d)
    r = bp(n, 20, 125, 3) * np.exp(-x * 1.15) * (0.65 + 0.35 * np.sin(x * 7.5 + np.sin(x * 3.2) * 1.8))
    r /= abs(r).max() + 1e-9
    if crack:
        c = bp(pink(d), 320, 2800) * np.exp(-x * 9.5)
        r = r + 0.25 * c / (abs(c).max() + 1e-9)
    put(t, r * np.minimum(1.0, x / 0.02), g, rs.uniform(-0.35, 0.35), rev=0.35)


def splash(t, g=0.07):
    x = T(0.75)
    y = bp(pink(0.75), 380, 4200) * np.exp(-x * 6.5) * np.minimum(1.0, x / 0.008)
    put(t, y, g, 0.0, rev=0.25)
    sc = scale_at(t)
    for k in range(3):
        drop(t + 0.06 + k * 0.11, sc[(k * 2 + 3) % len(sc)], g * 0.22, rs.uniform(-0.5, 0.5))


def glass(t, g=0.085):
    x = T(0.45)
    put(t, bp(pink(0.45), 1800, 7500) * np.exp(-x * 14), g * 0.7, 0.0, rev=0.45)
    sc = scale_at(t)
    for i in range(14):
        celesta(t + (rs.random() ** 1.8) * 0.9, sc[i % len(sc)] * (1.0 if i < 8 else 2.0), g * 0.24 * (0.5 + 0.5 * rs.random()), 0.55, rs.uniform(-0.8, 0.8))


def bed(a, b, lo, hi, g, fi=0.8, fo=0.9, mod=0.0):
    d = b - a
    if d <= 0.1:
        return
    for c in (0, 1):
        n = bp(pink(d), lo, hi, 2)
        x = T(d)
        e = np.minimum(1.0, x / fi) * np.minimum(1.0, (d - x) / fo)
        if mod:
            e = e * (1 - mod + mod * (0.5 + 0.5 * np.sin(x * 1.15 + np.sin(x * 0.6) * 1.6)))
        i = int((a + PRE) * SR)
        fx[i : i + len(n), c] += (n / (n.std() + 1e-9) * g * e).astype(np.float32)


def rain(a, b, g=0.011, fi=0.9, fo=0.9):
    """温暖自然电影雨声（粉红宽频铺底，无机械水滴高频噪）"""
    bed(a, b, 450, 4800, g, fi, fo)
    bed(a, b, 120, 480, g * 0.5, fi, fo)


def fire(t, g=0.085, pan=0.0):
    x = T(0.6)
    whistle = bp(pink(0.6), 900, 3200) * (x / 0.6) * 0.35
    put(t - 0.62, whistle, g * 0.22, pan, rev=0.2)
    thud(t, 68, g * 0.9, pan)
    x2 = T(1.1)
    put(t + 0.03, bp(pink(1.1), 180, 1900) * np.exp(-x2 * 6.5), g * 0.45, pan, rev=0.45)
    k = (rs.random(len(x2)) > 0.999) * rs.random(len(x2))
    put(t + 0.32, bp(np.convolve(k, np.exp(-T(0.005) * 700), "same"), 1200, 5800) * np.exp(-x2 * 2.1), g * 0.28, pan, rev=0.35)


def flutter(t, d=1.2, g=0.022, r=15):
    x = T(d)
    y = bp(pink(d), 380, 2400) * (0.5 + 0.5 * np.sin(2 * np.pi * r * x)) ** 2.4 * np.sin(np.pi * x / d)
    put(t, y, g, rs.uniform(-0.35, 0.35), rev=0.2)


def whale_song(t, g=0.045):
    """温暖清透、与 D 大调协和的深海巨鲸悠扬和声"""
    d = 2.6
    x = T(d)
    u = x / d
    # D4 (293.66) -> A4 (440) -> F#4 (369.99) 温柔滑音
    f = 293.66 * (1.0 + 0.5 * np.sin(np.pi * (u ** 0.85))) * (1.0 + 0.008 * np.sin(2 * np.pi * 5.2 * x))
    env = np.sin(np.pi * u) ** 1.6
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sin(ph) + 0.35 * np.sin(ph * 2.0) + 0.12 * np.sin(ph * 3.0)) * env
    put(t, bp(y, 180, 1400), g, -0.15, rev=0.55)


B = 0.3553

# ========== 冷开场（没有音乐）：砸屏、裂开、世界塌陷、屏幕碎裂、骤静 ==========
def knock(t, g):
    """拳头砸在玻璃上：低频闷响 + 玻璃共振"""
    x = T(0.5)
    body = np.sin(2 * np.pi * np.cumsum(92 * (1 + 1.4 * np.exp(-x * 55))) / SR) * np.exp(-x * 15)
    pane = sum(a * np.sin(2 * np.pi * f * x) * np.exp(-x * k) for f, a, k in [(412, .34, 20), (873, .22, 27), (1490, .14, 36), (2630, .08, 50)])
    put(t, body + pane + 0.5 * bp(pink(0.5), 700, 4200) * np.exp(-x * 75), g, 0.0, rev=0.3)


def crackle(t, g, d=0.35, n=26):
    x = np.zeros(int(d * SR))
    for _ in range(n):
        i = int(rs.random() ** 1.7 * (len(x) - 500))
        x[i : i + 400] += rs.standard_normal(400) * np.exp(-np.arange(400) / 45) * rs.random()
    put(t, bp(x, 1500, 9000), g, rs.uniform(-0.3, 0.3), rev=0.25)


def heartbeat(t, g):
    thud(t, 52, g)
    thud(t + 0.17, 47, g * 0.65)


for t0, g in [(-5.28, 0.62), (-4.5, 0.62), (-1.95, 0.66), (-1.58, 0.74), (-1.22, 0.86)]:
    knock(t0, g)
    crackle(t0 + 0.02, g * 0.42)
rain(-5.4, -0.8, 0.02, 0.05, 0.03)
bed(-5.4, -0.8, 24, 95, 0.05, 0.1, 0.03)
for t0 in (-3.95, -3.2, -2.55):
    heartbeat(t0, 0.3)
thunder(-3.5, 0.42, 2.6)
thud(-2.95, 40, 0.34)  # 乐园塌下去
# 逼近碎裂的上行音，在最高点被切断
x = T(1.45)
put(-2.27, bp(pink(1.45), 300, 5200) * (x / 1.45) ** 2.6 + 0.35 * np.sin(2 * np.pi * np.cumsum(110 * 2 ** (x * 1.7)) / SR) * (x / 1.45) ** 2, 0.4, 0.0, rev=0.0)
# 屏幕碎裂
x = T(1.1)
put(-0.8, bp(pink(1.1), 1300, 11000) * np.exp(-x * 7), 0.72, 0.0, rev=0.5)
thud(-0.8, 44, 0.8)
crackle(-0.78, 0.4, 1.0, 90)
for i in range(30):
    celesta(-0.76 + rs.random() ** 1.6 * 1.0, 1900 + 3600 * rs.random(), 0.05 * (0.4 + rs.random()), 0.4, rs.uniform(-0.9, 0.9))
# 然后骤静：只剩一丝耳鸣，等第一声钢琴
x = T(1.5)
put(-0.45, np.sin(2 * np.pi * 2349.32 * x) * np.sin(np.pi * x / 1.5) ** 2, 0.02, 0.0, rev=0.4)

# ========== 坠落 → 接住 → 快闪 → 冲破云海（和弦 0.85 / 2.25 / 3.35 / 4.75 / 7.4） ==========
bed(0.9, 3.4, 220, 1500, 0.013, 1.2, 0.15, 0.4)
flutter(1.1, 2.2, 0.035)
whoosh(3.3, 0.8, 0.11, 280, 3600, 0.75)
harp_gliss(3.35, 0.9, 0.034, 10, True, -0.5, 0.5)
flutter(3.45, 1.0, 0.04)
S0 = 0.85 + round((4.75 - 0.85) / B) * B - 0.03
for i, k in enumerate([0, 2, 3, 4, 5, 6]):  # 每一刀快闪都有落点
    thud(S0 + k * B, 62, 0.1 + i * 0.012)
    whoosh(S0 + k * B, 0.3, 0.06 + i * 0.008, 400, 4200, 0.7, (i % 2 - 0.5) * 0.8)
thunder(S0, 0.12, 1.2)
drop(S0 + 2 * B, 587.33, 0.06)
S1 = S0 + 7 * B
whoosh(S1, 0.95, 0.17, 260, 5200, 0.6)
thud(S1, 46, 0.24)
harp_gliss(S1 + 0.02, 1.0, 0.04, 14, True, -0.7, 0.7)
flutter(S1 + 0.15, 2.6, 0.04, 14)
bed(S1, 11.5, 220, 1200, 0.008, 0.2, 1.2, 0.5)

# ========== 第一幕 · 童年游乐园与田野 ==========
flutter(11.5, 0.8, 0.028)
bed(11.7, 14.7, 200, 1100, 0.005, mod=0.55)
whoosh(14.75, 0.55, 0.065)
harp_gliss(15.25, 0.55, 0.024, 5, True, -0.3, 0.3)  # 乐园大门敞开
whoosh(18.1, 0.45, 0.038)
bowl_clink(20.32, 0.032, 0.05)  # 旋转木马上本鲸捧起白米饭开吃！
bowl_clink(20.52, 0.024, 0.08)
flutter(23.0, 0.85, 0.022)
whoosh(24.15, 1.05, 0.052, 350, 3200, 0.32)  # 吹散蒲公英
harp_gliss(24.45, 1.25, 0.024, 11, True, -0.4, 0.5)
bed(26.15, 29.1, 200, 1200, 0.006, mod=0.65)
whoosh(29.2, 0.55, 0.06)
bed(29.4, 34.0, 160, 820, 0.006, mod=0.75)
thunder(31.7, 0.09, 2.8, False)

# ========== 第一幕 · 褪色考验与屋檐重逢 ==========
tear(34.0, 0.11)
for i in range(4):
    page_turn(34.9 + i * 0.62, 0.028, 0.35, (i % 2 - 0.5) * 0.6)
turnstile_clunk(38.98, 0.09)
# 天平上的三样宝贝：白米饭碗、小鱼干、银蓝铁盆
bowl_clink(41.32, 0.038, -0.2)
thud(41.35, 88, 0.045, -0.2)
pop_fold(42.22, 420, 0.038, -0.15)
thud(42.25, 84, 0.045, -0.15)
basin_plink(43.12, 987.77, 0.042, -0.1)
thud(43.15, 80, 0.05, -0.1)
whoosh(45.55, 0.42, 0.055)
for i in range(5):
    celesta(45.7 + i * 0.71, G_PENT[(i * 2) % len(G_PENT)], 0.015, 0.65, (i % 3 - 1) * 0.6)

rain(49.1, 57.5, 0.013, 0.85, 0.25)
thunder(50.1, 0.095, 3.2, False)
for i in range(4):
    basin_plink(49.9 + i * 0.92, D_PENT[(i + 4) % len(D_PENT)], 0.024, 0.15)  # 屋檐下铁盆接雨滴
flutter(52.3, 1.2, 0.022)
harp_gliss(53.55, 1.05, 0.03, 12, True, -0.5, 0.5)  # 本鲸扮小克现身伸手
whoosh(57.35, 0.65, 0.085, 260, 4200, 0.75)

# ========== 副歌一 · 雨中奔跑 → 小星球 → 过山车 → 一束日光 ==========
rain(57.6, 68.0, 0.008)
for i in range(10):
    splash(57.8 + B * 2 * i, 0.018)
whoosh(65.8, 0.6, 0.05)
splash(66.75, 0.11)
thud(66.75, 58, 0.08)
drop(68.05, 587.33, 0.085)
rain(68.2, 73.8, 0.0045)
whoosh(74.05, 0.65, 0.075)
bed(74.2, 79.4, 220, 1300, 0.009, 0.5, 0.6, 0.55)
rain(79.4, 82.4, 0.005, 0.3, 1.8)
bowl_clink(80.25, 0.026, -0.15)  # 天台放晴一起捧碗干饭
harp_gliss(81.0, 1.6, 0.024, 12, True, -0.45, 0.45)

# ========== 间奏 · 夜游烟花 ==========
flutter(85.3, 0.9, 0.024)
for dt, pan in [(1.42, -0.4), (2.13, 0.4), (2.84, 0.0), (4.26, -0.55), (4.97, 0.55), (5.68, 0.0)]:
    fire(85.28 + dt, 0.08, pan)
harp_gliss(92.4, 1.35, 0.018, 10, True, -0.35, 0.35)
flutter(98.1, 2.5, 0.028, 13)
flutter(99.3, 2.8, 0.024, 18)
bed(102.4, 106.0, 140, 620, 0.007, 1.0, 1.0)

# ========== 桥段一 · 破茧 → 碎镜成翼 ==========
for i in range(7):
    t_hb = 0.85 + round((105.6 - 0.85) / (B * 2)) * B * 2 + i * B * 2
    thud(t_hb, 50, 0.085)
    thud(t_hb + 0.2, 48, 0.052)
glass(109.75, 0.03)
harp_gliss(110.0, 0.85, 0.026, 9, True, -0.3, 0.3)
flutter(112.6, 0.9, 0.028)
whoosh(113.4, 0.55, 0.07)
bed(113.4, 117.4, 220, 1300, 0.007, mod=0.5)
harp_gliss(114.4, 1.45, 0.024, 11, True, -0.4, 0.4)
glass(117.7, 0.11)
thud(117.7, 54, 0.10)
glass(119.85, 0.065)
for i in range(7):
    pop_fold(122.15 + i * 0.35, 520 + i * 35, 0.022, (i - 3) * 0.15)
    celesta(122.17 + i * 0.35, G_PENT[i % len(G_PENT)], 0.02, 0.85, (i - 3) * 0.15)
harp_gliss(125.15, 1.85, 0.028, 16, True, -0.6, 0.6)
celesta(127.15, 1567.98, 0.042, 2.1, 0.0)
whoosh(127.2, 0.9, 0.065, 280, 4200, 0.35)

# ========== 副歌二 · 纸船与深海巨鲸 → 撑伞 → 巨人 → 银河过山车 ==========
thunder(130.45, 0.17)
rain(130.4, 140.7, 0.009)
bed(130.4, 135.0, 55, 360, 0.017, 0.3, 0.5, 0.65)
whale_song(131.55, 0.045)  # 深海巨鲸破浪腾跃和声！
thunder(133.3, 0.13)
splash(131.6, 0.045)
whoosh(135.05, 0.58, 0.075)
bed(135.0, 140.7, 220, 1100, 0.007, mod=0.65)
drop(140.75, 587.33, 0.085)
for i in range(8):
    thud(0.85 + (round((140.9 - 0.85) / (B * 2)) + i) * B * 2, 46, 0.09)
whoosh(146.95, 0.65, 0.075)
bed(147.0, 152.2, 260, 1800, 0.008, 0.4, 0.6, 0.55)
harp_gliss(147.2, 1.35, 0.022, 11, True, -0.5, 0.5)

# ========== 桥段二 · 152s 起全面转调至 Eb 大调五声音阶！ ==========
for i in range(3):
    # 温暖轻柔的 Eb 大调电话回铃谐音（取代刺耳单频嘀声）
    celesta(152.6 + i * 0.85, 932.33, 0.018, 0.45, -0.25)
    celesta(152.6 + i * 0.85, 1244.51, 0.012, 0.45, -0.25)
whoosh(154.3, 0.65, 0.038, 450, 3600)
for i in range(14):
    celesta(158.45 + i * 0.25, EB_PENT[i % len(EB_PENT)], 0.02, 0.9, (i % 3 - 1) * 0.5)
whoosh(162.25, 0.85, 0.08, 280, 4400, 0.4)
harp_gliss(162.2, 1.15, 0.032, 14, True, -0.6, 0.6)
flutter(162.5, 1.3, 0.026)

tear(164.5, 0.075)
thunder(164.7, 0.18)
rain(164.6, 172.4, 0.009, 0.4, 2.4)
bed(164.6, 170.2, 22, 95, 0.024, 0.4, 1.2)
thunder(166.85, 0.13)
thunder(168.65, 0.14)
whoosh(170.1, 0.85, 0.065)
flutter(170.4, 2.8, 0.03, 13)
harp_gliss(172.4, 1.85, 0.024, 14, True, -0.5, 0.5)

# ========== 尾声 · 晚霞 → 重逢 → 快乐入场券 → 掌心接雨 → 合上立体书（Eb 大调） ==========
bed(175.8, 181.8, 180, 820, 0.0055, 1.0, 1.0, 0.55)
harp_gliss(178.7, 2.5, 0.025, 18, True, -0.6, 0.6)
flutter(179.0, 2.3, 0.028, 15)
flutter(181.9, 0.8, 0.022)
bed(182.0, 190.0, 240, 1200, 0.0045, 1.0, 1.0, 0.65)
harp_gliss(186.1, 1.15, 0.022, 10, True, -0.4, 0.4)

page_turn(190.0, 0.072, 0.6, 0.1)
celesta(193.05, 1244.51, 0.032, 1.4, -0.2)
celesta(193.28, 1567.98, 0.032, 1.5, 0.0)
celesta(193.52, 1864.66, 0.030, 1.7, 0.2)
bed(197.3, 204.8, 190, 1050, 0.008, 1.0, 1.0, 0.7)
harp_gliss(201.3, 1.25, 0.018, 9, True, -0.35, 0.35)

# 掌心接住三滴温润雨点（Eb 大调三和弦 Eb6 -> F6 -> G6）
for i, (h, freq) in enumerate([(0.9, 1244.51), (1.75, 1396.91), (2.6, 1567.98)]):
    drop(204.72 + h, freq, 0.075, (i - 1) * 0.22)
    celesta(204.74 + h, freq, 0.026, 1.6, (i - 1) * 0.22)

flutter(206.8, 1.25, 0.022)
# 结尾：草地奔跑 → 起跳 → 展翅飞向蓝天（Eb 大调上行，不合书）
flutter(209.4, 0.8, 0.024)
for i in range(6):
    wood_step(209.55 + i * 0.31, 0.022, (i % 2 - 0.5) * 0.4)
whoosh(211.28, 0.9, 0.085, 260, 3800, 0.5)
harp_gliss(211.25, 1.7, 0.03, 13, True, -0.6, 0.6)
flutter(211.4, 3.2, 0.03, 11)
bed(211.2, 215.4, 200, 1200, 0.008, 0.5, 1.8, 0.5)
celesta(213.3, 1244.51, 0.024, 1.9, -0.15)
celesta(213.65, 1567.98, 0.022, 1.8, 0.0)
celesta(214.0, 1864.66, 0.020, 1.4, 0.15)

# ========== 干净平稳母带混音 ==========
fx = fx[:N]
rms = np.sqrt(sosfiltfilt(butter(1, 2.5, "low", fs=SR, output="sos"), (song ** 2).mean(1)).clip(0))
# 音乐响起时适度让位，安静段落不夸张拉爆底噪
duck = (0.85 / (1.0 + 0.9 * rms / 0.25))[:, None]
mix = song * 0.96 + fx * duck
# 柔和真峰值限制
a = np.abs(mix)
th = 0.90
m = a > th
mix[m] = np.sign(mix[m]) * (th + (1 - th) * np.tanh((a[m] - th) / (1 - th)) * 0.96)

print(f"mix peak={abs(mix).max():.4f} fx_rms={fx.std():.5f} song_rms={song.std():.5f}")
subprocess.run(
    [FFMPEG, "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-c:a", "libmp3lame", "-b:a", "192k", OUT],
    input=mix.astype(np.float32).tobytes(),
    check=True,
)
