
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { WandSparkles, Loader2, Bot } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  historicalBloomComparison,
  type HistoricalBloomComparisonOutput,
} from "@/ai/flows/historical-bloom-comparison";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "../ui/separator";
import type { Location } from "@/lib/mock-data";

const formSchema = z.object({
  historicalData: z.string().min(10, "Please provide more detailed historical data."),
  groundTruthData: z.string().min(10, "Please provide more detailed ground truth data."),
  analysisFocus: z.string().optional(),
});

type HistoricalComparisonToolProps = {
  selectedLocation: Location | null;
};

export function HistoricalComparisonTool({ selectedLocation }: HistoricalComparisonToolProps) {
  const [result, setResult] = useState<HistoricalBloomComparisonOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      historicalData: '{"species": "Cherry Blossom", "year": 1980, "location": "Kyoto, Japan", "peak_bloom_day_of_year": 101}',
      groundTruthData: '{"species": "Cherry Blossom", "year": 2023, "location": "Kyoto, Japan", "peak_bloom_day_of_year": 90}',
      analysisFocus: "Cherry Blossom in Kyoto",
    },
  });

  useEffect(() => {
    if (selectedLocation) {
      const historicalYear = 1980 + Math.floor(Math.random() * 20);
      const currentYear = new Date().getFullYear() - 1;
      const historicalBloomDay = 90 + Math.floor(Math.random() * 20);
      const currentBloomDay = historicalBloomDay - 5 - Math.floor(Math.random() * 10);
      
      const species = selectedLocation.name === 'Bengaluru, India' ? 'Jacaranda' : 
                      selectedLocation.name === 'Kyoto, Japan' ? 'Cherry Blossom' :
                      selectedLocation.name === 'California, USA' ? 'Poppy' :
                      selectedLocation.name === 'Netherlands' ? 'Tulip' :
                      'Native Wildflowers';

      form.reset({
        historicalData: `{"species": "${species}", "year": ${historicalYear}, "location": "${selectedLocation.name}", "peak_bloom_day_of_year": ${historicalBloomDay}}`,
        groundTruthData: `{"species": "${species}", "year": ${currentYear}, "location": "${selectedLocation.name}", "peak_bloom_day_of_year": ${currentBloomDay}}`,
        analysisFocus: `${species} in ${selectedLocation.name}`,
      });
      setResult(null);
    }
  }, [selectedLocation, form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const analysisResult = await historicalBloomComparison(values);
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

  return (
    <Card className="w-full bg-card overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <WandSparkles className="text-primary"/>
            AI Phenology Shift Analysis
        </CardTitle>
        <CardDescription>Compare historical and current bloom data to uncover climate change impacts.</CardDescription>
      </CardHeader>
      <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="historicalData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Historical Data</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter historical data (e.g., JSON, CSV)" {...field} rows={3} className="font-code text-xs" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="groundTruthData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ground Truth Data</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter ground truth data (e.g., JSON, CSV)" {...field} rows={3} className="font-code text-xs" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="analysisFocus"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Analysis Focus (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., a specific plant or region" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                {isLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <WandSparkles />
                )}
                Analyze Shifts
              </Button>
            </form>
          </Form>

          {isLoading && (
            <div className="mt-4">
                <Card>
                    <CardHeader className="items-center text-center">
                        <Loader2 className="w-8 h-8 animate-spin text-primary"/>
                        <CardTitle className="font-headline">Analyzing Data...</CardTitle>
                        <CardDescription>AI is comparing phenological records. Please wait.</CardDescription>
                    </CardHeader>
                </Card>
            </div>
          )}

          {result && (
            <Card className="mt-4 bg-background/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-lg">
                  <Bot />
                  Analysis Complete
                </CardTitle>
                <CardDescription>{result.confidenceLevel}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-base">Summary</h3>
                  <p className="text-sm text-muted-foreground">{result.summary}</p>
                </div>
                <Separator />
                <div>
                  <h3 className="font-semibold text-base">Key Findings</h3>
                  <ul className="mt-2 space-y-2">
                    {result.keyFindings.map((finding, index) => (
                      <li key={index} className="text-sm p-3 rounded-lg bg-background/50 border">
                        <p className="font-medium">{finding.shift}</p>
                        <p className="text-muted-foreground text-xs">{finding.impact}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}
      </CardContent>
    </Card>
  );
}
