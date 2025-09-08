'use server';
/**
 * @fileOverview An e-medical prescription generation AI agent.
 *
 * - generateEMedicalPrescription - A function that handles the e-medical prescription generation process.
 * - GenerateEMedicalPrescriptionInput - The input type for the generateEMedicalPrescription function.
 * - GenerateEMedicalPrescriptionOutput - The return type for the generateEMedicalPrescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEMedicalPrescriptionInputSchema = z.object({
  patientInformation: z.string().describe('Detailed information about the patient, including medical history, allergies, and current medications.'),
  symptoms: z.string().describe('A description of the patient\'s symptoms and complaints.'),
});
export type GenerateEMedicalPrescriptionInput = z.infer<typeof GenerateEMedicalPrescriptionInputSchema>;

const GenerateEMedicalPrescriptionOutputSchema = z.object({
  suggestedMedications: z.string().describe('A list of suggested medications based on the patient information and symptoms.'),
  additionalRecommendations: z.string().describe('Any additional recommendations or precautions for the patient.'),
});
export type GenerateEMedicalPrescriptionOutput = z.infer<typeof GenerateEMedicalPrescriptionOutputSchema>;

export async function generateEMedicalPrescription(input: GenerateEMedicalPrescriptionInput): Promise<GenerateEMedicalPrescriptionOutput> {
  return generateEMedicalPrescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEMedicalPrescriptionPrompt',
  input: {schema: GenerateEMedicalPrescriptionInputSchema},
  output: {schema: GenerateEMedicalPrescriptionOutputSchema},
  prompt: `You are an AI assistant helping doctors create e-medical prescriptions.

  Based on the patient information and symptoms provided, suggest appropriate medications and any additional recommendations.

  Patient Information: {{{patientInformation}}}
  Symptoms: {{{symptoms}}}

  Suggested Medications: 
  Additional Recommendations:`,
});

const generateEMedicalPrescriptionFlow = ai.defineFlow(
  {
    name: 'generateEMedicalPrescriptionFlow',
    inputSchema: GenerateEMedicalPrescriptionInputSchema,
    outputSchema: GenerateEMedicalPrescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
