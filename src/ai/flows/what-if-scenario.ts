'use server';

/**
 * @fileOverview Defines a Genkit flow for simulating the impact of climate change on plant blooming seasons.
 *
 * - whatIfScenario - An async function that triggers the simulation flow.
 * - WhatIfScenarioInput - The input type for the whatIfScenario function.
 * - WhatIfScenarioOutput - The return type for the whatIfScenario function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const WhatIfScenarioInputSchema = z.object({
  location: z.string().describe('The geographical location for the simulation (e.g., "Kyoto, Japan").'),
  temperatureChange: z.number().describe('The hypothetical change in average temperature in degrees Celsius (e.g., 2 for +2°C).'),
  plantSpecies: z.string().describe('The plant species to analyze (e.g., "Cherry Blossoms").'),
});
export type WhatIfScenarioInput = z.infer<typeof WhatIfScenarioInputSchema>;

export const WhatIfScenarioOutputSchema = z.object({
  originalBloomSeason: z.string().describe('The typical, historical bloom season for the species in that location (e.g., "late March to early April").'),
  predictedBloomSeason: z.string().describe('The new, predicted bloom season based on the temperature change (e.g., "early March to mid-March").'),
  shiftInDays: z.number().describe('The estimated shift in the start of the bloom season, in days (e.g., -15 for 15 days earlier).'),
  impactAnalysis: z.string().describe('A brief, qualitative analysis of the potential ecological and economic impacts of this shift.'),
  confidence: z.number().min(0).max(1).describe('The confidence level of the prediction, from 0 to 1.'),
});
export type WhatIfScenarioOutput = z.infer<typeof WhatIfScenarioOutputSchema>;

export async function whatIfScenario(input: WhatIfScenarioInput): Promise<WhatIfScenarioOutput> {
  return whatIfScenarioFlow(input);
}

const whatIfScenarioPrompt = ai.definePrompt({
  name: 'whatIfScenarioPrompt',
  input: { schema: WhatIfScenarioInputSchema },
  output: { schema: WhatIfScenarioOutputSchema },
  prompt: `You are an expert in plant phenology and climate change modeling.
  Your task is to simulate the impact of a temperature change on a specific plant species in a given location.

  Scenario Details:
  - Location: {{{location}}}
  - Plant Species: {{{plantSpecies}}}
  - Average Temperature Change: {{{temperatureChange}}}°C

  Based on established ecological models, a general rule of thumb is that for many temperate plant species, a 1°C increase in average temperature advances the timing of spring events (like blooming) by approximately 4-7 days.

  Use this rule to perform the following:
  1. State the typical, historical blooming season for the given species in the specified location.
  2. Calculate the predicted new blooming season based on the provided temperature change.
  3. Estimate the total shift in the start of the bloom season in days. A negative number indicates an earlier bloom.
  4. Provide a concise analysis of the potential ecological and economic impacts. For example, consider desynchronization with pollinators, risk of frost damage if blooming occurs too early, and impact on tourism.
  5. Provide a confidence score for your prediction.

  Provide a structured JSON output with your simulation results.
  `,
});

const whatIfScenarioFlow = ai.defineFlow(
  {
    name: 'whatIfScenarioFlow',
    inputSchema: WhatIfScenarioInputSchema,
    outputSchema: WhatIfScenarioOutputSchema,
  },
  async (input) => {
    const { output } = await whatIfScenarioPrompt(input);
    return output!;
  }
);
