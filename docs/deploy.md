# Deploying Budget BetterSiquijor

The build is static: `npm run build` → `dist/`. Because client-side routes (`/gaa`,
`/projects/…`, `/about`) are handled in the browser, unknown paths rewrite to
`/index.html` via [`vercel.json`](../vercel.json).

## Continuous Verification (`.github/workflows/check.yml`)

Every push to `main` and every pull request runs:

```yaml
- run: npm ci
- run: npm run lint
- run: npm run check
- run: npm run build
```

`npm run check` exits non-zero if any configured office name, district ID, or exclusion
drifts from the live BetterGov.ph Budget API, or if any FY 2020–2026 department-year sum
fails to reconcile.

## Production Host (Vercel)

Deployed at **<https://budget-bettersiquijor.vercel.app>** and connected to
`BetterSiquijor/transparency-portal` (`main` branch auto-deploys):

- **Framework:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **SPA Fallback:** `vercel.json` rewrites `/(.*)` → `/index.html`

## Link Previews & API Host

- `siteUrl` in `portal.config.ts` (`https://budget-bettersiquijor.vercel.app`) writes the
  canonical URL and Open Graph metadata into `dist/index.html` at build time.
- The portal reads `https://budget.bettergov.ph` directly (CORS-open and edge-cached)
  unless overridden by `api` in `portal.config.ts` or `VITE_API_BASE` at build time.
