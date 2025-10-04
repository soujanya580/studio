
'use client';

export function ImpactDistributionChart() {
    return (
        <div className="space-y-4">
          <h3 className="font-semibold text-card-foreground">Impact Level Distribution</h3>
          <div className="flex items-end justify-between h-32">
            {[
              { level: 'Critical', count: 3, color: 'bg-destructive', height: 'h-24' },
              { level: 'High', count: 5, color: 'bg-amber-500', height: 'h-20' },
              { level: 'Medium', count: 8, color: 'bg-primary', height: 'h-16' },
              { level: 'Low', count: 12, color: 'bg-green-500', height: 'h-12' }
            ].map((item) => (
              <div key={item.level} className="flex flex-col items-center">
                <div className={`${item.color} ${item.height} w-8 rounded-t-lg transition-all duration-500`}></div>
                <span className="text-xs text-muted-foreground mt-2">{item.level}</span>
                <span className="text-sm font-bold text-card-foreground">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
    )
}
