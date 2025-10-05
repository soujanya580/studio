
'use client'

import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { getDayOfYear } from 'date-fns'
import { Slider } from "@/components/ui/slider"
import { MOCK_YEARS, locationsData } from '@/lib/mock-data'

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const createFlowerIcon = (status: 'blooming' | 'dormant' | 'budding', flowerType: string) => {
    const animationClass = status === 'blooming' ? 'blinking-flower' : '';

    const svgs: { [key: string]: string } = {
        rose: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><path d="M50 10c-15 15-30 20-30 40 0 20 20 40 30 20 10-20 30 0 30-20 0-20-15-25-30-40z" fill="#ff4d4d"/><path d="M50 30c-10 10-20 15-20 30 0 15 15 30 20 10 5-20 20-5 20-10 0-15-10-20-20-30z" fill="#ff1a1a"/></svg>`,
        tulip: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><path d="M30 10 Q50 30 70 10 L 90 90 H 10 L 30 10" fill="#ff751a"/><path d="M50 20 Q 60 40 70 20 L 80 90 H 20 L 50 20" fill="#ffc266"/></svg>`,
        sunflower: `<svg xmlns="http://www.w3org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><circle cx="50" cy="50" r="20" fill="#663300"/><path d="M50 0 L 60 30 H 40 Z" fill="#ffdb4d" transform-origin="50 50" transform="rotate(0)"/><path d="M50 0 L 60 30 H 40 Z" fill="#ffdb4d" transform-origin="50 50" transform="rotate(45)"/><path d="M50 0 L 60 30 H 40 Z" fill="#ffdb4d" transform-origin="50 50" transform="rotate(90)"/><path d="M50 0 L 60 30 H 40 Z" fill="#ffdb4d" transform-origin="50 50" transform="rotate(135)"/><path d="M50 0 L 60 30 H 40 Z" fill="#ffdb4d" transform-origin="50 50" transform="rotate(180)"/><path d="M50 0 L 60 30 H 40 Z" fill="#ffdb4d" transform-origin="50 50" transform="rotate(225)"/><path d="M50 0 L 60 30 H 40 Z" fill="#ffdb4d" transform-origin="50 50" transform="rotate(270)"/><path d="M50 0 L 60 30 H 40 Z" fill="#ffdb4d" transform-origin="50 50" transform="rotate(315)"/></svg>`,
        cherry: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><path d="M50 10 C 40 20, 20 20, 10 50 S 20 80, 50 90 S 80 80, 90 50 S 60 20, 50 10" fill="#ffb3b3"/><circle cx="50" cy="50" r="10" fill="#fff"/></svg>`,
        lotus: `<svg xmlns="http://www.w3org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><path d="M50 20 C 30 40, 20 70, 50 90 C 80 70, 70 40, 50 20" fill="#ff99ff"/><path d="M20 50 C 40 60, 60 60, 80 50" fill="#ffccff"/></svg>`,
        lavender: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><rect x="48" y="20" width="4" height="70" fill="#9966cc"/><circle cx="50" cy="20" r="5" fill="#c299ff"/><circle cx="55" cy="30" r="5" fill="#c299ff"/><circle cx="45" cy="40" r="5" fill="#c299ff"/><circle cx="55" cy="50" r="5" fill="#c299ff"/><circle cx="45" cy="60" r="5" fill="#c299ff"/></svg>`,
        jasmine: `<svg xmlns="http://www.w3org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><path d="M50 10 L 60 40 L 90 50 L 60 60 L 50 90 L 40 60 L 10 50 L 40 40 Z" fill="#ffffff" stroke="#e6e6e6" stroke-width="2"/><circle cx="50" cy="50" r="8" fill="#ffff99"/></svg>`,
        marigold: `<svg xmlns="http://www.w3org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><circle cx="50" cy="50" r="40" fill="#ff9900"/><circle cx="50" cy="50" r="30" fill="#ffbf00"/><circle cx="50" cy="50" r="20" fill="#ffdd66"/></svg>`,
        champa: `<svg xmlns="http://www.w3org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><path d="M50 10 C 20 40, 20 70, 50 90 C 80 70, 80 40, 50 10" fill="#fff2e6"/><path d="M50 50 C 40 55, 30 60, 50 70 C 70 60, 60 55, 50 50" fill="#ffe0b3"/></svg>`,
        jacaranda: `<svg xmlns="http://www.w3org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><path d="M50 10 C 30 30, 20 60, 50 90 C 80 60, 70 30, 50 10" fill="#b366ff"/><path d="M50 10 C 40 25, 30 40, 50 60 C 70 40, 60 25, 50 10" fill="#d9b3ff"/></svg>`,
        fynbos: `<svg xmlns="http://www.w3org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><path d="M50 90 L 50 10" stroke="#cc9900" stroke-width="4"/><path d="M50 20 L 70 30" stroke="#cc9900" stroke-width="3"/><path d="M50 35 L 30 45" stroke="#cc9900" stroke-width="3"/><path d="M50 50 L 70 60" stroke="#cc9900" stroke-width="3"/></svg>`,
        peony: `<svg xmlns="http://www.w3org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><circle cx="50" cy="50" r="40" fill="#ffb3de"/><circle cx="50" cy="50" r="30" fill="#ffcce7"/><circle cx="50" cy="50" r="20" fill="#ffe6f3"/></svg>`,
        hibiscus: `<svg xmlns="http://www.w3org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><path d="M50 10 C 20 30, 10 60, 50 90 C 90 60, 80 30, 50 10" fill="#ff3333"/><rect x="48" y="0" width="4" height="50" fill="#ff9933"/><circle cx="50" cy="50" r="10" fill="#ffff00"/></svg>`,
        default: `<svg xmlns="http://www.w3org/2000/svg" viewBox="0 0 100 100" class="${animationClass}"><circle cx="50" cy="50" r="30" fill="#ffffcc"/><circle cx="50" cy="50" r="15" fill="#ffcc00"/></svg>`
    };

    return new L.DivIcon({
        html: `<div style="width: 32px; height: 32px;">${svgs[flowerType] || svgs.default}</div>`,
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

const ChangeView = ({ center, zoom }: { center: [number, number]; zoom: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
};


export default function FlowerMap() {
  const [isClient, setIsClient] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState<string>('all')
  const [selectedState, setSelectedState] = useState<string>('all')
  const [mapCenter, setMapCenter] = useState<[number, number]>([20, 0])
  const [mapZoom, setMapZoom] = useState(2)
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
        setMapZoom(country.zoom)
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

  const getStatusText = (status: string, intensity?: number) => {
    let bloomIntensityText = 'Normal';
    if (intensity && intensity > 0.8) bloomIntensityText = "High";
    
    switch (status) {
      case 'blooming': return `${bloomIntensityText} Bloom 🌸`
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
              icon={createFlowerIcon(state.currentStatus, state.flower)}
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
                        {getStatusText(state.currentStatus, state.bloom_intensity)}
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
