import type { Product } from './types';

export type PortfolioCardAction =
  | {
      kind: 'external_site';
      href: string;
      label: string;
      isExternal: true;
      note?: undefined;
    }
  | {
      kind: 'steam_wishlist';
      href: string;
      label: 'Wishlist on Steam →';
      isExternal: true;
      note?: undefined;
    }
  | {
      kind: 'waitlist';
      href: '#newsletter';
      label: 'Get launch news →';
      isExternal: false;
      note: 'Dedicated site coming soon';
    };

export function getPortfolioCardAction(product: Product): PortfolioCardAction {
  if (product.externalSiteLive && product.externalSiteUrl) {
    return {
      kind: 'external_site',
      href: product.externalSiteUrl,
      label: `Visit ${product.name} →`,
      isExternal: true,
    };
  }

  if (product.status === 'wishlist' && product.steamUrl) {
    return {
      kind: 'steam_wishlist',
      href: product.steamUrl,
      label: 'Wishlist on Steam →',
      isExternal: true,
    };
  }

  return {
    kind: 'waitlist',
    href: '#newsletter',
    label: 'Get launch news →',
    isExternal: false,
    note: 'Dedicated site coming soon',
  };
}
