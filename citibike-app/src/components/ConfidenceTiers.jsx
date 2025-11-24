import React from 'react';
import './ConfidenceTiers.css';

const ConfidenceTiers = ({
  confidence,
  originStation,
  destinationStation,
  prediction,
  onBookBike,
  onViewGuarantee,
  onViewAlternatives,
  onStartRide
}) => {
  const confidencePercent = Math.round(confidence * 100);

  // Determine tier
  const getTier = () => {
    if (confidence >= 0.95) return 'guaranteed';
    if (confidence >= 0.75) return 'good';
    if (confidence >= 0.50) return 'moderate';
    return 'low';
  };

  const tier = getTier();

  // Generate specific availability issues message
  const getAvailabilityDetails = () => {
    const originBikes = prediction.originPrediction.predictedBikes;
    const destDocks = prediction.destinationPrediction.predictedDocks;

    const issues = [];

    if (originBikes === 0) {
      issues.push(`no bikes at ${originStation.name}`);
    } else if (originBikes < 3) {
      issues.push(`only ${originBikes} bike${originBikes === 1 ? '' : 's'} at ${originStation.name}`);
    }

    if (destDocks === 0) {
      issues.push(`no docks at ${destinationStation.name}`);
    } else if (destDocks < 3) {
      issues.push(`only ${destDocks} dock${destDocks === 1 ? '' : 's'} at ${destinationStation.name}`);
    }

    if (issues.length === 0) return null;

    return issues.join(' and ');
  };

  const availabilityDetails = getAvailabilityDetails();

  // Render content based on tier
  const renderTierContent = () => {
    switch (tier) {
      case 'guaranteed':
        return (
          <>
            <div className="tier-message guaranteed-message">
              <h3 className="tier-title">
                <span className="tier-icon">✓</span>
                Your ride is 100% guaranteed!
              </h3>
              <p className="tier-description">
                If you don't find a bike OR dock, <strong>this ride is FREE</strong>.
                CitiBike will cover the full cost - no questions asked.
              </p>
            </div>

            <div className="confidence-display-large">
              <div className="confidence-number guaranteed-number">{confidencePercent}%</div>
              <div className="confidence-label">Confidence</div>
            </div>

            <button className="btn-tier btn-guaranteed" onClick={onViewGuarantee}>
              View Guarantee Details
            </button>

            <button className="btn-tier btn-secondary-tier" onClick={onStartRide}>
              Start My Ride
            </button>
          </>
        );

      case 'good':
        return (
          <>
            <div className="tier-message good-message">
              <h3 className="tier-title">
                <span className="tier-icon">✓</span>
                High likelihood of success
              </h3>
              <p className="tier-description">
                {confidencePercent}% confidence{availabilityDetails ? `, but ${availabilityDetails}` : ' you\'ll find bikes and docks'}.
              </p>
            </div>

            <div className="tier-peace-of-mind">
              Want extra peace of mind?
            </div>

            <div className="booking-options">
              <button className="btn-tier btn-alternatives" onClick={onViewAlternatives}>
                See recommended alternate routes
              </button>

              <button className="btn-tier btn-book" onClick={() => onBookBike(1)}>
                Book Bike and Dock for $1
              </button>
            </div>
          </>
        );

      case 'moderate':
        return (
          <>
            <div className="tier-message moderate-message">
              <h3 className="tier-title">
                <span className="tier-icon">⚠️</span>
                Consider these options
              </h3>
              <p className="tier-description">
                {confidencePercent}% confidence{availabilityDetails ? ` - ${availabilityDetails}` : ''}.
              </p>
            </div>

            <div className="tier-peace-of-mind">
              Want extra peace of mind?
            </div>

            <div className="booking-options">
              <button className="btn-tier btn-alternatives" onClick={onViewAlternatives}>
                See recommended alternate routes
              </button>

              <button className="btn-tier btn-book" onClick={() => onBookBike(2)}>
                Book Bike and Dock for $2
              </button>
            </div>
          </>
        );

      case 'low':
        return (
          <>
            <div className="tier-message low-message">
              <h3 className="tier-title">
                <span className="tier-icon">⚠️</span>
                Alternative stations recommended
              </h3>
              <p className="tier-description">
                Only {confidencePercent}% confidence{availabilityDetails ? ` - ${availabilityDetails}` : ''}. We found nearby stations with much better availability.
              </p>
            </div>

            <div className="tier-peace-of-mind">
              Want extra peace of mind?
            </div>

            <div className="booking-options">
              <button className="btn-tier btn-alternatives" onClick={onViewAlternatives}>
                See recommended alternate routes
              </button>

              <button className="btn-tier btn-book-expensive" onClick={() => onBookBike(5)}>
                Book Bike and Dock for $5
              </button>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`confidence-tiers tier-${tier}`}>
      {renderTierContent()}
    </div>
  );
};

export default ConfidenceTiers;
