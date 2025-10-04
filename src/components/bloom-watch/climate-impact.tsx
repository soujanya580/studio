'use client';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChartTooltip, ChartTooltipContent, ChartContainer } from '@/components/ui/chart';
import { MOCK_CLIMATE_PREDICTION } from '@/lib/mock-data';

const chartConfig = {
  temperature: {
    label: 'Temperature Anomaly (°C)',
    color: 'hsl(var(--accent))',
  },
  intensity: {
    label: 'Bloom Intensity',
    color: 'hsl(var(--primary))',
  },
};

export default function ClimateImpact() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Future Climate Impact Prediction</CardTitle>
        <CardDescription>
          Projected bloom intensity vs. global temperature anomaly until 2050.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_CLIMATE_PREDICTION}>
                <CartesianGrid vertical={false} />
                <XAxis
                dataKey="year"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                />
                <YAxis />
                <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
                />
                <Area
                dataKey="temperature"
                type="natural"
                fill="var(--color-temperature)"
                fillOpacity={0.4}
                stroke="var(--color-temperature)"
                />
                 <Area
                dataKey="intensity"
                type="natural"
                fill="var(--color-intensity)"
                fillOpacity={0.4}
                stroke="var(--color-intensity)"
                />
            </AreaChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
