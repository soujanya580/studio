'use client';

import React, { useState, useEffect } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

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

const AIAnalysis: React.FC = () => {
  const [analysisData, setAnalysisData] = useState<AnalysisResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedRegion, setSelectedRegion] = useState('global');

  // Mock AI analysis data - NO API calls
  const mockAnalysisData: AnalysisResult[] = [
    {
      id: '1',
      type: 'trend',
      title: '🌡️ Climate Warming Impact Detected',
      description: 'Flowering dates have shifted 2.3 weeks earlier over the past decade with 89% temperature correlation. Urban areas show accelerated changes.',
      confidence: 94,
      impact: 'high',
      timestamp: new Date().toISOString(),
      data: {
        trend: 'accelerating',
        average_shift: '+2.3 weeks',
        temperature_correlation: 0.89,
        urban_impact: '+0.8 weeks additional',
        data_points: '1.2M satellite observations'
      },
      recommendations: [
        'Adjust agricultural planting calendars by 3-4 weeks',
        'Increase urban green space to mitigate heat island effects',
        'Monitor pollinator synchronization closely'
      ]
    },
    {
      id: '2',
      type: 'anomaly',
      title: '🚨 Early Bloom Cluster in Southwest',
      description: 'AI detected unusual clustering of early flowering events across Arizona and Southern California. 40% higher than historical averages.',
      confidence: 87,
      impact: 'high',
      timestamp: new Date().toISOString(),
      data: {
        affected_area: '125,000 km²',
        anomaly_score: 8.7,
        cluster_density: 'high',
        primary_factors: ['temperature', 'precipitation', 'soil_moisture'],
        species_affected: 12
      },
      recommendations: [
        'Deploy ground verification teams to cluster centers',
        'Analyze water table levels in affected regions',
        'Coordinate with local agricultural authorities'
      ]
    },
    {
      id: '3',
      type: 'prediction',
      title: '🔮 2024 Bloom Forecast',
      description: 'AI models predict cherry blossoms will peak April 5-12 in Washington DC, 8 days earlier than 2023. Confidence: 82%.',
      confidence: 82,
      impact: 'medium',
      timestamp: new Date().toISOString(),
      data: {
        predicted_peak: '2024-04-08',
        confidence_interval: 'April 5-12, 2024',
        model_accuracy: '87% historical accuracy',
        key_factors: ['winter_temperature', 'spring_onset', 'precipitation'],
        comparison: '8 days earlier than 2023'
      },
      recommendations: [
        'Schedule peak bloom events for first week of April',
        'Prepare for increased tourism during predicted window',
        'Monitor for late frost warnings'
      ]
    },
    {
      id: '4',
      type: 'insight',
      title: '💡 Species Resilience Patterns',
      description: 'Native species show 34% better climate adaptation than non-native varieties. Biodiversity correlates with ecosystem stability.',
      confidence: 91,
      impact: 'medium',
      timestamp: new Date().toISOString(),
      data: {
        native_resilience: '+34%',
        biodiversity_score: 8.2,
        ecosystem_stability: 'high',
        vulnerable_species: ['Cherry', 'Apple', 'Lilac'],
        resilient_species: ['Oak', 'Maple', 'Native grasses']
      },
      recommendations: [
        'Prioritize native species in reforestation projects',
        'Create biodiversity corridors in urban planning',
        'Monitor non-native species for climate stress'
      ]
    },
    {
      id: '5',
      type: 'trend',
      title: '📈 Urban-Rural Gradient Analysis',
      description: 'Urban centers show flowering 5.2 days earlier than surrounding rural areas. Heat island effect significantly impacts phenology.',
      confidence: 88,
      impact: 'medium',
      timestamp: new Date().toISOString(),
      data: {
        urban_rural_gap: '5.2 days',
        heat_island_impact: '3.1 days',
        data_cities: 45,
        correlation_strength: 0.76,
        mitigation_potential: 'high'
      },
      recommendations: [
        'Implement urban cooling strategies in city planning',
        'Increase green roof and vertical garden initiatives',
        'Monitor microclimates in dense urban areas'
      ]
    }
  ];

  const runAIAnalysis = () => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const filteredData = mockAnalysisData.filter((item, index) => {
        if (selectedTimeRange === '7d') return index < 2;
        if (selectedTimeRange === '30d') return index < 4;
        return true;
      });

      setAnalysisData(filteredData);
      setIsAnalyzing(false);
    }, 1500);
  };

  useEffect(() => {
    runAIAnalysis();
  }, [selectedTimeRange, selectedRegion]);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'medium': return 'text-accent bg-accent/10 border-accent/20';
      case 'low': return 'text-primary bg-primary/10 border-primary/20';
      default: return 'text-muted-foreground bg-muted/10 border-muted/20';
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
    if (confidence >= 90) return 'text-primary';
    if (confidence >= 80) return 'text-accent';
    return 'text-destructive';
  };

  return (
    <div className="w-full bg-card text-card-foreground rounded-2xl border border-border shadow-sm overflow-hidden">
      <div className="p-6 border-b border-border bg-card">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white">
                🤖
              </div>
              AI Climate Analysis
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              Advanced insights for flowering patterns and climate impact
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground font-medium">Region:</span>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select Region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="global">Global</SelectItem>
                  <SelectItem value="north_america">North America</SelectItem>
                  <SelectItem value="europe">Europe</SelectItem>
                  <SelectItem value="asia">Asia</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground font-medium">Period:</span>
               <Select value={selectedTimeRange} onValueChange={(value) => setSelectedTimeRange(value as any)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-b border-border bg-background/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              onClick={runAIAnalysis}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                  AI Analyzing...
                </>
              ) : (
                <>
                  <span>🔍</span>
                  Run AI Analysis
                </>
              )}
            </Button>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>AI Model: BloomNet v3.2</span>
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground">
            Data Sources: MODIS • Landsat • ERA5 Climate
          </div>
        </div>
      </div>

      <div className="p-6">
        {isAnalyzing ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mb-4"></div>
            <p className="text-muted-foreground font-medium">AI is analyzing climate patterns...</p>
            <p className="text-muted-foreground/70 text-sm mt-1">Processing satellite data and climate models</p>
            <div className="mt-4 flex gap-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {analysisData.map((analysis) => (
              <div
                key={analysis.id}
                className="border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 bg-background group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="text-2xl mt-1">{getTypeIcon(analysis.type)}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                        {analysis.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {analysis.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 flex-shrink-0">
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground/80 text-sm flex items-center gap-2">
                      <span>📋</span>
                      Key Metrics
                    </h4>
                    <div className="space-y-2">
                      {Object.entries(analysis.data).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-sm p-2 hover:bg-muted/50 rounded">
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

                  <div>
                    <h4 className="font-semibold text-foreground/80 text-sm mb-2 flex items-center gap-2">
                      <span>🎯</span>
                      AI Confidence
                    </h4>
                    <div className="space-y-2">
                       <Progress value={analysis.confidence} />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Low</span>
                        <span>Medium</span>
                        <span>High</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <h4 className="font-semibold text-foreground/80 text-sm mb-3 flex items-center gap-2">
                    <span>🤖</span>
                    AI Recommendations
                  </h4>
                  <div className="space-y-2">
                    {analysis.recommendations.map((recommendation, index) => (
                      <div key={index} className="flex items-start gap-3 text-sm p-2 hover:bg-primary/10 rounded transition-colors">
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

      {!isAnalyzing && analysisData.length > 0 && (
        <div className="p-6 border-t border-border bg-background/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-card rounded-lg border border-border shadow-sm">
              <div className="text-2xl font-bold text-primary">{analysisData.length}</div>
              <div className="text-sm text-muted-foreground">Insights Generated</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border shadow-sm">
              <div className="text-2xl font-bold text-green-500">
                {Math.round(analysisData.reduce((acc, curr) => acc + curr.confidence, 0) / analysisData.length)}%
              </div>
              <div className="text-sm text-muted-foreground">Avg Confidence</div>
            </div>
            <div className="text-center p-4 bg-card rounded-lg border border-border shadow-sm">
              <div className="text-2xl font-bold text-destructive">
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

export default AIAnalysis;
