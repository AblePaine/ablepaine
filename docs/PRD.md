# Product Requirements — `ablepaine.com` (Studio Portfolio Hub)

## Topology Doctrine
`ablepaine.com` (`https://www.ablepaine.com/`) is the **AblePaine LLC studio portfolio hub**. Under the locked topology doctrine, **each product lives in its own house**:
- `ablepaine.com` hosts the studio positioning, 3-lane catalog summaries, honest pre-launch/live outbound links, segmented Kit launch newsletter, and studio-level legal & support pages (`/`, `/manifesto`, `/support`, `/terms`, `/privacy`).
- Dedicated product pages, product-specific help/FAQs, checkout flows, installer downloads, and SHA-256 release plates live exclusively on each product's own site (starting with `https://plotmycash.com`).
- Zero `/apps/[slug]`, `/games/[slug]`, or `/compare/[slug]` routes exist in this repository, and `vercel.json` carries zero `plotmycash.com` redirect rules.

## Brand, Stack & Privacy Requirements
- **Stack:** Astro static output (`site: 'https://www.ablepaine.com'`, `output: 'static'`, `@astrojs/sitemap`), strict TypeScript, Vitest, deployed on Vercel from `dist/`.
- **Visual System:** Locked Core Meld palette (`#16233F`, `#232428`, `#A63D29`, `#B87333`, `#FAFCF8`), official Zilla Slab Bold horizontal PNG lockups and Chevron Cut SVGs/favicons in `public/assets/`, and scoped `[data-lane="..."]` palettes (`core-meld`, `rust-mono`, `neon-circuit`, `copper-works`).
- **Privacy:** Self-hosted `@fontsource` fonts only (`Zilla Slab`, `Libre Franklin`, `IBM Plex Mono`), zero third-party ad/tracker scripts or external font CDNs, and optional cookie-free first-party Umami loaded only when both `PUBLIC_UMAMI_SRC` and `PUBLIC_UMAMI_WEBSITE_ID` are set.

## Locked Catalog & Copy Rulings
- **Hero & Principle Copy:** Hero H1 `"Buy Once. Offline First. No Subscriptions."`, Manifesto Principle #1 `"Buy Once — No Subscriptions."`, prominent data-ownership claim (*"We never collect or store your data. Your files live on your machine, and we never touch them."*).
- **Forbidden Copy:** Zero `"Anti-Subscription"` headlines/principles, zero `"desktop app(s)"` in visitor-facing copy (Lane A is `"Applications"`), zero `$79` price strings, zero founder/farm/location details, and zero excluded titles (`Arc Frontier`, `KEEL`, `Hull Breach`, `NoteNest`, `PlotMySolar`).
- **Lane A — Applications (Pre-Launch):**
  - **PlotMyCash** (`core-meld`, `Launching First`, *PlotMy Ledger Family*, `externalSiteUrl: 'https://plotmycash.com'`, `externalSiteLive: false`, Linux & Windows shipping, `macOS in progress`, `$49` standard / `$39` founding, 30-day refund).
  - **HerdRow** (`rust-mono`, `In Development`, *Herd & Land family*, `externalSiteUrl: null`, `externalSiteLive: false`, `pricing: null`).
- **Lane B — Indie Games (Pre-Launch):**
  - **Breaker's Reach** (`neon-circuit`, `In Active Development`, MARA / Reef sci-fi frontier co-op colony survival, offline + direct P2P/LAN, zero MTX/live-service).
  - **The Last Dynamo** (`neon-circuit`, `In Pre-Production`, `typographic_spec_card`, blue-collar Tesla-punk space-western grid tactics, no concept art or release date).
- **Lane C — Free Web Tools (Live):** DoughMatrix (`doughmatrix.com`), MicroRadicle (`microradicle.com`), Saponis (`saponis.app`), Weekend Atlas (`myweekendatlas.com`).
- **Outbound Card Toggle:** `getPortfolioCardAction(product)` renders honest `"Dedicated site coming soon"` + `#newsletter` while `externalSiteLive: false`, and flips cleanly to an external link to `externalSiteUrl` once `externalSiteLive: true`.
