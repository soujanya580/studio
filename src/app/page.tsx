
"use client"

import { useState } from 'react';
import dynamic from 'next/dynamic'
import { Header } from "@/components/layout/header";
import { HistoricalComparisonTool } from '@/components/bloom-watch/historical-comparison-tool';
import { Sidebar, SidebarProvider, SidebarInset, SidebarTrigger, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Map, LineChart, Droplets, Bot } from 'lucide-react';
import { AnomalyDetectionChart } from '@/components/bloom-watch/anomaly-detection-chart';
import { GlobalTrendChart } from '@/components/bloom-watch/global-trend-chart';
import { ClimatePredictionChart } from '@/components/bloom-watch/climate-prediction-chart';

const InteractiveMap = dynamic(
  () => import('@/components/bloom-watch/interactive-map'),
  { 
    ssr: false,
    loading: () => <div className="h-full w-full rounded-lg border shadow-lg bg-card flex items-center justify-center"><p>Loading Map...</p></div>
  }
);


export default function Home() {
  const [activeView, setActiveView] = useState('map');

  const renderContent = () => {
    switch (activeView) {
      case 'map':
        return <InteractiveMap onLocationChange={() => {}} />;
      case 'analysis':
        return <div className="p-4 md:p-6"><HistoricalComparisonTool selectedLocation={null} /></div>;
      case 'trends':
        return <div className="p-4 md:p-6"><GlobalTrendChart /></div>;
      case 'climate':
        return <div className="p-4 md:p-6"><ClimatePredictionChart /></div>;
      case 'anomalies':
        return <div className="p-4 md:p-6"><AnomalyDetectionChart /></div>;
      default:
        return <InteractiveMap onLocationChange={() => {}} />;
    }
  }

  return (
    <SidebarProvider>
      <div className="flex flex-col h-screen">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar>
            <SidebarContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView('map')} isActive={activeView === 'map'} tooltip="Map View">
                    <Map />
                    <span>Interactive Map</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView('analysis')} isActive={activeView === 'analysis'} tooltip="AI Analysis">
                    <Bot />
                    <span>AI Analysis</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView('trends')} isActive={activeView === 'trends'} tooltip="Global Trends">
                    <LineChart />
                    <span>Global Trends</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView('climate')} isActive={activeView === 'climate'} tooltip="Climate Prediction">
                    <Droplets />
                    <span>Climate Prediction</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView('anomalies')} isActive={activeView === 'anomalies'} tooltip="Anomalies">
                    <LineChart />
                    <span>Anomalies</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>
          <SidebarInset className="flex-1 w-full h-full overflow-y-auto">
             {renderContent()}
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
