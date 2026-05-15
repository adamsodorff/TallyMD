---
title: "How to Read an Itemized Hospital Bill: 5 Columns to Check"
description: "Hospitals don't send the itemized bill by default. Here's how to request it, decode the 9 columns, and catch the 5 things that actually count as errors."
slug: how-to-read-an-itemized-hospital-bill
date: 2026-05-13
readTime: "12 min read"
author: "Adam Sodorff"
---

**Last reviewed:** May 13, 2026 · **Reviewed against:** 45 CFR § 164.524 (HIPAA Right of Access), the CMS National Correct Coding Initiative Policy Manual (2026 edition), the CMS National Uniform Billing Committee UB-04 specifications, the No Surprises Act, and the Hospital Price Transparency final rule effective January 1, 2026.

A hospital bill is not a receipt. It's a stack of four-digit codes, five-character codes, two-character codes, and dollar amounts arranged in a grid that almost nobody outside hospital billing has been taught to read. So patients glance at the bottom number, sigh, and pay.

That works out exactly how the system expects it to.

Once you can read the grid, the bill stops being a wall of numbers and turns into something you can audit. About one in four Medicare claims at a single large nonprofit hospital was flagged as out of compliance in a [February 2026 HHS-OIG audit of Sarasota Memorial Hospital](https://oig.hhs.gov/reports/all/2026/sarasota-memorial-hospital-received-at-least-121-million-in-medicare-overpayments/) — and Medicare claims are the carefully-audited ones. Commercial bills are messier.

This post walks through what's actually on the page in front of you. The standard institutional bill (the UB-04) has nine columns. Five of them carry real information about whether the bill is right. The other four are noise. Most patients spend their dispute energy on the four. The hospitals know that.

> **Don't want to learn the column system yourself?** [TallyMD runs the same column-by-column audit in 60 seconds for $39 flat](/hospital-bill-audit) — refundable in the first 14 days if we don't find anything worth disputing. Files deleted after the audit.

## Quick answer: how to read an itemized hospital bill

Your itemized hospital bill (form UB-04 for hospital services) has nine standard columns. Only five carry information you can use to catch overcharges: **revenue code, CPT/HCPCS code, modifier, units, and charge.** The other four — description, account/encounter number, date of service alone, and contractual adjustment — are noise that distract patients into bad disputes. To get the itemized bill, you have to request it in writing; under [HIPAA, 45 CFR § 164.524](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.524), billing records are part of the designated record set and the hospital has 30 days to provide them, with no per-page fee for electronic copies.

## The bill they sent you is not the bill you need

The piece of paper hospitals mail first is a **summary statement**. It has a date, a balance, maybe a few category subtotals ("ER services: $4,180; pharmacy: $35; supplies: $560"), and a "please pay" line.

You cannot audit a summary statement. There is nothing to audit. It's the bill version of "trust me."

The bill you actually need is the **itemized bill** — every individual code, every modifier, every unit, every charge, on one document. For institutional services, that's a UB-04 (also called CMS-1450). For professional services (the ED physician's separate charge, the radiologist's read, the surgeon's fee), that's a CMS-1500. Most hospital visits generate both.

Hospitals will not send you these unless you ask in writing. The summary statement is the default.

### How to get your itemized hospital bill

Under [HIPAA, 45 CFR § 164.524](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.524), every patient has a **right of access** to records in the "designated record set" of any HIPAA-covered entity. The designated record set explicitly includes **billing and payment records** alongside medical records. The hospital has to act on a written request within **30 calendar days**, and the only fee they can charge is the actual labor for copying, supplies, and postage — they cannot charge per-page fees for electronic copies and they cannot charge any retrieval or "administrative" fee.

The request itself is short. Three paragraphs handle it.

> I am requesting access to my designated record set under 45 CFR § 164.524 for date of service [date]. Please send me:
>
> (1) A fully itemized statement (UB-04 or equivalent) for all institutional charges, including every revenue code, CPT/HCPCS code, modifier, unit count, and individual charge as billed.
>
> (2) The corresponding professional-fee bills (CMS-1500 or equivalent) for every billing provider attached to the encounter.
>
> Please deliver electronically by [email] within the 30 days allowed by the regulation. If the hospital intends to charge a fee, please send a written itemized statement of the labor and supplies fee in advance, as no per-page or retrieval fee is permitted for electronic delivery.

Send it by email or certified mail. Keep the date you sent it. If 30 days pass without a substantive response, the next step is a complaint to the HHS Office for Civil Rights at [hhs.gov/ocr](https://www.hhs.gov/ocr). HIPAA right-of-access enforcement has been one of OCR's most active patient-facing enforcement lanes since 2019; hospitals know it.

If the hospital sends back a "summary" that lacks codes, push back. The right of access is to the actual billing record, not a marketing-friendly version of it.

### EOB vs. itemized hospital bill: what each one does

These are the two documents you need side by side to audit a bill, and they are not interchangeable. The single most common confusion I see is patients paying their EOB instead of their bill, or paying their bill without checking it against their EOB.

**The Explanation of Benefits (EOB)** comes from your insurance company. It is *not a bill*. It's a statement showing how the insurer processed the claim. For each service, it lists: the charge the hospital submitted, the "allowed amount" the insurer agreed to under its contract with the hospital, the amount the insurer paid, and the amount you're expected to owe (your deductible, coinsurance, and copay). Many EOBs say "this is not a bill" across the top in large letters. People still pay them.

**The itemized hospital bill** comes from the hospital. It lists every individual charge as billed. It includes codes and modifiers the EOB usually does not show. It tells you *what* the hospital is charging you for, line by line, while the EOB tells you *how* the insurer adjudicated those charges as a bundle.

The two have to reconcile. If they don't, something is wrong on one of them.

Three reconciliation checks are worth running before you do anything else:

1. **Total charges on the itemized bill must equal total charges on the EOB.** This is the simplest check. If the hospital is telling the insurer one number and you another, that's a documented discrepancy.
2. **Patient responsibility on the bill must equal patient responsibility on the EOB.** If the EOB says you owe $1,200 and the hospital is billing you $3,400, the gap is potentially balance billing — illegal in many situations under the [No Surprises Act](/blog/no-surprises-act-explained).
3. **The "allowed amount" on the EOB minus the insurance payment equals your true cost-share.** The hospital's chargemaster price is irrelevant to what you owe if the service is in-network — your share is calculated off the allowed amount, not off the chargemaster.

If you don't have the EOB, request it from your insurer by logging into their member portal or calling member services. They are required to provide it under ERISA and the ACA.

## The 9 columns on an itemized hospital bill

Here's the standard anatomy of a UB-04 line item. Different hospitals format it slightly differently — some merge columns, some add internal coding columns the patient doesn't need — but the nine fields below are what every itemized bill is built around.

| # | Column | What it says | Catches errors? |
| --- | --- | --- | --- |
| 1 | **Revenue code** | The 4-digit category code (ER, pharmacy, OR, etc.) | Yes |
| 2 | **CPT / HCPCS code** | The 5-character procedure or supply code | Yes |
| 3 | **Modifier** | The 2-character suffix that changes what the code means | Yes |
| 4 | **Units / quantity** | How many of this code on this date | Yes |
| 5 | **Total charge** | The chargemaster price (sometimes shown as unit × rate) | Yes |
| 6 | Description | Plain-English text label | No (mostly noise) |
| 7 | Account / encounter number | Administrative ID for the visit | No |
| 8 | Date of service (alone) | The date the charge applied to | No (only matters in combination) |
| 9 | Contractual adjustment | The discount the insurer already negotiated | No |

The five that catch errors are below. The four that don't are after them. Audit the first set. Stop looking at the second set.

### The 5 columns that catch overcharges

### 1. Revenue code (the 4-digit code)

This is the four-digit code in the first column, set by the [National Uniform Billing Committee (NUBC)](https://www.nubc.org/). It tells you the *category* of charge — what kind of department or service the hospital is billing for. The CPT/HCPCS code that comes after it tells you the specific procedure.

A short glossary of the revenue codes you'll see most often:

| Rev | What it means |
| --- | --- |
| 0250 | Pharmacy (general) |
| 0270 | Medical/surgical supplies |
| 0300 | Laboratory (general) |
| 0320 | Radiology (diagnostic) |
| 0351 | CT scan |
| 0352 | CT scan, head |
| 0360 | Operating room services |
| 0370 | Anesthesia |
| 0450 | Emergency room (general) |
| 0510 | Clinic, outpatient |
| 0636 | Drugs requiring detailed coding |
| 0681 | Trauma response, Level I |
| 0682 | Trauma response, Level II |
| 0683 | Trauma response, Level III |
| 0684 | Trauma response, Level IV |
| 0710 | Recovery room |
| 0762 | Observation services |

Why this column matters: revenue codes flag categories that have category-specific rules. A revenue code 0683 line item (trauma response) carries the entire federal compliance framework I covered in [Trauma Activation Fee: How to Dispute a Massive ER Charge](/blog/trauma-activation-fee-dispute) — and a [September 2025 OIG audit](https://oig.hhs.gov/reports/all/2025/hospitals-charged-cms-for-trauma-team-activations-that-did-not-comply-with-federal-requirements/) found 77% of Medicare trauma activation claims didn't meet those requirements. A revenue code 0270 line item (supplies) stacked alongside a procedure code that bundles supplies is the textbook unbundling pattern from [What Is Unbundling on a Hospital Bill](/blog/hospital-bill-unbundling). A revenue code 0762 (observation) when you thought you were admitted as inpatient can change your insurance coverage entirely.

The revenue code is the column that tells you which audit lane a line item belongs in.

### 2. CPT / HCPCS code (the 5-character procedure code)

CPT codes (Current Procedural Terminology, maintained by the AMA) and HCPCS codes (Healthcare Common Procedure Coding System, maintained by CMS) are the standardized labels for every billable service. CPT covers procedures and physician services; HCPCS Level II covers supplies, drugs, and equipment that CPT doesn't.

You don't need to memorize them. You need to know how to read them off the bill and look them up. The AMA's free public CPT search at [ama-assn.org](https://www.ama-assn.org/practice-management/cpt) allows up to five lookups per day. For HCPCS, the CMS Alpha-Numeric HCPCS file is searchable at [cms.gov](https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system).

What to look for in this column:

- **The same CPT code twice on the same date.** Pull the modifier (next column) before you call it a duplicate — but the same code, same modifier, same date, same charge is the textbook duplicate from the [4 real errors framework](/blog/hospital-bill-errors).
- **Bundled-procedure codes alongside supply codes for items the procedure already includes.** This is unbundling — see [What Is Unbundling on a Hospital Bill](/blog/hospital-bill-unbundling) for the deep-dive.
- **Procedure codes that don't match what was actually done.** A CPT 99285 (high-complexity ER visit) for someone who got a Band-Aid and an ibuprofen is upcoding. Cross-check the code against your medical record.

### 3. Modifier (the 2-character suffix)

This is where most patients miss real errors because nobody ever explained what the dashes after the CPT code mean. Modifiers tell the billing system that the code in front of them needs to be interpreted differently — different provider, different side of the body, different professional/technical split, different timing.

The modifiers worth knowing on a hospital bill:

| Modifier | What it means | Why it matters |
| --- | --- | --- |
| -25 | Significant, separately identifiable E&M on the same day as a procedure | The ED upcoding lever — the OIG has an active Work Plan (W-00-24-35877) auditing whether documentation supports modifier 25 in the ED |
| -26 | Professional component (the doctor reading/interpreting) | One half of an imaging code |
| -TC | Technical component (the equipment/staff) | The other half — a -26 and -TC for the same code on the same date is NOT a duplicate |
| -59 | Distinct procedural service | The unbundling-bypass modifier — used to override NCCI edits; OIG flags routine misuse |
| -XE / -XS / -XU / -XP | "Subsets" of -59 with more specific reasons | The cleaner modifiers CMS introduced to replace the catch-all -59; same NCCI-bypass concern |
| -76 | Repeat procedure, same provider, same date | Why a code might legitimately appear twice |
| -77 | Repeat procedure, different provider, same date | The modifier a real second-radiologist over-read uses |
| -RT / -LT | Right side / left side | Why a bilateral procedure code appears twice |
| -50 | Bilateral procedure (one code, both sides) | Replacement for two -RT/-LT lines on some procedures |
| -GA | Waiver of liability on file (ABN signed) | Patient was told the service might not be covered |

Modifier-25 deserves a closer look because it's the most common ED upcoding mechanism. When an ER bills a procedure (laceration repair, fracture reduction, lumbar puncture) and also bills a separate E&M (evaluation and management) visit code with modifier -25, the modifier is claiming that the E&M was substantial enough to bill on top of the procedure. The OIG ED E&M Work Plan ([W-00-24-35877](https://oig.hhs.gov/reports/work-plan/browse-work-plan-projects/w-00-24-35877/)) is auditing whether the documentation supports it. If your chart shows the E&M visit was entirely focused on the same problem the procedure addressed, modifier -25 is questionable.

The single biggest mistake patients make in this column: calling a code that appears twice a "duplicate" without checking the modifier. A CPT 76700-26 and a CPT 76700-TC on the same date is one ultrasound billed in two parts (the radiologist's read and the equipment). That's normal. A CPT 76700-26 billed twice with the same modifier on the same date with the same charge is the duplicate.

### 4. Units / quantity

How many of that code, that modifier, on that date. For a single procedure this is almost always 1. For supplies, drugs, and time-based codes (anesthesia minutes, observation hours, hospital bed-days), it can be larger.

The reason this column matters: CMS publishes [Medically Unlikely Edits (MUEs)](https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-medicare-ncci-edits/ncci-medicare/medically-unlikely-edits) — caps on the number of units per code per day that are clinically plausible. The MUE for most procedure codes is 1. For some supplies, it's higher. For some drugs, it depends on dose. The full MUE table is public and downloadable.

What to flag: any line item where the units column seems clinically implausible for what you went in for. The pattern shows up most often on inpatient bills with supply charges. An [October 2025 OIG audit](https://oig.hhs.gov/reports/all/2025/medicare-improperly-paid-suppliers-227-million-over-7-years-for-durable-medical-equipment-prosthetics-orthotics-and-supplies-provided-to-enrollees-during-inpatient-stays/) found Medicare paid suppliers $22.7 million over seven years for durable medical equipment provided during inpatient stays — equipment that should have been bundled into the hospital's DRG payment but was billed separately to the patient and Medicare both. Patients were charged up to $5.9 million in deductibles and coinsurance for items the hospital had already been paid to provide.

If you see units of 8 saline bags on a single 4-hour ED visit, flag it. If you see 15 sets of gloves on a 90-minute encounter, flag it. The MUE is your tool.

### 5. Total charge

The chargemaster price for the line. Either shown as a single total, or as units × rate.

This column matters less than patients think and more than patients think — both at once.

**It matters less because high prices are not errors.** A $50 saline bag is not a billing error. A $20 Tylenol is not a billing error. The hospital is allowed to set its chargemaster at any number it wants. The median U.S. hospital bills at roughly 350% of Medicare allowable; the 90th percentile bills at 660%. Outrageous, but legal. Patients who put "the price is too high" in a dispute letter get round-filed. This is covered in the "what's NOT an error" section of [The 4 Real Errors on Your Hospital Bill](/blog/hospital-bill-errors).

**It matters more because the chargemaster is now public.** Under the [Hospital Price Transparency rule](https://www.cms.gov/hospital-price-transparency) (45 CFR Part 180), every hospital must publish a machine-readable file listing the chargemaster, the median allowed amounts by payer, and the cash/self-pay rate for every shoppable service. The 2026 OPPS final rule expanded the requirements to include median allowed amounts with 10th and 90th percentile ranges, effective January 1, 2026 (with enforcement delayed to April 1). What that means in practice: you can now find the hospital's own published self-pay rate for the same CPT code on the same hospital's website. If the cash/self-pay rate the hospital publishes is meaningfully lower than what you're being billed as an insured patient, that's leverage — see [How to Negotiate a Hospital Bill](/blog/how-to-negotiate-a-hospital-bill) for how to use it.

The charge column is not a dispute lever on its own. It's the input to a negotiation lever once you've compared it against the hospital's own published rates.

> **Five columns × every line item on a 4-page ED bill** is what makes auditing slow by hand — 20-25 hours, in my experience, the first time you do it. [TallyMD does the same five-column audit in 60 seconds for $39](/hospital-bill-audit). Refundable if we don't find anything worth disputing.

### The 4 columns that DON'T catch overcharges

These exist on the bill. Patients spend hours on them. Hospitals don't lose sleep over the disputes that come back referencing only these.

### 1. The description column

The plain-English text next to each code. "ED visit, high complexity." "Procedure tray, casting." "IV start kit." "Comprehensive metabolic panel."

The description is unreliable. The CPT/HCPCS code is what bills, not the description, and the description text is sometimes wrong, sometimes vague, sometimes auto-generated by the hospital's billing software in ways that don't match what was actually done.

The test for whether a line item is disputable is whether the *code* violates a rule — whether NCCI bundles it, whether a modifier is required and missing, whether the units exceed an MUE. The description sounding redundant ("procedure tray for the casting procedure I'm already being charged for") is not a dispute on its own; the test is whether the codes (A4570 + 29075) trigger an NCCI Column 1 / Column 2 edit.

Spend your time on the codes. Treat the description as a hint at best.

### 2. Account / encounter number

The hospital's internal ID for the visit. Wrong account number is a clerical correction, not a billing error. If the account number is wrong, the medical record might be attached to the wrong patient — which is a different problem, and one to surface immediately. But it is not a dispute that comes off the bottom line.

### 3. Date of service (alone)

Date of service is meaningful in combination with the code and modifier (same code + same modifier + same date = duplicate flag). On its own, a date is not a dispute. "I wasn't there at 3am" doesn't matter if the line is a 24-hour bed-day or a continuous-monitoring code; "they billed me for a date I wasn't there at all" matters but is a much rarer and more obvious error than the patterns the audit framework catches.

### 4. Contractual adjustment

The negative line near the bottom showing the discount the insurance company already negotiated. Patients see a $4,200 charge with a −$3,100 contractual adjustment and feel like the −$3,100 is a clue, a savings, a thing they can claim. It isn't. It is the already-applied result of the contract between the hospital and the insurer. It happens automatically. There is nothing to dispute about it and nothing to negotiate against it. It's how the system works.

The exception: in-network patients sometimes find that the contractual adjustment on the bill is *smaller* than the contractual adjustment on their EOB. That's a real discrepancy and it falls under balance billing (see the [No Surprises Act explainer](/blog/no-surprises-act-explained) and the balance-billing section of the [4 real errors](/blog/hospital-bill-errors)). But it's caught by reconciling against the EOB, not by staring at the contractual adjustment line alone.

### A decoded mini-example

Here are four line items from a hypothetical ED bill, and what each column tells you.

| Rev | CPT/HCPCS | Mod | Units | Charge | Description |
| --- | --- | --- | --- | --- | --- |
| 0450 | 99285 | -25 | 1 | $4,180 | ED visit, high complexity |
| 0351 | 70450 | -26 | 1 | $195 | CT head, professional read |
| 0351 | 70450 | -26 | 1 | $195 | CT head, professional read |
| 0270 | A4570 | — | 1 | $85 | Procedure tray, casting |

Reading column by column:

- **Line 1** — Revenue 0450 = ER. CPT 99285 with modifier -25 = high-complexity ED visit billed alongside a separate procedure. The audit question: does the chart support an E&M evaluation substantial enough to justify modifier -25 on top of the procedure? OIG Work Plan W-00-24-35877 is actively scrutinizing this pattern.
- **Lines 2 and 3** — Same code, same modifier (-26 professional component), same date, same $195 charge. Classic duplicate. No clinical reason to read one head CT twice; a real second-opinion read would carry modifier -77, not a repeated -26. This is the most basic of the [4 real errors](/blog/hospital-bill-errors).
- **Line 4** — Revenue 0270 (supplies). HCPCS A4570 (the cast tray) on a bill that elsewhere has CPT 29075 (cast application). Per NCCI bundling rules, the tray is included in the cast application code. Classic [unbundling](/blog/hospital-bill-unbundling).

Four line items. Three audit flags. The whole point of reading the bill column by column is that the patterns become visible.

## What to do once you've read the bill

Reading the bill is step one. The actual dispute process lives in the rest of the cluster — there's no reason to rewrite it here.

Once you've decoded your itemized bill against the five columns above and flagged the patterns you find:

1. **Cross-check against the four documented error categories** in [The 4 Real Errors on Your Hospital Bill](/blog/hospital-bill-errors) — duplicate line items, math discrepancies, suspected unbundling, contradictory evidence on the bill — and confirm the flags fit one of those categories. Anything that doesn't fit is a price complaint, not a billing error. Balance billing under the No Surprises Act is an adjacent issue checked separately against the EOB.
2. **Write the dispute letter.** [Hospital Bill Dispute Letter Template](/blog/hospital-bill-dispute-letter-template) has the copy-and-paste structure. Each flagged line item gets its own paragraph: revenue code, CPT/HCPCS, modifier, units, charge, what's wrong, what rule it violates.
3. **If the bill is large and the corrections didn't zero it out,** work the negotiation playbook in [How to Negotiate a Hospital Bill You Can't Afford](/blog/how-to-negotiate-a-hospital-bill) — charity care, the AGB rule, prompt-pay discounts, payment plans.
4. **If anything in the bill involved emergency care or an out-of-network ancillary provider at an in-network facility,** read the [No Surprises Act Explained](/blog/no-surprises-act-explained) post and add the NSA-specific language to your dispute.
5. **For a real-world audit walked end-to-end,** the [May 2026 Bill of the Month](/blog/bill-of-the-month-may-2026) shows the columns above applied to a $21,485 ER bill that ended up $9,440 lower.

## Frequently asked questions

**What's the difference between an itemized bill and the bill the hospital mailed me?**
The bill the hospital mailed is almost always a **summary statement** — a balance, maybe a few category totals, and a "please pay" line. The itemized bill is the line-by-line document with every revenue code, CPT/HCPCS code, modifier, unit count, and charge. You cannot audit a summary statement, because there are no codes on it to check. You have to request the itemized bill in writing under your HIPAA right of access (45 CFR § 164.524) — the hospital has 30 days and cannot charge a per-page fee for electronic copies.

**Is the itemized bill really free?**
Yes. Under HIPAA, your designated record set — which includes billing records — is yours by right. The hospital can charge a reasonable labor-and-supplies fee for paper copies but cannot charge per-page fees for electronic delivery, and cannot charge retrieval or administrative fees at all. If they refuse or charge a "search" fee, file a complaint with the HHS Office for Civil Rights.

**What's the difference between a CPT code and a HCPCS code?**
CPT codes (maintained by the AMA) cover procedures and physician services. HCPCS Level II codes (maintained by CMS) cover supplies, drugs, durable equipment, and ambulance services that CPT doesn't. Both appear on the same itemized bill. CPT codes are 5 digits; HCPCS Level II codes start with a letter (A, J, G, etc.).

**Why does the same CPT code appear twice on my bill?**
Check the modifier column before calling it a duplicate. CPT 76700 with modifier -26 (the radiologist's read) plus CPT 76700 with modifier -TC (the equipment) on the same date is one ultrasound billed in two parts — that's normal. CPT 76700 with modifier -26 billed twice on the same date with the same charge is the duplicate. Same code, same modifier, same date, same charge, no clinical reason = duplicate.

**What if the hospital sends a "summary" itemization without codes?**
That doesn't satisfy your HIPAA right of access. The right is to your designated record set, which is the actual billing record, not a marketing-friendly version of it. Send a follow-up specifically requesting the UB-04 (institutional) and CMS-1500 (professional) forms with all revenue codes, CPT/HCPCS codes, modifiers, and unit counts as billed. If they still refuse, the next step is an OCR complaint at [hhs.gov/ocr](https://www.hhs.gov/ocr).

**Should I dispute charges I think are too expensive?**
No. High prices are not billing errors. The median U.S. hospital bills at roughly 350% of Medicare allowable, and that is legal. A $50 saline bag and a $20 Tylenol are not disputable as errors — they are negotiable through charity care, prompt-pay discounts, and the AGB rule, which is a different track entirely. See [How to Negotiate a Hospital Bill You Can't Afford](/blog/how-to-negotiate-a-hospital-bill). Mixing price complaints into a billing-error dispute is the fastest way to get the dispute round-filed.

## Where TallyMD fits in

Reading an itemized hospital bill yourself takes 2–4 hours per bill the first time. You have to learn the revenue code list, look up every CPT code, decode the modifiers, check the units against MUEs, and reconcile against the EOB. After your second or third bill it gets faster, but the first one is a project.

I built **TallyMD** to do that in 60 seconds. Upload the itemized bill — UB-04, CMS-1500, or hospital-formatted PDF — and the system parses every line into the nine columns above, runs each row against the four documented error categories from [The 4 Real Errors on Your Hospital Bill](/blog/hospital-bill-errors), and flags the patterns above as either disputable errors or noise. You get a dispute letter ready to send the same day. **$39 flat, refundable within 14 days if we don't find anything worth disputing. Files deleted after the audit.**

[**Audit your hospital bill in 60 seconds for $39 →**](/hospital-bill-audit)

## Related reading

- [The 4 real errors on your hospital bill](/blog/hospital-bill-errors) — the framework the columns above are auditing against
- [How to find duplicate charges on your hospital bill](/blog/how-to-find-duplicate-charges-on-hospital-bill) — the five-condition duplicate test applied to the modifier column above
- [Hospital bill dispute letter template](/blog/hospital-bill-dispute-letter-template) — what to write once you've flagged a line
- [What is unbundling on a hospital bill](/blog/hospital-bill-unbundling) — the column-3 modifier and column-1 revenue code pattern, deep-dived
- [Trauma activation fee: how to dispute a massive ER charge](/blog/trauma-activation-fee-dispute) — what to do when you see revenue code 0681–0684
- [The No Surprises Act explained](/blog/no-surprises-act-explained) — when the EOB-vs-bill reconciliation reveals a balance bill
- [How to negotiate a hospital bill you can't afford](/blog/how-to-negotiate-a-hospital-bill) — what to do with whatever balance survives the audit
- [Bill of the Month: a $21,485 ER bill audited line by line](/blog/bill-of-the-month-may-2026) — the columns above applied to a real composite case

---

*This post is general information, not legal, medical, or financial advice. Hospital billing rules vary by state, insurer, and situation. The federal citations referenced here — 45 CFR § 164.524, 45 CFR Part 180, the NCCI Policy Manual, OIG reports A-01-23-00500 and W-00-24-35877 — are current as of the last-reviewed date above. For complex cases involving large balances, active collections, or litigation, consult a healthcare attorney or licensed patient advocate in your state.*
