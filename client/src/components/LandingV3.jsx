import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../lib/track';
// Note: LandingV3.css is imported by App.jsx (after App.css) to control cascade order.
// If you use these components in a different host, also import './LandingV3.css' there.

/**
 * LandingV3 — All marketing components for the v3 redesign.
 *
 * Each component is exported individually so App.jsx can compose them
 * in the right order. Upload CTAs accept an `onUploadClick` callback that
 * triggers the file picker (the actual hidden <input type="file"> lives
 * in App.jsx so a single ref can be shared across all CTAs).
 *
 * Honest-by-design: no fake metrics, no fabricated pipeline language,
 * no outcome-conditional refund claims. See the prompt v2 + tone ceiling
 * docs in /server/lib/prompt.js for the audit-level companion changes.
 */

/* ============ NAV ============ */
export function NavV3({ onUploadClick }) {
  return (
    <nav>
      <div className="nav-inner">
        <div className="brand">
          <a
            href="/"
            style={{ display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none' }}
          >
            <span className="logo-mark">
              <span className="logo-tally">||||</span>
            </span>
            <span className="wordmark">TallyMD</span>
          </a>
        </div>
        <div className="nav-right">
          <a href="#how-detailed" className="nav-link">How it works</a>
          <a href="#errors" className="nav-link">What we find</a>
          <a href="#faq" className="nav-link">FAQ</a>
          <a href="/blog" className="nav-link">Blog</a>
          <button
            type="button"
            onClick={() => { trackEvent('nav_cta_click'); onUploadClick(); }}
            className="btn-ink"
            style={{ border: 'none', cursor: 'pointer', font: 'inherit' }}
          >
            Upload your bill
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ============ HERO ============ */
export function HeroV3({ onUploadClick, isBusy }) {
  // Animate the bill artifact's audit marks when it scrolls into view.
  // Targeting .bill-stage (not .bill) so the margin notes — siblings of
  // .bill — get the .audit-running class via the descendant selectors.
  useEffect(() => {
    const stages = document.querySelectorAll('.bill-stage');
    if (!stages.length) return;
    if (!('IntersectionObserver' in window)) {
      stages.forEach(s => s.classList.add('audit-running'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('audit-running'), 200);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35, rootMargin: '0px 0px -50px 0px' });
    stages.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow">
              <span>Hospital Bill Audit</span>
              <span className="divider"></span>
              <span>$39 · One-Time</span>
            </div>
            <h1>Find hospital bill errors <em>before you pay</em>.</h1>
            <p className="hero-lede">
              Upload your bill. Get a real audit and a dispute letter in <strong>sixty seconds</strong>. <strong>$39 flat</strong> — including a <strong>full refund within 14 days if we find nothing worth disputing</strong>.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                onClick={() => { trackEvent('hero_cta_click'); onUploadClick(); }}
                disabled={isBusy}
                className="btn-ink"
                style={{ border: 'none', cursor: isBusy ? 'wait' : 'pointer', font: 'inherit' }}
              >
                {isBusy ? 'Working…' : 'Upload your bill →'}
              </button>
              <a
                href="/sample-report.pdf"
                className="secondary-link"
                target="_blank"
                rel="noopener"
                onClick={() => trackEvent('sample_pdf_click')}
              >See a real audit report (PDF) →</a>
            </div>
            <p className="hero-footnote">
              No account required · Files deleted after audit · Stripe-secured payment
            </p>
          </div>

          {/* Bill artifact */}
          <div className="bill-column">
          <div className="bill-stage">
            <div className="bill">
              <div className="stamp">FLAGGED</div>
              <div className="bill-header">
                <div>
                  <h3>Memorial Healthcare</h3>
                  <div style={{ fontSize: 10, color: 'var(--margin)', marginTop: 4, letterSpacing: '0.04em' }}>
                    PATIENT STATEMENT · ITEMIZED
                  </div>
                </div>
                <div className="bill-meta">
                  ACCT 4471-29<br />
                  DOS 03 · 14 · 26<br />
                  PG 2 OF 3
                </div>
              </div>

              <div className="bill-row">
                <span className="code">99283</span>
                <span className="desc">ED VISIT, LEVEL 3</span>
                <span className="amt">$896.00</span>
              </div>
              <div className="bill-row">
                <span className="code">99283</span>
                <span className="desc">ED PHYSICIAN PRO FEE</span>
                <span className="amt">$425.00</span>
              </div>
              <div className="bill-row">
                <span className="code">73090</span>
                <span className="desc">X-RAY, FOREARM 2 VIEWS</span>
                <span className="amt">$285.00</span>
              </div>
              <div className="bill-row">
                <span className="code">73090</span>
                <span className="desc">RADIOLOGY READ</span>
                <span className="amt">$145.00</span>
              </div>
              <div className="bill-row flagged strike">
                <span className="code">73090</span>
                <span className="desc">RADIOLOGY READ</span>
                <span className="amt">$145.00</span>
              </div>
              <div className="bill-row">
                <span className="code">29075</span>
                <span className="desc">CAST APPLICATION</span>
                <span className="amt">$385.00</span>
              </div>
              <div className="bill-row flagged">
                <span className="code">A4570</span>
                <span className="desc">CAST TRAY</span>
                <span className="amt">$215.00</span>
              </div>
              <div className="bill-row flagged">
                <span className="code">A4590</span>
                <span className="desc">CAST MATERIAL</span>
                <span className="amt">$95.00</span>
              </div>

              <div className="bill-totals">
                <span className="label">SUBTOTAL</span>
                <span className="val">$2,591.00</span>
                <span className="label grand">AMOUNT DUE</span>
                <span className="val grand">
                  <span style={{ textDecoration: 'line-through', opacity: 0.4, marginRight: '0.45em', fontWeight: 'normal' }}>$2,591.00</span>
                  <span style={{ color: 'var(--audit-red)' }}>$2,136.00</span>
                </span>
              </div>
            </div>

            {/* Hand-written margin notes */}
            <div className="margin-notes-wrap">
              <div className="margin-note note-1">
                duplicate read!<br />
                <span className="arrow">↙ −$145</span>
              </div>
              <div className="margin-note note-2">
                supplies bundled<br />
                in 29075<br />
                <span className="arrow">−$310 →</span>
              </div>
              <div className="margin-note note-3">
                saved $455<br />
                <span className="arrow">↗</span>
              </div>
            </div>
          </div>

          {/* Honesty caveat — composite, not a guarantee */}
          <p className="bill-caveat">
            Sample shown. For a real audit walked through line by line, see <a href="/blog/bill-of-the-month-may-2026" style={{ color: 'inherit', textDecoration: 'underline' }}>May's Bill of the Month — $9,440 off a $21,485 ER bill →</a>
          </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ LEDGER METRICS ============ */
export function LedgerV3() {
  return (
    <div className="ledger">
      <div className="container">
        <div className="ledger-grid">
          <div className="ledger-cell">
            <div className="num">$200+</div>
            <div className="label">Typical disputable when we find anything</div>
          </div>
          <div className="ledger-cell">
            <div className="num">4</div>
            <div className="label">Patterns we check on every audit</div>
          </div>
          <div className="ledger-cell">
            <div className="num">60s</div>
            <div className="label">Time to audit your bill</div>
          </div>
          <div className="ledger-cell">
            <div className="num">$39</div>
            <div className="label">Flat fee · 14-day refund window</div>
          </div>
        </div>
        <div className="ledger-source">
          $200+ reflects what TallyMD typically flags on bills with findings · 4 = the engine's flag categories · 60s is median audit runtime · $39 is the one-time price
        </div>
      </div>
    </div>
  );
}

/* ============ WHAT WE LOOK FOR (4 errors) ============ */
export function WhatWeLookForV3() {
  return (
    <section id="errors">
      <div className="container">
        <div className="section-label">What we look for</div>
        <h2 className="section-title">
          Four kinds of errors. <em>That's it.</em>
        </h2>
        <p className="section-deck">
          No fishing expeditions, no scope creep. Hospital bills break in four predictable ways. We catch all four — and we don't pretend to do more than that.
        </p>

        <div className="errors-list">
          <div className="error-row">
            <div className="error-num">i.</div>
            <div className="error-name">Duplicate line items</div>
            <div className="error-desc">
              The same procedure or supply billed more than once on the same date of service. The most common error, and the easiest to spot once you know to look.
              <br /><br />
              <em style={{ color: 'var(--margin)', fontFamily: '"Newsreader", serif' }}>
                "CPT 76700 charged twice in one visit."
              </em>
            </div>
          </div>

          <div className="error-row">
            <div className="error-num">ii.</div>
            <div className="error-name">Math discrepancies</div>
            <div className="error-desc">
              Line items that don't sum to the listed subtotal. Units multiplied by rate that don't match the charge. Real bills, real arithmetic mistakes.
              <br /><br />
              <em style={{ color: 'var(--margin)', fontFamily: '"Newsreader", serif' }}>
                "Subtotal off by $48 vs. the line items above."
              </em>
            </div>
          </div>

          <div className="error-row">
            <div className="error-num">iii.</div>
            <div className="error-name">Suspected unbundling</div>
            <div className="error-desc">
              Component charges billed à la carte when an NCCI Column 1 / Column 2 edit says they belong inside a parent procedure. Lab panel components billed individually instead of grouped under one panel code. We only flag when both the bundled and parent codes appear on the bill — no speculation.
              <br /><br />
              <em style={{ color: 'var(--margin)', fontFamily: '"Newsreader", serif' }}>
                "CPT 36415 venipuncture billed alongside CPT 80053 — bundled by NCCI."
              </em>
            </div>
          </div>

          <div className="error-row">
            <div className="error-num">iv.</div>
            <div className="error-name">Contradictory evidence on the bill</div>
            <div className="error-desc">
              A line item the bill's own documentation contradicts. A medication charged when the discharge notes printed on the bill say nothing was administered. An IV procedure charged when the bill's notes say no IV access was established. We only flag when the contradiction is quotable from the bill itself — never from outside records.
              <br /><br />
              <em style={{ color: 'var(--margin)', fontFamily: '"Newsreader", serif' }}>
                "Zofran 4mg charged. Bill's discharge note: 'no medications administered.'"
              </em>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ HOW IT WORKS (3 steps) ============ */
export function HowItWorksV3() {
  return (
    <section className="steps-section" id="how">
      <div className="container">
        <div className="section-label">How an audit works</div>
        <h2 className="section-title">
          Three steps. <em>Sixty seconds.</em>
        </h2>
        <p className="section-deck">
          The shortest path from "this bill looks wrong" to "here's a letter, sign and send."
        </p>

        <div className="steps-grid">
          <div className="step">
            <div className="step-roman">I</div>
            <h3>Upload your bill</h3>
            <p>PDF, photograph, or scan. The itemized statement works best — that's where the line items live, not the summary statement.</p>
            <div className="step-detail">ACCEPTED · PDF · JPG · PNG · HEIC</div>
          </div>
          <div className="step">
            <div className="step-roman">II</div>
            <h3>We audit it in sixty seconds</h3>
            <p>Every line item is checked against the four error patterns. You see exactly what we flagged, the dollar impact, and the reasoning behind each finding.</p>
            <div className="step-detail">RUNTIME · ~60s · ENCRYPTED IN TRANSIT</div>
          </div>
          <div className="step">
            <div className="step-roman">III</div>
            <h3>Send the dispute letter</h3>
            <p>We draft a real letter referencing your bill, the disputed charges, and the relevant billing codes. You sign, you send. Done in an afternoon.</p>
            <div className="step-detail">FORMAT · PDF · CERTIFIED MAIL READY</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ AUDIT IN DETAIL (5-step flow) ============ */
export function AuditInDetailV3() {
  return (
    <section id="how-detailed">
      <div className="container">
        <div className="section-label">The audit, in detail</div>
        <h2 className="section-title">
          What happens to <em>your bill</em>.
        </h2>
        <p className="section-deck">
          A full pass through the four-error checklist. Here's the actual process from upload to dispute letter, with no smoke and no mirrors.
        </p>

        <div className="flow-list">
          <div className="flow-item">
            <div className="flow-step-num">i</div>
            <div className="flow-content">
              <h3>You upload the itemized statement</h3>
              <p>Not the summary statement (those just show a balance). The itemized version lists every line item with its CPT or HCPCS code, units, and charge. If you only have the summary, you can request the itemized version from the hospital's billing office — it's required by law to be free.</p>
            </div>
            <div className="flow-tech">
              <strong>Accepted</strong>
              PDF · JPG · PNG · HEIC<br />
              Up to 10 MB
            </div>
          </div>

          <div className="flow-item">
            <div className="flow-step-num">ii</div>
            <div className="flow-content">
              <h3>An AI auditor reads every line</h3>
              <p>The bill goes to Claude — Anthropic's most advanced AI model — which reads every CPT code, description, unit count, and dollar amount directly from the bill. Each line gets evaluated against the four error patterns in a single pass. No keyword-matching, no shallow heuristics — the model reasons about whether each charge makes sense given the rest of the bill.</p>
            </div>
            <div className="flow-tech">
              <strong>Engine</strong>
              Claude (Anthropic) ·<br />
              Vision-capable<br />
              Single-pass audit
            </div>
          </div>

          <div className="flow-item">
            <div className="flow-step-num">iii</div>
            <div className="flow-content">
              <h3>Every line gets checked against four patterns</h3>
              <p>Duplicate codes within the same date of service. Math discrepancies between line items and totals. Routine supplies and labs billed à la carte when they should be bundled. Charges that contradict the hospital's own clinical documentation — medications billed when the chart says nothing was given, procedures charged when notes say they weren't done.</p>
            </div>
            <div className="flow-tech">
              <strong>Checks</strong>
              Duplicate detection<br />
              Subtotal reconciliation<br />
              Bundling rules<br />
              Chart-vs-bill consistency
            </div>
          </div>

          <div className="flow-item">
            <div className="flow-step-num">iv</div>
            <div className="flow-content">
              <h3>You get the findings report</h3>
              <p>Every flagged charge with the dollar impact, the reason, and the citation (CPT code, billing rule, statute). Plain English. No jargon-walls, no vague language. If the audit doesn't flag anything material on your bill — or just isn't useful to you — request a refund within 14 days, including if we find nothing worth disputing.</p>
            </div>
            <div className="flow-tech">
              <strong>Report</strong>
              Findings + impact ($)<br />
              CPT &amp; rule references<br />
              Recommended next steps
            </div>
          </div>

          <div className="flow-item">
            <div className="flow-step-num">v</div>
            <div className="flow-content">
              <h3>You get the dispute letter</h3>
              <p>Pre-drafted, formatted, and ready to print or email. References your specific bill, account number, dates of service, and each disputed charge with its CPT code. You review it, sign it, and send it certified mail or by the hospital's online dispute portal. We tell you exactly where to send it.</p>
            </div>
            <div className="flow-tech">
              <strong>Format</strong>
              PDF · letter format<br />
              Signature-ready<br />
              Certified-mail prepared
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ WHERE WE FIT (comparison) ============ */
export function WhereWeFitV3() {
  return (
    <section className="compare-section">
      <div className="container">
        <div className="section-label">Where we fit</div>
        <h2 className="section-title">
          The first stop, <em>not the only stop.</em>
        </h2>
        <p className="section-deck">
          Most bill audit services charge a percentage of your savings or thousands of dollars upfront. We charge $39, find what we find, and hand you the letter. That's the trade.
        </p>

        <div className="compare-table">
          <div className="compare-row head">
            <div className="compare-cell head"></div>
            <div className="compare-cell head us">TallyMD</div>
            <div className="compare-cell head">Negotiation services</div>
            <div className="compare-cell head">DIY</div>
          </div>

          <div className="compare-row">
            <div className="compare-cell label-cell">What you pay</div>
            <div className="compare-cell us-cell" data-label="TallyMD"><strong>$39 flat</strong><span className="small">14-day refund window</span></div>
            <div className="compare-cell" data-label="Negotiation services"><strong>20–50% of savings</strong><span className="small">Often with minimums</span></div>
            <div className="compare-cell" data-label="DIY"><strong>$0</strong><span className="small">Plus your time</span></div>
          </div>

          <div className="compare-row">
            <div className="compare-cell label-cell">How long it takes</div>
            <div className="compare-cell us-cell" data-label="TallyMD"><strong>~60 seconds</strong><span className="small">Audit completes immediately</span></div>
            <div className="compare-cell" data-label="Negotiation services"><strong>Weeks to months</strong><span className="small">Back-and-forth with provider</span></div>
            <div className="compare-cell" data-label="DIY"><strong>Hours per bill</strong><span className="small">Plus learning curve</span></div>
          </div>

          <div className="compare-row">
            <div className="compare-cell label-cell">Who does the work</div>
            <div className="compare-cell us-cell" data-label="TallyMD"><strong>You send the letter</strong><span className="small">We hand you what to send</span></div>
            <div className="compare-cell" data-label="Negotiation services"><strong>They negotiate for you</strong><span className="small">Hands-off, but slow</span></div>
            <div className="compare-cell" data-label="DIY"><strong>You do all of it</strong><span className="small">Research, draft, send</span></div>
          </div>

          <div className="compare-row">
            <div className="compare-cell label-cell">Best for</div>
            <div className="compare-cell us-cell" data-label="TallyMD"><strong>Bills $2K – $15K</strong><span className="small">Where the obvious errors live</span></div>
            <div className="compare-cell" data-label="Negotiation services"><strong>Bills above $15K</strong><span className="small">Where their cut justifies the cost</span></div>
            <div className="compare-cell" data-label="DIY"><strong>Anyone with time</strong><span className="small">And patience for billing language</span></div>
          </div>
        </div>

        <p className="section-deck" style={{ marginTop: 40, fontSize: 16, maxWidth: 720 }}>
          If your bill is $30K and complex, hire a real negotiation service. They'll earn their cut. If you've got a $4K ER bill and a feeling something's off, that's us. The audit costs less than what's probably wrong on the bill.
        </p>
      </div>
    </section>
  );
}

/* ============ MANIFESTO / WHAT WE DON'T DO ============ */
export function WhatWeDontDoV3() {
  return (
    <section>
      <div className="container">
        <div className="section-label">A short pledge</div>
        <h2 className="section-title">
          What we <em>don't</em> do.
        </h2>
        <p className="section-deck">
          A medical bill is a sensitive document. Here's what isn't happening behind the scenes.
        </p>

        <div className="manifesto-block">
          <ul className="pledge-list">
            <li className="pledge">
              <div className="pledge-text">
                We <span className="neg">do not</span> store your bill.
                <small>Files are deleted from our servers as soon as the audit completes. No archive. No training data. No retention policy because there's nothing to retain.</small>
              </div>
            </li>
            <li className="pledge">
              <div className="pledge-text">
                We <span className="neg">do not</span> sell your data.
                <small>No data brokers. No insurance partners. No advertisers. You pay $39 and that is the entire business model.</small>
              </div>
            </li>
            <li className="pledge">
              <div className="pledge-text">
                We <span className="neg">do not</span> gate your dispute letter.
                <small>The letter is included. No upsell, no premium tier, no monthly subscription to redownload what you already paid for.</small>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ============ TRUST BADGES (encryption / deletion / payments) ============ */
export function TrustBadgesV3() {
  const items = [
    { label: 'Encrypted in transit', sub: 'TLS 1.3 end-to-end' },
    { label: 'Files deleted after audit', sub: 'No archive, no training data' },
    { label: 'No data sold', sub: 'Not to brokers, insurers, advertisers' },
    { label: 'Stripe-secured payments', sub: 'PCI-compliant, never touches our servers' },
  ];
  return (
    <section className="trust-badges-section" aria-label="Security and privacy">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 24,
            padding: '28px 0',
            borderTop: '1px solid var(--rule)',
            borderBottom: '1px solid var(--rule)',
          }}
        >
          {items.map((it) => (
            <div
              key={it.label}
              style={{ display: 'flex', flexDirection: 'column', gap: 4, textAlign: 'center' }}
            >
              <div
                style={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: 11,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--ink)',
                  fontWeight: 600,
                }}
              >
                {it.label}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--margin)',
                  fontFamily: '"IBM Plex Sans", sans-serif',
                }}
              >
                {it.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ FAQ ============ */
export function FAQV3() {
  return (
    <section id="faq">
      <div className="container">
        <div className="section-label">Common questions</div>
        <h2 className="section-title">
          Things <em>worth knowing</em>.
        </h2>
        <p className="section-deck">
          The questions you'd reasonably ask before paying $39 to a website you've never heard of. Honest answers below.
        </p>

        <div className="faq-list">
          <details className="faq-item" onToggle={(e) => { if (e.currentTarget.open) trackEvent('faq_expand', { question_id: e.currentTarget.querySelector('.faq-num')?.textContent || '?' }); }}>
            <summary>
              <span className="faq-num">01</span>
              <span>What kinds of bills work best for this?</span>
              <span className="faq-toggle"></span>
            </summary>
            <div className="faq-body">
              <p><strong>Itemized hospital, ER, surgical center, imaging, and lab bills.</strong> The audit needs every line item with its CPT or HCPCS code, units, and individual charge — that's where errors hide.</p>
              <p>If your statement just shows a single balance with no detail, it's a <em>summary statement</em>, not an itemized one. Call the hospital's billing office and ask for the itemized version. They have to send it for free, by law. Once you've got that, upload it.</p>
              <p>Bills that don't work as well: doctor's office co-pay receipts, single-line invoices from clinics, dental bills, and bills under ~$300 (the four error patterns rarely show up on small bills).</p>
            </div>
          </details>

          <details className="faq-item" onToggle={(e) => { if (e.currentTarget.open) trackEvent('faq_expand', { question_id: e.currentTarget.querySelector('.faq-num')?.textContent || '?' }); }}>
            <summary>
              <span className="faq-num">02</span>
              <span>What if you don't find anything worth disputing?</span>
              <span className="faq-toggle"></span>
            </summary>
            <div className="faq-body">
              <p><strong>Full refund within 14 days — including if we find nothing worth disputing.</strong> Email <a href="mailto:hello@tallymd.com">hello@tallymd.com</a> with your order number. Same-day refund, no forms, no friction.</p>
              <p>We'd rather refund a few bills than make $39 from a customer we couldn't actually help. The point of the audit is to find disputable charges. If yours doesn't have any, we want you to walk away whole.</p>
              <p>One thing worth knowing: we don't count insurance contractual adjustments as "savings" the way some competitors do. Those adjustments are automatic and not disputable. We only flag real, contestable errors. That means our finding totals are smaller — and real.</p>
            </div>
          </details>

          <details className="faq-item" onToggle={(e) => { if (e.currentTarget.open) trackEvent('faq_expand', { question_id: e.currentTarget.querySelector('.faq-num')?.textContent || '?' }); }}>
            <summary>
              <span className="faq-num">03</span>
              <span>How is this different from Resolve, CareRoute, or other negotiation services?</span>
              <span className="faq-toggle"></span>
            </summary>
            <div className="faq-body">
              <p><strong>They negotiate the bill on your behalf. We hand you the dispute letter and you send it.</strong></p>
              <p>Negotiation services like Resolve typically charge 30–50% of whatever they save you, often with a $2,500 minimum, and the process can take months. They earn their cut on big complex bills — $30K, $80K, denied claims, collections cases. That's the right tool for those situations.</p>
              <p>For a $2K–$15K bill where you just want to know if the obvious errors are there, that economics doesn't work. That's the gap we fill: $39, sixty seconds, your bill audited, your dispute letter ready. You keep 100% of whatever the dispute saves you.</p>
            </div>
          </details>

          <details className="faq-item" onToggle={(e) => { if (e.currentTarget.open) trackEvent('faq_expand', { question_id: e.currentTarget.querySelector('.faq-num')?.textContent || '?' }); }}>
            <summary>
              <span className="faq-num">04</span>
              <span>I already paid the bill. Can I still dispute?</span>
              <span className="faq-toggle"></span>
            </summary>
            <div className="faq-body">
              <p><strong>Yes.</strong> If we find errors and they're confirmed, the hospital can refund you for the overcharges. The same dispute letter works — it just asks for a refund instead of a corrected bill.</p>
              <p>Statute of limitations vary by state but are generally 1–3 years from the date of payment, sometimes longer for billing errors. The sooner you dispute, the easier it is.</p>
            </div>
          </details>

          <details className="faq-item" onToggle={(e) => { if (e.currentTarget.open) trackEvent('faq_expand', { question_id: e.currentTarget.querySelector('.faq-num')?.textContent || '?' }); }}>
            <summary>
              <span className="faq-num">05</span>
              <span>What happens if the hospital just ignores my dispute letter?</span>
              <span className="faq-toggle"></span>
            </summary>
            <div className="faq-body">
              <p>It happens. The findings report includes escalation paths if the hospital stalls or denies:</p>
              <p>• <strong>Patient ombudsman</strong> at the hospital itself (most large hospitals have one)<br />
              • <strong>State insurance commissioner</strong> for insurance-related issues<br />
              • <strong>Consumer Financial Protection Bureau (CFPB)</strong> for billing or collections complaints<br />
              • <strong>State attorney general</strong> for consumer protection violations<br />
              • <strong>CMS</strong> for No Surprises Act violations on emergency or in-network facility care</p>
              <p>While you're disputing, the hospital legally cannot send the bill to collections or report it to credit bureaus. That's federal law.</p>
            </div>
          </details>

          <details className="faq-item" onToggle={(e) => { if (e.currentTarget.open) trackEvent('faq_expand', { question_id: e.currentTarget.querySelector('.faq-num')?.textContent || '?' }); }}>
            <summary>
              <span className="faq-num">06</span>
              <span>Is my bill private? What happens to it after the audit?</span>
              <span className="faq-toggle"></span>
            </summary>
            <div className="faq-body">
              <p><strong>Files are deleted from our servers as soon as the audit completes.</strong> No archive. No backup. No training data.</p>
              <p>The audit findings (the structured report, not your bill) are kept long enough to support the 14-day refund window — then deleted. Your name and email are kept for the same window, then purged unless you've explicitly opted in to product updates.</p>
              <p>We never sell your data. Not to insurance companies. Not to data brokers. Not to advertisers. The $39 is the entire business model.</p>
            </div>
          </details>

          <details className="faq-item" onToggle={(e) => { if (e.currentTarget.open) trackEvent('faq_expand', { question_id: e.currentTarget.querySelector('.faq-num')?.textContent || '?' }); }}>
            <summary>
              <span className="faq-num">07</span>
              <span>Can you guarantee I'll save money?</span>
              <span className="faq-toggle"></span>
            </summary>
            <div className="faq-body">
              <p><strong>No.</strong> What we guarantee is a real audit and a 14-day refund window. We can't guarantee the hospital will accept the dispute, only that the dispute is well-founded and properly formatted.</p>
              <p>That said: patient billing advocates have estimated for years that the majority of itemized hospital bills contain at least one error, and overcharges of several hundred to several thousand dollars are common on larger bills. The audit costs less than a typical single billing error.</p>
            </div>
          </details>

          <details className="faq-item" onToggle={(e) => { if (e.currentTarget.open) trackEvent('faq_expand', { question_id: e.currentTarget.querySelector('.faq-num')?.textContent || '?' }); }}>
            <summary>
              <span className="faq-num">08</span>
              <span>Are you affiliated with my hospital, insurance, or any third party?</span>
              <span className="faq-toggle"></span>
            </summary>
            <div className="faq-body">
              <p><strong>No.</strong> TallyMD is independent. Not partnered with any hospital, insurance carrier, employer benefits program, or law firm. No referral kickbacks. No data-sharing arrangements. No upstream payments from anyone but you.</p>
              <p>That independence is the entire point — a service that's paid by the hospital can't credibly audit the hospital's bill.</p>
            </div>
          </details>

          <details className="faq-item" onToggle={(e) => { if (e.currentTarget.open) trackEvent('faq_expand', { question_id: e.currentTarget.querySelector('.faq-num')?.textContent || '?' }); }}>
            <summary>
              <span className="faq-num">09</span>
              <span>Is this legal advice?</span>
              <span className="faq-toggle"></span>
            </summary>
            <div className="faq-body">
              <p><strong>No.</strong> TallyMD is a billing audit tool, not a law firm. The findings report and dispute letter are based on industry billing standards and publicly available billing rules, but they aren't legal advice and we aren't your attorney.</p>
              <p>For complex situations — bills already in litigation, major insurance disputes, surprise billing cases that require formal arbitration — talk to a lawyer or licensed patient advocate.</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

/* ============ PRICING / INVOICE (with upload CTA) ============ */
export function PricingV3({ onUploadClick, isBusy }) {
  return (
    <section className="invoice-section" id="upload">
      <div className="container">
        <div className="section-label">Pricing · final</div>
        <h2
          className="section-title"
          style={{ textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}
        >
          One price. <em>One audit.</em>
        </h2>
        <p
          className="section-deck"
          style={{ textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}
        >
          $39 per audit · one-time · full refund within 14 days if we find nothing worth disputing.
        </p>

        <div className="invoice-wrap">
          <div className="invoice-paid">14 · DAY<br />REFUND</div>
          <div className="invoice">
            <div className="invoice-head">
              <div>
                <h3>Audit · per bill</h3>
                <div style={{ fontSize: 10, color: 'var(--margin)', marginTop: 6, letterSpacing: '0.04em', fontFamily: '"JetBrains Mono", monospace' }}>
                  ONE-TIME · NO SUBSCRIPTION
                </div>
              </div>
              <div className="num">
                INV № TM-2026<br />
                ONE-TIME PAYMENT
              </div>
            </div>

            <div className="invoice-line">
              <div className="desc">
                Hospital bill audit
                <small>Full line-item review · all 4 error types</small>
              </div>
              <div className="price">$39.00</div>
            </div>
            <div className="invoice-line">
              <div className="desc">
                Plain-English findings report
                <small>What was flagged, why, dollar impact</small>
              </div>
              <div className="price">included</div>
            </div>
            <div className="invoice-line">
              <div className="desc">
                Pre-drafted dispute letter
                <small>Ready to print, sign, and mail</small>
              </div>
              <div className="price">included</div>
            </div>
            <div className="invoice-line">
              <div className="desc">
                14-day refund window
                <small>Full refund if we find nothing worth disputing</small>
              </div>
              <div className="price">included</div>
            </div>

            <div className="invoice-total">
              <div className="label">Total Due</div>
              <div className="amount">$39.00</div>
            </div>

            <button
              type="button"
              onClick={() => { trackEvent('pricing_cta_click'); onUploadClick(); }}
              disabled={isBusy}
              className="invoice-cta"
              style={{ border: 'none', cursor: isBusy ? 'wait' : 'pointer', font: 'inherit' }}
            >
              {isBusy ? 'Working…' : 'Upload your bill →'}
            </button>

            <p className="invoice-fineprint">
              NO ACCOUNT REQUIRED · FILE DELETED AFTER AUDIT · 14-DAY REFUND WINDOW
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ STICKY MOBILE CTA ============ */
export function StickyMobileCtaV3({ onUploadClick, isBusy }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <aside className="sticky-mobile-cta" role="region" aria-label="Audit your bill">
      <button
        type="button"
        onClick={() => { trackEvent('sticky_mobile_cta_click'); onUploadClick(); }}
        disabled={isBusy}
        className="sticky-mobile-cta__btn"
      >
        {isBusy ? 'Working…' : 'Audit your bill — $39 →'}
      </button>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="sticky-mobile-cta__close"
        aria-label="Dismiss this banner"
      >
        ×
      </button>
    </aside>
  );
}

/* ============ FOOTER ============ */
export function FooterV3() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="footer-left">
            <div className="brand">
              <span className="logo-mark"><span className="logo-tally">||||</span></span>
              <span className="wordmark">TallyMD</span>
            </div>
            <p className="footer-tagline">
              An independent audit for the bills nobody reads carefully — until they have to.
            </p>
            <div className="footer-meta">
              Built by Adam Sodorff · Oxford, Mississippi · 2026
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h5>Product</h5>
              <a href="#how-detailed">How it works</a>
              <a href="#errors">What we find</a>
              <a href="#upload">Pricing</a>
            </div>
            <div className="footer-col">
              <h5>Resources</h5>
              <a href="#faq">FAQ</a>
              <a href="mailto:hello@tallymd.com">Contact</a>
              <a href="#upload">Refund policy</a>
            </div>
            <div className="footer-col">
              <h5>Legal</h5>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
              <a href="/privacy#data">Data handling</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 TallyMD</span>
          <span>Not legal or medical advice</span>
        </div>
      </div>
    </footer>
  );
}
