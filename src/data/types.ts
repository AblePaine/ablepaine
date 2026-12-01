export type LaneSkin = 'core-meld' | 'copper-works' | 'neon-circuit' | 'rust-mono';

export type ProductLane = 'apps' | 'games';

export type ProductStatus = 'coming_soon' | 'wishlist' | 'live';

export type ProductStage =
  | 'final_testing'
  | 'active_dev'
  | 'pre_production'
  | 'shipped';

export type VisualTreatment = 'standard' | 'typographic_spec_card';

export type PlatformOs = 'linux' | 'windows' | 'macos';

export type PlatformStatus = 'shipping' | 'in_progress' | 'planned';

export type ProductKitSegmentKey = 'finance_business' | 'ranch_rural' | 'indie_games';

export interface PlatformTarget {
  os: PlatformOs;
  status: PlatformStatus;
  label: string;
}

export interface DownloadSpec {
  platform: PlatformOs;
  filename: string;
  url: `https://downloads.ablepaine.com/${string}`;
  sha256: string;
}

export interface ReleaseDownload {
  os: string;
  filename: string;
  sha256: string | null;
}

export interface ProductRelease {
  version: string | null;
  downloadBaseUrl: `https://downloads.ablepaine.com/${string}` | null;
  downloads: readonly ReleaseDownload[];
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface PricingSpec {
  currency: 'USD';
  standard: number;
  founding: number | null;
  foundingEndsDate: string | null;
  refundDays: number;
}

export interface CheckoutSpec {
  provider: 'paddle' | 'steam' | 'itch' | null;
  priceId: string | null;
  downloadBaseUrl: `https://downloads.ablepaine.com/${string}` | null;
}

export interface Suite {
  id: string;
  name: string;
  summary: string;
  isSuiteUpsell: boolean;
}

export interface ProductDetailFields {
  dataOwnershipNote: string;
  included: readonly string[];
  refuseToAdd: readonly string[];
  faqs: readonly ProductFaq[];
  recordsOnlyNotice?: string;
  kitSegmentKey: ProductKitSegmentKey;
  release: ProductRelease;
  steamUrl?: string | null;
  screenshot?: ProductScreenshot | null;
}

export interface Product extends ProductDetailFields {
  slug: string;
  name: string;
  lane: ProductLane;
  skin: LaneSkin;
  status: ProductStatus;
  featuredOrder: number;
  badge: string;
  suiteId: string | null;
  stage?: ProductStage;
  visualTreatment?: VisualTreatment;
  tagline: string;
  summary: string;
  highlights: readonly string[];
  refusesToAdd?: string;
  platforms: readonly PlatformTarget[];
  pricing: PricingSpec | null;
  checkout: CheckoutSpec | null;
  downloads?: readonly DownloadSpec[];
}

export interface WebEngine {
  slug: string;
  name: string;
  category: string;
  url: `https://${string}`;
  domain: string;
  skin: 'copper-works';
  tagline: string;
  summary: string;
}
