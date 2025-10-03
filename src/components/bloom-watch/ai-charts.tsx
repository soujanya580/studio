
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const AICharts: React.FC = () => {
  return (
    <Card className="w-full bg-card overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          📊 AI-Generated Trends
        </CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Flowering Shift Chart */}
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

        {/* Species Vulnerability */}
        <div className="space-y-4">
          <h3 className="font-semibold text-card-foreground">Species Climate Sensitivity</h3>
          <div className="space-y-3">
            {[
              { species: 'Cherry Blossom', sensitivity: 92, status: 'high' },
              { species: 'Apple Tree', sensitivity: 85, status: 'high' },
              { species: 'Lilac', sensitivity: 78, status: 'medium' },
              { species: 'Oak Tree', sensitivity: 45, status: 'low' },
              { species: 'Maple', sensitivity: 52, status: 'low' }
            ].map((item) => (
              <div key={item.species} className="flex items-center justify-between">
                <span className="text-sm text-card-foreground">{item.species}</span>
                <div className="flex items-center gap-3">
                  <div className="w-24 bg-secondary rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        item.status === 'high' ? 'bg-destructive' :
                        item.status === 'medium' ? 'bg-accent' : 'bg-primary'
                      }`}
                      style={{ width: `${item.sensitivity}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold w-8">{item.sensitivity}%</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">AI Classification based on temperature correlation</p>
        </div>

        {/* Prediction Confidence */}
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

        {/* Impact Distribution */}
        <div className="space-y-4">
          <h3 className="font-semibold text-card-foreground">Impact Level Distribution</h3>
          <div className="flex items-end justify-between h-32">
            {[
              { level: 'Critical', count: 3, color: 'bg-destructive', height: 'h-24' },
              { level: 'High', count: 5, color: 'bg-accent', height: 'h-20' },
              { level: 'Medium', count: 8, color: 'bg-primary', height: 'h-16' },
              { level: 'Low', count: 12, color: 'bg-chart-3', height: 'h-12' }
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
  );
};

export default AICharts;
