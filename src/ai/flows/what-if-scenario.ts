
'use server';

/**
 * @fileOverview Defines a Genkit flow for simulating the impact of climate change on plant blooming seasons.
 *
 * - whatIfScenario - An async function that triggers the simulation flow.
 * - WhatIfScenarioInput - The input type for the whatIfScenario function.
 * - WhatIfScenarioOutput - The return type for the whatIfScenario function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const WhatIfScenarioInputSchema = z.object({
  location: z.string().describe('The geographical location for the simulation (e.g., "Kyoto, Japan").'),
  temperatureChange: z.number().describe('The hypothetical change in average temperature in degrees Celsius (e.g., 2 for +2°C).'),
  plantSpecies: z.string().describe('The plant species to analyze (e.g., "Cherry Blossoms").'),
});
export type WhatIfScenarioInput = z.infer<typeof WhatIfScenarioInputSchema>;

export const WhatIfScenarioOutputSchema = z.object({
  originalBloomSeason: z.string().describe('The typical, historical bloom season for the species in that location (e.g., "late March to early April").').optional(),
  predictedBloomSeason: z.string().describe('The new, predicted bloom season based on the temperature change (e.g., "early March to mid-March").').optional(),
  shiftInDays: z.number().describe('The estimated shift in the start of the bloom season, in days (e.g., -15 for 15 days earlier).').optional(),
  impactAnalysis: z.string().describe('A brief, qualitative analysis of the potential ecological and economic impacts of this shift.').optional(),
  confidence: z.number().min(0).max(1).describe('The confidence level of the prediction, from 0 to 1.').optional(),
  failureReason: z.string().describe('If the simulation cannot be run, this field will contain a user-friendly explanation of why.').optional(),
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

  First, critically evaluate the inputs. If the scenario is too extreme, biologically impossible, or if you lack sufficient data to provide a high-confidence answer, you MUST return a 'failureReason' instead of a simulation.
  - Data Insufficiency: If the location is too obscure or the species is too rare (e.g., "Himalayan Blue Poppy in a specific remote valley"), state that you lack sufficient historical data. Suggest a broader region or a more common species.
  - Parameter Overload: If the parameters are too extreme (e.g., +8°C change), explain that the scenario is outside the model's reliable range. Suggest a less extreme scenario.
  - Model Uncertainty: If the species' response is known to be too complex or non-linear to model reliably (e.g., certain tropical orchids), state that the confidence is too low.

  If and only if you can provide a reliable simulation, perform the following steps based on established ecological models. A general rule of thumb is that a 1°C increase in average temperature advances spring events by 4-7 days for many temperate species.
  1. State the typical, historical blooming season for the given species in the specified location.
  2. Calculate the predicted new blooming season based on the provided temperature change.
  3. Estimate the total shift in the start of the bloom season in days. A negative number indicates an earlier bloom.
  4. Provide a concise analysis of the potential ecological and economic impacts (e.g., pollinator mismatch, frost risk, tourism impact).
  5. Provide a confidence score for your prediction.

  Provide a structured JSON output with either the simulation results OR a failureReason.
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
