import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildOrganizationJsonLd } from '../jsonLd';
import { getPortfolioCardAction } from '../portfolioState';
import { getProductBySlug, products } from '../products';
import type { Product } from '../types';

const ROOT_DIR = resolve(import.meta.dirname, '../../..');
const SRC_DIR = join(ROOT_DIR, 'src');
const PAGES_DIR = join(SRC_DIR, 'pages');
const LLMS_TXT_PATH = join(ROOT_DIR, 'public/llms.txt');
const VERCEL_JSON_PATH = join(ROOT_DIR, 'vercel.json');

function collectFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...collectFiles(fullPath));
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

describe('Portfolio outbound card action helper (getPortfolioCardAction)', () => {
  it('returns honest waitlist state for all committed pre-launch catalog products', () => {
    expect(products).toHaveLength(4);
    for (const product of products) {
      expect(product.externalSiteLive).toBe(false);
      expect(getPortfolioCardAction(product)).toEqual({
        kind: 'waitlist',
        href: '#newsletter',
        label: 'Get launch news →',
        isExternal: false,
        note: 'Dedicated site coming soon',
      });
    }
  });

  it('switches PlotMyCash cleanly to live outbound URL when externalSiteLive flips true', () => {
    const pmc = getProductBySlug('plotmycash')!;
    const livePmc: Product = {
      ...pmc,
      externalSiteLive: true,
    };

    expect(getPortfolioCardAction(livePmc)).toEqual({
      kind: 'external_site',
      href: 'https://plotmycash.com',
      label: 'Visit PlotMyCash →',
      isExternal: true,
    });
  });

  it('falls back to waitlist if externalSiteLive is true but externalSiteUrl is null', () => {
    const herdrow = getProductBySlug('herdrow')!;
    const misconfigured: Product = {
      ...herdrow,
      externalSiteLive: true,
      externalSiteUrl: null,
    };

    expect(getPortfolioCardAction(misconfigured).kind).toBe('waitlist');
  });

  it('returns Steam wishlist action when status is wishlist and steamUrl is set', () => {
    const breakers = getProductBySlug('breakers-reach')!;
    const wishlistBreakers: Product = {
      ...breakers,
      status: 'wishlist',
      steamUrl: 'https://store.steampowered.com/app/000000/Breakers_Reach/',
    };

    expect(getPortfolioCardAction(wishlistBreakers)).toEqual({
      kind: 'steam_wishlist',
      href: 'https://store.steampowered.com/app/000000/Breakers_Reach/',
      label: 'Wishlist on Steam →',
      isExternal: true,
    });
  });
});

describe('Portfolio catalog lock & schema boundaries', () => {
  it('locks PlotMyCash outbound metadata, platforms, and pricing accurately', () => {
    const pmc = getProductBySlug('plotmycash');
    expect(pmc).toBeDefined();
    expect(pmc?.externalSiteUrl).toBe('https://plotmycash.com');
    expect(pmc?.externalSiteLive).toBe(false);
    expect(pmc?.status).toBe('coming_soon');
    expect(pmc?.badge).toBe('Launching First');
    expect(pmc?.suiteId).toBe('plotmy-ledger');

    const linux = pmc?.platforms.find((p) => p.os === 'linux');
    const windows = pmc?.platforms.find((p) => p.os === 'windows');
    const macos = pmc?.platforms.find((p) => p.os === 'macos');

    expect(linux?.status).toBe('shipping');
    expect(windows?.status).toBe('shipping');
    expect(macos?.status).toBe('in_progress');
    expect(macos?.label).toBe('macOS in progress');

    expect(pmc?.pricing).toEqual({
      currency: 'USD',
      standard: 49,
      founding: 39,
      foundingEndsDate: null,
      refundDays: 30,
    });
  });

  it('keeps HerdRow pricing null and omits checkout/download/checksum fields from all products', () => {
    const herdrow = getProductBySlug('herdrow');
    expect(herdrow).toBeDefined();
    expect(herdrow?.pricing).toBeNull();
    expect(herdrow?.externalSiteUrl).toBeNull();
    expect(herdrow?.externalSiteLive).toBe(false);

    for (const product of products) {
      const record = product as unknown as Record<string, unknown>;
      expect('checkout' in record).toBe(false);
      expect('priceId' in record).toBe(false);
      expect('downloads' in record).toBe(false);
      expect('release' in record).toBe(false);
      expect('sha256' in record).toBe(false);
    }
  });

  it('builds valid studio Organization JSON-LD', () => {
    const org = buildOrganizationJsonLd();
    expect(org['@type']).toBe('Organization');
    expect(org.legalName).toBe('AblePaine LLC');
    expect(org.url).toBe('https://www.ablepaine.com/');
  });
});

describe('Portfolio topology & copy-ruling hygiene', () => {
  const productionFiles = [
    ...collectFiles(SRC_DIR).filter((file) => !file.endsWith('.test.ts')),
    LLMS_TXT_PATH,
  ];

  it('has zero internal /apps/ or /games/ product route directories in src/pages/', () => {
    expect(existsSync(join(PAGES_DIR, 'apps'))).toBe(false);
    expect(existsSync(join(PAGES_DIR, 'games'))).toBe(false);
    expect(existsSync(join(PAGES_DIR, 'compare'))).toBe(false);
  });

  it('keeps vercel.json free of plotmycash.com redirects while preserving www canonical redirect', () => {
    const raw = readFileSync(VERCEL_JSON_PATH, 'utf8');
    expect(raw).not.toContain('plotmycash.com');
    const parsed = JSON.parse(raw) as {
      cleanUrls?: boolean;
      redirects?: Array<{ destination?: string; has?: Array<{ value?: string }> }>;
    };
    expect(parsed.cleanUrls).toBe(true);
    expect(parsed.redirects).toHaveLength(1);
    expect(parsed.redirects?.[0]?.has?.[0]?.value).toBe('ablepaine.com');
    expect(parsed.redirects?.[0]?.destination).toBe('https://www.ablepaine.com/$1');
  });

  it('describes ablepaine.com as the studio portfolio hub in public/llms.txt with zero internal product URLs', () => {
    const llms = readFileSync(LLMS_TXT_PATH, 'utf8');
    expect(llms).toMatch(/studio portfolio hub/i);
    expect(llms).toContain('https://plotmycash.com');
    expect(llms).not.toContain('ablepaine.com/apps/');
    expect(llms).not.toContain('ablepaine.com/games/');
  });

  it('forbids retired Anti-Subscription and desktop app(s) wording across src/ and public/llms.txt', () => {
    for (const file of productionFiles) {
      const content = readFileSync(file, 'utf8');
      expect(content, `Found retired "Anti-Subscription" in ${file}`).not.toMatch(
        /anti-subscription/i
      );
      expect(content, `Found retired "desktop app(s)" in ${file}`).not.toMatch(
        /\bdesktop apps?\b/i
      );
    }
  });

  it('forbids $79, farm/location strings, excluded titles, and third-party tracker/font domains', () => {
    const forbiddenStrings = [
      '$79',
      'Ruby Crest',
      'Hartsville',
      'South Carolina',
      'NoteNest',
      'Arc Frontier',
      'KEEL',
      'Hull Breach',
      'PlotMySolar',
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'google-analytics.com',
      'googletagmanager.com',
      'connect.facebook.net',
    ];

    for (const file of productionFiles) {
      const content = readFileSync(file, 'utf8');
      for (const bad of forbiddenStrings) {
        expect(content, `Found forbidden string "${bad}" in ${file}`).not.toContain(bad);
      }
    }
  });
});
