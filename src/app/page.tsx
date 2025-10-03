
"use client"

import { useState } from 'react';
import dynamic from 'next/dynamic'
import { Header } from "@/components/layout/header";
import { TrendDashboard } from "@/components/bloom-watch/trend-dashboard";
import { ClimatePrediction } from "@/components/bloom-watch/climate-prediction";
import { AnomalyDetection } from "@/components/bloom-watch/anomaly-detection";
import type { Location } from '@/lib/mock-data';
import { HistoricalComparisonTool } from '@/components/bloom-watch/historical-comparison-tool';

const InteractiveMap = dynamic(
  () => import('@/components/bloom-watch/interactive-map'),
  { 
    ssr: false,
    loading: () => <div className="h-full w-full rounded-lg border shadow-lg bg-muted flex items-center justify-center"><p>Loading Map...</p></div>
  }
);


export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-1 p-4 md:p-6 overflow-auto">
        <div className="max-w-7xl mx-auto">
           <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary font-headline">🌸 BloomWatch Dashboard</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-[80vh]">
              <InteractiveMap onLocationChange={setSelectedLocation} />
            </div>

            <div className="space-y-6 overflow-y-auto max-h-[80vh] pr-2">
              <TrendDashboard />
              <ClimatePrediction />
              <AnomalyDetection />
              <HistoricalComparisonTool selectedLocation={selectedLocation} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
