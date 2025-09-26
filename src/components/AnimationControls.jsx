import './AnimationControls.css'

function AnimationControls({ isAnimating, onToggle, onStart, onStop }) {
  return (
    <div className="animation-controls">
      <div className="control-buttons">
        <button
          className={`control-button primary ${isAnimating ? 'stop' : 'start'}`}
          onClick={onToggle}
        >
          {isAnimating ? '🛑 Stop Dancing' : '💃 Start Dancing'}
        </button>

        <div className="secondary-controls">
          <button
            className="control-button secondary"
            onClick={onStart}
            disabled={isAnimating}
          >
            ▶️ Play
          </button>
          <button
            className="control-button secondary"
            onClick={onStop}
            disabled={!isAnimating}
          >
            ⏸️ Pause
          </button>
        </div>
      </div>

      <div className="status-indicator">
        <span className={`status-light ${isAnimating ? 'active' : 'inactive'}`}></span>
        <span className="status-text">
          {isAnimating ? 'Dancing...' : 'Ready to dance!'}
        </span>
      </div>
    </div>
  )
}

export default AnimationControls