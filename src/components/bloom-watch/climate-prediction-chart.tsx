
'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ClimatePredictionChart() {
    return (
        <Card className="w-full bg-card overflow-hidden">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                🌡️ Climate Prediction
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <h3 className="font-semibold text-card-foreground">Model Prediction Accuracy</h3>
                    <div className="space-y-2">
                        {[
                        { model: 'LSTM Climate', accuracy: 92, type: 'primary' },
                        { model: 'Random Forest', accuracy: 87, type: 'secondary' },
                        { model: 'Neural Network', accuracy: 84, type: 'secondary' },
                        { model: 'SARIMA', accuracy: 76, type: 'legacy' }
                        ].map((item) => (
                        <div key={item.model} className="flex items-center justify-between p-3 bg-background rounded-lg">
                            <span className="text-sm font-medium text-card-foreground">{item.model}</span>
                            <div className="flex items-center gap-2">
                            <div className="w-20 bg-muted rounded-full h-2">
                                <div 
                                className={`h-2 rounded-full ${
                                    item.type === 'primary' ? 'bg-primary' :
                                    item.type === 'secondary' ? 'bg-chart-2' : 'bg-muted-foreground'
                                }`}
                                style={{ width: `${item.accuracy}%` }}
                                ></div>
                            </div>
                            <span className="text-sm font-bold text-card-foreground">{item.accuracy}%</span>
                            </div>
                        </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
