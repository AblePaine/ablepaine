# AblePaine Studio Marketing Playbook & Solo Operating SOP

> **Internal Studio Operating Manual** — Ready-to-run launch and distribution playbook for `ablepaine.com` and every spoke site. Every public-facing copy snippet below follows AblePaine's locked brand voice: plain nouns, zero hype, zero fake urgency, **Buy Once. Offline First. No Subscriptions.**, and headline data ownership.

---

## 1. Hub-and-Spoke Funnel Architecture & Shared Kit Tag Taxonomy

Each AblePaine product lives in its own house. Free web tools and dedicated product sites draw organic search and AI-agent traffic on their own merits, cross-link back to `https://www.ablepaine.com`, and capture launch interest into **one shared Kit account**.

```text
  [Lane C Free Web Tools]                     [Dedicated Product Sites]
  doughmatrix.com                             plotmycash.com (Lane A)
  microradicle.com                            future app & game domains
  saponis.app                                 Steam Coming Soon pages (Lane B)
  myweekendatlas.com                                      |
          |                                               |
          +---- "Built by AblePaine" + /catalog.json -----+
                                  |
                                  v
                   [Studio Hub: www.ablepaine.com]
                   Manifesto · 3 Lanes · Support · /llms.txt
                                  |
                                  v
                     [Single Shared Kit Account]
                     Segmented tags -> Launch sequences
```

### Shared Kit Tag Taxonomy

Create and record these tag IDs in Kit before any product launch, then paste the numeric IDs into `src/data/newsletter.ts` (`kitTagId` currently defaults to `null` so umbrella signups succeed cleanly pre-launch):

| Kit Tag Key | Audience Segment | Default On Hub | Purpose |
| --- | --- | --- | --- |
| `finance_business` | Finance & Business Apps | Unchecked | PlotMyCash and future PlotMy Ledger applications |
| `ranch_rural` | Ranch & Rural Tools | Unchecked | HerdRow and offline livestock & land tools |
| `indie_games` | Indie Games | Unchecked | Breaker's Reach, The Last Dynamo, Steam demos |
| `all_releases` | All Studio Releases | Checked | One short studio note whenever any product ships |
| `<product_slug>` | Per-Product Waitlist (e.g., `plotmycash`) | Spoke site only | Added by dedicated product site forms for targeted launch sequences |

### Non-Negotiable Solo Guardrails
- **Zero paid-ad burn traps:** No Meta/Google/X ad spend until organic search, Lane C referrals, and product-site conversion are proven profitable.
- **Zero cold outreach spam:** No scraped email blasts or unsolicited DMs.
- **Zero live chat:** All customer support runs async via `contact@ablepaine.com` and each product site's Help/FAQ page.

---

## 2. Lane C Cross-Linking & Agent-Distribution Rollout Spec

Lane C free web tools (`doughmatrix.com`, `microradicle.com`, `saponis.app`, `myweekendatlas.com`, and future free engines) build daily utility and trust with zero login friction.

### Ready-to-Drop "Built by AblePaine" Footer / Callout Snippet

Drop this non-intrusive block near the footer of every Lane C tool (zero popups, zero modal walls):

```markdown
Built by **AblePaine** — *Buy Once. Offline First. No Subscriptions.*
We make standalone applications, indie games, and free browser tools you can trust.
We never collect or store your data. Your files live on your machine, and we never touch them.
Explore the studio at [ablepaine.com](https://www.ablepaine.com).
```

### Agent-Callable Distribution Layer Rollout (Replicating DoughMatrix)

Replicate DoughMatrix's structured machine interface across `microradicle.com`, `saponis.app`, `myweekendatlas.com`, and every future Lane C engine so AI assistants can discover and execute AblePaine calculators directly:

- [ ] **Structured JSON API endpoint(s):** Expose deterministic calculation routes (`GET`/`POST` JSON with clear input units, schema, and plain-English outputs, zero auth required for standard calculators).
- [ ] **MCP Tool Manifest:** Publish an MCP-compatible tool definition listing calculator names, typed parameters, defaults, and example payloads so agent clients can call tools without scraping HTML.
- [ ] **Site `llms.txt`:** Publish `/llms.txt` at the domain root summarizing what the tool calculates, exact endpoint URLs, and a backlink to `https://www.ablepaine.com/catalog.json`.
- [ ] **Zero-Tracking Hygiene:** Keep all fonts self-hosted, omit third-party trackers, and rely strictly on first-party cookie-free Umami if analytics are enabled.
- [ ] **Catalog Verification:** Confirm the engine's canonical `https://` URL and plain-noun category match `src/data/engines.ts` and `https://www.ablepaine.com/catalog.json`.

---

## 3. Monthly 30-Minute Solo Operating SOP (Zero-Burnout Cadence)

Protect build time. Run this lightweight operating loop once a month (plus 10 minutes per week on X):

### A. Google Search Console Generative AI Report Monthly Audit (15 min / month)
Run on the first Monday of each month across `ablepaine.com`, every live product site, and all Lane C tools:
1. Open **GSC → Performance → Generative AI / AI search reporting** for the last 28 days.
2. Review **AI clicks, CTR, query groups, and impression share per query group**.
3. Log in a simple local spreadsheet or markdown log:
   - Which query groups AblePaine wins (high impression share + clicks).
   - Which query groups a competitor takes the AI answer (high impressions, low share/CTR).
4. **Queue exactly one concrete improvement** for the month — e.g., sharpen one FAQ answer, add a dated 5-Year TCO table row, or clarify a comparison section on the relevant product or engine site.

### B. First-Party Umami Check (5 min / month)
1. Check top organic and referral pages on `ablepaine.com` and Lane C tools.
2. Verify outbound click-throughs from Lane C footers and `#newsletter` conversions.
3. Confirm zero cookie banners or third-party scripts have crept into any deploy.

### C. `@AblePaineLLC` X Weekly Cadence (10 min / week, drafts-first, zero spam)
1. Publish **1 authentic update per week**: a real work-in-progress screenshot, a local-file workflow clip, or a calm, plain-spoken note on **Buy Once — No Subscriptions.**
2. Draft posts first; never rush hot takes or hype threads.
3. Optional: leave 1–2 genuinely helpful replies on subscription-fatigue or offline-tool threads only when AblePaine directly answers the question — never drop unsolicited pitch links.

---

## 4. Studio Email Templates (Ready to Copy Into Kit)

### A. Studio Welcome Email (Trigger: Immediate on Kit Signup)

- **Subject:** `Welcome to AblePaine — buy once, offline first`
- **Preview text:** `No subscriptions, no accounts, and we only email when something ships.`

```text
Hi there,

Thanks for signing up for AblePaine launch notes.

AblePaine builds applications, indie games, and free browser tools around one simple
standard: Buy Once. Offline First. No Subscriptions.

We never collect or store your data. Your files live on your machine, and we never
touch them.

What you can expect from everything we ship:
- One-time purchase: pay once for v1.x and keep all v1.x updates free forever.
- Fair Versioning: optional paid v2.0+ releases never break, nag, or expire v1.x.
- Local files first: standard formats on your own hardware, with no forced accounts.
- 30-day no-questions-asked refund on direct purchases.

What you can expect from this list:
Very few emails. We only write when an application, game, or major free web tool
ships — or when a Founding Launch Rate opens for a product you asked to hear about.
You can unsubscribe with one click at any time.

While our first applications and games finish up, our free browser tools are live
today at https://www.ablepaine.com/#tools.

Reply anytime if you have a question.

— AblePaine
https://www.ablepaine.com
```

### B. Reusable 3-Email Product Launch Sequence Blueprint

Clone this 3-email sequence in Kit for each dedicated product launch (targeting `<product_slug>` + matching lane tag + `all_releases`). Replace `[Product]`, `[Domain]`, `[StandardPrice]`, `[FoundingPrice]`, and `[FoundingEndDate]` with exact verified dates and numbers.

#### Email 1 — Launch Day: Announcement + 5-Year Cost Math
- **Subject:** `[Product] v1.0 is live — buy once, keep it offline`
- **Body outline:**
  - Plain announcement that `[Product]` is live at `https://[Domain]` (list exact shipping platforms only — never promise unshipped dates).
  - Headline guarantee: *"We never collect or store your data. Your files live on your machine, and we never touch them."*
  - **5-Year Cost Math table:** Compare `[Product]` one-time cost (`$[FoundingPrice]` Founding Launch Rate through `[FoundingEndDate]`, `$[StandardPrice]` standard) against typical `$10–$15/mo` subscription alternatives (`$600–$900` over 5 years).
  - Plain refund & versioning terms: 30-day no-questions-asked refund, `v1.x` updates free forever, zero fake urgency or ticking countdown clocks.

#### Email 2 — Day 3: Concrete Walkthrough / Real Workflow Proof
- **Subject:** `Inside [Product]: how it works offline in 3 minutes`
- **Body outline:**
  - Walk through one concrete, end-to-end real workflow (e.g., importing a bank CSV/OFX/QIF statement or recording a local ledger entry with zero cloud login).
  - Show where the file lives on disk and how backups work (plain local files you control).
  - Link directly to the product site's screenshots, Help/FAQ, and free browser-local workbench (if applicable).

#### Email 3 — Final Day of Founding Launch Rate (Calm Reminder)
- **Subject:** `Last day for the $[FoundingPrice] Founding Launch Rate on [Product]`
- **Body outline:**
  - Short, calm 4-sentence reminder that the Founding Launch Rate ends tonight (`[FoundingEndDate]`), after which `[Product]` moves to its regular `$[StandardPrice]` one-time price.
  - Re-state the 30-day no-questions-asked refund and zero-subscription guarantee.
  - Zero hype, zero guilt framing, one clean link to `https://[Domain]`.

---

## 5. Reusable Per-Lane Launch Checklists (Studio-Level Reference)

### Lane A — Applications Template (Executed in Each Product's Dedicated Repo, e.g., `plotmycash.com`)
- [ ] **Dedicated Domain & Free Workbench Funnel:** Ship standalone product site with a free, zero-login browser-local workbench/calculator that proves value before checkout.
- [ ] **Visual & Help Readiness:** Real application screenshots, plain-English Help/FAQ, system requirements, and Records-Only boundary where applicable.
- [ ] **Dated 5-Year TCO Comparison Page:** Factual, dated comparison against subscription incumbents showing 5-year total cost and local-file ownership.
- [ ] **Commerce & Delivery Stack:** Paddle Billing (Merchant of Record) → stateless Ed25519 offline license key → Resend receipt/key delivery → Cloudflare R2 downloads (`downloads.ablepaine.com/<slug>`) with published SHA-256 checksums and SmartScreen / Gatekeeper verification guide.
- [ ] **App-Side Offline Key Gate:** Verify the application accepts and validates the signed Ed25519 key 100% offline with zero phone-home requirement.
- [ ] **Targeted Organic Launch:** Post plain-spoken demos to *Show HN*, relevant subreddits (respecting self-promotion rules), and niche user forums; answer every technical question directly.

### Lane B — Indie Games Template (`Breaker's Reach`, `The Last Dynamo`)
- [ ] **Early Steam Coming Soon Page:** Launch Steam store page early to compound organic wishlist velocity well ahead of release.
- [ ] **Store Assets & Trailer:** Clean capsule artwork (header, small, main, library), 5+ honest gameplay screenshots, and a gameplay-first trailer showing real mechanics in the first 5 seconds.
- [ ] **Steam Deck & Offline Angle:** Target Steam Deck compatibility and highlight offline-capable play, direct P2P/LAN co-op (where applicable), zero microtransactions, and zero live-service servers.
- [ ] **Steam Next Fest Timing:** Ship a polished, standalone demo timed for Steam Next Fest once the core loop is rock-solid.
- [ ] **Creator Outreach:** Send short, personal Steam keys (zero mass-blast templates) to small-to-mid tactics, colony-survival, and indie strategy YouTube/Twitch creators.

---

## 6. 60-Second Studio Launch Sync SOP (Flipping a Product Live on `ablepaine.com`)

When a dedicated product site (such as `https://plotmycash.com`) or Steam Coming Soon page goes live, sync the studio hub in under a minute:

1. **Verify target live:** Confirm the product domain (or Steam URL) returns HTTP `200` and matches AblePaine's published pricing, refund window, and shipping platform claims.
2. **Flip product state in `src/data/products.ts`:** Set `externalSiteLive: true` and `status: 'live'` (or `status: 'wishlist'` + `steamUrl` for Lane B games); update `platforms` only when a platform is actually shipping.
3. **Verify Kit tag IDs in `src/data/newsletter.ts`:** Confirm `kitTagId` values are populated for active segments so hub signups route to the right Kit tags.
4. **Update `public/llms.txt`:** Change the product's status line from pre-launch to live (or Steam wishlist) with its verified external link.
5. **Verify and deploy:** Run `./scripts/verify.sh` locally until 100% green, commit, and push `main` to trigger the Vercel production deploy.
6. **Production spot-check:** Open `https://www.ablepaine.com` and `https://www.ablepaine.com/catalog.json` to confirm the live outbound CTA and updated JSON status.
