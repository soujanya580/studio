'use server';

/**
 * @fileOverview This file defines a Genkit flow for comparing historical bloom data with ground truth observations to identify shifts in flowering phenology.
 *
 * - historicalBloomComparison - An async function that triggers the flow.
 * - HistoricalBloomComparisonInput - The input type for the historicalBloomComparison function.
 * - HistoricalBloomComparisonOutput - The return type for the historicalBloomComparison function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HistoricalBloomComparisonInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'Historical bloom data, including date and location, in a structured format such as JSON or CSV.'
    ),
  groundTruthData: z
    .string()
    .describe(
      'Ground truth observations of flowering, including date and location, in a structured format such as JSON or CSV.'
    ),
  analysisFocus: z
    .string()
    .describe(
      'Specific plant species or geographical region to focus the analysis on.'
    )
    .optional(),
});
export type HistoricalBloomComparisonInput = z.infer<
  typeof HistoricalBloomComparisonInputSchema
>;

const HistoricalBloomComparisonOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A summary of the significant shifts in flowering phenology identified by comparing historical data with ground truth observations.'
    ),
  keyFindings: z.array(
    z.object({
      shift: z
        .string()
        .describe('Description of the shift in flowering phenology.'),
      impact: z
        .string()
        .describe('The potential impact of the observed shift.'),
    })
  ).describe('Key findings from the analysis.'),
  confidenceLevel: z
    .string()
    .describe(
      'The confidence level of the findings, based on the quality and quantity of data.'
    ),
});
export type HistoricalBloomComparisonOutput = z.infer<
  typeof HistoricalBloomComparisonOutputSchema
>;

export async function historicalBloomComparison(
  input: HistoricalBloomComparisonInput
): Promise<HistoricalBloomComparisonOutput> {
  return historicalBloomComparisonFlow(input);
}

const historicalBloomComparisonPrompt = ai.definePrompt({
  name: 'historicalBloomComparisonPrompt',
  input: {schema: HistoricalBloomComparisonInputSchema},
  output: {schema: HistoricalBloomComparisonOutputSchema},
  prompt: `You are an expert in plant phenology and climate change impacts.

  Analyze the provided historical bloom data and ground truth observations to identify significant shifts in flowering phenology. Provide a summary of your findings, focusing on the impact of these shifts.

  Historical Data: {{{historicalData}}}
  Ground Truth Data: {{{groundTruthData}}}

  {% if analysisFocus %}Focus your analysis on: {{{analysisFocus}}}{% endif %}

  Present your findings in a structured format, including a summary, key findings, and a confidence level based on the data quality and quantity.
  Be concise.`,
});

const historicalBloomComparisonFlow = ai.defineFlow(
  {
    name: 'historicalBloomComparisonFlow',
    inputSchema: HistoricalBloomComparisonInputSchema,
    outputSchema: HistoricalBloomComparisonOutputSchema,
  },
  async input => {
    const {output} = await historicalBloomComparisonPrompt(input);
    return output!;
  }
);
