
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GlobalTrendChart } from './global-trend-chart';
import { SpeciesVulnerabilityChart } from './species-vulnerability-chart';
import { ModelPredictionChart } from './model-prediction-chart';
import { ImpactDistributionChart } from './impact-distribution-chart';

const AICharts: React.FC = () => {
  return (
    <Card className="w-full bg-card overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          📊 AI-Generated Trends
        </CardTitle>
      </CardHeader>

      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlobalTrendChart />
        <SpeciesVulnerabilityChart />
        <ModelPredictionChart />
        <ImpactDistributionChart />
      </CardContent>
    </Card>
  );
};

export default AICharts;
