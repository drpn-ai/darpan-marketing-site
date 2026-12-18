import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import viteTsConfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'
import netlify from '@netlify/vite-plugin-tanstack-start'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { writingEntries } from './src/data/writing-entries'
import { isoDate } from './src/data/site'

// sitemap.xml lastmod, per page. Without one, every page gets the build date,
// and engines learn to ignore a lastmod that moves on every deploy. A page's
// date is the last commit that touched its source; a note's is its byline date
// (or `updated`). No git history (a shallow clone) leaves lastmod to the build.
function gitDate(...files: string[]): string | undefined {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], {
      encoding: 'utf8',
    }).trim()
    return out || undefined
  } catch {
    return undefined
  }
}
const page = (path: string, ...sources: string[]) => {
  const lastmod = gitDate(...sources)
  return lastmod ? { path, sitemap: { lastmod } } : { path }
}
// Only notes whose body exists; an entry listed ahead of its article redirects
// to /notes and must not be prerendered or listed.
const ARTICLES = readFileSync('src/data/writing-content.tsx', 'utf8')
const notePages = writingEntries.filter((e) => ARTICLES.includes(`'${e.slug}'`) || ARTICLES.includes(`"${e.slug}"`)).map((e) => {
  const lastmod = (e.updated && isoDate(e.updated)) || isoDate(e.date)
  const path = `/notes/${e.slug}`
  return lastmod ? { path, sitemap: { lastmod } } : { path }
})
const PAIR_SOURCES = ['src/data/works-with.ts', 'src/routes/works-with/$pair.tsx']

const config = defineConfig({
  plugins: [
    viteTsConfigPaths({
      projects: ['./tsconfig.json'],
    }),
    tailwindcss(),
    netlify(),
    // Prerender every page to static HTML at build time (SSG). This site has no
    // per-request data, so serving on-demand SSR through a Netlify Function only
    // bought us cold starts (~11s TTFB on the first hit). Prerendered HTML is
    // served straight from Netlify's CDN — no function on the hot path, sub-1s
    // loads even when cold. crawlLinks discovers the /notes/:slug articles from
    // the /notes index; the explicit pages list guarantees every top-level route
    // is emitted even if it isn't linked from the nav. The SSR function stays as
    // a fallback for any path not prerendered.
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // Emit flat files (why.html) instead of subfolder indexes (why/index.html).
        // Our internal links point at no-slash URLs (/why, /notes/:slug); with
        // subfolder indexes Netlify 301s /why -> /why/, adding a redirect hop that
        // pushed some pages to ~1s. Flat files let Netlify serve /why directly (200).
        autoSubfolderIndex: false,
      },
      // sitemap.xml from every prerendered page (listed in robots.txt).
      sitemap: { enabled: true, host: 'https://drpn.ai', outputPath: 'sitemap.xml' },
      pages: [
        page('/', 'src/routes/index.tsx', 'src/components/home'),
        page('/notes', 'src/routes/notes/index.tsx', 'src/data/writing-entries.ts'),
        page('/terms', 'src/routes/terms.tsx'),
        page('/security', 'src/routes/security.tsx', 'src/components/security'),
        page('/works-with', 'src/routes/works-with/index.tsx', 'src/data/works-with.ts'),
        page('/works-with/shopify-netsuite', ...PAIR_SOURCES),
        page('/works-with/hotwax-netsuite', ...PAIR_SOURCES),
        page('/works-with/shopify-hotwax', ...PAIR_SOURCES),
        page('/works-with/databases-and-files', ...PAIR_SOURCES),
        page('/tour', 'src/routes/tour.tsx', 'src/components/TourPlayer.tsx', 'public/video'),
        page('/agent', 'src/routes/agent.tsx', 'src/components/agent'),
        page('/about', 'src/routes/about.tsx', 'src/components/about'),
        page('/privacy', 'src/routes/privacy.tsx'),
        page('/talk', 'src/routes/talk.tsx', 'src/components/TalkForm.tsx'),
        ...notePages,
        // A design comparison kept live but out of search (noindex, canonical /).
        { path: '/notebook', sitemap: { exclude: true } },
        // Crawled duplicates and raw downloads: still emitted, kept out of sitemap.xml.
        ...['/notes/', '/works-with/', ...[
          'spreadsheet-to-system-migration-checklist.md',
          'reconciliation-prompt-pack.md',
          'reconciliation-master-sheet.csv',
        ].map((f) => `/downloads/${f}`)].map((path) => ({ path, sitemap: { exclude: true } })),
      ],
    }),
    viteReact(),
  ],
})

export default config
