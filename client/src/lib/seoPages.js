/**
 * High-intent SEO landing-page content.
 *
 * This module is consumed by:
 *   - client/src/pages/SeoLanding.jsx (SPA-side render)
 *   - client/scripts/prerender-blog.mjs (build-time static HTML output
 *     with <title>, meta, canonical, OG, and JSON-LD)
 *
 * Plain HTML strings, no JSX, no React imports — safe to import from
 * Node without bundling concerns. Same constraint as
 * client/src/lib/blog.js.
 */

const SITE_URL = 'https://tallymd.com';

export const SEO_PAGES_LIST = [
  {
    slug: 'hospital-bill-audit',
    title: 'Hospital Bill Audit',
    h1: 'How to audit your hospital bill (and what an audit actually checks)',
    description:
      'A hospital bill audit is a line-by-line review of an itemized statement to find duplicate line items, math discrepancies, suspected unbundling, and charges contradicted by the bill itself. Here is exactly what an audit looks for, who needs one, and how TallyMD does it for $39.',
    metaDescription:
      'A hospital bill audit reviews every line on your itemized statement for duplicates, math discrepancies, suspected unbundling, and contradictory evidence on the bill. TallyMD audits yours in 60 seconds for $39 flat.',
    lastmod: '2026-05-06',
    body: `
<p>A <strong>hospital bill audit</strong> is a line-by-line review of an itemized hospital statement against established billing rules. The point of an audit isn&rsquo;t to argue that the prices are too high — that&rsquo;s a separate problem. The point is to find the <em>documented errors</em> a hospital is legally obligated to fix or explain.</p>

<h2>What a real audit checks for</h2>
<p>A useful audit looks for four specific patterns that show up on a meaningful percentage of itemized hospital bills:</p>
<ol>
  <li><strong>Duplicate line items.</strong> Same CPT or HCPCS code billed more than once on the same date of service with the same modifier and no clinical reason for repetition.</li>
  <li><strong>Math discrepancies.</strong> Line items that don&rsquo;t sum to the printed subtotal, or units &times; rate that don&rsquo;t match the charged amount.</li>
  <li><strong>Unbundled charges.</strong> Routine supplies, surgical trays, and lab components billed separately when National Correct Coding Initiative (NCCI) rules require them to be wrapped into a parent code.</li>
  <li><strong>Contradictory evidence on the bill.</strong> Medications charged when the bill&rsquo;s own discharge notes say nothing was administered. Procedures billed when the bill&rsquo;s clinical summary says they weren&rsquo;t done. We only flag when the contradiction is quotable from the bill itself.</li>
</ol>

<h2>Who actually needs a hospital bill audit</h2>
<p>You&rsquo;ll get the most value from an audit if any of the following are true:</p>
<ul>
  <li>Your itemized hospital bill is between roughly <strong>$500 and $15,000</strong> — the range where the four error patterns are common and the audit fee is a tiny fraction of the bill.</li>
  <li>You had an emergency department visit, an inpatient stay, a surgery, an imaging study, or any encounter that produced more than a handful of line items.</li>
  <li>You have insurance and want to compare what the bill says you owe against what your Explanation of Benefits (EOB) says you owe.</li>
  <li>You already paid the bill and suspect you were overcharged — yes, you can still dispute and recover overcharges after payment.</li>
</ul>

<h2>How TallyMD&rsquo;s hospital bill audit works</h2>
<p>TallyMD is a 60-second audit for $39 flat. You upload your itemized statement, an AI auditor reads every CPT code, line description, unit count, and dollar amount, evaluates each line against the four error patterns above, and returns:</p>
<ul>
  <li>A plain-English findings report listing every flagged charge with the reasoning and dollar impact.</li>
  <li>A pre-drafted <a href="/medical-bill-dispute-letter-template">medical bill dispute letter</a> referencing your account number, dates of service, and each disputed line.</li>
</ul>
<p>You review the findings, sign the letter, and send it. Full refund within 14 days — including if we find nothing worth disputing.</p>

<h2>What an audit will <em>not</em> do</h2>
<p>An audit is not a negotiation service and not a substitute for legal or financial advice. We don&rsquo;t guarantee the hospital will accept the dispute, and we don&rsquo;t argue that prices are too high — high prices are a market problem, not a billing error. For bills above ~$25K, complex denial-of-claim cases, or matters already in litigation, talk to a licensed patient advocate or attorney.</p>

<h2>Before you start an audit</h2>
<p>You need the <a href="/itemized-hospital-bill">fully itemized hospital bill</a>, not the summary statement. Hospitals are required to provide the itemized version for free under HIPAA. Once you have it, an audit only takes a minute. <a href="/blog/hospital-bill-errors">See the longer guide</a> on how to read the four error patterns yourself.</p>

<h2>Related guides</h2>
<ul>
  <li><a href="/blog/hospital-bill-errors">The 4 real errors on your hospital bill</a> — the framework behind every audit</li>
  <li><a href="/blog/trauma-activation-fee-dispute">Trauma activation fee: how to dispute a massive ER charge</a> — the single highest-dollar line item to audit</li>
  <li><a href="/blog/no-surprises-act-explained">The No Surprises Act explained</a> — when the hospital legally can&rsquo;t bill you</li>
  <li><a href="/blog/hospital-bill-unbundling">What is unbundling on a hospital bill</a> — error category #3 in depth</li>
  <li><a href="/blog/hospital-bill-dispute-letter-template">Hospital bill dispute letter template</a> — exact wording to send</li>
  <li><a href="/blog/how-to-negotiate-a-hospital-bill">How to negotiate a hospital bill you can&rsquo;t afford</a> — the full audit-to-charity-care sequence</li>
</ul>

<h2>Frequently asked questions</h2>

<h3>How much does a hospital bill audit cost?</h3>
<p>TallyMD charges $39 flat for a one-time audit, with a full refund within 14 days — including if we find nothing worth disputing. Traditional medical bill negotiation services typically charge 20–50% of any savings, often with a $2,500 minimum, and take weeks to months.</p>

<h3>How long does an audit take?</h3>
<p>The TallyMD audit completes in about 60 seconds. Manually auditing a bill yourself usually takes 1–2 hours per statement once you know the four error patterns.</p>

<h3>Is a hospital bill audit worth it for a small bill?</h3>
<p>Below ~$300 the four error patterns are rare and the math just doesn&rsquo;t justify even a $39 audit. For bills above $500, a single duplicate line or unbundled supply usually pays for the audit several times over.</p>

<h3>Can I audit a bill I already paid?</h3>
<p>Yes. If documented errors are confirmed, hospitals routinely refund overcharges on already-paid bills. The dispute letter just asks for a refund instead of a corrected balance. Statutes of limitations vary by state but are typically 1–3 years.</p>
`,
    faq: [
      {
        q: 'How much does a hospital bill audit cost?',
        a: 'TallyMD charges $39 flat for a one-time audit, with a full refund within 14 days — including if we find nothing worth disputing. Traditional medical bill negotiation services typically charge 20–50% of any savings, often with a $2,500 minimum, and take weeks to months.',
      },
      {
        q: 'How long does an audit take?',
        a: 'The TallyMD audit completes in about 60 seconds. Manually auditing a bill yourself usually takes 1–2 hours per statement once you know the four error patterns.',
      },
      {
        q: 'Is a hospital bill audit worth it for a small bill?',
        a: 'Below ~$300 the four error patterns are rare and the math just does not justify even a $39 audit. For bills above $500, a single duplicate line or unbundled supply usually pays for the audit several times over.',
      },
      {
        q: 'Can I audit a bill I already paid?',
        a: 'Yes. If documented errors are confirmed, hospitals routinely refund overcharges on already-paid bills. The dispute letter just asks for a refund instead of a corrected balance. Statutes of limitations vary by state but are typically 1–3 years.',
      },
    ],
  },
  {
    slug: 'dispute-hospital-bill',
    title: 'How to Dispute a Hospital Bill',
    h1: 'How to dispute a hospital bill, step by step',
    description:
      'Disputing a hospital bill works when you cite specific documented errors instead of arguing about prices. Here is the step-by-step process — what to ask for, what to write, where to send it, and what your federal protections are while the dispute is open.',
    metaDescription:
      'Step-by-step guide to disputing a hospital bill: what to request, how to write the letter, where to send it, and your federal protections. Includes links to CMS and CFPB guidance.',
    lastmod: '2026-05-06',
    body: `
<p>Disputing a hospital bill works when you do it on the merits — citing specific, documented errors and the rules they violate — and stops working when you argue about whether prices are too high. This page walks through the process step by step.</p>

<h2>Step 1 — Get the fully itemized bill</h2>
<p>You can&rsquo;t dispute a summary statement. You need the <a href="/itemized-hospital-bill">itemized version</a> with every CPT or HCPCS code, units, modifiers, and individual charges. Call the hospital&rsquo;s billing office and ask for it. Under HIPAA, hospitals must provide the itemized statement for free.</p>

<h2>Step 2 — Identify documented errors (not just expensive prices)</h2>
<p>A successful dispute names specific errors. Run through these four checks line by line:</p>
<ul>
  <li><strong>Duplicate line items</strong> — same code, same modifier, same date of service, no clinical reason for repetition.</li>
  <li><strong>Math discrepancies</strong> — line items don&rsquo;t sum to the printed subtotal, or unit &times; rate doesn&rsquo;t match the charged amount.</li>
  <li><strong>Unbundled supplies or labs</strong> — items the National Correct Coding Initiative requires to be wrapped into a parent procedure code.</li>
  <li><strong>Charges that contradict the medical record</strong> — medications billed when nothing was given, procedures charged when notes say they weren&rsquo;t done.</li>
</ul>
<p><a href="/blog/hospital-bill-errors">The longer guide</a> walks through each pattern with examples.</p>

<h2>Step 3 — Compare the bill against your EOB</h2>
<p>If you have insurance, pull the matching Explanation of Benefits and compare patient responsibility on the bill against patient responsibility on the EOB for each in-network service. If the bill is bigger, that gap is a balance-billing dispute — illegal under the No Surprises Act for in-network and most surprise out-of-network ER care.</p>

<h2>Step 4 — Write the dispute letter</h2>
<p>The dispute letter should reference the account number, dates of service, and each disputed line item with its CPT code and the specific reason it&rsquo;s wrong. Use our <a href="/medical-bill-dispute-letter-template">medical bill dispute letter template</a> as a starting point — or run a <a href="/hospital-bill-audit">hospital bill audit</a> and TallyMD will draft the letter for you.</p>

<h2>Step 5 — Send it certified mail and request a written response</h2>
<p>Mail the dispute letter to the hospital&rsquo;s billing department or patient financial services address. Send it certified mail with return receipt so you have proof of delivery. Request a written response within 30 days and a suspension of collections activity during the review.</p>

<h2>Step 6 — Know your protections while the dispute is active</h2>
<p>Federal rules give patients real leverage during a good-faith dispute:</p>
<ul>
  <li>The CMS-administered <strong>Patient-Provider Dispute Resolution</strong> process applies to certain self-pay and uninsured situations under the No Surprises Act. Details and timelines: <a href="https://www.cms.gov/medical-bill-rights/help/dispute-a-bill" target="_blank" rel="noopener">CMS — Dispute a medical bill</a>.</li>
  <li>The <strong>CFPB</strong> publishes guidance on what debt collectors can and can&rsquo;t do when a medical bill is disputed or in collections, plus how recent rules limit credit-bureau reporting of medical debt. See <a href="https://www.consumerfinance.gov/ask-cfpb/what-should-i-know-about-debt-collection-and-credit-reporting-if-my-medical-bill-was-sent-to-collections-en-2122/" target="_blank" rel="noopener">CFPB — Medical debt and collections</a>.</li>
</ul>

<h2>Step 7 — Escalate if the hospital ignores you</h2>
<p>If the hospital doesn&rsquo;t respond, or rejects your dispute without a real review, escalate:</p>
<ul>
  <li>Patient ombudsman at the hospital itself.</li>
  <li>State insurance commissioner for insurance-related issues.</li>
  <li>Consumer Financial Protection Bureau for billing or collections complaints.</li>
  <li>State attorney general&rsquo;s consumer protection division.</li>
  <li>CMS for No Surprises Act violations on emergency or in-network facility care.</li>
</ul>

<h2>What not to put in a dispute letter</h2>
<p>Hospital billing departments dismiss letters that mix documented errors with general complaints about prices. Leave out:</p>
<ul>
  <li>Arguments that the price is &ldquo;way more than Medicare pays.&rdquo;</li>
  <li>Complaints about the cost of supplies (a $20 Tylenol is legal, even if absurd).</li>
  <li>Confusion about insurance contractual adjustments showing as negative line items — those are the discount your insurer already negotiated.</li>
</ul>

<h2>Related guides</h2>
<ul>
  <li><a href="/blog/hospital-bill-errors">The 4 real errors on your hospital bill</a> — what to look for before you draft the letter</li>
  <li><a href="/blog/trauma-activation-fee-dispute">Trauma activation fee: how to dispute a massive ER charge</a> — paragraph-by-paragraph dispute language for the largest single ER line item</li>
  <li><a href="/blog/no-surprises-act-explained">The No Surprises Act explained</a> — when balance billing is illegal and how to flag it in your letter</li>
  <li><a href="/blog/hospital-bill-unbundling">What is unbundling on a hospital bill</a> — how to spot bundled charges billed twice</li>
  <li><a href="/blog/hospital-bill-dispute-letter-template">Hospital bill dispute letter template</a> — copy-paste template for the most common scenarios</li>
  <li><a href="/blog/how-to-negotiate-a-hospital-bill">How to negotiate a hospital bill you can&rsquo;t afford</a> — what to do after the dispute</li>
</ul>

<h2>Frequently asked questions</h2>

<h3>Do I have to pay a hospital bill while I&rsquo;m disputing it?</h3>
<p>Federal rules limit collections activity and credit reporting on medical debt that is in good-faith dispute. Send your dispute letter promptly, request a hold on collections in writing, and keep a copy. See the CFPB guidance linked above for specifics.</p>

<h3>How long do I have to dispute a hospital bill?</h3>
<p>There&rsquo;s no single nationwide deadline. State statutes of limitations on billing errors vary, typically 1–3 years from payment, and the No Surprises Act has its own timelines for the federal dispute resolution process. Sooner is always easier.</p>

<h3>Will disputing a bill hurt my credit?</h3>
<p>Recent federal and credit-bureau rules significantly limit how medical debt — particularly disputed medical debt and amounts under certain thresholds — can be reported. The CFPB&rsquo;s medical debt page has the current details.</p>

<h3>Can I still dispute a hospital bill I already paid?</h3>
<p>Yes. If documented errors are confirmed, the hospital can refund the overcharges. The dispute letter just asks for a refund instead of a corrected balance.</p>
`,
    faq: [
      {
        q: 'Do I have to pay a hospital bill while I am disputing it?',
        a: 'Federal rules limit collections activity and credit reporting on medical debt that is in good-faith dispute. Send your dispute letter promptly, request a hold on collections in writing, and keep a copy.',
      },
      {
        q: 'How long do I have to dispute a hospital bill?',
        a: 'There is no single nationwide deadline. State statutes of limitations on billing errors typically run 1–3 years from payment, and the No Surprises Act has its own timelines for the federal Patient-Provider Dispute Resolution process.',
      },
      {
        q: 'Will disputing a hospital bill hurt my credit?',
        a: 'Recent federal and credit-bureau rules significantly limit how medical debt — particularly disputed medical debt and amounts under certain thresholds — can be reported to credit bureaus.',
      },
      {
        q: 'Can I still dispute a hospital bill I already paid?',
        a: 'Yes. If documented errors are confirmed, the hospital can refund the overcharges. The dispute letter just asks for a refund instead of a corrected balance.',
      },
    ],
  },
  {
    slug: 'itemized-hospital-bill',
    title: 'Itemized Hospital Bill',
    h1: 'How to get an itemized hospital bill (and why you need one)',
    description:
      'An itemized hospital bill lists every CPT or HCPCS code, units, and individual charge — the only document you can actually audit. Here is how to request one, what to look for on it, and what to do if the hospital stalls.',
    metaDescription:
      'How to request an itemized hospital bill, what it should contain, and why the summary statement is not enough. Free under HIPAA. Includes a sample request and an audit checklist.',
    lastmod: '2026-05-06',
    body: `
<p>An <strong>itemized hospital bill</strong> is a statement that lists every individual service, supply, medication, and procedure with its CPT or HCPCS code, units, modifiers, and individual charged amount. It is the only document you can meaningfully audit or dispute. A summary statement — which just shows a balance and maybe a few category totals — gives you nothing to work with.</p>

<h2>Why a summary statement isn&rsquo;t enough</h2>
<p>Most hospitals send a summary statement by default. It looks something like &ldquo;Hospital services: $4,728. Patient responsibility: $1,182.&rdquo; That&rsquo;s a balance, not a bill you can examine. The same balance can hide duplicates, math errors, unbundled supplies, and chart-vs-bill contradictions — all the things a <a href="/hospital-bill-audit">hospital bill audit</a> looks for.</p>

<h2>How to request an itemized hospital bill</h2>
<p>Hospitals are required to provide an itemized statement for free under HIPAA. The request is short and straightforward:</p>
<ol>
  <li>Call the hospital&rsquo;s billing or patient financial services line.</li>
  <li>Identify yourself with the account number on your summary statement.</li>
  <li>Ask for a &ldquo;fully itemized statement&rdquo; for the date(s) of service in question.</li>
  <li>Confirm there is no charge — there isn&rsquo;t, by law.</li>
  <li>Ask for delivery by patient portal, email, or mail.</li>
</ol>
<p>If the rep balks, refer them to your right under HIPAA to receive an itemized statement. If they still refuse, you can <a href="/dispute-hospital-bill">file a complaint</a> with the state attorney general&rsquo;s consumer protection division and the CFPB.</p>

<h2>What an itemized hospital bill should contain</h2>
<p>A properly itemized bill includes, for every line:</p>
<ul>
  <li><strong>Date of service.</strong></li>
  <li><strong>CPT or HCPCS code</strong> (a five-character procedure code; J-codes for drugs).</li>
  <li><strong>Modifiers</strong> (two-character codes after the CPT, like <code>-26</code> or <code>-TC</code>).</li>
  <li><strong>Description</strong> of the service or supply.</li>
  <li><strong>Units</strong> (how many were billed).</li>
  <li><strong>Charged amount</strong> for that line.</li>
</ul>
<p>If any of those fields are missing — particularly the CPT codes or modifiers — call back and request a complete itemization. Hospitals sometimes send a &ldquo;detailed&rdquo; statement that&rsquo;s still missing the codes; that&rsquo;s not what you asked for.</p>

<h2>Once you have it: what to check</h2>
<ol>
  <li>Look for any CPT code that appears twice on the same date of service with the same modifier.</li>
  <li>Add the line items with a calculator and confirm the sum matches the printed subtotal.</li>
  <li>Look for routine supplies, surgical trays, or lab components billed separately from a parent procedure.</li>
  <li>Compare patient responsibility on the bill against the matching EOB from your insurer.</li>
  <li>Cross-check the major medications and procedures against your discharge summary or chart.</li>
</ol>
<p><a href="/blog/hospital-bill-errors">The full guide</a> explains each step in detail with examples.</p>

<h2>If you don&rsquo;t want to do it yourself</h2>
<p>TallyMD audits an itemized bill in about 60 seconds for $39 flat. We check the four error patterns, return a plain-English findings report, and draft a <a href="/medical-bill-dispute-letter-template">dispute letter</a> referencing your specific account number, dates, and line items. Full refund within 14 days — including if we find nothing worth disputing.</p>

<h2>Related guides</h2>
<ul>
  <li><a href="/blog/hospital-bill-errors">The 4 real errors on your hospital bill</a> — what to look for once you have the itemized version</li>
  <li><a href="/blog/trauma-activation-fee-dispute">Trauma activation fee: how to dispute a massive ER charge</a> — single line item, often $15K+</li>
  <li><a href="/blog/no-surprises-act-explained">The No Surprises Act explained</a> — what your insurance and the hospital legally can&rsquo;t bill you</li>
  <li><a href="/blog/hospital-bill-unbundling">What is unbundling on a hospital bill</a> — the most underused dispute</li>
  <li><a href="/blog/hospital-bill-dispute-letter-template">Hospital bill dispute letter template</a> — exact wording to send</li>
  <li><a href="/blog/how-to-negotiate-a-hospital-bill">How to negotiate a hospital bill you can&rsquo;t afford</a> — full audit-to-charity-care sequence</li>
</ul>

<h2>Frequently asked questions</h2>

<h3>Do hospitals charge for an itemized bill?</h3>
<p>No. Under HIPAA, hospitals must provide an itemized statement for free.</p>

<h3>How long does it take to receive an itemized bill?</h3>
<p>Most hospitals can email or post it to your patient portal within 1–3 business days. Mail can take a week or two.</p>

<h3>What if the hospital sends a &ldquo;detailed&rdquo; statement without CPT codes?</h3>
<p>That&rsquo;s not a fully itemized bill. Call back and specifically request the version with CPT/HCPCS codes, modifiers, and units for every line.</p>

<h3>Can I audit a bill without an itemized version?</h3>
<p>No. Without line-level detail, there&rsquo;s nothing to audit. Get the itemized version first.</p>
`,
    faq: [
      {
        q: 'Do hospitals charge for an itemized bill?',
        a: 'No. Under HIPAA, hospitals must provide an itemized statement for free.',
      },
      {
        q: 'How long does it take to receive an itemized bill?',
        a: 'Most hospitals can email or post it to your patient portal within 1–3 business days. Mail can take a week or two.',
      },
      {
        q: 'What if the hospital sends a detailed statement without CPT codes?',
        a: 'That is not a fully itemized bill. Call back and specifically request the version with CPT or HCPCS codes, modifiers, and units for every line.',
      },
      {
        q: 'Can I audit a hospital bill without an itemized version?',
        a: 'No. Without line-level detail there is nothing to audit. Get the itemized version first.',
      },
    ],
  },
  {
    slug: 'medical-bill-dispute-letter-template',
    title: 'Medical Bill Dispute Letter Template',
    h1: 'Medical bill dispute letter template (with example wording)',
    description:
      'A medical bill dispute letter has to do three things: identify the account, name each disputed charge with the specific reason it is wrong, and request a written response within 30 days with collections held during the review. Here is a template you can adapt.',
    metaDescription:
      'Free medical bill dispute letter template with example wording for duplicate charges, math errors, unbundled supplies, and balance billing. Includes mailing instructions and what to do next.',
    lastmod: '2026-05-06',
    body: `
<p>A <strong>medical bill dispute letter</strong> works when it is short, specific, and grounded in documented errors. Below is a template you can adapt. Replace the bracketed fields with your own information, and remove any line items that don&rsquo;t apply to your bill.</p>

<h2>Before you write the letter</h2>
<p>You need three things:</p>
<ol>
  <li>The <a href="/itemized-hospital-bill">fully itemized bill</a> with CPT codes, modifiers, units, and individual charges.</li>
  <li>The matching Explanation of Benefits (EOB) from your insurer, if you have insurance.</li>
  <li>A list of the specific errors you are disputing, identified using the four-pattern <a href="/blog/hospital-bill-errors">audit framework</a>.</li>
</ol>

<h2>Template: medical bill dispute letter</h2>
<pre style="white-space:pre-wrap;font-family:'JetBrains Mono',monospace;font-size:14px;line-height:1.6;background:rgba(20,18,12,0.04);padding:24px;border-radius:6px;">
[Your name]
[Your address]
[City, State ZIP]
[Phone] · [Email]

[Today&rsquo;s date]

[Hospital Patient Financial Services]
[Address]
[City, State ZIP]

Re: Disputed charges on account #[ACCOUNT NUMBER]
    Patient: [Patient name] · DOB [date of birth]
    Date(s) of service: [DOS]
    Statement date: [statement date]

To Whom It May Concern,

I am writing to formally dispute specific charges on the itemized
statement referenced above. The disputed charges are listed below
with the reason each is incorrect. I am not disputing the visit
itself or the prices of properly-billed services — only the
specific line items identified.

DISPUTED LINE ITEMS

1. CPT [code], modifier [mod], dated [date], $[amount]
   Reason: Duplicate of CPT [same code, same modifier] on the same
   date of service. Two identical charges, no clinical justification
   for repeating the procedure.

2. Subtotal of $[amount] vs. line items totaling $[amount]
   Reason: Math discrepancy. The line items above the subtotal sum
   to $[X], not the printed $[Y]. The difference of $[gap] is
   disputable as an arithmetic error.

3. CPT [code], $[amount] (e.g., A4550 surgical tray)
   Reason: Unbundled charge. NCCI bundling rules require this
   supply to be included in the parent procedure code [parent CPT]
   already billed on the same date.

4. Patient responsibility of $[amount] for in-network service
   on [date]
   Reason: My Explanation of Benefits for the same service shows
   patient responsibility of $[EOB amount]. The bill exceeds the
   contracted in-network amount, which is balance billing under
   the No Surprises Act.

REQUESTED ACTION

Under federal and state billing-dispute rules, I request:

  1. A written response within 30 days addressing each disputed
     line item.
  2. A corrected statement reflecting any adjustments.
  3. A hold on collections activity, late fees, and credit reporting
     for the disputed amounts during the review.

Please direct your response to the address and email above.

Sincerely,

[Your name]

Enclosures: Itemized statement; Explanation of Benefits
</pre>

<h2>How to send it</h2>
<ul>
  <li><strong>Certified mail with return receipt</strong> to the hospital&rsquo;s patient financial services address. Keep the receipt.</li>
  <li><strong>Email</strong> a PDF copy to billing if they have a published address. Don&rsquo;t skip the certified mail step — email alone is easy for hospitals to ignore.</li>
  <li><strong>Patient portal</strong> dispute form, if the hospital has one. Use it in addition to mail, not instead of it.</li>
</ul>

<h2>What to do while you wait</h2>
<ol>
  <li>Save your certified-mail receipt and the postal tracking record.</li>
  <li>Don&rsquo;t pay the disputed portion. (You can pay any undisputed portion to keep your account in good standing.)</li>
  <li>If you receive a collections notice, send a written dispute under the Fair Debt Collection Practices Act referencing the active hospital dispute. The <a href="https://www.consumerfinance.gov/ask-cfpb/what-should-i-know-about-debt-collection-and-credit-reporting-if-my-medical-bill-was-sent-to-collections-en-2122/" target="_blank" rel="noopener">CFPB&rsquo;s medical debt and collections page</a> has detailed guidance.</li>
  <li>If 30 days pass with no response, send a follow-up letter referencing the original date and noting your willingness to file complaints with the state attorney general and CMS.</li>
</ol>

<h2>If you&rsquo;d rather not write the letter yourself</h2>
<p>TallyMD generates a dispute letter exactly like this one — populated with your account number, dates of service, and the specific CPT codes flagged in your bill — for $39 flat. <a href="/hospital-bill-audit">See how the audit works</a> or <a href="/#upload">upload your bill</a> to start.</p>

<h2>Related guides</h2>
<ul>
  <li><a href="/blog/hospital-bill-errors">The 4 real errors on your hospital bill</a> — what your letter should focus on</li>
  <li><a href="/blog/trauma-activation-fee-dispute">Trauma activation fee: how to dispute a massive ER charge</a> — paragraph-by-paragraph dispute language</li>
  <li><a href="/blog/no-surprises-act-explained">The No Surprises Act explained</a> — when balance billing is illegal</li>
  <li><a href="/blog/hospital-bill-unbundling">What is unbundling on a hospital bill</a> — the most underused dispute</li>
  <li><a href="/blog/hospital-bill-dispute-letter-template">Hospital bill dispute letter template (blog version)</a> — alternate longer-form template</li>
  <li><a href="/blog/how-to-negotiate-a-hospital-bill">How to negotiate a hospital bill you can&rsquo;t afford</a> — what to do after the dispute</li>
</ul>

<h2>Frequently asked questions</h2>

<h3>Do I need a lawyer to write a medical bill dispute letter?</h3>
<p>No. A clear, specific letter from the patient is the standard first step. Lawyers usually only enter the picture for bills already in litigation or for complex insurance denial cases.</p>

<h3>Can I dispute a medical bill by phone instead?</h3>
<p>You can call billing to start a conversation, but the formal dispute should always be in writing. Phone calls don&rsquo;t create the paper trail you need if you have to escalate.</p>

<h3>What if the hospital responds and rejects the dispute?</h3>
<p>Read their reasoning carefully. If they cited a billing rule and your line item actually doesn&rsquo;t qualify under that rule, drop the line and continue with the rest. If their rejection is generic or doesn&rsquo;t engage with your specific evidence, send a follow-up requesting a more detailed review.</p>

<h3>How long does the whole dispute process take?</h3>
<p>The first written response usually arrives in 2–6 weeks. Resolution can take 30–90 days for straightforward disputes and longer if escalation is required.</p>
`,
    faq: [
      {
        q: 'Do I need a lawyer to write a medical bill dispute letter?',
        a: 'No. A clear, specific letter from the patient is the standard first step. Lawyers usually only enter the picture for bills already in litigation or complex insurance denial cases.',
      },
      {
        q: 'Can I dispute a medical bill by phone instead?',
        a: 'You can call billing to start a conversation, but the formal dispute should always be in writing. Phone calls do not create the paper trail you need if you have to escalate.',
      },
      {
        q: 'What if the hospital responds and rejects the dispute?',
        a: 'Read the reasoning carefully. If they cited a billing rule and your line item does not actually qualify under that rule, drop the line and continue with the rest. If the rejection is generic, send a follow-up requesting a detailed review.',
      },
      {
        q: 'How long does the whole dispute process take?',
        a: 'The first written response usually arrives in 2–6 weeks. Resolution can take 30–90 days for straightforward disputes and longer if escalation is required.',
      },
    ],
  },
];

// Build a slug-indexed map with derived fields used by the SPA renderer.
function buildIndex() {
  const out = {};
  for (const p of SEO_PAGES_LIST) {
    out[p.slug] = {
      ...p,
      canonical: `${SITE_URL}/${p.slug}`,
      html: p.body,
    };
  }
  return out;
}

export const SEO_PAGES = buildIndex();
export const SEO_SLUGS = SEO_PAGES_LIST.map((p) => p.slug);
