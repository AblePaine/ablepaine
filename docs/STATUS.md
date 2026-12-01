# Project Status — `ablepaine.com`

## Current Milestone: Step 2 (`m2.0`) — Complete
- **Completed:** 2026-12-01
- **Scope:**
  - Enriched `src/data/types.ts`, `src/data/productDetails.ts`, and `src/data/products.ts` with prominent data-ownership statements, concrete *What's Included* & *What We Refuse to Add* lists, product FAQs, conditional Records-Only notices (applications only), `kitSegmentKey`, and `release` download/checksum metadata (`https://downloads.ablepaine.com/plotmycash`), while keeping all 4 products honestly at `status: 'coming_soon'`.
  - Added pure TypeScript dual-state view model `src/data/productState.ts` (`getProductActionViewModel`) driving `'coming_soon'`, `'wishlist'`, and `'live'` UI states from the single `product.status` flag (strictly distinguishing Day-1 shipping OS builds from `"macOS in progress"` and omitting pricing where `pricing === null`).
  - Added JSON-LD builders in `src/data/jsonLd.ts` and extended `BaseLayout.astro` with optional `jsonLd` support to emit valid `Organization`, `SoftwareApplication` / `VideoGame`, and `FAQPage` structured data on all 4 product pages (no Day-1 macOS claim on PlotMyCash, no `offers` price on HerdRow or games).
  - Built modular product page components under `src/components/product/`: `ProductHero.astro`, `ProductActionPanel.astro`, `DownloadSpecPlate.astro`, `ProductProofVisual.astro`, `AppProofPreview.astro`, `GameProofPreview.astro`, `IncludedVsRefused.astro`, `RecordsOnlyNotice.astro`, `ProductFaq.astro`, and `ProductWaitlistSection.astro`.
  - Built static dynamic routes `src/pages/apps/[slug].astro` (`/apps/plotmycash`, `/apps/herdrow`) and `src/pages/games/[slug].astro` (`/games/breakers-reach`, `/games/the-last-dynamo`).
  - Updated `src/components/NewsletterForm.astro` with optional `defaultSegment` prop (pre-selecting matching product segment while keeping `/` default `all_releases` intact) and skin-aware styling across `core-meld`, `rust-mono`, and `neon-circuit`.
  - Updated `src/components/CatalogCard.astro` so all 4 home cards link cleanly to their canonical product pages (`Explore PlotMyCash →`, `Explore HerdRow →`, `Explore Breaker's Reach →`, `Explore The Last Dynamo →`).
  - Added `#install-trust` anchor to `src/pages/support.astro` and added all 4 canonical product URLs to `public/llms.txt`.
  - Added `src/data/__tests__/step2.test.ts` covering catalog completeness, `getProductActionViewModel` dual-state flips (`coming_soon` -> `live` and `wishlist`), JSON-LD output, and site-wide copy-ruling regression guards (zero `Anti-Subscription`, zero `desktop app(s)`, zero `$79`, zero excluded titles, zero third-party domains).

## Verification Results (Step 2)
- `npm run check` (`astro check`): **PASS** (41 files, 0 errors, 0 warnings, 0 hints)
- `npm test` (`vitest run`): **PASS** (3 test files, 23/23 tests passing)
- `npm run build` (`astro build`): **PASS** (9 static pages: `/`, `/apps/plotmycash`, `/apps/herdrow`, `/games/breakers-reach`, `/games/the-last-dynamo`, `/manifesto`, `/support`, `/terms`, `/privacy` + `sitemap-index.xml`)
- Source file length check (`src/`): **PASS** (longest file is `src/components/product/ProductActionPanel.astro` at 324 lines; all files `<= 350` lines)
- Built `dist/` audit: **PASS**
  - Valid parsed JSON-LD on all 9 pages (`Organization` on all; `SoftwareApplication` + `FAQPage` on `/apps/*`; `VideoGame` + `FAQPage` on `/games/*`; PlotMyCash `operatingSystem: "Linux, Windows"` with no macOS claim; zero `offers` on HerdRow or games).
  - Canonical links verified as `https://www.ablepaine.com/...` on all 9 pages.
  - Zero occurrences of `"Anti-Subscription"`, `"desktop app(s)"`, `"$79"`, excluded titles, scrubbed remnants, third-party font/tracker domains, or `localhost`.
  - Zero dollar price strings anywhere on `/apps/herdrow`.
  - Waitlist pre-selection verified (`finance_business` on PlotMyCash, `ranch_rural` on HerdRow, `indie_games` on Breaker's Reach & The Last Dynamo, `all_releases` on `/`) with zero empty `name="tags[]"` inputs.
  - Internal link audit across all 9 built pages (including `/` -> product cards and `/support#install-trust`): zero broken links.
- Live dev server: Confirmed running on `http://100.81.87.117:5177/` — HTTP `200` on `/`, `/apps/plotmycash`, `/apps/herdrow`, `/games/breakers-reach`, `/games/the-last-dynamo`, `/support`, `/terms`, `/manifesto`, `/privacy`, and `/llms.txt`.

## Environment Notes
- `AGENTS.md` and `scripts/verify.sh` remain absent from the repo baseline (not created/edited per Step 2 constraints); all equivalent verification checks (`astro check`, `vitest run`, `astro build`, `<= 350`-line audit, `dist/` JSON-LD/copy/link audit, and live port `5177` checks) were run directly.
- Kit interest segment `kitTagId` fields in `src/data/newsletter.ts` remain `null` until populated from Kit; umbrella signups submit cleanly without invalid tag IDs.

## Prior Milestones
- **Step 1 (`m1.0`) — Complete (2026-12-01):** Official Zilla Slab Bold PNG lockups, 3-lane Studio Home, segmented Kit form, `/manifesto`, `/support`, `/terms`, founder copy pass (`9c46915`). Verified by Pip Test Round (5/5 pass).
- **Step 0 (`m0.0`) — Complete (2026-12-01):** Astro static scaffold, locked brand tokens/skins, self-hosted fonts, typed catalog, baseline `/` and `/privacy`, `vercel.json`, `robots.txt`, `llms.txt`. Verified by Pip Test Round (5/5 pass).

## Next Milestone
- **Step 3:** `/compare/[slug]` comparison pages and post-launch conversion polish.
- **Step 4:** Live Paddle/Resend webhook checkout handlers and production flip of `plotmycash` (`status: 'live'`).

## Pip Verification — Step 2 (2026-12-01)
- `scripts/verify.sh` did not exist (third step running); Pip created it (astro check + vitest + astro build + `src/` <=350-line audit) and ran it green end-to-end: 0 check errors, 23/23 tests, 9 pages built, longest file 324 lines. The one-command gate now exists for future steps.
- Independent `dist/` spot-checks by Pip: JSON-LD parses on all 4 product pages with the correct types (Organization + SoftwareApplication/VideoGame + FAQPage); canonicals correct; data-ownership statement present on every product page; zero `Anti-Subscription`, zero `desktop app(s)`, zero `$79` (verified with properly-quoted counts), zero prices of any kind on HerdRow; all 4 products remain `status: 'coming_soon'` in `products.ts`.
- **Pip Test Round (dev server :5177): 5/5 PASS.** (1) Home cards link to all 4 product pages, all HTTP 200, copy rulings clean in built output. (2) PlotMyCash: Core Meld, Applications breadcrumb, data-ownership callout, Linux/Windows + `macOS in progress`, Ledger family plate, $49/$39 with no countdown, sample forecast preview, Included vs Refused, Records-Only notice, `<details>` FAQs, waitlist pre-checks Finance & Business Apps. (3) HerdRow Rust Mono + Herd & Land line + no price; Breaker's Reach Neon Circuit co-op colony pitch; Last Dynamo In Pre-Production typographic spec card. (4) Dual-state view model + live/wishlist branches covered by the passing Vitest suite; `/support#install-trust` anchor live. (5) JSON-LD valid, llms.txt carries all 4 product URLs. Visual/console layer remains the founder eyeball pass at http://100.81.87.117:5177/.
