import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { engines } from '../engines';
import { products } from '../products';
import {
  buildOrganizationJsonLd,
  buildPortfolioItemListJsonLd,
  buildSupportFaqJsonLd,
  buildWebsiteJsonLd,
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_OG_IMAGE_URL,
  SITE_ORIGIN,
} from '../studioJsonLd';
import { supportFaqs } from '../supportFaqs';
import type { Product } from '../types';

const ROOT_DIR = resolve(import.meta.dirname, '../../..');
const SRC_DIR = join(ROOT_DIR, 'src');
const PUBLIC_DIR = join(ROOT_DIR, 'public');
const BASE_LAYOUT_PATH = join(SRC_DIR, 'layouts/BaseLayout.astro');
const LLMS_TXT_PATH = join(PUBLIC_DIR, 'llms.txt');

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

describe('Step 2 Studio JSON-LD builders', () => {
  it('serializes valid Organization and WebSite JSON-LD schemas', () => {
    const org = JSON.parse(JSON.stringify(buildOrganizationJsonLd())) as Record<string, unknown>;
    expect(org['@context']).toBe('https://schema.org');
    expect(org['@type']).toBe('Organization');
    expect(org.name).toBe('AblePaine');
    expect(org.legalName).toBe('AblePaine LLC');
    expect(org.url).toBe(SITE_ORIGIN);
    expect(org.logo).toBe(DEFAULT_OG_IMAGE_URL);
    expect(org.email).toBe('mailto:contact@ablepaine.com');
    expect(org.sameAs).toEqual(['https://x.com/AblePaineLLC', 'https://github.com/AblePaine']);
    expect(String(org.description)).toContain('never collect or store your data');

    const website = JSON.parse(JSON.stringify(buildWebsiteJsonLd())) as Record<string, unknown>;
    expect(website['@context']).toBe('https://schema.org');
    expect(website['@type']).toBe('WebSite');
    expect(website.name).toBe('AblePaine');
    expect(website.url).toBe(SITE_ORIGIN);
  });

  it('builds valid Portfolio ItemList JSON-LD with 4 products + 4 live web tools and safe pre-launch URLs', () => {
    const itemList = JSON.parse(
      JSON.stringify(buildPortfolioItemListJsonLd(products, engines))
    ) as {
      '@context': string;
      '@type': string;
      numberOfItems: number;
      itemListElement: Array<{
        '@type': string;
        position: number;
        item: Record<string, unknown>;
      }>;
    };

    expect(itemList['@context']).toBe('https://schema.org');
    expect(itemList['@type']).toBe('ItemList');
    expect(itemList.numberOfItems).toBe(8);
    expect(itemList.itemListElement).toHaveLength(8);

    const names = itemList.itemListElement.map((entry) => entry.item.name);
    expect(names).toEqual([
      'PlotMyCash',
      'HerdRow',
      "Breaker's Reach",
      'The Last Dynamo',
      'DoughMatrix',
      'MicroRadicle',
      'Saponis',
      'Weekend Atlas',
    ]);

    const serialized = JSON.stringify(itemList);
    expect(serialized).not.toContain('/apps/');
    expect(serialized).not.toContain('/games/');

    const pmcEntry = itemList.itemListElement.find((e) => e.item.name === 'PlotMyCash')?.item;
    expect(pmcEntry).toBeDefined();
    expect(pmcEntry?.url).toBe(`${SITE_ORIGIN}/#apps`);
    expect(pmcEntry?.operatingSystem).toBe('Linux, Windows');
    expect(String(pmcEntry?.operatingSystem)).not.toMatch(/macos/i);
    expect((pmcEntry?.offers as Record<string, unknown>)?.price).toBe('49');

    const herdRowEntry = itemList.itemListElement.find((e) => e.item.name === 'HerdRow')?.item;
    expect(herdRowEntry).toBeDefined();
    expect(herdRowEntry?.url).toBe(`${SITE_ORIGIN}/#apps`);
    expect('offers' in (herdRowEntry ?? {})).toBe(false);

    const breakersEntry = itemList.itemListElement.find(
      (e) => e.item.name === "Breaker's Reach"
    )?.item;
    expect(breakersEntry?.url).toBe(`${SITE_ORIGIN}/#games`);

    const toolUrls = itemList.itemListElement
      .filter((e) => e.item['@type'] === 'WebApplication')
      .map((e) => e.item.url);
    expect(toolUrls).toEqual([
      'https://doughmatrix.com',
      'https://microradicle.com',
      'https://saponis.app',
      'https://myweekendatlas.com',
    ]);
  });

  it('switches PlotMyCash ItemList URL to https://plotmycash.com when externalSiteLive is true', () => {
    const clonedProducts: Product[] = products.map((product) =>
      product.slug === 'plotmycash' ? { ...product, externalSiteLive: true } : product
    );

    const itemList = buildPortfolioItemListJsonLd(clonedProducts, engines) as {
      itemListElement: Array<{ item: Record<string, unknown> }>;
    };
    const pmcEntry = itemList.itemListElement.find((e) => e.item.name === 'PlotMyCash')?.item;
    expect(pmcEntry?.url).toBe('https://plotmycash.com');
  });

  it('builds valid Support FAQPage JSON-LD directly from supportFaqs', () => {
    const faqSchema = JSON.parse(JSON.stringify(buildSupportFaqJsonLd(supportFaqs))) as {
      '@context': string;
      '@type': string;
      mainEntity: Array<{
        '@type': string;
        name: string;
        acceptedAnswer: { '@type': string; text: string };
      }>;
    };

    expect(faqSchema['@context']).toBe('https://schema.org');
    expect(faqSchema['@type']).toBe('FAQPage');
    expect(faqSchema.mainEntity).toHaveLength(supportFaqs.length);
    supportFaqs.forEach((faq, index) => {
      expect(faqSchema.mainEntity[index]).toEqual({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      });
    });
  });
});

describe('Step 2 Open Graph asset, llms.txt & standing content guards', () => {
  it('references an existing default og:image asset under public/assets/', () => {
    expect(DEFAULT_OG_IMAGE_PATH.startsWith('/assets/')).toBe(true);
    const assetOnDisk = join(PUBLIC_DIR, DEFAULT_OG_IMAGE_PATH.replace(/^\/+/, ''));
    expect(existsSync(assetOnDisk)).toBe(true);

    const baseLayout = readFileSync(BASE_LAYOUT_PATH, 'utf8');
    expect(baseLayout).toContain('DEFAULT_OG_IMAGE_URL');
    expect(baseLayout).toContain('og:image:alt');
    expect(baseLayout).toContain('summary_large_image');
    expect(baseLayout).toContain('@AblePaineLLC');
  });

  it('keeps public/llms.txt hub-and-spoke complete and accurate', () => {
    const llms = readFileSync(LLMS_TXT_PATH, 'utf8');
    expect(llms).toContain('AblePaine LLC');
    expect(llms).toContain('Buy Once. Offline First. No Subscriptions.');
    expect(llms).toContain('We never collect or store your data.');
    expect(llms).toContain('https://plotmycash.com');
    expect(llms).toContain('https://doughmatrix.com');
    expect(llms).toContain('MCP');
    expect(llms).toContain('llms.txt');
    expect(llms).toContain('https://microradicle.com');
    expect(llms).toContain('https://saponis.app');
    expect(llms).toContain('https://myweekendatlas.com');
    expect(llms).not.toContain('/apps/');
    expect(llms).not.toContain('/games/');
  });

  it('forbids excluded titles, $79, retired copy, and third-party domains across src/ and public/llms.txt', () => {
    const productionFiles = [
      ...collectFiles(SRC_DIR).filter((file) => !file.endsWith('.test.ts')),
      LLMS_TXT_PATH,
    ];

    const forbiddenStrings = [
      'NoteNest',
      'Arc Frontier',
      'KEEL',
      'Hull Breach',
      'PlotMySolar',
      'PlotMyInvoice',
      'PlotMyDay',
      'Household Vault',
      'Solo Field Service',
      'HomeReel',
      'ClearMyLikes',
      'DocumentVault',
      'Beach Finds',
      '$79',
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'google-analytics.com',
      'googletagmanager.com',
      'connect.facebook.net',
    ];

    for (const file of productionFiles) {
      const content = readFileSync(file, 'utf8');
      for (const forbidden of forbiddenStrings) {
        expect(content, `Found forbidden "${forbidden}" in ${file}`).not.toContain(forbidden);
      }
      expect(content, `Found "Anti-Subscription" in ${file}`).not.toMatch(/anti-subscription/i);
      expect(content, `Found "desktop app(s)" in ${file}`).not.toMatch(/\bdesktop apps?\b/i);
    }
  });
});
