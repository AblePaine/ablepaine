import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { engines } from '../engines';
import { products } from '../products';
import { suites } from '../suites';
import type { LaneSkin, ProductStatus } from '../types';

const VALID_SKINS: ReadonlySet<LaneSkin> = new Set([
  'core-meld',
  'copper-works',
  'neon-circuit',
  'rust-mono',
]);

const VALID_STATUSES: ReadonlySet<ProductStatus> = new Set([
  'coming_soon',
  'wishlist',
  'live',
]);

const ROOT_DIR = resolve(import.meta.dirname, '../../..');
const SRC_DIR = join(ROOT_DIR, 'src');
const DATA_DIR = join(SRC_DIR, 'data');
const SELF_PATH = resolve(import.meta.filename);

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

describe('AblePaine data catalog integrity', () => {
  it('validates all suite records', () => {
    expect(suites.length).toBeGreaterThanOrEqual(2);
    const ids = new Set<string>();
    for (const suite of suites) {
      expect(suite.id.trim().length).toBeGreaterThan(0);
      expect(suite.name.trim().length).toBeGreaterThan(0);
      expect(suite.summary.trim().length).toBeGreaterThan(0);
      expect(ids.has(suite.id)).toBe(false);
      ids.add(suite.id);
    }

    const herdSuite = suites.find((s) => s.id === 'herd-and-land');
    expect(herdSuite).toBeDefined();
    expect(herdSuite?.isSuiteUpsell).toBe(false);
  });

  it('validates exactly 4 public catalog products and common fields', () => {
    expect(products).toHaveLength(4);
    const suiteIds = new Set(suites.map((s) => s.id));
    const slugs = new Set<string>();

    for (const product of products) {
      expect(product.slug.trim().length).toBeGreaterThan(0);
      expect(slugs.has(product.slug)).toBe(false);
      slugs.add(product.slug);

      expect(VALID_STATUSES.has(product.status)).toBe(true);
      expect(VALID_SKINS.has(product.skin)).toBe(true);
      if (product.suiteId !== null) {
        expect(suiteIds.has(product.suiteId)).toBe(true);
      }
      if (product.externalSiteUrl !== null) {
        expect(product.externalSiteUrl.startsWith('https://')).toBe(true);
      }
      expect(product.externalSiteLive).toBe(false);
      if (product.steamUrl !== null) {
        expect(product.steamUrl.startsWith('https://')).toBe(true);
      }
    }

    expect(products.map((p) => p.featuredOrder)).toEqual([1, 2, 3, 4]);
  });

  it('enforces locked PlotMyCash platforms and pricing rules', () => {
    const pmc = products.find((p) => p.slug === 'plotmycash');
    expect(pmc).toBeDefined();
    expect(pmc?.skin).toBe('core-meld');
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

  it('keeps HerdRow pricing unset and free of personal/farm references', () => {
    const herdrow = products.find((p) => p.slug === 'herdrow');
    expect(herdrow).toBeDefined();
    expect(herdrow?.skin).toBe('rust-mono');
    expect(herdrow?.suiteId).toBe('herd-and-land');
    expect(herdrow?.pricing).toBeNull();
  });

  it('enforces locked game catalog records', () => {
    const breakers = products.find((p) => p.slug === 'breakers-reach');
    expect(breakers).toBeDefined();
    expect(breakers?.lane).toBe('games');
    expect(breakers?.skin).toBe('neon-circuit');
    expect(breakers?.stage).toBe('active_dev');
    expect(breakers?.summary).toMatch(/MARA/i);
    expect(breakers?.summary).toMatch(/Reef/i);
    expect(breakers?.tagline).toMatch(/co-op colony survival/i);

    const dynamo = products.find((p) => p.slug === 'the-last-dynamo');
    expect(dynamo).toBeDefined();
    expect(dynamo?.lane).toBe('games');
    expect(dynamo?.skin).toBe('neon-circuit');
    expect(dynamo?.stage).toBe('pre_production');
    expect(dynamo?.visualTreatment).toBe('typographic_spec_card');
    expect(dynamo?.badge).toBe('In Pre-Production');
  });

  it('contains exactly 4 verified live Lane C web engines and excludes PlotMySolar', () => {
    expect(engines).toHaveLength(4);
    const urls = engines.map((e) => e.url);

    for (const engine of engines) {
      expect(engine.slug.trim().length).toBeGreaterThan(0);
      expect(engine.url.startsWith('https://')).toBe(true);
      expect(VALID_SKINS.has(engine.skin)).toBe(true);
    }

    expect(urls).toEqual([
      'https://doughmatrix.com',
      'https://microradicle.com',
      'https://saponis.app',
      'https://myweekendatlas.com',
    ]);
    expect(engines.some((e) => /plotmysolar/i.test(`${e.name} ${e.slug} ${e.url}`))).toBe(false);
  });
});

describe('Catalog hygiene & strict privacy checks', () => {
  it('excludes unreleased/internal titles from src/data/', () => {
    const forbiddenTitles = ['NoteNest', 'Arc Frontier', 'KEEL', 'Hull Breach', 'PlotMySolar'];
    const dataFiles = collectFiles(DATA_DIR).filter(
      (file) => resolve(file) !== SELF_PATH && !file.endsWith('.test.ts')
    );

    for (const file of dataFiles) {
      const text = readFileSync(file, 'utf8');
      for (const title of forbiddenTitles) {
        expect(text, `Found forbidden title "${title}" in ${file}`).not.toContain(title);
      }
    }
  });

  it('forbids third-party tracker/font URLs and scrubbed remnants across src/ and public/llms.txt', () => {
    const forbiddenUrls = [
      'google-analytics.com',
      'googletagmanager.com',
      'connect.facebook.net',
      'fonts.googleapis.com',
      'fonts.gstatic.com',
    ];
    const forbiddenRemnants = ['Ruby Crest', 'Hartsville', 'South Carolina'];

    const filesToScan = [
      ...collectFiles(SRC_DIR).filter(
        (file) => resolve(file) !== SELF_PATH && !file.endsWith('.test.ts')
      ),
      join(ROOT_DIR, 'public/llms.txt'),
    ];

    for (const file of filesToScan) {
      const text = readFileSync(file, 'utf8');
      for (const bad of forbiddenUrls) {
        expect(text, `Found forbidden third-party URL "${bad}" in ${file}`).not.toContain(bad);
      }
      for (const remnant of forbiddenRemnants) {
        expect(text, `Found scrubbed remnant "${remnant}" in ${file}`).not.toContain(remnant);
      }
    }
  });
});
