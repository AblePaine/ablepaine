# Architecture — `ablepaine.com`

- **Stack:** Astro (static output) + strict TypeScript, Vitest for catalog schema tests. Deployed on Vercel from `dist/`.
- **Dev server port: 5177** (allocated 2026-12-01 by Pip per PORTS.md; run with `PORT=5177 npm run dev`, binds 0.0.0.0 for Tailscale reach).
- **Brand:** Locked Chevron Cut system — tokens in `src/styles/tokens.css`, per-lane skins in `src/styles/skins.css`; official lockup PNGs preserved in `public/assets/`.
- **Data:** Typed catalogs in `src/data/` (products, suites, engines) are the single source for rendered copy.
- **Privacy:** Self-hosted fonts only; first-party Umami only when PUBLIC_UMAMI_* env vars are set.
