'use client'

import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { getDayOfYear } from 'date-fns'

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Flower icons with different colors based on blooming status
const createFlowerIcon = (status: 'blooming' | 'dormant' | 'budding', flowerType: string, intensity?: 'High' | 'Normal' | 'Early') => {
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
    lotus: '🌺',
    hibiscus: '🌺',
    lavender: '💜',
    jasmine: '🌼',
    marigold: '🌼',
    champa: '🟡',
    default: '🌼'
  };

  const animationClass = status === 'blooming' 
    ? (intensity === 'High' ? 'animate-blink-high' : intensity === 'Normal' ? 'animate-blink-normal' : 'animate-blink-early')
    : status === 'budding' ? 'animate-blink-early' : '';


  return new L.DivIcon({
    html: `
        <div class="relative flex items-center justify-center">
          <div 
            class="absolute ${animationClass}"
            style="font-size: 32px;"
          >
            ${emojis[flowerType as keyof typeof emojis] || emojis.default}
          </div>
        </div>
      `,
    className: 'flower-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });
}

// Function to get current bloom status
const getBloomStatus = (season: { start: number, end: number } | 'Year-round'): 'blooming' | 'budding' | 'dormant' => {
  if (season === 'Year-round') {
    return 'blooming';
  }

  const currentDay = getDayOfYear(new Date());
  const buddingPeriod = 15; // Days before peak bloom is considered 'budding'

  if (currentDay >= season.start && currentDay <= season.end) {
    return 'blooming';
  } else if (currentDay >= season.start - buddingPeriod && currentDay < season.start) {
    return 'budding';
  } else {
    return 'dormant';
  }
};


// Sample data for different locations
const locationsData = {
  countries: [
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
          flower: 'jasmine',
          bloomingSeason: { start: 75, end: 304 }, // March to October
          description: 'Karnataka is famous for its fragrant jasmine flowers, especially in the Mysore region',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'High' as const,
        },
        {
          id: 'bengaluru',
          name: 'Bengaluru',
          lat: 12.9716,
          lng: 77.5946,
          flower: 'marigold',
          bloomingSeason: 'Year-round' as const,
          description: 'Bengaluru gardens feature vibrant marigolds throughout the year',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'Normal' as const,
        },
        {
          id: 'kashmir',
          name: 'Kashmir',
          lat: 34.0837,
          lng: 74.7973,
          flower: 'rose',
          bloomingSeason: { start: 121, end: 212 }, // May to July
          description: 'Roses beginning to bloom in the beautiful valleys of Kashmir',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'Normal' as const,
        },
        {
          id: 'kerala',
          name: 'Kerala',
          lat: 10.8505,
          lng: 76.2711,
          flower: 'lotus',
          bloomingSeason: 'Year-round' as const,
          description: 'Lotus flowers blooming in Kerala\'s backwaters and temples',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'High' as const,
        },
        {
          id: 'rajasthan',
          name: 'Rajasthan',
          lat: 27.0238,
          lng: 74.2179,
          flower: 'rose',
          bloomingSeason: { start: 305, end: 59 }, // November to February
          description: 'Rose gardens resting during the summer heat',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'Normal' as const,
        },
        {
          id: 'tamilnadu',
          name: 'Tamil Nadu',
          lat: 11.1271,
          lng: 78.6569,
          flower: 'jasmine',
          bloomingSeason: 'Year-round' as const,
          description: 'Famous for Madurai jasmine flowers used in traditional ceremonies',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'High' as const,
        }
      ]
    },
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
          bloomingSeason: { start: 75, end: 105 }, // March to April
          description: 'Cherry blossoms preparing to bloom in Tokyo parks',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'Normal' as const,
        },
        {
          id: 'kyoto',
          name: 'Kyoto',
          lat: 35.0116,
          lng: 135.7681,
          flower: 'cherry',
          bloomingSeason: { start: 80, end: 100 }, // Late March to Early April
          description: 'Cherry blossoms in full bloom at historic temples',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'High' as const,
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
          bloomingSeason: { start: 91, end: 135 }, // April to May
          description: 'Tulip fields in vibrant colors around Amsterdam',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'High' as const,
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
          bloomingSeason: { start: 182, end: 243 }, // July to August
          description: 'Sunflower fields preparing for summer bloom',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'Normal' as const,
        },
        {
          id: 'hawaii',
          name: 'Hawaii',
          lat: 19.8968,
          lng: -155.5828,
          flower: 'hibiscus',
          bloomingSeason: 'Year-round' as const,
          description: 'Hibiscus flowers always in bloom',
          currentStatus: 'blooming' as const,
          bloomIntensity: 'High' as const,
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


export default function FlowerMap() {
  const [isClient, setIsClient] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState<string>('india')
  const [selectedState, setSelectedState] = useState<string>('all')
  const [mapCenter, setMapCenter] = useState<[number, number]>([20, 78])
  const [mapZoom, setMapZoom] = useState(4)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleCountryChange = (countryId: string) => {
    setSelectedCountry(countryId)
    setSelectedState('all')
    
    if (countryId === 'all') {
      setMapCenter([20, 0])
      setMapZoom(2)
    } else {
      const country = locationsData.countries.find(c => c.id === countryId)
      if (country) {
        setMapCenter([country.lat, country.lng])
        setMapZoom(4)
      }
    }
  }

  const handleStateChange = (stateId: string) => {
    setSelectedState(stateId)
    
    if (stateId !== 'all') {
      const state = locationsData.countries
        .flatMap(country => country.states)
        .find(s => s.id === stateId)
      if (state) {
        setMapCenter([state.lat, state.lng])
        setMapZoom(8)
      }
    }
  }

  const getFilteredStates = () => {
    if (selectedCountry === 'all') {
      return locationsData.countries.flatMap(country => country.states)
    }
    return locationsData.countries.find(c => c.id === selectedCountry)?.states || []
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'blooming': return 'bg-primary/20 text-primary-foreground border-primary/50'
      case 'budding': return 'bg-accent/20 text-accent-foreground border-accent/50'
      case 'dormant': return 'bg-muted/20 text-muted-foreground border-muted/50'
      default: return 'bg-secondary/20 text-secondary-foreground border-secondary/50'
    }
  }

  const getStatusText = (status: string, intensity?: string) => {
    switch (status) {
      case 'blooming': return intensity ? `${intensity} Bloom 🌸` : 'In Full Bloom 🌸'
      case 'budding': return 'Starting to Bloom 🌱'
      case 'dormant': return 'Resting Season 🍂'
      default: return 'Unknown Status'
    }
  }

  const getSeasonText = (season: { start: number, end: number } | 'Year-round'): string => {
    if (season === 'Year-round') return 'Year-round';
    
    const
 
startMonth = new
 
Date(0, 0, season.start).toLocaleString('default', { month: 'long' });
    const
 
endMonth = new
 
Date(0, 0, season.end).toLocaleString('default', { month: 'long' });
    
    if (startMonth === endMonth) {
      return startMonth;
    }
    
    if (season.start > season.end) { // Season crosses new year
      return `${startMonth} - ${endMonth}`;
    }

    return `${startMonth} - ${endMonth}`;
  };

  if (!isClient) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading flower map...</p>
        </div>
      </div>
    )
  }

  const filteredStates = getFilteredStates().map(state => ({
    ...state,
    currentStatus: state.currentStatus || getBloomStatus(state.bloomingSeason)
  }));
  const displayedStates = selectedState === 'all' ? filteredStates : filteredStates.filter(s => s.id === selectedState);


  return (
    <div className="h-full w-full flex flex-col">
      {/* Header */}
      <div className="bg-card p-4 shadow-lg z-[1000] border-b border-border">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-foreground font-headline">🌺 Global Flower Bloom Map</h1>
          <p className="text-muted-foreground">Track flower blooming seasons around the world</p>
        </div>
      </div>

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
              {getFilteredStates().map(state => (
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
            <div className="flex flex-wrap gap-3 text-sm items-center mt-3">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 bg-primary rounded-full"></span>
                In Bloom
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
          
          {displayedStates.map((state) => (
            <Marker
              key={state.id}
              position={[state.lat, state.lng]}
              icon={createFlowerIcon(state.currentStatus, state.flower, state.bloomIntensity)}
            >
              <Popup>
                <div className="min-w-[250px]">
                  <h3 className="font-bold text-lg mb-2 text-primary">{state.name}</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Flower Type:</span>
                      <span className="font-medium capitalize">{state.flower}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Blooming Season:</span>
                      <span className="font-medium text-right">{getSeasonText(state.bloomingSeason)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Current Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(state.currentStatus)}`}>
                        {getStatusText(state.currentStatus, state.bloomIntensity)}
                      </span>
                    </div>
                    <div className="mt-3 p-2 bg-secondary rounded">
                      <p className="text-sm text-muted-foreground">{state.description}</p>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Info Panel */}
      <div className="bg-card border-t border-border p-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <strong>🌍 Total Locations:</strong> {filteredStates.length} flower spots
            </div>
            <div>
              <strong>🌸 Currently Blooming:</strong> {filteredStates.filter(s => s.currentStatus === 'blooming').length} locations
            </div>
            <div>
              <strong>🇮🇳 India Focus:</strong> Karnataka & Bengaluru added with local flowers
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
