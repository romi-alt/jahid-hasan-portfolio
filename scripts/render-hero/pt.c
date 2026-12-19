/*
 * pt.c — small spectral-free path tracer used to render the portfolio's illustrative hero imagery.
 * Original work for this project (no third-party assets). Scene = spheres only (glass, rough glass,
 * thin membranes, emitters) lit by an analytic environment. Thin-lens depth of field, BVH acceleration.
 *
 * Build: gcc -O3 -march=native -fopenmp -o pt pt.c -lm
 * Usage: pt scene.txt out.raw   (scene format written by scene.py; output = float32 RGB + float32 coverage)
 */
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>

typedef struct { double x, y, z; } V;
static inline V v(double x, double y, double z) { V r = {x, y, z}; return r; }
static inline V add(V a, V b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline V sub(V a, V b) { return v(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline V mul(V a, double s) { return v(a.x * s, a.y * s, a.z * s); }
static inline V vmul(V a, V b) { return v(a.x * b.x, a.y * b.y, a.z * b.z); }
static inline double dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline V cross(V a, V b) { return v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static inline V norm(V a) { double l = sqrt(dot(a, a)); return mul(a, 1.0 / l); }

/* xorshift RNG per thread */
static inline double rnd(uint64_t *s) { *s ^= *s << 13; *s ^= *s >> 7; *s ^= *s << 17; return (*s >> 11) * (1.0 / 9007199254740992.0); }

typedef struct { int type; double ior, rough; V absorb, emit, tint; } Mat; /* type 0 glass, 1 emitter, 2 membrane */
typedef struct { V c; double r; int m; } Sph;
typedef struct { V lo, hi; int left, right, start, count; } Node;

static Sph *S; static int NS; static Mat M[32]; static int NM;
static Node *N; static int NN; static int *IDX;

/* environment lobes */
typedef struct { V dir, col; double width; int hard; } Lobe;
static Lobe L[16]; static int NL; static V ENV_TOP, ENV_BOT, ENV_LEFT; static double ENV_LEFT_K, BGK = 1.0; static int HAS_BG = 0; static V BGCOL;

static V env(V d, int primary) {
  if (primary && HAS_BG) { double g = 0.5 + 0.5 * d.y; return add(mul(BGCOL, 0.96 + 0.06 * g), v(0, 0, 0)); }
  double t = 0.5 + 0.5 * d.y; t = t < 0 ? 0 : t > 1 ? 1 : t; t = t * t * (3 - 2 * t);
  V c = add(mul(ENV_BOT, 1 - t), mul(ENV_TOP, t));
  double lk = d.x < 0 ? fmin(1.0, -d.x * ENV_LEFT_K) : 0; /* darker toward the left: room for typography */
  c = add(mul(c, 1 - lk), mul(ENV_LEFT, lk));
  for (int i = 0; i < NL; i++) {
    double a = acos(fmax(-1.0, fmin(1.0, dot(d, L[i].dir))));
    double w;
    if (L[i].hard) { double e = (a - L[i].width) / (L[i].width * 0.35); w = e < 0 ? 1 : exp(-e * e * 4); }
    else w = exp(-(a * a) / (2 * L[i].width * L[i].width));
    c = add(c, mul(L[i].col, w * (primary ? BGK : 1.0)));
  }
  return c;
}

static void bounds(int i, V *lo, V *hi) { V r = v(S[i].r, S[i].r, S[i].r); *lo = sub(S[i].c, r); *hi = add(S[i].c, r); }

static int build(int start, int count) {
  int ni = NN++;
  Node *n = &N[ni];
  V lo = v(1e30, 1e30, 1e30), hi = v(-1e30, -1e30, -1e30);
  for (int k = start; k < start + count; k++) {
    V a, b; bounds(IDX[k], &a, &b);
    lo = v(fmin(lo.x, a.x), fmin(lo.y, a.y), fmin(lo.z, a.z)); hi = v(fmax(hi.x, b.x), fmax(hi.y, b.y), fmax(hi.z, b.z));
  }
  n->lo = lo; n->hi = hi; n->start = start; n->count = count; n->left = n->right = -1;
  if (count <= 3) return ni;
  V e = sub(hi, lo); int ax = e.x > e.y && e.x > e.z ? 0 : e.y > e.z ? 1 : 2;
  /* sort by centroid on axis (insertion sort is fine for a few hundred spheres) */
  for (int a = start + 1; a < start + count; a++) {
    int key = IDX[a]; double kv = ax == 0 ? S[key].c.x : ax == 1 ? S[key].c.y : S[key].c.z; int b = a - 1;
    while (b >= start) { double bv = ax == 0 ? S[IDX[b]].c.x : ax == 1 ? S[IDX[b]].c.y : S[IDX[b]].c.z; if (bv <= kv) break; IDX[b + 1] = IDX[b]; b--; }
    IDX[b + 1] = key;
  }
  int half = count / 2;
  int l = build(start, half); int r = build(start + half, count - half);
  N[ni].left = l; N[ni].right = r; N[ni].count = 0;
  return ni;
}

static inline int hitbox(V o, V inv, V lo, V hi, double tmax) {
  double t1 = (lo.x - o.x) * inv.x, t2 = (hi.x - o.x) * inv.x;
  double tmin = fmin(t1, t2), tmx = fmax(t1, t2);
  t1 = (lo.y - o.y) * inv.y; t2 = (hi.y - o.y) * inv.y; tmin = fmax(tmin, fmin(t1, t2)); tmx = fmin(tmx, fmax(t1, t2));
  t1 = (lo.z - o.z) * inv.z; t2 = (hi.z - o.z) * inv.z; tmin = fmax(tmin, fmin(t1, t2)); tmx = fmin(tmx, fmax(t1, t2));
  return tmx >= fmax(tmin, 0) && tmin < tmax;
}

static inline double hitsph(int i, V o, V d, int far) {
  V oc = sub(o, S[i].c); double b = dot(oc, d), c = dot(oc, oc) - S[i].r * S[i].r, h = b * b - c;
  if (h < 0) return -1; h = sqrt(h);
  double t0 = -b - h, t1 = -b + h;
  if (far) return t1 > 1e-6 ? t1 : -1;
  if (t0 > 1e-6) return t0; if (t1 > 1e-6) return t1; return -1;
}

static int trace(V o, V d, double *tout, int skip) {
  V inv = v(1.0 / d.x, 1.0 / d.y, 1.0 / d.z);
  int stack[64], sp = 0, best = -1; double tb = 1e30; stack[sp++] = 0;
  while (sp) {
    Node *n = &N[stack[--sp]];
    if (!hitbox(o, inv, n->lo, n->hi, tb)) continue;
    if (n->left < 0) {
      for (int k = n->start; k < n->start + n->count; k++) {
        int i = IDX[k]; if (i == skip) continue;
        double t = hitsph(i, o, d, 0); if (t > 0 && t < tb) { tb = t; best = i; }
      }
    } else { stack[sp++] = n->left; stack[sp++] = n->right; }
  }
  *tout = tb; return best;
}

static V jitter(V n, double rough, uint64_t *s) {
  if (rough <= 0) return n;
  V p; do { p = v(rnd(s) * 2 - 1, rnd(s) * 2 - 1, rnd(s) * 2 - 1); } while (dot(p, p) > 1);
  return norm(add(n, mul(p, rough)));
}

static double fresnel(double cosi, double eta) { /* Schlick */
  double r0 = (1 - eta) / (1 + eta); r0 *= r0; double c = 1 - cosi; return r0 + (1 - r0) * c * c * c * c * c;
}

static V radiance(V o, V d, uint64_t *s, int *primaryHit) {
  V thr = v(1, 1, 1), acc = v(0, 0, 0);
  int inside = -1; /* index of the sphere the ray is inside (spheres never overlap) */
  int straight = 1; /* still travelling along the camera ray (only passed through membranes/emitters) */
  for (int depth = 0; depth < 14; depth++) {
    double t; int i;
    if (inside >= 0) { i = inside; t = hitsph(i, o, d, 1); if (t < 0) { inside = -1; continue; } }
    else i = trace(o, d, &t, -1);
    if (depth == 0) *primaryHit = i >= 0;
    if (i < 0) { acc = add(acc, vmul(thr, env(d, straight))); break; }
    Mat *m = &M[S[i].m];
    V p = add(o, mul(d, t));
    V nrm = norm(sub(p, S[i].c));
    if (inside >= 0) { /* Beer-Lambert absorption over the path inside */
      thr = vmul(thr, v(exp(-m->absorb.x * t), exp(-m->absorb.y * t), exp(-m->absorb.z * t)));
    }
    if (m->type == 1) { /* emitter: glows, and is semi-translucent */
      double ct = fabs(dot(nrm, d));
      acc = add(acc, vmul(thr, mul(m->emit, 0.35 + 0.65 * ct)));
      if (rnd(s) < 0.55) break;
      thr = vmul(thr, m->tint); o = add(p, mul(d, 1e-4)); inside = -1;
      /* pass through the emitter (treat as soft volume) */
      double t2 = hitsph(i, o, d, 1); if (t2 > 0) o = add(o, mul(d, t2 + 1e-4));
      continue;
    }
    int entering = dot(d, nrm) < 0;
    V n = entering ? nrm : mul(nrm, -1);
    n = jitter(n, m->rough, s);
    double cosi = -dot(d, n); if (cosi < 0) { cosi = -cosi; n = mul(n, -1); }
    if (m->type == 2) { /* thin membrane: Fresnel reflection, otherwise pass straight through with tint */
      /* deterministic split (noise-free): reflected environment added directly, transmitted ray continues */
      double F = fresnel(cosi, 1.0 / m->ior) * 1.6; if (F > 1) F = 1;
      V rd = norm(add(d, mul(n, 2 * cosi)));
      acc = add(acc, vmul(thr, mul(env(rd, 0), F * 0.8)));
      thr = mul(vmul(thr, m->tint), 1 - F * 0.8); o = add(p, mul(d, 1e-4));
      continue;
    }
    double eta = entering ? 1.0 / m->ior : m->ior;
    double k = 1 - eta * eta * (1 - cosi * cosi);
    double F = k < 0 ? 1 : fresnel(entering ? cosi : sqrt(fmax(0, k)), entering ? eta : 1.0 / eta);
    straight = 0;
    if (rnd(s) < F) {
      d = norm(add(d, mul(n, 2 * cosi))); o = add(p, mul(n, 1e-4));
      /* reflection keeps inside/outside state */
      if (!entering) inside = i;
    } else {
      d = norm(add(mul(d, eta), mul(n, eta * cosi - sqrt(k)))); o = add(p, mul(n, -1e-4));
      inside = entering ? i : -1;
      if (entering) thr = vmul(thr, m->tint);
    }
  }
  return acc;
}

int main(int argc, char **argv) {
  if (argc < 3) { fprintf(stderr, "usage: pt scene.txt out.raw\n"); return 1; }
  FILE *f = fopen(argv[1], "r"); if (!f) { perror("scene"); return 1; }
  int W, H, SPP; V cam, look, up; double fov, aperture, focus;
  char tag[32];
  S = malloc(sizeof(Sph) * 20000); NS = 0; NM = 0; NL = 0;
  while (fscanf(f, "%31s", tag) == 1) {
    if (!strcmp(tag, "image")) fscanf(f, "%d %d %d", &W, &H, &SPP);
    else if (!strcmp(tag, "camera")) fscanf(f, "%lf %lf %lf %lf %lf %lf %lf %lf %lf %lf %lf %lf", &cam.x, &cam.y, &cam.z, &look.x, &look.y, &look.z, &up.x, &up.y, &up.z, &fov, &aperture, &focus);
    else if (!strcmp(tag, "envbase")) fscanf(f, "%lf %lf %lf %lf %lf %lf %lf %lf %lf %lf", &ENV_BOT.x, &ENV_BOT.y, &ENV_BOT.z, &ENV_TOP.x, &ENV_TOP.y, &ENV_TOP.z, &ENV_LEFT.x, &ENV_LEFT.y, &ENV_LEFT.z, &ENV_LEFT_K);
    else if (!strcmp(tag, "bgcol")) { if (fscanf(f, "%lf %lf %lf", &BGCOL.x, &BGCOL.y, &BGCOL.z) != 3) return 1; HAS_BG = 1; }
    else if (!strcmp(tag, "bgk")) { if (fscanf(f, "%lf", &BGK) != 1) return 1; }
    else if (!strcmp(tag, "lobe")) { Lobe *l = &L[NL++]; fscanf(f, "%lf %lf %lf %lf %lf %lf %lf %d", &l->dir.x, &l->dir.y, &l->dir.z, &l->col.x, &l->col.y, &l->col.z, &l->width, &l->hard); l->dir = norm(l->dir); }
    else if (!strcmp(tag, "mat")) { Mat *m = &M[NM++]; fscanf(f, "%d %lf %lf %lf %lf %lf %lf %lf %lf %lf %lf %lf", &m->type, &m->ior, &m->rough, &m->absorb.x, &m->absorb.y, &m->absorb.z, &m->emit.x, &m->emit.y, &m->emit.z, &m->tint.x, &m->tint.y, &m->tint.z); }
    else if (!strcmp(tag, "s")) { Sph *s = &S[NS++]; fscanf(f, "%lf %lf %lf %lf %d", &s->c.x, &s->c.y, &s->c.z, &s->r, &s->m); }
  }
  fclose(f);
  IDX = malloc(sizeof(int) * NS); for (int i = 0; i < NS; i++) IDX[i] = i;
  N = malloc(sizeof(Node) * NS * 2 + 8); NN = 0; build(0, NS);
  fprintf(stderr, "spheres %d nodes %d image %dx%d spp %d\n", NS, NN, W, H, SPP);

  V fw = norm(sub(look, cam)), rt = norm(cross(fw, up)), upv = cross(rt, fw);
  double th = tan(fov * M_PI / 360.0), aspect = (double)W / H;
  float *img = calloc((size_t)W * H * 4, sizeof(float));
  int done = 0;
#pragma omp parallel for schedule(dynamic, 1)
  for (int y = 0; y < H; y++) {
    uint64_t s = 0x9E3779B97F4A7C15ULL ^ ((uint64_t)(y + 1) * 0xBF58476D1CE4E5B9ULL);
    for (int x = 0; x < W; x++) {
      V c = v(0, 0, 0); int hits = 0;
      int g = (int)sqrt((double)SPP);
      for (int k = 0; k < SPP; k++) {
        double sx = ((k % g) + rnd(&s)) / g, sy = ((k / g % g) + rnd(&s)) / g;
        if (k >= g * g) { sx = rnd(&s); sy = rnd(&s); }
        double px = (2 * ((x + sx) / W) - 1) * th * aspect, py = (1 - 2 * ((y + sy) / H)) * th;
        V dir = norm(add(add(fw, mul(rt, px)), mul(upv, py)));
        V o = cam;
        if (aperture > 0) { /* thin lens */
          V fp = add(cam, mul(dir, focus / dot(dir, fw)));
          double a = 2 * M_PI * rnd(&s), r = aperture * sqrt(rnd(&s));
          o = add(cam, add(mul(rt, r * cos(a)), mul(upv, r * sin(a))));
          dir = norm(sub(fp, o));
        }
        int ph = 0; V L0 = radiance(o, dir, &s, &ph); hits += ph;
        /* clamp fireflies */
        double mx = fmax(L0.x, fmax(L0.y, L0.z)); if (mx > 24) L0 = mul(L0, 24 / mx);
        c = add(c, L0);
      }
      size_t q = ((size_t)y * W + x) * 4;
      img[q] = c.x / SPP; img[q + 1] = c.y / SPP; img[q + 2] = c.z / SPP; img[q + 3] = (float)hits / SPP;
    }
#pragma omp atomic
    done++;
    if (done % 64 == 0) fprintf(stderr, "\r%d/%d rows", done, H);
  }
  fprintf(stderr, "\n");
  FILE *o = fopen(argv[2], "wb"); fwrite(img, sizeof(float), (size_t)W * H * 4, o); fclose(o);
  return 0;
}
