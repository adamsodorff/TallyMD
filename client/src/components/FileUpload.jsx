import { useState, useCallback, useRef } from 'react'
import './FileUpload.css'

const ACCEPTED_TYPES = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp', 'image/heic', 'image/heif']
const ACCEPTED_EXT = '.pdf,.png,.jpg,.jpeg,.gif,.webp,.heic,.heif'
const MAX_SIZE_MB = 10

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

export default function FileUpload({ onAnalyze, disabled = false }) {
  const [file, setFile] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  const validateAndSet = useCallback((f) => {
    setError('')
    if (!f) return
    // Some browsers (Safari) don't set MIME type for HEIC; fall back to extension check
    const extOk = /\.(pdf|png|jpe?g|gif|webp|heic|heif)$/i.test(f.name || '')
    if (!ACCEPTED_TYPES.includes(f.type) && !extOk) {
      setError('Unsupported file type. Please upload a PDF or image.')
      return
    }
    if (f.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File too large. Max size is ${MAX_SIZE_MB} MB.`)
      return
    }
    setFile(f)
  }, [])

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    validateAndSet(e.dataTransfer.files?.[0])
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleChange = (e) => {
    validateAndSet(e.target.files?.[0])
  }

  const removeFile = (e) => {
    e.stopPropagation()
    setFile(null)
    setError('')
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleAnalyze = () => {
    if (file && onAnalyze) onAnalyze(file)
  }

  return (
    <div className="upload-card">
      <h2 className="upload-card__title">Upload your medical bill</h2>
      <p className="upload-card__subtitle">
        Drop a PDF or photo of your bill — we'll find errors and overcharges in under 60 seconds.
      </p>

      {!file ? (
        <div
          className={`dropzone ${isDragging ? 'dropzone--active' : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="dropzone__icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <h3 className="dropzone__title">
            Drag & drop your bill here
          </h3>
          <p className="dropzone__hint">
            or <span className="dropzone__browse">browse files</span> · PDF, PNG, JPG · up to {MAX_SIZE_MB} MB
          </p>
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_EXT}
            onChange={handleChange}
            aria-label="Upload medical bill"
          />
        </div>
      ) : (
        <div className="file-preview">
          <div className="file-preview__icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <polyline points="9 15 11 17 15 13" />
            </svg>
          </div>
          <div className="file-preview__info">
            <p className="file-preview__name">{file.name}</p>
            <p className="file-preview__meta">{formatBytes(file.size)} · ready to analyze</p>
          </div>
          <button className="file-preview__remove" onClick={removeFile} aria-label="Remove file">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      {error && (
        <div className="upload-error">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </div>
      )}

      <button className="cta-button" disabled={!file || disabled} onClick={handleAnalyze}>
        {disabled ? 'Working…' : 'Analyze My Bill'}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>

      <p className="privacy-note">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        Your bill is private. Nothing is stored without your permission.
      </p>
    </div>
  )
}
