
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, WandSparkles, AlertCircle } from 'lucide-react';
import { historicalBloomComparison, type HistoricalBloomComparisonOutput } from '@/ai/flows/historical-bloom-comparison';
import { useToast } from '@/hooks/use-toast';
import { MOCK_REGIONAL_SHIFT, MOCK_GLOBAL_TREND } from '@/lib/mock-data';

export default function HistoricalComparisonTool() {
  const [result, setResult] = useState<HistoricalBloomComparisonOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalysis = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      // Using mock data as the source for the analysis
      const historicalData = JSON.stringify(MOCK_GLOBAL_TREND);
      const groundTruthData = JSON.stringify(MOCK_REGIONAL_SHIFT);

      const analysisResult = await historicalBloomComparison({
        historicalData,
        groundTruthData,
        analysisFocus: "Global and Regional Phenological Shifts"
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
  };

  return (
    <Card className="w-full bg-card overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <WandSparkles className="text-primary" />
          AI Historical Bloom Comparison
        </CardTitle>
        <CardDescription>
          Analyze shifts in flowering phenology by comparing historical data with ground truth observations.
          The text areas below are pre-filled with sample data.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="historicalData" className="block text-sm font-medium text-muted-foreground mb-1">
              Historical Data (JSON)
            </label>
            <Textarea
              id="historicalData"
              className="font-code h-32"
              defaultValue={JSON.stringify(MOCK_GLOBAL_TREND, null, 2)}
              readOnly
            />
          </div>
          <div>
            <label htmlFor="groundTruthData" className="block text-sm font-medium text-muted-foreground mb-1">
              Ground Truth Data (JSON)
            </label>
            <Textarea
              id="groundTruthData"
              className="font-code h-32"
              defaultValue={JSON.stringify(MOCK_REGIONAL_SHIFT, null, 2)}
              readOnly
            />
          </div>
        </div>
        <Button onClick={handleAnalysis} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Run AI Analysis'
          )}
        </Button>
      </CardContent>

      {result && (
        <CardFooter className="flex flex-col items-start gap-4 pt-6 border-t border-border">
          <h3 className="text-lg font-semibold text-primary">Analysis Results</h3>
          <div className="w-full space-y-4">
            <div>
              <h4 className="font-bold">Summary</h4>
              <p className="text-muted-foreground">{result.summary}</p>
            </div>

            <div>
              <h4 className="font-bold">Key Findings</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                {result.keyFindings.map((finding, index) => (
                  <li key={index}>
                    <strong>{finding.shift}:</strong> {finding.impact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-2">
              <AlertCircle className="text-accent" />
              <div>
                <h4 className="font-bold">Confidence Level</h4>
                <p className="text-muted-foreground">{result.confidenceLevel}</p>
              </div>
            </div>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
