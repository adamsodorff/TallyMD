---
title: "Anesthesia Bill Audit: Catch Time-Unit Errors (CPT 00100–01999)"
description: "Anesthesia is the second-biggest line on most surgery bills. Here's how time units work, where overcharges hide, and how to dispute one line by line."
slug: anesthesia-bill-audit
date: 2026-05-18
readTime: "13 min read"
author: "Adam Sodorff"
---

**Last reviewed:** May 18, 2026 · **Reviewed against:** the American Society of Anesthesiologists (ASA) Relative Value Guide (2026 edition), the CMS Medicare Claims Processing Manual, Pub. 100-04, Chapter 12 §50 (Payment for Anesthesia Services), the ASA "Anesthesia Payment Basics" series, the AMA CPT Codebook 2026 (codes 00100–01999), the CMS National Correct Coding Initiative (NCCI) Policy Manual (2026 edition), the No Surprises Act (Public Law 116-260, Division BB), and 45 CFR § 164.524 (HIPAA Right of Access).

The anesthesia charge on a typical surgical bill is one of two things. It's either the line patients glance at — somewhere between $1,500 and $8,000 — and assume must be right, because the hospital said the surgeon was the headline expense. Or it's the line they fixate on, because it doesn't make sense that being unconscious for two hours costs more than the surgeon's fee.

Both reactions miss the math. The anesthesia line on a hospital bill is one of the most formula-driven, auditable charges on the entire statement. Unlike a facility room rate or an OR minute charge, anesthesia billing follows a strict published rubric: a base unit value tied to the CPT code, plus time units measured by the anesthesia record, plus modifier units, multiplied by a geographic conversion factor. Every variable in that equation is documented. If the bill doesn't match the record, the discrepancy is provable.

That's the good news. The bad news is that most patients never see the anesthesia record, never check the math, and never know that anesthesia billing has been one of the most consistently flagged areas in federal payment audits for over a decade. The result: surgical bills carrying anesthesia line items inflated by hundreds to thousands of dollars, paid in full because the patient didn't have the rubric.

> **Don't want to learn the rubric yourself?** [TallyMD's $39 audit](/hospital-bill-audit) reads every line on your itemized bill in 60 seconds, flags anesthesia time-unit math that doesn't reconcile with the documented start and stop times, checks for missing concurrency modifiers on the bill, and drafts the dispute letter. Refundable within 14 days, including if we find nothing worth disputing. Files deleted after the audit.

## Quick answer: what counts as an anesthesia overcharge?

An anesthesia overcharge is any line item where the billed dollar amount doesn't reconcile with the standard anesthesia formula applied to the actual documentation in the anesthesia record. The formula isn't a hospital secret — it's published by the [American Society of Anesthesiologists](https://www.asahq.org/quality-and-practice-management/managing-your-practice/timely-topics-in-payment-and-practice-management/anesthesia-payment-basics-series-3-payment-conversion-factors-modifiers) and reiterated by CMS in the Medicare Claims Processing Manual:

**(Base Units + Time Units + Modifier Units) × Conversion Factor = Anesthesia Charge**

The base unit value is fixed by the CPT code (`00100`–`01999`). The time units are calculated from the anesthesia record's start and stop times. The modifier units adjust for physical status, age, and supervision arrangements. The conversion factor is a dollar amount per unit that varies by geography and payer. Every variable except the conversion factor is something you can verify against the chart. When the billed amount doesn't match the formula, you have a documented anesthesia bill discrepancy that's eligible for dispute.

## How anesthesia billing actually works (the formula, with a worked example)

Anesthesia billing is the only major hospital line item that uses a time-times-rate calculation visible to the patient. Surgery is paid per CPT. Imaging is paid per study. Lab work is paid per test. Anesthesia is paid per minute, packaged into 15-minute time units, on top of a procedure-specific base value. Here is the formula broken into its four variables.

### 1. Base units (per CPT 00100–01999)

Every anesthesia CPT code has a fixed base unit value published by the ASA in the Relative Value Guide. The base unit is the same regardless of how long the surgery took. It compensates the anesthesiologist for the pre-op evaluation, the induction, the room setup, and the immediate post-op handoff. Examples from the published ASA values:

| CPT code | Procedure | Base units |
|---|---|---|
| `00300` | Anesthesia for all procedures on the integumentary system of head/neck (above clavicle) | 5 |
| `00400` | Anesthesia for procedures on the extremities, anterior trunk, and perineum | 3 |
| `00540` | Anesthesia for intrathoracic procedures (lung, mediastinum) | 12 |
| `00790` | Anesthesia for intraperitoneal procedures in upper abdomen | 7 |
| `00840` | Anesthesia for intraperitoneal procedures in lower abdomen | 6 |
| `00860` | Anesthesia for kidney/ureter procedures | 6 |
| `00942` | Anesthesia for vaginal procedures | 4 |
| `01402` | Anesthesia for total knee arthroplasty | 7 |
| `01967` | Neuraxial labor analgesia (epidural for vaginal delivery) | 5 |

The base unit number is published. It is not negotiable per case. If the bill claims `01402` was performed at 9 base units, that's a flat math discrepancy against the ASA's published value of 7.

### 2. Time units (the variable that drives most overcharges)

Time units are the minutes the anesthesiologist was personally attending to the patient, divided by 15 to get the count of 15-minute units. The clock starts when the anesthesiologist begins to prepare the patient for the procedure (per the CMS Medicare Claims Processing Manual Pub. 100-04, Ch. 12 §50, "Anesthesia time begins when the anesthesia practitioner begins to prepare the patient for anesthesia"). The clock stops when the patient is delivered to a post-anesthesia care unit and no longer under the personal attention of the anesthesiologist.

Two real numbers govern this:
- **Start time** — documented in the anesthesia record, often as "Anesthesia Start."
- **Stop time** — documented in the anesthesia record as "Anesthesia End" or equivalent.

The difference between those two, divided by 15, is the time-unit count that should appear on the bill. Some payers (notably Medicare) round to the nearest tenth of a unit; others round up to the next whole unit. Either way, the count is bounded by the documented times.

### 3. Modifier units (physical status and age add-ons)

The ASA Relative Value Guide allows additional units for higher-acuity patients, codified as Physical Status Modifiers `P1` through `P6`. The first two carry no additional units. `P3` (a patient with severe systemic disease) and `P4` (a patient with severe systemic disease that is a constant threat to life) add 1 and 2 units, respectively, when the payer recognizes them. Age modifiers (under 1 year or over 70) add 1 unit in many fee schedules. If `P3` or `P4` appears on the bill, the chart needs to document the underlying condition. If the chart says the patient was healthy and the bill claims `P4`, that's a charge contradicted by the bill itself.

### 4. The conversion factor (the dollar amount per unit)

The conversion factor (CF) is a per-unit dollar amount that varies by geography and payer. The Medicare CF in 2026 sits around $20–22 per unit, depending on locality. Commercial insurers typically pay $40–80 per unit. Self-pay and out-of-network rates can run $100 per unit or higher in metro areas. The CF is what it is — a per-unit price, not an error category on its own — but the CF is what magnifies every other variable. A 2-unit time inflation on a $80 CF is $160 of overcharge. The same 2-unit inflation on a $120 CF is $240. This is why time-unit verification is the highest-leverage check on the bill.

**Worked example.** A patient has a knee replacement (`01402`, 7 base units). The anesthesia record shows start at 09:00 and stop at 11:30, a documented 150 minutes (10 time units at 15 minutes each). The patient is `P2` (no modifier units). The commercial CF is $80.

- Formula: (7 + 10 + 0) × $80 = $1,360.

If the bill instead reads $1,840 with no modifier units claimed, work backward: $1,840 ÷ $80 = 23 total units, minus the 7 base units = 16 time units = 240 minutes billed. The anesthesia record says 150 minutes. The bill is claiming 90 minutes of anesthesia time that the record doesn't document. That's a math discrepancy worth $480.

## Where overcharges hide: the 5 line-item red flags

Most anesthesia overcharges fall into five recurring patterns. Each maps to one of [the 4 real errors on a hospital bill](/blog/hospital-bill-errors) that the [TallyMD audit](/hospital-bill-audit) is designed to catch.

### Red flag 1: Time-unit count exceeds the documented start-to-stop window

This is the single most common anesthesia overcharge. The bill claims 16 time units; the anesthesia record documents 150 minutes (10 units). The hospital may argue the extra units cover "pre-induction preparation" or "post-extubation monitoring," but per the CMS Medicare Claims Processing Manual, those activities are already included in anesthesia time as defined — the clock includes preparation. Adding additional units beyond the documented start-to-stop interval is a math discrepancy.

### Red flag 2: Base unit count higher than the published ASA value

If the bill claims 9 base units for `01402` (the ASA publishes 7), the line is contradicted by the published rubric. This usually happens when the biller maps the procedure to the wrong CPT — for example, billing a complex spinal anesthesia code base value when the actual procedure was a knee replacement. The fix is to cross-check the surgical procedure (from the operative report) against the anesthesia CPT (from the bill) and the base units (from the ASA RVG). If any of those three contradict the others, the line is disputable as a charge contradicted by the bill itself.

### Red flag 3: Monitoring services billed separately as line items

Per the [NCCI Policy Manual](https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits), routine anesthesia monitoring — pulse oximetry, ECG, capnography, non-invasive blood pressure, temperature — is bundled into the anesthesia code. It is not separately billable as additional line items on the same encounter. When you see line items for "pulse oximetry" or "ECG monitoring" or "capnography" alongside the main anesthesia charge for a routine case, the monitoring lines are suspected unbundling. Only when the monitoring is genuinely separate (arterial line placement billed as `36620`, central venous catheter placement billed as `36556`, transesophageal echocardiogram billed as `93312`) is a separate charge legitimate — and those procedures require their own distinct documentation in the record.

### Red flag 4: Missing concurrency modifiers (QK, QY, QX) on a medically supervised case

When a single anesthesiologist supervises two to four CRNA-administered cases concurrently, payment rules require concurrency modifiers on the claim. `QK` indicates medical direction of 2–4 concurrent procedures. `QY` indicates medical direction of one CRNA. `QX` indicates a CRNA service with medical direction. These modifiers reduce the payment share to the anesthesiologist (typically 50%) because they confirm the case was supervised, not personally performed. When a bill claims the full personal-performance rate but the anesthesia record shows the anesthesiologist was simultaneously supervising another case, the modifier is missing and the rate is overstated. This is a charge contradicted by the bill itself — the record shows one thing, the modifiers claim another.

### Red flag 5: Duplicate billing of the same anesthesia component

The cleanest category. The same time interval, the same CPT code, the same modifier, the same date — appearing twice. Most common on bills involving separate surgical and procedural anesthesia codes (e.g., an `01402` knee replacement code and a `01996` daily hospital management of epidural code) where the time windows overlap. If the bill claims time units for both codes covering the same minutes, the overlap is a [duplicate line item](/blog/how-to-find-duplicate-charges-on-hospital-bill).

| Red flag | Detection category | Where to verify |
|---|---|---|
| Time units > documented minutes | Math discrepancies | Anesthesia record start/stop times |
| Base units > ASA published value | Charges contradicted by the bill itself | ASA Relative Value Guide |
| Routine monitoring billed separately | Suspected unbundling | NCCI Policy Manual |
| Missing QK/QY/QX modifier | Charges contradicted by the bill itself | Anesthesia record + claim line |
| Same time window billed twice | Duplicate line items | Bill line-by-line comparison |

> **Don't want to do all 5 checks by hand?** This is exactly what [the $39 TallyMD audit](/hospital-bill-audit) automates — every line cross-referenced to the rubric in 60 seconds, with a dispute letter drafted for the lines that don't reconcile. Refundable within 14 days, including if we find nothing worth disputing.

## How to verify time units: requesting the anesthesia record

You can't audit the time-unit count without the anesthesia record. The good news: federal law requires the hospital to give it to you. The HIPAA Privacy Rule's [Right of Access](https://www.hhs.gov/hipaa/for-individuals/medical-records/index.html) (codified at 45 CFR § 164.524) requires covered entities — including hospitals and anesthesia groups — to provide a copy of any portion of the designated record set on patient request, within 30 days, for a "reasonable, cost-based fee" (typically capped under state law at well under $50 for an electronic copy).

The specific document to request is the **anesthesia record** (sometimes called the "anesthesia flow sheet" or "intraoperative anesthesia note"). It is a separate document from the operative report. The operative report is written by the surgeon. The anesthesia record is maintained contemporaneously by the anesthesia provider and includes:

- Anesthesia start time
- Anesthesia end time
- Surgery start / surgery end times
- Drugs administered (with doses and times)
- Vital signs at regular intervals
- Physical status (`P1`–`P6`) assessment
- Concurrency notation (whether the anesthesiologist was personally performing or supervising)

When you send a HIPAA Right of Access request, name the document specifically. A generic "send me my records" request often returns a summary that lacks the timing detail you need. Use language like:

> Under 45 CFR § 164.524, I am requesting an electronic copy of the **anesthesia record** (anesthesia flow sheet, intraoperative anesthesia note, and post-anesthesia care unit note) for my admission on [date]. Please provide all timing data including anesthesia start time, anesthesia end time, surgery start time, surgery end time, and any concurrency notation.

For the full request format and follow-up rules, see our [hospital bill dispute letter template](/blog/hospital-bill-dispute-letter-template), which includes the HIPAA request as the first step in the workflow.

## How to dispute an anesthesia charge line by line

Once you have the anesthesia record and the [itemized bill](/blog/how-to-read-an-itemized-hospital-bill), the dispute is mechanical. For each red flag found, the dispute letter states:

1. **The line item.** Quote the bill verbatim: "Anesthesia services, CPT `01402`, 23 units, $1,840.00."
2. **The expected value, with the source.** "Per the ASA Relative Value Guide, CPT `01402` carries 7 base units. The anesthesia record dated [date] documents anesthesia start at 09:00 and anesthesia end at 11:30, a 150-minute interval equivalent to 10 time units. No physical status or age modifiers are documented. The expected total is 17 units."
3. **The dollar amount in dispute.** "At the applied conversion factor of $80 per unit, the expected charge is $1,360. The billed charge of $1,840 reflects 6 unsupported time units totaling $480 in dispute."
4. **The legal basis.** Cite the CMS Medicare Claims Processing Manual Pub. 100-04 Ch. 12 §50 for the definition of anesthesia time, the ASA Relative Value Guide for base unit values, and 45 CFR § 164.524 for your right to the underlying record.
5. **The requested correction.** "Please reissue the bill reflecting the documented time and base unit values. If the hospital believes the billed values are correct, please provide the specific documentation in the anesthesia record that supports them."

This is the same structure used in [our walkthrough of a $21,485 ER bill](/blog/bill-of-the-month-may-2026), and it's the structure the TallyMD dispute letter generator follows automatically when an anesthesia line is flagged.

## When the No Surprises Act covers your anesthesia bill

Anesthesia is one of the most common categories of "surprise" out-of-network bills, because patients often have no choice of anesthesiologist. The hospital is in-network; the surgeon is in-network; the anesthesiologist contracted with the hospital is not. Under the [No Surprises Act](/blog/no-surprises-act-explained), this is illegal for emergency services and for non-emergency services delivered at an in-network facility by an out-of-network anesthesiologist when the patient did not knowingly consent in writing to be balance-billed.

The NSA applies to:
- Emergency anesthesia services at any facility (in-network or out)
- Non-emergency anesthesia services at an in-network hospital or ambulatory surgical center, when delivered by an out-of-network anesthesiologist
- Air ambulance anesthesia transport

The NSA does not apply to:
- Ground ambulance
- Anesthesia services at an out-of-network facility that the patient chose
- Cases where the patient signed a valid Notice and Consent for balance billing (form CMS-10780) more than 72 hours before the procedure

If your anesthesia bill is from an out-of-network provider for a service delivered at an in-network facility, you may owe only your in-network cost-share. The balance is between the insurer and the provider, not your responsibility. TallyMD's engine does not detect No Surprises Act violations directly — NSA is an adjacent legal protection, not one of the four code-level detection categories — but when an audit finds anesthesia overcharges on an in-network-facility encounter with an out-of-network provider, the dispute letter draft includes NSA language and points the patient at the federal complaint pathway.

## FAQ

<details>
<summary>How much can be in dispute on a typical anesthesia overcharge?</summary>

It depends on the conversion factor and the size of the discrepancy. The most common pattern — 1–3 unsupported time units on a commercial CF of $60–80 — produces $60–240 of overcharge. Larger discrepancies (10+ unsupported units on a high-CF case) can run into the thousands. The single biggest driver is the conversion factor: a $20 Medicare CF and a $120 self-pay CF produce wildly different dollar exposures for the same unit error.

</details>

<details>
<summary>Can I dispute the conversion factor itself if it seems too high?</summary>

No — at least not as a billing error. The conversion factor is a price, not a coding mistake. Disputing a price is a negotiation conversation, not an audit dispute. See [our guide to negotiating a hospital bill](/blog/how-to-negotiate-a-hospital-bill) for the price-side conversation. The audit dispute, by contrast, is about the units multiplied by the price, not the price itself.

</details>

<details>
<summary>What if the anesthesia record contradicts the operative report on timing?</summary>

This happens more often than you'd expect. The operative report (surgeon's note) and the anesthesia record (anesthesia provider's note) should agree on the times surgery started and ended. They may legitimately disagree on the times anesthesia started and ended, because anesthesia begins before surgery and ends after surgery. If the two documents contradict each other on the surgery times themselves, the discrepancy is grounds for the hospital to reconcile the record and reissue the bill with the corrected times.

</details>

<details>
<summary>Does Medicare audit anesthesia billing?</summary>

Yes, consistently. The HHS Office of Inspector General has flagged anesthesia time-unit billing in multiple reports over the past decade, focused on the gap between documented anesthesia time and billed time units. The Comprehensive Error Rate Testing (CERT) program also reviews anesthesia claims regularly. The fact that federal auditors keep finding the same patterns is part of why the patient-side audit works: the rubric is well-defined enough that overcharges show up the same way every time.

</details>

<details>
<summary>What about CRNA-only cases without an anesthesiologist?</summary>

When a Certified Registered Nurse Anesthetist (CRNA) provides anesthesia without an anesthesiologist on the case, the modifier `QZ` should appear on the claim. CRNA-only cases follow the same time-unit + base-unit math, but the supervision modifiers (QK, QY, QX) don't apply because there's no anesthesiologist supervising. If the bill shows `QK` or `QY` on a case where the anesthesia record documents no anesthesiologist presence, that's a charge contradicted by the bill itself.

</details>

<details>
<summary>How does TallyMD's $39 audit handle anesthesia?</summary>

The engine reads the itemized bill, identifies any anesthesia line items (CPT `00100`–`01999`), pulls the base unit and modifier values from the published rubric, and flags any line where the billed amount doesn't reconcile against the formula given the documented information on the bill. Where the anesthesia record is needed to verify time units (red flag 1) or modifier accuracy (red flag 4), the audit report explains exactly what to request from the hospital under 45 CFR § 164.524 and includes that request language in the dispute letter. Audits complete in 60 seconds. Refundable within 14 days, including if we find nothing worth disputing. Files deleted after the audit.

</details>

## The bottom line

Anesthesia is one of the few hospital charges that follows a published, rule-based formula. Base units come from the ASA. Time units come from the anesthesia record. Modifier units come from the physical status assessment. The conversion factor is a per-unit price set by the payer. The math is the math — and every variable in it is documented somewhere the patient has a federal right to access.

Most anesthesia overcharges fall into five patterns: inflated time units, inflated base units, separately billed routine monitoring, missing concurrency modifiers, and duplicate billing of overlapping time windows. Each one maps to a specific TallyMD detection category, each one is verifiable against published rules, and each one can be disputed with a letter that cites the rubric. The hard part isn't the dispute — it's knowing the rubric exists at the start.

If you have a surgical bill with an anesthesia line item that doesn't make sense, [TallyMD's $39 audit](/hospital-bill-audit) is built to do this comparison in 60 seconds: every line cross-referenced to the ASA values, the CMS time-unit rules, and the NCCI bundling edits. Refundable within 14 days, including if we find nothing worth disputing. The dispute letter is drafted automatically. Files are deleted after the audit completes. The most expensive line on your surgical bill should be the one you understand best, not the one you assume is right.
