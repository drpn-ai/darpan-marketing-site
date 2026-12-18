import { createFileRoute, redirect } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { BreakList } from '@/components/BreakList'
import { findPair } from '@/data/works-with'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbNode, faqNode, pageHead, webPageNode } from '@/data/site'

export const Route = createFileRoute('/works-with/$pair')({
  component: PairPage,
  // Only the pairs Darpan supports have a page; anything else lands on the hub.
  beforeLoad: ({ params }) => {
    if (!findPair(params.pair)) {
      throw redirect({ to: '/works-with', statusCode: 301 })
    }
  },
  head: ({ params }) => {
    const pair = findPair(params.pair)
    return pageHead(
      `/works-with/${params.pair}`,
      `${pair?.name ?? 'Integrations'} — Darpan`,
      pair?.description ?? '',
    )
  },
})

function PairPage() {
  const { pair: slug } = Route.useParams()
  const pair = findPair(slug)
  if (!pair) return null
  const path = `/works-with/${pair.slug}`

  return (
    <VlPage>
      <section className="vl-band is-plain" aria-labelledby="pair-heading">
        <div className="vl-wrap">
          <div className="vl-sec-head">
            <span className="vl-kicker">
              <a href="/works-with">Integrations</a> &middot; {pair.name}
            </span>
            <h1 className="vl-h2" id="pair-heading">
              {pair.h1}
            </h1>
            <p className="vl-lede">{pair.description}</p>
          </div>

          <div className="vl-pair-grid">
            <div>
              <h2 className="vl-pair-sub">What Darpan reads</h2>
              <dl className="vl-pair-reads">
                {pair.reads.map((r) => (
                  <div key={r.system}>
                    <dt>{r.system}</dt>
                    <dd>{r.records}</dd>
                  </div>
                ))}
              </dl>

              <h2 className="vl-pair-sub">What Darpan checks</h2>
              <ul className="vl-statements">
                {pair.statements.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <BreakList
              title="This morning · 06:00"
              summary="1 open"
              items={[pair.exampleBreak]}
              label={`An example break for ${pair.name}: ${pair.exampleBreak.text}, ${pair.exampleBreak.meta}, open since day 1.`}
            />
          </div>
        </div>
      </section>
      <section className="vl-band" aria-labelledby="pair-faq-heading">
        <div className="vl-wrap">
          <div className="vl-sec-head">
            <span className="vl-kicker">Questions</span>
            <h2 className="vl-h2" id="pair-faq-heading">
              What teams ask about {pair.name}.
            </h2>
          </div>
          <dl className="vl-faq">
            {pair.faq.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <PageClose
        title="See your systems side by side."
        link={{ href: '/tour', label: 'Watch the four-minute tour' }}
      />
      <JsonLd
        graph={[
          webPageNode(path, `${pair.name} — Darpan`, pair.description),
          breadcrumbNode([
            ['Integrations', '/works-with'],
            [pair.name, path],
          ]),
          faqNode(pair.faq),
        ]}
      />
    </VlPage>
  )
}
