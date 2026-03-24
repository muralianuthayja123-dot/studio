'use server';
/**
 * @fileOverview Provides actionable health recommendations based on a health risk assessment.
 *
 * - actionableHealthRecommendations - A function that generates health recommendations.
 * - ActionableHealthRecommendationsInput - The input type for the actionableHealthRecommendations function.
 * - ActionableHealthRecommendationsOutput - The return type for the actionableHealthRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ActionableHealthRecommendationsInputSchema = z.object({
  riskAssessmentSummary: z
    .string()
    .describe(
      'A summary of the health risk assessment, e.g., "High UV index detected, increased risk of sunburn.", "Temperature is high, risk of heatstroke for sensitive individuals."
    '),
  skinType: z
    .string()
    .optional()
    .describe('Optional: User specified skin type (e.g., "fair", "sensitive").'),
  currentLocation: z
    .string()
    .optional()
    .describe('Optional: User current location for geo-specific advice.'),
});
export type ActionableHealthRecommendationsInput = z.infer<
  typeof ActionableHealthRecommendationsInputSchema
>;

const ActionableHealthRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe(
      'A list of clear, personalized, and actionable health recommendations to mitigate the risk.'
    ),
  overallAdvice: z
    .string()
    .optional()
    .describe('An optional overall advice summary based on the recommendations.'),
});
export type ActionableHealthRecommendationsOutput = z.infer<
  typeof ActionableHealthRecommendationsOutputSchema
>;

export async function actionableHealthRecommendations(
  input: ActionableHealthRecommendationsInput
): Promise<ActionableHealthRecommendationsOutput> {
  return actionableHealthRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'actionableHealthRecommendationsPrompt',
  input: {schema: ActionableHealthRecommendationsInputSchema},
  output: {schema: ActionableHealthRecommendationsOutputSchema},
  prompt: `You are an expert health advisor. Based on the provided health risk assessment and user profile, generate clear, personalized, and actionable recommendations to mitigate the described risk.

Risk Assessment Summary: {{{riskAssessmentSummary}}}

{{#if skinType}}
User Skin Type: {{{skinType}}}
{{/if}}

{{#if currentLocation}}
User Current Location: {{{currentLocation}}}
{{/if}}

Provide specific steps the user can take. Ensure the recommendations are easy to understand and implement.

Example Recommendations:
- Seek shade immediately, especially between 10 AM and 4 PM.
- Apply a broad-spectrum sunscreen with SPF 30 or higher, and reapply every two hours.
- Wear protective clothing, a wide-brimmed hat, and UV-blocking sunglasses.
- Stay hydrated by drinking plenty of water throughout the day.`,
});

const actionableHealthRecommendationsFlow = ai.defineFlow(
  {
    name: 'actionableHealthRecommendationsFlow',
    inputSchema: ActionableHealthRecommendationsInputSchema,
    outputSchema: ActionableHealthRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
