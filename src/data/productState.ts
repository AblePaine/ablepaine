import type { PlatformTarget, PricingSpec, Product, ProductStatus, ReleaseDownload } from './types';

export interface ProductActionViewModel {
  status: ProductStatus;
  statusBadge: string;
  showCheckout: boolean;
  showDownloads: boolean;
  showChecksums: boolean;
  showSteamWishlist: boolean;
  steamUrl: string | null;
  showWaitlistCta: boolean;
  shippingPlatforms: readonly PlatformTarget[];
  inProgressPlatforms: readonly PlatformTarget[];
  plannedPlatforms: readonly PlatformTarget[];
  hasPricing: boolean;
  currency: 'USD' | null;
  announcedPrice: number | null;
  standardPrice: number | null;
  foundingPrice: number | null;
  foundingEndsDate: string | null;
  refundDays: number | null;
  paddlePriceId: string | null;
  releaseVersion: string | null;
  downloadBaseUrl: string | null;
  downloads: readonly ReleaseDownload[];
}

function getActiveFoundingPrice(pricing: PricingSpec | null, referenceDateIso?: string): number | null {
  if (!pricing || pricing.founding === null) {
    return null;
  }
  if (!pricing.foundingEndsDate) {
    return pricing.founding;
  }
  const todayIso = referenceDateIso ?? new Date().toISOString().slice(0, 10);
  return pricing.foundingEndsDate >= todayIso ? pricing.founding : null;
}

export function getProductActionViewModel(
  product: Product,
  referenceDateIso?: string
): ProductActionViewModel {
  const shippingPlatforms = product.platforms.filter((p) => p.status === 'shipping');
  const inProgressPlatforms = product.platforms.filter((p) => p.status === 'in_progress');
  const plannedPlatforms = product.platforms.filter((p) => p.status === 'planned');

  const pricing = product.pricing;
  const standardPrice = pricing ? pricing.standard : null;
  const foundingPrice = getActiveFoundingPrice(pricing, referenceDateIso);
  const foundingEndsDate = foundingPrice !== null ? (pricing?.foundingEndsDate ?? null) : null;
  const refundDays = pricing ? pricing.refundDays : null;

  const isLive = product.status === 'live';
  const isWishlist = product.status === 'wishlist';
  const steamUrl = product.steamUrl?.trim() ? product.steamUrl.trim() : null;
  const showSteamWishlist = isWishlist && steamUrl !== null;

  const statusBadge = isLive
    ? 'Available Now'
    : isWishlist
      ? 'Wishlist Open'
      : product.badge;

  const downloadBaseUrl =
    product.release.downloadBaseUrl ?? product.checkout?.downloadBaseUrl ?? null;

  return {
    status: product.status,
    statusBadge,
    showCheckout: isLive,
    showDownloads: isLive,
    showChecksums: isLive,
    showSteamWishlist,
    steamUrl,
    showWaitlistCta: !isLive,
    shippingPlatforms,
    inProgressPlatforms,
    plannedPlatforms,
    hasPricing: pricing !== null,
    currency: pricing ? pricing.currency : null,
    announcedPrice: standardPrice,
    standardPrice,
    foundingPrice,
    foundingEndsDate,
    refundDays,
    paddlePriceId: product.checkout?.provider === 'paddle' ? product.checkout.priceId : null,
    releaseVersion: product.release.version,
    downloadBaseUrl,
    downloads: isLive ? product.release.downloads : [],
  };
}
