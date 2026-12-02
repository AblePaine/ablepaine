# Step 2 (Portfolio Hub) — Family Story, Studio JSON-LD, Open Graph Metadata & Hub-and-Spoke `llms.txt`

## Objective
Complete the studio-authority layer of **`ablepaine.com`** as the AblePaine LLC portfolio hub:
1. Add a clear, honest **How Our Products Fit Together (`#families`)** section on `/` explaining AblePaine's buy-once family architecture and "each product lives in its own house" topology without promising unshipped products or release dates.
2. Emit clean, valid **JSON-LD structured data** (`Organization`, `WebSite`, and `ItemList` on `/`; `FAQPage` on `/support`) so search engines and AI answer engines accurately map AblePaine LLC, its 4 public portfolio entries, and its 4 verified live free web tools.
3. Polish **Open Graph & Twitter/X preview metadata** across all 5 studio pages using an existing verified brand image in `public/assets/`.
4. Upgrade `public/llms.txt` into a clean, machine-scannable **hub-and-spoke studio index**.

**Scope boundary:** Keep `ablepaine.com` strictly **portfolio-only**. Do **not** create `/apps/*`, `/games/*`, or `/compare/*` routes, checkout buttons, download/SHA-256 plates, or `plotmycash.com` redirects. Keep all 4 products at `status: 'coming_soon'` and `externalSiteLive: false`.

---

## Hard Constraints (Non-Negotiable)

### 1. Locked Founder Copy Rulings (Zero Regressions Across All Visible Copy, Meta Tags & JSON-LD)
- **No `"Anti-Subscription"` headlines, titles, or principle names:** Keep `"Buy Once. Offline First. No Subscriptions."` and `"Buy Once — No Subscriptions."` Never reintroduce `"The Anti-Subscription Software Studio"`.
- **Never write `"desktop apps"` in visitor-facing copy or metadata:** Label Lane A **"Applications"** everywhere; use **"applications"** and **"games"**. Cross-platform framing is computers today, mobile in the plan as each product is ready — no promises or dates.
- **Keep headline data-ownership claim prominent:** *"We never collect or store your data. Your files live on your machine, and we never touch them."*
- **Standing Content Rules:** Zero founder personal details, farm names, or location information anywhere. Zero references to how the studio's work is produced. Warm, concrete, plain nouns, zero SaaS buzzwords, zero hype, zero fake urgency.

### 2. Honest Family Story & Catalog Boundaries
- In the new `#families` section, explain the buy-once family philosophy cleanly using **only** locked public facts:
  - Every application stands completely on its own — buy once, no bundle required, no account required.
  - Explain how dedicated product sites work: each launched application and game gets its own domain with its own free tools, documentation, screenshots, and updates; `ablepaine.com` is the studio home connecting them.
  - Highlight only the two existing public families from `src/data/suites.ts`:
    - **PlotMy Ledger Family** (PlotMyCash — shared local-file ledger foundations; no unshipped sibling names or ship dates).
    - **Herd & Land family** (HerdRow — plain family line, explicitly **not** a suite upsell, **no price**).
  - Note simply that games may offer optional post-launch add-on packs — never bundled, never required to play — without promising unshipped DLC dates.
- **Strictly excluded everywhere (copy, JSON-LD, `llms.txt`):** `Arc Frontier`, `KEEL`, `Hull Breach`, `NoteNest`, `PlotMySolar`, `PlotMyInvoice`, `PlotMyDay`, `Solo Field Service`, `Household Vault`, `HomeReel`, `ClearMyLikes`, `DocumentVault`, `Beach Finds`, and `$79`.

### 3. Strict Privacy, Brand System & Workflow v2.3 Code Rules
- Stay within locked **Core Meld** tokens (`#16233F`, `#232428`, `#A63D29`, `#B87333`, `#FAFCF8`), self-hosted fonts (`Zilla Slab`, `Libre Franklin`, `IBM Plex Mono`), official PNG lockups in `public/assets/`, and the optional first-party **Umami** env-var hook. **Zero** third-party scripts, fonts, or trackers.
- Every file under `src/` MUST remain **<= 350 lines** (hard fail in `./scripts/verify.sh`).
- Do **not** edit `docs/PROMPT.md` or `scripts/verify.sh`. Do **not** run `git push`. Update `docs/STATUS.md` when finished.

---

## Deliverables

### 1. Family & Dedicated-House Story Component (`src/components/home/FamiliesSection.astro`)
- Place cleanly on `src/pages/index.astro` (id `families`, between the 3-Lane Directory and the Manifesto Strip — or integrated cleanly into the page rhythm) using Core Meld styling and crisp spec-plate accents.
- Pull family cards dynamically from `src/data/suites.ts` + `src/data/products.ts` (avoid hardcoding duplicate copy).
- Explain in warm, plain language:
  1. **Each Product Lives in Its Own House:** Every launched application or game gets its own dedicated site for guides, FAQs, screenshots, and free tools — `ablepaine.com` is the studio hub tying the portfolio together.
  2. **Shared Foundations, Zero Lock-In:** When applications share local-file foundations (like the *PlotMy Ledger Family*), each one still stands completely on its own — buy only what you need, own your files locally forever.
  3. **Herd & Land Family:** Plain family line for HerdRow (rural & livestock tools — clearly not an upsell bundle, no price stated).
- Keep mobile (`375px`) and desktop (`1280px`) layouts balanced with zero horizontal overflow.

### 2. Shared FAQ Data & Studio JSON-LD Builders (`src/data/supportFaqs.ts`, `src/data/studioJsonLd.ts`)
- Extract the visible studio FAQ items from `src/pages/support.astro` into a clean typed data module `src/data/supportFaqs.ts` so the visible `<details>` FAQs on `/support` and the `/support` `FAQPage` JSON-LD are guaranteed 100% identical (single source of truth).
- Create `src/data/studioJsonLd.ts` exporting pure TypeScript builders:
  - `buildOrganizationJsonLd()`: `Organization` schema for `AblePaine LLC` (`name: 'AblePaine'`, `legalName: 'AblePaine LLC'`, `url: 'https://www.ablepaine.com'`, `logo` pointing to the existing primary PNG lockup in `/assets/`, `email: 'mailto:contact@ablepaine.com'`, `sameAs: ['https://x.com/AblePaineLLC', 'https://github.com/AblePaine']`, plain-English studio description honoring all 3 Step 1 post-pass rulings).
  - `buildWebsiteJsonLd()`: `WebSite` schema for `https://www.ablepaine.com`.
  - `buildPortfolioItemListJsonLd(products, engines)`: `ItemList` schema cleanly listing:
    - The 4 public portfolio entries (`PlotMyCash`, `HerdRow`, `Breaker's Reach`, `The Last Dynamo`) with honest descriptions, platform strings (PlotMyCash: Linux, Windows — never Day-1 macOS), and NO dead internal `/apps/*` or `/games/*` URLs (link only to `https://www.ablepaine.com/#apps` / `#games` while `externalSiteLive === false`, switching automatically to `externalSiteUrl` once `true`; omit `offers` price on HerdRow).
    - The 4 verified live Lane C web tools (`DoughMatrix`, `MicroRadicle`, `Saponis`, `Weekend Atlas`) with their exact verified `https://` URLs.
  - `buildSupportFaqJsonLd(faqs)`: `FAQPage` schema generated directly from `src/data/supportFaqs.ts`.
- Wire `BaseLayout.astro` to accept an optional `jsonLd?: Record<string, unknown>[]` prop and render clean `<script type="application/ld+json">` tags in `<head>` using `set:html={JSON.stringify(item)}`.
- Attach `[buildOrganizationJsonLd(), buildWebsiteJsonLd(), buildPortfolioItemListJsonLd(products, engines)]` to `src/pages/index.astro`, and `[buildOrganizationJsonLd(), buildSupportFaqJsonLd(supportFaqs)]` to `src/pages/support.astro` (and `buildOrganizationJsonLd()` cleanly on `/manifesto`, `/terms`, `/privacy` as appropriate).

### 3. Open Graph & Social Meta Polish (`src/layouts/BaseLayout.astro` + all 5 pages)
- Inspect `public/assets/` and select an existing official horizontal lockup PNG (e.g., `logo-site-primary-w1200.png` or the exact existing filename) as the verified default `og:image` (`https://www.ablepaine.com/assets/<exact-filename>`).
- Ensure `BaseLayout.astro` outputs complete, clean metadata on every page (`/`, `/manifesto`, `/support`, `/terms`, `/privacy`):
  - Unique, ruling-compliant `<title>` and `<meta name="description">`
  - `<link rel="canonical" href="https://www.ablepaine.com/..." />`
  - `og:type`, `og:site_name` (`AblePaine`), `og:title`, `og:description`, `og:url`, `og:image`, `og:image:alt`
  - `twitter:card` (`summary_large_image`), `twitter:site` (`@AblePaineLLC`), `twitter:title`, `twitter:description`, `twitter:image`

### 4. Upgraded Hub-and-Spoke `public/llms.txt`
- Refine `public/llms.txt` into a clean, scannable markdown directory covering:
  - Studio overview (`AblePaine LLC`, `"Buy Once. Offline First. No Subscriptions."`, headline data-ownership claim, `contact@ablepaine.com`, `@AblePaineLLC`, `github.com/AblePaine`).
  - **Hub-and-Spoke Site Topology:** Plainly states `www.ablepaine.com` is the studio portfolio hub, and each launched application or game hosts its own dedicated documentation, guides, and storefront domain.
  - **Portfolio Applications & Games:** Accurate status for `PlotMyCash` (upcoming dedicated site `https://plotmycash.com`; Linux + Windows Day 1, macOS in progress; `$49` standard / `$39` Founding Launch Rate; 30-day no-questions-asked refund; PlotMy Ledger Family), `HerdRow` (in development; Herd & Land family; no price), `Breaker's Reach` (in development; sci-fi frontier co-op colony survival in MARA / Reef, offline-capable with P2P/LAN), and `The Last Dynamo` (in pre-production; Tesla-punk space-western turn-based grid tactics).
  - **Free Web Tools (Live):** Exact 4 verified URLs (`https://doughmatrix.com` — noting its structured JSON/MCP/`llms.txt` agent-ready calculators, `https://microradicle.com`, `https://saponis.app`, `https://myweekendatlas.com`).
  - **Studio Pages:** `/`, `/manifesto`, `/support`, `/terms`, `/privacy`.

### 5. Automated Tests (`src/data/__tests__/step2.test.ts`)
- Validate `buildOrganizationJsonLd`, `buildWebsiteJsonLd`, `buildPortfolioItemListJsonLd`, and `buildSupportFaqJsonLd` serialize to valid JSON with required schema.org `@context` and `@type` fields.
- Assert `buildPortfolioItemListJsonLd` contains all 4 public products + 4 live Lane C tools, contains zero `/apps/` or `/games/` URLs, sets zero price on HerdRow, does not claim Day-1 macOS on PlotMyCash, and switches PlotMyCash's URL to `https://plotmycash.com` when cloned with `externalSiteLive: true`.
- Assert the default `og:image` asset referenced in `BaseLayout.astro` exists on disk under `public/assets/`.
- Assert zero excluded/unannounced product names (`NoteNest`, `Arc Frontier`, `KEEL`, `Hull Breach`, `PlotMySolar`, `PlotMyInvoice`, `Household Vault`, `Solo Field Service`), zero `$79`, zero `"Anti-Subscription"` headlines/principles, zero `"desktop app(s)"`, and zero third-party tracker/font domains across `src/` and `public/llms.txt`.

---

## Acceptance Criteria
- `./scripts/verify.sh` passes green in one command (`astro check`, `vitest run`, `astro build`, every `src/` file `<= 350` lines, clean localhost scan).
- All 5 studio pages (`/`, `/manifesto`, `/support`, `/terms`, `/privacy`) build cleanly with valid JSON-LD, verified `og:image` asset URLs, and `https://www.ablepaine.com/...` canonicals.
- `/` displays the new `#families` section cleanly across desktop and `375px` mobile with zero overflow or unshipped promises.
- Portfolio-only boundaries remain intact (no `/apps/*` or `/games/*` routes, `externalSiteLive: false` on all 4 products).

---

## Pip Verification & Commit
- Run `./scripts/verify.sh` (confirm 0 errors, all Vitest suites passing, max file `<= 350` lines, localhost scan clean).
- Spot-check built `dist/index.html`, `dist/support/index.html`, and `public/llms.txt` for: (1) valid `Organization`/`WebSite`/`ItemList`/`FAQPage` JSON-LD, (2) verified `og:image` returning HTTP 200, (3) zero `"Anti-Subscription"`, `"desktop app"`, `$79`, excluded/unannounced product names, or third-party domains.
- Confirm dev server live on `http://100.81.87.117:5177/`, update `docs/CODEBASE_MAP.md` & `docs/STATUS.md`, and commit with: `feat(m2.0): add portfolio family story, studio JSON-LD, OG metadata, and hub-and-spoke llms.txt`.

## Pip Test Round Checklist
1. **Family & Hub Story section on `/`:** Open `http://100.81.87.117:5177/` at desktop (`1280px`) and mobile (`375px`) → The new *"How Our Products Fit Together"* (`#families`) section renders cleanly in Core Meld styling with zero horizontal overflow, explains the buy-once family model and dedicated-site topology plainly, references only the locked public families (*PlotMy Ledger Family* and *Herd & Land family* as a non-upsell family line), and mentions zero unannounced/excluded products or ship dates.
2. **Studio JSON-LD structured data on `/` and `/support`:** Inspect `<script type="application/ld+json">` tags in rendered HTML on `/` and `/support` → `/` outputs valid JSON-LD containing `Organization` (`AblePaine LLC`, `https://www.ablepaine.com`, `contact@ablepaine.com`), `WebSite`, and `ItemList` (4 public portfolio products + 4 verified live Lane C tools, zero `/apps/*` or `/games/*` internal URLs, zero HerdRow price); `/support` outputs valid `FAQPage` JSON-LD matching its visible `<details>` FAQs.
3. **Open Graph & social metadata with verified existing asset:** Inspect `<head>` meta tags across all 5 built pages (`/`, `/manifesto`, `/support`, `/terms`, `/privacy`) → Each page includes unique `og:title`, `og:description`, `og:url` (`https://www.ablepaine.com/...`), `og:image` pointing to a real file in `public/assets/` returning HTTP 200, and `twitter:card`; zero stale `"Anti-Subscription"` or `"desktop app(s)"` phrasing in any title or meta tag.
4. **Hub-and-spoke `llms.txt` & portfolio-only boundaries:** Fetch `/llms.txt` and check routes `/apps/plotmycash` and `/games/breakers-reach` → `/llms.txt` clearly describes `ablepaine.com` as the studio portfolio hub, notes `plotmycash.com` as PlotMyCash's upcoming dedicated home, lists all 4 verified live Lane C tools (including DoughMatrix's structured JSON/MCP/`llms.txt` interface), and omits excluded titles; `/apps/plotmycash` and `/games/breakers-reach` still return 404.
5. **Privacy, single-command verify & zero regressions:** Confirm `./scripts/verify.sh` passes green (0 `astro check` errors, all Vitest suites passing including `step2.test.ts`, every `src/` file `<= 350` lines), zero third-party network calls load on `/` or `/support`, Umami remains cleanly omitted with env unset, and all 4 products remain `externalSiteLive: false` linking safely to `#newsletter`.
