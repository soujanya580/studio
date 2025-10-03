
"use client"

import { useState } from 'react';
import dynamic from 'next/dynamic'
import { Header } from "@/components/layout/header";
import type { Location } from '@/lib/mock-data';
import { HistoricalComparisonTool } from '@/components/bloom-watch/historical-comparison-tool';
import AICharts from '@/components/bloom-watch/ai-charts';

const InteractiveMap = dynamic(
  () => import('@/components/bloom-watch/interactive-map'),
  { 
    ssr: false,
    loading: () => <div className="h-full w-full rounded-lg border shadow-lg bg-card flex items-center justify-center"><p>Loading Map...</p></div>
  }
);


export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-1 p-4 md:p-6 overflow-hidden">
        <div className="max-w-full mx-auto h-full">
           <div className="mb-6">
            <h1 className="text-3xl font-bold text-primary font-headline">🌸 BloomWatch Dashboard</h1>
            <p className="text-muted-foreground">Monitoring global flowering phenology with AI-powered insights.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100%-68px)]">
            <div className="lg:col-span-2 h-full">
              <InteractiveMap onLocationChange={setSelectedLocation} />
            </div>

            <div className="space-y-6 overflow-y-auto max-h-full pr-2">
              <AICharts />
              <HistoricalComparisonTool selectedLocation={selectedLocation} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
