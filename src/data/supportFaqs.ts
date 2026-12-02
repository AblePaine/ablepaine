export interface SupportFaqItem {
  question: string;
  answer: string;
}

export const supportFaqs: readonly SupportFaqItem[] = [
  {
    question: 'How do buy-once updates work without an AblePaine account?',
    answer:
      'Every direct release ships on its own product site alongside release notes and SHA-256 checksums. You use your purchase receipt link to grab v1.x point updates whenever you want — no studio login, no updater daemon, and no subscription portal.',
  },
  {
    question: 'Does offline license verification ever phone home?',
    answer:
      'No. AblePaine applications verify locally on your machine and never phone home to a license server. Your software runs the same way on an air-gapped machine, a barn laptop, or an airplane as it does at home.',
  },
  {
    question: 'How do local backups and moving to a new computer work?',
    answer:
      'Your work lives in ordinary local files (SQLite, CSV, JSON, PDF, or HTML) in folders you choose. Back them up with your external drive, Time Machine, Borg, or whatever backup routine you already trust, and copy those files directly to your new machine.',
  },
  {
    question: 'How does the 30-day no-questions-asked refund policy work?',
    answer:
      'If a direct purchase from AblePaine isn’t the right fit for any reason within 30 calendar days, email contact@ablepaine.com with your receipt or order ID. We issue a full refund — no survey, no retention pitch, and no runaround.',
  },
] as const;
