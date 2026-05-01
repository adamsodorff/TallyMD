import { useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import FileUpload from './components/FileUpload'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import AnalysisStatus from './components/AnalysisStatus'
import Analysis from './components/Analysis'
import {
  HowItWorks,
  WhatWeCatch,
  Comparison,
  PrivacyGuarantee,
  FAQ,
  SecondaryCTA,
  Footer,
} from './components/Landing'
import { streamSSE } from './lib/sse'
import './App.css'
import './components/Landing.css'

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

function App() {
  // Simple URL routing: render Privacy page when path is /privacy
  if (typeof window !== 'undefined' && window.location.pathname === '/privacy') {
    return <Privacy />;
  }
  if (typeof window !== 'undefined' && window.location.pathname === '/terms') {
    return <Terms />;
  }

  const [apiOk, setApiOk] = useState(null)
  const [stage, setStage] = useState(STAGES.IDLE)
  const [analysisText, setAnalysisText] = useState('')
  const [analysisId, setAnalysisId] = useState(null)
  const [error, setError] = useState('')
  const [isDemo, setIsDemo] = useState(false)
  const [isPaid, setIsPaid] = useState(false)
  const [unlocking, setUnlocking] = useState(false)
  const [paymentBanner, setPaymentBanner] = useState(null)
  const [stats, setStats] = useState(null)
  const abortRef = useRef(null)
  const uploadRef = useRef(null)

  const scrollToUpload = () => {
    uploadRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // ---- On mount: handle Stripe redirect return + load stats ----
  useEffect(() => {
    fetch(API_BASE + '/api/health')
      .then(r => r.json())
      .then(() => setApiOk(true))
      .catch(() => setApiOk(false))

    fetch(API_BASE + '/api/stats')
      .then(r => r.json())
      .then(setStats)
      .catch(() => {})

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
        // Verify with backend so the unlock actually persists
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
        setIsPaid(true)
        clearAnalysis(id)
      }
    } catch {
      // Even if verify fails, we still show unlocked — webhook will catch up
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
    setPaymentBanner(null)
  }

  const handleUnlock = async () => {
    if (!analysisId) {
      // Shouldn't happen — analysisId is set during streaming. Fallback: instant unlock.
      setIsPaid(true)
      return
    }

    // Stash the analysis so we can show it after the Stripe redirect lands back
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
        // Stripe not configured. Fall back to instant unlock for dev/testing.
        clearAnalysis(analysisId)
        setUnlocking(false)
        setIsPaid(true)
        return
      }

      if (!res.ok || !data.url) {
        throw new Error(data.error || 'Could not start checkout.')
      }

      // Off to Stripe
      window.location.href = data.url
    } catch (err) {
      setUnlocking(false)
      alert(`Checkout error: ${err.message}\n\nFalling back to instant unlock.`)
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

    const form = new FormData()
    form.append('file', file)

    let analyzePayload  // { text } for PDFs, { image: { mediaType, dataB64 } } for images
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
          onDone: () => setStage(STAGES.DONE),
          onError: (msg) => {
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

  const showHero = stage === STAGES.IDLE || stage === STAGES.UPLOADING || stage === STAGES.EXTRACTING
  const showUpload = showHero
  const showStatus = stage === STAGES.UPLOADING || stage === STAGES.EXTRACTING
  const showAnalysis = stage === STAGES.ANALYZING || stage === STAGES.DONE || stage === STAGES.ERROR
  const isBusy = stage === STAGES.UPLOADING || stage === STAGES.EXTRACTING || stage === STAGES.ANALYZING

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__brand">
          <div className="app__logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" strokeLinecap="round">
              <line x1="4"  y1="3" x2="4"  y2="23" stroke="#0d1f3c" strokeWidth="2.5"/>
              <line x1="10" y1="3" x2="10" y2="23" stroke="#0d1f3c" strokeWidth="2.5"/>
              <line x1="16" y1="3" x2="16" y2="23" stroke="#0d1f3c" strokeWidth="2.5"/>
              <line x1="22" y1="3" x2="22" y2="23" stroke="#0d1f3c" strokeWidth="2.5"/>
              <line x1="1.5" y1="25.5" x2="24.5" y2="0.5" stroke="#52C97A" strokeWidth="2.5"/>
            </svg>
          </div>
          <span className="app__brand-name">TallyMD</span>
        </div>
        {apiOk !== null && (
          <span className={`status-pill ${apiOk ? 'status-pill--ok' : 'status-pill--err'}`}>
            <span className="status-pill__dot" />
            {apiOk ? 'Connected' : 'Offline'}
          </span>
        )}
      </header>

      <main className="app__main">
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

        {showHero && (
          <div className="app__hero">
            {stats && stats.billsPaid > 0 && stats.totalSavings > 0 && (
              <div className="app__social-proof">
                <span className="app__social-proof-dot" />
                Average savings found per bill: <strong>${Math.round(stats.totalSavings / stats.billsPaid).toLocaleString()}</strong>
              </div>
            )}
            <h1 className="app__title">
              Fight back against <br/>medical bill overcharges.
            </h1>
            <p className="app__lede">
              Upload a bill. We'll find the errors, flag the overcharges, and draft your dispute letter — ready to send to the hospital. <strong>$39 flat. Refund if savings under $50.</strong>
            </p>
          </div>
        )}

        {showUpload && (
          <div className="app__upload-wrap" ref={uploadRef}>
            <FileUpload onAnalyze={handleAnalyze} disabled={isBusy} />
            {showStatus && <AnalysisStatus stage={stage} error={error} />}
          </div>
        )}

        {showAnalysis && (
          <Analysis
            text={analysisText}
            isStreaming={stage === STAGES.ANALYZING}
            isPaid={isPaid}
            isDemo={isDemo}
            unlocking={unlocking}
            error={stage === STAGES.ERROR ? error : null}
            onReset={reset}
            onUnlock={handleUnlock}
          />
        )}

        {showHero && (
          <div className="app__trust">
            <div className="trust-item">
              <span className="trust-item__num">
                {stats && stats.totalSavings > 0
                  ? `$${Math.round(stats.totalSavings).toLocaleString()}`
                  : '60s'}
              </span>
              <span className="trust-item__label">
                {stats && stats.totalSavings > 0 ? 'identified for dispute' : 'analysis time'}
              </span>
            </div>
            <div className="trust-item">
              <span className="trust-item__num">$39</span>
              <span className="trust-item__label">flat, no surprises</span>
            </div>
            <div className="trust-item">
              <span className="trust-item__num">0</span>
              <span className="trust-item__label">files stored — ever</span>
            </div>
          </div>
        )}

        {showHero && (
          <>
            <HowItWorks />
            <WhatWeCatch />
            <Comparison />
            <PrivacyGuarantee />
            <FAQ />
            <SecondaryCTA onScrollToUpload={scrollToUpload} />
          </>
        )}
      </main>

      {showHero && <Footer />}
      <Analytics />
    </div>
  )
}

export default App
