# Step 3 (Final Studio Polish & Marketing Playbook) — Branded `404`, Static `/catalog.json` & `docs/MARKETING_PLAYBOOK.md`

## Objective
Bring **`ablepaine.com`** to 100% production launch readiness by shipping:
1. A clean, brand-matched **`src/pages/404.astro`** inside `BaseLayout` so mistyped or legacy paths (like `/apps/plotmycash`) land gracefully with working links back to the portfolio lanes and `/support`.
2. A build-generated static **`src/pages/catalog.json.ts`** endpoint (`/catalog.json`) derived directly from `src/data/products.ts`, `suites.ts`, and `engines.ts` — giving AI agents and sister AblePaine sites (`plotmycash.com`, Lane C engines) a zero-upkeep, machine-readable studio directory linked from `public/llms.txt`.
3. The complete, solo-founder **Studio-Level Launch Marketing Playbook & Operating SOP** in **`docs/MARKETING_PLAYBOOK.md`**, tailored to the hub-and-spoke topology and ready to execute immediately without burnout.

**Scope boundary:** Keep `ablepaine.com` strictly **portfolio-only**. Do **not** create `/apps/*`, `/games/*`, or `/compare/*` routes, do **not** flip any product's `externalSiteLive` to `true`, and do **not** add any third-party scripts or runtime backend services.

---

## Hard Constraints (Non-Negotiable)
1. **Locked Copy Rulings (Zero Regressions in `404.astro`, `/catalog.json`, `llms.txt`, and ALL public-facing copy templates in `docs/MARKETING_PLAYBOOK.md`):**
   - Never use `"Anti-Subscription"` as a headline, title, or principle name → use `"Buy Once. Offline First. No Subscriptions."` and `"Buy Once — No Subscriptions."`
   - Never write `"desktop apps"` in visitor-facing copy or templates → use **"applications"** and **"games"**; Lane A is **"Applications"**; Cross-Platform means computers today with mobile in the plan as each product is ready (no promises or dates).
   - Keep *"We never collect or store your data. Your files live on your machine, and we never touch them."* prominent in public-facing templates and `/catalog.json` studio metadata.
   - **Zero** founder personal details, farm names, or location information anywhere. **Zero** references to how the studio's work is produced. Warm, concrete, plain nouns, zero SaaS buzzwords, zero hype, zero fake urgency/countdowns.
2. **Public Portfolio Boundaries (`404.astro`, `/catalog.json`, `llms.txt`):**
   - Public outputs MUST include **only** the 4 locked portfolio products (`plotmycash`, `herdrow`, `breakers-reach`, `the-last-dynamo`), 2 locked families (`plotmy-ledger`, `herd-and-land`), and 4 verified live Lane C tools (`doughmatrix.com`, `microradicle.com`, `saponis.app`, `myweekendatlas.com`).
   - Keep `herdrow.pricing: null` (zero `$79` anywhere), `plotmycash` Linux + Windows shipping and macOS `'in_progress'`, `externalSiteLive: false` on all 4 products, and zero unannounced/excluded product names (`Arc Frontier`, `KEEL`, `Hull Breach`, `NoteNest`, `PlotMySolar`, `PlotMyInvoice`, `PlotMyDay`, `Solo Field Service`, `Household Vault`, `HomeReel`, `ClearMyLikes`, `DocumentVault`, `Beach Finds`) in any built public file (`dist/`, `catalog.json`, `llms.txt`, `404.html`).
   - Note: `docs/MARKETING_PLAYBOOK.md` is an **internal studio SOP** (not built into `dist/`), so it may reference the studio's internal workflow (Kit, Paddle, GSC, Umami, R2), while **every public-facing copy template inside it** MUST strictly follow all standing copy rules above.
3. **Strict Privacy, Brand System & Workflow v2.3 Code Rules:**
   - Self-hosted fonts only; optional first-party Umami hook in `BaseLayout.astro` untouched; zero third-party scripts or trackers.
   - Every source file in `src/` MUST stay **<= 350 lines** (keep `docs/MARKETING_PLAYBOOK.md` crisp and scannable at **<= 320 lines** too).
   - Do **not** edit `docs/PROMPT.md` or `scripts/verify.sh`. Do **not** run `git push`. Update `docs/STATUS.md` when finished.

---

## Deliverables

### 1. Branded 404 Page (`src/pages/404.astro`)
- Render cleanly inside `BaseLayout.astro` (with `noindex` meta support if `BaseLayout` supports it, or clean `<meta name="robots" content="noindex" />` slot, preserving Core Meld styling, official header lockup, and footer).
- Warm, plain-spoken message (*"Page not found"* — explaining briefly that each launched AblePaine application and game lives on its own site, or the link may have moved).
- Clean recovery links: **Studio Home (`/`)**, **Applications (`/#apps`)**, **Games (`/#games`)**, **Free Web Tools (`/#tools`)**, and **Support (`/support`)**.
- Responsive cleanly at `375px` mobile and `1280px` desktop with zero overflow.

### 2. Static Machine-Readable Studio Catalog (`src/pages/catalog.json.ts`)
- Export an Astro static `GET` endpoint (`export const GET: APIRoute = ...`) that builds `dist/catalog.json` (`Content-Type: application/json; charset=utf-8`) directly from `src/data/products.ts`, `src/data/suites.ts`, and `src/data/engines.ts` (zero duplicate hardcoded copy!).
- Include clean top-level structure:
  - `schemaVersion: '1.0'`
  - `studio`: `{ name: 'AblePaine', legalName: 'AblePaine LLC', url: 'https://www.ablepaine.com', tagline: 'Buy Once. Offline First. No Subscriptions.', dataOwnership: 'We never collect or store your data. Your files live on your machine, and we never touch them.', contact: 'contact@ablepaine.com', social: { x: 'https://x.com/AblePaineLLC', github: 'https://github.com/AblePaine' }, policies: { refundDays: 30, fairVersioning: 'v1.x updates free forever; optional paid v2.0+ major upgrades never break v1.x.' }, topology: 'hub-and-spoke' }`
  - `pages`: canonical URLs for `/`, `/manifesto`, `/support`, `/terms`, `/privacy`, `/llms.txt`
  - `families`: mapped from `suites.ts`
  - `products`: mapped from `products.ts` (including `slug`, `name`, `lane`, `status`, `suiteId`, `platforms`, `pricing`, `externalSiteUrl`, `externalSiteLive`, `summary`)
  - `freeWebTools`: mapped from `engines.ts` (exact 4 verified live tools)
- Update `public/llms.txt` to include a clean link to `https://www.ablepaine.com/catalog.json` under the Studio Pages / Machine-Readable Index section.

### 3. Studio-Level Launch Marketing Playbook (`docs/MARKETING_PLAYBOOK.md`)
Author a crisp, actionable, zero-fluff solo-founder operating manual (`<= 320 lines`) organized into **6 concrete sections**:
1. **Hub-and-Spoke Funnel Architecture & Shared Kit Tag Taxonomy:**
   - Diagram/flow showing how **Lane C free web tools** (`doughmatrix.com`, `microradicle.com`, `saponis.app`, `myweekendatlas.com`, and future engines) and **dedicated product sites** (`plotmycash.com` and successors) link back to `ablepaine.com` and funnel into AblePaine's **single shared Kit account**.
   - Exact Kit tag taxonomy: `finance_business`, `ranch_rural`, `indie_games`, `all_releases` (plus per-product tags like `plotmycash` when each product site spins up), noting founder-side Kit tag ID creation as a pre-launch checklist item for `src/data/newsletter.ts`.
   - Zero paid-ad burn traps, zero cold outreach, zero live chat.
2. **Lane C Cross-Linking & Agent-Distribution Rollout Spec:**
   - Ready-to-drop, non-intrusive **"Built by AblePaine"** footer/callout copy snippet for Lane C sites (obeying all locked copy rules — no `"Anti-Subscription"` headlines, `"applications"` not `"desktop apps"`, plain nouns, prominent data-ownership line).
   - Step-by-step rollout checklist to replicate DoughMatrix's **agent-callable distribution layer** (structured JSON API + MCP tool manifest + `llms.txt`) across `microradicle.com`, `saponis.app`, `myweekendatlas.com`, and future free engines so AI agents can call AblePaine tools directly.
3. **Monthly 30-Minute Solo Operating SOP (Zero-Burnout Cadence):**
   - **Google Search Console Generative AI Report Monthly Audit (15 min/month):** Check AI clicks, CTR, query groups, and **impression share per query group** across `ablepaine.com`, dedicated product sites, and Lane C tools; record which query groups AblePaine wins vs. which competitor takes the AI answer; queue one concrete doc/FAQ/comparison update on the relevant product or engine site.
   - **First-Party Umami Check (5 min/month):** Top organic/referral pages and funnel click-throughs — zero cookies, zero third-party scripts.
   - **`@AblePaineLLC` X Weekly Cadence (10 min/week, drafts-first, zero spam):** 1 authentic build-in-public progress screenshot or plain-spoken buy-once principle note + optional helpful replies to genuine subscription-fatigue threads (never unsolicited pitch spam).
4. **Studio Email Templates (Ready to Copy Into Kit):**
   - **Studio Welcome Email** (sent immediately on signup): warm, plain-spoken welcome reinforcing `"Buy Once. Offline First. No Subscriptions."`, headline data ownership (*"We never collect or store your data. Your files live on your machine, and we never touch them."*), Fair Versioning (`v1.x` free forever), and the low-frequency promise.
   - **Reusable 3-Email Product Launch Sequence Blueprint** (executed per product site when launching):
     - Email 1: Launch Announcement + 5-Year Cost Math (plainly dated Founding Launch Rate, zero fake countdowns, 30-day no-questions-asked refund).
     - Email 2: Concrete Walkthrough / Real Workflow Proof (how it solves the job offline with local files).
     - Email 3: Final Day of Founding Launch Rate Reminder (calm, zero hype).
5. **Reusable Per-Lane Launch Checklists (Studio-Level Reference):**
   - **Lane A Applications Template** (executed in each app's dedicated site repo, e.g., `plotmycash.com`): dedicated domain + free browser-local workbench funnel, real screenshots + Help/FAQ, dated 5-Year TCO comparison page, Paddle Billing MoR + stateless Ed25519 offline key + Resend + Cloudflare R2 (`downloads.ablepaine.com/<slug>`) + SHA-256 + SmartScreen guide, app-side offline key-entry screen gate, and targeted organic community launch checklist (*Show HN*, relevant subreddits, niche forums).
   - **Lane B Indie Games Template** (Breaker's Reach, The Last Dynamo): early Steam Coming Soon page for wishlist velocity, capsule/trailer checklist, Steam Deck verification angle, Steam Next Fest demo timing, and tactics/survival creator outreach.
6. **60-Second Studio Launch Sync SOP (When a Dedicated Product Site Goes Live):**
   - Exact checklist to flip a product live on `ablepaine.com` (e.g., when `plotmycash.com` launches): (1) confirm target domain returns HTTP 200 with matching pricing/platform claims, (2) set `externalSiteLive: true` and `status: 'live'` (or `'wishlist'` + `steamUrl` for games) in `src/data/products.ts`, (3) confirm Kit tag IDs in `src/data/newsletter.ts`, (4) update `public/llms.txt` status line, (5) run `./scripts/verify.sh` and push for Vercel production deploy, (6) spot-check `https://www.ablepaine.com` and `https://www.ablepaine.com/catalog.json`.

### 4. Automated Verification Tests (`src/data/__tests__/step3.test.ts`)
- Invoke `catalog.json.ts`'s `GET` handler (or its pure builder helper) and verify:
  - Returns HTTP 200 with valid JSON (`schemaVersion`, `studio`, `families` length 2, `products` length 4, `freeWebTools` length 4).
  - `plotmycash` lists Linux & Windows as shipping, macOS as `in_progress`, `externalSiteLive: false`; `herdrow.pricing === null`.
  - Serialized JSON contains zero `"Anti-Subscription"`, zero `"desktop app"`, zero `$79`, zero excluded/unannounced product names, and zero third-party domains.
- Assert `src/pages/404.astro` exists and contains links to `/`, `/#apps`, `/#games`, `/#tools`, and `/support`, with zero forbidden/excluded strings.
- Assert `public/llms.txt` references `https://www.ablepaine.com/catalog.json`.
- Assert `docs/MARKETING_PLAYBOOK.md` exists, stays `<= 350` lines, includes all 6 required sections, and its public copy snippets contain zero `"Anti-Subscription"` headlines or `"desktop app(s)"`.

---

## Acceptance Criteria
- `./scripts/verify.sh` passes green in one command (`astro check`, `vitest run`, `astro build`, every `src/` file `<= 350` lines, clean localhost scan).
- `dist/404.html` and `dist/catalog.json` generate cleanly in the static build alongside all 5 studio pages, `sitemap-index.xml`, `robots.txt`, and `llms.txt`.
- Navigating to any invalid URL on the dev server renders the Core Meld branded 404 page with working recovery links.
- `docs/MARKETING_PLAYBOOK.md` is committed, concise, actionable, and 100% aligned with the hub-and-spoke topology and locked copy rulings.

---

## Pip Verification & Commit
- Run `./scripts/verify.sh` (confirm 0 errors, all Vitest suites passing including `step3.test.ts`, max file `<= 350` lines, localhost scan clean).
- Spot-check built `dist/404.html`, `dist/catalog.json`, `public/llms.txt`, and `docs/MARKETING_PLAYBOOK.md` for valid JSON, zero third-party domains, zero excluded/unannounced names in public outputs, and zero `"Anti-Subscription"` / `"desktop app"` regressions.
- Confirm dev server live on `http://100.81.87.117:5177/`, update `docs/CODEBASE_MAP.md` & `docs/STATUS.md`, and commit with: `feat(m3.0): add branded 404 page, static /catalog.json agent endpoint, and studio marketing playbook`.

## Pip Test Round Checklist
1. **Branded 404 page on invalid routes:** Open `http://100.81.87.117:5177/apps/plotmycash` and `http://100.81.87.117:5177/nonexistent-page` at desktop (`1280px`) and mobile (`375px`) → Both return HTTP 404 rendered inside AblePaine's Core Meld `BaseLayout` (official lockup header, footer, zero horizontal overflow) with working recovery links to `/`, `/#apps`, `/#games`, `/#tools`, and `/support`.
2. **Static `/catalog.json` endpoint & `llms.txt` reference:** Fetch `http://100.81.87.117:5177/catalog.json` and `/llms.txt` → `/catalog.json` returns HTTP 200 valid `application/json` containing studio metadata, 2 locked families, 4 public portfolio products (`plotmycash` with Linux+Windows shipping / macOS in progress / `$49` & `$39` / `externalSiteLive: false`; `herdrow` with `pricing: null`; `breakers-reach`; `the-last-dynamo`), and 4 verified live Lane C engines; `/llms.txt` links to `https://www.ablepaine.com/catalog.json`.
3. **Studio Marketing Playbook completeness (`docs/MARKETING_PLAYBOOK.md`):** Inspect `docs/MARKETING_PLAYBOOK.md` → Contains all 6 required sections (Hub-and-Spoke Funnel & Kit Tag Taxonomy, Lane C Cross-Link & DoughMatrix Agent-Layer Rollout Spec, Monthly 30-Min GSC Generative AI Impression-Share SOP, Studio Welcome & Reusable 3-Email Launch Templates, Reusable Lane A/B Launch Checklists, and the 60-Second Studio Launch Sync SOP) and stays concise (`<= 350` lines).
4. **Strict copy-ruling & hygiene compliance across all new files:** Confirm `./scripts/verify.sh` passes green (including `step3.test.ts`) → Zero occurrences of `"Anti-Subscription"` headlines/principles, `"desktop app(s)"`, `$79`, farm/location details, excluded/unannounced product names in public outputs (`dist/`, `catalog.json`, `llms.txt`, `404`), or third-party tracker/font domains.
5. **Production deploy readiness check:** Inspect `.env.example`, `dist/404.html`, `dist/catalog.json`, and `vercel.json` → `dist/` contains clean static `404.html`, `catalog.json`, `sitemap-index.xml`, `robots.txt`, and `llms.txt`; `.env.example` documents `PUBLIC_UMAMI_SRC` and `PUBLIC_UMAMI_WEBSITE_ID`; zero third-party network calls load in the browser.
