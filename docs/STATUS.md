# Project Status — `ablepaine.com`

## Current Milestone: Step 2 Portfolio Hub (`m2.0`) — Complete
- **Completed:** 2026-12-02
- **Scope:**
  - Added `src/components/home/FamiliesSection.astro` (`#families` — *"How Our Products Fit Together"*) on `src/pages/index.astro` between `ToolsLane` and `ManifestoStrip`, explaining the buy-once standalone philosophy, dedicated-site-per-product topology (*"Each product lives in its own house"*), dynamically rendered `PlotMy Ledger Family` and `Herd & Land Family` (non-upsell, zero price) cards from `suites.ts` + `products.ts`, and optional post-launch game add-on pack boundaries.
  - Extracted `/support` visible FAQs into single-source `src/data/supportFaqs.ts` and created `src/data/studioJsonLd.ts` (`buildOrganizationJsonLd`, `buildWebsiteJsonLd`, `buildPortfolioItemListJsonLd`, `buildSupportFaqJsonLd`), re-exported cleanly via `src/data/jsonLd.ts`.
  - Wired `BaseLayout.astro` to emit verified Open Graph & Twitter/X metadata (`og:image` pointing to `/assets/logo-site-primary-w1200.png`, `og:image:alt`, `twitter:card: summary_large_image`, `twitter:site: @AblePaineLLC`) and clean per-page JSON-LD (`Organization` + `WebSite` + `ItemList` on `/`; `Organization` + `FAQPage` on `/support`; `Organization` on `/manifesto`, `/terms`, `/privacy`).
  - Upgraded `public/llms.txt` into a clean, machine-scannable hub-and-spoke studio index covering `AblePaine LLC`, hub-and-spoke topology, all 4 portfolio products, all 4 verified live Lane C tools (including DoughMatrix's structured JSON/MCP/`llms.txt` calculator interfaces), studio policies, and the 5 studio hub pages.
  - Added `src/data/__tests__/step2.test.ts` validating all JSON-LD builders, `externalSiteLive` toggle behavior, HerdRow price omission, PlotMyCash Day-1 platform accuracy, `FAQPage` single-source parity, `og:image` disk existence, `public/llms.txt` completeness, and standing content/privacy guards.
  - Kept strict portfolio-only boundaries intact (zero `/apps/*`, `/games/*`, or `/compare/*` routes; all 4 products remain `status: 'coming_soon'` and `externalSiteLive: false`).

## Verification Results (`m2.0`)
- `./scripts/verify.sh`: **PASS**
  - `npx astro check`: **PASS** (32 files, 0 errors, 0 warnings, 0 hints)
  - `npm test` (`vitest run`): **PASS** (4 test files, 33/33 tests passing including `step2.test.ts`)
  - `npm run build` (`astro build`): **PASS** (5 static pages: `/`, `/manifesto`, `/privacy`, `/support`, `/terms` + `sitemap-index.xml`)
  - Source file length check (`src/`): **PASS** (max 301 lines in `src/pages/support.astro`; all files `<= 350` lines)
  - `localhost` scan on `src/`: **PASS** (0 warnings)
- Built `dist/` audit: **PASS**
  - All 5 pages verified with unique `<title>` and `<meta name="description">`, `https://www.ablepaine.com/...` canonical URLs, verified `og:image: https://www.ablepaine.com/assets/logo-site-primary-w1200.png` + `og:image:alt`, and `twitter:card: summary_large_image` + `@AblePaineLLC`.
  - Valid parsed JSON-LD confirmed: `['Organization', 'WebSite', 'ItemList']` on `/`, `['Organization', 'FAQPage']` on `/support`, and `['Organization']` on `/manifesto`, `/terms`, and `/privacy`.
  - Zero occurrences of `"Anti-Subscription"`, `"desktop app(s)"`, `"$79"`, excluded/unannounced titles, third-party font/tracker domains, or Umami script tags when env vars are unset.
- Live dev server (`http://100.81.87.117:5177/`): **PASS**
  - HTTP `200` on `/`, `/manifesto`, `/support`, `/terms`, `/privacy`, `/llms.txt`, and `/assets/logo-site-primary-w1200.png`.
  - HTTP `404` on `/apps/plotmycash` and `/games/breakers-reach`.
  - Confirmed `id="families"` rendered on `/` and `"@type":"FAQPage"` rendered on `/support`.

## Environment Notes
- `AGENTS.md` is not present in the repository root.
- `docs/PROMPT.md` and `scripts/verify.sh` were left untouched per workflow constraints.
- Kit interest segment `kitTagId` fields in `src/data/newsletter.ts` remain `null` until populated from Kit; umbrella signups submit cleanly without invalid tag IDs.

## Prior Milestones
- **Step 0 Portfolio Topology Lock (`m0.1`) — Complete (2026-12-02):** Locked `ablepaine.com` strictly as the AblePaine LLC studio portfolio hub (removed internal `/apps/*` and `/games/*` routes, added `portfolioState.ts`, updated `llms.txt` and `support.astro`).
- **Step 2 (`m2.0`) — Superseded by `m0.1` Topology Lock (2026-12-01):** Internal product pages were prototyped here before locking the dedicated-site-per-product topology (`plotmycash.com` spun off into its own project).
- **Step 1 (`m1.0`) — Complete (2026-12-01):** Official Zilla Slab Bold PNG lockups, 3-lane Studio Home, segmented Kit form, `/manifesto`, `/support`, `/terms`, founder copy pass (`9c46915`).
- **Step 0 (`m0.0`) — Complete (2026-12-01):** Astro static scaffold, locked brand tokens/skins, self-hosted fonts, typed catalog, baseline `/` and `/privacy`, `vercel.json`, `robots.txt`, `llms.txt`.

## Pip Verification — Step 0 Portfolio Topology Lock (2026-12-02)
- `./scripts/verify.sh` (stamped from the web-ts template per the founder's pre-build note): **PASS** on Pip's own run — astro check 0 errors, 26/26 tests, 5 pages built, max src file 319 lines, localhost scan silent.
- Independent spot-checks by Pip: `dist/` contains no `apps/` or `games/` output; `src/data/products.ts` carries `externalSiteLive: false` on all 4 entries with only PlotMyCash holding an `externalSiteUrl` (`https://plotmycash.com`); zero `priceId`/`sha256`/`downloadBaseUrl` fields remain in the schema; `vercel.json` holds only the ablepaine.com → www host redirect (zero `plotmycash.com` rules); `public/llms.txt` leads with the studio portfolio hub framing. Forbidden-string audit of built text output: zero `Anti-Subscription`, zero `desktop app`, zero `$79` (counted with the dollar sign protected — an unprotected grep counts the digit 9 and lies), zero excluded titles in content (the 3 `KEEL` hits in the repo are the test suites' own forbidden-title lists).
- **Pip Test Round (dev server :5177): 5/5 PASS.** (1) `/`, `/manifesto`, `/support`, `/terms`, `/privacy` all 200; `/apps/plotmycash` and `/games/breakers-reach` correctly 404; H1 + data-ownership subhead live. (2) All 4 cards show "Dedicated site coming soon" and link to `#newsletter`; PlotMyCash chips + Ledger family + $49 anchor intact; Lane C = exactly the 4 live tools. (3) `getPortfolioCardAction` toggle tests pass inside verify.sh while committed data stays `externalSiteLive: false`. (4) `/support` carries the studio-level scope sentence (dedicated product help lives on each product's own site); `/terms` retains refund/MoR/Records-Only. (5) llms.txt + vercel.json as above; zero third-party strings in the build. Visual/console layer remains the founder eyeball pass at http://100.81.87.117:5177/.
- Note: the Step 2 product pages were removed by this refactor per the topology ruling; that work is preserved in git history (commit `93df8e6`) and is the natural starting material for the future dedicated `plotmycash.com` site project.

## Pip Verification — Step 2 Portfolio Hub (2026-12-02)
- `./scripts/verify.sh`: **PASS** on Pip's own run — astro check 0 errors, 33/33 tests (4 files), 5 pages built, max src file 301 lines, localhost scan silent.
- Independent checks by Pip: JSON-LD parses on `/` (Organization + WebSite + ItemList) and `/support` (Organization + FAQPage, single-source with the 4 visible `<details>` FAQs). ItemList holds exactly 8 entries — 4 products linked to `#apps`/`#games` anchors while `externalSiteLive: false`, 4 Lane C tools at their real URLs. PlotMyCash carries the only product `offers` (HerdRow, both games: none) and lists `operatingSystem: "Linux, Windows"` — no Day-1 macOS. OG/Twitter meta uniform across all 5 pages with `og:image` = the real `logo-site-primary-w1200.png` (serves 200 on the dev server). Excluded/unannounced names (incl. PlotMyInvoice, PlotMyDay, ClearMyLikes, DocumentVault, Beach Finds, HomeReel, Household Vault, Solo Field Service) audit at zero across all built pages + `llms.txt`, as do `Anti-Subscription`, `desktop app(s)`, and `$79`.
- **Pip Test Round (dev server :5177): 5/5 PASS.** (1) `#families` section live with the dedicated-house story and both locked families. (2) Studio JSON-LD as above. (3) OG metadata as above. (4) llms.txt hub-and-spoke with plotmycash.com noted as upcoming home; `/apps/plotmycash` still 404. (5) verify.sh green; all 4 products remain `externalSiteLive: false` → `#newsletter`. Visual/console layer remains the founder eyeball pass at http://100.81.87.117:5177/.
