import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { useReveal } from '@/components/useReveal'
import { END, STOPS, TourPlayer } from '@/components/TourPlayer'
import { JsonLd } from '@/components/JsonLd'
import {
  ORG_ID,
  SITE_URL,
  WALKTHROUGH_HREF,
  breadcrumbNode,
  pageHead,
  webPageNode,
} from '@/data/site'

const TITLE = 'Tour — Darpan'
const DESCRIPTION =
  'A twelve-stop tour of Darpan in under four minutes: a team tells the agent how its business should run and approves the checks, and the next morning every break is listed with its owner.'

// The video, with each stop as a Clip, so answer engines can cite the moment
// that answers a question ("key moments"). Upload date: when v10 went live.
const VIDEO = {
  '@type': 'VideoObject',
  '@id': `${SITE_URL}/tour#video`,
  name: 'Darpan tour: watch Darpan find every break',
  description: DESCRIPTION,
  thumbnailUrl: `${SITE_URL}/video/darpan-demo-poster.jpg`,
  contentUrl: `${SITE_URL}/video/darpan-demo.mp4`,
  embedUrl: `${SITE_URL}/tour`,
  uploadDate: '2026-12-01',
  duration: `PT${Math.floor(END / 60)}M${END % 60}S`,
  publisher: { '@id': ORG_ID },
  hasPart: STOPS.map((s, i) => ({
    '@type': 'Clip',
    name: s.p,
    startOffset: s.t,
    endOffset: STOPS[i + 1]?.t ?? END,
    // A media fragment on the file itself: browsers start playback there.
    url: `${SITE_URL}/video/darpan-demo.mp4#t=${s.t}`,
  })),
}

export const Route = createFileRoute('/tour')({
  component: TourPage,
  head: () => pageHead('/tour', TITLE, DESCRIPTION),
})

function TourPage() {
  useReveal()
  return (
    <VlPage>
      <section className="vl-band is-plain" aria-labelledby="tour-heading">
        <div className="vl-wrap">
          <div className="vl-sec-head vl-tour-head" data-reveal>
            <span className="vl-kicker">Tour</span>
            <h1 className="vl-h2 is-line" id="tour-heading">
              Watch Darpan find every break.
            </h1>
            <p className="vl-lede">
              Twelve stops in under four minutes. Pick one to jump straight to it.
            </p>
            <div className="vl-hero-cta">
              <a className="vl-cta" href={WALKTHROUGH_HREF}>
                Talk to us <span className="arr">&rarr;</span>
              </a>
              <a className="vl-textlink" href="/agent">
                Meet the agent <span aria-hidden>&rarr;</span>
              </a>
            </div>
          </div>
          <TourPlayer />
        </div>
      </section>
      <PageClose
        title="See it on your own systems."
        link={{ href: '/works-with', label: 'See what it connects to' }}
      />
      <JsonLd
        graph={[
          { ...webPageNode('/tour', TITLE, DESCRIPTION), video: { '@id': VIDEO['@id'] } },
          VIDEO,
          breadcrumbNode([['Tour', '/tour']]),
        ]}
      />
    </VlPage>
  )
}
