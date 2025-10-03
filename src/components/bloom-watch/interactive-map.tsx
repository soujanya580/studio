"use client";

import { useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Flower2 } from 'lucide-react';
import L from 'leaflet';
import ReactDOMServer from 'react-dom/server';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_BLOOM_DATA, MOCK_YEARS } from '@/lib/mock-data';
import { TimelineSlider } from './timeline-slider';
import { Button } from '@/components/ui/button';

type BloomDataPoint = (typeof MOCK_BLOOM_DATA)[0];

// This is required to make leaflet's default icons work correctly with webpack.
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});


const createFlowerIcon = (point: BloomDataPoint) => {
  const iconHtml = ReactDOMServer.renderToString(
    <div
      className="relative animate-bloom"
      style={{ animationDelay: `${Math.random() * 0.5}s` }}
    >
      <Flower2
        className="text-white transition-all duration-300"
        size={12 + point.bloom_intensity * 20}
        style={{
          color: `hsl(33, 100%, ${60 + point.bloom_intensity * 30}%)`,
          filter: `drop-shadow(0 0 5px hsl(33 100% 50%))`,
        }}
        strokeWidth={1.5}
      />
    </div>
  );

  return L.divIcon({
    html: iconHtml,
    className: 'bg-transparent border-none',
    iconSize: [24 + point.bloom_intensity * 20, 24 + point.bloom_intensity * 20],
    iconAnchor: [12 + point.bloom_intensity * 10, 12 + point.bloom_intensity * 10],
  });
};


export function InteractiveMap() {
  const [selectedYear, setSelectedYear] = useState(MOCK_YEARS[MOCK_YEARS.length - 1]);
  
  const filteredData = useMemo(() => {
    return MOCK_BLOOM_DATA.filter((d) => d.year === selectedYear);
  }, [selectedYear]);

  return (
    <div className="relative h-[65vh] w-full rounded-lg overflow-hidden border shadow-lg">
       <MapContainer 
        center={[20.5937, 78.9629]} 
        zoom={4} 
        className="h-full w-full"
        scrollWheelZoom={true}
        >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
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
      </MapContainer>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-11/12 md:w-1/2 bg-background/70 backdrop-blur-md p-4 rounded-lg border shadow-2xl z-[1000]">
        <TimelineSlider
          years={MOCK_YEARS}
          value={selectedYear}
          onValueChange={setSelectedYear}
        />
      </div>
    </div>
  );
}
