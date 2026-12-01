import type { ProductDetailFields } from './types';

export const APP_DATA_OWNERSHIP_NOTE =
  'We never collect or store your data. Your files live on your machine, and we never touch them.';

export const GAME_DATA_OWNERSHIP_NOTE =
  '100% offline-capable. No forced accounts, no tracking, and we never collect or store your data.';

export const productDetails: Readonly<Record<string, ProductDetailFields>> = {
  plotmycash: {
    dataOwnershipNote: APP_DATA_OWNERSHIP_NOTE,
    included: [
      'Local SQLite ledger you own, inspect, and back up directly on your own drive',
      '90-day and multi-month running cash-flow forecasts with recurring bills, paychecks, and what-if items',
      'Direct CSV, OFX, and QIF bank statement import with zero bank-login middleman',
      'Reconciled running balance view with clear low-balance dip warnings before bills hit',
      'Clean CSV, JSON, and printable HTML/PDF reports with zero export paywalls',
      'Linux and Windows installers shipping Day 1 (macOS in progress), plus v1.x updates free forever',
    ],
    refuseToAdd: [
      'No Plaid or third-party bank-login credential scraping',
      'No monthly or annual subscription fee',
      'No AblePaine cloud account, login wall, or license phone-home',
      'No telemetry, analytics SDKs, or behavioral tracking',
      'No upsell popups or nag banners when optional future major versions ship',
    ],
    faqs: [
      {
        question: 'Why does PlotMyCash use CSV, OFX, and QIF imports instead of Plaid?',
        answer:
          'Handing bank logins to a third-party aggregator turns a private budget into a cloud dependency. PlotMyCash imports standard statements straight from your drive so your credentials and numbers never leave your machine.',
      },
      {
        question: 'Is there a demo build or free trial for v1.0?',
        answer:
          'There is no separate demo build in v1.0. Instead, every direct purchase is backed by our studio-wide 30-day no-questions-asked refund policy — if PlotMyCash does not fit how you track cash flow, email contact@ablepaine.com with your order ID for a full refund.',
      },
      {
        question: 'Which operating systems ship on Day 1, and what about macOS?',
        answer:
          'Linux and Windows ship on Day 1. macOS is in progress and will ship once tested properly. We label platform status plainly and never promise a date before a build is ready.',
      },
      {
        question: 'How do updates and moving to a new computer work without an account?',
        answer:
          'All v1.x bug fixes and point updates are free forever from downloads.ablepaine.com alongside published SHA-256 checksums. Your ledger is an ordinary local SQLite file, so backing it up or moving it to a new machine is a simple file copy.',
      },
    ],
    recordsOnlyNotice:
      'PlotMyCash is a local record-keeping and cash-flow calculation application only. It does not provide financial, accounting, tax, or legal advice, and it does not connect to banks, execute transfers, or file tax returns on your behalf.',
    kitSegmentKey: 'finance_business',
    release: {
      version: '1.0.0',
      downloadBaseUrl: 'https://downloads.ablepaine.com/plotmycash',
      downloads: [
        {
          os: 'Linux (AppImage)',
          filename: 'PlotMyCash-1.0.0-x86_64.AppImage',
          sha256: null,
        },
        {
          os: 'Windows (x64 Installer)',
          filename: 'PlotMyCash-1.0.0-x64-setup.exe',
          sha256: null,
        },
      ],
    },
    steamUrl: null,
    screenshot: null,
  },
  herdrow: {
    dataOwnershipNote: APP_DATA_OWNERSHIP_NOTE,
    included: [
      'Chute-side processing logs, EID and ear-tag lookups, and complete individual animal histories',
      'Calving, breeding, weaning, and culling records stored in local files on your own hardware',
      'Pasture grazing rotation logs alongside treatment and BQA withdrawal reminders',
      'CattleMax import support plus clean CSV, JSON, and printable exports you keep',
      '100% offline operation built for the barn, truck, or pasture with zero cell signal needed',
    ],
    refuseToAdd: [
      'No per-head fees or recurring ranch software subscription',
      'No cloud-only lock-in or barn-signal dependency',
      'No forced vendor account or external harvesting of your herd data',
      'No mandatory suite upsell — HerdRow is sold on its own',
      'No telemetry or remote license kill switch',
    ],
    faqs: [
      {
        question: 'Does HerdRow work offline in the barn or out in the pasture?',
        answer:
          'Yes. HerdRow is built offline-first so your chute notes, herd inventory, and grazing logs read and write directly to local files with zero internet connection required.',
      },
      {
        question: 'Can I bring existing herd records over from CattleMax?',
        answer:
          'Yes. HerdRow includes CattleMax import support and lets you export your records to open CSV, JSON, and printable formats anytime so your herd history stays under your control.',
      },
      {
        question: 'What does "Herd & Land family" mean — do I have to buy a bundle?',
        answer:
          'No. Herd & Land is simply a family label for our offline rural tools, never a required bundle or suite upsell. Each application is bought individually.',
      },
      {
        question: 'When does HerdRow launch and what will it cost?',
        answer:
          'HerdRow is in active development, and we have not announced a price or release date yet. Join the Ranch & Rural Tools dispatch below to get one short email when builds are ready.',
      },
    ],
    recordsOnlyNotice:
      'HerdRow is a local livestock record-keeping application only. It does not provide veterinary, medical, nutritional, or regulatory advice, and it does not submit compliance filings or government reports on your behalf.',
    kitSegmentKey: 'ranch_rural',
    release: {
      version: null,
      downloadBaseUrl: 'https://downloads.ablepaine.com/herdrow',
      downloads: [],
    },
    steamUrl: null,
    screenshot: null,
  },
  'breakers-reach': {
    dataOwnershipNote: GAME_DATA_OWNERSHIP_NOTE,
    included: [
      'Sci-fi frontier co-op colony survival across the MARA / Reef frontier setting',
      'Solo offline play plus direct P2P and local LAN co-op multiplayer with friends',
      'Outpost building, salvage expeditions, power grids, and life-support survival systems',
      'Local save files on your own drive that you can back up or share with your crew',
      'Complete buy-once game with zero live-service server dependencies',
    ],
    refuseToAdd: [
      'No microtransactions, cosmetic store, or premium currency',
      'No battle passes, seasonal FOMO chores, or pay-to-skip timers',
      'No always-online DRM or central server kill switch',
      'No mandatory publisher account or background telemetry',
    ],
    faqs: [
      {
        question: "Can I play Breaker's Reach completely offline or over LAN?",
        answer:
          'Yes. Play solo offline anytime, or host a co-op session directly over P2P or local LAN. Your colony never depends on a studio-run central server staying online.',
      },
      {
        question: 'Will there be microtransactions, battle passes, or a cash shop?',
        answer:
          "No. Breaker's Reach is a complete buy-once game with zero microtransactions and zero live-service monetization.",
      },
      {
        question: 'Which platforms are in development?',
        answer:
          'Linux and Windows builds are currently in active development. We will share final system specs and storefront details before launch.',
      },
      {
        question: 'How do I hear when a wishlist page or launch build opens?',
        answer:
          'Join the Indie Games launch dispatch below. We only write when there is real news, like a wishlist page opening or a playable release shipping.',
      },
    ],
    kitSegmentKey: 'indie_games',
    release: {
      version: null,
      downloadBaseUrl: null,
      downloads: [],
    },
    steamUrl: null,
    screenshot: null,
  },
  'the-last-dynamo': {
    dataOwnershipNote: GAME_DATA_OWNERSHIP_NOTE,
    included: [
      'Turn-based grid tactics in a dusty, blue-collar Tesla-punk space-western frontier',
      'Eight themed 3-rig squads built around salvaged frames and precursor dynamo coils',
      'Readable, deterministic tactical combat where positioning and power routing decide every turn',
      '100% offline single-player experience with local saves and zero forced accounts',
    ],
    refuseToAdd: [
      'No microtransactions, squad loot boxes, or pay-to-win packs',
      'No always-online DRM, live-service server gate, or account wall',
      'No player telemetry or ad tracking',
      'No fabricated concept art or unverified release dates during pre-production',
    ],
    faqs: [
      {
        question: 'Why does The Last Dynamo show a typographic spec card instead of screenshots?',
        answer:
          'The Last Dynamo is in early pre-production. Rather than publishing placeholder or fake artwork, we show an honest specification sheet until real in-engine visuals exist.',
      },
      {
        question: 'Is there a release date or announced price yet?',
        answer:
          'No. Design and core tactical prototyping are underway, and we do not announce dates or pricing while a game is in pre-production.',
      },
      {
        question: 'Will The Last Dynamo work completely offline?',
        answer:
          'Yes. Like every AblePaine game, it is designed to run 100% offline with local save files and zero forced accounts.',
      },
    ],
    kitSegmentKey: 'indie_games',
    release: {
      version: null,
      downloadBaseUrl: null,
      downloads: [],
    },
    steamUrl: null,
    screenshot: null,
  },
} as const;
