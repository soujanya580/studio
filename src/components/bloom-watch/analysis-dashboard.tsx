
'use client';

import React, { useState, useEffect } from 'react';

interface AnalysisResult {
  id: string;
  type: 'trend' | 'anomaly' | 'prediction' | 'insight';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  timestamp: string;
  data: any;
  recommendations: string[];
}

export const AnalysisDashboard: React.FC = () => {
  const [analysisData, setAnalysisData] = useState<AnalysisResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedRegion, setSelectedRegion] = useState('global');

  // Mock AI Analysis Function
  const runAIAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockAnalysis: AnalysisResult[] = [
      {
        id: '1',
        type: 'trend',
        title: '🌡️ Climate Warming Impact',
        description: 'Average flowering dates have shifted 2.3 weeks earlier over the past decade. Temperature correlation: 0.89',
        confidence: 94,
        impact: 'high',
        timestamp: new Date().toISOString(),
        data: {
          trend: 'increasing',
          change: '+2.3 weeks',
          correlation: 0.89,
          period: '2014-2024'
        },
        recommendations: [
          'Adjust planting schedules for agricultural crops',
          'Monitor pollinator activity patterns',
          'Implement early warning systems for frost events'
        ]
      },
      {
        id: '2',
        type: 'anomaly',
        title: '🚨 Unusual Bloom Pattern Cluster',
        description: 'Detected cluster of early flowering events in urban areas. Urban heat island effect likely contributing factor.',
        confidence: 87,
        impact: 'high',
        timestamp: new Date().toISOString(),
        data: {
          locations: 12,
          avg_shift: '+3.1 weeks',
          pattern: 'clustered',
          factors: ['urban_heat', 'pollution', 'soil_temperature']
        },
        recommendations: [
          'Investigate microclimate conditions in affected areas',
          'Coordinate with urban planning departments',
          'Increase monitoring frequency in cluster zones'
        ]
      },
      {
        id: '3',
        type: 'prediction',
        title: '🔮 Future Bloom Projection',
        description: 'AI model predicts flowering will occur 4-6 weeks earlier by 2030 under current climate scenarios.',
        confidence: 82,
        impact: 'medium',
        timestamp: new Date().toISOString(),
        data: {
          prediction: '2024-04-15',
          confidence_interval: '2024-04-08 to 2024-04-22',
          model: 'LSTM_Climate_v2',
          factors: ['temperature', 'precipitation', 'co2_levels']
        },
        recommendations: [
          'Update agricultural planning calendars',
          'Prepare for extended growing seasons',
          'Monitor ecosystem synchronization'
        ]
      },
      {
        id: '4',
        type: 'insight',
        title: '💡 Species Vulnerability Analysis',
        description: 'Certain species show higher sensitivity to temperature changes. Cherry blossoms most affected with 92% correlation.',
        confidence: 91,
        impact: 'medium',
        timestamp: new Date().toISOString(),
        data: {
          vulnerable_species: ['Cherry', 'Apple', 'Lilac'],
          resilience_species: ['Oak', 'Maple', 'Pine'],
          sensitivity_score: 0.76
        },
        recommendations: [
          'Focus conservation efforts on vulnerable species',
          'Plant climate-resilient varieties',
          'Create biodiversity corridors'
        ]
      }
    ];

    setAnalysisData(mockAnalysis);
    setIsAnalyzing(false);
  };

  useEffect(() => {
    runAIAnalysis();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTimeRange, selectedRegion]);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-400 bg-red-900/20 border-red-500/30';
      case 'medium': return 'text-amber-400 bg-amber-900/20 border-amber-400/30';
      case 'low': return 'text-green-400 bg-green-900/20 border-green-500/30';
      default: return 'text-muted-foreground bg-secondary border-border';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'trend': return '📈';
      case 'anomaly': return '🚨';
      case 'prediction': return '🔮';
      case 'insight': return '💡';
      default: return '📊';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-400';
    if (confidence >= 80) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <div className="w-full bg-card rounded-2xl border-border shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-border/50 bg-gradient-to-r from-card to-background/20">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3 font-headline">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-primary-foreground">
                🤖
              </div>
              AI Climate Analysis
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              Advanced machine learning insights for flowering patterns and climate impact
            </p>
          </div>
        </div>
      </div>

      {/* Analysis Controls */}
      <div className="p-4 border-b border-border/50 bg-background/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={runAIAnalysis}
              disabled={isAnalyzing}
              className="px-4 py-2 bg-primary hover:bg-primary/90 disabled:bg-primary/50 text-primary-foreground rounded-lg transition-colors flex items-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <span>🔍</span>
                  Run AI Analysis
                </>
              )}
            </button>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>AI Model: ClimateBERT v2.1</span>
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground">
            Data Sources: MODIS • Landsat • NOAA • ERA5
          </div>
        </div>
      </div>

      {/* Analysis Results */}
      <div className="p-6">
        {isAnalyzing ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mb-4"></div>
            <p className="text-muted-foreground font-medium">AI is analyzing climate patterns...</p>
            <p className="text-muted-foreground/70 text-sm mt-1">Processing satellite data and climate models</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {analysisData.map((analysis) => (
              <div
                key={analysis.id}
                className="border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 bg-background"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">{getTypeIcon(analysis.type)}</div>
                    <div>
                      <h3 className="font-bold text-lg text-foreground mb-2">
                        {analysis.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {analysis.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getImpactColor(analysis.impact)}`}>
                      {analysis.impact.toUpperCase()} IMPACT
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-bold ${getConfidenceColor(analysis.confidence)}`}>
                        {analysis.confidence}% confidence
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(analysis.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Data Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground/80 text-sm">Key Metrics</h4>
                    <div className="space-y-2">
                      {Object.entries(analysis.data).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-sm">
                          <span className="text-muted-foreground capitalize">
                            {key.replace(/_/g, ' ')}:
                          </span>
                          <span className="font-semibold text-foreground">
                            {typeof value === 'number' ? value.toFixed(2) : String(value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Confidence Meter */}
                  <div>
                    <h4 className="font-semibold text-foreground/80 text-sm mb-2">AI Confidence</h4>
                    <div className="space-y-2">
                      <div className="w-full bg-secondary rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all duration-1000 ${
                            analysis.confidence >= 90 ? 'bg-green-500' :
                            analysis.confidence >= 80 ? 'bg-amber-500' : 'bg-destructive'
                          }`}
                          style={{ width: `${analysis.confidence}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Low</span>
                        <span>Medium</span>
                        <span>High</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Recommendations */}
                <div className="border-t border-border/50 pt-4">
                  <h4 className="font-semibold text-foreground/80 text-sm mb-3">🤖 AI Recommendations</h4>
                  <div className="space-y-2">
                    {analysis.recommendations.map((recommendation, index) => (
                      <div key={index} className="flex items-start gap-3 text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0"></div>
                        <span className="text-muted-foreground leading-relaxed">{recommendation}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary Stats */}
      {!isAnalyzing && analysisData.length > 0 && (
        <div className="p-6 border-t border-border/50 bg-background/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-card rounded-lg border border-border shadow-sm">
              <div className="text-2xl font-bold text-primary">{analysisData.length}</div>
              <div className="text-sm text-muted-foreground">Insights Generated</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border shadow-sm">
              <div className="text-2xl font-bold text-green-400">
                {Math.round(analysisData.reduce((acc, curr) => acc + curr.confidence, 0) / analysisData.length)}%
              </div>
              <div className="text-sm text-muted-foreground">Avg Confidence</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border shadow-sm">
              <div className="text-2xl font-bold text-red-400">
                {analysisData.filter(a => a.impact === 'high').length}
              </div>
              <div className="text-sm text-muted-foreground">High Impact</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border shadow-sm">
              <div className="text-2xl font-bold text-accent">
                {analysisData.filter(a => a.type === 'prediction').length}
              </div>
              <div className="text-sm text-muted-foreground">Predictions</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
