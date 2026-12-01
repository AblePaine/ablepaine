# Project Status — `ablepaine.com`

## Current Milestone: Step 1 (`m1.0`) — Complete
- **Completed:** 2026-12-01
- **Scope:**
  - Adopted official Zilla Slab Bold horizontal PNG lockups (`logo-site-primary-w600/w1200.png` in `Header.astro`, `logo-site-reversed-w600/w1200.png` in `Footer.astro`) with `srcset`, exact aspect ratios, and clean `alt="AblePaine"`.
  - Redesigned `/` into the modular 3-lane Studio Hub (`HeroSpecPlate`, `AppsLane`, `GamesLane`, `ToolsLane`, `ManifestoStrip`, and `#newsletter`) with distinct `Core Meld`, `Rust Mono`, `Neon Circuit`, and `Copper Works` visual separation.
  - Added `src/data/newsletter.ts` and upgraded `NewsletterForm.astro` with the 4 topic interest checkboxes (`finance_business`, `ranch_rural`, `indie_games`, `all_releases` default-checked) preserving the live Kit endpoint (`https://app.kit.com/forms/10079829/subscriptions`) and omitting `name="tags[]"` while `kitTagId` values are `null`.
  - Built `/manifesto` (full doctrine + `v1.x` vs. `v2.0+` Fair Versioning table), `/support` (async email boundary, zero-JS native `<details>` FAQs, SmartScreen/Gatekeeper guide, and Windows/Linux/macOS SHA-256 commands), and `/terms` (perpetual license, studio-wide 30-day no-questions-asked refunds, Merchant of Record notice, prominent Records-Only software boundary, and warranty/liability).
  - Updated `public/llms.txt` with `/manifesto`, `/support`, `/terms`, 30-day refund policy, and records-only summary.
  - Added `src/data/__tests__/step1.test.ts` validating `newsletter.ts`, third-party domain exclusions, unreleased-title guards, `$79` leak guard, and the `<= 350`-line file cap across `src/`.

## Verification Results (Step 1)
- `npx astro check`: **PASS** (25 files, 0 errors, 0 warnings, 0 hints)
- `npm test` (`vitest run`): **PASS** (2 test files, 14/14 tests passing)
- `npm run build`: **PASS** (5 static pages: `/`, `/manifesto`, `/support`, `/terms`, `/privacy` + `sitemap-index.xml` / `sitemap-0.xml`)
- Source file length check (`src/`): **PASS** (longest file is `src/pages/support.astro` at 318 lines, all files `<= 350` lines)
- Built `dist/` audit: **PASS**
  - Official lockup PNGs (`logo-site-primary` + `logo-site-reversed`, `w600`/`w1200`) present on all 5 pages.
  - Canonical links verified as `https://www.ablepaine.com/` + route on all 5 pages.
  - Zero third-party font/tracker domains, zero excluded titles, zero personal/farm/location strings, zero `$79` leaks, zero `localhost` references.
  - Segmented Kit form emits live Kit `action`, all 4 `data-kit-segment` inputs, and `0` empty `name="tags[]"` attributes while `kitTagId` is `null`.
  - Internal link audit across all 5 built pages: zero broken links.
- Live dev server: Confirmed running on `http://100.81.87.117:5177/` — `/`, `/manifesto`, `/support`, `/terms`, `/privacy`, `/llms.txt`, `/robots.txt`, and all four `logo-site-*.png` lockups return HTTP `200`.

## Environment Notes
- `AGENTS.md` and `scripts/verify.sh` remain absent from the repo baseline (not created/edited per Step 1 constraints); all equivalent verification checks (`astro check`, `vitest run`, `astro build`, `<= 350`-line audit, `dist/` grep & link audit, and live port `5177` checks) were run directly.
- Kit interest segment `kitTagId` fields in `src/data/newsletter.ts` are intentionally `null` until populated from Kit; umbrella signups submit cleanly without invalid tag IDs.

## Prior Milestone: Step 0 (`m0.0`) — Complete (2026-12-01)
- Astro static scaffold, locked brand tokens/skins, self-hosted fonts, typed product/suite/engine catalog, baseline `/` and `/privacy`, `vercel.json`, `robots.txt`, `llms.txt`. Verified by Pip Test Round (5/5 pass).

## Next Milestone
- **Step 2:** Dedicated `/apps/[slug]` and `/games/[slug]` product pages and dual-state catalog status flip (`coming_soon` -> `live` / `wishlist`).
- **Step 3:** `/compare/[slug]` comparison pages and post-launch conversion polish.

## Pip Verification — Step 1 (2026-12-01)
- Independent re-runs by Pip: `astro check` 0 errors, `vitest` 14/14 (2 files), `astro build` clean (5 pages), longest `src/` file 318 lines, `dist/` audit all-zero (third-party domains, excluded titles, farm/location strings, `$79`, localhost). Lockup PNG present on all 5 built pages; canonicals on all 5.
- Kit form markup verified in the build: exactly 4 segment checkboxes with `data-kit-segment`, `all_releases` checked, zero rendered `name="tags[]"` inputs while IDs are null (the two `tags[]` strings in the HTML are the form JS selector, not inputs).
- **Pip Test Round (against dev server :5177): 5/5 PASS.** (1) Lockup + hero: PNG lockup serves 200 with srcset, spec plate complete, honest pre-launch note renders. (2) Lanes: all four `data-lane` skins present; PlotMyCash chips + Ledger family line, HerdRow Rust Mono + Herd & Land family line with no price, Breaker's Reach co-op colony pitch, Last Dynamo In Pre-Production, exactly 4 Lane C links. (3) Segmented Kit form as above. (4) Trust pages: manifesto versioning table, support `<details>` FAQs + SmartScreen/Gatekeeper + all three SHA-256 commands, terms refund/MoR/Records-Only; internal-link audit across all pages = zero 404s. (5) llms.txt carries /manifesto, /support, /terms + refund/records-only summary; canonicals use www. Visual/console layer (375px feel, drawer motion) remains the founder eyeball pass at http://100.81.87.117:5177/.
- `scripts/verify.sh` still absent from the repo (builder ran equivalents directly, as at Step 0); creating it remains an open hygiene item.
