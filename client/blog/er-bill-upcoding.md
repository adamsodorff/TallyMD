---
title: "ER Bill Upcoding: How to Spot a Level 5 or Critical Care Charge You Shouldn't Owe (CPT 99281–99285, 99291)"
description: "ER visits are billed at 5 acuity levels. If yours says Level 5 or critical care, the documentation has to back it up. Here's the rubric, the patterns, and how to dispute."
slug: er-bill-upcoding
date: 2026-05-16
readTime: "12 min read"
author: "Adam Sodorff"
---

**Last reviewed:** May 16, 2026 · **Reviewed against:** the AMA CPT Codebook 2026 (codes 99281–99285, 99291, 99292), the ACEP ED Facility Level Coding Guidelines, HHS-OIG Work Plan W-00-24-35877 (Modifier 25 and E/M services), the CMS National Correct Coding Initiative (NCCI) Policy Manual (2026 edition), and 45 CFR § 164.524 (HIPAA Right of Access).

Open the itemized side of an ER bill and somewhere in the first few lines you will find a single charge for between $1,200 and $7,000. The description says something like "ED visit, high complexity" or "critical care, first hour." The CPT code is `99284`, `99285`, `99291`, or `99292`. That single line is usually the largest non-procedure charge on the entire bill.

That charge is the **ER E/M code** — the evaluation and management code that captures the visit itself, separate from any test, image, drug, or procedure. There are five acuity levels (`99281` through `99285`) plus two critical-care codes (`99291` for the first 30–74 minutes, `99292` for each additional 30 minutes). The level billed is supposed to match the actual complexity of the visit, documented in the chart. Often it doesn't.

The drift toward higher levels is well-documented. CMS, the Office of Inspector General, and multiple commercial payers have all flagged ED facility-level upcoding as a top compliance issue. A widely-covered April 2026 [KFF Health News Bill of the Month](https://kffhealthnews.org/health-industry/er-monitoring-anaphylactic-shock-allergic-reaction-bill-of-the-month-april-2026/) featured a North Carolina patient billed $6,445 in combined `99291` + `99292` critical-care charges after an anaphylactic reaction to a bug bite — the patient called it <cite>"sitting in the ER entertaining my kids for an hour and a half."</cite> The hospital upheld the charges. The patient is still disputing.

That case is one data point in a much larger pattern. This post walks the five facility levels, the critical-care codes, the documentation each one requires, the common upcoding patterns, and how to dispute the line item if your visit doesn't match the bill.

> **Don't want to learn the rubric yourself?** [TallyMD's $39 audit](/hospital-bill-audit) reads every line on your itemized bill in 60 seconds, flags ED E/M lines billed at higher levels than the documented interventions support, checks the modifier `-25` add-on against the procedure code, and drafts the dispute letter. Refundable within 14 days. Files deleted after the audit.

## Quick answer: what counts as ER upcoding?

ER upcoding is when the hospital bills an ED visit at a higher CPT level (`99284`, `99285`, `99291`, `99292`) than the chart documentation supports. The codes are not interchangeable: each one has specific clinical and documentation requirements set by the AMA CPT codebook (for physician charges) and the hospital's internal acuity grid based on the [ACEP ED Facility Level Coding Guidelines](https://www.acep.org/administration/reimbursement/ed-facility-level-coding-guidelines) (for facility charges). When the chart shows a simple visit but the bill shows Level 5 or critical care, you have a documented-disputable line item — not a "your prices are too high" complaint, but a code-level mismatch the hospital is required to defend.

## Facility level vs. professional level: two separate charges, two separate codes

This part trips up most patients: a single ER visit produces **two** E/M charges, not one.

- The **facility E/M charge** comes from the hospital. It pays for the room, equipment, nurses, and overhead. It shows up on the institutional bill (the UB-04) under [revenue code `0450`](/blog/hospital-bill-revenue-codes) with CPT `99281`–`99285` in the procedure column.
- The **professional E/M charge** comes from the ER physician. It pays for the doctor's evaluation and decision-making. It shows up on a separate physician bill (the CMS-1500), often with the same CPT code (`99281`–`99285`) but billed by the doctor's group.

Two bills, often the same CPT code, often the same acuity level. Both are auditable on the same logic. The facility charge is usually the larger of the two for the same level.

The five levels are defined slightly differently for each:

- The **professional CPT level** is set by the AMA codebook and uses the 2023-revised medical decision-making (MDM) elements: number and complexity of problems addressed, amount and complexity of data reviewed, and risk of complications.
- The **facility level** has no national rubric. Each hospital builds its own acuity grid, usually modeled on the ACEP guidelines, which assign points for interventions performed (IV access, medications administered, cardiac monitoring, procedures, multiple diagnostics) and convert the point total to a level.

A visit can legitimately be billed at different facility and professional levels — the facility's point-based system can flag Level 5 from a battery of tests even if the physician's MDM was moderate. But the two should both trace back to the same chart, and both should be defensible if challenged.

## The five ED E/M levels (CPT 99281–99285)

The 2023 CPT revisions retained the same five-code structure but rewrote the descriptors around medical decision-making. Plain-language summary:

| CPT | Level | Decision-making | Typical scenario |
| --- | --- | --- | --- |
| **99281** | 1 — Minor | Straightforward (often no MD seen) | Suture removal, prescription refill, dressing change |
| **99282** | 2 — Low | Low complexity | Sprain check, simple lac with minimal repair, minor infection |
| **99283** | 3 — Moderate | Moderate complexity | UTI with stable vitals, controlled asthma exacerbation, simple fracture |
| **99284** | 4 — High | Moderate–high complexity, urgent | Chest pain workup with normal results, moderate dehydration with IV fluids, complex laceration |
| **99285** | 5 — Highest | High complexity, immediate threat | Active MI workup, severe trauma, acute neurologic symptoms, sepsis |

The progression is not just about how the patient *felt*. It is about how much clinical work the chart documents — number of body systems involved, number of stable vs. unstable problems addressed, amount of data reviewed (labs, imaging, prior records), and the level of risk in the management decisions made.

A patient with a single complaint who got two labs and an X-ray, was discharged stable in 90 minutes, is generally a Level 3 visit. Adding a CT scan, multiple IV medications, an EKG, and a specialty consult can move it to Level 4. A Level 5 typically requires the chart to support a high probability of significant decompensation if the workup were not done — not just a thorough workup of a complaint that turned out to be benign.

## Critical care (CPT 99291 and 99292): the highest-acuity codes

Critical care is its own category, not part of the 99281–99285 ladder. Per the AMA CPT codebook, `99291` is billable when **all** of the following are true:

1. The patient has a **critical illness or injury** — defined as "an illness or injury that acutely impairs one or more vital organ systems such that there is a high probability of imminent or life-threatening deterioration."
2. The physician provides **direct personal management** for that critical condition.
3. The decision-making is of **high complexity** to assess, manipulate, and support vital system function and/or to prevent further life-threatening deterioration.
4. The physician documents **at least 30 minutes** of time spent on the patient's care (not counting separately billable procedures).

`99291` covers the first 30–74 minutes. `99292` is added for each additional 30 minutes beyond 74. The time is supposed to be continuous and devoted to that single patient.

Critical care **cannot** be billed concurrently with a Level 1–5 E/M (`99281`–`99285`) for the same encounter by the same physician. It is a substitute, not an add-on. A bill that shows both `99285` and `99291` on the same encounter from the same provider is internally inconsistent.

The April 2026 KFF case turned on this definition. The hospital's appeals department upheld the `99291` + `99292` charges on the grounds that the *presenting problem* (anaphylactic shock) warranted critical-care billing. CPT's actual language requires more: critical care is billed when the physician's work — over the documented time — was *directed at preventing imminent life-threatening deterioration*. If the chart shows a stable patient being monitored after a single IV dose of an H2 blocker, the "high probability of imminent deterioration" requirement is the disputable element.

Patients can't always know from the bill alone whether the chart supports critical care. The point is that the chart has to. Requesting the ED nursing record, the physician's H&P, and the discharge summary — all part of your designated record set under HIPAA — is the first step in deciding whether the line is defensible.

## The common upcoding patterns

After auditing thousands of ED bills, four patterns account for most disputable lines.

### 1. Single-complaint visit billed at Level 5

The most common. Patient comes in with one focused complaint (allergic reaction, migraine, simple laceration, anxiety, viral symptoms). The workup includes a battery of routine tests (CBC, BMP, urinalysis, EKG, one X-ray or CT) and one or two IV medications. Patient is discharged stable in 60–120 minutes. The bill shows `99285`.

The facility's acuity grid may have totaled enough "intervention points" to flag Level 5 mechanically. But the underlying CPT requirement — high complexity decision-making for a problem with significant threat of life or function — is not met when the discharge diagnosis is "viral syndrome" or "allergic reaction, resolved."

The dispute is to ask the hospital for the specific acuity grid used, the points assigned to your visit, and the documentation supporting each point. If the points reflect a battery of low-yield tests rather than a high-acuity presentation, the level is challengeable. The fallback is to request rebilling at `99284` or `99283`.

### 2. Critical care billed for a discharged stable patient

The KFF case pattern. `99291` (and sometimes `99292`) appears on a bill where the patient was discharged home in 90 minutes, walking, alert, asymptomatic. The hospital defends on "presenting problem"; CPT requires "imminent or life-threatening deterioration" *during the time billed* with direct physician management.

The dispute is to request the time-stamped nursing record and physician notes covering the period billed under `99291`. If the documentation shows monitoring of a stable patient rather than active management of a deteriorating one, the critical-care line is challengeable. The fallback is to request rebilling at the appropriate `99281`–`99285` level.

### 3. Modifier `-25` stacked on top of a procedure

Modifier `-25` is the "significant, separately identifiable evaluation and management service" modifier. It is appended to an E/M code on the same day as a procedure to indicate that the E/M work was beyond the normal pre- and post-procedure evaluation included in the procedure code. A laceration repair (CPT `12001`), for example, includes the standard evaluation of the wound. Billing `99284-25` plus `12001` on the same day claims that the evaluation was *separately significant* — that the doctor evaluated and managed something beyond the laceration itself.

[HHS-OIG Work Plan W-00-24-35877](https://oig.hhs.gov/reports/workplan/) actively scrutinizes modifier `-25` overuse. The 2026 NCCI Policy Manual addresses it in detail. The dispute pattern: pull the physician note. If the only evaluation documented is the wound assessment and the repair, the `-25` E/M is unsupported, the E/M line collapses, and the procedure stands alone.

### 4. Concurrent facility + professional billing at mismatched levels

The facility bill shows `99285` (Level 5). The physician bill shows `99284` (Level 4). Or vice versa. Neither side has to match the other under CMS rules — they are coded independently — but a significant mismatch is a flag that one side's coding may be aggressive. The lower-level side is generally the better-supported coding.

If you are contesting the facility level, citing the physician's own coding at a lower level is a strong evidence point in the dispute letter.

## The patient-side test: did your visit actually warrant Level 5 or critical care?

You don't need the chart to start the dispute. Use the questions below as a self-check against the visit you remember. If you answer "no" to most of them and your bill shows `99285`, `99291`, or `99292`, the line is worth requesting documentation for.

**For 99285 (Level 5 ED E/M):**

- Did the ED team treat you as if there was a real chance you might decompensate? (Continuous cardiac monitoring, frequent reassessment, escalation paths discussed.)
- Were multiple body systems actively involved in the presenting problem? (Not just tested — actively involved.)
- Did the physician spend substantial time in active management decisions? (As opposed to ordering tests, then revisiting only after results.)
- Was hospital admission seriously considered or did it actually happen?
- Was the discharge plan complex (multiple medications, multiple specialist follow-ups, return precautions specific to a high-risk diagnosis)?

If you answered "no" to most and were discharged home stable in 60–120 minutes with routine follow-up, the visit is more consistent with Level 3 or Level 4.

**For 99291 / 99292 (Critical Care):**

- Was a code or rapid response activated?
- Were you on continuous monitoring with frequent intervention adjustments?
- Did the physician spend most of the documented time at your bedside actively managing your condition, rather than being available between tests?
- Was there a clinical event — hypotension, hypoxia, altered mental status, active bleeding, arrhythmia — that the physician was actively treating?
- Did you receive vasopressors, intubation, defibrillation, IV antiarrhythmics, blood products, or another high-acuity intervention?

If you answered "no" to all of these and were discharged ambulatory the same day, critical care is the disputable line.

## How to dispute an ED E/M line item

The general dispute mechanics live in the [hospital bill dispute letter template](/blog/hospital-bill-dispute-letter-template) and the [4 real errors framework](/blog/hospital-bill-errors). ED E/M upcoding is a "contradictory evidence on the bill" dispute (the bill claims a level the documentation can't support). Specific steps:

1. **Request the full record.** Under [HIPAA, 45 CFR § 164.524](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.524), request the itemized bill (UB-04), the physician charge sheet (CMS-1500), the ED nursing record, the ED physician H&P and progress notes, and the discharge summary. The hospital has 30 days. Electronic copies cannot carry per-page fees.

2. **Request the facility acuity grid.** Specifically ask: "Please provide the ED facility level coding methodology used to assign CPT 99285 to encounter [number], including the point-allocation system, the points assigned to this encounter, and the source documentation for each point." Hospitals are not required to publish their grid, but most will provide it on a specific written request because failing to defend the coding on request is itself a billing-compliance risk.

3. **Compare to the documented care.** Walk through the rubric question by question against the H&P, nursing notes, and discharge summary. Identify specific points that lack documentation.

4. **Write the dispute letter.** Cite the specific CPT code, the specific elements of the code's definition not supported by the documentation, and the suggested rebill (`99283` or `99284` for a Level 5 dispute; the appropriate `99281`–`99285` level for a critical-care dispute). Reference NCCI policy on modifier `-25` if applicable.

5. **Send to the right place.** Hospital billing department for facility charges; the physician group's billing office for professional charges. They are separate bills with separate appeals processes.

6. **If the bill triggered insurance,** also file with the insurer asking for a code review. Insurers periodically audit ED upcoding and have processes for code-level appeals.

7. **Pause collections.** A documented written dispute typically pauses collections activity on the disputed amount under the Fair Debt Collection Practices Act. The dispute letter should state this explicitly.

## Frequently asked questions

**What's the difference between CPT 99284 and 99285?**
Both are high-acuity codes for the ED facility and professional E/M. `99284` (Level 4) is for moderate-to-high complexity decision-making — a workup that's serious but not immediately life-threatening (chest pain with normal workup, dehydration requiring IV, complex laceration). `99285` (Level 5) requires high-complexity decision-making for a problem with significant threat of life or function. The chart documentation has to support the upgrade — number of body systems, complexity of data, level of management risk.

**Can I be billed at Level 5 just because I had a lot of tests?**
The hospital's facility grid sometimes assigns points to tests in a way that mechanically flags Level 5 from volume alone. But the underlying CPT level is about the *complexity* of the decision-making, not the test count. A bill at Level 5 based on a battery of low-yield tests for a benign complaint is the prototypical upcoding pattern. Request the grid, the points, and the supporting documentation, and challenge any points that don't reflect actual high-acuity work.

**Can the same encounter be billed at both 99285 and 99291?**
Not by the same physician. Critical care (`99291`) replaces, rather than adds to, a Level 1–5 E/M for the same encounter by the same provider. A bill that lists both for the same provider on the same encounter is internally inconsistent — that combination is itself a dispute point.

**What if my insurance already paid the Level 5 charge?**
You can still dispute it. The patient cost-share (deductible, coinsurance) is calculated as a percentage of the charge. Lowering the level lowers the charge and lowers your share. Insurance also has clawback rights against the hospital if the coding was unsupported.

**Why does my bill have a Level 5 charge AND a procedure charge?**
That's the modifier `-25` pattern. Both lines are billable only if the E/M was significant and separately identifiable from the procedure's normal pre/post evaluation. Pull the physician note and check what was evaluated beyond the procedure itself. If there's no documented separate workup, the `-25` E/M is challengeable under [unbundling-style rules](/blog/hospital-bill-unbundling).

**Does the No Surprises Act help here?**
Not directly for the level coding, but if the ED visit was at an in-network hospital and the physician group was out-of-network (or vice versa for ancillary providers), the [No Surprises Act](/blog/no-surprises-act-explained) caps your cost-share at the in-network rate. Code-level upcoding and NSA balance-billing are separate disputes that can both apply to the same bill.

**How long do I have to dispute?**
There's no single federal deadline, but practical limits matter. Insurance internal appeals typically run 180 days from the EOB. Hospital billing departments will engage longer for active accounts. Once the bill is in collections, the FDCPA-based dispute pause window is 30 days from the first collector contact. Earlier is better.

## Where TallyMD fits in

The five-level rubric and the critical-care definition are not hard to learn. Doing the audit yourself takes 2–4 hours per bill: request the documentation, learn the rubric, walk the chart, draft the letter. After the first one it gets faster, but the first one is a project.

I built **TallyMD** to do the line-by-line audit in 60 seconds. Upload the itemized bill — UB-04, CMS-1500, or hospital-formatted PDF — and the system parses every line into the [9-column structure](/blog/how-to-read-an-itemized-hospital-bill), flags ED E/M lines billed at higher levels than the documented interventions support, checks modifier `-25` add-ons against the paired procedure codes, and drafts the dispute letter citing the specific CPT codes, the level definitions, and the documentation gaps. **$39 flat, refundable within 14 days if we don't find anything worth disputing. Files deleted after the audit.**

[**Audit your ER bill in 60 seconds for $39 →**](/hospital-bill-audit)

## Related reading

- [Hospital Bill Revenue Codes Decoder](/blog/hospital-bill-revenue-codes) — `0450` ER and the codes that pair with `99281`–`99285`
- [How to Read an Itemized Hospital Bill](/blog/how-to-read-an-itemized-hospital-bill) — the 9 columns of the UB-04, including the CPT column
- [The 4 Real Errors on Your Hospital Bill](/blog/hospital-bill-errors) — the framework ED E/M upcoding falls under (contradictory evidence on the bill)
- [What Is Unbundling on a Hospital Bill](/blog/hospital-bill-unbundling) — the modifier `-25` pattern in more detail
- [Trauma Activation Fee Dispute](/blog/trauma-activation-fee-dispute) — the other major ED line that gets disputed, governed by `0681`–`0684`
- [No Surprises Act Explained](/blog/no-surprises-act-explained) — when the ED physician group is out-of-network at an in-network facility
- [Hospital Bill Dispute Letter Template](/blog/hospital-bill-dispute-letter-template) — the letter format for an E/M-level dispute
- [How to Find Duplicate Charges](/blog/how-to-find-duplicate-charges-on-hospital-bill) — same-day E/M repetition checks
- [How to Negotiate a Hospital Bill You Can't Afford](/blog/how-to-negotiate-a-hospital-bill) — what to do with whatever balance survives the audit
- [Bill of the Month: a $21,485 ER bill audited line by line](/blog/bill-of-the-month-may-2026) — the audit applied to a real composite ER case

---

*This post is general information, not legal, medical, or financial advice. CPT code definitions and ED facility coding methodologies vary by payer, hospital, and date of service. The federal citations referenced here — 45 CFR § 164.524, HHS-OIG Work Plan W-00-24-35877, the CMS NCCI Policy Manual, the AMA CPT Codebook 2026, and the ACEP ED Facility Level Coding Guidelines — are current as of the last-reviewed date above. For complex cases involving large balances, active collections, or litigation, consult a healthcare attorney or licensed patient advocate in your state.*
