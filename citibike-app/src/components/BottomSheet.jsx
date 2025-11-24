import React, { useState, useEffect } from 'react';
import './BottomSheet.css';

const BottomSheet = ({ isOpen, onClose, children, title, height = 'auto' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [startY, setStartY] = useState(0);
  const [currentY, setCurrentY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Handle drag start
  const handleTouchStart = (e) => {
    setStartY(e.touches[0].clientY);
    setCurrentY(e.touches[0].clientY);
    setIsDragging(true);
  };

  // Handle drag move
  const handleTouchMove = (e) => {
    if (!isDragging) return;
    setCurrentY(e.touches[0].clientY);
  };

  // Handle drag end
  const handleTouchEnd = () => {
    if (!isDragging) return;

    const deltaY = currentY - startY;

    // If dragged down more than 100px, close/collapse
    if (deltaY > 100) {
      if (isExpanded) {
        setIsExpanded(false);
      } else {
        onClose && onClose();
      }
    }
    // If dragged up more than 50px, expand
    else if (deltaY < -50 && !isExpanded) {
      setIsExpanded(true);
    }

    setIsDragging(false);
    setStartY(0);
    setCurrentY(0);
  };

  // Calculate drag offset for smooth dragging
  const getDragOffset = () => {
    if (!isDragging) return 0;
    const delta = currentY - startY;
    return Math.max(0, delta); // Only allow dragging down
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      {isExpanded && (
        <div
          className="bottom-sheet-backdrop"
          onClick={() => setIsExpanded(false)}
        />
      )}

      {/* Bottom Sheet */}
      <div
        className={`bottom-sheet ${isExpanded ? 'expanded' : 'collapsed'}`}
        style={{
          height: height === 'auto' ? (isExpanded ? '85vh' : 'auto') : height,
          transform: `translateY(${getDragOffset()}px)`
        }}
      >
        {/* Drag Handle */}
        <div
          className="bottom-sheet-handle"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClick={() => {
            if (isExpanded) {
              setIsExpanded(false);
            } else {
              onClose && onClose();
            }
          }}
        >
          <div className="handle-bar" />
        </div>

        {/* Header */}
        {title && (
          <div className="bottom-sheet-header">
            <h2 className="bottom-sheet-title">{title}</h2>
            {onClose && (
              <button
                className="bottom-sheet-close"
                onClick={onClose}
                aria-label="Close"
              >
                ×
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="bottom-sheet-content">
          {children}
        </div>

        {/* Expand hint (only in collapsed state) */}
        {!isExpanded && (
          <div className="expand-hint">
            Swipe up for details
          </div>
        )}
      </div>
    </>
  );
};

export default BottomSheet;
