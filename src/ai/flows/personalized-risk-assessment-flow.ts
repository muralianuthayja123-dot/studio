'use server';
/**
 * @fileOverview A personalized risk assessment AI agent.
 *
 * - personalizeRiskAssessment - A function that handles the personalized risk assessment process.
 * - PersonalizedRiskAssessmentInput - The input type for the personalizeRiskAssessment function.
 * - PersonalizedRiskAssessmentOutput - The return type for the personalizeRiskAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRiskAssessmentInputSchema = z.object({
  uvIndex: z.number().describe('The current UV index.'),
  skinType: z.string().describe(
    'The user\u0027s Fitzpatrick skin type (e.g., \u0022Type I\u0022, \u0022Type II\u0022, \u0022Type III\u0022, \u0022Type IV\u0022, \u0022Type V\u0022, \u0022Type VI\u0022).' + 
    'Type I: Very fair, always burns, never tans. ' + 
    'Type II: Fair, usually burns, sometimes tans. ' + 
    'Type III: Medium, sometimes burns, always tans. ' + 
    'Type IV: Olive, rarely burns, always tans. ' + 
    'Type V: Dark brown, very rarely burns, tans easily. ' + 
    'Type VI: Black, never burns, tans very easily.'
  ),
  location: z.string().optional().describe('The user\u0027s current location for contextual advice.'),
});
export type PersonalizedRiskAssessmentInput = z.infer<
  typeof PersonalizedRiskAssessmentInputSchema
>;

const PersonalizedRiskAssessmentOutputSchema = z.object({
  riskLevel: z.enum(['Low', 'Moderate', 'High', 'Very High', 'Extreme']).describe('The assessed environmental health risk level.'),
  recommendations: z.array(z.string()).describe('Actionable recommendations based on the risk assessment.'),
  alertMessage: z.string().describe('A proactive alert message for the user.'),
});
export type PersonalizedRiskAssessmentOutput = z.infer<
  typeof PersonalizedRiskAssessmentOutputSchema
>;

export async function personalizeRiskAssessment(
  input: PersonalizedRiskAssessmentInput
): Promise<PersonalizedRiskAssessmentOutput> {
  return personalizedRiskAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRiskAssessmentPrompt',
  input: {schema: PersonalizedRiskAssessmentInputSchema},
  output: {schema: PersonalizedRiskAssessmentOutputSchema},
  prompt: `You are an AI assistant specialized in environmental health risk assessment, specifically focusing on UV radiation.
Your task is to analyze the provided UV index, the user's skin type, and optionally their location to determine the immediate environmental health risk, provide actionable recommendations, and generate a concise proactive alert message.

Use the following guidelines for assessing risk based on UV Index and Skin Type:

**Fitzpatrick Skin Type Scale:**
- Type I: Very fair, always burns, never tans. Very high sensitivity to sun.
- Type II: Fair, usually burns, sometimes tans. High sensitivity to sun.
- Type III: Medium, sometimes burns, always tans. Moderate sensitivity to sun.
- Type IV: Olive, rarely burns, always tans. Low sensitivity to sun.
- Type V: Dark brown, very rarely burns, tans easily. Very low sensitivity to sun.
- Type VI: Black, never burns, tans very easily. Extremely low sensitivity to sun.

**UV Index Interpretation:**
- 0-2 (Low): Minimal danger from the sun for the average person.
- 3-5 (Moderate): Moderate risk of harm from unprotected sun exposure. Stay in shade during midday hours.
- 6-7 (High): High risk of harm from unprotected sun exposure. Wear protective clothing, a wide-brimmed hat, and sunglasses. Generously apply broad-spectrum SPF 30+ sunscreen every two hours.
- 8-10 (Very High): Very high risk of harm from unprotected sun exposure. Minimize sun exposure from 10 a.m. to 4 p.m. Take all precautions.
- 11+ (Extreme): Extreme risk of harm from unprotected sun exposure. Minimize sun exposure from 10 a.m. to 4 p.m. The best protection is to avoid sun exposure completely during these hours.

Combine the UV index severity with the user's skin type sensitivity to determine the overall risk level. For example, a user with Skin Type I at UV Index 6 should have a higher risk level and more urgent recommendations than a user with Skin Type V at the same UV Index.

Based on the following data:
UV Index: {{{uvIndex}}}
Skin Type: {{{skinType}}}
{{#if location}}Location: {{{location}}}{{/if}}

Assess the risk and provide recommendations and an alert message as a JSON object matching the output schema.`,
});

const personalizedRiskAssessmentFlow = ai.defineFlow(
  {
    name: 'personalizedRiskAssessmentFlow',
    inputSchema: PersonalizedRiskAssessmentInputSchema,
    outputSchema: PersonalizedRiskAssessmentOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
