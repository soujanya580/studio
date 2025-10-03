
"use client";

import { Line, LineChart, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { MOCK_CLIMATE_PREDICTION } from "@/lib/mock-data";

const chartConfig = {
  temperature: {
    label: "Temperature Anomaly (°C)",
    color: "hsl(var(--destructive))",
  },
  intensity: {
    label: "Predicted Bloom Intensity (%)",
    color: "hsl(var(--primary))",
  },
};

export function ClimatePrediction() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Climate Prediction vs. Bloom Intensity</CardTitle>
        <CardDescription>Projected temperature anomalies and their potential impact on global bloom intensity until 2050.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ChartContainer config={chartConfig} className="w-full h-full">
            <LineChart data={MOCK_CLIMATE_PREDICTION} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis yAxisId="left" orientation="left" stroke={chartConfig.temperature.color} label={{ value: 'Temp Anomaly (°C)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" stroke={chartConfig.intensity.color} label={{ value: 'Bloom Intensity (%)', angle: -90, position: 'insideRight', offset: 40 }} />
              <Tooltip content={<ChartTooltipContent />} />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="temperature" stroke={chartConfig.temperature.color} activeDot={{ r: 8 }} name="Temperature Anomaly" />
              <Line yAxisId="right" type="monotone" dataKey="intensity" stroke={chartConfig.intensity.color} name="Bloom Intensity" />
            </LineChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
