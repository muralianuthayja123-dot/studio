'use server';
/**
 * @fileOverview Provides actionable medical recommendations based on vital signs assessment.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MedicalRecommendationsInputSchema = z.object({
  riskAssessmentSummary: z.string().describe('Summary from the risk assessment flow.'),
  vitalDetails: z.string().describe('Detailed string of current vitals.'),
});
export type ActionableHealthRecommendationsInput = z.infer<
  typeof MedicalRecommendationsInputSchema
>;

const MedicalRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('List of actionable health steps.'),
  followUpAdvice: z.string().describe('Advice on when to contact a professional.'),
});
export type ActionableHealthRecommendationsOutput = z.infer<
  typeof MedicalRecommendationsOutputSchema
>;

export async function actionableHealthRecommendations(
  input: ActionableHealthRecommendationsInput
): Promise<MedicalRecommendationsOutputSchema> {
  return medicalRecsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'medicalRecommendationsPrompt',
  input: {schema: MedicalRecommendationsInputSchema},
  output: {schema: MedicalRecommendationsOutputSchema},
  prompt: `You are a virtual health consultant. Based on the following vital signs and risk summary, provide specific, non-emergency actionable health recommendations.

Vitals: {{{vitalDetails}}}
Risk Summary: {{{riskAssessmentSummary}}}

Provide steps such as hydration, rest, posture, or specific monitoring intervals. Always include advice on when these symptoms warrant professional medical consultation.`,
});

const medicalRecsFlow = ai.defineFlow(
  {
    name: 'medicalRecsFlow',
    inputSchema: MedicalRecommendationsInputSchema,
    outputSchema: MedicalRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
