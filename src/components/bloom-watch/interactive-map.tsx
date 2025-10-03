
"use client";

import { useState, useMemo, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Flower, LocateFixed } from 'lucide-react';
import L from 'leaflet';
import ReactDOMServer from 'react-dom/server';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_BLOOM_DATA, MOCK_YEARS, LOCATIONS, type Location } from '@/lib/mock-data';
import { TimelineSlider } from './timeline-slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

type BloomDataPoint = (typeof MOCK_BLOOM_DATA)[0];

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});


const createFlowerIcon = (point: BloomDataPoint) => {
  const intensity = point.bloom_intensity;
  let status: 'early' | 'normal' | 'high' = 'normal';
  if (intensity < 0.4) {
    status = 'early';
  } else if (intensity >= 0.7) {
    status = 'high';
  }

  const iconHtml = ReactDOMServer.renderToString(
    <div className="relative">
      <Flower
        className={cn('animate-bloom', {
          'animate-blink-early': status === 'early',
          'animate-blink-normal': status === 'normal',
          'animate-blink-high': status === 'high',
        })}
        size={12 + intensity * 20}
        strokeWidth={1.5}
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
}

const MapController = ({ location }: MapControllerProps) => {
  const map = useMap();
  useEffect(() => {
    if (location) {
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
        color: 'hsl(210 90% 60%)', 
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

  const filteredData = useMemo(() => {
    return MOCK_BLOOM_DATA.filter((d) => d.year === selectedYear);
  }, [selectedYear]);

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

       <MapContainer
        center={[20, 0]}
        zoom={2}
        className="h-full w-full rounded-lg overflow-hidden border shadow-lg z-10"
        scrollWheelZoom={true}
        >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController location={selectedLocation} />
        {filteredData.map((point) => (
          <Marker
            key={point.id}
            position={[point.lat, point.lng]}
            icon={createFlowerIcon(point)}
          >
            <Popup>
               <Card className="border-none shadow-none bg-transparent">
                  <CardHeader className="p-2">
                      <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-base font-headline">{point.region}</CardTitle>
                            <CardDescription>Data from {point.year}</CardDescription>
                          </div>
                      </div>
                  </CardHeader>
                  <CardContent className="p-2 pt-0">
                      <div className="text-sm">
                          <span className="font-semibold text-primary">Bloom Intensity: </span>
                          {(point.bloom_intensity * 100).toFixed(0)}%
                      </div>
                  </CardContent>
              </Card>
            </Popup>
          </Marker>
        ))}
        <MapLegend />
      </MapContainer>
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
