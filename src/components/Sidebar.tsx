'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Map, 
  BarChart3, 
  AlertTriangle, 
  Home,
  Flower
} from 'lucide-react'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Flower Map', href: '/map', icon: Map },
  { name: 'Climate Analysis', href: '/dashboard', icon: BarChart3 },
  { name: 'Anomaly Detection', href: '/anomalies', icon: AlertTriangle },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center space-x-3">
          <Flower className="w-8 h-8 text-sidebar-primary" />
          <div>
            <h1 className="text-xl font-bold font-headline">BloomTracker</h1>
            <p className="text-muted-foreground text-sm">Climate & Flowers</p>
          </div>
        </div>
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
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-lg'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="text-center text-muted-foreground text-sm">
          <p>🌍 Real-time Monitoring</p>
          <p className="mt-1">🌸 Flower Bloom Tracker</p>
        </div>
      </div>
    </div>
  )
}
