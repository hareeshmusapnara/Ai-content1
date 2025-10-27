'use server';

/**
 * @fileOverview Predicts the SEO and engagement performance of content using AI.
 *
 * - predictContentPerformance - Predicts content performance.
 * - PredictContentPerformanceInput - Input type for predictContentPerformance.
 * - PredictContentPerformanceOutput - Return type for predictContentPerformance.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictContentPerformanceInputSchema = z.object({
  content: z.string().describe('The content to be analyzed.'),
  platform: z.string().describe('The platform where the content will be published (e.g., blog, Instagram, Facebook).'),
  keywords: z.string().describe('Comma separated list of keywords related to the content.'),
});
export type PredictContentPerformanceInput = z.infer<typeof PredictContentPerformanceInputSchema>;

const PredictContentPerformanceOutputSchema = z.object({
  seoScore: z.number().describe('A score from 0 to 1 indicating how well the content is optimized for search engines.'),
  engagementScore: z.number().describe('A score from 0 to 1 indicating how likely the content is to engage users.'),
  suggestedImprovements: z.string().describe('Suggestions for improving the content to increase its SEO and engagement performance.'),
});
export type PredictContentPerformanceOutput = z.infer<typeof PredictContentPerformanceOutputSchema>;

export async function predictContentPerformance(input: PredictContentPerformanceInput): Promise<PredictContentPerformanceOutput> {
  return predictContentPerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictContentPerformancePrompt',
  input: {schema: PredictContentPerformanceInputSchema},
  output: {schema: PredictContentPerformanceOutputSchema},
  prompt: `You are an AI expert in predicting content performance.

  Analyze the content below and predict its SEO and engagement performance on the specified platform.
  Provide a SEO score, an engagement score, and suggest improvements.

  Content: {{{content}}}
  Platform: {{{platform}}}
  Keywords: {{{keywords}}}
  \n  Respond with a JSON object:
  {
    seoScore: number,
    engagementScore: number,
    suggestedImprovements: string
  }`,
});

const predictContentPerformanceFlow = ai.defineFlow(
  {
    name: 'predictContentPerformanceFlow',
    inputSchema: PredictContentPerformanceInputSchema,
    outputSchema: PredictContentPerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
