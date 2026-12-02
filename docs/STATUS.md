# Project Status — `ablepaine.com`

## Current Milestone: Step 0 Portfolio Topology Lock (`m0.1`) — Complete
- **Completed:** 2026-12-02
- **Scope:**
  - Locked `ablepaine.com` strictly as the **AblePaine LLC studio portfolio hub** under the ruled topology doctrine (**each product lives in its own house**).
  - Removed internal product routes (`src/pages/apps/[slug].astro`, `src/pages/games/[slug].astro`), product-page-only components (`src/components/product/*`), and product-page-only modules (`src/data/productDetails.ts`, `src/data/productState.ts`, `src/data/__tests__/step2.test.ts`).
  - Refactored `src/data/types.ts` and `src/data/products.ts` to strip all checkout, Paddle `priceId`, download URL, and SHA-256 checksum fields, replacing them with clean outbound portfolio metadata (`externalSiteUrl`, `externalSiteLive`, `steamUrl`). Kept `externalSiteLive: false` across all 4 pre-launch products (`plotmycash.externalSiteUrl = 'https://plotmycash.com'`).
  - Added pure helper `getPortfolioCardAction(product)` in `src/data/portfolioState.ts` handling pre-launch waitlist (`#newsletter` + `"Dedicated site coming soon"`), live outbound product site (`externalSiteLive && externalSiteUrl` → `Visit <Name> →`), and Steam wishlist (`status === 'wishlist' && steamUrl` → `Wishlist on Steam →`).
  - Wired `src/components/home/AppsLane.astro`, `src/components/home/GamesLane.astro`, and `src/components/CatalogCard.astro` to consume `getPortfolioCardAction(product)` so flipping `externalSiteLive: true` switches cards cleanly to outbound product sites with zero dead links while `false`.
  - Updated `src/pages/support.astro` to frame studio-level support scope (*"Each launched AblePaine application and game hosts its own dedicated help, FAQ, and guides on its own site; general studio questions, refunds, and license help reach us via async email at `contact@ablepaine.com`"*), while preserving the general studio FAQ, 30-day refund pointer, and `#install-trust` OS warning & SHA-256 overview.
  - Updated `public/llms.txt` to describe `ablepaine.com` as the AblePaine LLC studio portfolio hub linking out to dedicated product sites (noting `https://plotmycash.com` as PlotMyCash's upcoming home), removed internal `/apps/*` and `/games/*` URLs, and aligned `astro.config.mjs` default dev port to `5177` (with `process.env.PORT` override).
  - Simplified `src/data/jsonLd.ts` to studio `Organization` JSON-LD only and verified `vercel.json` has zero `plotmycash.com` redirect rules.
  - Added `src/data/__tests__/portfolio.test.ts` and updated `src/data/__tests__/catalog.test.ts` to cover outbound toggle states, schema boundaries, route absence, `vercel.json`, `public/llms.txt`, and all copy/privacy regressions.
  - Created `docs/PRD.md` and updated `docs/ARCHITECTURE.md`, `docs/CODEBASE_MAP.md`, and `docs/STATUS.md`.

## Verification Results (`m0.1`)
- `./scripts/verify.sh`: **PASS**
  - `npx astro check`: **PASS** (28 files, 0 errors, 0 warnings, 0 hints)
  - `npm test` (`vitest run`): **PASS** (3 test files, 26/26 tests passing)
  - `npm run build` (`astro build`): **PASS** (5 static pages: `/`, `/manifesto`, `/privacy`, `/support`, `/terms` + `sitemap-index.xml`)
  - Source file length check (`src/`): **PASS** (max 319 lines in `src/pages/support.astro`; all files `<= 350` lines)
  - `localhost` scan on `src/`: **PASS** (0 warnings)
- Built `dist/` audit: **PASS**
  - Zero `apps/` or `games/` directories in `dist/`; sitemap lists only the 5 studio pages.
  - Canonical links verified as `https://www.ablepaine.com/...`, official Zilla Slab Bold lockup PNG present, and valid `Organization` JSON-LD on all 5 pages.
  - All 4 home catalog cards render `"Dedicated site coming soon"` and `Get launch news →` pointing to `#newsletter` (zero live `plotmycash.com` or internal `/apps/*` links).
  - Zero occurrences of `"Anti-Subscription"`, `"desktop app(s)"`, `"$79"`, farm/location strings, excluded titles, third-party font/tracker domains, or Umami script tags when env vars are unset.
- Live dev server: Confirmed running on `http://100.81.87.117:5177/` — HTTP `200` on `/`, `/manifesto`, `/support`, `/terms`, `/privacy`, `/llms.txt`; HTTP `404` on `/apps/plotmycash` and `/games/breakers-reach`.

## Environment Notes
- `AGENTS.md` is not present in the repository root.
- `docs/PROMPT.md` and `scripts/verify.sh` were left untouched per workflow constraints.
- Kit interest segment `kitTagId` fields in `src/data/newsletter.ts` remain `null` until populated from Kit; umbrella signups submit cleanly without invalid tag IDs.

## Prior Milestones
- **Step 2 (`m2.0`) — Superseded by `m0.1` Topology Lock (2026-12-01):** Internal product pages were prototyped here before locking the dedicated-site-per-product topology (`plotmycash.com` spun off into its own project).
- **Step 1 (`m1.0`) — Complete (2026-12-01):** Official Zilla Slab Bold PNG lockups, 3-lane Studio Home, segmented Kit form, `/manifesto`, `/support`, `/terms`, founder copy pass (`9c46915`).
- **Step 0 (`m0.0`) — Complete (2026-12-01):** Astro static scaffold, locked brand tokens/skins, self-hosted fonts, typed catalog, baseline `/` and `/privacy`, `vercel.json`, `robots.txt`, `llms.txt`.

## Pip Verification — Step 0 Portfolio Topology Lock (2026-12-02)
- `./scripts/verify.sh` (stamped from the web-ts template per the founder's pre-build note): **PASS** on Pip's own run — astro check 0 errors, 26/26 tests, 5 pages built, max src file 319 lines, localhost scan silent.
- Independent spot-checks by Pip: `dist/` contains no `apps/` or `games/` output; `src/data/products.ts` carries `externalSiteLive: false` on all 4 entries with only PlotMyCash holding an `externalSiteUrl` (`https://plotmycash.com`); zero `priceId`/`sha256`/`downloadBaseUrl` fields remain in the schema; `vercel.json` holds only the ablepaine.com → www host redirect (zero `plotmycash.com` rules); `public/llms.txt` leads with the studio portfolio hub framing. Forbidden-string audit of built text output: zero `Anti-Subscription`, zero `desktop app`, zero `$79` (counted with the dollar sign protected — an unprotected grep counts the digit 9 and lies), zero excluded titles in content (the 3 `KEEL` hits in the repo are the test suites' own forbidden-title lists).
- **Pip Test Round (dev server :5177): 5/5 PASS.** (1) `/`, `/manifesto`, `/support`, `/terms`, `/privacy` all 200; `/apps/plotmycash` and `/games/breakers-reach` correctly 404; H1 + data-ownership subhead live. (2) All 4 cards show "Dedicated site coming soon" and link to `#newsletter`; PlotMyCash chips + Ledger family + $49 anchor intact; Lane C = exactly the 4 live tools. (3) `getPortfolioCardAction` toggle tests pass inside verify.sh while committed data stays `externalSiteLive: false`. (4) `/support` carries the studio-level scope sentence (dedicated product help lives on each product's own site); `/terms` retains refund/MoR/Records-Only. (5) llms.txt + vercel.json as above; zero third-party strings in the build. Visual/console layer remains the founder eyeball pass at http://100.81.87.117:5177/.
- Note: the Step 2 product pages were removed by this refactor per the topology ruling; that work is preserved in git history (commit `93df8e6`) and is the natural starting material for the future dedicated `plotmycash.com` site project.
