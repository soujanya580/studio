"use client";

import { useState, useMemo } from 'react';
import { APIProvider, Map, AdvancedMarker, InfoWindow } from '@vis.gl/react-google-maps';
import { Flower2, X } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_BLOOM_DATA, MOCK_YEARS } from '@/lib/mock-data';
import { TimelineSlider } from './timeline-slider';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type BloomDataPoint = (typeof MOCK_BLOOM_DATA)[0];

export function InteractiveMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [selectedYear, setSelectedYear] = useState(MOCK_YEARS[MOCK_YEARS.length - 1]);
  const [selectedMarker, setSelectedMarker] = useState<BloomDataPoint | null>(null);

  const filteredData = useMemo(() => {
    return MOCK_BLOOM_DATA.filter((d) => d.year === selectedYear);
  }, [selectedYear]);

  if (!apiKey) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Map Configuration Error</CardTitle>
          <CardDescription>
            The Google Maps API key is missing. Please add it to your environment variables to display the map.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm font-code p-4 bg-muted rounded-md">
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="YOUR_API_KEY_HERE"
          </p>
          <p className="text-sm mt-4">
            Note: The Google Maps Platform provides a generous free tier. You can get an API key from the Google Cloud Console.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="relative h-[65vh] w-full rounded-lg overflow-hidden border shadow-lg">
      <APIProvider apiKey={apiKey}>
        <Map
          mapId="bloomwatch-map"
          defaultCenter={{ lat: 20.5937, lng: 78.9629 }}
          defaultZoom={4}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapTypeId='satellite'
        >
          {filteredData.map((point) => (
            <AdvancedMarker
              key={point.id}
              position={{ lat: point.lat, lng: point.lng }}
              onClick={() => setSelectedMarker(point)}
            >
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
            </AdvancedMarker>
          ))}

          {selectedMarker && (
            <InfoWindow
              position={{ lat: selectedMarker.lat, lng: selectedMarker.lng }}
              onCloseClick={() => setSelectedMarker(null)}
              headerDisabled
            >
              <Card className="border-none shadow-none bg-transparent">
                  <CardHeader className="p-2">
                      <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-base font-headline">{selectedMarker.region}</CardTitle>
                            <CardDescription>Data from {selectedMarker.year}</CardDescription>
                          </div>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setSelectedMarker(null)}>
                              <X size={16}/>
                          </Button>
                      </div>
                  </CardHeader>
                  <CardContent className="p-2 pt-0">
                      <div className="text-sm">
                          <span className="font-semibold text-primary">Bloom Intensity: </span> 
                          {(selectedMarker.bloom_intensity * 100).toFixed(0)}%
                      </div>
                  </CardContent>
              </Card>
            </InfoWindow>
          )}
        </Map>
      </APIProvider>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-11/12 md:w-1/2 bg-background/70 backdrop-blur-md p-4 rounded-lg border shadow-2xl">
        <TimelineSlider
          years={MOCK_YEARS}
          value={selectedYear}
          onValueChange={setSelectedYear}
        />
      </div>
    </div>
  );
}
