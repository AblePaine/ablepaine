# Codebase Map — `ablepaine.com`

## Root Configuration
- `package.json` — Astro 7 static site, `@astrojs/sitemap`, self-hosted `@fontsource` fonts (`zilla-slab`, `libre-franklin`, `ibm-plex-mono`), `@astrojs/check`, TypeScript, and Vitest.
- `astro.config.mjs` — `site: 'https://www.ablepaine.com'`, `output: 'static'`, `@astrojs/sitemap`, dev server bound to `0.0.0.0` on `Number(process.env.PORT) || 4321`.
- `tsconfig.json` — Extends `astro/tsconfigs/strict`.
- `vitest.config.ts` — Node test runner matching `src/**/*.test.ts`.
- `vercel.json` — Static `dist/` output, `cleanUrls: true`, canonical 301 redirect from apex `ablepaine.com` to `https://www.ablepaine.com`.
- `.env.example` — Documents optional `PUBLIC_UMAMI_SRC`, `PUBLIC_UMAMI_WEBSITE_ID`, and `PORT`.

## Public Static Assets (`public/`)
- `public/assets/` — Preserved locked Chevron Cut SVGs (`ablepaine-mark-*.svg`) and PNG favicons/social mark (`favicon-16.png`, `favicon-32.png`, `mark-color-on-ink-512.png`), unmodified from the production brand set.
- `public/robots.txt` — Allows crawling and points to `https://www.ablepaine.com/sitemap-index.xml`.
- `public/llms.txt` — Plain-text studio summary aligned to locked Turn 2 product & engine rulings.

## Styles (`src/styles/`)
- `src/styles/tokens.css` — Locked Core Meld palette (`#16233F`, `#232428`, `#A63D29`, `#B87333`, `#FAFCF8`), font stacks, spacing, radii, container widths, and default skin variables.
- `src/styles/skins.css` — Scoped `[data-lane="..."]` palettes for `core-meld`, `copper-works`, `neon-circuit`, and `rust-mono`.
- `src/styles/base.css` — Reset, typography defaults, accessible focus states, `.skip-link`, layout containers, buttons, and skin-aware `.lane-card` primitives.

## Shared Shell & Components (`src/layouts/`, `src/components/`)
- `src/layouts/BaseLayout.astro` — Document shell loading self-hosted fonts, Core Meld CSS, canonical `<link>`, Open Graph/Twitter meta, Organization JSON-LD, Chevron Cut favicons, and conditional first-party Umami `<script>`.
- `src/components/Header.astro` — Official Chevron Cut mark + Zilla Slab Bold horizontal wordmark linking to `/`, desktop nav, and accessible mobile drawer toggle (`aria-expanded` + Escape close).
- `src/components/Footer.astro` — Lab Ink footer with reversed mono mark, AblePaine LLC copyright, email, `@AblePaineLLC`, GitHub, `/privacy`, and `/llms.txt`.
- `src/components/CatalogCard.astro` — Data-driven product card supporting per-lane skins, optional suite labels, platform chips, conditional pricing, and `typographic_spec_card` styling.
- `src/components/NewsletterForm.astro` — Preserved Kit umbrella launch-list capture rail (`10079829`).

## Typed Data Catalog (`src/data/`)
- `src/data/types.ts` — TypeScript interfaces (`Product`, `Suite`, `WebEngine`, `PlatformTarget`, `ProductStatus`, `LaneSkin`, `DownloadSpec`, `PricingSpec`, `CheckoutSpec`).
- `src/data/suites.ts` — `plotmy-ledger` and `herd-and-land` (both `isSuiteUpsell: false`).
- `src/data/products.ts` — Exactly 4 public catalog records (`plotmycash`, `herdrow`, `breakers-reach`, `the-last-dynamo`).
- `src/data/engines.ts` — Exactly 4 verified live Lane C tools (`doughmatrix`, `microradicle`, `saponis`, `weekend-atlas`).
- `src/data/__tests__/catalog.test.ts` — Vitest schema validation, locked rulings assertions, excluded-title guard, and privacy/third-party URL scanner.

## Pages (`src/pages/`)
- `src/pages/index.astro` — Step 0 baseline home rendered from `products` and `engines` with Core Meld Spec Plate hero, four principles, skin-aware catalog & web-tool grids, and Kit newsletter form.
- `src/pages/privacy.astro` — Plain-spoken privacy policy inside `BaseLayout` (zero product telemetry, self-hosted fonts, cookie-free first-party analytics only, optional Kit opt-in).
