# Step 2 — Dual-State Product Pages (`PlotMyCash`, `HerdRow`, `Breaker's Reach`, `The Last Dynamo`) — Launch #1 Ready

## Objective
Ship the reusable, single-flag dual-state product page architecture (`/apps/[slug]` and `/games/[slug]`) so **PlotMyCash** is 100% Launch #1 ready — ready for Paddle Billing underwriting immediately and ready to flip from `coming_soon` to `live` in 60 seconds once checkout rails clear — alongside dedicated pages for **HerdRow**, **Breaker's Reach**, and **The Last Dynamo**, wired directly from the `/` Studio Home cards.

**Scope boundary:** Do **not** build `/compare/[slug]` comparison pages (Step 3) or live Paddle/Resend webhook checkout handlers (Step 4) yet. Keep all 4 products at `status: 'coming_soon'` in `src/data/products.ts` so the site remains strictly honest pre-launch while the `live` and `wishlist` UI branches are fully built and unit-tested.

---

## Hard Constraints (Non-Negotiable)

### Locked Founder Copy Rulings (Step 1 Post-Pass — Zero Regressions)
1. **No `"Anti-Subscription"` headlines or principle names:** `"The Anti-Subscription Software Studio"` is retired. Never use `"Anti-Subscription"` as a headline, page title, metadata title, or principle name anywhere. Use `"Buy Once. Offline First. No Subscriptions."` and `"Buy Once — No Subscriptions."`
2. **Never write `"desktop apps"` in visitor-facing copy:** Always say **"applications"** (preferred over "apps") and **"games"**. Lane A is labeled **"Applications"** in all headings, breadcrumbs, nav items, and copy (keep `/apps/<slug>` strictly as the URL path for `ablepaine.com/apps/plotmycash` canonical compatibility). Cross-platform framing is *"Cross-Platform"*: computers today, mobile in the plan as each product is ready — no platform promises or dates. `"Desktop"` survives only in internal code identifiers, never in visible copy or metadata.
3. **Headline Data-Ownership Claim on Every Product Page:** Make the studio's data-ownership promise prominent (never buried in fine print) on every product page: *"We never collect or store your data. Your files live on your machine, and we never touch them."* (For games, pair with *"100% offline-capable. No forced accounts, no tracking, and we never collect or store your data."*)

### Standing Content, Brand & Workflow Constraints
4. **Standing Content Rules:** Zero founder personal details, farm names, or location information anywhere. Zero references to how the studio's work is produced. Warm, concrete, plain nouns, natural contractions, zero SaaS buzzwords, zero hype, zero fake urgency/countdowns, never promise unshipped features or dates.
5. **Product & Portfolio Rulings:**
   - **PlotMyCash (`/apps/plotmycash`):** `Core Meld` skin; Linux + Windows shipping Day 1, macOS explicitly labeled `"macOS in progress"` (never a Day-1 claim); *PlotMy Ledger Family* plate (family membership only, no sibling ship dates); `$49` standard / `$39` Founding Launch Rate (plainly dated when active, zero countdown timers); 30-day no-questions-asked refund; no demo build in v1.0.
   - **HerdRow (`/apps/herdrow`):** `Rust Mono` skin; *Herd & Land family* line (explicitly NOT a suite upsell); **`pricing: null`** (zero price or `$79` anywhere).
   - **Breaker's Reach (`/games/breakers-reach`):** `Neon Circuit` skin; locked pitch — sci-fi frontier **co-op colony survival** in the MARA / Reef frontier setting, offline-capable with P2P/LAN play, zero microtransactions, zero live-service servers.
   - **The Last Dynamo (`/games/the-last-dynamo`):** `Neon Circuit` skin; clearly tagged `"In Pre-Production"`; crisp **typographic spec-card** treatment (no fake concept art, no release date); turn-based grid tactics in a dusty, blue-collar Tesla-punk space-western frontier.
   - **Excluded Titles:** `Arc Frontier`, `KEEL`, `Hull Breach`, `NoteNest`, and `PlotMySolar` remain completely absent everywhere.
6. **Strict Privacy & Workflow v2.3 Code Rules:**
   - Keep self-hosted fonts and the optional first-party Umami hook in `BaseLayout.astro` intact; **zero** third-party scripts, fonts, or trackers.
   - Native HTML `<details>` for FAQs (zero unnecessary client JS).
   - Every source file under `src/` MUST remain **<= 350 lines** (split product page sections into focused components under `src/components/product/`).
   - Do **not** edit `docs/PROMPT.md` or `scripts/verify.sh`. Do **not** run `git push`. Update `docs/STATUS.md` when finished.

---

## Deliverables

### 1. Enriched Typed Product Catalog & Dual-State View Model (`src/data/`)
- Extend `src/data/types.ts` and `src/data/products.ts` (keeping each file `<= 350` lines; split long product details into `src/data/productDetails.ts` if needed) so every product includes:
  - `dataOwnershipNote: string` (prominent headline claim per Founder Ruling #3)
  - `included: string[]` (4–6 concrete, honest inclusions)
  - `refuseToAdd: string[]` (4–5 concrete refusals)
  - `faqs: Array<{ question: string; answer: string }>` (3–4 high-intent Q&As per product)
  - `recordsOnlyNotice?: string` (required for `plotmycash` and `herdrow`; omitted on games)
  - `kitSegmentKey: 'finance_business' | 'ranch_rural' | 'indie_games'` (used to pre-select the matching checkbox in the embedded waitlist form)
  - `release`: `{ version: string | null; downloadBaseUrl: string | null; downloads: Array<{ os: string; filename: string; sha256: string | null }> }` (populated with `https://downloads.ablepaine.com/plotmycash` structure for PlotMyCash so flipping `status: 'live'` renders the complete download/checksum plate immediately; keep `status: 'coming_soon'` on all 4 records).
  - `steamUrl?: string | null` (for future `status: 'wishlist'` on games).
- Create `src/data/productState.ts` exporting a pure TypeScript helper `getProductActionViewModel(product: Product)`:
  - Handles `'coming_soon'`, `'wishlist'`, and `'live'` cleanly from the single `product.status` flag.
  - In `'live'` mode: exposes `showCheckout: true`, `showDownloads: true`, `showChecksums: true`, `shippingPlatforms` (strictly platforms with `state === 'shipping'`, e.g., Linux + Windows only for PlotMyCash), `inProgressPlatforms` (e.g., `"macOS in progress"`), `standardPrice`, `foundingPrice` (only if active), and `refundDays`.
  - In `'wishlist'` mode: exposes `showSteamWishlist: true` (when `steamUrl` is set) + waitlist fallback.
  - In `'coming_soon'` mode: exposes honest pre-launch status badge, announced price anchor (ONLY when `product.pricing !== null`, so HerdRow displays zero price), and waitlist CTA.

### 2. Modular Dual-State Product Components (`src/components/product/`)
Create focused, reusable components (every file `<= 350` lines):
- **`ProductHero.astro`**: Lane skin wrapper (`data-lane={product.skin}`), breadcrumb (`Home / Applications / <Name>` or `Home / Games / <Name>`), title, honest status badge, concise subhead, platform chips (`shipping` vs. `in_progress` clearly distinguished), conditional **Suite / Family Plate** (rendered ONLY when `suiteId` exists; *PlotMy Ledger Family* for PlotMyCash; *Herd & Land family* non-upsell line for HerdRow), and the **prominent Data-Ownership Banner** right in the upper fold.
- **`ProductActionPanel.astro`**: Consumes `getProductActionViewModel(product)` to render:
  - `coming_soon`: Honest status note, PlotMyCash `$49` standard / `$39` Founding Launch Rate preview + 30-day refund badge (no price block for HerdRow), CTA jumping to `#product-waitlist`.
  - `wishlist`: Primary **Wishlist on Steam** CTA + waitlist link.
  - `live`: Buy-once price plate (standard + plainly dated Founding Launch Rate if set, zero countdowns), **Buy Once** Paddle-ready checkout button (`data-paddle-price-id`, clean fallback if `priceId` is null), **30-day no-questions-asked refund** & Fair Versioning (`v1.x` free forever) strip, and **`DownloadSpecPlate.astro`**.
- **`DownloadSpecPlate.astro`**: Renders shipping OS downloads (`downloads.ablepaine.com/...`), version label, monospace **SHA-256 checksum table** (`IBM Plex Mono`), `"macOS in progress"` note where applicable, and a direct link to `/support#install-trust` (plain-English SmartScreen/Gatekeeper install verification).
- **`ProductProofVisual.astro`**: Clean, honest static proof visuals (swappable to real screenshots later via an optional `screenshot` field, zero fabricated claims):
  - `plotmycash`: Clean static SVG/HTML **Sample 90-Day Cash-Flow Forecast Preview** (sample household running balance, bills/paychecks, dip alert, reconciled balance — labeled *"Sample forecast preview — local SQLite file, zero bank logins"*).
  - `herdrow`: Clean static **Sample Herd & Chute Ledger Spec Preview** (sample EID tag row, BQA withdrawal alert, pasture log — labeled *"Sample local herd view — works offline in the barn"*, zero farm/location names).
  - `breakers-reach`: Clean **Neon Circuit MARA / Reef Frontier Mission Spec Preview** (co-op colony survival, offline + P2P/LAN specs, zero fabricated gameplay art).
  - `the-last-dynamo`: Locked **Typographic Spec Card** (Zilla Slab + IBM Plex Mono Tesla-punk space-western dossier: 8 themed 3-rig squads, precursor dynamo coil, turn-based grid tactics, tagged *"In Pre-Production — No concept art or release date yet"*).
- **`IncludedVsRefused.astro`**: Two-column side-by-side plate: **What's Included** vs. **What We Refuse to Add**.
- **`ProductFaq.astro`**: Native `<details>` accordion (zero JS) rendering `product.faqs`.

### 3. Dynamic Product Routes, Home Wiring & Structured Data
- **`src/pages/apps/[slug].astro`** and **`src/pages/games/[slug].astro`**:
  - Static route generation (`getStaticPaths`) from `src/data/products.ts` producing:
    - `/apps/plotmycash`
    - `/apps/herdrow`
    - `/games/breakers-reach`
    - `/games/the-last-dynamo`
  - Compose `ProductHero`, `ProductActionPanel`, `ProductProofVisual`, `IncludedVsRefused`, conditional **Records-Only Software** notice (on `/apps/*`, linking to `/terms`), `ProductFaq`, and an embedded `NewsletterForm` (`#product-waitlist`).
- **Update `src/components/NewsletterForm.astro`**: Add an optional `defaultSegment?: string` prop so each product page pre-checks its relevant interest segment alongside (or instead of) *All Studio Releases*, while keeping `/` default behavior intact.
- **Update `/` Home Cards (`AppsLane.astro`, `GamesLane.astro`)**: Link each card cleanly to its new canonical product page (`/apps/plotmycash`, `/apps/herdrow`, `/games/breakers-reach`, `/games/the-last-dynamo`) with honest plain-noun link text (e.g., `Explore PlotMyCash →`, `Explore HerdRow →`, `Explore Breaker's Reach →`, `Explore The Last Dynamo →`), keeping zero `"desktop app"` or `"Anti-Subscription"` wording anywhere.
- **Add `#install-trust` anchor** on `src/pages/support.astro` (if not already present) so `DownloadSpecPlate` and product pages link directly to the SmartScreen/Gatekeeper & SHA-256 section.
- **JSON-LD Structured Data (`src/data/jsonLd.ts` + `BaseLayout.astro`):**
  - Support optional `jsonLd?: Record<string, unknown>[]` prop in `BaseLayout.astro`.
  - Emit valid JSON-LD on product pages: `Organization` (`AblePaine LLC`), `SoftwareApplication` (on `/apps/*`) or `VideoGame` (on `/games/*`, listing only shipping/announced OS honestly and omitting `offers` price where `pricing === null`), and `FAQPage` (generated from `product.faqs`).
- **Update `public/llms.txt`**: Add the 4 canonical product URLs (`/apps/plotmycash`, `/apps/herdrow`, `/games/breakers-reach`, `/games/the-last-dynamo`) and ensure `llms.txt` adheres 100% to all three Step 1 post-pass copy rulings.

### 4. Automated Unit & Copy-Hygiene Tests (`src/data/__tests__/step2.test.ts`)
- Validate all 4 products have non-empty `dataOwnershipNote`, `included`, `refuseToAdd`, `faqs`, and valid `kitSegmentKey`.
- Test `getProductActionViewModel`:
  - `plotmycash` at default `'coming_soon'` → `showCheckout: false`, `announcedPrice: 49`, `foundingPrice: 39`, `inProgressPlatforms` includes macOS.
  - Cloned `plotmycash` flipped to `'live'` → `showCheckout: true`, `showDownloads: true`, `showChecksums: true`, `shippingPlatforms` includes Linux and Windows ONLY (macOS stays in `inProgressPlatforms`).
  - Cloned `breakers-reach` flipped to `'wishlist'` with a Steam URL → `showSteamWishlist: true`.
  - `herdrow` → `pricing === null`, zero announced price.
- **Copy-Ruling Regression Tests** scanning `src/pages/`, `src/components/`, `src/data/`, and `public/llms.txt`:
  - Fail if `"Anti-Subscription"` (case-insensitive) appears in visitor-facing copy/headings/metadata.
  - Fail if `"desktop app"` or `"desktop apps"` (case-insensitive) appears in visitor-facing copy/headings/metadata.
  - Fail if `$79`, excluded titles (`NoteNest`, `Arc Frontier`, `KEEL`, `Hull Breach`, `PlotMySolar`), or third-party tracker/font domains appear anywhere.

---

## Acceptance Criteria
- `./scripts/verify.sh` passes green in one command (`astro check`, `vitest run`, `astro build`, every file in `src/` `<= 350` lines).
- All 4 canonical product pages build to static HTML (`/apps/plotmycash`, `/apps/herdrow`, `/games/breakers-reach`, `/games/the-last-dynamo`) and are linked from `/`.
- Every product page displays the prominent data-ownership statement, lane-matched skin, proof visual, *What's Included vs. What We Refuse to Add*, FAQs, and pre-selected waitlist form.
- Flipping `product.status` from `'coming_soon'` to `'live'` is cleanly handled by `getProductActionViewModel` + `ProductActionPanel` + `DownloadSpecPlate` (verified by unit tests), while `products.ts` remains cleanly at `'coming_soon'`.
- Valid JSON-LD (`Organization`, `SoftwareApplication`/`VideoGame`, `FAQPage`) and `https://www.ablepaine.com/...` canonicals render on all 4 product pages with zero third-party network calls.

---

## Pip Verification & Commit
- Run `./scripts/verify.sh` (confirm zero errors, zero `>350`-line source files, eyeball any `localhost` warnings).
- Spot-check built `dist/apps/plotmycash/index.html`, `dist/apps/herdrow/index.html`, `dist/games/breakers-reach/index.html`, and `dist/games/the-last-dynamo/index.html` for: (1) valid JSON-LD scripts, (2) zero `"Anti-Subscription"` / `"desktop app"` / `$79` / excluded-title / third-party domain strings, (3) `www.ablepaine.com` canonicals.
- Confirm the dev server on `http://100.81.87.117:5177/`, update `docs/CODEBASE_MAP.md` & `docs/STATUS.md`, and commit with: `feat(m2.0): add dual-state product pages for PlotMyCash, HerdRow, Breaker's Reach, and The Last Dynamo`.

## Pip Test Round Checklist
1. **Home-to-product navigation & copy-ruling compliance:** Open `http://100.81.87.117:5177/` and click all 4 product cards → Each routes cleanly (HTTP 200) to `/apps/plotmycash`, `/apps/herdrow`, `/games/breakers-reach`, and `/games/the-last-dynamo`; zero occurrences of `"Anti-Subscription"` or `"desktop app(s)"` in visible copy across `/` and all 4 product pages.
2. **PlotMyCash Launch #1 readiness (`/apps/plotmycash`):** Inspect `/apps/plotmycash` at desktop (`1280px`) and mobile (`375px`) → Core Meld skin, breadcrumb `Home / Applications / PlotMyCash`, prominent data-ownership callout in the upper fold, Linux + Windows chips plus `"macOS in progress"`, *PlotMy Ledger Family* plate, `$49` standard / `$39` Founding Launch Rate (no countdown timer), 30-day refund badge, sample cash-flow forecast preview, *What's Included vs. What We Refuse to Add*, Records-Only notice linking to `/terms`, native `<details>` FAQs opening/closing, and `#product-waitlist` pre-checking *Finance & Business Apps* with zero horizontal overflow.
3. **HerdRow & Games pages accuracy (`/apps/herdrow`, `/games/breakers-reach`, `/games/the-last-dynamo`):** Inspect all three pages → `/apps/herdrow` renders Rust Mono styling, *Herd & Land family* (not a suite upsell), **no price**, zero farm/location references, sample local herd preview, and Records-Only notice; `/games/breakers-reach` renders Neon Circuit styling with the MARA / Reef co-op colony survival + offline/P2P/LAN pitch; `/games/the-last-dynamo` renders Neon Circuit styling with the `"In Pre-Production"` typographic spec card and zero fake artwork or release dates.
4. **Dual-state toggle architecture verified:** Confirm `src/data/products.ts` keeps all 4 products at `status: 'coming_soon'` for honest pre-launch, `ProductActionPanel.astro` + `DownloadSpecPlate.astro` implement the `'live'` checkout/downloads/SHA-256/`/support#install-trust` branch cleanly, and Vitest dual-state tests for `coming_soon` → `live` (`plotmycash`) and `wishlist` (`breakers-reach`) pass green.
5. **JSON-LD structured data, privacy & `llms.txt`:** Inspect rendered `<script type="application/ld+json">` tags on `/apps/plotmycash` and `/games/breakers-reach`, check Network tab, and fetch `/llms.txt` → Valid `Organization`, `SoftwareApplication`/`VideoGame`, and `FAQPage` JSON-LD render (with no Day-1 macOS claim on PlotMyCash and no price offer on HerdRow); canonical tags use `https://www.ablepaine.com/...`; zero third-party network calls; `/llms.txt` includes all 4 product URLs and passes all copy rulings.
