import { formatDistanceToNow } from 'date-fns'
import './RoutePanel.css'

const RoutePanel = ({
  originStation,
  destinationStation,
  routePrediction,
  selectionMode,
  onSetSelectionMode,
  onClearRoute,
  onSwapStations,
  onRefresh
}) => {
  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.85) return '#22c55e'
    if (confidence >= 0.70) return '#f59e0b'
    return '#ef4444'
  }

  const getConfidenceText = (confidence) => {
    if (confidence >= 0.85) return 'High'
    if (confidence >= 0.70) return 'Medium'
    return 'Low'
  }

  return (
    <div className="route-panel">
      <div className="route-panel-header">
        <h2>Plan Your Route</h2>
        {(originStation || destinationStation) && (
          <button className="clear-btn" onClick={onClearRoute}>
            Clear
          </button>
        )}
      </div>

      <div className="route-inputs">
        <div
          className={`route-input origin ${selectionMode === 'origin' ? 'active' : ''} ${originStation ? 'filled' : ''}`}
          onClick={() => onSetSelectionMode('origin')}
        >
          <div className="input-icon origin-icon">A</div>
          <div className="input-content">
            <div className="input-label">From</div>
            <div className="input-value">
              {originStation ? originStation.name : 'Select pickup station'}
            </div>
            {originStation && (
              <div className="station-details">
                🚲 {originStation.bikes} bikes • 🅿️ {originStation.docks} docks
              </div>
            )}
          </div>
        </div>

        {originStation && destinationStation && (
          <button className="swap-btn" onClick={onSwapStations} title="Swap stations">
            ⇅
          </button>
        )}

        <div
          className={`route-input destination ${selectionMode === 'destination' ? 'active' : ''} ${destinationStation ? 'filled' : ''}`}
          onClick={() => originStation && onSetSelectionMode('destination')}
          style={{ opacity: !originStation ? 0.5 : 1 }}
        >
          <div className="input-icon destination-icon">B</div>
          <div className="input-content">
            <div className="input-label">To</div>
            <div className="input-value">
              {destinationStation ? destinationStation.name : 'Select destination station'}
            </div>
            {destinationStation && (
              <div className="station-details">
                🚲 {destinationStation.bikes} bikes • 🅿️ {destinationStation.docks} docks
              </div>
            )}
          </div>
        </div>
      </div>

      {routePrediction && (
        <div className="predictions-container">
          <div className="predictions-header">
            <h3>Route Predictions</h3>
            {routePrediction.overall.guaranteed && (
              <span className="guarantee-badge">✓ Guaranteed</span>
            )}
          </div>

          {/* Origin prediction */}
          <div className="prediction-card">
            <div className="prediction-title">
              <span className="location-badge origin-badge">A</span>
              <span>Bike Availability at Pickup</span>
            </div>
            <div
              className="confidence-bar"
              style={{ backgroundColor: getConfidenceColor(routePrediction.origin.confidence) }}
            >
              <span className="confidence-text">
                {(routePrediction.origin.confidence * 100).toFixed(0)}% Confident - {getConfidenceText(routePrediction.origin.confidence)}
              </span>
            </div>
            <p className="prediction-reasoning">{routePrediction.origin.reasoning}</p>
            {routePrediction.origin.guaranteed && (
              <div className="mini-guarantee">
                <span>✓ Guaranteed - If no bike available, ride is FREE</span>
              </div>
            )}
          </div>

          {/* Destination prediction */}
          <div className="prediction-card">
            <div className="prediction-title">
              <span className="location-badge destination-badge">B</span>
              <span>Dock Availability at Drop-off</span>
            </div>
            <div
              className="confidence-bar"
              style={{ backgroundColor: getConfidenceColor(routePrediction.destination.confidence) }}
            >
              <span className="confidence-text">
                {(routePrediction.destination.confidence * 100).toFixed(0)}% Confident - {getConfidenceText(routePrediction.destination.confidence)}
              </span>
            </div>
            <p className="prediction-reasoning">{routePrediction.destination.reasoning}</p>
            {routePrediction.destination.guaranteed && (
              <div className="mini-guarantee">
                <span>✓ Guaranteed - If no dock available, ride is FREE</span>
              </div>
            )}
          </div>

          {/* Overall assessment */}
          {routePrediction.overall.guaranteed && (
            <div className="overall-guarantee">
              <div className="guarantee-icon-large">✓</div>
              <h4>🎉 This Ride is Guaranteed!</h4>
              <p className="guarantee-primary-message">
                <strong>If you don't find a bike or a dock, the ride is on CitiBike.</strong>
              </p>
              <p className="guarantee-details-text">
                We're {(routePrediction.overall.confidence * 100).toFixed(0)}% confident in both pickup and drop-off.
                Valid for the next 15 minutes.
              </p>
            </div>
          )}

          {/* Partial guarantee messaging */}
          {!routePrediction.overall.guaranteed && (routePrediction.origin.guaranteed || routePrediction.destination.guaranteed) && (
            <div className="partial-guarantee">
              <div className="partial-guarantee-icon">ℹ️</div>
              <p>
                <strong>Partial Guarantee Active!</strong><br/>
                {routePrediction.origin.guaranteed && "Bike pickup is guaranteed. "}
                {routePrediction.destination.guaranteed && "Dock availability is guaranteed. "}
                If unavailable, that portion of your ride is free.
              </p>
            </div>
          )}

          <div className="prediction-footer">
            <small>
              Updated {formatDistanceToNow(routePrediction.timestamp, { addSuffix: true })}
            </small>
            <button className="refresh-btn" onClick={onRefresh}>
              🔄 Refresh
            </button>
          </div>
        </div>
      )}

      {!routePrediction && originStation && !destinationStation && (
        <div className="helper-message">
          <p>👆 Select a destination station on the map to see predictions</p>
        </div>
      )}

      {!originStation && (
        <div className="helper-message">
          <p>📍 Click on a station on the map to set your pickup location</p>
        </div>
      )}
    </div>
  )
}

export default RoutePanel
