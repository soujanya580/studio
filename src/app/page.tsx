'use client'

import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Custom flower icon
const createFlowerIcon = (color: string = 'red') => {
  return new L.DivIcon({
    html: `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2Z" fill="${color}"/>
        <path d="M12 18C13.1 18 14 18.9 14 20C14 21.1 13.1 22 12 22C10.9 22 10 21.1 10 20C10 18.9 10.9 18 12 18Z" fill="${color}"/>
        <path d="M4 12C2.9 12 2 11.1 2 10C2 8.9 2.9 8 4 8C5.1 8 6 8.9 6 10C6 11.1 5.1 12 4 12Z" fill="${color}"/>
        <path d="M20 12C18.9 12 18 11.1 18 10C18 8.9 18.9 8 20 8C21.1 8 22 8.9 22 10C22 11.1 21.1 12 20 12Z" fill="${color}"/>
        <path d="M7.75 7.75C6.84 8.66 6.84 10.09 7.75 11C8.66 11.91 10.09 11.91 11 11C11.91 10.09 11.91 8.66 11 7.75C10.09 6.84 8.66 6.84 7.75 7.75Z" fill="${color}"/>
        <path d="M16.25 7.75C15.34 8.66 15.34 10.09 16.25 11C17.16 11.91 18.59 11.91 19.5 11C20.41 10.09 20.41 8.66 19.5 7.75C18.59 6.84 17.16 6.84 16.25 7.75Z" fill="${color}"/>
        <path d="M16.25 16.25C15.34 17.16 15.34 18.59 16.25 19.5C17.16 20.41 18.59 20.41 19.5 19.5C20.41 18.59 20.41 17.16 19.5 16.25C18.59 15.34 17.16 15.34 16.25 16.25Z" fill="${color}"/>
        <path d="M7.75 16.25C6.84 17.16 6.84 18.59 7.75 19.5C8.66 20.41 10.09 20.41 11 19.5C11.91 18.59 11.91 17.16 11 16.25C10.09 15.34 8.66 15.34 7.75 16.25Z" fill="${color}"/>
        <circle cx="12" cy="12" r="2" fill="white"/>
      </svg>
    `,
    className: 'flower-marker',
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  })
}

export default function Home() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const positions = [
    { lat: 51.505, lng: -0.09, name: 'Location 1' },
    { lat: 51.51, lng: -0.1, name: 'Location 2' },
    { lat: 51.515, lng: -0.08, name: 'Location 3' },
  ]

  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading map...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen w-full relative">
      <div className="absolute top-4 left-4 z-[1000] bg-card text-card-foreground p-4 rounded-lg shadow-lg">
        <h1 className="text-xl font-bold">Full Screen Map</h1>
        <p className="text-muted-foreground">With custom flower markers</p>
      </div>
      
      <MapContainer
        center={[51.505, -0.09]}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {positions.map((position, index) => (
          <Marker
            key={index}
            position={[position.lat, position.lng]}
            icon={createFlowerIcon(index === 0 ? 'hsl(var(--destructive))' : index === 1 ? 'hsl(var(--primary))' : 'hsl(var(--accent))')}
          >
            <Popup>
              <div className="text-center text-card-foreground">
                <strong className="font-bold">{position.name}</strong>
                <br />
                <span className="text-muted-foreground">
                  Latitude: {position.lat.toFixed(3)}
                  <br />
                  Longitude: {position.lng.toFixed(3)}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
