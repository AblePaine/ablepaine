import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { APIContext } from 'astro';
import { describe, expect, it } from 'vitest';
import { buildStudioCatalog, GET, type StudioCatalog } from '../../pages/catalog.json';

const ROOT_DIR = resolve(import.meta.dirname, '../../..');
const NOT_FOUND_PAGE_PATH = join(ROOT_DIR, 'src/pages/404.astro');
const LLMS_TXT_PATH = join(ROOT_DIR, 'public/llms.txt');
const PLAYBOOK_PATH = join(ROOT_DIR, 'docs/MARKETING_PLAYBOOK.md');

const EXCLUDED_TITLES = [
  'Arc Frontier',
  'KEEL',
  'Hull Breach',
  'NoteNest',
  'PlotMySolar',
  'PlotMyInvoice',
  'PlotMyDay',
  'Solo Field Service',
  'Household Vault',
  'HomeReel',
  'ClearMyLikes',
  'DocumentVault',
  'Beach Finds',
];

const THIRD_PARTY_DOMAINS = [
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'google-analytics.com',
  'googletagmanager.com',
  'connect.facebook.net',
];

const SCRUBBED_REMNANTS = ['Ruby Crest', 'Hartsville', 'South Carolina'];

describe('Step 3 static /catalog.json endpoint', () => {
  it('returns HTTP 200 valid JSON with studio metadata, 2 families, 4 products, and 4 live web tools', async () => {
    const response = await GET({} as APIContext);
    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe('application/json; charset=utf-8');

    const rawText = await response.text();
    const parsed = JSON.parse(rawText) as StudioCatalog;

    expect(parsed).toEqual(buildStudioCatalog());
    expect(parsed.schemaVersion).toBe('1.0');
    expect(parsed.studio).toEqual({
      name: 'AblePaine',
      legalName: 'AblePaine LLC',
      url: 'https://www.ablepaine.com',
      tagline: 'Buy Once. Offline First. No Subscriptions.',
      dataOwnership:
        'We never collect or store your data. Your files live on your machine, and we never touch them.',
      contact: 'contact@ablepaine.com',
      social: {
        x: 'https://x.com/AblePaineLLC',
        github: 'https://github.com/AblePaine',
      },
      policies: {
        refundDays: 30,
        fairVersioning:
          'v1.x updates free forever; optional paid v2.0+ major upgrades never break v1.x.',
      },
      topology: 'hub-and-spoke',
    });

    expect(parsed.pages).toEqual({
      home: 'https://www.ablepaine.com/',
      manifesto: 'https://www.ablepaine.com/manifesto',
      support: 'https://www.ablepaine.com/support',
      terms: 'https://www.ablepaine.com/terms',
      privacy: 'https://www.ablepaine.com/privacy',
      llmsTxt: 'https://www.ablepaine.com/llms.txt',
    });

    expect(parsed.families).toHaveLength(2);
    expect(parsed.families.map((family) => family.id)).toEqual(['plotmy-ledger', 'herd-and-land']);

    expect(parsed.products).toHaveLength(4);
    expect(parsed.products.map((product) => product.slug)).toEqual([
      'plotmycash',
      'herdrow',
      'breakers-reach',
      'the-last-dynamo',
    ]);

    expect(parsed.freeWebTools).toHaveLength(4);
    expect(parsed.freeWebTools.map((tool) => tool.url)).toEqual([
      'https://doughmatrix.com',
      'https://microradicle.com',
      'https://saponis.app',
      'https://myweekendatlas.com',
    ]);
  });

  it('locks PlotMyCash platform/pricing accuracy, HerdRow null pricing, and pre-launch flags', () => {
    const catalog = buildStudioCatalog();

    for (const product of catalog.products) {
      expect(product.externalSiteLive).toBe(false);
    }

    const pmc = catalog.products.find((product) => product.slug === 'plotmycash');
    expect(pmc).toBeDefined();
    expect(pmc?.externalSiteUrl).toBe('https://plotmycash.com');
    expect(pmc?.externalSiteLive).toBe(false);
    expect(pmc?.pricing).toEqual({
      currency: 'USD',
      standard: 49,
      founding: 39,
      foundingEndsDate: null,
      refundDays: 30,
    });
    expect(pmc?.platforms.find((p) => p.os === 'linux')?.status).toBe('shipping');
    expect(pmc?.platforms.find((p) => p.os === 'windows')?.status).toBe('shipping');
    expect(pmc?.platforms.find((p) => p.os === 'macos')?.status).toBe('in_progress');

    const herdrow = catalog.products.find((product) => product.slug === 'herdrow');
    expect(herdrow).toBeDefined();
    expect(herdrow?.pricing).toBeNull();
  });

  it('keeps serialized /catalog.json free of forbidden copy, excluded titles, $79, and third-party domains', () => {
    const serialized = JSON.stringify(buildStudioCatalog());

    expect(serialized).not.toMatch(/anti-subscription/i);
    expect(serialized).not.toMatch(/\bdesktop apps?\b/i);
    expect(serialized).not.toContain('$79');

    for (const excluded of EXCLUDED_TITLES) {
      expect(serialized, `Found excluded title "${excluded}" in /catalog.json`).not.toContain(
        excluded
      );
    }
    for (const domain of THIRD_PARTY_DOMAINS) {
      expect(serialized, `Found third-party domain "${domain}" in /catalog.json`).not.toContain(
        domain
      );
    }
    for (const remnant of SCRUBBED_REMNANTS) {
      expect(serialized, `Found scrubbed remnant "${remnant}" in /catalog.json`).not.toContain(
        remnant
      );
    }
  });
});

describe('Step 3 branded 404 page & llms.txt catalog link', () => {
  it('provides src/pages/404.astro inside BaseLayout with recovery links and clean copy', () => {
    expect(existsSync(NOT_FOUND_PAGE_PATH)).toBe(true);
    const content = readFileSync(NOT_FOUND_PAGE_PATH, 'utf8');

    expect(content).toContain('BaseLayout');
    expect(content).toContain('noindex={true}');
    expect(content).toContain('Page not found');
    expect(content).toContain("href: '/'");
    expect(content).toContain("href: '/#apps'");
    expect(content).toContain("href: '/#games'");
    expect(content).toContain("href: '/#tools'");
    expect(content).toContain("href: '/support'");

    expect(content).not.toMatch(/anti-subscription/i);
    expect(content).not.toMatch(/\bdesktop apps?\b/i);
    expect(content).not.toContain('$79');
    for (const excluded of EXCLUDED_TITLES) {
      expect(content).not.toContain(excluded);
    }
    for (const domain of THIRD_PARTY_DOMAINS) {
      expect(content).not.toContain(domain);
    }
  });

  it('links https://www.ablepaine.com/catalog.json from public/llms.txt', () => {
    const llms = readFileSync(LLMS_TXT_PATH, 'utf8');
    expect(llms).toContain('https://www.ablepaine.com/catalog.json');
  });
});

describe('Step 3 Studio Marketing Playbook (docs/MARKETING_PLAYBOOK.md)', () => {
  it('exists, stays <= 320 lines, covers all 6 required sections, and obeys locked copy rules', () => {
    expect(existsSync(PLAYBOOK_PATH)).toBe(true);
    const content = readFileSync(PLAYBOOK_PATH, 'utf8');
    const lineCount = content.split(/\r?\n/).length;

    expect(lineCount).toBeLessThanOrEqual(320);

    expect(content).toContain('## 1. Hub-and-Spoke Funnel Architecture & Shared Kit Tag Taxonomy');
    expect(content).toContain('## 2. Lane C Cross-Linking & Agent-Distribution Rollout Spec');
    expect(content).toContain('## 3. Monthly 30-Minute Solo Operating SOP');
    expect(content).toContain('## 4. Studio Email Templates');
    expect(content).toContain('## 5. Reusable Per-Lane Launch Checklists');
    expect(content).toContain('## 6. 60-Second Studio Launch Sync SOP');

    expect(content).toContain('finance_business');
    expect(content).toContain('ranch_rural');
    expect(content).toContain('indie_games');
    expect(content).toContain('all_releases');
    expect(content).toContain('impression share per query group');
    expect(content).toContain('Buy Once. Offline First. No Subscriptions.');
    expect(content).toContain(
      'We never collect or store your data. Your files live on your machine, and we never touch them.'
    );

    expect(content).not.toMatch(/anti-subscription/i);
    expect(content).not.toMatch(/\bdesktop apps?\b/i);
    expect(content).not.toContain('$79');
    for (const excluded of EXCLUDED_TITLES) {
      expect(content, `Found excluded title "${excluded}" in MARKETING_PLAYBOOK.md`).not.toContain(
        excluded
      );
    }
    for (const remnant of SCRUBBED_REMNANTS) {
      expect(content, `Found scrubbed remnant "${remnant}" in MARKETING_PLAYBOOK.md`).not.toContain(
        remnant
      );
    }
  });
});
