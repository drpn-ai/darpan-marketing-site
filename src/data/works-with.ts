// One page per system pair Darpan supports today. The statements are the real
// ones from production audits, rewritten the way a customer would say them, with
// every client name, id and account stripped (DAR-MKT-001).
import type { BreakItem } from '@/components/BreakList'

export type PairSlug =
  | 'shopify-netsuite'
  | 'hotwax-netsuite'
  | 'shopify-hotwax'
  | 'databases-and-files'

export type SystemPair = {
  slug: PairSlug
  name: string
  h1: string
  description: string
  summary: string
  reads: ReadonlyArray<{ system: string; records: string }>
  statements: readonly string[]
  exampleBreak: BreakItem
  // Buyer questions for this pair, answered from the facts above. Shown on the
  // page and sent as FAQPage JSON-LD, so the two can't drift.
  faq: ReadonlyArray<{ q: string; a: string }>
}

export const PAIRS: readonly SystemPair[] = [
  {
    slug: 'shopify-netsuite',
    name: 'Shopify and NetSuite',
    h1: 'Shopify orders, returns and exchanges missing in NetSuite, found the morning after.',
    description:
      'Darpan checks every day that what Shopify completes — exchanges, refunds, store credit — reached NetSuite at the same amount, and keeps each break listed until it is fixed.',
    summary: 'Exchanges, refunds and store credit that never reached the ERP.',
    faq: [
      {
        q: 'How do I know every Shopify order reached NetSuite?',
        a: 'Darpan reads both systems every morning and checks each order, return, exchange, refund and store credit against NetSuite. Each one that is missing, or booked at a different amount, is listed with the team that owns the fix.',
      },
      {
        q: 'How soon does a missed exchange show up?',
        a: 'The morning after it happens. It stays on the list until a later check sees it in NetSuite.',
      },
      {
        q: 'Does Darpan change anything in Shopify or NetSuite?',
        a: 'No. It only reads Shopify and NetSuite. Your team fixes each break at its source, and the next morning’s check closes it.',
      },
    ],
    reads: [
      {
        system: 'Shopify',
        records:
          'orders, payments, fulfilments, refunds, returns and exchanges',
      },
      {
        system: 'NetSuite',
        records:
          'sales orders, invoices, return authorizations and credit memos',
      },
    ],
    statements: [
      'Every exchange Shopify completes is in NetSuite.',
      'Every return Shopify completes with a refund has a refunded RMA in NetSuite.',
      'Store credit given in Shopify is in NetSuite at the same amount.',
      'Every refund we give a customer is booked in NetSuite at the same amount, to the cent, with nothing left open.',
      'Every invoice and credit memo carries the Shopify order id.',
      'A cancelled exchange leaves nothing open in NetSuite.',
    ],
    exampleBreak: {
      text: 'Exchange for order 1038 isn’t in NetSuite',
      meta: 'cause: original order not fulfilled · owner: ops',
      state: 'open',
      badge: 'day 1',
    },
  },
  {
    slug: 'hotwax-netsuite',
    name: 'HotWax and NetSuite',
    h1: 'Orders HotWax completed that NetSuite never billed, found the morning after.',
    description:
      'Darpan checks every day that what HotWax Commerce fulfils, completes and takes back is in NetSuite, billed and closed, and keeps each break listed until it is fixed.',
    summary: 'Fulfilled orders, store sales and returns the ERP never saw.',
    faq: [
      {
        q: 'How do I find orders HotWax completed that NetSuite never billed?',
        a: 'Darpan reads HotWax Commerce and NetSuite every morning and checks that every item HotWax completes is billed in NetSuite. Each one that isn’t is listed with the team that owns the fix and, where Darpan can name one, the cause.',
      },
      {
        q: 'Does it cover store sales and returns?',
        a: 'Yes. It checks that every store sale carries its store in NetSuite, that every return reaches NetSuite, and that an exchange item handed over at a store is booked at that store.',
      },
      {
        q: 'Does Darpan change anything in HotWax or NetSuite?',
        a: 'No. It only reads HotWax and NetSuite. Your team fixes each break at its source, and the next morning’s check closes it.',
      },
    ],
    reads: [
      {
        system: 'HotWax Commerce',
        records: 'orders, shipments, returns and payments',
      },
      {
        system: 'NetSuite',
        records:
          'sales orders, fulfilments, invoices and return authorizations',
      },
    ],
    statements: [
      'Every order that is fulfilled, in store or online, is in NetSuite with its invoice.',
      'Every item HotWax completes is billed in NetSuite.',
      'An order HotWax completed or cancelled does not stay open in NetSuite.',
      'Every return reaches NetSuite.',
      'Every store sale carries its store in NetSuite.',
      'An exchange item handed over at a store is booked at that store.',
    ],
    exampleBreak: {
      text: 'Order 1042 completed in HotWax, not billed in NetSuite',
      meta: 'cause: stuck in Packed · owner: warehouse',
      state: 'open',
      badge: 'day 1',
    },
  },
  {
    slug: 'shopify-hotwax',
    name: 'Shopify and HotWax',
    h1: 'Shopify orders that never reached HotWax, found the morning after.',
    description:
      'Darpan checks every day that every Shopify order and payment reached HotWax Commerce, and that what HotWax completes shows as fulfilled in Shopify.',
    summary: 'Orders and payments that dropped between storefront and OMS.',
    faq: [
      {
        q: 'How do I know every Shopify order reached HotWax?',
        a: 'Darpan reads both systems every morning and checks that every Shopify order is in HotWax Commerce with its payment. An order that missed is listed the next morning with the team that owns the fix.',
      },
      {
        q: 'Does it check the way back, from HotWax to Shopify?',
        a: 'Yes. Every order HotWax completes should show as fulfilled in Shopify, and one that doesn’t is listed too.',
      },
      {
        q: 'Does Darpan change anything in Shopify or HotWax?',
        a: 'No. It only reads Shopify and HotWax. Your team fixes each break at its source, and the next morning’s check closes it.',
      },
    ],
    reads: [
      { system: 'Shopify', records: 'orders, payments and fulfilments' },
      { system: 'HotWax Commerce', records: 'orders, payments and shipments' },
    ],
    statements: [
      'Every Shopify order is in HotWax.',
      'Every order paid in Shopify has its payment in HotWax.',
      'Every order HotWax completes is fulfilled in Shopify.',
    ],
    exampleBreak: {
      text: 'Order 1051 paid in Shopify, no payment in HotWax',
      meta: 'owner: ops',
      state: 'open',
      badge: 'day 1',
    },
  },
  {
    slug: 'databases-and-files',
    name: 'Databases and files',
    h1: 'A database or a file on each side, checked every day.',
    description:
      'Point Darpan at a MySQL, PostgreSQL or IBM Db2 database through a read-only account, or at CSV and JSON files over SFTP, and write your own statements about what must line up.',
    summary: 'A SELECT or a file on each side; you write the statements.',
    faq: [
      {
        q: 'Which databases and files can Darpan read?',
        a: 'MySQL, PostgreSQL and IBM Db2, through a read-only account and a SELECT you write, and CSV or JSON files dropped in an SFTP folder.',
      },
      {
        q: 'Who decides what must line up?',
        a: 'You do. Write each rule as one plain sentence, such as “every shipment in the carrier file belongs to an order we have”, and approve the check Darpan’s agent builds from it.',
      },
      {
        q: 'Does Darpan write to my database?',
        a: 'No. It connects through a read-only account and only runs the SELECT you give it.',
      },
    ],
    reads: [
      {
        system: 'MySQL, PostgreSQL or IBM Db2',
        records:
          'the rows a SELECT you write returns, through a read-only account',
      },
      { system: 'Files over SFTP', records: 'CSV and JSON files in a folder' },
    ],
    statements: [
      'Every row in our orders table has a matching row in the warehouse’s daily file.',
      'Every subscription marked active in the app database has a paid invoice this month.',
      'Every account closed in the CRM export is closed in the billing database.',
      'Every shipment in the carrier file belongs to an order we have.',
    ],
    exampleBreak: {
      text: 'Order row 88213 has no match in today’s warehouse file',
      meta: 'owner: data team',
      state: 'open',
      badge: 'day 1',
    },
  },
]

export function findPair(slug: string): SystemPair | undefined {
  return PAIRS.find((p) => p.slug === slug)
}

// Everything Darpan reads, grouped the way a buyer thinks about their stack.
// Built and in production today: Shopify, HotWax Commerce, NetSuite, MySQL,
// PostgreSQL, IBM Db2 and files over SFTP. The rest are systems Darpan can read
// through the same data-defined connections (an API, a database or a file);
// the Facts register marks them as direction (Aditi 2026-11-16).
export const SYSTEM_GROUPS: ReadonlyArray<{
  kind: string
  systems: readonly string[]
}> = [
  {
    kind: 'Storefronts',
    systems: [
      'Shopify',
      'Shopify POS',
      'BigCommerce',
      'Salesforce Commerce Cloud',
      'Adobe Commerce',
      'WooCommerce',
    ],
  },
  {
    kind: 'Order management',
    systems: [
      'HotWax Commerce',
      'Manhattan Active Omni',
      'Fluent Commerce',
      'IBM Sterling',
    ],
  },
  {
    kind: 'ERPs',
    systems: [
      'NetSuite',
      'Microsoft Dynamics 365',
      'SAP S/4HANA',
      'Acumatica',
      'Sage Intacct',
    ],
  },
  {
    kind: 'Payments and returns',
    systems: ['Stripe', 'Adyen', 'PayPal', 'Loop Returns', 'Narvar'],
  },
  {
    kind: 'Warehouses and shipping',
    systems: ['ShipBob', 'ShipStation', 'Extensiv'],
  },
  {
    kind: 'Databases and files',
    systems: [
      'MySQL',
      'PostgreSQL',
      'IBM Db2',
      'Snowflake',
      'BigQuery',
      'CSV and JSON over SFTP',
    ],
  },
]

// The AI assistants that use Darpan through its CLI and MCP server
// (DAR-CLI-003; darpan 0.2.x on Homebrew): as the signed-in user, with that
// user's permissions.
export const AI_CLIENTS = [
  'Claude',
  'ChatGPT',
  'Gemini',
  'Cursor',
  'Any MCP assistant',
] as const

// How each assistant adds Darpan's MCP server (`darpan mcp`, stdio) after
// `darpan login`. Claude's line is the darpan-cli README's; ChatGPT's is the
// Codex CLI (ChatGPT itself runs no local server); Cursor's is its editor
// CLI's --add-mcp; any other assistant takes the server in its MCP config.
export const AI_SETUP: Record<
  (typeof AI_CLIENTS)[number],
  { line: string; prompt: '$' | '' }
> = {
  Claude: { prompt: '$', line: 'claude mcp add darpan -- darpan mcp' },
  ChatGPT: { prompt: '$', line: 'codex mcp add darpan -- darpan mcp' },
  Gemini: { prompt: '$', line: 'gemini mcp add darpan darpan mcp' },
  Cursor: {
    prompt: '$',
    line: `cursor --add-mcp '{"name":"darpan","command":"darpan","args":["mcp"]}'`,
  },
  'Any MCP assistant': {
    prompt: '',
    line: '"darpan": {"command": "darpan", "args": ["mcp"]}',
  },
}
