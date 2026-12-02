# Project Status — `ablepaine.com`

## Current Milestone: Step 3 Final Studio Polish & Marketing Playbook (`m3.0`) — Complete
- **Completed:** 2026-12-02
- **Scope:**
  - Added optional `noindex` robots `<meta>` support to `src/layouts/BaseLayout.astro` and shipped a Core Meld branded `src/pages/404.astro` inside `BaseLayout` with a plain-spoken hub-and-spoke explanation and responsive recovery links (`/`, `/#apps`, `/#games`, `/#tools`, `/support`).
  - Added build-generated static `src/pages/catalog.json.ts` (`/catalog.json`) deriving `schemaVersion: '1.0'`, `studio`, `pages`, 2 locked `families`, 4 portfolio `products`, and 4 verified live `freeWebTools` directly from `suites.ts`, `products.ts`, and `engines.ts`, and linked `https://www.ablepaine.com/catalog.json` from `public/llms.txt`.
  - Authored `docs/MARKETING_PLAYBOOK.md` (194 lines, `<= 320` cap) covering all 6 studio operating sections: hub-and-spoke funnel & shared Kit tag taxonomy, Lane C cross-link snippet & DoughMatrix agent-distribution rollout spec, monthly 30-min solo operating SOP (GSC Generative AI impression share + Umami + X), ready-to-copy Studio Welcome & reusable 3-email launch sequence templates, reusable Lane A/B launch checklists, and the 60-second studio launch sync SOP.
  - Added `src/data/__tests__/step3.test.ts` validating `catalog.json.ts`'s `GET` handler & `buildStudioCatalog()`, `src/pages/404.astro`, `public/llms.txt`'s `/catalog.json` link, and `docs/MARKETING_PLAYBOOK.md` completeness, length, and locked copy compliance.
  - Kept strict portfolio-only boundaries intact (zero `/apps/*`, `/games/*`, or `/compare/*` routes; all 4 products remain `status: 'coming_soon'` and `externalSiteLive: false`; zero third-party scripts).

## Verification Results (`m3.0`)
- `./scripts/verify.sh`: **PASS**
  - `npx astro check`: **PASS** (35 files, 0 errors, 0 warnings, 0 hints)
  - `npm test` (`vitest run`): **PASS** (5 test files, 39/39 tests passing including `step3.test.ts`)
  - `npm run build` (`astro build`): **PASS** (6 static HTML pages including `dist/404.html`, plus `dist/catalog.json`, `sitemap-index.xml`, `robots.txt`, and `llms.txt`)
  - Source file length check (`src/`): **PASS** (max 301 lines in `src/pages/support.astro`; all files `<= 350` lines)
  - `localhost` scan on `src/`: **PASS** (0 warnings)
- Built `dist/` & Playbook audit: **PASS**
  - `dist/catalog.json` parses cleanly (`schemaVersion: '1.0'`, 2 families, 4 products, 4 live Lane C tools; PlotMyCash Linux+Windows shipping / macOS `in_progress` / `$49` & `$39` / `externalSiteLive: false`; HerdRow `pricing: null`).
  - `dist/404.html` renders inside `BaseLayout` with `<meta name="robots" content="noindex">`, official lockup header, footer, and recovery links (`/`, `/#apps`, `/#games`, `/#tools`, `/support`); `/404` excluded from `dist/sitemap-0.xml`.
  - Forbidden-string & third-party domain scan across all 14 built/docs outputs (`dist/` + `docs/MARKETING_PLAYBOOK.md`): **0 hits**.
- Live dev server (`http://100.81.87.117:5177/`): **PASS**
  - HTTP `404` with Core Meld branded 404 markup on `/apps/plotmycash` and `/nonexistent-page`.
  - HTTP `200` (`Content-Type: application/json; charset=utf-8`) valid JSON on `/catalog.json`.
  - HTTP `200` on `/` and `/llms.txt` (linking `https://www.ablepaine.com/catalog.json`).

## Prior Milestones
- **Step 2 Portfolio Hub (`m2.0`) — Complete (2026-12-02):** Added `#families` (`FamiliesSection.astro`), `supportFaqs.ts`, `studioJsonLd.ts` (`Organization`, `WebSite`, `ItemList`, `FAQPage`), verified OG/Twitter metadata in `BaseLayout.astro`, hub-and-spoke `public/llms.txt`, and `step2.test.ts`.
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
