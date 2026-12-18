export type WritingEntry = {
  slug: string
  date: string
  // Set when an article is substantially revised; feeds dateModified.
  updated?: string
  category: string
  title: string
  meta: string
}

// Each pillar (category) gets a muted, on-brand color — used for the sticky-note
// top strip on the home and the writing index.
export const pillarColor: Record<string, string> = {
  Guides: '#2f6b4f',
  Methods: '#3d6f8e',
  Concepts: '#9a6b2e',
  AI: '#6b5b8a',
  Operations: '#b0571b',
  Spreadsheets: '#4f7a63',
  'Engineering notes': '#5c6470',
}

export const writingEntries: readonly WritingEntry[] = [
  {
    "slug": "build-a-daily-check-with-your-own-ai",
    "date": "DEC 17, 2026",
    "category": "AI",
    "title": "Build your first daily check with the AI you already use.",
    "meta": "9 min read"
  },
  {
    slug: 'one-way-vs-two-way-sync-explained',
    date: 'DEC 4, 2026',
    category: 'Concepts',
    title: 'One-way or two-way sync? First decide which system wins.',
    meta: '8 min read',
  },
  {
    slug: 'spreadsheet-to-system-migration-checklist',
    date: 'JUN 15, 2026',
    category: 'Methods',
    title: 'Moving off spreadsheets: a migration checklist that proves nothing got lost.',
    meta: '8 min read',
  },
  {
    slug: 'inventory-reconciliation-cycle-counts',
    date: 'JUN 8, 2026',
    category: 'Guides',
    title: 'Inventory cycle counts: keeping the shelf, the storefront, and the books lined up.',
    meta: '9 min read',
  },
  {
    slug: 'reconcile-your-integration-dropped-records',
    date: 'JUN 4, 2026',
    category: 'Guides',
    title: 'Your integration ran clean and still dropped records: catching the orders that never made it across.',
    meta: '9 min read',
  },
  {
    slug: '3pl-inventory-sync-oversells',
    date: 'JUN 1, 2026',
    category: 'Guides',
    title: 'Why inventory oversells across Shopify, Amazon, and your 3PL — and how to stop it.',
    meta: '9 min read',
  },
  {
    slug: 'reconcile-shopify-orders-against-your-erp',
    date: 'MAY 28, 2026',
    category: 'Guides',
    title: 'Matching Shopify orders to your ERP: the fields that drift.',
    meta: '8 min read',
  },
  {
    slug: 'netsuite-reconciliation-inventory-and-gl',
    date: 'MAY 26, 2026',
    category: 'Guides',
    title: 'NetSuite inventory and the GL: where they stop lining up.',
    meta: '8 min read',
  },
  {
    slug: 'reconcile-your-oms-against-the-source-of-truth',
    date: 'MAY 23, 2026',
    category: 'Guides',
    title: 'Matching your OMS against the storefront, the ERP, and the warehouse.',
    meta: '7 min read',
  },
  {
    slug: 'reconcile-two-files-in-excel-with-xlookup',
    date: 'MAY 12, 2026',
    category: 'Spreadsheets',
    title: 'Compare two files in Excel with XLOOKUP, the right way.',
    meta: '7 min read',
  },
  {
    slug: 'how-to-reconcile-two-systems-by-hand',
    date: 'MAY 5, 2026',
    category: 'Methods',
    title: 'How to compare two systems by hand: a repeatable method.',
    meta: '6 min read',
  },
  {
    slug: 'reconciliation-prompt-pack',
    date: 'APR 29, 2026',
    category: 'AI',
    title: 'A copy-paste prompt pack for matching two files (the directions AI actually needs).',
    meta: '7 min read',
  },
  {
    slug: 'amazon-settlement-reconciliation',
    date: 'APR 22, 2026',
    category: 'Guides',
    title: 'Amazon settlements: matching disbursements to your ERP when the reserve hides the rest.',
    meta: '9 min read',
  },
  {
    slug: 'marketplace-payout-reconciliation',
    date: 'APR 18, 2026',
    category: 'Guides',
    title: 'Marketplace payouts: the clearing account that makes every platform tie out.',
    meta: '9 min read',
  },
  {
    slug: 'multi-currency-reconciliation',
    date: 'APR 4, 2026',
    category: 'Guides',
    title: 'Multi-currency mismatches: telling an FX difference from a real one.',
    meta: '9 min read',
  },
  {
    slug: 'csv-gotchas-encoding-delimiters',
    date: 'APR 1, 2026',
    category: 'Spreadsheets',
    title: 'CSV gotchas that silently break a comparison: encoding, delimiters, and mangled IDs.',
    meta: '7 min read',
  },
  {
    slug: 'fuzzy-matching-records',
    date: 'MAR 21, 2026',
    category: 'Methods',
    title: 'Fuzzy matching records: catching the duplicate the invoice number hides.',
    meta: '7 min read',
  },
] as const
