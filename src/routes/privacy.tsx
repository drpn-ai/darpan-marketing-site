import { createFileRoute } from '@tanstack/react-router'
import { VlPage } from '@/components/VlChrome'
import { pageHead } from '@/data/site'

// The privacy policy (Aditi 2026-12-05: "we want to be GDPR compliant"). Every
// promise here is kept by something real: prospect deletion by
// darpan-crm/migrate/prospect_retention.py, the UK / France email notice by
// tools/prospect-emails/prospect_checks.PRIVACY_NOTICE. Change them together.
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

const UPDATED = '5 December 2026'
const MAIL = 'hello@drpn.ai'

type Row = { who: string; what: string; source: string; why: string; basis: string; kept: string }

const rows: readonly Row[] = [
  {
    who: 'People who visit drpn.ai',
    what: 'IP address, browser and the pages asked for, in the host’s request logs.',
    source: 'Your browser.',
    why: 'To serve the site and keep it safe from abuse.',
    basis: 'Legitimate interest: running a secure website.',
    kept: 'As long as our host, Netlify, keeps its request logs; we don’t copy them.',
  },
  {
    who: 'People who write to us through the form or by email',
    what: 'Name, work email, company, the systems you mention and what you write.',
    source: 'You.',
    why: 'To answer you and keep track of the conversation.',
    basis: 'Legitimate interest: answering people who contact us; contract, if you become a customer.',
    kept: '24 months after our last exchange, unless you become a customer.',
  },
  {
    who: 'People at retailers we write to',
    what: 'Name, job title, company, work email and LinkedIn page; public facts about your company; whether you replied or said no.',
    source:
      'A business contact database (Apollo.io), a list of retail contacts shared with us by HotWax Systems (a commerce software partner), and public pages such as company sites, press and LinkedIn. Each email names the source of that person’s address.',
    why: 'To write to people who run retail operations about the problems Darpan works on.',
    basis: 'Legitimate interest: reaching people whose work is what Darpan is about. You can object at any time.',
    kept: '12 months after our last email to you, or deleted as soon as you reply “no”.',
  },
  {
    who: 'Investors we write to',
    what: 'Name, firm, work email, public facts about your investing, and our letters and replies.',
    source: 'Public pages (firm sites, interviews, posts) and introductions.',
    why: 'To tell investors about Darpan and raise money for it.',
    basis: 'Legitimate interest: raising funding for Darpan. You can object at any time.',
    kept: '24 months after our last exchange, or deleted when you ask.',
  },
  {
    who: 'People on LinkedIn',
    what: 'Name, headline and profile link of people we follow or connect with; short paraphrased notes on public posts and comments.',
    source: 'Public LinkedIn posts and profiles.',
    why: 'To learn how retail operations people talk about their work, and to build Aditi’s professional network.',
    basis: 'Legitimate interest: understanding our field and keeping professional contacts.',
    kept: '24 months after the note, or deleted when you ask.',
  },
]

const processors: readonly { name: string; does: string; where: string }[] = [
  { name: 'Netlify', does: 'Hosts drpn.ai and receives the contact form.', where: 'United States' },
  { name: 'Google Workspace', does: 'Sends and stores our email.', where: 'United States and elsewhere' },
  { name: 'Google Fonts', does: 'Serves the site’s fonts, so your browser asks Google for them.', where: 'United States' },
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
                  <strong>Legal basis:</strong> {r.basis}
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

          <h2 className="writing-h2">Cookies</h2>
          <p>
            drpn.ai sets no cookies of its own and runs no analytics or advertising trackers.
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
            Our contact lists live in a CRM we run on our own computers, in India. When data about people in the UK or the
            European Union goes to these services outside it, their standard contractual clauses (and the UK addendum)
            protect it.
          </p>

          <h2 className="writing-h2">Your rights</h2>
          <p>Wherever you are, you can ask us to:</p>
          <ul className="writing-ul">
            <li>tell you what we hold about you, and send you a copy</li>
            <li>correct it</li>
            <li>delete it</li>
            <li>stop writing to you or stop using it (object), or limit how we use it</li>
          </ul>
          <p>
            Reply “no” to any email, or write to <a href={`mailto:${MAIL}?subject=Privacy`}>{MAIL}</a>. We answer within
            one month. When we delete you, we keep only a one-way scrambled form of your email address, so we never add
            you to a list again.
          </p>
          <p>
            If you’re in the UK or the European Union, you can also complain to your data protection authority: the ICO in
            the UK, the CNIL in France, or the authority where you live.
          </p>

          <h2 className="writing-h2">Changes</h2>
          <p>When this page changes, the date at the top changes with it.</p>
        </div>
      </section>
    </VlPage>
  )
}
