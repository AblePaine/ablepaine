import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { newsletterConfig, newsletterSegments } from '../newsletter';

const ROOT_DIR = resolve(import.meta.dirname, '../../..');
const SRC_DIR = join(ROOT_DIR, 'src');
const PAGES_DIR = join(SRC_DIR, 'pages');
const COMPONENTS_DIR = join(SRC_DIR, 'components');
const LLMS_TXT_PATH = join(ROOT_DIR, 'public/llms.txt');

function collectFiles(dir: string, ext?: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...collectFiles(fullPath, ext));
    } else if (!ext || fullPath.endsWith(ext)) {
      results.push(fullPath);
    }
  }
  return results;
}

describe('Step 1 segmented Kit newsletter configuration', () => {
  it('preserves a valid https:// Kit form action URL', () => {
    expect(newsletterConfig.actionUrl).toMatch(/^https:\/\/app\.kit\.com\/forms\/\d+\/subscriptions$/);
    expect(newsletterConfig.formId).toMatch(/^\d+$/);
    expect(newsletterConfig.actionUrl).toContain(`/forms/${newsletterConfig.formId}/subscriptions`);
  });

  it('defines the exact 4 required interest segments with safe defaults', () => {
    expect(newsletterSegments).toHaveLength(4);
    expect(newsletterConfig.segments).toEqual(newsletterSegments);

    expect(newsletterSegments.map((segment) => segment.key)).toEqual([
      'finance_business',
      'ranch_rural',
      'indie_games',
      'all_releases',
    ]);

    expect(newsletterSegments.map((segment) => segment.label)).toEqual([
      'Finance & Business Apps',
      'Ranch & Rural Tools',
      'Indie Games',
      'All Studio Releases',
    ]);

    const allReleases = newsletterSegments.find((s) => s.key === 'all_releases');
    expect(allReleases?.defaultChecked).toBe(true);

    for (const segment of newsletterSegments) {
      expect(segment.kitTagId === null || segment.kitTagId.trim().length > 0).toBe(true);
    }
  });
});

describe('Step 1 site-wide hygiene & content boundaries', () => {
  const astroAndLlmsFiles = [
    ...collectFiles(PAGES_DIR, '.astro'),
    ...collectFiles(COMPONENTS_DIR, '.astro'),
    LLMS_TXT_PATH,
  ];

  it('forbids third-party tracker and external font domains across pages, components, and llms.txt', () => {
    const forbiddenDomains = [
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'google-analytics.com',
      'googletagmanager.com',
      'connect.facebook.net',
    ];

    expect(astroAndLlmsFiles.length).toBeGreaterThanOrEqual(6);

    for (const file of astroAndLlmsFiles) {
      const content = readFileSync(file, 'utf8');
      for (const domain of forbiddenDomains) {
        expect(content, `Found forbidden domain "${domain}" in ${file}`).not.toContain(domain);
      }
    }
  });

  it('excludes unreleased or internal titles across pages, components, and llms.txt', () => {
    const excludedTitles = ['NoteNest', 'Arc Frontier', 'KEEL', 'Hull Breach', 'PlotMySolar'];

    for (const file of astroAndLlmsFiles) {
      const content = readFileSync(file, 'utf8');
      for (const title of excludedTitles) {
        expect(content, `Found excluded title "${title}" in ${file}`).not.toContain(title);
      }
    }
  });

  it('prevents any $79 price string from leaking onto HerdRow or anywhere on the site', () => {
    const allProductionFiles = [
      ...collectFiles(SRC_DIR).filter((file) => !file.endsWith('.test.ts')),
      LLMS_TXT_PATH,
    ];

    for (const file of allProductionFiles) {
      const content = readFileSync(file, 'utf8');
      expect(content, `Found leaked "$79" price in ${file}`).not.toContain('$79');
    }
  });

  it('keeps every source file under src/ at or below 350 lines', () => {
    const allSrcFiles = collectFiles(SRC_DIR);
    for (const file of allSrcFiles) {
      const lineCount = readFileSync(file, 'utf8').split(/\r?\n/).length;
      expect(lineCount, `${file} exceeds 350 lines (${lineCount})`).toBeLessThanOrEqual(350);
    }
  });
});
