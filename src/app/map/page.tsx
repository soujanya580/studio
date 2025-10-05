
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
    const flowerEmojis: { [key: string]: string } = {
        rose: '🌹',
        tulip: '🌷',
        sunflower: '🌻',
        cherry: '🌸',
        lotus: '💮',
        lavender: '🌸', // Using flower blossom instead of heart
        jasmine: '🌼',
        marigold: '🏵️',
        champa: '🌼',
        jacaranda: '🌸',
        fynbos: '🌿',
        peony: '🌸',
        hibiscus: '🌺',
        lily: '💮',
        orchid: '🌸',
        bougainvillea: '🌺',
        plumeria: '🌼',
        dahlia: '🌸',
        zinnia: '🌸',
        saffron: '🏵️',
        azalea: '🌸',
        iris: '💮',
        daffodil: '🌷',
        hyacinth: '💐',
        poppy: '🌹',
        protea: '🏵️',
        'kangaroo-paw': '🐾',
        gulmohar: '🌺',
        shiuli: '🌼',
        maple: '🍁',
        wattle: '🌼',
        chrysanthemum: '🏵️',
        default: '🌸'
    };

    let emoji = flowerEmojis[flowerType.toLowerCase().replace(/ /g, '-')] || flowerEmojis.default;
    
    if (status === 'dormant') {
      return new L.DivIcon({
        html: `<div>${emoji}</div>`,
        className: 'flower-marker',
        iconSize: [24, 24],
      });
    }

    return new L.DivIcon({
        html: `<div class="${animationClass}">${emoji}</div>`,
        className: 'flower-marker',
        iconSize: [24, 24],
    });
}

const seasons = {
    spring: { start: 80, end: 171 },   // Mar 21 - Jun 20
    summer: { start: 172, end: 263 }, // Jun 21 - Sep 22
    autumn: { start: 264, end: 354 }, // Sep 23 - Dec 21
    winter: { start: 355, end: 79 },   // Dec 22 - Mar 20
};

const getBloomStatus = (season: { start: number, end: number } | 'Year-round', year: number, selectedSeason: string): 'blooming' | 'budding' | 'dormant' => {
  const buddingPeriod = 15;

  if (selectedSeason === 'all') {
    const today = new Date();
    // Important: Use the selected year from the slider for an accurate day calculation
    const currentDay = getDayOfYear(new Date(year, today.getMonth(), today.getDate()));
    if (season === 'Year-round') {
      return 'blooming';
    }
    if (currentDay >= season.start && currentDay <= season.end) {
      return 'blooming';
    } else if (currentDay >= season.start - buddingPeriod && currentDay < season.start) {
      return 'budding';
    }
  } else {
    const seasonRange = seasons[selectedSeason as keyof typeof seasons];
    if (seasonRange) {
        if (season === 'Year-round') {
            return 'blooming';
        }
        // Check for overlap between flower season and selected season
        const flowerStart = season.start;
        const flowerEnd = season.end;
        const seasonStart = seasonRange.start;
        const seasonEnd = seasonRange.end;

        // Handle winter case where season wraps around the year
        if (seasonStart > seasonEnd) { // e.g., winter starts day 355, ends day 79
            if ((flowerStart >= seasonStart && flowerStart <= 365) || (flowerStart >= 1 && flowerStart <= seasonEnd)) {
                return 'blooming';
            }
        } else {
            if (flowerStart <= seasonEnd && flowerEnd >= seasonStart) {
                return 'blooming';
            }
        }
    }
  }
  
  return 'dormant';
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
  const [selectedSeason, setSelectedSeason] = useState('all');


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
      case 'dormant': return 'Resting Season 🌹'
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
    .flatMap((state, stateIndex) => {
        const yearData = bloomData.find(d => d.region.includes(state.name));
        const flowersInState = state.flowers.length;

        return state.flowers.map((flower, flowerIndex) => {
            const currentStatus = getBloomStatus(flower.bloomingSeason, selectedYear, selectedSeason);
            
            // Spiral positioning logic
            const angle = (flowerIndex / flowersInState) * 2 * Math.PI;
            const radius = 0.05 + Math.sqrt(flowerIndex) * 0.03; // Adjust radius for spacing
            const latOffset = radius * Math.cos(angle);
            const lngOffset = radius * Math.sin(angle);

            return {
                ...state,
                id: `${state.id}-${flower.name}`,
                flower: flower.name,
                bloomingSeason: flower.bloomingSeason,
                description: flower.description,
                lat: state.lat + latOffset,
                lng: state.lng + lngOffset,
                bloom_intensity: yearData?.bloom_intensity,
                currentStatus: currentStatus,
            };
        });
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
          
           {/* Season Selector */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Blooming Season
              </label>
              <select
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value)}
                className="w-full p-2 bg-background border border-input rounded-md focus:ring-2 focus:ring-ring"
              >
                <option value="all">Current Time</option>
                <option value="spring">Spring</option>
                <option value="summer">Summer</option>
                <option value="autumn">Autumn</option>
                <option value="winter">Winter</option>
              </select>
            </div>

          {/* Year Slider */}
          <div className="">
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
                    disabled={selectedSeason !== 'all'}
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
