# QA scripts (audit and Session 01)

Run from the repository root, against the static build served locally:

    node scripts/serve/static-server.mjs out 4500                     # new build
    node scripts/serve/static-server.mjs session-01/before-site 4501  # pre-Session-01 build (for "before" shots)

| Script | Purpose |
|---|---|
| `shots.mjs <base> <outdir> [routes]` | Full-page + fold screenshots at desktop 1440, tablet 820, mobile 390; writes `heights.json`; nav and footer states |
| `capture.mjs` | Audit capture at 9 viewports plus per-page metrics (expects the site on :4400; writes to `audit/`) |
| `func.mjs` | Functional matrix (audit baseline 69 pass / 3 fail / 2 partial / 2 blocked / 9 n/a) |
| `probe*.mjs` | Ad-hoc contrast, target-size and overflow probes |
| `bench*.mjs`, `gsite.mjs` | Benchmark-site captures used by the audit (read-only) |
| `issues.py` / `issues.json` | Source of the 46-issue register (`audit/20-MASTER-ISSUE-REGISTER.csv`) |

Playwright is loaded with `createRequire(process.cwd() + "/package.json")`, so run them from the repo root.
