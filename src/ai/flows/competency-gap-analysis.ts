'use server';
/**
 * @fileOverview This file provides a Genkit flow for analyzing employee IPCR ratings
 * and identifying competency gaps using Generative AI.
 *
 * - competencyGapAnalysis - A function that handles the competency gap analysis process.
 * - CompetencyGapAnalysisInput - The input type for the competencyGapAnalysis function.
 * - CompetencyGapAnalysisOutput - The return type for the competencyGapAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CompetencyGapAnalysisInputSchema = z.object({
  employeeName: z.string().describe("The name of the employee whose IPCR ratings are being analyzed."),
  ipcrRatings: z.string().describe(
    "The employee's Individual Performance Commitment and Review (IPCR) ratings. This should be a detailed summary or raw text of their performance review, including ratings and comments for various competencies."
  ),
});
export type CompetencyGapAnalysisInput = z.infer<typeof CompetencyGapAnalysisInputSchema>;

const CompetencyGapAnalysisOutputSchema = z.object({
  summary: z.string().describe("A concise summary of the employee's overall performance based on the IPCR ratings."),
  competencyGaps: z.array(z.string()).describe("A list of specific competency areas where the employee needs development."),
  developmentRecommendations: z.array(z.string()).describe("Specific recommendations for training or actions to address the identified competency gaps."),
});
export type CompetencyGapAnalysisOutput = z.infer<typeof CompetencyGapAnalysisOutputSchema>;

export async function competencyGapAnalysis(input: CompetencyGapAnalysisInput): Promise<CompetencyGapAnalysisOutput> {
  return competencyGapAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'competencyGapAnalysisPrompt',
  input: {schema: CompetencyGapAnalysisInputSchema},
  output: {schema: CompetencyGapAnalysisOutputSchema},
  prompt: `You are an expert HR consultant specializing in the CSC PRIME-HRM Framework and competency-based Human Resource Management. Your task is to analyze an employee's Individual Performance Commitment and Review (IPCR) ratings and identify specific competency gaps.

Employee Name: {{{employeeName}}}

IPCR Ratings and Comments:
"""
{{{ipcrRatings}}}
"""

Based on the provided IPCR ratings, perform the following:
1. Provide a concise summary of the employee's overall performance.
2. Identify specific competency areas where the employee demonstrates gaps or needs improvement. List these as individual items.
3. For each identified competency gap, provide concrete and actionable development recommendations, such as specific training types, mentoring, or experiential learning opportunities. List these as individual items.

The output should be formatted as a JSON object strictly adhering to the CompetencyGapAnalysisOutputSchema, which describes the structure for the summary, competencyGaps (as an array of strings), and developmentRecommendations (as an array of strings).`,
});

const competencyGapAnalysisFlow = ai.defineFlow(
  {
    name: 'competencyGapAnalysisFlow',
    inputSchema: CompetencyGapAnalysisInputSchema,
    outputSchema: CompetencyGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
