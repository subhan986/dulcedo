'use server';
/**
 * @fileOverview An AI content generation agent for landing page sections.
 *
 * - aiContentSuggestionForLandingPageSection - A function that handles the content suggestion process.
 * - AiContentSuggestionForLandingPageSectionInput - The input type for the aiContentSuggestionForLandingPageSection function.
 * - AiContentSuggestionForLandingPageSectionOutput - The return type for the aiContentSuggestionForLandingPageSection function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiContentSuggestionForLandingPageSectionInputSchema = z.object({
  sectionContext: z.string().describe('A brief description or context for the landing page section for which content suggestions are needed.'),
});
export type AiContentSuggestionForLandingPageSectionInput = z.infer<typeof AiContentSuggestionForLandingPageSectionInputSchema>;

const AiContentSuggestionForLandingPageSectionOutputSchema = z.object({
  headline: z.string().describe('A compelling and concise headline for the landing page section.'),
  descriptiveCopy: z.string().describe('Concise and engaging descriptive copy for the landing page section.'),
});
export type AiContentSuggestionForLandingPageSectionOutput = z.infer<typeof AiContentSuggestionForLandingPageSectionOutputSchema>;

export async function aiContentSuggestionForLandingPageSection(
  input: AiContentSuggestionForLandingPageSectionInput
): Promise<AiContentSuggestionForLandingPageSectionOutput> {
  return aiContentSuggestionForLandingPageSectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiContentSuggestionForLandingPageSectionPrompt',
  input: { schema: AiContentSuggestionForLandingPageSectionInputSchema },
  output: { schema: AiContentSuggestionForLandingPageSectionOutputSchema },
  prompt: `You are an expert in marketing and landing page content creation. Your task is to generate compelling headlines and concise descriptive copy for a specific section of a landing page.

Based on the following context for the landing page section, provide a single, strong headline and a concise, engaging descriptive copy that clearly communicates the section's purpose and value to the user. The output must be in JSON format.

Section Context: {{{sectionContext}}}`,
});

const aiContentSuggestionForLandingPageSectionFlow = ai.defineFlow(
  {
    name: 'aiContentSuggestionForLandingPageSectionFlow',
    inputSchema: AiContentSuggestionForLandingPageSectionInputSchema,
    outputSchema: AiContentSuggestionForLandingPageSectionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
