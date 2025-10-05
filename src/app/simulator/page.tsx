
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Wand2, Thermometer, MapPin, Leaf, FlaskConical, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { whatIfScenario, WhatIfScenarioInput, WhatIfScenarioOutput } from '@/ai/flows/what-if-scenario';

const locations = [
  { name: 'Kyoto, Japan', confidence: 'High' },
  { name: 'Amsterdam, Netherlands', confidence: 'High' },
  { name: 'California, USA', confidence: 'Medium' },
  { name: 'Kashmir, India', confidence: 'Medium' },
  { name: 'Bengaluru, India', confidence: 'High' },
  { name: 'Amazon Basin, Brazil', confidence: 'Low' },
];

const species = [
    { name: 'Cherry Blossoms', confidence: 'High' },
    { name: 'Tulips', confidence: 'High' },
    { name: 'Poppies', confidence: 'Medium' },
    { name: 'Saffron', confidence: 'Medium' },
    { name: 'Jacaranda', confidence: 'High' },
    { name: 'Himalayan Blue Poppy', confidence: 'Low' },
];

// Define the schema on the client-side to avoid serialization issues
const formSchema = z.object({
  location: z.string().describe('The geographical location for the simulation (e.g., "Kyoto, Japan").'),
  temperatureChange: z.number().describe('The hypothetical change in average temperature in degrees Celsius (e.g., 2 for +2°C).'),
  plantSpecies: z.string().describe('The plant species to analyze (e.g., "Cherry Blossoms").'),
});

export default function SimulatorPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WhatIfScenarioOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<WhatIfScenarioInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: 'Kyoto, Japan',
      plantSpecies: 'Cherry Blossoms',
      temperatureChange: 2,
    },
  });

  async function onSubmit(values: WhatIfScenarioInput) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await whatIfScenario(values);
      if (response.failureReason) {
        setError(response.failureReason);
      } else {
        setResult(response);
      }
    } catch (e) {
      setError('An unexpected error occurred while running the simulation. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'High': return 'text-green-500';
      case 'Medium': return 'text-yellow-500';
      case 'Low': return 'text-red-500';
      default: return 'text-muted-foreground';
    }
  }

  return (
    <div className="p-6 h-full">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground font-headline flex items-center justify-center gap-2">
            <FlaskConical className="w-8 h-8 text-primary" />
            "What-If" Scenario Simulator
          </h1>
          <p className="text-muted-foreground mt-2">
            Explore the potential impact of climate change on flowering seasons.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Simulation Parameters</CardTitle>
            <CardDescription>Adjust the variables below to model different climate scenarios. Confidence indicators suggest model reliability.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2"><MapPin/> Location</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a location" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {locations.map((loc) => (
                              <SelectItem key={loc.name} value={loc.name}>
                                <div className="flex justify-between w-full">
                                  <span>{loc.name}</span>
                                  <span className={cn('text-xs', getConfidenceColor(loc.confidence))}>[{loc.confidence}]</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="plantSpecies"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2"><Leaf/> Plant Species</FormLabel>
                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a species" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {species.map((s) => (
                              <SelectItem key={s.name} value={s.name}>
                                 <div className="flex justify-between w-full">
                                  <span>{s.name}</span>
                                  <span className={cn('text-xs', getConfidenceColor(s.confidence))}>[{s.confidence}]</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="temperatureChange"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Thermometer /> Temperature Change (°C)</FormLabel>
                      <FormControl>
                        <Input 
                            type="number" 
                            step="0.5" 
                            placeholder="e.g., 2 for +2°C" {...field} 
                            onChange={e => field.onChange(parseFloat(e.target.value) || 0)}
                        />
                      </FormControl>
                      <FormDescription>
                        Enter a positive or negative number for the temperature shift.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="w-full md:w-auto">
                  {loading ? (
                    <><Loader2 className="animate-spin" /> Running Simulation...</>
                  ) : (
                    <><Wand2 /> Run Simulation</>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {loading && (
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="mt-2 text-muted-foreground">AI is analyzing the scenario...</p>
          </div>
        )}

        {error && (
            <Card className="border-destructive bg-destructive/10">
                <CardHeader className="flex flex-row items-start gap-4">
                    <Info className="w-6 h-6 text-destructive mt-1" />
                    <div>
                        <CardTitle className="text-destructive">Analysis Unavailable</CardTitle>
                         <CardDescription className="text-destructive/90">{error}</CardDescription>
                    </div>
                </CardHeader>
            </Card>
        )}

        {result && (
          <Card className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
            <CardHeader>
              <CardTitle>Simulation Result</CardTitle>
              <CardDescription>
                Predicted impact of a {form.getValues('temperatureChange')}°C temperature change on {form.getValues('plantSpecies')} in {form.getValues('location')}.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold text-muted-foreground">Original Bloom</h4>
                  <p className="text-lg font-bold text-foreground">{result.originalBloomSeason}</p>
                </div>
                <div className="bg-primary/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-muted-foreground">Predicted Bloom</h4>
                  <p className="text-lg font-bold text-primary">{result.predictedBloomSeason}</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold text-muted-foreground">Shift in Days</h4>
                  <p className="text-lg font-bold text-foreground">{result.shiftInDays} days</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-lg mb-2">Impact Analysis</h4>
                <p className="text-muted-foreground bg-secondary/50 p-4 rounded-lg border">{result.impactAnalysis}</p>
              </div>

              <div className="text-sm text-muted-foreground pt-2">
                Confidence: <span className="font-semibold text-foreground">{(result.confidence! * 100).toFixed(0)}%</span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
