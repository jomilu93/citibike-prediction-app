import React, { useState, useEffect } from 'react';
import './GreetingCard.css';

const GreetingCard = ({
  userName = "Jose Miguel",
  onScanClick,
  hasCommutes = false,
  onSetupCommute,
  commuteData = null
}) => {
  const [isCommuteExpanded, setIsCommuteExpanded] = useState(true);

  const handleSetupCommute = () => {
    if (onSetupCommute) {
      onSetupCommute();
    }
  };

  // Calculate booking price based on confidence
  const getBookingPrice = (confidence) => {
    if (confidence >= 0.95) return null; // No booking needed (guaranteed)
    if (confidence >= 0.75) return 1;
    if (confidence >= 0.50) return 2;
    return 5;
  };

  // Get confidence badge info (text and CSS class)
  const getConfidenceBadge = (confidence) => {
    if (confidence >= 95) {
      return {
        text: 'Bike and Dock Guaranteed!',
        className: 'guaranteed'
      };
    }
    if (confidence >= 75) {
      return {
        text: 'High Chance of Bike and Dock availability',
        className: 'high'
      };
    }
    if (confidence >= 50) {
      return {
        text: 'Moderate chance of Bike & Dock Availability',
        className: 'moderate'
      };
    }
    return {
      text: 'Low chances of bike and dock availability',
      className: 'low'
    };
  };

  // Get availability color class based on count
  const getAvailabilityColor = (count) => {
    if (count >= 10) return 'high';
    if (count >= 5) return 'good';
    if (count >= 3) return 'moderate';
    return 'low';
  };

  return (
    <div className="greeting-card">
      <div className="greeting-content">
        <div className="greeting-text">
          <h2 className="greeting-title">Hi {userName},</h2>
          <p className="greeting-subtitle">Take a ride</p>
        </div>

        <button className="scan-button" onClick={onScanClick}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="qr-icon">
            <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
            <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
            <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
            <rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <span>Scan</span>
        </button>
      </div>

      {/* Commute Onboarding Banner */}
      {!hasCommutes && (
        <div className="commute-onboarding">
          <div
            className="commute-collapse-header"
            onClick={() => setIsCommuteExpanded(!isCommuteExpanded)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="onboarding-icon">
              {/* Motion lines */}
              <line x1="1.5" y1="7" x2="3.5" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="1.5" y1="10" x2="4.5" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="1.5" y1="13" x2="3" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="1.5" y1="16" x2="4.5" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              {/* Bike wheels */}
              <circle cx="9" cy="18" r="2.8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              <circle cx="19" cy="18" r="2.8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              {/* Bike frame */}
              <path d="M9 18L12.5 9.5L16 9.5L19 18M13.5 9.5L14 13L19 18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              {/* Person head with cap */}
              <circle cx="15.5" cy="5.5" r="1.3" fill="currentColor"/>
              <rect x="15.5" y="4.8" width="2.5" height="0.8" rx="0.4" fill="currentColor"/>
              {/* Backpack */}
              <rect x="13" y="7" width="2.5" height="3.5" rx="0.5" fill="currentColor"/>
              {/* Person body */}
              <path d="M15.5 6.8C15.5 6.8 14.5 8 13.5 10.5L14 14L11 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              {/* Person arm */}
              <path d="M14.5 8.5L12.5 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <h3 className="onboarding-title">Commute better with CitiCommute</h3>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="collapse-chevron"
              style={{
                transition: 'transform 0.2s',
                transform: isCommuteExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
              }}
            >
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          {isCommuteExpanded && (
            <div className="commute-collapse-content">
              <p className="onboarding-message">
                Save your regular commutes and get real-time bike and dock availability before you leave...plus, we offer you the option to book Bikes and Docks or look for higher availability routes for extra peace of mind.
              </p>
              <div className="onboarding-actions">
                <button className="setup-commute-btn" onClick={handleSetupCommute}>
                  Set Up Your First Commute
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Commute Widget */}
      {hasCommutes && commuteData && (
        <div className="commute-widget">
          <div
            className="commute-collapse-header"
            onClick={() => setIsCommuteExpanded(!isCommuteExpanded)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="widget-icon">
              {/* Motion lines */}
              <line x1="1.5" y1="7" x2="3.5" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="1.5" y1="10" x2="4.5" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="1.5" y1="13" x2="3" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="1.5" y1="16" x2="4.5" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              {/* Bike wheels */}
              <circle cx="9" cy="18" r="2.8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              <circle cx="19" cy="18" r="2.8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              {/* Bike frame */}
              <path d="M9 18L12.5 9.5L16 9.5L19 18M13.5 9.5L14 13L19 18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              {/* Person head with cap */}
              <circle cx="15.5" cy="5.5" r="1.3" fill="currentColor"/>
              <rect x="15.5" y="4.8" width="2.5" height="0.8" rx="0.4" fill="currentColor"/>
              {/* Backpack */}
              <rect x="13" y="7" width="2.5" height="3.5" rx="0.5" fill="currentColor"/>
              {/* Person body */}
              <path d="M15.5 6.8C15.5 6.8 14.5 8 13.5 10.5L14 14L11 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              {/* Person arm */}
              <path d="M14.5 8.5L12.5 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <h3 className="widget-title">Check my CitiCommute</h3>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="collapse-chevron"
              style={{
                transition: 'transform 0.2s',
                transform: isCommuteExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
              }}
            >
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          {isCommuteExpanded && (
            <div className="commute-collapse-content">
              <div className="widget-header">
                <span className="widget-subtitle">Your commute: {commuteData.name}</span>
                <button
                  className="widget-refresh-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    commuteData.onRefresh();
                  }}
                  title="Refresh availability"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
                  </svg>
                </button>
                <span className={`widget-confidence ${getConfidenceBadge(commuteData.confidence).className}`}>
                  {getConfidenceBadge(commuteData.confidence).text}
                </span>
              </div>
              <div className="widget-stats">
                <div className="widget-stat">
                  <div className={`stat-value ${getAvailabilityColor(commuteData.availableBikes)}`}>
                    {commuteData.availableBikes}
                  </div>
                  <div className="stat-label">bikes at pickup</div>
                </div>
                <div className="widget-stat">
                  <div className={`stat-value ${getAvailabilityColor(commuteData.availableDocks)}`}>
                    {commuteData.availableDocks}
                  </div>
                  <div className="stat-label">docks at dropoff</div>
                </div>
              </div>
              {(() => {
                const price = getBookingPrice(commuteData.confidence / 100);
                if (price === null) {
                  return (
                    <button className="widget-book-btn" onClick={commuteData.onBook}>
                      View Your Guaranteed Ride
                    </button>
                  );
                }
                return (
                  <>
                    <div className="widget-booking-message">
                      Want extra peace of mind?
                    </div>
                    <div className="widget-booking-actions">
                      <button className="widget-alternatives-btn" onClick={commuteData.onViewAlternatives}>
                        See recommended alternate routes
                      </button>
                      <button className="widget-book-btn" onClick={commuteData.onBook}>
                        Book Bike and Dock for ${price}
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GreetingCard;
