---
title: "Bill of the Month: A $21,485 ER Bill, Audited Line by Line"
description: "A bike accident, a CT, a forearm cast, and a bill that didn't make sense. After a full audit, $9,440 came off — here's the line-by-line walkthrough."
slug: bill-of-the-month-may-2026
date: 2026-05-11
readTime: "10 min read"
author: "Adam Sodorff"
---

A $21,485 ER bill landed in the mail after what should have been a straightforward visit: a bike crash, a CT, a forearm fracture, a cast, ibuprofen, discharge. Three weeks later, after a line-by-line audit and a written dispute, $9,440 came off the bill — a 44% reduction without negotiating a single penny on the underlying prices.

This is the first post in a series called **Bill of the Month**. Once a month, I'll audit one hospital bill end-to-end and publish the findings. The point isn't to dunk on a specific hospital — the patterns repeat across the industry, and the same four error categories show up on a real percentage of bills.

> **About this case.** This is a composite case study based on patterns in real hospital bills and the federal rules that govern them. The patient's name, the hospital, and a handful of identifying details have been changed; the bill structure, the CPT codes, the revenue codes, and the federal rules cited are all real, and the resolutions reflect how audits of bills like this typically play out. Future entries in this series will include real bills published with patient permission — see the note at the end if you'd like to submit one.

## The scenario

The patient — let's call her Maya — was riding her bike home from work when a car door opened in front of her. She went over the handlebars, landed on her right wrist, and walked into an ER about 20 minutes later with a deformed forearm, scraped palms, and a sore neck.

The ER triaged her, took vitals (stable), ordered a CT of the head and C-spine to rule out anything serious, and an X-ray of the forearm. Both CTs came back clean. The forearm was a closed distal radius fracture. An orthopedic resident reduced and casted it in the ED. Total time in the department: about four hours. She walked out with a short arm cast, a sling, ibuprofen 600mg, and a referral to ortho clinic.

Two weeks later, the bill showed up.

## The bill

Here's the itemized bill, simplified. Revenue codes (the four-digit codes hospitals use to categorize charges) on the left, CPT/HCPCS codes where applicable, and the charges as they appeared.

| Rev | CPT / HCPCS | Description | Charge |
| --- | --- | --- | --- |
| 0450 | 99284 | ED visit, high complexity | $4,180 |
| 0683 | G0390 | Trauma activation, Level III | $8,345 |
| 0960 | — | ED physician professional fee | $1,420 |
| 0510 | — | Orthopedic consult, ED | $865 |
| 0351 | 70450 | CT head w/o contrast | $1,820 |
| 0352 | 72125 | CT cervical spine w/o contrast | $2,140 |
| 0320 | 73090 | X-ray forearm, 2 views | $340 |
| 0351 | 70450-26 | Radiology professional read, CT head | $195 |
| 0351 | 70450-26 | Radiology professional read, CT head | $195 |
| 0710 | 25605 | Closed Tx, distal radius fracture w/ manipulation | $1,650 |
| 0710 | 29075 | Application, short arm cast | $620 |
| 0270 | A4590 | Cast supplies, fiberglass | $215 |
| 0270 | — | Cast padding / stockinette | $135 |
| 0270 | — | Procedure tray, casting | $85 |
| 0270 | — | IV start kit | $125 |
| 0250 | — | Lidocaine 1%, 10 mL | $90 |
| 0250 | — | Pharmacy: ibuprofen 600mg, acetaminophen 650mg | $35 |
|  |  | **Line items sum to** | **$22,455** |
|  |  | **Stated subtotal on bill** | **$22,600** |
|  |  | Insurance contractual adjustment | −$1,115 |
|  |  | **Patient responsibility** | **$21,485** |

Insurance was a PPO. The hospital and ED physician group were in-network. The radiologist who read the head CT was out-of-network — a fact buried in the EOB but not flagged on the bill.

Five things are wrong with this bill. Together they account for $9,440 — 44% of what Maya is being asked to pay. Working through them in order of dollar impact. (Three of the five — duplicate radiology read, unbundled supplies, math error — are what [TallyMD's $39 audit](/hospital-bill-audit) catches automatically; the trauma activation and NSA findings are flagged in the dispute letter via manual review.)

## The findings

### Finding 1: Trauma activation fee ($8,345) — should not have been billed at all

The biggest single line item on the bill is a trauma team activation, Level III, billed under revenue code 0683 with HCPCS G0390. It accounts for nearly 40% of what Maya is being asked to pay.

To bill a trauma activation lawfully, three things have to be true:

1. The hospital is a verified or state-designated trauma center.
2. The trauma team is activated **before the patient arrives**, based on EMS pre-notification or the hospital's published activation criteria.
3. The trauma team actually responds and evaluates the patient.

Maya walked in. There was no EMS transport and no pre-notification. The treating physician was an emergency physician, not a trauma surgeon. The chart contained no trauma flow sheet, no trauma surgeon note, and no trauma team activation log entry for her arrival.

Per the September 2025 HHS-OIG audit (Report A-01-23-00500), **77% of Medicare trauma team activation claims did not comply with federal billing requirements**, and the most common deficiencies were exactly this pattern: missing pre-hospital notification, missing trauma team evaluation, or both.

**Dispute language to use:**

> I am disputing the trauma activation fee billed under revenue code 0683 in the amount of $8,345 on date of service [X]. Per CMS billing requirements and the September 2025 HHS-OIG audit (Report A-01-23-00500), trauma team activation requires (1) pre-hospital notification consistent with the hospital's activation criteria, (2) actual response by the trauma team, and (3) trauma team evaluation of the patient. The patient was a walk-in, the chart contains no trauma surgeon evaluation, and no trauma activation log entry exists for the date and time of arrival. I request that this charge be removed.

**Typical resolution:** Full removal, usually within 2–4 weeks of a certified-mail dispute. The OIG audit is strong leverage — hospitals rarely defend trauma activations against documented walk-in patterns once it's cited.

### Finding 2: Duplicate radiology read ($195) — same code, same modifier, same date

Two charges, both CPT 70450 with modifier -26 (the professional component — i.e., the radiologist's interpretation), same date, same amount. The hospital was billing twice for one read of the head CT.

This is the textbook duplicate: same code, same modifier, same date, same charge. There is no clinical reason to interpret a single CT twice. If a second radiologist had over-read it for a second opinion, that would typically appear with a -77 modifier, not a repeated -26.

**Dispute language to use:**

> Line items showing CPT 70450 with modifier -26 are billed twice on [date] at $195 each. Same code, same modifier, same date. Per CPT guidance, this represents a duplicate professional component charge. I request removal of one of the two line items.

**Typical resolution:** Full removal within 1–3 weeks. Duplicate line items with matching code, modifier, and date are among the cleanest dispute categories — hospitals almost never argue against them.

### Finding 3: Unbundled cast supplies ($435) — already included in the application code

Three line items totaling $435 were billed alongside CPT 29075 (application of a short arm cast):

- Cast supplies, fiberglass — $215
- Cast padding / stockinette — $135
- Procedure tray, casting — $85

Per CPT guidelines and NCCI edits, the cast application code 29075 already includes the routine supplies needed to apply the cast: padding, stockinette, the fiberglass or plaster material, and the tray. Billing these as separate line items is the textbook example of unbundling.

The lidocaine and the IV start kit were closer calls. Lidocaine for a fracture reduction is sometimes separately billable if used as a hematoma block; the IV start kit is generally bundled into the ED facility fee but the rule isn't airtight. Those got flagged as "ask the hospital to justify," not as definitive errors. Confidence is your most valuable thing in a dispute letter — overreaching weakens the parts that are airtight.

**Dispute language to use:**

> Line items for cast supplies ($215), cast padding/stockinette ($135), and a casting procedure tray ($85) are billed alongside CPT 29075 (application, short arm cast) on [date]. Per CPT guidelines and NCCI Column 1 / Column 2 edits, routine supplies required to perform a cast application are included in the parent procedure code and are not separately billable. I request removal of all three line items totaling $435.

**Typical resolution:** Removal of the routine supply line items, often without an explicit acknowledgment of unbundling. Hospitals usually reframe the change as "coding review" or "supply charges adjusted."

> **Want the same line-by-line check on your own bill in 60 seconds?** [TallyMD's $39 audit](/hospital-bill-audit) runs the duplicate / math / unbundling / contradictory-evidence checks automatically and drafts the dispute letter for you. Full refund within 14 days — including if we find nothing worth disputing.

### Finding 4: Math error ($145) — line items don't sum to the stated subtotal

Add up every line item on the bill: **$22,455**. The stated subtotal: **$22,600**. The gap: **$145**, in the hospital's favor.

This isn't an interpretive dispute. The math has to reconcile. Either the line items are wrong or the subtotal is wrong; the hospital has to fix it.

A common patient instinct on a math error is to skip it because it's "only" $145 — but the principle matters. If the bill's basic arithmetic doesn't hold, every other number on it is questionable, and an unreconciled subtotal is exactly the kind of thing that gets a billing department to take the rest of the dispute seriously.

**Dispute language to use:**

> Adding the line item charges as printed on the itemized bill yields a total of $22,455. The stated subtotal is $22,600. The difference of $145 is not accounted for by any insurance adjustment, payment, or contractual write-off shown on the bill. I request a corrected, fully reconciled itemized statement.

**Typical resolution:** Reissued bill with corrected math. The subtotal is adjusted down to match the line items, returning the gap to the patient.

### Finding 5: Balance billing on the radiology read ($320 — No Surprises Act violation)

This one took the longest to surface, and it's the one most patients never catch.

The hospital was in-network. The ED physician group was in-network. But the radiologist who read the head CT was out-of-network — a detail buried in the EOB. The hospital had billed the radiologist's professional component to the insurer, who paid it at out-of-network rates, and the patient was being charged the difference.

Maya's out-of-network share for that read was $320 above what an in-network read would have cost.

Under the No Surprises Act, this is a textbook protected scenario: an out-of-network ancillary provider (radiology) at an in-network facility, for a service the patient had no meaningful ability to choose. The patient's cost-sharing has to be calculated at in-network rates, full stop. The radiologist and the insurer settle the rest between themselves through the federal Independent Dispute Resolution process — that's not the patient's problem.

**Dispute language to use:**

> The bill includes charges for an out-of-network radiology read (CPT 70450-26) performed at an in-network facility on [date]. Per the No Surprises Act (45 CFR § 149.110), cost-sharing for out-of-network ancillary providers at in-network facilities must be calculated at the in-network rate, and balance-billing the difference is prohibited. I request that the patient's cost-sharing for this service be recalculated at in-network rates and that any balance-billed amount be removed from the account.

**Typical resolution:** Patient share recalculated at in-network rates; the balance-billed difference removed. The hospital and insurer settle the remainder through federal Independent Dispute Resolution. NSA findings often take 4–8 weeks to fully resolve because the dispute loops in the insurer, not just the provider.

## The total

| Original patient responsibility | $21,485 |
| --- | --- |
| Trauma activation removed | −$8,345 |
| Duplicate radiology read removed | −$195 |
| Unbundled cast supplies removed | −$435 |
| Math error corrected | −$145 |
| Balance billing corrected (NSA) | −$320 |
| **Final patient responsibility** | **$12,045** |

Total reduction: **$9,440, or 44% of the original bill** — with no negotiating on the underlying prices and no charity care applied. Maya could have applied for the hospital's Financial Assistance Policy on top of these corrections, which is a separate process and out of scope for an audit, but worth knowing about (see [how to negotiate a hospital bill you can't afford](/blog/how-to-negotiate-a-hospital-bill) for the full sequence).

### What was not flagged on this bill

A few things on this bill looked outrageous but weren't disputable as errors. The dispute letter specifically did not mention any of them:

- **The ED facility fee of $4,180.** That's 99284 priced at the hospital's chargemaster rate — high but legal. ED facility fees vary wildly across hospitals, and there is no federal rule capping them. This is a negotiation lever (charity care, prompt-pay, settlement), not a dispute lever.
- **The orthopedic consult of $865.** A consult charge for a fracture reduction is standard. The price is steep; the existence of the charge is fine.
- **The pharmacy charge of $35 for two over-the-counter pills.** You can buy a bottle of ibuprofen at CVS for less. That doesn't make it an error. It's an outrageous price, which is legal.
- **The contractual adjustment of −$1,115.** That's the discount the insurance company already applied. It's not a "savings" the patient gets to claim or negotiate further — it's the system working as designed.

Confusing these with errors is what gets dispute letters round-filed. Hospital billing departments have seen every "this is unfair" letter in the book. They take the documented-error letters seriously. The rest get round-filed.

### What this took, time-wise

End to end, an audit and dispute like this takes about 20–25 hours of patient time spread across three weeks — pulling the itemized bill, pulling the EOB, looking up the CPT codes, writing the letter, mailing it certified, following up on the response, escalating one finding to a supervisor.

That's why most patients don't do it. It's not that the framework is hard; it's that the time cost — when you're also working full time and dealing with a fracture and managing follow-up appointments — is a lot to ask. Most patients see the bill, swear at it, and pay.

## How TallyMD compresses this

TallyMD's $39 audit scans your bill against four categories: **duplicate line items, math discrepancies, suspected unbundling, and contradictory evidence on the bill**. On this case, the automated audit would auto-detect three of the five findings above — the duplicate radiology read, the unbundled cast supplies, and the math discrepancy, totaling $775 in disputable charges. The trauma activation fee and the No Surprises Act balance-billing claim required deeper review beyond what the automated audit produces; together those represent the remaining $8,665.

Most bills can be substantially reduced by the four automated categories alone. **$39 flat. Sixty seconds. Full refund within 14 days — including if we find nothing worth disputing.**

[Audit your bill at tallymd.com →](/hospital-bill-audit)

You can also [download a sample audit report (PDF)](/sample-report.pdf) to see what TallyMD's $39 audit produces on a bill like this one.

## About this series

**Bill of the Month** is a monthly post in which I audit one hospital bill end-to-end and publish the findings. Next month's entry is an ambulance bill — a category where most charges are technically valid but patients routinely walk away owing less than they're billed.

Some entries will be composite case studies like this one — patterns assembled from real hospital bills with identifying details changed — and some will be real bills published with the patient's written permission. Each post will say which it is in the opening section.

If you have a hospital bill you'd be willing to share for a future post, email a redacted copy to bills@tallymd.com. Real bills published anonymously, identifying details stay private, audit is on the house.

## Related reading

- [How to read an itemized hospital bill](/blog/how-to-read-an-itemized-hospital-bill) — the column-by-column decoder used to find every finding above
- [How to find duplicate charges on your hospital bill](/blog/how-to-find-duplicate-charges-on-hospital-bill) — the $195 duplicate radiology read in this audit, deep-dived with more examples
- [The 4 real errors on your hospital bill](/blog/hospital-bill-errors) — the framework this audit was built around
- [Trauma activation fee: how to dispute a massive ER charge](/blog/trauma-activation-fee-dispute) — the $8,345 finding in this audit, deep-dived
- [What is unbundling on a hospital bill](/blog/hospital-bill-unbundling) — the $435 finding, with more examples
- [The No Surprises Act explained](/blog/no-surprises-act-explained) — why the $320 balance bill came off
- [Hospital bill dispute letter template](/blog/hospital-bill-dispute-letter-template) — the full template used to write the dispute
- [How to negotiate a hospital bill you can't afford](/blog/how-to-negotiate-a-hospital-bill) — what to do with the remaining $12,045

---

*This is a composite case study. The patient's name and identifying details have been changed; the bill structure, CPT codes, federal rules cited, and the dispute resolutions are drawn from how audits of bills like this typically play out. Nothing in this post is legal, medical, or financial advice.*
