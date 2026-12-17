import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
// Fonts are served from drpn.ai itself, never Google Fonts: a visitor's IP goes to no third party (privacy page).
import '@fontsource/atkinson-hyperlegible/400.css'
import '@fontsource/atkinson-hyperlegible/700.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/patrick-hand/400.css'
import '../styles.css'
import '../styles.operational.css'
import { AnalyticsNotice } from '@/components/AnalyticsNotice'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#F4F2EC' },
      {
        title: 'Darpan — daily order reconciliation for ops teams',
      },
      {
        name: 'description',
        content:
          'Daily order reconciliation for ops teams. Every day, Darpan lists orders, returns and refunds that missed Shopify, your OMS or NetSuite, and who fixes each.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Darpan' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image', content: 'https://drpn.ai/og-card-v2.png' },
      { property: 'og:image:width', content: '2400' },
      { property: 'og:image:height', content: '1260' },
      { property: 'og:image:alt', content: 'Darpan: every sync says it worked. Nobody checks that it did.' },
      { name: 'twitter:image', content: 'https://drpn.ai/og-card-v2.png' },
      { name: 'twitter:image:alt', content: 'Darpan: every sync says it worked. Nobody checks that it did.' },
      {
        property: 'og:title',
        content: 'Darpan — daily order reconciliation for ops teams',
      },
      {
        property: 'og:description',
        content:
          'Daily order reconciliation for ops teams. Every day, Darpan lists orders, returns and refunds that missed Shopify, your OMS or NetSuite, and who fixes each.',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      {
        name: 'twitter:title',
        content: 'Darpan — daily order reconciliation for ops teams',
      },
      {
        name: 'twitter:description',
        content:
          'Daily order reconciliation for ops teams. Every day, Darpan lists orders, returns and refunds that missed Shopify, your OMS or NetSuite, and who fixes each.',
      },
    ],
    links: [],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/darpan-mark-white.svg" />
        <link rel="shortcut icon" href="/darpan-mark-white.svg" />
        <link rel="apple-touch-icon" href="/darpan-mark-white.svg" />
        <HeadContent />
      </head>
      <body>
        {children}
        <AnalyticsNotice />
        <Scripts />
      </body>
    </html>
  )
}
