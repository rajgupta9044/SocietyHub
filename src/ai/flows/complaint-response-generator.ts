'use server';

/**
 * @fileOverview A flow for generating canned responses to common resident complaints.
 *
 * - generateComplaintResponse - A function that generates a canned response.
 * - ComplaintResponseInput - The input type for the generateComplaintResponse function.
 * - ComplaintResponseOutput - The return type for the generateComplaintResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComplaintResponseInputSchema = z.object({
  requestOrComplaint: z
    .string()
    .describe('The resident request or complaint to generate a response for.'),
});
export type ComplaintResponseInput = z.infer<typeof ComplaintResponseInputSchema>;

const ComplaintResponseOutputSchema = z.object({
  suggestedResponse: z
    .string()
    .describe('A canned response to the request or complaint.'),
});
export type ComplaintResponseOutput = z.infer<typeof ComplaintResponseOutputSchema>;

export async function generateComplaintResponse(input: ComplaintResponseInput): Promise<ComplaintResponseOutput> {
  return generateComplaintResponseFlow(input);
}

const complaintResponsePrompt = ai.definePrompt({
  name: 'complaintResponsePrompt',
  input: {schema: ComplaintResponseInputSchema},
  output: {schema: ComplaintResponseOutputSchema},
  prompt: `You are a helpful assistant for a society manager. Generate a canned response to the following resident request or complaint.\n\nRequest/Complaint: {{{requestOrComplaint}}}`,
});

const generateComplaintResponseFlow = ai.defineFlow(
  {
    name: 'generateComplaintResponseFlow',
    inputSchema: ComplaintResponseInputSchema,
    outputSchema: ComplaintResponseOutputSchema,
  },
  async input => {
    const {output} = await complaintResponsePrompt(input);
    return output!;
  }
);
