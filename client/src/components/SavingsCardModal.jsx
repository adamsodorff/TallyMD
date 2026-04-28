import { useEffect, useRef, useState } from 'react'
import {
  renderSavingsCard,
  downloadCard,
  copyCardToClipboard,
  shareText,
} from '../lib/savingsCard'
import './SavingsCardModal.css'

export default function SavingsCardModal({ savings, onClose }) {
  const canvasRef = useRef(null)
  const [format, setFormat] = useState('square') // 'square' | 'landscape'
  const [imageCopied, setImageCopied] = useState(false)
  const [textCopied, setTextCopied] = useState(false)
  const [downloaded, setDownloaded] = useState(false)

  // Re-render the canvas whenever format or savings changes
  useEffect(() => {
    if (canvasRef.current) {
      renderSavingsCard(canvasRef.current, format, savings)
    }
  }, [format, savings])

  // ESC closes the modal
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleDownload = async () => {
    if (!canvasRef.current) return
    const stamp = new Date().toISOString().slice(0, 10)
    await downloadCard(canvasRef.current, `tallymd-saved-${format}-${stamp}.png`)
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 1800)
  }

  const handleCopyImage = async () => {
    if (!canvasRef.current) return
    const ok = await copyCardToClipboard(canvasRef.current)
    if (ok) {
      setImageCopied(true)
      setTimeout(() => setImageCopied(false), 1800)
    } else {
      // Fallback for browsers without clipboard image support
      handleDownload()
    }
  }

  const handleCopyText = async () => {
    const text = shareText(savings).generic
    try {
      await navigator.clipboard.writeText(text)
      setTextCopied(true)
      setTimeout(() => setTextCopied(false), 1800)
    } catch {}
  }

  // Backdrop click closes — but click on the panel doesn't bubble
  const onBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="share-modal" onClick={onBackdropClick}>
      <div className="share-modal__panel" role="dialog" aria-modal="true" aria-label="Share your savings">
        <button className="share-modal__close" onClick={onClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="share-modal__header">
          <h2 className="share-modal__title">Share your win</h2>
          <p className="share-modal__sub">Help someone else stop overpaying. Post this anywhere.</p>
        </div>

        <div className={`share-preview share-preview--${format}`}>
          <canvas ref={canvasRef} className="share-canvas" />
        </div>

        <div className="share-format-toggle" role="tablist">
          <button
            role="tab"
            aria-selected={format === 'square'}
            className={`share-format-toggle__opt ${format === 'square' ? 'is-active' : ''}`}
            onClick={() => setFormat('square')}
          >
            <span className="ratio-icon ratio-icon--square" aria-hidden="true" />
            Square
            <span className="ratio-hint">Instagram · TikTok</span>
          </button>
          <button
            role="tab"
            aria-selected={format === 'landscape'}
            className={`share-format-toggle__opt ${format === 'landscape' ? 'is-active' : ''}`}
            onClick={() => setFormat('landscape')}
          >
            <span className="ratio-icon ratio-icon--landscape" aria-hidden="true" />
            Landscape
            <span className="ratio-hint">X · LinkedIn · Facebook</span>
          </button>
        </div>

        <div className="share-actions">
          <button className="share-btn share-btn--primary" onClick={handleCopyImage}>
            {imageCopied ? 'Image copied ✓' : 'Copy image'}
          </button>
          <button className="share-btn" onClick={handleDownload}>
            {downloaded ? 'Downloaded ✓' : 'Download'}
          </button>
          <button className="share-btn" onClick={handleCopyText}>
            {textCopied ? 'Caption copied ✓' : 'Copy caption'}
          </button>
        </div>

        <p className="share-tip">
          Tip: paste the image directly into your post, then add the caption.
        </p>
      </div>
    </div>
  )
}
