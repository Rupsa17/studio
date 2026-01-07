import type { AnalyzeIssueAndSuggestSolutionOutput } from '@/ai/flows/analyze-issue-and-suggest-solution';

export type IssueCategory = 'pothole' | 'garbage' | 'water_leak';

export type Location = {
  latitude: number;
  longitude: number;
};

export type SubmittedData = {
  issueCategory: IssueCategory;
  issueDescription: string;
  issuePhotoDataUri?: string;
  locationDetails: string;
};

export type AIResult = AnalyzeIssueAndSuggestSolutionOutput;
