import React, { useEffect } from 'react';
import './NotificationBanner.css';

const NotificationBanner = ({ notification, onClose, onTap }) => {
  useEffect(() => {
    if (notification) {
      // Auto-dismiss after 8 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, [notification, onClose]);

  if (!notification) return null;

  const { type, title, message, route, confidence, hasGuarantee } = notification;

  const getIcon = () => {
    if (hasGuarantee) return '✓';
    if (type === 'warning') return '⚠️';
    if (type === 'alternative') return '🔄';
    return '🚴';
  };

  const getTypeClass = () => {
    if (hasGuarantee) return 'guarantee';
    if (type === 'warning') return 'warning';
    if (type === 'alternative') return 'alternative';
    return 'info';
  };

  return (
    <div
      className={`notification-banner ${getTypeClass()}`}
      onClick={onTap}
      role="alert"
      aria-live="polite"
    >
      <div className="notification-icon">{getIcon()}</div>
      <div className="notification-content">
        <div className="notification-title">{title}</div>
        <div className="notification-message">{message}</div>
        {route && (
          <div className="notification-route">
            {route.origin} → {route.destination}
          </div>
        )}
        {confidence && (
          <div className="notification-confidence">
            {Math.round(confidence * 100)}% confidence
          </div>
        )}
      </div>
      <button
        className="notification-close"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
};

export default NotificationBanner;
