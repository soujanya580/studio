
"use client";

import { useState, useMemo, useEffect, useRef } from 'react';
import { LocateFixed } from 'lucide-react';
import L from 'leaflet';
import ReactDOMServer from 'react-dom/server';

import { MOCK_BLOOM_DATA, MOCK_YEARS, LOCATIONS, type Location } from '@/lib/mock-data';
import { TimelineSlider } from './timeline-slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

type BloomDataPoint = (typeof MOCK_BLOOM_DATA)[0] & {type?: 'high' | 'normal' | 'early'};

const FlowerIcon = ({ className }: { className?: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor"
        className={className}
    >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
        <path d="M12 17.5c-3.03 0-5.5-2.47-5.5-5.5S8.97 6.5 12 6.5s5.5 2.47 5.5 5.5-2.47 5.5-5.5 5.5zm0-9c-1.93 0-3.5 1.57-3.5 3.5s1.57 3.5 3.5 3.5 3.5-1.57 3.5-3.5-1.57-3.5-3.5-3.5z"/>
        <path d="M12 5.5c-3.58 0-6.5 2.92-6.5 6.5s2.92 6.5 6.5 6.5 6.5-2.92 6.5-6.5S15.58 5.5 12 5.5zm0 11c-2.48 0-4.5-2.02-4.5-4.5s2.02-4.5 4.5-4.5 4.5 2.02 4.5 4.5-2.02 4.5-4.5 4.5z"/>
    </svg>
);

const createFlowerIcon = (point: BloomDataPoint) => {
  const intensity = point.bloom_intensity;
  let status: 'early' | 'normal' | 'high' = 'normal';
  if (intensity < 0.4) {
    status = 'early';
  } else if (intensity >= 0.7) {
    status = 'high';
  }
  point.type = status;

  const iconHtml = ReactDOMServer.renderToString(
    <div className="relative">
      <FlowerIcon
        className={cn('animate-bloom', {
          'animate-blink-early': status === 'early',
          'animate-blink-normal': status === 'normal',
          'animate-blink-high': status === 'high',
        })}
        style={{
            width: `${12 + intensity * 20}px`,
            height: `${12 + intensity * 20}px`,
        }}
      />
    </div>
  );

  return L.divIcon({
    html: iconHtml,
    className: 'bg-transparent border-none',
    iconSize: [24 + intensity * 20, 24 + intensity * 20],
    iconAnchor: [12 + intensity * 10, 12 + intensity * 10],
  });
};

type MapControllerProps = {
  location: Location | null;
  map: L.Map | null;
}

const MapController = ({ location, map }: MapControllerProps) => {
  useEffect(() => {
    if (location && map) {
      map.flyTo(location.center, location.zoom, {
        animate: true,
        duration: 1.5
      });
    }
  }, [location, map]);
  return null;
}

const MapLegend = () => {
    const legendItems = [
      { 
        color: 'hsl(var(--primary))', 
        label: 'High Intensity Bloom',
        description: "A vibrant explosion, the planet's peak applause."
      },
      { 
        color: 'hsl(330 90% 70%)', 
        label: 'Normal Intensity Bloom',
        description: 'The steady rhythm of the seasons, in full, reliable bloom.'
      },
      { 
        color: 'hsl(50 90% 60%)', 
        label: 'Early/Low Intensity Bloom',
        description: "A gentle whisper of color, the promise of what's to come."
       },
    ];
  
    return (
      <div className="absolute bottom-20 md:bottom-4 left-4 z-[500] bg-background/70 backdrop-blur-md p-4 rounded-lg border shadow-lg max-w-xs md:max-w-sm">
        <h4 className="font-headline text-base mb-3">Bloom Legend</h4>
        <div className="space-y-3">
          {legendItems.map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <div
                className="w-4 h-4 rounded-full mt-1 flex-shrink-0"
                style={{ backgroundColor: item.color, filter: `drop-shadow(0 0 4px ${item.color})` }}
              ></div>
              <div>
                <span className="font-bold text-sm text-foreground">{item.label}</span>
                <p className="text-xs text-muted-foreground italic">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
};

type InteractiveMapProps = {
  onLocationChange: (location: Location | null) => void;
};

export default function InteractiveMap({ onLocationChange }: InteractiveMapProps) {
  const [selectedYear, setSelectedYear] = useState(MOCK_YEARS[MOCK_YEARS.length - 1]);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [map, setMap] = useState<L.Map | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  
  const filteredData = useMemo(() => {
    return MOCK_BLOOM_DATA.filter((d) => d.year === selectedYear);
  }, [selectedYear]);

  useEffect(() => {
    const initializeMap = async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');

      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });
      
      if (mapRef.current && !map) {
        const leafletMap = L.map(mapRef.current, {
            center: [20,0],
            zoom: 2,
            scrollWheelZoom: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(leafletMap);
        
        setMap(leafletMap);
      }
    };
    initializeMap();

    return () => {
        map?.remove();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if(!map) return;

    // Clear existing markers
    map.eachLayer((layer) => {
        if (layer instanceof L.Marker) {
            map.removeLayer(layer);
        }
    });

    filteredData.forEach((point) => {
        const marker = L.marker([point.lat, point.lng], { icon: createFlowerIcon(point) }).addTo(map);
        marker.bindPopup(() => {
            const container = document.createElement('div');
            container.innerHTML = `
                <div class="bg-card text-card-foreground p-2 rounded-lg border-none shadow-none w-48">
                    <h3 class="font-headline text-base">${point.region}</h3>
                    <p class="text-xs text-muted-foreground">Data from ${point.year}</p>
                    <div class="text-sm mt-2">
                        <span class="font-semibold text-primary">Bloom Intensity: </span>
                        ${(point.bloom_intensity * 100).toFixed(0)}%
                    </div>
                </div>
            `;
            return container;
        });
    });

  }, [filteredData, map])


  const handleLocationChange = (locationId: string) => {
    const location = LOCATIONS.find(l => l.id === locationId) || null;
    setSelectedLocation(location);
    onLocationChange(location);
  }

  const handleRecenter = () => {
    const globalLocation = LOCATIONS.find(l => l.id === 'global') || null;
    setSelectedLocation(globalLocation);
    onLocationChange(globalLocation);
  }
  
  useEffect(() => {
    handleRecenter();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative h-full w-full">
      <div className="absolute top-4 right-4 z-[500] flex gap-2">
         <Select onValueChange={handleLocationChange} defaultValue="global">
          <SelectTrigger className="w-[180px] bg-background/70 backdrop-blur-md">
            <SelectValue placeholder="Select a location" />
          </SelectTrigger>
          <SelectContent>
            {LOCATIONS.map(loc => (
              <SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon" onClick={handleRecenter} className="bg-background/70 backdrop-blur-md">
          <LocateFixed className="h-4 w-4" />
        </Button>
      </div>

       <div
        ref={mapRef}
        className="h-full w-full rounded-lg overflow-hidden border shadow-lg z-10"
        >
        {map && <MapController location={selectedLocation} map={map} />}
        {map && <MapLegend />}
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-11/12 md:w-1/2 bg-background/70 backdrop-blur-md p-4 rounded-lg border shadow-2xl z-20">
        <TimelineSlider
          years={MOCK_YEARS}
          value={selectedYear}
          onValueChange={setSelectedYear}
        />
      </div>
    </div>
  );
}
