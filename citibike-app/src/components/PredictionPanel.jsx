import { formatDistanceToNow } from 'date-fns'
import './PredictionPanel.css'

const PredictionPanel = ({ station, prediction, searchMode, onRefresh }) => {
  if (!station) {
    return (
      <div className="prediction-panel empty">
        <div className="empty-state">
          <span className="icon">📍</span>
          <h3>Select a Station</h3>
          <p>Click on any station to see availability predictions</p>
        </div>
      </div>
    )
  }

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.85) return '#22c55e'
    if (confidence >= 0.70) return '#f59e0b'
    return '#ef4444'
  }

  const getPredictionText = (pred) => {
    if (pred === 'available') return 'Highly Available'
    if (pred === 'likely') return 'Likely Available'
    return 'Low Availability'
  }

  return (
    <div className="prediction-panel">
      <div className="station-info">
        <h2>{station.name}</h2>
        <div className="current-stats">
          <div className="stat-large">
            <div className="label">
              {searchMode === 'bike' ? 'Bikes Available' : 'Docks Available'}
            </div>
            <div className="value">
              {searchMode === 'bike' ? station.bikes : station.docks}
            </div>
          </div>
        </div>
      </div>

      {prediction && (
        <div className="prediction-result">
          <div className="prediction-header">
            <h3>Prediction</h3>
            {prediction.guaranteed && (
              <span className="guarantee-badge">
                ✓ Guaranteed
              </span>
            )}
          </div>

          <div
            className="confidence-meter"
            style={{ backgroundColor: getConfidenceColor(prediction.confidence) }}
          >
            <div className="confidence-value">
              {(prediction.confidence * 100).toFixed(0)}% Confident
            </div>
          </div>

          <div className="prediction-status">
            <span className="status-text">
              {getPredictionText(prediction.prediction)}
            </span>
          </div>

          <div className="prediction-reasoning">
            <p>{prediction.reasoning}</p>
          </div>

          {prediction.guaranteed && (
            <div className="guarantee-notice">
              <strong>CitiBike Guarantee Active!</strong>
              <p>If this prediction is wrong, your ride is free.</p>
            </div>
          )}

          <div className="prediction-footer">
            <small>
              Updated {formatDistanceToNow(prediction.timestamp, { addSuffix: true })}
            </small>
            <button className="refresh-btn" onClick={onRefresh}>
              🔄 Refresh
            </button>
          </div>
        </div>
      )}

      <div className="disclaimer">
        <small>
          Predictions are based on real-time data and historical patterns.
          Availability may change quickly during peak hours.
        </small>
      </div>
    </div>
  )
}

export default PredictionPanel
