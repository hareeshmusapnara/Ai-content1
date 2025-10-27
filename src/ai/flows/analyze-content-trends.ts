'use server';

/**
 * @fileOverview This flow analyzes content trends and competitor strategies to provide insights for content optimization.
 *
 * analyzeContentTrends - Analyzes content trends and competitor strategies.
 * AnalyzeContentTrendsInput - The input type for the analyzeContentTrends function.
 * AnalyzeContentTrendsOutput - The return type for the analyzeContentTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeContentTrendsInputSchema = z.object({
  topic: z.string().describe('The topic or niche to analyze for content trends.'),
  competitors: z.array(z.string()).describe('A list of competitor websites or profiles to analyze.'),
});
export type AnalyzeContentTrendsInput = z.infer<typeof AnalyzeContentTrendsInputSchema>;

const AnalyzeContentTrendsOutputSchema = z.object({
  trendingTopics: z.array(z.string()).describe('A list of trending topics related to the input topic.'),
  competitorStrategies: z.array(z.string()).describe('A list of content strategies used by competitors.'),
  contentGaps: z.array(z.string()).describe('Identified content gaps in the current content landscape.'),
  recommendations: z.array(z.string()).describe('AI-driven recommendations for content creation and optimization.'),
});
export type AnalyzeContentTrendsOutput = z.infer<typeof AnalyzeContentTrendsOutputSchema>;

export async function analyzeContentTrends(input: AnalyzeContentTrendsInput): Promise<AnalyzeContentTrendsOutput> {
  return analyzeContentTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeContentTrendsPrompt',
  input: {schema: AnalyzeContentTrendsInputSchema},
  output: {schema: AnalyzeContentTrendsOutputSchema},
  prompt: `You are an AI-powered content analyst. Your task is to analyze content trends and competitor strategies based on the given topic and competitors.

Topic: {{{topic}}}
Competitors: {{#each competitors}}{{{this}}}, {{/each}}

Based on this information, identify trending topics, competitor strategies, content gaps, and provide recommendations for content creation and optimization.

Output:
Trending Topics: 
Competitor Strategies:
Content Gaps:
Recommendations:`,
});

const analyzeContentTrendsFlow = ai.defineFlow(
  {
    name: 'analyzeContentTrendsFlow',
    inputSchema: AnalyzeContentTrendsInputSchema,
    outputSchema: AnalyzeContentTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
