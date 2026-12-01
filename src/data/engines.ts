import type { WebEngine } from './types';

export const engines: readonly WebEngine[] = [
  {
    slug: 'doughmatrix',
    name: 'DoughMatrix',
    category: 'Baking Calculators',
    url: 'https://doughmatrix.com',
    domain: 'doughmatrix.com',
    skin: 'copper-works',
    tagline: 'Baking math and formula scaling in the browser.',
    summary:
      'Dough hydration, batch scaling, bake scheduling, and ingredient costing for breads, pizza, and enriched doughs.',
  },
  {
    slug: 'microradicle',
    name: 'MicroRadicle',
    category: 'Farm Calculators & Field Guide',
    url: 'https://microradicle.com',
    domain: 'microradicle.com',
    skin: 'copper-works',
    tagline: 'Small-farm planning calculators and seed catalog.',
    summary:
      'Crop planning, feed rations, greenhouse calculators, and a searchable 3,000-variety seed explorer.',
  },
  {
    slug: 'saponis',
    name: 'Saponis',
    category: 'Soap & Candle Calculators',
    url: 'https://saponis.app',
    domain: 'saponis.app',
    skin: 'copper-works',
    tagline: 'Formulation and costing calculators for soap and candle makers.',
    summary:
      'Calculate batch weights, fragrance loads, and true cost per bar or per jar before setting your price.',
  },
  {
    slug: 'weekend-atlas',
    name: 'Weekend Atlas',
    category: 'Trip Calculators & Planner',
    url: 'https://myweekendatlas.com',
    domain: 'myweekendatlas.com',
    skin: 'copper-works',
    tagline: 'Practical weekend trip and route planning tools.',
    summary:
      'Plan short road trips, stop budgets, and drive-time itineraries cleanly in the browser with no account required.',
  },
] as const;
