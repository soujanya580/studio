
"use client";

import { Bar, BarChart, XAxis, YAxis, Tooltip, Legend, CartesianGrid, Cell, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { MOCK_ANOMALY_DATA } from "@/lib/mock-data";

const chartConfig = {
  anomaly: {
    label: "Bloom Day Anomaly (days)",
  },
  positive: {
    color: "hsl(var(--accent))"
  },
  negative: {
    color: "hsl(var(--primary))"
  }
};

export function AnomalyDetection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Bloom Anomaly Detection</CardTitle>
        <CardDescription>Difference in days between predicted and actual peak bloom dates. Negative values indicate an earlier bloom.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ChartContainer config={chartConfig} className="w-full h-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_ANOMALY_DATA} layout="vertical" margin={{ top: 5, right: 30, left: 50, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorPositive" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="5%" stopColor="var(--color-positive)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--color-positive)" stopOpacity={1}/>
                  </linearGradient>
                  <linearGradient id="colorNegative" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="5%" stopColor="var(--color-negative)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--color-negative)" stopOpacity={1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="region" type="category" width={120} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'hsl(var(--muted) / 0.5)' }} 
                  content={<ChartTooltipContent 
                    formatter={(value, name) => `${value} days`}
                    indicator="dot"
                  />} 
                />
                <Bar dataKey="anomaly" name="Bloom Day Anomaly" barSize={20}>
                  {MOCK_ANOMALY_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.anomaly < 0 ? 'url(#colorNegative)' : 'url(#colorPositive)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
