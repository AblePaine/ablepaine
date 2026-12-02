import type { APIRoute } from 'astro';
import { engines } from '../data/engines';
import { products } from '../data/products';
import { SITE_ORIGIN } from '../data/studioJsonLd';
import { suites } from '../data/suites';

export interface StudioCatalog {
  schemaVersion: '1.0';
  studio: {
    name: string;
    legalName: string;
    url: string;
    tagline: string;
    dataOwnership: string;
    contact: string;
    social: {
      x: string;
      github: string;
    };
    policies: {
      refundDays: number;
      fairVersioning: string;
    };
    topology: 'hub-and-spoke';
  };
  pages: {
    home: string;
    manifesto: string;
    support: string;
    terms: string;
    privacy: string;
    llmsTxt: string;
  };
  families: Array<{
    id: string;
    name: string;
    summary: string;
    isSuiteUpsell: boolean;
  }>;
  products: Array<{
    slug: string;
    name: string;
    lane: 'apps' | 'games';
    status: string;
    badge: string;
    suiteId: string | null;
    tagline: string;
    summary: string;
    platforms: ReadonlyArray<{
      os: string;
      status: string;
      label: string;
    }>;
    pricing: {
      currency: 'USD';
      standard: number;
      founding: number | null;
      foundingEndsDate: string | null;
      refundDays: number;
    } | null;
    externalSiteUrl: string | null;
    externalSiteLive: boolean;
    steamUrl: string | null;
  }>;
  freeWebTools: Array<{
    slug: string;
    name: string;
    category: string;
    url: string;
    domain: string;
    tagline: string;
    summary: string;
  }>;
}

export function buildStudioCatalog(): StudioCatalog {
  const orderedProducts = [...products].sort((a, b) => a.featuredOrder - b.featuredOrder);

  return {
    schemaVersion: '1.0',
    studio: {
      name: 'AblePaine',
      legalName: 'AblePaine LLC',
      url: SITE_ORIGIN,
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
    },
    pages: {
      home: `${SITE_ORIGIN}/`,
      manifesto: `${SITE_ORIGIN}/manifesto`,
      support: `${SITE_ORIGIN}/support`,
      terms: `${SITE_ORIGIN}/terms`,
      privacy: `${SITE_ORIGIN}/privacy`,
      llmsTxt: `${SITE_ORIGIN}/llms.txt`,
    },
    families: suites.map((suite) => ({
      id: suite.id,
      name: suite.name,
      summary: suite.summary,
      isSuiteUpsell: suite.isSuiteUpsell,
    })),
    products: orderedProducts.map((product) => ({
      slug: product.slug,
      name: product.name,
      lane: product.lane,
      status: product.status,
      badge: product.badge,
      suiteId: product.suiteId,
      tagline: product.tagline,
      summary: product.summary,
      platforms: product.platforms.map((platform) => ({
        os: platform.os,
        status: platform.status,
        label: platform.label,
      })),
      pricing: product.pricing ? { ...product.pricing } : null,
      externalSiteUrl: product.externalSiteUrl,
      externalSiteLive: product.externalSiteLive,
      steamUrl: product.steamUrl,
    })),
    freeWebTools: engines.map((engine) => ({
      slug: engine.slug,
      name: engine.name,
      category: engine.category,
      url: engine.url,
      domain: engine.domain,
      tagline: engine.tagline,
      summary: engine.summary,
    })),
  };
}

export const GET: APIRoute = () => {
  const payload = JSON.stringify(buildStudioCatalog(), null, 2);
  return new Response(`${payload}\n`, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
