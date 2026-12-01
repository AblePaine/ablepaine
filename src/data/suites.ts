import type { Suite } from './types';

export const suites: readonly Suite[] = [
  {
    id: 'plotmy-ledger',
    name: 'PlotMy Ledger Family',
    summary:
      'Shared local-ledger architecture for personal and household financial tools. Family membership only; each app is bought on its own.',
    isSuiteUpsell: false,
  },
  {
    id: 'herd-and-land',
    name: 'Herd & Land Family',
    summary:
      'Offline recordkeeping software built for working ranches and small livestock operations.',
    isSuiteUpsell: false,
  },
] as const;

export function getSuiteById(id: string | null): Suite | undefined {
  if (!id) return undefined;
  return suites.find((suite) => suite.id === id);
}
