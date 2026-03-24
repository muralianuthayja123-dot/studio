
'use server';
/**
 * @fileOverview A personalized health risk assessment AI agent based on vital signs.
 *
 * - personalizeRiskAssessment - A function that handles the vital signs assessment process.
 * - PersonalizedRiskAssessmentInput - The input type for the personalizeRiskAssessment function.
 * - PersonalizedRiskAssessmentOutput - The return type for the personalizeRiskAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VitalSignsInputSchema = z.object({
  bodyTemperature: z.number().describe('Body temperature in Celsius.'),
  systolicBP: z.number().describe('Systolic blood pressure (mmHg).'),
  diastolicBP: z.number().describe('Diastolic blood pressure (mmHg).'),
  spo2: z.number().describe('Oxygen saturation percentage (SpO2).'),
  heartRate: z.number().optional().describe('Heart rate in BPM.'),
  age: z.number().optional().describe('User age for contextual risk baseline.'),
});
export type PersonalizedRiskAssessmentInput = z.infer<
  typeof VitalSignsInputSchema
>;

const VitalSignsOutputSchema = z.object({
  riskLevel: z.enum(['Stable', 'Guarded', 'Elevated', 'Critical']).describe('The assessed physiological risk level.'),
  heartStatus: z.enum(['Healthy', 'Monitoring Required', 'Critical Intervention']).describe('The predicted heart condition status.'),
  vitalSummary: z.string().describe('A brief clinical summary of the vitals.'),
  recommendations: z.array(z.string()).describe('Immediate clinical or lifestyle recommendations.'),
  alertMessage: z.string().describe('A proactive alert message for the user.'),
  clinicalReasoning: z.string().describe('The AI reasoning behind the risk assessment.'),
});
export type PersonalizedRiskAssessmentOutput = z.infer<
  typeof VitalSignsOutputSchema
>;

export async function personalizeRiskAssessment(
  input: PersonalizedRiskAssessmentInput
): Promise<PersonalizedRiskAssessmentOutput> {
  return vitalSignsRiskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'vitalSignsRiskPrompt',
  input: {schema: VitalSignsInputSchema},
  output: {schema: VitalSignsOutputSchema},
  prompt: `You are an AI medical assessment assistant specialized in real-time vital monitoring. 
Analyze the following physiological data to determine risk level, heart status, and provide clinical insights.

Standard Baselines:
- Body Temp: 36.5°C - 37.2°C (Normal). >38°C (Fever).
- BP: 120/80 mmHg (Normal). >140/90 (Hypertension). <90/60 (Hypotension).
- SpO2: 95% - 100% (Normal). <92% (Hypoxia concern).
- Heart Rate: 60 - 100 BPM (Resting Normal).

Input Data:
- Temperature: {{{bodyTemperature}}}°C
- Blood Pressure: {{{systolicBP}}}/{{{diastolicBP}}} mmHg
- SpO2: {{{spo2}}}%
{{#if heartRate}}- Heart Rate: {{{heartRate}}} BPM{{/if}}
{{#if age}}- Age: {{{age}}}{{/if}}

Assess the risk level and the heartStatus, summarize the findings, and provide actionable next steps. Be precise and clinically focused.`,
});

const vitalSignsRiskFlow = ai.defineFlow(
  {
    name: 'vitalSignsRiskFlow',
    inputSchema: VitalSignsInputSchema,
    outputSchema: VitalSignsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
