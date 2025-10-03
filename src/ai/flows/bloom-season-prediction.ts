
'use server';

/**
 * @fileOverview This file defines a Genkit flow for predicting the peak bloom season for various locations.
 *
 * - bloomSeasonPrediction - An async function that triggers the flow.
 * - BloomSeasonPredictionInput - The input type for the bloomSeasonPrediction function.
 * - BloomSeasonPredictionOutput - The return type for the bloomSeasonPrediction function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const BloomSeasonPredictionInputSchema = z.object({
  locations: z.array(z.string()).describe('A list of locations (e.g., countries or cities) to predict the bloom season for.'),
  year: z.number().describe('The year for which to predict the bloom season.'),
});
export type BloomSeasonPredictionInput = z.infer<typeof BloomSeasonPredictionInputSchema>;

const LocationPredictionSchema = z.object({
    location: z.string().describe('The name of the location (e.g., country or city).'),
    peakBloomStartDay: z.number().describe('The predicted start day of the year for peak bloom.'),
    peakBloomEndDay: z.number().describe('The predicted end day of the year for peak bloom.'),
    confidence: z.number().describe('The confidence level of the prediction, from 0 to 1.'),
    primarySpecies: z.string().describe('The primary plant species associated with the bloom in this location.'),
});

const BloomSeasonPredictionOutputSchema = z.object({
  predictions: z.array(LocationPredictionSchema).describe('An array of bloom season predictions for each requested location.'),
});
export type BloomSeasonPredictionOutput = z.infer<typeof BloomSeasonPredictionOutputSchema>;


export async function bloomSeasonPrediction(
  input: BloomSeasonPredictionInput
): Promise<BloomSeasonPredictionOutput> {
  return bloomSeasonPredictionFlow(input);
}

const bloomSeasonPredictionPrompt = ai.definePrompt({
  name: 'bloomSeasonPredictionPrompt',
  input: { schema: BloomSeasonPredictionInputSchema },
  output: { schema: BloomSeasonPredictionOutputSchema },
  prompt: `You are a phenology expert specializing in global bloom patterns.
  Based on historical climate data and known botanical information, predict the peak bloom season for the following locations for the year {{{year}}}.

  Provide the peak bloom period as a start and end day of the year (e.g., day 80 to day 95).
  Also, state the primary flowering species for that region and your confidence in each prediction.

  Locations:
  {{#each locations}}
  - {{{this}}}
  {{/each}}

  For example, for Kyoto, Japan, you might predict the Cherry Blossom season around late March to early April. For the Netherlands, tulips in mid-April. For California, poppies in the spring. For Bengaluru, India, Jacaranda trees.

  Provide a structured JSON output with your predictions.`,
});


const bloomSeasonPredictionFlow = ai.defineFlow(
  {
    name: 'bloomSeasonPredictionFlow',
    inputSchema: BloomSeasonPredictionInputSchema,
    outputSchema: BloomSeasonPredictionOutputSchema,
  },
  async (input) => {
    const { output } = await bloomSeasonPredictionPrompt(input);
    return output!;
  }
);
