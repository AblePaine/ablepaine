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

export interface PlatformTarget {
  os: PlatformOs;
  status: PlatformStatus;
  label: string;
}

export interface PricingSpec {
  currency: 'USD';
  standard: number;
  founding: number | null;
  foundingEndsDate: string | null;
  refundDays: number;
}

export interface Suite {
  id: string;
  name: string;
  summary: string;
  isSuiteUpsell: boolean;
}

export interface Product {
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
  externalSiteUrl: string | null;
  externalSiteLive: boolean;
  steamUrl: string | null;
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
