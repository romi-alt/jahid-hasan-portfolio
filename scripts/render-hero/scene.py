"""
Scene generator for the illustrative hero renders (original procedural artwork, no third-party assets).

A B-form DNA double helix built from glass "beads": two sugar-phosphate backbones with a minor/major groove
offset, base-pair rungs between them, and one short highlighted segment that glows — a visual metaphor for
an expressed gene. Background: thin glass membranes (vesicles) and small particles, lit by a forest-green
environment with a lime light source. The images are illustrations, not research data.

Usage: python3 scene.py <variant> <out.txt> [scale]
Variants: desktop (16:9), tablet (4:3), mobile (9:16), orbital (1:1, light background, RNA-like single strand)
"""
import math
import random
import sys

variant = sys.argv[1]
out = sys.argv[2]
scale = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
rnd = random.Random(20261219)


def vsub(a, b): return [a[i] - b[i] for i in range(3)]
def vadd(a, b): return [a[i] + b[i] for i in range(3)]
def vmul(a, s): return [a[i] * s for i in range(3)]
def vdot(a, b): return sum(a[i] * b[i] for i in range(3))
def vcross(a, b): return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
def vnorm(a):
    l = math.sqrt(vdot(a, a))
    return [x / l for x in a]


spheres = []  # (x, y, z, r, mat)


def overlaps(c, r, pad=0.004):
    for (x, y, z, rr, _) in spheres:
        d2 = (x - c[0]) ** 2 + (y - c[1]) ** 2 + (z - c[2]) ** 2
        if d2 < (r + rr + pad) ** 2:
            return True
    return False


def put(c, r, m, force=False):
    if force or not overlaps(c, r):
        spheres.append((c[0], c[1], c[2], r, m))
        return True
    return False


# ---------------------------------------------------------------- materials
# type ior rough  absorb(rgb)          emit(rgb)          tint(rgb)
MATS = {
    "backbone": (0, 1.48, 0.0, (0.30, 0.05, 0.24), (0, 0, 0), (0.98, 1.0, 0.98)),
    "backbone_frost": (0, 1.46, 0.10, (0.28, 0.06, 0.30), (0, 0, 0), (0.97, 1.0, 0.96)),
    "base_a": (0, 1.50, 0.0, (0.60, 0.06, 0.70), (0, 0, 0), (1.0, 1.0, 0.96)),   # lime
    "base_t": (0, 1.50, 0.0, (0.35, 0.10, 0.30), (0, 0, 0), (0.98, 1.0, 1.0)),   # mint
    "base_g": (0, 1.50, 0.05, (0.30, 0.18, 0.60), (0, 0, 0), (1.0, 1.0, 0.94)),  # pale gold
    "base_c": (0, 1.50, 0.0, (0.50, 0.15, 0.25), (0, 0, 0), (0.96, 1.0, 1.0)),   # sage-teal
    "glow": (1, 1.0, 0.0, (0, 0, 0), (1.25, 2.05, 0.40), (0.9, 1.0, 0.75)),
    "glow_soft": (1, 1.0, 0.0, (0, 0, 0), (0.55, 0.95, 0.22), (0.92, 1.0, 0.8)),
    "membrane": (2, 1.33, 0.0, (0, 0, 0), (0, 0, 0), (0.97, 0.99, 0.97)),
    "particle": (0, 1.45, 0.0, (0.2, 0.05, 0.2), (0, 0, 0), (1.0, 1.0, 1.0)),
    "particle_glow": (1, 1.0, 0.0, (0, 0, 0), (0.8, 1.2, 0.4), (1.0, 1.0, 1.0)),
}
MAT_IDX = {k: i for i, k in enumerate(MATS)}


def dna(p0, p1, R=2.0, rise=0.68, bp_per_turn=10.5, groove=2.35, phase=0.0, glow_range=None, single=False, t_pad=(0, 0)):
    """Lay out a B-DNA-like helix between p0 and p1 (axis). Returns nothing; appends spheres."""
    axis = vsub(p1, p0)
    length = math.sqrt(vdot(axis, axis))
    a = vnorm(axis)
    helper = [0, 0, 1] if abs(a[2]) < 0.9 else [1, 0, 0]
    u = vnorm(vcross(a, helper))
    w = vcross(a, u)
    n = int(length / rise)
    bases = ["base_a", "base_t", "base_g", "base_c"]
    for i in range(-t_pad[0], n + t_pad[1]):
        s = i * rise
        th = phase + i * 2 * math.pi / bp_per_turn
        c = vadd(p0, vmul(a, s))

        def strand_pt(angle, extra_s=0.0):
            return vadd(vadd(c, vmul(a, extra_s)), vadd(vmul(u, R * math.cos(angle)), vmul(w, R * math.sin(angle))))

        p_a = strand_pt(th)
        p_b = strand_pt(th + groove)
        # backbone: phosphate (larger) + sugar (smaller, half-step later)
        th_h = th + math.pi / bp_per_turn
        frost = (i % 7 == 3)
        put(p_a, 0.34, MAT_IDX["backbone_frost" if frost else "backbone"])
        put(strand_pt(th_h, rise / 2), 0.25, MAT_IDX["backbone"])
        if not single:
            put(p_b, 0.34, MAT_IDX["backbone"])
            put(strand_pt(th_h + groove, rise / 2), 0.25, MAT_IDX["backbone_frost" if i % 5 == 1 else "backbone"])
        # base pair rung (or protruding bases for a single strand)
        glowing = glow_range is not None and glow_range[0] <= i <= glow_range[1]
        base = bases[(i * 7 + 3) % 4]
        if single:
            inward = vmul(vsub(c, p_a), 1.0)
            for f, r in ((0.27, 0.17), (0.46, 0.14), (0.62, 0.11)):
                put(vadd(p_a, vmul(inward, f)), r, MAT_IDX["glow" if glowing and f > 0.3 else base])
            continue
        for j, f in enumerate((0.19, 0.34, 0.5, 0.66, 0.81)):
            q = vadd(p_a, vmul(vsub(p_b, p_a), f))
            # bases stack slightly toward the axis
            pull = 0.18 * math.sin(math.pi * f)
            q = vadd(q, vmul(vsub(c, q), pull))
            r = 0.155 if j != 2 else 0.135
            m = base if f < 0.5 else bases[(bases.index(base) + 1) % 4 if base in ("base_a", "base_g") else (bases.index(base) - 1)]
            if glowing:
                m = "glow" if j in (1, 2, 3) else "glow_soft"
            put(q, r, MAT_IDX[m])


def particles(count, box, rmin, rmax, glow_frac=0.08, avoid=None):
    placed = 0
    tries = 0
    while placed < count and tries < count * 60:
        tries += 1
        c = [rnd.uniform(box[0][i], box[1][i]) for i in range(3)]
        if avoid and avoid(c):
            continue
        r = rnd.uniform(rmin, rmax)
        m = "particle_glow" if rnd.random() < glow_frac else "particle"
        if put(c, r, MAT_IDX[m]):
            placed += 1


def membranes(items):
    for c, r in items:
        put(c, r, MAT_IDX["membrane"], force=False)


# ---------------------------------------------------------------- variants
if variant in ("desktop", "tablet", "mobile"):
    env = dict(bot=(0.0025, 0.009, 0.0055), top=(0.010, 0.036, 0.021), left=(0.0015, 0.006, 0.004), leftk=1.6)
    lobes = [
        ((0.55, 0.45, -1.0), (1.05, 1.60, 0.46), 0.24, 0),     # lime light behind the helix
        ((0.15, 0.85, -0.6), (0.30, 0.48, 0.16), 0.30, 0),     # canopy glow above
        ((0.95, -0.15, -1.0), (0.06, 0.22, 0.13), 0.45, 0),    # green fill
        ((-0.35, 0.8, 0.55), (9.0, 10.0, 9.0), 0.10, 1),       # key softbox (front, above-left)
        ((-0.9, 0.1, 0.4), (1.2, 1.5, 1.1), 0.25, 1),          # soft fill from the left
        ((1.0, 0.25, -0.15), (3.2, 4.2, 1.9), 0.10, 1),        # lime-white rim from the right
        ((0.1, -1.0, 0.2), (0.05, 0.12, 0.07), 0.6, 0),        # faint bounce from below
    ]
    if variant == "desktop":
        W, H, fov = 2880, 1620, 34
        p0, p1 = [7.3, -9.0, -11.5], [1.3, 10.5, -21.0]
        glow = (11, 15)
        focus = 15.0
        aperture = 0.30
        mem = [([11.5, 6.5, -42], 6.5), ([-2.0, 9.5, -48], 5.0), ([15.0, -6.0, -36], 4.8), ([5.5, 1.0, -55], 9.0), ([9.0, -11.0, -9.5], 2.2)]
        pbox = ([-1.0, -9.0, -30.0], [13.0, 10.0, -9.0])
    elif variant == "tablet":
        W, H, fov = 2048, 1536, 38
        p0, p1 = [6.0, -10.5, -14.5], [1.6, 11.5, -23.5]
        glow = (12, 16)
        focus = 17.4
        aperture = 0.28
        mem = [([9.5, 7.0, -42], 6.0), ([-1.5, 10.5, -48], 5.0), ([12.0, -6.5, -36], 4.6), ([4.5, 1.0, -55], 9.0)]
        pbox = ([-0.5, -9.0, -30.0], [11.0, 10.0, -9.0])
    else:  # mobile portrait: helix diagonal across the upper half, calm dark area at the bottom for text
        W, H, fov = 1170, 2080, 46
        p0, p1 = [5.0, 2.2, -11.0], [-4.4, 19.5, -20.5]
        glow = (8, 12)
        focus = 13.2
        aperture = 0.22
        mem = [([6.5, 11.0, -40], 6.0), ([-7.0, 15.0, -46], 5.0), ([8.0, 2.0, -34], 4.0)]
        pbox = ([-6.0, -1.0, -28.0], [8.0, 15.0, -8.0])
    W, H = int(W * scale), int(H * scale)
    spp = 64
    dna(p0, p1, glow_range=glow, t_pad=(4, 4))
    membranes(mem)
    if variant == "mobile":
        avoid = lambda c: c[1] / -c[2] < 0.05
    else:
        avoid = lambda c: (c[0] / -c[2]) < 0.02  # keep the left side clear for type
    particles(70 if variant != "mobile" else 55, pbox, 0.04, 0.16, avoid=avoid)
    cam, look, up = (0, 0, 0), (0, 0, -1), (0, 1, 0)
    if variant == "mobile":
        look = (0, 0.30, -1)
else:  # orbital — light composition for the "research focus" section (RNA-like single strand)
    env = dict(bot=(0.02, 0.04, 0.03), top=(0.85, 0.90, 0.82), left=(0.2, 0.24, 0.2), leftk=0.0)
    lobes = [
        ((0.1, 1.0, 0.35), (2.6, 2.7, 2.5), 0.45, 1),          # large overhead softbox
        ((-0.9, 0.3, 0.6), (1.4, 1.5, 1.35), 0.22, 1),         # strip light, left front
        ((0.6, 0.2, -1.0), (0.55, 0.85, 0.22), 0.5, 0),        # lime glow behind
        ((1.0, -0.2, 0.2), (-0.55, -0.50, -0.55), 0.40, 0),    # dark flags (define the glass edges)
        ((-1.0, -0.3, -0.2), (-0.45, -0.42, -0.45), 0.40, 0),
        ((0.0, 0.1, 1.0), (-0.25, -0.22, -0.25), 0.35, 0),
    ]
    W = H = int(1400 * scale)
    fov = 30
    spp = 64
    dna([-3.4, -5.6, -18.0], [3.6, 5.8, -21.0], R=1.9, glow_range=(8, 11), t_pad=(0, 0))
    focus = 20.0
    aperture = 0.10
    particles(18, ([-5.5, -5.5, -24], [5.5, 5.5, -15]), 0.05, 0.12, glow_frac=0.0)
    cam, look, up = (0, 0, 0), (0, 0, -1), (0, 1, 0)

with open(out, "w") as f:
    import os
    spp = int(os.environ.get("SPP", spp))
    f.write(f"image {W} {H} {spp}\n")
    f.write("camera %f %f %f %f %f %f %f %f %f %f %f %f\n" % (*cam, *look, *up, fov, aperture, focus))
    e = env
    f.write("bgk %f\n" % (0.30 if variant != "orbital" else 1.0))
    if variant == "orbital":
        f.write("bgcol 0.86 0.89 0.84\n")
    f.write("envbase %f %f %f %f %f %f %f %f %f %f\n" % (*e["bot"], *e["top"], *e["left"], e["leftk"]))
    for d, c, w, hard in lobes:
        f.write("lobe %f %f %f %f %f %f %f %d\n" % (*d, *c, w, hard))
    for k, (t, ior, rough, ab, em, ti) in MATS.items():
        if variant == "orbital":
            ab = tuple(x * 2.6 for x in ab)
        f.write("mat %d %f %f %f %f %f %f %f %f %f %f %f\n" % (t, ior, rough, *ab, *em, *ti))
    for s in spheres:
        f.write("s %f %f %f %f %d\n" % s)
print(f"{variant}: {len(spheres)} spheres, {W}x{H}", file=sys.stderr)
