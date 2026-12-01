# ablepaine.com

The AblePaine studio site — an **Astro (static output)** project deployed on Vercel from this repository.

## Stack & Conventions

- **Framework:** Astro (static `dist/` output) with `@astrojs/sitemap` and strict TypeScript (`astro/tsconfigs/strict`).
- **Fonts:** Self-hosted via `@fontsource/zilla-slab`, `@fontsource/libre-franklin`, and `@fontsource/ibm-plex-mono` (zero third-party font or tracker calls).
- **Analytics:** Optional first-party, cookie-free Umami `<script>` enabled only when both `PUBLIC_UMAMI_SRC` and `PUBLIC_UMAMI_WEBSITE_ID` are set (see `.env.example`).
- **Locked Brand Assets:** Unmodified Chevron Cut SVGs and favicons in `public/assets/`.
- **Newsletter:** Shared Kit umbrella capture rail (`10079829`) in `src/components/NewsletterForm.astro`.

## Commands

```bash
npm run dev      # Astro dev server on 0.0.0.0:${PORT:-4321}
npm run check    # astro check (strict TypeScript + Astro diagnostics)
npm test         # vitest run (catalog schema & privacy hygiene tests)
npm run build    # Static build to dist/ (includes sitemap-index.xml)
```

## DNS & Hosting

- Deployed on Vercel (`vercel.json` handles `cleanUrls` and `ablepaine.com` -> `https://www.ablepaine.com` permanent redirect).
- DNS lives on Cloudflare (mail is Proton — do not touch MX/SPF records).
- Web records: `A @ → 76.76.21.21`, `CNAME www → cname.vercel-dns.com`.
