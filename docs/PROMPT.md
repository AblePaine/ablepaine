# Step 1 — 3-Lane Studio Home Redesign, Segmented Kit Form & Core Trust Pages (`/manifesto`, `/support`, `/terms`)

## Objective
Upgrade `ablepaine.com` from the Step 0 baseline into the launch-ready **3-lane Studio Hub** so any visitor understands AblePaine within 5 seconds without cross-lane confusion, can subscribe with topic-segmented interests via Kit, and can review the studio's manifesto, self-serve support/install-verification guides, and plain-English terms/refund policy (required for Paddle Merchant of Record onboarding).

**Scope boundary:** Do **not** build dedicated `/apps/[slug]`, `/games/[slug]`, or `/compare/[slug]` routes yet (those ship in Steps 2 and 3). All product cards on `/` link cleanly to `#newsletter` for launch news until Step 2 introduces individual product pages.

---

## Hard Constraints (Non-Negotiable)
1. **Locked Brand System & Official Lockups:**
   - Adopt the official **Zilla Slab Bold** horizontal lockup PNGs now in `public/assets/` (inspect the exact filenames in `public/assets/` and pair the primary light-ground or reversed navy variant to match the header background contrast cleanly; provide `srcset` for `w600`/`w1200` where present and clean `alt="AblePaine"`).
   - Keep **Core Meld** (`#16233F`, `#232428`, `#A63D29`, `#B87333`, `#FAFCF8`) as the default studio ground and apply the scoped `[data-lane="..."]` tokens cleanly so the three lanes feel unmistakably distinct.
2. **Standing Content & Copy Rules:**
   - **Zero** founder personal details, farm names, or location information anywhere in copy, metadata, or legal text.
   - **Zero** references to how the studio's work is produced.
   - Warm, concrete, human, direct voice: plain nouns (*"Free Web Tools"*, *"Calculators"*, *"Coming soon"*), natural contractions, zero SaaS buzzwords, zero hype, zero fake urgency, never promise unshipped features or dates.
3. **Locked Turn 2 Product & Portfolio Rulings:**
   - **PlotMyCash:** Linux + Windows Day 1; label macOS explicitly as `"macOS in progress"`. Show family plate *"Part of the PlotMy Ledger Family"* (no sibling ship dates).
   - **HerdRow:** `Rust Mono` accent treatment; carry the *"Herd & Land family"* line (NOT a suite upsell). **NO price locked anywhere.**
   - **Breaker's Reach:** Locked pitch — sci-fi frontier **co-op colony survival** in the MARA / Reef frontier setting, offline-capable with P2P/LAN play, zero microtransactions, zero live-service servers.
   - **The Last Dynamo:** Clearly tagged `"In Pre-Production"` with a crisp **typographic spec-card** treatment (no placeholder/fake artwork, no promised release date).
   - **Lane C Free Web Tools:** Exactly 4 live links (**DoughMatrix**, **MicroRadicle**, **Saponis**, **Weekend Atlas**). **Omit** PlotMySolar, Arc Frontier, KEEL, Hull Breach, and NoteNest everywhere.
   - **Refund Policy:** Studio-wide **30-day no-questions-asked refund policy**.
4. **Strict Privacy & Technical Hygiene:**
   - Keep self-hosted fonts and the optional first-party Umami env-var hook in `BaseLayout.astro` intact. **Zero** third-party scripts, trackers, or external font CDNs.
   - Minimal vanilla JS only (mobile nav drawer; use native HTML `<details>` for FAQ accordions so they work with zero JS).
   - Every source file under `src/` MUST remain **<= 350 lines** (split into focused components under `src/components/`).
   - Do **not** edit `docs/PROMPT.md` or `scripts/verify.sh`. Do **not** run `git push`. Update `docs/STATUS.md` when finished.

---

## Deliverables

### 1. Header & Footer Polish (`src/components/Header.astro`, `src/components/Footer.astro`)
- **Header:**
  - Render the official Zilla Slab Bold PNG lockup from `public/assets/` (crisp sizing, proper aspect ratio, zero layout shift).
  - Clean single-row desktop nav + accessible mobile drawer (`375px` clean, no horizontal overflow):
    - `Desktop Apps` (`/#apps`)
    - `Indie Games` (`/#games`)
    - `Free Tools` (`/#tools`)
    - `Manifesto` (`/manifesto`)
    - `Support` (`/support`)
    - Accent link/button: `Get Launch News` (`/#newsletter`)
- **Footer:**
  - Compact studio mark/wordmark, AblePaine LLC copyright, `contact@ablepaine.com`, `@AblePaineLLC`, GitHub `AblePaine`.
  - Direct links to `/manifesto`, `/support`, `/terms`, `/privacy`, and `/llms.txt` (zero 404s).

### 2. Redesigned 3-Lane Studio Home (`src/pages/index.astro` + modular `src/components/home/*`)
Break into clean components (each `<= 350` lines):
- **Hero & Spec Plate (`HeroSpecPlate.astro`):**
  - Clear 5-second positioning: *"The Anti-Subscription Software Studio"* + concrete 1–2 sentence subhead explaining buy-once, offline-first desktop apps and indie games with no accounts, no subscriptions, and no telemetry.
  - Tactile **Spec Plate** (`IBM Plex Mono`, copper rule accents): `License: Buy once · Monthly Rent: $0 · Telemetry: 0 bytes · Refunds: 30-day no-questions-asked`.
  - Honest pre-launch status note driven dynamically from `products.ts` (renders honest *"Nothing is on sale yet — sign up below for launch news"* while all products are `coming_soon`).
  - Three quick lane-jump pills (*Desktop Apps · Indie Games · Free Web Tools*) so a rancher, budgeter, or gamer lands in their lane in one click.
- **Lane A — Desktop Apps (`#apps`, `AppsLane.astro`):**
  - Core Meld section header explaining native cross-platform desktop apps with open local files.
  - Renders `plotmycash` (*Launching First*, Core Meld card, Linux + Windows + `"macOS in progress"` chips, *PlotMy Ledger Family* line) and `herdrow` (`Rust Mono` card accent, *Herd & Land family* non-upsell line, no price) cleanly from `src/data/products.ts`.
  - Each card includes a concise *"What we refuse to add"* line (e.g., no Plaid/cloud lock-in; no barn-signal dependency) and an honest CTA (`Get launch news →` linking to `#newsletter`).
- **Lane B — Indie Games (`#games`, `GamesLane.astro`):**
  - Full-bleed dark **Neon Circuit** band (`data-lane="neon-circuit"`) visually separating games from business/ranch apps.
  - Renders `breakers-reach` (featured card with MARA / Reef co-op colony survival + offline/P2P/LAN pitch) and `the-last-dynamo` (clean **typographic spec-card** layout tagged `"In Pre-Production"` with Tesla-punk space-western tactics pitch and zero fake artwork).
- **Lane C — Free Web Tools (`#tools`, `ToolsLane.astro`):**
  - Distinct **Copper Works** band (`data-lane="copper-works"`) showcasing zero-account free calculators and field guides.
  - Renders the 4 verified live tools from `src/data/engines.ts` (**DoughMatrix**, **MicroRadicle**, **Saponis**, **Weekend Atlas**) with plain-noun labels and external links (`target="_blank" rel="noopener noreferrer"`).
- **Manifesto & Fair Versioning Strip (`ManifestoStrip.astro`):**
  - Four concise principles (*Buy once · Offline-first · No accounts · `v1.x` free forever*) + link to `/manifesto`.
- **Segmented Kit Newsletter Capture (`#newsletter`, `src/data/newsletter.ts` + `src/components/NewsletterForm.astro`):**
  - Create `src/data/newsletter.ts` holding the preserved live Kit form `actionUrl` (carried over from Step 0's working form) and the **4 interest segments**:
    1. `finance_business` — *Finance & Business Apps* (`kitTagId: null` until founder populates from Kit)
    2. `ranch_rural` — *Ranch & Rural Tools* (`kitTagId: null`)
    3. `indie_games` — *Indie Games* (`kitTagId: null`)
    4. `all_releases` — *All Studio Releases* (`kitTagId: null`, default checked)
  - In `NewsletterForm.astro`: render an accessible `<fieldset>` with all 4 interest checkboxes + email input + submit button.
  - **Safe submission rule:** When a segment's `kitTagId` is non-null, render `name="tags[]"` with `value={segment.kitTagId}` so Kit tags the subscriber natively; when `kitTagId` is `null`, omit `name="tags[]"` (keep `data-kit-segment={segment.key}`) so the umbrella Kit signup submits cleanly without invalid tag-ID errors until the founder plugs in the 4 IDs.
  - Include a plain-English low-frequency promise and link to `/privacy`.

### 3. Core Trust & Legal Pages
- **`src/pages/manifesto.astro` (`/manifesto`):**
  - Full AblePaine doctrine: Anti-Subscription, Offline & Local-First (open SQLite/CSV/JSON/PDF/HTML files, zero telemetry), No Forced Accounts, Cross-Platform Desktop First.
  - **Fair Versioning Policy Table (`v1.x` vs. `v2.0+`):** Plain-English comparison showing `v1.x` updates are free forever, optional `v2.0+` upgrades or optional add-on packs never break, nag, or expire `v1.x`.
- **`src/pages/support.astro` (`/support`):**
  - Clear expectation box upfront: **Self-serve guides + async email (`contact@ablepaine.com`) — zero live chat, zero phone trees, zero chatbots.**
  - Native `<details>` FAQ accordion (zero JS) covering: buy-once updates via `downloads.ablepaine.com` (no account needed), offline license verification (never phones home), local backups/migration, and the 30-day no-questions-asked refund process.
  - **Install Trust & Checksum Verification Guide:**
    - Calm, plain-English walkthrough for **Windows SmartScreen** (*More info → Run anyway*) and **macOS Gatekeeper** (*System Settings → Privacy & Security → Open Anyway*) explaining why independent installers show warnings prior to code-signing/notarization completion.
    - Copy-ready **SHA-256 verification commands** in `IBM Plex Mono` spec plates for Windows PowerShell (`Get-FileHash`), Linux (`sha256sum`), and macOS (`shasum -a 256`).
- **`src/pages/terms.astro` (`/terms`):**
  - Structured cleanly for Merchant of Record (Paddle Billing) underwriting:
    1. **Perpetual Buy-Once License & Fair Versioning** (`v1.x` updates free forever; personal/business use on the buyer's own devices; no DRM phone-home).
    2. **30-Day No-Questions-Asked Refund Policy** (studio-wide, full refund within 30 days by emailing `contact@ablepaine.com` with receipt/order ID).
    3. **Orders, Taxes & Merchant of Record** (direct checkout handled by AblePaine's Merchant of Record for payment processing, receipts, and applicable sales tax/VAT/GST).
    4. **Records-Only Software Boundary** (clear, prominent plain-English disclaimer: AblePaine desktop apps are local record-keeping and calculation tools only — they do not provide financial, accounting, tax, legal, medical, or veterinary advice and do not file taxes or regulatory reports; users own and verify their records and backups).
    5. **Warranty & Liability** (plain-English standard software terms for AblePaine LLC; zero founder personal/location details).
- **Update `public/llms.txt`:** Include `/manifesto`, `/support`, `/terms`, and the 30-day refund / records-only summary cleanly.

### 4. Automated Hygiene Tests (`src/data/__tests__/step1.test.ts`)
- Validate `newsletter.ts` defines the exact 4 required interest segments and preserves a valid `https://` Kit form action URL.
- Scan all `src/pages/*.astro`, `src/components/**/*.astro`, and `public/llms.txt` to assert:
  - Zero third-party tracker/font domains (`fonts.googleapis.com`, `google-analytics.com`, `googletagmanager.com`, `connect.facebook.net`).
  - Zero excluded titles (`NoteNest`, `Arc Frontier`, `KEEL`, `Hull Breach`, `PlotMySolar`).
  - No `$79` price string leaking onto HerdRow or anywhere on the site.

---

## Acceptance Criteria
- `./scripts/verify.sh` passes green (`astro check`, `vitest run`, `astro build`, every `src/` file `<= 350` lines).
- Official Zilla Slab Bold PNG lockup renders crisply in the header (no broken image, proper contrast).
- All 3 lanes on `/` are visually distinct (`Core Meld` / `Rust Mono` / `Neon Circuit` / `Copper Works`) with zero layout overflow at `375px` mobile and `1280px+` desktop.
- `/manifesto`, `/support`, `/terms`, and `/privacy` all render inside `BaseLayout` with clean `www.ablepaine.com` canonicals and zero dead links.
- Segmented Kit form displays all 4 checkboxes cleanly and submits safely to the existing Kit endpoint without invalid tag errors.

---

## Pip Verification & Commit
- Run `./scripts/verify.sh` (confirm zero errors, zero `>350`-line source files, eyeball any `localhost` warnings).
- Spot-check built `dist/` pages (`/`, `/manifesto`, `/support`, `/terms`, `/privacy`) for: (1) official lockup image loads from `/assets/`, (2) zero third-party script/font URLs, (3) zero farm/location or excluded-title strings, (4) `www.ablepaine.com` canonical tags.
- Restart/confirm the Astro dev server on `http://100.81.87.117:5177/`, update `docs/CODEBASE_MAP.md` & `docs/STATUS.md`, and commit with: `feat(m1.0): redesign 3-lane Studio Home, segmented Kit form, and /manifesto, /support, /terms`.

## Pip Test Round Checklist
1. **Official lockup & 5-second Hero on `/`:** Open `http://100.81.87.117:5177/` at desktop (`1280px`) and mobile (`375px`) → Official Zilla Slab Bold PNG lockup renders cleanly from `/assets/` (HTTP 200), Hero Spec Plate displays the anti-subscription positioning and honest pre-launch status, header nav and mobile drawer open/close with zero horizontal overflow or console errors.
2. **Visual separation across all 3 lanes:** Scroll `/` through `#apps`, `#games`, and `#tools` → Desktop Apps (`PlotMyCash` with Linux/Windows + `"macOS in progress"` + *PlotMy Ledger Family*; `HerdRow` with Rust Mono accent, *Herd & Land family*, no price, no farm name), Indie Games (dark Neon Circuit band with `Breaker's Reach` co-op colony survival pitch and `The Last Dynamo` `"In Pre-Production"` typographic spec card), and Free Web Tools (Copper Works band with exactly 4 live links including `myweekendatlas.com`, no PlotMySolar) are all visually distinct and accurate.
3. **Segmented Kit form UI & safe markup:** Inspect `#newsletter` on `/` → All 4 interest checkboxes (*Finance & Business Apps*, *Ranch & Rural Tools*, *Indie Games*, *All Studio Releases* default-checked) render with accessible labels, form `action` points to the live Kit endpoint, and unconfigured `null` tag IDs do not emit broken empty `tags[]` inputs.
4. **Core trust pages render cleanly with zero dead links:** Navigate via header/footer links to `/manifesto`, `/support`, `/terms`, and `/privacy` → `/manifesto` shows the `v1.x` vs. `v2.0+` Fair Versioning table; `/support` shows async-email boundary, native `<details>` FAQs opening/closing cleanly, and SmartScreen/Gatekeeper + SHA-256 commands; `/terms` shows the 30-day no-questions-asked refund policy, Merchant of Record billing note, and prominent Records-Only disclaimer; zero 404s or broken anchors.
5. **Privacy, SEO & hygiene checks:** Inspect browser Network tab across `/` and `/terms` and fetch `/llms.txt` → Zero requests to Google Fonts or any third-party analytics/ad domain; canonical tags use `https://www.ablepaine.com/...`; `/llms.txt` reflects `/manifesto`, `/support`, and `/terms` with zero excluded titles or personal/location text.
