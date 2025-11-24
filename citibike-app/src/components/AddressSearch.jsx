import React, { useState, useEffect } from 'react';
import './AddressSearch.css';
import { calculateDistance } from '../utils/mockData';

const AddressSearch = ({ stations, onSelectStation, onClose, mode = 'origin' }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [geocodedResults, setGeocodedResults] = useState([]);
  const [geocodedAddress, setGeocodedAddress] = useState(null); // Store the geocoded address coords

  // Find nearest station to coordinates
  const findNearestStation = (lat, lng) => {
    let nearestStation = null;
    let minDistance = Infinity;

    stations.forEach(station => {
      const distance = calculateDistance(lat, lng, station.lat, station.lng);
      if (distance < minDistance) {
        minDistance = distance;
        nearestStation = station;
      }
    });

    return { station: nearestStation, distance: minDistance };
  };

  // Find nearest N stations to coordinates
  const findNearestStations = (lat, lng, count = 5) => {
    const stationsWithDistance = stations.map(station => ({
      ...station,
      distance: calculateDistance(lat, lng, station.lat, station.lng)
    }));

    stationsWithDistance.sort((a, b) => a.distance - b.distance);
    return stationsWithDistance.slice(0, count);
  };

  // Geocode address using Nominatim (OpenStreetMap)
  const geocodeAddress = async (address) => {
    try {
      console.log('🔍 Geocoding address:', address);
      setIsGeocoding(true);
      // Add "New York City" to improve accuracy
      const searchAddress = address.includes('New York') || address.includes('NYC')
        ? address
        : `${address}, New York City, NY`;

      console.log('🌐 Calling Nominatim API with:', searchAddress);
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchAddress)}&limit=1`,
        {
          headers: {
            'User-Agent': 'CitiBike-Prediction-App'
          }
        }
      );

      const data = await response.json();
      console.log('📍 Geocoding response:', data);
      setIsGeocoding(false);

      if (data && data.length > 0) {
        const { lat, lon, display_name } = data[0];
        console.log('✅ Found location:', { lat, lon });
        const nearestStations = findNearestStations(parseFloat(lat), parseFloat(lon), 5);
        console.log('🚲 Nearest stations:', nearestStations.map(s => s.name));

        // Store the geocoded address coordinates
        setGeocodedAddress({
          lat: parseFloat(lat),
          lng: parseFloat(lon),
          address: display_name || searchQuery
        });
        setGeocodedResults(nearestStations);
      } else {
        console.log('❌ No geocoding results found');
        setGeocodedAddress(null);
        setGeocodedResults([]);
      }
    } catch (error) {
      console.error('❌ Geocoding error:', error);
      setIsGeocoding(false);
      setGeocodedResults([]);
    }
  };

  // Debounced geocoding effect
  useEffect(() => {
    console.log('🔄 Search query changed:', searchQuery);
    if (!searchQuery || searchQuery.length < 3) {
      console.log('⏭️ Query too short, skipping geocoding');
      setGeocodedResults([]);
      return;
    }

    console.log('⏰ Setting up geocoding timeout (800ms)...');
    // Always try geocoding for any search query
    // The API will handle finding the best match in NYC
    const timeoutId = setTimeout(() => {
      console.log('⏱️ Timeout triggered, calling geocodeAddress');
      geocodeAddress(searchQuery);
    }, 800); // Debounce by 800ms

    return () => {
      console.log('🧹 Clearing timeout');
      clearTimeout(timeoutId);
    };
  }, [searchQuery]);

  // Handle current location
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const { station, distance } = findNearestStation(latitude, longitude);

        setIsGettingLocation(false);
        onSelectStation(station, {
          isCurrentLocation: true,
          userLat: latitude,
          userLng: longitude,
          distance: distance
        });
        onClose();
      },
      (error) => {
        setIsGettingLocation(false);
        alert('Unable to get your location. Please enter an address instead.');
        console.error('Geolocation error:', error);
      }
    );
  };

  // Filter stations by name/neighborhood
  const stationNameMatches = searchQuery
    ? stations.filter(station =>
        station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        station.neighborhood.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  // Combine station name matches with geocoded results
  // Prioritize exact station matches, then show geocoded results
  const getCombinedResults = () => {
    if (!searchQuery) {
      return stations; // Show all stations when no search
    }

    // If we have exact station name matches, show those first
    if (stationNameMatches.length > 0) {
      // Remove any geocoded results that are already in station name matches
      const matchIds = new Set(stationNameMatches.map(s => s.id));
      const uniqueGeocodedResults = geocodedResults.filter(s => !matchIds.has(s.id));

      return [...stationNameMatches, ...uniqueGeocodedResults];
    }

    // Otherwise, show geocoded results (nearby stations for the address)
    return geocodedResults;
  };

  const displayedStations = getCombinedResults();

  return (
    <div className="address-search-overlay" onClick={onClose}>
      <div className="address-search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-header">
          <h2 className="search-modal-title">
            {mode === 'origin' ? 'Where are you starting?' : 'Where are you going?'}
          </h2>
          <button className="search-modal-close" onClick={onClose}>×</button>
        </div>

        <div className="search-modal-content">
          {/* Current Location Button */}
          <button
            className="current-location-btn"
            onClick={handleUseCurrentLocation}
            disabled={isGettingLocation}
          >
            <span className="location-icon">📍</span>
            <span className="location-text">
              {isGettingLocation ? 'Getting your location...' : 'Use Current Location'}
            </span>
          </button>

          {/* Search Input */}
          <div className="search-input-container">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="search-input-icon">
              <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search for address or station name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>

          {/* Station List */}
          <div className="search-results">
            <div className="results-header">
              {isGeocoding ? (
                'Finding nearby stations...'
              ) : searchQuery ? (
                stationNameMatches.length > 0 ? 'Matching Stations' : 'Nearby Stations'
              ) : (
                'All Stations'
              )}
            </div>
            <div className="stations-list">
              {isGeocoding && geocodedResults.length === 0 && stationNameMatches.length === 0 ? (
                <div className="loading-results">
                  <span>🔍</span> Searching for address...
                </div>
              ) : displayedStations.length > 0 ? (
                displayedStations.map((station) => {
                  // Check if this station is from geocoded results
                  const isGeocodedResult = station.distance !== undefined && geocodedAddress;
                  // Pass geocoded address info if applicable
                  const locationData = isGeocodedResult ? {
                    geocoded: true,
                    lat: geocodedAddress.lat,
                    lng: geocodedAddress.lng,
                    address: geocodedAddress.address
                  } : null;

                  return (
                    <button
                      key={station.id}
                      className="station-result-item"
                      onClick={() => {
                        onSelectStation(station, locationData);
                        onClose();
                      }}
                    >
                      <div className="station-result-icon">
                        <span className="result-marker">{mode === 'origin' ? 'A' : 'B'}</span>
                      </div>
                      <div className="station-result-info">
                        <div className="station-result-name">{station.name}</div>
                        <div className="station-result-neighborhood">
                          {station.neighborhood}
                          {station.distance && (
                            <span className="station-distance">
                              {' · '}{station.distance < 0.1
                                ? `${Math.round(station.distance * 5280)} ft away`
                                : `${station.distance.toFixed(2)} mi away`
                              }
                            </span>
                          )}
                        </div>
                        <div className="station-result-availability">
                          {station.availableBikes} bikes · {station.availableDocks} docks
                        </div>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="no-results">
                  {searchQuery
                    ? 'No stations found. Try a different search term or address.'
                    : 'No stations available.'
                  }
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressSearch;
