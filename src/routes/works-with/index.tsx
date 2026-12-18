import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { PAIRS, SYSTEM_GROUPS } from '@/data/works-with'
import { AiSetup } from '@/components/AiSetup'
import { JsonLd } from '@/components/JsonLd'
import { SITE_URL, WALKTHROUGH_HREF, breadcrumbNode, pageHead, webPageNode } from '@/data/site'
import { HeroFacts } from '@/components/HeroFacts'
import { ConnectPicture } from '@/components/HeroPictures'
import { useReveal } from '@/components/useReveal'

const TITLE = 'Integrations — Darpan'
const DESCRIPTION =
  'Darpan reads the storefront, order system, ERP and databases you already run, and works with Claude, ChatGPT, Gemini and any AI assistant that speaks MCP.'

export const Route = createFileRoute('/works-with/')({
  component: WorksWithPage,
  head: () => pageHead('/works-with', TITLE, DESCRIPTION),
})

function WorksWithPage() {
  useReveal()
  return (
    <VlPage>
      <section
        className="vl-band is-plain"
        aria-labelledby="works-with-heading"
      >
        <div className="vl-wrap vl-split">
          <div className="vl-sec-head" data-reveal>
            <span className="vl-kicker">Integrations</span>
            <h1 className="vl-h2 is-line" id="works-with-heading">
              Darpan fits around what you already run.
            </h1>
            <p className="vl-lede">
              Connect your storefront, order system and ERP, and your first list
              of breaks arrives the next morning. Nothing to replace, nothing to
              rebuild.
            </p>
            <div className="vl-hero-cta">
              <a className="vl-cta" href={WALKTHROUGH_HREF}>
                Talk to us <span className="arr">&rarr;</span>
              </a>
              <a className="vl-textlink" href="/tour">
                Watch the four-minute tour <span aria-hidden>&rarr;</span>
              </a>
            </div>
            <HeroFacts
              label="How Darpan connects"
              items={[
                { k: 'Read-only', p: 'never changes a record' },
                { k: 'Next morning', p: 'your first list of breaks' },
                { k: '7 kinds', p: 'from storefront to SFTP' },
              ]}
            />
          </div>
          <div className="vl-split-visual" data-reveal>
            <ConnectPicture />
          </div>
        </div>
      </section>

      <section className="vl-band" aria-labelledby="works-with-stack-heading">
        <div className="vl-wrap">
          {/* The label reveals with its groups, so it never shows alone. */}
          <div data-reveal>
            <h2 className="vl-ww-h is-first" id="works-with-stack-heading">
              Your stack
            </h2>
            <div className="vl-stack">
              {SYSTEM_GROUPS.map((group) => (
                <div className="vl-stack-group" key={group.kind} data-reveal>
                  <h3>{group.kind}</h3>
                  <ul className="vl-chips">
                    {group.systems.map((system) => (
                      <li key={system}>{system}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <p className="vl-ww-foot" data-reveal>
            Missing one? Darpan can easily connect with anything that has an
            API, a database or a file export.
          </p>

          <div className="vl-ai" data-reveal>
            <AiSetup />
          </div>
        </div>
      </section>
      <PageClose
        title="See your systems side by side."
        link={{ href: '/tour', label: 'Watch the four-minute tour' }}
      />
      <JsonLd
        graph={[
          webPageNode('/works-with', TITLE, DESCRIPTION, 'CollectionPage'),
          breadcrumbNode([['Integrations', '/works-with']]),
          {
            '@type': 'ItemList',
            itemListElement: PAIRS.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.name,
              url: `${SITE_URL}/works-with/${p.slug}`,
            })),
          },
        ]}
      />
    </VlPage>
  )
}
