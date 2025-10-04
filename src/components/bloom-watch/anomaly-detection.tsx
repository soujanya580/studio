'use client';
import {
  Bar,
  BarChart,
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
import { MOCK_ANOMALY_DATA } from '@/lib/mock-data';

const chartConfig = {
  anomaly: {
    label: 'Anomaly (days)',
    color: 'hsl(var(--destructive))',
  },
};

export default function AnomalyDetection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Anomaly Detection</CardTitle>
        <CardDescription>
          Difference between predicted and actual bloom days. Negative values
          indicate earlier-than-predicted blooms.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_ANOMALY_DATA}>
                <CartesianGrid vertical={false} />
                <XAxis
                dataKey="region"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                />
                <YAxis />
                <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
                />
                <Bar
                dataKey="anomaly"
                fill="var(--color-anomaly)"
                radius={4}
                />
            </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
