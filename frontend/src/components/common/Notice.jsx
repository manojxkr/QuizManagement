function Notice({ tone = 'success', message, onClose }) {
  if (!message) return null

  return (
    <div className={`notice ${tone === 'error' ? 'error' : ''}`}>
      <span>{message}</span>
      <button type="button" onClick={onClose} aria-label="dismiss message">
        x
      </button>
    </div>
  )
}

export default Notice
