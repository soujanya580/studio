'use client';

import { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Flower icons with different colors based on blooming status
const createFlowerIcon = (status: 'blooming' | 'dormant' | 'budding', flowerType: string) => {
  const colors = {
    blooming: 'hsl(var(--primary))',
    dormant: 'hsl(var(--muted-foreground))',
    budding: 'hsl(var(--accent))'
  };

  const emojis = {
    rose: '🌹',
    tulip: '🌷',
    sunflower: '🌻',
    cherry: '🌸',
    lotus: '🪷',
    hibiscus: '🌺',
    jacaranda: '🟣',
    default: '🌼'
  };

  return new L.DivIcon({
    html: `
      <div style="
        background-color: ${colors[status]};
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        border: 3px solid hsl(var(--background));
      ">
        ${emojis[flowerType as keyof typeof emojis] || emojis.default}
      </div>
    `,
    className: 'flower-marker',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });
};

// Sample data for different locations
const locationsData = {
  countries: [
    {
      id: 'japan',
      name: 'Japan',
      lat: 36.2048,
      lng: 138.2529,
      states: [
        {
          id: 'tokyo',
          name: 'Tokyo',
          lat: 35.6762,
          lng: 139.6503,
          flower: 'cherry',
          bloomingSeason: 'Spring (March-April)',
          currentStatus: 'budding' as const
        },
        {
          id: 'kyoto',
          name: 'Kyoto',
          lat: 35.0116,
          lng: 135.7681,
          flower: 'cherry',
          bloomingSeason: 'Spring (Late March-Early April)',
          currentStatus: 'blooming' as const
        }
      ]
    },
    {
      id: 'netherlands',
      name: 'Netherlands',
      lat: 52.1326,
      lng: 5.2913,
      states: [
        {
          id: 'amsterdam',
          name: 'Amsterdam',
          lat: 52.3676,
          lng: 4.9041,
          flower: 'tulip',
          bloomingSeason: 'Spring (April-May)',
          currentStatus: 'blooming' as const
        },
        {
          id: 'rotterdam',
          name: 'Rotterdam',
          lat: 51.9244,
          lng: 4.4777,
          flower: 'tulip',
          bloomingSeason: 'Spring (Mid April)',
          currentStatus: 'budding' as const
        }
      ]
    },
    {
      id: 'india',
      name: 'India',
      lat: 20.5937,
      lng: 78.9629,
      states: [
        {
          id: 'karnataka',
          name: 'Karnataka',
          lat: 15.3173,
          lng: 75.7139,
          flower: 'lotus',
          bloomingSeason: 'Monsoon (July-September)',
          currentStatus: 'dormant' as const,
        },
        {
            id: 'bengaluru',
            name: 'Bengaluru',
            lat: 12.9716,
            lng: 77.5946,
            flower: 'jacaranda',
            bloomingSeason: 'Spring (March-May)',
            currentStatus: 'blooming' as const,
        },
        {
          id: 'kashmir',
          name: 'Kashmir',
          lat: 34.0837,
          lng: 74.7973,
          flower: 'rose',
          bloomingSeason: 'Summer (May-July)',
          currentStatus: 'budding' as const
        },
        {
          id: 'kerala',
          name: 'Kerala',
          lat: 10.8505,
          lng: 76.2711,
          flower: 'lotus',
          bloomingSeason: 'Year-round',
          currentStatus: 'blooming' as const
        }
      ]
    },
    {
      id: 'usa',
      name: 'United States',
      lat: 37.0902,
      lng: -95.7129,
      states: [
        {
          id: 'california',
          name: 'California',
          lat: 36.7783,
          lng: -119.4179,
          flower: 'sunflower',
          bloomingSeason: 'Summer (July-August)',
          currentStatus: 'dormant' as const
        },
        {
          id: 'hawaii',
          name: 'Hawaii',
          lat: 19.8968,
          lng: -155.5828,
          flower: 'hibiscus',
          bloomingSeason: 'Year-round',
          currentStatus: 'blooming' as const
        }
      ]
    }
  ]
};

const ChangeView = ({ center, zoom }: { center: [number, number]; zoom: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
};

export default function InteractiveMapPage() {
  const [isClient, setIsClient] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [selectedState, setSelectedState] = useState<string>('all');
  const [mapCenter, setMapCenter] = useState<[number, number]>([20, 0]);
  const [mapZoom, setMapZoom] = useState(2);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleCountryChange = (countryId: string) => {
    setSelectedCountry(countryId);
    setSelectedState('all');
    
    if (countryId === 'all') {
      setMapCenter([20, 0]);
      setMapZoom(2);
    } else {
      const country = locationsData.countries.find(c => c.id === countryId);
      if (country) {
        setMapCenter([country.lat, country.lng]);
        setMapZoom(4);
      }
    }
  };

  const handleStateChange = (stateId: string) => {
    setSelectedState(stateId);
    
    if (stateId !== 'all') {
      const state = locationsData.countries
        .flatMap(country => country.states)
        .find(s => s.id === stateId);
      if (state) {
        setMapCenter([state.lat, state.lng]);
        setMapZoom(6);
      }
    }
  };

  const filteredStates = useMemo(() => {
    if (selectedCountry === 'all') {
      return locationsData.countries.flatMap(country => country.states);
    }
    return locationsData.countries.find(c => c.id === selectedCountry)?.states || [];
  }, [selectedCountry]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'blooming': return 'bg-primary/20 text-primary-foreground border-primary/50';
      case 'budding': return 'bg-accent/20 text-accent-foreground border-accent/50';
      case 'dormant': return 'bg-muted/20 text-muted-foreground border-muted/50';
      default: return 'bg-secondary/20 text-secondary-foreground border-secondary/50';
    }
  };

  if (!isClient) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col">
      {/* Controls */}
      <div className="bg-card p-4 shadow-lg z-[1000] border-b border-border">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Country Selector */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Select Country
            </label>
            <select
              value={selectedCountry}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="w-full p-2 bg-background border border-input rounded-md focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Countries</option>
              {locationsData.countries.map(country => (
                <option key={country.id} value={country.id}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>

          {/* State Selector */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Select State/Region
            </label>
            <select
              value={selectedState}
              onChange={(e) => handleStateChange(e.target.value)}
              className="w-full p-2 bg-background border border-input rounded-md focus:ring-2 focus:ring-ring"
              disabled={selectedCountry === 'all'}
            >
              <option value="all">All States/Regions</option>
              {filteredStates.map(state => (
                <option key={state.id} value={state.id}>
                  {state.name}
                </option>
              ))}
            </select>
          </div>

          {/* Legend */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Blooming Status
            </label>
            <div className="flex gap-4 text-xs items-center mt-3">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 bg-primary rounded-full"></span>
                Blooming
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 bg-accent rounded-full"></span>
                Budding
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 bg-muted-foreground rounded-full"></span>
                Dormant
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <MapContainer
          center={mapCenter}
          zoom={mapZoom}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
          className="bg-background"
        >
          <ChangeView center={mapCenter} zoom={mapZoom} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          
          {filteredStates.map((state) => (
            <Marker
              key={state.id}
              position={[state.lat, state.lng]}
              icon={createFlowerIcon(state.currentStatus, state.flower)}
            >
              <Popup>
                <div className="min-w-[200px] bg-card text-card-foreground">
                  <h3 className="font-bold text-lg mb-2">{state.name}</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Flower:</span>
                      <span className="font-medium">{state.flower.charAt(0).toUpperCase() + state.flower.slice(1)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Season:</span>
                      <span className="font-medium">{state.bloomingSeason}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(state.currentStatus)}`}>
                        {state.currentStatus.charAt(0).toUpperCase() + state.currentStatus.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
