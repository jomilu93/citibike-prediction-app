import { useEffect, useRef } from 'react'
import './StationMap.css'

const StationMap = ({ stations, selectedStation, onStationSelect, searchMode }) => {
  const mapRef = useRef(null)

  const getStationColor = (station) => {
    const value = searchMode === 'bike' ? station.bikes : station.docks
    const availability = value / station.capacity

    if (availability > 0.6) return '#22c55e' // green
    if (availability > 0.3) return '#f59e0b' // orange
    return '#ef4444' // red
  }

  return (
    <div className="station-map">
      <div className="map-header">
        <h3>NYC CitiBike Stations</h3>
        <div className="map-legend">
          <div className="legend-item">
            <span className="dot high"></span> High Availability
          </div>
          <div className="legend-item">
            <span className="dot medium"></span> Medium
          </div>
          <div className="legend-item">
            <span className="dot low"></span> Low
          </div>
        </div>
      </div>

      <div className="stations-grid" ref={mapRef}>
        {stations.map(station => (
          <div
            key={station.id}
            className={`station-card ${selectedStation?.id === station.id ? 'selected' : ''}`}
            onClick={() => onStationSelect(station)}
            style={{ borderLeftColor: getStationColor(station) }}
          >
            <div className="station-name">{station.name}</div>
            <div className="station-stats">
              <div className="stat">
                <span className="icon">🚲</span>
                <span className="value">{station.bikes}</span>
              </div>
              <div className="stat">
                <span className="icon">🅿️</span>
                <span className="value">{station.docks}</span>
              </div>
            </div>
            <div className="station-capacity">
              Capacity: {station.capacity}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StationMap
