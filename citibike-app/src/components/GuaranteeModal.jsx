import './GuaranteeModal.css'

const GuaranteeModal = ({ prediction, station, searchMode, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>

        <div className="modal-header">
          <div className="guarantee-icon">✓</div>
          <h2>CitiBike Guarantee Activated!</h2>
        </div>

        <div className="modal-body">
          <div className="guarantee-card">
            <h3>{station.name}</h3>
            <div className="guarantee-details">
              <div className="detail-row">
                <span className="label">Looking for:</span>
                <span className="value">
                  {searchMode === 'bike' ? '🚲 Bike' : '🅿️ Dock'}
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Confidence:</span>
                <span className="value confidence-high">
                  {(prediction.confidence * 100).toFixed(0)}%
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Status:</span>
                <span className="value status-available">
                  ✓ Available
                </span>
              </div>
            </div>
          </div>

          <div className="guarantee-explanation">
            <h4>What This Means:</h4>
            <ul>
              <li>
                Our AI is <strong>{(prediction.confidence * 100).toFixed(0)}% confident</strong> that a {searchMode} will be available at this station
              </li>
              <li>
                If you arrive and there's no {searchMode} available, <strong>your next ride is free</strong>
              </li>
              <li>
                This guarantee is valid for the next 15 minutes
              </li>
              <li>
                Simply report the issue in the app if the prediction was wrong
              </li>
            </ul>
          </div>

          <div className="guarantee-code">
            <div className="code-label">Guarantee Code:</div>
            <div className="code-value">
              CITI-{station.id}-{Date.now().toString().slice(-6)}
            </div>
            <small>Save this code for your records</small>
          </div>
        </div>

        <div className="modal-footer">
          <button className="action-btn primary" onClick={onClose}>
            Got It!
          </button>
        </div>
      </div>
    </div>
  )
}

export default GuaranteeModal
