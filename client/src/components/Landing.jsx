/**
 * Landing page sections that render below the upload card on the IDLE state.
 * Each section is its own export so we can shuffle order or A/B test later.
 */

// Small icon helper — keeps this file dependency-free
const Icon = ({ d, size = 20, stroke = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
)

// ========================================================
// HOW IT WORKS — three steps with icons
// ========================================================
export function HowItWorks() {
  return (
    <section className="landing-section landing-section--how">
      <h2 className="landing-section__title">How it works</h2>
      <p className="landing-section__sub">Three steps. About a minute, start to finish.</p>

      <div className="how-grid">
        <div className="how-step">
          <div className="how-step__num-wrap">
            <span className="how-step__num">1</span>
          </div>
          <div className="how-step__icon">
            <Icon d={<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></>} size={28} stroke={1.8} />
          </div>
          <h3 className="how-step__title">Upload your bill</h3>
          <p className="how-step__body">PDF or photo, hospital or clinic. Drag it in. We never store the contents.</p>
        </div>

        <div className="how-step">
          <div className="how-step__num-wrap">
            <span className="how-step__num">2</span>
          </div>
          <div className="how-step__icon">
            <Icon d={<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>} size={28} stroke={1.8} />
          </div>
          <h3 className="how-step__title">We audit it in 60 seconds</h3>
          <p className="how-step__body">AI checks every CPT code, flags duplicates and overcharges, compares against Medicare rates.</p>
        </div>

        <div className="how-step">
          <div className="how-step__num-wrap">
            <span className="how-step__num">3</span>
          </div>
          <div className="how-step__icon">
            <Icon d={<><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7 12 13 2 7"/></>} size={28} stroke={1.8} />
          </div>
          <h3 className="how-step__title">Send the dispute letter</h3>
          <p className="how-step__body">Get a ready-to-send letter citing the No Surprises Act. Copy or download as PDF.</p>
        </div>
      </div>
    </section>
  )
}

// ========================================================
// WHAT WE CATCH — examples of typical errors
// ========================================================
export function WhatWeCatch() {
  const items = [
    { emoji: '🚨', title: 'Duplicate charges', body: 'Same procedure billed twice. Common with lab panels, IV starts, and routine supplies.' },
    { emoji: '🚨', title: 'Phantom services', body: 'Tests or supplies you never received. Easy for billing departments to miss.' },
    { emoji: '⚠️', title: 'Unbundling', body: 'Items that should be included in the facility fee billed separately. Adds up fast.' },
    { emoji: '⚠️', title: 'Upcoded ER visits', body: 'Routine visits coded as Level 4 or 5 emergencies, often inflating the bill 3-5×.' },
    { emoji: '⚠️', title: 'Excessive markups', body: 'Charges 8-10× the Medicare rate when a self-pay discount should have applied.' },
    { emoji: '⚠️', title: 'Out-of-network surprise bills', body: 'Charges that should be blocked under the No Surprises Act.' },
  ]

  return (
    <section className="landing-section landing-section--catch">
      <h2 className="landing-section__title">What we look for</h2>
      <p className="landing-section__sub">The errors that show up on most hospital bills.</p>

      <div className="catch-grid">
        {items.map((item, i) => (
          <div key={i} className="catch-item">
            <div className="catch-item__head">
              <span className="catch-item__emoji">{item.emoji}</span>
              <h3 className="catch-item__title">{item.title}</h3>
            </div>
            <p className="catch-item__body">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ========================================================
// COMPARISON — TallyMD vs. typical alternatives (no names — keeps it lawyer-safe)
// ========================================================
export function Comparison() {
  const rows = [
    { label: 'Time to result',         tally: '60 seconds',          others: '24 hours – several days' },
    { label: 'Pricing',                tally: '$39 flat',            others: '15-30% of savings' },
    { label: 'Get a dispute letter',   tally: 'Yes, ready to send',  others: 'Sometimes, varies' },
    { label: 'Bill content stored',    tally: 'No, ever',            others: 'Often required' },
    { label: 'Money-back guarantee',   tally: 'Yes',                 others: 'Rarely' },
  ]

  return (
    <section className="landing-section landing-section--compare">
      <h2 className="landing-section__title">How we're different</h2>
      <p className="landing-section__sub">Other bill-review services exist. Here's where we stand.</p>

      <div className="compare-table">
        <div className="compare-row compare-row--header">
          <div className="compare-cell compare-cell--label" />
          <div className="compare-cell compare-cell--us">TallyMD</div>
          <div className="compare-cell compare-cell--others">Typical alternatives</div>
        </div>
        {rows.map((row, i) => (
          <div key={i} className="compare-row">
            <div className="compare-cell compare-cell--label">{row.label}</div>
            <div className="compare-cell compare-cell--us">{row.tally}</div>
            <div className="compare-cell compare-cell--others">{row.others}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ========================================================
// PRIVACY + GUARANTEE — twin trust cards
// ========================================================
export function PrivacyGuarantee() {
  return (
    <section className="landing-section landing-section--trust">
      <div className="trust-cards">
        <div className="trust-card">
          <div className="trust-card__icon">
            <Icon d={<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>} size={26} stroke={1.8} />
          </div>
          <h3 className="trust-card__title">$0 stored. Ever.</h3>
          <p className="trust-card__body">
            Your bill never touches our database. We extract the text in memory, run the analysis, and discard it. Only the anonymized savings number lives on — to power the public counter.
          </p>
        </div>
        <div className="trust-card">
          <div className="trust-card__icon">
            <Icon d={<><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></>} size={26} stroke={1.8} />
          </div>
          <h3 className="trust-card__title">Money back if savings under $50</h3>
          <p className="trust-card__body">
            If we can't find at least $50 in disputable charges on your bill, you get your $39 back. No forms, no haggling.
          </p>
        </div>
      </div>
    </section>
  )
}

// ========================================================
// FAQ — the 6 questions that matter
// ========================================================
function FaqItem({ q, children }) {
  return (
    <details className="faq-item">
      <summary className="faq-item__q">
        <span>{q}</span>
        <span className="faq-item__chev" aria-hidden="true">
          <Icon d={<polyline points="6 9 12 15 18 9"/>} size={18} stroke={2.2} />
        </span>
      </summary>
      <div className="faq-item__a">{children}</div>
    </details>
  )
}

export function FAQ() {
  return (
    <section className="landing-section landing-section--faq">
      <h2 className="landing-section__title">Common questions</h2>

      <div className="faq-list">
        <FaqItem q="What does this actually do?">
          <p>You upload a medical bill. We use AI to read every line, flag duplicates and overcharges, compare prices against Medicare reimbursement rates, and write you a dispute letter you can send to the hospital's billing department.</p>
          <p>The whole thing takes about 60 seconds. The dispute letter is the main output — it's a real, formal letter that cites the No Surprises Act and asks for an itemized review.</p>
        </FaqItem>

        <FaqItem q="What does it cost?">
          <p><strong>$39, one time, per bill.</strong> No subscription, no percentage of savings, no hidden fees.</p>
          <p>If we can't find at least $50 in disputable charges, you get your money back. Just email us.</p>
        </FaqItem>

        <FaqItem q="How is this different from a service like Resolve or Veyra?">
          <p>Two main differences:</p>
          <ul>
            <li><strong>Speed</strong> — they take 24 hours to several days. We take a minute.</li>
            <li><strong>Pricing</strong> — they take a percentage of your savings (often 15-30%) and usually only work on bills over $5,000. We charge a flat $39 regardless of bill size.</li>
          </ul>
          <p>If you have a complex 6-figure bill that needs human negotiation, those services can be worth it. For everything else, we're faster and cheaper.</p>
        </FaqItem>

        <FaqItem q="Is my bill data safe?">
          <p>Your bill content is never stored. We extract the text temporarily to run the analysis, then it's gone. We don't keep a copy, we don't share it, we don't train AI on it.</p>
          <p>The only thing we keep is an anonymous count of how much was saved across all users — which is what powers the savings counter on this page.</p>
        </FaqItem>

        <FaqItem q="Will the hospital actually accept my dispute?">
          <p>Hospitals are required to provide itemized bills and respond to disputes. Most adjustments come from the hospital admitting an error or applying a self-pay discount when challenged.</p>
          <p>The letter we write doesn't guarantee the hospital will agree with every line — but it forces them to actually review the bill instead of just sending it to collections. In our experience, that review alone catches a meaningful number of errors.</p>
          <p>For complex cases or refused disputes, you may want to escalate to a professional patient advocate. We can recommend resources if that happens.</p>
        </FaqItem>

        <FaqItem q="What if my bill is in a language other than English, or just a photo?">
          <p>For PDFs in English, we work great. For photos or scans, the quality of the text extraction depends on how clear the image is — if you can read it, we usually can too.</p>
          <p>For non-English bills, contact us first and we'll let you know if we can handle it.</p>
        </FaqItem>
      </div>
    </section>
  )
}

// ========================================================
// FOOTER — minimal, with disclaimers
// ========================================================
export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="landing-footer">
      <div className="landing-footer__top">
        <div className="landing-footer__brand">
          <div className="landing-footer__logo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <span>TallyMD</span>
        </div>
        <p className="landing-footer__tagline">60-second medical bill audits. $39 flat. Refund if we don't find $50.</p>
      </div>
      <div className="landing-footer__bottom">
        <p className="landing-footer__legal">
          TallyMD is an educational tool, not legal or medical advice. Medicare reimbursement rates are estimates based on the CMS fee schedule and may vary by year, locality, and modifier. Always review your dispute letter and verify charges against your bill before sending. We are not affiliated with any hospital or insurance provider.
        </p>
        <p className="landing-footer__copy">
          <span>© {year} TallyMD</span>
          <span style={{margin: '0 10px', opacity: 0.4}}>·</span>
          <a href="/privacy" style={{color: 'inherit', textDecoration: 'underline'}}>Privacy Policy</a>
          <span style={{margin: '0 10px', opacity: 0.4}}>·</span>
          <a href="/terms" style={{color: 'inherit', textDecoration: 'underline'}}>Terms</a>
        </p>
      </div>
    </footer>
  )
}

// ========================================================
// SECONDARY CTA — bottom-of-page upload nudge
// ========================================================
export function SecondaryCTA({ onScrollToUpload }) {
  return (
    <section className="landing-section landing-section--cta">
      <div className="secondary-cta">
        <h2 className="secondary-cta__title">Ready to find what's wrong with your bill?</h2>
        <p className="secondary-cta__sub">$39. About a minute. Refund if savings under $50.</p>
        <button className="secondary-cta__btn" onClick={onScrollToUpload}>
          Upload your bill →
        </button>
      </div>
    </section>
  )
}
