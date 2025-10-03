
"use client";

import { Area, AreaChart, Line, LineChart, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { MOCK_CLIMATE_PREDICTION } from "@/lib/mock-data";

const chartConfig = {
  temperature: {
    label: "Temp. Anomaly",
    color: "hsl(var(--destructive))",
  },
  intensity: {
    label: "Bloom Intensity",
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
            <ResponsiveContainer>
              <AreaChart data={MOCK_CLIMATE_PREDICTION} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-intensity)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--color-intensity)" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorTemperature" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-temperature)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--color-temperature)" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" orientation="left" stroke="var(--color-temperature)" tickLine={false} axisLine={false} label={{ value: 'Temp Anomaly (°C)', angle: -90, position: 'insideLeft' }} />
                <YAxis yAxisId="right" orientation="right" stroke="var(--color-intensity)" tickLine={false} axisLine={false} label={{ value: 'Bloom Intensity (%)', angle: -90, position: 'insideRight', offset: 40 }} />
                <Tooltip 
                  content={<ChartTooltipContent 
                    indicator="line"
                    formatter={(value, name) => {
                      if (name === 'intensity') return `${value}%`;
                      if (name === 'temperature') return `${value}°C`;
                      return `${value}`;
                    }}
                  />} 
                />
                <Legend verticalAlign="top" />
                <Area yAxisId="left" type="monotone" dataKey="temperature" stroke="var(--color-temperature)" fill="url(#colorTemperature)" name="Temp. Anomaly" />
                <Area yAxisId="right" type="monotone" dataKey="intensity" stroke="var(--color-intensity)" fill="url(#colorIntensity)" name="Bloom Intensity" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
