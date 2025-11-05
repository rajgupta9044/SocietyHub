'use server';

/**
 * @fileOverview A flow for generating canned responses to common requests or complaints.
 *
 * - generateSuggestion - A function that generates a canned response.
 * - SuggestionInput - The input type for the generateSuggestion function.
 * - SuggestionOutput - The return type for the generateSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestionInputSchema = z.object({
  requestOrComplaint: z
    .string()
    .describe('The resident request or complaint to generate a response for.'),
  contextInformation: z
    .string()
    .optional()
    .describe('Additional context about the request or complaint.'),
});
export type SuggestionInput = z.infer<typeof SuggestionInputSchema>;

const SuggestionOutputSchema = z.object({
  suggestedResponse: z
    .string()
    .describe('A canned response to the request or complaint.'),
});
export type SuggestionOutput = z.infer<typeof SuggestionOutputSchema>;

export async function generateSuggestion(input: SuggestionInput): Promise<SuggestionOutput> {
  return generateSuggestionFlow(input);
}

const suggestionPrompt = ai.definePrompt({
  name: 'suggestionPrompt',
  input: {schema: SuggestionInputSchema},
  output: {schema: SuggestionOutputSchema},
  prompt: `You are a helpful assistant for a society manager. Generate a canned response to the following resident request or complaint, using the provided context information if available.\n\nRequest/Complaint: {{{requestOrComplaint}}}\n\nContext Information: {{{contextInformation}}}`,
});

const generateSuggestionFlow = ai.defineFlow(
  {
    name: 'generateSuggestionFlow',
    inputSchema: SuggestionInputSchema,
    outputSchema: SuggestionOutputSchema,
  },
  async input => {
    const {output} = await suggestionPrompt(input);
    return output!;
  }
);
