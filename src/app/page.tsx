'use client';

import { useState } from 'react';
import {
  AppWindow,
  Globe,
  Thermometer,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

import InteractiveMap from '@/components/bloom-watch/interactive-map';
import AnalysisDashboard from '@/components/bloom-watch/analysis-dashboard';
import AnomalyDetection from '@/components/bloom-watch/anomaly-detection';
import ClimateImpact from '@/components/bloom-watch/climate-impact';

type View = 'map' | 'dashboard' | 'anomalies' | 'climate';

export default function Home() {
  const [activeView, setActiveView] = useState<View>('map');

  const renderContent = () => {
    switch (activeView) {
      case 'map':
        return <InteractiveMap />;
      case 'dashboard':
        return <AnalysisDashboard />;
      case 'anomalies':
        return <AnomalyDetection />;
      case 'climate':
        return <ClimateImpact />;
      default:
        return <InteractiveMap />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-background text-foreground">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main
        className={cn('flex-1 flex flex-col transition-all duration-300 ease-in-out', {
          'h-screen': activeView === 'map',
          'h-screen overflow-y-auto': activeView !== 'map'
        })}
      >
        <div className={cn("flex-1", activeView !== 'map' && "p-4 sm:p-6 lg:p-8")}>
            {renderContent()}
        </div>
      </main>
    </div>
  );
}

function Sidebar({
  activeView,
  setActiveView,
}: {
  activeView: View;
  setActiveView: (view: View) => void;
}) {
  const navItems = [
    { id: 'map', icon: Globe, label: 'Map' },
    { id: 'dashboard', icon: AppWindow, label: 'Dashboard' },
    { id: 'anomalies', icon: Zap, label: 'Anomalies' },
    { id: 'climate', icon: Thermometer, label: 'Climate Impact' },
  ] as const;

  return (
    <aside className="flex h-full flex-col border-r bg-card p-2 sm:p-4">
       <div className="mb-4 p-2 hidden sm:block">
        <h1 className="text-2xl font-headline text-primary">BloomWatch</h1>
      </div>
      <nav className="flex flex-col items-center gap-4">
        <TooltipProvider>
          {navItems.map(item => (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>
                <Button
                  variant={activeView === item.id ? 'secondary' : 'ghost'}
                  size="icon"
                  className="h-12 w-12 rounded-lg"
                  onClick={() => setActiveView(item.id)}
                >
                  <item.icon className="h-6 w-6" />
                  <span className="sr-only">{item.label}</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </nav>
    </aside>
  );
}
