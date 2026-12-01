import type { Product } from './types';

const SITE_ORIGIN = 'https://www.ablepaine.com';

export function buildOrganizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AblePaine',
    legalName: 'AblePaine LLC',
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/assets/mark-color-on-ink-512.png`,
    email: 'contact@ablepaine.com',
    sameAs: ['https://x.com/AblePaineLLC', 'https://github.com/AblePaine'],
  };
}

function getHonestPlatformNames(product: Product): string[] {
  const shipping = product.platforms.filter((p) => p.status === 'shipping');
  if (shipping.length > 0) {
    return shipping.map((p) => p.label);
  }
  const inProgress = product.platforms.filter((p) => p.status === 'in_progress');
  return inProgress.map((p) => p.label);
}

export function buildProductSchemaJsonLd(product: Product): Record<string, unknown> {
  const productUrl = `${SITE_ORIGIN}/${product.lane}/${product.slug}`;
  const platforms = getHonestPlatformNames(product);
  const publisher = {
    '@type': 'Organization',
    name: 'AblePaine LLC',
    url: `${SITE_ORIGIN}/`,
  };

  const offer =
    product.pricing !== null
      ? {
          '@type': 'Offer',
          price: String(product.pricing.standard),
          priceCurrency: product.pricing.currency,
          availability:
            product.status === 'live'
              ? 'https://schema.org/InStock'
              : 'https://schema.org/PreOrder',
          url: productUrl,
        }
      : undefined;

  if (product.lane === 'apps') {
    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: product.name,
      description: `${product.tagline} ${product.summary}`,
      url: productUrl,
      applicationCategory:
        product.slug === 'plotmycash' ? 'FinanceApplication' : 'BusinessApplication',
      publisher,
    };

    if (platforms.length > 0) {
      schema.operatingSystem = platforms.join(', ');
    }
    if (product.status === 'live' && product.release.version) {
      schema.softwareVersion = product.release.version;
    }
    if (offer) {
      schema.offers = offer;
    }

    return schema;
  }

  const gameSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: product.name,
    description: `${product.tagline} ${product.summary}`,
    url: productUrl,
    publisher,
    genre:
      product.slug === 'breakers-reach'
        ? 'Co-op Colony Survival'
        : 'Turn-Based Grid Tactics',
    playMode:
      product.slug === 'breakers-reach'
        ? ['SinglePlayer', 'CoOp', 'MultiPlayer']
        : ['SinglePlayer'],
  };

  if (platforms.length > 0) {
    gameSchema.gamePlatform = platforms;
  }
  if (offer) {
    gameSchema.offers = offer;
  }

  return gameSchema;
}

export function buildFaqJsonLd(product: Product): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: product.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildProductPageJsonLd(product: Product): Record<string, unknown>[] {
  return [buildProductSchemaJsonLd(product), buildFaqJsonLd(product)];
}
