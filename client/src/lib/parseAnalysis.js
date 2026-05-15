/**
 * Parse Claude's 5-step markdown into structured sections.
 * Designed to handle PARTIAL text (mid-stream), gracefully degrading
 * to whatever sections have arrived so far.
 *
 * Expected input shape:
 *   # STEP 1 — BILL SUMMARY
 *   ...
 *   # STEP 2 — LINE ITEM ANALYSIS
 *   ...
 *   etc.
 */

const STEP_HEADER_RE = /^#\s*STEP\s*(\d)/gmi

/**
 * Splits markdown into the 5 sections.
 * Returns whatever's parseable; missing sections are empty strings.
 */
export function parseAnalysis(text) {
  const sections = {
    summary: '',
    lineItems: '',
    errorsAndWins: '',
    savings: '',
    disputeLetter: '',
  }
  if (!text) return sections

  const matches = [...text.matchAll(STEP_HEADER_RE)]
  if (matches.length === 0) return sections

  for (let i = 0; i < matches.length; i++) {
    const stepNum = matches[i][1]
    const start = matches[i].index
    const end = i + 1 < matches.length ? matches[i + 1].index : text.length
    const body = text.slice(start, end).trim()

    if (stepNum === '1') sections.summary = body
    else if (stepNum === '2') sections.lineItems = body
    else if (stepNum === '3') sections.errorsAndWins = body
    else if (stepNum === '4') sections.savings = body
    else if (stepNum === '5') sections.disputeLetter = body
  }

  return sections
}

/**
 * Strip the "# STEP X — TITLE" line so we can render our own headings.
 */
export function stripStepHeading(section) {
  if (!section) return ''
  return section.replace(/^#\s*STEP\s*\d.*\n/i, '').trim()
}

/**
 * Extract summary stats for the free preview / locked state.
 * Counts flag emojis and pulls a savings range from STEP 4.
 */
export function extractStats(sections) {
  const allText =
    (sections.lineItems || '') +
    '\n' + (sections.errorsAndWins || '') +
    '\n' + (sections.savings || '')

  const errorCount = (allText.match(/🚨/g) || []).length
  const warningCount = (allText.match(/⚠️/g) || []).length
  const fairCount = (allText.match(/✅/g) || []).length

  // Pull savings amount: labeled total first, then explicit range. No
  // unlabeled fallback — the legacy "2nd dollar amount" path could grab
  // an arbitrary figure (bill total, line item, insurance adjustment).
  // Safer to display "—" than to display the wrong number.
  let savingsMin = null
  let savingsMax = null
  const savingsText = sections.savings || ''
  // HIGHEST PRIORITY: labeled "Total disputable: $X". Must run before range
  // matching because the model may show its work with "$X − $Y" arithmetic.
  const labelRe = /(?:maximum\s+disputable|total\s+disputable|disputable\s+amount|disputable|recoverable)[\s:*]*\$\s*([\d,]+(?:\.\d+)?)/i
  const lm = savingsText.match(labelRe)
  if (lm) {
    const val = parseFloat(lm[1].replace(/,/g, ''))
    savingsMin = val
    savingsMax = val
  } else {
    const rangeRe = /\$\s*([\d,]+(?:\.\d+)?)\s*[–—\-]\s*\$\s*([\d,]+(?:\.\d+)?)/
    const m = savingsText.match(rangeRe)
    if (m) {
      savingsMin = parseFloat(m[1].replace(/,/g, ''))
      savingsMax = parseFloat(m[2].replace(/,/g, ''))
    }
    // Intentionally no further fallback.
  }

  // Safety gate: if Section 3A has zero 🚨 markers, savings must be 0 —
  // the LLM occasionally produces a non-zero "Total disputable" line even
  // when no error was actually flagged. Catch that here.
  if (sections.errorsAndWins && !sections.errorsAndWins.includes('🚨')) {
    savingsMin = 0
    savingsMax = 0
  }

  // Pull bill total from summary if present.
  // Handles markdown bold (**Total billed:** $X) by allowing asterisks
  // between the label and the dollar sign.
  let billTotal = null
  const totalRe = /(?:total\s+billed|bill\s+total|original\s+bill\s+total)[\s*:]*\$\s*([\d,]+(?:\.\d+)?)/i
  const tm =
    (sections.summary || '').match(totalRe) ||
    (sections.savings || '').match(totalRe)
  if (tm) billTotal = parseFloat(tm[1].replace(/,/g, ''))

  return {
    errorCount,
    warningCount,
    fairCount,
    flagCount: errorCount + warningCount,
    savingsMin,
    savingsMax,
    billTotal,
  }
}

/**
 * Format a dollar number nicely. 1234.5 → "$1,235"
 */
export function fmtUSD(n) {
  if (n == null || isNaN(n)) return '—'
  return '$' + Math.round(n).toLocaleString('en-US')
}

/**
 * For the locked preview of the dispute letter, show just enough to
 * convince the user there's a real letter — the salutation and the
 * first sentence of the body.
 */
export function disputeLetterPreview(letterText) {
  if (!letterText) return ''
  const stripped = stripStepHeading(letterText)

  // Find "Dear Medical Billing Department," + the next sentence
  const dearIdx = stripped.search(/Dear\s+Medical/i)
  if (dearIdx === -1) {
    // fallback: first 220 chars
    return stripped.slice(0, 220).trim() + '…'
  }

  const fromDear = stripped.slice(dearIdx)
  // Take the salutation + first sentence (until the first period followed by space + capital)
  const sentenceEnd = fromDear.search(/\.\s+[A-Z]/)
  if (sentenceEnd === -1) return fromDear.slice(0, 280).trim() + '…'
  return fromDear.slice(0, sentenceEnd + 1).trim()
}

/**
 * Strip the metadata (To:, Re:, separators) and salutation/sign-off from
 * the dispute letter so we can render the body cleanly.
 * Returns { meta, body, signoff }.
 */
export function splitDisputeLetter(letterText) {
  const stripped = stripStepHeading(letterText)
  return { full: stripped }
}
