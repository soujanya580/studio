
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnomalyDetectionChart } from './anomaly-detection-chart';
import { ClimatePredictionChart } from './climate-prediction-chart';

export const AnalysisDashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnomalyDetectionChart />
        <ClimatePredictionChart />
    </div>
  );
};
