import { productDetails } from './productDetails';
import type { Product } from './types';

export const products: readonly Product[] = [
  {
    slug: 'plotmycash',
    name: 'PlotMyCash',
    lane: 'apps',
    skin: 'core-meld',
    status: 'coming_soon',
    featuredOrder: 1,
    badge: 'Launching First',
    suiteId: 'plotmy-ledger',
    stage: 'final_testing',
    visualTreatment: 'standard',
    tagline: 'Buy-once, offline cash-flow forecaster on your own machine.',
    summary:
      'Map recurring income, bills, and one-time what-ifs months ahead in a local SQLite ledger. Import CSV, OFX, or QIF statements directly — zero Plaid, zero bank-login middleman.',
    highlights: [
      'Local SQLite database you own and back up',
      'Direct CSV, OFX, and QIF bank statement import',
      'Zero Plaid or third-party bank-login middleman',
    ],
    refusesToAdd: 'No Plaid bank-login middleman, no cloud lock-in, and no monthly rent.',
    platforms: [
      { os: 'linux', status: 'shipping', label: 'Linux' },
      { os: 'windows', status: 'shipping', label: 'Windows' },
      { os: 'macos', status: 'in_progress', label: 'macOS in progress' },
    ],
    pricing: {
      currency: 'USD',
      standard: 49,
      founding: 39,
      foundingEndsDate: null,
      refundDays: 30,
    },
    checkout: {
      provider: 'paddle',
      priceId: null,
      downloadBaseUrl: 'https://downloads.ablepaine.com/plotmycash',
    },
    ...productDetails.plotmycash,
  },
  {
    slug: 'herdrow',
    name: 'HerdRow',
    lane: 'apps',
    skin: 'rust-mono',
    status: 'coming_soon',
    featuredOrder: 2,
    badge: 'In Development',
    suiteId: 'herd-and-land',
    stage: 'active_dev',
    visualTreatment: 'standard',
    tagline: 'Offline cattle and livestock herd ledger for small-to-mid ranches.',
    summary:
      'Keep chute processing notes, calving and breeding logs, grazing rotations, and herd history on your own machine with CattleMax import — built to run in the barn without a subscription.',
    highlights: [
      'Chute processing, calving, and breeding records',
      'Pasture grazing logs and herd history offline',
      'CattleMax import with local file ownership',
    ],
    refusesToAdd: 'No barn-signal dependency, no cloud-only lock-in, and no per-head subscription.',
    platforms: [
      { os: 'linux', status: 'in_progress', label: 'Linux' },
      { os: 'windows', status: 'in_progress', label: 'Windows' },
    ],
    pricing: null,
    checkout: {
      provider: 'paddle',
      priceId: null,
      downloadBaseUrl: 'https://downloads.ablepaine.com/herdrow',
    },
    ...productDetails.herdrow,
  },
  {
    slug: 'breakers-reach',
    name: "Breaker's Reach",
    lane: 'games',
    skin: 'neon-circuit',
    status: 'coming_soon',
    featuredOrder: 3,
    badge: 'In Active Development',
    suiteId: null,
    stage: 'active_dev',
    visualTreatment: 'standard',
    tagline: 'Sci-fi frontier co-op colony survival in the MARA / Reef frontier.',
    summary:
      'Build, salvage, and hold a working outpost together across the MARA / Reef frontier. Offline-capable with direct P2P and LAN co-op play — zero microtransactions, zero live-service servers.',
    highlights: [
      'MARA / Reef sci-fi frontier co-op colony survival',
      'Offline-capable with direct P2P and LAN multiplayer',
      'Zero microtransactions and zero live-service servers',
    ],
    refusesToAdd: 'No battle passes, no cash shop, and no always-online server kill switch.',
    platforms: [
      { os: 'linux', status: 'in_progress', label: 'Linux' },
      { os: 'windows', status: 'in_progress', label: 'Windows' },
    ],
    pricing: null,
    checkout: null,
    ...productDetails['breakers-reach'],
  },
  {
    slug: 'the-last-dynamo',
    name: 'The Last Dynamo',
    lane: 'games',
    skin: 'neon-circuit',
    status: 'coming_soon',
    featuredOrder: 4,
    badge: 'In Pre-Production',
    suiteId: null,
    stage: 'pre_production',
    visualTreatment: 'typographic_spec_card',
    tagline: 'Turn-based grid tactics in a dusty, blue-collar Tesla-punk space-western frontier.',
    summary:
      'Command salvage crews and battered coil rigs across grid-based tactical engagements on the rim. Currently in early pre-production with design work underway.',
    highlights: [
      'Turn-based grid tactics',
      'Blue-collar Tesla-punk space-western frontier',
      'In pre-production — no release date announced',
    ],
    platforms: [],
    pricing: null,
    checkout: null,
    ...productDetails['the-last-dynamo'],
  },
] as const;

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductCanonicalPath(product: Pick<Product, 'lane' | 'slug'>): string {
  return `/${product.lane}/${product.slug}`;
}
