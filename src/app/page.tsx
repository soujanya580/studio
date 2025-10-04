
"use client"

import { useState } from 'react';
import dynamic from 'next/dynamic'
import { Header } from "@/components/layout/header";
import { Sidebar, SidebarProvider, SidebarInset, SidebarTrigger, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Map, LayoutDashboard, ShieldAlert, BarChart3 } from 'lucide-react';
import AICharts from '@/components/bloom-watch/ai-charts';
import AnomalyDetection from '@/components/bloom-watch/anomaly-detection';
import ClimateImpact from '@/components/bloom-watch/climate-impact';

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
      case 'dashboard':
        return <AICharts />;
      case 'anomalies':
        return <AnomalyDetection />;
      case 'impact':
        return <ClimateImpact />;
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
                  <SidebarMenuButton onClick={() => setActiveView('map')} isActive={activeView === 'map'} tooltip="Map">
                    <Map />
                    <span>Map</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView('dashboard')} isActive={activeView === 'dashboard'} tooltip="Dashboard">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView('anomalies')} isActive={activeView === 'anomalies'} tooltip="Anomalies">
                    <ShieldAlert />
                    <span>Anomalies</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => setActiveView('impact')} isActive={activeView === 'impact'} tooltip="Climate Impact">
                    <BarChart3 />
                    <span>Climate Impact</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>
          <div className="flex-1 w-full h-full bg-background">
            {activeView === 'map' ? (
              renderContent()
            ) : (
              <SidebarInset className="flex-1 w-full h-full overflow-y-auto p-4 md:p-6">
                 {renderContent()}
              </SidebarInset>
            )}
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
