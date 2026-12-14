import type { PostHogConfig } from 'posthog-js'
import {
  TOKEN_PARAM,
  needsConsent,
  ownHostsFor,
  readLinkToken,
  sanitizeEvent,
  searchWithoutToken,
} from './analytics-core'

// Web analytics for drpn.ai through PostHog Cloud US. The plan allows one
// project, so the site shares the app's (Darpan app (prod)): every site event
// carries site: 'drpn.ai' to tell the two apart, session replay (on in that
// project for the app) is off here, and website people are only crm:<token>,
// never aliased to app users. Loads only in the browser, only when the build
// has VITE_POSTHOG_KEY (set in Netlify), and only as a lazy chunk: without the
// key, nothing loads and nothing is sent.
//
// Visitors in the EU, EEA, UK or Switzerland (by time zone, analytics-core.ts)
// are asked first (AnalyticsNotice): until they accept, posthog-js is not even
// loaded. Decline is remembered here and never asked again. Everyone else is
// counted with cookies and sees no notice.
//
// Links in our emails, letters and LinkedIn messages carry ?t=<12-char token>.
// A valid token identifies the visitor as crm:<token>; the param leaves the
// address bar at once, and before_send strips it from every URL sent.

export const POSTHOG_HOST = 'https://us.i.posthog.com'
/** Super property on every website event: separates site traffic from the app's in the shared project. */
export const SITE_PROPERTY = { site: 'drpn.ai' } as const

const CONSENT_KEY = 'drpn-analytics-consent'
type Choice = 'accepted' | 'declined'

let started = false
let pendingToken: string | null = null

function postHogKey(): string {
  return String(import.meta.env.VITE_POSTHOG_KEY ?? '').trim()
}

function timeZone(): string | undefined {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  } catch {
    return undefined
  }
}

function readChoice(): Choice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY)
    return value === 'accepted' || value === 'declined' ? value : null
  } catch {
    return null
  }
}

function writeChoice(choice: Choice): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice)
  } catch {
    // Storage blocked: the choice holds for this page only.
  }
}

function posthogConfig(askFirst: boolean): Partial<PostHogConfig> {
  const ownHosts = ownHostsFor(window.location.hostname)
  return {
    api_host: POSTHOG_HOST,
    person_profiles: 'identified_only',
    // The app (app.drpn.ai) uses the same project token and sets its cookie on .drpn.ai.
    // Own names and a host-only cookie keep the two identities apart, both ways.
    persistence_name: 'drpn_site',
    consent_persistence_name: '__ph_opt_in_out_drpn_site',
    cross_subdomain_cookie: false,
    // First load plus TanStack Router navigations (pushState/popstate).
    capture_pageview: 'history_change',
    capture_pageleave: true,
    // Clicks only: no change or submit events, and posthog-js never sends input values.
    autocapture: { dom_event_allowlist: ['click'] },
    capture_heatmaps: true,
    capture_dead_clicks: false,
    capture_exceptions: false,
    capture_performance: false,
    // Replay is on in the shared project for the app; the website never records.
    disable_session_recording: true,
    disable_surveys: true,
    disable_product_tours: true,
    disable_conversations: true,
    advanced_disable_feature_flags: true,
    // Asked visitors: no capture and no cookies until opt_in_capturing().
    opt_out_capturing_by_default: askFirst,
    opt_out_persistence_by_default: askFirst,
    before_send: (event) => sanitizeEvent(event, ownHosts),
  }
}

function load(key: string, askFirst: boolean): void {
  import('posthog-js')
    .then(({ default: posthog }) => {
      posthog.init(key, posthogConfig(askFirst))
      // Before the first page view, which init sends on the next tick (or opt_in_capturing sends below).
      posthog.register(SITE_PROPERTY)
      // Sends $opt_in and the first page view once; a no-op when PostHog already holds the yes.
      if (askFirst) posthog.opt_in_capturing()
      if (pendingToken) {
        posthog.identify(`crm:${pendingToken}`, { crm_token: pendingToken })
        pendingToken = null
      }
    })
    .catch(() => {
      // Blocked or offline: the site works the same without analytics.
    })
}

function dropTokenFromAddressBar(): void {
  const { pathname, search, hash } = window.location
  if (!new URLSearchParams(search).has(TOKEN_PARAM)) return
  window.history.replaceState(window.history.state, '', `${pathname}${searchWithoutToken(search)}${hash}`)
}

/** Starts analytics once per page load. Returns true when the visitor must be asked first. */
export function startAnalytics(): boolean {
  if (started || typeof window === 'undefined') return false
  started = true
  const token = readLinkToken(window.location.search)
  dropTokenFromAddressBar()
  const key = postHogKey()
  if (!key) return false
  pendingToken = token
  if (!needsConsent(timeZone())) {
    load(key, false)
    return false
  }
  const choice = readChoice()
  if (choice === 'accepted') load(key, true)
  return choice === null
}

export function acceptAnalytics(): void {
  writeChoice('accepted')
  const key = postHogKey()
  if (key) load(key, true)
}

export function declineAnalytics(): void {
  writeChoice('declined')
  pendingToken = null
}
