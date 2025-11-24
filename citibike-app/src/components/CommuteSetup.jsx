import React, { useState } from 'react';
import DaySelector from './DaySelector';
import DirectionsInput from './DirectionsInput';
import { findBestPickupStation, findBestDropoffStation } from '../utils/mockData';
import './CommuteSetup.css';

const CommuteSetup = ({ stations, onComplete, onCancel }) => {
  const [step, setStep] = useState(1);
  const [commuteData, setCommuteData] = useState({
    name: '',
    originAddress: null,       // { lat, lng, address }
    destinationAddress: null,  // { lat, lng, address }
    originStation: null,       // Calculated from addresses
    destinationStation: null,  // Calculated from addresses
    days: [],
    morningTime: '08:00',
    eveningTime: '18:00',
    notificationsEnabled: true
  });
  const [showAddressInput, setShowAddressInput] = useState(false);

  const totalSteps = 4; // Reduced from 5 since we combined origin/destination

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Complete the setup
      onComplete(commuteData);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onCancel();
    }
  };

  const handleAddressSearch = ({ origin, destination }) => {
    // Calculate best stations from addresses
    const pickupStation = findBestPickupStation(
      origin.lat,
      origin.lng,
      destination.lat,
      destination.lng,
      stations
    );

    const dropoffStation = findBestDropoffStation(
      origin.lat,
      origin.lng,
      destination.lat,
      destination.lng,
      stations
    );

    setCommuteData({
      ...commuteData,
      originAddress: origin,
      destinationAddress: destination,
      originStation: pickupStation,
      destinationStation: dropoffStation
    });
    setShowAddressInput(false);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return commuteData.originAddress !== null && commuteData.destinationAddress !== null;
      case 2:
        return commuteData.days.length > 0;
      case 3:
        return true; // Time selection always valid
      case 4:
        return commuteData.name.trim() !== '';
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="setup-step">
            <h2 className="setup-title">Where do you commute?</h2>
            <p className="setup-description">
              Enter your starting point and destination for this commute.
            </p>
            {commuteData.originAddress && commuteData.destinationAddress ? (
              <div className="address-summary">
                <div className="address-item">
                  <span className="address-label">From:</span>
                  <span className="address-value">{commuteData.originAddress.address}</span>
                </div>
                <div className="address-item">
                  <span className="address-label">To:</span>
                  <span className="address-value">{commuteData.destinationAddress.address}</span>
                </div>
                <button
                  className="btn btn-secondary change-address-btn"
                  onClick={() => setShowAddressInput(true)}
                >
                  Change Addresses
                </button>
              </div>
            ) : (
              <button
                className="btn btn-primary enter-address-btn"
                onClick={() => setShowAddressInput(true)}
              >
                Enter Addresses
              </button>
            )}
          </div>
        );

      case 2:
        return (
          <div className="setup-step">
            <h2 className="setup-title">When do you commute?</h2>
            <p className="setup-description">
              Select the days you typically make this commute.
            </p>
            <DaySelector
              selectedDays={commuteData.days}
              onChange={(days) => setCommuteData({ ...commuteData, days })}
            />
          </div>
        );

      case 3:
        return (
          <div className="setup-step">
            <h2 className="setup-title">What times?</h2>
            <p className="setup-description">
              Set your typical commute times. We'll notify you 30 minutes before.
            </p>
            <div className="time-inputs">
              <div className="time-input-group">
                <label htmlFor="morning-time" className="time-label">
                  Morning Departure
                </label>
                <input
                  id="morning-time"
                  type="time"
                  value={commuteData.morningTime}
                  onChange={(e) => setCommuteData({ ...commuteData, morningTime: e.target.value })}
                  className="time-input"
                />
              </div>
              <div className="time-input-group">
                <label htmlFor="evening-time" className="time-label">
                  Evening Departure
                </label>
                <input
                  id="evening-time"
                  type="time"
                  value={commuteData.eveningTime}
                  onChange={(e) => setCommuteData({ ...commuteData, eveningTime: e.target.value })}
                  className="time-input"
                />
              </div>
            </div>
            <div className="notification-toggle">
              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={commuteData.notificationsEnabled}
                  onChange={(e) => setCommuteData({ ...commuteData, notificationsEnabled: e.target.checked })}
                  className="toggle-input"
                />
                <span className="toggle-switch"></span>
                <span className="toggle-text">Enable notifications</span>
              </label>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="setup-step">
            <h2 className="setup-title">Name your commute</h2>
            <p className="setup-description">
              Give this commute a name so you can easily identify it later.
            </p>
            <input
              type="text"
              value={commuteData.name}
              onChange={(e) => setCommuteData({ ...commuteData, name: e.target.value })}
              placeholder="e.g., Work Commute"
              className="name-input"
              autoFocus
            />
            <div className="commute-summary">
              <h3 className="summary-title">Summary</h3>
              <div className="summary-item">
                <span className="summary-label">Route:</span>
                <span className="summary-value">
                  {commuteData.originAddress?.address.split(',')[0]} → {commuteData.destinationAddress?.address.split(',')[0]}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Days:</span>
                <span className="summary-value">
                  {commuteData.days.map(d => d.charAt(0).toUpperCase() + d.slice(1)).join(', ')}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Times:</span>
                <span className="summary-value">
                  {commuteData.morningTime} AM, {commuteData.eveningTime} PM
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Notifications:</span>
                <span className="summary-value">
                  {commuteData.notificationsEnabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <div className="commute-setup">
        {/* Progress Indicator */}
        <div className="progress-container">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
          <div className="progress-text">
            Step {step} of {totalSteps}
          </div>
        </div>

        {/* Step Content */}
        <div className="setup-content">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="setup-navigation">
          <button
            className="btn btn-secondary"
            onClick={handleBack}
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </button>
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={!canProceed()}
          >
            {step === totalSteps ? 'Complete Setup' : 'Next'}
          </button>
        </div>
      </div>

      {/* DirectionsInput Modal */}
      {showAddressInput && (
        <DirectionsInput
          onSearch={handleAddressSearch}
          onClose={() => setShowAddressInput(false)}
          initialOrigin={commuteData.originAddress}
          initialDestination={commuteData.destinationAddress}
        />
      )}
    </>
  );
};

export default CommuteSetup;
