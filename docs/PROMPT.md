# Step 0 (Portfolio Topology Lock) — Repo Scaffold, Brand System & Portfolio-Only Data Schema (`ablepaine.com`)

## Objective
Align and lock `ablepaine.com` as the **AblePaine LLC studio portfolio hub** under the ruled topology doctrine (**each product lives in its own house**). Preserve the existing Astro (static output) scaffold, Vercel project linkage, official PNG lockups in `public/assets/`, approved Step 1 pages (`/`, `/manifesto`, `/support`, `/terms`, `/privacy`), and all locked copy rulings — while refactoring the typed data schema, portfolio cards, technical SEO files, and tests strictly to a **portfolio-hub architecture** that links out to dedicated product sites (with zero internal product pages, zero product-specific help/docs, zero checkout/download rails, and zero `plotmycash.com` redirect rules).

**Scope boundary:** Do **not** create `/apps/[slug]`, `/games/[slug]`, `/compare/[slug]`, checkout buttons, or binary download/SHA-256 plates on `ablepaine.com`. Those belong exclusively to each product's dedicated site project (starting with the spun-off `plotmycash.com` project).

---

## Hard Constraints (Non-Negotiable)

### 1. Portfolio-Only Topology Doctrine
- `ablepaine.com` is the **studio portfolio site**: studio manifesto, 3-lane catalog (summaries, honest statuses, suite/family plates linking out to dedicated product homes once live), segmented Kit newsletter, and studio-level legal/support pages (`/manifesto`, `/support`, `/terms`, `/privacy`).
- **Remove any checkout, Paddle `priceId`, installer download URL, or SHA-256 checksum fields** from `ablepaine.com`'s product schema (`src/data/types.ts` & `src/data/products.ts`). Replace them with clean **outbound portfolio link metadata**:
  - `externalSiteUrl: string | null` (e.g., `'https://plotmycash.com'` for PlotMyCash)
  - `externalSiteLive: boolean` (MUST remain `false` for all 4 catalog entries while pre-launch — never link visitors to an unbuilt/dead domain; when `false`, cards display honest `"Dedicated site coming soon"` + link to `#newsletter`; flipping `externalSiteLive: true` automatically turns the card CTA into an outbound link to `externalSiteUrl`).
- Confirm `vercel.json` contains **zero** `plotmycash.com` redirect rules (preserve only `ablepaine.com` → `https://www.ablepaine.com` canonical/clean-URL wiring).

### 2. Locked Brand System, Stack & Privacy
- **Astro static output** (`site: 'https://www.ablepaine.com'`, `output: 'static'`, `@astrojs/sitemap`), strict TypeScript, dev server bound to `0.0.0.0` on port `5177` (with `process.env.PORT` override; never hardcode `localhost` or `127.0.0.1` in `src/`).
- **Locked Brand Assets & Tokens:** Preserve the official Zilla Slab Bold lockup PNGs in `public/assets/`, Chevron Cut SVG/favicons, **Core Meld** tokens (`#16233F`, `#232428`, `#A63D29`, `#B87333`, `#FAFCF8`), and scoped `[data-lane="..."]` skins (`core-meld`, `rust-mono`, `neon-circuit`, `copper-works`).
- **Strict Privacy:** Self-hosted fonts only (`Zilla Slab`, `Libre Franklin`, `IBM Plex Mono`) — zero Google Fonts or CDN calls. Keep the optional first-party **Umami** env-var hook (`PUBLIC_UMAMI_SRC` + `PUBLIC_UMAMI_WEBSITE_ID`) in `BaseLayout.astro` intact (renders cleanly only when both env vars are set; zero third-party scripts/cookies).

### 3. Locked Founder Copy Rulings & Standing Content Rules (Zero Regressions)
- **Zero founder personal details, farm names, or location information** anywhere in `src/` or `public/`. Zero references to how the studio's work is produced.
- **No `"Anti-Subscription"` headlines or principle names:** Keep Hero H1/title as `"Buy Once. Offline First. No Subscriptions."` and Manifesto Principle #1 as `"Buy Once — No Subscriptions."` Never reintroduce `"The Anti-Subscription Software Studio"`.
- **Never write `"desktop apps"` in visitor-facing copy:** Label Lane A **"Applications"** everywhere; use **"applications"** and **"games"**; frame Cross-Platform as computers today with mobile in the plan as each product is ready (no platform promises or dates). `"Desktop"` survives only in internal identifiers if unavoidable, never in visible copy or metadata.
- **Keep headline data-ownership claim prominent:** *"We never collect or store your data. Your files live on your machine, and we never touch them."*
- Warm, concrete, plain nouns, zero SaaS buzzwords, zero hype, zero fake urgency/countdowns, never promise unshipped features or dates.

### 4. Locked Catalog Rulings (`src/data/`)
- **`src/data/suites.ts`**:
  - `plotmy-ledger` (*PlotMy Ledger Family* — family membership only, no ship dates or implied promises).
  - `herd-and-land` (*Herd & Land family* — `isSuiteUpsell: false`, plain family line for HerdRow).
- **`src/data/products.ts` (Exactly 4 public portfolio entries):**
  1. **`plotmycash`**: `lane: 'apps'`, `skin: 'core-meld'`, `status: 'coming_soon'`, `badge: 'Launching First'`, `suiteId: 'plotmy-ledger'`, `externalSiteUrl: 'https://plotmycash.com'`, `externalSiteLive: false`, platforms: Linux (`shipping`), Windows (`shipping`), macOS (`in_progress`, label: `'macOS in progress'`), `pricing: { currency: 'USD', standard: 49, founding: 39, foundingEndsDate: null, refundDays: 30 }`.
  2. **`herdrow`**: `lane: 'apps'`, `skin: 'rust-mono'`, `status: 'coming_soon'`, `suiteId: 'herd-and-land'`, `externalSiteUrl: null`, `externalSiteLive: false`, **`pricing: null`** (NO `$79` or any price anywhere), zero farm/location text.
  3. **`breakers-reach`**: `lane: 'games'`, `skin: 'neon-circuit'`, `status: 'coming_soon'`, `stage: 'active_dev'`, `externalSiteUrl: null`, `externalSiteLive: false`, locked pitch: **sci-fi frontier co-op colony survival** in the MARA / Reef frontier setting, offline-capable with P2P/LAN play, zero microtransactions, zero live-service servers.
  4. **`the-last-dynamo`**: `lane: 'games'`, `skin: 'neon-circuit'`, `status: 'coming_soon'`, `stage: 'pre_production'`, `visualTreatment: 'typographic_spec_card'`, `externalSiteUrl: null`, `externalSiteLive: false`, tagged `"In Pre-Production"`, dusty blue-collar Tesla-punk space-western grid tactics, no concept graphic, no release date.
- **Excluded everywhere:** `Arc Frontier`, `KEEL`, `Hull Breach`, `NoteNest`, `PlotMySolar`.
- **`src/data/engines.ts` (Exactly 4 verified live Lane C tools):**
  - `DoughMatrix` (`https://doughmatrix.com`)
  - `MicroRadicle` (`https://microradicle.com`)
  - `Saponis` (`https://saponis.app`)
  - `Weekend Atlas` (`https://myweekendatlas.com`)

### 5. Workflow v2.3 Code Rules
- Every file in `src/` MUST remain **<= 350 lines** (hard fail in `scripts/verify.sh`).
- Do **not** edit `docs/PROMPT.md` or `scripts/verify.sh`. Do **not** run `git push`. Update `docs/STATUS.md` when finished.

---

## Deliverables

1. **Portfolio-Only Schema Refactor (`src/data/types.ts`, `src/data/products.ts`, `src/data/portfolioState.ts`):**
   - Strip checkout/download/SHA-256 fields from `Product` and replace with clean outbound-hub fields (`externalSiteUrl`, `externalSiteLive`, `steamUrl`).
   - Add a small pure helper `getPortfolioCardAction(product: Product)` in `src/data/portfolioState.ts`:
     - If `product.externalSiteLive && product.externalSiteUrl`: returns `{ kind: 'external_site', href: product.externalSiteUrl, label: 'Visit <Name> →', isExternal: true }`.
     - Else if `product.status === 'wishlist' && product.steamUrl`: returns `{ kind: 'steam_wishlist', href: product.steamUrl, label: 'Wishlist on Steam →', isExternal: true }`.
     - Else: returns `{ kind: 'waitlist', href: '#newsletter', label: 'Get launch news →', isExternal: false, note: 'Dedicated site coming soon' }`.
2. **Portfolio Card & Page Alignment (`src/components/home/*`, `src/pages/support.astro`, `public/llms.txt`):**
   - Wire `AppsLane.astro` and `GamesLane.astro` to consume `getPortfolioCardAction(product)` so every portfolio card cleanly switches from waitlist → outbound product site via a single boolean flip (`externalSiteLive: true`), with zero dead links while `false`.
   - Ensure `/support` clearly states studio-level support scope (*"Each launched AblePaine application and game hosts its own dedicated help, FAQ, and guides on its own site; general studio questions, refunds, and license help reach us via async email at `contact@ablepaine.com`"*), while preserving the general studio FAQ, 30-day refund pointer, and general checksum/install trust overview.
   - Ensure `/terms` preserves the studio-wide **30-day no-questions-asked refund policy**, Merchant of Record billing note, Fair Versioning (`v1.x` free forever), and prominent **Records-Only** boundary.
   - Update `public/llms.txt` so it explicitly describes `ablepaine.com` as the **AblePaine LLC studio portfolio hub** linking out to dedicated product sites (noting `plotmycash.com` as PlotMyCash's upcoming dedicated home) and adheres 100% to all three Step 1 post-pass copy rulings.
3. **Portfolio Hygiene & Topology Tests (`src/data/__tests__/portfolio.test.ts`):**
   - Verify `getPortfolioCardAction` cleanly handles pre-launch (`#newsletter`), live outbound (`https://plotmycash.com`), and Steam wishlist states.
   - Verify `plotmycash` carries `externalSiteUrl: 'https://plotmycash.com'`, `externalSiteLive: false`, Linux + Windows shipping, macOS `'in_progress'`, `$49` standard / `$39` founding, `refundDays: 30`.
   - Verify `herdrow.pricing === null`, zero `$79` strings anywhere, zero farm/location strings, zero excluded titles, zero third-party tracker/font domains, zero `"Anti-Subscription"` headlines/principles, and zero `"desktop app(s)"` in visitor-facing copy across `src/` and `public/llms.txt`.
   - Verify no `src/pages/apps/` or `src/pages/games/` internal product-page routes exist in this portfolio repo.

---

## Acceptance Criteria
- `./scripts/verify.sh` passes green in one command (`astro check`, `vitest run`, `astro build`, every `src/` file `<= 350` lines).
- Existing Step 1 pages (`/`, `/manifesto`, `/support`, `/terms`, `/privacy`) build cleanly into static `dist/` with official lockup PNGs, self-hosted fonts, optional Umami hook, and `https://www.ablepaine.com` canonicals.
- All 4 portfolio cards use `getPortfolioCardAction` cleanly with zero broken external links while pre-launch (`externalSiteLive: false`) and single-flag flip readiness for `https://plotmycash.com`.
- Zero regressions against the three Step 1 post-pass copy rulings or Turn 2 rulings.

---

## Pip Verification & Commit
- Run `./scripts/verify.sh` (confirm zero errors, zero `>350`-line source files, eyeball any `localhost` warnings).
- Spot-check built `dist/` pages and `public/llms.txt` for: (1) portfolio-only topology (no `/apps/*` or `/games/*` routes, no checkout/download bloat, no `plotmycash.com` redirect in `vercel.json`), (2) zero `"Anti-Subscription"` / `"desktop app"` / `$79` / farm-name / excluded-title / third-party strings, (3) official PNG lockup and `www.ablepaine.com` canonicals intact.
- Confirm dev server live on `http://100.81.87.117:5177/`, update `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/CODEBASE_MAP.md`, & `docs/STATUS.md`, and commit with: `refactor(m0.1): align ablepaine.com repo and catalog schema to portfolio-only topology`.

## Pip Test Round Checklist
1. **Portfolio-only routes & brand shell intact:** Open `http://100.81.87.117:5177/` at desktop (`1280px`) and mobile (`375px`) → Official Zilla Slab Bold PNG lockup renders cleanly, Hero H1 reads `"Buy Once. Offline First. No Subscriptions."` with the prominent data-ownership subhead, `/manifesto`, `/support`, `/terms`, and `/privacy` all return HTTP 200, and no `/apps/*` or `/games/*` routes exist.
2. **Outbound-ready portfolio cards & Turn 2 rulings:** Inspect all 4 catalog cards and 4 Lane C links on `/` → Lane A is labeled `"Applications"`, PlotMyCash shows Linux + Windows + `"macOS in progress"` + *PlotMy Ledger Family*, HerdRow shows *Herd & Land family* with no price and zero farm/location text, Breaker's Reach shows MARA/Reef co-op colony survival + P2P/LAN, The Last Dynamo shows `"In Pre-Production"` typographic spec card, all 4 cards link safely to `#newsletter` with honest pre-launch status while `externalSiteLive: false`, and Lane C lists exactly DoughMatrix, MicroRadicle, Saponis, and Weekend Atlas.
3. **Single-flag outbound toggle verified in tests:** Confirm `vitest run` (inside `./scripts/verify.sh`) passes `getPortfolioCardAction` tests proving flipping `externalSiteLive: true` switches PlotMyCash cleanly to `https://plotmycash.com` while keeping `externalSiteLive: false` in committed `src/data/products.ts`.
4. **Studio-level `/support`, `/terms`, and copy-ruling compliance:** Visit `/support`, `/terms`, and `/manifesto` → `/support` frames itself as studio-level support noting dedicated product help lives on each product's own site; `/terms` retains the 30-day no-questions-asked refund policy, MoR note, and Records-Only boundary; zero occurrences of `"Anti-Subscription"` headlines or `"desktop app(s)"` in visitor-facing copy.
5. **Privacy, `vercel.json`, and hub-and-spoke `llms.txt`:** Inspect Network tab, `vercel.json`, and `/llms.txt` → Zero third-party font/tracker requests, Umami omitted cleanly when env unset, zero `plotmycash.com` redirect in `vercel.json`, and `/llms.txt` accurately describes `ablepaine.com` as the studio portfolio hub pointing to dedicated product homes.
