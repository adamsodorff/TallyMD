import { useEffect, useMemo, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import {
  parseAnalysis,
  extractStats,
  stripStepHeading,
  disputeLetterPreview,
  fmtUSD,
} from '../lib/parseAnalysis'
import SavingsCardModal from './SavingsCardModal'
import './Analysis.css'

// ----- icon helpers -----
const Icon = ({ d, size = 16, stroke = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
)
const ICONS = {
  envelope: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7 12 13 2 7"/></>,
  lock:     <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
  unlock:   <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></>,
  check:    <polyline points="20 6 9 17 4 12"/>,
  copy:     <><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></>,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
  alert:    <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
  shield:   <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
  arrow:    <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
  share:    <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></>,
}

// Recursively pull all text from an mdast node so emoji detection works
// even when emojis are nested inside bold/italic (e.g. **🚨 ERROR**)
function mdastText(node) {
  if (!node) return ''
  if (typeof node.value === 'string') return node.value
  if (Array.isArray(node.children)) return node.children.map(mdastText).join('')
  return ''
}

// Component renderer for react-markdown that color-codes lines by flag
const flagAwareComponents = {
  p: ({ node, children, ...props }) => {
    const text = mdastText(node)
    let cls = 'analysis-line'
    if (text.includes('🚨')) cls += ' analysis-line--error'
    else if (text.includes('⚠️')) cls += ' analysis-line--warn'
    else if (text.includes('✅')) cls += ' analysis-line--ok'
    return <p className={cls} {...props}>{children}</p>
  },
}

// ====== Streaming view (in-flight) ======
function StreamingView({ text, validatingBanner }) {
  const ref = useRef(null)
  const followingRef = useRef(true)        // are we sticking to the bottom?
  const rafRef = useRef(null)               // requestAnimationFrame handle for smooth scroll

  // Detect manual scroll: if the user scrolls away from the bottom,
  // stop auto-following until they scroll back near it.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight
      followingRef.current = distanceFromBottom < 80   // within 80px of the bottom counts as "following"
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  // Smoothly ease the scroll position toward the bottom over ~250ms,
  // restarted each time new text arrives. Cancels in-flight animation
  // on each update so it doesn't pile up.
  useEffect(() => {
    if (!followingRef.current || !ref.current) return
    const el = ref.current

    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    const startTop = el.scrollTop
    const targetTop = el.scrollHeight - el.clientHeight
    const distance = targetTop - startTop
    if (distance <= 0) return

    const duration = 280
    const startTime = performance.now()
    // easeOutCubic — fast at first, slows into the destination
    const ease = (t) => 1 - Math.pow(1 - t, 3)

    const step = (now) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / duration)
      el.scrollTop = startTop + distance * ease(t)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        rafRef.current = null
      }
    }
    rafRef.current = requestAnimationFrame(step)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [text])

  const sections = parseAnalysis(text)
  const completedSteps = [
    sections.summary && 'Bill summary',
    sections.lineItems && 'Line-item analysis',
    sections.errorsAndWins && 'Flagged errors',
    sections.savings && 'Savings calculation',
    sections.disputeLetter && 'Dispute letter',
  ].filter(Boolean)

  return (
    <div className="analysis">
      <div className="analysis__header">
        <div>
          <h2 className="analysis__title">
            <span className="analysis__pulse" />
            {validatingBanner ? 'Finalizing audit' : 'Reviewing your bill'}
          </h2>
          <p className="analysis__sub">
            {validatingBanner
              ? 'Running a deterministic check on each finding before unlocking the dispute letter…'
              : completedSteps.length === 0
                ? 'Reading the charges…'
                : `Done with: ${completedSteps.join(' · ')}`}
          </p>
        </div>
      </div>
      {validatingBanner && <ValidatingBanner />}
      <div className="analysis__stream" ref={ref}>
        {text ? (
          <ReactMarkdown>{text}</ReactMarkdown>
        ) : (
          <div className="analysis__skeleton">
            <div className="skel-line skel-line--title" />
            <div className="skel-line" />
            <div className="skel-line" style={{ width: '85%' }} />
            <div className="skel-line" style={{ width: '70%' }} />
          </div>
        )}
        {text && !validatingBanner && <span className="analysis__caret" />}
      </div>
    </div>
  )
}

// ====== Stats card (shown in both locked & unlocked) ======
function StatsCard({ stats, isDemo }) {
  const hasRange = stats.savingsMin != null && stats.savingsMax != null
  return (
    <div className="stats-card">
      <div className="stats-card__row">
        <div className="stats-card__metric">
          <div className="stats-card__num">{stats.flagCount}</div>
          <div className="stats-card__lbl">issues found</div>
        </div>
        <div className="stats-card__divider" />
        <div className="stats-card__metric stats-card__metric--wide">
          <div className="stats-card__num stats-card__num--money">
            {hasRange ? (stats.savingsMin === stats.savingsMax ? fmtUSD(stats.savingsMin) : `${fmtUSD(stats.savingsMin)}–${fmtUSD(stats.savingsMax)}`) : '—'}
          </div>
          <div className="stats-card__lbl">max disputable</div>
        </div>
      </div>
      <div className="stats-card__breakdown">
        {stats.errorCount > 0 && <span className="flag-pill flag-pill--error">🚨 {stats.errorCount} {stats.errorCount === 1 ? 'error' : 'errors'} found</span>}
        {stats.warningCount > 0 && <span className="flag-pill flag-pill--warn">⚠️ {stats.warningCount} negotiable</span>}
        {stats.fairCount > 0 && <span className="flag-pill flag-pill--ok">✅ {stats.fairCount} fair</span>}
      </div>
      <div className="stats-card__guarantee">
        <span className="stats-card__guarantee-icon"><Icon d={ICONS.shield} size={14} /></span>
        14-day refund · including if we find nothing worth disputing
        {isDemo && <span className="demo-pill">DEMO</span>}
      </div>
    </div>
  )
}

// ====== Locked dispute letter card (hero, paywalled) ======
function LockedLetterCard({ disputeLetter, onUnlock, unlocking }) {
  const preview = disputeLetterPreview(disputeLetter)
  return (
    <div className="letter-card letter-card--locked">
      <div className="letter-card__title-row">
        <span className="letter-card__icon"><Icon d={ICONS.envelope} size={18} stroke={2.2} /></span>
        <div>
          <h2 className="letter-card__title">Your dispute letter is ready</h2>
          <p className="letter-card__sub">Drafted for the hospital billing department · ready to send</p>
        </div>
      </div>

      <div className="letter-card__preview">
        <div className="letter-card__preview-clear">{preview}</div>
        <div className="letter-card__preview-blur" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="blur-line" style={{ width: `${72 + (i % 3) * 8}%` }} />
          ))}
        </div>
        <div className="letter-card__fade" />
      </div>

      <button className="unlock-btn" onClick={onUnlock} disabled={unlocking}>
        {unlocking ? (
          <>
            <span className="unlock-spinner" />
            <span className="unlock-btn__main">Opening secure checkout…</span>
          </>
        ) : (
          <>
            <span className="unlock-btn__icon"><Icon d={ICONS.lock} size={16} stroke={2.2} /></span>
            <span className="unlock-btn__main">Unlock dispute letter + full breakdown</span>
            <span className="unlock-btn__price">$39</span>
          </>
        )}
      </button>
      <p className="unlock-note">
        One-time payment · Secured by Stripe · 14-day refund window
      </p>
    </div>
  )
}

// ====== Locked breakdown teaser ======
function LockedBreakdown({ stats }) {
  return (
    <div className="locked-breakdown">
      <div className="locked-breakdown__head">
        <span className="locked-breakdown__icon"><Icon d={ICONS.lock} size={14} stroke={2.2} /></span>
        Full line-item breakdown
      </div>
      <p className="locked-breakdown__sub">
        See exactly which charges are flagged, why, and how much each is negotiable.
      </p>
      <div className="locked-breakdown__rows">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="locked-row">
            <div className="locked-row__code">CPT ████</div>
            <div className="locked-row__desc">▓▓▓▓▓▓▓ ▓▓▓▓▓▓▓▓▓▓▓ ▓▓▓▓</div>
            <div className="locked-row__amt">$▓,▓▓▓</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ====== Unlocked dispute letter (hero) ======
function UnlockedLetterCard({ disputeLetter, stats }) {
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const body = stripStepHeading(disputeLetter)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(body)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  const download = async () => {
    if (downloading) return
    setDownloading(true)
    try {
      const { downloadDisputeLetter } = await import('../lib/pdf')
      const filename = `tallymd-dispute-letter-${new Date().toISOString().slice(0, 10)}.pdf`
      await downloadDisputeLetter(body, filename)
    } catch (err) {
      console.error('PDF generation failed:', err)
      alert('Could not generate PDF. Please try the Copy text option instead.')
    } finally {
      setDownloading(false)
    }
  }

  // Use the midpoint of the savings range for the shareable card
  const savingsForCard = stats?.savingsMin != null && stats?.savingsMax != null
    ? Math.round((stats.savingsMin + stats.savingsMax) / 2)
    : null

  return (
    <>
      <div className="letter-card letter-card--unlocked">
        <div className="letter-card__title-row">
          <span className="letter-card__icon letter-card__icon--success">
            <Icon d={ICONS.check} size={16} stroke={3} />
          </span>
          <div>
            <h2 className="letter-card__title">Your dispute letter</h2>
            <p className="letter-card__sub">Review the details below, then copy or download it to send.</p>
          </div>
        </div>

        <div className="letter-actions">
          <button className="letter-btn" onClick={copy}>
            <Icon d={ICONS.copy} size={14} />
            {copied ? 'Copied' : 'Copy text'}
          </button>
          <button
            className="letter-btn letter-btn--primary"
            onClick={download}
            disabled={downloading}
          >
            {downloading ? (
              <>
                <span className="letter-btn__spinner" />
                Generating…
              </>
            ) : (
              <>
                <Icon d={ICONS.download} size={14} />
                Download PDF
              </>
            )}
          </button>
          {savingsForCard != null && savingsForCard > 0 && (
            <button
              className="letter-btn letter-btn--share"
              onClick={() => setShareOpen(true)}
            >
              <Icon d={ICONS.share} size={14} />
              Share your win
            </button>
          )}
        </div>

        <div className="letter-body">
          <ReactMarkdown>{body}</ReactMarkdown>
        </div>

        <div className="letter-tip">
          <Icon d={ICONS.alert} size={14} />
          <span>Before sending: review specific dollar amounts and CPT codes against your bill. Add your address, phone, and email where indicated.</span>
        </div>
      </div>

      {shareOpen && savingsForCard != null && (
        <SavingsCardModal
          savings={savingsForCard}
          onClose={() => setShareOpen(false)}
        />
      )}
    </>
  )
}

// ====== Unlocked breakdown sections ======
function BreakdownSections({ sections }) {
  return (
    <div className="breakdown">
      <Section title="Bill summary" body={sections.summary} />
      <Section title="Line-item analysis" body={sections.lineItems} flagAware />
      <Section title="Errors & opportunities" body={sections.errorsAndWins} flagAware />
      <Section title="Savings range" body={sections.savings} />
    </div>
  )
}

function Section({ title, body, flagAware }) {
  const stripped = stripStepHeading(body)
  if (!stripped) return null
  return (
    <div className="breakdown__section">
      <h3 className="breakdown__heading">{title}</h3>
      <div className="breakdown__content">
        <ReactMarkdown components={flagAware ? flagAwareComponents : {}}>{stripped}</ReactMarkdown>
      </div>
    </div>
  )
}

// ====== Disclaimer footer ======
function Disclaimer() {
  return (
    <div className="disclaimer">
      <Icon d={ICONS.alert} size={13} />
      <span>
        TallyMD is an educational tool, not legal or medical advice. Medicare rates are estimates based on the CMS fee schedule and vary by year, locality, and modifier. Always review the dispute letter and verify charges against your bill before sending.
      </span>
    </div>
  )
}

// ====== Error state ======
function ErrorState({ error, onReset }) {
  return (
    <div className="analysis analysis--error">
      <div className="analysis__error-icon"><Icon d={ICONS.alert} size={20} stroke={2.5} /></div>
      <div className="analysis__error-body">
        <h3>Analysis failed</h3>
        <p>{error}</p>
        <button className="analysis__reset" onClick={onReset}>Try again</button>
      </div>
    </div>
  )
}

// ====== Validating banner — fills the gap between last LLM chunk and `done` ======
function ValidatingBanner() {
  return (
    <div className="validating-banner" role="status" aria-live="polite">
      <span className="validating-banner__spinner" aria-hidden="true" />
      <div className="validating-banner__body">
        <strong className="validating-banner__title">Finalizing audit…</strong>
        <span className="validating-banner__sub">
          Running a deterministic check on each finding before unlocking the dispute letter.
        </span>
      </div>
    </div>
  )
}

// ====== Validation drops banner — server dropped one or more hallucinated findings ======
function ValidationDropsBanner({ drops }) {
  if (!drops || !drops.droppedCount) return null
  return (
    <div className="validation-drops" role="status">
      <strong className="validation-drops__title">
        {drops.droppedCount === 1 ? '1 finding' : `${drops.droppedCount} findings`} removed by post-audit validation.
      </strong>
      <p className="validation-drops__sub">
        Our validator couldn't confirm {drops.droppedCount === 1 ? 'it' : 'them'} against your bill text, so {drops.droppedCount === 1 ? "it isn't" : "they aren't"} part of the disputable total below. Better to drop a real finding than to ship a wrong one.
      </p>
    </div>
  )
}

// ====== Clean audit empty-state — 0 errors, frame as a good outcome ======
function CleanAuditBanner() {
  return (
    <div className="clean-audit">
      <div className="clean-audit__icon" aria-hidden="true">
        <Icon d={ICONS.check} size={18} stroke={3} />
      </div>
      <div className="clean-audit__body">
        <h2 className="clean-audit__title">We didn't find disputable errors on this bill.</h2>
        <p className="clean-audit__lede">
          That's a good outcome — it means the bill looks clean against the four
          categories we check (duplicate line items, math discrepancies, suspected
          unbundling, contradictory evidence on the bill).
        </p>
        <p className="clean-audit__refund">
          <strong>You're entitled to a full refund.</strong> Email{' '}
          <a href="mailto:hello@tallymd.com">hello@tallymd.com</a> with your order number
          and we'll process it the same day. No survey, no fine print — including if
          we find nothing worth disputing is the policy.
        </p>
      </div>
    </div>
  )
}

// ====== Main component ======
export default function Analysis({ text, isStreaming, isValidating, validationDrops, isPaid, isDemo, unlocking, onReset, onUnlock, error }) {
  if (error) return <ErrorState error={error} onReset={onReset} />
  // While the LLM stream is mid-flight, render the streaming view. After
  // the last chunk arrives the server runs validateFindings (1-2s); during
  // that window `isValidating` is true and `isStreaming` is false. We
  // keep the streaming view active during validation so the user doesn't
  // see a half-rendered "done" state, with a small "Finalizing audit…"
  // banner overlayed at the top.
  if (isStreaming || isValidating) {
    return <StreamingView text={text} validatingBanner={isValidating} />
  }

  // Done streaming → parse and decide locked vs unlocked
  const sections = useMemo(() => parseAnalysis(text), [text])
  const stats = useMemo(() => extractStats(sections), [sections])

  // Empty-state framing: when the engine confirmed zero billing errors,
  // the streaming + locked-letter flow would render a $0 paywall that
  // reads like a failure. Surface a positive "clean audit" banner above
  // the rest so the customer sees the refund path first.
  const isCleanAudit =
    stats.errorCount === 0 &&
    !isStreaming &&
    !!sections.errorsAndWins // i.e. the audit actually completed Section 3

  return (
    <div className="results">
      <div className="results__header">
        <div className="results__title-row">
          <span className="results__check"><Icon d={ICONS.check} size={14} stroke={3} /></span>
          <h1 className="results__title">Analysis complete</h1>
          {isDemo && <span className="demo-pill">DEMO</span>}
        </div>
        <button className="results__reset" onClick={onReset}>New bill</button>
      </div>

      {validationDrops && validationDrops.droppedCount > 0 && (
        <ValidationDropsBanner drops={validationDrops} />
      )}
      {isCleanAudit && <CleanAuditBanner />}

      <StatsCard stats={stats} isDemo={isDemo} />

      {!isPaid ? (
        <>
          <LockedLetterCard
            disputeLetter={sections.disputeLetter}
            onUnlock={onUnlock}
            unlocking={unlocking}
          />
          <LockedBreakdown stats={stats} />
        </>
      ) : (
        <>
          <UnlockedLetterCard disputeLetter={sections.disputeLetter} stats={stats} />
          <BreakdownSections sections={sections} />
        </>
      )}

      <Disclaimer />
    </div>
  )
}
