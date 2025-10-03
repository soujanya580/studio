
'use client';

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, WandSparkles } from 'lucide-react';
import { bloomSeasonPrediction, type BloomSeasonPredictionOutput } from '@/ai/flows/bloom-season-prediction';
import { useToast } from '@/hooks/use-toast';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { addDays, format } from 'date-fns';

const dayOfYearToDate = (day: number, year: number) => {
  const date = addDays(new Date(year, 0, 1), day - 1);
  return format(date, 'MMM d');
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const year = new Date().getFullYear();
    const startDate = dayOfYearToDate(data.peakBloom[0], year);
    const endDate = dayOfYearToDate(data.peakBloom[1], year);
    
    return (
      <div className="bg-card/80 backdrop-blur-sm border border-border p-3 rounded-lg shadow-lg">
        <p className="font-bold text-card-foreground">{`${data.location}`}</p>
        <p className="text-sm text-muted-foreground">{`Species: ${data.primarySpecies}`}</p>
        <p className="text-sm text-primary">{`Peak Bloom: ${startDate} - ${endDate}`}</p>
        <p className="text-sm text-accent">{`Confidence: ${(data.confidence * 100).toFixed(0)}%`}</p>
      </div>
    );
  }
  return null;
};


export function BloomPredictionChart() {
  const [result, setResult] = useState<BloomSeasonPredictionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const currentYear = new Date().getFullYear();

  const handleAnalysis = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const analysisResult = await bloomSeasonPrediction({
        locations: ["Kyoto, Japan", "Bengaluru, India", "California, USA", "Netherlands"],
        year: currentYear
      });
      setResult(analysisResult);
    } catch (error) {
      console.error("AI analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "The AI analysis could not be completed. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    handleAnalysis();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const chartData = useMemo(() => {
    if (!result) return [];
    return result.predictions.map(p => ({
      location: p.location.split(',')[0],
      peakBloom: [p.peakBloomStartDay, p.peakBloomEndDay],
      primarySpecies: p.primarySpecies,
      confidence: p.confidence,
    }));
  }, [result]);

  return (
    <Card className="w-full bg-card overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline flex items-center justify-between">
          <div className="flex items-center gap-2">
            <WandSparkles className="text-primary" />
            AI Bloom Season Prediction
          </div>
          <Button onClick={handleAnalysis} disabled={isLoading} size="sm" variant="outline">
            {isLoading ? <Loader2 className="animate-spin" /> : 'Re-analyze'}
          </Button>
        </CardTitle>
        <CardDescription>Predicted peak bloom seasons for {currentYear} based on historical data.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && !result && (
          <div className="h-80 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="ml-2">AI is generating predictions...</p>
          </div>
        )}
        {result && (
          <div className="h-96 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                    <XAxis type="number" domain={[0, 365]} tickFormatter={(day) => format(addDays(new Date(currentYear, 0, 1), day - 1), 'MMM')} />
                    <YAxis dataKey="location" type="category" width={80} />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent) / 0.2)' }} />
                    <Legend formatter={(value) => <span className="text-muted-foreground">{value}</span>} />
                    <Bar dataKey="peakBloom" name="Peak Bloom Season" fill="hsl(var(--primary) / 0.7)" background={{ fill: 'hsl(var(--secondary))' }} />
                </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
