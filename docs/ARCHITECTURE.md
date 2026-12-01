# Architecture — 

- **Stack:** Astro (static output) + strict TypeScript, Vitest for catalog schema tests. Deployed on Vercel from .
- **Dev server port: 5177** (allocated 2026-12-01 by Pip per PORTS.md; run with , binds 0.0.0.0 for Tailscale reach).
- **Brand:** Locked Chevron Cut system — tokens in , per-lane skins in ; official lockup PNGs preserved in .
- **Data:** Typed catalogs in  (products, suites, engines) are the single source for rendered copy.
- **Privacy:** Self-hosted fonts only; first-party Umami only when PUBLIC_UMAMI_* env vars are set.
