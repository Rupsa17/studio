'use server';

import {
  analyzeIssueAndSuggestSolution,
  type AnalyzeIssueAndSuggestSolutionInput,
  type AnalyzeIssueAndSuggestSolutionOutput,
} from '@/ai/flows/analyze-issue-and-suggest-solution';

export async function getAiSuggestion(
  input: AnalyzeIssueAndSuggestSolutionInput
): Promise<{ data: AnalyzeIssueAndSuggestSolutionOutput | null; error: string | null; }> {
  try {
    // Add a small delay for demo purposes to show loading state
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const result = await analyzeIssueAndSuggestSolution(input);
    return { data: result, error: null };
  } catch (e) {
    console.error('AI Suggestion Error:', e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during AI analysis.';
    return { data: null, error: `Failed to get suggestion from AI. ${errorMessage}` };
  }
}
