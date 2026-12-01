# Codebase Map — `ablepaine.com`

## Root Configuration
- `package.json` — Astro 7 static site, `@astrojs/sitemap`, self-hosted `@fontsource` fonts (`zilla-slab`, `libre-franklin`, `ibm-plex-mono`), `@astrojs/check`, TypeScript, and Vitest.
- `astro.config.mjs` — `site: 'https://www.ablepaine.com'`, `output: 'static'`, `@astrojs/sitemap`, dev server bound to `0.0.0.0` on `Number(process.env.PORT) || 4321` (`PORT=5177` in active dev).
- `tsconfig.json` — Extends `astro/tsconfigs/strict`.
- `vitest.config.ts` — Node test runner matching `src/**/*.test.ts`.
- `vercel.json` — Static `dist/` output, `cleanUrls: true`, canonical 301 redirect from apex `ablepaine.com` to `https://www.ablepaine.com`.
- `.env.example` — Documents optional `PUBLIC_UMAMI_SRC`, `PUBLIC_UMAMI_WEBSITE_ID`, and `PORT`.

## Public Static Assets (`public/`)
- `public/assets/` — Preserved locked Chevron Cut SVGs (`ablepaine-mark-*.svg`), official Zilla Slab Bold horizontal PNG lockups (`logo-site-primary-w600.png`, `logo-site-primary-w1200.png`, `logo-site-reversed-w600.png`, `logo-site-reversed-w1200.png`), and PNG favicons/social mark (`favicon-16.png`, `favicon-32.png`, `mark-color-on-ink-512.png`).
- `public/robots.txt` — Allows crawling and points to `https://www.ablepaine.com/sitemap-index.xml`.
- `public/llms.txt` — Plain-text studio summary listing all 4 canonical product URLs (`/apps/plotmycash`, `/apps/herdrow`, `/games/breakers-reach`, `/games/the-last-dynamo`), Lane C free tools, `/manifesto`, `/support`, `/terms`, `/privacy`, 30-day refunds, and records-only boundary.

## Styles (`src/styles/`)
- `src/styles/tokens.css` — Locked Core Meld palette (`#16233F`, `#232428`, `#A63D29`, `#B87333`, `#FAFCF8`), font stacks, spacing, radii, container widths, and default skin variables.
- `src/styles/skins.css` — Scoped `[data-lane="..."]` palettes for `core-meld`, `copper-works`, `neon-circuit`, and `rust-mono`.
- `src/styles/base.css` — Reset, typography defaults, accessible focus states, `.skip-link`, layout containers, buttons, and skin-aware `.lane-card` primitives.

## Shared Shell & Components (`src/layouts/`, `src/components/`)
- `src/layouts/BaseLayout.astro` — Document shell loading self-hosted fonts, Core Meld CSS, canonical `<link>`, Open Graph/Twitter meta, Organization JSON-LD plus optional per-page `jsonLd` scripts, Chevron Cut favicons, and conditional first-party Umami `<script>`.
- `src/components/Header.astro` — Official Zilla Slab Bold primary PNG lockup (`w600`/`w1200` `srcset`, `alt="AblePaine"`), single-row nav (`Applications`, `Indie Games`, `Free Tools`, `Manifesto`, `Support`, `Get Launch News`), and accessible mobile drawer (`aria-expanded` + Escape close).
- `src/components/Footer.astro` — Lab Ink footer with reversed Zilla Slab Bold PNG lockup, AblePaine LLC copyright, direct links to `/manifesto`, `/support`, `/terms`, `/privacy`, `/llms.txt`, `contact@ablepaine.com`, `@AblePaineLLC`, and GitHub `AblePaine`.
- `src/components/CatalogCard.astro` — Data-driven home product card supporting per-lane skins, family plates (`PlotMy Ledger Family` / `Herd & Land family`), `"What we refuse to add"` callouts, platform chips, conditional pricing, `typographic_spec_card` spec sheet for `The Last Dynamo`, and direct links to each canonical `/apps/[slug]` or `/games/[slug]` page (`Explore <Name> →`).
- `src/components/NewsletterForm.astro` — Skin-aware segmented Kit capture form wired to `src/data/newsletter.ts` with 4 accessible interest checkboxes and optional `defaultSegment` prop for product-page pre-selection; omits `name="tags[]"` when `kitTagId` is `null`.

### Home Lane Components (`src/components/home/`)
- `src/components/home/HeroSpecPlate.astro` — 5-second positioning hero (`Buy Once. Offline First. No Subscriptions.`), prominent data-ownership positioning, tactile `IBM Plex Mono` copper-rule Spec Plate, dynamic pre-launch status notice driven from `products.ts`, and 3 lane-jump pills (`#apps`, `#games`, `#tools`).
- `src/components/home/AppsLane.astro` — Lane A (`#apps`, Core Meld) rendering `PlotMyCash` (`core-meld`) and `HerdRow` (`rust-mono`).
- `src/components/home/GamesLane.astro` — Lane B (`#games`, full-bleed dark `neon-circuit` band) rendering `Breaker's Reach` and `The Last Dynamo` (`typographic_spec_card`).
- `src/components/home/ToolsLane.astro` — Lane C (`#tools`, full-bleed `copper-works` band) rendering the 4 live free web tools with plain-noun labels and external links.
- `src/components/home/ManifestoStrip.astro` — Four studio commitments (`Buy once`, `Offline-first`, `No accounts`, `v1.x free forever`) and `/manifesto` link.

### Product Page Components (`src/components/product/`)
- `src/components/product/ProductHero.astro` — Skin-aware upper fold with breadcrumb (`Home / Applications / <Name>` or `Home / Games / <Name>`), status badge, shipping vs. in-progress platform chips, conditional family plate, and prominent Data-Ownership Banner.
- `src/components/product/ProductActionPanel.astro` — Single-flag dual-state action panel consuming `getProductActionViewModel(product)` for `'coming_soon'`, `'wishlist'`, and `'live'` (Paddle-ready `data-paddle-price-id` button, 30-day refund & Fair Versioning strip, and `DownloadSpecPlate`).
- `src/components/product/DownloadSpecPlate.astro` — Live-mode direct downloads (`downloads.ablepaine.com/...`), version label, monospace SHA-256 checksum table, in-progress platform note, and `/support#install-trust` link.
- `src/components/product/ProductProofVisual.astro` — Honest static proof section supporting optional `product.screenshot` or dispatching to `AppProofPreview.astro` / `GameProofPreview.astro`.
- `src/components/product/AppProofPreview.astro` — Static SVG/HTML sample 90-day cash-flow forecast preview for PlotMyCash and sample offline barn herd/chute ledger preview for HerdRow.
- `src/components/product/GameProofPreview.astro` — Neon Circuit MARA / Reef mission spec preview for Breaker's Reach and locked pre-production Typographic Spec Card for The Last Dynamo.
- `src/components/product/IncludedVsRefused.astro` — Side-by-side *What's Included* vs. *What We Refuse to Add* plate.
- `src/components/product/RecordsOnlyNotice.astro` — Conditional Records-Only Software Boundary card for applications linking to `/terms`.
- `src/components/product/ProductFaq.astro` — Zero-JS native `<details>` FAQ accordion per product.
- `src/components/product/ProductWaitlistSection.astro` — `#product-waitlist` launch dispatch section embedding `NewsletterForm` with `defaultSegment={product.kitSegmentKey}`.

## Typed Data Catalog (`src/data/`)
- `src/data/types.ts` — TypeScript interfaces (`Product`, `ProductDetailFields`, `ProductRelease`, `ReleaseDownload`, `ProductFaq`, `ProductKitSegmentKey`, `Suite`, `WebEngine`, `PlatformTarget`, `ProductStatus`, `LaneSkin`, `DownloadSpec`, `PricingSpec`, `CheckoutSpec`).
- `src/data/suites.ts` — `plotmy-ledger` and `herd-and-land` (both `isSuiteUpsell: false`).
- `src/data/productDetails.ts` — Product-page copy, data-ownership claims, inclusions, refusals, FAQs, records-only notices, Kit segment keys, and release/download metadata.
- `src/data/products.ts` — Exactly 4 public catalog records (`plotmycash`, `herdrow`, `breakers-reach`, `the-last-dynamo`) kept at `status: 'coming_soon'`, plus `getProductBySlug` and `getProductCanonicalPath`.
- `src/data/productState.ts` — Pure TypeScript `getProductActionViewModel(product)` driving `'coming_soon'`, `'wishlist'`, and `'live'` branches from the single `product.status` flag.
- `src/data/jsonLd.ts` — Schema.org JSON-LD builders for `Organization`, `SoftwareApplication` / `VideoGame`, and `FAQPage`.
- `src/data/engines.ts` — Exactly 4 verified live Lane C tools (`doughmatrix`, `microradicle`, `saponis`, `weekend-atlas`) with plain-noun category labels.
- `src/data/newsletter.ts` — Preserved Kit form `actionUrl` (`10079829`) and the 4 interest segments (`finance_business`, `ranch_rural`, `indie_games`, `all_releases`).
- `src/data/__tests__/catalog.test.ts` — Vitest schema validation, locked rulings assertions, excluded-title guard, and privacy/third-party URL scanner.
- `src/data/__tests__/step1.test.ts` — Step 1 hygiene tests validating `newsletter.ts`, third-party exclusions, unreleased-title guards, `$79` guard, and `<= 350`-line limit across `src/`.
- `src/data/__tests__/step2.test.ts` — Step 2 unit tests for enriched product fields, `getProductActionViewModel` state flips (`coming_soon` -> `live` / `wishlist`), JSON-LD builders, copy-ruling regression guards (no `Anti-Subscription`, no `desktop app(s)`), and `llms.txt` product URLs.

## Pages (`src/pages/`)
- `src/pages/index.astro` — 3-lane Studio Home composing `HeroSpecPlate`, `AppsLane`, `GamesLane`, `ToolsLane`, `ManifestoStrip`, and `#newsletter`.
- `src/pages/apps/[slug].astro` — Static dynamic route generating `/apps/plotmycash` and `/apps/herdrow` with `SoftwareApplication` + `FAQPage` JSON-LD and Records-Only notice.
- `src/pages/games/[slug].astro` — Static dynamic route generating `/games/breakers-reach` and `/games/the-last-dynamo` with `VideoGame` + `FAQPage` JSON-LD.
- `src/pages/manifesto.astro` — Full AblePaine doctrine and Fair Versioning Policy comparison table (`v1.x` vs. `v2.0+`).
- `src/pages/support.astro` — Async email boundary box, zero-JS native `<details>` FAQ accordion, `#install-trust` Windows SmartScreen / macOS Gatekeeper walkthroughs, and SHA-256 verification commands.
- `src/pages/terms.astro` — Plain-English perpetual buy-once license, 30-day no-questions-asked refund policy, Merchant of Record billing notice, prominent Records-Only Software Boundary, and AblePaine LLC warranty/liability terms.
- `src/pages/privacy.astro` — Plain-spoken privacy policy inside `BaseLayout`.
