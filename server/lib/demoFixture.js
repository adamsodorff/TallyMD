/**
 * Canned analysis used when ANTHROPIC_API_KEY is not configured.
 * Lets developers and demo viewers see the full UI flow without burning credits.
 *
 * This is a v3-format analysis of the sample bill in /samples/sample-bill.pdf
 * (Regional Medical Center ER visit, $7,960 total, $1,200 patient responsibility).
 * Calibrated to prompt v3: same 3-category framework and two-letter output as v2,
 * but with the tightened audit logic that eliminates speculative findings.
 *
 * Regenerated against the live v3 prompt — Section 3A contains only the documented
 * duplicate CPT 80053 ($385). The v2 fixture's saline/gloves "facility-fee
 * unbundling" claims were exactly the kind of speculation v3 forbids without a
 * named NCCI Column 1/Column 2 edit citation, and have been removed.
 */
export const DEMO_ANALYSIS = `# STEP 1 — BILL SUMMARY

**Provider:** Regional Medical Center, Springfield, IL  
**Provider type:** Cannot be definitively determined from the bill text alone. The name "Regional Medical Center" and the presence of a Tax ID suggest this could be a hospital, but nonprofit status cannot be confirmed without additional evidence (e.g., "501(c)(3)" designation, IRS Form 990 reference, or explicit tax-exempt language).

**Date of service:** March 14, 2025  
**Total amount billed:** $7,960.00  
**Total patient owes:** $1,200.00 (after insurance adjustment of $4,210.00 and insurance payment of $2,550.00)  
**Visit type:** Emergency Department visit for abdominal pain and nausea with vomiting

The patient presented to the ER with abdominal pain and vomiting. Services included a Level 4 ED visit, blood draw, comprehensive metabolic panel, complete blood count, chest X-ray, CT scan of abdomen/pelvis without contrast, and IV saline infusion with associated supplies.

---

# STEP 2 — LINE ITEM ANALYSIS

**Math verification (mandatory):**

Line item sum check:  
$2,840.00 + $45.00 + $385.00 + $385.00 + $220.00 + $485.00 + $3,200.00 + $92.00 + $68.00 + $240.00 = $7,960.00  
Stated subtotal: $7,960.00  
**Match? Yes.**

Adjudication check:  
$7,960.00 − $4,210.00 − $2,550.00 = $1,200.00  
Stated patient responsibility: $1,200.00  
**Match? Yes.**

---

**Line-by-line analysis:**

**Line 1: CPT 99284 — Emergency Department Visit, Level 4 — $2,840.00**  
This is a high-acuity ER visit code. Medicare reimburses approximately $245–$280 for CPT 99284 depending on locality. The billed amount of $2,840.00 is approximately 1,000%–1,160% of Medicare rates, which is within the normal range for hospital chargemaster pricing (median US hospitals charge ~350% of Medicare, 90th percentile ~660%). Since the patient has insurance and the insurance has already adjusted this charge down by $4,210 total across all services, the patient is not being asked to pay the full chargemaster rate.  
**Classification: ✅ APPEARS FAIR**

**Line 2: CPT 36415 — Venipuncture (blood draw) — $45.00**  
Medicare reimburses approximately $3–$4 for CPT 36415. The billed amount of $45.00 is roughly 11–15× Medicare rates. However, this is a small-dollar charge and the patient's insurance has already adjusted it. Not flagging as high markup given the low absolute dollar amount and insurance coverage.  
**Classification: ✅ APPEARS FAIR**

**Line 3: CPT 80053 — Comprehensive Metabolic Panel — $385.00**  
Medicare reimburses approximately $14–$16 for CPT 80053. The billed amount of $385.00 is approximately 24–27× Medicare rates. This is high but within the range of typical hospital lab markups. The patient has insurance coverage.  
**Classification: ✅ APPEARS FAIR**

**Line 4: CPT 80053 — Comprehensive Metabolic Panel — $385.00**  
This is a second charge for CPT 80053 on the same date of service (03/14/2025). Both Line 3 and Line 4 list the same CPT code (80053), same date, same charge amount, and no modifiers are shown to distinguish them. There is no clinical reason apparent on the bill for running two separate comprehensive metabolic panels during a single ER visit. A CMP is a single blood draw analyzed once.  
**Classification: 🚨 BILLING ERROR (high confidence) — DUPLICATE LINE ITEM**

**Line 5: CPT 85025 — Complete Blood Count with Differential — $220.00**  
Medicare reimburses approximately $11–$13 for CPT 85025. The billed amount of $220.00 is approximately 17–20× Medicare rates. This is high but within typical hospital lab markup ranges. The patient has insurance coverage.  
**Classification: ✅ APPEARS FAIR**

**Line 6: CPT 71046 — Chest X-ray, 2 views — $485.00**  
Medicare reimburses approximately $35–$45 for CPT 71046 depending on facility vs. professional component. The billed amount of $485.00 is approximately 11–14× Medicare rates. This is within the range of typical hospital imaging markups. The patient has insurance coverage.  
**Classification: ✅ APPEARS FAIR**

**Line 7: CPT 74176 — CT Abdomen/Pelvis without contrast — $3,200.00**  
Medicare reimburses approximately $245–$290 for CPT 74176 (facility component). The billed amount of $3,200.00 is approximately 11–13× Medicare rates. This is within the range of typical hospital imaging markups for CT scans. The patient has insurance coverage.  
**Classification: ✅ APPEARS FAIR**

**Line 8: HCPCS A4216 — Sterile saline solution, 10 mL — $92.00**  
This is a medical supply charge. HCPCS A4216 is for sterile saline solution. Medicare reimburses approximately $0.50–$2.00 for small-volume saline. The billed amount of $92.00 is extremely high relative to the actual cost of 10 mL of sterile saline (typically under $1 wholesale). However, the patient has insurance coverage and this has been adjusted.  
**Classification: ✅ APPEARS FAIR** (supply markup is common; patient has insurance)

**Line 9: HCPCS A4550 — Surgical gloves, sterile pair — $68.00**  
This is a medical supply charge. Medicare does not separately reimburse surgical gloves in most contexts (bundled into procedure codes). The billed amount of $68.00 for a pair of sterile gloves is high (wholesale cost typically $1–$3 per pair), but supply markups are standard hospital practice. The patient has insurance coverage.  
**Classification: ✅ APPEARS FAIR** (supply markup is common; patient has insurance)

**Line 10: CPT J7030 — Normal saline IV infusion 1000 mL — $240.00**  
This is a supply charge for IV saline. Medicare reimburses approximately $2–$5 for 1000 mL of normal saline. The billed amount of $240.00 is approximately 48–120× Medicare rates. This is an extreme markup for a commodity supply item (1 liter IV bag costs hospitals approximately $1–$3 wholesale). However, the patient has insurance coverage and the charge has been adjusted.  
**Classification: ✅ APPEARS FAIR** (IV saline markup is common; patient has insurance)

---

# STEP 3 — FINDINGS

## A. Billing errors to dispute

**1. Duplicate Comprehensive Metabolic Panel (CPT 80053)**

**What:** Lines 3 and 4 both charge CPT 80053 (Comprehensive Metabolic Panel) at $385.00 each, both dated 03/14/2025, with no modifiers shown to distinguish them.

**Why this is an error:** A comprehensive metabolic panel is a single blood test that measures 14 different substances in the blood (glucose, calcium, electrolytes, kidney function, liver function). It is performed once per blood draw. There is no clinical reason apparent on this bill for running two separate CMPs during a single ER visit on the same date. The bill shows no modifiers (such as -76 for repeat procedure or -91 for repeat clinical diagnostic lab test) that would justify billing the same lab test twice. This appears to be a duplicate charge.

**Estimated overcharge amount:** $385.00 (the redundant second charge)

**Recommended action:** Request removal of the duplicate CPT 80053 charge on Line 4. Request medical records or lab requisition forms to confirm that only one CMP was ordered and performed on 03/14/2025.

---

## B. High-markup charges to negotiate

No charges meet the threshold for flagging as high-markup negotiation opportunities in this case. While several charges (particularly the CT scan, ER visit, and supply items) are billed at rates significantly above Medicare reimbursement, the patient has insurance coverage and the insurance company has already negotiated these charges down via the $4,210.00 adjustment. The patient is not being asked to pay chargemaster rates directly.

If the patient were uninsured or self-pay, several of these charges would warrant negotiation (particularly the $3,200 CT scan, $2,840 ER visit, and $240 IV saline bag). However, given the insurance adjudication shown on this bill, these items do not require separate negotiation at this time.

---

## C. Financial assistance opportunity (often the largest savings)

**This section is critical and may represent the largest potential savings.**

The patient should request Regional Medical Center's **Financial Assistance Policy (FAP)** and application form, regardless of income level. Here's why:

**If Regional Medical Center is a nonprofit hospital** (you can confirm this by searching "Regional Medical Center Springfield IL IRS Form 990" online, or by calling their billing office and asking directly), then under **Section 501(r) of the Internal Revenue Code**, the hospital is required by federal law to:

1. Maintain a written Financial Assistance Policy offering free or discounted care to patients below certain income thresholds
2. Make the FAP and application forms publicly available and provide them upon request
3. Never charge FAP-eligible patients more than the **Amount Generally Billed (AGB)** to insured patients — meaning chargemaster rates do not apply

**Eligibility for hospital financial assistance commonly extends to families earning up to 200%–400% of the federal poverty level.** In many states, this means a family of four earning up to approximately $125,000 annually may qualify for some level of discount. Policies vary widely by hospital, and many are more generous than patients expect.

**Even if you think you may not qualify, apply anyway.** The worst outcome is a "no" — the best outcome could be a 50%–100% reduction in your patient responsibility balance.

**Action steps:**
1. Call Regional Medical Center's billing department at 1-800-BILLING (the number shown on your statement) and request:
   - A copy of the hospital's Financial Assistance Policy
   - A financial assistance application form
   - Confirmation of whether Regional Medical Center is a 501(c)(3) nonprofit hospital
2. Complete and submit the application with required income documentation (pay stubs, tax returns, etc.)
3. If approved, the hospital will recalculate your bill according to their FAP discount schedule

**Note:** The bill states "Financial assistance may be available" at the bottom, which suggests the hospital does have a financial assistance program. This is a strong signal to pursue this option.

If Regional Medical Center is NOT a nonprofit hospital (i.e., it is a for-profit hospital or independent facility), Section 501(r) requirements do not apply. However, you can still request:
- Self-pay rates or cash discount rates (often 30%–50% off chargemaster)
- Hardship discounts or payment plans based on financial need
- Any charity care or sliding-scale programs the hospital may offer voluntarily

---

# STEP 4 — TOTAL ESTIMATED RECOVERY

**Calculation work:**

1. **Total billing errors (🚨 items):**  
   - Duplicate CPT 80053: $385.00  
   **Total disputable: $385.00**

2. **Total negotiable markup (⚠️ items):**  
   No items flagged as ⚠️ HIGH MARKUP (patient has insurance coverage; charges already adjusted).  
   **Total negotiable: $0.00**

3. **Realistic best-case with negotiation:**  
   $385.00 (disputable) + ($0.00 × 0.4) = **$385.00**

4. **Financial assistance potential:**  
   If the patient qualifies for financial assistance under the hospital's FAP, the reduction could be 50%–100% of the remaining patient responsibility balance ($1,200.00 after the billing error is corrected, or $815.00 if the duplicate charge is removed first). This is often the largest source of savings.

---

**SUMMARY:**

- **Original bill total:** $7,960.00
- **Total disputable:** $385.00
- **Total negotiable:** $0.00
- **Realistic best-case with negotiation:** $385.00
- **Maximum possible recovery if patient qualifies for full financial assistance:** up to the full patient-owed balance ($1,200.00 before dispute, or $815.00 after the duplicate charge is removed)

---

# STEP 5 — DISPUTE LETTERS

## Letter 1: Initial Dispute Letter (send this first)

\`\`\`
[Your Name]
[Your Address]
[City, State ZIP]
[Your Phone Number]
[Your Email Address]

[Date]

Medical Billing Department
Regional Medical Center
1200 Medical Plaza Drive
Springfield, IL 62701

RE: Billing Dispute — Account Number 8821-44-9302  
Patient Name: SMITH, JANE A  
Date of Service: March 14, 2025  
Date of Statement: April 2, 2025

Dear Billing Department,

I am writing to dispute a charge on the above-referenced account for emergency department services provided on March 14, 2025. I have carefully reviewed the itemized statement dated April 2, 2025, and identified a billing error that I respectfully request be corrected.

**Disputed Charge:**

**Duplicate Comprehensive Metabolic Panel (CPT 80053) — $385.00**

The statement shows two separate charges for CPT 80053 (Comprehensive Metabolic Panel) on the same date of service (03/14/2025):
- Line 3: CPT 80053 — $385.00
- Line 4: CPT 80053 — $385.00

A comprehensive metabolic panel is a single blood test that measures 14 different substances in the blood. It is performed once per blood draw. There is no clinical reason for running two separate CMPs during a single emergency department visit, and the bill shows no modifiers (such as -76 for repeat procedure or -91 for repeat clinical diagnostic lab test) that would justify billing this test twice.

I believe Line 4 is a duplicate charge and should be removed from my account.

**Requested Actions:**

1. Please remove the duplicate CPT 80053 charge ($385.00) from my account and provide a corrected statement showing the adjusted balance.

2. If you believe both charges are correct, please provide documentation from my medical records or lab requisition forms showing that two separate comprehensive metabolic panels were ordered and performed on March 14, 2025, along with the clinical justification for the duplicate test.

3. Please provide a copy of Regional Medical Center's Financial Assistance Policy and application form. I would like to explore whether I may be eligible for financial assistance under your hospital's charity care program.

4. Please confirm in writing whether Regional Medical Center is a 501(c)(3) nonprofit hospital subject to Section 501(r) of the Internal Revenue Code.

I am committed to resolving this matter cooperatively and paying any legitimate charges owed. I request a written response to this letter within 30 days. Please send your response to the address listed above or via email to [your email address].

Thank you for your prompt attention to this matter.

Sincerely,

[Your Signature]
[Your Printed Name]

Enclosures: Copy of patient statement dated April 2, 2025
\`\`\`

---

## Letter 2: Follow-up Escalation Letter (use only if Letter 1 receives no response after 30 days, or is rejected without good-faith review)

\`\`\`
[Your Name]
[Your Address]
[City, State ZIP]
[Your Phone Number]
[Your Email Address]

[Date]

Medical Billing Department
Regional Medical Center
1200 Medical Plaza Drive
Springfield, IL 62701

RE: SECOND REQUEST — Billing Dispute — Account Number 8821-44-9302  
Patient Name: SMITH, JANE A  
Date of Service: March 14, 2025  
Original Dispute Letter Sent: [Date of Letter 1]

Dear Billing Department,

I am writing to follow up on my dispute letter dated [Date of Letter 1], which I sent via [certified mail / email / regular mail] regarding a duplicate charge on my account. As of today's date, I have not received a response to my letter, nor has the billing error been corrected on my account.

**Summary of Disputed Charge:**

As detailed in my original letter, the statement dated April 2, 2025 shows two identical charges for CPT 80053 (Comprehensive Metabolic Panel) on the same date of service (March 14, 2025), totaling $770.00. Only one CMP was clinically necessary and performed. I requested removal of the duplicate $385.00 charge.

**Escalation Notice:**

I have made a good-faith effort to resolve this billing error directly with your billing department. However, the lack of response leaves me no choice but to escalate this matter.

If I do not receive a substantive written response and corrected statement within 14 days of the date of this letter, I will proceed with filing formal complaints with:

- The Illinois Attorney General's Consumer Protection Division
- The Illinois Department of Public Health
- Regional Medical Center's accrediting body (The Joint Commission or other applicable accreditor)

Additionally, if Regional Medical Center is a 501(c)(3) nonprofit hospital subject to Section 501(r) of the Internal Revenue Code, I will refer this matter to the IRS for review of the hospital's compliance with federal tax-exempt requirements, including the requirement to provide financial assistance policies and respond to patient billing inquiries in good faith.

I remain willing to resolve this matter cooperatively. Please contact me within 14 days at the phone number or email address listed above to discuss resolution.

I expect a written response by [Date 14 days from now].

Sincerely,

[Your Signature]
[Your Printed Name]

CC: Patient Advocate, Regional Medical Center (if applicable)

Enclosures: Copy of original dispute letter dated [Date of Letter 1]; Copy of patient statement dated April 2, 2025
\`\`\`

---

*These letters were prepared with the assistance of TallyMD's automated bill review service. They are provided for informational purposes only and do not constitute legal advice. For complex disputes or large balances, consider consulting a healthcare advocate or attorney before sending.*`;
