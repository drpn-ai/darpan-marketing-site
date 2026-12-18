// Buyer objections, answered in one or two sentences each. The same list feeds the
// homepage FAQPage JSON-LD (routes/index.tsx), so page and structured data can't
// drift. Every answer traces to the Facts register.
export const FAQ = [
  {
    q: 'How long does setup take?',
    a: 'About a day. Connect your systems, and your first list arrives the next morning.',
  },
  {
    q: 'Who writes the checks?',
    a: 'You do, in plain words. Darpan’s agent turns them into checks, and you approve each one.',
  },
  {
    q: 'Does it change our data?',
    a: 'No. It never edits an order, a return or a row; you fix each break at its source.',
  },
  {
    q: 'What if a check is wrong?',
    a: 'Edit the sentence it checks. Each check is one plain statement, not code.',
  },
  {
    q: 'What does it catch?',
    a: 'Orders that never reached NetSuite, store returns credited at the counter but never received back, cancelled orders that still shipped or were still charged, and refunds the ERP never saw.',
  },
  {
    q: 'How is it different from an integration?',
    a: 'An integration moves the record and reports that the hand-off worked. Darpan checks the result the next morning, in every system, and names who fixes each miss.',
  },
  {
    q: 'How is it different from month-end close tools?',
    a: 'Those match the books once a month for accounting. Darpan checks each order’s journey every day for the ops team, so a miss is fixed at its source while its cause is fresh.',
  },
] as const

export function FaqStrip() {
  return (
    <section className="vl-band" aria-labelledby="vl-faq-heading">
      <div className="vl-wrap">
        <div className="vl-sec-head" data-reveal>
          <span className="vl-kicker">Questions</span>
          <h2 className="vl-h2" id="vl-faq-heading">
            What teams ask first.
          </h2>
        </div>
        <dl className="vl-faq">
          {FAQ.map((f) => (
            <div key={f.q} data-reveal>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
