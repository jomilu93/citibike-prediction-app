import React from 'react';
import './RouteComparison.css';

const RouteComparison = ({
  originalRoute,
  alternativeRoutes,
  isCommuteRoute = false,
  onSelectAlternative,
  onDismiss
}) => {
  const formatConfidence = (confidence) => {
    return `${Math.round(confidence * 100)}%`;
  };

  const getConfidenceClass = (confidence) => {
    if (confidence >= 0.95) return 'high';
    if (confidence >= 0.80) return 'medium';
    return 'low';
  };

  const renderRouteCard = (route, isOriginal = false) => {
    const { originStation, destinationStation, confidence, additionalWalkMinutes, hasGuarantee } = route;
    const confidenceClass = getConfidenceClass(confidence);

    return (
      <div className={`route-card ${isOriginal ? 'original' : 'alternative'} ${hasGuarantee ? 'has-guarantee' : ''}`}>
        {hasGuarantee && (
          <div className="guarantee-badge">
            Availability Guaranteed
          </div>
        )}

        {isOriginal && <div className="route-label">Your Usual Route</div>}
        {!isOriginal && additionalWalkMinutes > 0 && (
          <div className="walk-time-badge">
            +{additionalWalkMinutes} min walk
          </div>
        )}

        <div className="route-content">
          <div className="route-stations">
            <div className="station">
              <div className="station-badge origin">A</div>
              <div className="station-info">
                <div className="station-name">{originStation.name}</div>
                <div className="station-neighborhood">{originStation.neighborhood}</div>
              </div>
            </div>
            <div className="route-divider">→</div>
            <div className="station">
              <div className="station-badge destination">B</div>
              <div className="station-info">
                <div className="station-name">{destinationStation.name}</div>
                <div className="station-neighborhood">{destinationStation.neighborhood}</div>
              </div>
            </div>
          </div>

          <div className="confidence-section">
            <div className="confidence-label">Availability Confidence</div>
            <div className="confidence-bar">
              <div
                className={`confidence-fill ${confidenceClass}`}
                style={{ width: `${confidence * 100}%` }}
              />
            </div>
            <div className={`confidence-value ${confidenceClass}`}>
              {formatConfidence(confidence)}
            </div>
          </div>
        </div>

        {!isOriginal && (
          <div className="route-actions">
            <button
              className="btn btn-secondary btn-block"
              onClick={() => onSelectAlternative(route, false)}
            >
              Use Once
            </button>
            {isCommuteRoute && (
              <button
                className="btn btn-primary btn-block"
                onClick={() => onSelectAlternative(route, true)}
              >
                Update My Commute
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="route-comparison">
      <div className="comparison-header">
        <h2 className="comparison-title">Better Route Available</h2>
        <p className="comparison-description">
          Your usual route has lower availability. Here are some alternatives:
        </p>
      </div>

      <div className="routes-container">
        {/* Original Route */}
        {renderRouteCard(originalRoute, true)}

        {/* Alternative Routes */}
        <div className="alternatives-section">
          <h3 className="alternatives-title">Recommended Alternatives</h3>
          <div className="alternatives-list">
            {alternativeRoutes.map((route, index) => (
              <div key={index}>
                {renderRouteCard(route, false)}
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        className="dismiss-btn"
        onClick={onDismiss}
      >
        Keep My Usual Route
      </button>
    </div>
  );
};

export default RouteComparison;
