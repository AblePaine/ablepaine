# Step 0 — Repo Scaffold, Locked Brand System & Typed Data Catalog (`ablepaine.com`)

## Objective
Evolve the existing `ablepaine.com` repository **in place** from hand-authored static HTML into a clean **Astro (static output)** project deployed on Vercel, with the locked AblePaine brand system, per-lane visual skin tokens, self-hosted typography, first-party Umami analytics hook, and a strictly typed, unit-tested data catalog ready for Steps 1–2.

**Scope boundary:** Do **not** build out the full Step 1 Studio Home redesign, `/manifesto`, `/support`, `/terms`, or Step 2 dedicated product pages yet. Step 0 ships the clean Astro foundation, shared layout shell, preserved `/privacy` page, updated technical SEO files, and a minimal data-driven `/` baseline proving all tokens, assets, and catalog data work end-to-end.

---

## Hard Constraints (Non-Negotiable)
1. **Preserve Existing Repo Wiring & Assets:**
   - Work in place on the existing repo; do **not** delete `.vercel/` (if present), git history, or `vercel.json` domain/clean-URL routing rules.
   - Inventory and preserve all existing locked brand assets (Chevron Cut SVG/favicons, Zilla Slab Bold horizontal lockups `logo-site-primary-w1200.png` / `w600.png` and reversed navy variants) under `public/`. Do **not** redraw, modify, or replace the official mark or lockup.
2. **Astro Static Output + Tailscale Networking:**
   - Configure `astro.config.mjs` with `site: 'https://www.ablepaine.com'`, `output: 'static'`, and `@astrojs/sitemap`.
   - Dev server MUST bind to `0.0.0.0` (never `127.0.0.1` or `localhost`) and read the port allocated in `docs/ARCHITECTURE.md` (with `Number(process.env.PORT)` override).
   - Strict TypeScript (`tsconfig.json` extending `astro/tsconfigs/strict`).
   - Zero unnecessary client JavaScript (only minimal vanilla JS for the mobile nav drawer toggle).
3. **Strict Privacy & Zero Third-Party Calls:**
   - **Self-hosted fonts only** (`@fontsource/zilla-slab`, `@fontsource/libre-franklin`, `@fontsource/ibm-plex-mono` or local `.woff2` in `public/fonts/`). **Zero** calls to `fonts.googleapis.com`, `fonts.gstatic.com`, CDNs, Google Analytics, or Meta Pixel.
   - **First-party Umami hook:** Wire `BaseLayout.astro` to conditionally render `<script defer src={umamiSrc} data-website-id={umamiId}></script>` **only** when `import.meta.env.PUBLIC_UMAMI_SRC` and `import.meta.env.PUBLIC_UMAMI_WEBSITE_ID` are both non-empty. Document both variables in `.env.example` (do not commit real secrets or `.env`).
4. **Standing Content & Copy Rules (Apply to Every Public File & Data Entry):**
   - **Scrub any personal, farm-name, or location references** left over from the Nov 19 baseline (specifically remove any farm name on HerdRow). Zero founder personal details or location information anywhere in `src/` or `public/`.
   - Zero references to how the studio's work is produced.
   - Warm, concrete, plain nouns, no SaaS buzzwords, no hype, never promise unshipped features or dates.
5. **Workflow v2.3 Code Rules:**
   - Every source file in `src/` MUST stay **<= 350 lines** (hard fail in `scripts/verify.sh`).
   - Do **not** edit `docs/PROMPT.md` or `scripts/verify.sh`. Do **not** run `git push`.
   - Update `docs/STATUS.md` when finished.

---

## Deliverables

### 1. Astro + Vitest Project Scaffold
- Initialize Astro (static) + TypeScript + Vitest (`package.json` scripts: `dev`, `build`, `preview`, `check` -> `astro check`, `test` -> `vitest run`).
- Preserve/update `vercel.json` so clean URLs and `ablepaine.com` -> `https://www.ablepaine.com` canonical redirects remain intact for Astro's `dist/` output.
- Keep `public/robots.txt` and `public/llms.txt` intact and updated to reflect the locked rulings below (remove any stale farm name, Windows-only PlotMyCash claim, or inaccurate Breaker's Reach copy).

### 2. Locked Brand System & Per-Lane Skin Tokens (`src/styles/`)
Create modular CSS files (each well under 350 lines):
- `src/styles/tokens.css`:
  - **Core Meld (default `:root`):**
    - `--ap-ink: #16233F` (Lab Ink)
    - `--ap-charcoal: #232428` (Warm Charcoal)
    - `--ap-rust: #A63D29` (Rust Red)
    - `--ap-copper: #B87333` (Bench Copper)
    - `--ap-paper: #FAFCF8` (Paper)
  - Typography variables: `--font-display` (Zilla Slab Bold), `--font-sans` (Libre Franklin + system sans), `--font-mono` (IBM Plex Mono + monospace).
  - Consistent spacing, border, radius, and container-width tokens.
- `src/styles/skins.css`:
  - Scoped `[data-lane="..."]` CSS custom-property palettes ready for Steps 1–2:
    - `core-meld` (Studio default: Lab Ink, Charcoal, Copper, Rust, Paper)
    - `copper-works` (Lane C Free Web Tools: blue-steel + brushed copper + bronze plate accents)
    - `neon-circuit` (Lane B Indie Games: cyan / magenta / violet accents on near-black surface)
    - `rust-mono` (Rural / Ranch tools such as HerdRow: mottled rust patina accents on grained paper)
- `src/styles/base.css`: Reset, typography defaults, accessible focus states, responsive layout utilities.

### 3. Shared Layout Shell (`src/layouts/BaseLayout.astro` + `src/components/`)
- `BaseLayout.astro`:
  - `<head>` with `<link rel="canonical" ...>` (`https://www.ablepaine.com/...`), Open Graph / Twitter meta defaults, Chevron Cut favicons, self-hosted fonts, optional first-party Umami `<script>` from env vars.
  - Accessible skip-to-content link, `<Header />`, `<main>`, `<Footer />`.
- `Header.astro`: Official Zilla Slab Bold horizontal lockup linking to `/`, clean minimal nav links (pointing only to live Step 0 anchors/routes — zero 404 links), responsive mobile drawer toggle (accessible `aria-expanded` + Escape key close).
- `Footer.astro`: AblePaine LLC copyright, `contact@ablepaine.com`, `@AblePaineLLC`, GitHub `AblePaine`, and live links (`/privacy`, `/llms.txt`).

### 4. Typed Data Catalogs (`src/data/`)
Create strictly typed TypeScript schemas and data modules:
- `src/data/types.ts`: Interfaces for `Product`, `Suite`, `WebEngine`, `PlatformTarget`, `ProductStatus` (`'coming_soon' | 'wishlist' | 'live'`), `LaneSkin`, and `DownloadSpec` (pointing to `https://downloads.ablepaine.com/...` with `sha256` field).
- `src/data/suites.ts`:
  - `plotmy-ledger` (*PlotMy Ledger Family* — shared local-ledger bones; family membership only, no ship dates or implied promises).
  - `herd-and-land` (*Herd & Land Family* — family line for HerdRow; explicitly flagged `isSuiteUpsell: false`).
- `src/data/products.ts` — **Exactly 4 public catalog records** (single-flag `status` ready for Step 2 dual-state flip):
  1. **`plotmycash`**:
     - `lane: 'apps'`, `skin: 'core-meld'`, `status: 'coming_soon'`, `featuredOrder: 1`, `badge: 'Launching First'`, `suiteId: 'plotmy-ledger'`
     - `platforms`: Linux (`shipping`), Windows (`shipping`), macOS (`in_progress`, label: `'macOS in progress'`)
     - `pricing`: `{ currency: 'USD', standard: 49, founding: 39, foundingEndsDate: null, refundDays: 30 }`
     - `checkout`: `{ provider: 'paddle', priceId: null, downloadBaseUrl: 'https://downloads.ablepaine.com/plotmycash' }`
     - Copy highlights: Buy-once, offline cash-flow forecaster; local SQLite, CSV/OFX/QIF import, zero Plaid/bank-login middleman.
  2. **`herdrow`**:
     - `lane: 'apps'`, `skin: 'rust-mono'`, `status: 'coming_soon'`, `featuredOrder: 2`, `suiteId: 'herd-and-land'` (non-upsell family line)
     - `pricing: null` (**MUST remain `null` — do NOT enter $79 or any price anchor**)
     - Copy highlights: Offline cattle & livestock herd ledger for small-to-mid ranches; chute processing, calving/breeding, grazing, CattleMax import. **Zero farm name or location info.**
  3. **`breakers-reach`**:
     - `lane: 'games'`, `skin: 'neon-circuit'`, `status: 'coming_soon'`, `featuredOrder: 3`, `stage: 'active_dev'`
     - Locked pitch: Sci-fi frontier **co-op colony survival** in the MARA / Reef frontier setting; offline-capable with P2P/LAN play; zero microtransactions, zero live-service servers.
  4. **`the-last-dynamo`**:
     - `lane: 'games'`, `skin: 'neon-circuit'`, `status: 'coming_soon'`, `featuredOrder: 4`, `stage: 'pre_production'`, `visualTreatment: 'typographic_spec_card'`
     - Clearly tagged `"In Pre-Production"`; turn-based grid tactics in a dusty, blue-collar Tesla-punk space-western frontier; no concept graphic required; no promised release date.
  - **Excluded from `products.ts`:** `Arc Frontier`, `KEEL`, `Hull Breach`, `NoteNest`.
- `src/data/engines.ts` — **Exactly 4 verified live Lane C tools:**
  1. `DoughMatrix` (`https://doughmatrix.com`)
  2. `MicroRadicle` (`https://microradicle.com`)
  3. `Saponis` (`https://saponis.app`)
  4. `Weekend Atlas` (`https://myweekendatlas.com`)
  - **Excluded from `engines.ts`:** `PlotMySolar` web engine (no verified live URL yet).

### 5. Baseline Pages & Schema Hygiene Tests
- `src/pages/index.astro`: Clean, honest pre-launch baseline rendered inside `BaseLayout` directly from `src/data/products.ts` and `src/data/engines.ts` (preserving the live Spec Plate hero, four-principles summary, honest Coming Soon lede, Kit newsletter form preserved from the existing baseline, and rendering the 4 catalog cards + 4 Lane C links using their lane skins — ready for Step 1's full redesign).
- `src/pages/privacy.astro`: Port the live `/privacy` policy cleanly into `BaseLayout`, ensuring it accurately states zero telemetry in products, no third-party trackers/ad scripts, and cookie-free first-party analytics only.
- `src/data/__tests__/catalog.test.ts` (Vitest):
  - Validates all `products`, `suites`, and `engines` records (non-empty slugs, valid `status`, valid `skin`, valid `https://` URLs).
  - Asserts `plotmycash` has Linux & Windows as `'shipping'`, macOS as `'in_progress'`, standard price `49`, founding price `39`, and `refundDays === 30`.
  - Asserts `herdrow.pricing === null`.
  - Asserts `the-last-dynamo.stage === 'pre_production'` and `visualTreatment === 'typographic_spec_card'`.
  - Asserts `engines` has exactly 4 verified live tools (including `myweekendatlas.com`) and excludes `PlotMySolar`.
  - Asserts excluded titles (`NoteNest`, `Arc Frontier`, `KEEL`, `Hull Breach`) do not appear in `src/data/`.
  - Scans `src/` and `public/llms.txt` to fail if third-party tracker URLs (`google-analytics.com`, `googletagmanager.com`, `connect.facebook.net`, `fonts.googleapis.com`) appear anywhere.

---

## Acceptance Criteria
- `npx astro check`, `npm test`, and `npm run build` all pass with zero errors.
- `scripts/verify.sh` passes green (including `<= 350` lines per file in `src/`).
- Production build outputs clean static HTML/CSS in `dist/` with `sitemap-index.xml` / `sitemap-0.xml`, `/privacy`, `/robots.txt`, and `/llms.txt`.
- Zero network requests to Google Fonts or any third-party analytics/ad domain when loading `/` or `/privacy` in a browser.
- Every Turn 2 ruling is reflected accurately in data and rendered copy (no farm name, PlotMyCash Linux + Windows + "macOS in progress", HerdRow price unset, Breaker's Reach co-op colony survival MARA/Reef pitch, The Last Dynamo "In Pre-Production" typographic spec card, 4 Lane C links including Weekend Atlas).

---

## Pip Verification & Commit
- Run `./scripts/verify.sh` (confirm zero errors, zero `>350`-line source files, eyeball any `localhost` warnings).
- Spot-check built `dist/index.html` and `dist/privacy/index.html` for: (1) zero third-party script/font URLs, (2) zero farm-name/location remnants, (3) `www.ablepaine.com` canonical link tag.
- Start the Astro dev server bound to `0.0.0.0:<allocated-port>`, update `docs/CODEBASE_MAP.md` & `docs/STATUS.md`, and commit with: `feat(m0.0): scaffold Astro static site, locked brand tokens, and typed product catalog`.

## Pip Test Round Checklist
1. **Home renders cleanly with locked brand shell:** Open `http://<z4-host>:<port>/` in desktop and mobile (`375px`) viewports → Official Zilla Slab Bold lockup renders in the header, Spec Plate hero uses Core Meld colors (`#16233F`, `#A63D29`, `#B87333`, `#FAFCF8`), no broken images or console errors, and mobile nav drawer opens/closes cleanly.
2. **Zero third-party requests & self-hosted fonts:** Inspect browser Network tab on `/` and `/privacy` → zero requests to `fonts.googleapis.com`, `fonts.gstatic.com`, Google Analytics, or any third-party domain; Zilla Slab, Libre Franklin, and IBM Plex Mono load locally; Umami script is omitted cleanly when env vars are unset (no console error).
3. **Catalog data & Turn 2 rulings verified on `/`:** Inspect the rendered cards on `/` → PlotMyCash shows Linux + Windows and `"macOS in progress"` (not Day-1 macOS); HerdRow displays zero farm/location references and no locked price; Breaker's Reach describes sci-fi frontier co-op colony survival (MARA/Reef, offline/P2P/LAN); The Last Dynamo displays `"In Pre-Production"` with a typographic spec-card treatment; `Arc Frontier`, `KEEL`, `Hull Breach`, and `NoteNest` do not appear anywhere.
4. **Lane C free tools & `/privacy` navigation:** Verify all 4 Lane C links on `/` point to `doughmatrix.com`, `microradicle.com`, `saponis.app`, and `myweekendatlas.com` (and PlotMySolar is absent); click `/privacy` in the footer → renders cleanly inside `BaseLayout` with zero-telemetry / cookie-free first-party policy and returns to `/` cleanly.
5. **Technical SEO & static build artifacts:** Fetch `/robots.txt`, `/llms.txt`, and verify `dist/sitemap-index.xml` exists → `llms.txt` matches the locked rulings (no farm name, no Windows-only PlotMyCash claim, accurate Breaker's Reach pitch) and `<link rel="canonical">` uses `https://www.ablepaine.com`.
