'use server';
/**
 * @fileOverview Analyzes a reported issue (including an image) and suggests a potential solution.
 *
 * - analyzeIssueAndSuggestSolution - A function that handles the issue analysis and solution suggestion process.
 * - AnalyzeIssueAndSuggestSolutionInput - The input type for the analyzeIssueAndSuggestSolution function.
 * - AnalyzeIssueAndSuggestSolutionOutput - The return type for the analyzeIssueAndSuggestSolution function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeIssueAndSuggestSolutionInputSchema = z.object({
  issueCategory: z
    .string()
    .describe('The category of the reported issue (e.g., pothole, garbage, water leak).'),
  issueDescription: z.string().describe('A detailed description of the reported issue.'),
  issuePhotoDataUri: z
    .string()
    .describe(
      'A photo of the issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    )
    .optional(),
  locationDetails: z.string().describe('Location details of the reported issue.'),
});
export type AnalyzeIssueAndSuggestSolutionInput = z.infer<
  typeof AnalyzeIssueAndSuggestSolutionInputSchema
>;

const AnalyzeIssueAndSuggestSolutionOutputSchema = z.object({
  suggestedSolution: z
    .string()
    .describe('A suggested solution for dealing with the reported issue.'),
  reasoning: z.string().describe('The AI reasoning behind the suggested solution.'),
});
export type AnalyzeIssueAndSuggestSolutionOutput = z.infer<
  typeof AnalyzeIssueAndSuggestSolutionOutputSchema
>;

export async function analyzeIssueAndSuggestSolution(
  input: AnalyzeIssueAndSuggestSolutionInput
): Promise<AnalyzeIssueAndSuggestSolutionOutput> {
  return analyzeIssueAndSuggestSolutionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeIssueAndSuggestSolutionPrompt',
  input: {schema: AnalyzeIssueAndSuggestSolutionInputSchema},
  output: {schema: AnalyzeIssueAndSuggestSolutionOutputSchema},
  prompt: `You are an AI assistant specializing in analyzing city issues and suggesting solutions.

You will analyze the reported issue based on its category, description, photo (if available), and location details.

Based on your analysis, you will suggest a potential solution and provide reasoning for your suggestion.

Issue Category: {{{issueCategory}}}
Issue Description: {{{issueDescription}}}
{{#if issuePhotoDataUri}}Issue Photo: {{media url=issuePhotoDataUri}}{{/if}}
Location Details: {{{locationDetails}}}

Suggested Solution: 
Reasoning: `,
});

const analyzeIssueAndSuggestSolutionFlow = ai.defineFlow(
  {
    name: 'analyzeIssueAndSuggestSolutionFlow',
    inputSchema: AnalyzeIssueAndSuggestSolutionInputSchema,
    outputSchema: AnalyzeIssueAndSuggestSolutionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
