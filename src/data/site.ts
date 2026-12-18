// Facts shared across pages, so the homepage and the deeper pages cannot drift
// apart. Every claim here traces to the Facts register in
// docs/superpowers/specs/2026-10-29-drpn-site-rethink-design.md.

export const SITE_URL = 'https://drpn.ai'

// Stable JSON-LD ids, declared once on the homepage graph (routes/index.tsx).
// Every other page points at them, so answer engines see one Darpan, not many.
export const ORG_ID = `${SITE_URL}/#org`
export const APP_ID = `${SITE_URL}/#app`
export const WEBSITE_ID = `${SITE_URL}/#website`

// A page's WebPage node: what it is, which site it belongs to, what it is about.
export function webPageNode(
  path: string,
  name: string,
  description: string,
  type: string = 'WebPage',
) {
  const url = `${SITE_URL}${path}`
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': APP_ID },
    publisher: { '@id': ORG_ID },
  }
}

// Home → … → this page, for the breadcrumb trail answer engines show.
export function breadcrumbNode(trail: ReadonlyArray<readonly [name: string, path: string]>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Darpan', '/'] as const, ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  }
}

// Question-and-answer pairs that are also shown on the page, as FAQPage.
export function faqNode(faq: ReadonlyArray<{ q: string; a: string }>) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

// "DEC 4, 2026" (the Notes byline format) → "2026-12-04".
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
export function isoDate(byline: string): string | undefined {
  const m = byline.trim().toUpperCase().match(/^([A-Z]{3})\w*\s+(\d{1,2}),\s*(\d{4})$/)
  const month = m ? MONTHS.indexOf(m[1]) + 1 : 0
  if (!m || month === 0) return undefined
  return `${m[3]}-${String(month).padStart(2, '0')}-${m[2].padStart(2, '0')}`
}

// A page's own title, description, canonical and og/twitter tags. The root
// route sets no canonical or og:url, so every page names itself here once.
export function pageHead(path: string, title: string, description: string) {
  const url = `${SITE_URL}${path}`
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

// Every "Talk to us" goes to the /talk form (Netlify Forms). A mailto did
// nothing on machines without a mail client.
export const WALKTHROUGH_HREF = '/talk'

export const NAV_ITEMS: ReadonlyArray<readonly [label: string, href: string]> =
  [
    ['Agent', '/agent'],
    ['Integrations', '/works-with'],
    ['Tour', '/tour'],
    ['Security', '/security'],
    ['Notes', '/notes'],
    ['About', '/about'],
  ]

export type Connector = { name: string; reads: string }

export const CONNECTORS: readonly Connector[] = [
  {
    name: 'POS and ecommerce',
    reads: 'Orders, payments, fulfilments, refunds, returns and exchanges.',
  },
  {
    name: 'Order management',
    reads: 'Orders, shipments, returns and payments.',
  },
  {
    name: 'ERP',
    reads:
      'Sales orders, fulfilments, invoices, return authorizations and credit memos, through queries you can preview.',
  },
  {
    name: 'Payments and returns',
    reads: 'Charges, refunds, payouts, disputes and return requests.',
  },
  {
    name: 'Warehouses and shipping',
    reads: 'Shipments, tracking, inventory and receipts.',
  },
  {
    name: 'Databases',
    reads: 'The rows a SELECT you write returns, through a read-only account.',
  },
  {
    name: 'Files over SFTP',
    reads: 'CSV and JSON files dropped in a folder.',
  },
]

export type SecurityFact = {
  id: 'no-changes' | 'sealed' | 'own-lane'
  heading: string
  body: string
}

export const SECURITY_FACTS: readonly SecurityFact[] = [
  {
    id: 'no-changes',
    heading: 'It doesn’t change your records.',
    body:
      'Darpan only reads from the systems you connect. It never edits an order, a return or a row.',
  },
  {
    id: 'sealed',
    heading: 'Credentials stay sealed.',
    body: 'Passwords, API tokens and private keys are stored encrypted and can’t be read back once saved.',
  },
  {
    id: 'own-lane',
    heading: 'Your records stay yours.',
    body: 'Every company works in its own space. No other company can see your orders, returns or refunds, and you never see theirs.',
  },
]

// The three Notes shown on the homepage: the ones that read as operations.
export const HOME_NOTE_SLUGS = [
  'reconcile-your-integration-dropped-records',
  'spreadsheet-to-system-migration-checklist',
  'fuzzy-matching-records',
] as const
