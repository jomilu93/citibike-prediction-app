import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './MapView.css'

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Custom marker icons for stations
const createCustomIcon = (color, label) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="marker-pin" style="background-color: ${color};">
        <span class="marker-label">${label}</span>
      </div>
    `,
    iconSize: [30, 42],
    iconAnchor: [15, 42],
    popupAnchor: [0, -42]
  })
}

const originIcon = createCustomIcon('#0047BB', 'A')
const destinationIcon = createCustomIcon('#FF6B35', 'B')

// User location marker (for addresses, not stations)
const createUserLocationIcon = (emoji) => {
  return L.divIcon({
    className: 'user-location-marker',
    html: `
      <div class="user-location-pin">
        <span class="location-emoji">${emoji}</span>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36]
  })
}

const userOriginIcon = createUserLocationIcon('📍')
const userDestinationIcon = createUserLocationIcon('🎯')

const getStationIcon = (station) => {
  // Blue pill style with compact availability
  const bikes = station.availableBikes || 0;
  const ebikes = station.availableEbikes || 0;

  return L.divIcon({
    className: 'station-marker-pill',
    html: `
      <div class="station-pill">
        <span class="pill-count">${bikes}</span>
        <span class="pill-icon">🚲</span>
        ${ebikes > 0 ? `<span class="pill-ebike">⚡${ebikes}</span>` : ''}
      </div>
    `,
    iconSize: [60, 28],
    iconAnchor: [30, 14],
    popupAnchor: [0, -14]
  })
}

// Minimal station icon for zoomed-out view
const getMinimalStationIcon = () => {
  return L.divIcon({
    className: 'station-marker-minimal',
    html: `
      <div class="station-dot"></div>
    `,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
    popupAnchor: [0, -6]
  })
}

// Component to track zoom level
function ZoomTracker({ onZoomChange }) {
  const map = useMapEvents({
    zoomend: () => {
      onZoomChange(map.getZoom())
    },
    load: () => {
      onZoomChange(map.getZoom())
    }
  })
  return null
}

// Component to handle map bounds updates
function MapBounds({ originStation, destinationStation, stations, journeyData }) {
  const map = useMap()

  useEffect(() => {
    if (journeyData) {
      // For journey mode: fit bounds to include user origin, destination, and both stations
      const bounds = L.latLngBounds([
        [journeyData.origin.lat, journeyData.origin.lng],
        [journeyData.destination.lat, journeyData.destination.lng],
        [journeyData.pickupStation.lat, journeyData.pickupStation.lng],
        [journeyData.dropoffStation.lat, journeyData.dropoffStation.lng]
      ])
      map.fitBounds(bounds, { padding: [80, 80] })
    } else if (originStation && destinationStation) {
      const bounds = L.latLngBounds(
        [originStation.lat, originStation.lng],
        [destinationStation.lat, destinationStation.lng]
      )
      map.fitBounds(bounds, { padding: [100, 100] })
    } else if (stations.length > 0) {
      const bounds = L.latLngBounds(stations.map(s => [s.lat, s.lng]))
      map.fitBounds(bounds, { padding: [50, 50] })
    }
  }, [originStation, destinationStation, stations, journeyData, map])

  return null
}

const MapView = ({ stations, originStation, destinationStation, selectionMode, onStationSelect, journeyData }) => {
  const center = [40.7589, -73.9851] // NYC center (Times Square)
  const [zoomLevel, setZoomLevel] = useState(13)

  return (
    <div className="map-view">
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ZoomTracker onZoomChange={setZoomLevel} />

        <MapBounds
          originStation={originStation}
          destinationStation={destinationStation}
          stations={stations}
          journeyData={journeyData}
        />

        {/* Multi-segment route for journey mode */}
        {journeyData ? (
          <>
            {/* Walking segment: User origin → Pickup station */}
            <Polyline
              positions={[
                [journeyData.origin.lat, journeyData.origin.lng],
                [journeyData.pickupStation.lat, journeyData.pickupStation.lng]
              ]}
              color="#757575"
              weight={3}
              opacity={0.7}
              dashArray="5, 10"
            />

            {/* Biking segment: Pickup station → Dropoff station */}
            <Polyline
              positions={[
                [journeyData.pickupStation.lat, journeyData.pickupStation.lng],
                [journeyData.dropoffStation.lat, journeyData.dropoffStation.lng]
              ]}
              color="#0047BB"
              weight={4}
              opacity={0.8}
            />

            {/* Walking segment: Dropoff station → User destination */}
            <Polyline
              positions={[
                [journeyData.dropoffStation.lat, journeyData.dropoffStation.lng],
                [journeyData.destination.lat, journeyData.destination.lng]
              ]}
              color="#757575"
              weight={3}
              opacity={0.7}
              dashArray="5, 10"
            />

            {/* User origin marker */}
            <Marker
              position={[journeyData.origin.lat, journeyData.origin.lng]}
              icon={userOriginIcon}
            >
              <Popup>
                <div className="station-popup">
                  <strong>Start</strong>
                  <div>{journeyData.origin.address}</div>
                </div>
              </Popup>
            </Marker>

            {/* User destination marker */}
            <Marker
              position={[journeyData.destination.lat, journeyData.destination.lng]}
              icon={userDestinationIcon}
            >
              <Popup>
                <div className="station-popup">
                  <strong>Destination</strong>
                  <div>{journeyData.destination.address}</div>
                </div>
              </Popup>
            </Marker>

            {/* Pickup station marker */}
            <Marker
              position={[journeyData.pickupStation.lat, journeyData.pickupStation.lng]}
              icon={originIcon}
            >
              <Popup>
                <div className="station-popup">
                  <strong>Pickup: {journeyData.pickupStation.name}</strong>
                  <div>{journeyData.pickupStation.availableBikes} bikes | {journeyData.pickupStation.availableDocks} docks</div>
                  <div style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
                    🚶 {journeyData.pickupStation.walkTime} min walk
                  </div>
                </div>
              </Popup>
            </Marker>

            {/* Dropoff station marker */}
            <Marker
              position={[journeyData.dropoffStation.lat, journeyData.dropoffStation.lng]}
              icon={destinationIcon}
            >
              <Popup>
                <div className="station-popup">
                  <strong>Dropoff: {journeyData.dropoffStation.name}</strong>
                  <div>{journeyData.dropoffStation.availableBikes} bikes | {journeyData.dropoffStation.availableDocks} docks</div>
                  <div style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
                    🚶 {journeyData.dropoffStation.walkTime} min walk
                  </div>
                </div>
              </Popup>
            </Marker>
          </>
        ) : (
          /* Draw simple route line if both stations selected (backward compatibility) */
          originStation && destinationStation && (
            <Polyline
              positions={[
                [originStation.lat, originStation.lng],
                [destinationStation.lat, destinationStation.lng]
              ]}
              color="#0047BB"
              weight={4}
              opacity={0.7}
              dashArray="10, 10"
            />
          )
        )}

        {/* Render all stations */}
        {stations.map(station => {
          const isOrigin = originStation?.id === station.id
          const isDestination = destinationStation?.id === station.id

          if (isOrigin) {
            return (
              <Marker
                key={station.id}
                position={[station.lat, station.lng]}
                icon={originIcon}
              >
                <Popup>
                  <div className="station-popup">
                    <strong>Origin: {station.name}</strong>
                    <div>{station.availableBikes} bikes | {station.availableDocks} docks</div>
                  </div>
                </Popup>
              </Marker>
            )
          }

          if (isDestination) {
            return (
              <Marker
                key={station.id}
                position={[station.lat, station.lng]}
                icon={destinationIcon}
              >
                <Popup>
                  <div className="station-popup">
                    <strong>Destination: {station.name}</strong>
                    <div>{station.availableBikes} bikes | {station.availableDocks} docks</div>
                  </div>
                </Popup>
              </Marker>
            )
          }

          return (
            <Marker
              key={station.id}
              position={[station.lat, station.lng]}
              icon={zoomLevel < 14 ? getMinimalStationIcon() : getStationIcon(station)}
              eventHandlers={{
                click: () => onStationSelect(station)
              }}
            >
              <Popup>
                <div className="station-popup">
                  <strong>{station.name}</strong>
                  <div>{station.availableBikes} bikes | {station.availableDocks} docks</div>
                  <div style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
                    Click to select as {selectionMode}
                  </div>
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>
    </div>
  )
}

export default MapView
