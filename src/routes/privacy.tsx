import { createFileRoute } from '@tanstack/react-router'
import { VlPage } from '@/components/VlChrome'
import { pageHead } from '@/data/site'

// The privacy policy (Aditi 2026-12-05). Europe is not written to for now
// ("lets ignore Europe for now"), so this page carries no GDPR-only parts; the
// UK / France email notice (prospect_checks.PRIVACY_NOTICE) is parked with it.
// Every promise here is kept by something real: the 12-month prospect deletion
// by darpan-crm/migrate/prospect_retention.py, self-hosted fonts in __root.tsx,
// the yearly review of the other lists, the analytics notice and token stripping
// in src/lib/analytics.ts. Change them together.
// Customer data inside the Darpan product is covered by each customer's
// agreement, not by this page.
export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
  head: () =>
    pageHead(
      '/privacy',
      'Privacy — Darpan',
      'What personal data Darpan holds, where it comes from, why, for how long, and how to see, correct or delete it.',
    ),
})

const UPDATED = '14 December 2026'
const MAIL = 'hello@drpn.ai'

type Row = { who: string; what: string; source: string; why: string; kept: string }

const rows: readonly Row[] = [
  {
    who: 'People who visit drpn.ai',
    what: 'IP address, browser and the pages asked for, in the host’s request logs.',
    source: 'Your browser.',
    why: 'To serve the site and keep it safe from abuse.',
    kept: 'As long as our host, Netlify, keeps its request logs; we don’t copy them.',
  },
  {
    who: 'People who write to us through the form or by email',
    what: 'Name, work email, company, the systems you mention and what you write.',
    source: 'You.',
    why: 'To answer you and keep track of the conversation.',
    kept: 'Until it’s no longer useful. We review it every year, and delete it sooner when you ask.',
  },
  {
    who: 'People at retailers we write to',
    what: 'Name, job title, company, work email and LinkedIn page; public facts about your company; whether you replied or said no.',
    source:
      'A business contact database (Apollo.io), a list of retail contacts shared with us by HotWax Systems (a commerce software partner), and public pages such as company sites, press and LinkedIn. Each email names the source of that person’s address.',
    why: 'To write to people who run retail operations about the problems Darpan works on.',
    kept: '12 months after our last email to you. Reply “no” and we stop at once, keeping only what we need to never write to you again.',
  },
  {
    who: 'Investors we write to',
    what: 'Name, firm, work email, public facts about your investing, and our letters and replies.',
    source: 'Public pages (firm sites, interviews, posts) and introductions.',
    why: 'To tell investors about Darpan and raise money for it.',
    kept: 'Until it’s no longer useful. We review it every year, and delete it sooner when you ask.',
  },
  {
    who: 'People on LinkedIn',
    what: 'Name, headline and profile link of people we follow or connect with; short paraphrased notes on public posts and comments.',
    source: 'Public LinkedIn posts and profiles.',
    why: 'To learn how retail operations people talk about their work, and to build Aditi’s professional network.',
    kept: 'Until it’s no longer useful. We review it every year, and delete it sooner when you ask.',
  },
]

const processors: readonly { name: string; does: string; where: string }[] = [
  { name: 'Netlify', does: 'Hosts drpn.ai and receives the contact form.', where: 'United States' },
  { name: 'PostHog', does: 'Counts visits to drpn.ai (see Analytics and cookies).', where: 'United States' },
  { name: 'Google Workspace', does: 'Sends and stores our email.', where: 'United States and elsewhere' },
  {
    name: 'Anthropic (Claude)',
    does: 'An AI assistant that helps us research public facts and draft emails. Aditi approves every email before it goes.',
    where: 'United States',
  },
]

function PrivacyPage() {
  return (
    <VlPage>
      <section className="vl-band is-plain" aria-labelledby="privacy-heading">
        <div className="vl-wrap vl-prose vl-prose-narrow">
          <span className="vl-kicker">Legal</span>
          <h1 id="privacy-heading">Privacy</h1>
          <p>
            This page says what personal data Darpan holds, where it comes from, why we have it, how long we keep it and
            how you can see, correct or delete it. Last updated {UPDATED}.
          </p>

          <h2 className="writing-h2">Who we are</h2>
          <p>
            Darpan (drpn.ai) is run by its founder, Aditi Patel, who decides how this data is used. Write to{' '}
            <a href={`mailto:${MAIL}?subject=Privacy`}>{MAIL}</a> about anything on this page; a person reads every
            message.
          </p>
          <p>
            This page covers our website, our emails and our contact lists. Data that a customer’s own systems send to
            the Darpan product is handled under that customer’s agreement with us; see{' '}
            <a href="/security">Security</a> for how it’s protected.
          </p>

          <h2 className="writing-h2">What we hold, and why</h2>
          {rows.map((r) => (
            <div key={r.who}>
              <h3 className="writing-h3">{r.who}</h3>
              <ul className="writing-ul">
                <li>
                  <strong>What:</strong> {r.what}
                </li>
                <li>
                  <strong>Where it comes from:</strong> {r.source}
                </li>
                <li>
                  <strong>Why:</strong> {r.why}
                </li>
                <li>
                  <strong>How long:</strong> {r.kept}
                </li>
              </ul>
            </div>
          ))}
          <p>
            We never sell personal data, never use it for advertising, and never make decisions about you by automated
            means alone.
          </p>

          <h2 className="writing-h2" id="analytics">
            Analytics and cookies
          </h2>
          <p>
            We count visits to drpn.ai with PostHog: the pages you open, what you click, where you came from, and your
            browser, device and rough location (from your IP address). PostHog sets a cookie so that repeat visits count
            as one visitor. We run no advertising trackers, and serve our fonts ourselves.
          </p>
          <p>
            In the EU, EEA, UK or Switzerland (we tell from your device’s time zone), nothing is counted and no cookie is
            set until you choose Accept. If you choose Decline, your browser remembers it and we don’t ask again.
          </p>
          <p>
            Links in our emails, letters and LinkedIn messages carry a short code (?t=…) that ties a visit to the person we
            wrote to. The code leaves the address bar as the page opens, and is never kept as part of a page address.
          </p>

          <h2 className="writing-h2">Who else handles it</h2>
          <p>Only these services, and only to do the job named:</p>
          <ul className="writing-ul">
            {processors.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong> ({p.where}): {p.does}
              </li>
            ))}
          </ul>
          <p>
            Our contact lists live in a CRM we run on our own computers; nobody else hosts them. The services above keep
            their copies in the United States.
          </p>

          <h2 className="writing-h2">Your rights</h2>
          <p>You can ask us to:</p>
          <ul className="writing-ul">
            <li>tell you what we hold about you, and send you a copy</li>
            <li>correct it</li>
            <li>delete it</li>
            <li>stop writing to you, or stop using it</li>
          </ul>
          <p>
            Reply “no” to any email, or write to <a href={`mailto:${MAIL}?subject=Privacy`}>{MAIL}</a>. We answer within
            one month. When we delete you, we keep only a one-way scrambled form of your email address, so we never add
            you to a list again.
          </p>
          <h2 className="writing-h2">Changes</h2>
          <p>When this page changes, the date at the top changes with it.</p>
        </div>
      </section>
    </VlPage>
  )
}
