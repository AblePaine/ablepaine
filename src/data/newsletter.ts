export type NewsletterSegmentKey =
  | 'finance_business'
  | 'ranch_rural'
  | 'indie_games'
  | 'all_releases';

export interface NewsletterSegment {
  key: NewsletterSegmentKey;
  label: string;
  description: string;
  kitTagId: string | null;
  defaultChecked: boolean;
}

export interface NewsletterConfig {
  formId: string;
  actionUrl: `https://${string}`;
  segments: readonly NewsletterSegment[];
}

export const newsletterSegments: readonly NewsletterSegment[] = [
  {
    key: 'finance_business',
    label: 'Finance & Business Apps',
    description: 'PlotMyCash and future PlotMy Ledger desktop tools.',
    kitTagId: null,
    defaultChecked: false,
  },
  {
    key: 'ranch_rural',
    label: 'Ranch & Rural Tools',
    description: 'HerdRow and offline livestock & land recordkeeping tools.',
    kitTagId: null,
    defaultChecked: false,
  },
  {
    key: 'indie_games',
    label: 'Indie Games',
    description: "Breaker's Reach, The Last Dynamo, and future studio releases.",
    kitTagId: null,
    defaultChecked: false,
  },
  {
    key: 'all_releases',
    label: 'All Studio Releases',
    description: 'One short note whenever any new app, game, or free tool ships.',
    kitTagId: null,
    defaultChecked: true,
  },
] as const;

export const newsletterConfig: NewsletterConfig = {
  formId: '10079829',
  actionUrl: 'https://app.kit.com/forms/10079829/subscriptions',
  segments: newsletterSegments,
};
