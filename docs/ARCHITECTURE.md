# Architecture — `ablepaine.com`

- **Topology:** Portfolio-only studio hub (`/` + `/manifesto`, `/support`, `/terms`, `/privacy`). Each launched product lives on its own dedicated site (e.g., `https://plotmycash.com`), linked outward via `externalSiteUrl` + `externalSiteLive` in `src/data/products.ts` and `getPortfolioCardAction()` in `src/data/portfolioState.ts`. Zero internal `/apps/*`, `/games/*`, or `/compare/*` routes exist here.
- **Stack:** Astro (static output) + strict TypeScript, Vitest for catalog and topology hygiene tests. Deployed on Vercel from `dist/` with canonical `ablepaine.com` → `https://www.ablepaine.com` redirect in `vercel.json` (zero `plotmycash.com` redirects).
- **Dev server port: 5177** (allocated 2026-12-01 by Pip per PORTS.md; configured as default in `astro.config.mjs` with `process.env.PORT` override, bound to `0.0.0.0` for Tailscale reach).
- **Brand:** Locked Chevron Cut system — tokens in `src/styles/tokens.css`, per-lane skins in `src/styles/skins.css`; official Zilla Slab Bold PNG lockups and SVGs preserved in `public/assets/`.
- **Data:** Typed catalogs in `src/data/` (`types.ts`, `products.ts`, `suites.ts`, `engines.ts`, `newsletter.ts`, `portfolioState.ts`, `jsonLd.ts`) are the single source of truth; checkout, Paddle `priceId`, installer download URL, and SHA-256 fields are excluded from this portfolio schema.
- **Privacy:** Self-hosted `@fontsource` fonts only; optional first-party Umami renders only when both `PUBLIC_UMAMI_SRC` and `PUBLIC_UMAMI_WEBSITE_ID` are set.
