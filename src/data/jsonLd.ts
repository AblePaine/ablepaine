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
