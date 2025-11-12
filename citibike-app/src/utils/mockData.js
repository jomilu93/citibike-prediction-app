// Generate mock CitiBike station data for NYC
export const generateMockStations = () => {
  const stations = [
    { name: 'Union Square', lat: 40.7359, lng: -73.9911, capacity: 50 },
    { name: 'Times Square', lat: 40.7580, lng: -73.9855, capacity: 60 },
    { name: 'Central Park South', lat: 40.7679, lng: -73.9781, capacity: 45 },
    { name: 'Brooklyn Bridge', lat: 40.7061, lng: -73.9969, capacity: 40 },
    { name: 'Grand Central', lat: 40.7527, lng: -73.9772, capacity: 55 },
    { name: 'Washington Square', lat: 40.7308, lng: -73.9973, capacity: 35 },
    { name: 'Chelsea Market', lat: 40.7425, lng: -74.0061, capacity: 42 },
    { name: 'High Line - 14th St', lat: 40.7435, lng: -74.0071, capacity: 38 },
    { name: 'Bryant Park', lat: 40.7536, lng: -73.9832, capacity: 48 },
    { name: 'Columbus Circle', lat: 40.7681, lng: -73.9819, capacity: 52 },
    { name: 'East Village', lat: 40.7265, lng: -73.9815, capacity: 30 },
    { name: 'SoHo', lat: 40.7233, lng: -74.0030, capacity: 35 },
    { name: 'Lower East Side', lat: 40.7168, lng: -73.9861, capacity: 32 },
    { name: 'Williamsburg Bridge', lat: 40.7133, lng: -73.9631, capacity: 40 },
    { name: 'Prospect Park', lat: 40.6602, lng: -73.9690, capacity: 45 }
  ]

  // Generate realistic availability data
  return stations.map((station, index) => {
    const hour = new Date().getHours()
    const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)

    // Simulate different availability patterns
    let bikeFactor = Math.random()
    if (isRushHour) {
      // During rush hour, downtown stations have fewer bikes
      bikeFactor = index < 5 ? 0.3 + Math.random() * 0.3 : 0.5 + Math.random() * 0.4
    } else {
      bikeFactor = 0.3 + Math.random() * 0.6
    }

    const bikes = Math.floor(station.capacity * bikeFactor)
    const docks = station.capacity - bikes

    return {
      id: index + 1,
      ...station,
      bikes,
      docks,
      lastUpdated: new Date()
    }
  })
}
