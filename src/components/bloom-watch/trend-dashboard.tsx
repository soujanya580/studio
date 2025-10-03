"use client";

import { Bar, BarChart, Line, LineChart, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { MOCK_GLOBAL_TREND, MOCK_REGIONAL_SHIFT } from "@/lib/mock-data";

const globalTrendChartConfig = {
  intensity: {
    label: "Bloom Intensity",
    color: "hsl(var(--primary))",
  },
};

const regionalShiftChartConfig = {
  historical: {
    label: "Historical Avg.",
    color: "hsl(var(--chart-3))",
  },
  current: {
    label: "Current Avg.",
    color: "hsl(var(--accent))",
  },
};

export function TrendDashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Global Bloom Intensity Trend</CardTitle>
          <CardDescription>Normalized global bloom intensity from 2010 to 2024.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ChartContainer config={globalTrendChartConfig}>
                <LineChart data={MOCK_GLOBAL_TREND} margin={{ left: 12, right: 12 }}>
                    <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `${value}%`} />
                    <Tooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                    <Line dataKey="intensity" type="monotone" stroke="var(--color-intensity)" strokeWidth={2} dot={true} />
                </LineChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Regional Phenology Shift</CardTitle>
          <CardDescription>Average day of year for peak bloom, comparing historical (1980-2000) vs. current (2010-2024).</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
             <ChartContainer config={regionalShiftChartConfig} className="w-full">
                <BarChart data={MOCK_REGIONAL_SHIFT} accessibilityLayer>
                    <XAxis dataKey="region" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} tickMargin={8} label={{ value: 'Day of Year', angle: -90, position: 'insideLeft' }} />
                    <Tooltip cursor={false} content={<ChartTooltipContent />} />
                    <Bar dataKey="historical" fill="var(--color-historical)" radius={4} />
                    <Bar dataKey="current" fill="var(--color-current)" radius={4} />
                </BarChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
