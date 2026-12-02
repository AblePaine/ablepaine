import type { SupportFaqItem } from './supportFaqs';
import type { Product, WebEngine } from './types';

export const SITE_ORIGIN = 'https://www.ablepaine.com';
export const DEFAULT_OG_IMAGE_PATH = '/assets/logo-site-primary-w1200.png';
export const DEFAULT_OG_IMAGE_URL = `${SITE_ORIGIN}${DEFAULT_OG_IMAGE_PATH}`;
export const DEFAULT_OG_IMAGE_ALT = 'AblePaine — Buy Once. Offline First. No Subscriptions.';

const STUDIO_DESCRIPTION =
  'AblePaine LLC builds buy-once, offline-first applications, indie games, and free browser tools. No accounts, no subscriptions — we never collect or store your data. Your files live on your machine, and we never touch them.';

export function buildOrganizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AblePaine',
    legalName: 'AblePaine LLC',
    url: SITE_ORIGIN,
    logo: DEFAULT_OG_IMAGE_URL,
    email: 'mailto:contact@ablepaine.com',
    description: STUDIO_DESCRIPTION,
    sameAs: ['https://x.com/AblePaineLLC', 'https://github.com/AblePaine'],
  };
}

export function buildWebsiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AblePaine',
    url: SITE_ORIGIN,
    description: STUDIO_DESCRIPTION,
    publisher: {
      '@type': 'Organization',
      name: 'AblePaine',
      legalName: 'AblePaine LLC',
      url: SITE_ORIGIN,
    },
  };
}

function getPortfolioProductUrl(product: Product): string {
  if (product.externalSiteLive && product.externalSiteUrl) {
    return product.externalSiteUrl;
  }
  return product.lane === 'games' ? `${SITE_ORIGIN}/#games` : `${SITE_ORIGIN}/#apps`;
}

function getPortfolioOperatingSystem(product: Product): string | null {
  const shipping = product.platforms
    .filter((platform) => platform.status === 'shipping')
    .map((platform) => platform.label);
  if (shipping.length > 0) {
    return shipping.join(', ');
  }

  const plannedNonMac = product.platforms
    .filter((platform) => platform.status !== 'shipping' && platform.os !== 'macos')
    .map((platform) => platform.label);
  return plannedNonMac.length > 0 ? plannedNonMac.join(', ') : null;
}

function buildProductListItem(product: Product): Record<string, unknown> {
  const operatingSystem = getPortfolioOperatingSystem(product);
  const item: Record<string, unknown> = {
    '@type': product.lane === 'games' ? 'VideoGame' : 'SoftwareApplication',
    name: product.name,
    url: getPortfolioProductUrl(product),
    description: `${product.tagline} ${product.summary}`,
    applicationCategory:
      product.lane === 'games'
        ? 'Game'
        : product.slug === 'plotmycash'
          ? 'FinanceApplication'
          : 'BusinessApplication',
    publisher: {
      '@type': 'Organization',
      name: 'AblePaine',
      legalName: 'AblePaine LLC',
      url: SITE_ORIGIN,
    },
  };

  if (operatingSystem) {
    item.operatingSystem = operatingSystem;
  }

  if (product.pricing !== null) {
    item.offers = {
      '@type': 'Offer',
      price: String(product.pricing.standard),
      priceCurrency: product.pricing.currency,
      availability:
        product.status === 'live'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/PreOrder',
    };
  }

  return item;
}

function buildEngineListItem(engine: WebEngine): Record<string, unknown> {
  return {
    '@type': 'WebApplication',
    name: engine.name,
    url: engine.url,
    description: `${engine.tagline} ${engine.summary}`,
    applicationCategory: engine.category,
    operatingSystem: 'Web',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

export function buildPortfolioItemListJsonLd(
  productList: readonly Product[],
  engineList: readonly WebEngine[]
): Record<string, unknown> {
  const orderedProducts = [...productList].sort((a, b) => a.featuredOrder - b.featuredOrder);
  const entries: Record<string, unknown>[] = [
    ...orderedProducts.map((product) => buildProductListItem(product)),
    ...engineList.map((engine) => buildEngineListItem(engine)),
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'AblePaine Portfolio & Free Web Tools',
    url: SITE_ORIGIN,
    numberOfItems: entries.length,
    itemListElement: entries.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item,
    })),
  };
}

export function buildSupportFaqJsonLd(faqs: readonly SupportFaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
