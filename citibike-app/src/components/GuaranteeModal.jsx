import './GuaranteeModal.css'

const GuaranteeModal = ({ prediction, originStation, destinationStation, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>

        <div className="modal-header">
          <div className="guarantee-icon">✓</div>
          <h2>CitiBike Guarantee Activated!</h2>
          <p className="modal-subtitle">This ride is on us if anything goes wrong</p>
        </div>

        <div className="modal-body">
          <div className="guarantee-card">
            <h3>Your Guaranteed Route</h3>

            <div className="route-display">
              <div className="route-station">
                <span className="station-badge origin">A</span>
                <div>
                  <div className="station-name">{originStation.name}</div>
                  <div className="station-type">Bike Pickup</div>
                </div>
              </div>

              <div className="route-arrow">→</div>

              <div className="route-station">
                <span className="station-badge destination">B</span>
                <div>
                  <div className="station-name">{destinationStation.name}</div>
                  <div className="station-type">Bike Drop-off</div>
                </div>
              </div>
            </div>

            <div className="guarantee-details">
              <div className="detail-row">
                <span className="label">Bike Pickup Confidence:</span>
                <span className="value confidence-high">
                  {(prediction.originPrediction.confidence * 100).toFixed(0)}%
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Dock Availability Confidence:</span>
                <span className="value confidence-high">
                  {(prediction.destinationPrediction.confidence * 100).toFixed(0)}%
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Status:</span>
                <span className="value status-available">
                  ✓ Fully Guaranteed
                </span>
              </div>
            </div>
          </div>

          <div className="free-ride-callout">
            <div className="callout-icon">🎁</div>
            <div className="callout-content">
              <h4>100% Free Ride Guarantee</h4>
              <p>If you don't find a bike OR a dock, the entire ride is on CitiBike - completely FREE. No questions asked.</p>
            </div>
          </div>

          <div className="guarantee-explanation">
            <h4>How It Works:</h4>
            <ul>
              <li>
                Our AI is <strong>{(prediction.originPrediction.confidence * 100).toFixed(0)}% confident</strong> a bike will be available at {originStation.name}
              </li>
              <li>
                Our AI is <strong>{(prediction.destinationPrediction.confidence * 100).toFixed(0)}% confident</strong> a dock will be available at {destinationStation.name}
              </li>
              <li>
                <strong>No bike at pickup?</strong> Report it and your ride is FREE
              </li>
              <li>
                <strong>No dock at destination?</strong> Report it and your ride is FREE
              </li>
              <li>
                Valid for the next <strong>15 minutes</strong>
              </li>
              <li>
                Simply report the issue in the app with your guarantee code
              </li>
            </ul>
          </div>

          <div className="guarantee-code">
            <div className="code-label">Guarantee Code:</div>
            <div className="code-value">
              CITI-{originStation.id}{destinationStation.id}-{Date.now().toString().slice(-6)}
            </div>
            <small>Save this code for your records</small>
          </div>
        </div>

        <div className="modal-footer">
          <button className="action-btn primary" onClick={onClose}>
            Start My Ride!
          </button>
        </div>
      </div>
    </div>
  )
}

export default GuaranteeModal
