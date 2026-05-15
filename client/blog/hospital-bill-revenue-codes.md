---
title: "Hospital Bill Revenue Codes: A Patient's Decoder (0450, 0510, 0636, 0762, and More)"
description: "Every line on a hospital bill starts with a 4-digit revenue code that tells you what category the charge belongs to. Here's what the most common ones mean — and where errors hide."
slug: hospital-bill-revenue-codes
date: 2026-05-15
readTime: "13 min read"
author: "Adam Sodorff"
---

**Last reviewed:** May 15, 2026 · **Reviewed against:** the National Uniform Billing Committee (NUBC) UB-04 specifications, the CMS National Correct Coding Initiative (NCCI) Policy Manual (2026 edition), HHS-OIG Report A-01-23-00500 (Sept 2025), HHS-OIG Report A-04-23-08098 (Feb 2026), and 45 CFR § 164.524 (HIPAA Right of Access).

You opened the itemized bill. There are 28 lines on it. Every line starts with a 4-digit number — `0250`, `0450`, `0636`, `0762`, `0270` — and most of them don't show up on Google with anything except trade-press articles written for medical billers.

That 4-digit number is the **revenue code**. It is the first column of the standard institutional hospital bill (the UB-04 form), and it tells you what *category* the charge belongs to: pharmacy, supplies, ER, room and board, observation, trauma response, anesthesia. Every hospital in the US uses the same revenue code list. There are roughly 300 of them. About 30 do most of the work on a typical bill.

Patients who can read this column know which lines to look at hardest. Patients who can't read it skip past the most expensive parts of the bill — the trauma activation buried under `0681`, the observation hour buried under `0762`, the chargemaster-priced implant buried under `0278` — and end up disputing the wrong stuff.

This post is the decoder. The most common revenue codes, what they mean, what should be billed under each, and where the audit findings cluster.

> **Don't want to scan every revenue code yourself?** [TallyMD's $39 audit](/hospital-bill-audit) parses every line on your itemized bill, matches each revenue code against the paired CPT/HCPCS, modifier, and units, and flags the patterns that indicate duplicates, math errors, unbundling, or contradictory evidence on the bill. Refundable within 14 days. Files deleted after the audit.

## Quick answer: what is a revenue code on a hospital bill?

A revenue code is the 4-digit code in the first column of an itemized hospital bill (or in field 42 of the UB-04 institutional claim form). It identifies the *category* of the charge — pharmacy, ER, lab, room and board, supplies — and it must match what was actually done. The codes are standardized by the [National Uniform Billing Committee (NUBC)](https://www.nubc.org/), and every facility billing institutional services in the US uses the same list. Revenue codes alone don't tell you the procedure (that's the [CPT or HCPCS code](/blog/how-to-read-an-itemized-hospital-bill) in the next column); they tell you the bucket the charge falls into and which billing rules apply.

## Where revenue codes come from (and why every hospital uses the same ones)

Institutional providers — hospitals, skilled nursing facilities, hospices, home health agencies — bill on the **UB-04 claim form**. The form has 81 fields. Field 42 is the revenue code column. The codes are maintained by the NUBC, a private body that includes the American Hospital Association, CMS, the major commercial insurers, and Blue Cross Blue Shield, and the list is updated annually.

The reason revenue codes exist is that institutional charges are too varied for procedure codes alone. A CT scan has a CPT code (`70450`). A bag of saline has a HCPCS code (`J7050`). But "Room and Board, semi-private," "Operating Room services," "Trauma Response Team activation," and "Observation Room" are not procedures with a single code — they are *categories* of service, billed at facility-set rates, often per unit of time or per stay. Revenue codes are how the bill says: *this charge is in the category of room and board / pharmacy / supplies / etc.*

Every revenue code falls in a numbered range. The first digit signals the broad category:

- **01xx–02xx** — Room and board (private, semi-private, ICU, special care)
- **025x–029x** — Pharmacy, IV therapy, medical/surgical supplies, DME
- **03xx–04xx** — Lab, radiology, imaging, respiratory, therapies
- **045x–046x** — Emergency and outpatient ER
- **048x–049x** — Cardiology, ambulatory surgery
- **05xx–06xx** — Clinic visits, ambulance, MRI, drug detail codes
- **068x–069x** — Trauma response, professional fees
- **07xx** — Recovery, labor and delivery, observation, EKG/EEG
- **08xx–09xx** — Dialysis, behavioral health, telemedicine, professional fees

Most hospital bills you see will use a few dozen specific codes from these ranges. Below is the decoder, ordered by the categories where most of the dollars and most of the audit findings live.

## The revenue code decoder

### Room and board (0100–0229)

The lodging and basic nursing care charge, billed per day (per diem). One of the largest line items on an inpatient bill.

| Revenue code | Category |
| --- | --- |
| 0110–0114 | Room & board, private |
| 0120–0124 | Room & board, semi-private (2 beds) |
| 0130–0134 | Room & board, 3 and 4 beds |
| 0140–0144 | Room & board, private (deluxe) |
| 0150–0159 | Room & board, ward |
| 0160–0169 | Other room & board |
| 0170–0179 | Nursery |
| 0200–0209 | Intensive Care Unit (ICU) |
| 0210–0219 | Coronary Care Unit (CCU) |
| 0220–0229 | Special care, other |

**Where errors hide.** Two patterns. First, **duplicate per-diem charges** on a calendar day where the patient was transferred between unit types: e.g., a transfer from ICU (`0200`) to semi-private (`0120`) shows up as one charge for each on the same date when the rules generally require only the higher-level unit to be billed for that day. Second, **room upgrades the patient didn't request** appearing as private (`0110`) when the actual stay was semi-private (`0120`). Federal inpatient billing convention is that the patient can only be billed at the private rate if they specifically requested a private room in writing; otherwise the hospital can only bill the semi-private rate even if a private room was the only one available.

### Pharmacy and IV therapy (0250–0269)

| Revenue code | Category |
| --- | --- |
| 0250 | Pharmacy — general |
| 0251 | Generic drugs |
| 0252 | Non-generic drugs |
| 0253 | Take-home drugs |
| 0254 | Drugs incident to other diagnostic services |
| 0255 | Drugs incident to radiology |
| 0258 | IV solutions |
| 0260–0269 | IV therapy |

**Where errors hide.** `0250` (pharmacy, general) is where the famous $20 Tylenol shows up. That's a high price, not a billing error — the [4 real errors on a hospital bill](/blog/hospital-bill-errors) post explains why complaining about pharmacy markup gets dispute letters dismissed. The real audit target in the pharmacy range is `0636` below: drugs administered in infusion, where unit-counting errors and missing wastage modifiers are systematically over-billed.

### Drugs requiring detailed coding (0630–0639)

| Revenue code | Category |
| --- | --- |
| 0630 | Drugs requiring detailed coding |
| 0631 | Single source drug |
| 0632 | Multiple source drug |
| 0633 | Restrictive prescription |
| 0636 | Drugs requiring detailed coding (most common — paired with J-code HCPCS) |
| 0637 | Self-administrable drugs |

**Where errors hide.** `0636` is the highest-dollar audit category on most infusion-heavy bills (oncology, sepsis, autoimmune, IV antibiotic stays). Every line under `0636` should pair with a HCPCS J-code that specifies the drug *and a unit count that matches the dose actually administered*. Two failure patterns dominate: **unit overcounting** (a drug billed as 100 mg per unit shows up at 10x the dose actually given), and **missing JW or JZ wastage modifiers** (the rule for single-dose vials is that any drug discarded must be either reported with the JW modifier and reimbursed separately, or reported with the JZ modifier confirming no wastage — billing the full vial as administered when half was discarded violates CMS billing instructions). The 2026 NCCI Policy Manual covers this in detail. For a single chemotherapy admission, a single mis-unit on a J-code can move four figures.

### Medical/surgical supplies and devices (0270–0299)

| Revenue code | Category |
| --- | --- |
| 0270 | Medical/surgical supplies — general |
| 0271 | Non-sterile supply |
| 0272 | Sterile supply |
| 0274 | Prosthetic/orthotic devices |
| 0275 | Pacemaker |
| 0276 | Intraocular lens |
| 0278 | Implants and other implantable devices |
| 0279 | Other implants |
| 0290–0299 | Durable medical equipment (DME) |

**Where errors hide.** `0270` is the textbook home of **unbundling**. The pattern: a CPT code already includes the supplies needed to perform it (the suture material, the local anesthetic, the cast tray, the bandage), and the hospital bills the bundled CPT under one revenue code *and* the included supplies as separate line items under `0270`. The fix is the NCCI Column 1 / Column 2 edit table: if the supply HCPCS code is in Column 2 of the procedure code's Column 1 / Column 2 pair, the supply cannot be billed separately. See the [unbundling deep-dive](/blog/hospital-bill-unbundling) for the full mechanic.

`0278` (implants) is where the chargemaster pricing on a hip or knee implant shows up, often at 5–10x the device manufacturer's invoice price. That's not a billing error — it's high pricing, separately negotiable. The audit target is whether the device was actually used (chart documentation) and whether the unit count matches.

### Laboratory (0300–0319)

| Revenue code | Category |
| --- | --- |
| 0300–0309 | Laboratory — general |
| 0301 | Lab — chemistry |
| 0302 | Lab — immunology |
| 0305 | Lab — hematology |
| 0306 | Lab — bacteriology and microbiology |
| 0307 | Lab — urology |
| 0310–0319 | Lab pathology |

**Where errors hide.** Two patterns. First, **duplicate lab panels** — a comprehensive metabolic panel (CPT `80053`) billed twice on the same date with the same modifier (or no modifier) and the same charge, where the second draw was clinically the same panel and should have been billed once. Second, **panel unbundling** — the comprehensive metabolic panel (`80053`) is a bundled code that includes 14 individual analytes; billing `80053` *and* the individual analytes (`82565` creatinine, `82310` calcium, etc.) on the same date is unbundling. NCCI handles this directly.

### Radiology and imaging (0320–0359, 0400–0409, 0610–0619)

| Revenue code | Category |
| --- | --- |
| 0320–0329 | Radiology — diagnostic (X-rays, ultrasound) |
| 0330–0339 | Radiology — therapeutic |
| 0340–0349 | Nuclear medicine |
| 0350–0359 | CT scan |
| 0400–0409 | Other imaging services |
| 0610–0619 | MRI / MRA |

**Where errors hide.** Imaging is the most common home for **duplicate reads**. A CT scan has a *professional component* (the radiologist reading the images) and a *technical component* (the equipment, technologist, supplies). The two components are billed with the same CPT code distinguished only by modifiers `-26` (professional) and `-TC` (technical). One scan, two components, two line items — that is normal and correct. The duplicate test from the [duplicate charges post](/blog/how-to-find-duplicate-charges-on-hospital-bill) applies: same CPT, *same modifier*, same date, same charge with no clinical reason for a repeat read is a duplicate; the same CPT with `-26` and `-TC` on the same date is not.

### Emergency room (0450–0459)

| Revenue code | Category |
| --- | --- |
| 0450 | Emergency room — general (ER facility fee) |
| 0451 | EMTALA medical screening exam |
| 0452 | ER beyond EMTALA screening |
| 0456 | Urgent care |
| 0459 | Other emergency room |

**Where errors hide.** `0450` carries the **ER facility fee**, billed at one of five acuity levels using CPT codes `99281`–`99285`. Level 5 (`99285`) is the highest charge and reserved for the highest-acuity visits — multiple severe interventions, significant clinical complexity, multiple system involvement. Billing data audited by CMS and OIG have shown a steady drift toward Level 4 and Level 5 over the last decade for visits that, by chart documentation, would historically have been Level 2 or Level 3. The audit target is whether the documented interventions and complexity match the level billed.

Pair this with modifier `-25` (significant, separately identifiable E&M service on the same day as a procedure). Modifier `-25` is the most-audited modifier in the CMS book; OIG Work Plan W-00-24-35877 is actively scrutinizing it. If the ER visit is billed under `0450` with CPT `99284–25` plus a separate procedure, the audit question is whether the chart actually shows a separately identifiable E&M evaluation substantial enough to justify the `-25`. Often the procedure documentation alone is what supports the visit charge, and the `-25` collapses.

### Trauma response (0681–0689)

| Revenue code | Category |
| --- | --- |
| 0681 | Trauma response — Level I |
| 0682 | Trauma response — Level II |
| 0683 | Trauma response — Level III |
| 0684 | Trauma response — Level IV |
| 0689 | Trauma response — other |

**Where errors hide.** This range carries the **trauma activation fee** — a separate charge for assembling a trauma team in advance of a patient's arrival, often $20,000–$50,000. The [September 2025 HHS-OIG audit](https://oig.hhs.gov/reports/all/2025/hospitals-charged-cms-for-trauma-team-activations-that-did-not-comply-with-federal-requirements/) found 77% of sampled Medicare trauma activation claims did not comply with federal billing requirements. The dedicated [trauma activation fee dispute post](/blog/trauma-activation-fee-dispute) walks the three conditions a hospital must satisfy to lawfully bill this code: verified or state-designated trauma center, pre-arrival activation based on EMS pre-notification or published criteria, and an actual trauma team response with patient evaluation. If any are missing, the line under `0681`–`0684` is unsupported.

### Observation room (0760–0769)

| Revenue code | Category |
| --- | --- |
| 0760 | Specialty services — general |
| 0761 | Treatment room |
| 0762 | Observation room |
| 0769 | Other specialty services |

**Where errors hide.** `0762` is the **observation status** charge — the patient was in a hospital bed for hours but was technically classified as outpatient on observation status, not inpatient admitted. The billing implications are different in three ways: observation is billed per hour (typically capped after 24–48 hours and converted to inpatient if status change criteria are met), the patient typically pays a higher coinsurance share than they would as inpatient, and the room-and-board charge under `01xx` should not be billed simultaneously with the observation hours under `0762` (the patient is in one status at a time). Lines that bill room-and-board AND observation hours for the same dates of service are the audit target. Medicare's MOON (Medicare Outpatient Observation Notice) requirement also obliges hospitals to notify patients in writing within 36 hours that they are on observation status — missing MOON documentation is a separate compliance issue.

### Operating room, recovery, anesthesia (0360–0379, 0710–0719)

| Revenue code | Category |
| --- | --- |
| 0360–0369 | Operating room services |
| 0370–0379 | Anesthesia |
| 0710–0719 | Recovery room |

**Where errors hide.** `0370` (anesthesia) is billed in **time units** plus base units, calculated from the anesthesia start and stop times in the chart. Base units come from the CMS Anesthesia Base Unit table tied to the surgical CPT. Time units are typically 15-minute increments (some payers use 1-minute). The audit pattern: anesthesia time on the bill that exceeds the chart's documented start/stop times, or a base-unit count that doesn't match the surgical CPT.

`0710` (recovery room) is sometimes billed as a separate line item when the recovery time is already bundled into the surgical CPT or the operating room facility fee. NCCI specifies which surgical codes include recovery time and which don't; routine post-anesthesia care for a standard surgery is typically bundled.

### Labor, delivery, and nursery (0720–0729, 0170–0179)

| Revenue code | Category |
| --- | --- |
| 0720–0729 | Labor room / delivery room |
| 0170–0179 | Nursery |

**Where errors hide.** Maternity bills routinely combine `0720` (delivery) with `0110`–`0149` (postpartum room and board) and `0170`–`0179` (newborn nursery). The audit targets here are billing both delivery and labor as separate timed charges when only one applies, and double-billing the newborn under both nursery and a separate pediatric room and board for the same hours.

### Clinic, ambulatory surgery, ambulance (0490–0549)

| Revenue code | Category |
| --- | --- |
| 0490–0499 | Ambulatory surgical care |
| 0500–0509 | Outpatient services — other |
| 0510–0519 | Clinic — general |
| 0520–0529 | Free-standing clinic |
| 0540–0549 | Ambulance |

**Where errors hide.** `0510` is the home of the **outpatient clinic facility fee** — a separate charge for the use of hospital-owned clinic space, added on top of the physician's office-visit charge billed under `0961`. Patients are routinely surprised by these because the same visit at an independent physician office wouldn't generate one. Whether the facility fee is lawful depends on whether the clinic is properly designated as a hospital outpatient department under CMS's provider-based billing rules — most are, and the charge is legal, but state laws in Colorado, Connecticut, Maine, New York, and Indiana require advance disclosure and in some cases prohibit facility fees for certain visit types.

`0540` (ambulance) is a HCPCS-coded category — every line should pair with an A-code identifying the level of service (A0427 emergency BLS, A0429 emergency ALS Level 1, A0433 ALS Level 2, etc.) plus mileage (A0425). The audit target is upcoded level of service (BLS billed as ALS Level 2) or mileage that exceeds the dispatch-to-destination route.

### Professional fees (0960–0989)

| Revenue code | Category |
| --- | --- |
| 0960 | Professional fees — general |
| 0961 | Psychiatric |
| 0963 | Anesthesiologist (MD only) |
| 0964 | Anesthesiologist (CRNA only) |
| 0971 | Laboratory (professional component) |
| 0972 | Radiology — diagnostic (professional component) |
| 0973 | Radiology — therapeutic (professional component) |
| 0974 | Nuclear medicine (professional component) |
| 0975 | Operating room services (professional component) |
| 0981 | Professional fees — emergency room |

**Where errors hide.** Professional fees under `0960`–`0989` should reconcile to a separate **CMS-1500 claim** from the rendering physician — they shouldn't be duplicated on the institutional UB-04. When they show up on both the facility bill and the physician bill at full rate, that's double-billing. For radiology and lab, the professional component is the read or interpretation by the physician; the technical component (under `0320` or `0300`) is the equipment and staff. Both billed together is normal *only when distinguished by the `-26` / `-TC` modifiers*. Same code, no modifier, billed on both UB-04 and CMS-1500 is the duplicate.

## The 5 highest-risk revenue codes on most hospital bills

If you only have time to look hard at five lines, these are the five:

1. **`0681`–`0684` (trauma response).** 77% non-compliance rate in the most recent federal audit. Single line items routinely $20,000+.
2. **`0762` (observation room).** Status mismatches with room-and-board, missing MOON notice, hour-overcounting. Often the difference between a $3,000 outpatient bill and a $14,000 inpatient bill.
3. **`0636` (drugs requiring detailed coding).** Unit overcounting on J-coded infusion drugs, missing JW/JZ wastage modifiers. Highest dollar-impact audit category on oncology, sepsis, and IV-antibiotic bills.
4. **`0450` (ER, general).** Visit-level upcoding via CPT `99284`–`99285`, modifier `-25` add-ons that don't survive chart review.
5. **`0270` and `0278` (supplies and implants).** Unbundling of supplies already included in the surgical CPT; implants billed without documentation of use.

If you're auditing the bill yourself, work these five revenue codes first, then move to the rest.

## How to use the decoder when reading your bill

The revenue code is column 1. By itself it tells you the category. To audit a line, you need three more columns from the [itemized bill](/blog/how-to-read-an-itemized-hospital-bill):

- **Revenue code (column 1):** what bucket is this? Look up the code in the decoder above.
- **CPT or HCPCS code (column 2):** what specific procedure, drug, supply, or service?
- **Modifier (column 3):** what variant? `-26` professional component, `-TC` technical component, `-25` significant separately identifiable E&M, `-59` distinct procedural service, `-50` bilateral, `-76` repeat by same physician, `-91` repeat clinical lab.
- **Units (column 4):** how many?
- **Charge (column 5):** dollars billed.

The five columns work together. A line under revenue code `0636` with HCPCS `J9355` (trastuzumab), no modifier, 10 units, $4,400 means: a drug billed in 10 mg units at 10 units = 100 mg of trastuzumab administered. The audit step is: does the chart confirm 100 mg actually went into the patient? Was any of the vial discarded — and if so, where is the JW or JZ modifier?

The lookups are mechanical. The patterns are the same patterns documented in the rest of this site:

- Same revenue code, same CPT, same modifier, same date, same charge on two lines = [duplicate](/blog/how-to-find-duplicate-charges-on-hospital-bill).
- Revenue code `0270` line for a supply that's bundled into the procedure CPT on another line = [unbundling](/blog/hospital-bill-unbundling).
- Revenue code `0681`–`0684` without documented EMS pre-notification = [unsupported trauma activation](/blog/trauma-activation-fee-dispute).
- Revenue code `0762` simultaneous with room-and-board `0110`–`0149` for the same dates = status mismatch.
- Revenue code `0450` with CPT `99285–25` next to a separate procedure that already documents the same evaluation = `-25` add-on without supporting documentation.

## Frequently asked questions

**What's the difference between a revenue code and a CPT code on a hospital bill?**
A revenue code is a 4-digit category code maintained by the NUBC; it tells you the *bucket* a charge falls into (pharmacy, ER, lab, supplies, observation). A CPT or HCPCS code is a 5-character procedure code maintained by the AMA (CPT) or CMS (HCPCS); it tells you the *specific service*. They appear in adjacent columns on the itemized bill. A line under revenue code `0320` (radiology diagnostic) with CPT `71046` is a 2-view chest X-ray. Both codes are needed to audit the line — the revenue code alone tells you only that it's a diagnostic radiology charge, not which study.

**Is there an official list of all revenue codes?**
Yes, maintained by the [National Uniform Billing Committee (NUBC)](https://www.nubc.org/). The NUBC publishes the Official UB-04 Data Specifications Manual; the revenue code list is in chapter 5. CMS also publishes revenue code crosswalks for Medicare billing under Pub. 100-04 (Medicare Claims Processing Manual). The NUBC list is the authoritative source; CMS guidance is binding only on Medicare claims.

**How do I find the revenue code column on my bill?**
On a hospital-formatted itemized bill, it's usually the leftmost column, often labeled "Rev Code," "Revenue Code," "Service Code," or just "Code." If the bill the hospital sent has no 4-digit codes at all, what you have is a summary statement, not an itemized bill. Under [HIPAA, 45 CFR § 164.524](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.524), you have the right to request the actual billing record with all codes — the hospital has 30 days, and electronic copies cannot carry per-page fees. See [how to request an itemized bill](/blog/how-to-read-an-itemized-hospital-bill) for the script.

**Why does my bill have so many lines with revenue code 0270?**
Because supplies are billed line-by-line under `0270` (medical/surgical supplies — general) or its sub-codes. A single ER visit can generate 10 or more `0270` lines: gauze, dressings, syringes, IV tubing, the cast tray, the splint, the sling. Each one should pair with a HCPCS A- or B-code identifying the specific supply. The audit question is whether any of those supplies are already bundled into the procedure CPT on another line — if so, billing them separately is unbundling.

**What does revenue code 0636 mean?**
`0636` is "drugs requiring detailed coding" — drugs that must be billed with a specific HCPCS J-code identifying the agent and dose. It's the standard revenue code for infusion drugs, chemotherapy, IV antibiotics, monoclonal antibodies, and similar specialty medications. The line should always pair with a J-code (e.g., `J9355` trastuzumab, `J0696` ceftriaxone) and a unit count that matches the dose administered.

**What does revenue code 0762 mean?**
`0762` is the observation room charge — the per-hour facility charge for a patient under observation status (not inpatient admission). Observation hours are typically billed in units of one hour up to a cap (often 24–48 hours), after which a status change to inpatient or discharge is required. Lines under `0762` and lines under inpatient room-and-board (`0110`–`0149`) for the same dates are mutually exclusive — the patient is in one status at a time.

**What does revenue code 0450 mean?**
`0450` is the general ER facility fee — the hospital's charge for the use of the emergency department, separate from the physician's professional charge. It pairs with CPT codes `99281`–`99285` indicating the visit acuity level (1 = lowest, 5 = highest). The level should reflect the documented interventions and complexity in the chart.

**What does revenue code 0510 mean?**
`0510` is the general outpatient clinic charge — typically the facility fee for use of a hospital-owned clinic, billed in addition to the physician's office-visit charge. Lawful in most cases under CMS provider-based billing rules, but several states (Connecticut, Colorado, Maine, New York, Indiana) require advance disclosure or restrict the fee for certain visit types.

**Can I dispute a charge based on the revenue code alone?**
Sometimes, but usually not. The revenue code alone tells you the category, not whether the charge is wrong. The dispute has to be grounded in something specific: a duplicate (same code combination repeated), a math error (unit × price ≠ charge), unbundling (supply or component already in the paired procedure CPT), or contradictory evidence on the bill (status mismatch, missing modifier, billed services not in the chart). Revenue codes `0681`–`0684` (trauma response) are one of the few cases where the revenue code by itself is a flag — the federal audit findings on this category are strong enough that any line under these codes warrants a documentation check.

## Where TallyMD fits in

Reading the revenue code column is one of five columns the [itemized bill decoder](/blog/how-to-read-an-itemized-hospital-bill) walks through. Doing it yourself, line by line, takes 2–4 hours per bill the first time. You look up each 4-digit code, match it to the CPT/HCPCS in the next column, check the modifier, check the unit count, cross-reference NCCI for bundling rules, and decide whether the combination is right.

I built **TallyMD** to do that in 60 seconds. Upload the itemized bill — UB-04, CMS-1500, or hospital-formatted PDF — and the system parses every line into the column structure above, runs each row against the four documented error categories from [The 4 Real Errors on Your Hospital Bill](/blog/hospital-bill-errors), and produces a dispute letter that cites the specific revenue codes, CPTs, modifiers, and units of every flagged line. **$39 flat, refundable within 14 days if we don't find anything worth disputing. Files deleted after the audit.**

[**Audit your hospital bill in 60 seconds for $39 →**](/hospital-bill-audit)

## Related reading

- [How to read an itemized hospital bill](/blog/how-to-read-an-itemized-hospital-bill) — the 9 columns of the UB-04 and which 5 catch overcharges
- [The 4 real errors on your hospital bill](/blog/hospital-bill-errors) — duplicate line items, math discrepancies, suspected unbundling, contradictory evidence
- [How to find duplicate charges on your hospital bill](/blog/how-to-find-duplicate-charges-on-hospital-bill) — the five-condition duplicate test in detail
- [What is unbundling on a hospital bill](/blog/hospital-bill-unbundling) — supplies under `0270` that belong inside the procedure CPT
- [Trauma activation fee: how to dispute the ER charge](/blog/trauma-activation-fee-dispute) — what to do with a line under `0681`–`0684`
- [The No Surprises Act explained](/blog/no-surprises-act-explained) — out-of-network professional fees billed against an in-network facility
- [Hospital bill dispute letter template](/blog/hospital-bill-dispute-letter-template) — the letter format that references revenue codes line by line
- [How to negotiate a hospital bill you can't afford](/blog/how-to-negotiate-a-hospital-bill) — charity care and AGB after the audit
- [Bill of the Month: a $21,485 ER bill audited line by line](/blog/bill-of-the-month-may-2026) — the decoder applied to a real composite case

---

*This post is general information, not legal, medical, or financial advice. Revenue code definitions and billing rules vary by payer, state, and date of service. The federal citations referenced here — 45 CFR § 164.524, the NUBC UB-04 Data Specifications Manual, the CMS NCCI Policy Manual, OIG Reports A-01-23-00500 and A-04-23-08098 — are current as of the last-reviewed date above. For complex cases involving large balances, active collections, or litigation, consult a healthcare attorney or licensed patient advocate in your state.*
