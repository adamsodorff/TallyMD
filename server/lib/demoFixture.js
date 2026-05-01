/**
 * Canned analysis used when ANTHROPIC_API_KEY is not configured.
 * Lets developers and demo viewers see the full UI flow without burning credits.
 *
 * This is a v2-format analysis of the sample bill in /samples/sample-bill.pdf
 * (Regional Medical Center ER visit, $7,960 total, $1,200 patient responsibility).
 * Calibrated to prompt v2: 3-category framework (BILLING ERROR / HIGH MARKUP / FAIR),
 * two-letter output (cooperative + escalation), expanded 501(r) financial assistance.
 */
export const DEMO_ANALYSIS = `# STEP 1 — BILL SUMMARY

**Provider:** Regional Medical Center, Springfield, IL (likely nonprofit community hospital)
**Date of service:** March 14, 2025
**Visit type:** Emergency Department visit
**Total amount billed:** $7,960.00
**Patient responsibility (after insurance):** $1,200.00

This is an ER visit. Insurance has applied negotiated rates and paid most of the balance, leaving the patient with $1,200 in copay/coinsurance/deductible. The audit focuses on errors that, if corrected, would reduce the gross bill (and therefore the patient's proportional share), plus opportunities to reduce the remaining $1,200 through financial assistance.

# STEP 2 — LINE ITEM ANALYSIS

**CPT 99284 — Emergency Department Visit, Level 4** — $2,840.00
Medicare reimbursement: approximately $245. While this is several multiples of Medicare, this is normal hospital chargemaster pricing for ED visits and the patient is insured (insurance has negotiated this down). ✅ **APPEARS FAIR**

**CPT 36415 — Venipuncture (blood draw)** — $45.00
Medicare reimbursement: approximately $3. Standard hospital chargemaster markup for a routine draw. ✅ **APPEARS FAIR**

**CPT 80053 — Comprehensive Metabolic Panel (first instance)** — $385.00
Medicare reimbursement: approximately $14. Single CMP for an ER patient with a clinical workup is appropriate. ✅ **APPEARS FAIR**

**CPT 80053 — Comprehensive Metabolic Panel (second instance, same date)** — $385.00
🚨 **BILLING ERROR (high confidence)** — The exact same CPT code billed twice on the same date of service with no clinical justification visible on the bill. Duplicate billing is the most common medical billing error. The bill contains no documentation of a repeat panel being clinically necessary.

**CPT 85025 — Complete Blood Count w/ Differential** — $220.00
Medicare reimbursement: approximately $10. Standard ER lab workup, single instance. ✅ **APPEARS FAIR**

**CPT 71046 — Chest X-ray, 2 views** — $485.00
Medicare reimbursement: approximately $50. Within typical hospital chargemaster pricing for radiology. ✅ **APPEARS FAIR**

**CPT 74176 — CT Abdomen/Pelvis without contrast** — $3,200.00
Medicare reimbursement: approximately $280. The chargemaster amount is high relative to Medicare, but the patient is insured and insurance has applied negotiated rates. ✅ **APPEARS FAIR**

**HCPCS A4216 — Sterile saline solution, 10 mL** — $92.00
🚨 **BILLING ERROR (high confidence)** — Standard hospital supplies (saline, gauze, gloves) are required to be bundled into the facility fee component of the ED visit code (CPT 99284). Billing this as a separate line item is double-billing for supplies already covered by the facility fee.

**HCPCS A4550 — Surgical gloves, sterile pair** — $68.00
🚨 **BILLING ERROR (high confidence)** — Same issue. Sterile surgical gloves are routine ED supplies and are included in the facility fee. Billing them separately is unbundling.

**CPT J7030 — Normal saline IV infusion 1000mL** — $240.00
The infusion service itself is a billable line, though the supply markup is high. Without more clinical context, this falls in the borderline range. ✅ **APPEARS FAIR**

# STEP 3 — FINDINGS

## A. Billing errors to dispute

1. **Duplicate CPT 80053 (Comprehensive Metabolic Panel)** — $385.00
   Same code, same date of service, no documented clinical justification for a repeat panel. The bill itself shows two identical line items.
   *Recommended action:* Request removal of the duplicate charge. Request the medical record showing whether two panels were actually ordered.

2. **HCPCS A4216 — Saline supply unbundled** — $92.00
   Standard supplies are required to be bundled into the facility fee for ED visits.
   *Recommended action:* Request removal as an unbundled charge.

3. **HCPCS A4550 — Surgical gloves unbundled** — $68.00
   Same issue. Sterile gloves are part of the facility fee, not a separate supply.
   *Recommended action:* Request removal as an unbundled charge.

**Total billing errors identified: $545.00**

## B. High-markup charges to negotiate

No charges flagged in this category. The patient is insured, so insurance has already applied negotiated rates to the chargemaster. High-markup negotiation typically applies to uninsured or self-pay patients facing the full chargemaster.

## C. Financial assistance opportunity (often the largest savings)

This is where the patient's biggest savings opportunity likely lives.

Under Section 501(r) of the Internal Revenue Code, nonprofit hospitals — which make up roughly 60% of US hospitals — are required by federal law to maintain a written Financial Assistance Policy (FAP) and offer free or discounted care to patients under a certain income threshold. Eligibility commonly extends to 200%–400% of the federal poverty level — which in many states means a family of four earning up to approximately $125,000 may qualify. Section 501(r)(5) further requires that FAP-eligible patients NEVER be charged more than the Amount Generally Billed (AGB) to insured patients.

Recommended actions:

- Request Regional Medical Center's Financial Assistance Policy and application form. Most hospitals have an online portal or a billing-office contact for this.
- Apply regardless of income level — many policies are more generous than patients expect.
- If the hospital is a nonprofit (most community hospitals are), cite Section 501(r) of the Internal Revenue Code in the request.
- A successful FA application could reduce the $1,200 patient balance by 50%–100% depending on income.

# STEP 4 — TOTAL ESTIMATED RECOVERY

- Original bill total: $7,960
- Total disputable: $545 (high-confidence billing errors only — what goes in the dispute letter)
- Total negotiable: $0 (no high-markup items applicable for an insured patient)
- Realistic best-case with negotiation: $545 (Y + W × 0.4 where W = 0)
- Maximum possible recovery if patient qualifies for full financial assistance: up to the full $1,200 patient responsibility

# STEP 5 — DISPUTE LETTERS

## Letter 1: Initial Dispute Letter (send this first)

Medical Billing Department
Regional Medical Center
1200 Medical Plaza Drive
Springfield, IL 62701

RE: Dispute of Charges — Account Number 8821-44-9302

Dear Billing Department,

I am writing to formally dispute several charges on the statement for services provided on March 14, 2025 (Account Number: 8821-44-9302). After careful review of the itemized charges, I have identified the following billing errors that I respectfully request be corrected.

1. **Duplicate billing of CPT 80053 (Comprehensive Metabolic Panel) — $385.00**

The bill shows two charges of $385.00 each for CPT 80053 on the same date of service, with no documented clinical justification for two separate panels. I request that one of these charges be removed.

2. **HCPCS A4216 (sterile saline solution) — $92.00**

Standard supplies of this nature are typically bundled into the facility fee component of the emergency department visit code (CPT 99284). Billing this as a separate line item appears to be unbundling. I request this charge be reviewed and adjusted.

3. **HCPCS A4550 (sterile surgical gloves) — $68.00**

Sterile gloves are routine emergency department supplies and are customarily included in the facility fee. I request this charge be reviewed and adjusted.

**Summary of disputed charges:**
- Duplicate CPT 80053: $385
- HCPCS A4216 unbundled: $92
- HCPCS A4550 unbundled: $68
- **Total disputed: $545**

**Additional requests:**

If not already provided, I request a complete itemized bill showing all charges with corresponding CPT/HCPCS codes, descriptions, quantities, and individual prices.

I request a copy of the hospital's Financial Assistance Policy and application form. If Regional Medical Center is a nonprofit organization, please note that Section 501(r) of the Internal Revenue Code requires nonprofit hospitals to maintain and provide a written Financial Assistance Policy to patients upon request.

I request copies of the medical records for this visit to substantiate the charges listed on this bill.

I am committed to paying all legitimate charges for medically necessary services that were actually provided. The discrepancies identified above represent billing errors that should be corrected. I respectfully request a written response within 30 days addressing each disputed item.

I am happy to work cooperatively with your billing department to resolve these issues promptly.

Sincerely,

[Patient name]
Account Number: 8821-44-9302
Date of Service: 03/14/2025

## Letter 2: Follow-up Escalation Letter (use only if Letter 1 receives no response after 30 days)

Medical Billing Department
Regional Medical Center
1200 Medical Plaza Drive
Springfield, IL 62701

RE: Follow-up on Dispute — Account Number 8821-44-9302

Dear Billing Department,

I sent a written dispute letter regarding the above-referenced account on [date of Letter 1] and have not received a substantive response within the 30-day period requested. I am writing to follow up and to advise that I am prepared to take further action if this matter is not resolved within the next 14 days.

The disputed charges remain:
- Duplicate CPT 80053: $385
- HCPCS A4216 unbundled: $92
- HCPCS A4550 unbundled: $68
- **Total disputed: $545**

If I do not receive a written response and corrected statement within 14 days, I am prepared to file complaints with the following:

- The Illinois Attorney General's Consumer Protection Division
- The Illinois Department of Public Health
- The hospital's accrediting body (e.g., The Joint Commission)
- If Regional Medical Center is a nonprofit organization, complaints regarding compliance with Section 501(r) of the Internal Revenue Code may also be referred to the Internal Revenue Service. Compliance with 501(r) is a condition of the hospital's tax-exempt status.

I am still willing to resolve this matter cooperatively. I would prefer to work with your billing department to correct the errors rather than escalate further. Please respond within 14 days.

Sincerely,

[Patient name]
Account Number: 8821-44-9302
Date of Service: 03/14/2025

*These letters were prepared with the assistance of TallyMD's automated bill review service. They are provided for informational purposes only and do not constitute legal advice. For complex disputes or large balances, consider consulting a healthcare advocate or attorney before sending.*`;
