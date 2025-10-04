
'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';


export function AnomalyDetectionChart() {
    return (
        <Card className="w-full bg-card overflow-hidden">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                ⚠️ Anomaly Detection
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <h3 className="font-semibold text-card-foreground">Bloom Status Distribution</h3>
                    <div className="flex items-end justify-between h-32">
                        {[
                        { level: 'Critical', count: 3, color: 'bg-destructive', height: 'h-24' },
                        { level: 'High', count: 5, color: 'bg-primary', height: 'h-20' },
                        { level: 'Normal', count: 8, color: 'bg-pink-500', height: 'h-16' },
                        { level: 'Low', count: 12, color: 'bg-green-500', height: 'h-12' },
                        { level: 'Early', count: 4, color: 'bg-yellow-500', height: 'h-14' }
                        ].map((item) => (
                        <div key={item.level} className="flex flex-col items-center">
                            <div className={`${item.color} ${item.height} w-8 rounded-t-lg transition-all duration-500`}></div>
                            <span className="text-xs text-muted-foreground mt-2">{item.level}</span>
                            <span className="text-sm font-bold text-card-foreground">{item.count}</span>
                        </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
