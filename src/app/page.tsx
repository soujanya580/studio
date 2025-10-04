
"use client"

import { useState } from 'react';
import dynamic from 'next/dynamic'
import { Header } from "@/components/layout/header";
import { Sidebar, SidebarProvider, SidebarInset, SidebarTrigger, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Map, Bot, LayoutDashboard, BarChart } from 'lucide-react';
import { BloomPredictionChart } from '@/components/bloom-watch/bloom-prediction-chart';
import AICharts from '@/components/bloom-watch/ai-charts';
import { AnalysisDashboard } from '@/components/bloom-watch/analysis-dashboard';
import { cn } from '@/lib/utils';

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
      case 'prediction':
        return <div className="p-4 md:p-6"><BloomPredictionChart /></div>;
      case 'dashboard':
        return <div className="p-4 md:p-6"><AICharts /></div>;
      case 'analysis':
        return <div className="p-4 md:p-6"><AnalysisDashboard /></div>;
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
                  <SidebarMenuButton onClick={() => setActiveView('prediction')} isActive={activeView === 'prediction'} tooltip="AI Prediction">
                    <Bot />
                    <span>AI Prediction</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView('dashboard')} isActive={activeView === 'dashboard'} tooltip="Dashboard">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView('analysis')} isActive={activeView === 'analysis'} tooltip="AI Analysis">
                    <BarChart />
                    <span>AI Analysis</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>
          <SidebarInset className={cn(
            "flex-1 w-full bg-background",
            activeView === 'map' ? "h-full" : "h-full overflow-y-auto"
          )}>
             {renderContent()}
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
