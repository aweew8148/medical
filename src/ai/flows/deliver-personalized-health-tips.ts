// src/ai/flows/deliver-personalized-health-tips.ts
'use server';
/**
 * @fileOverview Flow for delivering personalized health tips to users based on their health conditions and profile.
 *
 * - deliverPersonalizedHealthTips - A function that generates and delivers health tips tailored to the user.
 * - DeliverPersonalizedHealthTipsInput - The input type for the deliverPersonalizedHealthTips function.
 * - DeliverPersonalizedHealthTipsOutput - The return type for the deliverPersonalizedHealthTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DeliverPersonalizedHealthTipsInputSchema = z.object({
  healthConditions: z
    .string()
    .describe('The current health conditions of the user.'),
  userProfile: z.string().describe('The profile of the user, including age, gender, and lifestyle.'),
});
export type DeliverPersonalizedHealthTipsInput = z.infer<
  typeof DeliverPersonalizedHealthTipsInputSchema
>;

const DeliverPersonalizedHealthTipsOutputSchema = z.object({
  healthTip: z.string().describe('A personalized health tip for the user.'),
});
export type DeliverPersonalizedHealthTipsOutput = z.infer<
  typeof DeliverPersonalizedHealthTipsOutputSchema
>;

export async function deliverPersonalizedHealthTips(
  input: DeliverPersonalizedHealthTipsInput
): Promise<DeliverPersonalizedHealthTipsOutput> {
  return deliverPersonalizedHealthTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'deliverPersonalizedHealthTipsPrompt',
  input: {schema: DeliverPersonalizedHealthTipsInputSchema},
  output: {schema: DeliverPersonalizedHealthTipsOutputSchema},
  prompt: `You are a health and wellness expert. Generate a personalized health tip for the user based on their current health conditions and profile.

Health Conditions: {{{healthConditions}}}
User Profile: {{{userProfile}}}

Health Tip:`,
});

const deliverPersonalizedHealthTipsFlow = ai.defineFlow(
  {
    name: 'deliverPersonalizedHealthTipsFlow',
    inputSchema: DeliverPersonalizedHealthTipsInputSchema,
    outputSchema: DeliverPersonalizedHealthTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
