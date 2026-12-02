# Codebase Map — `ablepaine.com`

## Root Configuration
- `package.json` — Astro 7 static site, `@astrojs/sitemap`, self-hosted `@fontsource` fonts (`zilla-slab`, `libre-franklin`, `ibm-plex-mono`), `@astrojs/check`, TypeScript, and Vitest.
- `astro.config.mjs` — `site: 'https://www.ablepaine.com'`, `output: 'static'`, `@astrojs/sitemap`, dev server bound to `0.0.0.0` on `Number(process.env.PORT) || 5177`.
- `tsconfig.json` — Extends `astro/tsconfigs/strict`.
- `vitest.config.ts` — Node test runner matching `src/**/*.test.ts`.
- `vercel.json` — Static `dist/` output, `cleanUrls: true`, canonical 301 redirect from apex `ablepaine.com` to `https://www.ablepaine.com` (zero `plotmycash.com` redirects).
- `.env.example` — Documents optional `PUBLIC_UMAMI_SRC`, `PUBLIC_UMAMI_WEBSITE_ID`, and `PORT`.

## Public Static Assets (`public/`)
- `public/assets/` — Preserved locked Chevron Cut SVGs (`ablepaine-mark-*.svg`), official Zilla Slab Bold horizontal PNG lockups (`logo-site-primary-w600.png`, `logo-site-primary-w1200.png`, `logo-site-reversed-w600.png`, `logo-site-reversed-w1200.png`), and PNG favicons/social mark (`favicon-16.png`, `favicon-32.png`, `mark-color-on-ink-512.png`).
- `public/robots.txt` — Allows crawling and points to `https://www.ablepaine.com/sitemap-index.xml`.
- `public/llms.txt` — Plain-text studio portfolio hub summary describing `ablepaine.com` as the AblePaine LLC studio hub linking out to dedicated product sites (noting `https://plotmycash.com` as PlotMyCash's upcoming dedicated home), Lane C free tools, studio policies, and the 5 hub pages.

## Styles (`src/styles/`)
- `src/styles/tokens.css` — Locked Core Meld palette (`#16233F`, `#232428`, `#A63D29`, `#B87333`, `#FAFCF8`), font stacks, spacing, radii, container widths, and default skin variables.
- `src/styles/skins.css` — Scoped `[data-lane="..."]` palettes for `core-meld`, `copper-works`, `neon-circuit`, and `rust-mono`.
- `src/styles/base.css` — Reset, typography defaults, accessible focus states, `.skip-link`, layout containers, buttons, and skin-aware `.lane-card` primitives.

## Shared Shell & Components (`src/layouts/`, `src/components/`)
- `src/layouts/BaseLayout.astro` — Document shell loading self-hosted fonts, Core Meld CSS, canonical `<link>`, Open Graph/Twitter meta, `Organization` JSON-LD plus optional per-page `jsonLd` scripts, Chevron Cut favicons, and conditional first-party Umami `<script>`.
- `src/components/Header.astro` — Official Zilla Slab Bold primary PNG lockup (`w600`/`w1200` `srcset`, `alt="AblePaine"`), single-row nav (`Applications`, `Indie Games`, `Free Tools`, `Manifesto`, `Support`, `Get Launch News`), and accessible mobile drawer (`aria-expanded` + Escape close).
- `src/components/Footer.astro` — Lab Ink footer with reversed Zilla Slab Bold PNG lockup, AblePaine LLC copyright, direct links to `/manifesto`, `/support`, `/terms`, `/privacy`, `/llms.txt`, `contact@ablepaine.com`, `@AblePaineLLC`, and GitHub `AblePaine`.
- `src/components/CatalogCard.astro` — Data-driven portfolio product card supporting per-lane skins, family plates (`PlotMy Ledger Family` / `Herd & Land family`), `"What we refuse to add"` callouts, platform chips, conditional pricing, `typographic_spec_card` spec sheet for `The Last Dynamo`, and outbound/waitlist CTA powered by `getPortfolioCardAction(product)`.
- `src/components/NewsletterForm.astro` — Skin-aware segmented Kit capture form wired to `src/data/newsletter.ts` with 4 accessible interest checkboxes; omits `name="tags[]"` when `kitTagId` is `null`.

### Home Lane Components (`src/components/home/`)
- `src/components/home/HeroSpecPlate.astro` — 5-second positioning hero (`Buy Once. Offline First. No Subscriptions.`), prominent data-ownership positioning, tactile `IBM Plex Mono` copper-rule Spec Plate, dynamic pre-launch status notice driven from `products.ts`, and 3 lane-jump pills (`#apps`, `#games`, `#tools`).
- `src/components/home/AppsLane.astro` — Lane A (`#apps`, Core Meld) rendering `PlotMyCash` (`core-meld`) and `HerdRow` (`rust-mono`) with actions computed via `getPortfolioCardAction`.
- `src/components/home/GamesLane.astro` — Lane B (`#games`, full-bleed dark `neon-circuit` band) rendering `Breaker's Reach` and `The Last Dynamo` (`typographic_spec_card`) with actions computed via `getPortfolioCardAction`.
- `src/components/home/ToolsLane.astro` — Lane C (`#tools`, full-bleed `copper-works` band) rendering the 4 live free web tools with plain-noun labels and external links.
- `src/components/home/ManifestoStrip.astro` — Four studio commitments (`Buy once`, `Offline-first`, `No accounts`, `v1.x free forever`) and `/manifesto` link.

## Typed Data Catalog (`src/data/`)
- `src/data/types.ts` — Portfolio-hub TypeScript interfaces (`Product`, `Suite`, `WebEngine`, `PlatformTarget`, `PricingSpec`, `ProductStatus`, `ProductStage`, `VisualTreatment`, `LaneSkin`). Contains zero checkout, Paddle `priceId`, download URL, or SHA-256 fields.
- `src/data/suites.ts` — `plotmy-ledger` and `herd-and-land` (both `isSuiteUpsell: false`).
- `src/data/products.ts` — Exactly 4 public portfolio records (`plotmycash`, `herdrow`, `breakers-reach`, `the-last-dynamo`) kept at `status: 'coming_soon'` and `externalSiteLive: false` (`plotmycash.externalSiteUrl = 'https://plotmycash.com'`), plus `getProductBySlug`.
- `src/data/portfolioState.ts` — Pure TypeScript `getPortfolioCardAction(product)` switching portfolio cards cleanly across `external_site` (`externalSiteLive && externalSiteUrl`), `steam_wishlist` (`status === 'wishlist' && steamUrl`), and `waitlist` (`#newsletter` + `"Dedicated site coming soon"`).
- `src/data/jsonLd.ts` — Schema.org `Organization` JSON-LD builder for `AblePaine LLC`.
- `src/data/engines.ts` — Exactly 4 verified live Lane C tools (`doughmatrix`, `microradicle`, `saponis`, `weekend-atlas`) with plain-noun category labels.
- `src/data/newsletter.ts` — Preserved Kit form `actionUrl` (`10079829`) and the 4 interest segments (`finance_business`, `ranch_rural`, `indie_games`, `all_releases`).
- `src/data/__tests__/catalog.test.ts` — Vitest schema validation, locked catalog rulings assertions, excluded-title guard, and privacy/third-party URL scanner.
- `src/data/__tests__/step1.test.ts` — Site-wide hygiene tests validating `newsletter.ts`, third-party exclusions, unreleased-title guards, `$79` guard, and `<= 350`-line limit across `src/`.
- `src/data/__tests__/portfolio.test.ts` — Portfolio topology & hygiene tests covering `getPortfolioCardAction` (waitlist / live outbound / Steam wishlist), PlotMyCash & HerdRow constraints, absence of checkout/download/SHA-256 fields, absence of `src/pages/apps/` & `src/pages/games/`, `vercel.json` redirect check, `public/llms.txt` hub checks, and copy-ruling regression guards.

## Pages (`src/pages/`)
- `src/pages/index.astro` — 3-lane Studio Portfolio Home composing `HeroSpecPlate`, `AppsLane`, `GamesLane`, `ToolsLane`, `ManifestoStrip`, and `#newsletter`.
- `src/pages/manifesto.astro` — Full AblePaine doctrine and Fair Versioning Policy comparison table (`v1.x` vs. `v2.0+`).
- `src/pages/support.astro` — Studio-level support boundary (noting dedicated help lives on each product's own site + async studio email at `contact@ablepaine.com`), general studio FAQ accordion, `#install-trust` Windows SmartScreen / macOS Gatekeeper walkthroughs, and SHA-256 verification commands.
- `src/pages/terms.astro` — Plain-English perpetual buy-once license, 30-day no-questions-asked refund policy, Merchant of Record billing notice, prominent Records-Only Software Boundary, and AblePaine LLC warranty/liability terms.
- `src/pages/privacy.astro` — Plain-spoken privacy policy inside `BaseLayout`.
