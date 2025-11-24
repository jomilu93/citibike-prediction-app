// Real NYC CitiBike stations with realistic availability patterns
// Expanded coverage across Manhattan, Brooklyn, Queens, and Bronx

export const MOCK_STATIONS = [
  // Manhattan - Lower Manhattan & Financial District
  { id: 1, name: 'Broadway & Battery Pl', lat: 40.7045, lng: -74.0137, capacity: 45, availableBikes: 28, availableDocks: 17, availableEbikes: 10, neighborhood: 'Financial District' },
  { id: 2, name: 'South End Ave & Liberty St', lat: 40.7113, lng: -74.0155, capacity: 39, availableBikes: 22, availableDocks: 17, availableEbikes: 8, neighborhood: 'Battery Park City' },
  { id: 3, name: 'Pearl St & Hanover Square', lat: 40.7047, lng: -74.0093, capacity: 41, availableBikes: 25, availableDocks: 16, availableEbikes: 9, neighborhood: 'Financial District' },

  // Manhattan - Tribeca & SoHo
  { id: 10, name: 'Grand St & Greene St', lat: 40.7213, lng: -74.0026, capacity: 29, availableBikes: 19, availableDocks: 10, availableEbikes: 6, neighborhood: 'SoHo' },
  { id: 11, name: 'Spring St & 6 Ave', lat: 40.7254, lng: -74.0042, capacity: 35, availableBikes: 21, availableDocks: 14, availableEbikes: 7, neighborhood: 'SoHo' },
  { id: 12, name: 'Canal St & Centre St', lat: 40.7190, lng: -74.0021, capacity: 43, availableBikes: 26, availableDocks: 17, availableEbikes: 9, neighborhood: 'Tribeca' },
  { id: 13, name: 'Varick St & Laight St', lat: 40.7204, lng: -74.0077, capacity: 37, availableBikes: 18, availableDocks: 19, availableEbikes: 6, neighborhood: 'Tribeca' },

  // Manhattan - Greenwich Village & West Village
  { id: 14, name: 'W 11 St & 6 Ave', lat: 40.7352, lng: -73.9970, capacity: 37, availableBikes: 11, availableDocks: 26, availableEbikes: 3, neighborhood: 'Greenwich Village' },
  { id: 15, name: 'Perry St & Bleecker St', lat: 40.7352, lng: -74.0040, capacity: 33, availableBikes: 8, availableDocks: 25, availableEbikes: 2, neighborhood: 'West Village' },
  { id: 16, name: 'Christopher St & Greenwich St', lat: 40.7330, lng: -74.0070, capacity: 39, availableBikes: 15, availableDocks: 24, availableEbikes: 5, neighborhood: 'West Village' },
  { id: 17, name: 'Washington Sq E & Waverly Pl', lat: 40.7310, lng: -73.9970, capacity: 41, availableBikes: 23, availableDocks: 18, availableEbikes: 8, neighborhood: 'Greenwich Village' },

  // Manhattan - East Village & Alphabet City
  { id: 20, name: '1 Astor Pl', lat: 40.7300, lng: -73.9910, capacity: 35, availableBikes: 15, availableDocks: 20, availableEbikes: 5, neighborhood: 'East Village' },
  { id: 21, name: '3 Ave & E 14 St', lat: 40.7318, lng: -73.9865, capacity: 39, availableBikes: 12, availableDocks: 27, availableEbikes: 4, neighborhood: 'East Village' },
  { id: 22, name: 'Lafayette St & E 8 St', lat: 40.7300, lng: -73.9915, capacity: 41, availableBikes: 16, availableDocks: 25, availableEbikes: 5, neighborhood: 'East Village' },
  { id: 23, name: 'Avenue B & E 6 St', lat: 40.7248, lng: -73.9816, capacity: 33, availableBikes: 14, availableDocks: 19, availableEbikes: 4, neighborhood: 'Alphabet City' },
  { id: 24, name: 'E 10 St & Avenue A', lat: 40.7270, lng: -73.9820, capacity: 31, availableBikes: 12, availableDocks: 19, availableEbikes: 3, neighborhood: 'East Village' },

  // Manhattan - Union Square & Gramercy
  { id: 30, name: 'Broadway & E 14 St', lat: 40.7342, lng: -73.9903, capacity: 57, availableBikes: 42, availableDocks: 15, availableEbikes: 12, neighborhood: 'Union Square' },
  { id: 31, name: 'E 17 St & Broadway', lat: 40.7370, lng: -73.9900, capacity: 45, availableBikes: 30, availableDocks: 15, availableEbikes: 10, neighborhood: 'Union Square' },
  { id: 32, name: 'E 20 St & Park Ave', lat: 40.7380, lng: -73.9875, capacity: 43, availableBikes: 24, availableDocks: 19, availableEbikes: 8, neighborhood: 'Gramercy' },
  { id: 33, name: 'E 24 St & Park Ave S', lat: 40.7402, lng: -73.9865, capacity: 47, availableBikes: 20, availableDocks: 27, availableEbikes: 7, neighborhood: 'Gramercy' },
  { id: 34, name: 'Lexington Ave & E 26 St', lat: 40.7415, lng: -73.9834, capacity: 39, availableBikes: 18, availableDocks: 21, availableEbikes: 6, neighborhood: 'Gramercy' },

  // Manhattan - Chelsea & Flatiron
  { id: 40, name: 'W 16 St & 7 Ave', lat: 40.7400, lng: -73.9990, capacity: 39, availableBikes: 14, availableDocks: 25, availableEbikes: 4, neighborhood: 'Chelsea' },
  { id: 41, name: 'W 21 St & 6 Ave', lat: 40.7420, lng: -73.9940, capacity: 39, availableBikes: 18, availableDocks: 21, availableEbikes: 7, neighborhood: 'Chelsea' },
  { id: 42, name: 'W 23 St & 6 Ave', lat: 40.7432, lng: -73.9959, capacity: 51, availableBikes: 22, availableDocks: 29, availableEbikes: 8, neighborhood: 'Chelsea' },
  { id: 43, name: 'W 26 St & 8 Ave', lat: 40.7465, lng: -73.9973, capacity: 47, availableBikes: 28, availableDocks: 19, availableEbikes: 9, neighborhood: 'Chelsea' },
  { id: 44, name: '9 Ave & W 22 St', lat: 40.7455, lng: -74.0010, capacity: 49, availableBikes: 32, availableDocks: 17, availableEbikes: 11, neighborhood: 'Chelsea' },
  { id: 45, name: '11 Ave & W 27 St', lat: 40.7513, lng: -74.0063, capacity: 43, availableBikes: 25, availableDocks: 18, availableEbikes: 8, neighborhood: 'Chelsea' },

  // Manhattan - Midtown
  { id: 50, name: '8 Ave & W 31 St', lat: 40.7505, lng: -73.9944, capacity: 59, availableBikes: 38, availableDocks: 21, availableEbikes: 14, neighborhood: 'Midtown' },
  { id: 51, name: 'W 33 St & 7 Ave', lat: 40.7500, lng: -73.9909, capacity: 55, availableBikes: 45, availableDocks: 10, availableEbikes: 15, neighborhood: 'Midtown' },
  { id: 52, name: '6 Ave & W 33 St', lat: 40.7490, lng: -73.9884, capacity: 51, availableBikes: 31, availableDocks: 20, availableEbikes: 11, neighborhood: 'Midtown' },
  { id: 53, name: 'Broadway & W 36 St', lat: 40.7513, lng: -73.9877, capacity: 47, availableBikes: 27, availableDocks: 20, availableEbikes: 9, neighborhood: 'Midtown' },
  { id: 54, name: 'E 37 St & Lexington Ave', lat: 40.7479, lng: -73.9778, capacity: 45, availableBikes: 24, availableDocks: 21, availableEbikes: 8, neighborhood: 'Murray Hill' },
  { id: 55, name: 'W 41 St & 8 Ave', lat: 40.7570, lng: -73.9898, capacity: 61, availableBikes: 42, availableDocks: 19, availableEbikes: 16, neighborhood: 'Midtown' },
  { id: 56, name: 'E 47 St & 2 Ave', lat: 40.7524, lng: -73.9698, capacity: 43, availableBikes: 22, availableDocks: 21, availableEbikes: 7, neighborhood: 'Midtown East' },

  // Manhattan - Upper West Side
  { id: 60, name: 'W 52 St & 11 Ave', lat: 40.7677, lng: -73.9935, capacity: 39, availableBikes: 21, availableDocks: 18, availableEbikes: 7, neighborhood: 'Hell\'s Kitchen' },
  { id: 61, name: 'Columbus Ave & W 72 St', lat: 40.7764, lng: -73.9789, capacity: 45, availableBikes: 28, availableDocks: 17, availableEbikes: 10, neighborhood: 'Upper West Side' },
  { id: 62, name: 'Broadway & W 79 St', lat: 40.7836, lng: -73.9810, capacity: 41, availableBikes: 24, availableDocks: 17, availableEbikes: 8, neighborhood: 'Upper West Side' },
  { id: 63, name: 'Central Park West & W 85 St', lat: 40.7873, lng: -73.9710, capacity: 37, availableBikes: 19, availableDocks: 18, availableEbikes: 6, neighborhood: 'Upper West Side' },
  { id: 64, name: 'Amsterdam Ave & W 96 St', lat: 40.7941, lng: -73.9710, capacity: 43, availableBikes: 26, availableDocks: 17, availableEbikes: 9, neighborhood: 'Upper West Side' },

  // Manhattan - Upper East Side
  { id: 70, name: 'E 68 St & 3 Ave', lat: 40.7670, lng: -73.9632, capacity: 39, availableBikes: 20, availableDocks: 19, availableEbikes: 6, neighborhood: 'Upper East Side' },
  { id: 71, name: 'Lexington Ave & E 74 St', lat: 40.7710, lng: -73.9617, capacity: 41, availableBikes: 23, availableDocks: 18, availableEbikes: 8, neighborhood: 'Upper East Side' },
  { id: 72, name: 'E 81 St & 1 Ave', lat: 40.7717, lng: -73.9494, capacity: 37, availableBikes: 18, availableDocks: 19, availableEbikes: 5, neighborhood: 'Upper East Side' },
  { id: 73, name: 'Madison Ave & E 86 St', lat: 40.7815, lng: -73.9596, capacity: 43, availableBikes: 25, availableDocks: 18, availableEbikes: 9, neighborhood: 'Upper East Side' },
  { id: 74, name: 'York Ave & E 92 St', lat: 40.7828, lng: -73.9438, capacity: 35, availableBikes: 16, availableDocks: 19, availableEbikes: 4, neighborhood: 'Upper East Side' },

  // Manhattan - Harlem & Upper Manhattan
  { id: 80, name: 'Frederick Douglass Blvd & W 112 St', lat: 40.8011, lng: -73.9574, capacity: 39, availableBikes: 22, availableDocks: 17, availableEbikes: 7, neighborhood: 'Harlem' },
  { id: 81, name: 'Malcolm X Blvd & W 122 St', lat: 40.8070, lng: -73.9444, capacity: 35, availableBikes: 18, availableDocks: 17, availableEbikes: 5, neighborhood: 'Harlem' },
  { id: 82, name: 'Broadway & W 125 St', lat: 40.8154, lng: -73.9572, capacity: 47, availableBikes: 29, availableDocks: 18, availableEbikes: 10, neighborhood: 'Harlem' },

  // Brooklyn - DUMBO & Brooklyn Heights
  { id: 100, name: 'Old Fulton St & Furman St', lat: 40.7028, lng: -73.9936, capacity: 41, availableBikes: 26, availableDocks: 15, availableEbikes: 9, neighborhood: 'DUMBO' },
  { id: 101, name: 'Jay St & York St', lat: 40.7012, lng: -73.9869, capacity: 43, availableBikes: 28, availableDocks: 15, availableEbikes: 10, neighborhood: 'DUMBO' },
  { id: 102, name: 'Montague St & Clinton St', lat: 40.6927, lng: -73.9932, capacity: 37, availableBikes: 21, availableDocks: 16, availableEbikes: 7, neighborhood: 'Brooklyn Heights' },
  { id: 103, name: 'Court St & Nelson St', lat: 40.6763, lng: -73.9911, capacity: 39, availableBikes: 19, availableDocks: 20, availableEbikes: 6, neighborhood: 'Carroll Gardens' },

  // Brooklyn - Williamsburg
  { id: 110, name: 'Kent Ave & S 11 St', lat: 40.7113, lng: -73.9629, capacity: 45, availableBikes: 31, availableDocks: 14, availableEbikes: 11, neighborhood: 'Williamsburg' },
  { id: 111, name: 'Bedford Ave & N 5 St', lat: 40.7188, lng: -73.9602, capacity: 39, availableBikes: 24, availableDocks: 15, availableEbikes: 8, neighborhood: 'Williamsburg' },
  { id: 112, name: 'Metropolitan Ave & Lorimer St', lat: 40.7140, lng: -73.9502, capacity: 41, availableBikes: 22, availableDocks: 19, availableEbikes: 7, neighborhood: 'Williamsburg' },
  { id: 113, name: 'Driggs Ave & N 8 St', lat: 40.7210, lng: -73.9550, capacity: 37, availableBikes: 18, availableDocks: 19, availableEbikes: 5, neighborhood: 'Williamsburg' },

  // Brooklyn - Greenpoint
  { id: 120, name: 'Manhattan Ave & Noble St', lat: 40.7292, lng: -73.9547, capacity: 35, availableBikes: 19, availableDocks: 16, availableEbikes: 6, neighborhood: 'Greenpoint' },
  { id: 121, name: 'Franklin St & Java St', lat: 40.7327, lng: -73.9583, capacity: 33, availableBikes: 16, availableDocks: 17, availableEbikes: 4, neighborhood: 'Greenpoint' },
  { id: 122, name: 'McGuinness Blvd & Eagle St', lat: 40.7343, lng: -73.9511, capacity: 37, availableBikes: 21, availableDocks: 16, availableEbikes: 7, neighborhood: 'Greenpoint' },

  // Brooklyn - Park Slope & Prospect Park
  { id: 130, name: '7 Ave & Park Pl', lat: 40.6735, lng: -73.9738, capacity: 39, availableBikes: 23, availableDocks: 16, availableEbikes: 8, neighborhood: 'Park Slope' },
  { id: 131, name: '5 Ave & 9 St', lat: 40.6697, lng: -73.9816, capacity: 41, availableBikes: 25, availableDocks: 16, availableEbikes: 9, neighborhood: 'Park Slope' },
  { id: 132, name: 'Prospect Park West & 9 St', lat: 40.6615, lng: -73.9770, capacity: 43, availableBikes: 27, availableDocks: 16, availableEbikes: 10, neighborhood: 'Park Slope' },
  { id: 133, name: 'Grand Army Plaza & Plaza St W', lat: 40.6742, lng: -73.9693, capacity: 47, availableBikes: 32, availableDocks: 15, availableEbikes: 12, neighborhood: 'Prospect Heights' },

  // Brooklyn - Bedford-Stuyvesant & Crown Heights
  { id: 140, name: 'Nostrand Ave & Myrtle Ave', lat: 40.6938, lng: -73.9500, capacity: 37, availableBikes: 19, availableDocks: 18, availableEbikes: 6, neighborhood: 'Bedford-Stuyvesant' },
  { id: 141, name: 'Fulton St & Kingston Ave', lat: 40.6798, lng: -73.9426, capacity: 39, availableBikes: 21, availableDocks: 18, availableEbikes: 7, neighborhood: 'Crown Heights' },
  { id: 142, name: 'Eastern Pkwy & Washington Ave', lat: 40.6713, lng: -73.9650, capacity: 41, availableBikes: 24, availableDocks: 17, availableEbikes: 8, neighborhood: 'Crown Heights' },

  // Queens - Long Island City & Astoria
  { id: 200, name: 'Jackson Ave & 44 Dr', lat: 40.7465, lng: -73.9434, capacity: 43, availableBikes: 28, availableDocks: 15, availableEbikes: 10, neighborhood: 'Long Island City' },
  { id: 201, name: 'Vernon Blvd & 46 Ave', lat: 40.7438, lng: -73.9522, capacity: 39, availableBikes: 23, availableDocks: 16, availableEbikes: 8, neighborhood: 'Long Island City' },
  { id: 202, name: '21 St & 44 Ave', lat: 40.7479, lng: -73.9494, capacity: 41, availableBikes: 25, availableDocks: 16, availableEbikes: 9, neighborhood: 'Long Island City' },
  { id: 203, name: '31 Ave & 14 St', lat: 40.7707, lng: -73.9296, capacity: 37, availableBikes: 19, availableDocks: 18, availableEbikes: 6, neighborhood: 'Astoria' },
  { id: 204, name: 'Broadway & Steinway St', lat: 40.7623, lng: -73.9203, capacity: 39, availableBikes: 21, availableDocks: 18, availableEbikes: 7, neighborhood: 'Astoria' },
  { id: 205, name: '30 Ave & 31 St', lat: 40.7670, lng: -73.9253, capacity: 35, availableBikes: 17, availableDocks: 18, availableEbikes: 5, neighborhood: 'Astoria' },

  // Queens - Sunnyside & Woodside
  { id: 210, name: '43 Ave & Skillman Ave', lat: 40.7445, lng: -73.9207, capacity: 37, availableBikes: 20, availableDocks: 17, availableEbikes: 6, neighborhood: 'Sunnyside' },
  { id: 211, name: 'Queens Blvd & 46 St', lat: 40.7435, lng: -73.9133, capacity: 39, availableBikes: 22, availableDocks: 17, availableEbikes: 7, neighborhood: 'Sunnyside' },
  { id: 212, name: 'Roosevelt Ave & 61 St', lat: 40.7455, lng: -73.8986, capacity: 41, availableBikes: 24, availableDocks: 17, availableEbikes: 8, neighborhood: 'Woodside' },

  // Bronx - Mott Haven & South Bronx
  { id: 300, name: 'E 138 St & Alexander Ave', lat: 40.8123, lng: -73.9192, capacity: 37, availableBikes: 19, availableDocks: 18, availableEbikes: 6, neighborhood: 'Mott Haven' },
  { id: 301, name: 'E 145 St & Grand Concourse', lat: 40.8159, lng: -73.9255, capacity: 41, availableBikes: 23, availableDocks: 18, availableEbikes: 8, neighborhood: 'Concourse' },
  { id: 302, name: 'Melrose Ave & E 153 St', lat: 40.8193, lng: -73.9149, capacity: 35, availableBikes: 17, availableDocks: 18, availableEbikes: 5, neighborhood: 'Melrose' }
];

// Time-based availability patterns for realistic predictions
export const getTimePattern = (hour) => {
  // Morning rush (7-9 AM): High demand at residential areas, bikes leave for work
  if (hour >= 7 && hour < 9) {
    return {
      multiplier: 0.7, // Fewer bikes available
      dockMultiplier: 1.3, // More docks available
      confidence: 0.85
    };
  }

  // Midday (10 AM - 4 PM): Moderate, balanced availability
  if (hour >= 10 && hour < 16) {
    return {
      multiplier: 1.1,
      dockMultiplier: 1.1,
      confidence: 0.92
    };
  }

  // Evening rush (5-7 PM): High demand returning home, docks fill up
  if (hour >= 17 && hour < 19) {
    return {
      multiplier: 1.2, // More bikes returning
      dockMultiplier: 0.6, // Fewer docks available
      confidence: 0.82
    };
  }

  // Night (8 PM - 6 AM): Stable, high availability
  return {
    multiplier: 1.3,
    dockMultiplier: 1.4,
    confidence: 0.95
  };
};

// Calculate predicted availability based on time
export const predictAvailability = (station, targetHour) => {
  const pattern = getTimePattern(targetHour);
  const currentHour = new Date().getHours();

  // Base prediction on current availability + time pattern
  const predictedBikes = Math.round(
    station.availableBikes * pattern.multiplier
  );
  const predictedDocks = Math.round(
    station.availableDocks * pattern.dockMultiplier
  );

  // Clamp to capacity
  const finalBikes = Math.min(
    Math.max(predictedBikes, 0),
    station.capacity
  );
  const finalDocks = Math.min(
    Math.max(predictedDocks, 0),
    station.capacity - finalBikes
  );

  // Add some randomness for realism (±5%)
  const randomFactor = 0.95 + Math.random() * 0.1;
  const confidence = Math.min(
    pattern.confidence * randomFactor,
    0.99
  );

  return {
    predictedBikes: finalBikes,
    predictedDocks: finalDocks,
    confidence: confidence,
    reasoning: getReasoningText(currentHour, targetHour, confidence)
  };
};

// Generate reasoning text for predictions
const getReasoningText = (currentHour, targetHour, confidence) => {
  const confidencePercent = Math.round(confidence * 100);

  if (targetHour >= 7 && targetHour < 9) {
    return `${confidencePercent}% confidence. Morning rush hour - high demand expected.`;
  } else if (targetHour >= 17 && targetHour < 19) {
    return `${confidencePercent}% confidence. Evening commute - limited dock availability expected.`;
  } else if (targetHour >= 10 && targetHour < 16) {
    return `${confidencePercent}% confidence. Midday period - stable availability.`;
  } else {
    return `${confidencePercent}% confidence. Off-peak hours - excellent availability.`;
  }
};

// Calculate route confidence (minimum of origin bikes and destination docks)
export const calculateRouteConfidence = (originStation, destinationStation, tripDurationMinutes = 15) => {
  const currentTime = new Date();
  const arrivalTime = new Date(currentTime.getTime() + tripDurationMinutes * 60000);

  const originPrediction = predictAvailability(
    originStation,
    currentTime.getHours()
  );

  const destinationPrediction = predictAvailability(
    destinationStation,
    arrivalTime.getHours()
  );

  // Calculate availability-based confidence factors
  // Origin: need bikes available
  const originAvailabilityFactor = originPrediction.predictedBikes === 0
    ? 0
    : originPrediction.predictedBikes < 3
      ? 0.3
      : originPrediction.predictedBikes < 5
        ? 0.6
        : originPrediction.predictedBikes < 10
          ? 0.8
          : 1.0;

  // Destination: need docks available
  const destAvailabilityFactor = destinationPrediction.predictedDocks === 0
    ? 0
    : destinationPrediction.predictedDocks < 3
      ? 0.3
      : destinationPrediction.predictedDocks < 5
        ? 0.6
        : destinationPrediction.predictedDocks < 10
          ? 0.8
          : 1.0;

  // Combine time-based confidence with actual availability
  const originConfidence = originPrediction.confidence * originAvailabilityFactor;
  const destinationConfidence = destinationPrediction.confidence * destAvailabilityFactor;

  // Overall confidence is the minimum of both (weakest link)
  const overallConfidence = Math.min(originConfidence, destinationConfidence);

  // Has guarantee if ≥95% AND both have sufficient availability
  const hasGuarantee = overallConfidence >= 0.95 &&
                       originPrediction.predictedBikes >= 5 &&
                       destinationPrediction.predictedDocks >= 5;

  return {
    originPrediction,
    destinationPrediction,
    overallConfidence,
    hasGuarantee,
    tripDurationMinutes
  };
};

// Calculate distance between two lat/lng points (Haversine formula)
export const calculateDistance = (lat1, lng1, lat2, lng2) => {
  const R = 3959; // Earth radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Calculate walking time from distance (3 mph average walking speed)
export const calculateWalkingTime = (distanceMiles) => {
  return Math.round((distanceMiles / 3) * 60); // Returns minutes
};

// Format distance for display
export const formatDistance = (distanceMiles) => {
  if (distanceMiles < 0.1) {
    // Show in feet for very short distances
    const feet = Math.round(distanceMiles * 5280);
    return `${feet} ft`;
  } else {
    // Show in miles with 2 decimal places
    return `${distanceMiles.toFixed(2)} mi`;
  }
};

// Format walking time for display
export const formatWalkingTime = (minutes) => {
  if (minutes < 1) {
    return '< 1 min';
  } else if (minutes === 1) {
    return '1 min';
  } else {
    return `${minutes} mins`;
  }
};

// Find alternative routes within radius (in miles)
export const findAlternativeRoutes = (originStation, destinationStation, allStations, radiusMiles = 0.25) => {
  const alternatives = [];

  // Find nearby origin alternatives
  const originAlternatives = allStations.filter(station =>
    station.id !== originStation.id &&
    calculateDistance(originStation.lat, originStation.lng, station.lat, station.lng) <= radiusMiles
  );

  // Find nearby destination alternatives
  const destAlternatives = allStations.filter(station =>
    station.id !== destinationStation.id &&
    calculateDistance(destinationStation.lat, destinationStation.lng, station.lat, station.lng) <= radiusMiles
  );

  // Generate all combinations of alternative origins and destinations
  originAlternatives.forEach(originAlt => {
    destAlternatives.forEach(destAlt => {
      const routeConfidence = calculateRouteConfidence(originAlt, destAlt);
      const originDistance = calculateDistance(
        originStation.lat,
        originStation.lng,
        originAlt.lat,
        originAlt.lng
      );
      const destDistance = calculateDistance(
        destinationStation.lat,
        destinationStation.lng,
        destAlt.lat,
        destAlt.lng
      );
      const additionalWalkTime = calculateWalkingTime(originDistance + destDistance);

      alternatives.push({
        originStation: originAlt,
        destinationStation: destAlt,
        confidence: routeConfidence.overallConfidence,
        hasGuarantee: routeConfidence.hasGuarantee,
        additionalWalkMinutes: additionalWalkTime,
        originDistance: originDistance,
        destDistance: destDistance,
        routeConfidence: routeConfidence
      });
    });
  });

  // Also consider: same origin, alternative destination
  destAlternatives.forEach(destAlt => {
    const routeConfidence = calculateRouteConfidence(originStation, destAlt);
    const destDistance = calculateDistance(
      destinationStation.lat,
      destinationStation.lng,
      destAlt.lat,
      destAlt.lng
    );
    const additionalWalkTime = calculateWalkingTime(destDistance);

    alternatives.push({
      originStation: originStation,
      destinationStation: destAlt,
      confidence: routeConfidence.overallConfidence,
      hasGuarantee: routeConfidence.hasGuarantee,
      additionalWalkMinutes: additionalWalkTime,
      originDistance: 0,
      destDistance: destDistance,
      routeConfidence: routeConfidence
    });
  });

  // Also consider: alternative origin, same destination
  originAlternatives.forEach(originAlt => {
    const routeConfidence = calculateRouteConfidence(originAlt, destinationStation);
    const originDistance = calculateDistance(
      originStation.lat,
      originStation.lng,
      originAlt.lat,
      originAlt.lng
    );
    const additionalWalkTime = calculateWalkingTime(originDistance);

    alternatives.push({
      originStation: originAlt,
      destinationStation: destinationStation,
      confidence: routeConfidence.overallConfidence,
      hasGuarantee: routeConfidence.hasGuarantee,
      additionalWalkMinutes: additionalWalkTime,
      originDistance: originDistance,
      destDistance: 0,
      routeConfidence: routeConfidence
    });
  });

  // Sort by confidence (descending), then by walk time (ascending)
  alternatives.sort((a, b) => {
    if (b.confidence !== a.confidence) {
      return b.confidence - a.confidence;
    }
    return a.additionalWalkMinutes - b.additionalWalkMinutes;
  });

  // Return top 3 alternatives
  return alternatives.slice(0, 3);
};

// Generate guarantee code
export const generateGuaranteeCode = (originId, destId) => {
  const timestamp = Date.now();
  const code = `GR-${timestamp.toString(36).toUpperCase().slice(-4)}-${originId}${destId}`;
  return code;
};

// Get demo preset scenarios
export const getDemoPresets = () => {
  return [
    {
      name: 'Morning Rush Hour',
      originId: 1, // Broadway & E 14 St
      destId: 6, // 8 Ave & W 31 St
      time: new Date().setHours(8, 0, 0, 0),
      description: 'Commute during peak morning hours'
    },
    {
      name: 'Evening Commute',
      originId: 11, // W 33 St & 7 Ave
      destId: 3, // E 17 St & Broadway
      time: new Date().setHours(18, 0, 0, 0),
      description: 'Return home during evening rush'
    },
    {
      name: 'Weekend Trip',
      originId: 5, // 1 Astor Pl
      destId: 10, // Grand St & Greene St
      time: new Date().setHours(14, 0, 0, 0),
      description: 'Leisurely weekend ride to SoHo'
    },
    {
      name: 'Late Night',
      originId: 14, // W 11 St & 6 Ave
      destId: 7, // 3 Ave & E 14 St
      time: new Date().setHours(22, 0, 0, 0),
      description: 'Night ride with excellent availability'
    }
  ];
};

// Find best pickup station from origin address
export const findBestPickupStation = (originLat, originLng, destLat, destLng, stations) => {
  // Find stations within 0.3 mile radius that have bikes available
  const nearbyStations = stations
    .map(station => ({
      ...station,
      distance: calculateDistance(originLat, originLng, station.lat, station.lng)
    }))
    .filter(station =>
      station.distance <= 0.3 &&
      station.availableBikes > 0
    );

  if (nearbyStations.length === 0) {
    // Expand search to 0.5 mile if nothing found
    const expandedSearch = stations
      .map(station => ({
        ...station,
        distance: calculateDistance(originLat, originLng, station.lat, station.lng)
      }))
      .filter(station => station.distance <= 0.5 && station.availableBikes > 0);

    if (expandedSearch.length === 0) return null;

    // Sort by distance and return closest
    expandedSearch.sort((a, b) => a.distance - b.distance);
    return expandedSearch[0];
  }

  // Calculate direction alignment toward destination
  nearbyStations.forEach(station => {
    // Distance from station to destination
    const stationToDestDistance = calculateDistance(
      station.lat,
      station.lng,
      destLat,
      destLng
    );
    // Direction score: prefer stations that are in the right direction
    // Lower score is better (shorter total path)
    station.directionScore = stationToDestDistance;
  });

  // Sort by: bikes available (desc), then direction score (asc), then distance (asc)
  nearbyStations.sort((a, b) => {
    // Prioritize stations with bikes
    if (b.availableBikes !== a.availableBikes) {
      return b.availableBikes - a.availableBikes;
    }
    // Then prefer stations in the right direction
    if (a.directionScore !== b.directionScore) {
      return a.directionScore - b.directionScore;
    }
    // Finally, closer is better
    return a.distance - b.distance;
  });

  return nearbyStations[0];
};

// Find best dropoff station near destination address
export const findBestDropoffStation = (originLat, originLng, destLat, destLng, stations) => {
  // Find stations within 0.3 mile radius that have docks available
  const nearbyStations = stations
    .map(station => ({
      ...station,
      distance: calculateDistance(destLat, destLng, station.lat, station.lng)
    }))
    .filter(station =>
      station.distance <= 0.3 &&
      station.availableDocks > 0
    );

  if (nearbyStations.length === 0) {
    // Expand search to 0.5 mile if nothing found
    const expandedSearch = stations
      .map(station => ({
        ...station,
        distance: calculateDistance(destLat, destLng, station.lat, station.lng)
      }))
      .filter(station => station.distance <= 0.5 && station.availableDocks > 0);

    if (expandedSearch.length === 0) return null;

    // Sort by distance and return closest
    expandedSearch.sort((a, b) => a.distance - b.distance);
    return expandedSearch[0];
  }

  // Calculate direction alignment from origin
  nearbyStations.forEach(station => {
    // Distance from origin to station
    const originToStationDistance = calculateDistance(
      originLat,
      originLng,
      station.lat,
      station.lng
    );
    // Direction score: prefer stations that are in the right direction from origin
    station.directionScore = originToStationDistance;
  });

  // Sort by: docks available (desc), then distance (asc), then direction score (asc)
  nearbyStations.sort((a, b) => {
    // Prioritize stations with docks
    if (b.availableDocks !== a.availableDocks) {
      return b.availableDocks - a.availableDocks;
    }
    // Then closer to destination is better
    if (a.distance !== b.distance) {
      return a.distance - b.distance;
    }
    // Finally, consider direction from origin
    return a.directionScore - b.directionScore;
  });

  return nearbyStations[0];
};

// Calculate bike type pricing
export const calculateBikeTypePricing = (rideMinutes, bikeType, isMember = true) => {
  // Members get first 45 minutes free for classic, then $0.20/min
  // Ebikes are $0.25/min for everyone

  if (bikeType === 'classic') {
    if (isMember) {
      const chargeableMinutes = Math.max(0, rideMinutes - 45);
      return chargeableMinutes * 0.20;
    } else {
      return rideMinutes * 0.20;
    }
  } else if (bikeType === 'ebike') {
    if (isMember) {
      const chargeableMinutes = Math.max(0, rideMinutes - 45);
      return chargeableMinutes * 0.25;
    } else {
      return rideMinutes * 0.25;
    }
  }

  return 0;
};

// Calculate full journey from addresses
export const calculateFullJourney = (originAddress, destinationAddress, stations) => {
  const { lat: originLat, lng: originLng, address: originAddr } = originAddress;
  const { lat: destLat, lng: destLng, address: destAddr } = destinationAddress;

  // Find best pickup and dropoff stations
  const pickupStation = findBestPickupStation(originLat, originLng, destLat, destLng, stations);
  const dropoffStation = findBestDropoffStation(originLat, originLng, destLat, destLng, stations);

  if (!pickupStation || !dropoffStation) {
    return {
      error: true,
      message: pickupStation
        ? 'No stations with available docks found near your destination'
        : 'No stations with available bikes found near your starting location'
    };
  }

  // Calculate distances and times for each leg
  const walkToPickupDistance = pickupStation.distance;
  const walkToPickupTime = calculateWalkingTime(walkToPickupDistance);

  const walkFromDropoffDistance = dropoffStation.distance;
  const walkFromDropoffTime = calculateWalkingTime(walkFromDropoffDistance);

  // Calculate bike ride distance and estimated time (assume 10 mph average)
  const bikeRideDistance = calculateDistance(
    pickupStation.lat,
    pickupStation.lng,
    dropoffStation.lat,
    dropoffStation.lng
  );
  const bikeRideTime = Math.round((bikeRideDistance / 10) * 60); // minutes

  // Calculate route confidence
  const routeConfidence = calculateRouteConfidence(pickupStation, dropoffStation, bikeRideTime);

  // Calculate total time
  const totalTime = walkToPickupTime + bikeRideTime + walkFromDropoffTime;

  // Calculate estimated arrival time
  const now = new Date();
  const eta = new Date(now.getTime() + totalTime * 60000);

  // Calculate pricing for both bike types
  const classicPrice = calculateBikeTypePricing(bikeRideTime, 'classic', true);
  const ebikePrice = calculateBikeTypePricing(bikeRideTime, 'ebike', true);

  // Prepare bike options
  const classicBikes = {
    available: pickupStation.availableBikes - (pickupStation.availableEbikes || 0),
    price: classicPrice,
    eta: eta,
    walkTime: walkToPickupTime
  };

  const ebikes = {
    available: pickupStation.availableEbikes || 0,
    price: ebikePrice,
    eta: eta,
    walkTime: walkToPickupTime
  };

  // Find alternative routes
  const alternatives = findAlternativeRoutes(pickupStation, dropoffStation, stations, 0.3);

  return {
    error: false,
    origin: originAddress,
    destination: destinationAddress,
    pickupStation: {
      ...pickupStation,
      walkDistance: walkToPickupDistance,
      walkTime: walkToPickupTime
    },
    dropoffStation: {
      ...dropoffStation,
      walkDistance: walkFromDropoffDistance,
      walkTime: walkFromDropoffTime
    },
    walkToPickup: {
      distance: walkToPickupDistance,
      time: walkToPickupTime
    },
    bikeRide: {
      distance: bikeRideDistance,
      time: bikeRideTime,
      confidence: routeConfidence.overallConfidence
    },
    walkFromDropoff: {
      distance: walkFromDropoffDistance,
      time: walkFromDropoffTime
    },
    totalTime,
    totalDistance: walkToPickupDistance + bikeRideDistance + walkFromDropoffDistance,
    classicBikes,
    ebikes,
    confidence: routeConfidence.overallConfidence,
    hasGuarantee: routeConfidence.hasGuarantee,
    routeConfidence,
    alternatives,
    eta
  };
};

// Legacy function for backward compatibility
export const generateMockStations = () => {
  return MOCK_STATIONS;
};

export default {
  MOCK_STATIONS,
  getTimePattern,
  predictAvailability,
  calculateRouteConfidence,
  calculateDistance,
  calculateWalkingTime,
  formatDistance,
  formatWalkingTime,
  findAlternativeRoutes,
  generateGuaranteeCode,
  getDemoPresets,
  generateMockStations,
  findBestPickupStation,
  findBestDropoffStation,
  calculateBikeTypePricing,
  calculateFullJourney
};
