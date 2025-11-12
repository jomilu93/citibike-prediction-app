import { useState, useEffect } from 'react'
import './App.css'
import StationMap from './components/StationMap'
import PredictionPanel from './components/PredictionPanel'
import GuaranteeModal from './components/GuaranteeModal'
import { generateMockStations } from './utils/mockData'

function App() {
  const [stations, setStations] = useState([])
  const [selectedStation, setSelectedStation] = useState(null)
  const [prediction, setPrediction] = useState(null)
  const [showGuarantee, setShowGuarantee] = useState(false)
  const [searchMode, setSearchMode] = useState('bike') // 'bike' or 'dock'

  useEffect(() => {
    // Initialize with mock NYC CitiBike stations
    const mockStations = generateMockStations()
    setStations(mockStations)
  }, [])

  const handleStationSelect = (station) => {
    setSelectedStation(station)
    // Generate prediction when station is selected
    generatePrediction(station)
  }

  const generatePrediction = (station) => {
    const now = new Date()
    const hour = now.getHours()

    // Simple prediction logic based on time and station data
    const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)
    const randomFactor = Math.random()

    let confidence, prediction, reasoning

    if (searchMode === 'bike') {
      const bikesAvailable = station.bikes
      const totalCapacity = station.capacity
      const availability = bikesAvailable / totalCapacity

      if (availability > 0.6) {
        confidence = 0.85 + (randomFactor * 0.1)
        prediction = 'available'
        reasoning = `High bike availability (${bikesAvailable} bikes). Station is well-stocked.`
      } else if (availability > 0.3) {
        confidence = 0.60 + (randomFactor * 0.15)
        prediction = 'likely'
        reasoning = `Moderate availability (${bikesAvailable} bikes). May need to check nearby stations.`
      } else {
        confidence = 0.70 + (randomFactor * 0.15)
        prediction = 'low'
        reasoning = `Low availability (${bikesAvailable} bikes). ${isRushHour ? 'Rush hour demand is high.' : 'Consider nearby stations.'}`
      }
    } else {
      const docksAvailable = station.docks
      const availability = docksAvailable / station.capacity

      if (availability > 0.5) {
        confidence = 0.80 + (randomFactor * 0.15)
        prediction = 'available'
        reasoning = `${docksAvailable} docks available. Easy to return your bike here.`
      } else if (availability > 0.2) {
        confidence = 0.65 + (randomFactor * 0.1)
        prediction = 'likely'
        reasoning = `${docksAvailable} docks available. Should be okay, but arrive soon.`
      } else {
        confidence = 0.75 + (randomFactor * 0.1)
        prediction = 'low'
        reasoning = `Only ${docksAvailable} docks free. ${isRushHour ? 'Rush hour - docks filling fast!' : 'Consider alternative stations.'}`
      }
    }

    setPrediction({
      confidence: Math.min(confidence, 0.99),
      prediction,
      reasoning,
      timestamp: now,
      guaranteed: confidence >= 0.85
    })

    if (confidence >= 0.85) {
      setShowGuarantee(true)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚴 CitiBike Predictor</h1>
        <p>AI-powered bike and dock availability predictions</p>
      </header>

      <div className="mode-selector">
        <button
          className={searchMode === 'bike' ? 'active' : ''}
          onClick={() => setSearchMode('bike')}
        >
          🚲 Find a Bike
        </button>
        <button
          className={searchMode === 'dock' ? 'active' : ''}
          onClick={() => setSearchMode('dock')}
        >
          🅿️ Find a Dock
        </button>
      </div>

      <div className="main-content">
        <div className="map-section">
          <StationMap
            stations={stations}
            selectedStation={selectedStation}
            onStationSelect={handleStationSelect}
            searchMode={searchMode}
          />
        </div>

        <div className="prediction-section">
          <PredictionPanel
            station={selectedStation}
            prediction={prediction}
            searchMode={searchMode}
            onRefresh={() => selectedStation && generatePrediction(selectedStation)}
          />
        </div>
      </div>

      {showGuarantee && prediction && prediction.guaranteed && (
        <GuaranteeModal
          prediction={prediction}
          station={selectedStation}
          searchMode={searchMode}
          onClose={() => setShowGuarantee(false)}
        />
      )}
    </div>
  )
}

export default App
