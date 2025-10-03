
'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function GlobalTrendChart() {
    return (
        <Card className="w-full bg-card overflow-hidden">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                📊 AI-Generated Trends
                </CardTitle>
            </CardHeader>
            <CardContent>
                 <div className="space-y-4">
                    <h3 className="font-semibold text-card-foreground">Flowering Date Shift (2014-2024)</h3>
                    <div className="space-y-2">
                        {[
                        { year: '2014', shift: 0, color: 'bg-chart-5' },
                        { year: '2016', shift: 0.8, color: 'bg-chart-4' },
                        { year: '2018', shift: 1.4, color: 'bg-accent' },
                        { year: '2020', shift: 1.9, color: 'bg-amber-400' },
                        { year: '2022', shift: 2.1, color: 'bg-destructive' },
                        { year: '2024', shift: 2.3, color: 'bg-red-400' }
                        ].map((item) => (
                        <div key={item.year} className="flex items-center gap-4">
                            <span className="text-sm text-muted-foreground w-12">{item.year}</span>
                            <div className="flex-1 bg-secondary rounded-full h-4">
                            <div 
                                className={`h-4 rounded-full ${item.color} transition-all duration-1000`}
                                style={{ width: `${(item.shift / 2.5) * 100}%` }}
                            ></div>
                            </div>
                            <span className="text-sm font-semibold text-card-foreground w-16">
                            +{item.shift}w
                            </span>
                        </div>
                        ))}
                    </div>
                    <p className="text-xs text-muted-foreground">AI Trend: Accelerating shift since 2018</p>
                </div>
            </CardContent>
        </Card>
    )
}
