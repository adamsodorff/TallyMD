import React, { useEffect } from 'react';

const TERMS_HTML = `<div class="terms-doc">

<h1>Terms of Service</h1>

<p><strong>Last updated: April 30, 2026</strong></p>

<p>Welcome to TallyMD. These Terms of Service ("Terms") govern your access to and use of the TallyMD website, products, and services (collectively, the "Service"). By accessing or using the Service, you agree to be bound by these Terms. If you do not agree, do not use the Service.</p>

<h2>1. The Service</h2>

<p>TallyMD is an AI-powered tool that analyzes uploaded medical bills to identify potential billing errors. The Service evaluates each line item against four categories: duplicate charges, arithmetic discrepancies between line items and totals, supplies or labs that appear to have been unbundled when they should be grouped under the facility fee, and charges that appear to contradict the medical record. The Service generates a written audit and a draft dispute letter based on the analysis.</p>

<p>The Service is operated by an individual based in the State of Mississippi, United States.</p>

<h2>2. Eligibility</h2>

<p>You must be at least 18 years old to use the Service. By using the Service, you represent that you meet this age requirement and have the legal capacity to enter into these Terms.</p>

<h2>3. Not Legal, Financial, or Medical Advice</h2>

<p><strong>Important: TallyMD is an informational tool only. It is not a substitute for professional advice.</strong></p>

<ul>
<li>The Service does <strong>not</strong> provide legal advice. We are not a law firm and our staff are not attorneys.</li>
<li>The Service does <strong>not</strong> provide financial, accounting, or tax advice.</li>
<li>The Service does <strong>not</strong> provide medical advice or services.</li>
<li>Audit findings produced by the Service are based on automated analysis and may be incomplete, incorrect, or inapplicable to your specific situation.</li>
<li>Dispute outcomes are not guaranteed. Submitting a dispute does not guarantee that charges will be reduced, removed, or waived.</li>
<li>You are solely responsible for reviewing and verifying any findings or letter content before relying on, sending, or acting on them.</li>
</ul>

<p>For legal, financial, medical, or insurance advice specific to your circumstances, consult a licensed professional.</p>

<h2>4. How the Service Works</h2>

<p>You upload a medical bill (PDF, image, or text). The Service extracts the bill content and submits it to a third-party large language model provider (Anthropic) for analysis. The Service returns a written audit and a draft dispute letter.</p>

<p>Uploaded files are processed in memory and are not written to persistent storage on our servers. The bill content itself is not retained after the audit completes. We do retain a short anonymous identifier for the audit, the resulting savings figures, your payment status, and your customer transaction records for up to one year for legal, tax, and service-improvement purposes. We do not retain the bill text, bill images, or any clinical content. See our <a href="/privacy">Privacy Policy</a> for details.</p>

<h2>5. Pricing and Payment</h2>

<p>The Service costs <strong>$39 per audit</strong>, charged as a one-time fee at the time of purchase. Payments are processed by Stripe. We do not store your full payment card details.</p>

<p>Prices may change at any time. The price displayed at the time of your transaction is the price you will pay for that transaction. Price changes do not affect transactions already completed.</p>

<h2>6. Refund Policy</h2>

<p><strong>Full refund within fourteen (14) days of purchase — including if the audit finds nothing worth disputing.</strong></p>

<p>If for any reason you are not satisfied with your audit — the findings were not useful, you changed your mind, the report did not meet your expectations, or any other reason — you may request a full refund of the $39 audit fee within fourteen (14) calendar days of your purchase.</p>

<p>To request a refund:</p>

<ul>
<li>Email us at the contact address listed in Section 18 within fourteen (14) days of your purchase.</li>
<li>Include the email address used at purchase and the approximate date of the audit.</li>
<li>No explanation is required. We will not ask why you are requesting the refund.</li>
<li>Refunds are processed within 5–10 business days to the original payment method.</li>
</ul>

<p>After the fourteen-day window, refunds are at our discretion. Chargebacks issued without first contacting us may delay refund processing.</p>

<h2>7. User Content</h2>

<p>You retain all ownership rights to bills, documents, and other content you upload to the Service ("User Content"). By uploading User Content, you grant us a limited, non-exclusive, royalty-free license to process, analyze, and transform that content solely for the purpose of providing the Service to you.</p>

<p>You represent and warrant that:</p>

<ul>
<li>You own the User Content or have the right to upload it.</li>
<li>The User Content does not violate the rights of any third party.</li>
<li>You have the right to share the User Content with third-party AI providers (such as Anthropic) for analysis.</li>
</ul>

<p>We do not use your User Content to train AI models. Anthropic does not train on data submitted via the API by default.</p>

<h2>8. Acceptable Use</h2>

<p>You agree not to:</p>

<ul>
<li>Use the Service for any unlawful purpose or in violation of these Terms.</li>
<li>Upload content that does not belong to you or that you do not have permission to share.</li>
<li>Attempt to reverse engineer, copy, or extract the underlying analysis logic of the Service.</li>
<li>Attempt to gain unauthorized access to the Service or its underlying systems.</li>
<li>Use the Service to harass, defame, or harm any individual or entity.</li>
<li>Use automated tools, bots, or scrapers to access the Service.</li>
<li>Resell, redistribute, or commercially repackage the Service or its outputs without written permission.</li>
</ul>

<p>We reserve the right to suspend or terminate access for any user who violates these terms.</p>

<h2>9. Intellectual Property</h2>

<p>The Service, including its software, design, branding, and analysis logic, is owned by TallyMD and is protected by intellectual property laws. These Terms do not grant you any ownership rights in the Service. You receive a limited, revocable, non-exclusive license to use the Service for its intended purpose.</p>

<p>The audit content and dispute letter generated for your specific bill are yours to use, share, send, and modify for your own purposes.</p>

<h2>10. Disclaimers</h2>

<p>THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, AND NON-INFRINGEMENT.</p>

<p>WE DO NOT WARRANT THAT:</p>

<ul>
<li>The Service will be uninterrupted, secure, or error-free.</li>
<li>Findings produced by the Service will be accurate, complete, or applicable to your situation.</li>
<li>Disputing charges identified by the Service will result in any specific outcome.</li>
<li>The Service will detect every error on your bill.</li>
</ul>

<h2>11. Limitation of Liability</h2>

<p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, TALLYMD SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE SERVICE, INCLUDING BUT NOT LIMITED TO LOST PROFITS, LOST DATA, OR DAMAGES RESULTING FROM ACTIONS YOU TAKE BASED ON SERVICE OUTPUTS.</p>

<p><strong>Our total cumulative liability to you for any claim arising out of or relating to the Service shall not exceed the amount you paid us in the twelve (12) months preceding the claim, or $39, whichever is greater.</strong></p>

<p>Some jurisdictions do not allow the exclusion of certain warranties or limitations on liability, so some of these limitations may not apply to you.</p>

<h2>12. Indemnification</h2>

<p>You agree to indemnify, defend, and hold harmless TallyMD and its operators from any claim, demand, loss, or expense (including reasonable attorneys' fees) arising out of:</p>

<ul>
<li>Your use of the Service.</li>
<li>Your violation of these Terms.</li>
<li>Your violation of any third-party right, including intellectual property or privacy rights.</li>
<li>Any content you upload to the Service.</li>
</ul>

<h2>13. Service Changes and Termination</h2>

<p>We may modify, suspend, or discontinue the Service (or any feature of it) at any time, with or without notice. We may also terminate your access to the Service at our discretion, including for violation of these Terms.</p>

<p>You may stop using the Service at any time. Termination does not entitle you to a refund except as specified in Section 6.</p>

<h2>14. Governing Law and Dispute Resolution</h2>

<p>These Terms are governed by the laws of the State of Mississippi, USA, without regard to its conflict of law principles.</p>

<p>Any dispute arising from these Terms or your use of the Service shall first be addressed by good-faith negotiation. If a dispute cannot be resolved through negotiation within thirty (30) days, it shall be resolved through binding arbitration administered by the American Arbitration Association under its Consumer Arbitration Rules. Arbitration shall take place in Mississippi or another mutually agreed location. You waive any right to participate in a class action or class arbitration.</p>

<p>Notwithstanding the above, either party may bring a claim in small claims court if it qualifies.</p>

<h2>15. Changes to These Terms</h2>

<p>We may update these Terms from time to time. The updated Terms will be posted at this URL with a new "Last updated" date. Material changes will be communicated where reasonably possible (for example, by email if you have one on file). Continued use of the Service after changes take effect constitutes acceptance of the updated Terms.</p>

<h2>16. Severability</h2>

<p>If any provision of these Terms is found to be unenforceable, the remaining provisions shall remain in full force and effect.</p>

<h2>17. Entire Agreement</h2>

<p>These Terms, together with our <a href="/privacy">Privacy Policy</a>, constitute the entire agreement between you and TallyMD regarding the Service.</p>

<h2>18. Contact</h2>

<p>Questions about these Terms? Contact us at:</p>

<p>
TallyMD<br/>
Email: hello@tallymd.com<br/>
Website: <a href="https://tallymd.com">https://tallymd.com</a>
</p>

</div>
`;

export default function Terms() {
  useEffect(() => {
    document.title = 'Terms of Service - TallyMD';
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
        <div dangerouslySetInnerHTML={{ __html: TERMS_HTML }} />
      </main>
    </>
  );
}
