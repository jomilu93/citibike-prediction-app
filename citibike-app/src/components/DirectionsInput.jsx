import { useState, useEffect, useRef } from 'react';
import './DirectionsInput.css';

const DirectionsInput = ({ onSearch, onClose, initialOrigin = null, initialDestination = null }) => {
  const [originText, setOriginText] = useState(initialOrigin?.address || '');
  const [destinationText, setDestinationText] = useState(initialDestination?.address || '');
  const [originResults, setOriginResults] = useState([]);
  const [destinationResults, setDestinationResults] = useState([]);
  const [selectedOrigin, setSelectedOrigin] = useState(initialOrigin || null);
  const [selectedDestination, setSelectedDestination] = useState(initialDestination || null);
  const [activeField, setActiveField] = useState(null); // 'origin' or 'destination'
  const [isGeocodingOrigin, setIsGeocodingOrigin] = useState(false);
  const [isGeocodingDestination, setIsGeocodingDestination] = useState(false);

  const originInputRef = useRef(null);
  const destinationInputRef = useRef(null);
  const geocodingTimeoutRef = useRef(null);

  // Auto-focus destination on mount (typical flow: user clicks "Get directions", enters destination)
  useEffect(() => {
    if (!initialOrigin && !initialDestination) {
      destinationInputRef.current?.focus();
      setActiveField('destination');
    }
  }, []);

  // Geocode address using Nominatim API
  const geocodeAddress = async (address, isOrigin) => {
    if (!address.trim() || address === 'Current location') return;

    const setLoading = isOrigin ? setIsGeocodingOrigin : setIsGeocodingDestination;
    const setResults = isOrigin ? setOriginResults : setDestinationResults;

    setLoading(true);
    try {
      // Add "New York City, NY" to improve accuracy
      const searchQuery = address.includes('New York') ? address : `${address}, New York City, NY`;
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery
        )}&limit=5`
      );
      const data = await response.json();

      const formattedResults = data.map(result => ({
        lat: parseFloat(result.lat),
        lng: parseFloat(result.lon),
        address: result.display_name.split(',').slice(0, 3).join(','), // Shorten address
        fullAddress: result.display_name
      }));

      setResults(formattedResults);
    } catch (error) {
      console.error('Geocoding error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounced geocoding
  useEffect(() => {
    if (activeField === 'origin' && originText && originText !== 'Current location') {
      clearTimeout(geocodingTimeoutRef.current);
      geocodingTimeoutRef.current = setTimeout(() => {
        geocodeAddress(originText, true);
      }, 800);
    }
    return () => clearTimeout(geocodingTimeoutRef.current);
  }, [originText, activeField]);

  useEffect(() => {
    if (activeField === 'destination' && destinationText) {
      clearTimeout(geocodingTimeoutRef.current);
      geocodingTimeoutRef.current = setTimeout(() => {
        geocodeAddress(destinationText, false);
      }, 800);
    }
    return () => clearTimeout(geocodingTimeoutRef.current);
  }, [destinationText, activeField]);

  const handleUseCurrentLocation = (isOrigin) => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            address: 'Current location',
            isCurrentLocation: true
          };

          if (isOrigin) {
            setOriginText('Current location');
            setOriginResults([location]);
            // Auto-focus destination after setting origin
            setTimeout(() => {
              destinationInputRef.current?.focus();
              setActiveField('destination');
            }, 100);
          } else {
            setDestinationText('Current location');
            setDestinationResults([location]);
          }
        },
        (error) => {
          console.error('Geolocation error:', error);
          alert('Could not get your location. Please check permissions.');
        }
      );
    }
  };

  const handleSelectResult = (result, isOrigin) => {
    if (isOrigin) {
      setOriginText(result.address);
      setSelectedOrigin(result);
      setOriginResults([]);
      setActiveField(null);
      // Auto-focus destination
      setTimeout(() => {
        destinationInputRef.current?.focus();
        setActiveField('destination');
      }, 100);
    } else {
      setDestinationText(result.address);
      setSelectedDestination(result);
      setDestinationResults([]);
      setActiveField(null);
    }
  };

  const handleSwap = () => {
    const tempText = originText;
    const tempResults = originResults;

    setOriginText(destinationText);
    setOriginResults(destinationResults);
    setDestinationText(tempText);
    setDestinationResults(tempResults);
  };

  const handleSearch = () => {
    if (!originText || !destinationText) {
      alert('Please enter both start and destination addresses');
      return;
    }

    if (!selectedOrigin || !selectedDestination) {
      alert('Please select an address from the suggestions');
      return;
    }

    if (!selectedOrigin.lat || !selectedDestination.lat) {
      alert('Please select an address from the suggestions');
      return;
    }

    onSearch({ origin: selectedOrigin, destination: selectedDestination });
  };

  const showOriginResults = activeField === 'origin' && (originResults.length > 0 || isGeocodingOrigin);
  const showDestinationResults = activeField === 'destination' && (destinationResults.length > 0 || isGeocodingDestination);

  return (
    <div className="directions-input-modal">
      <div className="directions-input-overlay" onClick={onClose} />

      <div className="directions-input-container">
        {/* Header */}
        <div className="directions-header">
          <button className="close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
          <h1 className="directions-title">Get Directions</h1>
        </div>

        {/* Input Fields */}
        <div className="directions-fields">
          <div className="field-container">
            <div className="field-icon origin-icon">●</div>
            <div className="field-content">
              <label className="field-label">Start</label>
              <input
                ref={originInputRef}
                type="text"
                className="field-input"
                placeholder="Current location"
                value={originText}
                onChange={(e) => setOriginText(e.target.value)}
                onFocus={() => setActiveField('origin')}
              />
            </div>
          </div>

          <button className="swap-btn" onClick={handleSwap} aria-label="Swap locations">
            ⇅
          </button>

          <div className="field-container">
            <div className="field-icon destination-icon">●</div>
            <div className="field-content">
              <label className="field-label">Destination</label>
              <input
                ref={destinationInputRef}
                type="text"
                className="field-input"
                placeholder="Where to?"
                value={destinationText}
                onChange={(e) => setDestinationText(e.target.value)}
                onFocus={() => setActiveField('destination')}
              />
            </div>
          </div>
        </div>

        {/* Current Location Buttons */}
        {activeField && (
          <div className="quick-actions">
            <button
              className="current-location-btn"
              onClick={() => handleUseCurrentLocation(activeField === 'origin')}
            >
              <span className="location-icon">📍</span>
              <span>Use current location</span>
            </button>
          </div>
        )}

        {/* Results */}
        {showOriginResults && (
          <div className="results-container">
            {isGeocodingOrigin && (
              <div className="results-loading">Finding addresses...</div>
            )}
            {originResults.map((result, index) => (
              <button
                key={index}
                className="result-item"
                onClick={() => handleSelectResult(result, true)}
              >
                <span className="result-icon">📍</span>
                <div className="result-text">
                  <div className="result-address">{result.address}</div>
                  {result.fullAddress && result.fullAddress !== result.address && (
                    <div className="result-details">{result.fullAddress}</div>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {showDestinationResults && (
          <div className="results-container">
            {isGeocodingDestination && (
              <div className="results-loading">Finding addresses...</div>
            )}
            {destinationResults.map((result, index) => (
              <button
                key={index}
                className="result-item"
                onClick={() => handleSelectResult(result, false)}
              >
                <span className="result-icon">📍</span>
                <div className="result-text">
                  <div className="result-address">{result.address}</div>
                  {result.fullAddress && result.fullAddress !== result.address && (
                    <div className="result-details">{result.fullAddress}</div>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Search Button */}
        <div className="directions-footer">
          <button
            className="search-btn"
            onClick={handleSearch}
            disabled={!originText || !destinationText}
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default DirectionsInput;
