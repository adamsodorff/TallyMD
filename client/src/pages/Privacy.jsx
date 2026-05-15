import React, { useEffect } from 'react';

const PRIVACY_HTML = `<div class="privacy-doc">

<h1>Privacy Policy</h1>

<p><strong>Last updated: May 15, 2026</strong></p>

<p>TallyMD takes your privacy seriously. This Privacy Policy explains what data we collect, what we do not, and what we do with it.</p>

<p><strong>The short version:</strong> we process your medical bill in memory to generate an audit, then we forget the bill. We do not store it, share it, sell it, or train on it.</p>

<h2>1. Who We Are</h2>

<p>TallyMD is operated by Adam Sodorff, an individual based in the State of Mississippi, USA. TallyMD is independent and is not affiliated with any hospital, healthcare network, insurance carrier, employer benefits program, debt collector, or law firm. We can be reached at <a href="mailto:hello@tallymd.com">hello@tallymd.com</a>.</p>

<h2>2. What We Collect</h2>

<p>When you use TallyMD, we collect:</p>

<ul>
<li><strong>Your email address.</strong> Provided to Stripe at checkout. Used to send your receipt and to handle any refund requests.</li>
<li><strong>Your name.</strong> Provided to Stripe at checkout, as it appears on your payment instrument.</li>
<li><strong>Your medical bill.</strong> Processed in memory only — see Section 4 below.</li>
<li><strong>Your IP address and basic browser information.</strong> Standard server logs from our hosting providers (Vercel and Railway), retained for short periods for security and operational diagnostics.</li>
<li><strong>Audit metadata.</strong> A 12-character anonymous identifier, payment status, and aggregate savings figures from the audit (for example, "$545 in disputable charges flagged"). No clinical content, no name, no email is stored alongside this identifier.</li>
</ul>

<h2>3. What We Do NOT Collect</h2>

<ul>
<li><strong>We do not store your bill content.</strong> Once an audit completes, the bill is no longer in our systems.</li>
<li><strong>We do not collect your insurance information</strong> beyond what is visible on the bill you upload. We have no relationship with any insurer.</li>
<li><strong>We do not collect Social Security Numbers, dates of birth, or other government identifiers.</strong></li>
<li><strong>We do not collect or store your full payment card details.</strong> All payment data is handled and stored by Stripe.</li>
<li><strong>We do not collect data from anyone under the age of 18.</strong> The Service is for adults handling their own (or their dependent's) bills.</li>
</ul>

<h2 id="data">4. How Bill Content Is Handled</h2>

<p>This is the most important section. When you upload your medical bill:</p>

<ul>
<li>Your file is uploaded directly into our server's memory (RAM). It is never written to a hard drive, never logged, and never backed up.</li>
<li>The bill content is sent to Anthropic, our AI service provider, via their API. Anthropic processes the content to generate the audit and does not retain it to train models. (See <a href="https://privacy.anthropic.com/" target="_blank">Anthropic's privacy notice</a>.)</li>
<li>The audit findings are returned to you and stored briefly under a 12-character anonymous identifier so you can return to them after payment. Bill content itself is not stored alongside this identifier.</li>
<li>When the request completes, your bill is no longer in our system.</li>
</ul>

<p>This is enforced at the code level: our upload handler uses memory-only storage, never disk. Even if our server crashes, your bill cannot be recovered.</p>

<h2>5. AI Processing (Anthropic)</h2>

<p>We use Anthropic's Claude model to perform the audit. Bill content is transmitted to Anthropic's API solely for the purpose of generating your audit and dispute letter. Anthropic does not train models on data submitted via the API by default, per their published policy.</p>

<p>Anthropic is the only third-party AI provider we use. We do not send your bill to OpenAI, Google, or any other AI service.</p>

<h2>6. Payment Processing (Stripe)</h2>

<p>All payment processing is handled by Stripe. We never see your full card number, expiration date, or CVV. Stripe sends us a confirmation that you paid and the last four digits of your card for our records.</p>

<p>For Stripe's privacy policy, see <a href="https://stripe.com/privacy" target="_blank">https://stripe.com/privacy</a>.</p>

<h2>7. Analytics and Marketing Measurement</h2>

<p>We use three browser-side measurement tools to understand site usage and the effectiveness of our advertising. None of these tools sees your medical bill content — they run only on the marketing pages and on the audit interface, and they receive only standard browser data (the URL of the page you're on, the URL you came from, browser/device type, and a generated cookie or pseudonymous ID). The bill upload and audit flow itself does not transmit any clinical information, audit results, or PHI to these tools.</p>

<ul>
<li><strong>Vercel Web Analytics.</strong> Cookieless, privacy-respecting site analytics — page views, page load times, and basic traffic patterns. No personally identifiable information is collected. (See <a href="https://vercel.com/legal/privacy-policy" target="_blank">Vercel's privacy policy</a>.)</li>
<li><strong>Google Analytics 4 (measurement ID G-939QME079P).</strong> Measures site visits, traffic sources, and which pages convert to a paid audit. Sets first-party cookies. We do not enable Google Signals or share GA data with Google for cross-site advertising audiences. (See <a href="https://policies.google.com/privacy" target="_blank">Google's privacy policy</a>; <a href="https://tools.google.com/dlpage/gaoptout" target="_blank">opt out via Google's browser add-on</a>.)</li>
<li><strong>Meta Pixel (Pixel ID 1806753470134813).</strong> Measures whether ads we run on Facebook or Instagram lead to a completed audit. Sends standard events (page view, purchase) along with browser identifiers to Meta. Meta uses this data per their own privacy policy and may match it against your Facebook or Instagram account. We do NOT upload bill content, customer email, or audit findings to Meta. (See <a href="https://www.facebook.com/privacy/policy" target="_blank">Meta's privacy policy</a>; you can manage off-Facebook activity in your <a href="https://www.facebook.com/off_facebook_activity/" target="_blank">Facebook account settings</a>.)</li>
</ul>

<p>If you prefer to use the Service without these tools, browse with tracker blocking enabled — Brave, Firefox in strict mode, Safari with Cross-Site Tracking Prevention, or any browser running uBlock Origin or a similar ad blocker will block GA and Meta Pixel automatically. The audit itself works identically with or without these tools active.</p>

<h2>8. What We Do NOT Do With Your Data</h2>

<ul>
<li>We do not sell your data. To anyone. Ever.</li>
<li>We do not share your data with insurance companies, hospitals, healthcare networks, debt collectors, or marketing firms.</li>
<li>We do not use your bill or audit results to train AI models — ours or anyone else's.</li>
<li>We do not have advertising partners, affiliate revenue from hospitals, or any other third-party financial relationship that depends on your data.</li>
<li>The $39 audit fee is the entire business model.</li>
</ul>

<h2>9. Data Retention</h2>

<p>Different data types are retained for different periods:</p>

<ul>
<li><strong>Bill content:</strong> Not retained at all. Processed in memory and gone.</li>
<li><strong>Audit findings (the structured report):</strong> Retained for up to fourteen (14) days after purchase to support the refund window, then deleted unless you have requested otherwise.</li>
<li><strong>Email address and audit identifier:</strong> Retained for up to one (1) year for refund handling, customer support, and tax/legal purposes, then deleted unless you have explicitly opted in to product updates.</li>
<li><strong>Stripe payment records:</strong> Retained by Stripe according to their policies and applicable financial regulations (typically up to seven years for tax purposes).</li>
</ul>

<h2>10. Children</h2>

<p>The Service is intended for adults aged 18 or older. We do not knowingly collect information from anyone under 18. If you believe a minor has used the Service, please contact us and we will delete the relevant information.</p>

<h2>11. Cookies</h2>

<p>The Service uses two categories of cookies:</p>

<ul>
<li><strong>Essential cookies.</strong> A session identifier so we can preserve your audit between page loads through the Stripe checkout flow. These are required for the Service to function.</li>
<li><strong>Analytics and measurement cookies.</strong> Set by Google Analytics and the Meta Pixel (see Section 7). These cookies allow Google and Meta to associate your visit with profiles maintained on their platforms, which can affect what ads you see on Google search, YouTube, Facebook, or Instagram. They are not strictly necessary; you can block them with browser tracker blocking or an ad blocker without affecting the audit itself.</li>
</ul>

<p>We do not place any first-party advertising cookies of our own and do not run remarketing campaigns through any other vendor.</p>

<h2>12. Your Rights</h2>

<p>Regardless of where you live, you have the right to:</p>

<ul>
<li>Know what data we have about you.</li>
<li>Request a copy of that data.</li>
<li>Request correction of inaccurate data.</li>
<li>Request deletion of your data.</li>
<li>Object to processing (for example, opt out of any future product update emails).</li>
</ul>

<p>To exercise any of these rights, email <a href="mailto:hello@tallymd.com">hello@tallymd.com</a> from the address you used at purchase. We will respond within 30 days.</p>

<p>Residents of California, Colorado, Connecticut, Virginia, and other states with comprehensive privacy laws may have additional rights under their state laws, including the right to non-discrimination for exercising those rights and the right to appeal denied requests. We honor all such requests in line with the applicable state law.</p>

<h2>13. Security</h2>

<p>We use industry-standard practices: HTTPS for all data in transit, environment-isolated API keys, and a least-privilege architecture that minimizes the data each component can access. No system is perfectly secure, but the architecture is designed so that even a complete breach of our servers would not expose past customers' bills, because we do not have them.</p>

<h2>14. Changes to This Policy</h2>

<p>We may update this Privacy Policy from time to time. Material changes will be communicated by updating the "Last updated" date at the top of this page and, if you have an email on file, by direct notice. Continued use of the Service after a change indicates acceptance.</p>

<h2>15. Contact</h2>

<p>For any privacy-related question, request, or complaint, contact:</p>

<p>
TallyMD<br/>
Email: <a href="mailto:hello@tallymd.com">hello@tallymd.com</a><br/>
Website: <a href="https://tallymd.com">https://tallymd.com</a>
</p>

</div>
`;

export default function Privacy() {
  useEffect(() => {
    document.title = 'Privacy Policy — TallyMD';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <main id="main-content" style={{
        maxWidth: '760px',
        margin: '0 auto',
        padding: '48px 24px 96px',
        fontFamily: '-apple-system, BlinkMacSystemFont, Inter, sans-serif',
        color: '#1a1a1a',
        lineHeight: '1.6',
      }}>
        <a href="/" style={{
          color: '#52C97A',
          textDecoration: 'none',
          fontSize: '14px',
          fontWeight: '500',
          marginBottom: '24px',
          display: 'inline-block',
        }}>Back to TallyMD</a>
        <div dangerouslySetInnerHTML={{ __html: PRIVACY_HTML }} />
      </main>
    </>
  );
}
