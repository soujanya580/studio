
'use client'

import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { getDayOfYear } from 'date-fns'
import { Slider } from "@/components/ui/slider"
import { MOCK_YEARS } from '@/lib/mock-data'

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const createFlowerIcon = (status: 'blooming' | 'dormant' | 'budding', flowerType: string, intensity?: 'High' | 'Normal' | 'Early') => {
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

const getBloomStatus = (season: { start: number, end: number } | 'Year-round', year: number): 'blooming' | 'budding' | 'dormant' => {
  if (season === 'Year-round') {
    return 'blooming';
  }

  const currentDay = getDayOfYear(new Date(year, new Date().getMonth(), new Date().getDate()));
  const buddingPeriod = 15;

  if (currentDay >= season.start && currentDay <= season.end) {
    return 'blooming';
  } else if (currentDay >= season.start - buddingPeriod && currentDay < season.start) {
    return 'budding';
  } else {
    return 'dormant';
  }
};


const locationsData = {
  countries: [
    {
      id: 'india',
      name: 'India',
      lat: 20.5937,
      lng: 78.9629,
      states: [
        { id: 'karnataka', name: 'Karnataka', lat: 15.3173, lng: 75.7139, flower: 'jasmine', bloomingSeason: { start: 75, end: 304 }, description: 'Fragrant jasmine flowers of the Mysore region.', bloomIntensity: 'High' as const },
        { id: 'bengaluru', name: 'Bengaluru', lat: 12.9716, lng: 77.5946, flower: 'marigold', bloomingSeason: 'Year-round' as const, description: 'Vibrant marigolds in Bengaluru gardens.', bloomIntensity: 'Normal' as const },
        { id: 'kashmir', name: 'Kashmir', lat: 34.0837, lng: 74.7973, flower: 'rose', bloomingSeason: { start: 121, end: 212 }, description: 'Roses in the valleys of Kashmir.', bloomIntensity: 'Normal' as const },
        { id: 'kerala', name: 'Kerala', lat: 10.8505, lng: 76.2711, flower: 'lotus', bloomingSeason: 'Year-round' as const, description: 'Lotus flowers in Kerala\'s backwaters.', bloomIntensity: 'High' as const },
        { id: 'rajasthan', name: 'Rajasthan', lat: 27.0238, lng: 74.2179, flower: 'rose', bloomingSeason: { start: 305, end: 59 }, description: 'Rose gardens of Rajasthan.', bloomIntensity: 'Normal' as const },
        { id: 'tamilnadu', name: 'Tamil Nadu', lat: 11.1271, lng: 78.6569, flower: 'jasmine', bloomingSeason: 'Year-round' as const, description: 'Famous Madurai jasmine flowers.', bloomIntensity: 'High' as const },
      ]
    },
    {
      id: 'japan',
      name: 'Japan',
      lat: 36.2048,
      lng: 138.2529,
      states: [
        { id: 'tokyo', name: 'Tokyo', lat: 35.6762, lng: 139.6503, flower: 'cherry', bloomingSeason: { start: 75, end: 105 }, description: 'Cherry blossoms in Tokyo parks.', bloomIntensity: 'Normal' as const },
        { id: 'kyoto', name: 'Kyoto', lat: 35.0116, lng: 135.7681, flower: 'cherry', bloomingSeason: { start: 80, end: 100 }, description: 'Cherry blossoms at historic temples.', bloomIntensity: 'High' as const },
      ]
    },
    {
      id: 'netherlands',
      name: 'Netherlands',
      lat: 52.1326,
      lng: 5.2913,
      states: [
        { id: 'amsterdam', name: 'Amsterdam', lat: 52.3676, lng: 4.9041, flower: 'tulip', bloomingSeason: { start: 91, end: 135 }, description: 'Vibrant tulip fields.', bloomIntensity: 'High' as const },
      ]
    },
    {
      id: 'usa',
      name: 'United States',
      lat: 37.0902,
      lng: -95.7129,
      states: [
        { id: 'california', name: 'California', lat: 36.7783, lng: -119.4179, flower: 'sunflower', bloomingSeason: { start: 182, end: 243 }, description: 'Sunflower fields of California.', bloomIntensity: 'Normal' as const },
        { id: 'hawaii', name: 'Hawaii', lat: 19.8968, lng: -155.5828, flower: 'hibiscus', bloomingSeason: 'Year-round' as const, description: 'Year-round hibiscus blooms.', bloomIntensity: 'High' as const },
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
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [bloomData, setBloomData] = useState<any[]>([])
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsClient(true)
  }, [])
  
  useEffect(() => {
    const fetchBloomData = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/bloom-data?year=${selectedYear}`);
        const data = await res.json();
        setBloomData(data);
      } catch (error) {
        console.error("Failed to fetch bloom data for year:", selectedYear, error);
        setBloomData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBloomData();
  }, [selectedYear]);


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
    
    const startMonth = new Date(0, 0, season.start).toLocaleString('default', { month: 'long' });
    const endMonth = new Date(0, 0, season.end).toLocaleString('default', { month: 'long' });
    
    if (startMonth === endMonth) {
      return startMonth;
    }
    
    if (season.start > season.end) {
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

  const allKnownStates = locationsData.countries.flatMap(c => c.states);

  const displayedData = allKnownStates
    .filter(state => {
        const countryMatch = selectedCountry === 'all' || locationsData.countries.find(c => c.id === selectedCountry)?.states.some(s => s.id === state.id);
        const stateMatch = selectedState === 'all' || selectedState === state.id;
        return countryMatch && stateMatch;
    })
    .map(state => {
      // Find the corresponding data from the API for that year if it exists
      const yearData = bloomData.find(d => d.region.includes(state.name));
      const currentStatus = getBloomStatus(state.bloomingSeason, selectedYear);
      return {
        ...state,
        lat: yearData?.lat || state.lat,
        lng: yearData?.lng || state.lng,
        bloom_intensity: yearData?.bloom_intensity,
        currentStatus: currentStatus,
      };
    });

  const yearIndex = MOCK_YEARS.indexOf(selectedYear);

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
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Country & State Selectors */}
          <div className="flex gap-4">
             <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Country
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
               <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Region
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="w-full p-2 bg-background border border-input rounded-md focus:ring-2 focus:ring-ring"
                  disabled={selectedCountry === 'all'}
                >
                  <option value="all">All Regions</option>
                  {getFilteredStates().map(state => (
                    <option key={state.id} value={state.id}>
                      {state.name}
                    </option>
                  ))}
                </select>
              </div>
          </div>
          

          {/* Year Slider */}
          <div className="lg:col-span-2">
            <label htmlFor="year-slider" className="block text-sm font-medium text-foreground mb-2">
              Timeline: <span className="font-bold text-primary">{selectedYear}</span>
            </label>
            <div className="flex items-center gap-4">
                <span className="text-xs text-muted-foreground">{MOCK_YEARS[0]}</span>
                <Slider
                    id="year-slider"
                    min={0}
                    max={MOCK_YEARS.length - 1}
                    step={1}
                    value={[yearIndex]}
                    onValueChange={(value) => setSelectedYear(MOCK_YEARS[value[0]])}
                    className="w-full"
                />
                <span className="text-xs text-muted-foreground">{MOCK_YEARS[MOCK_YEARS.length - 1]}</span>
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
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          
          {displayedData.map((state) => (
            <Marker
              key={state.id}
              position={[state.lat, state.lng]}
              icon={createFlowerIcon(state.currentStatus, state.flower, state.bloomIntensity)}
            >
              <Popup>
                <div className="min-w-[250px]">
                  <h3 className="font-bold text-lg mb-2 text-primary">{state.name} ({selectedYear})</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Flower Type:</span>
                      <span className="font-medium capitalize">{state.flower}</span>
                    </div>
                     <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Bloom Intensity:</span>
                      <span className="font-medium">{state.bloom_intensity ? state.bloom_intensity.toFixed(2) : 'N/A'}</span>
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
    </div>
  )
}
