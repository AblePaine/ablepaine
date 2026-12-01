# Project Status — `ablepaine.com`

## Current Milestone: Step 0 (`m0.0`) — Complete
- **Completed:** 2026-12-01
- **Scope:** Astro static scaffold, locked Core Meld & per-lane skin tokens, self-hosted Fontsource typography, shared `BaseLayout` / `Header` / `Footer` shell, conditional first-party Umami hook, strictly typed data catalog (`suites`, `products`, `engines`) with Vitest schema & hygiene suite, baseline `/` and `/privacy` pages, `vercel.json`, and updated `public/robots.txt` + `public/llms.txt`.

## Verification Results
- `npx astro check`: **PASS** (15 files, 0 errors, 0 warnings, 0 hints)
- `npm test` (`vitest run`): **PASS** (8/8 tests passing)
- `npm run build`: **PASS** (2 static pages `/index.html`, `/privacy/index.html` + `sitemap-index.xml` / `sitemap-0.xml` + self-hosted `.woff2` bundles in `dist/_astro/`)
- Source file length check (`src/`): **PASS** (all files `<= 280` lines, under the `350`-line limit)
- Built `dist/` audit: **PASS** (zero third-party tracker/font URLs, zero personal/farm/location remnants, `https://www.ablepaine.com` canonical links verified, conditional Umami script verified both enabled and omitted)
- Live dev server: Running on `0.0.0.0:4321` (Tailscale reachable at `http://100.81.87.117:4321/`; `/`, `/privacy`, `/robots.txt`, `/llms.txt`, and `/assets/ablepaine-mark-colorway-core-meld.svg` return HTTP 200)

## Environment Notes
- `AGENTS.md`, `docs/ARCHITECTURE.md`, and `scripts/verify.sh` were not present in the repo at Step 0 start; port `4321` (overridable via `PORT`) was used for the dev server, and equivalent verification checks (`astro check`, `vitest run`, `astro build`, `<= 350` line count audit, and `dist/` grep audit) were executed directly.
- Existing official Chevron Cut SVGs and PNG favicons (`public/assets/`) were preserved byte-for-byte; PNG horizontal lockups (`logo-site-primary-w1200.png` / `w600.png`) were not present in the repo baseline, so `Header.astro` renders the official Chevron Cut SVG mark paired with the self-hosted Zilla Slab Bold horizontal wordmark.

## Next Milestone
- **Step 1:** Full Studio Home redesign, `/manifesto`, `/support`, and `/terms` routes.
- **Step 2:** Dedicated product pages and dual-state catalog status flip (`coming_soon` -> `live` / `wishlist`).

## Pip Verification — 2026-12-01
- Independent re-runs by Pip: `astro check` 0 errors, `vitest` 8/8, `astro build` clean, longest `src/` file 280 lines, `dist/` audit clean (zero third-party URLs; the only farm-name string in the repo is the test suite's own forbidden-remnants list).
- `scripts/verify.sh` and `AGENTS.md` were absent from the repo baseline (builder noted this); equivalent checks run directly. A repo-local verify script remains an open Step 1 candidate.
- Official site lockup PNGs (primary + reversed, w1200/w600) added to `public/assets/` from the locked brand package — they were absent from the GitHub baseline. `Header.astro` still renders the SVG mark + Zilla Slab Bold wordmark for Step 0; adopting the PNG lockup in the header is a Step 1 call.
- Dev port allocated: **5177** (PORTS.md). Dev server runs on the Strix (build seat) at `http://100.81.87.117:5177/`.
- **Pip Test Round (2026-12-01, against the dev server on 5177):** Item 1 brand shell PASS (mark + Zilla wordmark serve 200, Spec Plate + Core Meld tokens present, drawer markup wired; visual/console layer is Brad's eyeball pass). Item 2 zero-third-party PASS (only external references are the Kit form action, Lane C/footer links, and the schema.org namespace; Umami omitted with env unset; fonts local). Item 3 catalog rulings PASS (macOS in progress, In Pre-Production, MARA/co-op pitch, excluded titles and farm/location strings all absent). Item 4 Lane C + privacy PASS (all 4 engine links, /privacy renders in layout). Item 5 SEO PASS (canonical, robots, llms rulings, sitemap-index present).
