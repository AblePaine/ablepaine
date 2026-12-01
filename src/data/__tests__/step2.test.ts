import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildProductPageJsonLd,
  buildProductSchemaJsonLd,
} from '../jsonLd';
import { getProductBySlug, products } from '../products';
import { getProductActionViewModel } from '../productState';
import type { Product, ProductKitSegmentKey } from '../types';

const ROOT_DIR = resolve(import.meta.dirname, '../../..');
const SRC_DIR = join(ROOT_DIR, 'src');
const LLMS_TXT_PATH = join(ROOT_DIR, 'public/llms.txt');
const VALID_SEGMENTS: ReadonlySet<ProductKitSegmentKey> = new Set([
  'finance_business',
  'ranch_rural',
  'indie_games',
]);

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

describe('Step 2 enriched product catalog', () => {
  it('populates required product page details on all 4 products and keeps status coming_soon', () => {
    expect(products).toHaveLength(4);

    for (const product of products) {
      expect(product.status).toBe('coming_soon');
      expect(product.dataOwnershipNote.trim().length).toBeGreaterThan(20);
      expect(product.dataOwnershipNote).toMatch(/never collect or store your data/i);
      expect(product.included.length).toBeGreaterThanOrEqual(4);
      expect(product.included.length).toBeLessThanOrEqual(6);
      expect(product.refuseToAdd.length).toBeGreaterThanOrEqual(4);
      expect(product.refuseToAdd.length).toBeLessThanOrEqual(5);
      expect(product.faqs.length).toBeGreaterThanOrEqual(3);
      expect(product.faqs.length).toBeLessThanOrEqual(4);
      expect(VALID_SEGMENTS.has(product.kitSegmentKey)).toBe(true);

      for (const faq of product.faqs) {
        expect(faq.question.trim().length).toBeGreaterThan(5);
        expect(faq.answer.trim().length).toBeGreaterThan(15);
      }

      if (product.lane === 'apps') {
        expect(product.recordsOnlyNotice?.trim().length).toBeGreaterThan(20);
      } else {
        expect(product.recordsOnlyNotice).toBeUndefined();
      }
    }
  });
});

describe('Step 2 dual-state action view model', () => {
  it('handles PlotMyCash in default coming_soon mode accurately', () => {
    const pmc = getProductBySlug('plotmycash');
    expect(pmc).toBeDefined();

    const vm = getProductActionViewModel(pmc!);
    expect(vm.status).toBe('coming_soon');
    expect(vm.showCheckout).toBe(false);
    expect(vm.showDownloads).toBe(false);
    expect(vm.showChecksums).toBe(false);
    expect(vm.announcedPrice).toBe(49);
    expect(vm.standardPrice).toBe(49);
    expect(vm.foundingPrice).toBe(39);
    expect(vm.refundDays).toBe(30);
    expect(vm.shippingPlatforms.map((p) => p.os)).toEqual(['linux', 'windows']);
    expect(vm.inProgressPlatforms.map((p) => p.os)).toEqual(['macos']);
    expect(vm.inProgressPlatforms[0]?.label).toBe('macOS in progress');
  });

  it('flips cloned PlotMyCash cleanly to live mode without claiming Day-1 macOS', () => {
    const pmc = getProductBySlug('plotmycash')!;
    const livePmc: Product = {
      ...pmc,
      status: 'live',
      checkout: {
        provider: 'paddle',
        priceId: 'pri_test_plotmycash',
        downloadBaseUrl: 'https://downloads.ablepaine.com/plotmycash',
      },
    };

    const vm = getProductActionViewModel(livePmc);
    expect(vm.status).toBe('live');
    expect(vm.showCheckout).toBe(true);
    expect(vm.showDownloads).toBe(true);
    expect(vm.showChecksums).toBe(true);
    expect(vm.showWaitlistCta).toBe(false);
    expect(vm.paddlePriceId).toBe('pri_test_plotmycash');
    expect(vm.shippingPlatforms.map((p) => p.os)).toEqual(['linux', 'windows']);
    expect(vm.inProgressPlatforms.map((p) => p.os)).toEqual(['macos']);
    expect(vm.downloadBaseUrl).toBe('https://downloads.ablepaine.com/plotmycash');
    expect(vm.downloads).toHaveLength(2);
    expect(vm.downloads.some((d) => /macos|dmg/i.test(`${d.os} ${d.filename}`))).toBe(false);
  });

  it('flips cloned Breakers Reach cleanly to wishlist mode with a Steam URL', () => {
    const breakers = getProductBySlug('breakers-reach')!;
    const wishlistBreakers: Product = {
      ...breakers,
      status: 'wishlist',
      steamUrl: 'https://store.steampowered.com/app/000000/Breakers_Reach/',
    };

    const vm = getProductActionViewModel(wishlistBreakers);
    expect(vm.status).toBe('wishlist');
    expect(vm.showSteamWishlist).toBe(true);
    expect(vm.steamUrl).toBe('https://store.steampowered.com/app/000000/Breakers_Reach/');
    expect(vm.showCheckout).toBe(false);
    expect(vm.showDownloads).toBe(false);
  });

  it('keeps HerdRow pricing null with zero announced price', () => {
    const herdrow = getProductBySlug('herdrow')!;
    expect(herdrow.pricing).toBeNull();

    const vm = getProductActionViewModel(herdrow);
    expect(vm.hasPricing).toBe(false);
    expect(vm.announcedPrice).toBeNull();
    expect(vm.standardPrice).toBeNull();
    expect(vm.foundingPrice).toBeNull();
  });
});

describe('Step 2 JSON-LD structured data', () => {
  it('builds valid Organization, SoftwareApplication, VideoGame, and FAQPage schemas', () => {
    const org = buildOrganizationJsonLd();
    expect(org['@type']).toBe('Organization');
    expect(org.legalName).toBe('AblePaine LLC');

    const pmc = getProductBySlug('plotmycash')!;
    const pmcSchema = buildProductSchemaJsonLd(pmc);
    expect(pmcSchema['@type']).toBe('SoftwareApplication');
    expect(pmcSchema.operatingSystem).toBe('Linux, Windows');
    expect(String(pmcSchema.operatingSystem)).not.toMatch(/macOS/i);
    expect((pmcSchema.offers as { price: string }).price).toBe('49');

    const herdrow = getProductBySlug('herdrow')!;
    const herdSchema = buildProductSchemaJsonLd(herdrow);
    expect(herdSchema['@type']).toBe('SoftwareApplication');
    expect(herdSchema.offers).toBeUndefined();

    const breakers = getProductBySlug('breakers-reach')!;
    const breakersSchema = buildProductSchemaJsonLd(breakers);
    expect(breakersSchema['@type']).toBe('VideoGame');
    expect(breakersSchema.offers).toBeUndefined();

    const dynamo = getProductBySlug('the-last-dynamo')!;
    const dynamoSchema = buildProductSchemaJsonLd(dynamo);
    expect(dynamoSchema['@type']).toBe('VideoGame');
    expect(dynamoSchema.gamePlatform).toBeUndefined();
    expect(dynamoSchema.offers).toBeUndefined();

    const pmcFaq = buildFaqJsonLd(pmc);
    expect(pmcFaq['@type']).toBe('FAQPage');
    expect((pmcFaq.mainEntity as unknown[]).length).toBe(pmc.faqs.length);
    expect(buildProductPageJsonLd(pmc)).toHaveLength(2);
  });
});

describe('Step 2 copy-ruling & privacy regression guards', () => {
  const productionFiles = [
    ...collectFiles(SRC_DIR).filter((file) => !file.endsWith('.test.ts')),
    LLMS_TXT_PATH,
  ];

  it('forbids retired Anti-Subscription and desktop app wording in visitor-facing files', () => {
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

  it('forbids $79, excluded titles, and third-party tracker/font domains everywhere', () => {
    const forbiddenStrings = [
      '$79',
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

  it('lists all 4 canonical product URLs in public/llms.txt', () => {
    const llms = readFileSync(LLMS_TXT_PATH, 'utf8');
    expect(llms).toContain('https://www.ablepaine.com/apps/plotmycash');
    expect(llms).toContain('https://www.ablepaine.com/apps/herdrow');
    expect(llms).toContain('https://www.ablepaine.com/games/breakers-reach');
    expect(llms).toContain('https://www.ablepaine.com/games/the-last-dynamo');
  });
});
