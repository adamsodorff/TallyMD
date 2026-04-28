import './AnalysisStatus.css'

const STAGE_LABELS = {
  uploading: 'Uploading your bill…',
  extracting: 'Reading your bill…',
  done: 'Bill read successfully',
  error: 'Something went wrong',
}

export default function AnalysisStatus({ stage, error }) {
  if (!stage || stage === 'idle') return null

  if (stage === 'error') {
    return (
      <div className="analysis-status analysis-status--error">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <div>
          <p className="analysis-status__title">{STAGE_LABELS.error}</p>
          <p className="analysis-status__msg">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="analysis-status">
      <div className="spinner" />
      <p className="analysis-status__title">{STAGE_LABELS[stage]}</p>
    </div>
  )
}
