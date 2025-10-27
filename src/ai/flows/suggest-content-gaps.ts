'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting content gaps based on a given topic and competitor analysis.
 *
 * The flow takes a topic and competitor information as input, uses an AI model to identify content gaps,
 * and recommends new topics to improve audience reach and engagement.
 *
 * @fileOverview A content gap suggestion AI agent.
 *
 * - suggestContentGaps - A function that handles the content gap suggestion process.
 * - SuggestContentGapsInput - The input type for the suggestContentGaps function.
 * - SuggestContentGapsOutput - The return type for the suggestContentGaps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestContentGapsInputSchema = z.object({
  topic: z.string().describe('The main topic for which to identify content gaps.'),
  competitorAnalysis: z.string().describe('Analysis of competitor content, including their strengths and weaknesses.'),
});
export type SuggestContentGapsInput = z.infer<typeof SuggestContentGapsInputSchema>;

const SuggestContentGapsOutputSchema = z.object({
  suggestedTopics: z.array(z.string()).describe('A list of suggested content topics to fill the identified gaps.'),
  reasoning: z.string().describe('The AI reasoning behind the suggested topics, based on the topic and competitor analysis.'),
});
export type SuggestContentGapsOutput = z.infer<typeof SuggestContentGapsOutputSchema>;

export async function suggestContentGaps(input: SuggestContentGapsInput): Promise<SuggestContentGapsOutput> {
  return suggestContentGapsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestContentGapsPrompt',
  input: {schema: SuggestContentGapsInputSchema},
  output: {schema: SuggestContentGapsOutputSchema},
  prompt: `You are an AI content strategist. Your goal is to identify content gaps and suggest new topics.

  Analyze the provided topic and competitor analysis to identify areas where content is lacking or can be improved.
  Suggest specific content topics that would address these gaps and improve audience reach and engagement.
  Explain your reasoning for each suggested topic.

  Topic: {{{topic}}}
  Competitor Analysis: {{{competitorAnalysis}}}

  Output:
  Suggested Topics: (A list of topics, one topic per line.)
  Reasoning: (Explain the reason behind each suggested topic. Focus on how they fill the identified gaps. One line per topic.)`,
});

const suggestContentGapsFlow = ai.defineFlow(
  {
    name: 'suggestContentGapsFlow',
    inputSchema: SuggestContentGapsInputSchema,
    outputSchema: SuggestContentGapsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
