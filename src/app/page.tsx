
"use client"

import { useState } from 'react';
import dynamic from 'next/dynamic'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/layout/header";
import { TrendDashboard } from "@/components/bloom-watch/trend-dashboard";
import { ClimatePrediction } from "@/components/bloom-watch/climate-prediction";
import { AnomalyDetection } from "@/components/bloom-watch/anomaly-detection";
import type { Location } from '@/lib/mock-data';

const InteractiveMap = dynamic(
  () => import('@/components/bloom-watch/interactive-map'),
  { 
    ssr: false,
    loading: () => <div className="h-[65vh] w-full rounded-lg border shadow-lg bg-muted flex items-center justify-center"><p>Loading Map...</p></div>
  }
);


export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  return (
    <div className="flex flex-col h-screen">
      <Header selectedLocation={selectedLocation} />
      <main className="flex-1 p-4 md:p-6 overflow-auto">
        <Tabs defaultValue="map">
          <TabsList className="mb-4">
            <TabsTrigger value="map">Interactive Map</TabsTrigger>
            <TabsTrigger value="trends">Trend Analytics</TabsTrigger>
            <TabsTrigger value="climate">Climate Prediction</TabsTrigger>
            <TabsTrigger value="anomaly">Anomaly Detection</TabsTrigger>
          </TabsList>
          <TabsContent value="map">
            <InteractiveMap onLocationChange={setSelectedLocation} />
          </TabsContent>
          <TabsContent value="trends">
            <TrendDashboard />
          </TabsContent>
          <TabsContent value="climate">
            <ClimatePrediction />
          </TabsContent>
          <TabsContent value="anomaly">
            <AnomalyDetection />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
