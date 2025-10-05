'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Map, 
  LineChart, 
  AlertTriangle, 
  Home,
  Flower,
  ChevronsLeft,
  ChevronsRight,
  FlaskConical,
  TrendingUp,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Flower Map', href: '/map', icon: Map },
  { name: 'Ecosystem Health', href: '/ecosystem-health', icon: LineChart },
  { name: 'Anomaly Detection', href: '/anomalies', icon: AlertTriangle },
  { name: 'Scenario Simulator', href: '/simulator', icon: FlaskConical },
  { name: 'Trend Analytics', href: '/analytics', icon: TrendingUp },
]

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (isCollapsed: boolean) => void;
}

export default function Sidebar({ isCollapsed, setIsCollapsed }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={cn(
      "bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border transition-all duration-300 fixed h-full",
      { "w-64": !isCollapsed, "w-20": isCollapsed }
    )}>
      {/* Header and Toggle */}
      <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
        <div className={cn("flex items-center space-x-3 transition-opacity duration-300", { "opacity-0": isCollapsed, "opacity-100": !isCollapsed })}>
          <Flower className="w-8 h-8 text-sidebar-primary" />
          <div className={cn({ "hidden": isCollapsed })}>
            <h1 className="text-xl font-bold font-headline whitespace-nowrap">BloomTracker</h1>
            <p className="text-muted-foreground text-sm whitespace-nowrap">Climate & Flowers</p>
          </div>
        </div>
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)} 
          className="p-2 rounded-lg hover:bg-sidebar-accent"
        >
          {isCollapsed ? <ChevronsRight className="w-6 h-6" /> : <ChevronsLeft className="w-6 h-6" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.name}
              href={item.href}
              prefetch={true}
              className={cn(
                "flex items-center space-x-3 py-3 rounded-lg transition-colors",
                {
                  "justify-center px-4": isCollapsed,
                  "px-4": !isCollapsed,
                  "bg-sidebar-accent text-sidebar-accent-foreground shadow-lg": isActive,
                  "text-sidebar-foreground hover:bg-sidebar-accent/50": !isActive,
                }
              )}
              title={isCollapsed ? item.name : undefined}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className={cn("font-medium", { "hidden": isCollapsed })}>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className={cn("p-4 border-t border-sidebar-border transition-opacity duration-300", { "opacity-0": isCollapsed, "opacity-100": !isCollapsed })}>
        <div className={cn("text-center text-muted-foreground text-sm", { "hidden": isCollapsed })}>
          <p>🌍 Real-time Monitoring</p>
          <p className="mt-1">🌸 Flower Bloom Tracker</p>
        </div>
      </div>
    </div>
  )
}
