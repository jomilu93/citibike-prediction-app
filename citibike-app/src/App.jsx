import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import GreetingCard from './components/GreetingCard';
import MapView from './components/MapView';
import BottomSheet from './components/BottomSheet';
import ConfidenceTiers from './components/ConfidenceTiers';
import GuaranteeModal from './components/GuaranteeModal';
import CommuteDashboard from './components/CommuteDashboard';
import CommuteSetup from './components/CommuteSetup';
import NotificationBanner from './components/NotificationBanner';
import RouteComparison from './components/RouteComparison';
import AddressSearch from './components/AddressSearch';
import DirectionsInput from './components/DirectionsInput';
import SideMenu from './components/SideMenu';
import {
  MOCK_STATIONS,
  calculateRouteConfidence,
  findAlternativeRoutes,
  generateGuaranteeCode,
  calculateDistance,
  calculateWalkingTime,
  formatDistance,
  formatWalkingTime,
  calculateFullJourney
} from './utils/mockData';

function App() {
  // Side menu state
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);

  // View state - for overlays
  const [showCommuteDashboard, setShowCommuteDashboard] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // Stations
  const [stations, setStations] = useState(MOCK_STATIONS);

  // Journey state (address-based routing)
  const [journeyData, setJourneyData] = useState(null);
  const [showDirectionsInput, setShowDirectionsInput] = useState(false);

  // Casual rider state (Home tab)
  const [originStation, setOriginStation] = useState(null);
  const [destinationStation, setDestinationStation] = useState(null);
  const [originAddress, setOriginAddress] = useState(null); // { lat, lng, address }
  const [destinationAddress, setDestinationAddress] = useState(null); // { lat, lng, address }
  const [routePrediction, setRoutePrediction] = useState(null);
  const [selectionMode, setSelectionMode] = useState('origin');
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [showGuaranteeModal, setShowGuaranteeModal] = useState(false);

  // Commuter state (Commute tab)
  const [commutes, setCommutes] = useState([]);
  const [showCommuteSetup, setShowCommuteSetup] = useState(false);
  const [editingCommuteId, setEditingCommuteId] = useState(null);

  // Notification state
  const [notification, setNotification] = useState(null);

  // Route comparison state
  const [showRouteComparison, setShowRouteComparison] = useState(false);
  const [comparisonData, setComparisonData] = useState(null);

  // Booking timer state
  const [activeBooking, setActiveBooking] = useState(null);
  const [isBookingExpanded, setIsBookingExpanded] = useState(true);

  // Address search state
  const [showAddressSearch, setShowAddressSearch] = useState(false);
  const [addressSearchMode, setAddressSearchMode] = useState('origin');

  // Mock user location (Union Square area - in a real app, this would use geolocation)
  const userLocation = { lat: 40.7350, lng: -73.9900 };

  // Load commutes from localStorage on mount
  useEffect(() => {
    const savedCommutes = localStorage.getItem('citibike_commutes');
    if (savedCommutes) {
      try {
        setCommutes(JSON.parse(savedCommutes));
      } catch (e) {
        console.error('Failed to load commutes:', e);
      }
    }
  }, []);

  // Save commutes to localStorage whenever they change
  useEffect(() => {
    if (commutes.length > 0) {
      localStorage.setItem('citibike_commutes', JSON.stringify(commutes));
    }
  }, [commutes]);

  // Generate route prediction when both stations selected
  useEffect(() => {
    if (originStation && destinationStation) {
      const prediction = calculateRouteConfidence(originStation, destinationStation);
      setRoutePrediction(prediction);
      setShowBottomSheet(true);

      // Auto-show guarantee modal if ≥95%
      if (prediction.hasGuarantee) {
        setTimeout(() => setShowGuaranteeModal(true), 500);
      }
    } else {
      setRoutePrediction(null);
      setShowBottomSheet(false);
    }
  }, [originStation, destinationStation]);

  // Update booking timer every second
  useEffect(() => {
    if (!activeBooking) return;

    const interval = setInterval(() => {
      const bikeRemaining = Math.max(0, Math.floor((activeBooking.bikeExpiryTime - Date.now()) / 1000));
      const dockRemaining = Math.max(0, Math.floor((activeBooking.dockExpiryTime - Date.now()) / 1000));

      // If either booking expired, clear both
      if (bikeRemaining === 0 || dockRemaining === 0) {
        const expiredItem = bikeRemaining === 0 ? 'bike' : 'dock';
        setActiveBooking(null);
        setNotification({
          type: 'warning',
          title: 'Booking expired',
          message: `Your ${expiredItem} reservation has expired. Both reservations have been cleared.`,
          hasGuarantee: false
        });
      } else {
        setActiveBooking(prev => ({
          ...prev,
          bikeRemainingSeconds: bikeRemaining,
          dockRemainingSeconds: dockRemaining
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [activeBooking?.bikeExpiryTime, activeBooking?.dockExpiryTime]);

  // Handle opening address search
  const handleOpenAddressSearch = (mode = 'origin') => {
    setAddressSearchMode(mode);
    setShowAddressSearch(true);
  };

  // Handle station selection from address search
  const handleAddressSearchSelect = (station, locationData) => {
    if (addressSearchMode === 'origin') {
      setOriginStation(station);

      // Store the actual origin address (user's starting point)
      if (locationData?.isCurrentLocation) {
        setOriginAddress({
          lat: locationData.userLat,
          lng: locationData.userLng,
          address: 'Current Location',
          distance: locationData.distance
        });
      } else if (locationData?.geocoded) {
        // Address was geocoded
        setOriginAddress({
          lat: locationData.lat,
          lng: locationData.lng,
          address: locationData.address,
          distance: calculateDistance(locationData.lat, locationData.lng, station.lat, station.lng)
        });
      } else {
        // User selected station directly, use station as address
        setOriginAddress({
          lat: station.lat,
          lng: station.lng,
          address: station.name,
          distance: 0
        });
      }

      if (!destinationStation) {
        // Auto-open destination search after selecting origin
        setTimeout(() => {
          setAddressSearchMode('destination');
          setShowAddressSearch(true);
        }, 300);
      }
    } else {
      setDestinationStation(station);

      // Store the actual destination address (user's ending point)
      if (locationData?.isCurrentLocation) {
        setDestinationAddress({
          lat: locationData.userLat,
          lng: locationData.userLng,
          address: 'Current Location',
          distance: locationData.distance
        });
      } else if (locationData?.geocoded) {
        setDestinationAddress({
          lat: locationData.lat,
          lng: locationData.lng,
          address: locationData.address,
          distance: calculateDistance(locationData.lat, locationData.lng, station.lat, station.lng)
        });
      } else {
        // User selected station directly, use station as address
        setDestinationAddress({
          lat: station.lat,
          lng: station.lng,
          address: station.name,
          distance: 0
        });
      }
    }
  };

  // Handle station selection
  const handleStationSelect = (station) => {
    if (selectionMode === 'origin') {
      setOriginStation(station);
      if (!destinationStation) {
        setSelectionMode('destination');
      }
    } else {
      setDestinationStation(station);
    }
  };

  // Handle clear route
  const handleClearRoute = () => {
    setOriginStation(null);
    setDestinationStation(null);
    setRoutePrediction(null);
    setSelectionMode('origin');
    setShowBottomSheet(false);
    setJourneyData(null);
    setOriginAddress(null);
    setDestinationAddress(null);
  };

  // Handle swap stations
  const handleSwapStations = () => {
    const temp = originStation;
    setOriginStation(destinationStation);
    setDestinationStation(temp);
  };

  // Commute management
  const handleAddCommute = () => {
    setEditingCommuteId(null);
    setShowCommuteSetup(true);
  };

  const handleEditCommute = (commuteId) => {
    setEditingCommuteId(commuteId);
    setShowCommuteSetup(true);
  };

  const handleDeleteCommute = (commuteId) => {
    setCommutes(commutes.filter(c => c.id !== commuteId));
  };

  const handleToggleCommute = (commuteId) => {
    setCommutes(
      commutes.map(c =>
        c.id === commuteId ? { ...c, enabled: !c.enabled } : c
      )
    );
  };

  const handleCompleteCommuteSetup = (commuteData) => {
    const newCommute = {
      ...commuteData,
      id: editingCommuteId || Date.now().toString(),
      enabled: true,
      createdAt: editingCommuteId
        ? commutes.find(c => c.id === editingCommuteId)?.createdAt
        : Date.now()
    };

    if (editingCommuteId) {
      setCommutes(commutes.map(c => (c.id === editingCommuteId ? newCommute : c)));
    } else {
      setCommutes([...commutes, newCommute]);
    }

    setShowCommuteSetup(false);
    setEditingCommuteId(null);
  };

  // Simulate notification for commute
  const handleSimulateNotification = (commute) => {
    const prediction = calculateRouteConfidence(
      commute.originStation,
      commute.destinationStation
    );

    const confidencePercent = Math.round(prediction.overallConfidence * 100);

    if (prediction.hasGuarantee) {
      // 95%+ - Guaranteed route
      setNotification({
        type: 'guarantee',
        title: `Your ${commute.name} is guaranteed!`,
        message: `${confidencePercent}% availability - Bikes will be available for your trip`,
        route: {
          origin: commute.originStation.name,
          destination: commute.destinationStation.name
        },
        confidence: prediction.overallConfidence,
        hasGuarantee: true
      });

      // Load the route
      setTimeout(() => {
        setOriginStation(commute.originStation);
        setDestinationStation(commute.destinationStation);
      }, 500);
    } else if (prediction.overallConfidence >= 0.75) {
      // 75-95% - Good confidence
      setNotification({
        type: 'info',
        title: `Good availability for ${commute.name}`,
        message: `${confidencePercent}% confidence - High likelihood of success. Perfect conditions for your ride!`,
        route: {
          origin: commute.originStation.name,
          destination: commute.destinationStation.name
        },
        confidence: prediction.overallConfidence,
        hasGuarantee: false
      });

      // Load the route
      setTimeout(() => {
        setOriginStation(commute.originStation);
        setDestinationStation(commute.destinationStation);
      }, 500);
    } else if (prediction.overallConfidence >= 0.50) {
      // 50-75% - Moderate confidence
      // Find alternative routes
      const alternatives = findAlternativeRoutes(
        commute.originStation,
        commute.destinationStation,
        stations,
        1.0 // Increased radius to 1.0 mile for better alternatives
      );

      if (alternatives.length > 0 && alternatives[0].confidence > prediction.overallConfidence + 0.15) {
        // Show alternative route notification if significantly better
        const bestAlt = alternatives[0];
        setNotification({
          type: 'alternative',
          title: 'We found a better route!',
          message: `${Math.round(bestAlt.confidence * 100)}% confidence (+${bestAlt.additionalWalkMinutes} min walk) vs ${confidencePercent}% for your usual route`,
          route: {
            origin: bestAlt.originStation.name,
            destination: bestAlt.destinationStation.name
          },
          confidence: bestAlt.confidence,
          hasGuarantee: bestAlt.hasGuarantee
        });

        // Show route comparison
        setTimeout(() => {
          setComparisonData({
            originalRoute: {
              originStation: commute.originStation,
              destinationStation: commute.destinationStation,
              confidence: prediction.overallConfidence,
              hasGuarantee: prediction.hasGuarantee
            },
            alternativeRoutes: alternatives,
            isCommuteRoute: true
          });
          setShowRouteComparison(true);
        }, 500);
      } else {
        // Show moderate availability notification
        setNotification({
          type: 'warning',
          title: `Moderate availability for ${commute.name}`,
          message: `${confidencePercent}% confidence - Consider booking ahead or check alternatives`,
          route: {
            origin: commute.originStation.name,
            destination: commute.destinationStation.name
          },
          confidence: prediction.overallConfidence,
          hasGuarantee: false
        });

        // Load the route
        setTimeout(() => {
          setOriginStation(commute.originStation);
          setDestinationStation(commute.destinationStation);
          setActiveTab('home');
        }, 500);
      }
    } else {
      // <50% - Low confidence
      // Find alternative routes
      const alternatives = findAlternativeRoutes(
        commute.originStation,
        commute.destinationStation,
        stations,
        1.0 // Increased radius to 1.0 mile for better alternatives
      );

      if (alternatives.length > 0 && alternatives[0].confidence >= 0.75) {
        // Show alternative route notification
        const bestAlt = alternatives[0];
        setNotification({
          type: 'alternative',
          title: 'Alternative route recommended',
          message: `Your usual route has only ${confidencePercent}% confidence. Try this ${Math.round(bestAlt.confidence * 100)}% route (+${bestAlt.additionalWalkMinutes} min walk)`,
          route: {
            origin: bestAlt.originStation.name,
            destination: bestAlt.destinationStation.name
          },
          confidence: bestAlt.confidence,
          hasGuarantee: bestAlt.hasGuarantee
        });

        // Show route comparison
        setTimeout(() => {
          setComparisonData({
            originalRoute: {
              originStation: commute.originStation,
              destinationStation: commute.destinationStation,
              confidence: prediction.overallConfidence,
              hasGuarantee: prediction.hasGuarantee
            },
            alternativeRoutes: alternatives,
            isCommuteRoute: true
          });
          setShowRouteComparison(true);
        }, 500);
      } else {
        // Show low availability warning
        setNotification({
          type: 'warning',
          title: 'Low availability expected',
          message: `Only ${confidencePercent}% confidence for ${commute.name}. Alternative transit strongly recommended.`,
          route: {
            origin: commute.originStation.name,
            destination: commute.destinationStation.name
          },
          confidence: prediction.overallConfidence,
          hasGuarantee: false
        });

        // Load the route anyway for user to see details
        setTimeout(() => {
          setOriginStation(commute.originStation);
          setDestinationStation(commute.destinationStation);
          setActiveTab('home');
        }, 500);
      }
    }
  };

  // Handle notification tap
  const handleNotificationTap = () => {
    if (notification?.type === 'alternative' && comparisonData) {
      setShowRouteComparison(true);
    } else if (notification?.hasGuarantee) {
      setShowGuaranteeModal(true);
    }
  };

  // Handle alternative route selection
  const handleSelectAlternative = (alternativeRoute, updateCommute) => {
    setOriginStation(alternativeRoute.originStation);
    setDestinationStation(alternativeRoute.destinationStation);
    setShowRouteComparison(false);
    setComparisonData(null);

    // Show route details after selecting alternative
    setShowRouteDetails(true);

    // TODO: If updateCommute is true, update the saved commute
    if (updateCommute) {
      // Find and update the commute that triggered this
      // For now, just show a success message
      console.log('Would update commute with new route');
    }
  };

  // Handle bike booking
  const handleBookBike = (price, origin = originStation, destination = destinationStation, predictionData = null) => {
    console.log('Booking bike and dock for $' + price);

    // Use provided prediction or calculate from existing routePrediction or recalculate
    const prediction = predictionData || routePrediction || calculateRouteConfidence(origin, destination);

    // Generate random bike and dock IDs
    const bikeId = Math.floor(Math.random() * 99) + 1;
    const dockId = Math.floor(Math.random() * 99) + 1;

    // Bike booking: 10 minutes from now
    const bikeExpiryTime = Date.now() + (10 * 60 * 1000);
    const bikeRemainingSeconds = 600; // 10 minutes in seconds

    // Dock booking: trip duration + 10 minute cushion
    const tripDurationMinutes = prediction?.tripDurationMinutes || 15;
    const dockDurationMinutes = tripDurationMinutes + 10; // Add 10 minute cushion
    const dockExpiryTime = Date.now() + (dockDurationMinutes * 60 * 1000);
    const dockRemainingSeconds = dockDurationMinutes * 60;

    const booking = {
      price,
      bikeId,
      dockId,
      originStation: origin,
      destinationStation: destination,
      bikeExpiryTime,
      dockExpiryTime,
      bikeRemainingSeconds,
      dockRemainingSeconds
    };

    console.log('Setting active booking:', booking);
    setActiveBooking(booking);

    // Use the prediction for notification
    const confidencePercent = Math.round(prediction.overallConfidence * 100);

    // Show tiered confirmation notification based on confidence
    let notificationMessage = '';
    let notificationType = 'info';

    if (prediction.hasGuarantee) {
      notificationMessage = `Bike #${bikeId} at ${origin.name} reserved for 10 min. Dock #${dockId} at ${destination.name} reserved for ${dockDurationMinutes} min.`;
      notificationType = 'guarantee';
    } else if (prediction.overallConfidence >= 0.75) {
      notificationMessage = `Bike #${bikeId} at ${origin.name} reserved for 10 min. Dock #${dockId} at ${destination.name} reserved for ${dockDurationMinutes} min. ${confidencePercent}% confidence!`;
    } else if (prediction.overallConfidence >= 0.50) {
      notificationMessage = `Bike #${bikeId} at ${origin.name} reserved for 10 min. Dock #${dockId} at ${destination.name} reserved for ${dockDurationMinutes} min. ${confidencePercent}% confidence.`;
      notificationType = 'warning';
    } else {
      notificationMessage = `Bike #${bikeId} at ${origin.name} reserved for 10 min. Dock #${dockId} at ${destination.name} reserved for ${dockDurationMinutes} min. ${confidencePercent}% confidence - consider alternatives.`;
      notificationType = 'warning';
    }

    setNotification({
      type: notificationType,
      title: `Bike & Dock booked for $${price}!`,
      message: notificationMessage,
      hasGuarantee: prediction.hasGuarantee
    });
  };

  // Handle view alternatives
  const handleViewAlternatives = () => {
    if (!originStation || !destinationStation) return;

    const alternatives = findAlternativeRoutes(
      originStation,
      destinationStation,
      stations,
      1.0 // Increased radius to 1.0 mile for better alternatives
    );

    if (alternatives.length > 0) {
      setComparisonData({
        originalRoute: {
          originStation: originStation,
          destinationStation: destinationStation,
          confidence: routePrediction.overallConfidence,
          hasGuarantee: routePrediction.hasGuarantee
        },
        alternativeRoutes: alternatives,
        isCommuteRoute: false
      });
      setShowRouteComparison(true);
    } else {
      setNotification({
        type: 'warning',
        title: 'No alternatives found',
        message: 'No nearby stations with better availability',
        hasGuarantee: false
      });
    }
  };

  // Handle side menu
  const handleMenuOpen = () => {
    setIsSideMenuOpen(true);
  };

  const handleMenuClose = () => {
    setIsSideMenuOpen(false);
  };

  const handleMenuNavigate = (item) => {
    switch (item) {
      case 'commute':
        // Smart routing: if user has commutes, show dashboard, else show setup
        if (commutes.length > 0) {
          setShowCommuteDashboard(true);
        } else {
          setShowCommuteSetup(true);
        }
        break;
      case 'profile':
        setShowProfile(true);
        break;
      case 'membership':
      case 'refer':
      case 'gift':
      case 'history':
      case 'payment':
      case 'rewards':
      case 'help':
      case 'settings':
        // Placeholder items - show notification
        setNotification({
          type: 'info',
          title: 'Coming Soon',
          message: `${item.charAt(0).toUpperCase() + item.slice(1)} feature is under development`,
          hasGuarantee: false
        });
        break;
      default:
        break;
    }
  };

  // Handle directions input
  const handleOpenDirectionsInput = () => {
    setShowDirectionsInput(true);
  };

  const handleDirectionsSearch = ({ origin, destination }) => {
    // Calculate journey using the new address-based approach
    const journey = calculateFullJourney(origin, destination, stations);

    if (journey.error) {
      setNotification({
        type: 'warning',
        title: 'No stations available',
        message: journey.message,
        hasGuarantee: false
      });
      setShowDirectionsInput(false);
      return;
    }

    // Store journey data
    setJourneyData(journey);

    // Also set origin/destination stations for map compatibility
    setOriginStation(journey.pickupStation);
    setDestinationStation(journey.dropoffStation);
    setOriginAddress({
      lat: origin.lat,
      lng: origin.lng,
      address: origin.address,
      distance: journey.walkToPickup.distance
    });
    setDestinationAddress({
      lat: destination.lat,
      lng: destination.lng,
      address: destination.address,
      distance: journey.walkFromDropoff.distance
    });

    // Close directions input and show route
    setShowDirectionsInput(false);
    setShowBottomSheet(true);

    // Auto-show guarantee modal if applicable
    if (journey.hasGuarantee) {
      setTimeout(() => setShowGuaranteeModal(true), 500);
    }
  };


  return (
    <div className="app">
      {/* Side Menu */}
      <SideMenu
        isOpen={isSideMenuOpen}
        onClose={handleMenuClose}
        onNavigate={handleMenuNavigate}
        userName="Jose Miguel"
        hasCommutes={commutes.length > 0}
      />

      {/* Header - Always visible */}
      <Header
        onSearchClick={handleOpenDirectionsInput}
        onMenuOpen={handleMenuOpen}
        userName="Jose Miguel"
        hasActiveRoute={!!journeyData}
        routeSummary={journeyData ? `${journeyData.origin.address.split(',')[0]} → ${journeyData.destination.address.split(',')[0]}` : null}
      />

      {/* Main Content - Always show map */}
      <div className="main-container" style={{ marginTop: '60px' }}>
        <div className="map-container">
          <MapView
            stations={stations}
            originStation={originStation}
            destinationStation={destinationStation}
            selectionMode={selectionMode}
            onStationSelect={handleStationSelect}
            journeyData={journeyData}
          />

          {/* Floating info when no route selected */}
          {!originStation && !destinationStation && (
            <div className="map-overlay-hint">
              <p>Tap a station to start planning your route</p>
            </div>
          )}
        </div>
      </div>

      {/* Greeting Card - Show when no route selected */}
      {!originStation && !destinationStation && (() => {
        // Get next active commute
        const activeCommute = commutes.find(c => c.enabled);
        let commuteWidgetData = null;

        if (activeCommute && activeCommute.originStation && activeCommute.destinationStation) {
          const prediction = calculateRouteConfidence(
            activeCommute.originStation,
            activeCommute.destinationStation
          );

          commuteWidgetData = {
            name: activeCommute.name,
            hasGuarantee: prediction.hasGuarantee,
            confidence: Math.round(prediction.overallConfidence * 100),
            availableBikes: activeCommute.originStation.availableBikes,
            availableDocks: activeCommute.destinationStation.availableDocks,
            onRefresh: () => {
              // Simulate real-time changes by randomly adjusting availability
              const updatedStations = stations.map(station => {
                // Simulate larger availability changes for demonstration
                const bikeChange = Math.floor(Math.random() * 21) - 10; // Range: -10 to +10

                const newBikes = Math.max(0, Math.min(station.capacity, station.availableBikes + bikeChange));
                const newDocks = Math.max(0, Math.min(station.capacity, station.capacity - newBikes));

                return {
                  ...station,
                  availableBikes: newBikes,
                  availableDocks: newDocks
                };
              });

              setStations(updatedStations);

              // Update the commute with refreshed station data
              const updatedCommutes = commutes.map(c => {
                if (c.id === activeCommute.id) {
                  const newOriginStation = updatedStations.find(s => s.id === c.originStation.id);
                  const newDestStation = updatedStations.find(s => s.id === c.destinationStation.id);
                  return {
                    ...c,
                    originStation: newOriginStation,
                    destinationStation: newDestStation
                  };
                }
                return c;
              });

              setCommutes(updatedCommutes);
            },
            onBook: () => {
              setOriginStation(activeCommute.originStation);
              setDestinationStation(activeCommute.destinationStation);
              const pred = calculateRouteConfidence(
                activeCommute.originStation,
                activeCommute.destinationStation
              );
              setRoutePrediction(pred);

              // Calculate price based on confidence
              let price;
              if (pred.overallConfidence >= 0.95) {
                price = 0; // Guaranteed, but won't book for $0
              } else if (pred.overallConfidence >= 0.75) {
                price = 1;
              } else if (pred.overallConfidence >= 0.50) {
                price = 2;
              } else {
                price = 5;
              }

              // Book directly without showing route details
              // Pass stations and prediction directly to avoid async state issues
              if (price > 0) {
                handleBookBike(price, activeCommute.originStation, activeCommute.destinationStation, pred);
              }
            },
            onViewAlternatives: () => {
              setOriginStation(activeCommute.originStation);
              setDestinationStation(activeCommute.destinationStation);
              const pred = calculateRouteConfidence(
                activeCommute.originStation,
                activeCommute.destinationStation
              );
              setRoutePrediction(pred);

              // Find alternative routes
              const alternatives = findAlternativeRoutes(
                activeCommute.originStation,
                activeCommute.destinationStation,
                stations,
                0.3
              );

              // Set comparison data for alternatives view
              setComparisonData({
                originalRoute: {
                  originStation: activeCommute.originStation,
                  destinationStation: activeCommute.destinationStation,
                  confidence: pred.overallConfidence,
                  hasGuarantee: pred.hasGuarantee
                },
                alternativeRoutes: alternatives
              });

              setShowRouteComparison(true);
              setShowBottomSheet(true);
            }
          };
        }

        return (
          <GreetingCard
            userName="Jose Miguel"
            onScanClick={() => console.log('Scan clicked')}
            hasCommutes={commutes.length > 0}
            onSetupCommute={handleAddCommute}
            commuteData={commuteWidgetData}
          />
        );
      })()}

      {/* Bottom Sheet for route details */}
      {showBottomSheet && originStation && destinationStation && (
        <BottomSheet isOpen={showBottomSheet} onClose={handleClearRoute}>
          <div className="route-details">
            {/* Journey-based view (when using address-based routing) */}
            {journeyData ? (
              <>
                {/* Route Header */}
                <div className="route-header">
                  <h2 className="route-title">{journeyData.origin.address.split(',')[0]} → {journeyData.destination.address.split(',')[0]}</h2>
                  <button className="icon-btn" onClick={handleClearRoute} title="Clear route">
                    ×
                  </button>
                </div>

                {/* Simplified Station Display */}
                <div className="route-stations-simple">
                  <div className="route-station-simple">
                    <div className="station-badge-simple origin">A</div>
                    <div className="station-name-simple">{journeyData.pickupStation.name}</div>
                  </div>
                  <div className="route-arrow-simple">→</div>
                  <div className="route-station-simple">
                    <div className="station-badge-simple destination">B</div>
                    <div className="station-name-simple">{journeyData.dropoffStation.name}</div>
                  </div>
                </div>

                {/* Availability Stats - Similar to Commute Widget */}
                <div className="availability-stats-container">
                  <div className="availability-stats-header">
                    <span className="availability-stats-title">Availability</span>
                    <button
                      className="availability-refresh-btn"
                      onClick={() => {
                        // Simulate refresh by updating station data
                        const updatedStations = stations.map(station => {
                          const bikeChange = Math.floor(Math.random() * 21) - 10; // Range: -10 to +10
                          const newBikes = Math.max(0, Math.min(station.capacity, station.availableBikes + bikeChange));
                          const newDocks = Math.max(0, Math.min(station.capacity, station.capacity - newBikes));

                          return {
                            ...station,
                            availableBikes: newBikes,
                            availableDocks: newDocks
                          };
                        });

                        setStations(updatedStations);

                        // Recalculate journey with updated stations
                        const updatedJourney = calculateFullJourney(
                          journeyData.origin,
                          journeyData.destination,
                          updatedStations
                        );
                        setJourneyData(updatedJourney);
                      }}
                      title="Refresh availability"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
                      </svg>
                    </button>
                  </div>
                  <div className="availability-stats">
                    <div className="availability-stat">
                      <div className={`availability-value ${(() => {
                        const bikes = journeyData.pickupStation.availableBikes;
                        if (bikes >= 10) return 'high';
                        if (bikes >= 5) return 'good';
                        if (bikes >= 3) return 'moderate';
                        return 'low';
                      })()}`}>
                        {journeyData.pickupStation.availableBikes}
                      </div>
                      <div className="availability-label">bikes at pickup</div>
                    </div>
                    <div className="availability-stat">
                      <div className={`availability-value ${(() => {
                        const docks = journeyData.dropoffStation.availableDocks;
                        if (docks >= 10) return 'high';
                        if (docks >= 5) return 'good';
                        if (docks >= 3) return 'moderate';
                        return 'low';
                      })()}`}>
                        {journeyData.dropoffStation.availableDocks}
                      </div>
                      <div className="availability-label">docks at dropoff</div>
                    </div>
                  </div>
                </div>

                {/* Confidence Display */}
                <ConfidenceTiers
                  confidence={journeyData.confidence}
                  originStation={journeyData.pickupStation}
                  destinationStation={journeyData.dropoffStation}
                  prediction={journeyData.routeConfidence}
                  onBookBike={handleBookBike}
                  onViewGuarantee={() => setShowGuaranteeModal(true)}
                  onViewAlternatives={handleViewAlternatives}
                  onStartRide={() => console.log('Start ride clicked')}
                />

                {/* Trip Overview - Moved to Bottom */}
                <div className="trip-summary">
                  <div className="trip-summary-title">Trip Overview</div>
                  <div className="trip-segments">
                    <div className="trip-segment">
                      <span className="segment-icon">🚶</span>
                      <span className="segment-label">Walk to pickup</span>
                      <span className="segment-value">{journeyData.walkToPickup.time} mins</span>
                    </div>
                    <div className="trip-segment">
                      <span className="segment-icon">🚴</span>
                      <span className="segment-label">Bike ride</span>
                      <span className="segment-value">{journeyData.bikeRide.time} mins</span>
                    </div>
                    <div className="trip-segment">
                      <span className="segment-icon">🚶</span>
                      <span className="segment-label">Walk to destination</span>
                      <span className="segment-value">{journeyData.walkFromDropoff.time} mins</span>
                    </div>
                    <div className="trip-segment total">
                      <span className="segment-icon">⏱️</span>
                      <span className="segment-label">Total time</span>
                      <span className="segment-value">{journeyData.totalTime} mins</span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* Station-based view (backward compatibility) */
              <>
                <div className="route-header">
                  <h2 className="route-title">Your Route</h2>
                  <div className="route-actions-inline">
                    <button className="icon-btn" onClick={handleSwapStations} title="Swap stations">
                      ⇅
                    </button>
                    <button className="icon-btn" onClick={handleClearRoute} title="Clear route">
                      ×
                    </button>
                  </div>
                </div>

            {/* Simplified Route Summary */}
            <div className="route-stations-simple">
              <div className="route-station-simple">
                <div className="station-badge-simple origin">A</div>
                <div className="station-name-simple">{originStation.name}</div>
              </div>
              <div className="route-arrow-simple">→</div>
              <div className="route-station-simple">
                <div className="station-badge-simple destination">B</div>
                <div className="station-name-simple">{destinationStation.name}</div>
              </div>
            </div>

            {/* Availability Stats - Similar to Commute Widget */}
            <div className="availability-stats-container">
              <div className="availability-stats-header">
                <span className="availability-stats-title">Availability</span>
                <button
                  className="availability-refresh-btn"
                  onClick={() => {
                    // Simulate refresh by updating station data
                    const updatedStations = stations.map(station => {
                      const bikeChange = Math.floor(Math.random() * 21) - 10; // Range: -10 to +10
                      const newBikes = Math.max(0, Math.min(station.capacity, station.availableBikes + bikeChange));
                      const newDocks = Math.max(0, Math.min(station.capacity, station.capacity - newBikes));

                      return {
                        ...station,
                        availableBikes: newBikes,
                        availableDocks: newDocks
                      };
                    });

                    setStations(updatedStations);

                    // Recalculate route with updated stations
                    const updatedOrigin = updatedStations.find(s => s.id === originStation.id);
                    const updatedDestination = updatedStations.find(s => s.id === destinationStation.id);

                    if (updatedOrigin && updatedDestination) {
                      const newPrediction = calculateRouteConfidence(updatedOrigin, updatedDestination);
                      setRoutePrediction(newPrediction);
                      setOriginStation(updatedOrigin);
                      setDestinationStation(updatedDestination);
                    }
                  }}
                  title="Refresh availability"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
                  </svg>
                </button>
              </div>
              <div className="availability-stats">
                <div className="availability-stat">
                  <div className={`availability-value ${(() => {
                    const bikes = routePrediction.originPrediction.predictedBikes;
                    if (bikes >= 10) return 'high';
                    if (bikes >= 5) return 'good';
                    if (bikes >= 3) return 'moderate';
                    return 'low';
                  })()}`}>
                    {routePrediction.originPrediction.predictedBikes}
                  </div>
                  <div className="availability-label">bikes at pickup</div>
                </div>
                <div className="availability-stat">
                  <div className={`availability-value ${(() => {
                    const docks = routePrediction.destinationPrediction.predictedDocks;
                    if (docks >= 10) return 'high';
                    if (docks >= 5) return 'good';
                    if (docks >= 3) return 'moderate';
                    return 'low';
                  })()}`}>
                    {routePrediction.destinationPrediction.predictedDocks}
                  </div>
                  <div className="availability-label">docks at dropoff</div>
                </div>
              </div>
            </div>

            {/* Tiered Confidence System */}
            <ConfidenceTiers
              confidence={routePrediction.overallConfidence}
              originStation={originStation}
              destinationStation={destinationStation}
              prediction={routePrediction}
              onBookBike={handleBookBike}
              onViewGuarantee={() => setShowGuaranteeModal(true)}
              onViewAlternatives={handleViewAlternatives}
              onStartRide={() => console.log('Start ride clicked')}
            />

            {/* Trip Summary - Moved to Bottom */}
            <div className="trip-summary">
              <div className="trip-summary-title">Trip Overview</div>
              <div className="trip-segments">
                {originAddress && originAddress.distance > 0 && (
                  <div className="trip-segment">
                    <span className="segment-icon">🚶</span>
                    <span className="segment-label">Walk to pickup</span>
                    <span className="segment-value">
                      {formatWalkingTime(calculateWalkingTime(originAddress.distance))}
                    </span>
                  </div>
                )}
                <div className="trip-segment">
                  <span className="segment-icon">🚴</span>
                  <span className="segment-label">Bike ride</span>
                  <span className="segment-value">~{routePrediction.tripDurationMinutes} mins</span>
                </div>
                {destinationAddress && destinationAddress.distance > 0 && (
                  <div className="trip-segment">
                    <span className="segment-icon">🚶</span>
                    <span className="segment-label">Walk to destination</span>
                    <span className="segment-value">
                      {formatWalkingTime(calculateWalkingTime(destinationAddress.distance))}
                    </span>
                  </div>
                )}
                <div className="trip-segment total">
                  <span className="segment-icon">⏱️</span>
                  <span className="segment-label">Total time</span>
                  <span className="segment-value">
                    ~{
                      (originAddress ? calculateWalkingTime(originAddress.distance) : 0) +
                      routePrediction.tripDurationMinutes +
                      (destinationAddress ? calculateWalkingTime(destinationAddress.distance) : 0)
                    } mins
                  </span>
                </div>
              </div>
            </div>

            {/* Pricing Info */}
            <div className="pricing-section">
              <div className="pricing-title">Pricing</div>
              <div className="pricing-options">
                <div className="pricing-option">
                  <span className="pricing-icon">🚲</span>
                  <span className="pricing-label">Classic Bike</span>
                  <span className="pricing-rate">$0.20/min</span>
                </div>
                <div className="pricing-option">
                  <span className="pricing-icon">⚡</span>
                  <span className="pricing-label">Ebike</span>
                  <span className="pricing-rate">$0.25/min</span>
                </div>
              </div>
              <div className="pricing-note">
                First 45 minutes included with membership
              </div>
            </div>
              </>
            )}
          </div>
        </BottomSheet>
      )}

      {/* Commute Dashboard Overlay */}
      {showCommuteDashboard && (
        <div className="modal-overlay" onClick={() => setShowCommuteDashboard(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <CommuteDashboard
              commutes={commutes}
              onAddCommute={handleAddCommute}
              onEditCommute={handleEditCommute}
              onDeleteCommute={handleDeleteCommute}
              onToggleCommute={handleToggleCommute}
              onSimulateNotification={handleSimulateNotification}
              onClose={() => setShowCommuteDashboard(false)}
            />
          </div>
        </div>
      )}

      {/* Profile Overlay */}
      {showProfile && (
        <div className="modal-overlay" onClick={() => setShowProfile(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="profile-view">
              <div className="profile-header">
                <button className="back-btn" onClick={() => setShowProfile(false)}>
                  ← Back
                </button>
                <h1 className="profile-title">Profile</h1>
              </div>
              <div className="profile-content">
                <p className="profile-placeholder">Profile settings coming soon...</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Commute Setup Modal */}
      {showCommuteSetup && (
        <div className="modal-overlay" onClick={() => {
          setShowCommuteSetup(false);
          setEditingCommuteId(null);
        }}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <CommuteSetup
              stations={stations}
              onComplete={handleCompleteCommuteSetup}
              onCancel={() => {
                setShowCommuteSetup(false);
                setEditingCommuteId(null);
              }}
            />
          </div>
        </div>
      )}

      {/* Route Comparison Modal */}
      {showRouteComparison && comparisonData && (
        <div className="modal-overlay" onClick={() => {
          setShowRouteComparison(false);
          setComparisonData(null);
        }}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <RouteComparison
              originalRoute={comparisonData.originalRoute}
              alternativeRoutes={comparisonData.alternativeRoutes}
              isCommuteRoute={comparisonData.isCommuteRoute}
              onSelectAlternative={handleSelectAlternative}
              onDismiss={() => {
                setShowRouteComparison(false);
                setComparisonData(null);
              }}
            />
          </div>
        </div>
      )}

      {/* Directions Input Modal */}
      {showDirectionsInput && (
        <DirectionsInput
          onSearch={handleDirectionsSearch}
          onClose={() => setShowDirectionsInput(false)}
          initialOrigin={journeyData?.origin}
          initialDestination={journeyData?.destination}
        />
      )}

      {/* Address Search Modal */}
      {showAddressSearch && (
        <AddressSearch
          stations={stations}
          onSelectStation={handleAddressSearchSelect}
          onClose={() => setShowAddressSearch(false)}
          mode={addressSearchMode}
        />
      )}

      {/* Guarantee Modal */}
      {showGuaranteeModal && routePrediction && originStation && destinationStation && (
        <GuaranteeModal
          prediction={routePrediction}
          originStation={originStation}
          destinationStation={destinationStation}
          onClose={() => setShowGuaranteeModal(false)}
        />
      )}

      {/* Notification Banner */}
      <NotificationBanner
        notification={notification}
        onClose={() => setNotification(null)}
        onTap={handleNotificationTap}
      />

      {/* Booking Timer */}
      {activeBooking && (
        <div className="booking-timer">
          <div
            className="booking-timer-header"
            onClick={() => setIsBookingExpanded(!isBookingExpanded)}
            style={{ cursor: 'pointer' }}
          >
            <div className="booking-timer-title">
              <span className="timer-icon">🚴</span>
              Bike & Dock Reserved
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                style={{
                  transition: 'transform 0.2s',
                  transform: isBookingExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
                }}
              >
                <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <button
              className="timer-close"
              onClick={(e) => {
                e.stopPropagation();
                setActiveBooking(null);
              }}
              aria-label="Cancel booking"
            >
              ×
            </button>
          </div>

          {isBookingExpanded && (
            <div className="booking-timer-split">
            {/* Bike Section */}
            <div className="booking-section">
              <div className="booking-section-header">
                <span className="booking-icon">🚲</span>
                <span className="booking-label">BIKE</span>
              </div>
              <div className="booking-location">
                {activeBooking.originStation.name} - Bike #{activeBooking.bikeId}
              </div>
              <div className="booking-countdown">
                Expires in: {Math.floor(activeBooking.bikeRemainingSeconds / 60)}:{String(activeBooking.bikeRemainingSeconds % 60).padStart(2, '0')}
              </div>
            </div>

            <div className="booking-divider"></div>

            {/* Dock Section */}
            <div className="booking-section">
              <div className="booking-section-header">
                <span className="booking-icon">🅿️</span>
                <span className="booking-label">DOCK</span>
              </div>
              <div className="booking-location">
                {activeBooking.destinationStation.name} - Dock #{activeBooking.dockId}
              </div>
              <div className="booking-countdown">
                Expires in: {Math.floor(activeBooking.dockRemainingSeconds / 60)}:{String(activeBooking.dockRemainingSeconds % 60).padStart(2, '0')}
              </div>
            </div>
          </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
