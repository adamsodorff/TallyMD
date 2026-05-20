---
title: "Your Hospital Bill Doesn't Match Your EOB? Start Here"
description: "Your hospital bill says you owe more than your EOB says you owe. Here's the 3-minute triage that separates a real billing error from a timing gap."
slug: bill-doesnt-match-eob
date: 2026-05-20
readTime: "11 min read"
author: "Adam Sodorff"
---

**Last reviewed:** May 20, 2026 · **Reviewed against:** CMS Medical Bill Rights guidance (2026), 45 CFR § 164.524 (HIPAA Right of Access), the No Surprises Act (Public Law 116-260, Division BB), and the four-category TallyMD audit engine spec.

Your hospital bill and your EOB don't have to match dollar-for-dollar to be correct. Most mismatches are timing gaps, billing-cycle artifacts, or services billed under a different claim — not errors. A real billing error shows up in only a handful of specific patterns. Triage in three minutes before you call anyone.

> **Quick answer**
> - **The EOB shows what insurance processed. The hospital bill shows what the hospital is asking you to pay.** They are different documents with different math, and they almost never reconcile dollar-for-dollar on the first try.
> - **Most mismatches are not billing errors.** They're timing gaps, services on a separate claim, the bill showing chargemaster totals before insurance posted, or a prior balance carried forward.
> - **A real billing error** is a charge on the bill that the EOB never received, a charge billed twice, a math discrepancy, or a balance-billed amount the No Surprises Act prohibits.
> - **The audit step is line-by-line:** look up each charge on the bill, find it on the EOB, and confirm the numbers reconcile or that the gap has a documented reason.

Once the triage clears the four non-error reasons below, [TallyMD's $39 audit](/hospital-bill-audit) runs the four-category check on your itemized bill in 60 seconds and drafts the dispute letter for the line items that survive.

## What each document is, and why they rarely match dollar-for-dollar

The confusion starts with people treating these as the same kind of statement.

**The EOB (Explanation of Benefits)** is issued by your insurance company after they process a claim from the hospital. It lists what the hospital billed, what insurance allowed (the contracted rate), what insurance paid, and what's left as your responsibility. The EOB is not a bill — the phrase "this is not a bill" is printed on every one for that reason.

**The hospital bill** is issued by the hospital and asks you to pay. Depending on where you are in the billing cycle, it may show the full chargemaster total before insurance has paid anything, the patient-responsibility portion after insurance paid, a combination of both (some lines processed, others pending), or services from a different claim entirely. Radiology, anesthesia, ED physician group, and pathology are usually billed as separate claims by different entities, even though they were performed during the same hospital visit.

For a single ER visit, it's common to get one EOB and four bills, or four EOBs and one bill, or three of each. That's where most mismatches come from.

## The 5 most common reasons your hospital bill doesn't match your EOB

Four of these five are not billing errors at all. They're predictable artifacts of how claims get processed. The fifth is where the real audit begins. Walk through them in order before you escalate anywhere.

### 1. The bill was sent before insurance finished processing

Hospitals routinely mail the first patient-responsibility statement before the claim is fully adjudicated. Your $24,000 chargemaster total shows up on the hospital bill; the EOB hasn't posted yet, or shows "in process." You owe nothing in that moment because insurance hasn't told the hospital what to charge you.

**How to confirm:** Check the EOB's claim status. If it's anything other than "paid" or "denied with patient responsibility," wait. Call the hospital and ask them to re-issue the bill after insurance has processed.

### 2. The bill includes services billed under a separate claim

A single ER visit produces multiple bills from multiple entities — the hospital facility, the ED physician group, the radiologist, the pathologist, the anesthesiologist, and (in some cases) an out-of-network ambulance company. Each entity sends its own bill and gets its own EOB.

If your hospital bill includes a CT scan but you only see the facility's ED visit on the EOB, that doesn't mean the CT is unbilled — it means the radiology charge is on a different claim with a different EOB.

### 3. The bill shows chargemaster totals while the EOB shows allowed amounts

This is the single most common reason for "the bill says $14,000 but the EOB says I owe $1,800." The chargemaster is the hospital's list price. The "allowed amount" is what your insurer's contract permits. The hospital writes off the difference as a contractual adjustment.

The chargemaster-minus-contractual-adjustment math is not a billing error — it's the system working as designed. But the bill should clearly show the contractual adjustment as a separate line, and your patient-responsibility total should match the EOB's patient-responsibility column. If it doesn't, that's where the real audit starts.

One framing note: the contractual adjustment is not "savings" you negotiated. It's a write-off your insurer's contract already produced. Confusing that with a savings number is one of the most common ways competing audit tools overclaim their results.

### 4. The bill includes a prior balance carried forward

If you've been to the hospital before and didn't pay something off — a deductible, coinsurance, an earlier balance — it'll show up on the next hospital bill as a carried-forward line. Not a billing error, but it can look like one if the EOB you're holding only covers the recent visit.

**How to confirm:** Look for a "previous balance" or "prior balance forward" line near the top of the bill. Match it against earlier EOBs.

### 5. The bill has charges the EOB never received — the real error category

When you've cleared the four reasons above and there's still a charge on the bill that doesn't appear on any EOB and doesn't have a documented reason, you've found a real billing error. This is where [the 4-category audit framework](/blog/hospital-bill-errors) kicks in: duplicate line items, math discrepancies, suspected unbundling, and charges contradicted by the bill itself.

## The 3-minute triage

Run this triage before you do anything else. Most patients spend hours on a mismatch that resolves itself in three minutes once they know the sequence.

**Minute 1 — Status check.** Pull up the EOB. Find the claim status. Is it "paid," "in process," "denied," or something else? If it's "in process," the bill is premature. Stop and wait.

**Minute 2 — Entity check.** List the entities on the hospital bill (facility, ED physician group, radiologist, anesthesiologist, pathologist, ambulance). Match each line item on the bill to the entity that performed it. Then check the EOB for that specific entity. A radiology charge on the facility bill needs the radiology EOB, not the facility EOB.

**Minute 3 — Math check.** Add the line items on the bill. Subtract any contractual adjustment shown. The result should equal the patient-responsibility column on the matching EOB. If it does, the bill is correct (even if unaffordable — that's a separate question covered in [how to negotiate a hospital bill you can't afford](/blog/how-to-negotiate-a-hospital-bill)). If it doesn't, you've found the start of a real billing error.

If you don't have an itemized bill yet, request one — by federal law (HIPAA Right of Access, 45 CFR § 164.524), the hospital must provide it within 30 days, usually free. Without the itemized bill, no audit is possible. [How to read an itemized hospital bill](/blog/how-to-read-an-itemized-hospital-bill) is the column-by-column decoder.

> **Got the bill and EOB in front of you and the math still doesn't reconcile?** [TallyMD's $39 audit](/hospital-bill-audit) runs the cross-check automatically in 60 seconds — every line item on the bill against the four-category error framework — and drafts the dispute letter. Full refund within 14 days, including if we find nothing worth disputing.

## When a hospital bill mismatch is a real error worth disputing

Once the triage clears the four non-error reasons, four engine-detected categories are what's actually disputable:

**Duplicate line items.** Same CPT code, same modifier, same date of service, billed twice. The EOB will usually show only one allowed amount for that code, but the bill shows two charges. The duplicate is the line item to dispute. Deep dive: [how to find duplicate charges on your hospital bill](/blog/how-to-find-duplicate-charges-on-hospital-bill).

**Math discrepancies.** Add the line items on the bill — the total doesn't match the stated subtotal. Or add the EOB's allowed amounts and the patient-responsibility column — the total doesn't match the bill's "patient responsibility" line. The math has to reconcile.

**Suspected unbundling.** Two or more CPT codes billed separately when a parent code already includes them. The EOB often shows allowed amounts for each unbundled component, but the patient ends up with line items that shouldn't have been there. Deep dive: [what is unbundling on a hospital bill](/blog/hospital-bill-unbundling).

**Charges contradicted by the bill itself.** A charge for a service the bill's own documentation doesn't support — a trauma activation on a walk-in patient, an inpatient-level code on an observation stay, an out-of-network read at an in-network facility. The internal contradiction is the error.

A related category that isn't engine-detected but often surfaces at the bill-vs-EOB intersection: **balance billing under the No Surprises Act.** If your hospital was in-network but an ancillary provider (anesthesia, radiology, pathology, ED physician) was out-of-network, the EOB will show the out-of-network rate and your bill will show the difference. You generally cannot be balance-billed for that difference. [The No Surprises Act explained](/blog/no-surprises-act-explained) walks through the protected scenarios.

## How to dispute once you've confirmed a real error

Disputes don't go anywhere without specific documentation. Once the triage and audit identify a real error, the dispute letter has to cite the specific line item, the specific code, the specific federal rule (where applicable), and the specific amount. The full template is in [the hospital bill dispute letter template](/blog/hospital-bill-dispute-letter-template). Structural rules: one letter per disputed line item or one letter listing each separately; certified mail with return receipt; cite the applicable federal rule (HIPAA Right of Access for itemized records, the No Surprises Act for balance billing, CPT/NCCI for unbundling); request a corrected itemized bill in writing; get the response in writing.

Hospital billing departments process hundreds of dispute letters a week. The ones written with specific evidence get resolved. The ones that say "this bill is too high" get round-filed. Specificity is the entire game.

### What's not worth fighting

Confidence is your most valuable asset in a dispute letter. Overreaching weakens the parts that are airtight. Three things on a hospital bill look like errors but generally aren't:

- **The chargemaster price being high.** A $4,180 ED visit at 99284 is steep, but it's legal. The price is a negotiation lever, not a dispute lever.
- **The contractual adjustment being smaller than you expected.** That's between the hospital and the insurer; it reflects the contract they have.
- **A facility fee you didn't expect for an outpatient clinic visit.** Most facility fees are technically legal under Hospital Outpatient Prospective Payment System rules. They may be infuriating; they are rarely billing errors.

These are negotiation territory — charity care under IRS Section 501(r)(4), the Amounts Generally Billed cap under 501(r)(5), prompt-pay discounts, payment plans. The full sequence is in [how to negotiate a hospital bill](/blog/how-to-negotiate-a-hospital-bill).

## Frequently asked questions

<details>
<summary>Is the EOB the bill?</summary>

No. The EOB is your insurer's record of how they processed a claim from the hospital. The hospital bill is the hospital's request for payment. The phrase "this is not a bill" is printed on every EOB for that reason. They use different math (chargemaster vs. allowed amount) and arrive at different totals.
</details>

<details>
<summary>My EOB says I owe $1,800 and my hospital bill says I owe $14,000. Which one is right?</summary>

The EOB usually is — assuming the EOB shows the claim as fully processed ("paid" status). If the hospital bill was issued before insurance finished processing, the bill is showing the chargemaster total without any adjustment. Wait for the EOB to post fully, then ask the hospital to re-issue a bill that reflects the contractual adjustment and the insurance payment.
</details>

<details>
<summary>The hospital says I owe more than my EOB says. Is that legal?</summary>

It can be, in narrow situations: if you have a deductible you haven't met, the hospital bill may include the unmet deductible amount. If services were performed by an out-of-network provider at an in-network facility, balance billing for the difference is generally prohibited under the No Surprises Act. If neither situation applies and the bill still exceeds the EOB's patient-responsibility column, the bill is likely incorrect.
</details>

<details>
<summary>What if a charge on the bill doesn't appear on any EOB?</summary>

Either the charge wasn't submitted to insurance, was submitted under a different claim with its own EOB, or was billed in error. Ask the hospital in writing to identify the claim number for that charge and provide the matching EOB. If they can't, the charge is a candidate for dispute.
</details>

<details>
<summary>Can I dispute the EOB itself?</summary>

You can appeal the insurer's processing of a claim — that's an insurance appeal, not a hospital dispute. Hospital bill disputes go to the hospital. Insurance appeals go to the insurer. They are two different processes that sometimes need to run in parallel.
</details>

<details>
<summary>How long do I have to act?</summary>

Insurance appeal deadlines vary — most plans require appeals within 180 days of the EOB date. Hospital bill disputes need to be initiated before the bill goes to collections, typically 90–180 days after the first bill, with federal rules requiring at least 120 days before extraordinary collection actions. While a Financial Assistance Policy application is under review, collection activity must be suspended.
</details>

<details>
<summary>Should I pay the bill while I dispute it?</summary>

You don't have to. Send the dispute letter certified mail, keep the receipt, pay what's undisputed, and let the disputed portion sit. Hospitals are generally not permitted to send a disputed bill to collections while it's under active review.
</details>

<details>
<summary>Does TallyMD audit the EOB too?</summary>

The $39 audit reads your itemized hospital bill against four engine-detected error categories: duplicate line items, math discrepancies, suspected unbundling, and charges contradicted by the bill itself. Where charges don't appear on any EOB or where balance-billed amounts may exceed No Surprises Act limits, the audit surfaces those for the patient to confirm against their EOB. The bill is the audit input; the EOB is the cross-check.
</details>

If the triage confirmed the bill is correct, the next step is the affordability sequence — charity care, the AGB rule, prompt-pay discounts, payment plans — none of which depend on the bill being wrong. If the triage didn't give a clean answer either way, the cost of running [TallyMD's $39 audit](/hospital-bill-audit) on a $14,000 hospital bill is the cheapest paragraph in the entire dispute. **$39 flat. 60 seconds. Full refund within 14 days — including if we find nothing worth disputing.**

[Audit your hospital bill at tallymd.com →](/hospital-bill-audit)

## Related reading

- [The 4 real errors on your hospital bill](/blog/hospital-bill-errors) — the engine framework this triage routes into
- [How to read an itemized hospital bill](/blog/how-to-read-an-itemized-hospital-bill) — the column decoder used in the math check
- [How to find duplicate charges on your hospital bill](/blog/how-to-find-duplicate-charges-on-hospital-bill) — the most common real error after the triage clears
- [What is unbundling on a hospital bill](/blog/hospital-bill-unbundling) — when the EOB shows allowed amounts that shouldn't have been there
- [The No Surprises Act explained](/blog/no-surprises-act-explained) — when the bill includes a balance bill the EOB shouldn't have produced
- [Hospital bill dispute letter template](/blog/hospital-bill-dispute-letter-template) — exact wording once you've confirmed a real error
- [How to negotiate a hospital bill you can't afford](/blog/how-to-negotiate-a-hospital-bill) — what to do with the patient-responsibility balance that survives the audit
- [Bill of the Month: a $21,485 ER bill, audited line by line](/blog/bill-of-the-month-may-2026) — the same framework worked through end-to-end

---

*This article is for informational purposes only and does not constitute legal, medical, or financial advice. Federal and state laws vary. Insurance plan terms vary. Consult a licensed patient advocate or attorney for advice specific to your situation. Last reviewed against CMS Medical Bill Rights guidance, 45 CFR § 164.524 (HIPAA Right of Access), and the No Surprises Act on May 20, 2026.*
