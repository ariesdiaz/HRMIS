'use server';
/**
 * @fileOverview A GenAI tool for analyzing employee IPCR ratings to identify competency gaps
 * and recommend personalized training paths, adhering to CSC PRIME-HRM framework.
 *
 * - recommendTraining - A function that handles the training recommendation process.
 * - TrainingRecommendationInput - The input type for the recommendTraining function.
 * - TrainingRecommendationOutput - The return type for the recommendTraining function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TrainingRecommendationInputSchema = z.object({
  employeeId: z.string().describe('The unique identifier of the employee.'),
  ipcrSummary: z.string().describe('A summary of the employee\'s Individual Performance Commitment and Review (IPCR) ratings, including identified strengths and areas for development related to competencies.'),
});
export type TrainingRecommendationInput = z.infer<typeof TrainingRecommendationInputSchema>;

const TrainingRecommendationOutputSchema = z.object({
  competencyGaps: z.array(z.string()).describe('A list of specific competency gaps identified from the IPCR summary.'),
  trainingRecommendations: z.array(
    z.object({
      title: z.string().describe('The title of the recommended training or resource.'),
      description: z.string().describe('A brief description of the training or resource and how it addresses a competency gap.'),
      resourceLink: z.string().url().optional().describe('An optional URL link to the training resource, if available.'),
    })
  ).describe('A list of personalized training paths and resources to address the identified competency gaps.'),
});
export type TrainingRecommendationOutput = z.infer<typeof TrainingRecommendationOutputSchema>;

export async function recommendTraining(input: TrainingRecommendationInput): Promise<TrainingRecommendationOutput> {
  return personalizedTrainingRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedTrainingRecommendationPrompt',
  input: { schema: TrainingRecommendationInputSchema },
  output: { schema: TrainingRecommendationOutputSchema },
  prompt: `You are an expert HR and Learning & Development specialist, deeply knowledgeable in the CSC PRIME-HRM Framework and competency-based HRMS. Your task is to analyze an employee's IPCR summary to identify specific competency gaps and then recommend personalized training paths and resources.

Analyze the following Individual Performance Commitment and Review (IPCR) summary for an employee to identify areas where their competencies can be enhanced. Based on these identified gaps, suggest concrete and actionable training recommendations, considering they should align with typical government agency development programs.

Employee ID: {{{employeeId}}}
IPCR Summary: {{{ipcrSummary}}}

Provide the output in a JSON format matching the TrainingRecommendationOutputSchema, clearly listing the identified competency gaps and the corresponding training recommendations. Each recommendation should include a title, a description, and an optional resource link.`,
});

const personalizedTrainingRecommendationFlow = ai.defineFlow(
  {
    name: 'personalizedTrainingRecommendationFlow',
    inputSchema: TrainingRecommendationInputSchema,
    outputSchema: TrainingRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
