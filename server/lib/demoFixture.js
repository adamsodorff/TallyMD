/**
 * Canned analysis used when ANTHROPIC_API_KEY is not configured.
 * Lets developers and demo viewers see the full UI flow without burning credits.
 *
 * This is a real, accurate analysis of the sample bill in /samples/sample-bill.pdf
 * (Medicare rates approximate, current as of 2024 fee schedule).
 */
export const DEMO_ANALYSIS = `# STEP 1 — BILL SUMMARY

**Provider:** Regional Medical Center, Springfield, IL
**Date of service:** March 14, 2025
**Visit type:** Emergency Department
**Total billed:** $7,960.00
**Patient responsibility:** $1,200.00

This is an ER visit billed at hospital chargemaster rates, with insurance adjustments already applied. Despite insurance covering the bulk, several line items appear inflated or duplicated and warrant scrutiny before paying.

# STEP 2 — LINE ITEM ANALYSIS

**CPT 99284 — Emergency Department Visit, Level 4** — $2,840.00
Medicare reimbursement: ~$245. Billed at roughly **11.6× Medicare**, far above the 300% threshold. ⚠️ **OVERPRICED**

**CPT 36415 — Venipuncture (blood draw)** — $45.00
Medicare reimbursement: ~$3. Hospital chargemaster markup is typical for this code. ✅ **LOOKS FAIR** (in context of hospital billing)

**CPT 80053 — Comprehensive Metabolic Panel** — $385.00 (FIRST INSTANCE)
Medicare reimbursement: ~$14. Significantly above 300% threshold. ⚠️ **OVERPRICED**

**CPT 80053 — Comprehensive Metabolic Panel** — $385.00 (SECOND INSTANCE, SAME DATE)
Same code billed twice on the same date of service with no clinical justification. 🚨 **POTENTIAL ERROR — DUPLICATE BILLING**

**CPT 85025 — Complete Blood Count w/ Differential** — $220.00
Medicare reimbursement: ~$10. ⚠️ **OVERPRICED**

**CPT 71046 — Chest X-ray, 2 views** — $485.00
Medicare reimbursement: ~$50. ⚠️ **OVERPRICED**

**CPT 74176 — CT Abdomen/Pelvis without contrast** — $3,200.00
Medicare reimbursement: ~$280. Billed at **11.4× Medicare**. ⚠️ **OVERPRICED**

**HCPCS A4216 — Sterile saline solution, 10 mL** — $92.00
Standard supply. Wholesale cost is typically under $1. 🚨 **POTENTIAL ERROR — EXTREME SUPPLY MARKUP**

**HCPCS A4550 — Surgical gloves, sterile pair** — $68.00
Standard supply. Wholesale cost ~$0.50. Bundled into the visit fee under most carrier contracts. 🚨 **POTENTIAL ERROR — UNBUNDLED SUPPLY**

**CPT J7030 — Normal saline IV infusion 1000mL** — $240.00
The infusion solution itself should be inexpensive. ⚠️ **OVERPRICED**

# STEP 3 — ERRORS AND WINS

1. **Duplicate CPT 80053 ($385.00)** — Same comprehensive metabolic panel billed twice on the same date with no justification. *Recommended action:* dispute one of the two charges; request medical records documenting whether two separate panels were ordered.

2. **Saline flush extreme markup ($92.00)** — Standard supply billed at over 90× wholesale. Likely should be bundled into the visit charge. *Recommended action:* request itemization showing why this was billed separately; ask for self-pay rate.

3. **Surgical gloves unbundled ($68.00)** — Sterile gloves are routine ER supplies and standardly included in the facility fee. *Recommended action:* dispute as unbundled charge.

4. **ER Visit Level 4 ($2,840)** — At 11.6× Medicare, this is well outside accepted commercial-rate norms. *Recommended action:* request the hospital's published self-pay rate or apply for financial assistance.

5. **CT Abdomen/Pelvis ($3,200)** — At 11.4× Medicare. *Recommended action:* request self-pay rate; many hospitals reduce CT charges 60–80% for self-pay or financial-hardship patients.

# STEP 4 — TOTAL ESTIMATED SAVINGS

- **Original bill total:** $7,960.00
- **Patient responsibility (post-insurance):** $1,200.00
- **Estimated disputable amount:** $545–$1,200
  - Duplicate CMP: $385
  - Unbundled supplies (saline + gloves): $160
  - Overpriced ER + CT (if applying for self-pay/financial assistance reduction): up to full $1,200

**Realistic savings range:**
- **Conservative:** $385 (just remove the duplicate CMP)
- **Moderate:** $545 (remove duplicate + unbundled supplies)
- **Aggressive:** $800–$1,200 (above + financial assistance application or self-pay rate negotiation)

# STEP 5 — DISPUTE LETTER

---

**To:** Medical Billing Department
Regional Medical Center
1200 Medical Plaza Drive
Springfield, IL 62701

**Re:** Patient: Jane A. Smith
Account #: 8821-44-9302
Date of Service: 03/14/2025

---

Dear Medical Billing Department,

I am writing to formally dispute several charges on the above-referenced account and to request a comprehensive review of the bill associated with my visit on March 14, 2025.

After careful review, I have identified the following specific concerns:

1. **Duplicate billing of CPT 80053 (Comprehensive Metabolic Panel).** This code appears twice on the same date of service, each at $385.00, with no documented clinical justification for two separate panels. I request that one of these charges be removed.

2. **Unbundled supply charges.** HCPCS A4216 (sterile saline, $92.00) and HCPCS A4550 (sterile surgical gloves, $68.00) appear to have been billed as unbundled line items. Standard surgical supplies of this nature are customarily included in the facility fee for an ER visit. I request these charges be reviewed and adjusted accordingly.

3. **Charges significantly exceeding reasonable rates.** Several charges — including CPT 99284 (ER Visit Level 4, $2,840.00) and CPT 74176 (CT Abdomen/Pelvis, $3,200.00) — are billed at more than 11 times the Medicare reimbursement rate. I request the hospital's published self-pay/cash discount rate be applied to my account, or that I be advised in writing why these rates do not apply.

In addition, I request the following:

- **A fully itemized bill** for this date of service, including all CPT codes, HCPCS codes, descriptions, individual charges, and any quantities billed.
- **A review of my eligibility for financial assistance and charity care programs.** Federal regulations under section 501(r) of the Internal Revenue Code require nonprofit hospitals to make these programs available, and I would like to be considered for any aid for which I qualify.
- **Confirmation of compliance with the No Surprises Act** (effective January 1, 2022) for any out-of-network providers involved in my emergency care.

Please consider this letter formal notice of dispute on the items listed above. I am willing to pay the validated portion of my account once these items have been reviewed, but I cannot remit payment in full until these concerns are addressed.

I respectfully request a written response within **30 days** of receipt of this letter, including any adjustments made and an updated statement.

Thank you for your prompt attention to this matter.

Sincerely,

Jane A. Smith
[Address]
[Phone]
[Email]

---`;
