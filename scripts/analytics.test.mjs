// Tests for the pure analytics logic (src/lib/analytics-core.ts): link-token
// parsing, who is asked before counting, and token stripping in before_send.
// Zero dependencies: `npm test` runs it with node:test. Node strips the
// TypeScript types itself (22.18+ / 23.6+).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  needsConsent,
  ownHostsFor,
  readLinkToken,
  sanitizeEvent,
  searchWithoutToken,
  stripTokenFromUrl,
} from '../src/lib/analytics-core.ts'

const TOKEN = 'Ab3dEf6hIj9K'
const HOSTS = ownHostsFor('drpn.ai')

test('readLinkToken takes exactly 12 letters and digits', () => {
  assert.equal(readLinkToken(`?t=${TOKEN}`), TOKEN)
  assert.equal(readLinkToken(`?utm_source=email&t=${TOKEN}&x=1`), TOKEN)
  assert.equal(readLinkToken(`t=${TOKEN}`), TOKEN)
  assert.equal(readLinkToken(''), null)
  assert.equal(readLinkToken('?t='), null)
  assert.equal(readLinkToken('?t=Ab3dEf6hIj9'), null) // 11
  assert.equal(readLinkToken('?t=Ab3dEf6hIj9KL'), null) // 13
  assert.equal(readLinkToken('?t=Ab3dEf6hIj9-'), null)
  assert.equal(readLinkToken('?t=Ab3dEf6h%20j9K'), null)
  assert.equal(readLinkToken(`?T=${TOKEN}`), null)
})

test('searchWithoutToken drops t and keeps the rest in order', () => {
  assert.equal(searchWithoutToken(`?t=${TOKEN}`), '')
  assert.equal(searchWithoutToken(`?t=${TOKEN}&utm_source=email&utm_campaign=dec`), '?utm_source=email&utm_campaign=dec')
  assert.equal(searchWithoutToken(`?utm_source=email&t=${TOKEN}`), '?utm_source=email')
  assert.equal(searchWithoutToken('?t=bad'), '') // invalid tokens leave the bar too
  assert.equal(searchWithoutToken('?utm_source=email'), '?utm_source=email')
  assert.equal(searchWithoutToken(''), '')
})

test('needsConsent: Europe and its islands are asked, others are not', () => {
  for (const zone of [
    'Europe/London', 'Europe/Berlin', 'Europe/Zurich', 'Europe/Dublin', 'Europe/Lisbon', 'Europe/Kyiv',
    'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores', 'Atlantic/Reykjavik', 'Asia/Nicosia',
    'Africa/Ceuta', 'Indian/Reunion', 'America/Martinique', 'Arctic/Longyearbyen', 'GB', 'CET',
  ]) {
    assert.equal(needsConsent(zone), true, zone)
  }
  for (const zone of [
    'America/New_York', 'America/Los_Angeles', 'America/Toronto', 'Asia/Kolkata', 'Asia/Tokyo',
    'Australia/Sydney', 'Africa/Lagos', 'Atlantic/Bermuda', 'America/Sao_Paulo', 'Asia/Dubai',
  ]) {
    assert.equal(needsConsent(zone), false, zone)
  }
})

test('needsConsent asks when the zone says nothing about place', () => {
  for (const zone of [undefined, null, '', ' ', 'UTC', 'Etc/UTC', 'Etc/GMT+1', 'GMT']) {
    assert.equal(needsConsent(zone), true, String(zone))
  }
})

test('stripTokenFromUrl touches only our own URLs', () => {
  assert.equal(
    stripTokenFromUrl(`https://drpn.ai/agent?t=${TOKEN}&utm_source=email`, HOSTS),
    'https://drpn.ai/agent?utm_source=email',
  )
  assert.equal(stripTokenFromUrl(`https://www.drpn.ai/?t=${TOKEN}`, HOSTS), 'https://www.drpn.ai/')
  assert.equal(stripTokenFromUrl(`https://drpn.ai/?t=${TOKEN}#faq`, HOSTS), 'https://drpn.ai/#faq')
  assert.equal(stripTokenFromUrl('https://drpn.ai/agent?utm_source=x', HOSTS), 'https://drpn.ai/agent?utm_source=x')
  assert.equal(stripTokenFromUrl('https://youtube.com/watch?v=1&t=30', HOSTS), 'https://youtube.com/watch?v=1&t=30')
  assert.equal(stripTokenFromUrl('/agent', HOSTS), '/agent')
  assert.equal(stripTokenFromUrl('not a url', HOSTS), 'not a url')
  const preview = ownHostsFor('deploy-preview-12--drpn.netlify.app')
  assert.equal(
    stripTokenFromUrl(`https://deploy-preview-12--drpn.netlify.app/?t=${TOKEN}`, preview),
    'https://deploy-preview-12--drpn.netlify.app/',
  )
})

test('sanitizeEvent strips the token from every URL property, nested and keyed', () => {
  const landing = `https://drpn.ai/?t=${TOKEN}&utm_source=email`
  const event = {
    event: '$pageview',
    properties: {
      $current_url: landing,
      $referrer: landing,
      $initial_current_url: landing,
      $session_entry_url: landing,
      $pathname: '/',
      $heatmap_data: { [landing]: [{ x: 1, y: 2 }] },
      list: [landing],
      crm_token: TOKEN,
      count: 3,
      nothing: null,
    },
    $set: { $current_url: landing, crm_token: TOKEN },
    $set_once: { $initial_current_url: landing },
  }
  const out = sanitizeEvent(event, HOSTS)
  const clean = 'https://drpn.ai/?utm_source=email'
  assert.equal(out.properties.$current_url, clean)
  assert.equal(out.properties.$referrer, clean)
  assert.equal(out.properties.$initial_current_url, clean)
  assert.equal(out.properties.$session_entry_url, clean)
  assert.deepEqual(Object.keys(out.properties.$heatmap_data), [clean])
  assert.deepEqual(out.properties.list, [clean])
  assert.equal(out.$set.$current_url, clean)
  assert.equal(out.$set_once.$initial_current_url, clean)
  // The identify property is the token on purpose; only URLs lose it.
  assert.equal(out.properties.crm_token, TOKEN)
  assert.equal(out.$set.crm_token, TOKEN)
  assert.equal(out.properties.count, 3)
  assert.equal(out.properties.nothing, null)
  assert.ok(!JSON.stringify(out).includes(`t=${TOKEN}`))
  assert.equal(sanitizeEvent(null, HOSTS), null)
})
