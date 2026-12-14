// The pure half of the site's PostHog analytics (src/lib/analytics.ts): reading
// the per-person link token, deciding who is asked before anything is counted,
// and keeping the token out of every URL sent to PostHog. No browser globals and
// no imports, so scripts/analytics.test.mjs runs it under plain Node.

/** Name of the query param that carries a person's link token in our emails,
 *  letters and LinkedIn messages: https://drpn.ai/?t=<token>. */
export const TOKEN_PARAM = 't'

const TOKEN_RE = /^[A-Za-z0-9]{12}$/

/** The link token in a query string ("?t=…&utm_source=…"), or null when there is
 *  none or it is not exactly 12 letters and digits. */
export function readLinkToken(search: string): string | null {
  const value = new URLSearchParams(search).get(TOKEN_PARAM)
  return value !== null && TOKEN_RE.test(value) ? value : null
}

/** The query string without `t` (any value), every other param kept in order:
 *  "?t=…&utm_source=x" → "?utm_source=x"; "?t=…" → "". */
export function searchWithoutToken(search: string): string {
  const params = new URLSearchParams(search)
  if (!params.has(TOKEN_PARAM)) return search
  params.delete(TOKEN_PARAM)
  const rest = params.toString()
  return rest ? `?${rest}` : ''
}

// Where the EU/EEA/UK/CH cookie rules reach, by IANA time zone. Europe/* covers
// the mainland, the UK, Switzerland and their islands; these are the rest: EU
// islands and outermost regions filed under other areas, Iceland and Svalbard
// (EEA), Cyprus (often Asia/Nicosia), and the old single-name aliases.
const CONSENT_ZONES = new Set([
  'Atlantic/Canary',
  'Atlantic/Madeira',
  'Atlantic/Azores',
  'Atlantic/Faroe',
  'Atlantic/Faeroe',
  'Atlantic/Reykjavik',
  'Atlantic/Jan_Mayen',
  'Arctic/Longyearbyen',
  'Asia/Nicosia',
  'Asia/Famagusta',
  'Africa/Ceuta',
  'America/Guadeloupe',
  'America/Martinique',
  'America/Cayenne',
  'America/Marigot',
  'America/St_Barthelemy',
  'Indian/Reunion',
  'Indian/Mayotte',
  'GB',
  'GB-Eire',
  'Eire',
  'Iceland',
  'Portugal',
  'Poland',
  'CET',
  'EET',
  'MET',
  'WET',
])

/** Whether a visitor in this time zone is asked before anything is counted.
 *  A zone that says nothing about place (missing, UTC, Etc/*), which privacy
 *  browsers report on purpose, is asked too. */
export function needsConsent(timeZone: string | null | undefined): boolean {
  const zone = (timeZone ?? '').trim()
  if (!zone || zone === 'UTC' || zone === 'GMT' || zone === 'UCT' || zone === 'Zulu' || zone.startsWith('Etc/')) {
    return true
  }
  return zone.startsWith('Europe/') || CONSENT_ZONES.has(zone)
}

/** A URL on one of our own hosts with its `t` param removed; anything else as given. */
export function stripTokenFromUrl(value: string, ownHosts: readonly string[]): string {
  if (!/^https?:\/\//i.test(value)) return value
  let url: URL
  try {
    url = new URL(value)
  } catch {
    return value
  }
  if (!ownHosts.includes(url.hostname) || !url.searchParams.has(TOKEN_PARAM)) return value
  url.searchParams.delete(TOKEN_PARAM)
  return url.toString()
}

/** The hosts whose URLs can carry a token: drpn.ai, www.drpn.ai and the page's own host. */
export function ownHostsFor(hostname: string): string[] {
  return [...new Set(['drpn.ai', 'www.drpn.ai', hostname])]
}

function scrub(value: unknown, ownHosts: readonly string[], depth: number): unknown {
  if (typeof value === 'string') return stripTokenFromUrl(value, ownHosts)
  if (depth > 6 || value === null || typeof value !== 'object') return value
  if (Array.isArray(value)) return value.map((item) => scrub(item, ownHosts, depth + 1))
  const out: Record<string, unknown> = {}
  // Keys too: heat-map points are filed under the page URL.
  for (const [key, item] of Object.entries(value)) {
    out[stripTokenFromUrl(key, ownHosts)] = scrub(item, ownHosts, depth + 1)
  }
  return out
}

type EventLike = {
  properties?: Record<string, unknown>
  $set?: Record<string, unknown>
  $set_once?: Record<string, unknown>
}

/** PostHog's before_send: our own URLs, under any key and at any depth
 *  ($current_url, $referrer, $initial_current_url, $session_entry_url, heat-map
 *  keys), lose their `t`. Other params (utm_*) stay. */
export function sanitizeEvent<T extends EventLike>(event: T | null, ownHosts: readonly string[]): T | null {
  if (!event) return null
  for (const part of ['properties', '$set', '$set_once'] as const) {
    const props = event[part]
    if (props) event[part] = scrub(props, ownHosts, 0) as Record<string, unknown>
  }
  return event
}
