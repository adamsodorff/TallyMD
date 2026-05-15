import { useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import SeoLanding from './pages/SeoLanding'
import NotFound from './pages/NotFound'
import { SEO_SLUGS } from './lib/seoPages'
import { allPosts } from './lib/blog'
import AnalysisStatus from './components/AnalysisStatus'
import Analysis from './components/Analysis'
import {
  NavV3,
  HeroV3,
  LedgerV3,
  WhatWeLookForV3,
  HowItWorksV3,
  AuditInDetailV3,
  WhereWeFitV3,
  WhatWeDontDoV3,
  TrustBadgesV3,
  FAQV3,
  PricingV3,
  FooterV3,
  StickyMobileCtaV3,
} from './components/LandingV3'
import { streamSSE } from './lib/sse'
import { trackLead, trackInitiateCheckout, trackPurchase, trackViewContent } from './lib/fbq'
import { trackEvent } from './lib/track'
import { useScrollDepth } from './lib/scrollDepth'
import { useGlobalClickTracking } from './lib/clickTracking'
import './App.css'
import './components/LandingV3.css'

const API_BASE = import.meta.env.VITE_API_URL || ''

const STAGES = {
  IDLE: 'idle',
  UPLOADING: 'uploading',
  EXTRACTING: 'extracting',
  ANALYZING: 'analyzing',
  DONE: 'done',
  ERROR: 'error',
}

// Stash the in-flight analysis (text + id) keyed by id, so the user can
// return from the Stripe redirect and we still have their results to show.
function saveAnalysis(id, text) {
  try {
    sessionStorage.setItem(`tally:${id}`, text)
  } catch {}
}
function loadAnalysis(id) {
  try { return sessionStorage.getItem(`tally:${id}`) || '' } catch { return '' }
}
function clearAnalysis(id) {
  try { sessionStorage.removeItem(`tally:${id}`) } catch {}
}

// File constraints — must match server/routes/extract.js
const MAX_FILE_BYTES = 10 * 1024 * 1024
const ACCEPTED_TYPES = [
  'application/pdf',
  'image/png', 'image/jpeg', 'image/gif', 'image/webp',
  'image/heic', 'image/heif',
]
const ACCEPT_ATTR = ACCEPTED_TYPES.join(',')

function App() {
  // Simple URL routing: render Privacy/Terms/Blog/SEO when path matches.
  // Same hand-rolled pattern as the existing Privacy/Terms pages —
  // no react-router dependency. Anything that doesn't match a known
  // route renders <NotFound /> so unknown URLs don't soft-200 to the
  // marketing homepage. Unknown URLs are also served with HTTP 404 by
  // Vercel via dist/404.html (see vercel.json + prerender-blog.mjs).
  if (typeof window !== 'undefined') {
    const path = window.location.pathname
    const normalized = path.replace(/\/$/, '') || '/'
    if (path === '/' || path === '') {
      // fall through to homepage render
    } else if (path === '/privacy' || path === '/privacy/') {
      return <Privacy />
    } else if (path === '/terms' || path === '/terms/') {
      return <Terms />
    } else if (path === '/blog' || path === '/blog/') {
      return <Blog />
    } else if (path.startsWith('/blog/')) {
      const slug = path.slice('/blog/'.length).replace(/\/$/, '')
      if (slug && allPosts.some((p) => p.slug === slug)) {
        return <BlogPost slug={slug} />
      }
      return <NotFound />
    } else if (SEO_SLUGS.includes(normalized.replace(/^\//, ''))) {
      return <SeoLanding slug={normalized.replace(/^\//, '')} />
    } else {
      return <NotFound />
    }
  }

  const [stage, setStage] = useState(STAGES.IDLE)
  const [analysisText, setAnalysisText] = useState('')
  const [analysisId, setAnalysisId] = useState(null)
  const [error, setError] = useState('')
  const [isDemo, setIsDemo] = useState(false)
  const [isPaid, setIsPaid] = useState(false)
  const [unlocking, setUnlocking] = useState(false)
  const [paymentBanner, setPaymentBanner] = useState(null)
  // D1 — explicit "validating" loading state between last LLM chunk and
  // `done` event. Set true on SSE `validating` event, false on `done` or
  // `error`. Letter unlock + the rest of the DONE UI are gated on stage
  // flipping to DONE, which only happens after server-side validation
  // completes — so unlock is naturally blocked. This flag just gives the
  // user a clear "we're finishing a check" indicator instead of a silent
  // pause between the last streamed line and the reveal.
  const [isValidating, setIsValidating] = useState(false)
  const [validationDrops, setValidationDrops] = useState(null)
  const abortRef = useRef(null)
  const fileInputRef = useRef(null)

  // Wire scroll-depth + outbound/inline-CTA click tracking on every route.
  // useScrollDepth keys on the current path so it resets per navigation.
  useScrollDepth(typeof window !== 'undefined' ? window.location.pathname : '/')
  useGlobalClickTracking()

  // Trigger the hidden file input — wired to every "Upload your bill" CTA on the page.
  const triggerUpload = () => {
    if (isBusy) return
    trackEvent('file_picker_opened', { path: typeof window !== 'undefined' ? window.location.pathname : '/' })
    fileInputRef.current?.click()
  }

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    // Reset the input so the user can re-select the same file later
    e.target.value = ''
    if (!file) return

    trackEvent('file_selected', {
      file_size_kb: Math.round(file.size / 1024),
      file_type: file.type || 'unknown',
    })

    // Mobile users tap the CTA at the bottom of the hero; the OS file
    // picker takes over and on dismissal they're still scrolled where
    // they were. Snap to top so AnalysisStatus is in viewport when
    // the upload starts.
    window.scrollTo({ top: 0, behavior: 'auto' })

    if (file.size > MAX_FILE_BYTES) {
      trackEvent('error_encountered', { error_type: 'file_too_large', path: window.location.pathname })
      setError(`File too large. Maximum size is ${Math.round(MAX_FILE_BYTES / 1024 / 1024)} MB.`)
      setStage(STAGES.ERROR)
      return
    }

    handleAnalyze(file)
  }

  // ---- Fire Meta Pixel `ViewContent` once on homepage mount ----
  // Blog posts and SEO landing pages fire their own ViewContent in
  // BlogPost.jsx / SeoLanding.jsx — the homepage was the only page
  // where the audit funnel actually starts and Meta had no top-of-
  // funnel signal to optimize against. Without this, paid ads have
  // nothing to retarget.
  useEffect(() => {
    trackViewContent({
      name: 'TallyMD — Hospital bill audit landing',
      category: 'audit-landing',
      id: 'home',
    })
  }, [])

  // ---- Fire Meta Pixel `Lead` once when the analysis completes ----
  // Server-side CAPI also fires `Lead` from /api/analyze with a
  // matching eventID (lead-${analysisId}); Meta dedupes the pair.
  useEffect(() => {
    if (stage === STAGES.DONE && analysisId) {
      trackLead(analysisId)
      // Custom funnel event with finding counts so we can read where
      // bills fall out — clean audits vs. paying conversions.
      const errors = (analysisText.match(/🚨/g) || []).length
      const isZero = errors === 0
      trackEvent('audit_completed', {
        analysis_id: analysisId,
        findings_count: errors,
        zero_findings: isZero,
      })
      if (isZero) {
        trackEvent('audit_zero_findings', { analysis_id: analysisId })
      }
    }
  }, [stage, analysisId, analysisText])

  // ---- Fire dispute_letter_viewed when unlock completes ----
  useEffect(() => {
    if (isPaid && analysisId) {
      trackEvent('dispute_letter_viewed', { analysis_id: analysisId })
    }
  }, [isPaid, analysisId])

  // ---- On mount: handle Stripe redirect return ----
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const paid = params.get('paid')
    const canceled = params.get('canceled')
    const aid = params.get('analysis_id')
    const sessionId = params.get('session_id')

    // Always clean the URL after we read params
    const cleanUrl = () => {
      window.history.replaceState({}, '', window.location.pathname)
    }

    if (paid === '1' && aid) {
      const stashed = loadAnalysis(aid)
      if (stashed) {
        setAnalysisText(stashed)
        setAnalysisId(aid)
        setStage(STAGES.DONE)
        setPaymentBanner('success')
        verifyPayment(aid, sessionId)
      } else {
        setPaymentBanner('success-no-analysis')
      }
      cleanUrl()
    } else if (canceled === '1' && aid) {
      const stashed = loadAnalysis(aid)
      if (stashed) {
        setAnalysisText(stashed)
        setAnalysisId(aid)
        setStage(STAGES.DONE)
      }
      setPaymentBanner('canceled')
      cleanUrl()
    }
  }, [])

  const verifyPayment = async (id, sessionId) => {
    try {
      const res = await fetch(API_BASE + '/api/checkout/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysisId: id, sessionId }),
      })
      const data = await res.json()
      if (data.paid) {
        // Browser Purchase. Server CAPI fires its own from the Stripe
        // webhook with eventID purchase-${analysisId}; Meta dedupes
        // the pair. trackPurchase() is sessionStorage-deduped so a
        // page refresh after the redirect doesn't double-fire.
        trackPurchase(id)
        trackEvent('purchase_completed', { value: 39, currency: 'USD' })
        setIsPaid(true)
        clearAnalysis(id)
      }
    } catch {
      // Even if verify fails, we still show unlocked — webhook will catch up
      trackEvent('error_encountered', { error_type: 'verify_payment_failed', path: window.location.pathname })
      setIsPaid(true)
    }
  }

  const reset = () => {
    if (abortRef.current) abortRef.current.abort()
    if (analysisId) clearAnalysis(analysisId)
    setStage(STAGES.IDLE)
    setAnalysisText('')
    setAnalysisId(null)
    setError('')
    setIsDemo(false)
    setIsPaid(false)
    setIsValidating(false)
    setValidationDrops(null)
    setPaymentBanner(null)
    // Scroll to top so user lands back on the marketing hero
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleUnlock = async () => {
    if (!analysisId) {
      setIsPaid(true)
      return
    }

    saveAnalysis(analysisId, analysisText)
    setUnlocking(true)

    try {
      const res = await fetch(API_BASE + '/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysisId }),
      })
      const data = await res.json()

      if (res.status === 503) {
        clearAnalysis(analysisId)
        setUnlocking(false)
        setIsPaid(true)
        return
      }

      if (!res.ok || !data.url) {
        throw new Error(data.error || 'Could not start checkout.')
      }

      // Browser InitiateCheckout. Server CAPI fires its own with the
      // same eventID (ic-${analysisId}); Meta dedupes the pair.
      trackInitiateCheckout(analysisId)
      trackEvent('stripe_checkout_opened', { analysis_id: analysisId })

      window.location.href = data.url
    } catch (err) {
      // Stripe call failed (network, parse, or 5xx). Rather than block the
      // user from the audit they already ran, fall back to instant unlock
      // and surface a non-alert banner so they know the charge didn't go
      // through. The audit is still useful; we'd rather give it free than
      // strand them on an error screen.
      console.warn('[checkout] failed, falling back to unlock:', err?.message || err)
      setUnlocking(false)
      setPaymentBanner('checkout-error')
      setIsPaid(true)
    }
  }

  const handleAnalyze = async (file) => {
    setError('')
    setAnalysisText('')
    setAnalysisId(null)
    setIsPaid(false)
    setPaymentBanner(null)
    setStage(STAGES.UPLOADING)
    trackEvent('audit_started', { file_type: file.type || 'unknown' })

    const form = new FormData()
    form.append('file', file)

    let analyzePayload
    try {
      setTimeout(() => {
        setStage(prev => (prev === STAGES.UPLOADING ? STAGES.EXTRACTING : prev))
      }, 250)

      const res = await fetch(API_BASE + '/api/extract', { method: 'POST', body: form })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || `Extraction failed (${res.status})`)

      if (data.kind === 'image') {
        analyzePayload = { image: { mediaType: data.mediaType, dataB64: data.dataB64 } }
      } else {
        analyzePayload = { text: data.text }
      }
    } catch (err) {
      setError(err.message || 'Could not read your bill.')
      setStage(STAGES.ERROR)
      return
    }

    setStage(STAGES.ANALYZING)
    const ctrl = new AbortController()
    abortRef.current = ctrl

    try {
      await streamSSE(API_BASE + '/api/analyze',
        analyzePayload,
        {
          onAnalysisId: (m) => setAnalysisId(m.analysisId),
          onMode: (m) => setIsDemo(Boolean(m.demo)),
          onDelta: (chunk) => setAnalysisText(prev => prev + chunk),
          onValidating: () => setIsValidating(true),
          onValidation: (m) => setValidationDrops(m),
          onDone: () => {
            setIsValidating(false)
            setStage(STAGES.DONE)
          },
          onError: (msg) => {
            setIsValidating(false)
            trackEvent('error_encountered', { error_type: 'audit_stream_failed', path: window.location.pathname })
            setError(msg)
            setStage(STAGES.ERROR)
          },
        },
        ctrl.signal,
      )
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Analysis failed.')
        setStage(STAGES.ERROR)
      }
    }
  }

  // Stage flags
  const showLanding = stage === STAGES.IDLE
  const showStatus = stage === STAGES.UPLOADING || stage === STAGES.EXTRACTING
  const showAnalysis = stage === STAGES.ANALYZING || stage === STAGES.DONE || stage === STAGES.ERROR
  const isBusy = stage === STAGES.UPLOADING || stage === STAGES.EXTRACTING || stage === STAGES.ANALYZING

  return (
    <div className="app">
      {/* Accessibility: skip-to-main link surfaces on keyboard focus */}
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Hidden file input — every "Upload your bill" CTA triggers this via triggerUpload() */}
      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPT_ATTR}
        capture="environment"
        onChange={handleFileSelect}
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* Stripe redirect-return banners — these float above whatever's on screen */}
      {paymentBanner === 'success' && (
        <div className="payment-banner payment-banner--success">
          <span className="payment-banner__icon">✓</span>
          <div>
            <strong>Payment received.</strong> Your dispute letter is unlocked below.
          </div>
          <button onClick={() => setPaymentBanner(null)}>×</button>
        </div>
      )}
      {paymentBanner === 'success-no-analysis' && (
        <div className="payment-banner payment-banner--success">
          <span className="payment-banner__icon">✓</span>
          <div>
            <strong>Payment received.</strong> Looks like your previous session ended — please re-upload your bill and the unlock will apply automatically.
          </div>
          <button onClick={() => setPaymentBanner(null)}>×</button>
        </div>
      )}
      {paymentBanner === 'canceled' && (
        <div className="payment-banner payment-banner--canceled">
          <span className="payment-banner__icon">⚠</span>
          <div>
            <strong>Payment canceled.</strong> Your analysis is still here — unlock when you're ready.
          </div>
          <button onClick={() => setPaymentBanner(null)}>×</button>
        </div>
      )}
      {paymentBanner === 'checkout-error' && (
        <div className="payment-banner payment-banner--canceled">
          <span className="payment-banner__icon">⚠</span>
          <div>
            <strong>Checkout couldn't connect to Stripe.</strong> No charge was made, but we've unlocked your audit + dispute letter below anyway. Email <a href="mailto:hello@tallymd.com" style={{ color: 'inherit', textDecoration: 'underline' }}>hello@tallymd.com</a> if anything looks off.
          </div>
          <button onClick={() => setPaymentBanner(null)}>×</button>
        </div>
      )}

      {/* Nav: always visible, full-width across all stages */}
      <NavV3 onUploadClick={triggerUpload} />

      {/* Marketing landing page (only on IDLE) */}
      {showLanding && (
        <main id="main-content">
          <HeroV3 onUploadClick={triggerUpload} isBusy={isBusy} />
          <LedgerV3 />
          <WhatWeLookForV3 />
          <HowItWorksV3 />
          <AuditInDetailV3 />
          <WhereWeFitV3 />
          <WhatWeDontDoV3 />
          <TrustBadgesV3 />
          <FAQV3 />
          <PricingV3 onUploadClick={triggerUpload} isBusy={isBusy} />
          <FooterV3 />
          <StickyMobileCtaV3 onUploadClick={triggerUpload} isBusy={isBusy} />
        </main>
      )}

      {/* Upload progress — shown briefly while the bill is being read */}
      {showStatus && (
        <main id="main-content" className="app__main app__main--status">
          <div className="app__status-wrap">
            <AnalysisStatus stage={stage} error={error} />
          </div>
        </main>
      )}

      {/* Audit results / streaming analysis — replaces the marketing layer */}
      {showAnalysis && (
        <main id="main-content" className="app__main app__main--analysis">
          <Analysis
            text={analysisText}
            isStreaming={stage === STAGES.ANALYZING}
            isValidating={isValidating}
            validationDrops={validationDrops}
            isPaid={isPaid}
            isDemo={isDemo}
            unlocking={unlocking}
            error={stage === STAGES.ERROR ? error : null}
            onReset={reset}
            onUnlock={handleUnlock}
          />
        </main>
      )}

      <Analytics />
    </div>
  )
}

export default App
