"""
Post-processing for the path-traced hero renders: bloom, a faint cellular-membrane texture in the background,
lens bokeh, filmic tone mapping and a forest-green grade. Output: 16-bit-safe 8-bit PNG master.

Usage: python3 post.py <in.raw> <W> <H> <out.png> [variant]
"""
import sys
import numpy as np
from PIL import Image

src, W, H, dst = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
variant = sys.argv[5] if len(sys.argv) > 5 else "desktop"
light = variant == "orbital"
rng = np.random.default_rng(1219)

raw = np.fromfile(src, dtype=np.float32).reshape(H, W, 4)
rgb = raw[..., :3].astype(np.float32)
cov = raw[..., 3]


def box_blur(img, r, axis):
    if r < 1:
        return img
    c = np.cumsum(img, axis=axis, dtype=np.float64)
    pad_shape = list(img.shape)
    pad_shape[axis] = 1
    c = np.concatenate([np.zeros(pad_shape), c], axis=axis)
    n = img.shape[axis]
    idx_hi = np.clip(np.arange(n) + r + 1, 0, n)
    idx_lo = np.clip(np.arange(n) - r, 0, n)
    hi = np.take(c, idx_hi, axis=axis)
    lo = np.take(c, idx_lo, axis=axis)
    cnt = (idx_hi - idx_lo).astype(np.float64)
    shape = [1] * img.ndim
    shape[axis] = n
    return ((hi - lo) / cnt.reshape(shape)).astype(np.float32)


def gauss(img, sigma):
    """Approximate gaussian by three box passes (on a downsampled copy for large sigmas)."""
    f = 1
    while sigma / f > 24 and min(img.shape[0], img.shape[1]) // (f * 2) > 32:
        f *= 2
    small = img
    if f > 1:
        h, w = img.shape[0] // f * f, img.shape[1] // f * f
        small = img[:h, :w].reshape(h // f, f, w // f, f, *img.shape[2:]).mean(axis=(1, 3))
    s = sigma / f
    r = max(1, int(round(np.sqrt(12 * s * s / 3 + 1) - 1) // 2))
    for _ in range(3):
        small = box_blur(small, r, 0)
        small = box_blur(small, r, 1)
    if f > 1:
        small = np.repeat(np.repeat(small, f, axis=0), f, axis=1)
        out = np.zeros_like(img)
        out[: small.shape[0], : small.shape[1]] = small
        out[small.shape[0]:, :] = out[small.shape[0] - 1: small.shape[0], :]
        out[:, small.shape[1]:] = out[:, small.shape[1] - 1: small.shape[1]]
        return out
    return small


yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
nx, ny = xx / W, yy / H
diag = np.hypot(W, H)

if not light:
    # ---- faint cellular membranes in the far background (Worley F2-F1 edges), strongest upper right
    pts = rng.random((150, 2)) * np.array([W * 1.2, H * 1.2]) - np.array([W * 0.1, H * 0.1])
    scale = 2
    sh, sw = -(-H // scale), -(-W // scale)
    gy, gx = np.mgrid[0:sh, 0:sw].astype(np.float32) * scale
    d = np.sqrt((gx[..., None] - pts[:, 0]) ** 2 + (gy[..., None] - pts[:, 1]) ** 2)
    d.sort(axis=2)
    edge = np.exp(-((d[..., 1] - d[..., 0]) / (diag * 0.006)) ** 2)
    edge = np.repeat(np.repeat(edge, scale, 0), scale, 1)[:H, :W]
    edge = gauss(edge[..., None], diag * 0.0018)[..., 0]
    if variant == "mobile":
        mask = np.clip(1.2 - ny * 1.4, 0, 1) * np.clip(0.4 + nx, 0, 1)
    else:
        mask = np.clip((nx - 0.32) * 1.8, 0, 1) * np.clip(1.15 - ny * 0.7, 0, 1)
    memb = edge * mask * (1 - cov) * 0.028
    rgb += memb[..., None] * np.array([0.55, 0.95, 0.45], dtype=np.float32)

    # ---- lens bokeh: soft discs with a slightly brighter rim, placed away from the text area
    bok = np.zeros((H, W, 3), np.float32)
    n_b = 34 if variant != "mobile" else 26
    for _ in range(n_b):
        if variant == "mobile":
            cx, cy = rng.uniform(0.0, 1.0) * W, rng.uniform(0.0, 0.62) * H
        else:
            cx, cy = rng.uniform(0.52, 1.02) * W, rng.uniform(-0.05, 1.05) * H
        r = rng.uniform(0.006, 0.05) * diag
        x0, x1 = int(max(0, cx - r - 3)), int(min(W, cx + r + 3))
        y0, y1 = int(max(0, cy - r - 3)), int(min(H, cy + r + 3))
        if x1 <= x0 or y1 <= y0:
            continue
        sx, sy = xx[y0:y1, x0:x1], yy[y0:y1, x0:x1]
        dd = np.sqrt((sx - cx) ** 2 + (sy - cy) ** 2) / r
        disc = np.clip((1 - dd) * r * 0.25, 0, 1)
        rim = np.exp(-((dd - 0.93) / 0.06) ** 2) * (dd < 1.05)
        a = (disc * 0.65 + rim * 0.5) * rng.uniform(0.008, 0.045)
        col = np.array([0.62, 1.0, 0.42]) if rng.random() < 0.7 else np.array([0.85, 1.0, 0.86])
        bok[y0:y1, x0:x1] += a[..., None] * col
    rgb += bok * (1 - cov[..., None] * 0.6)

# ---- bloom
lum = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
bright = rgb * np.clip((lum - (0.65 if not light else 1.4)) / (lum + 1e-4), 0, 1)[..., None]
bloom = gauss(bright, diag * 0.004) * 0.55 + gauss(bright, diag * 0.018) * 0.45 + gauss(bright, diag * 0.06) * 0.35
rgb = rgb + bloom * (0.55 if not light else 0.25)

# ---- vignette and grade
if not light:
    vig = 1 - 0.28 * (((nx - 0.62) / 0.75) ** 2 + ((ny - 0.42) / 0.85) ** 2)
    if variant == "mobile":
        vig = 1 - 0.30 * (((nx - 0.5) / 0.8) ** 2 + ((ny - 0.35) / 0.9) ** 2)
        # keep the lower third calm and dark for the heading
        rgb *= (1 - 0.35 * np.clip((ny - 0.62) / 0.38, 0, 1))[..., None]
    rgb *= np.clip(vig, 0.5, 1)[..., None]
    exposure = 1.0
else:
    exposure = 1.0

x = rgb * exposure
# ACES fitted filmic curve
a, b, c, d2, e = 2.51, 0.03, 2.43, 0.59, 0.14
x = np.clip((x * (a * x + b)) / (x * (c * x + d2) + e), 0, 1)
# gentle split tone: shadows toward forest green, highlights toward pale lime
if not light:
    sh = (1 - x) ** 3
    x = x + sh * np.array([-0.004, 0.010, 0.004]) + (x ** 3) * np.array([0.01, 0.015, -0.03])
x = np.clip(x, 0, 1) ** (1 / 2.2)
# subtle dithering to avoid banding in the dark gradients
x = x + (rng.random(x.shape).astype(np.float32) - 0.5) / 255.0
img = Image.fromarray((np.clip(x, 0, 1) * 255 + 0.5).astype(np.uint8), "RGB")
img.save(dst)
print(dst, img.size, file=sys.stderr)
