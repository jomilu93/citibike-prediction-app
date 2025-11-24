import React from 'react';
import './CommuteDashboard.css';
import { calculateRouteConfidence } from '../utils/mockData';

const CommuteDashboard = ({
  commutes,
  onAddCommute,
  onEditCommute,
  onDeleteCommute,
  onToggleCommute,
  onSimulateNotification,
  onClose
}) => {
  const formatDays = (days) => {
    const dayMap = {
      mon: 'Mon',
      tue: 'Tue',
      wed: 'Wed',
      thu: 'Thu',
      fri: 'Fri',
      sat: 'Sat',
      sun: 'Sun'
    };
    return days.map(d => dayMap[d] || d).join(', ');
  };

  const formatTime = (time) => {
    // Convert 24h to 12h format
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getConfidenceForCommute = (commute) => {
    // Safety check: ensure stations are available
    if (!commute.originStation || !commute.destinationStation) {
      return {
        overallConfidence: 0.5,
        hasGuarantee: false
      };
    }
    const prediction = calculateRouteConfidence(
      commute.originStation,
      commute.destinationStation
    );
    return prediction;
  };

  const getConfidenceBadge = (confidence) => {
    const percent = Math.round(confidence * 100);
    if (confidence >= 0.95) {
      return { text: `${percent}% - Guaranteed`, className: 'guaranteed' };
    } else if (confidence >= 0.75) {
      return { text: `${percent}% - Good`, className: 'good' };
    } else if (confidence >= 0.50) {
      return { text: `${percent}% - Moderate`, className: 'moderate' };
    } else {
      return { text: `${percent}% - Low`, className: 'low' };
    }
  };

  return (
    <div className="commute-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <button className="back-btn" onClick={onClose}>
          ← Back
        </button>
        <div>
          <h1 className="dashboard-title">My Commutes</h1>
          <p className="dashboard-subtitle">
            Manage your regular routes and get pre-emptive notifications
          </p>
        </div>
      </div>

      {/* Commutes List */}
      <div className="commutes-list">
        {commutes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🚴</div>
            <h3 className="empty-title">No commutes yet</h3>
            <p className="empty-description">
              Set up your first commute to receive availability notifications before you ride.
            </p>
            <button
              className="btn btn-primary btn-large"
              onClick={onAddCommute}
            >
              Set Up Your First Commute
            </button>
          </div>
        ) : (
          commutes.map((commute) => {
            const prediction = getConfidenceForCommute(commute);
            const badge = getConfidenceBadge(prediction.overallConfidence);

            return (
              <div key={commute.id} className={`commute-card ${badge.className}`}>
                {/* Confidence Badge */}
                <div className={`confidence-badge-commute ${badge.className}`}>
                  {prediction.hasGuarantee && <span className="badge-guarantee-icon">✓</span>}
                  <span className="badge-text">{badge.text}</span>
                </div>

                {/* Card Header */}
                <div className="commute-card-header">
                  <div className="commute-name-section">
                    <h3 className="commute-name">{commute.name}</h3>
                    <label className="commute-toggle">
                      <input
                        type="checkbox"
                        checked={commute.enabled}
                        onChange={() => onToggleCommute(commute.id)}
                        className="toggle-input"
                      />
                      <span className="toggle-switch small"></span>
                      <span className="toggle-label-text">
                        {commute.enabled ? 'Active' : 'Inactive'}
                      </span>
                    </label>
                  </div>
                </div>

                {/* Route */}
                <div className="commute-route">
                  <div className="route-station">
                    <div className="route-badge origin">A</div>
                    <div className="route-details">
                      <div className="route-station-name">
                        {commute.originAddress?.address.split(',')[0] || commute.originStation?.name || 'Origin'}
                      </div>
                      <div className="route-neighborhood">
                        {commute.originAddress?.address.split(',').slice(1, 2).join(',').trim() || commute.originStation?.neighborhood || ''}
                      </div>
                    </div>
                  </div>
                  <div className="route-arrow">→</div>
                  <div className="route-station">
                    <div className="route-badge destination">B</div>
                    <div className="route-details">
                      <div className="route-station-name">
                        {commute.destinationAddress?.address.split(',')[0] || commute.destinationStation?.name || 'Destination'}
                      </div>
                      <div className="route-neighborhood">
                        {commute.destinationAddress?.address.split(',').slice(1, 2).join(',').trim() || commute.destinationStation?.neighborhood || ''}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Schedule */}
                <div className="commute-schedule">
                  <div className="schedule-item">
                    <span className="schedule-label">Days:</span>
                    <span className="schedule-value">{formatDays(commute.days)}</span>
                  </div>
                  <div className="schedule-item">
                    <span className="schedule-label">Times:</span>
                    <span className="schedule-value">
                      {formatTime(commute.morningTime)}, {formatTime(commute.eveningTime)}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="commute-actions">
                  <button
                    className="action-btn simulate"
                    onClick={() => onSimulateNotification(commute)}
                    disabled={!commute.enabled}
                    title="Simulate notification for this commute"
                  >
                    Test Notification
                  </button>
                  <button
                    className="action-btn edit"
                    onClick={() => onEditCommute(commute.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="action-btn delete"
                    onClick={() => {
                      if (window.confirm(`Delete "${commute.name}"?`)) {
                        onDeleteCommute(commute.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Button (FAB) */}
      {commutes.length > 0 && (
        <button
          className="fab add-commute-fab"
          onClick={onAddCommute}
          aria-label="Add new commute"
        >
          +
        </button>
      )}
    </div>
  );
};

export default CommuteDashboard;
