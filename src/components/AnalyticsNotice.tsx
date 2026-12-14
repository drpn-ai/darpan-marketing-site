import { useEffect, useState } from 'react'
import { acceptAnalytics, declineAnalytics, startAnalytics } from '@/lib/analytics'

// Starts the site's analytics after hydration (never during prerender), and asks
// visitors in the EU, EEA, UK or Switzerland before anything is counted. Nobody
// else sees it. Mounted once in the root document, so it sits outside `.vl`.
export function AnalyticsNotice() {
  const [ask, setAsk] = useState(false)

  useEffect(() => {
    setAsk(startAnalytics())
  }, [])

  if (!ask) return null

  return (
    <div className="vl-consent" role="region" aria-label="Cookie choice">
      <p>
        Can we use a cookie to see how this site is used? <a href="/privacy#analytics">Privacy</a>
      </p>
      <div className="vl-consent-actions">
        <button
          type="button"
          onClick={() => {
            declineAnalytics()
            setAsk(false)
          }}
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => {
            acceptAnalytics()
            setAsk(false)
          }}
        >
          Accept
        </button>
      </div>
    </div>
  )
}
